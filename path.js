
const pathOf=()=>S.paths.find(p=>p.id===S.sid+"_"+myCode());
const nodesOf=P=>{const a=[];(P.units||[]).forEach((u,ui)=>(u.lessons||[]).forEach((l,li)=>a.push({u:ui,l:li,title:l})));return a};
const isDone=(P,u,l)=>!!(P.prog&&P.prog[u+"_"+l]&&P.prog[u+"_"+l].done);
const curNode=P=>nodesOf(P).find(n=>!isDone(P,n.u,n.l));
function pathStats(sid,code){const P=S.paths.find(p=>p.id===sid+"_"+code);if(!P)return null;const all=nodesOf(P);return{done:all.filter(n=>isDone(P,n.u,n.l)).length,total:all.length,level:P.level}}

function sPath(){
  const st=me(),P=pathOf(),lg=myLang();
  if(!P){
    return '<h2>🐓 Kurs: '+lg.flag+' '+lg.n+'</h2><div class="card glow" style="text-align:center">'+mascotHtml("happy",130)+'<h3>Cześć! Jestem Puszek, Twój kogut-asystent.</h3><div class="mut" style="margin-bottom:14px">Poprowadzę Cię krok po kroku: krótkie lekcje, serduszka, gwiazdki i XP. Będę czytać zdania na głos, pokażę, jak wymawiać słowa, i wyjaśnię każdy błąd. Dotknij mnie, a zapieję!</div><label>Zacznij od poziomu</label><select id="plv">'+["A1","A2","B1","B2"].map(l=>'<option'+(lvlOf(st)===l?" selected":"")+'>'+l+'</option>').join("")+'</select><button class="btn full" data-act="pathStart" '+(S.tmp.pathBusy?"disabled":"")+'>'+(S.tmp.pathBusy?"Asystent układa kurs...":"Rozpocznij kurs")+'</button></div>';
  }
  const all=nodesOf(P),done=all.filter(n=>isDone(P,n.u,n.l)).length,cur=curNode(P),xp=xpOf(S.sid);
  let k=0;const offs=[0,46,74,46,0,-46,-74,-46];
  const units=(P.units||[]).map((u,ui)=>'<div class="unit"><div class="mut" style="color:#e9e3ff">Jednostka '+(ui+1)+'</div><h3 style="margin:2px 0">'+esc(u.title)+'</h3><div class="mut" style="color:#e9e3ff">'+esc(u.desc||"")+'</div></div><div style="text-align:center">'+u.lessons.map((t,li)=>{
    const d=isDone(P,ui,li),isCur=cur&&cur.u===ui&&cur.l===li,state=d?"done":isCur?"cur":"lock",pr=P.prog&&P.prog[ui+"_"+li],off=offs[k++%8];
    return '<div style="transform:translateX('+off+'px);margin:14px 0"><button class="node '+state+'" data-act="openLesson" data-u="'+ui+'" data-l="'+li+'">'+(d?"★":isCur?"▶":"🔒")+'</button><div class="mut" style="margin-top:6px">'+esc(t)+'</div>'+(d?'<div class="stars" style="font-size:12px">'+stars(pr.stars||1).slice(0,5)+'</div>':'')+'</div>'}).join("")+'</div>').join("");
  return '<h2>🐓 Kurs: '+lg.flag+' '+lg.n+' · '+esc(P.level)+'</h2><div class="card glow"><div class="row c nw"><div style="flex:none">'+mascotHtml("happy",84)+'</div><div style="flex:3"><b>'+(cur?'Dziś proponuję: '+esc(cur.title):'Ukończyłeś cały kurs! 🎉')+'</b><div class="mut">'+done+' / '+all.length+' lekcji · '+xp+' XP · 🔥 '+streakOf(S.sid)+' dni</div><div class="xp"><i style="width:'+Math.round(100*done/Math.max(1,all.length))+'%"></i></div></div></div></div>'+units+'<button class="btn danger full" data-act="pathReset" style="margin-top:24px">Zacznij kurs od nowa</button>';
}

