
const TOP=["Alfabet, wymowa i powitania","Przedstawianie się, kraje i narodowości","Liczby, wiek i numer telefonu","Rodzina i opis osób","Jedzenie i picie, zamawianie","Dom i mieszkanie","Dzień, godziny i rutyna","Zakupy, ubrania i ceny","Miasto i kierunki","Czas wolny i hobby","Pogoda i pory roku","Opowiadanie o przeszłości","Plany i przyszłość","Podróże i doświadczenia"];
const GR={
en:["to be: I am / you are; wymowa i pisownia","to be w pytaniach i przeczeniach; zaimki osobowe","have got; how old…?; liczby","przymiotniki dzierżawcze, 's, przymiotniki","Present Simple; a/an, some/any","there is / there are; przyimki miejsca","Present Simple (he/she/it); przysłówki częstotliwości","this/that; how much; can/can't","tryb rozkazujący; przyimki ruchu","like + -ing; Present Continuous","Present Continuous vs Simple; stopniowanie przymiotników","Past Simple (regularne i nieregularne)","going to; will","Present Perfect – podstawy"],
es:["ser: yo soy / tú eres; alfabet i wymowa","ser i llamarse; zaimki osobowe; pytania","tener; liczby; ¿cuántos años tienes?","rodzaj i liczba, przymiotniki, zaimki dzierżawcze","czasowniki regularne -ar/-er/-ir w teraźniejszym; rodzajniki","hay / estar; przyimki miejsca","czasowniki zwrotne; ir, hacer; godziny","wskazujące (este/ese); gustar; ceny","tryb rozkazujący; przyimki kierunku (a, en, de)","estar + gerundio; gustar + bezokolicznik","comparativos; muy/mucho; pory roku","pretérito perfecto i pretérito indefinido","ir a + bezokolicznik; futuro simple","pretérito imperfecto – podstawy"],
de:["sein: ich bin, du bist; alfabet i wymowa (ä, ö, ü, ß)","sein, heißen, kommen aus; zaimki osobowe; szyk zdania","haben; liczby; pytania z W-","rodzajniki (der/die/das), liczba mnoga, zaimki dzierżawcze","czasowniki regularne w teraźniejszym; biernik (den/einen)","es gibt; przyimki miejsca (podstawy)","czasowniki rozdzielnie złożone; godziny","przeczenie nicht/kein; können/möchten; ceny","tryb rozkazujący; przyimki kierunku (nach, zu, in)","czasowniki modalne (müssen, wollen, können); mögen","stopniowanie przymiotników; pory roku","Perfekt (haben/sein + Partizip II)","werden + bezokolicznik; Futur I","Präteritum – podstawy (war, hatte)"],
fr:["être: je suis, tu es; alfabet, akcenty i wymowa","être, s'appeler; zaimki osobowe; pytania","avoir; liczby; quel âge as-tu ?","rodzaj i liczba, przymiotniki, dzierżawcze (mon, ma, mes)","czasowniki -er w teraźniejszym; rodzajniki, partitif","il y a; przyimki miejsca","czasowniki zwrotne; aller, faire; godziny","przymiotniki wskazujące (ce, cette); combien; ne…pas","impératif; przyimki (à, au, en, dans)","aimer + bezokolicznik; futur proche","stopniowanie (plus/moins); pory roku","passé composé (avoir/être)","futur simple; futur proche","imparfait – podstawy"],
it:["essere: io sono, tu sei; alfabet i wymowa (c, g, gli)","essere, chiamarsi; zaimki osobowe; pytania","avere; liczby; quanti anni hai?","rodzaj i liczba, przymiotniki, dzierżawcze","czasowniki -are/-ere/-ire w teraźniejszym; rodzajniki","c'è / ci sono; przyimki miejsca","czasowniki zwrotne; andare, fare; godziny","questo/quello; costare; piacere","imperativo; przyimki złożone (nel, sul, alla)","piacere + bezokolicznik; stare + gerundio","stopniowanie przymiotników; pory roku","passato prossimo (avere/essere)","futuro semplice; stare per","imperfetto – podstawy"],
pt:["ser: eu sou, tu és; alfabet i wymowa (samogłoski nosowe)","ser, chamar-se; zaimki osobowe; pytania","ter; liczby; quantos anos tens?","rodzaj i liczba, przymiotniki, dzierżawcze","czasowniki -ar/-er/-ir w teraźniejszym; rodzajniki","há / estar; przyimki miejsca","czasowniki zwrotne; ir, fazer; godziny","demonstrativos (este/esse); gostar de; ceny","imperativo; przyimki kierunku (a, para, em)","gostar de + bezokolicznik; estar a + bezokolicznik","comparativos; pory roku","pretérito perfeito","ir + bezokolicznik; futuro simples","pretérito imperfeito – podstawy"]};
const START={A0:0,A1:3,A2:8,B1:12,B2:13};
const ROLES=["vocab","vocabdrill","grammar","grammardrill","vocab2","sentences","listening","dialog","speaking","mix","translate","test"];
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
function sylUnit(code,i){const g=(GR[code]||GR.en)[i];return{title:TOP[i],desc:"Gramatyka: "+g,grammar:g,syl:i,roles:ROLES,lessons:["Nowe słowa: "+TOP[i],"Utrwalamy słowa","Gramatyka: "+g.split(";")[0],"Ćwiczymy gramatykę","Kolejne słowa: "+TOP[i],"Składamy zdania","Słuchanie","Dialog w praktyce","Mówimy i wymawiamy","Powtórka mieszana","Tłumaczymy zdania","Test jednostki"]}}
const syllabusUnits=(code,from,n)=>{const a=[];for(let i=from;i<Math.min(TOP.length,from+n);i++)a.push(sylUnit(code,i));return a};
async function upgradeUnits(P){
  if(P.v>=2||S.tmp.upg)return;S.tmp.upg=true;
  const code=P.lang||myCode();
  const units=(P.units||[]).map((u,ui)=>{
    if(u.syl==null||(u.roles||[]).length>=12)return u;
    if(Object.keys(P.prog||{}).some(k=>k.startsWith(ui+"_")))return u;
    return sylUnit(code,u.syl);
  });
  try{await updateDoc(doc(db,"paths",P.id),{units,v:2})}catch(e){}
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
  const stars=L.mistakes===0?3:L.mistakes<=2?2:1,secs=Math.round((Date.now()-L.t0)/1000),xp=L.side==="review"?6+3*stars:12+4*stars;
  L.stars=stars;L.xp=xp;L.secs=secs;L.msg=L.side==="review"?(L.mistakes===0?"Wszystkie dawne błędy opanowane! 👏":"Trudniejsze pytania wrócą do Ciebie przy kolejnej powtórce."):"Czytasz prawdziwe wiadomości — świetnie!";
  L.phase="win";sfx("win");[0,1,2].forEach(i=>{if(i<stars)setTimeout(()=>sfx("star",i),500+i*200)});render(true);
  const ok=L.log.filter(x=>x.status==="correct").length,n=L.log.length,upd={xp:increment(xp)};
  if(L.side==="review"){const ran=new Set(L.base.map(mkey)),wk=new Set((L.wrongEx||[]).map(mkey));upd.mistakes=(P.mistakes||[]).filter(m=>!ran.has(mkey(m))||wk.has(mkey(m)))}
  if(L.side==="news")upd.learned=[...new Set([...(P.learned||[]),...(L.learn||[])])].slice(-80);
  try{
    await updateDoc(doc(db,"paths",P.id),upd);
    await addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"path",taskId:"adhoc:path",title:"Kurs: "+(L.side==="review"?"Powtórka błędów":L.title),lang:myCode(),difficulty:3,seconds:secs,hints:0,results:L.log.map(r=>({...r,explanation:"",category:""})),errors:L.log.length-ok,total:n,score:ok*10,maxScore:n*10,stars:stars+2>5?5:stars+2,mega:false,tips:"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()});
  }catch(e){S.err=e.message}
}

