const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { createHash } = require("node:crypto");

initializeApp();
const db = getFirestore();

const GEMINI_API_KEY = defineSecret("GEMINI_API_KEY");
const OPENAI_API_KEY = defineSecret("OPENAI_API_KEY");
const ANTHROPIC_API_KEY = defineSecret("ANTHROPIC_API_KEY");

const REGION = "europe-west1";
const MAX_REQUEST_CHARS = 8 * 1024 * 1024;
const RATE_LIMIT = 25;
const RATE_WINDOW_MS = 60 * 1000;

function hasInlineData(contents) {
  return (contents || []).some((message) =>
    (message.parts || []).some((part) => Boolean(part.inlineData))
  );
}

function parseJson(text) {
  const cleaned = String(text || "")
    .replace(/^\s*```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/, "")
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(cleaned.slice(start, end + 1));
    throw new HttpsError("internal", "Model zwrócił niepoprawny format JSON.");
  }
}

function readSecret(secret) {
  try { return secret.value() || ""; } catch { return ""; }
}

async function checkRateLimit(request) {
  const ip = request.rawRequest?.ip || "unknown";
  const identity = request.auth?.uid || ip;
  const id = createHash("sha256").update(identity).digest("hex").slice(0, 40);
  const ref = db.collection("_aiRateLimits").doc(id);
  const now = Date.now();

  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const old = snap.exists ? snap.data() : {};
    const freshWindow = !old.windowStart || now - old.windowStart >= RATE_WINDOW_MS;
    const count = freshWindow ? 0 : Number(old.count || 0);
    if (count >= RATE_LIMIT) {
      throw new HttpsError("resource-exhausted", "Limit zapytań AI. Odczekaj minutę i spróbuj ponownie.");
    }
    tx.set(ref, {
      windowStart: freshWindow ? now : old.windowStart,
      count: count + 1,
      updatedAt: FieldValue.serverTimestamp()
    });
  });
}

async function gemini(contents, json, system, key) {
  if (!key) throw new HttpsError("failed-precondition", "Brak klucza Gemini w Firebase Secrets.");
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash";
  const body = {
    contents,
    generationConfig: { temperature: json ? 0.3 : 0.7 }
  };
  if (json) {
    body.generationConfig.responseMimeType = "application/json";
    body.generationConfig.maxOutputTokens = 16384;
  }
  if (system) body.systemInstruction = { parts: [{ text: system }] };

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(key),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new HttpsError("internal", data.error?.message || "Błąd Gemini API.");
  }
  const output = (data.candidates?.[0]?.content?.parts || [])
    .map((part) => part.text || "")
    .join("");
  if (!output) throw new HttpsError("internal", "Gemini nie zwrócił odpowiedzi.");
  return { result: json ? parseJson(output) : output, provider: "Gemini", model };
}

async function openai(contents, json, system, key) {
  if (!key) return null;
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";
  const messages = [];
  if (system) messages.push({ role: "system", content: system });
  for (const item of contents || []) {
    const content = (item.parts || []).map((part) => part.text || "").join("\n");
    if (content) messages.push({
      role: item.role === "model" ? "assistant" : "user",
      content
    });
  }
  const body = { model, messages, temperature: json ? 0.2 : 0.6 };
  if (json) body.response_format = { type: "json_object" };
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + key,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new HttpsError("internal", data.error?.message || "Błąd OpenAI API.");
  const output = data.choices?.[0]?.message?.content || "";
  if (!output) throw new HttpsError("internal", "GPT nie zwrócił odpowiedzi.");
  return { result: json ? parseJson(output) : output, provider: "OpenAI", model };
}

async function anthropic(contents, json, system, key) {
  if (!key) return null;
  const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
  const messages = [];
  for (const item of contents || []) {
    const content = (item.parts || []).map((part) => part.text || "").join("\n");
    if (content) messages.push({
      role: item.role === "model" ? "assistant" : "user",
      content
    });
  }
  const systemText = (system || "") + (json
    ? "\nZwróć wyłącznie poprawny JSON, bez bloków markdown i komentarzy."
    : "");
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model,
      max_tokens: 8192,
      system: systemText,
      messages
    })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new HttpsError("internal", data.error?.message || "Błąd Anthropic API.");
  const output = (data.content || []).filter((part) => part.type === "text")
    .map((part) => part.text).join("");
  if (!output) throw new HttpsError("internal", "Claude nie zwrócił odpowiedzi.");
  return { result: json ? parseJson(output) : output, provider: "Anthropic", model };
}

exports.aiRouter = onCall(
  {
    region: REGION,
    timeoutSeconds: 120,
    memory: "512MiB",
    secrets: [GEMINI_API_KEY, OPENAI_API_KEY, ANTHROPIC_API_KEY]
  },
  async (request) => {
    const data = request.data || {};
    const contents = Array.isArray(data.contents) ? data.contents : [];
    const json = data.json !== false;
    const system = typeof data.system === "string" ? data.system : "";
    const task = ["content", "evaluation", "conversation", "pronunciation", "analysis"].includes(data.task)
      ? data.task
      : "content";

    if (!contents.length) throw new HttpsError("invalid-argument", "Brak treści zapytania.");
    const payloadSize = JSON.stringify({ contents, system }).length;
    if (payloadSize > MAX_REQUEST_CHARS) {
      throw new HttpsError("invalid-argument", "Zapytanie jest zbyt duże.");
    }

    await checkRateLimit(request);

    let geminiKey = readSecret(GEMINI_API_KEY);
    if (!geminiKey) {
      // Temporary migration path for the existing Singlish settings document.
      const legacy = await db.doc("settings/config").get();
      geminiKey = legacy.data()?.key || "";
    }
    const openaiKey = readSecret(OPENAI_API_KEY);
    const anthropicKey = readSecret(ANTHROPIC_API_KEY);

    let answer = null;
    if (task === "evaluation" && !hasInlineData(contents)) {
      answer = await openai(contents, json, system, openaiKey);
    } else if (task === "conversation" && !hasInlineData(contents)) {
      answer = await anthropic(contents, json, system, anthropicKey);
    }
    if (!answer) answer = await gemini(contents, json, system, geminiKey);

    await db.collection("aiUsage").add({
      task,
      provider: answer.provider,
      model: answer.model,
      uid: request.auth?.uid || null,
      createdAt: FieldValue.serverTimestamp()
    }).catch(() => {});

    return answer;
  }
);
