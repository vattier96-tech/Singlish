
let timerId=null,pollId=null,player=null,ytP=null;
function loadYT(){if(ytP)return ytP;ytP=new Promise(res=>{if(window.YT&&window.YT.Player)return res();const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";window.onYouTubeIframeAPIReady=res;document.head.appendChild(s)});return ytP}
function stopPlay(){clearInterval(timerId);timerId=null;clearInterval(pollId);pollId=null;if(player){try{player.destroy()}catch(e){}player=null}}
function openPlay(task,type){
  stopPlay();S.err="";
  const tm=Array.isArray(task.times)&&task.times.some(x=>x!=null)?task.times:null;
  S.play={task,kind:type,secs:0,hints:0,done:false,times:tm,A:null,B:null,loop:false,lineLock:-1,loops:0,cur:-1,auto:true,ri:0};
  S.page="play";render(true);window.scrollTo(0,0);
}
function expectedList(t,kind){
  if(kind==="song")return t.gaps.map(g=>{const tk=tokens(t.lines[g.line]);return{id:g.id,expected:g.answer,context:tk.map((x,i)=>i===g.tok?"___":x.t).join(""),options:g.options}});
  return(t.items||[]).map((it,i)=>{
    if(kind==="vocab")return{id:"i"+i,expected:it.en,context:"Przetłumacz na angielski: "+it.pl,pl:it.pl,q:it.pl};
    if(kind==="grammar")return{id:"i"+i,expected:it.answer,context:it.q,explanation:it.explanation,options:it.options,q:it.q};
    return{id:"i"+i,expected:it.en,context:"Przetłumacz na angielski: "+it.pl,q:it.pl};
  });
}
function songBody(t,P){
  const gm=t.mode==="choice",T=P.times;
  const lines=t.lines.map((l,li)=>{
    if(!l.trim())return'<div class="ln" id="ln'+li+'"></div>';
    const tools=(T&&T[li]!=null)?'<span class="lt"><button class="lb" data-act="seekLine" data-i="'+li+'" title="Odtwórz od tej linijki">▶</button><button class="lb" data-act="loopLine" data-i="'+li+'" title="Powtarzaj linijkę">🔂</button></span>':"";
    return'<div class="ln" id="ln'+li+'">'+tools+tokens(l).map((x,i)=>{
      const g=t.gaps.find(g=>g.line===li&&g.tok===i);
      if(!x.core)return esc(x.t);
      if(!g)return'<span class="w" data-act="word" data-w="'+esc(x.core)+'">'+esc(x.t)+'</span>';
      const pre=x.t.slice(0,x.t.indexOf(x.core)),suf=x.t.slice(x.t.indexOf(x.core)+x.core.length);
      if(gm){const o=shuffle([g.answer,...(g.options||[])]);return esc(pre)+'<select class="gap" data-q data-id="'+g.id+'"><option value="">…</option>'+o.map(v=>'<option>'+esc(v)+'</option>').join("")+'</select>'+esc(suf)}
      return esc(pre)+'<input class="gap" data-q data-id="'+g.id+'" style="width:'+Math.max(5,g.answer.length+3)+'ch" autocapitalize="off" autocorrect="off" spellcheck="false">'+esc(suf);
    }).join("")+'</div>';
  }).join("");
  return'<div class="pwrap"><div class="player"><div id="yt"></div></div><div class="chips" style="justify-content:center;margin:0 0 6px"><button class="btn sec sm" data-act="pp">⏯</button><button class="btn sec sm" data-act="back5">↺ 5 s</button><button class="btn sec sm" data-act="setA">A ⟦</button><button class="btn sec sm" data-act="setB">⟧ B</button><button class="btn sec sm" id="lpb" data-act="loopAB">🔁</button><button class="btn sec sm" data-act="speed">🐢 1×</button></div></div><div class="card"><div class="mut" id="abinfo">Ustaw A i B, aby zapętlić fragment.</div><div class="chips" style="margin:10px 0 0">'+(T?'<button class="chip on" data-act="auto">📜 Auto-przewijanie: wł.</button>':'')+'<button class="chip" data-act="clearAB">✕ Wyczyść pętlę</button>'+(gm?'':'<button class="chip" data-act="hint">💡 Podpowiedź −30</button>')+'</div>'+(T?'<div class="mut" style="margin-top:8px">Aktualna linijka podświetla się sama. ▶ odtwarza od linijki, 🔂 powtarza ją w pętli.</div>':'<div class="mut" style="margin-top:8px">Ta piosenka nie ma jeszcze synchronizacji tekstu, ale możesz użyć pętli A–B.</div>')+'</div><div class="card lyrics">'+lines+'</div><div class="mut" style="margin:-6px 0 12px">Dotknij dowolnego słowa w tekście, żeby zobaczyć tłumaczenie.</div>';
}
function setBody(t,kind){
  const ex=expectedList(t,kind);
  return ex.map((e,i)=>{
    let c;
    if(kind==="vocab")c='<div class="mut">'+(i+1)+'. Przetłumacz na angielski</div><div class="big">'+esc(e.q)+'</div><input class="gap" data-q data-id="'+e.id+'" style="width:100%;margin-top:8px" autocapitalize="off" autocorrect="off" spellcheck="false">';
    else if(kind==="grammar"){
      const ctl=e.options&&e.options.length?'<select class="gap" data-q data-id="'+e.id+'"><option value="">…</option>'+e.options.map(o=>'<option>'+esc(o)+'</option>').join("")+'</select>':'<input class="gap" data-q data-id="'+e.id+'" style="width:14ch" autocapitalize="off">';
      c='<div class="mut">'+(i+1)+'.</div>'+esc(e.q).replace("___",()=>ctl);
      if(!/___/.test(e.q))c+='<div style="margin-top:8px">'+ctl+'</div>';
    }
    else c='<div class="mut">'+(i+1)+'. Przetłumacz na angielski</div><div class="big" style="font-size:18px">'+esc(e.q)+'</div><textarea data-q data-id="'+e.id+'" style="min-height:70px;margin-top:8px" autocapitalize="off"></textarea>';
    return'<div class="q" data-qi="'+e.id+'">'+c+'</div>';
  }).join("");
}
function pView(){
  const P=S.play,t=P.task;
  return'<div class="card glow"><div class="row c nw"><div style="flex:3"><div class="mut">'+(KIND[P.kind]||KIND.song)[1]+'</div><h3 style="margin:0">'+esc(t.title)+'</h3><span class="stars">'+stars(t.difficulty||3)+'</span></div><div class="timer" style="flex:none">⏱ <span id="tm">'+mmss(P.secs)+'</span></div></div></div>'+(P.kind==="song"?songBody(t,P):setBody(t,P.kind)+(P.kind==="vocab"?'<div class="row" style="margin-bottom:12px"><button class="btn sec sm" data-act="hint">💡 Podpowiedź (−30)</button></div>':''))+'<div id="fb"><button class="btn full" id="chk" data-act="check">Sprawdź z AI</button><button class="btn sec full" data-act="leave" style="margin-top:10px">← Wyjdź bez zapisu</button></div>';
}
async function startPlay(){
  const P=S.play;clearInterval(timerId);
  timerId=setInterval(()=>{if(document.visibilityState==="visible"&&!P.done){P.secs++;const e=$("#tm");if(e)e.textContent=mmss(P.secs)}},1000);
  if(P.kind==="song"){
    clearInterval(pollId);pollId=setInterval(tick,200);
    await loadYT();if(S.page!=="play"||S.play!==P)return;
    player=new YT.Player("yt",{videoId:P.task.ytId,playerVars:{playsinline:1,rel:0},events:{onError:()=>{const y=$("#yt");if(y)y.outerHTML='<div style="display:flex;align-items:center;justify-content:center;text-align:center;padding:20px">Ten film nie pozwala na osadzanie. <a style="color:#22d3ee" target="_blank" href="https://www.youtube.com/watch?v='+P.task.ytId+'">Otwórz w YouTube</a></div>'}}});
  }
}
function abUpdate(){
  const P=S.play;if(!P)return;const e=$("#abinfo");
  if(e)e.textContent=P.lineLock>=0?"🔂 Powtarzam linijkę "+(P.lineLock+1)+" · powtórzeń: "+P.loops:(P.A!=null?"Fragment: A "+mmss(P.A)+(P.B!=null?" → B "+mmss(P.B)+(P.loop?" · pętla włączona · powtórzeń: "+P.loops:" · naciśnij 🔁"):" (ustaw B)"):"Ustaw A i B, aby zapętlić fragment.");
  const b=$("#lpb");if(b)b.classList.toggle("on",!!P.loop);
  $$(".ln.lock").forEach(x=>x.classList.remove("lock"));
  if(P.lineLock>=0){const l=document.getElementById("ln"+P.lineLock);if(l)l.classList.add("lock")}
}
function nextT(P,i){for(let j=i+1;j<P.times.length;j++)if(P.times[j]!=null&&P.times[j]>P.times[i])return P.times[j];const d=player.getDuration?player.getDuration():0;return d?Math.min(d,P.times[i]+10):P.times[i]+8}
function tick(){
  const P=S.play;if(!P||!player||typeof player.getCurrentTime!=="function")return;
  const t=player.getCurrentTime();
  if(P.loop&&P.A!=null&&P.B!=null&&t>=P.B){player.seekTo(P.A,true);P.loops++;abUpdate();return}
  if(P.lineLock>=0&&P.times){const s=P.times[P.lineLock],e=nextT(P,P.lineLock);if(t>=e-0.05||t<s-0.6){player.seekTo(s,true);if(t>=e-0.05){P.loops++;abUpdate()}}}
  if(P.times){
    let c=-1;for(let i=0;i<P.times.length;i++){if(P.times[i]!=null&&P.times[i]<=t+0.15)c=i}
    if(c!==P.cur){P.cur=c;$$(".ln.cur").forEach(x=>x.classList.remove("cur"));const l=document.getElementById("ln"+c);
      if(l){l.classList.add("cur");const a=document.activeElement;if(P.auto&&player.getPlayerState()===1&&!(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)))l.scrollIntoView({block:"center",behavior:"smooth"})}}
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
    try{const out=await judge(toJudge);(out.results||[]).forEach(o=>{const r=results.find(x=>x.id===o.id);if(r&&["correct","typo","wrong"].includes(o.status)){r.status=o.status;r.explanation=o.explanation||"";r.category=o.category||"";r.pl=o.pl||r.pl}});if(out.tips)tips=out.tips}
    catch(e){btn.disabled=false;btn.textContent="Sprawdź z AI";$("#fb").insertAdjacentHTML("afterbegin",'<div class="err">'+esc(e.message)+'</div>');return}
  }
  P.done=true;
  const sc=scoreFrom(results,P.secs,P.hints),prev=String(t.id).startsWith("adhoc")?null:best(t),rec=sc.score>(prev?prev.score:0);
  const clean=results.map(r=>({id:r.id,answer:r.answer,given:r.given,status:r.status,explanation:r.explanation,category:r.category}));
  const data={studentId:S.sid,studentName:me().name,kind:P.kind,taskId:t.id,title:t.title,difficulty:t.difficulty||3,seconds:P.secs,hints:P.hints,results:clean,errors:results.filter(r=>r.status!=="correct").length,total:results.length,score:sc.score,maxScore:sc.max,stars:sc.stars,mega:sc.mega,tips,rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()};
  const ref=await addDoc(collection(db,"attempts"),data);P.attemptId=ref.id;
  results.forEach(r=>{const el=document.querySelector('[data-q][data-id="'+r.id+'"]');if(!el)return;el.disabled=true;el.classList.add(r.status);if(r.status!=="correct"&&el.tagName==="INPUT")el.value=(r.given||"—")+" → "+r.answer;if(el.tagName==="INPUT"&&P.kind==="song")el.style.width=Math.max(10,el.value.length+3)+"ch"});
  const acc=results.filter(r=>r.status==="correct").length/Math.max(1,results.length);
  const st=me(),upd={skill:Math.max(1,Math.min(5,(st.skill||2)+(acc-0.7)*0.8))};
  if(String(t.id).startsWith("adhoc"))upd.xpExtra=increment(Math.round(sc.score/2));
  updateDoc(doc(db,"students",S.sid),upd).catch(()=>{});
  if(P.kind==="song"||P.kind==="vocab")results.filter(r=>r.status!=="correct"&&r.answer&&!/\s/.test(r.answer)).forEach(r=>addVocab({word:r.answer,pl:r.pl},"błąd: "+t.title).catch(()=>{}));
  const bad=results.filter(r=>r.status!=="correct");
  $("#fb").innerHTML='<div class="card glow score"><div class="mut">Twój wynik</div><div class="n" id="scn">0</div><div class="mut">z '+sc.max+' możliwych punktów · czas '+mmss(P.secs)+(P.hints?' · podpowiedzi '+P.hints:'')+'</div><div class="big-stars">'+[0,1,2,3,4].map(i=>'<span style="animation-delay:'+(i*.18)+'s">'+(i<sc.stars?"★":"☆")+'</span>').join("")+'</div>'+(sc.mega?'<div class="mega" style="margin-top:8px">👑 MEGASTAR!</div>':'')+(rec&&!String(t.id).startsWith("adhoc")?'<div class="badge gold" style="margin-top:8px;font-size:13px">🏆 NOWY REKORD'+(prev?" (poprzedni "+prev.score+")":"")+'</div>':(prev?'<div class="mut" style="margin-top:8px">Rekord do pobicia: '+prev.score+' pkt</div>':''))+'</div>'+bad.map(r=>'<div class="fb '+(r.status==="typo"?"typo":"")+'"><b>'+esc(r.answer)+'</b> <span class="mut">(Ty: '+esc(r.given||"puste")+')</span><br>'+esc(r.explanation)+'</div>').join("")+'<div class="fb correct"><b>Wskazówki AI:</b> '+esc(tips)+'</div><div class="card"><h3>Jak trudne było to dla Ciebie?</h3><div class="mut">1 = bardzo łatwe, 5 = bardzo trudne</div><div class="rate" id="rt">'+[1,2,3,4,5].map(n=>'<button data-act="rate" data-id="'+n+'">'+n+'</button>').join("")+'</div></div><div class="row"><button class="btn" data-act="again">↻ Zagraj jeszcze raz</button><button class="btn sec" data-act="leave">Zakończ</button></div>';
  countUp($("#scn"),sc.score);$("#fb").scrollIntoView({behavior:"smooth"});
  if(bad.length)toast("Błędne słówka dodano do powtórek 🔁");
}
async function estimateLevel(sid){
  const A=S.attempts.filter(a=>a.studentId===sid&&["song","vocab","grammar","translate"].includes(kindOf(a))).sort((x,y)=>x.createdAt-y.createdAt).slice(-10);
  if(A.length<2)return;
  const data=A.map(a=>({typ:kindOf(a),trudnosc:a.difficulty,pozycji:(a.results||[]).length,bledy:errN(a),ocenaUcznia:a.rating,minuty:Math.round((a.seconds||0)/60)}));
  const o=await ai("Jesteś lektorem angielskiego. Oszacuj obecny poziom ucznia wg CEFR (A1,A2,B1,B2,C1,C2) na podstawie ostatnich wyników (od najstarszych). Skala trudności i oceny ucznia: 1-5. Dane: "+JSON.stringify(data)+"\nZwróć JSON: {\"level\":\"A2\",\"comment\":\"2-3 zdania po polsku: mocne strony, nad czym pracować, trend\"}. Gdy danych mało, zaznacz to.");
  await updateDoc(doc(db,"students",sid),{level:LEVELS.includes(o.level)?o.level:"A1",levelComment:o.comment||"",levelAt:Date.now()});
}
async function startReview(){
  const q=dueVocab().slice(0,12);
  if(!q.length){toast("Brak słówek do powtórki 🎉");return}
  S.rev={q:q.map(v=>v.id),i:0,ok:0,bad:0,ans:null,t0:Date.now(),log:[]};S.page="review";render(true);
  for(const v of q){if(!v.pl){try{const d=await lookup(v.word);await updateDoc(doc(db,"vocab",v.id),{pl:d.pl,pos:d.pos||"",ex:d.examples||[]})}catch(e){}}}
  render(true);
}
async function revAnswer(val,skip){
  const R=S.rev,v=S.vocab.find(x=>x.id===R.q[R.i]);
  const a=norm(val),b=norm(v.word);let ok=!skip&&a===b,near=false;
  if(!ok&&!skip&&a&&b.length>4&&lev(a,b)===1){ok=true;near=true}
  R.ans={ok,near};R.ok+=ok?1:0;R.bad+=ok?0:1;R.log.push({id:v.id,answer:v.word,given:skip?"":val,status:ok?"correct":"wrong"});
  const box=ok?Math.min(5,(v.box||1)+1):1,iv=[0,1,2,4,8,16];
  updateDoc(doc(db,"vocab",v.id),{box,due:ok?Date.now()+iv[box]*DAY:Date.now()+10*60000,ok:(v.ok||0)+(ok?1:0),bad:(v.bad||0)+(ok?0:1)}).catch(()=>{});
  render(true);
}
async function revNext(){
  const R=S.rev;R.i++;R.ans=null;
  if(R.i>=R.q.length){
    const n=R.q.length,pct=R.ok/n,sec=Math.round((Date.now()-R.t0)/1000);
    addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"review",taskId:"adhoc:review",title:"Powtórka słówek",difficulty:3,seconds:sec,hints:0,results:R.log.map(r=>({...r,explanation:"",category:"słownictwo"})),errors:R.bad,total:n,score:R.ok*10,maxScore:n*10,stars:pct>=.9?5:pct>=.75?4:pct>=.55?3:pct>=.35?2:pct>=.15?1:0,mega:false,tips:"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()}).catch(()=>{});
    updateDoc(doc(db,"students",S.sid),{xpExtra:increment(R.ok*5)}).catch(()=>{});
  }
  render(true);
}
function cmpSpeech(exp,heard){
  const e=norm(exp).split(" ").filter(Boolean),h=norm(heard).split(" ").filter(Boolean);
  const pool=[...h];const words=e.map(w=>{const i=pool.indexOf(w);if(i>=0){pool.splice(i,1);return{w,ok:true}}return{w,ok:false}});
  return{words,pct:Math.round(100*words.filter(x=>x.ok).length/Math.max(1,e.length))};
}
function listen(idx){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast("Ta przeglądarka nie obsługuje rozpoznawania mowy. Użyj Chrome lub Safari (karta, nie skrót).");return}
  const P=S.pron,exp=P.lines[idx],r=new SR();r.lang="en-US";r.interimResults=false;r.maxAlternatives=1;P.on=idx;render(true);
  r.onresult=e=>{const heard=e.results[0][0].transcript,c=cmpSpeech(exp,heard);P.res[idx]={heard,...c};P.on=-1;render(true);
    const pct=c.pct;addDoc(collection(db,"attempts"),{studentId:S.sid,studentName:me().name,kind:"pron",taskId:"adhoc:pron",title:"Wymowa: "+exp.slice(0,40),difficulty:3,seconds:10,hints:0,results:[{id:"p",answer:exp,given:heard,status:pct>=80?"correct":pct>=50?"typo":"wrong",explanation:"",category:"wymowa"}],errors:pct>=80?0:1,total:1,score:pct,maxScore:100,stars:pct>=95?5:pct>=80?4:pct>=60?3:pct>=40?2:1,mega:false,tips:"",rating:null,overrides:{},teacherComment:"",reviewed:false,redo:false,adj:0,day:today(),createdAt:Date.now()}).catch(()=>{})};
  r.onerror=e=>{P.on=-1;render(true);toast("Nie udało się: "+e.error)};
  r.onend=()=>{if(P.on===idx){P.on=-1;render(true)}};
  try{r.start()}catch(e){P.on=-1;render(true)}
}
async function sendChat(text){
  if(!text.trim()||S.chatBusy)return;
  S.chat.push({role:"user",text});S.chatBusy=true;render(true);
  const st=me(),E=errWords(S.sid).top.slice(0,6).map(x=>x.w).join(", ");
  const sys="Jesteś osobistym nauczycielem angielskiego dla ucznia z Polski. "+ctxOf(st)+" Najczęstsze błędy ucznia: "+(E||"brak danych")+". Odpowiadaj po polsku, prosto i krótko, a przykłady podawaj po angielsku z tłumaczeniem. Delikatnie poprawiaj błędy ucznia. Zadawaj pytania kontrolne i proponuj mini-ćwiczenia. Jeśli uczeń chce rozmawiać po angielsku, prowadź rozmowę na jego poziomie i poprawiaj go.";
  try{
    const contents=S.chat.slice(-12).map(m=>({role:m.role,parts:[{text:m.text}]}));
    const r=await aiCall(contents,false,sys);S.chat.push({role:"model",text:r.trim()});
  }catch(e){S.chat.push({role:"model",text:"⚠️ "+e.message})}
  S.chatBusy=false;render(true);setTimeout(()=>{const i=$("#cin");if(i)i.focus();window.scrollTo(0,document.body.scrollHeight)},50);
}
async function getRecs(){
  const st=me(),E=errWords(S.sid),due=dueVocab().length;
  toast("AI przygotowuje rekomendacje...");
  const o=await ai("Jesteś doradcą nauki angielskiego. "+ctxOf(st)+" Najczęstsze błędy: "+JSON.stringify(E.top.slice(0,8).map(x=>x.w))+". Kategorie błędów: "+JSON.stringify(E.cat)+". Słówek do powtórki: "+due+". Zaproponuj 3 konkretne następne kroki. action to jedno z: grammar, translate, review, pron, tutor, dict. topic: temat (np. 'Czasy (Present/Past/Future)') lub pusty. Zwróć JSON: {\"recs\":[{\"title\":\"krótki tytuł\",\"why\":\"jedno zdanie po polsku dlaczego\",\"action\":\"grammar\",\"topic\":\"\"}]}");
  await updateDoc(doc(db,"students",S.sid),{recs:(o.recs||[]).slice(0,4),recsAt:Date.now()});
}
async function analyze(id){
  const st=stu(id),E=errWords(id);
  if(!E.top.length){toast("Brak błędów do analizy");return}
  toast("AI analizuje błędy...");
  const items=[];S.attempts.filter(a=>a.studentId===id).slice(-15).forEach(a=>(a.results||[]).forEach(r=>{if(est(a,r)!=="correct")items.push({oczekiwana:r.answer,odpowiedz:r.given,kategoria:r.category})}));
  const o=await ai("Jesteś nauczycielem angielskiego. "+ctxOf(st)+" Przeanalizuj błędy ucznia i wskaż wzorce (np. mylone końcówki, czasy, fałszywi przyjaciele, słuch). Dane: "+JSON.stringify(items.slice(-40))+" Kategorie: "+JSON.stringify(E.cat)+"\nZwróć JSON: {\"patterns\":[{\"title\":\"...\",\"detail\":\"po polsku, 1-2 zdania\"}],\"advice\":\"2-3 zdania rad po polsku\"}");
  await updateDoc(doc(db,"students",id),{analysis:{patterns:(o.patterns||[]).slice(0,5),advice:o.advice||"",at:Date.now()}});
}
async function genPractice(kind){
  const st=me();let topic=(S.tmp.custom||"").trim()||S.tmp.topic||"";
  const n=Number($("#pcount").value||8);S.tmp.genBusy=true;render(true);
  try{
    if(/auto/.test(topic)){const E=errWords(S.sid).top.slice(0,6).map(x=>x.w).join(", ");topic="błędy ucznia związane ze słowami: "+(E||"różne")}
    const items=await genSet(kind,topic,n,lvlOf(st),"trudność dopasowana "+(st.skill||2).toFixed(1)+"/5");
    if(!items.length)throw new Error("AI nie zwróciło ćwiczeń. Spróbuj ponownie.");
    S.tmp.genBusy=false;openPlay({id:"adhoc:"+kind,title:(kind==="grammar"?"Gramatyka: ":"Tłumaczenia: ")+(topic||"mix").slice(0,40),type:kind,difficulty:Math.round(st.skill||2),items,topic},kind);
  }catch(e){S.tmp.genBusy=false;S.err=e.message;render(true)}
}