async function fetchNews(code){
  const base="https://"+code+".wikinews.org/w/api.php",q=p=>fetch(base+"?"+p+"&format=json&origin=*").then(r=>r.json());
  const rc=await q("action=query&list=recentchanges&rctype=new&rcnamespace=0&rclimit=40");
  const titles=[...new Set(((rc.query||{}).recentchanges||[]).map(x=>x.title))];
  for(const t of shuffle(titles).slice(0,8)){
    const r=await q("action=query&prop=extracts|info&inprop=url&explaintext=1&exsectionformat=plain&titles="+encodeURIComponent(t));
    const pg=Object.values((r.query||{}).pages||{})[0],txt=((pg&&pg.extract)||"").trim();
    if(txt.length>500)return{title:pg.title,text:txt.slice(0,3000),url:pg.fullurl||("https://"+code+".wikinews.org/wiki/"+encodeURIComponent(t))};
  }
  throw new Error("Nie znaleziono teraz odpowiedniej wiadomości w Wikinews. Spróbuj później.");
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
      const o=await ai("Poniżej prawdziwy artykuł z Wikinews w języku "+lg.n+". Przygotuj lekcję czytania dla Polaka uczącego się od zera (poziom "+lv+"). 1) adapted: te same fakty przepisane prostszymi słowami i krótkimi zdaniami w języku "+lg.n+" ("+len+" słów). 2) glossary: 5-8 ważnych słów (w, pl, pron = wymowa polskimi literami). 3) summary_pl: 2-3 zdania streszczenia po polsku. 4) exercises: 8 ćwiczeń rozumienia: 4x choice (pytania o fakty z tekstu; prompt po polsku), 2x tiles (zdania z adapted; prompt po polsku), 1x listen (zdanie z adapted), 1x speak (zdanie z adapted). Każde z krótkim explanation po polsku. Zwróć JSON: {\"title\":\"\",\"adapted\":\"\",\"glossary\":[{\"w\":\"\",\"pl\":\"\",\"pron\":\"\"}],\"summary_pl\":\"\",\"exercises\":[{\"type\":\"choice\",\"prompt\":\"\",\"answer\":\"\",\"options\":[\"\",\"\",\"\"],\"explanation\":\"\"},{\"type\":\"tiles\",\"prompt\":\"\",\"answer\":\"\",\"tiles\":[\"\"],\"explanation\":\"\"},{\"type\":\"listen\",\"answer\":\"\"},{\"type\":\"speak\",\"answer\":\"\"}]}\n\nTytuł: "+art.title+"\nTekst:\n"+art.text);
      const ex=(o.exercises||[]).map(cleanEx).filter(Boolean);
      if(ex.length<4||!o.adapted)throw new Error("AI nie przygotowało lekcji z artykułu. Spróbuj ponownie.");
      data={teach:[{title:"📰 "+String(o.title||art.title),body:String(o.adapted),tap:true,link:{url:art.url,label:"Oryginał: Wikinews (licencja CC BY)"},examples:[],words:[]},{title:"Słowa i streszczenie",body:String(o.summary_pl||""),examples:[],words:(o.glossary||[]).filter(w=>w&&w.w).map(w=>({w:String(w.w),pl:String(w.pl||""),pron:String(w.pron||"")})).slice(0,8)}],exercises:ex,createdAt:Date.now()};
      await setDoc(ref,data);
    }
    S.les={phase:"teach",ci:0,side:"news",title:data.teach[0].title,teach:data.teach,learn:data.teach.flatMap(c=>c.words.map(w=>w.w)),words:[],base:data.exercises,first:false};render(true);
  }catch(e){S.page="path";S.err=e.message;S.les=null;render(true)}
}