async function genOutline(level){
  const lg=myLang(),st=me();
  const o=await ai("Jesteś metodykiem nauczania "+lg.g+" w stylu Duolingo, a uczeń to Polak na poziomie "+level+". "+ctxOf(st)+" Zaprojektuj kurs: 5 jednostek tematycznych, w każdej 4 krótkie lekcje (tytuły po polsku, np. \"Powitania\", \"Liczby\"). Kolejność od najłatwiejszych do trudniejszych. Zwróć JSON: {\"units\":[{\"title\":\"\",\"desc\":\"jedno zdanie po polsku\",\"lessons\":[\"\",\"\",\"\",\"\"]}]}");
  const units=(o.units||[]).filter(u=>u.title&&Array.isArray(u.lessons)&&u.lessons.length).map(u=>({title:String(u.title),desc:String(u.desc||""),lessons:u.lessons.slice(0,5).map(String)})).slice(0,6);
  if(units.length<2)throw new Error("AI nie ułożyło kursu. Spróbuj ponownie.");
  return units;
}
function cleanEx(e,i){
  if(!e||!e.type)return null;
  const o={id:"e"+i,type:e.type,prompt:String(e.prompt||""),answer:String(e.answer||""),alt:(e.alt||[]).map(String),explanation:String(e.explanation||"")};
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
  const lg=myLang(),un=P.units[u],title=un.lessons[l];
  const E=errWords(S.sid).top.slice(0,5).map(x=>x.w).join(", ");
  const o=await ai("Jesteś asystentem w aplikacji do nauki "+lg.g+" w stylu Duolingo. Uczeń to Polak, poziom "+P.level+". Jednostka: \""+un.title+"\". Lekcja: \""+title+"\". "+(E?"Uczeń myli słowa: "+E+" — wpleć je, jeśli pasują. ":"")+"Stwórz lekcję z 10 ćwiczeniami (3+2+2+1+1+1): 3x choice (wybór poprawnego tłumaczenia lub uzupełnienia), 2x tiles (zbuduj zdanie z kafelków: polskie polecenie, answer = zdanie w języku "+lg.n+", tiles = 2-3 dodatkowe mylące słowa), 2x type (przetłumacz z polskiego, answer + ewentualnie alt), 1x match (4 pary: a = słowo w języku "+lg.n+", b = polskie), 1x listen (answer = krótkie zdanie w języku "+lg.n+" do wysłuchania i wpisania), 1x speak (answer = krótkie zdanie w języku "+lg.n+" do przeczytania na głos). Polecenia (prompt) pisz po polsku; odpowiedzi (answer) w języku "+lg.n+". Każde ćwiczenie z krótkim 'explanation' po polsku (dlaczego tak). Dodatkowo: 'tip' (2-3 zdania po polsku: nowe zagadnienie lub słownictwo lekcji) oraz 'words' (4-6 kluczowych słów: w = język nauki, pl = polskie). Zwróć JSON: {\"tip\":\"\",\"words\":[{\"w\":\"\",\"pl\":\"\"}],\"exercises\":[{\"type\":\"choice\",\"prompt\":\"\",\"answer\":\"\",\"options\":[\"\",\"\",\"\",\"\"],\"explanation\":\"\"},{\"type\":\"tiles\",\"prompt\":\"\",\"answer\":\"\",\"tiles\":[\"\"],\"explanation\":\"\"},{\"type\":\"type\",\"prompt\":\"\",\"answer\":\"\",\"alt\":[],\"explanation\":\"\"},{\"type\":\"match\",\"pairs\":[{\"a\":\"\",\"b\":\"\"}]},{\"type\":\"listen\",\"answer\":\"\",\"explanation\":\"\"},{\"type\":\"speak\",\"answer\":\"\",\"explanation\":\"\"}]}");
  const ex=(o.exercises||[]).map(cleanEx).filter(Boolean);
  if(ex.length<5)throw new Error("AI przygotowało za mało ćwiczeń. Spróbuj jeszcze raz.");
  return{tip:String(o.tip||""),words:(o.words||[]).filter(w=>w.w&&w.pl).map(w=>({w:String(w.w),pl:String(w.pl)})).slice(0,6),exercises:ex,createdAt:Date.now()};
}
const newSt=ex=>({sp:null,pick:-1,built:[],val:"",selL:-1,matched:[],right:ex.type==="match"?shuffle(ex.pairs.map((_,i)=>i)):[]});
async function openLesson(u,l){
  const P=pathOf();if(!P)return;
  const cur=curNode(P);
  if(!isDone(P,u,l)&&!(cur&&cur.u===u&&cur.l===l)){toast("Najpierw ukończ poprzednie lekcje 🔒");return}
  S.page="lesson";S.les={phase:"loading",u,l,title:P.units[u].lessons[l]};render(true);
  try{
    const id=S.sid+"_"+myCode()+"_"+u+"_"+l,ref=doc(db,"lessons",id),sn=await getDoc(ref);
    let data;if(sn.exists())data=sn.data();else{data=await genLesson(P,u,l);await setDoc(ref,data)}
    S.les={phase:"intro",u,l,title:P.units[u].lessons[l],tip:data.tip,words:data.words,base:data.exercises,first:!isDone(P,u,l)};
    render(true);
  }catch(e){S.page="path";S.err=e.message;S.les=null;render(true)}
}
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
  const L=S.les;L.hearts--;L.mistakes++;
  if(!ex.retry){L.queue.push({...ex,retry:true,id:ex.id+"r"});L.total++}
}
function lessonView(){
  const L=S.les;
  const head=pct=>'<div class="lh"><button class="btn sec sm" data-act="lesClose">✕</button><div class="lbar"><i style="width:'+pct+'%"></i></div><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button><div class="hearts">❤️ '+(L.hearts==null?5:L.hearts)+'</div></div>';
  if(L.phase==="loading")return'<div class="lw" style="text-align:center;padding-top:80px">'+mascotHtml("talk",120)+'<h3>Puszek przygotowuje lekcję…</h3><div class="mut">'+esc(L.title)+'</div></div>';
  if(L.phase==="intro")return'<div class="lw"><div class="lh"><button class="btn sec sm" data-act="lesClose">✕</button><div class="lbar"><i style="width:0"></i></div><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button></div><div class="card glow" style="text-align:center">'+mascotHtml("happy",110)+'<h2>'+esc(L.title)+'</h2><div style="font-size:16px;line-height:1.55;margin-bottom:12px">'+esc(L.tip)+'</div>'+(L.words.length?'<div style="text-align:left">'+L.words.map(w=>'<div class="fb correct row c nw"><div style="flex:3"><b class="w" data-act="wordp" data-w="'+esc(w.w)+'">'+esc(w.w)+'</b> — '+esc(w.pl)+'</div><button class="btn sec sm" data-act="sayw" data-w="'+esc(w.w)+'" style="flex:none">🔊</button></div>').join("")+'</div><div class="mut">Dotknij słowa, żeby zobaczyć, jak je wymówić.</div>':'')+'</div></div><div class="lbot"><button class="btn full" data-act="lesStart">Zaczynamy!</button></div>';
  if(L.phase==="win"){
    const acc=Math.round(100*(L.log.filter(x=>x.status==="correct").length)/Math.max(1,L.log.length));
    return'<div class="lw" style="text-align:center;padding-top:20px">'+mascotHtml("happy",130)+'<h1>Lekcja ukończona!</h1><div class="big-stars">'+[0,1,2].map(i=>'<span style="animation-delay:'+(i*.2)+'s">'+(i<L.stars?"★":"☆")+'</span>').join("")+'</div><div class="stats" style="margin-top:20px"><div class="stat"><b>+'+L.xp+'</b><span>XP</span></div><div class="stat"><b>'+acc+'%</b><span>trafność</span></div><div class="stat"><b>'+mmss(L.secs)+'</b><span>czas</span></div></div><div class="mut">'+esc(L.msg||"")+'</div></div><div class="lbot ok"><button class="btn full" data-act="lesDone">Kontynuuj</button></div>';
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
    bar='<div class="lbot '+(rs.ok?"ok":"no")+'"><div class="row c nw"><div style="flex:none">'+rooster(rs.ok?"happy":"sad",54)+'</div><div style="flex:3"><div style="font-weight:800;font-size:18px">'+(rs.ok?"Świetnie!":"Poprawna odpowiedź:")+'</div><div>'+(rs.ok?esc(rs.note||""):'<b>'+esc(ex.answer||"")+'</b>')+'</div></div></div>'+(voiced?'<div style="margin:8px 0;line-height:1.9"><button class="chip" data-act="speak" data-id="0">🔊</button> <button class="chip" data-act="speak" data-id="1">🐢</button> '+wordsHtml(ex.answer)+'</div>':'')+(ex.explanation&&!rs.ok?'<div class="mut" style="margin-bottom:8px">'+esc(ex.explanation)+'</div>':'')+'<div class="row nw" style="margin-top:6px"><button class="btn sec" data-act="lesAsk" style="flex:none">🐓 Wyjaśnij</button><button class="btn" data-act="lesNext">Dalej</button></div></div>';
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
  const L=S.les,P=pathOf();
  const stars=L.mistakes===0?3:L.mistakes<=2?2:1,secs=Math.round((Date.now()-L.t0)/1000),xp=L.first?10+5*stars:5;
  L.stars=stars;L.xp=xp;L.secs=secs;L.msg=L.mistakes===0?"Bezbłędnie! 👏":"Dobra robota! Ćwicz dalej, a będzie jeszcze lepiej.";L.phase="win";sfx("win");[0,1,2].forEach(i=>{if(i<stars)setTimeout(()=>sfx("star",i),500+i*200)});render(true);
  const prev=(P.prog&&P.prog[L.u+"_"+L.l])||{};
  const ok=L.log.filter(x=>x.status==="correct").length,n=L.log.length;
  try{
    await updateDoc(doc(db,"paths",P.id),{["prog."+L.u+"_"+L.l]:{done:true,stars:Math.max(prev.stars||0,stars),at:Date.now()}});
    await addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"path",taskId:"adhoc:path",title:"Kurs: "+L.title,lang:myCode(),difficulty:3,seconds:secs,hints:0,results:L.log.map(r=>({...r,explanation:"",category:""})),errors:L.log.length-ok,total:n,score:ok*10,maxScore:n*10,stars:stars+2>5?5:stars+2,mega:false,tips:"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()});
    await updateDoc(doc(db,"students",S.sid),{xpExtra:increment(xp),skill:Math.max(1,Math.min(5,(me().skill||2)+((ok/Math.max(1,n))-0.7)*0.4))});
    if(L.first)(L.words||[]).forEach(w=>addVocab({word:w.w,pl:w.pl},"kurs: "+L.title).catch(()=>{}));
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
  const sys="Jesteś przyjaznym asystentem w aplikacji do nauki "+myLang().g+" w stylu Duolingo. "+ctxOf(me())+" Odpowiadaj po polsku, krótko i zrozumiale, z przykładami "+myLang().adv+". Kontekst bieżącego ćwiczenia: typ "+ex.type+", polecenie: \""+(ex.prompt||"")+"\", poprawna odpowiedź: \""+(ex.answer||"")+"\", odpowiedź ucznia: \""+((L.res&&L.res.given)||"")+"\".";
  try{const r=await aiCall(S.tmp.asst.map(m=>({role:m.role,parts:[{text:m.text}]})),false,sys);S.tmp.asst.push({role:"model",text:r.trim()})}
  catch(e){S.tmp.asst.push({role:"model",text:"⚠️ "+e.message})}
  asstSheet(false);
}
