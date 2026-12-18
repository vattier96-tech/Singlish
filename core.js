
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
const cleanLyrics=t=>String(t).replace(/\r/g,"").split("\n").filter(l=>!/^\s*\[.*\]\s*$/.test(l)).join("\n").replace(/\n{3,}/g,"\n\n").trim();
const dObj=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const addDays=(s,n)=>{const x=dObj(s);x.setDate(x.getDate()+n);return x.toLocaleDateString("sv-SE")};
const weekStart=s=>addDays(s,-((dObj(s).getDay()+6)%7));
const DN=["Pn","Wt","Śr","Cz","Pt","Sb","Nd"],DFULL=["niedziela","poniedziałek","wtorek","środa","czwartek","piątek","sobota"],MN=["styczeń","luty","marzec","kwiecień","maj","czerwiec","lipiec","sierpień","wrzesień","październik","listopad","grudzień"];
const fmtD=s=>{const d=dObj(s);return DFULL[d.getDay()]+" "+String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0")};
const norm=s=>String(s==null?"":s).toLowerCase().replace(/[’`]/g,"'").replace(/[^\p{L}\p{N}' ]/gu," ").replace(/\s+/g," ").trim();
const tokens=line=>line.split(/(\s+)/).map(t=>({t,core:t.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu,"")}));
const ytId=u=>{const m=String(u).match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:(/^[\w-]{11}$/.test(String(u).trim())?String(u).trim():"")};
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const wid=w=>String(w).toLowerCase().replace(/[^\p{L}\p{N}]/gu,"_");
const lev=(a,b)=>{const m=[];for(let i=0;i<=a.length;i++){m[i]=[i]}for(let j=0;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]};
const KIND={song:["🎵","Piosenka"],vocab:["📚","Słownictwo"],grammar:["✏️","Gramatyka"],translate:["🌍","Tłumaczenia"],review:["🔁","Powtórka"],path:["🐓","Kurs"],pron:["🎤","Wymowa"]};
const RANKS=[[0,"Debiutant"],[1500,"Fan"],[4000,"Performer"],[8000,"Gwiazda"],[15000,"Superstar"],[30000,"Legenda"]];
const LANGS={en:{n:"angielski",g:"angielskiego",adv:"po angielsku",flag:"🇬🇧",sr:"en-US"},es:{n:"hiszpański",g:"hiszpańskiego",adv:"po hiszpańsku",flag:"🇪🇸",sr:"es-ES"},de:{n:"niemiecki",g:"niemieckiego",adv:"po niemiecku",flag:"🇩🇪",sr:"de-DE"},fr:{n:"francuski",g:"francuskiego",adv:"po francusku",flag:"🇫🇷",sr:"fr-FR"},it:{n:"włoski",g:"włoskiego",adv:"po włosku",flag:"🇮🇹",sr:"it-IT"},pt:{n:"portugalski",g:"portugalskiego",adv:"po portugalsku",flag:"🇵🇹",sr:"pt-PT"}};
const langOf=x=>LANGS[(x&&x.lang)||"en"]||LANGS.en;
const myLang=()=>langOf(me());
const myCode=()=>(me()&&me().lang)||"en";
const LEVELS=["A1","A2","B1","B2","C1","C2"];
const newCr=()=>({sq:"",found:null,rep:[],weeks:"1",lang:"en",kind:"song",title:"",url:"",text:"",diff:"3",n:"12",date:today(),mode:"gaps",gapMode:"auto",assigned:[],level:"A2",topic:"",count:"8",manual:"",picks:{}});
const S={role:localStorage.getItem("role")||"",sid:localStorage.getItem("sid")||"",auto:null,songs:[],sets:[],paths:[],students:[],attempts:[],vocab:[],config:{},page:"home",tpage:"panel",tstu:"",day:today(),play:null,rev:null,pron:null,chat:[],chatBusy:false,cr:newCr(),cal:{sel:today(),mode:"week",f:"",copyFor:"",copyDates:[]},tf:{sid:"",kind:"",unrev:""},tmp:{},err:""};

const fail=e=>{S.err="Błąd bazy danych: "+e.message;render(true)};
const sub=(n,k)=>onSnapshot(collection(db,n),s=>{S[k]=s.docs.map(d=>({id:d.id,...d.data()}));render()},fail);
sub("songs","songs");sub("sets","sets");sub("students","students");sub("attempts","attempts");sub("vocab","vocab");sub("paths","paths");
onSnapshot(doc(db,"settings","config"),s=>{S.config=s.data()||{};render()},fail);
onSnapshot(doc(db,"settings","auto"),s=>{S.auto=s.data()||null;render()},fail);

const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),3200)};
const sheet=h=>{const s=$("#sheet");s.innerHTML='<div class="bk" data-act="closeSheet"></div><div class="pan">'+h+'<button class="btn sec full" data-act="closeSheet" style="margin-top:10px">Zamknij</button></div>';s.classList.add("on")};
const closeSheet=()=>$("#sheet").classList.remove("on");

const me=()=>S.students.find(s=>s.id===S.sid);
const stu=id=>S.students.find(s=>s.id===id);
const tasks=()=>[...S.songs.map(s=>({...s,type:"song"})),...S.sets.map(s=>({...s,type:s.kind}))];
const forMe=t=>!t.draft&&(t.lang||"en")===myCode()&&(!t.assignedTo||!t.assignedTo.length||t.assignedTo.includes(S.sid));
const best=(t,sid)=>S.attempts.filter(a=>a.studentId===(sid||S.sid)&&a.taskId===t.id).reduce((m,a)=>(!m||a.score>m.score)?a:m,null);
const est=(a,r)=>(a.overrides&&a.overrides[r.id])||r.status;
const errN=a=>(a.results||[]).filter(r=>est(a,r)!=="correct").length;
const lvlOf=st=>(st&&(st.levelManual||st.level))||"A1";
const kindOf=a=>a.kind||"song";
function xpOf(sid){const m={};S.attempts.forEach(a=>{if(a.studentId!==sid||String(a.taskId).startsWith("adhoc"))return;if(m[a.taskId]==null||a.score>m[a.taskId])m[a.taskId]=a.score});const st=stu(sid);return Object.values(m).reduce((x,y)=>x+y,0)+((st&&st.xpExtra)||0)}
function rankOf(xp){let i=0;RANKS.forEach((r,k)=>{if(xp>=r[0])i=k});const n=RANKS[i+1];return{name:RANKS[i][1],from:RANKS[i][0],next:n?n[0]:null}}
function streakOf(sid){const d=new Set(S.attempts.filter(a=>a.studentId===sid&&a.kind!=="path").map(a=>a.day));let n=0,i=d.has(today())?0:1;while(d.has(dayAgo(i))){n++;i++}return n}
const dueVocab=()=>S.vocab.filter(v=>v.studentId===S.sid&&(v.lang||"en")===myCode()&&!v.mastered&&v.due<=Date.now()).sort((a,b)=>a.due-b.due);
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
  if(json){body.generationConfig.responseMimeType="application/json";body.generationConfig.maxOutputTokens=16384}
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
const ctxOf=st=>st?("Uczeń: "+st.name+", uczy się języka: "+langOf(st).n+", poziom "+lvlOf(st)+", dopasowana trudność "+(st.skill||2).toFixed(1)+"/5."+((st.plan&&st.plan.focus)?" Nauczyciel prosi o skupienie na: "+st.plan.focus+".":"")):"";

async function judge(items,lg){
  lg=lg||LANGS.en;
  return ai("Jesteś cierpliwym, dokładnym nauczycielem "+lg.g+" dla Polaka. Sprawdź odpowiedzi ucznia (język nauki: "+lg.n+"). Dla każdej pozycji: status \"correct\" (odpowiedź równoważna i poprawna, np. wariant pisowni lub inne poprawne tłumaczenie), \"typo\" (drobna literówka lub brak znaków diakrytycznych/akcentów), \"wrong\". category: \"ortografia\",\"słownictwo\",\"gramatyka\" lub \"słuch\". explanation: 1-2 zdania po polsku (dlaczego błąd, znaczenie słowa, jak zapamiętać; przy poprawnej pusty tekst). pl: krótkie polskie znaczenie oczekiwanej odpowiedzi (jeśli to słowo lub fraza), inaczej pusty tekst. tips: 2-3 zdania konkretnych wskazówek do nauki po polsku. Dane: "+JSON.stringify(items)+"\nZwróć JSON: {\"results\":[{\"id\":\"\",\"status\":\"\",\"category\":\"\",\"explanation\":\"\",\"pl\":\"\"}],\"tips\":\"\"}");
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
async function makeGaps(lines,n,diff,level,lg){
  lg=lg||LANGS.en;
  const numbered=lines.map((l,i)=>i+": "+l).join("\n");
  let gaps=[];
  try{
    const out=await ai("Jesteś nauczycielem "+lg.g+". Poniżej tekst piosenki (język: "+lg.n+"; numer linii: tekst). Wybierz DOKŁADNIE "+n+" słów do luk w ćwiczeniu. Trudność piosenki: "+diff+"/5, poziom ucznia ok. "+level+". Wybieraj głównie rzeczowniki, czasowniki i przymiotniki, równomiernie w całej piosence, bez powtórzeń i bez pojedynczych liter. Słowo musi występować w danej linii dokładnie tak, jak jest napisane (bez interpunkcji). Dla każdego słowa podaj też 3 wiarygodne błędne opcje (distractors) do testu wyboru. Zwróć JSON: {\"gaps\":[{\"line\":0,\"word\":\"słowo\",\"distractors\":[\"a\",\"b\",\"c\"]}]}\n\n"+numbered);
    gaps=buildGaps(lines,out.gaps||[]);
  }catch(e){if(/klucza|limit|przeciążone/.test(e.message))throw e}
  if(gaps.length<Math.min(3,n))gaps=buildGaps(lines,fallbackGaps(lines,n));
  return addOptions(gaps);
}
async function genSet(kind,topic,n,level,extra,lg){
  lg=lg||LANGS.en;
  const lv=level||"A2";
  if(kind==="grammar"){
    const o=await ai("Stwórz "+n+" ćwiczeń gramatycznych z języka "+lg.g+" dla Polaka na poziomie "+lv+(extra?" ("+extra+")":"")+". Temat: "+(topic||"mieszane zagadnienia")+". Każde: zdanie w języku "+lg.n+" z jedną luką oznaczoną ___, poprawna odpowiedź, 4 opcje (w tym poprawna), wyjaśnienie reguły po polsku (1-2 zdania). Zwróć JSON: {\"items\":[{\"q\":\"zdanie z ___\",\"answer\":\"...\",\"options\":[\"a\",\"b\",\"c\",\"d\"],\"explanation\":\"...\"}]}");
    return (o.items||[]).filter(i=>i.q&&i.answer).map(i=>({q:String(i.q),answer:String(i.answer),options:shuffle([...new Set([...(i.options||[]).map(String),String(i.answer)])]),explanation:i.explanation||""}));
  }
  if(kind==="translate"){
    const o=await ai("Stwórz "+n+" zdań do przetłumaczenia z polskiego na "+lg.n+" dla ucznia na poziomie "+lv+(extra?" ("+extra+")":"")+". Temat: "+(topic||"codzienne życie")+". W polu en podaj wzorcowe tłumaczenie w języku "+lg.n+". Zwróć JSON: {\"items\":[{\"pl\":\"...\",\"en\":\"wzorcowe tłumaczenie\"}]}");
    return (o.items||[]).filter(i=>i.pl&&i.en).map(i=>({pl:String(i.pl),en:String(i.en)}));
  }
  const o=await ai("Stwórz listę "+n+" słówek lub krótkich zwrotów w języku: "+lg.n+", na poziomie "+lv+" na temat: "+(topic||"codzienne życie")+". W polu en podaj słówko w języku "+lg.n+". Zwróć JSON: {\"items\":[{\"en\":\"...\",\"pl\":\"tłumaczenie na polski\",\"ex\":\"krótkie zdanie przykładowe "+lg.adv+"\"}]}");
  return (o.items||[]).filter(i=>i.en&&i.pl).map(i=>({en:String(i.en),pl:String(i.pl),ex:i.ex||""}));
}

async function lookup(word,lg){
  lg=lg||myLang();
  const w=String(word).toLowerCase().replace(/[^\p{L}']/gu,"");if(!w)throw new Error("To nie wygląda na słowo.");
  const lk=lg===LANGS.en?wid(w):Object.keys(LANGS).find(k=>LANGS[k]===lg)+"_"+wid(w),ref=doc(db,"dict",lk),sn=await getDoc(ref);if(sn.exists())return sn.data();
  const o=await ai("Słownik "+lg.n+"-polski dla ucznia. Słowo ("+lg.n+"): \""+w+"\". Zwróć JSON: {\"word\":\""+w+"\",\"pl\":\"1-3 najczęstsze polskie tłumaczenia\",\"pos\":\"część mowy po polsku\",\"ipa\":\"wymowa IPA\",\"pronPl\":\"przybliżona wymowa zapisana polskimi literami\",\"examples\":[{\"en\":\"zdanie w języku "+lg.n+"\",\"pl\":\"tłumaczenie\"},{\"en\":\"zdanie\",\"pl\":\"tłumaczenie\"}],\"note\":\"krótka uwaga (formy nieregularne, rodzaj, idiomy) po polsku lub pusty tekst\"}");
  o.word=w;await setDoc(ref,o);return o;
}
async function addVocab(d,src){
  if(!S.sid||!d||!d.word)return false;const id=S.sid+"_"+wid(d.word);
  if(S.vocab.find(v=>v.id===id))return false;
  await setDoc(doc(db,"vocab",id),{studentId:S.sid,word:String(d.word).toLowerCase(),pl:d.pl||"",pos:d.pos||"",ex:d.examples||d.ex||[],box:1,due:Date.now(),ok:0,bad:0,lang:myCode(),src:src||"",createdAt:Date.now()});
  return true;
}
