
import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {getFirestore,collection,doc,addDoc,setDoc,getDoc,updateDoc,deleteDoc,onSnapshot,increment} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyDF8zXp-OeAOn1jHJXaQMBY5EqMRMKF27Y",
  authDomain: "singlish-20941.firebaseapp.com",
  projectId: "singlish-20941",
  storageBucket: "singlish-20941.firebasestorage.app",
  messagingSenderId: "53512802751",
  appId: "1:53512802751:web:06b1c8c026bd1e925e510a"
};
const PIN="1998";
const db=getFirestore(initializeApp(firebaseConfig));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>new Date().toLocaleDateString("sv-SE");
const dayAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString("sv-SE")};
const mmss=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.floor(s%60)).padStart(2,"0");
const stars=n=>"★".repeat(n)+"☆".repeat(Math.max(0,5-n));
const DAY=864e5;
const norm=s=>String(s==null?"":s).toLowerCase().replace(/[’`]/g,"'").replace(/[^\p{L}\p{N}' ]/gu," ").replace(/\s+/g," ").trim();
const tokens=line=>line.split(/(\s+)/).map(t=>({t,core:t.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu,"")}));
const ytId=u=>{const m=String(u).match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:(/^[\w-]{11}$/.test(String(u).trim())?String(u).trim():"")};
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const wid=w=>String(w).toLowerCase().replace(/[^a-z0-9]/g,"_");
const lev=(a,b)=>{const m=[];for(let i=0;i<=a.length;i++){m[i]=[i]}for(let j=0;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]};
const KIND={song:["🎵","Piosenka"],vocab:["📚","Słownictwo"],grammar:["✏️","Gramatyka"],translate:["🌍","Tłumaczenia"],review:["🔁","Powtórka"],pron:["🎤","Wymowa"]};
const RANKS=[[0,"Debiutant"],[1500,"Fan"],[4000,"Performer"],[8000,"Gwiazda"],[15000,"Superstar"],[30000,"Legenda"]];
const LEVELS=["A1","A2","B1","B2","C1","C2"];
const newCr=()=>({kind:"song",title:"",url:"",text:"",diff:"3",n:"12",date:today(),mode:"gaps",gapMode:"auto",assigned:[],level:"A2",topic:"",count:"8",manual:"",picks:{}});
const S={role:localStorage.getItem("role")||"",sid:localStorage.getItem("sid")||"",songs:[],sets:[],students:[],attempts:[],vocab:[],config:{},page:"home",tpage:"panel",tstu:"",day:today(),play:null,rev:null,pron:null,sync:null,chat:[],chatBusy:false,cr:newCr(),tf:{sid:"",kind:"",unrev:""},tmp:{},err:""};

const fail=e=>{S.err="Błąd bazy danych: "+e.message;render(true)};
const sub=(n,k)=>onSnapshot(collection(db,n),s=>{S[k]=s.docs.map(d=>({id:d.id,...d.data()}));render()},fail);
sub("songs","songs");sub("sets","sets");sub("students","students");sub("attempts","attempts");sub("vocab","vocab");
onSnapshot(doc(db,"settings","config"),s=>{S.config=s.data()||{};render()},fail);

const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),3200)};
const sheet=h=>{const s=$("#sheet");s.innerHTML='<div class="bk" data-act="closeSheet"></div><div class="pan">'+h+'<button class="btn sec full" data-act="closeSheet" style="margin-top:10px">Zamknij</button></div>';s.classList.add("on")};
const closeSheet=()=>$("#sheet").classList.remove("on");

const me=()=>S.students.find(s=>s.id===S.sid);
const stu=id=>S.students.find(s=>s.id===id);
const tasks=()=>[...S.songs.map(s=>({...s,type:"song"})),...S.sets.map(s=>({...s,type:s.kind}))];
const forMe=t=>!t.assignedTo||!t.assignedTo.length||t.assignedTo.includes(S.sid);
const best=(t,sid)=>S.attempts.filter(a=>a.studentId===(sid||S.sid)&&a.taskId===t.id).reduce((m,a)=>(!m||a.score>m.score)?a:m,null);
const est=(a,r)=>(a.overrides&&a.overrides[r.id])||r.status;
const errN=a=>(a.results||[]).filter(r=>est(a,r)!=="correct").length;
const lvlOf=st=>(st&&(st.levelManual||st.level))||"A1";
const kindOf=a=>a.kind||"song";
function xpOf(sid){const m={};S.attempts.forEach(a=>{if(a.studentId!==sid||String(a.taskId).startsWith("adhoc"))return;if(m[a.taskId]==null||a.score>m[a.taskId])m[a.taskId]=a.score});const st=stu(sid);return Object.values(m).reduce((x,y)=>x+y,0)+((st&&st.xpExtra)||0)}
function rankOf(xp){let i=0;RANKS.forEach((r,k)=>{if(xp>=r[0])i=k});const n=RANKS[i+1];return{name:RANKS[i][1],from:RANKS[i][0],next:n?n[0]:null}}
function streakOf(sid){const d=new Set(S.attempts.filter(a=>a.studentId===sid).map(a=>a.day));let n=0,i=d.has(today())?0:1;while(d.has(dayAgo(i))){n++;i++}return n}
const dueVocab=()=>S.vocab.filter(v=>v.studentId===S.sid&&v.due<=Date.now()).sort((a,b)=>a.due-b.due);
const starRow=(n,mega)=>mega?'<span class="mega">👑 MEGASTAR</span>':'<span class="stars">'+stars(n)+'</span>';

function scoreFrom(res,secs,hints){
  const n=res.length;let combo=0,base=0,mb=0;
  res.forEach((r,i)=>{mb+=100+10*Math.min(i,10);const s=r.status;
    if(s==="correct"){combo++;base+=100+10*Math.min(combo-1,10)}else if(s==="typo"){base+=50;combo=0}else combo=0});
  const fast=secs<=n*25?0.1:secs<=n*45?0.05:0,noH=hints===0?0.1:0,max=mb*1.2;
  const sc=Math.max(0,Math.round(base*(1+(base>0?fast+noH:0))-hints*30)),pct=max?sc/max:0;
  const perfect=n>0&&res.every(r=>r.status==="correct")&&hints===0;
  return{score:sc,max:Math.round(max),stars:pct>=.9?5:pct>=.75?4:pct>=.55?3:pct>=.35?2:pct>=.15?1:0,mega:perfect&&pct>=.97};
}
function recalc(a,ov,adj){
  const res=(a.results||[]).map(r=>({...r,status:ov[r.id]||r.status}));
  const sc=scoreFrom(res,a.seconds||0,a.hints||0);
  return{score:Math.max(0,sc.score+adj),maxScore:sc.max,stars:sc.stars,mega:sc.mega,errors:res.filter(r=>r.status!=="correct").length};
}

const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function aiCall(contents,json=true,system=""){
  const k=localStorage.getItem("gkey")||S.config.key;
  if(!k) throw new Error("Brak klucza Gemini. Nauczyciel musi go wpisać w Ustawieniach (na tym urządzeniu).");
  const m=localStorage.getItem("gmodel")||S.config.model||"gemini-3.5-flash-lite";
  const body={contents,generationConfig:{temperature:json?0.3:0.7}};
  if(json)body.generationConfig.responseMimeType="application/json";
  if(system)body.systemInstruction={parts:[{text:system}]};
  for(let i=0;i<3;i++){
    const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+m+":generateContent?key="+encodeURIComponent(k),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const j=await r.json();
    if(r.status===429||r.status===503){await wait(2500*(i+1));continue}
    if(!r.ok) throw new Error((j.error&&j.error.message)||"Błąd AI");
    const t=((j.candidates||[])[0]?.content?.parts||[]).map(p=>p.text||"").join("");
    return json?JSON.parse(t.replace(/^```json/,"").replace(/```$/,"").trim()):t;
  }
  throw new Error("AI jest przeciążone lub limit darmowych zapytań się wyczerpał. Spróbuj za chwilę.");
}
const ai=p=>aiCall([{role:"user",parts:[{text:p}]}]);
const ctxOf=st=>st?("Uczeń: "+st.name+", poziom "+lvlOf(st)+", dopasowana trudność "+(st.skill||2).toFixed(1)+"/5."+((st.plan&&st.plan.focus)?" Nauczyciel prosi o skupienie na: "+st.plan.focus+".":"")):"";

async function judge(items){
  return ai("Jesteś cierpliwym, dokładnym nauczycielem angielskiego dla Polaka. Sprawdź odpowiedzi ucznia. Dla każdej pozycji: status \"correct\" (odpowiedź równoważna i poprawna, np. pisownia UK/US lub inne poprawne tłumaczenie), \"typo\" (drobna literówka), \"wrong\". category: \"ortografia\",\"słownictwo\",\"gramatyka\" lub \"słuch\". explanation: 1-2 zdania po polsku (dlaczego błąd, znaczenie słowa, jak zapamiętać; przy poprawnej pusty tekst). pl: krótkie polskie znaczenie oczekiwanej odpowiedzi (jeśli to słowo lub fraza), inaczej pusty tekst. tips: 2-3 zdania konkretnych wskazówek do nauki po polsku. Dane: "+JSON.stringify(items)+"\nZwróć JSON: {\"results\":[{\"id\":\"\",\"status\":\"\",\"category\":\"\",\"explanation\":\"\",\"pl\":\"\"}],\"tips\":\"\"}");
}

function buildGaps(lines,wanted){
  const used=new Set(),gaps=[];
  for(const w of wanted){
    const li=Number(w.line);if(!lines[li]||!w.word)continue;
    const tk=tokens(lines[li]);
    const ti=tk.findIndex((x,i)=>x.core&&x.core.toLowerCase()===String(w.word).toLowerCase()&&!used.has(li+":"+i));
    if(ti<0)continue;used.add(li+":"+ti);
    const g={id:"g"+gaps.length,line:li,tok:ti,answer:tk[ti].core};
    if(Array.isArray(w.distractors)&&w.distractors.length)g.options=w.distractors.map(String).slice(0,3);
    gaps.push(g);
  }
  return gaps;
}
function addOptions(gaps){
  gaps.forEach(g=>{if(!g.options||g.options.length<2){g.options=shuffle(gaps.map(x=>x.answer).filter(a=>a.toLowerCase()!==g.answer.toLowerCase())).slice(0,3)}});
  return gaps;
}
function fallbackGaps(lines,n){
  const c=[];lines.forEach((l,li)=>tokens(l).forEach(x=>{if(x.core.length>3)c.push({line:li,word:x.core})}));
  const step=Math.max(1,Math.floor(c.length/n));return c.filter((_,i)=>i%step===0).slice(0,n);
}
async function makeGaps(lines,n,diff,level){
  const numbered=lines.map((l,i)=>i+": "+l).join("\n");
  let gaps=[];
  try{
    const out=await ai("Jesteś nauczycielem angielskiego. Poniżej tekst piosenki (numer linii: tekst). Wybierz DOKŁADNIE "+n+" słów do luk w ćwiczeniu. Trudność piosenki: "+diff+"/5, poziom ucznia ok. "+level+". Wybieraj głównie rzeczowniki, czasowniki i przymiotniki, równomiernie w całej piosence, bez powtórzeń i bez pojedynczych liter. Słowo musi występować w danej linii dokładnie tak, jak jest napisane (bez interpunkcji). Dla każdego słowa podaj też 3 wiarygodne błędne opcje (distractors) do testu wyboru. Zwróć JSON: {\"gaps\":[{\"line\":0,\"word\":\"love\",\"distractors\":[\"live\",\"leave\",\"lose\"]}]}\n\n"+numbered);
    gaps=buildGaps(lines,out.gaps||[]);
  }catch(e){if(/klucza|limit|przeciążone/.test(e.message))throw e}
  if(gaps.length<Math.min(3,n))gaps=buildGaps(lines,fallbackGaps(lines,n));
  return addOptions(gaps);
}
async function genSet(kind,topic,n,level,extra){
  const lv=level||"A2";
  if(kind==="grammar"){
    const o=await ai("Stwórz "+n+" ćwiczeń gramatycznych z angielskiego dla Polaka na poziomie "+lv+(extra?" ("+extra+")":"")+". Temat: "+(topic||"mieszane zagadnienia")+". Każde: zdanie z jedną luką oznaczoną ___, poprawna odpowiedź, 4 opcje (w tym poprawna), wyjaśnienie reguły po polsku (1-2 zdania). Zwróć JSON: {\"items\":[{\"q\":\"She ___ to school.\",\"answer\":\"goes\",\"options\":[\"go\",\"goes\",\"going\",\"gone\"],\"explanation\":\"...\"}]}");
    return (o.items||[]).filter(i=>i.q&&i.answer).map(i=>({q:String(i.q),answer:String(i.answer),options:shuffle([...new Set([...(i.options||[]).map(String),String(i.answer)])]),explanation:i.explanation||""}));
  }
  if(kind==="translate"){
    const o=await ai("Stwórz "+n+" zdań do przetłumaczenia z polskiego na angielski dla ucznia na poziomie "+lv+(extra?" ("+extra+")":"")+". Temat: "+(topic||"codzienne życie")+". Zwróć JSON: {\"items\":[{\"pl\":\"...\",\"en\":\"wzorcowe tłumaczenie\"}]}");
    return (o.items||[]).filter(i=>i.pl&&i.en).map(i=>({pl:String(i.pl),en:String(i.en)}));
  }
  const o=await ai("Stwórz listę "+n+" angielskich słówek lub krótkich zwrotów na poziomie "+lv+" na temat: "+(topic||"codzienne życie")+". Zwróć JSON: {\"items\":[{\"en\":\"...\",\"pl\":\"tłumaczenie\",\"ex\":\"krótkie zdanie przykładowe po angielsku\"}]}");
  return (o.items||[]).filter(i=>i.en&&i.pl).map(i=>({en:String(i.en),pl:String(i.pl),ex:i.ex||""}));
}

async function lookup(word){
  const w=String(word).toLowerCase().replace(/[^a-z']/g,"");if(!w)throw new Error("To nie wygląda na angielskie słowo.");
  const ref=doc(db,"dict",wid(w)),sn=await getDoc(ref);if(sn.exists())return sn.data();
  const o=await ai("Słownik angielsko-polski dla ucznia. Słowo: \""+w+"\". Zwróć JSON: {\"word\":\""+w+"\",\"pl\":\"1-3 najczęstsze polskie tłumaczenia\",\"pos\":\"część mowy po polsku\",\"ipa\":\"wymowa IPA\",\"examples\":[{\"en\":\"zdanie\",\"pl\":\"tłumaczenie\"},{\"en\":\"zdanie\",\"pl\":\"tłumaczenie\"}],\"note\":\"krótka uwaga (formy nieregularne, idiomy, różnice) po polsku lub pusty tekst\"}");
  o.word=w;await setDoc(ref,o);return o;
}
async function addVocab(d,src){
  if(!S.sid||!d||!d.word)return false;const id=S.sid+"_"+wid(d.word);
  if(S.vocab.find(v=>v.id===id))return false;
  await setDoc(doc(db,"vocab",id),{studentId:S.sid,word:String(d.word).toLowerCase(),pl:d.pl||"",pos:d.pos||"",ex:d.examples||d.ex||[],box:1,due:Date.now(),ok:0,bad:0,src:src||"",createdAt:Date.now()});
  return true;
}
