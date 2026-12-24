// Test dymny: uruchamia skrypt prosto z index.html na atrapie DOM i Firebase.
// Uruchomienie: npm test
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const app = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace(/^import .*$/gm, "");

const els = {}, handlers = {}, store = {};
const element = () => ({
  innerHTML: "", value: "", textContent: "", dataset: {}, style: {},
  classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
  addEventListener() {}, focus() {}, contains: () => false, scrollIntoView() {}, appendChild() {},
});
const el = (id) => (els[id] ||= element());
const context = {
  console, setTimeout, clearTimeout, setInterval, clearInterval, atob, btoa, assert,
  document: {
    querySelector: el, querySelectorAll: () => [], getElementById: (i) => el("#" + i),
    createElement: element, head: element(), body: element(),
    addEventListener: (ev, fn) => (handlers[ev] ||= []).push(fn),
  },
  localStorage: {
    getItem: (k) => store[k] ?? null,
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; },
  },
  navigator: { userAgent: "node", mediaDevices: {} },
  scrollTo() {}, confirm: () => true, alert() {}, prompt: () => null,
  initializeApp: () => ({}), getFirestore: () => ({}),
  collection: (d, n) => n, doc: (d, c, i) => ({ c, i }), increment: (n) => n,
  addDoc: async () => ({ id: "n" }), setDoc: async () => {}, updateDoc: async () => {}, deleteDoc: async () => {},
  getDoc: async () => ({ exists: () => false }), onSnapshot: () => () => {},
  handlers, els,
};
context.window = context;
vm.createContext(context);

const tests = `
(async () => {
  const click = async (act, data = {}) => {
    const node = { dataset: { act, ...data }, textContent: "" };
    for (const h of handlers.click) await h({ target: { closest: () => node } });
  };

  // ekran startowy i brak muzyki w menu
  assert.ok(els["#app"].innerHTML.includes("pickStudent"));
  assert.equal(SFXDATA.menu, undefined);
  assert.equal(typeof startMenu, "undefined");

  // profil ucznia: ekran główny bez przełącznika muzyki
  S.students = [{ id: "s1", name: "Ola", lang: "es", emoji: "🦊" }];
  S.sid = "s1"; S.role = "student"; S.page = "home"; render(true);
  assert.ok(!els["#app"].innerHTML.includes("Muzyka w menu"));

  // przełączenie dźwięku nie przerysowuje ekranu z odpowiedziami
  els["#app"].innerHTML = "ODPOWIEDZI"; await click("snd");
  assert.equal(els["#app"].innerHTML, "ODPOWIEDZI");

  // błędna para w dopasowaniu zapisuje właściwe słowa
  const ex = { id: "e0", type: "match", pairs: [{ a: "casa", b: "dom" }, { a: "gato", b: "kot" }, { a: "perro", b: "pies" }] };
  S.page = "lesson";
  S.les = { phase: "run", queue: [ex], i: 0, hearts: 5, mistakes: 0, total: 1, doneCount: 0, log: [], st: newSt(ex), title: "t", side: "review" };
  S.les.st.selL = 0; await click("lesR", { id: "1" });
  assert.equal(S.les.log[0].answer, "casa = dom");
  assert.equal(S.les.log[0].given, "kot");

  // zmiana profilu czyści dane poprzedniej osoby
  S.chat = [{ role: "user", text: "prywatne" }]; await click("switch");
  assert.equal(S.chat.length, 0);

  // punktacja i tasowanie
  assert.equal(scoreFrom([{ status: "correct" }], 10, 0).stars, 5);
  assert.deepEqual(shuffle([1, 2, 3, 4]).sort(), [1, 2, 3, 4]);
  assert.equal(dayPlus(1, "2026-12-31"), "2027-01-01");
})()`;

await vm.runInContext(app + "\n" + tests, context);
console.log("OK - test dymny przeszedł");
process.exit(0);
