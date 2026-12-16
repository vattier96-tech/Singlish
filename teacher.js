
const inp=(f,label,ph,type)=>'<label>'+label+'</label><input data-cr="'+f+'" '+(type?'type="'+type+'" ':'')+'value="'+esc(S.cr[f])+'" placeholder="'+esc(ph||"")+'">';
const selc=(f,label,opts)=>'<label>'+label+'</label><select data-cr="'+f+'">'+opts.map(o=>'<option value="'+o[0]+'"'+(String(S.cr[f])===String(o[0])?" selected":"")+'>'+o[1]+'</option>').join("")+'</select>';
function crView(){
  const c=S.cr,K=[["song","🎵 Piosenka"],["vocab","📚 Słówka"],["grammar","✏️ Gramatyka"],["translate","🌍 Tłumaczenia"]];
  let h='<div class="card"><h2>'+(c.editId?"✏️ Edycja zadania":"Kreator zadań")+'</h2>'+(c.editId?'<div class="mut" style="margin-bottom:10px">Zmień dane i zapisz. Dotychczasowe wyniki uczniów zostają bez zmian.</div>':'<div class="chips">'+K.map(k=>'<button class="chip '+(c.kind===k[0]?"on":"")+'" data-act="crKind" data-id="'+k[0]+'">'+k[1]+'</button>').join("")+'</div>')+inp("title","Tytuł zadania",c.kind==="song"?"np. Ed Sheeran - Perfect":"np. Słówka: podróże");
  if(c.kind==="song"){
    h+=inp("url","Link YouTube","https://www.youtube.com/watch?v=...")+'<label>Tekst piosenki (wklej ręcznie)</label><textarea data-cr="text" placeholder="Wklej tekst...">'+esc(c.text)+'</textarea>'
      +'<div class="row">'+selc("mode","Typ ćwiczenia",[["gaps","Wpisywanie słów"],["choice","Wybór z listy"]])+selc("gapMode","Wybór luk",[["auto","Automatycznie (AI)"],["manual","Ręcznie (klikam słowa)"]])+(c.gapMode==="auto"?selc("n","Liczba luk",[8,12,16,20,25].map(x=>[x,x])):"")+'</div>';
    if(c.gapMode==="manual"){
      const lines=c.text.replace(/\r/g,"").split("\n");
      h+='<label>Dotknij słów, które mają stać się lukami ('+Object.keys(c.picks).length+' wybranych)</label><div class="card lyrics" style="margin-top:6px">'+(c.text.trim()?lines.map((l,li)=>'<div class="ln">'+tokens(l).map((x,i)=>x.core?'<span class="pick '+(c.picks[li+":"+i]?"on":"")+'" data-act="pick" data-k="'+li+":"+i+'">'+esc(x.t)+'</span>':esc(x.t)).join("")+'</div>').join(""):'<div class="mut">Najpierw wklej tekst powyżej.</div>')+'</div>';
    }
  }else{
    h+=selc("gapMode","Sposób tworzenia",[["auto","Automatycznie (AI)"],["manual","Ręcznie"]]);
    if(c.gapMode==="auto")h+='<div class="row">'+inp("topic","Temat","np. podróże, jedzenie, Past Simple")+selc("level","Poziom",LEVELS.map(x=>[x,x]))+selc("count","Liczba pozycji",[5,8,10,15,20].map(x=>[x,x]))+'</div>';
    else{
      const f={vocab:"jedno słówko na linię: angielskie - polskie - przykład (opcjonalnie)",grammar:"jedna linia: zdanie z ___ | poprawna | zła1, zła2, zła3 | wyjaśnienie (opcjonalnie)",translate:"jedna linia: zdanie po polsku | tłumaczenie angielskie"}[c.kind];
      h+='<label>'+f+'</label><textarea data-cr="manual" style="min-height:160px">'+esc(c.manual)+'</textarea>';
    }
  }
  h+='<div class="row">'+selc("diff","Trudność",[1,2,3,4,5].map(n=>[n,n+" – "+stars(n)]))+'<div><label>Dzień zadania</label><input type="date" data-cr="date" value="'+esc(c.date)+'"></div></div><label>Dla kogo?</label><div class="chips" style="margin-top:6px"><button class="chip '+(!c.assigned.length?"on":"")+'" data-act="assignAll">Wszyscy</button>'+S.students.map(s=>'<button class="chip '+(c.assigned.includes(s.id)?"on":"")+'" data-act="assign" data-id="'+s.id+'">'+s.emoji+' '+esc(s.name)+'</button>').join("")+'</div><button class="btn full" data-act="createTask" '+(S.tmp.crBusy?"disabled":"")+'>'+(S.tmp.crBusy?"Zapisuję...":(c.editId?"Zapisz zmiany":"Utwórz zadanie"))+'</button>'+(c.editId?'<button class="btn sec full" data-act="cancelEdit" style="margin-top:8px">Anuluj edycję</button>':'')+'</div>';
  return h;
}
function tTasks(){
  const all=tasks().sort((a,b)=>(b.date+b.createdAt).localeCompare(a.date+a.createdAt));
  return crView()+'<div class="card"><h2>Wszystkie zadania ('+all.length+')</h2>'+(all.length?all.map(t=>{const k=KIND[t.type]||KIND.song,as=(t.assignedTo||[]).map(i=>stu(i)?stu(i).name:"?").join(", ")||"wszyscy";const n=t.type==="song"?t.gaps.length:(t.items||[]).length;return'<div class="task" style="flex-wrap:wrap"><div class="ti">'+k[0]+'</div><div class="tb"><b>'+esc(t.title)+'</b><div class="mut">'+k[1]+' · '+t.date+' · '+n+' poz. · '+esc(as)+'</div></div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn sm" data-act="editTask" data-id="'+t.id+'" data-type="'+t.type+'">✏️ Edytuj</button>'+(t.type==="song"?'<button class="btn sec sm" data-act="openSync" data-id="'+t.id+'">⏱ Sync'+(t.times&&t.times.some(x=>x!=null)?" ✓":"")+'</button>':'')+'<button class="btn sec sm" data-act="dup" data-id="'+t.id+'" data-type="'+t.type+'">Na dziś</button><button class="btn danger sm" data-act="delTask" data-id="'+t.id+'" data-type="'+t.type+'">✕</button></div></div>'}).join(""):'<div class="mut">Brak zadań.</div>')+'</div>';
}
function tPanel(){
  const unrev=S.attempts.filter(a=>!a.reviewed&&a.studentId).length;
  return '<h2>Panel nauczyciela</h2><div class="stats"><div class="stat"><b>'+S.students.length+'</b><span>uczniów</span></div><div class="stat"><b>'+tasks().filter(t=>t.date===today()).length+'</b><span>zadań na dziś</span></div><div class="stat"><b>'+unrev+'</b><span>do sprawdzenia</span></div></div>'+(S.students.length?S.students.map(s=>{
    const A=S.attempts.filter(a=>a.studentId===s.id),td=A.filter(a=>a.day===today()),last=A.reduce((m,a)=>Math.max(m,a.createdAt),0);
    return'<div class="card" data-act="openStu" data-id="'+s.id+'" style="cursor:pointer"><div class="row c nw"><div style="flex:none;font-size:34px">'+s.emoji+'</div><div style="flex:3"><h3 style="margin:0">'+esc(s.name)+' <span class="badge">'+lvlOf(s)+'</span></h3><div class="mut">'+xpOf(s.id)+' XP · 🔥 '+streakOf(s.id)+' · dziś: '+td.length+' podejść, '+Math.round(td.reduce((x,a)=>x+(a.seconds||0),0)/60)+' min</div><div class="mut">Ostatnia aktywność: '+(last?new Date(last).toLocaleString("pl-PL"):"brak")+'</div></div><div style="flex:none">'+(A.filter(a=>!a.reviewed).length?'<span class="badge bad">'+A.filter(a=>!a.reviewed).length+' nowe</span>':'')+'</div></div></div>'}).join(""):'<div class="card mut">Dodaj pierwszego ucznia w zakładce Uczniowie.</div>');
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
  return '<h2>Uczniowie</h2><div class="card"><h3>Dodaj ucznia</h3><label>Imię</label><input id="ns" value="'+esc(S.tmp.ns||"")+'" placeholder="np. Kasia"><label>Awatar</label><div class="chips" style="margin-top:6px">'+EMO.map(e=>'<button class="chip '+((S.tmp.emo||EMO[0])===e?"on":"")+'" data-act="emo" data-id="'+e+'">'+e+'</button>').join("")+'</div><button class="btn full" data-act="addStu">Dodaj ucznia</button></div>'+S.students.map(s=>'<div class="task" data-act="openStu" data-id="'+s.id+'" style="cursor:pointer"><div class="ti">'+s.emoji+'</div><div class="tb"><b>'+esc(s.name)+'</b><div class="mut">Poziom '+lvlOf(s)+' · '+xpOf(s.id)+' XP</div></div><span class="mut">›</span></div>').join("");
}
function reportText(st){
  const A=S.attempts.filter(a=>a.studentId===st.id),tot=A.reduce((s,a)=>s+(a.seconds||0),0),E=errWords(st.id);
  const by={};A.forEach(a=>{by[kindOf(a)]=(by[kindOf(a)]||0)+1});
  return "RAPORT: "+st.name+" ("+new Date().toLocaleDateString("pl-PL")+")\nPoziom: "+lvlOf(st)+" | XP: "+xpOf(st.id)+" | Seria: "+streakOf(st.id)+" dni\nPodejść: "+A.length+" ("+Object.keys(by).map(k=>KIND[k][1]+": "+by[k]).join(", ")+")\nŁączny czas: "+Math.round(tot/60)+" min\nŚrednia gwiazdek: "+(A.length?(A.reduce((s,a)=>s+(a.stars||0),0)/A.length).toFixed(1):"0")+"\nNajczęstsze błędy: "+(E.top.map(x=>x.w+" ("+x.n+"×)").join(", ")||"brak")+"\nSłówka: "+S.vocab.filter(v=>v.studentId===st.id).length+" (opanowane: "+S.vocab.filter(v=>v.studentId===st.id&&v.box>=4).length+")"+(st.levelComment?"\nOcena AI: "+st.levelComment:"")+(st.analysis?"\nAnaliza błędów: "+(st.analysis.advice||""):"")+(st.report?"\n\n"+st.report:"");
}
function tStuDetail(st){
  const A=S.attempts.filter(a=>a.studentId===st.id),tot=A.reduce((s,a)=>s+(a.seconds||0),0),p=st.plan||{};
  const sc=A.slice(-12).map(a=>a.stars||0);
  return '<div class="card glow"><div class="row c nw"><div style="flex:none;font-size:40px">'+st.emoji+'</div><div style="flex:3"><h2 style="margin:0">'+esc(st.name)+'</h2><div class="mut">Poziom wg AI: <b>'+(st.level||"—")+'</b>'+(st.levelManual?' · ustawiony ręcznie: <b>'+st.levelManual+'</b>':'')+' · trudność auto: '+(st.skill||2).toFixed(1)+'/5</div></div></div></div><div class="stats"><div class="stat"><b>'+xpOf(st.id)+'</b><span>XP</span></div><div class="stat"><b>'+A.length+'</b><span>podejść</span></div><div class="stat"><b>'+Math.round(tot/60)+'</b><span>minut</span></div><div class="stat"><b>'+streakOf(st.id)+'🔥</b><span>seria</span></div></div><div class="card"><h3>Czas nauki</h3>'+barsHtml(st.id)+'<h3 style="margin-top:14px">Gwiazdki w ostatnich podejściach</h3><div class="stars" style="font-size:18px">'+(sc.length?sc.join(" · "):"—")+'</div></div>'+analysisHtml(st)
  +'<div class="card"><h3>📌 Indywidualny plan nauki</h3><div class="row"><div><label>Cel: zadań dziennie</label><input id="pl_goal" type="number" min="1" max="10" value="'+(st.goal||3)+'"></div><div><label>Poziom ręcznie</label><select id="pl_lvl"><option value="">auto (AI)</option>'+LEVELS.map(l=>'<option'+(st.levelManual===l?" selected":"")+'>'+l+'</option>').join("")+'</select></div></div><label>Skup się na (widoczne dla ucznia i AI)</label><input id="pl_focus" value="'+esc(p.focus||"")+'" placeholder="np. czas Past Simple, słownictwo podróżnicze"><label>Notatki dla ucznia</label><textarea id="pl_notes" style="min-height:80px">'+esc(p.notes||"")+'</textarea>'+(p.weekly&&p.weekly.length?'<div class="mut" style="margin-bottom:10px">'+p.weekly.map(w=>'• <b>'+esc(w.day)+':</b> '+esc(w.task)).join("<br>")+'</div>':'')+'<div class="row"><button class="btn" data-act="savePlan" data-id="'+st.id+'">Zapisz plan</button><button class="btn sec" data-act="aiPlan" data-id="'+st.id+'">✨ Plan tygodnia z AI</button></div></div>'
  +'<div class="card"><h3>📄 Raport</h3><pre style="white-space:pre-wrap;font-family:inherit;font-size:13px;color:var(--mut)">'+esc(reportText(st))+'</pre><div class="row"><button class="btn sec" data-act="aiReport" data-id="'+st.id+'">✨ Raport opisowy AI</button><button class="btn sec" data-act="copyReport" data-id="'+st.id+'">Kopiuj</button></div></div><button class="btn danger full" data-act="delStu" data-id="'+st.id+'">Usuń ucznia</button>';
}
function tSettings(){
  const dk=localStorage.getItem("gkey")||"",dm=localStorage.getItem("gmodel")||"";
  return '<h2>Ustawienia</h2><div class="card"><h3>Klucz Gemini na tym urządzeniu</h3><div class="mut" style="margin-bottom:10px">Zapisany tylko w tej przeglądarce i używany w pierwszej kolejności. Status: <b>'+(dk?"ustawiony ✓":"brak")+'</b></div><label>Klucz Gemini API</label><input id="d_key" type="password" value="'+esc(dk)+'" placeholder="AIza..."><label>Model (puste = domyślny gemini-3.5-flash-lite)</label><input id="d_model" value="'+esc(dm)+'" placeholder="gemini-3.5-flash-lite"><div class="row"><button class="btn" data-act="saveDev">Zapisz na urządzeniu</button><button class="btn danger" data-act="clearDev">Usuń z urządzenia</button></div></div><div class="card"><h3>Klucz wspólny (w bazie)</h3><div class="mut" style="margin-bottom:10px">Używany na urządzeniach bez własnego klucza. Status: <b>'+(S.config.key?"ustawiony ✓":"brak")+'</b></div><label>Klucz Gemini API</label><input id="s_key" type="password" value="'+esc(S.config.key||"")+'"><label>Model</label><input id="s_model" value="'+esc(S.config.model||"gemini-3.5-flash-lite")+'"><button class="btn sec" data-act="saveCfg">Zapisz w bazie</button></div>';
}
function tView(){
  switch(S.tpage){case"tasks":return tTasks();case"results":return tResults();case"students":return tStudents();case"settings":return tSettings();case"sync":return tSync();default:return tPanel()}
}
async function saveTask(coll,data){
  const c=S.cr;
  if(c.editId){delete data.createdAt;await updateDoc(doc(db,coll,c.editId),data)}else await addDoc(collection(db,coll),data);
}
async function createTask(){
  const c=S.cr;
  if(!c.title.trim()){alert("Podaj tytuł zadania.");return}
  const base={title:c.title.trim(),difficulty:Number(c.diff),date:c.date||today(),assignedTo:c.assigned,createdAt:Date.now()};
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
      }else gaps=await makeGaps(lines,Number(c.n),base.difficulty,c.level);
      if(!gaps.length)throw new Error("Nie udało się utworzyć luk.");
      const sd={...base,ytId:yid,lines,gaps,mode:c.mode};
      if(c.editId){const old=getTask(c.editId,"song");if(old&&old.times&&old.times.length){if(old.lines.length===lines.length)sd.times=old.times;else{sd.times=[];toast("Zmieniła się liczba linijek – zsynchronizuj tekst ponownie (⏱ Sync).")}}}
      await saveTask("songs",sd);
    }else{
      let items=[];
      if(c.gapMode==="auto")items=await genSet(c.kind,c.topic,Number(c.count),c.level);
      else{
        const L=c.manual.split("\n").map(x=>x.trim()).filter(Boolean);
        if(c.kind==="vocab")items=L.map(l=>{const p=l.split(/\s+[-–]\s+|\s*[|=;\t]\s*/);return p.length>=2?{en:p[0].trim(),pl:p[1].trim(),ex:(p[2]||"").trim()}:null}).filter(Boolean);
        else if(c.kind==="grammar")items=L.map(l=>{const p=l.split("|").map(x=>x.trim());if(p.length<2)return null;const o=(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean);return{q:p[0],answer:p[1],options:o.length?shuffle([p[1],...o]):[],explanation:p[3]||""}}).filter(Boolean);
        else items=L.map(l=>{const p=l.split("|").map(x=>x.trim());return p.length>=2?{pl:p[0],en:p[1]}:null}).filter(Boolean);
      }
      if(!items.length)throw new Error("Nie udało się utworzyć pozycji. Sprawdź format.");
      await saveTask("sets",{...base,kind:c.kind,items});
    }
    toast(c.editId?"Zmiany zapisane ✓":"Zadanie utworzone ✓");
    S.cr=c.editId?newCr():{...newCr(),kind:c.kind,assigned:c.assigned};
  }catch(e){S.err=e.message}
  S.tmp.crBusy=false;render(true);
}
const fmtT=t=>t==null?"— brak":mmss(t)+"."+(Math.floor(t*10)%10);
function syncNext(i){const s=S.songs.find(x=>x.id===S.sync.id);for(let j=i+1;j<s.lines.length;j++)if(s.lines[j].trim())return j;return s.lines.length}
function syncList(){
  const Y=S.sync,s=S.songs.find(x=>x.id===Y.id);
  return s.lines.map((l,i)=>{if(!l.trim())return"";const t=Y.times[i];
    return'<div class="task" style="padding:8px 10px;margin-bottom:6px;'+(Y.cur===i?"border-color:var(--b);background:rgba(34,211,238,.1)":"")+'"><div class="tb" data-act="syncCur" data-i="'+i+'" style="cursor:pointer"><div class="mut">'+fmtT(t)+'</div>'+esc(l)+'</div><div style="display:flex;gap:4px;flex:none"><button class="btn sec sm" data-act="syncSeek" data-i="'+i+'">▶</button><button class="btn sec sm" data-act="syncNudge" data-i="'+i+'" data-d="-0.2">−</button><button class="btn sec sm" data-act="syncNudge" data-i="'+i+'" data-d="0.2">+</button></div></div>'}).join("");
}
function syncBtn(){const Y=S.sync,s=S.songs.find(x=>x.id===Y.id),l=s.lines[Y.cur];return l!==undefined?"⏺ TERAZ zaczyna się: "+l.slice(0,42):"✅ Wszystkie linijki oznaczone – zapisz"}
function syncRefresh(){const l=$("#slist");if(l)l.innerHTML=syncList();const b=$("#stap");if(b)b.textContent=syncBtn()}
function tSync(){
  const Y=S.sync,s=S.songs.find(x=>x.id===(Y&&Y.id));
  if(!s)return'<div class="card mut">Brak piosenki.</div>';
  return'<div class="card glow"><h3>⏱ Synchronizacja: '+esc(s.title)+'</h3><div class="mut">Puść film i klikaj duży przycisk dokładnie wtedy, gdy zaczyna się wskazana linijka (aplikacja odejmuje 0,2 s na czas reakcji). Pustych linijek nie trzeba oznaczać. Błędy poprawisz przyciskami −/+ (±0,2 s) i ▶ (odsłuch). Kliknij tekst linijki, żeby oznaczyć ją ponownie.</div></div><div class="pwrap"><div class="player"><div id="yt"></div></div><div class="chips" style="justify-content:center;margin:0 0 6px"><button class="btn sec sm" data-act="pp">⏯</button><button class="btn sec sm" data-act="back5">↺ 5 s</button><button class="btn sec sm" data-act="speed">🐢 1×</button></div></div><button class="btn full" id="stap" data-act="syncTap" style="padding:20px 10px;font-size:16px;margin:6px 0 12px">'+esc(syncBtn())+'</button><div class="card"><div id="slist">'+syncList()+'</div></div><div class="row"><button class="btn" data-act="syncSave">Zapisz synchronizację</button><button class="btn sec" data-act="syncDone">Wróć</button></div>';
}
async function startSync(){
  const s=S.songs.find(x=>x.id===S.sync.id);await loadYT();
  if(S.tpage!=="sync")return;
  player=new YT.Player("yt",{videoId:s.ytId,playerVars:{playsinline:1,rel:0}});
}
