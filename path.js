
const pathOf=()=>S.paths.find(p=>p.id===S.sid+"_"+myCode());
const nodesOf=P=>{const a=[];(P.units||[]).forEach((u,ui)=>(u.lessons||[]).forEach((l,li)=>a.push({u:ui,l:li,title:l})));return a};
const isDone=(P,u,l)=>!!(P.prog&&P.prog[u+"_"+l]&&P.prog[u+"_"+l].done);
const curNode=P=>nodesOf(P).find(n=>!isDone(P,n.u,n.l));
function pathStats(sid,code){const P=S.paths.find(p=>p.id===sid+"_"+code);if(!P)return null;const all=nodesOf(P);return{done:all.filter(n=>isDone(P,n.u,n.l)).length,total:all.length,level:(P.profile&&P.profile.level)||P.level||"A0"}}


const courseStreak=sid=>{const d=new Set(S.attempts.filter(a=>a.studentId===sid&&a.kind==="path").map(a=>a.day));let n=0,i=d.has(today())?0:1;while(d.has(dayAgo(i))){n++;i++}return n};
const msgHtml=(m)=>'<div class="msg '+m.role+'">'+esc(m.text)+'</div>';
function initOnb(){
  const lg=myLang();
  return S.onb={msgs:[{role:"model",text:"Cześć! Jestem Puszek 🐓 i poprowadzę Cię przez kurs "+lg.g+" od samego początku. Zanim ułożę Twoją ścieżkę, chcę Cię trochę poznać. Powiedz mi: po co chcesz uczyć się tego języka? (np. wyjazd, praca, hobby, rodzina)"}],busy:false,profile:null,done:false,turns:0};
}
function sPath(){
  const P=pathOf(),lg=myLang();
  if(P&&P.v!==2)upgradeUnits(P);
  const banner='<div class="cbanner">🐓 KURS AI · osobny tryb nauki od zera</div>';
  if(!P){
    const O=S.onb||initOnb();
    return banner+'<h2>Kurs: '+lg.flag+' '+lg.n+'</h2><div class="card glow" style="text-align:center">'+mascotHtml(O.busy?"talk":"happy",96)+'<div class="mut">Kurs jest całkowicie osobny od piosenek i zadań nauczyciela. Puszek porozmawia z Tobą, ustali, od czego zacząć, i sam ułoży ścieżkę — krok po kroku, od zera.</div></div><div class="chat">'+O.msgs.map(msgHtml).join("")+(O.busy?'<div class="msg model">…</div>':'')+'</div>'
      +(S.tmp.pathBusy?'<div class="card mut" style="text-align:center">Puszek układa Twój kurs…</div>':O.done?'<button class="btn full" data-act="pathBuild">🐓 Ułóż mój kurs</button>':'<div class="row nw"><textarea id="oin" style="min-height:50px;height:50px;flex:4;margin:0" placeholder="Napisz odpowiedź..."></textarea><button class="btn" data-act="onbSend" style="flex:none">Wyślij</button></div><button class="chip" data-act="onbSkip" style="margin-top:12px">Pomiń rozmowę — zaczynam całkiem od zera</button>');
  }
  const pr=P.profile||{level:P.level},all=nodesOf(P),done=all.filter(n=>isDone(P,n.u,n.l)).length,cur=curNode(P);
  let k=0;const offs=[0,46,74,46,0,-46,-74,-46];
  const units=(P.units||[]).map((u,ui)=>'<div class="unit"><div class="mut" style="color:#fff8e6">Jednostka '+(ui+1)+'</div><h3 style="margin:2px 0">'+esc(u.title)+'</h3><div class="mut" style="color:#fff8e6">'+esc(u.desc||"")+'</div><div class="mut" style="color:#fff8e6">Etapy: '+u.lessons.filter((x,li)=>isDone(P,ui,li)).length+' / '+u.lessons.length+'</div></div><div style="text-align:center">'+u.lessons.map((t,li)=>{
    const d=isDone(P,ui,li),isCur=cur&&cur.u===ui&&cur.l===li,state=d?"done":isCur?"cur":"lock",pr2=P.prog&&P.prog[ui+"_"+li],off=offs[k++%8];
    return '<div style="transform:translateX('+off+'px);margin:14px 0"><button class="node '+state+'" data-act="openLesson" data-u="'+ui+'" data-l="'+li+'">'+(d?"★":isCur?"▶":"🔒")+'</button><div class="mut" style="margin-top:6px">'+(li+1)+'. '+esc(t)+'</div>'+(d?'<div class="stars" style="font-size:12px">'+stars(pr2.stars||1).slice(0,5)+'</div>':'')+'</div>'}).join("")+'</div>').join("");
  return banner+'<h2>Kurs: '+lg.flag+' '+lg.n+' · poziom '+esc(pr.level||"A0")+'</h2><div class="card glow"><div class="row c nw"><div style="flex:none">'+mascotHtml("happy",84)+'</div><div style="flex:3"><b>'+(cur?'Dziś: '+esc(cur.title):'Ukończyłeś wszystkie dostępne lekcje!')+'</b><div class="mut">'+done+' lekcji · '+(P.xp||0)+' XP kursu · 🔥 '+courseStreak(S.sid)+' dni</div><div class="mut">Tempo: '+({fast:"szybkie 🚀",slow:"spokojne 🐢"}[pr.pace]||"normalne")+(pr.goal?' · cel: '+esc(pr.goal):'')+'</div></div></div><button class="btn full" data-act="cchat" style="margin-top:12px">💬 Porozmawiaj z Puszkiem</button></div>'+'<div class="tiles" style="margin:14px 0"><div class="tile" data-act="mistakes"><span class="em">🔁</span><b>Powtórka błędów</b><span>'+((P.mistakes||[]).length?(P.mistakes||[]).length+' do powtórki':'brak błędów')+'</span></div><div class="tile" data-act="callStart"><span class="em">📞</span><b>Rozmowa telefoniczna</b><span>około minuty z Puszkiem</span></div><div class="tile" data-act="newsStart"><span class="em">📰</span><b>Prawdziwa wiadomość</b><span>czytanie artykułu dnia</span></div></div>'+tempoChips()+units+'<div class="mut" style="text-align:center;margin-top:18px">Puszek dokłada kolejne lekcje na bieżąco, dopasowując je do Twoich wyników.</div><button class="btn danger full" data-act="pathReset" style="margin-top:14px">Zacznij kurs od nowa</button>';
}
function sCChat(){
  const P=pathOf();if(!P)return'<div class="card mut">Najpierw rozpocznij kurs.</div>';
  const C=S.cc||(S.cc={msgs:[],busy:false}),sugg=["Za łatwo — przyspiesz","Za trudno — zwolnij","Wytłumacz mi ostatnią lekcję","Zadaj mi kilka pytań"];
  return'<div class="cbanner">🐓 KURS AI · rozmowa z Puszkiem</div><h2>Rozmowa z Puszkiem</h2>'+(C.msgs.length?'':'<div class="card"><div class="mut">Powiedz Puszkowi, jak Ci idzie. Może zmienić tempo, poziom i tematy kolejnych lekcji, wytłumaczyć zagadnienia albo przepytać Cię z poznanego materiału.</div><div class="chips" style="margin-top:10px">'+sugg.map(x=>'<button class="chip" data-act="ccsugg" data-id="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div></div>')+'<div class="chat">'+C.msgs.map(msgHtml).join("")+(C.busy?'<div class="msg model">…</div>':'')+'</div><div class="row nw"><textarea id="ccin" style="min-height:50px;height:50px;flex:4;margin:0" placeholder="Napisz do Puszka..."></textarea><button class="btn" data-act="ccsend" style="flex:none">Wyślij</button></div>';
}
async function onbSend(text){
  const O=S.onb;if(!text.trim()||O.busy||O.done)return;
  const lg=myLang();O.msgs.push({role:"user",text});O.busy=true;O.turns++;render(true);
  const sys="Jesteś Puszek, przyjazny kogut-asystent w kursie języka "+lg.g+" dla Polaka. Prowadzisz krótką rozmowę wstępną po polsku, aby dobrać kurs OD ZERA do tego ucznia. Zadawaj JEDNO pytanie naraz, krótko i ciepło. Ustal: cel nauki, czy uczeń zna jakieś słowa lub uczył się wcześniej, ile czasu może ćwiczyć. Jeśli uczeń nie zaczyna od zera, zadaj 3 krótkie pytania sprawdzające w języku "+lg.n+" (po jednym, od prostego do trudniejszego, np. przywitanie, liczby, proste zdanie) i oceń poziom. Po 4-7 odpowiedziach ucznia zakończ rozmowę: done=true, krótko podsumuj plan w reply i wypełnij profile (level: A0 = zupełne zero, A1, A2, B1 lub B2; goal; notes = krótki opis ucznia; pace: normal). Zwróć JSON: {\"reply\":\"wiadomość do ucznia\",\"done\":false,\"profile\":{\"level\":\"A0\",\"goal\":\"\",\"notes\":\"\",\"pace\":\"normal\"}}. Pole profile wypełniaj tylko gdy done=true.";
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
  const sys="Jesteś Puszek, kogut-asystent w kursie języka "+lg.g+" dla Polaka (kurs od zera, zupełnie osobny od innych trybów aplikacji). Profil ucznia: poziom "+(pr.level||"A0")+", cel: "+(pr.goal||"brak")+", uwagi: "+(pr.notes||"brak")+", tempo: "+(pr.pace||"normal")+". Poznane słowa: "+((P.learned||[]).slice(-40).join(", ")||"brak")+". Ostatnie wyniki: "+JSON.stringify((P.recent||[]).slice(-3))+". Bieżąca lekcja: "+(cur?cur.title:"brak")+". Rozmawiaj po polsku, prosto i ciepło, dużo tłumacz zagadnienia (z przykładami "+lg.adv+" i tłumaczeniem). Jeśli uczeń prosi o zmianę tempa/poziomu albo opisuje swoje potrzeby, zaktualizuj profile (pace: fast/normal/slow; level: A0-B2; goal; notes) — w przeciwnym razie zostaw profile puste. Zwróć JSON: {\"reply\":\"...\",\"profile\":{\"level\":\"\",\"pace\":\"\",\"goal\":\"\",\"notes\":\"\"}}.";
  try{
    const o=await aiCall(C.msgs.slice(-12).map(m=>({role:m.role,parts:[{text:m.text}]})),true,sys);
    C.msgs.push({role:"model",text:String(o.reply||"…")});
    const p=o.profile||{},upd={};
    if(["A0","A1","A2","B1","B2"].includes(p.level))upd["profile.level"]=p.level;
    if(["fast","normal","slow"].includes(p.pace))upd["profile.pace"]=p.pace;
    if(p.goal)upd["profile.goal"]=String(p.goal);
    if(p.notes)upd["profile.notes"]=String(p.notes);
    if(Object.keys(upd).length){await updateDoc(doc(db,"paths",P.id),upd);toast("Puszek dostosował Twoją ścieżkę 🐓")}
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
  const role=(un.roles&&un.roles[l])||"vocab",cfg=ROLE_CFG[role]||ROLE_CFG.vocab,test=role==="test";
  const recent=(P.recent||[]).slice(-3).map(r=>r.t+" ("+r.acc+"%"+(r.wrong&&r.wrong.length?", pomyłki: "+r.wrong.map(w=>w.o).join(", "):"")+")").join("; ");
  const learned=(P.learned||[]).slice(-45).join(", ");
  const pace=pr.pace==="fast"?"szybkie — uczeń radzi sobie świetnie, podnieś trudność":pr.pace==="slow"?"wolne — uczeń ma trudności, tłumacz prościej i więcej powtarzaj":"normalne";
  const early=(un.syl!=null&&un.syl<2)?"To najwcześniejsza część kursu: zakładaj, że uczeń nie zna NIC — wyjaśnij też podstawowe pojęcia (alfabet, wymowa, rodzajnik, osoba, czas) prostym językiem i na przykładach. ":"";
  const o=await ai("Jesteś doświadczonym lektorem "+lg.g+" i piszesz lekcję do kursu OD ZERA dla Polaka, ułożonego jak dobry podręcznik: program zgodny z poziomami CEFR i typowym układem podręczników do nauki "+lg.g+" (jednostka tematyczna + zagadnienie gramatyczne, 12 etapów jednostki z dużym utrwalaniem materiału jak w Duolingo). Poziom ucznia: "+(pr.level||"A0")+". Cel: "+(pr.goal||"ogólny")+". Uwagi o uczniu: "+(pr.notes||"brak")+". Tempo: "+pace+". Jednostka: \""+un.title+"\""+(un.grammar?" (zagadnienie gramatyczne: "+un.grammar+")":"")+". Etap "+(l+1)+" z "+un.lessons.length+": \""+title+"\". "+(ROLE_TXT[role]||"")+" "+early+"Ostatnie wyniki w kursie: "+(recent||"to początek kursu")+". Słowa już poznane w kursie (wykorzystuj je i powtarzaj): "+(learned||"brak")+". WAŻNE: opieraj się wyłącznie na materiale tego kursu, nie na piosenkach ani zadaniach spoza kursu. "+(test||role.includes("drill")||role==="mix"||role==="sentences"||role==="translate"||role==="listening"||role==="speaking"?"Nie wprowadzaj nowych słów — utrwalaj poznane. ":"Wprowadź maksymalnie 5-6 NOWYCH słów, resztę buduj z już poznanych. ")+"BARDZO OBFICIE tłumacz i wyjaśniaj, tak jakby uczeń nie znał niczego: każde słowo, każdy przykład i każde zdanie ma tłumaczenie na polski i wymowę zapisaną polskimi literami (pron). Liczba kart teach: "+cfg.tc+(cfg.tc>=3?" — (1) 'Nowe słowa' lub 'Powtórka' ze słowami i wymową; (2) 'Jak to działa' — wyjaśnienie zasady, gramatyki albo wymowy po polsku, 8-12 zdań, prosto, z porównaniem do polskiego i typowymi błędami Polaków, plus 3 przykłady; (3) 'W praktyce' — 4 przykładowe zdania lub mini-dialog z tłumaczeniem.":" — jedna karta 'Przypomnienie' z krótkim, ale konkretnym wyjaśnieniem po polsku (4-6 zdań), słowami i 3 przykładami.")+" Każdy przykład: t = zdanie w języku "+lg.n+", pl = tłumaczenie, pron = wymowa polskimi literami. Ćwiczenia: "+cfg.ex+", ułożone od łatwych do trudniejszych. Polecenia (prompt) po polsku, odpowiedzi (answer) w języku "+lg.n+"; w ćwiczeniach tiles dodaj 2-3 mylące słowa, w match 4 pary (a = słowo w "+lg.n+", b = polskie), w listen i speak answer = krótkie zdanie. Każde ćwiczenie ma: explanation = 2-3 zdania po polsku (dlaczego ta odpowiedź, jaka zasada, typowy błąd) oraz tr = pełne tłumaczenie poprawnej odpowiedzi na polski. Dodatkowo pole video: query = fraza do wyszukiwarki YouTube, która znajdzie krótki film edukacyjny dla uczących się języka "+lg.n+" na temat tego etapu (preferuj filmy z napisami), watch = 2-3 punkty po polsku, na co zwrócić uwagę podczas oglądania. Zwróć JSON: {\"teach\":[{\"title\":\"\",\"body\":\"\",\"examples\":[{\"t\":\"\",\"pl\":\"\",\"pron\":\"\"}],\"words\":[{\"w\":\"\",\"pl\":\"\",\"pron\":\"\"}]}],\"video\":{\"query\":\"\",\"watch\":[\"\"]},\"exercises\":[{\"type\":\"choice\",\"prompt\":\"\",\"answer\":\"\",\"options\":[\"\",\"\",\"\",\"\"],\"explanation\":\"\",\"tr\":\"\"},{\"type\":\"tiles\",\"prompt\":\"\",\"answer\":\"\",\"tiles\":[\"\"],\"explanation\":\"\",\"tr\":\"\"},{\"type\":\"type\",\"prompt\":\"\",\"answer\":\"\",\"alt\":[],\"explanation\":\"\",\"tr\":\"\"},{\"type\":\"match\",\"pairs\":[{\"a\":\"\",\"b\":\"\"}]},{\"type\":\"listen\",\"answer\":\"\",\"explanation\":\"\",\"tr\":\"\"},{\"type\":\"speak\",\"answer\":\"\",\"explanation\":\"\",\"tr\":\"\"}]}");
  const ex=(o.exercises||[]).map(cleanEx).filter(Boolean);
  if(ex.length<6)throw new Error("AI przygotowało za mało ćwiczeń. Spróbuj jeszcze raz.");
  const teach=(o.teach||[]).filter(c=>c&&c.title).map(c=>({title:String(c.title),body:String(c.body||""),examples:(c.examples||[]).filter(e=>e&&e.t).map(e=>({t:String(e.t),pl:String(e.pl||""),pron:String(e.pron||"")})).slice(0,8),words:(c.words||[]).filter(w=>w&&w.w).map(w=>({w:String(w.w),pl:String(w.pl||""),pron:String(w.pron||"")})).slice(0,8)})).slice(0,4);
  if(!teach.length)throw new Error("AI nie przygotowało wyjaśnień. Spróbuj jeszcze raz.");
  const words=teach.flatMap(c=>c.words),v=o.video||{};
  return{teach,video:{query:String(v.query||""),watch:(v.watch||[]).map(String).slice(0,3)},words:words.slice(0,8).map(w=>({w:w.w,pl:w.pl})),exercises:ex,createdAt:Date.now()};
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
    if(data.video&&data.video.query&&!data.video.tried){
      data.video.tried=true;
      try{if(ytKey()){const vids=await ytSearch(data.video.query,"&videoCaption=closedCaption&relevanceLanguage="+myCode());if(vids&&vids.length){data.video.id=vids[0].id;data.video.title=vids[0].title;data.video.channel=vids[0].channel}}}catch(e){data.video.tried=false}
      if(data.video.tried)updateDoc(ref,{video:data.video}).catch(()=>{});
    }
    const teach=(data.teach&&data.teach.length)?data.teach:[{title:P.units[u].lessons[l],body:data.tip||"",examples:[],words:(data.words||[]).map(w=>({w:w.w,pl:w.pl,pron:""}))}];
    S.les={phase:"teach",ci:0,u,l,title:P.units[u].lessons[l],teach,video:data.video||null,learn:teach.flatMap(c=>c.words.map(w=>w.w)),words:data.words||[],base:data.exercises,first:!isDone(P,u,l)};
    render(true);
  }catch(e){S.page="path";S.err=e.message;S.les=null;render(true)}
}
const teachHtml=c=>'<div class="card glow"><h2 style="margin-top:0">'+esc(c.title)+'</h2>'+(c.body?(c.tap?'<div style="font-size:17px;line-height:1.8">'+wordsHtml(c.body)+'</div><div class="row nw" style="margin-top:10px"><button class="btn sec sm" data-act="sayw" data-w="'+esc(c.body.slice(0,700))+'">🔊 Przeczytaj na głos</button><button class="btn sec sm" data-act="sayw" data-w="'+esc(c.body.slice(0,700))+'" data-slow="1">🐢</button></div><div class="mut" style="margin-top:6px">Dotknij słowa, żeby zobaczyć tłumaczenie.</div>':'<div style="font-size:16px;line-height:1.65;white-space:pre-line">'+esc(c.body)+'</div>'):'')+(c.link?'<div style="margin-top:10px"><a style="color:var(--b)" target="_blank" rel="noopener" href="'+esc(c.link.url)+'">'+esc(c.link.label)+'</a></div>':'')+(c.examples&&c.examples.length?'<div style="margin-top:12px">'+c.examples.map(e=>'<div class="fb correct row c nw"><div style="flex:3"><div style="font-size:17px;line-height:1.6">'+wordsHtml(e.t)+'</div><div class="mut">'+esc(e.pl)+(e.pron?' · 🗣️ '+esc(e.pron):'')+'</div></div><button class="btn sec sm" data-act="sayw" data-w="'+esc(e.t)+'" style="flex:none">🔊</button></div>').join("")+'</div>':'')+(c.words&&c.words.length?'<table style="margin-top:10px">'+c.words.map(w=>'<tr><td><b class="w" data-act="wordp" data-w="'+esc(w.w)+'">'+esc(w.w)+'</b></td><td>'+esc(w.pl)+'</td><td class="mut">'+esc(w.pron||"")+'</td><td style="text-align:right"><button class="btn sec sm" data-act="sayw" data-w="'+esc(w.w)+'">🔊</button></td></tr>').join("")+'</table><div class="mut" style="margin-top:6px">Dotknij słowa, żeby zobaczyć szczegóły wymowy.</div>':'')+'</div>';
function startLesson(){
  const L=S.les;L.queue=L.base.map(e=>({...e}));L.i=0;L.hearts=5;L.mistakes=0;L.total=L.queue.length;L.doneCount=0;L.log=[];L.t0=Date.now();L.phase="run";L.checked=false;L.res=null;L.st=newSt(L.queue[0]);render(true);
}
function evalEx(ex,st,val){
  const accept=[ex.answer,...(ex.alt||[])].map(norm);
  const ans=ex.type==="choice"?ex.options[st.pick]:ex.type==="tiles"?st.built.map(i=>ex.tiles[i]).join(" "):val;
  const n=norm(ans),strip=s=>norm(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  if(accept.includes(n))return{ok:true,given:ans};
  if(accept.map(strip).includes(strip(ans)))return{ok:true,given:ans,note:"Uwaga na znaki diakrytyczne: "+ex.answer};
  if((ex.type==="type"||ex.type==="listen")&&accept.some(a=>a.length>5&&lev(a,n)===1))return{ok:true,given:ans,note:"Prawie! Poprawnie: "+ex.answer};
  return{ok:false,given:ans};
}
function lesWrong(ex){
  const L=S.les;L.hearts--;L.mistakes++;noteWrong(ex);
  if(!ex.retry){L.queue.push({...ex,retry:true,id:ex.id+"r"});L.total++}
}
function lessonView(){
  const L=S.les;
  const head=pct=>'<div class="lh"><button class="btn sec sm" data-act="lesClose">✕</button><div class="lbar"><i style="width:'+pct+'%"></i></div><button class="btn sec sm" data-act="lesTeach">📖</button><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button><div class="hearts">❤️ '+(L.hearts==null?5:L.hearts)+'</div></div>';
  if(L.phase==="loading")return'<div class="lw" style="text-align:center;padding-top:80px">'+mascotHtml("talk",120)+'<h3>Puszek przygotowuje lekcję…</h3><div class="mut">'+esc(L.title)+'</div></div>';
  if(L.phase==="teach"){const c=L.teach[L.ci],last=L.ci>=L.teach.length-1;return'<div class="lw"><div class="lh"><button class="btn sec sm" data-act="lesClose">✕</button><div class="lbar"><i style="width:'+Math.round(100*(L.ci+1)/(L.teach.length+1))+'%"></i></div><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button></div><div class="row c nw" style="margin-bottom:10px"><div style="flex:none">'+mascotHtml("talk",64)+'</div><div class="mut">'+esc(L.title)+' · nauka '+(L.ci+1)+'/'+L.teach.length+'</div></div>'+teachHtml(c)+'</div><div class="lbot"><div class="row nw">'+(L.ci>0?'<button class="btn sec" data-act="teachPrev" style="flex:none">←</button>':'')+'<button class="btn" data-act="teachNext">'+(last?"Zaczynamy ćwiczenia!":"Dalej →")+'</button></div></div>'}
  if(L.phase==="video")return videoView();
  if(L.phase==="win"){
    const acc=Math.round(100*(L.log.filter(x=>x.status==="correct").length)/Math.max(1,L.log.length));
    return'<div class="lw" style="text-align:center;padding-top:20px">'+mascotHtml("happy",130)+'<h1>Lekcja ukończona!</h1><div class="big-stars">'+[0,1,2].map(i=>'<span style="animation-delay:'+(i*.2)+'s">'+(i<L.stars?"★":"☆")+'</span>').join("")+'</div><div class="stats" style="margin-top:20px"><div class="stat"><b>+'+L.xp+'</b><span>XP</span></div><div class="stat"><b>'+acc+'%</b><span>trafność</span></div><div class="stat"><b>'+mmss(L.secs)+'</b><span>czas</span></div></div><div class="mut">'+esc(L.msg||"")+'</div></div><div class="lbot ok"><button class="btn full" data-act="lesDone">Kontynuuj</button><button class="chip" data-act="lesVocab" style="margin-top:10px">＋ Dodaj słówka z lekcji do fiszek</button></div>';
  }
  if(L.phase==="fail")return'<div class="lw" style="text-align:center;padding-top:50px">'+mascotHtml("sad",130)+'<h1>Zabrakło serduszek</h1><div class="mut">Nic się nie stało — spróbuj jeszcze raz. Ćwiczenia zostają te same, więc będzie łatwiej!</div></div><div class="lbot"><button class="btn full" data-act="lesRetry">Spróbuj ponownie</button><button class="btn sec full" data-act="lesDone" style="margin-top:8px">Wróć do ścieżki</button></div>';
  const ex=L.queue[L.i],st=L.st,chk=L.checked,rs=L.res||{};
  let body="";
  if(ex.type==="choice"){
    body='<div class="big" style="font-size:22px;margin-bottom:18px">'+esc(ex.prompt)+'</div>'+ex.options.map((o,i)=>'<button class="opt '+(st.pick===i?"sel ":"")+(chk&&i===ex.ci?"good ":"")+(chk&&st.pick===i&&!rs.ok?"badx":"")+'" data-act="lesPick" data-id="'+i+'" '+(chk?"disabled":"")+'>'+esc(o)+'</button>').join("");
  }else if(ex.type==="tiles"){
    const bank=ex.tiles.map((t,i)=>({t,i})).filter(x=>!st.built.includes(x.i));
    body='<div class="big" style="font-size:22px;margin-bottom:18px">'+esc(ex.prompt)+'</div><div class="tarea">'+st.built.map((i,p)=>'<button class="tk" data-act="lesUntile" data-id="'+p+'" '+(chk?"disabled":"")+'>'+esc(ex.tiles[i])+'</button>').join("")+'</div><div class="tarea" style="border:0">'+bank.map(x=>'<button class="tk" data-act="lesTile" data-id="'+x.i+'" '+(chk?"disabled":"")+'>'+esc(x.t)+'</button>').join("")+'</div>';
  }else if(ex.type==="type"||ex.type==="listen"){
    const lis=ex.type==="listen";
    body=(lis?'<div style="text-align:center;margin-bottom:16px">'+mascotHtml("talk",90)+'<div class="row" style="margin-top:8px"><button class="btn" data-act="speak" data-id="0">🔊 Posłuchaj</button><button class="btn sec" data-act="speak" data-id="1">🐢 Wolniej</button></div><div class="mut" style="margin-top:12px">Wpisz to, co słyszysz</div></div>':'<div class="big" style="font-size:22px;margin-bottom:18px">'+esc(ex.prompt)+'</div>')+'<textarea id="lin" '+(chk?"disabled":"")+' style="min-height:90px;font-size:18px" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Wpisz odpowiedź...">'+esc(chk?st.val:"")+'</textarea>';
  }else if(ex.type==="speak"){
    body='<div class="big" style="font-size:22px;margin-bottom:12px">Powiedz na głos:</div><div class="card glow" style="font-size:22px;line-height:1.7">'+wordsHtml(ex.answer)+'</div><div class="row nw" style="margin:12px 0"><button class="btn sec" data-act="speak" data-id="0">🔊 Posłuchaj wzoru</button><button class="btn sec" data-act="speak" data-id="1">🐢 Wolniej</button></div><div class="mut">Dotknij słowa, żeby zobaczyć, jak je wymówić.</div>'+(st.sp?speechResultHtml(st.sp):'');
  }else if(ex.type==="match"){
    body='<div class="big" style="font-size:22px;margin-bottom:14px">Dopasuj pary</div><div class="row nw" style="align-items:flex-start"><div style="flex:1">'+ex.pairs.map((p,i)=>'<button class="opt '+(st.matched.includes(i)?"good ":"")+(st.selL===i?"sel":"")+'" data-act="lesL" data-id="'+i+'" '+(st.matched.includes(i)?"disabled":"")+'>'+esc(p.a)+'</button>').join("")+'</div><div style="flex:1">'+st.right.map(j=>'<button class="opt '+(st.matched.includes(j)?"good":"")+'" data-act="lesR" data-id="'+j+'" '+(st.matched.includes(j)?"disabled":"")+'>'+esc(ex.pairs[j].b)+'</button>').join("")+'</div></div>';
  }
  const voiced=["tiles","type","listen","speak"].includes(ex.type)&&ex.answer;
  let bar;
  if(chk){
    bar='<div class="lbot '+(rs.ok?"ok":"no")+'"><div class="row c nw"><div style="flex:none">'+rooster(rs.ok?"happy":"sad",54)+'</div><div style="flex:3"><div style="font-weight:800;font-size:18px">'+(rs.ok?"Świetnie!":"Poprawna odpowiedź:")+'</div><div>'+(rs.ok?esc(rs.note||""):'<b>'+esc(ex.answer||"")+'</b>')+'</div></div></div>'+(voiced?'<div style="margin:8px 0;line-height:1.9"><button class="chip" data-act="speak" data-id="0">🔊</button> <button class="chip" data-act="speak" data-id="1">🐢</button> '+wordsHtml(ex.answer)+'</div>':'')+(ex.tr?'<div style="margin-bottom:6px">🇵🇱 <b>'+esc(ex.tr)+'</b></div>':'')+(ex.explanation?'<div class="mut" style="margin-bottom:8px">💡 '+esc(ex.explanation)+'</div>':'')+'<div class="row nw" style="margin-top:6px"><button class="btn sec" data-act="lesAsk" style="flex:none">🐓 Wyjaśnij</button><button class="btn" data-act="lesNext">Dalej</button></div></div>';
  }else if(ex.type==="match")bar="";
  else if(ex.type==="speak")bar='<div class="lbot">'+micBtn("les",0,true)+'<div style="text-align:center;margin-top:8px"><button class="chip" data-act="lesSkip">Nie mogę teraz mówić</button></div></div>';
  else{
    const can=ex.type==="choice"?st.pick>=0:ex.type==="tiles"?st.built.length>0:true;
    bar='<div class="lbot"><button class="btn full" data-act="lesCheck" '+(can?"":"disabled")+'>Sprawdź</button>'+(ex.type==="listen"?'<div style="text-align:center;margin-top:8px"><button class="chip" data-act="lesSkip">Nie mogę teraz słuchać</button></div>':'')+'</div>';
  }
  return'<div class="lw">'+head(Math.round(100*L.doneCount/Math.max(1,L.total)))+body+'</div>'+bar;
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
  L.checked=true;L.res=r;L.log.push({id:ex.id,answer:ex.answer||"",given:r.given||"",status:r.ok?"correct":"wrong"});
  if(r.ok)L.doneCount++;else lesWrong(ex);
  sfx(r.ok?"ok":"bad");
  render(true);
}

async function finishLesson(){
  if(S.les.side)return finishSide();
  const L=S.les,P=pathOf();
  const stars=L.mistakes===0?3:L.mistakes<=2?2:1,secs=Math.round((Date.now()-L.t0)/1000),xp=L.first?10+5*stars:5;
  L.stars=stars;L.xp=xp;L.secs=secs;L.msg=L.mistakes===0?"Bezbłędnie! 👏":"Dobra robota! Ćwicz dalej, a będzie jeszcze lepiej.";L.phase="win";sfx("win");[0,1,2].forEach(i=>{if(i<stars)setTimeout(()=>sfx("star",i),500+i*200)});render(true);
  const prev=(P.prog&&P.prog[L.u+"_"+L.l])||{};
  const ok=L.log.filter(x=>x.status==="correct").length,n=L.log.length,acc=Math.round(100*ok/Math.max(1,n));
  const wrong=L.log.filter(x=>x.status==="wrong").slice(0,6).map(x=>({o:String(x.answer||"").slice(0,60),u:String(x.given||"").slice(0,60)}));
  const recent=[...(P.recent||[]),{t:L.title,acc,wrong}].slice(-5);
  const last=recent.slice(-3),avg=last.reduce((s,r)=>s+r.acc,0)/last.length;
  const pace=recent.length>=2?(avg>=90?"fast":avg<=60?"slow":"normal"):((P.profile&&P.profile.pace)||"normal");
  const learned=[...new Set([...(P.learned||[]),...(L.learn||[])])].slice(-80);
  try{
    await updateDoc(doc(db,"paths",P.id),{["prog."+L.u+"_"+L.l]:{done:true,stars:Math.max(prev.stars||0,stars),at:Date.now()},xp:increment(xp),recent,learned,"profile.pace":pace,mistakes:(()=>{const m=new Map();[...(P.mistakes||[]),...(L.wrongEx||[])].forEach(e=>m.set(mkey(e),e));return [...m.values()].slice(-40)})()});
    await addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"path",taskId:"adhoc:path",title:"Kurs: "+L.title,lang:myCode(),difficulty:3,seconds:secs,hints:0,results:L.log.map(r=>({...r,explanation:"",category:""})),errors:L.log.length-ok,total:n,score:ok*10,maxScore:n*10,stars:stars+2>5?5:stars+2,mega:false,tips:"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()});
    const remaining=nodesOf(P).filter(x=>!isDone(P,x.u,x.l)&&!(x.u===L.u&&x.l===L.l)).length;
    if(remaining<=2){toast("Puszek układa kolejne lekcje… 🐓");await extendPath({...P,recent,learned,profile:{...(P.profile||{}),pace},prog:{...(P.prog||{}),[L.u+"_"+L.l]:{done:true}}})}
  }catch(e){S.err=e.message}
}
function asstSheet(busy){
  const M=S.tmp.asst||[];
  sheet('<div class="row c nw"><div style="flex:none">'+rooster(busy?"talk":"happy",56)+'</div><h3 style="margin:0">Puszek — asystent</h3></div><div class="chat">'+M.map(m=>'<div class="msg '+m.role+'">'+esc(m.text)+'</div>').join("")+(busy?'<div class="msg model">…</div>':'')+'</div><textarea id="ain" style="min-height:60px" placeholder="Zadaj pytanie asystentowi..."></textarea><button class="btn full" data-act="asstSend">Zapytaj</button>');
  if(!busy)setTimeout(()=>{const a=$("#ain");if(a)a.focus()},50);
}
async function askAsst(q){
  const L=S.les,ex=L.queue[L.i];
  S.tmp.asst=S.tmp.asst||[];S.tmp.asst.push({role:"user",text:q});asstSheet(true);
  const P=pathOf(),pr=(P&&P.profile)||{};
  const sys="Jesteś Puszek, przyjazny kogut-asystent w kursie języka "+myLang().g+" (kurs od zera, w stylu Duolingo). Uczeń: poziom "+(pr.level||"A0")+". Odpowiadaj po polsku, krótko i zrozumiale, z przykładami "+myLang().adv+" i tłumaczeniem; chętnie tłumacz zagadnienia gramatyczne i wymowę. Kontekst bieżącego ćwiczenia: typ "+ex.type+", polecenie: \""+(ex.prompt||"")+"\", poprawna odpowiedź: \""+(ex.answer||"")+"\", odpowiedź ucznia: \""+((L.res&&L.res.given)||"")+"\".";
  try{const r=await aiCall(S.tmp.asst.map(m=>({role:m.role,parts:[{text:m.text}]})),false,sys);S.tmp.asst.push({role:"model",text:r.trim()})}
  catch(e){S.tmp.asst.push({role:"model",text:"⚠️ "+e.message})}
  asstSheet(false);
}
