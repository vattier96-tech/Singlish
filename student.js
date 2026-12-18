
function top(){
  const st=S.role==="student"?me():null;
  const sub=["dict","review","grammar","translate","pron","tutor","vocab","cchat"].includes(S.page)||S.tstu;
  const back=(S.role==="student"&&sub)?'<button class="btn sec sm" data-act="back">←</button>':(S.role==="teacher"&&S.tstu&&S.tpage==="students"?'<button class="btn sec sm" data-act="tback">←</button>':'');
  return '<div class="top"><div class="row c" style="flex:none;gap:10px">'+back+'<div class="logo">Singlish <span style="font-size:11px;-webkit-text-fill-color:#9ba1c7">v2.2</span></div></div><div style="flex:none;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><span class="pill">'+(S.role==="teacher"?"🎓 Nauczyciel":(st?st.emoji+" "+esc(st.name)+" "+langOf(st).flag:"🎧 Uczeń"))+'</span><button class="btn sec sm" data-act="snd">'+(SND?"🔊":"🔇")+'</button><button class="btn sec sm" data-act="switch">Zmień</button></div></div>'+(S.err?'<div class="err">'+esc(S.err)+'</div>':'');
}
function navBar(){
  const T=S.role==="teacher";
  const items=T?[["panel","📋","Panel"],["cal","📅","Plan"],["tasks","➕","Zadania"],["results","✅","Wyniki"],["students","👥","Uczniowie"],["settings","⚙️","Ustawienia"]]:[["home","🏠","Start"],["tasks","🎵","Zadania"],["learn","🧠","Nauka"],["progress","📈","Postępy"],["sep"],["path","🐓","Kurs"]];
  const cur=T?S.tpage:(["dict","review","grammar","translate","pron","tutor","vocab"].includes(S.page)?"learn":S.page==="cchat"?"path":S.page);
  return '<div class="bar">'+items.map(i=>i[0]==="sep"?'<span class="sep"></span>':'<button class="'+(cur===i[0]?"on ":"")+(i[0]==="path"?"course":"")+'" data-act="nav" data-id="'+i[0]+'"><i>'+i[1]+'</i>'+i[2]+'</button>').join("")+'</div>';
}
function vHome(){
  return '<div class="top"><div class="logo">Singlish <span style="font-size:11px;-webkit-text-fill-color:#9ba1c7">v2.2</span></div></div>'+(S.err?'<div class="err">'+esc(S.err)+'</div>':'')+'<div class="card glow"><h2>Ucz się języków przez muzykę 🎶</h2><div class="mut">Piosenki, słówka, gramatyka i osobisty nauczyciel AI w jednym miejscu.</div></div><div class="hero"><div class="card" data-act="pickStudent"><div class="em">🎧</div><h3>Uczeń</h3><div class="mut">Wymaga PIN-u</div></div><div class="card" data-act="pickTeacher"><div class="em">🎓</div><h3>Nauczyciel</h3><div class="mut">Wymaga PIN-u</div></div></div>';
}
function vPicker(){
  return '<div class="top"><div class="logo">Singlish</div><button class="btn sec sm" data-act="switch">Zmień rolę</button></div><div class="card"><h2>Kto się dziś uczy?</h2>'+(S.students.length?S.students.map(s=>'<div class="task" data-act="chooseStu" data-id="'+s.id+'" style="cursor:pointer"><div class="ti">'+s.emoji+'</div><div class="tb"><b>'+esc(s.name)+'</b><div class="mut">'+langOf(s).flag+' '+langOf(s).n+' · Poziom '+lvlOf(s)+' · '+xpOf(s.id)+' XP</div></div></div>').join(""):'<div class="mut">Nie ma jeszcze żadnych uczniów. Wejdź jako Nauczyciel → Uczniowie i dodaj profil ucznia.</div>')+'</div>';
}
function taskCard(t){
  const b=best(t),k=KIND[t.type]||KIND.song,n=t.type==="song"?t.gaps.length:(t.items||[]).length;
  const redo=S.attempts.some(a=>a.studentId===S.sid&&a.taskId===t.id&&a.redo);
  return '<div class="task"><div class="ti">'+k[0]+'</div><div class="tb"><b>'+esc(t.title)+(redo?'<span class="badge bad">powtórz</span>':'')+'</b><div class="mut">'+k[1]+' · <span class="stars">'+stars(t.difficulty||3)+'</span> · '+n+' pozycji</div>'+(b?'<div class="best">'+starRow(b.stars,b.mega)+' <span>rekord '+b.score+' pkt</span></div>':'')+'</div><button class="btn sm" data-act="play" data-id="'+t.id+'" data-type="'+t.type+'">'+(b?"Pobij rekord":"Start")+'</button></div>';
}
function sHome(){
  const st=me(),T=tasks().filter(forMe).filter(t=>t.date===today()),xp=xpOf(S.sid),rk=rankOf(xp);
  const done=T.filter(t=>best(t)).length,goal=st.goal||T.length||1,pctG=Math.min(100,Math.round(100*done/goal)),due=dueVocab().length;
  const xpPct=rk.next?Math.round(100*(xp-rk.from)/(rk.next-rk.from)):100;
  const redo=S.attempts.filter(a=>a.studentId===S.sid&&a.redo),tm=tasks().filter(forMe).filter(t=>t.date===addDays(today(),1)).length;
  return '<div class="card glow"><div class="row c nw"><div style="flex:3"><div class="mut">Cześć! Uczysz się: '+myLang().flag+' '+myLang().n+'</div><h2 style="margin:0">'+st.emoji+' '+esc(st.name)+'</h2><div class="mut" style="margin-top:6px">'+rk.name+' · '+xp+' XP · 🔥 seria '+streakOf(S.sid)+' dni</div><div class="xp"><i style="width:'+xpPct+'%"></i></div>'+(rk.next?'<div class="mut" style="margin-top:4px">do kolejnej rangi: '+(rk.next-xp)+' XP</div>':'')+'</div><div class="ring" style="--p:'+pctG+';flex:none"><b>'+done+'/'+goal+'</b></div></div></div>'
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
  const st=me(),xp=xpOf(S.sid),rk=rankOf(xp),A=myAtt(),vm=S.vocab.filter(v=>v.studentId===S.sid&&(v.lang||"en")===myCode());
  const tot=A.reduce((s,a)=>s+(a.seconds||0),0);
  const bestList=tasks().filter(forMe).map(t=>({t,b:best(t)})).filter(x=>x.b).sort((a,b)=>b.b.score-a.b.score).slice(0,8);
  return '<h2>Twoje postępy</h2><div class="card glow"><div class="row c nw"><div style="flex:none"><div class="mut">Poziom wg AI</div><div class="big" style="font-size:40px">'+lvlOf(st)+'</div></div><div style="flex:3;font-size:14px;line-height:1.5">'+(st.levelComment?esc(st.levelComment):'<span class="mut">Poziom pojawi się po kilku ukończonych zadaniach.</span>')+'</div></div></div><div class="stats"><div class="stat"><b>'+xp+'</b><span>XP · '+rk.name+'</span></div><div class="stat"><b>'+streakOf(S.sid)+'🔥</b><span>dni z rzędu</span></div><div class="stat"><b>'+Math.round(tot/60)+'</b><span>minut nauki</span></div><div class="stat"><b>'+vm.filter(v=>v.mastered||v.box>=4).length+'/'+vm.length+'</b><span>słówek opanowanych</span></div></div><div class="card"><h3>Czas nauki</h3>'+barsHtml(S.sid)+'</div>'+(bestList.length?'<div class="card"><h3>🏆 Twoje rekordy</h3>'+bestList.map(x=>'<div class="row c nw" style="margin-bottom:8px"><div style="flex:3"><b>'+esc(x.t.title)+'</b></div><div style="flex:none;text-align:right">'+starRow(x.b.stars,x.b.mega)+'<div class="mut">'+x.b.score+' pkt</div></div></div>').join("")+'</div>':'')+analysisHtml(st)+planCard(st);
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
  let h='<h2>🎤 Wymowa</h2><div class="card"><div class="mut" style="margin-bottom:10px">Dotknij „🎤 Mów", powiedz zdanie i dotknij ponownie (albo poczekaj kilka sekund). Puszek posłucha nagrania i oceni wymowę każdego słowa. Dotknij słowa, żeby usłyszeć wzór i zobaczyć, jak je wymówić.</div><label>Źródło zdań</label><select id="psrc"><option value="">— wybierz piosenkę —</option>'+songs.map(s=>'<option value="'+s.id+'"'+(P.src===s.id?" selected":"")+'>'+esc(s.title)+'</option>').join("")+'</select><button class="btn sec full" data-act="pronAi">✨ Zdania od AI (na mój poziom)</button></div>'+voiceCard();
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