const ytKey=()=>localStorage.getItem("ytkey")||S.config.ytKey||"";
async function ytSearch(q,extra){
  const k=ytKey();if(!k)return null;
  const r=await fetch("https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&safeSearch=strict&maxResults=3&q="+encodeURIComponent(q)+(extra||"")+"&key="+encodeURIComponent(k));
  const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||"Błąd YouTube API");
  return(j.items||[]).filter(i=>i.id&&i.id.videoId).map(i=>({id:i.id.videoId,title:i.snippet.title,channel:i.snippet.channelTitle}));
}
async function startLessonVideo(){
  const L=S.les;stopPlay();await loadYT();
  if(S.page!=="lesson"||S.les!==L||L.phase!=="video")return;
  player=new YT.Player("lyt",{videoId:L.video.id,playerVars:{playsinline:1,rel:0,cc_load_policy:1,cc_lang_pref:"pl",hl:"pl"}});
}
function videoView(){
  const L=S.les,v=L.video||{};
  return'<div class="lw"><div class="lh"><button class="btn sec sm" data-act="lesClose">✕</button><div class="lbar"><i style="width:'+Math.round(100*L.teach.length/(L.teach.length+1))+'%"></i></div><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button></div><h2>🎬 Film do tej lekcji</h2>'+(v.id?'<div class="player"><div id="lyt"></div></div><div class="mut" style="margin-bottom:10px">'+esc(v.title||"")+' · '+esc(v.channel||"")+'</div>':'<div class="card"><div class="mut">'+(ytKey()?'Nie znalazłem pasującego filmu z napisami.':'Dodaj klucz YouTube Data API w Ustawieniach nauczyciela, a Puszek sam osadzi tu film.')+'</div>'+(v.query?'<a class="btn full" style="display:block;text-align:center;text-decoration:none;margin-top:10px" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+encodeURIComponent(v.query)+'">🔎 Szukaj na YouTube: '+esc(v.query)+'</a>':'')+'</div>')+((v.watch&&v.watch.length)?'<div class="card"><b>Na co zwrócić uwagę:</b>'+v.watch.map(w=>'<div class="mut">• '+esc(w)+'</div>').join("")+'</div>':'')+(v.id?'<div class="mut">Napisy po polsku: w odtwarzaczu kliknij ⚙ → Napisy → Tłumacz automatycznie (działa, jeśli film ma napisy).</div>':'')+'</div><div class="lbot"><button class="btn full" data-act="videoDone">Przejdź do ćwiczeń</button></div>';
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
    const o=await ai("Jesteś przyjaznym kogucikiem o imieniu "+nm+" i dzwonisz do ucznia — rozmawiaj jak zwykły rozmówca przez telefon (możesz mieć odrobinę humoru, ale nie udawaj koguta). To krótka (około minutowa) rozmowa telefoniczna w języku "+lg.n+" z uczniem na poziomie "+(pr.level||"A0")+". Uczeń ostatnio uczył się tematów: "+done.slice(-4).map(n=>n.title).join(", ")+". Zna słowa: "+((P.learned||[]).slice(-30).join(", ")||"podstawowe")+". Wymyśl realistyczny, prosty scenariusz (np. rezerwacja stolika, znajomy pyta o plany, rozmowa w sklepie) używający tylko poznanych słów i bardzo prostych zdań. Zwróć JSON: {\"scenario\":\"po polsku, jedno zdanie o kontekście dla ucznia\",\"first\":\"pierwsza kwestia rozmówcy w języku "+lg.n+" (1-2 krótkie zdania)\",\"first_pl\":\"tłumaczenie\"}");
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
  const txt="Prowadzisz krótką rozmowę telefoniczną w języku "+lg.n+" jako "+C.caller+". Scenariusz: "+C.scenario+". Dotychczasowa rozmowa:\n"+hist+"\n\nUczeń właśnie odpowiedział ("+(inp.audio?"nagranie audio":"tekst: "+inp.text)+"). Oceń jego odpowiedź i poprowadź rozmowę dalej. Pola: heard = transkrypcja odpowiedzi ucznia; fits = czy odpowiedź sensownie reaguje na ostatnią kwestię rozmówcy; score 0-100 = poprawność, zrozumienie i wymowa; fix = jeśli są błędy: poprawna wersja zdania i krótkie wyjaśnienie po polsku, inaczej pusty tekst; reply = kolejna kwestia rozmówcy w języku "+lg.n+" (krótka, prosta; jeśli uczeń nie zrozumiał, powtórz prościej); reply_pl = tłumaczenie; end = true gdy to ostatnia tura (to tura "+C.turn+" z maksymalnie 5, upłynęło "+elapsed+" s z około 60) — wtedy reply to pożegnanie; summary (tylko gdy end=true) = {\"understanding\":0-100,\"strengths\":\"po polsku\",\"improve\":\"po polsku\"}. Zwróć JSON: {\"heard\":\"\",\"fits\":true,\"score\":0,\"fix\":\"\",\"reply\":\"\",\"reply_pl\":\"\",\"end\":false,\"summary\":{}}";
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
  C.avg=avg;C.secs=secs;const xp=8+Math.round(avg/10);C.xp=xp;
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
    return'<div class="lw" style="text-align:center">'+mascotHtml("happy",100)+'<h1>Koniec rozmowy</h1><div class="stats"><div class="stat"><b>'+(S2.understanding!=null?Math.round(S2.understanding):"—")+'%</b><span>rozumienie</span></div><div class="stat"><b>'+(C.avg!=null?C.avg:0)+'%</b><span>poprawność</span></div><div class="stat"><b>+'+(C.xp||0)+'</b><span>XP kursu</span></div></div>'+(S2.strengths?'<div class="fb correct" style="text-align:left"><b>Dobrze:</b> '+esc(S2.strengths)+'</div>':'')+(S2.improve?'<div class="fb typo" style="text-align:left"><b>Popracuj nad:</b> '+esc(S2.improve)+'</div>':'')+'<div class="chat" style="text-align:left;margin-top:14px">'+C.msgs.map(m=>m.role==="ai"?'<div class="msg model">'+esc(m.text)+'<div class="mut">'+esc(m.pl||"")+'</div></div>':'<div class="msg user">'+esc(m.text)+(m.fix?'<div class="mut" style="color:#fde68a">'+esc(m.fix)+'</div>':'')+'</div>').join("")+'</div></div><div class="lbot ok"><div class="row nw"><button class="btn sec" data-act="callAgain">📞 Jeszcze raz</button><button class="btn" data-act="callBack">Wróć do kursu</button></div></div>';
  }
  const last=[...C.msgs].reverse().find(m=>m.role==="ai"),prevMe=[...C.msgs].reverse().find(m=>m.role==="me");
  const busy=C.phase==="eval";
  return'<div class="lw"><div class="row c nw" style="margin-bottom:14px"><div style="flex:3"><b>📞 '+esc(C.caller)+'</b><div class="mut">'+esc(C.scenario)+'</div></div><div class="timer" style="flex:none">⏱ <span id="ct">'+mmss(Math.floor((Date.now()-C.t0)/1000))+'</span></div></div><div class="card glow" style="text-align:center">'+mascotHtml(busy?"normal":"talk",90)+(C.subs&&last?'<div style="font-size:19px;line-height:1.6;margin-top:10px">'+wordsHtml(last.text)+'</div><div class="mut">'+esc(last.pl||"")+'</div>':'<div class="mut" style="margin-top:10px">🎧 Słuchaj uważnie i odpowiedz. Napisy możesz włączyć, jeśli się zgubisz.</div>')+'<div class="row nw" style="margin-top:12px"><button class="btn sec sm" data-act="callReplay">🔊 Powtórz</button><button class="btn sec sm" data-act="callReplay" data-id="1">🐢 Wolniej</button><button class="btn sec sm" data-act="callSubs">'+(C.subs?"🙈 Ukryj napisy":"📝 Napisy")+'</button></div></div>'+(prevMe?'<div class="mut" style="text-align:center">Twoja ostatnia odpowiedź: „'+esc(prevMe.text)+'” · '+prevMe.score+'%'+(prevMe.fix?'<br><span style="color:#fde68a">'+esc(prevMe.fix)+'</span>':'')+'</div>':'')+'</div><div class="lbot">'+(busy?'<button class="btn full" disabled>Rozmówca odpowiada…</button>':(C.typed?'<div class="row nw"><textarea id="ctext" style="min-height:48px;height:48px;flex:4;margin:0" autocapitalize="off" placeholder="Wpisz odpowiedź..."></textarea><button class="btn" data-act="callSend" style="flex:none">Wyślij</button></div>':micBtn("call",0,true)+'<div style="text-align:center;margin-top:8px"><button class="chip" data-act="callType">✍️ Wpisz zamiast mówić</button></div>'))+'<button class="btn danger full" data-act="callEnd" style="margin-top:10px">📵 Rozłącz</button></div>';
}

const autoCfg=()=>S.auto||{};
const lvlDiff=l=>({A0:1,A1:2,A2:3,B1:4,B2:5}[l]||2);
async function lrclibFind(artist,title){
  const r=await fetch("https://lrclib.net/api/search?q="+encodeURIComponent(artist+" "+title));if(!r.ok)return null;
  const j=await r.json(),nt=norm(title);
  const it=(Array.isArray(j)?j:[]).find(x=>x.plainLyrics&&!x.instrumental&&(norm(x.trackName).includes(nt)||nt.includes(norm(x.trackName))));
  if(!it)return null;
  const lines=cleanLyrics(it.plainLyrics).split("\n").map(l=>l.trimEnd());
  return lines.filter(l=>l.trim()).length>=12?{lines,artist:it.artistName||artist,title:it.trackName||title}:null;
}
async function findSong(code,lg,lvl,used,existing,A){
  const o=await ai("Podaj 4 prawdziwe, znane piosenki w języku "+lg.n+" odpowiednie do nauki na poziomie "+lvl+": wyraźna wymowa, powtarzający się tekst, "+(A.clean!==false?"bez wulgaryzmów i treści dla dorosłych":"dowolne")+". "+(A.prefs?"Preferencje nauczyciela: "+A.prefs+". ":"")+"Nie podawaj tych tytułów: "+JSON.stringify(used.slice(-40))+". Zwróć JSON: {\"songs\":[{\"artist\":\"\",\"title\":\"\"}]}");
  for(const c of (o.songs||[])){
    if(!c.artist||!c.title)continue;const nt=norm(c.title);
    if(used.some(u=>u.includes(nt))||existing.some(t=>t.includes(nt)))continue;
    const lr=await lrclibFind(c.artist,c.title);if(!lr)continue;
    if(A.clean!==false){const ok=await ai("Czy ten tekst piosenki jest odpowiedni dla dzieci i młodzieży (bez wulgaryzmów, przemocy i treści dla dorosłych)? Tekst: "+lr.lines.slice(0,28).join(" / ")+"\nZwróć JSON: {\"ok\":true,\"reason\":\"\"}");if(!ok.ok)continue}
    const vids=await ytSearch(lr.artist+" "+lr.title+" official video","&videoCategoryId=10");if(!vids||!vids.length)continue;
    return{...lr,ytId:vids[0].id};
  }
  return null;
}
async function autoSongs(force){
  const A=autoCfg();if(!force&&!A.enabled)return;
  if(S.tmp.autoBusy)return;
  const perDay=Math.min(3,Math.max(1,Number(A.perDay)||1)),made=A.date===today()?(A.made||0):0;
  if(made>=perDay){if(force)toast("Dzisiejszy limit piosenek AI jest już wykorzystany ("+made+"/"+perDay+").");return}
  if(!ytKey()||!(localStorage.getItem("gkey")||S.config.key)){if(force)toast("Potrzebne są klucze: Gemini i YouTube Data API (Ustawienia).");return}
  if(!force&&A.runningAt&&Date.now()-A.runningAt<3*60000)return;
  const langs=[...new Set(S.students.map(s=>s.lang||"en"))];if(!langs.length){if(force)toast("Najpierw dodaj uczniów.");return}
  S.tmp.autoBusy=true;S.tmp.autoMsg="AI szuka piosenek…";render(true);
  let m=made;const used=[...(A.used||[])],existing=tasks().filter(t=>t.type==="song").map(t=>norm(t.title));let msg="";
  try{
    await setDoc(doc(db,"settings","auto"),{runningAt:Date.now()},{merge:true});
    for(let slot=made;slot<perDay;slot++){
      const code=langs[slot%langs.length],lg=LANGS[code],sts=S.students.filter(s=>(s.lang||"en")===code);
      const cnt={};sts.forEach(s=>{const l=lvlOf(s);cnt[l]=(cnt[l]||0)+1});const lvl=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]||"A1";
      const song=await findSong(code,lg,lvl,used,existing,A);
      if(!song){msg+="Nie udało się znaleźć piosenki ("+lg.n+"). ";continue}
      const diff=lvlDiff(lvl),gaps=await makeGaps(song.lines,12,diff,lvl,lg);
      await addDoc(collection(db,"songs"),{lang:code,title:song.artist+" - "+song.title,ytId:song.ytId,lines:song.lines,gaps,mode:"gaps",difficulty:diff,date:today(),assignedTo:[],createdAt:Date.now(),draft:A.publish!==true,auto:true});
      used.push(norm(song.title));m++;msg+="Dodano: "+song.artist+" - "+song.title+". ";
    }
  }catch(e){msg+="Błąd: "+e.message}
  try{await setDoc(doc(db,"settings","auto"),{date:today(),made:m,used:used.slice(-80),runningAt:0,lastMsg:msg},{merge:true})}catch(e){}
  S.tmp.autoBusy=false;S.tmp.autoMsg=msg;render(true);
}
function autoCard(){
  const A=autoCfg(),made=A.date===today()?(A.made||0):0,on=!!A.enabled;
  return '<div class="card"><h3>🤖 Piosenki dobierane przez AI</h3><div class="mut" style="margin-bottom:10px">Gdy włączysz, AI sam znajdzie do '+(A.perDay||1)+' piosenek dziennie (po jednej w języku Twoich uczniów), pobierze tekst z bazy LRCLIB, znajdzie film na YouTube i przygotuje luki. Uruchamia się, gdy wejdziesz jako nauczyciel (albo po kliknięciu „Szukaj teraz”). Wymaga kluczy Gemini i YouTube Data API.</div><div class="chips"><button class="chip '+(on?"on":"")+'" data-act="autoToggle" data-id="enabled">'+(on?"✅ Włączone":"Wyłączone")+'</button><button class="chip '+(A.publish===true?"on":"")+'" data-act="autoToggle" data-id="publish">'+(A.publish===true?"Publikuj od razu":"Wymagaj mojej akceptacji")+'</button><button class="chip '+(A.clean!==false?"on":"")+'" data-act="autoToggle" data-id="clean">'+(A.clean!==false?"Tylko bezpieczne teksty":"Bez filtra tekstów")+'</button></div><div class="row"><div><label>Piosenek dziennie (max 3)</label><select id="au_n">'+[1,2,3].map(n=>'<option'+((A.perDay||1)===n?" selected":"")+'>'+n+'</option>').join("")+'</select></div><div><label>Preferencje (opcjonalnie)</label><input id="au_p" value="'+esc(A.prefs||"")+'" placeholder="np. pop, spokojne, lata 2000"></div></div><div class="row"><button class="btn sm" data-act="autoSave">Zapisz</button><button class="btn sec sm" data-act="autoRun" '+(S.tmp.autoBusy?"disabled":"")+'>'+(S.tmp.autoBusy?"Szukam…":"🔎 Szukaj teraz")+'</button></div><div class="mut" style="margin-top:10px">Dziś dodano: <b>'+made+'/'+(A.perDay||1)+'</b> · klucz YouTube: <b>'+(ytKey()?"ustawiony ✓":"brak")+'</b>'+((S.tmp.autoMsg||A.lastMsg)?'<br>'+esc(S.tmp.autoMsg||A.lastMsg):'')+'</div></div>';
}
