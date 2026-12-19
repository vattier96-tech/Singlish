
const els={};
const el=id=>els[id]||(els[id]={innerHTML:"",value:"",dataset:{},style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},focus(){},querySelector(){return null},querySelectorAll(){return[]},scrollIntoView(){},remove(){},appendChild(){},setAttribute(){},getAttribute(){return null},textContent:""});
globalThis.document={querySelector:s=>el(s),getElementById:i=>el("#"+i),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el("x"+Math.random()),body:el("body"),documentElement:el("html"),head:el("head"),title:"",hidden:false};
globalThis.window=globalThis;globalThis.addEventListener=()=>{};globalThis.scrollTo=()=>{};
const ls={};globalThis.localStorage={getItem:k=>ls[k]??null,setItem:(k,v)=>{ls[k]=String(v)},removeItem:k=>{delete ls[k]}};
globalThis.navigator={userAgent:"node",clipboard:{writeText:async()=>{}},mediaDevices:{}};
globalThis.speechSynthesis={speak(u){},cancel(){},getVoices:()=>[],addEventListener(){}};
globalThis.SpeechSynthesisUtterance=function(t){this.text=t};
const mk=()=>new Proxy(function(){},{get:(t,k)=>k==="then"?undefined:mk(),apply:()=>mk(),set:()=>true});
globalThis.AudioContext=function(){return mk()};globalThis.webkitAudioContext=globalThis.AudioContext;
globalThis.matchMedia=()=>({matches:false});globalThis.requestAnimationFrame=f=>setTimeout(f,0);
globalThis.confirm=()=>true;globalThis.alert=()=>{};globalThis.prompt=()=>null;
globalThis.location={href:"x",search:"",hash:""};globalThis.history={replaceState(){}};
const initializeApp=()=>({}),getFirestore=()=>({}),collection=(d,n)=>({n}),doc=(d,c,i)=>({c,i}),increment=n=>n;
globalThis.__upd=[];
const addDoc=async()=>({id:"n"}),setDoc=async()=>{},getDoc=async()=>({exists:()=>false}),updateDoc=async(r,d)=>{globalThis.__upd.push([r,d])},deleteDoc=async()=>{},onSnapshot=()=>()=>{};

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
const S={role:localStorage.getItem("role")||"",sid:localStorage.getItem("sid")||"",auto:null,cwords:[],songs:[],sets:[],paths:[],students:[],attempts:[],vocab:[],config:{},page:"home",tpage:"panel",tstu:"",day:today(),play:null,rev:null,pron:null,chat:[],chatBusy:false,cr:newCr(),cal:{sel:today(),mode:"week",f:"",copyFor:"",copyDates:[]},tf:{sid:"",kind:"",unrev:""},tmp:{},err:""};

const fail=e=>{S.err="Błąd bazy danych: "+e.message;render(true)};
const sub=(n,k)=>onSnapshot(collection(db,n),s=>{S[k]=s.docs.map(d=>({id:d.id,...d.data()}));render()},fail);
sub("songs","songs");sub("sets","sets");sub("students","students");sub("attempts","attempts");sub("vocab","vocab");sub("paths","paths");sub("cwords","cwords");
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
function rankOf(xp){const l=levelOf(xp);return{name:"Lv. "+l.lv+" · "+l.title,from:l.from,next:l.to}}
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
  const okc=res.filter(r=>r.status==="correct").length,ratio=n?(okc+0.5*res.filter(r=>r.status==="typo").length)/n:0;
  return{score:sc,max:Math.round(max),stars:n>0&&okc===n?5:ratio<=0?0:ratio>=.85?4:ratio>=.65?3:ratio>=.4?2:1,mega:perfect&&pct>=.97};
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

function rooster(mood,size){
  size=size||100;mood=mood||"normal";
  const fluff='<circle cx="100" cy="138" r="50"/><circle cx="66" cy="148" r="28"/><circle cx="134" cy="148" r="28"/><circle cx="100" cy="166" r="32"/><circle cx="160" cy="116" r="22"/><circle cx="170" cy="94" r="17"/><circle cx="154" cy="136" r="19"/>';
  const head='<circle cx="94" cy="70" r="32"/><circle cx="94" cy="34" r="24"/><circle cx="73" cy="44" r="17"/><circle cx="115" cy="44" r="17"/><circle cx="94" cy="20" r="15"/><circle cx="63" cy="84" r="17"/><circle cx="125" cy="84" r="17"/><circle cx="94" cy="102" r="15"/>';
  const eyes=(mood==="happy"||mood==="proud")?'<path d="M75 70q7-10 14 0M99 70q7-10 14 0" stroke="#1f2340" stroke-width="3.6" fill="none" stroke-linecap="round"/>':'<circle cx="82" cy="70" r="5.6" fill="#1f2340"/><circle cx="106" cy="70" r="5.6" fill="#1f2340"/><circle cx="84" cy="68" r="1.9" fill="#fff"/><circle cx="108" cy="68" r="1.9" fill="#fff"/>';
  const sad=mood==="sad"?'<path d="M72 59l16 6M116 59l-16 6" stroke="#1f2340" stroke-width="3" stroke-linecap="round"/><path d="M78 80q-4 8 0 13" stroke="#7dd3fc" stroke-width="3.2" fill="none" stroke-linecap="round"/>':'';
  const beak=(mood==="happy"||mood==="talk"||mood==="proud")?'<path d="M85 80h18l-9 15z" fill="#f59e0b"/><path d="M87 87h14l-7 9z" fill="#ef4444" opacity=".9"/>':'<path d="M85 80h18l-9 13z" fill="#f59e0b"/>';
  const feet='<g fill="#fff" stroke="#dfe3f3" stroke-width="3"><circle cx="78" cy="192" r="13"/><circle cx="122" cy="192" r="13"/></g><g stroke="#7a5a7e" stroke-width="3" stroke-linecap="round"><path d="M68 201l-3 5M78 203v6M88 201l3 5M112 201l-3 5M122 203v6M132 201l3 5"/></g>';
  return '<svg class="rooster" viewBox="0 0 200 212" width="'+size+'" height="'+Math.round(size*1.06)+'" xmlns="http://www.w3.org/2000/svg" aria-label="Darek, biały kogut Silkie"><ellipse cx="100" cy="207" rx="56" ry="5" fill="rgba(0,0,0,.28)"/>'+feet
   +'<g fill="#dfe3f3" stroke="#dfe3f3" stroke-width="5">'+fluff+'</g><g fill="#fff">'+fluff+'</g><ellipse cx="118" cy="140" rx="21" ry="29" fill="#eef1fb" transform="rotate(-14 118 140)"/>'
   +'<g fill="#dfe3f3" stroke="#dfe3f3" stroke-width="5">'+head+'</g><g fill="#fff">'+head+'</g>'
   +'<ellipse cx="94" cy="50" rx="10" ry="6" fill="#9d2e63"/><circle cx="64" cy="76" r="4.6" fill="#2dd4bf"/><circle cx="124" cy="76" r="4.6" fill="#2dd4bf"/>'
   +'<ellipse cx="94" cy="99" rx="4.6" ry="6.5" fill="#a21f4a"/>'+eyes+sad+beak
   +roosterExtra(mood)+(mood==="talk"?'<path d="M136 70q8 8 0 16M146 64q13 14 0 28" stroke="#22d3ee" stroke-width="3" fill="none" stroke-linecap="round"/>':'')+'</svg>';
}

function baltazar(mood,size){
  size=size||100;mood=mood||"stern";
  const eyes=mood==="smug"?'<path d="M72 66q8-7 16 0M93 66q8-7 16 0" stroke="#1f2340" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M70 55q9-3 18 0M93 55q9-3 18 0" stroke="#4b5057" stroke-width="4.5" fill="none" stroke-linecap="round"/>':'<circle cx="80" cy="64" r="5" fill="#f59e0b"/><circle cx="101" cy="64" r="5" fill="#f59e0b"/><circle cx="80" cy="64" r="2.6" fill="#1f2340"/><circle cx="101" cy="64" r="2.6" fill="#1f2340"/>'+(mood==="angry"?'<path d="M67 49l23 11M114 49l-23 11" stroke="#3b4046" stroke-width="5.5" stroke-linecap="round"/>':'<path d="M68 54l21 6M113 54l-21 6" stroke="#4b5057" stroke-width="5" stroke-linecap="round"/>');
  const beak=mood==="angry"?'<path d="M83 73h18l-9 7z" fill="#e0a82e"/><path d="M85 82h14l-7 9z" fill="#e0a82e"/><path d="M86 80h12l-6 4z" fill="#8c1d18"/>':'<path d="M84 74h16l-8 13z" fill="#e0a82e"/>';
  return '<svg class="rooster" viewBox="0 0 200 212" width="'+size+'" height="'+Math.round(size*1.06)+'" xmlns="http://www.w3.org/2000/svg" aria-label="Prokurator Baltazar"><ellipse cx="100" cy="207" rx="62" ry="5" fill="rgba(0,0,0,.28)"/>'
  +'<path d="M150 120q38-10 42 30q-14 14-42 6z" fill="#3f444a"/><path d="M148 108q30-26 40 4q-18 6-40 6z" fill="#565c63"/>'
  +'<ellipse cx="76" cy="186" rx="15" ry="20" fill="#8d9399"/><ellipse cx="124" cy="186" rx="15" ry="20" fill="#8d9399"/><path d="M64 178h24M64 187h24M112 178h24M112 187h24" stroke="#5f656c" stroke-width="2.5" stroke-linecap="round"/><g stroke="#e0a82e" stroke-width="4" stroke-linecap="round"><path d="M66 203l-5 4M76 205v5M86 203l5 4M114 203l-5 4M124 205v5M134 203l5 4"/></g>'
  +'<ellipse cx="100" cy="138" rx="64" ry="56" fill="#9ca3ab"/><g stroke="#6c737b" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M52 120q10 6 20 0M112 118q10 6 20 0M60 146q10 6 20 0M92 156q10 6 20 0M124 150q10 6 20 0M72 172q10 6 20 0M106 176q10 6 20 0"/></g>'
  +'<ellipse cx="132" cy="142" rx="24" ry="33" fill="#7f868e" transform="rotate(-14 132 142)"/><g stroke="#5f656c" stroke-width="3" fill="none" stroke-linecap="round"><path d="M118 130q10 5 20 0M120 146q10 5 20 0M122 162q10 5 18 0"/></g>'
  +'<g fill="#d9dde2"><circle cx="92" cy="96" r="24"/><circle cx="72" cy="104" r="16"/><circle cx="112" cy="104" r="16"/></g>'
  +'<path d="M54 110q46 26 92 0l8 44q-54 28-108 0z" fill="#14161c"/><path d="M76 106q24 16 48 0" stroke="#2fbf71" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M88 112l12 32 12-32z" fill="#22a35a" stroke="#0f6b3a" stroke-width="1.8"/><path d="M93 120l7 9 7-9M95 132l5 7 5-7" stroke="#0f6b3a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
  +'<circle cx="132" cy="140" r="9.5" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><text x="132" y="145" text-anchor="middle" font-size="14" font-weight="800" fill="#7a3d00">§</text>'
  +'<circle cx="90" cy="66" r="28" fill="#d9dde2"/><g fill="#c0392b"><circle cx="79" cy="40" r="6.5"/><circle cx="90" cy="36" r="7"/><circle cx="101" cy="40" r="6.5"/></g><ellipse cx="89" cy="93" rx="4" ry="7" fill="#b3261e"/>'
  +eyes+'<g fill="rgba(255,255,255,.16)" stroke="#1f2340" stroke-width="2.4"><circle cx="80" cy="64" r="9.5"/><circle cx="101" cy="64" r="9.5"/></g><path d="M89.5 64h2" stroke="#1f2340" stroke-width="2.4"/>'+beak+'</svg>';
}
const qpick=(arr,seed)=>arr[Math.abs([...String(seed)].reduce((a,c)=>(a*31+c.charCodeAt(0))|0,7))%arr.length];
const BQ={
 introTest:["Szanowny uczniu! Tu Prokurator Baltazar. Oskarżam Cię o to, że umiesz więcej, niż myślisz — albo mniej. Test pokaże! Wszystko, co powiesz, może zostać użyte przeciwko Tobie… w następnej lekcji.","Proszę wstać, sąd idzie! A właściwie kogut. Prokurator Baltazar rozpoczyna rozprawę zwaną testem jednostki. Zarzut: podejrzenie o znajomość materiału. Jak się uczeń przyznaje?"],
 introGram:["Jestem Prokurator Baltazar, strażnik gramatyki. Gdzie błąd, tam ja. Zaczynamy rozprawę… khm, lekcję.","Prokurator Baltazar na posterunku! Czuwam nad każdą końcówką, każdym szykiem zdania i każdym przecinkiem. Uczeń ma prawo zachować milczenie — ale w gramatyce to nie pomaga."],
 askTest:["Sprawa nr {n}. Oskarżony proszony o odpowiedź.","Pytanie {n}. Pamiętaj: wszystko, co powiesz, może być użyte przeciwko Tobie.","Proszę o ciszę na sali! Pytanie {n} w toku.","Szanowny Sądzie, pytanie {n}. Uczeń już się poci.","Wysoki Sądzie… to znaczy ja. Pytanie {n}!"],
 okTest:["Zarzut oddalony… tym razem.","Dowód obrony przyjęty. Skrzydło mi drży ze wzruszenia.","Prokurator nie ma pytań. To się rzadko zdarza.","Hm. Poprawnie. Odnotowuję w aktach, mrucząc niechętnie.","Uczeń dobrze odpowiada. Podejrzane. Będę obserwował."],
 badTest:["Sprzeciw! Błąd wpisany do protokołu.","Obrona leży, oskarżenie się cieszy.","To pójdzie na rozprawę główną, czyli do Powtórki błędów.","Ojojoj. Kodeks Kogucich Praw jasno mówi inaczej.","Dowód winy: błąd w odpowiedzi. Proszę zapamiętać."],
 askGram:["Gramatyka nie wybacza. Ja też nie.","Paragraf pierwszy: zdanie musi mieć sens. Paragraf drugi: patrz paragraf pierwszy.","Uwaga na końcówki. Koguty widzą wszystko.","Czy uczeń zna odmianę? Zaraz się przekonamy.","Pamiętaj o szyku zdania — Baltazar pamięta."],
 okGram:["Gramatyka się zgadza. Prokurator się nie zgadza, ale nic nie poradzi.","Brak zarzutów. Na razie.","Dobrze… za dobrze. Podejrzane.","Poprawnie. Odnotowuję w aktach."],
 badGram:["Sprzeciw! Ta końcówka to wykroczenie.","Wnoszę o poprawkę! Kodeks Gramatyczny mówi inaczej.","Kogut Baltazar kręci głową. A ma ją dużą.","Błąd w zdaniu to wykroczenie drobne, ale uporczywe."]
};
function lessonKind(L){
  const P=pathOf();if(!P||L.side||L.u==null)return"";
  const un=(P.units||[])[L.u]||{},role=(un.roles||[])[L.l],title=String(L.title||"");
  if(role==="test"||/^test/i.test(title))return"test";
  if(role==="grammar"||role==="grammardrill"||role==="grammardrill2"||/gramat/i.test(title))return"grammar";
  return"";
}

function chromcia(mood,size){
  size=size||64;
  const legL=["M84 66Q50 36 14 50","M80 76Q40 62 8 80","M80 88Q42 98 10 116","M86 98Q58 126 28 140"];
  const mir=p=>p.replace(/([MQ])?(\d+) (\d+)/g,(m,c,x,y)=>(c||"")+(200-x)+" "+y);
  const legs=[...legL,...legL.map(mir)];
  const L1=legs.map(d=>'<path d="'+d+'" stroke="#1d4ed8" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join("");
  const L2=legs.map(d=>'<path d="'+d+'" stroke="#60a5fa" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join("");
  return '<svg class="rooster" viewBox="0 0 200 150" width="'+size+'" height="'+Math.round(size*.75)+'" xmlns="http://www.w3.org/2000/svg" aria-label="Chromcia, adwokat"><ellipse cx="100" cy="146" rx="52" ry="4" fill="rgba(0,0,0,.25)"/>'+L1+L2
  +'<ellipse cx="100" cy="108" rx="31" ry="27" fill="#ea580c"/><ellipse cx="92" cy="100" rx="14" ry="10" fill="#fb923c" opacity=".7"/><g stroke="#fdba74" stroke-width="2" stroke-linecap="round"><path d="M80 118l-4 5M92 126l-2 6M108 126l2 6M120 118l4 5M100 130v6"/></g>'
  +'<ellipse cx="100" cy="72" rx="25" ry="23" fill="#4ade80" stroke="#16a34a" stroke-width="3"/><ellipse cx="94" cy="64" rx="10" ry="7" fill="#86efac" opacity=".7"/>'
  +'<path d="M96 80l-2 7M104 80l2 7" stroke="#7c2d12" stroke-width="3.2" stroke-linecap="round"/>'
  +'<circle cx="90" cy="64" r="7" fill="#fff"/><circle cx="110" cy="64" r="7" fill="#fff"/><circle cx="91" cy="65" r="3.6" fill="#111827"/><circle cx="111" cy="65" r="3.6" fill="#111827"/><circle cx="100" cy="55" r="2.2" fill="#111827"/><circle cx="82" cy="57" r="2" fill="#111827"/><circle cx="118" cy="57" r="2" fill="#111827"/>'
  +(mood==="sly"?'<path d="M82 52l14 5M118 52l-14 5" stroke="#14532d" stroke-width="3.6" stroke-linecap="round"/><path d="M93 77q8 5 15-1" stroke="#7c2d12" fill="none" stroke-width="2.4" stroke-linecap="round"/>':'')
  +'<path d="M88 84h24l-3 7h-18z" fill="#111827"/><rect x="94" y="86" width="5" height="9" fill="#fff" stroke="#111827" stroke-width="1"/><rect x="101" y="86" width="5" height="9" fill="#fff" stroke="#111827" stroke-width="1"/></svg>';
}
const BPAIRS=[
 {b:"Sprzeciw! Uczeń popełnił błąd. Poprawnie: „{ans}”. Dowód nr 1!",c:"Dowód nr 1 to jedna literka, Panie Prokuratorze. Mój klient miał ciężki dzień — a Pan nie ma nawet kolan.",r:"Koguty mają kolana! Tylko pod piórami!"},
 {b:"To przestępstwo gramatyczne pierwszego stopnia!",c:"Pierwszego stopnia? Pan by i przecinek wsadził za kratki… z pierzem.",r:"Kto to widział, żeby pająk pouczał prokuratora!"},
 {b:"Kodeks Kogucich Praw jasno stwierdza: błąd to błąd.",c:"Kodeks Kogucich Praw to dwie kartki gdakania. Mój klient ma osiem nóg i każda się uczy.",r:"Dwie kartki?! To lektura obowiązkowa!"},
 {b:"Wnoszę o dożywotnie powtórki!",c:"Dożywotnie? Proszę o karę łagodniejszą: jedna herbata i jeszcze jedna próba.",r:"Herbata nie jest przewidziana w Kodeksie… no dobrze, niech będzie."},
 {b:"Dowód winy: odpowiedź niezgodna z gramatyką!",c:"A mój dowód jest taki, że Pan ma jeden argument: krzyczeć „sprzeciw”.",r:"SPRZECIW! …no właśnie."},
 {b:"Uczeń nie zna odmiany! Hańba!",c:"Hańba to nosić żabot w kolorze szczawiu. Mój klient tylko się pomylił.",r:"To kolor sprawiedliwości! Szczaw sprawiedliwości."},
 {b:"Wnoszę o ukaranie za nieuwagę!",c:"Nieuwagę? Pan Prokurator pół rozprawy gdacze do siebie.",r:"To nie gdakanie, to ekspertyza."},
 {b:"Błąd jest błędem, nawet gdy uczeń ma dobre intencje.",c:"Intencje to okoliczność łagodząca, Wysoki Kogucie. Art. 8 Kodeksu Pająków: ośmiu wolno więcej.",r:"Pająków nie obowiązuje żaden kodeks!"},
 {b:"Zero tolerancji dla błędów!",c:"Zero? Chyba pierwszy raz widzi Pan kogoś, kto się uczy.",r:"Widziałem. Dwa razy. Nie polubiłem."},
 {b:"Uczeń ma tylko jedną drogę: poprawić się!",c:"Zgoda! Właśnie to mój klient zaraz zrobi. Proszę o przerwę na kawę.",r:"Kawa dla koguta? Tylko bezkofeinowa."}
];
function balStrip(L,ex,chk,rs){
  const k=lessonKind(L);if(!k)return"";
  const bad=chk&&!rs.ok,key=(chk?(rs.ok?"ok":"bad"):"ask")+(k==="test"?"Test":"Gram"),seed=(ex.id||"")+"|"+L.i+"|"+key;
  const pr=bad?qpick(ex.answer?BPAIRS:BPAIRS.slice(1),seed):null;
  const line=bad?pr.b.replace("{ans}",ex.answer||""):qpick(BQ[key],seed).replace("{n}",L.i+1);
  const mood=chk?(rs.ok?"smug":"angry"):"stern";
  let h='<div class="row c nw" style="margin:2px 0 14px"><div style="flex:none" data-act="balTap">'+baltazar(mood,58)+'</div><div class="fb'+(chk&&rs.ok?" correct":"")+'" style="flex:3;margin:0"><b>Prokurator Baltazar:</b> '+esc(line)+'</div></div>';
  if(bad)h+='<div class="cwin"><div class="bar"><span>🕷️ Obrona</span><span>adwokat Chromcia</span></div><div class="bd"><div style="flex:none" data-act="chromTap">'+chromcia("sly",70)+'</div><div><b>Chromcia:</b> '+esc(pr.c)+'<div class="mut" style="margin-top:6px">🐓 Prokurator Baltazar: '+esc(pr.r)+'</div></div></div></div>';
  return h;
}
function balSfx(ok){
  if(!lessonKind(S.les))return;
  if(ok)setTimeout(()=>sfx("bal"),260);
  else{setTimeout(()=>sfx("balAngry"),260);setTimeout(()=>sfx("spider"),1500)}
}
function balIntro(L){
  const k=lessonKind(L);if(!k||L.ci!==0)return"";
  return'<div class="fb" style="margin-bottom:10px">'+esc(qpick(k==="test"?BQ.introTest:BQ.introGram,L.title))+'</div>';
}
function winHead(L){
  if(lessonKind(L)!=="test")return mascotHtml(starMood(L.stars),130)+'<h1>'+(L.stars===0?"Kogut wściekły!":L.stars===5?"Perfekcyjnie!":"Lekcja ukończona!")+'</h1>';
  const v=L.stars>=4?["smug","Uniewinniony z braku dowodów winy. Sąd jest zawiedziony — tak dobrze to nie powinno pójść.","Wyrok: UNIEWINNIONY"]:L.stars>=2?["stern","Wina niewielka, ale jednak jest. Kara: dwie powtórki słówek i jedna filiżanka herbaty.","Wyrok: WARUNKOWO UNIEWINNIONY"]:["angry","Winny! Skazuję na Powtórkę błędów (art. 1 §1 Kodeksu Kogucich Praw). Wyrok uprawomocnia się natychmiast.","Wyrok: WINNY"];
  return baltazar(v[0],130)+'<h1>'+v[2]+' ⚖️</h1><div class="fb" style="text-align:left"><b>Prokurator Baltazar:</b> '+esc(v[1])+'</div>';
}
function failHead(L){
  if(lessonKind(L)!=="test")return mascotHtml("sad",130)+'<h1>Zabrakło serduszek</h1><div class="mut">Nic się nie stało — spróbuj jeszcze raz. Ćwiczenia zostają te same, więc będzie łatwiej!</div>';
  return baltazar("angry",130)+'<h1>Skazany! ⚖️</h1><div class="fb" style="text-align:left"><b>Prokurator Baltazar:</b> Zabrakło serduszek, czyli linii obrony. Wnoszę o ponowną rozprawę — ćwiczenia zostają te same, więc tym razem pójdzie lepiej. Sąd się nie obrazi.</div>';
}

const lvCost=k=>Math.round(20+4*k+0.08*k*k);
const LV_T=(()=>{const a=[0];for(let k=1;k<100;k++)a.push(a[k-1]+lvCost(k));return a})();
const lvTitle=n=>n>=100?"Kogut Kogutów 👑":n>=90?"Legenda kurnika":n>=70?"Mistrz grzędy":n>=50?"Weteran grzędy":n>=35?"Kogut kurnika":n>=20?"Kogut z charakterem":n>=10?"Młody kogut":n>=5?"Kurczaczek":"Pisklę 🐣";
function levelOf(xp){
  let lv=1;while(lv<100&&xp>=LV_T[lv])lv++;
  const from=LV_T[lv-1],to=lv<100?LV_T[lv]:null;
  return{lv,from,to,into:xp-from,need:to?to-from:0,pct:to?Math.max(0,Math.min(100,Math.round(100*(xp-from)/(to-from)))):100,title:lvTitle(lv)};
}
const courseXp=sid=>S.paths.filter(p=>p.studentId===sid).reduce((a,p)=>a+(p.xp||0),0);
const totalXp=sid=>Math.round(xpOf(sid)/20)+courseXp(sid);
const starsFromRatio=(c,n)=>{if(!n||c<=0)return 0;const r=c/n;return r>=1?5:r>=.85?4:r>=.65?3:r>=.4?2:1};
const starsFromPct=p=>p<=0?0:p>=92?5:p>=75?4:p>=55?3:p>=30?2:1;
const starMood=n=>n<=0?"rage":n===1?"sad":n===2?"normal":n<5?"happy":"proud";
const STAR_MSG=["Zero poprawnych odpowiedzi — kogut aż paruje ze złości! 😤","Dopiero się rozgrzewasz — spróbuj jeszcze raz.","Całkiem nieźle, ale stać Cię na więcej.","Dobra robota!","Świetnie! Zabrakło włosa do perfekcji.","Wszystko poprawnie! Kogut prężący pierś jest z Ciebie dumny. 👍"];
const starsHtml=n=>'<div class="big-stars">'+[0,1,2,3,4].map(i=>'<span style="animation-delay:'+(i*.18)+'s">'+(i<n?"★":"☆")+'</span>').join("")+'</div>';
function xpGainHtml(before,gain){
  const a=levelOf(before),b=levelOf(before+gain);
  return'<div class="card" style="text-align:left;margin-top:14px"><div class="row c nw"><b>Lv. '+b.lv+' · '+esc(b.title)+'</b><span class="mut" style="flex:none">'+(b.to?(before+gain-b.from)+' / '+b.need+' XP':'MAX')+'</span></div><div class="xp"><i style="width:'+b.pct+'%"></i></div>'+(b.lv>a.lv?'<div class="badge gold" style="margin-top:8px">⬆️ Awans na poziom '+b.lv+'!</div>':'<div class="mut" style="margin-top:6px">'+(b.to?'Do poziomu '+(b.lv+1)+' brakuje '+(b.to-before-gain)+' XP':'Maksymalny poziom!')+'</div>')+'</div>';
}
function xpBreak(L){
  const p=L.xpParts;if(!p)return"";
  const parts=[];
  if(p.c1)parts.push(p.c1+" × 2 XP za poprawne odpowiedzi za pierwszym razem");
  if(p.c2)parts.push(p.c2+" × 1 XP za poprawione po błędzie");
  if(p.stars)parts.push(p.stars+" × 3 XP za gwiazdki");
  if(p.firstBonus)parts.push("5 XP za pierwsze ukończenie lekcji");
  return'<div class="mut" style="margin-top:8px">Skąd XP: '+(parts.join(" + ")||"brak punktów")+(p.half?" — powtórka lekcji daje połowę":"")+'.</div>';
}
function lessonScore(L){
  const fl=L.log.filter(x=>!/r$/.test(String(x.id))),c1=fl.filter(x=>x.status==="correct").length,c2=L.log.filter(x=>/r$/.test(String(x.id))&&x.status==="correct").length;
  return{n:fl.length,c1,c2,stars:starsFromRatio(c1,fl.length),acc:fl.length?Math.round(100*c1/fl.length):0};
}
function lvCheck(){
  if(S.role!=="student"||!S.sid)return;
  const lv=levelOf(totalXp(S.sid)).lv,k="lv_"+S.sid,old=Number(localStorage.getItem(k)||0);
  if(lv>old){localStorage.setItem(k,String(lv));if(old>0&&S.paths.length){sfx("win");toast("🎉 Awans! Poziom "+lv+" — "+lvTitle(lv))}}
}
function xpHelpCard(){
  return'<div class="card"><h3>❓ Jak działa XP i gwiazdki</h3><div class="mut"><b>XP</b> to punkty doświadczenia. Dostajesz je za naukę: 2 XP za każdą poprawną odpowiedź w kursie (1 XP, gdy poprawisz się po błędzie), 3 XP za każdą gwiazdkę, 5 XP za pierwsze ukończenie lekcji, a także za powtórki słówek, rozmowy i zadania od nauczyciela (1 XP za każde 20 punktów).<br><br><b>Poziomy 1–100:</b> pasek pokazuje, ile XP brakuje do kolejnego poziomu. Im wyższy poziom, tym więcej XP trzeba zebrać: z poziomu 1 na 2 — '+lvCost(1)+' XP, z 10 na 11 — '+lvCost(10)+' XP, z 50 na 51 — '+lvCost(50)+' XP, z 99 na 100 — '+lvCost(99)+' XP.<br><br><b>Gwiazdki (0–5)</b> zależą od tego, ile ćwiczeń zrobiłeś dobrze za pierwszym razem: 0% = ☆☆☆☆☆ (wściekły kogut 😤), do 39% = 1★, 40–64% = 2★, 65–84% = 3★, 85–99% = 4★, wszystko dobrze = 5★ (dumny kogut z kciukiem w górę 👍).</div></div>';
}
function roosterExtra(mood){
  if(mood==="rage")return'<ellipse cx="94" cy="70" rx="38" ry="34" fill="rgba(239,68,68,.30)"/><path d="M68 56l24 11M120 56l-24 11" stroke="#7f1d1d" stroke-width="5.5" stroke-linecap="round"/><path d="M83 80h22l-11 18z" fill="#f59e0b"/><path d="M87 88h14l-7 9z" fill="#7f1d1d"/><g fill="#f3f4f6" stroke="#cbd5e1" stroke-width="1.5"><circle cx="76" cy="100" r="6"/><circle cx="64" cy="96" r="8"/><circle cx="49" cy="88" r="10"/><circle cx="112" cy="100" r="6"/><circle cx="124" cy="96" r="8"/><circle cx="139" cy="88" r="10"/></g><text x="146" y="42" font-size="30">💢</text>';
  if(mood==="proud")return'<ellipse cx="92" cy="154" rx="40" ry="30" fill="#fff" stroke="#dfe3f3" stroke-width="3"/><circle cx="92" cy="150" r="11" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><path d="M92 142l2.6 5.5 6 .8-4.4 4.2 1 6-5.2-2.9-5.2 2.9 1-6-4.4-4.2 6-.8z" fill="#fff7d6"/><g transform="translate(136 84)"><rect x="9" y="-8" width="13" height="28" rx="6.5" fill="#fff" stroke="#dfe3f3" stroke-width="3"/><rect x="0" y="14" width="32" height="26" rx="10" fill="#fff" stroke="#dfe3f3" stroke-width="3"/><path d="M5 25h22M5 32h22" stroke="#dfe3f3" stroke-width="2.5" stroke-linecap="round"/></g><text x="166" y="70" font-size="20">✨</text>';
  return"";
}
const mascotHtml=(mood,size,extra)=>'<div class="mascot" data-act="crow" '+(extra||"")+'>'+rooster(mood,size)+'</div>';

let AC=null,SND=localStorage.getItem("snd")!=="0";
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==="suspended")AC.resume();return AC}
function tone(f,t0,d,type,v,f2){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v||0.12,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+0.05)}
function cluck(t0,f,d,v,q){
  const a=ac();if(!a)return;const t=a.currentTime+t0,r=q||.55,o=a.createOscillator(),o2=a.createOscillator(),fl=a.createBiquadFilter(),g=a.createGain();
  o.type="sawtooth";o2.type="square";
  o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*r,t+d);
  o2.frequency.setValueAtTime(f*1.5,t);o2.frequency.exponentialRampToValueAtTime(f*1.5*r,t+d);
  fl.type="bandpass";fl.frequency.setValueAtTime(1150,t);fl.frequency.exponentialRampToValueAtTime(620,t+d);fl.Q.value=2.6;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v||0.11,t+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  o.connect(fl);o2.connect(fl);fl.connect(g);g.connect(a.destination);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05);
}
const CLUCKS=[[[0,520,.09],[.14,500,.09],[.28,480,.1],[.46,440,.3]],[[0,420,.07],[.11,560,.07],[.24,430,.07],[.36,610,.14],[.56,380,.32]],[[0,480,.08],[.12,470,.08],[.24,500,.08],[.36,460,.08],[.52,520,.28]]];
function sfx(n,k){
  if(!SND)return;
  try{switch(n){
    case"tap":tone(540,0,.05,"sine",.05);break;
    case"pop":tone(700,0,.09,"sine",.08,1000);break;
    case"ok":tone(660,0,.12,"triangle",.14);tone(880,.1,.2,"triangle",.14);break;
    case"bad":tone(230,0,.28,"sawtooth",.07,150);break;
    case"star":tone(660+(k||0)*110,0,.18,"triangle",.13);break;
    case"win":[523,659,784,1047].forEach((f,i)=>tone(f,i*.12,.22,"triangle",.13));break;
    case"record":[523,523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.11,.2,"square",.07));break;
    case"fail":[392,330,262].forEach((f,i)=>tone(f,i*.18,.3,"sine",.12));break;
    case"rec":tone(880,0,.08,"sine",.1);tone(1175,.09,.1,"sine",.1);break;
    case"recstop":tone(1175,0,.08,"sine",.1);tone(880,.09,.1,"sine",.1);break;
    case"ring":[0,.4].forEach(o=>{tone(900,o,.12,"square",.05);tone(700,o+.14,.12,"square",.05)});break;
    case"hang":tone(320,0,.28,"sawtooth",.06,180);break;
    case"bal":(CLUCKS[Math.floor(Math.random()*CLUCKS.length)]).forEach(c=>cluck(c[0],c[1],c[2],.1));break;
    case"balAngry":[[0,330,.18],[.22,300,.2],[.5,250,.5]].forEach(c=>cluck(c[0],c[1],c[2],.14,.5));break;
    case"spider":[0,.07,.14].forEach(o=>tone(2300,o,.03,"square",.035));tone(1300,.26,.16,"sine",.06,2400);break;
    case"crow":tone(420,0,.16,"sawtooth",.05,760);tone(760,.17,.2,"sawtooth",.05,520);tone(520,.4,.4,"sawtooth",.05,330);break;
  }}catch(e){}
}
const stopSnd=()=>{SND=!SND;localStorage.setItem("snd",SND?"1":"0");if(SND)sfx("ok")};

let VOICES=[];
function loadVoices(){if(window.speechSynthesis)VOICES=speechSynthesis.getVoices()||[]}
if(window.speechSynthesis){loadVoices();try{speechSynthesis.onvoiceschanged=()=>{loadVoices();if(S.page==="pron")render(true)}}catch(e){}}
function bestVoice(lang){
  const pre=lang.slice(0,2).toLowerCase(),code=Object.keys(LANGS).find(k=>LANGS[k].sr===lang)||"en";
  const pref=localStorage.getItem("voice_"+code);
  const c=VOICES.filter(v=>v.lang.toLowerCase().replace("_","-").startsWith(pre));
  if(!c.length)return null;
  if(pref){const p=c.find(v=>v.name===pref);if(p)return p}
  const sc=v=>(/premium|enhanced|rozszerz|ulepsz/i.test(v.name)?5:0)+(/siri|google|natural|neural|online/i.test(v.name)?3:0)+(v.lang.toLowerCase().replace("_","-")===lang.toLowerCase()?2:0)+(v.localService?0:1);
  return c.sort((a,b)=>sc(b)-sc(a))[0];
}
function speakText(text,o){
  o=o||{};
  if(!window.speechSynthesis){toast("Ta przeglądarka nie odtwarza mowy. Tekst: "+text);return false}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text),lang=o.lang||myLang().sr;u.lang=lang;const v=bestVoice(lang);if(v)u.voice=v;u.rate=(TTS[localStorage.getItem("tts")||"slow"]||TTS.slow)[o.slow?1:0];speechSynthesis.speak(u);return true}
  catch(e){toast("Nie udało się odtworzyć dźwięku");return false}
}
function voiceCard(){
  const code=myCode(),pre=myLang().sr.slice(0,2),vs=VOICES.filter(v=>v.lang.toLowerCase().startsWith(pre)),cur=localStorage.getItem("voice_"+code)||"";
  return '<div class="card"><label>Głos lektora ('+myLang().n+')</label>'+(vs.length?'<select id="vsel"><option value="">Automatycznie (najlepszy dostępny)</option>'+vs.map(v=>'<option value="'+esc(v.name)+'"'+(cur===v.name?" selected":"")+'>'+esc(v.name)+' ('+esc(v.lang)+')</option>').join("")+'</select>':'<div class="mut" style="margin:6px 0 10px">Brak głosów dla tego języka w tej przeglądarce.</div>')+''+tempoChips()+'<button class="btn sec sm" data-act="voiceTest">🔊 Test głosu</button><div class="mut" style="margin-top:8px">Lepsza jakość na iPhonie: Ustawienia → Dostępność → Treści czytane → Głosy → pobierz głos „Premium" lub „Rozszerzony" dla tego języka.</div></div>';
}
const wordsHtml=txt=>String(txt).split(/\s+/).filter(Boolean).map(w=>'<span class="w" data-act="wordp" data-w="'+esc(w)+'">'+esc(w)+'</span>').join(" ");

