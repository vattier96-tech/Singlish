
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
    return'<div class="card" data-act="openStu" data-id="'+s.id+'" style="cursor:pointer"><div class="row c nw"><div style="flex:none;font-size:34px">'+s.emoji+'</div><div style="flex:3"><h3 style="margin:0">'+esc(s.name)+' '+langOf(s).flag+' <span class="badge">'+lvlOf(s)+'</span></h3><div class="mut">'+xpOf(s.id)+' XP · 🔥 '+streakOf(s.id)+' · dziś: '+td.length+' podejść, '+Math.round(td.reduce((x,a)=>x+(a.seconds||0),0)/60)+' min</div><div class="mut">Ostatnia aktywność: '+(last?new Date(last).toLocaleString("pl-PL"):"brak")+'</div></div><div style="flex:none">'+(A.filter(a=>!a.reviewed).length?'<span class="badge bad">'+A.filter(a=>!a.reviewed).length+' nowe</span>':'')+'</div></div></div>'}).join(""):'<div class="card mut">Dodaj pierwszego ucznia w zakładce Uczniowie.</div>');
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
  return '<h2>Uczniowie</h2><div class="card"><h3>Dodaj ucznia</h3><label>Imię</label><input id="ns" value="'+esc(S.tmp.ns||"")+'" placeholder="np. Kasia"><label>Język nauki</label><select id="nl">'+langOpts(S.tmp.nl||"en")+'</select><label>Awatar</label><div class="chips" style="margin-top:6px">'+EMO.map(e=>'<button class="chip '+((S.tmp.emo||EMO[0])===e?"on":"")+'" data-act="emo" data-id="'+e+'">'+e+'</button>').join("")+'</div><button class="btn full" data-act="addStu">Dodaj ucznia</button></div>'+S.students.map(s=>'<div class="task" data-act="openStu" data-id="'+s.id+'" style="cursor:pointer"><div class="ti">'+s.emoji+'</div><div class="tb"><b>'+esc(s.name)+'</b><div class="mut">'+langOf(s).flag+' '+langOf(s).n+' · Poziom '+lvlOf(s)+' · '+xpOf(s.id)+' XP</div></div><span class="mut">›</span></div>').join("");
}
function reportText(st){
  const A=S.attempts.filter(a=>a.studentId===st.id),tot=A.reduce((s,a)=>s+(a.seconds||0),0),E=errWords(st.id);
  const by={};A.forEach(a=>{by[kindOf(a)]=(by[kindOf(a)]||0)+1});
  return "RAPORT: "+st.name+" ("+new Date().toLocaleDateString("pl-PL")+")\nJęzyk nauki: "+langOf(st).n+"\nPoziom: "+lvlOf(st)+" | XP: "+xpOf(st.id)+" | Seria: "+streakOf(st.id)+" dni\nPodejść: "+A.length+" ("+Object.keys(by).map(k=>KIND[k][1]+": "+by[k]).join(", ")+")\nŁączny czas: "+Math.round(tot/60)+" min\nŚrednia gwiazdek: "+(A.length?(A.reduce((s,a)=>s+(a.stars||0),0)/A.length).toFixed(1):"0")+"\nNajczęstsze błędy: "+(E.top.map(x=>x.w+" ("+x.n+"×)").join(", ")||"brak")+"\nKurs (ścieżka): "+(()=>{const q=pathStats(st.id,st.lang||"en");return q?q.done+"/"+q.total+" lekcji (poziom "+q.level+")":"nie rozpoczęty"})()+"\nSłówka: "+S.vocab.filter(v=>v.studentId===st.id).length+" (opanowane: "+S.vocab.filter(v=>v.studentId===st.id&&v.box>=4).length+")"+(st.levelComment?"\nOcena AI: "+st.levelComment:"")+(st.analysis?"\nAnaliza błędów: "+(st.analysis.advice||""):"")+(st.report?"\n\n"+st.report:"");
}
function tStuDetail(st){
  const A=S.attempts.filter(a=>a.studentId===st.id),tot=A.reduce((s,a)=>s+(a.seconds||0),0),p=st.plan||{};
  const sc=A.slice(-12).map(a=>a.stars||0);
  return '<div class="card glow"><div class="row c nw"><div style="flex:none;font-size:40px">'+st.emoji+'</div><div style="flex:3"><h2 style="margin:0">'+esc(st.name)+' '+langOf(st).flag+'</h2><div class="mut">Język: <b>'+langOf(st).n+'</b> · poziom wg AI: <b>'+(st.level||"—")+'</b>'+(st.levelManual?' · ustawiony ręcznie: <b>'+st.levelManual+'</b>':'')+' · trudność auto: '+(st.skill||2).toFixed(1)+'/5</div></div></div></div><div class="stats"><div class="stat"><b>'+xpOf(st.id)+'</b><span>XP</span></div><div class="stat"><b>'+A.length+'</b><span>podejść</span></div><div class="stat"><b>'+Math.round(tot/60)+'</b><span>minut</span></div><div class="stat"><b>'+streakOf(st.id)+'🔥</b><span>seria</span></div></div><div class="card"><h3>Czas nauki</h3>'+barsHtml(st.id)+'<h3 style="margin-top:14px">Gwiazdki w ostatnich podejściach</h3><div class="stars" style="font-size:18px">'+(sc.length?sc.join(" · "):"—")+'</div></div>'+analysisHtml(st)
  +'<div class="card"><h3>📌 Język i indywidualny plan nauki</h3><div class="row"><div><label>Język nauki</label><select id="pl_lang">'+langOpts(st.lang||"en")+'</select></div><div><label>Cel: zadań dziennie</label><input id="pl_goal" type="number" min="1" max="10" value="'+(st.goal||3)+'"></div><div><label>Poziom ręcznie</label><select id="pl_lvl"><option value="">auto (AI)</option>'+LEVELS.map(l=>'<option'+(st.levelManual===l?" selected":"")+'>'+l+'</option>').join("")+'</select></div></div><div class="mut" style="margin-bottom:10px">Zmiana języka resetuje poziom, rekomendacje i analizę błędów ucznia. Wyniki i słówka z poprzedniego języka zostają zapisane.</div><label>Skup się na (widoczne dla ucznia i AI)</label><input id="pl_focus" value="'+esc(p.focus||"")+'" placeholder="np. czas przeszły, słownictwo podróżnicze"><label>Notatki dla ucznia</label><textarea id="pl_notes" style="min-height:80px">'+esc(p.notes||"")+'</textarea>'+(p.weekly&&p.weekly.length?'<div class="mut" style="margin-bottom:10px">'+p.weekly.map(w=>'• <b>'+esc(w.day)+':</b> '+esc(w.task)).join("<br>")+'</div>':'')+'<div class="row"><button class="btn" data-act="savePlan" data-id="'+st.id+'">Zapisz</button><button class="btn sec" data-act="aiPlan" data-id="'+st.id+'">✨ Plan tygodnia z AI</button></div></div>'
  +'<div class="card"><h3>📄 Raport</h3><pre style="white-space:pre-wrap;font-family:inherit;font-size:13px;color:var(--mut)">'+esc(reportText(st))+'</pre><div class="row"><button class="btn sec" data-act="aiReport" data-id="'+st.id+'">✨ Raport opisowy AI</button><button class="btn sec" data-act="copyReport" data-id="'+st.id+'">Kopiuj</button></div></div><button class="btn danger full" data-act="delStu" data-id="'+st.id+'">Usuń ucznia</button>';
}
function tSettings(){
  const dk=localStorage.getItem("gkey")||"",dm=localStorage.getItem("gmodel")||"";
  return '<h2>Ustawienia</h2><div class="card"><h3>Klucz Gemini na tym urządzeniu</h3><div class="mut" style="margin-bottom:10px">Zapisany tylko w tej przeglądarce i używany w pierwszej kolejności. Status: <b>'+(dk?"ustawiony ✓":"brak")+'</b></div><label>Klucz Gemini API</label><input id="d_key" type="password" value="'+esc(dk)+'" placeholder="AIza..."><label>Model (puste = domyślny gemini-3.5-flash-lite)</label><input id="d_model" value="'+esc(dm)+'" placeholder="gemini-3.5-flash-lite"><label>Klucz YouTube Data API (opcjonalny — filmy w kursie i piosenki od AI)</label><input id="d_yt" type="password" value="'+esc(localStorage.getItem("ytkey")||"")+'" placeholder="AIza..."><div class="row"><button class="btn" data-act="saveDev">Zapisz na urządzeniu</button><button class="btn danger" data-act="clearDev">Usuń z urządzenia</button></div></div><div class="card"><h3>Klucz wspólny (w bazie)</h3><div class="mut" style="margin-bottom:10px">Używany na urządzeniach bez własnego klucza. Status: <b>'+(S.config.key?"ustawiony ✓":"brak")+'</b></div><label>Klucz Gemini API</label><input id="s_key" type="password" value="'+esc(S.config.key||"")+'"><label>Model</label><input id="s_model" value="'+esc(S.config.model||"gemini-3.5-flash-lite")+'"><label>Klucz YouTube Data API</label><input id="s_yt" type="password" value="'+esc(S.config.ytKey||"")+'"><button class="btn sec" data-act="saveCfg">Zapisz w bazie</button></div>'+autoCard()+'<div class="card"><h3>Jak zdobyć klucz YouTube Data API</h3><div class="mut">1) console.cloud.google.com → nowy projekt. 2) „APIs &amp; Services” → „Library” → „YouTube Data API v3” → Włącz. 3) „Credentials” → „Create credentials” → „API key”. 4) W ograniczeniach klucza wybierz tylko „YouTube Data API v3” i dodaj swój adres github.io jako dozwolonego referera. Domyślnie masz 100 wyszukiwań dziennie za darmo.</div></div>';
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
