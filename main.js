
function render(force){
  if(!force){
    if((S.page==="play"||S.page==="lesson"||S.page==="call")&&S.role==="student")return;
    const a=document.activeElement;
    if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&$("#app").contains(a))return;
  }
  document.body.classList.toggle("course",S.role==="student"&&["path","lesson","cchat"].includes(S.page));
  const app=$("#app");
  if(!S.role){app.innerHTML=vHome();return}
  if(S.role==="student"&&!me()){app.innerHTML=vPicker();return}
  if(S.role==="student"&&S.page==="lesson"&&S.les){app.innerHTML=lessonView();if(S.les.phase==="run"&&!S.les.checked&&/type|listen/.test(S.les.queue[S.les.i].type))setTimeout(()=>{const i=$("#lin");if(i&&S.les.queue[S.les.i].type==="type")i.focus()},60);if(S.les.phase==="video"&&S.les.video&&S.les.video.id)startLessonVideo();return}
  if(S.role==="student"&&S.page==="call"&&S.call){app.innerHTML=callView();return}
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
    await setDoc(doc(db,"paths",S.sid+"_"+myCode()),{studentId:S.sid,lang:myCode(),profile:prof,units,sylNext:start+2,v:2,prog:{},xp:0,recent:[],learned:[],mistakes:[],createdAt:Date.now()});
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
      case"autoSave":await setDoc(doc(db,"settings","auto"),{perDay:Number($("#au_n").value)||1,prefs:$("#au_p").value.trim()},{merge:true});toast("Zapisano ✓");break;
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
      case"pathReset":if(confirm("Zacząć kurs od nowa? Postęp w kursie zostanie usunięty, a Puszek znów zada Ci kilka pytań.")){await deleteDoc(doc(db,"paths",S.sid+"_"+myCode()));S.onb=null;S.cc=null}break;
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