async function ensurePron(d){
  if(d.pronPl||d.pronTried)return d;
  try{const o=await ai("Podaj przybliżoną wymowę słowa \""+d.word+"\" (język: "+myLang().n+") zapisaną polskimi literami, tak by Polak mógł je przeczytać, oraz IPA. Zwróć JSON: {\"pronPl\":\"...\",\"ipa\":\"...\"}");
    d.pronPl=String(o.pronPl||"");if(!d.ipa&&o.ipa)d.ipa=String(o.ipa);d.pronTried=true;await setDoc(doc(db,"dict",(myLang()===LANGS.en?wid(d.word):myCode()+"_"+wid(d.word))),d)}catch(e){}
  return d;
}
function wordCard(d){
  const have=S.vocab.some(v=>v.id===S.sid+"_"+wid(d.word));
  return '<h2 style="margin-top:0">'+esc(d.word)+' <span class="mut">'+esc(d.ipa||"")+'</span></h2><div class="big" style="color:var(--b);margin-bottom:8px">'+esc(d.pl)+'</div>'+(d.pronPl?'<div class="fb correct">🗣️ Wymowa po polsku: <b>'+esc(d.pronPl)+'</b></div>':'')+'<div class="row" style="margin:10px 0"><button class="btn" data-act="sayw" data-w="'+esc(d.word)+'">🔊 Posłuchaj</button><button class="btn sec" data-act="sayw" data-w="'+esc(d.word)+'" data-slow="1">🐢 Wolniej</button></div>'+(d.examples||[]).slice(0,2).map(e=>'<div class="fb"><b>'+esc(e.en)+'</b><br><span class="mut">'+esc(e.pl)+'</span></div>').join("")+'<button class="btn full" data-act="addv" '+(have?"disabled":"")+'>'+(have?"✓ W Twoich fiszkach":"＋ Dodaj do fiszek")+'</button>'+(S.role==="student"&&pathOf()&&!findCW(d.word)?'<button class="btn sec full" data-act="addcw" style="margin-top:8px">🧠 Dodaj do powtórek kursu (SRS)</button>':'');
}
async function wordSheet(w){
  const word=String(w).replace(/[^\p{L}']/gu,"");if(!word)return;
  const cwf=S.role==="student"?findCW(word):null;
  if(cwf){speakText(cwf.w);S.tmp.cwOpen=cwf.id;sheet(cwordCard(cwf));return}
  speakText(word);
  sheet('<h2 style="margin-top:0">'+esc(word)+'</h2><div class="row"><button class="btn" data-act="sayw" data-w="'+esc(word)+'">🔊 Posłuchaj</button><button class="btn sec" data-act="sayw" data-w="'+esc(word)+'" data-slow="1">🐢 Wolniej</button></div><div class="mut" style="margin-top:12px">Asystent sprawdza wymowę…</div>');
  try{let d=await lookup(word);d=await ensurePron(d);S.tmp.sheetD=d;sheet(wordCard(d))}
  catch(e){sheet('<h2 style="margin-top:0">'+esc(word)+'</h2><div class="row"><button class="btn" data-act="sayw" data-w="'+esc(word)+'">🔊 Posłuchaj</button></div><div class="err" style="margin-top:12px">'+esc(e.message)+'</div>')}
}

const REC={stream:null,ctx:null,proc:null,src:null,chunks:[],rate:44100,timer:null};
async function recStart(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("Ta przeglądarka nie udostępnia mikrofonu. Otwórz stronę w Safari lub Chrome.");
  const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
  const C=window.AudioContext||window.webkitAudioContext,ctx=new C();await ctx.resume();
  const src=ctx.createMediaStreamSource(stream),proc=ctx.createScriptProcessor(4096,1,1);
  REC.chunks=[];proc.onaudioprocess=e=>{REC.chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)))};
  src.connect(proc);proc.connect(ctx.destination);
  Object.assign(REC,{stream,ctx,proc,src,rate:ctx.sampleRate});
}
function wavBase64(){
  const n=REC.chunks.reduce((s,c)=>s+c.length,0),all=new Float32Array(n);let o=0;REC.chunks.forEach(c=>{all.set(c,o);o+=c.length});
  const ratio=REC.rate/16000,len=Math.floor(n/ratio),pcm=new Int16Array(len);
  for(let i=0;i<len;i++){const a=Math.floor(i*ratio),b=Math.min(n,Math.floor((i+1)*ratio));let s=0;for(let j=a;j<b;j++)s+=all[j];const v=Math.max(-1,Math.min(1,s/Math.max(1,b-a)));pcm[i]=v<0?v*0x8000:v*0x7fff}
  const buf=new ArrayBuffer(44+len*2),dv=new DataView(buf),w=(p,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(p+i,s.charCodeAt(i))};
  w(0,"RIFF");dv.setUint32(4,36+len*2,true);w(8,"WAVE");w(12,"fmt ");dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,16000,true);dv.setUint32(28,32000,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,"data");dv.setUint32(40,len*2,true);
  new Int16Array(buf,44).set(pcm);
  let bin="";const u8=new Uint8Array(buf);for(let i=0;i<u8.length;i+=0x8000)bin+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));
  return{b64:btoa(bin),secs:len/16000};
}
function recStop(){
  try{REC.proc.disconnect();REC.src.disconnect();REC.stream.getTracks().forEach(t=>t.stop());REC.ctx.close()}catch(e){}
  return wavBase64();
}
async function evalSpeech(expected,b64,lg){
  const words=String(expected).split(/\s+/).filter(Boolean);
  const o=await aiCall([{role:"user",parts:[{text:"Jesteś lektorem wymowy języka: "+lg.n+". Na nagraniu uczeń (Polak) czyta na głos zdanie: \""+expected+"\". Oceń wymowę (nie ortografię). Oczekiwane słowa w kolejności: "+JSON.stringify(words)+". Zwróć JSON: {\"heard\":\"co faktycznie usłyszałeś\",\"score\":0-100,\"words\":[{\"w\":\"oczekiwane słowo\",\"ok\":true,\"tip\":\"jeśli ok=false: krótka wskazówka po polsku, jak wymówić (np. porównanie do polskich głosek)\"}],\"feedback\":\"1-2 zdania zachęty i rady po polsku\"}. Dokładnie jeden wpis w words na każde oczekiwane słowo, w tej samej kolejności. Jeśli nagranie jest ciche, puste lub nie ma mowy, daj score 0 i wyjaśnij w feedback."},{inlineData:{mimeType:"audio/wav",data:b64}}]}],true);
  let ws=Array.isArray(o.words)?o.words.map(x=>({w:String(x.w||""),ok:!!x.ok,tip:String(x.tip||"")})):[];
  if(ws.length!==words.length)ws=cmpSpeech(expected,o.heard||"").words.map(x=>({w:x.w,ok:x.ok,tip:""}));
  return{heard:String(o.heard||""),score:Math.max(0,Math.min(100,Math.round(Number(o.score)||0))),words:ws,feedback:String(o.feedback||"")};
}
function micErr(e){
  if(e&&(e.name==="NotAllowedError"||e.name==="SecurityError"))return"Brak zgody na mikrofon. Na iPhonie: Ustawienia → Safari → Mikrofon → Zezwól (albo dotknij „aA” przy adresie → Ustawienia witryny).";
  if(e&&e.name==="NotFoundError")return"Nie znaleziono mikrofonu.";
  return(e&&e.message)||"Nie udało się włączyć mikrofonu.";
}
async function micToggle(kind,idx){
  if(S.mic&&S.mic.phase==="rec"){await micFinish();return}
  if(S.mic)return;
  try{await recStart()}catch(e){toast(micErr(e));return}
  S.mic={kind,idx,phase:"rec"};sfx("rec");render(true);
  REC.timer=setTimeout(()=>{if(S.mic&&S.mic.phase==="rec")micFinish()},8000);
}
async function micFinish(){
  clearTimeout(REC.timer);const m=S.mic;if(!m)return;m.phase="eval";sfx("recstop");render(true);
  try{
    const rec=recStop();
    if(m.kind==="call"){S.mic=null;if(rec.secs<0.4){toast("Nagranie jest za krótkie — mów dłużej.");S.call.phase="talk";render(true);return}await callTurn({audio:rec.b64});return}
    if(rec.secs<0.4)throw new Error("Nagranie jest za krótkie — dotknij 🎤 i mów dłużej.");
    const expected=m.kind==="pron"?S.pron.lines[m.idx]:S.les.queue[S.les.i].answer;
    const r=await evalSpeech(expected,rec.b64,myLang());
    if(m.kind==="pron"){S.pron.res[m.idx]=r;savePron(expected,r);sfx(r.score>=70?"ok":"bad")}else lessonSpeakResult(r);
  }catch(e){toast(e.message)}
  S.mic=null;render(true);
}
function savePron(exp,r){
  const pct=r.score;
  addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"pron",taskId:"adhoc:pron",title:"Wymowa: "+exp.slice(0,40),lang:myCode(),difficulty:3,seconds:10,hints:0,results:[{id:"p",answer:exp,given:r.heard,status:pct>=80?"correct":pct>=50?"typo":"wrong",explanation:r.feedback,category:"wymowa"}],errors:pct>=80?0:1,total:1,score:pct,maxScore:100,stars:pct>=95?5:pct>=80?4:pct>=60?3:pct>=40?2:1,mega:false,tips:r.feedback,rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()}).catch(()=>{});
}
function speechResultHtml(r){
  return '<div style="margin:8px 0;font-size:18px">'+(r.words||[]).map(w=>'<span class="w" style="color:'+(w.ok?"var(--ok)":"var(--bad)")+'" data-act="wordp" data-w="'+esc(w.w)+'">'+esc(w.w)+'</span>').join(" ")+' <b>'+r.score+'%</b></div>'+(r.heard?'<div class="mut">Usłyszano: '+esc(r.heard)+'</div>':'')+(r.words||[]).filter(w=>!w.ok&&w.tip).map(w=>'<div class="fb typo"><b>'+esc(w.w)+':</b> '+esc(w.tip)+'</div>').join("")+(r.feedback?'<div class="fb correct">'+esc(r.feedback)+'</div>':'');
}
function micBtn(kind,idx,big){
  const m=S.mic,mine=m&&m.kind===kind&&String(m.idx)===String(idx),cls=big?"btn full":"btn sm";
  if(mine&&m.phase==="rec")return'<button class="'+cls+' danger mic" data-act="mic" data-k="'+kind+'" data-id="'+idx+'">⏹ Zakończ nagranie</button>';
  if(mine&&m.phase==="eval")return'<button class="'+cls+'" disabled>Darek słucha…</button>';
  return'<button class="'+cls+'" data-act="mic" data-k="'+kind+'" data-id="'+idx+'" '+(m?"disabled":"")+'>🎤 Mów</button>';
}

function top(){
  const st=S.role==="student"?me():null;
  const sub=["dict","review","grammar","translate","pron","tutor","vocab","cchat"].includes(S.page)||S.tstu;
  const back=(S.role==="student"&&sub)?'<button class="btn sec sm" data-act="back">←</button>':(S.role==="teacher"&&S.tstu&&S.tpage==="students"?'<button class="btn sec sm" data-act="tback">←</button>':'');
  return '<div class="top"><div class="row c" style="flex:none;gap:10px">'+back+'<div class="logo">Singlish <span style="font-size:11px;-webkit-text-fill-color:#9ba1c7">v19</span></div></div><div style="flex:none;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><span class="pill">'+(S.role==="teacher"?"🎓 Nauczyciel":(st?st.emoji+" "+esc(st.name)+" "+langOf(st).flag:"🎧 Uczeń"))+'</span><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button><button class="btn sec sm" data-act="switch">Zmień</button></div></div>'+(S.err?'<div class="err">'+esc(S.err)+'</div>':'');
}
function navBar(){
  const T=S.role==="teacher";
  const items=T?[["panel","📋","Panel"],["cal","📅","Plan"],["tasks","➕","Zadania"],["results","✅","Wyniki"],["students","👥","Uczniowie"],["settings","⚙️","Ustawienia"]]:[["home","🏠","Start"],["tasks","🎵","Zadania"],["learn","🧠","Nauka"],["progress","📈","Postępy"],["sep"],["path","🐓","Kurs"]];
  const cur=T?S.tpage:(["dict","review","grammar","translate","pron","tutor","vocab"].includes(S.page)?"learn":S.page==="cchat"?"path":S.page);
  return '<div class="bar">'+items.map(i=>i[0]==="sep"?'<span class="sep"></span>':'<button class="'+(cur===i[0]?"on ":"")+(i[0]==="path"?"course":"")+'" data-act="nav" data-id="'+i[0]+'"><i>'+i[1]+'</i>'+i[2]+'</button>').join("")+'</div>';
}
function vHome(){
  return '<div class="top"><div class="logo">Singlish <span style="font-size:11px;-webkit-text-fill-color:#9ba1c7">v19</span></div></div>'+(S.err?'<div class="err">'+esc(S.err)+'</div>':'')+'<div class="card glow"><h2>Ucz się języków przez muzykę 🎶</h2><div class="mut">Piosenki, słówka, gramatyka i osobisty nauczyciel AI w jednym miejscu.</div></div><div class="hero"><div class="card" data-act="pickStudent"><div class="em">🎧</div><h3>Uczeń</h3><div class="mut">Wymaga PIN-u</div></div><div class="card" data-act="pickTeacher"><div class="em">🎓</div><h3>Nauczyciel</h3><div class="mut">Wymaga PIN-u</div></div></div>';
}
function vPicker(){
  return '<div class="top"><div class="logo">Singlish</div><button class="btn sec sm" data-act="switch">Zmień rolę</button></div><div class="card"><h2>Kto się dziś uczy?</h2>'+(S.students.length?S.students.map(s=>'<div class="task" data-act="chooseStu" data-id="'+s.id+'" style="cursor:pointer"><div class="ti">'+s.emoji+'</div><div class="tb"><b>'+esc(s.name)+'</b><div class="mut">'+langOf(s).flag+' '+langOf(s).n+' · Poziom '+lvlOf(s)+' · '+totalXp(s.id)+' XP</div></div></div>').join(""):'<div class="mut">Nie ma jeszcze żadnych uczniów. Wejdź jako Nauczyciel → Uczniowie i dodaj profil ucznia.</div>')+'</div>';
}
function taskCard(t){
  const b=best(t),k=KIND[t.type]||KIND.song,n=t.type==="song"?t.gaps.length:(t.items||[]).length;
  const redo=S.attempts.some(a=>a.studentId===S.sid&&a.taskId===t.id&&a.redo);
  return '<div class="task"><div class="ti">'+k[0]+'</div><div class="tb"><b>'+esc(t.title)+(redo?'<span class="badge bad">powtórz</span>':'')+'</b><div class="mut">'+k[1]+' · <span class="stars">'+stars(t.difficulty||3)+'</span> · '+n+' pozycji</div>'+(b?'<div class="best">'+starRow(b.stars,b.mega)+' <span>rekord '+b.score+' pkt</span></div>':'')+'</div><button class="btn sm" data-act="play" data-id="'+t.id+'" data-type="'+t.type+'">'+(b?"Pobij rekord":"Start")+'</button></div>';
}
function sHome(){
  const st=me(),T=tasks().filter(forMe).filter(t=>t.date===today()),xp=totalXp(S.sid),rk=rankOf(xp);
  const done=T.filter(t=>best(t)).length,goal=st.goal||T.length||1,pctG=Math.min(100,Math.round(100*done/goal)),due=dueVocab().length;
  const xpPct=rk.next?Math.round(100*(xp-rk.from)/(rk.next-rk.from)):100;
  const redo=S.attempts.filter(a=>a.studentId===S.sid&&a.redo),tm=tasks().filter(forMe).filter(t=>t.date===addDays(today(),1)).length;
  return '<div class="card glow"><div class="row c nw"><div style="flex:3"><div class="mut">Cześć! Uczysz się: '+myLang().flag+' '+myLang().n+'</div><h2 style="margin:0">'+st.emoji+' '+esc(st.name)+'</h2><div class="mut" style="margin-top:6px">'+rk.name+' · '+xp+' XP · 🔥 seria '+streakOf(S.sid)+' dni</div><div class="xp"><i style="width:'+xpPct+'%"></i></div>'+(rk.next?'<div class="mut" style="margin-top:4px">do kolejnego poziomu: '+(rk.next-xp)+' XP</div>':'')+'</div><div class="ring" style="--p:'+pctG+';flex:none"><b>'+done+'/'+goal+'</b></div></div></div>'
  +(redo.length?'<div class="card" style="border-color:var(--bad)"><h3>🔔 Nauczyciel prosi o powtórkę</h3>'+[...new Set(redo.map(a=>a.title))].map(x=>'<div class="mut">• '+esc(x)+'</div>').join("")+'</div>':'')
  +'<div class="card"><h2>Zadania na dziś</h2>'+(T.length?T.map(taskCard).join(""):'<div class="mut">Brak zadań na dziś. Wejdź w „Zadania", by pograć w wcześniejsze piosenki i bić rekordy.</div>')+(tm?'<div class="mut" style="margin-top:8px">📅 Jutro: '+tm+' '+(tm===1?'zadanie':'zadań')+'</div>':'')+'</div>'
  +'<div class="card" data-act="startReview" style="cursor:pointer"><div class="row c nw"><div style="flex:none;font-size:34px">🔁</div><div style="flex:3"><h3 style="margin:0">Powtórki słówek</h3><div class="mut">'+(due?due+" słówek czeka na powtórkę":"Wszystko powtórzone 🎉")+'</div></div></div></div>'
  +planCard(st)+recsCard(st);
}
function planCard(st){
  const p=st.plan;if(!p||(!p.focus&&!p.notes&&!(p.weekly&&p.weekly.length)))return"";
  return '<div class="card"><h3>📌 Twój plan nauki</h3>'+(p.focus?'<div class="mut"><b>Skup się na:</b> '+esc(p.focus)+'</div>':'')+(p.notes?'<div class="mut" style="margin-top:6px">'+esc(p.notes)+'</div>':'')+(p.weekly&&p.weekly.length?'<div style="margin-top:8px">'+p.weekly.map(w=>'<div class="mut">• <b>'+esc(w.day)+':</b> '+esc(w.task)+'</div>').join("")+'</div>':'')+'</div>';
}
function recsCard(st){
  const R=st.recs||[];
  return '<div class="card"><div class="row c nw"><h3 style="margin:0;flex:3">✨ Dla Ciebie</h3><button class="btn sec sm" data-act="getRecs" style="flex:none">Odśwież</button></div>'+(R.length?R.map((r,i)=>'<div class="task" style="margin-top:10px"><div class="tb"><b>'+esc(r.title)+'</b><div class="mut">'+esc(r.why)+'</div></div><button class="btn sm" data-act="recGo" data-id="'+i+'">Zrób</button></div>').join(""):'<div class="mut" style="margin-top:8px">AI podpowie, co ćwiczyć dalej, na podstawie Twoich wyników.</div>')+'</div>';
}
function sTasks(){
  const all=tasks().filter(forMe).filter(t=>t.date<=today());
  const days=[];for(let i=13;i>=0;i--)days.push(dayAgo(i));
  const sel=all.filter(t=>t.date===S.day);
  const older=all.filter(t=>t.date<S.day).sort((a,b)=>b.date.localeCompare(a.date));
  return '<h2>Zadania i rekordy</h2><div class="days">'+days.map(d=>{const ts=all.filter(t=>t.date===d),dn=ts.length&&ts.every(t=>best(t));return '<div class="day '+(d===S.day?"on":"")+(dn?" dn":"")+'" data-act="day" data-id="'+d+'">'+['nd','pn','wt','śr','cz','pt','sb'][new Date(d).getDay()]+'<b>'+d.slice(8)+'</b><i></i></div>'}).join("")+'</div><div class="card"><h3>'+(S.day===today()?"Dziś":S.day)+'</h3>'+(sel.length?sel.map(taskCard).join(""):'<div class="mut">Brak zadań tego dnia.</div>')+'</div>'+(older.length?'<div class="card"><h3>Starsze zadania — wróć i pobij rekord</h3>'+older.slice(0,12).map(t=>taskCard(t)).join("")+'</div>':'');
}
function sLearn(){
  const T=[["dict","📖","Słownik","Dotknij słowa, poznaj znaczenie"],["review","🔁","Powtórki","Fiszki i system powtórek"],["grammar","✏️","Gramatyka","Ćwiczenia od AI"],["translate","🌍","Tłumaczenia","PL → "+myLang().n+" z oceną AI"],["pron","🎤","Wymowa","Powiedz zdanie, AI oceni"],["tutor","🤖","Nauczyciel AI","Zapytaj o cokolwiek"],["vocab","🗂️","Moje słówka","Lista i postępy"]];
  return '<h2>Nauka · '+myLang().flag+' '+myLang().n+'</h2><div class="tiles">'+T.map(t=>'<div class="tile" data-act="learn" data-id="'+t[0]+'"><span class="em">'+t[1]+'</span><b>'+t[2]+'</b><span>'+t[3]+'</span></div>').join("")+'</div>';
}
function barsHtml(sid){
  const d=[];for(let i=13;i>=0;i--)d.push(dayAgo(i));
  const m=d.map(x=>Math.round(S.attempts.filter(a=>a.studentId===sid&&a.kind!=="path"&&a.day===x).reduce((s,a)=>s+(a.seconds||0),0)/60));
  const mx=Math.max(1,...m);
  return '<div class="bars">'+m.map(v=>'<div style="height:'+Math.max(4,Math.round(100*v/mx))+'%"><span>'+(v||"")+'</span></div>').join("")+'</div><div class="lbl">'+d.map(x=>'<span>'+x.slice(8)+'</span>').join("")+'</div><div class="mut" style="margin-top:4px">Minuty nauki dziennie (14 dni)</div>';
}
function errWords(sid){
  const m={},cat={};
  S.attempts.filter(a=>a.studentId===sid&&a.kind!=="path").forEach(a=>(a.results||[]).forEach(r=>{const s=est(a,r);if(s==="correct")return;const k=String(r.answer||"").toLowerCase();if(!k)return;m[k]=m[k]||{w:k,n:0,g:[]};m[k].n++;if(r.given&&m[k].g.length<3)m[k].g.push(r.given);if(r.category)cat[r.category]=(cat[r.category]||0)+1}));
  return{top:Object.values(m).sort((a,b)=>b.n-a.n).slice(0,10),cat};
}
function analysisHtml(st){
  const A=st.analysis,E=errWords(st.id);
  return '<div class="card"><div class="row c nw"><h3 style="margin:0;flex:3">🔎 Analiza błędów</h3><button class="btn sec sm" data-act="analyze" data-id="'+st.id+'" style="flex:none">Analizuj z AI</button></div>'+(E.top.length?'<div class="mut" style="margin:10px 0">Najczęściej mylone: '+E.top.map(x=>'<b>'+esc(x.w)+'</b> ('+x.n+'×)').join(", ")+'</div>':'<div class="mut" style="margin-top:8px">Brak błędów do analizy.</div>')+(A?'<div class="sp"></div>'+(A.patterns||[]).map(p=>'<div class="fb typo"><b>'+esc(p.title)+'</b><br>'+esc(p.detail)+'</div>').join("")+(A.advice?'<div class="fb correct">'+esc(A.advice)+'</div>':''):'')+'</div>';
}
const myAtt=()=>S.attempts.filter(a=>a.studentId===S.sid&&a.kind!=="path");
function sProgress(){
  const st=me(),xp=totalXp(S.sid),rk=rankOf(xp),A=myAtt(),vm=S.vocab.filter(v=>v.studentId===S.sid&&(v.lang||"en")===myCode());
  const tot=A.reduce((s,a)=>s+(a.seconds||0),0);
  const bestList=tasks().filter(forMe).map(t=>({t,b:best(t)})).filter(x=>x.b).sort((a,b)=>b.b.score-a.b.score).slice(0,8);
  return '<h2>Twoje postępy</h2><div class="card glow"><div class="row c nw"><div style="flex:none"><div class="mut">Poziom wg AI</div><div class="big" style="font-size:40px">'+lvlOf(st)+'</div></div><div style="flex:3;font-size:14px;line-height:1.5">'+(st.levelComment?esc(st.levelComment):'<span class="mut">Poziom pojawi się po kilku ukończonych zadaniach.</span>')+'</div></div></div><div class="stats"><div class="stat"><b>'+xp+'</b><span>XP · '+rk.name+'</span></div><div class="stat"><b>'+streakOf(S.sid)+'🔥</b><span>dni z rzędu</span></div><div class="stat"><b>'+Math.round(tot/60)+'</b><span>minut nauki</span></div><div class="stat"><b>'+vm.filter(v=>v.mastered||v.box>=4).length+'/'+vm.length+'</b><span>słówek opanowanych</span></div></div><div class="card"><h3>Czas nauki</h3>'+barsHtml(S.sid)+'</div>'+(bestList.length?'<div class="card"><h3>🏆 Twoje rekordy</h3>'+bestList.map(x=>'<div class="row c nw" style="margin-bottom:8px"><div style="flex:3"><b>'+esc(x.t.title)+'</b></div><div style="flex:none;text-align:right">'+starRow(x.b.stars,x.b.mega)+'<div class="mut">'+x.b.score+' pkt</div></div></div>').join("")+'</div>':'')+analysisHtml(st)+planCard(st)+xpHelpCard();
}
function sDict(){
  const D=S.tmp.dict;
  return '<h2>📖 Słownik</h2><div class="card"><label>Wpisz słowo ('+myLang().n+')</label><div class="row nw"><input id="dq" value="'+esc(S.tmp.dq||"")+'" placeholder="wpisz słowo" autocapitalize="off" style="flex:3"><button class="btn" data-act="dictGo" style="flex:none;margin:4px 0 12px">Szukaj</button></div>'+(S.tmp.dictBusy?'<div class="mut">AI szuka...</div>':(D?dictCard(D):'<div class="mut">Podczas gry dotknij dowolnego słowa w tekście piosenki, żeby zobaczyć jego znaczenie.</div>'))+'</div>';
}
function dictCard(d){
  const have=S.vocab.some(v=>v.id===S.sid+"_"+wid(d.word));
  return '<h2 style="margin-top:6px">'+esc(d.word)+' <span class="mut">'+esc(d.ipa||"")+' · '+esc(d.pos||"")+'</span></h2><div class="big" style="color:var(--b);margin-bottom:10px">'+esc(d.pl)+'</div>'+(d.pronPl?'<div class="fb correct">🗣️ Wymowa po polsku: <b>'+esc(d.pronPl)+'</b></div>':'')+'<div class="row" style="margin-bottom:10px"><button class="btn sm" data-act="sayw" data-w="'+esc(d.word)+'">🔊 Posłuchaj</button><button class="btn sec sm" data-act="sayw" data-w="'+esc(d.word)+'" data-slow="1">🐢 Wolniej</button></div>'+(d.examples||[]).map(e=>'<div class="fb correct"><b>'+esc(e.en)+'</b><br><span class="mut">'+esc(e.pl)+'</span></div>').join("")+(d.note?'<div class="mut" style="margin:8px 0">💡 '+esc(d.note)+'</div>':'')+'<button class="btn full" data-act="addv" '+(have?"disabled":"")+'>'+(have?"✓ W Twoich fiszkach":"＋ Dodaj do fiszek")+'</button>';
}
function sVocab(){
  const all=S.vocab.filter(x=>x.studentId===S.sid&&(x.lang||"en")===myCode());
  const tab=S.tmp.vtab||"learn",learn=all.filter(v=>!v.mastered),done=all.filter(v=>v.mastered);
  const list=[...(tab==="learn"?learn:done)].sort((a,b)=>(a.box||1)-(b.box||1));
  return '<h2>🗂️ Moje słówka</h2><div class="chips"><button class="chip '+(tab==="learn"?"on":"")+'" data-act="vtab" data-id="learn">W nauce ('+learn.length+')</button><button class="chip '+(tab==="done"?"on":"")+'" data-act="vtab" data-id="done">Opanowane ('+done.length+')</button></div>'+(tab==="learn"&&learn.length?'<button class="btn full" data-act="startReview" style="margin-bottom:12px">🔁 Powtórz teraz ('+dueVocab().length+' do powtórki)</button>':'')+'<div class="card">'+(list.length?list.map(x=>'<div class="task" style="margin-bottom:8px"><div class="tb"><b>'+esc(x.word)+'</b> <span class="mut">'+esc(x.pl||"…")+'</span><div class="mut">'+(x.mastered?"opanowane":"poziom "+(x.box||1)+"/5"+(x.lapses?" · pomyłki: "+x.lapses:""))+'</div></div>'+(x.mastered?'<button class="btn sec sm" data-act="vBack" data-id="'+x.id+'">↩ Do nauki</button>':'<button class="btn sec sm" data-act="vKnow" data-id="'+x.id+'">✓ Znam</button>')+'<button class="btn danger sm" data-act="vDel" data-id="'+x.id+'">✕</button></div>').join(""):'<div class="mut">Brak słówek na tej liście.</div>')+'</div>';
}
function sReview(){
  const R=S.rev;
  if(!R)return'<div class="card mut">Brak sesji.</div>';
  if(R.i>=R.q.length){
    return '<div class="card glow score"><h2>Powtórka zakończona!</h2><div class="n">'+R.firstOk+'/'+R.total+'</div><div class="mut">znanych od razu · błędnych odpowiedzi: '+R.wrongN+' · wyleciało z listy jako opanowane: '+R.mastered+'</div><div class="mut" style="margin-top:6px">+'+R.firstOk*5+' XP</div><div class="mut" style="margin-top:10px">Słówka z pomyłkami zostają w puli i wrócą do powtórki.</div><button class="btn full" data-act="back" style="margin-top:12px">Gotowe</button></div>';
  }
  const c=R.q[R.i],v=S.vocab.find(x=>x.id===c.id);
  if(!v){R.q.splice(R.i,1);R.total=Math.max(1,R.total-1);return sReview()}
  const ex=Array.isArray(v.ex)?(v.ex[0]&&v.ex[0].en):v.ex;
  return '<div class="xp"><i style="width:'+Math.round(100*R.doneN/Math.max(1,R.total))+'%"></i></div><div class="card glow score" style="margin-top:14px"><div class="mut">Zostało fiszek: '+(R.q.length-R.i)+(c.wrongs>0?' · <span class="badge gold">utrwalanie: jeszcze '+c.need+'×</span>':'')+'</div><div class="big" style="font-size:30px;margin:14px 0">'+esc(v.pl||"?")+'</div><div class="mut">Wpisz '+myLang().adv+'</div>'+(R.ans?'<div class="fb '+(R.ans.ok?"correct":"")+'" style="text-align:left;margin-top:12px">'+(R.ans.ok?(R.ans.near?"Prawie! ":"Dobrze! "):"Niestety. ")+'Poprawnie: <b>'+esc(v.word)+'</b>'+(R.ans.msg?'<br><span class="mut">'+esc(R.ans.msg)+'</span>':'')+(ex?'<br><span class="mut">'+esc(ex)+'</span>':'')+'</div><button class="btn full" data-act="revNext">Dalej →</button>':'<input id="rv" autocapitalize="off" autocorrect="off" spellcheck="false" style="text-align:center;font-size:20px;margin-top:12px"><button class="btn full" data-act="revCheck">Sprawdź</button><div class="row" style="margin-top:8px"><button class="btn sec sm" data-act="revSkip">Nie wiem</button><button class="btn sec sm" data-act="revKnow">✓ Już znam — usuń z listy</button></div><button class="chip" data-act="revEnd" style="margin-top:12px">Zakończ powtórkę</button>')+'</div>';
}
const GTOP=["Czasy","Rodzajniki","Przyimki","Czasowniki nieregularne","Tryby warunkowe","Stopniowanie przymiotników","Szyk zdania","Z moich błędów (auto)"];
function sPractice(kind){
  const lab=kind==="grammar"?"✏️ Gramatyka":"🌍 Tłumaczenia";
  const tp=kind==="grammar"?GTOP:["Codzienne życie","Podróże","Praca","Jedzenie","Muzyka","Rodzina i przyjaciele"];
  return '<h2>'+lab+' · '+myLang().flag+'</h2><div class="card"><div class="mut" style="margin-bottom:10px">AI przygotuje ćwiczenie dopasowane do Twojego poziomu ('+lvlOf(me())+').</div><label>Temat</label><div class="chips" style="margin-top:6px">'+tp.map(x=>'<button class="chip '+(S.tmp.topic===x?"on":"")+'" data-act="topic" data-id="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div><label>Własny temat (opcjonalnie)</label><input id="ptopic" value="'+esc(S.tmp.custom||"")+'" placeholder="np. podróż samolotem"><label>Liczba zadań</label><select id="pcount"><option>5</option><option selected>8</option><option>12</option></select><button class="btn full" data-act="genPractice" data-id="'+kind+'" '+(S.tmp.genBusy?"disabled":"")+'>'+(S.tmp.genBusy?"AI tworzy ćwiczenia...":"Generuj ćwiczenia")+'</button></div>';
}
function sPron(){
  const P=S.pron||(S.pron={src:"",lines:[],res:{},on:-1});
  const songs=S.songs.filter(forMe);
  let h='<h2>🎤 Wymowa</h2><div class="card"><div class="mut" style="margin-bottom:10px">Dotknij „🎤 Mów", powiedz zdanie i dotknij ponownie (albo poczekaj kilka sekund). Darek posłucha nagrania i oceni wymowę każdego słowa. Dotknij słowa, żeby usłyszeć wzór i zobaczyć, jak je wymówić.</div><label>Źródło zdań</label><select id="psrc"><option value="">— wybierz piosenkę —</option>'+songs.map(s=>'<option value="'+s.id+'"'+(P.src===s.id?" selected":"")+'>'+esc(s.title)+'</option>').join("")+'</select><button class="btn sec full" data-act="pronAi">✨ Zdania od AI (na mój poziom)</button></div>'+voiceCard();
  if(P.lines.length)h+='<div class="card">'+P.lines.map((l,i)=>{const r=P.res[i];return '<div class="q"><div style="font-size:17px;line-height:1.7">'+wordsHtml(l)+'</div><div class="row nw" style="margin-top:8px"><button class="btn sec sm" data-act="speak" data-id="0" data-t="'+i+'">🔊 Wzór</button><button class="btn sec sm" data-act="speak" data-id="1" data-t="'+i+'">🐢</button>'+micBtn("pron",i)+'</div>'+(r?speechResultHtml(r):'')+'</div>'}).join("")+'</div>';
  return h;
}
function sTutor(){
  const sugg=["Wytłumacz mi czasy przeszłe","Przetestuj mnie ze słówek","Pomóż mi z moimi błędami","Poćwiczmy prostą rozmowę"];
  return '<h2>🤖 Nauczyciel AI</h2>'+(S.chat.length?'':'<div class="card"><div class="mut">Zapytaj o gramatykę, słówka, tłumaczenia albo poproś o rozmowę ('+myLang().n+'). Znam Twój poziom i najczęstsze błędy.</div><div class="chips" style="margin-top:10px">'+sugg.map(x=>'<button class="chip" data-act="tsugg" data-id="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div></div>')+'<div class="chat">'+S.chat.map(m=>'<div class="msg '+m.role+'">'+esc(m.text)+'</div>').join("")+(S.chatBusy?'<div class="msg model">…</div>':'')+'</div><div class="row nw"><textarea id="cin" style="min-height:50px;height:50px;flex:4;margin:0" placeholder="Napisz wiadomość..."></textarea><button class="btn" data-act="tsend" style="flex:none">Wyślij</button></div>';
}
function sView(){
  switch(S.page){
    case"tasks":return sTasks();case"path":return sPath();case"cchat":return sCChat();case"learn":return sLearn();case"progress":return sProgress();case"dict":return sDict();case"vocab":return sVocab();
    case"review":return sReview();case"grammar":return sPractice("grammar");case"translate":return sPractice("translate");case"pron":return sPron();case"tutor":return sTutor();
    default:return sHome();
  }
}

let timerId=null,player=null,ytP=null;
function loadYT(){if(ytP)return ytP;ytP=new Promise(res=>{if(window.YT&&window.YT.Player)return res();const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";window.onYouTubeIframeAPIReady=res;document.head.appendChild(s)});return ytP}
function stopPlay(){clearInterval(timerId);timerId=null;if(player){try{player.destroy()}catch(e){}player=null}}
function openPlay(task,type){
  stopPlay();S.err="";S.play={task,kind:type,secs:0,hints:0,done:false};S.page="play";render(true);window.scrollTo(0,0);
}
function expectedList(t,kind){
  if(kind==="song")return t.gaps.map(g=>{const tk=tokens(t.lines[g.line]);return{id:g.id,expected:g.answer,context:tk.map((x,i)=>i===g.tok?"___":x.t).join(""),options:g.options}});
  return(t.items||[]).map((it,i)=>{
    if(kind==="vocab")return{id:"i"+i,expected:it.en,context:"Przetłumacz na "+langOf(t).n+": "+it.pl,pl:it.pl,q:it.pl};
    if(kind==="grammar")return{id:"i"+i,expected:it.answer,context:it.q,explanation:it.explanation,options:it.options,q:it.q};
    return{id:"i"+i,expected:it.en,context:"Przetłumacz na "+langOf(t).n+": "+it.pl,q:it.pl};
  });
}
function songBody(t){
  const gm=t.mode==="choice";
  const lines=t.lines.map((l,li)=>{
    if(!l.trim())return'<div class="ln"></div>';
    return'<div class="ln">'+tokens(l).map((x,i)=>{
      const g=t.gaps.find(g=>g.line===li&&g.tok===i);
      if(!x.core)return esc(x.t);
      if(!g)return'<span class="w" data-act="word" data-w="'+esc(x.core)+'">'+esc(x.t)+'</span>';
      const pre=x.t.slice(0,x.t.indexOf(x.core)),suf=x.t.slice(x.t.indexOf(x.core)+x.core.length);
      if(gm){const o=shuffle([g.answer,...(g.options||[])]);return esc(pre)+'<select class="gap" data-q data-id="'+g.id+'"><option value="">…</option>'+o.map(v=>'<option>'+esc(v)+'</option>').join("")+'</select>'+esc(suf)}
      return esc(pre)+'<input class="gap" data-q data-id="'+g.id+'" style="width:'+Math.max(5,g.answer.length+3)+'ch" autocapitalize="off" autocorrect="off" spellcheck="false">'+esc(suf);
    }).join("")+'</div>';
  }).join("");
  return'<div class="player"><div id="yt"></div></div><div class="row" style="margin-bottom:14px"><button class="btn sec sm" data-act="back5">↺ 5 s</button><button class="btn sec sm" data-act="slow">🐢 Wolniej</button>'+(gm?'':'<button class="btn sec sm" data-act="hint">💡 Podpowiedź −30</button>')+'</div><div class="card lyrics">'+lines+'</div><div class="mut" style="margin:-6px 0 12px">Dotknij dowolnego słowa w tekście, żeby zobaczyć tłumaczenie.</div>';
}
function setBody(t,kind){
  const ex=expectedList(t,kind);
  return ex.map((e,i)=>{
    let c;
    if(kind==="vocab")c='<div class="mut">'+(i+1)+'. Przetłumacz na '+langOf(t).n+'</div><div class="big">'+esc(e.q)+'</div><input class="gap" data-q data-id="'+e.id+'" style="width:100%;margin-top:8px" autocapitalize="off" autocorrect="off" spellcheck="false">';
    else if(kind==="grammar"){
      const ctl=e.options&&e.options.length?'<select class="gap" data-q data-id="'+e.id+'"><option value="">…</option>'+e.options.map(o=>'<option>'+esc(o)+'</option>').join("")+'</select>':'<input class="gap" data-q data-id="'+e.id+'" style="width:14ch" autocapitalize="off">';
      c='<div class="mut">'+(i+1)+'.</div>'+esc(e.q).replace("___",()=>ctl);
      if(!/___/.test(e.q))c+='<div style="margin-top:8px">'+ctl+'</div>';
    }
    else c='<div class="mut">'+(i+1)+'. Przetłumacz na '+langOf(t).n+'</div><div class="big" style="font-size:18px">'+esc(e.q)+'</div><textarea data-q data-id="'+e.id+'" style="min-height:70px;margin-top:8px" autocapitalize="off"></textarea>';
    return'<div class="q" data-qi="'+e.id+'">'+c+'</div>';
  }).join("");
}
function pView(){
  const P=S.play,t=P.task;
  return'<div class="card glow"><div class="row c nw"><div style="flex:3"><div class="mut">'+(KIND[P.kind]||KIND.song)[1]+' · '+langOf(t).flag+'</div><h3 style="margin:0">'+esc(t.title)+'</h3><span class="stars">'+stars(t.difficulty||3)+'</span></div><div class="timer" style="flex:none">⏱ <span id="tm">'+mmss(P.secs)+'</span></div></div></div>'+(P.kind==="song"?songBody(t):setBody(t,P.kind)+(P.kind==="vocab"?'<div class="row" style="margin-bottom:12px"><button class="btn sec sm" data-act="hint">💡 Podpowiedź (−30)</button></div>':''))+'<div id="fb"><button class="btn full" id="chk" data-act="check">Sprawdź z AI</button><button class="btn sec full" data-act="leave" style="margin-top:10px">← Wyjdź bez zapisu</button></div>';
}
async function startPlay(){
  const P=S.play;clearInterval(timerId);
  timerId=setInterval(()=>{if(document.visibilityState==="visible"&&!P.done){P.secs++;const e=$("#tm");if(e)e.textContent=mmss(P.secs)}},1000);
  if(P.kind==="song"){
    await loadYT();if(S.page!=="play"||S.play!==P)return;
    player=new YT.Player("yt",{videoId:P.task.ytId,playerVars:{playsinline:1,rel:0},events:{onError:()=>{const y=$("#yt");if(y)y.outerHTML='<div style="display:flex;align-items:center;justify-content:center;text-align:center;padding:20px">Ten film nie pozwala na osadzanie. <a style="color:#22d3ee" target="_blank" href="https://www.youtube.com/watch?v='+P.task.ytId+'">Otwórz w YouTube</a></div>'}}});
  }
}
function hint(){
  const P=S.play,ex=expectedList(P.task,P.kind);
  for(const e of ex){const el=document.querySelector('input[data-q][data-id="'+e.id+'"]');if(el&&!el.value&&!el.disabled){el.value=String(e.expected)[0];P.hints++;toast("Podpowiedź: pierwsza litera (−30 pkt). Użyto: "+P.hints);return}}
  toast("Brak pustych pól do podpowiedzi");
}
function countUp(el,to){let n=0;const st=Math.max(1,Math.round(to/40));const iv=setInterval(()=>{n=Math.min(to,n+st);el.textContent=n;if(n>=to)clearInterval(iv)},25)}
async function check(){
  const P=S.play,t=P.task,btn=$("#chk");
  btn.disabled=true;btn.textContent="AI sprawdza...";$$(".err").forEach(x=>x.remove());
  const ex=expectedList(t,P.kind);
  const results=ex.map(e=>{const el=document.querySelector('[data-q][data-id="'+e.id+'"]');const v=(el?el.value:"").trim();return{id:e.id,answer:String(e.expected),given:v,context:e.context,status:norm(v)&&norm(v)===norm(e.expected)?"correct":"wrong",explanation:"",category:"",pl:e.pl||""}});
  const toJudge=[];
  results.filter(r=>r.status!=="correct").forEach(r=>{
    const e=ex.find(x=>x.id===r.id);
    if(!r.given){r.explanation="Brak odpowiedzi. Poprawnie: "+r.answer+".";return}
    if(P.kind==="grammar"&&e.explanation){r.explanation=e.explanation;r.category="gramatyka";return}
    toJudge.push({id:r.id,kontekst:r.context,oczekiwana:r.answer,odpowiedzUcznia:r.given,typ:P.kind});
  });
  let tips=results.some(r=>r.status!=="correct")?"Popraw błędy i zagraj jeszcze raz, żeby pobić rekord!":"Świetnie! Wszystko poprawnie. Spróbuj teraz trudniejszego zadania.";
  if(toJudge.length){
    try{const out=await judge(toJudge,langOf(t));(out.results||[]).forEach(o=>{const r=results.find(x=>x.id===o.id);if(r&&["correct","typo","wrong"].includes(o.status)){r.status=o.status;r.explanation=o.explanation||"";r.category=o.category||"";r.pl=o.pl||r.pl}});if(out.tips)tips=out.tips}
    catch(e){btn.disabled=false;btn.textContent="Sprawdź z AI";$("#fb").insertAdjacentHTML("afterbegin",'<div class="err">'+esc(e.message)+'</div>');return}
  }
  P.done=true;
  const sc=scoreFrom(results,P.secs,P.hints),prev=String(t.id).startsWith("adhoc")?null:best(t),rec=sc.score>(prev?prev.score:0);
  const clean=results.map(r=>({id:r.id,answer:r.answer,given:r.given,status:r.status,explanation:r.explanation,category:r.category}));
  const data={studentId:S.sid,studentName:me().name,kind:P.kind,taskId:t.id,title:t.title,lang:t.lang||"en",difficulty:t.difficulty||3,seconds:P.secs,hints:P.hints,results:clean,errors:results.filter(r=>r.status!=="correct").length,total:results.length,score:sc.score,maxScore:sc.max,stars:sc.stars,mega:sc.mega,tips,rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()};
  const ref=await addDoc(collection(db,"attempts"),data);P.attemptId=ref.id;
  results.forEach(r=>{const el=document.querySelector('[data-q][data-id="'+r.id+'"]');if(!el)return;el.disabled=true;el.classList.add(r.status);if(r.status!=="correct"&&el.tagName==="INPUT")el.value=(r.given||"—")+" → "+r.answer;if(el.tagName==="INPUT"&&P.kind==="song")el.style.width=Math.max(10,el.value.length+3)+"ch"});
  const acc=results.filter(r=>r.status==="correct").length/Math.max(1,results.length);
  const st=me(),upd={skill:Math.max(1,Math.min(5,(st.skill||2)+(acc-0.7)*0.8))};
  if(String(t.id).startsWith("adhoc"))upd.xpExtra=increment(Math.round(sc.score/2));
  updateDoc(doc(db,"students",S.sid),upd).catch(()=>{});
  if(P.kind==="song"||P.kind==="vocab")results.filter(r=>r.status!=="correct"&&r.answer&&!/\s/.test(r.answer)).forEach(r=>addVocab({word:r.answer,pl:r.pl},"błąd: "+t.title).catch(()=>{}));
  const bad=results.filter(r=>r.status!=="correct");
  sfx(bad.length?"bad":"ok");setTimeout(()=>sfx(sc.mega||(rec&&!String(t.id).startsWith("adhoc"))?"record":"win"),500);for(let i=0;i<sc.stars;i++)setTimeout(()=>sfx("star",i),1000+i*190);
  $("#fb").innerHTML='<div class="card glow score"><div style="text-align:center">'+mascotHtml(starMood(sc.stars),96)+'</div><div class="mut">Twój wynik</div><div class="n" id="scn">0</div><div class="mut">z '+sc.max+' możliwych punktów · czas '+mmss(P.secs)+(P.hints?' · podpowiedzi '+P.hints:'')+'</div><div class="big-stars">'+[0,1,2,3,4].map(i=>'<span style="animation-delay:'+(i*.18)+'s">'+(i<sc.stars?"★":"☆")+'</span>').join("")+'</div>'+(sc.mega?'<div class="mega" style="margin-top:8px">👑 MEGASTAR!</div>':'')+'<div class="mut" style="margin-top:8px">'+STAR_MSG[sc.stars]+' · ok. '+Math.round(sc.score/20)+' XP (liczy się najlepszy wynik z zadania)</div>'+(rec&&!String(t.id).startsWith("adhoc")?'<div class="badge gold" style="margin-top:8px;font-size:13px">🏆 NOWY REKORD'+(prev?" (poprzedni "+prev.score+")":"")+'</div>':(prev?'<div class="mut" style="margin-top:8px">Rekord do pobicia: '+prev.score+' pkt</div>':''))+'</div>'+bad.map(r=>'<div class="fb '+(r.status==="typo"?"typo":"")+'"><b>'+esc(r.answer)+'</b> <span class="mut">(Ty: '+esc(r.given||"puste")+')</span><br>'+esc(r.explanation)+'</div>').join("")+'<div class="fb correct"><b>Wskazówki AI:</b> '+esc(tips)+'</div><div class="card"><h3>Jak trudne było to dla Ciebie?</h3><div class="mut">1 = bardzo łatwe, 5 = bardzo trudne</div><div class="rate" id="rt">'+[1,2,3,4,5].map(n=>'<button data-act="rate" data-id="'+n+'">'+n+'</button>').join("")+'</div></div><div class="row"><button class="btn" data-act="again">↻ Zagraj jeszcze raz</button><button class="btn sec" data-act="leave">Zakończ</button></div>';
  countUp($("#scn"),sc.score);$("#fb").scrollIntoView({behavior:"smooth"});
  if(bad.length)toast("Błędne słówka dodano do powtórek 🔁");
}
async function estimateLevel(sid){
  const A=S.attempts.filter(a=>a.studentId===sid&&["song","vocab","grammar","translate"].includes(kindOf(a))&&(a.lang||"en")===((stu(sid)&&stu(sid).lang)||"en")).sort((x,y)=>x.createdAt-y.createdAt).slice(-10);
  if(A.length<2)return;
  const data=A.map(a=>({typ:kindOf(a),trudnosc:a.difficulty,pozycji:(a.results||[]).length,bledy:errN(a),ocenaUcznia:a.rating,minuty:Math.round((a.seconds||0)/60)}));
  const o=await ai("Jesteś lektorem "+langOf(stu(sid)).g+". Oszacuj obecny poziom ucznia wg CEFR (A1,A2,B1,B2,C1,C2) na podstawie ostatnich wyników (od najstarszych). Skala trudności i oceny ucznia: 1-5. Dane: "+JSON.stringify(data)+"\nZwróć JSON: {\"level\":\"A2\",\"comment\":\"2-3 zdania po polsku: mocne strony, nad czym pracować, trend\"}. Gdy danych mało, zaznacz to.");
  await updateDoc(doc(db,"students",sid),{level:LEVELS.includes(o.level)?o.level:"A1",levelComment:o.comment||"",levelAt:Date.now()});
}
async function startReview(){
  const q=dueVocab().slice(0,15);
  if(!q.length){toast("Brak słówek do powtórki 🎉");return}
  S.rev={q:q.map(v=>({id:v.id,need:0,wrongs:0})),total:q.length,doneN:0,i:0,firstOk:0,wrongN:0,mastered:0,ans:null,t0:Date.now(),log:[],finished:false};S.page="review";render(true);
  for(const v of q){if(!v.pl){try{const d=await lookup(v.word);await updateDoc(doc(db,"vocab",v.id),{pl:d.pl,pos:d.pos||"",ex:d.examples||[]})}catch(e){}}}
  render(true);
}
const IVD=[0,0,1,3,7,16];
async function revAnswer(val,skip){
  const R=S.rev,c=R.q[R.i],v=S.vocab.find(x=>x.id===c.id);
  const a=norm(val),b=norm(v.word);let ok=!skip&&a===b,near=false;
  if(!ok&&!skip&&a&&b.length>4&&lev(a,b)===1){ok=true;near=true}
  R.log.push({id:v.id,answer:v.word,given:skip?"":val,status:ok?"correct":"wrong"});
  let upd,msg="";
  if(ok){
    if(c.wrongs===0){
      R.firstOk++;c.done=true;
      const nb=(v.box||1)+1;
      if(nb>5){upd={mastered:true,box:5};R.mastered++;msg="Opanowane — to słówko wylatuje z listy powtórek 🎉"}
      else{upd={box:nb,due:Date.now()+IVD[nb]*DAY};msg="Wróci za "+IVD[nb]+" "+(IVD[nb]===1?"dzień":"dni")+"."}
    }else{
      c.need--;
      if(c.need<=0){c.done=true;upd={box:2,due:Date.now()+DAY};msg="Utrwalone! Wróci jutro."}
      else{upd={};msg="Dobrze! Jeszcze "+c.need+"× dla utrwalenia."}
    }
    upd.ok=(v.ok||0)+1;
  }else{
    c.wrongs++;c.need=3;R.wrongN++;
    upd={box:1,due:Date.now()+10*60000,bad:(v.bad||0)+1,lapses:(v.lapses||0)+1,mastered:false};
    msg="Zostaje w puli — wróci jeszcze 3 razy w tej powtórce.";
  }
  R.ans={ok,near,msg};sfx(ok?"ok":"bad");
  if(c.done)R.doneN++;
  updateDoc(doc(db,"vocab",v.id),upd).catch(()=>{});
  render(true);
}
async function revNext(){
  const R=S.rev,c=R.q[R.i];R.ans=null;
  if(c&&c.done)R.i++;
  else if(c){R.q.splice(R.i,1);R.q.splice(Math.min(R.q.length,R.i+3),0,c)}
  if(R.i>=R.q.length)await finishReview();
  render(true);
}
async function revKnow(){
  const R=S.rev,c=R.q[R.i];
  await updateDoc(doc(db,"vocab",c.id),{mastered:true,box:5});
  R.q.splice(R.i,1);R.doneN++;R.mastered++;R.total=Math.max(R.total,R.doneN);
  if(R.i>=R.q.length)await finishReview();
  render(true);
}
async function finishReview(){
  const R=S.rev;if(R.finished)return;R.finished=true;R.i=R.q.length;
  if(!R.log.length)return;
  const n=R.total,pct=R.firstOk/Math.max(1,n),sec=Math.round((Date.now()-R.t0)/1000);
  addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"review",taskId:"adhoc:review",title:"Powtórka słówek",lang:myCode(),difficulty:3,seconds:sec,hints:0,results:R.log.map(r=>({...r,explanation:"",category:"słownictwo"})),errors:R.wrongN,total:R.log.length,score:R.firstOk*10,maxScore:n*10,stars:pct>=.9?5:pct>=.75?4:pct>=.55?3:pct>=.35?2:pct>=.15?1:0,mega:false,tips:"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()}).catch(()=>{});
  updateDoc(doc(db,"students",S.sid),{xpExtra:increment(R.firstOk*5)}).catch(()=>{});
}
function cmpSpeech(exp,heard){
  const e=norm(exp).split(" ").filter(Boolean),h=norm(heard).split(" ").filter(Boolean);
  const pool=[...h];const words=e.map(w=>{const i=pool.indexOf(w);if(i>=0){pool.splice(i,1);return{w,ok:true}}return{w,ok:false}});
  return{words,pct:Math.round(100*words.filter(x=>x.ok).length/Math.max(1,e.length))};
}
async function sendChat(text){
  if(!text.trim()||S.chatBusy)return;
  S.chat.push({role:"user",text});S.chatBusy=true;render(true);
  const st=me(),E=errWords(S.sid).top.slice(0,6).map(x=>x.w).join(", ");
  const sys="Jesteś osobistym nauczycielem "+myLang().g+" dla ucznia z Polski. "+ctxOf(st)+" Najczęstsze błędy ucznia: "+(E||"brak danych")+". Odpowiadaj po polsku, prosto i krótko, a przykłady podawaj "+myLang().adv+" z tłumaczeniem na polski. Delikatnie poprawiaj błędy ucznia. Zadawaj pytania kontrolne i proponuj mini-ćwiczenia. Jeśli uczeń chce rozmawiać w języku nauki ("+myLang().n+"), prowadź rozmowę na jego poziomie i poprawiaj go.";
  try{
    const contents=S.chat.slice(-12).map(m=>({role:m.role,parts:[{text:m.text}]}));
    const r=await aiCall(contents,false,sys);S.chat.push({role:"model",text:r.trim()});
  }catch(e){S.chat.push({role:"model",text:"⚠️ "+e.message})}
  S.chatBusy=false;render(true);setTimeout(()=>{const i=$("#cin");if(i)i.focus();window.scrollTo(0,document.body.scrollHeight)},50);
}
async function getRecs(){
  const st=me(),E=errWords(S.sid),due=dueVocab().length;
  toast("AI przygotowuje rekomendacje...");
  const o=await ai("Jesteś doradcą nauki "+myLang().g+". "+ctxOf(st)+" Najczęstsze błędy: "+JSON.stringify(E.top.slice(0,8).map(x=>x.w))+". Kategorie błędów: "+JSON.stringify(E.cat)+". Słówek do powtórki: "+due+". Zaproponuj 3 konkretne następne kroki. action to jedno z: grammar, translate, review, pron, tutor, dict. topic: temat (np. 'Czasy') lub pusty. Zwróć JSON: {\"recs\":[{\"title\":\"krótki tytuł\",\"why\":\"jedno zdanie po polsku dlaczego\",\"action\":\"grammar\",\"topic\":\"\"}]}");
  await updateDoc(doc(db,"students",S.sid),{recs:(o.recs||[]).slice(0,4),recsAt:Date.now()});
}
async function analyze(id){
  const st=stu(id),E=errWords(id);
  if(!E.top.length){toast("Brak błędów do analizy");return}
  toast("AI analizuje błędy...");
  const items=[];S.attempts.filter(a=>a.studentId===id).slice(-15).forEach(a=>(a.results||[]).forEach(r=>{if(est(a,r)!=="correct")items.push({oczekiwana:r.answer,odpowiedz:r.given,kategoria:r.category})}));
  const o=await ai("Jesteś nauczycielem "+langOf(st).g+". "+ctxOf(st)+" Przeanalizuj błędy ucznia i wskaż wzorce (np. mylone końcówki, czasy, fałszywi przyjaciele, słuch). Dane: "+JSON.stringify(items.slice(-40))+" Kategorie: "+JSON.stringify(E.cat)+"\nZwróć JSON: {\"patterns\":[{\"title\":\"...\",\"detail\":\"po polsku, 1-2 zdania\"}],\"advice\":\"2-3 zdania rad po polsku\"}");
  await updateDoc(doc(db,"students",id),{analysis:{patterns:(o.patterns||[]).slice(0,5),advice:o.advice||"",at:Date.now()}});
}
async function genPractice(kind){
  const st=me();let topic=(S.tmp.custom||"").trim()||S.tmp.topic||"";
  const n=Number($("#pcount").value||8);S.tmp.genBusy=true;render(true);
  try{
    if(/auto/.test(topic)){const E=errWords(S.sid).top.slice(0,6).map(x=>x.w).join(", ");topic="błędy ucznia związane ze słowami: "+(E||"różne")}
    const items=await genSet(kind,topic,n,lvlOf(st),"trudność dopasowana "+(st.skill||2).toFixed(1)+"/5",langOf(st));
    if(!items.length)throw new Error("AI nie zwróciło ćwiczeń. Spróbuj ponownie.");
    S.tmp.genBusy=false;openPlay({id:"adhoc:"+kind,title:(kind==="grammar"?"Gramatyka: ":"Tłumaczenia: ")+(topic||"mix").slice(0,40),type:kind,difficulty:Math.round(st.skill||2),items,topic,lang:st.lang||"en"},kind);
  }catch(e){S.tmp.genBusy=false;S.err=e.message;render(true)}
}

const pathOf=()=>S.paths.find(p=>p.id===S.sid+"_"+myCode());
const nodesOf=P=>{const a=[];(P.units||[]).forEach((u,ui)=>(u.lessons||[]).forEach((l,li)=>a.push({u:ui,l:li,title:l})));return a};
const isDone=(P,u,l)=>!!(P.prog&&P.prog[u+"_"+l]&&P.prog[u+"_"+l].done);
const curNode=P=>nodesOf(P).find(n=>!isDone(P,n.u,n.l));
function pathStats(sid,code){const P=S.paths.find(p=>p.id===sid+"_"+code);if(!P)return null;const all=nodesOf(P);return{done:all.filter(n=>isDone(P,n.u,n.l)).length,total:all.length,level:(P.profile&&P.profile.level)||P.level||"A0"}}


const courseStreak=sid=>{const d=new Set(S.attempts.filter(a=>a.studentId===sid&&a.kind==="path").map(a=>a.day));let n=0,i=d.has(today())?0:1;while(d.has(dayAgo(i))){n++;i++}return n};
const msgHtml=(m)=>'<div class="msg '+m.role+'">'+esc(m.text)+'</div>';
function initOnb(){
  const lg=myLang();
  return S.onb={msgs:[{role:"model",text:"Cześć! Jestem Darek 🐓 i poprowadzę Cię przez kurs "+lg.g+" od samego początku. Zanim ułożę Twoją ścieżkę, chcę Cię trochę poznać. Powiedz mi: po co chcesz uczyć się tego języka? (np. wyjazd, praca, hobby, rodzina)"}],busy:false,profile:null,done:false,turns:0};
}
function sPath(){
  const P=pathOf(),lg=myLang();
  if(P&&P.v!==3)upgradeUnits(P);
  const banner='<div class="cbanner">🐓 KURS AI · osobny tryb nauki od zera</div>';
  if(!P){
    const O=S.onb||initOnb();
    return banner+'<h2>Kurs: '+lg.flag+' '+lg.n+'</h2><div class="card glow" style="text-align:center">'+mascotHtml(O.busy?"talk":"happy",96)+'<div class="mut">Kurs jest całkowicie osobny od piosenek i zadań nauczyciela. Darek porozmawia z Tobą, ustali, od czego zacząć, i sam ułoży ścieżkę — krok po kroku, od zera.</div></div><div class="chat">'+O.msgs.map(msgHtml).join("")+(O.busy?'<div class="msg model">…</div>':'')+'</div>'
      +(S.tmp.pathBusy?'<div class="card mut" style="text-align:center">Darek układa Twój kurs…</div>':O.done?'<button class="btn full" data-act="pathBuild">🐓 Ułóż mój kurs</button>':'<div class="row nw"><textarea id="oin" style="min-height:50px;height:50px;flex:4;margin:0" placeholder="Napisz odpowiedź..."></textarea><button class="btn" data-act="onbSend" style="flex:none">Wyślij</button></div><button class="chip" data-act="onbSkip" style="margin-top:12px">Pomiń rozmowę — zaczynam całkiem od zera</button>');
  }
  const pr=P.profile||{level:P.level},all=nodesOf(P),done=all.filter(n=>isDone(P,n.u,n.l)).length,cur=curNode(P);
  let k=0;const offs=[0,46,74,46,0,-46,-74,-46];
  const units=(P.units||[]).map((u,ui)=>'<div class="unit"><div class="mut" style="color:#fff8e6">Jednostka '+(ui+1)+'</div><h3 style="margin:2px 0">'+esc(u.title)+'</h3><div class="mut" style="color:#fff8e6">'+esc(u.desc||"")+'</div><div class="mut" style="color:#fff8e6">Etapy: '+u.lessons.filter((x,li)=>isDone(P,ui,li)).length+' / '+u.lessons.length+'</div></div><div style="text-align:center">'+u.lessons.map((t,li)=>{
    const d=isDone(P,ui,li),isCur=cur&&cur.u===ui&&cur.l===li,state=d?"done":isCur?"cur":"lock",pr2=P.prog&&P.prog[ui+"_"+li],off=offs[k++%8];
    return '<div style="transform:translateX('+off+'px);margin:14px 0"><button class="node '+state+'" data-act="openLesson" data-u="'+ui+'" data-l="'+li+'">'+(d?"★":isCur?"▶":"🔒")+'</button><div class="mut" style="margin-top:6px">'+(li+1)+'. '+esc(t)+((((u.roles||[])[li]==="test")||/^test/i.test(t))?' ⚖️':'')+'</div>'+(d?'<div class="stars" style="font-size:12px">'+stars(pr2.stars!=null?pr2.stars:1)+'</div>':'')+'</div>'}).join("")+'</div>').join("");
  return banner+'<h2>Kurs: '+lg.flag+' '+lg.n+' · poziom '+esc(pr.level||"A0")+'</h2><div class="card glow"><div class="row c nw"><div style="flex:none">'+mascotHtml("happy",84)+'</div><div style="flex:3"><b>'+(cur?'Dziś: '+esc(cur.title):'Ukończyłeś wszystkie dostępne lekcje!')+'</b><div class="mut">'+done+' lekcji · '+(P.xp||0)+' XP kursu · 🔥 '+courseStreak(S.sid)+' dni</div><div class="mut">Tempo: '+({fast:"szybkie 🚀",slow:"spokojne 🐢"}[pr.pace]||"normalne")+(pr.goal?' · cel: '+esc(pr.goal):'')+'</div></div></div><button class="btn full" data-act="cchat" style="margin-top:12px">💬 Porozmawiaj z Darkiem</button></div>'+'<div class="tiles" style="margin:14px 0"><div class="tile" data-act="srsStart"><span class="em">🧠</span><b>Powtórka słówek</b><span>'+(dueCW().length?dueCW().length+' do powtórki':'nic na dziś')+'</span></div><div class="tile" data-act="cdict"><span class="em">📚</span><b>Słownik kursu</b><span>'+myCW().length+' słów</span></div><div class="tile" data-act="mistakes"><span class="em">🔁</span><b>Powtórka błędów</b><span>'+((P.mistakes||[]).length?(P.mistakes||[]).length+' do powtórki':'brak błędów')+'</span></div><div class="tile" data-act="callStart"><span class="em">📞</span><b>Rozmowa telefoniczna</b><span>około minuty z Darkiem</span></div><div class="tile" data-act="newsStart"><span class="em">📰</span><b>Prawdziwa wiadomość</b><span>prasa w Twoim języku</span></div></div>'+tempoChips()+units+'<div class="mut" style="text-align:center;margin-top:18px">Darek dokłada kolejne lekcje na bieżąco, dopasowując je do Twoich wyników.</div><button class="btn danger full" data-act="pathReset" style="margin-top:14px">Zacznij kurs od nowa</button>';
}
function sCChat(){
  const P=pathOf();if(!P)return'<div class="card mut">Najpierw rozpocznij kurs.</div>';
  const C=S.cc||(S.cc={msgs:[],busy:false}),sugg=["Za łatwo — przyspiesz","Za trudno — zwolnij","Wytłumacz mi ostatnią lekcję","Zadaj mi kilka pytań"];
  return'<div class="cbanner">🐓 KURS AI · rozmowa z Darkiem</div><h2>Rozmowa z Darkiem</h2>'+(C.msgs.length?'':'<div class="card"><div class="mut">Powiedz Darkowi, jak Ci idzie. Może zmienić tempo, poziom i tematy kolejnych lekcji, wytłumaczyć zagadnienia albo przepytać Cię z poznanego materiału.</div><div class="chips" style="margin-top:10px">'+sugg.map(x=>'<button class="chip" data-act="ccsugg" data-id="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div></div>')+'<div class="chat">'+C.msgs.map(msgHtml).join("")+(C.busy?'<div class="msg model">…</div>':'')+'</div><div class="row nw"><textarea id="ccin" style="min-height:50px;height:50px;flex:4;margin:0" placeholder="Napisz do Darka..."></textarea><button class="btn" data-act="ccsend" style="flex:none">Wyślij</button></div>';
}
async function onbSend(text){
  const O=S.onb;if(!text.trim()||O.busy||O.done)return;
  const lg=myLang();O.msgs.push({role:"user",text});O.busy=true;O.turns++;render(true);
  const sys="Jesteś Darek, przyjazny kogut-asystent w kursie języka "+lg.g+" dla Polaka. Prowadzisz krótką rozmowę wstępną po polsku, aby dobrać kurs OD ZERA do tego ucznia. Zadawaj JEDNO pytanie naraz, krótko i ciepło. Ustal: cel nauki, czy uczeń zna jakieś słowa lub uczył się wcześniej, ile czasu może ćwiczyć. Jeśli uczeń nie zaczyna od zera, zadaj 3 krótkie pytania sprawdzające w języku "+lg.n+" (po jednym, od prostego do trudniejszego, np. przywitanie, liczby, proste zdanie) i oceń poziom. Po 4-7 odpowiedziach ucznia zakończ rozmowę: done=true, krótko podsumuj plan w reply i wypełnij profile (level: A0 = zupełne zero, A1, A2, B1 lub B2; goal; notes = krótki opis ucznia; pace: normal). Zwróć JSON: {\"reply\":\"wiadomość do ucznia\",\"done\":false,\"profile\":{\"level\":\"A0\",\"goal\":\"\",\"notes\":\"\",\"pace\":\"normal\"}}. Pole profile wypełniaj tylko gdy done=true.";
  try{
    const o=await aiCall(O.msgs.map(m=>({role:m.role,parts:[{text:m.text}]})),true,sys);
    O.msgs.push({role:"model",text:String(o.reply||"…")});
    if(o.done||O.turns>=8){O.done=true;const p=o.profile||{};O.profile={level:["A0","A1","A2","B1","B2"].includes(p.level)?p.level:"A0",goal:String(p.goal||""),notes:String(p.notes||""),pace:"normal"}}
  }catch(e){O.msgs.push({role:"model",text:"⚠️ "+e.message})}
  O.busy=false;render(true);setTimeout(()=>{const i=$("#oin");if(i)i.focus();window.scrollTo(0,document.body.scrollHeight)},50);
}
async function genUnits(profile,doneTitles,n){
  const lg=myLang();
  const o=await ai("Jesteś metodykiem nauczania "+lg.g+" w stylu Duolingo. Uczeń to Polak, który uczy się języka "+lg.n+" w osobnym kursie. Poziom: "+(profile.level||"A0")+" (A0 = zupełnie od zera). Cel: "+(profile.goal||"ogólny")+". Uwagi o uczniu: "+(profile.notes||"brak")+". Tempo: "+(profile.pace||"normal")+". Ukończone dotąd lekcje: "+(doneTitles.length?JSON.stringify(doneTitles):"brak — to początek kursu")+". Zaprojektuj kolejne "+n+" jednostki tematyczne po 4 lekcje (krótkie tytuły po polsku). Zacznij od absolutnych podstaw, jeśli to początek (np. wymowa i alfabet, powitania, najprostsze zwroty, liczby, podstawowe czasowniki), potem stopniowo zwiększaj trudność. Nie powtarzaj tematów już ukończonych. Opieraj się wyłącznie na tematyce kursu, nie na piosenkach. Zwróć JSON: {\"units\":[{\"title\":\"\",\"desc\":\"jedno zdanie po polsku\",\"lessons\":[\"\",\"\",\"\",\"\"]}]}");
  const units=(o.units||[]).filter(u=>u.title&&Array.isArray(u.lessons)&&u.lessons.length).map(u=>({title:String(u.title),desc:String(u.desc||""),lessons:u.lessons.slice(0,5).map(String)})).slice(0,3);
  if(!units.length)throw new Error("AI nie ułożyło kursu. Spróbuj ponownie.");
  return units;
}
async function sendCChat(text){
  const C=S.cc,P=pathOf();if(!text.trim()||C.busy||!P)return;
  const lg=myLang(),pr=P.profile||{};
  C.msgs.push({role:"user",text});C.busy=true;render(true);
  const cur=curNode(P);
  const sys="Jesteś Darek, kogut-asystent w kursie języka "+lg.g+" dla Polaka (kurs od zera, zupełnie osobny od innych trybów aplikacji). Profil ucznia: poziom "+(pr.level||"A0")+", cel: "+(pr.goal||"brak")+", uwagi: "+(pr.notes||"brak")+", tempo: "+(pr.pace||"normal")+". Poznane słowa: "+((P.learned||[]).slice(-40).join(", ")||"brak")+". Ostatnie wyniki: "+JSON.stringify((P.recent||[]).slice(-3))+". Bieżąca lekcja: "+(cur?cur.title:"brak")+". Rozmawiaj po polsku, prosto i ciepło, dużo tłumacz zagadnienia (z przykładami "+lg.adv+" i tłumaczeniem). Jeśli uczeń prosi o zmianę tempa/poziomu albo opisuje swoje potrzeby, zaktualizuj profile (pace: fast/normal/slow; level: A0-B2; goal; notes) — w przeciwnym razie zostaw profile puste. Zwróć JSON: {\"reply\":\"...\",\"profile\":{\"level\":\"\",\"pace\":\"\",\"goal\":\"\",\"notes\":\"\"}}.";
  try{
    const o=await aiCall(C.msgs.slice(-12).map(m=>({role:m.role,parts:[{text:m.text}]})),true,sys);
    C.msgs.push({role:"model",text:String(o.reply||"…")});
    const p=o.profile||{},upd={};
    if(["A0","A1","A2","B1","B2"].includes(p.level))upd["profile.level"]=p.level;
    if(["fast","normal","slow"].includes(p.pace))upd["profile.pace"]=p.pace;
    if(p.goal)upd["profile.goal"]=String(p.goal);
    if(p.notes)upd["profile.notes"]=String(p.notes);
    if(Object.keys(upd).length){await updateDoc(doc(db,"paths",P.id),upd);toast("Darek dostosował Twoją ścieżkę 🐓")}
  }catch(e){C.msgs.push({role:"model",text:"⚠️ "+e.message})}
  C.busy=false;render(true);setTimeout(()=>{const i=$("#ccin");if(i)i.focus();window.scrollTo(0,document.body.scrollHeight)},50);
}
function cleanEx(e,i){
  if(!e||!e.type)return null;
  const o={id:"e"+i,type:e.type,prompt:String(e.prompt||""),answer:String(e.answer||""),alt:(e.alt||[]).map(String),explanation:String(e.explanation||""),tr:String(e.tr||"")};
  if(e.type==="choice"){
    const opts=[...new Set([...(e.options||[]).map(String),o.answer])].filter(Boolean);
    if(!o.answer||opts.length<2||!o.prompt)return null;
    o.options=shuffle(opts).slice(0,5);if(!o.options.some(x=>norm(x)===norm(o.answer)))o.options[0]=o.answer;
    o.ci=o.options.findIndex(x=>norm(x)===norm(o.answer));return o;
  }
  if(e.type==="tiles"){
    const base=o.answer.split(/\s+/).filter(Boolean);if(base.length<2||!o.prompt)return null;
    const extra=(e.tiles||[]).map(String).filter(t=>!base.some(b=>norm(b)===norm(t))).slice(0,3);
    o.tiles=shuffle([...base,...extra]);return o;
  }
  if(e.type==="type"||e.type==="listen"||e.type==="speak"){if(!o.answer||(e.type==="type"&&!o.prompt))return null;return o}
  if(e.type==="match"){
    const pairs=(e.pairs||[]).filter(p=>p&&p.a&&p.b).map(p=>({a:String(p.a),b:String(p.b)})).slice(0,5);
    if(pairs.length<3)return null;o.pairs=pairs;return o;
  }
  return null;
}

async function genLesson(P,u,l){
  const lg=myLang(),un=P.units[u],title=un.lessons[l],pr=P.profile||{level:P.level};
  const rawRole=(un.roles&&un.roles[l])||"vocab",role=ALIAS[rawRole]||rawRole,cfg=ROLE_CFG[role]||ROLE_CFG.vocab,test=role==="test",variant=(un.roles||[]).slice(0,l+1).filter(r=>(ALIAS[r]||r)===role).length,nw=(role==="vocab"||role==="vocab2")?6:(["sit","dialog","reading"].includes(role)?3:0),cardName=role==="sit"?"Sytuacja":role==="reading"?"Tekst":"Przypomnienie";
  const recent=(P.recent||[]).slice(-3).map(r=>r.t+" ("+r.acc+"%"+(r.wrong&&r.wrong.length?", pomyłki: "+r.wrong.map(w=>w.o).join(", "):"")+")").join("; ");
  const learned=(P.learned||[]).slice(-45).join(", ");
  const pace=pr.pace==="fast"?"szybkie — uczeń radzi sobie świetnie, podnieś trudność":pr.pace==="slow"?"wolne — uczeń ma trudności, tłumacz prościej i więcej powtarzaj":"normalne";
  const early=(un.syl!=null&&un.syl<2)?"To najwcześniejsza część kursu: zakładaj, że uczeń nie zna NIC — wyjaśnij też podstawowe pojęcia (alfabet, wymowa, rodzajnik, osoba, czas) prostym językiem i na przykładach. ":"";
  const o=await ai("Jesteś doświadczonym lektorem "+lg.g+" i piszesz lekcję do kursu OD ZERA dla Polaka, ułożonego jak dobry podręcznik: program zgodny z poziomami CEFR i typowym układem podręczników do nauki "+lg.g+" (jednostka tematyczna + zagadnienie gramatyczne, "+un.lessons.length+" etapów jednostki z dużym utrwalaniem materiału jak w Duolingo). Poziom ucznia: "+(pr.level||"A0")+". Cel: "+(pr.goal||"ogólny")+". Uwagi o uczniu: "+(pr.notes||"brak")+". Tempo: "+pace+". Jednostka: \""+un.title+"\""+(un.grammar?" (zagadnienie gramatyczne: "+un.grammar+")":"")+". Etap "+(l+1)+" z "+un.lessons.length+": \""+title+"\". "+(ROLE_TXT[role]||"")+(variant>1?" To jest "+variant+". etap tego typu w jednostce — użyj INNYCH słów, sytuacji i przykładów niż w poprzednich etapach.":"")+" "+early+"Ostatnie wyniki w kursie: "+(recent||"to początek kursu")+". Słowa już poznane w kursie (wykorzystuj je i powtarzaj): "+(learned||"brak")+". WAŻNE: opieraj się wyłącznie na materiale tego kursu, nie na piosenkach ani zadaniach spoza kursu. "+(nw===0?"Nie wprowadzaj nowych słów — utrwalaj poznane. ":nw===3?"Możesz wprowadzić najwyżej 3 nowe słowa lub zwroty, tylko jeśli są potrzebne w tej sytuacji; resztę buduj z już poznanych. ":"Wprowadź maksymalnie 5-6 NOWYCH słów, resztę buduj z już poznanych. ")+QUALITY+"BARDZO OBFICIE tłumacz i wyjaśniaj, tak jakby uczeń nie znał niczego: każde słowo, każdy przykład i każde zdanie ma tłumaczenie na polski i wymowę zapisaną polskimi literami (pron). Liczba kart teach: "+cfg.tc+(cfg.tc>=3?" — (1) 'Nowe słowa' lub 'Powtórka' ze słowami i wymową; (2) 'Jak to działa' — wyjaśnienie zasady, gramatyki albo wymowy po polsku, 8-12 zdań, prosto, z porównaniem do polskiego i typowymi błędami Polaków, plus 3 przykłady; (3) 'W praktyce' — 4 przykładowe zdania lub mini-dialog z tłumaczeniem.":" — jedna karta '"+cardName+"' z krótkim, ale konkretnym wyjaśnieniem po polsku (4-6 zdań), słowami i 3 przykładami.")+" Każde słowo w words ma też: g = rodzaj gramatyczny (dla rzeczowników: rodzaj męski/żeński/nijaki wraz z rodzajnikiem, np. 'rodzaj żeński, la casa'; dla pozostałych słów: część mowy po polsku), ex = naturalne, poprawne gramatycznie zdanie przykładowe z tym słowem, ex_pl = jego tłumaczenie, ctx = kontekst użycia po polsku (1 zdanie: kiedy i w jakiej sytuacji; rejestr formalny lub potoczny). Każdy przykład: t = zdanie w języku "+lg.n+", pl = tłumaczenie, pron = wymowa polskimi literami. Ćwiczenia: "+cfg.ex+", ułożone od łatwych do trudniejszych. Polecenia (prompt) po polsku, odpowiedzi (answer) w języku "+lg.n+"; w ćwiczeniach tiles dodaj 2-3 mylące słowa, w match 4 pary (a = słowo w "+lg.n+", b = polskie), w listen i speak answer = krótkie zdanie. Każde ćwiczenie ma: explanation = 2-3 zdania po polsku (dlaczego ta odpowiedź, jaka zasada, typowy błąd) oraz tr = pełne tłumaczenie poprawnej odpowiedzi na polski. Dodatkowo pole video: query_pl = fraza do wyszukiwarki YouTube PO POLSKU (np. 'hiszpański dla początkujących — powitania'), która znajdzie krótki film po polsku uczący tego zagadnienia języka "+lg.n+", query_en = ta sama fraza po angielsku (awaryjnie, gdy nie będzie polskiego filmu), watch = 2-3 punkty po polsku, na co zwrócić uwagę podczas oglądania. Zwróć JSON: {\"teach\":[{\"title\":\"\",\"body\":\"\",\"examples\":[{\"t\":\"\",\"pl\":\"\",\"pron\":\"\"}],\"words\":[{\"w\":\"\",\"pl\":\"\",\"pron\":\"\",\"g\":\"\",\"ex\":\"\",\"ex_pl\":\"\",\"ctx\":\"\"}]}],\"video\":{\"query_pl\":\"\",\"query_en\":\"\",\"watch\":[\"\"]},\"exercises\":[{\"type\":\"choice\",\"prompt\":\"\",\"answer\":\"\",\"options\":[\"\",\"\",\"\",\"\"],\"explanation\":\"\",\"tr\":\"\"},{\"type\":\"tiles\",\"prompt\":\"\",\"answer\":\"\",\"tiles\":[\"\"],\"explanation\":\"\",\"tr\":\"\"},{\"type\":\"type\",\"prompt\":\"\",\"answer\":\"\",\"alt\":[],\"explanation\":\"\",\"tr\":\"\"},{\"type\":\"match\",\"pairs\":[{\"a\":\"\",\"b\":\"\"}]},{\"type\":\"listen\",\"answer\":\"\",\"explanation\":\"\",\"tr\":\"\"},{\"type\":\"speak\",\"answer\":\"\",\"explanation\":\"\",\"tr\":\"\"}]}");
  let ex=(o.exercises||[]).map(cleanEx).filter(Boolean);
  if(ex.length<6)throw new Error("AI przygotowało za mało ćwiczeń. Spróbuj jeszcze raz.");
  const teach=(o.teach||[]).filter(c=>c&&c.title).map(c=>({title:String(c.title),body:String(c.body||""),examples:(c.examples||[]).filter(e=>e&&e.t).map(e=>({t:String(e.t),pl:String(e.pl||""),pron:String(e.pron||"")})).slice(0,8),words:(c.words||[]).filter(w=>w&&w.w).map(w=>({w:String(w.w),pl:String(w.pl||""),pron:String(w.pron||""),g:String(w.g||""),ex:String(w.ex||""),ex_pl:String(w.ex_pl||""),ctx:String(w.ctx||"")})).slice(0,8)})).slice(0,4);
  if(!teach.length)throw new Error("AI nie przygotowało wyjaśnień. Spróbuj jeszcze raz.");
  if(role==="reading"&&teach[0])teach[0].tap=true;
  ex=await reviewExercises(lg,pr.level||"A0",ex,teach);
  if(ex.length<6)throw new Error("Po sprawdzeniu poprawności zostało za mało ćwiczeń. Spróbuj ponownie.");
  const words=teach.flatMap(c=>c.words),v=o.video||{};
  return{reviewed:true,teach,video:{query:String(v.query_pl||v.query||""),query_pl:String(v.query_pl||v.query||""),query_en:String(v.query_en||""),watch:(v.watch||[]).map(String).slice(0,3)},words:words.slice(0,8).map(w=>({w:w.w,pl:w.pl})),exercises:ex,createdAt:Date.now()};
}
const newSt=ex=>({sp:null,pick:-1,built:[],val:"",selL:-1,matched:[],right:ex.type==="match"?shuffle(ex.pairs.map((_,i)=>i)):[]});

async function openLesson(u,l){
  const P=pathOf();if(!P)return;
  const cur=curNode(P);
  if(!isDone(P,u,l)&&!(cur&&cur.u===u&&cur.l===l)){toast("Najpierw ukończ poprzednie lekcje 🔒");return}
  S.page="lesson";S.les={phase:"loading",u,l,title:P.units[u].lessons[l]};render(true);
  try{
    const id=P.id+"_"+(P.createdAt||0)+"_"+u+"_"+l,ref=doc(db,"lessons",id),sn=await getDoc(ref);
    let data;if(sn.exists())data=sn.data();else{data=await genLesson(P,u,l);await setDoc(ref,data)}
    if(!data.reviewed&&data.exercises){
      const rv=await reviewExercises(myLang(),(P.profile&&P.profile.level)||"A0",data.exercises,data.teach||[]);
      if(rv.length>=6)data.exercises=rv;
      data.reviewed=true;updateDoc(ref,{exercises:data.exercises,teach:data.teach||[],reviewed:true}).catch(()=>{});
    }
    if(data.video&&data.video.query&&!data.video.tried){
      data.video.tried=true;
      try{if(ytKey()){const f=await findLessonVideo(data.video);if(f){data.video.id=f.id;data.video.title=f.title;data.video.channel=f.channel;data.video.lang=f.lang}}}catch(e){data.video.tried=false}
      if(data.video.tried)updateDoc(ref,{video:data.video}).catch(()=>{});
    }
    const teach=(data.teach&&data.teach.length)?data.teach:[{title:P.units[u].lessons[l],body:data.tip||"",examples:[],words:(data.words||[]).map(w=>({w:w.w,pl:w.pl,pron:""}))}];
    S.les={phase:"teach",ci:0,u,l,title:P.units[u].lessons[l],teach,video:data.video||null,learn:teach.flatMap(c=>c.words.map(w=>w.w)),words:data.words||[],base:data.exercises,first:!isDone(P,u,l)};
    render(true);
  }catch(e){S.page="path";S.err=e.message;S.les=null;render(true)}
}
const teachHtml=c=>'<div class="card glow"><h2 style="margin-top:0">'+esc(c.title)+'</h2>'+(c.body?(c.tap?'<div style="font-size:17px;line-height:1.8">'+wordsHtml(c.body)+'</div><div class="row nw" style="margin-top:10px"><button class="btn sec sm" data-act="sayw" data-w="'+esc(c.body.slice(0,700))+'">🔊 Przeczytaj na głos</button><button class="btn sec sm" data-act="sayw" data-w="'+esc(c.body.slice(0,700))+'" data-slow="1">🐢</button></div><div class="mut" style="margin-top:6px">Dotknij słowa, żeby zobaczyć tłumaczenie.</div>':'<div style="font-size:16px;line-height:1.65;white-space:pre-line">'+esc(c.body)+'</div>'):'')+(c.link?'<div style="margin-top:10px"><a style="color:var(--b)" target="_blank" rel="noopener" href="'+esc(c.link.url)+'">'+esc(c.link.label)+'</a></div>'+(S.les&&S.les.side==="news"?'<div style="margin-top:10px"><button class="chip" data-act="newsOther">🔄 Inny artykuł</button></div>':''):'')+(c.examples&&c.examples.length?'<div style="margin-top:12px">'+c.examples.map(e=>'<div class="fb correct row c nw"><div style="flex:3"><div style="font-size:17px;line-height:1.6">'+wordsHtml(e.t)+'</div><div class="mut">'+esc(e.pl)+(e.pron?' · 🗣️ '+esc(e.pron):'')+'</div></div><button class="btn sec sm" data-act="sayw" data-w="'+esc(e.t)+'" style="flex:none">🔊</button></div>').join("")+'</div>':'')+(c.words&&c.words.length?'<table style="margin-top:10px">'+c.words.map(w=>'<tr><td><b class="w" data-act="wordp" data-w="'+esc(w.w)+'">'+esc(w.w)+'</b></td><td>'+esc(w.pl)+(w.g?'<div class="mut">'+esc(w.g)+'</div>':'')+'</td><td class="mut">'+esc(w.pron||"")+'</td><td style="text-align:right"><button class="btn sec sm" data-act="sayw" data-w="'+esc(w.w)+'">🔊</button></td></tr>').join("")+'</table><div class="mut" style="margin-top:6px">Dotknij słowa, żeby zobaczyć szczegóły wymowy.</div>':'')+'</div>';
function startLesson(){
  const L=S.les;L.queue=L.base.map(e=>({...e}));L.i=0;L.hearts=5;L.mistakes=0;L.total=L.queue.length;L.doneCount=0;L.log=[];L.t0=Date.now();L.phase="run";L.checked=false;L.res=null;L.st=newSt(L.queue[0]);render(true);
  if(lessonKind(L))setTimeout(()=>sfx("bal"),180);
}
function evalEx(ex,st,val){
  const accept=[ex.answer,...(ex.alt||[])].map(norm);
  const ans=ex.type==="choice"?ex.options[st.pick]:ex.type==="tiles"?st.built.map(i=>ex.tiles[i]).join(" "):val;
  const n=norm(ans),strip=s=>norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  if(accept.includes(n))return{ok:true,given:ans};
  if(accept.map(strip).includes(strip(ans)))return{ok:true,diac:true,given:ans,note:"Pełna pisownia: "+ex.answer+" (brak znaków specjalnych to nie błąd)."};
  const swap=(a,b)=>{if(a.length!==b.length)return false;const d=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])d.push(i);return d.length===2&&d[1]===d[0]+1&&a[d[0]]===b[d[1]]&&a[d[1]]===b[d[0]]};
  const sn=strip(ans);
  if((ex.type==="type"||ex.type==="listen")&&accept.some(a=>{const sa=strip(a);return sa.length>5&&(lev(sa,sn)===1||swap(sa,sn))}))return{ok:true,typo:true,given:ans,note:"Poprawnie: "+ex.answer+" — Ty wpisałeś: "+ans+". Dodałem to zdanie do Powtórki błędów."};
  return{ok:false,given:ans};
}
function lesWrong(ex){
  const L=S.les;L.hearts--;L.mistakes++;noteWrong(ex);
  if(!ex.retry){L.queue.push({...ex,retry:true,id:ex.id+"r"});L.total++}
}
function lessonView(){
  const L=S.les;
  const head=pct=>'<div class="lh"><button class="btn sec sm" data-act="lesClose">✕</button><div class="lbar"><i style="width:'+pct+'%"></i></div><button class="btn sec sm" data-act="lesTeach">📖</button><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button><div class="hearts">❤️ '+(L.hearts==null?5:L.hearts)+'</div></div>';
  if(L.phase==="loading")return'<div class="lw" style="text-align:center;padding-top:80px">'+mascotHtml("talk",120)+'<h3>Darek przygotowuje lekcję…</h3><div class="mut">'+esc(L.title)+'</div></div>';
  if(L.phase==="teach"){const c=L.teach[L.ci],last=L.ci>=L.teach.length-1;return'<div class="lw"><div class="lh"><button class="btn sec sm" data-act="lesClose">✕</button><div class="lbar"><i style="width:'+Math.round(100*(L.ci+1)/(L.teach.length+1))+'%"></i></div><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button></div><div class="row c nw" style="margin-bottom:10px"><div style="flex:none"'+(lessonKind(L)?' data-act="balTap"':'')+'>'+(lessonKind(L)?baltazar("stern",64):mascotHtml("talk",64))+'</div><div class="mut">'+esc(L.title)+' · nauka '+(L.ci+1)+'/'+L.teach.length+'</div></div>'+balIntro(L)+teachHtml(c)+'</div><div class="lbot"><div class="row nw">'+(L.ci>0?'<button class="btn sec" data-act="teachPrev" style="flex:none">←</button>':'')+'<button class="btn" data-act="teachNext">'+(last?"Zaczynamy ćwiczenia!":"Dalej →")+'</button></div></div>'}
  if(L.phase==="video")return videoView();
  if(L.phase==="win"){
    const acc=L.acc!=null?L.acc:Math.round(100*(L.log.filter(x=>x.status==="correct").length)/Math.max(1,L.log.length));
    return'<div class="lw" style="text-align:center;padding-top:20px">'+winHead(L)+starsHtml(L.stars)+'<div class="stats" style="margin-top:20px"><div class="stat"><b>+'+L.xp+'</b><span>XP</span></div><div class="stat"><b>'+acc+'%</b><span>za 1. razem</span></div><div class="stat"><b>'+mmss(L.secs)+'</b><span>czas</span></div></div><div class="mut">'+esc(L.msg||"")+'</div>'+xpBreak(L)+xpGainHtml(L.xpBefore||0,L.xp||0)+'</div><div class="lbot ok"><button class="btn full" data-act="lesDone">Kontynuuj</button><button class="chip" data-act="lesVocab" style="margin-top:10px">＋ Dodaj słówka z lekcji do fiszek</button></div>';
  }
  if(L.phase==="fail")return'<div class="lw" style="text-align:center;padding-top:50px">'+failHead(L)+'</div><div class="lbot"><button class="btn full" data-act="lesRetry">Spróbuj ponownie</button><button class="btn sec full" data-act="lesDone" style="margin-top:8px">Wróć do ścieżki</button></div>';
  const ex=L.queue[L.i],st=L.st,chk=L.checked,rs=L.res||{};
  let body="";
  if(ex.type==="choice"){
    body='<div class="big" style="font-size:22px;margin-bottom:18px">'+esc(ex.prompt)+'</div>'+ex.options.map((o,i)=>'<button class="opt '+(st.pick===i?"sel ":"")+(chk&&i===ex.ci?"good ":"")+(chk&&st.pick===i&&!rs.ok?"badx":"")+'" data-act="lesPick" data-id="'+i+'" '+(chk?"disabled":"")+'>'+esc(o)+'</button>').join("");
  }else if(ex.type==="tiles"){
    const bank=ex.tiles.map((t,i)=>({t,i})).filter(x=>!st.built.includes(x.i));
    body='<div class="big" style="font-size:22px;margin-bottom:18px">'+esc(ex.prompt)+'</div><div class="tarea">'+st.built.map((i,p)=>'<button class="tk" data-act="lesUntile" data-id="'+p+'" '+(chk?"disabled":"")+'>'+esc(ex.tiles[i])+'</button>').join("")+'</div><div class="tarea" style="border:0">'+bank.map(x=>'<button class="tk" data-act="lesTile" data-id="'+x.i+'" '+(chk?"disabled":"")+'>'+esc(x.t)+'</button>').join("")+'</div>';
  }else if(ex.type==="type"||ex.type==="listen"){
    const lis=ex.type==="listen";
    body=(lis?'<div style="text-align:center;margin-bottom:16px">'+mascotHtml("talk",90)+'<div class="row" style="margin-top:8px"><button class="btn" data-act="speak" data-id="0">🔊 Posłuchaj</button><button class="btn sec" data-act="speak" data-id="1">🐢 Wolniej</button></div><div class="mut" style="margin-top:12px">Wpisz to, co słyszysz</div></div>':'<div class="big" style="font-size:22px;margin-bottom:18px">'+esc(ex.prompt)+'</div>')+'<textarea id="lin" '+(chk?"disabled":"")+' style="min-height:90px;font-size:18px" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Wpisz odpowiedź...">'+esc(chk?st.val:"")+'</textarea>'+(chk?'':charTiles(ex.answer,ex.alt));
  }else if(ex.type==="speak"){
    body='<div class="big" style="font-size:22px;margin-bottom:12px">Powiedz na głos:</div><div class="card glow" style="font-size:22px;line-height:1.7">'+wordsHtml(ex.answer)+'</div><div class="row nw" style="margin:12px 0"><button class="btn sec" data-act="speak" data-id="0">🔊 Posłuchaj wzoru</button><button class="btn sec" data-act="speak" data-id="1">🐢 Wolniej</button></div><div class="mut">Dotknij słowa, żeby zobaczyć, jak je wymówić.</div>'+(st.sp?speechResultHtml(st.sp):'');
  }else if(ex.type==="match"){
    body='<div class="big" style="font-size:22px;margin-bottom:14px">Dopasuj pary</div><div class="row nw" style="align-items:flex-start"><div style="flex:1">'+ex.pairs.map((p,i)=>'<button class="opt '+(st.matched.includes(i)?"good ":"")+(st.selL===i?"sel":"")+'" data-act="lesL" data-id="'+i+'" '+(st.matched.includes(i)?"disabled":"")+'>'+esc(p.a)+'</button>').join("")+'</div><div style="flex:1">'+st.right.map(j=>'<button class="opt '+(st.matched.includes(j)?"good":"")+'" data-act="lesR" data-id="'+j+'" '+(st.matched.includes(j)?"disabled":"")+'>'+esc(ex.pairs[j].b)+'</button>').join("")+'</div></div>';
  }
  const voiced=["tiles","type","listen","speak"].includes(ex.type)&&ex.answer;
  let bar;
  if(chk){
    bar='<div class="lbot '+(rs.ok?"ok":"no")+'"><div class="row c nw"><div style="flex:none">'+rooster(rs.ok?"happy":"sad",54)+'</div><div style="flex:3"><div style="font-weight:800;font-size:18px">'+(rs.ok?(rs.typo?"Zaliczone, ale jest literówka ✏️":"Świetnie!"):"Poprawna odpowiedź:")+'</div><div>'+(rs.ok?esc(rs.note||""):'<b>'+esc(ex.answer||"")+'</b>')+'</div></div></div>'+(voiced?'<div style="margin:8px 0;line-height:1.9"><button class="chip" data-act="speak" data-id="0">🔊</button> <button class="chip" data-act="speak" data-id="1">🐢</button> '+wordsHtml(ex.answer)+'</div>':'')+(ex.tr?'<div style="margin-bottom:6px">🇵🇱 <b>'+esc(ex.tr)+'</b></div>':'')+(ex.explanation?'<div class="mut" style="margin-bottom:8px">💡 '+esc(ex.explanation)+'</div>':'')+'<div style="margin-bottom:8px"><button class="chip" data-act="flagEx">🚩 To ćwiczenie jest błędne lub nienaturalne</button></div><div class="row nw" style="margin-top:6px"><button class="btn sec" data-act="lesAsk" style="flex:none">🐓 Wyjaśnij</button><button class="btn" data-act="lesNext">Dalej</button></div></div>';
  }else if(ex.type==="match")bar="";
  else if(ex.type==="speak")bar='<div class="lbot">'+micBtn("les",0,true)+'<div style="text-align:center;margin-top:8px"><button class="chip" data-act="lesSkip">Nie mogę teraz mówić</button></div></div>';
  else{
    const can=ex.type==="choice"?st.pick>=0:ex.type==="tiles"?st.built.length>0:true;
    bar='<div class="lbot"><button class="btn full" data-act="lesCheck" '+(can?"":"disabled")+'>Sprawdź</button>'+(ex.type==="listen"?'<div style="text-align:center;margin-top:8px"><button class="chip" data-act="lesSkip">Nie mogę teraz słuchać</button></div>':'')+'</div>';
  }
  return'<div class="lw">'+head(Math.round(100*L.doneCount/Math.max(1,L.total)))+balStrip(L,ex,chk,rs)+body+'</div>'+bar;
}
function speakEx(slow){
  const ex=S.les.queue[S.les.i];
  speakText(ex.answer,{slow});
}
function lessonSpeakResult(r){
  const L=S.les,ex=L.queue[L.i];L.st.sp=r;
  if(r.score>=60){L.checked=true;L.res={ok:true,given:r.heard||"",note:"Wymowa: "+r.score+"%"};L.doneCount++;L.log.push({id:ex.id,answer:ex.answer,given:r.heard||"",status:"correct"});sfx("ok")}
  else{sfx("bad");toast("Spróbuj jeszcze raz — posłuchaj wzoru 🎧")}
}
function lesCheck(){
  const L=S.les,ex=L.queue[L.i],st=L.st;
  let val="";
  if(ex.type==="type"||ex.type==="listen"){val=($("#lin").value||"").trim();if(!val){toast("Wpisz odpowiedź");return}st.val=val}
  const r=evalEx(ex,st,val);
  L.checked=true;L.res=r;L.log.push({id:ex.id,answer:ex.answer||"",given:r.given||"",status:r.ok?"correct":"wrong",typo:!!r.typo});
  if(r.ok){L.doneCount++;if(r.typo)noteWrong(ex)}else lesWrong(ex);
  sfx(r.ok?"ok":"bad");balSfx(r.ok);
  render(true);
}

async function finishLesson(){
  if(S.les.side)return finishSide();
  const L=S.les,P=pathOf();
  const sc=lessonScore(L),stars=sc.stars,secs=Math.round((Date.now()-L.t0)/1000),half=!L.first,xp=Math.round((2*sc.c1+sc.c2+3*stars+(L.first?5:0))*(half?0.5:1));
  L.xpBefore=totalXp(S.sid);L.xpParts={c1:sc.c1,c2:sc.c2,stars,firstBonus:!!L.first,half};L.acc=sc.acc;
  L.stars=stars;L.xp=xp;L.secs=secs;L.msg=STAR_MSG[stars];L.phase="win";sfx(stars===0?"fail":"win");[0,1,2,3,4].forEach(i=>{if(i<stars)setTimeout(()=>sfx("star",i%3),500+i*200)});render(true);
  const prev=(P.prog&&P.prog[L.u+"_"+L.l])||{};
  const ok=L.log.filter(x=>x.status==="correct").length,n=L.log.length,acc=Math.round(100*ok/Math.max(1,n));
  const wrong=L.log.filter(x=>x.status==="wrong").slice(0,6).map(x=>({o:String(x.answer||"").slice(0,60),u:String(x.given||"").slice(0,60)}));
  const recent=[...(P.recent||[]),{t:L.title,acc,wrong}].slice(-5);
  const last=recent.slice(-3),avg=last.reduce((s,r)=>s+r.acc,0)/last.length;
  const pace=recent.length>=2?(avg>=90?"fast":avg<=60?"slow":"normal"):((P.profile&&P.profile.pace)||"normal");
  const learned=[...new Set([...(P.learned||[]),...(L.learn||[])])].slice(-80);
  try{
    await updateDoc(doc(db,"paths",P.id),{["prog."+L.u+"_"+L.l]:{done:true,stars:Math.max(prev.stars||0,stars),at:Date.now()},xp:increment(xp),recent,learned,"profile.pace":pace,mistakes:(()=>{const m=new Map();[...(P.mistakes||[]),...(L.wrongEx||[])].forEach(e=>m.set(mkey(e),e));return [...m.values()].slice(-40)})()});
    try{await addCWords((L.teach||[]).flatMap(c=>c.words||[]),L.title)}catch(e){}
    await addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"path",taskId:"adhoc:path",title:"Kurs: "+L.title,lang:myCode(),difficulty:3,seconds:secs,hints:0,results:L.log.map(r=>({...r,explanation:"",category:""})),errors:L.log.length-ok,total:n,score:ok*10,maxScore:n*10,stars,mega:false,tips:"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()});
    const remaining=nodesOf(P).filter(x=>!isDone(P,x.u,x.l)&&!(x.u===L.u&&x.l===L.l)).length;
    if(remaining<=2){toast("Darek układa kolejne lekcje… 🐓");await extendPath({...P,recent,learned,profile:{...(P.profile||{}),pace},prog:{...(P.prog||{}),[L.u+"_"+L.l]:{done:true}}})}
  }catch(e){S.err=e.message}
}
function asstSheet(busy){
  const M=S.tmp.asst||[];
  sheet('<div class="row c nw"><div style="flex:none">'+rooster(busy?"talk":"happy",56)+'</div><h3 style="margin:0">Darek — asystent</h3></div><div class="chat">'+M.map(m=>'<div class="msg '+m.role+'">'+esc(m.text)+'</div>').join("")+(busy?'<div class="msg model">…</div>':'')+'</div><textarea id="ain" style="min-height:60px" placeholder="Zadaj pytanie asystentowi..."></textarea><button class="btn full" data-act="asstSend">Zapytaj</button>');
  if(!busy)setTimeout(()=>{const a=$("#ain");if(a)a.focus()},50);
}
async function askAsst(q){
  const L=S.les,ex=L.queue[L.i];
  S.tmp.asst=S.tmp.asst||[];S.tmp.asst.push({role:"user",text:q});asstSheet(true);
  const P=pathOf(),pr=(P&&P.profile)||{};
  const sys="Jesteś Darek, przyjazny kogut-asystent w kursie języka "+myLang().g+" (kurs od zera, w stylu Duolingo). Uczeń: poziom "+(pr.level||"A0")+". Odpowiadaj po polsku, krótko i zrozumiale, z przykładami "+myLang().adv+" i tłumaczeniem; chętnie tłumacz zagadnienia gramatyczne i wymowę. Kontekst bieżącego ćwiczenia: typ "+ex.type+", polecenie: \""+(ex.prompt||"")+"\", poprawna odpowiedź: \""+(ex.answer||"")+"\", odpowiedź ucznia: \""+((L.res&&L.res.given)||"")+"\".";
  try{const r=await aiCall(S.tmp.asst.map(m=>({role:m.role,parts:[{text:m.text}]})),false,sys);S.tmp.asst.push({role:"model",text:r.trim()})}
  catch(e){S.tmp.asst.push({role:"model",text:"⚠️ "+e.message})}
  asstSheet(false);
}

const TOP=["Alfabet, wymowa i powitania","Przedstawianie się, kraje i narodowości","Liczby, wiek i numer telefonu","Rodzina i opis osób","Jedzenie i picie, zamawianie","Dom i mieszkanie","Dzień, godziny i rutyna","Zakupy, ubrania i ceny","Miasto i kierunki","Czas wolny i hobby","Pogoda i pory roku","Opowiadanie o przeszłości","Plany i przyszłość","Podróże i doświadczenia"];
const GR={
en:["to be: I am / you are; wymowa i pisownia","to be w pytaniach i przeczeniach; zaimki osobowe","have got; how old…?; liczby","przymiotniki dzierżawcze, 's, przymiotniki","Present Simple; a/an, some/any","there is / there are; przyimki miejsca","Present Simple (he/she/it); przysłówki częstotliwości","this/that; how much; can/can't","tryb rozkazujący; przyimki ruchu","like + -ing; Present Continuous","Present Continuous vs Simple; stopniowanie przymiotników","Past Simple (regularne i nieregularne)","going to; will","Present Perfect – podstawy"],
es:["ser: yo soy / tú eres; alfabet i wymowa","ser i llamarse; zaimki osobowe; pytania","tener; liczby; ¿cuántos años tienes?","rodzaj i liczba, przymiotniki, zaimki dzierżawcze","czasowniki regularne -ar/-er/-ir w teraźniejszym; rodzajniki","hay / estar; przyimki miejsca","czasowniki zwrotne; ir, hacer; godziny","wskazujące (este/ese); gustar; ceny","tryb rozkazujący; przyimki kierunku (a, en, de)","estar + gerundio; gustar + bezokolicznik","comparativos; muy/mucho; pory roku","pretérito perfecto i pretérito indefinido","ir a + bezokolicznik; futuro simple","pretérito imperfecto – podstawy"],
de:["sein: ich bin, du bist; alfabet i wymowa (ä, ö, ü, ß)","sein, heißen, kommen aus; zaimki osobowe; szyk zdania","haben; liczby; pytania z W-","rodzajniki (der/die/das), liczba mnoga, zaimki dzierżawcze","czasowniki regularne w teraźniejszym; biernik (den/einen)","es gibt; przyimki miejsca (podstawy)","czasowniki rozdzielnie złożone; godziny","przeczenie nicht/kein; können/möchten; ceny","tryb rozkazujący; przyimki kierunku (nach, zu, in)","czasowniki modalne (müssen, wollen, können); mögen","stopniowanie przymiotników; pory roku","Perfekt (haben/sein + Partizip II)","werden + bezokolicznik; Futur I","Präteritum – podstawy (war, hatte)"],
fr:["être: je suis, tu es; alfabet, akcenty i wymowa","être, s'appeler; zaimki osobowe; pytania","avoir; liczby; quel âge as-tu ?","rodzaj i liczba, przymiotniki, dzierżawcze (mon, ma, mes)","czasowniki -er w teraźniejszym; rodzajniki, partitif","il y a; przyimki miejsca","czasowniki zwrotne; aller, faire; godziny","przymiotniki wskazujące (ce, cette); combien; ne…pas","impératif; przyimki (à, au, en, dans)","aimer + bezokolicznik; futur proche","stopniowanie (plus/moins); pory roku","passé composé (avoir/être)","futur simple; futur proche","imparfait – podstawy"],
it:["essere: io sono, tu sei; alfabet i wymowa (c, g, gli)","essere, chiamarsi; zaimki osobowe; pytania","avere; liczby; quanti anni hai?","rodzaj i liczba, przymiotniki, dzierżawcze","czasowniki -are/-ere/-ire w teraźniejszym; rodzajniki","c'è / ci sono; przyimki miejsca","czasowniki zwrotne; andare, fare; godziny","questo/quello; costare; piacere","imperativo; przyimki złożone (nel, sul, alla)","piacere + bezokolicznik; stare + gerundio","stopniowanie przymiotników; pory roku","passato prossimo (avere/essere)","futuro semplice; stare per","imperfetto – podstawy"],
pt:["ser: eu sou, tu és; alfabet i wymowa (samogłoski nosowe)","ser, chamar-se; zaimki osobowe; pytania","ter; liczby; quantos anos tens?","rodzaj i liczba, przymiotniki, dzierżawcze","czasowniki -ar/-er/-ir w teraźniejszym; rodzajniki","há / estar; przyimki miejsca","czasowniki zwrotne; ir, fazer; godziny","demonstrativos (este/esse); gostar de; ceny","imperativo; przyimki kierunku (a, para, em)","gostar de + bezokolicznik; estar a + bezokolicznik","comparativos; pory roku","pretérito perfeito","ir + bezokolicznik; futuro simples","pretérito imperfeito – podstawy"]};
const START={A0:0,A1:3,A2:8,B1:12,B2:13};
const OLD12=["vocab","vocabdrill","grammar","grammardrill","vocab2","sentences","listening","dialog","speaking","mix","translate","test"];
const ROLES=["vocab","vocabdrill","sit","vocab2","vocabdrill2","grammar","grammardrill","sentences","sit2","listening","mix","vocab3","vocabdrill3","grammardrill2","dialog","sit3","speaking","translate","reading","listening2","dialog2","writing","speaking2","mix2","test"];
const ALIAS={vocab3:"vocab2",vocabdrill2:"vocabdrill",vocabdrill3:"vocabdrill",sit2:"sit",sit3:"sit",dialog2:"dialog",speaking2:"speaking",listening2:"listening",grammardrill2:"grammardrill",mix2:"mix"};
const ROLE_TXT={
 vocab:"ETAP: NOWE SŁOWNICTWO. Wprowadź 5-6 nowych słów lub zwrotów z tematu jednostki (z wymową i obrazowym skojarzeniem), pokaż je w prostych zdaniach.",
 vocabdrill:"ETAP: UTRWALANIE SŁÓW z poprzedniego etapu (jak seria powtórek w Duolingo). W karcie teach krótkie przypomnienie słów; w ćwiczeniach wielokrotnie wracaj do TYCH SAMYCH słów w różnych formach (słowo→polski, polski→słowo, słuchanie, układanie).",
 grammar:"ETAP: NOWA GRAMATYKA. Wyjaśnij dokładnie zagadnienie jednostki od podstaw: reguła, kiedy używać, wyjątki, pełna odmiana lub schemat zapisany w body jako lista wierszy, porównanie z polskim, 3-4 przykłady z tłumaczeniem.",
 grammardrill:"ETAP: UTRWALANIE GRAMATYKI. W karcie teach krótkie przypomnienie reguły; w ćwiczeniach wielokrotnie ćwicz tę samą regułę na różnych słowach (uzupełnianie, przekształcanie, układanie zdań).",
 vocab2:"ETAP: DRUGA PORCJA SŁÓW. Wprowadź 5-6 KOLEJNYCH, innych niż poprzednio słów z tematu jednostki i połącz je z już poznanymi w zdaniach.",
 sentences:"ETAP: SKŁADAMY ZDANIA. Ćwicz budowanie pełnych zdań ze słów i reguł z tej jednostki; od najkrótszych do dłuższych.",
 listening:"ETAP: SŁUCHANIE. Większość ćwiczeń to rozpoznawanie ze słuchu: zdania z tej jednostki, dyktando, pytania o rozumienie usłyszanego zdania.",
 dialog:"ETAP: DIALOG W PRAKTYCE. Karta 'W praktyce' to krótki dialog (4-6 replik, każda w osobnej pozycji examples z tłumaczeniem i wymową); ćwiczenia sprawdzają rozumienie dialogu i użycie fraz.",
 speaking:"ETAP: MÓWIMY I WYMAWIAMY. W karcie teach wskazówki wymowy trudnych głosek tej jednostki; ćwiczenia: dużo zdań do powtórzenia na głos (speak) i słuchania (listen).",
 mix:"ETAP: POWTÓRKA MIESZANA całej jednostki. Mieszaj słowa i gramatykę z poprzednich etapów, w różnych formach ćwiczeń; wracaj do rzeczy, które sprawiają najwięcej trudności.",
 translate:"ETAP: TŁUMACZYMY ZDANIA. Głównie tłumaczenie z polskiego na język docelowy (type i tiles) — zdania z tej jednostki, od prostych do złożonych.",
 test:"ETAP: TEST JEDNOSTKI. Nie wprowadzaj nowych słów; karta teach to zwięzłe podsumowanie jednostki (słowa i reguła); ćwiczenia mieszane i trudniejsze niż zwykle."};
const ROLE_CFG={
 vocab:{tc:3,ex:"12 ćwiczeń: 5x choice, 2x match, 2x tiles, 2x type, 1x listen"},
 vocabdrill:{tc:1,ex:"14 ćwiczeń: 4x choice (słowo→polski), 3x choice (polski→słowo), 2x match, 2x type, 2x listen, 1x speak"},
 grammar:{tc:3,ex:"12 ćwiczeń: 3x choice, 3x type, 4x tiles, 1x match, 1x listen"},
 grammardrill:{tc:1,ex:"14 ćwiczeń: 3x choice, 4x type, 5x tiles, 2x listen"},
 vocab2:{tc:3,ex:"12 ćwiczeń: 5x choice, 2x match, 2x tiles, 2x type, 1x listen"},
 sentences:{tc:1,ex:"14 ćwiczeń: 8x tiles, 3x type, 2x listen, 1x speak"},
 listening:{tc:1,ex:"12 ćwiczeń: 6x listen, 3x choice (rozumienie usłyszanego zdania — w prompt podaj zdanie lub pytanie po polsku), 2x type (dyktando), 1x speak"},
 dialog:{tc:3,ex:"12 ćwiczeń: 4x choice (rozumienie dialogu), 3x tiles, 2x listen, 2x speak, 1x type"},
 speaking:{tc:1,ex:"12 ćwiczeń: 6x speak, 3x listen, 3x choice"},
 mix:{tc:1,ex:"14 ćwiczeń: 4x choice, 2x match, 3x tiles, 3x type, 1x listen, 1x speak"},
 translate:{tc:1,ex:"14 ćwiczeń: 8x type, 4x tiles, 2x listen"},
 test:{tc:1,ex:"16 ćwiczeń mieszanych i trudniejszych: 5x choice, 1x match, 4x tiles, 4x type, 1x listen, 1x speak"}};
Object.assign(ROLE_TXT,{
 sit:"ETAP: SYTUACJA. Wybierz jedną KONKRETNĄ sytuację życiową związaną z tematem jednostki (np. na lotnisku, w kawiarni, na pierwszym spotkaniu, w rozmowie telefonicznej) i naucz 4-5 gotowych, naturalnych zdań, których używa się w tej sytuacji. W karcie opisz po polsku sytuację i podaj zdania z tłumaczeniem i wymową; ćwiczenia: co powiedzieć w tej sytuacji, układanie i wpisywanie tych zdań.",
 reading:"ETAP: CZYTANIE. Karta 'Tekst': body to krótki, naturalny tekst (5-7 prostych zdań) w języku docelowym o temacie jednostki, a examples zawiera tłumaczenie kolejnych zdań (t = zdanie, pl = tłumaczenie). Ćwiczenia sprawdzają rozumienie tekstu i słownictwo z niego.",
 writing:"ETAP: PISANIE. Uczeń sam układa zdania: w większości ćwiczeń type polecenie po polsku opisuje, co ma napisać (np. 'Przedstaw się i powiedz, skąd jesteś'), answer to wzorcowe zdanie, a alt to inne poprawne wersje; trudność rośnie."});
Object.assign(ROLE_CFG,{
 sit:{tc:1,ex:"14 ćwiczeń: 4x choice (co powiedzieć w tej sytuacji), 4x tiles, 3x type, 2x listen, 1x speak"},
 reading:{tc:1,ex:"12 ćwiczeń: 5x choice (rozumienie tekstu), 3x tiles, 2x type, 1x listen, 1x speak"},
 writing:{tc:1,ex:"12 ćwiczeń: 8x type (polecenie po polsku, uczeń sam układa zdanie), 3x tiles, 1x listen"}});
function sylUnit(code,i){const g=(GR[code]||GR.en)[i];return{title:TOP[i],desc:"Gramatyka: "+g,grammar:g,syl:i,roles:ROLES,lessons:["Nowe słowa: "+TOP[i],"Utrwalamy słowa","Sytuacja 1: zdania w użyciu","Kolejne słowa: "+TOP[i],"Utrwalamy: słowa A+B","Gramatyka: "+g.split(";")[0],"Ćwiczymy gramatykę","Składamy zdania","Sytuacja 2: w praktyce","Słuchanie","Powtórka mieszana I","Trzecia porcja słów","Utrwalamy: słowa A+B+C","Gramatyka: więcej ćwiczeń","Dialog w praktyce","Sytuacja 3: rozmowa","Mówimy i wymawiamy","Tłumaczymy zdania","Czytamy krótki tekst","Słuchanie 2","Dialog 2: nowa sytuacja","Piszemy własne zdania","Mówienie 2: odgrywamy role","Powtórka mieszana II","Test jednostki"]}}
const syllabusUnits=(code,from,n)=>{const a=[];for(let i=from;i<Math.min(TOP.length,from+n);i++)a.push(sylUnit(code,i));return a};

const QUALITY="ZASADY JAKOŚCI: każde zdanie w języku docelowym musi być w pełni poprawne gramatycznie i brzmieć naturalnie — tak, jak mówią rodzimi użytkownicy na co dzień. Nie wymyślaj sztucznych, wymuszonych ani niegramatycznych zdań i form, także jako 'ćwiczenie na błąd'. Ucz też żywego, potocznego języka: tam, gdzie pasuje do poziomu, dodaj autentyczne potoczne wyrażenia lub slang z dopiskiem 'potocznie' w wyjaśnieniu. W ćwiczeniach tiles dodatkowe kafelki muszą być słowami, które w tym zdaniu są niepoprawne (nie twórz dwóch poprawnych zdań); jeśli z kafelków da się ułożyć inne poprawne zdanie, wpisz je w alt. W choice dokładnie jedna odpowiedź jest poprawna, a pozostałe jednoznacznie błędne. ";
async function reviewExercises(lg,lvl,ex,teach){
  const brief=ex.map((e,i)=>({i,type:e.type,prompt:e.prompt,answer:e.answer,alt:e.alt,options:e.options,tiles:e.tiles,pairs:e.pairs,explanation:e.explanation,tr:e.tr}));
  const exs=[];(teach||[]).forEach((c,ci)=>(c.examples||[]).forEach((x,xi)=>exs.push({c:ci,x:xi,t:x.t,pl:x.pl})));
  for(let tryN=0;tryN<2;tryN++){
    try{
      const o=await ai("Jesteś rodzimym użytkownikiem języka "+lg.n+" i surowym korektorem materiałów do nauki dla Polaków (poziom "+lvl+"). Sprawdź poniższe ćwiczenia i przykłady według zasad: (1) każde zdanie w języku "+lg.n+" jest w pełni poprawne gramatycznie i ortograficznie oraz brzmi NATURALNIE, tak jak powiedziałby je rodzimy użytkownik w codziennej rozmowie (potoczny język i slang są dopuszczalne, jeśli są autentyczne); (2) żadnych sztucznych, wymuszonych zdań; (3) w ćwiczeniach tiles sprawdź, czy answer jest poprawne, a z kafelków da się ułożyć tylko zdania zgodne z gramatyką — jeśli da się ułożyć inne poprawne zdanie, dopisz je do alt, a kafelki-wabiki nie mogą tworzyć poprawnej alternatywy; (4) w choice dokładnie jedna odpowiedź jest poprawna, pozostałe jednoznacznie błędne; (5) polskie tłumaczenia (tr, pl) zgadzają się ze zdaniem; (6) explanation nie może twierdzić, że poprawne zdanie jest błędne. Dla każdego ćwiczenia z błędem zwróć poprawioną wersję (fix = pełny obiekt ćwiczenia w tym samym formacie) albo drop=true, jeśli nie da się go naprawić. Dla przykładu z błędem zwróć poprawione t i pl. Jeśli wszystko jest dobre, zwróć puste listy. Zwróć JSON: {\"exercises\":[{\"i\":0,\"drop\":false,\"fix\":{}}],\"examples\":[{\"c\":0,\"x\":0,\"t\":\"\",\"pl\":\"\"}]}\n\nĆwiczenia: "+JSON.stringify(brief)+"\nPrzykłady: "+JSON.stringify(exs));
      const out=ex.map(e=>e);
      (o.exercises||[]).forEach(r=>{
        const i=Number(r.i);if(!(i>=0&&i<out.length))return;
        if(r.drop||!r.fix){out[i]=null;return}
        const f=cleanEx({...r.fix},i);out[i]=f||null;
      });
      (o.examples||[]).forEach(r=>{const c=teach&&teach[r.c],x=c&&c.examples&&c.examples[r.x];if(x&&r.t){x.t=String(r.t);if(r.pl)x.pl=String(r.pl)}});
      return out.filter(Boolean);
    }catch(e){}
  }
  return ex;
}
async function flagExercise(){
  const L=S.les,ex=L.queue[L.i];if(!ex)return;
  const bid=String(ex.id).replace(/r$/,"");
  if(L.log.length)L.log.pop();
  if(L.res&&L.res.ok)L.doneCount--;
  else if(L.res){L.hearts=Math.min(5,(L.hearts||0)+1);L.mistakes=Math.max(0,L.mistakes-1);if(L.wrongEx)L.wrongEx=L.wrongEx.filter(w=>mkey(w)!==mkey(ex))}
  const i0=L.i;
  L.queue=L.queue.filter((q,qi)=>qi<i0||String(q.id).replace(/r$/,"")!==bid);
  L.base=(L.base||[]).filter(e=>e.id!==bid);L.total=Math.max(1,(L.total||1)-1);
  L.checked=false;L.res=null;toast("Dzięki! Usunąłem to ćwiczenie 🚩");
  const P=pathOf();
  try{
    if(L.side==="review"&&P)await updateDoc(doc(db,"paths",P.id),{mistakes:(P.mistakes||[]).filter(m=>mkey(m)!==mkey(ex))});
    else if(L.u!=null&&P&&!L.side){
      const ref=doc(db,"lessons",P.id+"_"+(P.createdAt||0)+"_"+L.u+"_"+L.l),sn=await getDoc(ref);
      if(sn.exists()){const d=sn.data();await updateDoc(ref,{exercises:(d.exercises||[]).filter(e=>e.id!==bid),flagged:[...(d.flagged||[]),{p:ex.prompt||"",a:ex.answer||"",at:Date.now()}]})}
    }
  }catch(e){}
  if(L.i>=L.queue.length)await finishLesson();else{L.st=newSt(L.queue[L.i]);render(true)}
}
function mapProgress(oldRoles,newRoles){
  const map={},seen={},used=new Set();
  oldRoles.forEach((r,oi)=>{
    seen[r]=(seen[r]||0)+1;let c=0,ni=-1;
    newRoles.forEach((x,i)=>{if(x===r){c++;if(c===seen[r])ni=i}});
    if(ni<0)ni=newRoles.findIndex((x,i)=>(ALIAS[x]||x)===(ALIAS[r]||r)&&!used.has(i));
    map[oi]=ni;if(ni>=0)used.add(ni);
  });
  return map;
}
async function upgradeUnits(P){
  if(P.v>=3||S.tmp.upg)return;S.tmp.upg=true;
  const code=P.lang||myCode(),prog={...(P.prog||{})};
  const units=(P.units||[]).map((u,ui)=>{
    if(u.syl==null||(u.roles||[]).length>=25)return u;
    const nu=sylUnit(code,u.syl),keys=Object.keys(prog).filter(k=>k.startsWith(ui+"_"));
    if(keys.length){
      const oldRoles=(u.roles&&u.roles.length===(u.lessons||[]).length)?u.roles:((u.lessons||[]).length===4?["vocab","grammar","dialog","test"]:OLD12.slice(0,(u.lessons||[]).length));
      const mp=mapProgress(oldRoles,nu.roles),moved={};
      keys.forEach(k=>{const oi=Number(k.split("_")[1]),ni=mp[oi];if(ni!=null&&ni>=0)moved[ui+"_"+ni]=prog[k];delete prog[k]});
      Object.assign(prog,moved);
    }
    return nu;
  });
  try{await updateDoc(doc(db,"paths",P.id),{units,prog,v:3})}catch(e){}
}
const TTS={vslow:[0.5,0.38],slow:[0.68,0.5],normal:[0.92,0.6]};
function tempoChips(){
  const cur=localStorage.getItem("tts")||"slow";
  return '<div class="mut" style="margin:10px 0 4px">Tempo lektora</div><div class="chips">'+[["vslow","🐢 Bardzo wolno"],["slow","Wolno"],["normal","Normalnie"]].map(x=>'<button class="chip '+(cur===x[0]?"on":"")+'" data-act="ttsRate" data-id="'+x[0]+'">'+x[1]+'</button>').join("")+'</div>';
}
async function extendPath(P){
  const code=P.lang||myCode(),nx=P.sylNext!=null?P.sylNext:(P.units||[]).length;
  let add;
  if(nx<TOP.length)add=syllabusUnits(code,nx,1);
  else{const done=nodesOf(P).filter(n=>isDone(P,n.u,n.l)).map(n=>n.title);add=(await genUnits(P.profile||{},done,1)).map(u=>({...u,roles:ROLES}))}
  await updateDoc(doc(db,"paths",P.id),{units:[...P.units,...add],sylNext:nx+1});
}

const mkey=e=>e.type+"|"+(e.answer||(e.pairs||[]).map(p=>p.a).join(","));
const storeEx=e=>{const o={type:e.type,prompt:e.prompt||"",answer:e.answer||"",alt:e.alt||[],explanation:e.explanation||""};if(e.options){o.options=e.options;o.ci=e.ci}if(e.tiles)o.tiles=e.tiles;if(e.pairs)o.pairs=e.pairs;return o};
function noteWrong(ex){const L=S.les;L.wrongEx=L.wrongEx||[];if(ex.type!=="speak"&&!L.wrongEx.some(w=>mkey(w)===mkey(ex)))L.wrongEx.push(storeEx(ex))}
function openMistakes(){
  const P=pathOf(),M=(P&&P.mistakes)||[];
  if(!M.length){toast("Brak błędów do powtórki 🎉");return}
  const pick=shuffle(M).slice(0,10).map((e,i)=>({...e,id:"m"+i}));
  S.page="lesson";S.les={phase:"run",side:"review",title:"Powtórka błędów",teach:[],base:pick,first:false,words:[],learn:[],wrongEx:[]};startLesson();
}
async function finishSide(){
  const L=S.les,P=pathOf();
  const sc=lessonScore(L),stars=sc.stars,secs=Math.round((Date.now()-L.t0)/1000),xp=2*sc.c1+sc.c2+3*stars;
  L.xpBefore=totalXp(S.sid);L.xpParts={c1:sc.c1,c2:sc.c2,stars,firstBonus:false,half:false};L.acc=sc.acc;
  L.stars=stars;L.xp=xp;L.secs=secs;L.msg=STAR_MSG[stars];
  L.phase="win";sfx(stars===0?"fail":"win");[0,1,2,3,4].forEach(i=>{if(i<stars)setTimeout(()=>sfx("star",i%3),500+i*200)});render(true);
  const ok=L.log.filter(x=>x.status==="correct").length,n=L.log.length,upd={xp:increment(xp)};
  if(L.side==="review"){const ran=new Set(L.base.map(mkey)),wk=new Set((L.wrongEx||[]).map(mkey));upd.mistakes=(P.mistakes||[]).filter(m=>!ran.has(mkey(m))||wk.has(mkey(m)))}
  if(L.side==="news")upd.learned=[...new Set([...(P.learned||[]),...(L.learn||[])])].slice(-80);
  try{
    await updateDoc(doc(db,"paths",P.id),upd);
    if(L.side==="news")try{await addCWords((L.teach||[]).flatMap(c=>c.words||[]),L.title)}catch(e){}
    await addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"path",taskId:"adhoc:path",title:"Kurs: "+(L.side==="review"?"Powtórka błędów":L.title),lang:myCode(),difficulty:3,seconds:secs,hints:0,results:L.log.map(r=>({...r,explanation:"",category:""})),errors:L.log.length-ok,total:n,score:ok*10,maxScore:n*10,stars,mega:false,tips:"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()});
  }catch(e){S.err=e.message}
}

const NEWS_FEEDS={
 en:["https://feeds.bbci.co.uk/news/world/rss.xml","https://feeds.bbci.co.uk/news/rss.xml","https://rss.dw.com/xml/rss-en-all"],
 es:["https://feeds.bbci.co.uk/mundo/rss.xml","https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada"],
 de:["https://www.tagesschau.de/index~rss2.xml","https://www.spiegel.de/schlagzeilen/index.rss"],
 fr:["https://www.lemonde.fr/rss/une.xml","https://www.francetvinfo.fr/titres.rss","https://www.france24.com/fr/rss"],
 it:["https://www.ansa.it/sito/notizie/topnews/topnews_rss.xml"],
 pt:["https://feeds.bbci.co.uk/portuguese/rss.xml","https://rss.dw.com/xml/rss-br-all"]};
const NEWS_SRC=[[/bbci|bbc\./,"BBC"],[/dw\.com/,"Deutsche Welle"],[/tagesschau/,"Tagesschau"],[/spiegel/,"Der Spiegel"],[/elpais/,"El País"],[/lemonde/,"Le Monde"],[/francetvinfo/,"franceinfo"],[/france24/,"France 24"],[/ansa/,"ANSA"]];
const srcName=u=>{const h=String(u);const m=NEWS_SRC.find(x=>x[0].test(h));return m?m[1]:(h.match(/\/\/([^\/]+)/)||[0,"źródło"])[1].replace(/^www\./,"")};
async function tfetch(url,ms){
  const ac=typeof AbortController!=="undefined"?new AbortController():null,t=ac?setTimeout(()=>ac.abort(),ms||9000):null;
  try{return await fetch(url,ac?{signal:ac.signal}:undefined)}finally{if(t)clearTimeout(t)}
}
const htmlText=h=>{try{const d=new DOMParser().parseFromString(String(h),"text/html");return(d.body.textContent||"").replace(/\s+/g," ").trim()}catch(e){return String(h).replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim()}};
async function fullArticle(url){
  try{
    const r=await tfetch("https://api.allorigins.win/raw?url="+encodeURIComponent(url),9000);if(!r.ok)return"";
    const d=new DOMParser().parseFromString(await r.text(),"text/html");
    d.querySelectorAll("script,style,nav,footer,header,aside,form,figure").forEach(x=>x.remove());
    const root=d.querySelector("article")||d.body;
    return[...root.querySelectorAll("p")].map(p=>p.textContent.replace(/\s+/g," ").trim()).filter(t=>t.length>60).join("\n").slice(0,3000);
  }catch(e){return""}
}
async function wikiNews(code){
  for(const back of [1,2]){
    const dt=dayPlus(-back).split("-");
    try{
      const r=await tfetch("https://"+code+".wikipedia.org/api/rest_v1/feed/featured/"+dt[0]+"/"+dt[1]+"/"+dt[2],9000);if(!r.ok)continue;
      const j=await r.json(),arts=((j.mostread||{}).articles||[]).filter(x=>x.extract&&x.extract.length>250&&!/^(Special|Wikipedia|Portal|Category|Kategoria|Spezial)/i.test(x.title||""));
      const pick=shuffle(arts).slice(0,1)[0];
      if(pick)return{title:pick.normalizedtitle||pick.title,text:pick.extract.slice(0,3000),url:(pick.content_urls&&pick.content_urls.desktop&&pick.content_urls.desktop.page)||("https://"+code+".wikipedia.org/wiki/"+encodeURIComponent(pick.title)),source:"Wikipedia (najczęściej czytane wczoraj)"};
    }catch(e){}
  }
  return null;
}
async function fetchNews(code){
  const feeds=shuffle(NEWS_FEEDS[code]||[]);let tries=0;
  for(const f of feeds){
    try{
      const r=await tfetch("https://api.rss2json.com/v1/api.json?rss_url="+encodeURIComponent(f),9000);if(!r.ok)continue;
      const j=await r.json();if(j.status&&j.status!=="ok")continue;
      for(const it of shuffle(j.items||[]).slice(0,4)){
        if(tries++>=7)break;
        const title=htmlText(it.title||""),snip=htmlText((it.content&&it.content.length>(it.description||"").length?it.content:it.description)||"");
        let text=snip;
        if(text.length<600&&it.link){const full=await fullArticle(it.link);if(full.length>text.length)text=full}
        text=(title+". "+text).trim();
        if(text.length>=220)return{title,text:text.slice(0,3000),url:it.link||f,source:srcName(f)};
      }
    }catch(e){}
  }
  const w=await wikiNews(code);if(w)return w;
  throw new Error("Nie udało się teraz pobrać wiadomości (serwisy informacyjne są chwilowo niedostępne albo brak internetu). Spróbuj za chwilę.");
}
async function openNews(){
  const P=pathOf();if(!P)return;
  const lg=myLang(),pr=P.profile||{},n=S.tmp.newsN||0;
  S.page="lesson";S.les={phase:"loading",title:"Artykuł dnia"};render(true);
  try{
    const ref=doc(db,"lessons",P.id+"_news_"+today()+"_"+n),sn=await getDoc(ref);let data;
    if(sn.exists())data=sn.data();
    else{
      const art=await fetchNews(myCode());
      const lv=pr.level||"A0",len=({A0:"60-90",A1:"80-110",A2:"100-150"}[lv])||"150-220";
      const o=await ai("Poniżej prawdziwy artykuł prasowy ("+art.source+") w języku "+lg.n+". Opieraj się WYŁĄCZNIE na faktach z tego tekstu, niczego nie zmyślaj; jeśli tekst jest krótki, przygotuj krótszą lekcję. "+QUALITY+" Przygotuj lekcję czytania dla Polaka uczącego się od zera (poziom "+lv+"). 1) adapted: te same fakty przepisane prostszymi słowami i krótkimi zdaniami w języku "+lg.n+" ("+len+" słów). 2) glossary: 5-8 ważnych słów (w, pl, pron = wymowa polskimi literami). 3) summary_pl: 2-3 zdania streszczenia po polsku. 4) exercises: 8 ćwiczeń rozumienia: 4x choice (pytania o fakty z tekstu; prompt po polsku), 2x tiles (zdania z adapted; prompt po polsku), 1x listen (zdanie z adapted), 1x speak (zdanie z adapted). Każde z krótkim explanation po polsku. Zwróć JSON: {\"title\":\"\",\"adapted\":\"\",\"glossary\":[{\"w\":\"\",\"pl\":\"\",\"pron\":\"\"}],\"summary_pl\":\"\",\"exercises\":[{\"type\":\"choice\",\"prompt\":\"\",\"answer\":\"\",\"options\":[\"\",\"\",\"\"],\"explanation\":\"\"},{\"type\":\"tiles\",\"prompt\":\"\",\"answer\":\"\",\"tiles\":[\"\"],\"explanation\":\"\"},{\"type\":\"listen\",\"answer\":\"\"},{\"type\":\"speak\",\"answer\":\"\"}]}\n\nTytuł: "+art.title+"\nTekst:\n"+art.text);
      let ex=(o.exercises||[]).map(cleanEx).filter(Boolean);
      if(ex.length<4||!o.adapted)throw new Error("AI nie przygotowało lekcji z artykułu. Spróbuj ponownie.");
      ex=await reviewExercises(lg,lv,ex,[]);
      if(ex.length<4)throw new Error("Po sprawdzeniu poprawności zostało za mało ćwiczeń. Spróbuj ponownie.");
      data={teach:[{title:"📰 "+String(o.title||art.title),body:String(o.adapted),tap:true,link:{url:art.url,label:"Źródło: "+art.source+" — otwórz oryginał"},examples:[],words:[]},{title:"Słowa i streszczenie",body:String(o.summary_pl||""),examples:[],words:(o.glossary||[]).filter(w=>w&&w.w).map(w=>({w:String(w.w),pl:String(w.pl||""),pron:String(w.pron||"")})).slice(0,8)}],exercises:ex,createdAt:Date.now()};
      await setDoc(ref,data);
    }
    S.les={phase:"teach",ci:0,side:"news",title:data.teach[0].title,teach:data.teach,learn:data.teach.flatMap(c=>c.words.map(w=>w.w)),words:[],base:data.exercises,first:false};render(true);
  }catch(e){S.page="path";S.err=e.message;S.les=null;render(true)}
}

const ytKey=()=>localStorage.getItem("ytkey")||S.config.ytKey||"";
async function ytSearch(q,extra,n){
  const k=ytKey();if(!k)return null;
  const r=await fetch("https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&safeSearch=strict&maxResults="+(n||3)+"&q="+encodeURIComponent(q)+(extra||"")+"&key="+encodeURIComponent(k));
  const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||"Błąd YouTube API");
  return(j.items||[]).filter(i=>i.id&&i.id.videoId).map(i=>({id:i.id.videoId,title:i.snippet.title,channel:i.snippet.channelTitle,desc:i.snippet.description||""}));
}
async function ytLangs(ids){
  const r=await fetch("https://www.googleapis.com/youtube/v3/videos?part=snippet&id="+ids.join(",")+"&key="+encodeURIComponent(ytKey()));
  const j=await r.json(),o={};if(!r.ok)return o;
  (j.items||[]).forEach(i=>{o[i.id]=((i.snippet.defaultAudioLanguage||i.snippet.defaultLanguage)||"").toLowerCase()});return o;
}
async function findLessonVideo(v){
  const qpl=v.query_pl||v.query||"",qen=v.query_en||v.query||"";
  if(qpl){
    const list=await ytSearch(qpl,"&relevanceLanguage=pl&regionCode=PL",6);
    if(list&&list.length){
      const lg=await ytLangs(list.map(x=>x.id));
      const pick=list.find(x=>(lg[x.id]||"").startsWith("pl"))||list.find(x=>!lg[x.id]&&/[ąćęłńóśźż]/i.test(x.title+" "+x.desc));
      if(pick)return{...pick,lang:"pl"};
    }
  }
  if(qen){
    const list=await ytSearch(qen,"&relevanceLanguage=en&videoCaption=closedCaption",3);
    if(list&&list.length)return{...list[0],lang:"en"};
  }
  return null;
}
async function startLessonVideo(){
  const L=S.les;stopPlay();await loadYT();
  if(S.page!=="lesson"||S.les!==L||L.phase!=="video")return;
  player=new YT.Player("lyt",{videoId:L.video.id,playerVars:{playsinline:1,rel:0,cc_load_policy:L.video.lang==="pl"?0:1,cc_lang_pref:"pl",hl:"pl"}});
}
function videoView(){
  const L=S.les,v=L.video||{};
  return'<div class="lw"><div class="lh"><button class="btn sec sm" data-act="lesClose">✕</button><div class="lbar"><i style="width:'+Math.round(100*L.teach.length/(L.teach.length+1))+'%"></i></div><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button></div><h2>🎬 Film do tej lekcji</h2>'+(v.id?'<div class="player"><div id="lyt"></div></div><div class="mut" style="margin-bottom:10px">'+esc(v.title||"")+' · '+esc(v.channel||"")+' · '+(v.lang==="pl"?"🇵🇱 po polsku":"🇬🇧 po angielsku (nie znalazłem polskiego)")+'</div>':'<div class="card"><div class="mut">'+(ytKey()?'Nie znalazłem pasującego filmu (ani po polsku, ani po angielsku).':'Dodaj klucz YouTube Data API w Ustawieniach nauczyciela, a Darek sam osadzi tu film.')+'</div>'+(v.query?'<a class="btn full" style="display:block;text-align:center;text-decoration:none;margin-top:10px" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+encodeURIComponent(v.query)+'">🔎 Szukaj na YouTube: '+esc(v.query)+'</a>':'')+'</div>')+((v.watch&&v.watch.length)?'<div class="card"><b>Na co zwrócić uwagę:</b>'+v.watch.map(w=>'<div class="mut">• '+esc(w)+'</div>').join("")+'</div>':'')+(v.id&&v.lang!=="pl"?'<div class="mut">Napisy po polsku: w odtwarzaczu kliknij ⚙ → Napisy → Tłumacz automatycznie (działa, jeśli film ma napisy).</div>':'')+'</div><div class="lbot"><button class="btn full" data-act="videoDone">Przejdź do ćwiczeń</button></div>';
}

let callTimer=null;
function clearCall(){clearInterval(callTimer);callTimer=null;try{speechSynthesis.cancel()}catch(e){}}
async function startCall(){
  const P=pathOf();if(!P)return;
  const done=nodesOf(P).filter(n=>isDone(P,n.u,n.l));
  if(done.length<2){toast("Rozmowy telefoniczne odblokują się po 2 ukończonych lekcjach 📞");return}
  const cn=Number(localStorage.getItem("callN")||0);localStorage.setItem("callN",String(cn+1));const nm=cn%2===0?"Darek":"Kalafior";
  S.call={phase:"loading",caller:nm,msgs:[],turn:0,subs:false,typed:false};S.page="call";render(true);
  try{
    const lg=myLang(),pr=P.profile||{};
    const o=await ai("Jesteś przyjaznym kogucikiem o imieniu "+nm+" i dzwonisz do ucznia — rozmawiaj jak zwykły rozmówca przez telefon (możesz mieć odrobinę humoru, ale nie udawaj koguta). To krótka (około minutowa) rozmowa telefoniczna w języku "+lg.n+" z uczniem na poziomie "+(pr.level||"A0")+". Uczeń ostatnio uczył się tematów: "+done.slice(-4).map(n=>n.title).join(", ")+". Zna słowa: "+((P.learned||[]).slice(-30).join(", ")||"podstawowe")+". Mów naturalnie i poprawną gramatyką, jak rodzimy użytkownik (luźny, potoczny styl jest OK, sztuczne zdania nie). Wymyśl realistyczny, prosty scenariusz (np. rezerwacja stolika, znajomy pyta o plany, rozmowa w sklepie) używający tylko poznanych słów i bardzo prostych zdań. Zwróć JSON: {\"scenario\":\"po polsku, jedno zdanie o kontekście dla ucznia\",\"first\":\"pierwsza kwestia rozmówcy w języku "+lg.n+" (1-2 krótkie zdania)\",\"first_pl\":\"tłumaczenie\"}");
    S.call={phase:"ring",msgs:[],turn:0,subs:false,typed:false,caller:nm,scenario:String(o.scenario||""),first:String(o.first||""),first_pl:String(o.first_pl||"")};
    render(true);
    const ring=()=>{if(S.call&&S.call.phase==="ring"&&S.page==="call"){sfx("ring");setTimeout(ring,1800)}};ring();
  }catch(e){S.page="path";S.err=e.message;S.call=null;render(true)}
}
function answerCall(){
  const C=S.call;C.phase="talk";C.t0=Date.now();C.msgs.push({role:"ai",text:C.first,pl:C.first_pl});
  speakText(C.first);
  clearInterval(callTimer);callTimer=setInterval(()=>{const e=$("#ct");if(e)e.textContent=mmss(Math.floor((Date.now()-C.t0)/1000))},500);
  render(true);
}
async function callTurn(inp){
  const C=S.call,lg=myLang();C.phase="eval";render(true);
  const elapsed=Math.round((Date.now()-C.t0)/1000);C.turn++;
  const hist=C.msgs.map(m=>(m.role==="ai"?"Rozmówca: ":"Uczeń: ")+m.text).join("\n");
  const txt="Prowadzisz krótką rozmowę telefoniczną w języku "+lg.n+" jako "+C.caller+" — mów naturalnie i poprawnie gramatycznie, jak rodzimy użytkownik, bez sztucznych zdań. Scenariusz: "+C.scenario+". Dotychczasowa rozmowa:\n"+hist+"\n\nUczeń właśnie odpowiedział ("+(inp.audio?"nagranie audio":"tekst: "+inp.text)+"). Oceń jego odpowiedź i poprowadź rozmowę dalej (przy odpowiedzi tekstowej ignoruj brak znaków diakrytycznych, wielkich liter i interpunkcji — uczeń nie ma ich na klawiaturze). Pola: heard = transkrypcja odpowiedzi ucznia; fits = czy odpowiedź sensownie reaguje na ostatnią kwestię rozmówcy; score 0-100 = poprawność, zrozumienie i wymowa; fix = jeśli są błędy: poprawna wersja zdania i krótkie wyjaśnienie po polsku, inaczej pusty tekst; reply = kolejna kwestia rozmówcy w języku "+lg.n+" (krótka, prosta; jeśli uczeń nie zrozumiał, powtórz prościej); reply_pl = tłumaczenie; end = true gdy to ostatnia tura (to tura "+C.turn+" z maksymalnie 5, upłynęło "+elapsed+" s z około 60) — wtedy reply to pożegnanie; summary (tylko gdy end=true) = {\"understanding\":0-100,\"strengths\":\"po polsku\",\"improve\":\"po polsku\"}. Zwróć JSON: {\"heard\":\"\",\"fits\":true,\"score\":0,\"fix\":\"\",\"reply\":\"\",\"reply_pl\":\"\",\"end\":false,\"summary\":{}}";
  const parts=[{text:txt}];if(inp.audio)parts.push({inlineData:{mimeType:"audio/wav",data:inp.audio}});
  try{
    const o=await aiCall([{role:"user",parts}],true);
    C.msgs.push({role:"me",text:String(o.heard||inp.text||"(nie rozpoznano)"),fix:String(o.fix||""),score:Math.max(0,Math.min(100,Number(o.score)||0)),fits:!!o.fits});
    C.msgs.push({role:"ai",text:String(o.reply||""),pl:String(o.reply_pl||"")});
    if(o.end||C.turn>=5||elapsed>=80){C.summary=o.summary||{};C.phase="end";clearInterval(callTimer);sfx("hang");speakText(String(o.reply||""));saveCall()}
    else{C.phase="talk";C.typed=false;sfx("ok");speakText(String(o.reply||""))}
  }catch(e){toast(e.message);C.turn--;C.phase="talk"}
  render(true);
}
async function saveCall(){
  const C=S.call,P=pathOf(),me2=C.msgs.filter(m=>m.role==="me");
  const secs=Math.round((Date.now()-C.t0)/1000),avg=Math.round(me2.reduce((s,m)=>s+m.score,0)/Math.max(1,me2.length));
  C.avg=avg;C.secs=secs;C.stars=starsFromPct(avg);const xp=Math.round(avg/4)+2*C.stars;C.xp=xp;C.xpBefore=totalXp(S.sid);
  try{
    await updateDoc(doc(db,"paths",P.id),{xp:increment(xp)});
    await addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"path",taskId:"adhoc:path",title:"Kurs: Rozmowa telefoniczna ("+C.caller+")",lang:myCode(),difficulty:3,seconds:secs,hints:0,results:me2.map((m,i)=>({id:"c"+i,answer:m.fix||m.text,given:m.text,status:(m.fits&&m.score>=60)?"correct":"wrong",explanation:m.fix,category:"rozmowa"})),errors:me2.filter(m=>!(m.fits&&m.score>=60)).length,total:me2.length,score:avg,maxScore:100,stars:avg>=90?5:avg>=75?4:avg>=55?3:avg>=35?2:1,mega:false,tips:(C.summary&&C.summary.improve)||"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()});
  }catch(e){}
}
function callView(){
  const C=S.call;
  if(C.phase==="loading")return'<div class="lw" style="text-align:center;padding-top:90px">'+mascotHtml("talk",110)+'<h3>Kogucik '+esc(C.caller)+' wybiera numer…</h3></div>';
  if(C.phase==="ring")return'<div class="lw" style="text-align:center;padding-top:40px"><div class="mut">Przychodzące połączenie · kogucik</div><div class="mascot ringing" style="margin:18px 0">'+rooster("happy",120)+'</div><h2>'+esc(C.caller)+'</h2><div class="mut">'+esc(C.scenario)+'</div></div><div class="lbot"><div class="row nw"><button class="btn danger" data-act="callEnd">Odrzuć</button><button class="btn" data-act="callAnswer" style="background:linear-gradient(135deg,#16a34a,#22c55e)">📞 Odbierz</button></div></div>';
  if(C.phase==="end"){
    const S2=C.summary||{};
    return'<div class="lw" style="text-align:center">'+mascotHtml(starMood(C.stars||0),100)+'<h1>Koniec rozmowy</h1>'+starsHtml(C.stars||0)+'<div class="stats"><div class="stat"><b>'+(S2.understanding!=null?Math.round(S2.understanding):"—")+'%</b><span>rozumienie</span></div><div class="stat"><b>'+(C.avg!=null?C.avg:0)+'%</b><span>poprawność</span></div><div class="stat"><b>+'+(C.xp||0)+'</b><span>XP</span></div></div>'+xpGainHtml(C.xpBefore||0,C.xp||0)+(S2.strengths?'<div class="fb correct" style="text-align:left"><b>Dobrze:</b> '+esc(S2.strengths)+'</div>':'')+(S2.improve?'<div class="fb typo" style="text-align:left"><b>Popracuj nad:</b> '+esc(S2.improve)+'</div>':'')+'<div class="chat" style="text-align:left;margin-top:14px">'+C.msgs.map(m=>m.role==="ai"?'<div class="msg model">'+esc(m.text)+'<div class="mut">'+esc(m.pl||"")+'</div></div>':'<div class="msg user">'+esc(m.text)+(m.fix?'<div class="mut" style="color:#fde68a">'+esc(m.fix)+'</div>':'')+'</div>').join("")+'</div></div><div class="lbot ok"><div class="row nw"><button class="btn sec" data-act="callAgain">📞 Jeszcze raz</button><button class="btn" data-act="callBack">Wróć do kursu</button></div></div>';
  }
  const last=[...C.msgs].reverse().find(m=>m.role==="ai"),prevMe=[...C.msgs].reverse().find(m=>m.role==="me");
  const busy=C.phase==="eval";
  return'<div class="lw"><div class="row c nw" style="margin-bottom:14px"><div style="flex:3"><b>📞 '+esc(C.caller)+'</b><div class="mut">'+esc(C.scenario)+'</div></div><div class="timer" style="flex:none">⏱ <span id="ct">'+mmss(Math.floor((Date.now()-C.t0)/1000))+'</span></div></div><div class="card glow" style="text-align:center">'+mascotHtml(busy?"normal":"talk",90)+(C.subs&&last?'<div style="font-size:19px;line-height:1.6;margin-top:10px">'+wordsHtml(last.text)+'</div><div class="mut">'+esc(last.pl||"")+'</div>':'<div class="mut" style="margin-top:10px">🎧 Słuchaj uważnie i odpowiedz. Napisy możesz włączyć, jeśli się zgubisz.</div>')+'<div class="row nw" style="margin-top:12px"><button class="btn sec sm" data-act="callReplay">🔊 Powtórz</button><button class="btn sec sm" data-act="callReplay" data-id="1">🐢 Wolniej</button><button class="btn sec sm" data-act="callSubs">'+(C.subs?"🙈 Ukryj napisy":"📝 Napisy")+'</button></div></div>'+(prevMe?'<div class="mut" style="text-align:center">Twoja ostatnia odpowiedź: „'+esc(prevMe.text)+'” · '+prevMe.score+'%'+(prevMe.fix?'<br><span style="color:#fde68a">'+esc(prevMe.fix)+'</span>':'')+'</div>':'')+'</div><div class="lbot">'+(busy?'<button class="btn full" disabled>Rozmówca odpowiada…</button>':(C.typed?'<div class="row nw"><textarea id="ctext" style="min-height:48px;height:48px;flex:4;margin:0" autocapitalize="off" placeholder="Wpisz odpowiedź..."></textarea><button class="btn" data-act="callSend" style="flex:none">Wyślij</button></div>'+langCharTiles()+'':micBtn("call",0,true)+'<div style="text-align:center;margin-top:8px"><button class="chip" data-act="callType">✍️ Wpisz zamiast mówić</button></div>'))+'<button class="btn danger full" data-act="callEnd" style="margin-top:10px">📵 Rozłącz</button></div>';
}


const LAD=[10/1440,0.25,1,3,7,14,30,60,120,240];
const BOXN=["Nowe","Uczę się","Uczę się","Utrwalam","Utrwalam","Dobrze znam","Dobrze znam","Opanowane","Opanowane","Opanowane"];
const KINDS=["w2p","p2w","listen","type","listen","type","type","type","type","type"];
const ARTS=/^(el|la|los|las|un|una|unos|unas|der|die|das|ein|eine|le|les|l'|une|il|lo|gli|uno|o|os|as|um|uma|the|an|to)\s+/i;
const charTiles=(text,alts)=>{
  const all=[String(text||""),...(alts||[])].join(" "),set=[...new Set([...all].filter(ch=>/[^\x00-\x7F]/.test(ch)&&/[\p{L}¿¡]/u.test(ch)))];
  if(!set.length)return"";
  return'<div class="mut" style="margin:10px 0 4px">Znaki specjalne — dotknij, aby wstawić:</div><div class="tarea" style="border:0;padding:0">'+set.map(ch=>'<button class="tk" data-act="insChar" data-ch="'+esc(ch)+'">'+esc(ch)+'</button>').join("")+'</div>';
};
const LANG_CHARS={es:"á é í ó ú ü ñ ¿ ¡",de:"ä ö ü ß",fr:"é è ê ë à â ç î ï ô ù û ü œ",it:"à è é ì ò ù",pt:"á à â ã ç é ê í ó ô õ ú"};
const langCharTiles=()=>{const c=LANG_CHARS[myCode()];return c?'<div class="tarea" style="border:0;padding:0;margin-top:8px">'+c.split(" ").map(ch=>'<button class="tk" data-act="insChar" data-ch="'+esc(ch)+'">'+esc(ch)+'</button>').join("")+'</div>':""};
const stripArt=w=>String(w).trim().replace(ARTS,"");
const altNoArt=w=>{const x=stripArt(w);return x&&x!==String(w).trim()?[x]:[]};
const myCW=()=>S.cwords.filter(c=>c.studentId===S.sid&&(c.lang||"en")===myCode());
const dueCW=()=>myCW().filter(c=>(c.due||0)<=Date.now()).sort((a,b)=>(a.due||0)-(b.due||0));
const cwById=id=>S.cwords.find(c=>c.id===id);
const findCW=w=>{const k=norm(String(w).replace(/[^\p{L}' ]/gu," ").trim());if(!k)return null;return myCW().find(c=>norm(c.w)===k||norm(stripArt(c.w))===k)||null};
const relTime=ms=>{const m=Math.round(ms/60000);if(m<=1)return"teraz";if(m<60)return"za "+m+" min";const h=Math.round(m/60);if(h<24)return"za "+h+" godz.";return"za "+Math.round(h/24)+" dni"};
async function addCWords(words,src){
  const have=new Set(myCW().map(c=>norm(c.w)));let n=0;
  for(const w of words){
    if(!w||!w.w)continue;const k=norm(w.w);if(have.has(k))continue;have.add(k);
    await setDoc(doc(db,"cwords",S.sid+"_"+myCode()+"_"+wid(w.w)),{studentId:S.sid,lang:myCode(),w:String(w.w),pl:String(w.pl||""),pron:String(w.pron||""),g:String(w.g||""),ex:String(w.ex||""),ex_pl:String(w.ex_pl||""),ctx:String(w.ctx||""),fav:false,box:0,due:w.due||Date.now()+4*3600e3,reps:0,lapses:0,src:src||"",enriched:!!(w.ex||w.ctx),createdAt:Date.now()});n++;
  }
  return n;
}
async function seedCW(){
  const P=pathOf();if(!P||myCW().length||!(P.learned||[]).length)return;
  try{await addCWords(P.learned.slice(-60).map(w=>({w,pl:"",due:Date.now()})),"dotychczasowe lekcje")}catch(e){}
}
async function enrichCW(list){
  const need=list.filter(c=>!c.enriched).slice(0,10);if(!need.length)return;
  try{
    const lg=myLang();
    const o=await ai("Dla każdego słowa lub zwrotu z języka "+lg.n+" (uczeń to Polak) uzupełnij: pl = poprawne tłumaczenie na polski, pron = wymowa zapisana polskimi literami, g = rodzaj gramatyczny (dla rzeczowników: rodzaj męski/żeński/nijaki wraz z rodzajnikiem, np. 'rodzaj żeński, la casa'; dla pozostałych słów: część mowy po polsku), ex = naturalne, poprawne gramatycznie zdanie przykładowe w języku "+lg.n+", ex_pl = tłumaczenie tego zdania, ctx = kontekst użycia po polsku (1 zdanie: kiedy i w jakiej sytuacji się go używa; rejestr formalny lub potoczny). Słowa: "+JSON.stringify(need.map(c=>({w:c.w,pl:c.pl})))+". Zwróć JSON: {\"words\":[{\"w\":\"\",\"pl\":\"\",\"pron\":\"\",\"g\":\"\",\"ex\":\"\",\"ex_pl\":\"\",\"ctx\":\"\"}]}");
    for(const r of (o.words||[])){
      const c=need.find(x=>norm(x.w)===norm(r.w));if(!c)continue;
      const upd={enriched:true,pl:c.pl||String(r.pl||""),pron:c.pron||String(r.pron||""),g:c.g||String(r.g||""),ex:c.ex||String(r.ex||""),ex_pl:c.ex_pl||String(r.ex_pl||""),ctx:c.ctx||String(r.ctx||"")};
      Object.assign(c,upd);await updateDoc(doc(db,"cwords",c.id),upd);
    }
  }catch(e){}
}
function srsApply(c,res){
  const now=Date.now(),upd={reps:(c.reps||0)+1,last:now};
  if(res==="bad"){upd.lapses=(c.lapses||0)+1;upd.box=Math.max(0,(c.box||0)-2);upd.due=now+10*60000}
  else if(res==="typo"){upd.box=c.box||0;upd.due=now+LAD[Math.max(1,c.box||0)]*864e5}
  else{upd.box=Math.min(LAD.length-1,(c.box||0)+1);upd.due=now+LAD[upd.box]*864e5}
  Object.assign(c,upd);return upd;
}
function cwInfoHtml(c){
  return '<div class="big" style="margin:0 0 4px">'+esc(c.w)+(c.g?' <span class="chip">'+esc(c.g)+'</span>':'')+'</div><div style="color:var(--b);font-size:20px;font-weight:700">'+esc(c.pl||"…")+'</div>'+(c.pron?'<div class="mut">🗣️ '+esc(c.pron)+'</div>':'')+'<div class="row nw" style="margin:10px 0"><button class="btn sm" data-act="sayw" data-w="'+esc(c.w)+'">🔊 Posłuchaj</button><button class="btn sec sm" data-act="sayw" data-w="'+esc(c.w)+'" data-slow="1">🐢 Wolniej</button></div>'+(c.ex?'<div class="fb correct"><div style="font-size:16px;line-height:1.6">'+wordsHtml(c.ex)+'</div><div class="mut">'+esc(c.ex_pl||"")+'</div></div>':'')+(c.ctx?'<div class="mut" style="margin:8px 0">💬 Kontekst: '+esc(c.ctx)+'</div>':'');
}
function cwordCard(c){
  return cwInfoHtml(c)+'<div class="mut" style="margin:8px 0">Poziom: <b>'+BOXN[Math.min(c.box||0,9)]+'</b> · następna powtórka: <b>'+relTime((c.due||0)-Date.now())+'</b> · powtórzeń: '+(c.reps||0)+'</div><div class="row"><button class="chip '+(c.fav?"on":"")+'" data-act="cwFav" data-id="'+c.id+'">'+(c.fav?"★ Ulubione":"☆ Dodaj do ulubionych")+'</button><button class="chip" data-act="cwDel" data-id="'+c.id+'">🗑️ Usuń ze słownika</button></div>';
}
function srsMakeCard(c,pool){
  let kind=KINDS[Math.min(c.box||0,9)];
  const others=pool.filter(x=>x.id!==c.id);
  if(kind==="w2p"||kind==="p2w"){
    const key=kind==="w2p"?"pl":"w",good=kind==="w2p"?c.pl:c.w;
    const ds=[...new Set(shuffle(others.map(x=>x[key]).filter(x=>x&&norm(x)!==norm(good))))].slice(0,3);
    if(!good||ds.length<3)kind="flip";
    else{const opts=shuffle([good,...ds]);return{cid:c.id,kind,opts,ci:opts.indexOf(good)}}
  }
  return{cid:c.id,kind};
}
async function startSrs(mode){
  const P=pathOf();if(!P)return;
  await seedCW();
  let list=mode==="fav"?myCW().filter(c=>c.fav):dueCW();
  if(!list.length){toast(mode==="fav"?"Nie masz jeszcze ulubionych słów ☆":"Nic do powtórki — wróć później 🎉");return}
  list=list.slice(0,mode==="fav"?15:12);
  S.page="srs";S.srs={phase:"loading",mode};render(true);
  await enrichCW(list);
  const pool=myCW();
  S.srs={phase:"run",mode,cards:shuffle(list).map(c=>srsMakeCard(c,pool)),i:0,log:[],t0:Date.now(),st:{pick:-1},checked:false,res:null,flip:false};
  render(true);srsAutoSay();
}
function srsAutoSay(){const R=S.srs;if(!R||R.phase!=="run")return;const k=R.cards[R.i];if(!k)return;const c=cwById(k.cid);if(c&&(k.kind==="w2p"||k.kind==="listen"||k.kind==="flip"))speakText(c.w)}
function srsGradeNow(res){
  const R=S.srs,k=R.cards[R.i],c=cwById(k.cid);
  R.log.push({id:c.id,w:c.w,res,retry:!!k.retry});
  if(!k.retry&&R.mode!=="fav"){const upd=srsApply(c,res);updateDoc(doc(db,"cwords",c.id),upd).catch(()=>{})}
  if(res==="bad"&&!k.retry)R.cards.push({...k,retry:true});
}
function srsCheck(){
  const R=S.srs,k=R.cards[R.i],c=cwById(k.cid);let res,given="";
  if(k.kind==="w2p"||k.kind==="p2w"){if(R.st.pick<0){toast("Wybierz odpowiedź");return}given=k.opts[R.st.pick];res=R.st.pick===k.ci?"good":"bad";R.res={ok:res==="good",given}}
  else{
    const val=($("#sin").value||"").trim();if(!val){toast("Wpisz odpowiedź");return}
    const r=evalEx({type:"type",answer:c.w,alt:altNoArt(c.w)},{},val);res=!r.ok?"bad":r.typo?"typo":"good";R.res={ok:r.ok,typo:r.typo,given:val,note:r.note||""};R.st.val=val;
  }
  R.checked=true;srsGradeNow(res);sfx(res==="bad"?"bad":"ok");render(true);
}
function srsKnow(ok){const R=S.srs;R.res={ok};R.checked=true;srsGradeNow(ok?"good":"bad");sfx(ok?"ok":"bad");render(true)}
async function srsNext(){
  const R=S.srs;R.i++;R.checked=false;R.res=null;R.flip=false;R.st={pick:-1};
  if(R.i>=R.cards.length)return finishSrs();
  render(true);srsAutoSay();
}
async function finishSrs(){
  const R=S.srs,P=pathOf(),fl=R.log.filter(x=>!x.retry),ok=fl.filter(x=>x.res!=="bad").length,rg=R.log.filter(x=>x.retry&&x.res!=="bad").length,secs=Math.round((Date.now()-R.t0)/1000);
  R.stars=starsFromRatio(ok,fl.length);R.xp=2*ok+rg;R.xpBefore=totalXp(S.sid);
  const next=myCW().map(c=>c.due||0).filter(d=>d>Date.now()).sort((a,b)=>a-b)[0];
  R.phase="end";R.ok=ok;R.n=fl.length;R.secs=secs;R.next=next?relTime(next-Date.now()):"";R.left=dueCW().length;sfx("win");render(true);
  try{
    await updateDoc(doc(db,"paths",P.id),{xp:increment(R.xp)});
    await addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"path",taskId:"adhoc:path",title:"Kurs: Powtórka słówek (SRS)",lang:myCode(),difficulty:3,seconds:secs,hints:0,results:R.log.map(x=>({id:x.id,answer:x.w,given:x.res==="bad"?"(błąd)":x.w,status:x.res==="bad"?"wrong":"correct",explanation:"",category:"słownictwo"})),errors:R.n-ok,total:R.n,score:ok*10,maxScore:R.n*10,stars:R.stars,mega:false,tips:"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()});
  }catch(e){}
}
function srsView(){
  const R=S.srs;
  if(R.phase==="loading")return'<div class="lw" style="text-align:center;padding-top:80px">'+mascotHtml("talk",120)+'<h3>Darek przygotowuje powtórkę…</h3></div>';
  if(R.phase==="end")return'<div class="lw" style="text-align:center;padding-top:30px">'+mascotHtml(starMood(R.stars),120)+'<h1>Powtórka zakończona!</h1>'+starsHtml(R.stars)+'<div class="stats"><div class="stat"><b>'+R.ok+'/'+R.n+'</b><span>od razu dobrze</span></div><div class="stat"><b>'+mmss(R.secs)+'</b><span>czas</span></div><div class="stat"><b>+'+R.xp+'</b><span>XP</span></div></div><div class="mut">'+STAR_MSG[R.stars]+'</div>'+xpGainHtml(R.xpBefore||0,R.xp||0)+'<div class="mut">'+(R.next?'Kolejne słówka wrócą '+R.next+'. ':'')+(R.left?'Do powtórki zostało jeszcze: <b>'+R.left+'</b>.':'Na dziś wszystko powtórzone 🎉')+'</div></div><div class="lbot ok">'+(R.left&&R.mode!=="fav"?'<button class="btn sec full" data-act="srsStart" style="margin-bottom:8px">Powtórz kolejne</button>':'')+'<button class="btn full" data-act="srsClose">Wróć do kursu</button></div>';
  const k=R.cards[R.i],c=cwById(k.cid);
  if(!c)return'<div class="lw"><div class="mut">Brak słowa.</div></div><div class="lbot"><button class="btn full" data-act="srsNext">Dalej</button></div>';
  const head='<div class="lh"><button class="btn sec sm" data-act="srsClose">✕</button><div class="lbar"><i style="width:'+Math.round(100*R.i/R.cards.length)+'%"></i></div><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button></div>';
  const chk=R.checked,rs=R.res||{},st=R.st;
  const sayRow='<div class="row nw" style="margin:8px 0;justify-content:center"><button class="btn sec sm" data-act="sayw" data-w="'+esc(c.w)+'">🔊</button><button class="btn sec sm" data-act="sayw" data-w="'+esc(c.w)+'" data-slow="1">🐢</button></div>';
  let body="",bar="";
  const tag=k.retry?'<div class="mut" style="text-align:center">Jeszcze raz — to słówko wraca 🔁</div>':'';
  if(k.kind==="w2p"||k.kind==="p2w"){
    body=tag+'<div class="mut">'+(k.kind==="w2p"?"Co to znaczy?":"Jak to będzie w języku obcym?")+'</div><div class="big" style="font-size:26px;margin:6px 0">'+esc(k.kind==="w2p"?c.w:c.pl)+'</div>'+(k.kind==="w2p"?sayRow:'')+k.opts.map((o,i)=>'<button class="opt '+(st.pick===i?"sel ":"")+(chk&&i===k.ci?"good ":"")+(chk&&st.pick===i&&i!==k.ci?"badx":"")+'" data-act="srsPick" data-id="'+i+'" '+(chk?"disabled":"")+'>'+esc(o)+'</button>').join("");
    if(!chk)bar='<div class="lbot"><button class="btn full" data-act="srsCheck">Sprawdź</button></div>';
  }else if(k.kind==="listen"||k.kind==="type"){
    body=tag+(k.kind==="listen"?'<div style="text-align:center">'+mascotHtml("talk",80)+'<div class="mut">Wpisz słowo, które słyszysz</div>'+sayRow+'</div>':'<div class="mut">Jak to będzie w języku obcym?</div><div class="big" style="font-size:26px;margin:6px 0 14px">'+esc(c.pl)+'</div>')+'<textarea id="sin" '+(chk?"disabled":"")+' style="min-height:70px;font-size:18px" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Wpisz odpowiedź...">'+esc(chk?(st.val||""):"")+'</textarea>'+(chk?'':charTiles(c.w,altNoArt(c.w)));
    if(!chk)bar='<div class="lbot"><button class="btn full" data-act="srsCheck">Sprawdź</button></div>';
  }else{
    body=tag+'<div class="mut">Czy pamiętasz to słowo?</div><div class="big" style="font-size:26px;margin:6px 0">'+esc(c.w)+'</div>'+sayRow+(R.flip||chk?'<div class="card">'+cwInfoHtml(c)+'</div>':'');
    if(!chk)bar=R.flip?'<div class="lbot"><div class="row nw"><button class="btn danger" data-act="srsKnow" data-id="0">Nie znałem</button><button class="btn" data-act="srsKnow" data-id="1">Znałem</button></div></div>':'<div class="lbot"><button class="btn full" data-act="srsFlip">Pokaż odpowiedź</button></div>';
  }
  if(chk){
    const ok=rs.ok;
    body+=(k.kind==="flip"?"":'<div class="card" style="margin-top:12px">'+cwInfoHtml(c)+'</div>');
    bar='<div class="lbot '+(ok?"ok":"no")+'"><div class="row c nw"><div style="flex:none">'+rooster(ok?"happy":"sad",50)+'</div><div style="flex:3"><div style="font-weight:800;font-size:18px">'+(ok?(rs.typo?"Zaliczone, ale jest literówka ✏️":"Świetnie!"):"Prawidłowo: "+esc(c.w))+'</div>'+(rs.note?'<div class="mut">'+esc(rs.note.replace(" Dodałem to zdanie do Powtórki błędów.",""))+'</div>':'')+'<div class="mut">'+(ok?(rs.typo?"Odstęp powtórki nie wydłuża się.":"Odstęp do kolejnej powtórki się wydłuża ↗"):"Słówko wróci szybciej ↩")+'</div></div></div><div class="row nw" style="margin-top:8px"><button class="chip '+(c.fav?"on":"")+'" data-act="cwFav" data-id="'+c.id+'" style="flex:none">'+(c.fav?"★":"☆")+'</button><button class="btn" data-act="srsNext">Dalej</button></div></div>';
  }
  return'<div class="lw">'+head+body+'</div>'+bar;
}
function cdListHtml(){
  const f=S.tmp.cdf||"all",q=norm(S.tmp.cdq||"");
  const list=myCW().filter(c=>(f==="all"||(f==="fav"&&c.fav)||(f==="due"&&(c.due||0)<=Date.now()))&&(!q||norm(c.w).includes(q)||norm(c.pl||"").includes(q))).sort((a,b)=>String(a.w).localeCompare(String(b.w)));
  if(!list.length)return'<div class="mut" style="text-align:center;margin-top:20px">Brak słów. Słówka pojawiają się tu po ukończeniu lekcji.</div>';
  return list.map(c=>{const dots=Math.min(5,Math.ceil((c.box||0)/2));return'<div class="task" data-act="cwOpen" data-id="'+c.id+'"><div class="tb"><b>'+esc(c.w)+'</b>'+(c.g?' <span class="mut">· '+esc(c.g)+'</span>':'')+'<div class="mut">'+esc(c.pl||"…")+'</div><div class="mut" style="letter-spacing:2px">'+"●".repeat(dots)+"○".repeat(5-dots)+' '+((c.due||0)<=Date.now()?"· do powtórki":"· "+relTime((c.due||0)-Date.now()))+'</div></div><button class="chip '+(c.fav?"on":"")+'" data-act="cwFav" data-id="'+c.id+'" style="flex:none">'+(c.fav?"★":"☆")+'</button></div>'}).join("");
}
function cdictView(){
  const f=S.tmp.cdf||"all",all=myCW();
  return'<div class="lw"><div class="lh"><button class="btn sec sm" data-act="cdictBack">← Kurs</button><h3 style="margin:0;flex:1;text-align:center">📚 Słownik kursu ('+all.length+')</h3></div><div class="chips"><button class="chip '+(f==="all"?"on":"")+'" data-act="cdictFilter" data-id="all">Wszystkie</button><button class="chip '+(f==="fav"?"on":"")+'" data-act="cdictFilter" data-id="fav">★ Ulubione ('+all.filter(c=>c.fav).length+')</button><button class="chip '+(f==="due"?"on":"")+'" data-act="cdictFilter" data-id="due">Do powtórki ('+dueCW().length+')</button></div><input id="cdq" placeholder="Szukaj słowa lub tłumaczenia…" value="'+esc(S.tmp.cdq||"")+'" oninput="window.cdSearch(this.value)" style="margin:10px 0"><div id="cdlist">'+cdListHtml()+'</div>'+(all.some(c=>c.fav)?'<button class="btn sec full" data-act="srsFavStart" style="margin-top:12px">★ Ćwicz ulubione</button>':'')+'</div>';
}
window.cdSearch=v=>{S.tmp.cdq=v;const e=$("#cdlist");if(e)e.innerHTML=cdListHtml()};
async function toggleFav(id){
  const c=cwById(id);if(!c)return;c.fav=!c.fav;
  try{await updateDoc(doc(db,"cwords",id),{fav:c.fav})}catch(e){}
  if($("#sheet").classList&&$("#sheet").classList.contains&&$("#sheet").classList.contains("on")&&S.tmp.cwOpen===id)sheet(cwordCard(c));
  render(true);
}
const autoCfg=()=>S.auto||{};
const lvlDiff=l=>({A0:1,A1:2,A2:3,B1:4,B2:5}[l]||2);
const dayPlus=(n,base)=>{const d=new Date((base||today())+"T12:00:00");d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
async function lrclibFind(artist,title){
  const r=await fetch("https://lrclib.net/api/search?q="+encodeURIComponent(artist+" "+title));if(!r.ok)return null;
  const j=await r.json(),nt=norm(title);
  const it=(Array.isArray(j)?j:[]).find(x=>x.plainLyrics&&!x.instrumental&&(norm(x.trackName).includes(nt)||nt.includes(norm(x.trackName))));
  if(!it)return null;
  const lines=cleanLyrics(it.plainLyrics).split("\n").map(l=>l.trimEnd());
  return lines.filter(l=>l.trim()).length>=12?{lines,artist:it.artistName||artist,title:it.trackName||title}:null;
}
async function pickSongs(code,lg,lvl,count,used,existing,A,extra){
  const tried=[],found=[];
  for(let round=0;round<2&&found.length<count;round++){
    const need=count-found.length;
    const o=await ai("Dobierz "+(need+2)+" prawdziwych, znanych piosenek w języku "+lg.n+" dla ucznia na poziomie "+lvl+", w kolejności od najłatwiejszej do trudniejszej: wyraźna wymowa, powtarzający się tekst, "+(A.clean!==false?"bez wulgaryzmów i treści dla dorosłych":"dowolne treści")+". "+(extra.prefs?"Preferencje nauczyciela: "+extra.prefs+". ":"")+(extra.recent?"Uczeń ostatnio ćwiczył: "+extra.recent+". ":"")+"Nie podawaj tych tytułów: "+JSON.stringify([...used,...tried].slice(-60))+". Dla każdej piosenki podaj why = jedno zdanie po polsku, dlaczego pasuje do tego ucznia. Zwróć JSON: {\"songs\":[{\"artist\":\"\",\"title\":\"\",\"why\":\"\"}]}");
    for(const c of (o.songs||[])){
      if(found.length>=count)break;
      if(!c.artist||!c.title)continue;const nt=norm(c.title);tried.push(nt);
      if(used.some(u=>u.includes(nt))||existing.some(t=>t.includes(nt))||found.some(f=>norm(f.title)===nt))continue;
      const lr=await lrclibFind(c.artist,c.title);if(!lr)continue;
      if(A.clean!==false){const ok=await ai("Czy ten tekst piosenki jest odpowiedni dla dzieci i młodzieży (bez wulgaryzmów, przemocy i treści dla dorosłych)? Tekst: "+lr.lines.slice(0,28).join(" / ")+"\nZwróć JSON: {\"ok\":true,\"reason\":\"\"}");if(!ok.ok)continue}
      const vids=await ytSearch(lr.artist+" "+lr.title+" official video","&videoCategoryId=10");if(!vids||!vids.length)continue;
      found.push({...lr,ytId:vids[0].id,why:String(c.why||"")});
    }
  }
  return found;
}
const keysOk=()=>!!ytKey()&&!!(localStorage.getItem("gkey")||S.config.key);
const recentOf=ids=>S.attempts.filter(a=>ids.includes(a.studentId)).slice(-5).map(a=>a.title).join(", ");
async function autoSongs(force){
  const A=autoCfg();if(!force&&!A.enabled)return;
  if(S.tmp.autoBusy)return;
  const perDay=Math.min(3,Math.max(1,Number(A.perDay)||1)),ahead=Math.min(7,Math.max(1,Number(A.ahead)||1));
  const made=A.date===today()?(A.made||0):0,cap=3-made;
  if(cap<=0){if(force)toast("Dzienny limit 3 wyszukanych piosenek jest już wykorzystany.");return}
  if(!keysOk()){if(force)toast("Potrzebne są klucze: Gemini i YouTube Data API (Ustawienia).");return}
  if(!force&&A.runningAt&&Date.now()-A.runningAt<3*60000)return;
  const targets=A.student?S.students.filter(s=>s.id===A.student):S.students;
  if(!targets.length){if(force)toast("Najpierw dodaj uczniów albo wybierz ucznia.");return}
  const groups={};targets.forEach(s=>{const c=s.lang||"en";(groups[c]=groups[c]||[]).push(s)});
  const slots=[];
  for(let d=0;d<ahead;d++){const date=dayPlus(d);for(const code of Object.keys(groups)){
    const have=tasks().filter(t=>t.type==="song"&&t.date===date&&(t.lang||"en")===code&&(!A.student||!(t.assignedTo||[]).length||(t.assignedTo||[]).includes(A.student))).length;
    for(let k=have;k<perDay;k++)slots.push({code,date});
  }}
  S.tmp.autoBusy=true;
  if(!slots.length){S.tmp.autoBusy=false;S.tmp.autoMsg="Wszystko zaplanowane na najbliższe dni ("+ahead+") ✓";render(true);return}
  S.tmp.autoMsg="AI planuje piosenki…";render(true);
  const use=slots.slice(0,cap);let m=made;const used=[...(A.used||[])],existing=tasks().filter(t=>t.type==="song").map(t=>norm(t.title));let msg="";
  try{
    await setDoc(doc(db,"settings","auto"),{runningAt:Date.now()},{merge:true});
    for(const code of [...new Set(use.map(x=>x.code))]){
      const mine=use.filter(x=>x.code===code),lg=LANGS[code],sts=groups[code];
      const cnt={};sts.forEach(s=>{const l=lvlOf(s);cnt[l]=(cnt[l]||0)+1});const lvl=Object.keys(cnt).sort((x,y)=>cnt[y]-cnt[x])[0]||"A1",diff=lvlDiff(lvl);
      const songs=await pickSongs(code,lg,lvl,mine.length,used,existing,A,{prefs:A.prefs,recent:recentOf(sts.map(s=>s.id))});
      for(let i=0;i<songs.length;i++){
        const x=songs[i],gaps=await makeGaps(x.lines,12,diff,lvl,lg);
        await addDoc(collection(db,"songs"),{lang:code,title:x.artist+" - "+x.title,ytId:x.ytId,lines:x.lines,gaps,mode:"gaps",difficulty:diff,date:mine[i].date,assignedTo:A.student?[A.student]:[],createdAt:Date.now(),draft:A.publish!==true,auto:true});
        used.push(norm(x.title));m++;msg+=mine[i].date+": "+x.artist+" - "+x.title+". ";
      }
      if(songs.length<mine.length)msg+="Nie znalazłem "+(mine.length-songs.length)+" piosenek ("+lg.n+"). ";
    }
  }catch(e){msg+="Błąd: "+e.message}
  try{await setDoc(doc(db,"settings","auto"),{date:today(),made:m,used:used.slice(-80),runningAt:0,lastMsg:msg},{merge:true})}catch(e){}
  S.tmp.autoBusy=false;S.tmp.autoMsg=msg;render(true);
}
const plCfg=()=>S.tmp.pl||(S.tmp.pl={sid:"",n:3,mode:"daily",date:"",prefs:""});
async function planRun(){
  const f=plCfg();
  f.sid=$("#pl_s").value;f.n=Number($("#pl_n").value)||3;f.mode=$("#pl_m").value;f.date=$("#pl_d").value||today();f.prefs=$("#pl_p").value.trim();
  const st=stu(f.sid);if(!st){toast("Wybierz ucznia");return}
  if(!keysOk()){toast("Potrzebne są klucze: Gemini i YouTube Data API (Ustawienia).");return}
  S.tmp.plan={busy:true,msg:"AI dobiera piosenki dla: "+st.name+"…"};render(true);
  try{
    const A=autoCfg(),code=st.lang||"en",used=[...(A.used||[])],existing=tasks().filter(t=>t.type==="song").map(t=>norm(t.title));
    const songs=await pickSongs(code,LANGS[code],lvlOf(st),f.n,used,existing,A,{prefs:f.prefs,recent:recentOf([st.id])});
    if(!songs.length)throw new Error("Nie znalazłem pasujących piosenek. Spróbuj innych preferencji.");
    songs.forEach((x,i)=>{x.date=f.mode==="same"?f.date:dayPlus(i,f.date)});
    S.tmp.plan={sid:st.id,songs};
  }catch(e){S.tmp.plan={err:e.message}}
  render(true);
}
async function planAdd(){
  const pl=S.tmp.plan;if(!pl||!pl.songs||pl.busy)return;
  const st=stu(pl.sid),lg=LANGS[st.lang||"en"],lvl=lvlOf(st),diff=lvlDiff(lvl);
  const dates=pl.songs.map((x,i)=>{const e=$("#pl_d"+i);return(e&&e.value)||x.date});
  S.tmp.plan={...pl,busy:true,msg:"Przygotowuję luki w tekstach…"};render(true);
  try{
    const used=[...(autoCfg().used||[])];
    for(let i=0;i<pl.songs.length;i++){
      const x=pl.songs[i],gaps=await makeGaps(x.lines,12,diff,lvl,lg);
      await addDoc(collection(db,"songs"),{lang:st.lang||"en",title:x.artist+" - "+x.title,ytId:x.ytId,lines:x.lines,gaps,mode:"gaps",difficulty:diff,date:dates[i],assignedTo:[st.id],createdAt:Date.now(),draft:false,auto:true,planned:true});
      used.push(norm(x.title));
    }
    await setDoc(doc(db,"settings","auto"),{used:used.slice(-80)},{merge:true});
    toast(pl.songs.length+" piosenki dodane dla: "+st.name+" ✓");S.tmp.plan=null;
  }catch(e){S.tmp.plan={...pl,busy:false,err:e.message}}
  render(true);
}
function plannerCard(){
  const f=plCfg(),pl=S.tmp.plan||{};
  const opts='<option value="">— wybierz ucznia —</option>'+S.students.map(s=>{const l=LANGS[s.lang||"en"]||{};return'<option value="'+s.id+'"'+(f.sid===s.id?" selected":"")+'>'+esc(s.name)+' · '+(l.flag||"")+' '+(l.n||"")+' · '+lvlOf(s)+'</option>'}).join("");
  const prev=pl.songs?'<div style="margin-top:12px"><b>Propozycja AI (możesz zmienić daty lub usunąć):</b>'+pl.songs.map((x,i)=>'<div class="task"><div class="ti">🎵</div><div class="tb"><b>'+esc(x.artist+" - "+x.title)+'</b><div class="mut">'+esc(x.why||"")+'</div><input type="date" id="pl_d'+i+'" value="'+x.date+'" style="margin-top:6px"></div><button class="btn danger sm" data-act="planDel" data-id="'+i+'">✕</button></div>').join("")+'<div class="row" style="margin-top:10px"><button class="btn" data-act="planAdd">✔ Dodaj do kalendarza ucznia</button><button class="btn sec" data-act="planClear">Odrzuć</button></div></div>':"";
  return '<div class="card"><h3>🎯 Planer piosenek dla ucznia</h3><div class="mut" style="margin-bottom:10px">Wybierz ucznia i liczbę piosenek (do 3). AI dobierze je pod jego poziom — od najłatwiejszej — pobierze teksty z LRCLIB, znajdzie filmy na YouTube i rozplanuje na kolejne dni. Przed dodaniem zobaczysz propozycję.</div><label>Uczeń</label><select id="pl_s">'+opts+'</select><div class="row"><div><label>Ile piosenek</label><select id="pl_n">'+[1,2,3].map(n=>'<option'+(f.n===n?" selected":"")+'>'+n+'</option>').join("")+'</select></div><div><label>Rozłożenie</label><select id="pl_m"><option value="daily"'+(f.mode==="daily"?" selected":"")+'>Po jednej dziennie</option><option value="same"'+(f.mode==="same"?" selected":"")+'>Wszystkie na jeden dzień</option></select></div><div><label>Od dnia</label><input type="date" id="pl_d" value="'+(f.date||today())+'"></div></div><label>Preferencje (opcjonalnie)</label><input id="pl_p" value="'+esc(f.prefs||"")+'" placeholder="np. pop, spokojne, o miłości"><button class="btn full" data-act="planRun" '+(pl.busy?"disabled":"")+' style="margin-top:10px">'+(pl.busy?"AI pracuje…":"🧠 Zaplanuj piosenki")+'</button>'+(pl.msg?'<div class="mut" style="margin-top:8px">'+esc(pl.msg)+'</div>':'')+(pl.err?'<div class="err" style="margin-top:8px">'+esc(pl.err)+'</div>':'')+prev+'</div>';
}
function autoCard(){
  const A=autoCfg(),made=A.date===today()?(A.made||0):0,on=!!A.enabled;
  const stOpts='<option value="">Wszyscy uczniowie</option>'+S.students.map(s=>'<option value="'+s.id+'"'+(A.student===s.id?" selected":"")+'>'+esc(s.name)+'</option>').join("");
  return '<div class="card"><h3>🤖 Automatyczne piosenki od AI</h3><div class="mut" style="margin-bottom:10px">Gdy włączysz, AI sam dba o to, by wybrany uczeń (albo wszyscy) miał zaplanowane piosenki na każdy z najbliższych dni. Dobiera je pod poziom ucznia i dodaje brakujące — maksymalnie 3 nowe wyszukane piosenki dziennie. Uruchamia się, gdy wejdziesz jako nauczyciel, albo po kliknięciu „Uzupełnij teraz”. Wymaga kluczy Gemini i YouTube Data API.</div><div class="chips"><button class="chip '+(on?"on":"")+'" data-act="autoToggle" data-id="enabled">'+(on?"✅ Włączone":"Wyłączone")+'</button><button class="chip '+(A.publish===true?"on":"")+'" data-act="autoToggle" data-id="publish">'+(A.publish===true?"Publikuj od razu":"Wymagaj mojej akceptacji")+'</button><button class="chip '+(A.clean!==false?"on":"")+'" data-act="autoToggle" data-id="clean">'+(A.clean!==false?"Tylko bezpieczne teksty":"Bez filtra tekstów")+'</button></div><label>Dla ucznia</label><select id="au_s">'+stOpts+'</select><div class="row"><div><label>Piosenek na dzień</label><select id="au_n">'+[1,2,3].map(n=>'<option'+((A.perDay||1)===n?" selected":"")+'>'+n+'</option>').join("")+'</select></div><div><label>Planuj na ile dni naprzód</label><select id="au_a">'+[1,2,3,5,7].map(n=>'<option'+((A.ahead||1)===n?" selected":"")+'>'+n+'</option>').join("")+'</select></div></div><label>Preferencje (opcjonalnie)</label><input id="au_p" value="'+esc(A.prefs||"")+'" placeholder="np. pop, spokojne, lata 2000"><div class="row"><button class="btn sm" data-act="autoSave">Zapisz</button><button class="btn sec sm" data-act="autoRun" '+(S.tmp.autoBusy?"disabled":"")+'>'+(S.tmp.autoBusy?"Pracuję…":"🔎 Uzupełnij teraz")+'</button></div><div class="mut" style="margin-top:10px">Dziś wyszukano: <b>'+made+'/3</b> · klucz YouTube: <b>'+(ytKey()?"ustawiony ✓":"brak")+'</b>'+((S.tmp.autoMsg||A.lastMsg)?'<br>'+esc(S.tmp.autoMsg||A.lastMsg):'')+'</div></div>';
}

const inp=(f,label,ph,type)=>'<label>'+label+'</label><input data-cr="'+f+'" '+(type?'type="'+type+'" ':'')+'value="'+esc(S.cr[f])+'" placeholder="'+esc(ph||"")+'">';
const selc=(f,label,opts)=>'<label>'+label+'</label><select data-cr="'+f+'">'+opts.map(o=>'<option value="'+o[0]+'"'+(String(S.cr[f])===String(o[0])?" selected":"")+'>'+o[1]+'</option>').join("")+'</select>';
const langOpts=sel=>Object.keys(LANGS).map(k=>'<option value="'+k+'"'+(sel===k?" selected":"")+'>'+LANGS[k].flag+' '+LANGS[k].n+'</option>').join("");
function crView(){
  const c=S.cr,K=[["song","🎵 Piosenka"],["vocab","📚 Słówka"],["grammar","✏️ Gramatyka"],["translate","🌍 Tłumaczenia"]];
  let h='<div class="card"><h2>'+(c.editId?"✏️ Edycja zadania":"Kreator zadań")+'</h2>'+(c.editId?'<div class="mut" style="margin-bottom:10px">Zmień dane i zapisz. Dotychczasowe wyniki uczniów zostają bez zmian.</div>':'<div class="chips">'+K.map(k=>'<button class="chip '+(c.kind===k[0]?"on":"")+'" data-act="crKind" data-id="'+k[0]+'">'+k[1]+'</button>').join("")+'</div>')+inp("title","Tytuł zadania",c.kind==="song"?"np. Ed Sheeran - Perfect":"np. Słówka: podróże");
  h+=selc("lang","Język nauki",Object.keys(LANGS).map(k=>[k,LANGS[k].flag+" "+LANGS[k].n]));
  if(c.kind==="song"){
    h+=inp("url","Link YouTube","https://www.youtube.com/watch?v=...")+'<label>Szukaj tekstu w bazie LRCLIB (tytuł i wykonawca)</label><div class="row nw"><input data-cr="sq" value="'+esc(c.sq||c.title)+'" placeholder="np. perfect ed sheeran" style="flex:3"><button class="btn sec" data-act="findLyrics" style="flex:none;margin:4px 0 12px" '+(S.tmp.lrBusy?"disabled":"")+'>'+(S.tmp.lrBusy?"Szukam...":"🔍 Znajdź tekst")+'</button></div>'+(c.found?(c.found.length?'<div class="mut" style="margin-bottom:6px">Wybierz właściwy wynik:</div>'+c.found.map((f,i)=>'<div class="task" style="margin-bottom:8px"><div class="tb"><b>'+esc(f.trackName)+' — '+esc(f.artistName)+'</b><div class="mut">'+esc(f.albumName||"")+' · '+mmss(f.duration||0)+' · „'+esc(f.plainLyrics.split("\n").filter(Boolean).slice(0,2).join(" / "))+'…"</div></div><button class="btn sm" data-act="useLyric" data-id="'+i+'">Użyj</button></div>').join(""):'<div class="mut" style="margin-bottom:10px">Nie znaleziono tekstu. Wklej go ręcznie poniżej.</div>'):'')+'<label>Tekst piosenki (wklej ręcznie lub wstaw z wyszukiwarki)</label><textarea data-cr="text" placeholder="Wklej tekst...">'+esc(c.text)+'</textarea>'
      +'<div class="row">'+selc("mode","Typ ćwiczenia",[["gaps","Wpisywanie słów"],["choice","Wybór z listy"]])+selc("gapMode","Wybór luk",[["auto","Automatycznie (AI)"],["manual","Ręcznie (klikam słowa)"]])+(c.gapMode==="auto"?selc("n","Liczba luk",[8,12,16,20,25].map(x=>[x,x])):"")+'</div>';
    if(c.gapMode==="manual"){
      const lines=c.text.replace(/\r/g,"").split("\n");
      h+='<label>Dotknij słów, które mają stać się lukami ('+Object.keys(c.picks).length+' wybranych)</label><div class="card lyrics" style="margin-top:6px">'+(c.text.trim()?lines.map((l,li)=>'<div class="ln">'+tokens(l).map((x,i)=>x.core?'<span class="pick '+(c.picks[li+":"+i]?"on":"")+'" data-act="pick" data-k="'+li+":"+i+'">'+esc(x.t)+'</span>':esc(x.t)).join("")+'</div>').join(""):'<div class="mut">Najpierw wklej tekst powyżej.</div>')+'</div>';
    }
  }else{
    h+=selc("gapMode","Sposób tworzenia",[["auto","Automatycznie (AI)"],["manual","Ręcznie"]]);
    if(c.gapMode==="auto")h+='<div class="row">'+inp("topic","Temat","np. podróże, jedzenie, czas przeszły")+selc("level","Poziom",LEVELS.map(x=>[x,x]))+selc("count","Liczba pozycji",[5,8,10,15,20].map(x=>[x,x]))+'</div>';
    else{
      const f={vocab:"jedno słówko na linię: w języku nauki - polskie - przykład (opcjonalnie)",grammar:"jedna linia: zdanie z ___ | poprawna | zła1, zła2, zła3 | wyjaśnienie (opcjonalnie)",translate:"jedna linia: zdanie po polsku | tłumaczenie w języku nauki"}[c.kind];
      h+='<label>'+f+'</label><textarea data-cr="manual" style="min-height:160px">'+esc(c.manual)+'</textarea>';
    }
  }
  h+='<div class="row">'+selc("diff","Trudność",[1,2,3,4,5].map(n=>[n,n+" – "+stars(n)]))+'<div><label>Dzień zadania</label><input type="date" data-cr="date" value="'+esc(c.date)+'"></div></div><label>Dla kogo?</label><div class="chips" style="margin-top:6px"><button class="chip '+(!c.assigned.length?"on":"")+'" data-act="assignAll">Wszyscy (ten język)</button>'+S.students.filter(s=>(s.lang||"en")===c.lang).map(s=>'<button class="chip '+(c.assigned.includes(s.id)?"on":"")+'" data-act="assign" data-id="'+s.id+'">'+s.emoji+' '+esc(s.name)+'</button>').join("")+'</div>'+(c.editId?'':'<label>Powtarzaj w dni tygodnia (opcjonalnie — od wybranego dnia)</label><div class="chips" style="margin-top:6px">'+[1,2,3,4,5,6,0].map(w=>'<button class="chip '+(c.rep.includes(w)?"on":"")+'" data-act="rep" data-id="'+w+'">'+DN[(w+6)%7]+'</button>').join("")+'</div>'+(c.rep.length?selc("weeks","Przez ile tygodni",[1,2,3,4,6,8,12].map(x=>[x,x])):''))+'<button class="btn full" data-act="createTask" '+(S.tmp.crBusy?"disabled":"")+'>'+(S.tmp.crBusy?"Zapisuję...":(c.editId?"Zapisz zmiany":"Utwórz zadanie"))+'</button>'+(c.editId?'<button class="btn sec full" data-act="cancelEdit" style="margin-top:8px">Anuluj edycję</button>':'')+'</div>';
  return h;
}
function tTasks(){
  const all=tasks().sort((a,b)=>(b.date+b.createdAt).localeCompare(a.date+a.createdAt));
  return crView()+'<div class="card"><h2>Wszystkie zadania ('+all.length+')</h2>'+(all.length?all.map(t=>{const k=KIND[t.type]||KIND.song,as=(t.assignedTo||[]).map(i=>stu(i)?stu(i).name:"?").join(", ")||"wszyscy";const n=t.type==="song"?t.gaps.length:(t.items||[]).length;return'<div class="task"><div class="ti">'+k[0]+'</div><div class="tb"><b>'+esc(t.title)+'</b>'+(t.draft?'<span class="badge gold">szkic AI</span>':'')+'<div class="mut">'+k[1]+' '+langOf(t).flag+' · '+t.date+' · '+n+' poz. · '+esc(as)+'</div></div><div style="display:flex;gap:6px;flex:none">'+(t.draft?'<button class="btn sm" data-act="approve" data-id="'+t.id+'" data-type="'+t.type+'">✔ Zatwierdź</button>':'')+'<button class="btn sm" data-act="editTask" data-id="'+t.id+'" data-type="'+t.type+'">✏️ Edytuj</button><button class="btn sec sm" data-act="dup" data-id="'+t.id+'" data-type="'+t.type+'">Na dziś</button><button class="btn danger sm" data-act="delTask" data-id="'+t.id+'" data-type="'+t.type+'">✕</button></div></div>'}).join(""):'<div class="mut">Brak zadań.</div>')+'</div>';
}
function tPanel(){
  const unrev=S.attempts.filter(a=>!a.reviewed&&a.studentId).length;
  return '<h2>Panel nauczyciela</h2><div class="stats"><div class="stat"><b>'+S.students.length+'</b><span>uczniów</span></div><div class="stat"><b>'+tasks().filter(t=>t.date===today()).length+'</b><span>zadań na dziś</span></div><div class="stat"><b>'+unrev+'</b><span>do sprawdzenia</span></div></div>'+(S.students.length?S.students.map(s=>{
    const A=S.attempts.filter(a=>a.studentId===s.id),td=A.filter(a=>a.day===today()),last=A.reduce((m,a)=>Math.max(m,a.createdAt),0);
    return'<div class="card" data-act="openStu" data-id="'+s.id+'" style="cursor:pointer"><div class="row c nw"><div style="flex:none;font-size:34px">'+s.emoji+'</div><div style="flex:3"><h3 style="margin:0">'+esc(s.name)+' '+langOf(s).flag+' <span class="badge">'+lvlOf(s)+'</span></h3><div class="mut">'+totalXp(s.id)+' XP · 🔥 '+streakOf(s.id)+' · dziś: '+td.length+' podejść, '+Math.round(td.reduce((x,a)=>x+(a.seconds||0),0)/60)+' min</div><div class="mut">Ostatnia aktywność: '+(last?new Date(last).toLocaleString("pl-PL"):"brak")+'</div></div><div style="flex:none">'+(A.filter(a=>!a.reviewed).length?'<span class="badge bad">'+A.filter(a=>!a.reviewed).length+' nowe</span>':'')+'</div></div></div>'}).join(""):'<div class="card mut">Dodaj pierwszego ucznia w zakładce Uczniowie.</div>');
}
function tResults(){
  const F=S.tf;let A=[...S.attempts].sort((a,b)=>b.createdAt-a.createdAt);
  if(F.sid)A=A.filter(a=>a.studentId===F.sid);if(F.kind)A=A.filter(a=>kindOf(a)===F.kind);if(F.unrev)A=A.filter(a=>!a.reviewed);
  return '<h2>Wyniki i sprawdzanie</h2><div class="card"><div class="row"><div><label>Uczeń</label><select data-tf="sid"><option value="">Wszyscy</option>'+S.students.map(s=>'<option value="'+s.id+'"'+(F.sid===s.id?" selected":"")+'>'+esc(s.name)+'</option>').join("")+'</select></div><div><label>Rodzaj</label><select data-tf="kind"><option value="">Wszystkie</option>'+Object.keys(KIND).map(k=>'<option value="'+k+'"'+(F.kind===k?" selected":"")+'>'+KIND[k][1]+'</option>').join("")+'</select></div><div><label>Pokaż</label><select data-tf="unrev"><option value="">Wszystkie</option><option value="1"'+(F.unrev?" selected":"")+'>Tylko niesprawdzone</option></select></div></div></div>'+(A.length?A.slice(0,40).map(attCard).join(""):'<div class="card mut">Brak wyników.</div>');
}
function attCard(a){
  const k=KIND[kindOf(a)]||KIND.song,rs=a.results||[],ed=["song","vocab","grammar","translate"].includes(kindOf(a));
  return'<div class="card"><div class="row c nw"><div style="flex:3"><h3 style="margin:0">'+k[0]+' '+esc(a.title)+(a.reviewed?'<span class="badge ok">sprawdzone</span>':'<span class="badge">nowe</span>')+(a.redo?'<span class="badge bad">do powtórki</span>':'')+'</h3><div class="mut">'+esc(a.studentName||"(bez profilu)")+' · '+new Date(a.createdAt).toLocaleString("pl-PL")+'</div></div><div style="flex:none;text-align:right">'+starRow(a.stars||0,a.mega)+'<div class="mut">'+(a.score||0)+' / '+(a.maxScore||0)+' pkt</div></div></div><div class="mut" style="margin:8px 0">⏱ '+mmss(a.seconds||0)+' · błędy <b>'+errN(a)+'/'+rs.length+'</b> · podpowiedzi '+(a.hints||0)+' · trudność nauczyciela '+stars(a.difficulty||3)+' · wg ucznia '+(a.rating?stars(a.rating):"—")+'</div>'+(a.tips?'<div class="fb correct"><b>Wskazówki AI:</b> '+esc(a.tips)+'</div>':'')+'<details data-aid="'+a.id+'"'+(S.tmp.open&&S.tmp.open[a.id]?' open':'')+'><summary>Szczegóły i ręczna korekta</summary>'+rs.map(r=>{const s=est(a,r);return'<div class="fb '+(s==="correct"?"correct":s==="typo"?"typo":"")+'"><b>'+esc(r.answer)+'</b> · uczeń: <i>'+esc(r.given||"(puste)")+'</i> '+(a.overrides&&a.overrides[r.id]?'<span class="badge">poprawione ręcznie</span>':'')+(r.explanation?'<div class="mut">'+esc(r.explanation)+'</div>':'')+(ed?'<button class="btn sec sm" style="margin-top:6px" data-act="ovr" data-id="'+a.id+'" data-g="'+r.id+'">'+(s==="correct"?"Uznaj za błąd":"Uznaj za poprawne")+'</button>':'')+'</div>'}).join("")+(ed?'<div class="row" style="margin-top:8px"><div><label>Korekta punktów (+/−)</label><input id="adj_'+a.id+'" type="number" value="'+(a.adj||0)+'"></div></div>':'')+'<label>Komentarz dla ucznia</label><textarea id="c_'+a.id+'" style="min-height:70px">'+esc(a.teacherComment||"")+'</textarea><div class="row"><button class="btn sm" data-act="saveAtt" data-id="'+a.id+'">Zapisz</button><button class="btn sec sm" data-act="toggle" data-id="'+a.id+'" data-f="reviewed">'+(a.reviewed?"Oznacz jako nowe":"✓ Sprawdzone")+'</button><button class="btn sec sm" data-act="toggle" data-id="'+a.id+'" data-f="redo">'+(a.redo?"Cofnij prośbę":"Poproś o powtórkę")+'</button><button class="btn danger sm" data-act="delAtt" data-id="'+a.id+'">Usuń</button></div></details></div>';
}
const EMO=["😀","😎","🦊","🐼","🦄","🚀","🎸","🌟","🐯","🎧"];
function tStudents(){
  if(S.tstu&&stu(S.tstu))return tStuDetail(stu(S.tstu));
  return '<h2>Uczniowie</h2><div class="card"><h3>Dodaj ucznia</h3><label>Imię</label><input id="ns" value="'+esc(S.tmp.ns||"")+'" placeholder="np. Kasia"><label>Język nauki</label><select id="nl">'+langOpts(S.tmp.nl||"en")+'</select><label>Awatar</label><div class="chips" style="margin-top:6px">'+EMO.map(e=>'<button class="chip '+((S.tmp.emo||EMO[0])===e?"on":"")+'" data-act="emo" data-id="'+e+'">'+e+'</button>').join("")+'</div><button class="btn full" data-act="addStu">Dodaj ucznia</button></div>'+S.students.map(s=>'<div class="task" data-act="openStu" data-id="'+s.id+'" style="cursor:pointer"><div class="ti">'+s.emoji+'</div><div class="tb"><b>'+esc(s.name)+'</b><div class="mut">'+langOf(s).flag+' '+langOf(s).n+' · Poziom '+lvlOf(s)+' · '+totalXp(s.id)+' XP</div></div><span class="mut">›</span></div>').join("");
}
function reportText(st){
  const A=S.attempts.filter(a=>a.studentId===st.id),tot=A.reduce((s,a)=>s+(a.seconds||0),0),E=errWords(st.id);
  const by={};A.forEach(a=>{by[kindOf(a)]=(by[kindOf(a)]||0)+1});
  return "RAPORT: "+st.name+" ("+new Date().toLocaleDateString("pl-PL")+")\nJęzyk nauki: "+langOf(st).n+"\nPoziom: "+lvlOf(st)+" | XP: "+totalXp(st.id)+" | Seria: "+streakOf(st.id)+" dni\nPodejść: "+A.length+" ("+Object.keys(by).map(k=>KIND[k][1]+": "+by[k]).join(", ")+")\nŁączny czas: "+Math.round(tot/60)+" min\nŚrednia gwiazdek: "+(A.length?(A.reduce((s,a)=>s+(a.stars||0),0)/A.length).toFixed(1):"0")+"\nNajczęstsze błędy: "+(E.top.map(x=>x.w+" ("+x.n+"×)").join(", ")||"brak")+"\nKurs (ścieżka): "+(()=>{const q=pathStats(st.id,st.lang||"en");return q?q.done+"/"+q.total+" lekcji (poziom "+q.level+")":"nie rozpoczęty"})()+"\nSłówka: "+S.vocab.filter(v=>v.studentId===st.id).length+" (opanowane: "+S.vocab.filter(v=>v.studentId===st.id&&v.box>=4).length+")"+(st.levelComment?"\nOcena AI: "+st.levelComment:"")+(st.analysis?"\nAnaliza błędów: "+(st.analysis.advice||""):"")+(st.report?"\n\n"+st.report:"");
}
function tStuDetail(st){
  const A=S.attempts.filter(a=>a.studentId===st.id),tot=A.reduce((s,a)=>s+(a.seconds||0),0),p=st.plan||{};
  const sc=A.slice(-12).map(a=>a.stars||0);
  return '<div class="card glow"><div class="row c nw"><div style="flex:none;font-size:40px">'+st.emoji+'</div><div style="flex:3"><h2 style="margin:0">'+esc(st.name)+' '+langOf(st).flag+'</h2><div class="mut">Język: <b>'+langOf(st).n+'</b> · poziom wg AI: <b>'+(st.level||"—")+'</b>'+(st.levelManual?' · ustawiony ręcznie: <b>'+st.levelManual+'</b>':'')+' · trudność auto: '+(st.skill||2).toFixed(1)+'/5</div></div></div></div><div class="stats"><div class="stat"><b>'+totalXp(st.id)+'</b><span>XP</span></div><div class="stat"><b>'+A.length+'</b><span>podejść</span></div><div class="stat"><b>'+Math.round(tot/60)+'</b><span>minut</span></div><div class="stat"><b>'+streakOf(st.id)+'🔥</b><span>seria</span></div></div><div class="card"><h3>Czas nauki</h3>'+barsHtml(st.id)+'<h3 style="margin-top:14px">Gwiazdki w ostatnich podejściach</h3><div class="stars" style="font-size:18px">'+(sc.length?sc.join(" · "):"—")+'</div></div>'+analysisHtml(st)
  +'<div class="card"><h3>📌 Język i indywidualny plan nauki</h3><div class="row"><div><label>Język nauki</label><select id="pl_lang">'+langOpts(st.lang||"en")+'</select></div><div><label>Cel: zadań dziennie</label><input id="pl_goal" type="number" min="1" max="10" value="'+(st.goal||3)+'"></div><div><label>Poziom ręcznie</label><select id="pl_lvl"><option value="">auto (AI)</option>'+LEVELS.map(l=>'<option'+(st.levelManual===l?" selected":"")+'>'+l+'</option>').join("")+'</select></div></div><div class="mut" style="margin-bottom:10px">Zmiana języka resetuje poziom, rekomendacje i analizę błędów ucznia. Wyniki i słówka z poprzedniego języka zostają zapisane.</div><label>Skup się na (widoczne dla ucznia i AI)</label><input id="pl_focus" value="'+esc(p.focus||"")+'" placeholder="np. czas przeszły, słownictwo podróżnicze"><label>Notatki dla ucznia</label><textarea id="pl_notes" style="min-height:80px">'+esc(p.notes||"")+'</textarea>'+(p.weekly&&p.weekly.length?'<div class="mut" style="margin-bottom:10px">'+p.weekly.map(w=>'• <b>'+esc(w.day)+':</b> '+esc(w.task)).join("<br>")+'</div>':'')+'<div class="row"><button class="btn" data-act="savePlan" data-id="'+st.id+'">Zapisz</button><button class="btn sec" data-act="aiPlan" data-id="'+st.id+'">✨ Plan tygodnia z AI</button></div></div>'
  +'<div class="card"><h3>📄 Raport</h3><pre style="white-space:pre-wrap;font-family:inherit;font-size:13px;color:var(--mut)">'+esc(reportText(st))+'</pre><div class="row"><button class="btn sec" data-act="aiReport" data-id="'+st.id+'">✨ Raport opisowy AI</button><button class="btn sec" data-act="copyReport" data-id="'+st.id+'">Kopiuj</button></div></div><button class="btn danger full" data-act="delStu" data-id="'+st.id+'">Usuń ucznia</button>';
}
function tSettings(){
  const dk=localStorage.getItem("gkey")||"",dm=localStorage.getItem("gmodel")||"";
  return '<h2>Ustawienia</h2><div class="card"><h3>Klucz Gemini na tym urządzeniu</h3><div class="mut" style="margin-bottom:10px">Zapisany tylko w tej przeglądarce i używany w pierwszej kolejności. Status: <b>'+(dk?"ustawiony ✓":"brak")+'</b></div><label>Klucz Gemini API</label><input id="d_key" type="password" value="'+esc(dk)+'" placeholder="AIza..."><label>Model (puste = domyślny gemini-3.5-flash-lite)</label><input id="d_model" value="'+esc(dm)+'" placeholder="gemini-3.5-flash-lite"><label>Klucz YouTube Data API (opcjonalny — filmy w kursie i piosenki od AI)</label><input id="d_yt" type="password" value="'+esc(localStorage.getItem("ytkey")||"")+'" placeholder="AIza..."><div class="row"><button class="btn" data-act="saveDev">Zapisz na urządzeniu</button><button class="btn danger" data-act="clearDev">Usuń z urządzenia</button></div></div><div class="card"><h3>Klucz wspólny (w bazie)</h3><div class="mut" style="margin-bottom:10px">Używany na urządzeniach bez własnego klucza. Status: <b>'+(S.config.key?"ustawiony ✓":"brak")+'</b></div><label>Klucz Gemini API</label><input id="s_key" type="password" value="'+esc(S.config.key||"")+'"><label>Model</label><input id="s_model" value="'+esc(S.config.model||"gemini-3.5-flash-lite")+'"><label>Klucz YouTube Data API</label><input id="s_yt" type="password" value="'+esc(S.config.ytKey||"")+'"><button class="btn sec" data-act="saveCfg">Zapisz w bazie</button></div>'+plannerCard()+autoCard()+'<div class="card"><h3>Jak zdobyć klucz YouTube Data API</h3><div class="mut">1) console.cloud.google.com → nowy projekt. 2) „APIs &amp; Services” → „Library” → „YouTube Data API v3” → Włącz. 3) „Credentials” → „Create credentials” → „API key”. 4) W ograniczeniach klucza wybierz tylko „YouTube Data API v3” i dodaj swój adres github.io jako dozwolonego referera. Domyślnie masz 100 wyszukiwań dziennie za darmo.</div></div>';
}
function tView(){
  switch(S.tpage){case"cal":return tCal();case"tasks":return tTasks();case"results":return tResults();case"students":return tStudents();case"settings":return tSettings();default:return tPanel()}
}
async function saveTask(coll,data){
  const c=S.cr;
  if(c.editId){delete data.createdAt;await updateDoc(doc(db,coll,c.editId),data);return}
  let dates=[data.date];
  if(c.rep.length){dates=[];for(let i=0;i<Number(c.weeks)*7;i++){const d=addDays(data.date,i);if(c.rep.includes(dObj(d).getDay()))dates.push(d)}if(!dates.length)dates=[data.date]}
  for(const d of dates)await addDoc(collection(db,coll),{...data,date:d});
  if(dates.length>1)toast("Dodano zadanie na "+dates.length+" dni 📅");
}
function calTasks(d){
  const st=S.cal.f?stu(S.cal.f):null;
  return tasks().filter(t=>t.date===d&&(!st||((t.lang||"en")===(st.lang||"en")&&(!t.assignedTo||!t.assignedTo.length||t.assignedTo.includes(st.id))))).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));
}
function tCal(){
  const C=S.cal,sel=C.sel,t0=today(),ws=weekStart(sel);
  const cell=(d,dim)=>{const ts=calTasks(d);return'<div class="cc '+(d===sel?"sel ":"")+(d===t0?"tod ":"")+(dim?"dim":"")+'" data-act="calSel" data-id="'+d+'"><span>'+DN[(dObj(d).getDay()+6)%7]+'</span><b>'+Number(d.slice(8))+'</b><div class="ci">'+ts.slice(0,3).map(x=>(KIND[x.type]||KIND.song)[0]).join("")+(ts.length>3?"+":"")+'</div></div>'};
  let grid="",label="";
  if(C.mode==="week"){for(let i=0;i<7;i++)grid+=cell(addDays(ws,i));label=fmtD(ws).split(" ")[1]+" – "+fmtD(addDays(ws,6)).split(" ")[1]+" "+MN[dObj(ws).getMonth()]}
  else{const first=sel.slice(0,8)+"01",gs=weekStart(first);for(let i=0;i<42;i++){const d=addDays(gs,i);if(i>=35&&d.slice(0,7)!==sel.slice(0,7))break;grid+=cell(d,d.slice(0,7)!==sel.slice(0,7))}label=MN[dObj(sel).getMonth()]+" "+sel.slice(0,4)}
  const ts=calTasks(sel);
  const copyDays=[];for(let i=0;i<14;i++){const d=addDays(ws,i);if(d!==sel)copyDays.push(d)}
  return'<h2>📅 Plan lekcji</h2><div class="card"><div class="row c nw" style="margin-bottom:10px"><button class="btn sec sm" data-act="calNav" data-id="-1" style="flex:none">‹</button><b style="flex:3;text-align:center">'+label+'</b><button class="btn sec sm" data-act="calNav" data-id="1" style="flex:none">›</button></div><div class="row nw" style="margin-bottom:12px"><button class="btn sec sm" data-act="calToday">Dziś</button><button class="btn sm '+(C.mode==="week"?"":"sec")+'" data-act="calMode" data-id="week">Tydzień</button><button class="btn sm '+(C.mode==="month"?"":"sec")+'" data-act="calMode" data-id="month">Miesiąc</button></div><div class="cal '+(C.mode==="month"?"m":"")+'">'+grid+'</div><label>Filtr widoku</label><select data-calf="1"><option value="">Wszyscy uczniowie</option>'+S.students.map(s=>'<option value="'+s.id+'"'+(C.f===s.id?" selected":"")+'>'+s.emoji+' '+esc(s.name)+' '+langOf(s).flag+'</option>').join("")+'</select></div>'
  +'<div class="card"><div class="row c nw"><h3 style="margin:0;flex:3">'+fmtD(sel)+(sel===t0?" · dziś":(sel<t0?" · minione":""))+'</h3><button class="btn sm" data-act="calAdd" style="flex:none">＋ Dodaj</button></div>'
  +(ts.length?ts.map(x=>{const k=KIND[x.type]||KIND.song,as=(x.assignedTo||[]).map(i=>stu(i)?stu(i).name:"?").join(", ")||"wszyscy z tym językiem",n=x.type==="song"?x.gaps.length:(x.items||[]).length;
    return'<div class="q" style="margin-top:12px"><div class="row c nw"><div style="flex:none;font-size:24px">'+k[0]+'</div><div style="flex:3"><b>'+esc(x.title)+'</b>'+(x.draft?'<span class="badge gold">szkic AI</span>':'')+'<div class="mut">'+k[1]+' '+langOf(x).flag+' · '+stars(x.difficulty||3)+' · '+n+' poz. · '+esc(as)+'</div></div></div><div class="row" style="margin-top:10px">'+(x.draft?'<button class="btn sm" data-act="approve" data-id="'+x.id+'" data-type="'+x.type+'">✔ Zatwierdź</button>':'')+'<button class="btn sm" data-act="editTask" data-id="'+x.id+'" data-type="'+x.type+'">✏️ Edytuj</button><button class="btn sec sm" data-act="copyOpen" data-id="'+x.id+'">Kopiuj na dni…</button><button class="btn danger sm" data-act="delTask" data-id="'+x.id+'" data-type="'+x.type+'">✕</button></div><div class="row nw" style="margin-top:8px"><input type="date" id="mv_'+x.id+'" value="'+x.date+'" style="margin:0"><button class="btn sec sm" data-act="moveTask" data-id="'+x.id+'" data-type="'+x.type+'" style="flex:none">Przenieś</button></div>'
    +(C.copyFor===x.id?'<div style="margin-top:10px"><label>Wybierz dni (dwa tygodnie)</label><div class="chips" style="margin-top:6px">'+copyDays.map(d=>'<button class="chip '+(C.copyDates.includes(d)?"on":"")+'" data-act="copyDay" data-id="'+d+'">'+DN[(dObj(d).getDay()+6)%7]+' '+Number(d.slice(8))+'</button>').join("")+'</div><button class="btn sm" data-act="copyApply" data-id="'+x.id+'" data-type="'+x.type+'">Skopiuj na wybrane dni ('+C.copyDates.length+')</button></div>':'')+'</div>'}).join(""):'<div class="mut" style="margin-top:8px">Brak zadań tego dnia. Dodaj zadanie — pojawi się uczniom automatycznie w tym dniu.</div>')+'</div>';
}
async function createTask(){
  const c=S.cr;
  if(!c.title.trim()){alert("Podaj tytuł zadania.");return}
  const base={lang:c.lang,title:c.title.trim(),difficulty:Number(c.diff),date:c.date||today(),assignedTo:c.assigned,createdAt:Date.now()};
  S.tmp.crBusy=true;S.err="";render(true);
  try{
    if(c.kind==="song"){
      const yid=ytId(c.url),lines=c.text.replace(/\r/g,"").split("\n").map(l=>l.trimEnd());
      if(!yid||lines.filter(l=>l.trim()).length<4)throw new Error("Podaj poprawny link YouTube i tekst piosenki (min. 4 linijki).");
      let gaps;
      if(c.gapMode==="manual"){
        const picks=Object.keys(c.picks).map(k=>k.split(":").map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
        if(picks.length<3)throw new Error("Wybierz co najmniej 3 słowa na luki.");
        gaps=picks.map((p,i)=>({id:"g"+i,line:p[0],tok:p[1],answer:(tokens(lines[p[0]]||"")[p[1]]||{core:""}).core})).filter(g=>g.answer);
        if(c.editId){const old=(getTask(c.editId,"song")||{gaps:[]}).gaps;gaps.forEach(g=>{const o=old.find(x=>x.line===g.line&&x.tok===g.tok&&x.answer===g.answer);if(o&&o.options)g.options=o.options})}
        gaps=addOptions(gaps);
      }else gaps=await makeGaps(lines,Number(c.n),base.difficulty,c.level,LANGS[c.lang]);
      if(!gaps.length)throw new Error("Nie udało się utworzyć luk.");
      await saveTask("songs",{...base,ytId:yid,lines,gaps,mode:c.mode});
    }else{
      let items=[];
      if(c.gapMode==="auto")items=await genSet(c.kind,c.topic,Number(c.count),c.level,"",LANGS[c.lang]);
      else{
        const L=c.manual.split("\n").map(x=>x.trim()).filter(Boolean);
        if(c.kind==="vocab")items=L.map(l=>{const p=l.split(/\s+[-–]\s+|\s*[|=;\t]\s*/);return p.length>=2?{en:p[0].trim(),pl:p[1].trim(),ex:(p[2]||"").trim()}:null}).filter(Boolean);
        else if(c.kind==="grammar")items=L.map(l=>{const p=l.split("|").map(x=>x.trim());if(p.length<2)return null;const o=(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean);return{q:p[0],answer:p[1],options:o.length?shuffle([p[1],...o]):[],explanation:p[3]||""}}).filter(Boolean);
        else items=L.map(l=>{const p=l.split("|").map(x=>x.trim());return p.length>=2?{pl:p[0],en:p[1]}:null}).filter(Boolean);
      }
      if(!items.length)throw new Error("Nie udało się utworzyć pozycji. Sprawdź format.");
      await saveTask("sets",{...base,kind:c.kind,items});
    }
    S.cr=c.editId?newCr():{...newCr(),kind:c.kind,lang:c.lang,assigned:c.assigned};toast(c.editId?"Zmiany zapisane ✓":"Zadanie utworzone ✓");
  }catch(e){S.err=e.message}
  S.tmp.crBusy=false;render(true);
}

function render(force){
  if(!force){
    if((S.page==="play"||S.page==="lesson"||S.page==="call"||S.page==="srs"||S.page==="cdict")&&S.role==="student")return;
    const a=document.activeElement;
    if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&$("#app").contains(a))return;
  }
  document.body.classList.toggle("course",S.role==="student"&&["path","lesson","cchat"].includes(S.page));
  const app=$("#app");
  lvCheck();
  if(!S.role){app.innerHTML=vHome();return}
  if(S.role==="student"&&!me()){app.innerHTML=vPicker();return}
  if(S.role==="student"&&S.page==="lesson"&&S.les){app.innerHTML=lessonView();if(S.les.phase==="run"&&!S.les.checked&&/type|listen/.test(S.les.queue[S.les.i].type))setTimeout(()=>{const i=$("#lin");if(i&&S.les.queue[S.les.i].type==="type")i.focus()},60);if(S.les.phase==="video"&&S.les.video&&S.les.video.id)startLessonVideo();return}
  if(S.role==="student"&&S.page==="call"&&S.call){app.innerHTML=callView();return}
  if(S.role==="student"&&S.page==="srs"&&S.srs){app.innerHTML=srsView();return}
  if(S.role==="student"&&S.page==="cdict"){app.innerHTML=cdictView();return}
  if(S.role==="student"&&S.page==="play"&&S.play){app.innerHTML=top()+pView();startPlay();return}
  app.innerHTML=top()+(S.role==="teacher"?tView():sView())+navBar();
  if(S.role==="teacher"&&S.auto&&S.auto.enabled&&!S.tmp.autoTried&&S.students.length){S.tmp.autoTried=true;setTimeout(()=>autoSongs(false),1500)}
  if(S.page==="tutor"&&S.role==="student")window.scrollTo(0,document.body.scrollHeight);
}
const SUBS=["dict","review","grammar","translate","pron","tutor","vocab"];
document.addEventListener("input",e=>{const f=e.target.dataset&&e.target.dataset.cr;if(f)S.cr[f]=e.target.value});
document.addEventListener("change",e=>{
  const t=e.target,d=t.dataset||{};
  if(d.cr){S.cr[d.cr]=t.value;if(d.cr==="lang"){S.cr.assigned=[];render(true)}else if(d.cr==="gapMode")render(true)}
  else if(d.tf){S.tf[d.tf]=t.value;render(true)}
  else if(d.calf){S.cal.f=t.value;render(true)}
  else if(t.id==="vsel"){localStorage.setItem("voice_"+myCode(),t.value);toast("Zapisano głos ✓");if(t.value)speakText("Hello",{})}
  else if(t.id==="psrc"){const P=S.pron,s=S.songs.find(x=>x.id===t.value);P.src=t.value;P.res={};P.lines=s?s.lines.filter(l=>l.trim()).slice(0,20):[];render(true)}
});
document.addEventListener("toggle",e=>{const d=e.target;if(d.dataset&&d.dataset.aid){S.tmp.open=S.tmp.open||{};S.tmp.open[d.dataset.aid]=d.open}},true);
document.addEventListener("keydown",e=>{
  if(e.key!=="Enter")return;const id=e.target.id;
  if(id==="dq"){e.preventDefault();document.querySelector('[data-act="dictGo"]').click()}
  else if(id==="rv"){e.preventDefault();document.querySelector('[data-act="revCheck"]').click()}
  else if(id==="lin"&&!e.shiftKey&&S.les&&!S.les.checked){e.preventDefault();lesCheck()}
  else if(id==="oin"&&!e.shiftKey){e.preventDefault();document.querySelector('[data-act="onbSend"]').click()}
  else if(id==="ccin"&&!e.shiftKey){e.preventDefault();document.querySelector('[data-act="ccsend"]').click()}
  else if(id==="cin"&&!e.shiftKey){e.preventDefault();document.querySelector('[data-act="tsend"]').click()}
});
async function buildPath(){
  const O=S.onb||initOnb(),prof=O.profile||{level:"A0",goal:"",notes:"",pace:"normal"};
  S.tmp.pathBusy=true;S.err="";render(true);
  try{
    const start=START[prof.level]||0,units=syllabusUnits(myCode(),start,2);
    await setDoc(doc(db,"paths",S.sid+"_"+myCode()),{studentId:S.sid,lang:myCode(),profile:prof,units,sylNext:start+2,v:3,prog:{},xp:0,recent:[],learned:[],mistakes:[],createdAt:Date.now()});
    S.onb=null;toast("Kurs gotowy! 🐓");
  }catch(er){S.err=er.message}
  S.tmp.pathBusy=false;render(true);
}
const getTask=(id,type)=>type==="song"?S.songs.find(x=>x.id===id):S.sets.find(x=>x.id===id);
function startEdit(id,type){
  const t=getTask(id,type);if(!t)return;
  const c={...newCr(),lang:t.lang||"en",editId:id,editType:type,kind:type,title:t.title,diff:String(t.difficulty||3),date:t.date,assigned:[...(t.assignedTo||[])],gapMode:"manual"};
  if(type==="song"){c.url="https://www.youtube.com/watch?v="+t.ytId;c.text=t.lines.join("\n");c.mode=t.mode||"gaps";c.n=String(t.gaps.length);t.gaps.forEach(g=>{c.picks[g.line+":"+g.tok]=true})}
  else if(type==="vocab")c.manual=t.items.map(i=>i.en+" - "+i.pl+(i.ex?" - "+i.ex:"")).join("\n");
  else if(type==="grammar")c.manual=t.items.map(i=>[i.q,i.answer,(i.options||[]).filter(o=>o!==i.answer).join(", "),i.explanation||""].join(" | ")).join("\n");
  else c.manual=t.items.map(i=>i.pl+" | "+i.en).join("\n");
  S.cr=c;S.tpage="tasks";S.tstu="";render(true);window.scrollTo(0,0);
}

document.addEventListener("click",async e=>{
  const el=e.target.closest("[data-act]");if(!el)return;
  const act=el.dataset.act,id=el.dataset.id;
  if(!["speak","sayw","wordp","crow","snd","mic"].includes(act))sfx("tap");
  try{
    switch(act){
      case"pickStudent":{const p=prompt("Podaj PIN:");if(p===PIN){S.role="student";localStorage.setItem("role","student");S.page="home";render(true)}else if(p!==null)alert("Zły PIN");break}
      case"pickTeacher":{const p=prompt("Podaj PIN nauczyciela:");if(p===PIN){S.role="teacher";localStorage.setItem("role","teacher");S.tpage="panel";S.tstu="";render(true)}else if(p!==null)alert("Zły PIN");break}
      case"switch":stopPlay();S.role="";S.sid="";S.page="home";S.tstu="";S.err="";localStorage.removeItem("role");localStorage.removeItem("sid");render(true);break;
      case"chooseStu":S.sid=id;localStorage.setItem("sid",id);S.page="home";render(true);break;
      case"nav":stopPlay();S.err="";if(S.role==="teacher"){S.tpage=id;S.tstu=""}else S.page=id;render(true);window.scrollTo(0,0);break;
      case"back":S.rev=null;S.err="";S.page=S.page==="cchat"?"path":SUBS.includes(S.page)?"learn":"home";render(true);break;
      case"tback":S.tstu="";render(true);break;
      case"learn":S.err="";if(id==="review")await startReview();else{S.page=id;render(true)}break;
      case"day":S.day=id;render(true);break;
      case"play":{const t=getTask(id,el.dataset.type);if(t)openPlay(t,el.dataset.type);break}
      case"again":openPlay(S.play.task,S.play.kind);break;
      case"leave":{const ad=S.play&&String(S.play.task.id).startsWith("adhoc");stopPlay();S.play=null;S.page=ad?"learn":"tasks";render(true);window.scrollTo(0,0);break}
      case"back5":if(player)player.seekTo(Math.max(0,player.getCurrentTime()-5),true);break;
      case"slow":if(player){const r=player.getPlaybackRate()===1?0.75:1;player.setPlaybackRate(r);el.textContent=r===1?"🐢 Wolniej":"▶️ Normalnie"}break;
      case"hint":hint();break;
      case"check":await check();break;
      case"rate":{const n=Number(id);await updateDoc(doc(db,"attempts",S.play.attemptId),{rating:n});$("#rt").innerHTML='<div class="mut">Dziękuję! AI aktualizuje Twój poziom...</div>';S.attempts=S.attempts.map(a=>a.id===S.play.attemptId?{...a,rating:n}:a);estimateLevel(S.sid).then(()=>{const r=$("#rt");if(r)r.innerHTML='<div class="mut">Poziom zaktualizowany ✓</div>'}).catch(()=>{});break}
      case"word":await wordSheet(el.dataset.w);break;
      case"addv":{const d=$("#sheet").classList.contains("on")?S.tmp.sheetD:S.tmp.dict;if(await addVocab(d,"słownik"))toast("Dodano do fiszek ✓");if($("#sheet").classList.contains("on"))sheet(dictCard(d));else render(true);break}
      case"closeSheet":closeSheet();break;
      case"startReview":await startReview();break;
      case"revCheck":await revAnswer($("#rv").value,false);break;
      case"revSkip":await revAnswer("",true);break;
      case"revNext":await revNext();break;
      case"getRecs":await getRecs();break;
      case"recGo":{const R=(me().recs||[])[Number(id)];if(!R)break;S.tmp.topic=R.topic||"";S.tmp.custom="";if(R.action==="review")await startReview();else{S.page=["grammar","translate","pron","tutor","dict"].includes(R.action)?R.action:"learn";render(true)}break}
      case"analyze":await analyze(id);break;
      case"dictGo":{const q=$("#dq").value;S.tmp.dq=q;S.tmp.dictBusy=true;S.tmp.dict=null;S.err="";render(true);try{S.tmp.dict=await lookup(q)}catch(er){S.err=er.message}S.tmp.dictBusy=false;render(true);break}
      case"topic":S.tmp.custom=$("#ptopic").value;S.tmp.topic=S.tmp.topic===id?"":id;render(true);break;
      case"genPractice":S.tmp.custom=$("#ptopic").value;await genPractice(id);break;
      case"pronAi":{toast("AI przygotowuje zdania...");const o=await ai("Podaj 6 naturalnych zdań w języku: "+myLang().n+" do ćwiczenia wymowy dla ucznia na poziomie "+lvlOf(me())+" (każde 6-12 słów). Zwróć JSON: {\"sentences\":[\"...\"]}");S.pron.lines=(o.sentences||[]).map(String);S.pron.src="ai";S.pron.res={};render(true);break}
      case"listen":listen(Number(id));break;
      case"tsugg":await sendChat(id);break;
      case"tsend":await sendChat($("#cin").value);break;
      case"crKind":S.cr.kind=id;S.cr.picks={};render(true);break;
      case"pick":{const k=el.dataset.k;if(S.cr.picks[k])delete S.cr.picks[k];else S.cr.picks[k]=true;render(true);break}
      case"assign":{const a=S.cr.assigned,i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.push(id);render(true);break}
      case"assignAll":S.cr.assigned=[];render(true);break;
      case"createTask":await createTask();break;
      case"mistakes":openMistakes();break;
      case"newsStart":await openNews();break;
      case"newsOther":S.tmp.newsN=(S.tmp.newsN||0)+1;await openNews();break;
      case"callStart":await startCall();break;
      case"callAnswer":answerCall();break;
      case"callEnd":case"callBack":clearCall();S.call=null;S.mic=null;S.page="path";render(true);break;
      case"callAgain":clearCall();await startCall();break;
      case"callReplay":{const l=[...S.call.msgs].reverse().find(x=>x.role==="ai");if(l)speakText(l.text,{slow:id==="1"});break}
      case"ttsRate":localStorage.setItem("tts",id);speakText(({en:"Hello, how are you?",es:"Hola, ¿cómo estás?",de:"Hallo, wie geht es dir?",fr:"Bonjour, ça va ?",it:"Ciao, come stai?",pt:"Olá, tudo bem?"})[myCode()]||"Hello");render(true);break;
      case"callSubs":S.call.subs=!S.call.subs;render(true);break;
      case"callType":S.call.typed=true;render(true);break;
      case"callSend":{const tx=($("#ctext").value||"").trim();if(!tx){toast("Wpisz odpowiedź");break}await callTurn({text:tx});break}
      case"videoDone":stopPlay();startLesson();break;
      case"autoToggle":{const A=autoCfg();let v;if(id==="enabled")v=!A.enabled;else if(id==="publish")v=A.publish!==true;else v=A.clean===false;await setDoc(doc(db,"settings","auto"),{[id]:v},{merge:true});if(id==="enabled"&&v)S.tmp.autoTried=false;break}
      case"autoSave":await setDoc(doc(db,"settings","auto"),{perDay:Number($("#au_n").value)||1,ahead:Number($("#au_a").value)||1,student:$("#au_s").value||"",prefs:$("#au_p").value.trim()},{merge:true});toast("Zapisano ✓");break;
      case"planRun":await planRun();break;
      case"planAdd":await planAdd();break;
      case"planDel":if(S.tmp.plan&&S.tmp.plan.songs){S.tmp.plan.songs.splice(Number(id),1);if(!S.tmp.plan.songs.length)S.tmp.plan=null;render(true)}break;
      case"planClear":S.tmp.plan=null;render(true);break;
      case"autoRun":await autoSongs(true);break;
      case"approve":await updateDoc(doc(db,el.dataset.type==="song"?"songs":"sets",id),{draft:false});toast("Zatwierdzono — uczniowie zobaczą zadanie ✓");break;
      case"vtab":S.tmp.vtab=id;render(true);break;
      case"vKnow":await updateDoc(doc(db,"vocab",id),{mastered:true,box:5});toast("Słówko oznaczone jako opanowane ✓");break;
      case"vBack":await updateDoc(doc(db,"vocab",id),{mastered:false,box:1,due:Date.now()});break;
      case"vDel":if(confirm("Usunąć to słówko z fiszek?"))await deleteDoc(doc(db,"vocab",id));break;
      case"revKnow":await revKnow();break;
      case"revEnd":await finishReview();render(true);break;
      case"onbSend":await onbSend($("#oin").value);break;
      case"onbSkip":{const O=S.onb||initOnb();O.profile={level:"A0",goal:"",notes:"zaczyna całkiem od zera",pace:"normal"};O.done=true;await buildPath();break}
      case"pathBuild":await buildPath();break;
      case"pathReset":if(confirm("Zacząć kurs od nowa? Postęp w kursie zostanie usunięty, a Darek znów zada Ci kilka pytań.")){await deleteDoc(doc(db,"paths",S.sid+"_"+myCode()));S.onb=null;S.cc=null}break;
      case"cchat":S.page="cchat";render(true);break;
      case"ccsend":await sendCChat($("#ccin").value);break;
      case"ccsugg":await sendCChat(id);break;
      case"teachNext":{const L=S.les;if(L.ci>=L.teach.length-1){if(L.video&&(L.video.id||L.video.query)){L.phase="video";render(true);window.scrollTo(0,0)}else startLesson()}else{L.ci++;render(true);window.scrollTo(0,0)}break}
      case"teachPrev":S.les.ci=Math.max(0,S.les.ci-1);render(true);window.scrollTo(0,0);break;
      case"lesTeach":sheet(S.les.teach.map(teachHtml).join(""));break;
      case"lesVocab":{let n=0;for(const w of (S.les.teach||[]).flatMap(c=>c.words)){if(await addVocab({word:w.w,pl:w.pl},"kurs: "+S.les.title))n++}toast(n?"Dodano "+n+" słówek do fiszek ✓":"Te słówka już są w fiszkach");break}
      case"openLesson":await openLesson(Number(el.dataset.u),Number(el.dataset.l));break;
      case"lesStart":startLesson();break;
      case"lesClose":if(confirm("Wyjść z lekcji? Postęp tej lekcji przepadnie.")){stopPlay();S.page="path";S.les=null;render(true)}break;
      case"lesPick":S.les.st.pick=Number(id);render(true);break;
      case"lesTile":S.les.st.built.push(Number(id));render(true);break;
      case"lesUntile":S.les.st.built.splice(Number(id),1);render(true);break;
      case"lesCheck":lesCheck();break;
      case"lesSkip":{const L=S.les;L.doneCount++;L.i++;L.checked=false;L.res=null;if(L.i>=L.queue.length)await finishLesson();else{L.st=newSt(L.queue[L.i]);render(true)}break}
      case"lesL":{const L=S.les;L.st.selL=Number(id);render(true);break}
      case"lesR":{const L=S.les,st=L.st,j=Number(id),ex=L.queue[L.i];if(st.selL<0){toast("Najpierw wybierz słowo z lewej");break}
        if(st.selL===j){st.matched.push(j);st.selL=-1;sfx("ok");if(st.matched.length===ex.pairs.length){L.checked=true;L.res={ok:true,given:""};L.doneCount++;L.log.push({id:ex.id,answer:"dopasowanie",given:"",status:"correct"})}}
        else{L.hearts--;L.mistakes++;noteWrong(ex);st.selL=-1;L.log.push({id:ex.id,answer:ex.pairs[st.selL<0?j:j].b,given:"",status:"wrong"});sfx("bad");toast("To nie ta para 💔");if(L.hearts<=0){L.phase="fail";sfx("fail")}}
        render(true);break}
      case"lesNext":{const L=S.les;L.checked=false;L.res=null;if(L.hearts<=0){L.phase="fail";sfx("fail");render(true);break}L.i++;if(L.i>=L.queue.length)await finishLesson();else{L.st=newSt(L.queue[L.i]);render(true)}break}
      case"srsStart":await startSrs("due");break;
      case"srsFavStart":await startSrs("fav");break;
      case"srsClose":S.page="path";S.srs=null;render(true);break;
      case"srsPick":S.srs.st.pick=Number(id);render(true);break;
      case"srsCheck":srsCheck();break;
      case"srsFlip":S.srs.flip=true;render(true);break;
      case"srsKnow":srsKnow(id==="1");break;
      case"srsNext":await srsNext();break;
      case"cdict":S.tmp.cdf="all";S.tmp.cdq="";await seedCW();S.page="cdict";render(true);enrichCW(myCW()).then(()=>{if(S.page==="cdict")render(true)});break;
      case"cdictBack":S.page="path";render(true);break;
      case"cdictFilter":S.tmp.cdf=id;render(true);break;
      case"cwOpen":{const c=cwById(id);if(c){S.tmp.cwOpen=id;sheet(cwordCard(c))}break}
      case"cwFav":await toggleFav(id);break;
      case"cwDel":if(confirm("Usunąć to słowo ze słownika kursu?")){await deleteDoc(doc(db,"cwords",id));closeSheet();render(true)}break;
      case"addcw":{const d=S.tmp.sheetD;if(d){const e0=(d.examples||[])[0]||{};await addCWords([{w:d.word,pl:d.pl,pron:d.pronPl,g:d.pos,ex:e0.en||"",ex_pl:e0.pl||"",ctx:d.note||""}],"podgląd słowa");toast("Dodano do powtórek kursu ✓");closeSheet()}break}
      case"insChar":{const t=$("#lin")||$("#sin")||$("#ctext");if(t&&!t.disabled){const a=t.selectionStart!=null?t.selectionStart:t.value.length,b2=t.selectionEnd!=null?t.selectionEnd:a,ch=el.dataset.ch||"";t.value=t.value.slice(0,a)+ch+t.value.slice(b2);const p=a+ch.length;t.focus();try{t.setSelectionRange(p,p)}catch(e){}}break}
      case"balTap":sfx("bal");break;
      case"chromTap":sfx("spider");break;
      case"flagEx":await flagExercise();break;
      case"lesRetry":{const L=S.les;L.queue=L.base.map(e=>({...e}));L.i=0;L.hearts=5;L.mistakes=0;L.total=L.queue.length;L.doneCount=0;L.log=[];L.t0=Date.now();L.phase="run";L.checked=false;L.res=null;L.st=newSt(L.queue[0]);render(true);break}
      case"lesDone":stopPlay();S.page="path";S.les=null;render(true);window.scrollTo(0,0);break;
      case"speak":{if(el.dataset.t!=null&&S.pron)speakText(S.pron.lines[Number(el.dataset.t)],{slow:id==="1"});else speakEx(id==="1");break}
      case"sayw":speakText(el.dataset.w,{slow:!!el.dataset.slow});break;
      case"wordp":await wordSheet(el.dataset.w);break;
      case"mic":await micToggle(el.dataset.k,el.dataset.id);break;
      case"voiceTest":speakText(S.pron&&S.pron.lines[0]?S.pron.lines[0]:"Hello, this is a test.");break;
      case"snd":stopSnd();render(true);break;
      case"crow":sfx("crow");break;
      case"lesAsk":S.tmp.asst=[];await askAsst("Wyjaśnij mi to ćwiczenie: dlaczego poprawna odpowiedź to „"+(S.les.queue[S.les.i].answer||"")+"”? Powiedz krótko, na co zwrócić uwagę.");break;
      case"asstSend":{const q=($("#ain").value||"").trim();if(q)await askAsst(q);break}
      case"findLyrics":{const q=(S.cr.sq||S.cr.title||"").trim();if(!q){alert("Wpisz tytuł i wykonawcę.");break}S.tmp.lrBusy=true;S.err="";render(true);try{const r=await fetch("https://lrclib.net/api/search?q="+encodeURIComponent(q));if(!r.ok)throw new Error("Wyszukiwarka tekstów jest chwilowo niedostępna ("+r.status+").");const j=await r.json();S.cr.found=(Array.isArray(j)?j:[]).filter(x=>x.plainLyrics&&!x.instrumental).slice(0,8)}catch(er){S.err=er.message}S.tmp.lrBusy=false;render(true);break}
      case"useLyric":{const f=(S.cr.found||[])[Number(id)];if(!f)break;S.cr.text=cleanLyrics(f.plainLyrics);if(!S.cr.title.trim())S.cr.title=f.artistName+" - "+f.trackName;S.cr.found=null;S.cr.picks={};toast("Tekst wstawiony — przejrzyj go przed zapisem ✓");render(true);break}
      case"rep":{const w=Number(id),a=S.cr.rep,i=a.indexOf(w);if(i>=0)a.splice(i,1);else a.push(w);render(true);break}
      case"calNav":{const n=Number(id);if(S.cal.mode==="week")S.cal.sel=addDays(S.cal.sel,7*n);else{const d=dObj(S.cal.sel.slice(0,8)+"01");d.setMonth(d.getMonth()+n);S.cal.sel=d.toLocaleDateString("sv-SE")}render(true);break}
      case"calToday":S.cal.sel=today();render(true);break;
      case"calMode":S.cal.mode=id;render(true);break;
      case"calSel":S.cal.sel=id;S.cal.copyFor="";S.cal.copyDates=[];render(true);break;
      case"calAdd":S.cr={...newCr(),date:S.cal.sel,lang:S.cal.f&&stu(S.cal.f)?stu(S.cal.f).lang||"en":"en",assigned:S.cal.f?[S.cal.f]:[]};S.tpage="tasks";render(true);window.scrollTo(0,0);break;
      case"moveTask":{const v=$("#mv_"+id).value;if(!v)break;await updateDoc(doc(db,el.dataset.type==="song"?"songs":"sets",id),{date:v});S.cal.sel=v;toast("Przeniesiono na "+v+" ✓");render(true);break}
      case"copyOpen":S.cal.copyFor=S.cal.copyFor===id?"":id;S.cal.copyDates=[];render(true);break;
      case"copyDay":{const a=S.cal.copyDates,i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.push(id);render(true);break}
      case"copyApply":{const t=getTask(id,el.dataset.type);if(!t||!S.cal.copyDates.length)break;const coll=el.dataset.type==="song"?"songs":"sets";for(const d of S.cal.copyDates){const x={...t};delete x.id;delete x.type;x.date=d;x.createdAt=Date.now();await addDoc(collection(db,coll),x)}toast("Skopiowano na "+S.cal.copyDates.length+" dni ✓");S.cal.copyFor="";S.cal.copyDates=[];render(true);break}
      case"editTask":startEdit(id,el.dataset.type);break;
      case"cancelEdit":S.cr=newCr();render(true);break;
      case"dup":{const t=getTask(id,el.dataset.type);const d={...t};delete d.id;delete d.type;d.date=today();d.createdAt=Date.now();await addDoc(collection(db,el.dataset.type==="song"?"songs":"sets"),d);toast("Skopiowano na dziś ✓");break}
      case"delTask":if(confirm("Usunąć to zadanie?"))await deleteDoc(doc(db,el.dataset.type==="song"?"songs":"sets",id));break;
      case"openStu":S.tpage="students";S.tstu=id;render(true);window.scrollTo(0,0);break;
      case"emo":S.tmp.ns=$("#ns").value;S.tmp.nl=$("#nl").value;S.tmp.emo=id;render(true);break;
      case"addStu":{const n=$("#ns").value.trim();if(!n){alert("Wpisz imię.");break}await addDoc(collection(db,"students"),{name:n,lang:$("#nl").value,emoji:S.tmp.emo||EMO[0],skill:2,goal:3,xpExtra:0,createdAt:Date.now()});S.tmp.ns="";toast("Dodano ucznia ✓");render(true);break}
      case"savePlan":{const st0=stu(id),nl=$("#pl_lang").value,ch=(st0.lang||"en")!==nl;await updateDoc(doc(db,"students",id),{...(ch?{level:"",levelComment:"",recs:[],analysis:null,skill:2}:{}),lang:nl,goal:Number($("#pl_goal").value)||3,levelManual:$("#pl_lvl").value,"plan.focus":$("#pl_focus").value,"plan.notes":$("#pl_notes").value});toast(ch?"Zapisano. Zmieniono język nauki — poziom i analiza zostały wyzerowane.":"Zapisano ✓");break}
      case"aiPlan":{const st=stu(id);toast("AI układa plan...");const E=errWords(id).top.slice(0,8).map(x=>x.w);const o=await ai("Jesteś lektorem "+langOf(st).g+". "+ctxOf(st)+" Najczęstsze błędy: "+JSON.stringify(E)+". Ułóż krótki plan nauki na tydzień (po jednym zadaniu na dzień, 7 dni: Pon..Nd, krótkie i konkretne, mieszaj piosenki, słówka, gramatykę, wymowę, powtórki). Zwróć JSON: {\"focus\":\"na czym się skupić (1 zdanie)\",\"notes\":\"motywująca notatka dla ucznia po polsku (1-2 zdania)\",\"weekly\":[{\"day\":\"Pon\",\"task\":\"...\"}]}");await updateDoc(doc(db,"students",id),{plan:{...(st.plan||{}),focus:o.focus||"",notes:o.notes||"",weekly:(o.weekly||[]).slice(0,7)}});break}
      case"aiReport":{const st=stu(id);toast("AI pisze raport...");const t=await aiCall([{role:"user",parts:[{text:"Napisz po polsku krótki, rzeczowy raport dla nauczyciela o postępach ucznia (6-8 zdań: postępy, mocne strony, słabe strony, rekomendacje). Dane:\n"+reportText({...st,report:""})}]}],false);await updateDoc(doc(db,"students",id),{report:"Raport AI:\n"+t.trim()});break}
      case"copyReport":await navigator.clipboard.writeText(reportText(stu(id)));toast("Skopiowano raport ✓");break;
      case"delStu":if(confirm("Usunąć ucznia? Jego wyniki zostaną w bazie.")){await deleteDoc(doc(db,"students",id));S.tstu="";render(true)}break;
      case"ovr":{const a=S.attempts.find(x=>x.id===id),r=a.results.find(x=>x.id===el.dataset.g),ov={...(a.overrides||{})};ov[r.id]=est(a,r)==="correct"?"wrong":"correct";await updateDoc(doc(db,"attempts",id),{overrides:ov,...recalc(a,ov,a.adj||0)});break}
      case"saveAtt":{const a=S.attempts.find(x=>x.id===id),ad=$("#adj_"+id),adj=ad?Number(ad.value)||0:0,upd={teacherComment:$("#c_"+id).value,reviewed:true};if(ad){upd.adj=adj;Object.assign(upd,recalc(a,a.overrides||{},adj))}await updateDoc(doc(db,"attempts",id),upd);toast("Zapisano ✓");break}
      case"toggle":{const a=S.attempts.find(x=>x.id===id);await updateDoc(doc(db,"attempts",id),{[el.dataset.f]:!a[el.dataset.f]});break}
      case"delAtt":if(confirm("Usunąć ten wynik?"))await deleteDoc(doc(db,"attempts",id));break;
      case"saveDev":{const k=$("#d_key").value.trim(),m=$("#d_model").value.trim(),yk=$("#d_yt").value.trim();yk?localStorage.setItem("ytkey",yk):localStorage.removeItem("ytkey");k?localStorage.setItem("gkey",k):localStorage.removeItem("gkey");m?localStorage.setItem("gmodel",m):localStorage.removeItem("gmodel");toast("Zapisano na tym urządzeniu ✓");render(true);break}
      case"clearDev":localStorage.removeItem("gkey");localStorage.removeItem("gmodel");localStorage.removeItem("ytkey");render(true);break;
      case"saveCfg":await setDoc(doc(db,"settings","config"),{key:$("#s_key").value.trim(),model:$("#s_model").value.trim()||"gemini-3.5-flash-lite",ytKey:$("#s_yt").value.trim()});toast("Zapisano w bazie ✓");break;
    }
  }catch(er){S.err=er.message;S.tmp.genBusy=false;S.tmp.dictBusy=false;S.chatBusy=false;render(true)}
});
render(true);

(async()=>{
 S.config.key="k";S.students=[{id:"s1",name:"Ola",lang:"es"}];S.sid="s1";S.role="student";
 const U=sylUnit("es",1);
 if(U.roles.length!==25||U.lessons.length!==25||new Set(U.roles).size!==25)throw new Error("unit size "+U.roles.length);
 if(U.lessons[24]!=="Test jednostki"||U.roles[24]!=="test")throw new Error("last is test");
 // migration: old 12-stage unit started (vocab, vocabdrill, grammar done) + old 4-stage started + unstarted + AI unit (no syl)
 const old12=sylUnit("es",0);old12.roles=OLD12.slice();old12.lessons=OLD12.map((r,i)=>"old"+i);
 const old4={title:"Rodzina",syl:3,roles:["vocab","grammar","dialog","test"],lessons:["a","b","c","d"]};
 const unstarted={title:"X",syl:4,roles:OLD12.slice(),lessons:OLD12.map((r,i)=>"o"+i)};
 const ai={title:"AI",lessons:["a","b"]};
 const P={id:"s1_es",lang:"es",studentId:"s1",units:[old12,old4,unstarted,ai],v:2,prog:{"0_0":{done:true,stars:5},"0_1":{done:true,stars:3},"0_2":{done:true,stars:4},"1_0":{done:true,stars:2},"1_1":{done:true,stars:1},"3_0":{done:true,stars:3}},xp:50,learned:[],mistakes:[],recent:[],createdAt:1};
 S.paths=[P];S.page="path";render(true);await new Promise(r=>setTimeout(r,20));
 const up=__upd.find(x=>x[1].units);if(!up)throw new Error("no migration");
 const {units,prog,v}=up[1];if(v!==3)throw new Error("v");
 if(units[0].roles.length!==25||units[1].roles.length!==25||units[2].roles.length!==25)throw new Error("units not expanded");
 if(units[3].lessons.length!==2)throw new Error("AI unit must stay");
 // old12: idx0 vocab ->0 ; idx1 vocabdrill ->1 ; idx2 grammar -> 5
 if(!prog["0_0"]||prog["0_0"].stars!==5||!prog["0_1"]||prog["0_1"].stars!==3||!prog["0_5"]||prog["0_5"].stars!==4)throw new Error("12->25 remap "+JSON.stringify(prog));
 if(prog["0_2"])throw new Error("old key 0_2 must be gone (now 'sit', not done)");
 // old4: vocab->0, grammar->5
 if(!prog["1_0"]||prog["1_0"].stars!==2||!prog["1_5"]||prog["1_5"].stars!==1)throw new Error("4->25 remap "+JSON.stringify(prog));
 if(!prog["3_0"])throw new Error("AI unit progress");
 // current node = first not done = unit0 stage 2 (sit)
 const P2={...P,units,prog,v:3};S.paths=[P2];const cur=curNode(P2);if(!cur||cur.u!==0||cur.l!==2)throw new Error("cur "+JSON.stringify(cur));
 // genLesson prompts for new roles
 let prompt="";
 globalThis.fetch=async(url,opt)=>{const b=JSON.parse(opt.body);{const tt=b.contents[b.contents.length-1].parts[0].text;if(!tt.includes('surowym korektorem'))prompt=tt;}
  const ex=[];for(let i=0;i<8;i++)ex.push({type:"choice",prompt:"p"+i,answer:"a",options:["a","b","c"],explanation:"e",tr:"t"});
  const o={teach:[{title:"Tekst",body:"Hola me llamo Ola.",examples:[],words:[]}],video:{query_pl:"q"},exercises:ex};
  return{ok:true,status:200,json:async()=>({candidates:[{content:{parts:[{text:JSON.stringify(o)}]}}]})}};
 const PP={units:[sylUnit("es",1)],profile:{level:"A1"},learned:[],recent:[]};
 let d=await genLesson(PP,0,8);if(!prompt.includes("SYTUACJA")||!prompt.includes("2. etap tego typu")||!prompt.includes("25 etapów"))throw new Error("sit2 prompt");
 if(!prompt.includes("najwyżej 3 nowe"))throw new Error("sit new words rule");
 d=await genLesson(PP,0,18);if(!prompt.includes("CZYTANIE")||!d.teach[0].tap)throw new Error("reading tap");
 d=await genLesson(PP,0,11);if(!prompt.includes("5-6 NOWYCH")||!prompt.includes("2. etap tego typu"))throw new Error("vocab3 rule "+prompt.slice(0,50));
 d=await genLesson(PP,0,12);if(!prompt.includes("Nie wprowadzaj nowych słów"))throw new Error("drill3 no new words");
 d=await genLesson(PP,0,21);if(!prompt.includes("PISANIE"))throw new Error("writing");
 // Baltazar for grammardrill2 and test
 S.les={u:0,l:13,title:"Gramatyka: więcej ćwiczeń"};S.paths=[{...P2,units:[sylUnit("es",1)]}];if(lessonKind(S.les)!=="grammar")throw new Error("kind grammardrill2");
 S.les={u:0,l:24,title:"Test jednostki"};if(lessonKind(S.les)!=="test")throw new Error("kind test");
 // mascot renamed
 S.les=null;S.page="path";S.paths=[{...P2,units:[sylUnit("es",1)],prog:{}}];render(true);const h=els["#app"].innerHTML;if(h.includes("Puszek")||!h.includes("Darkiem"))throw new Error("rename");
 if(!h.includes("Etapy: 0 / 25"))throw new Error("stage counter");
 console.log("V19 OK");
})().catch(e=>{console.log("ERR",e.stack.split("\n").slice(0,5).join("\n"));process.exit(1)});
