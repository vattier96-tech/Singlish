
function rooster(mood,size){
  size=size||100;mood=mood||"normal";
  const fluff='<circle cx="100" cy="138" r="50"/><circle cx="66" cy="148" r="28"/><circle cx="134" cy="148" r="28"/><circle cx="100" cy="166" r="32"/><circle cx="160" cy="116" r="22"/><circle cx="170" cy="94" r="17"/><circle cx="154" cy="136" r="19"/>';
  const head='<circle cx="94" cy="70" r="32"/><circle cx="94" cy="34" r="24"/><circle cx="73" cy="44" r="17"/><circle cx="115" cy="44" r="17"/><circle cx="94" cy="20" r="15"/><circle cx="63" cy="84" r="17"/><circle cx="125" cy="84" r="17"/><circle cx="94" cy="102" r="15"/>';
  const eyes=mood==="happy"?'<path d="M75 70q7-10 14 0M99 70q7-10 14 0" stroke="#1f2340" stroke-width="3.6" fill="none" stroke-linecap="round"/>':'<circle cx="82" cy="70" r="5.6" fill="#1f2340"/><circle cx="106" cy="70" r="5.6" fill="#1f2340"/><circle cx="84" cy="68" r="1.9" fill="#fff"/><circle cx="108" cy="68" r="1.9" fill="#fff"/>';
  const sad=mood==="sad"?'<path d="M72 59l16 6M116 59l-16 6" stroke="#1f2340" stroke-width="3" stroke-linecap="round"/><path d="M78 80q-4 8 0 13" stroke="#7dd3fc" stroke-width="3.2" fill="none" stroke-linecap="round"/>':'';
  const beak=(mood==="happy"||mood==="talk")?'<path d="M85 80h18l-9 15z" fill="#f59e0b"/><path d="M87 87h14l-7 9z" fill="#ef4444" opacity=".9"/>':'<path d="M85 80h18l-9 13z" fill="#f59e0b"/>';
  const feet='<g fill="#fff" stroke="#dfe3f3" stroke-width="3"><circle cx="78" cy="192" r="13"/><circle cx="122" cy="192" r="13"/></g><g stroke="#7a5a7e" stroke-width="3" stroke-linecap="round"><path d="M68 201l-3 5M78 203v6M88 201l3 5M112 201l-3 5M122 203v6M132 201l3 5"/></g>';
  return '<svg class="rooster" viewBox="0 0 200 212" width="'+size+'" height="'+Math.round(size*1.06)+'" xmlns="http://www.w3.org/2000/svg" aria-label="Puszek, biały kogut Silkie"><ellipse cx="100" cy="207" rx="56" ry="5" fill="rgba(0,0,0,.28)"/>'+feet
   +'<g fill="#dfe3f3" stroke="#dfe3f3" stroke-width="5">'+fluff+'</g><g fill="#fff">'+fluff+'</g><ellipse cx="118" cy="140" rx="21" ry="29" fill="#eef1fb" transform="rotate(-14 118 140)"/>'
   +'<g fill="#dfe3f3" stroke="#dfe3f3" stroke-width="5">'+head+'</g><g fill="#fff">'+head+'</g>'
   +'<ellipse cx="94" cy="50" rx="10" ry="6" fill="#9d2e63"/><circle cx="64" cy="76" r="4.6" fill="#2dd4bf"/><circle cx="124" cy="76" r="4.6" fill="#2dd4bf"/>'
   +'<ellipse cx="94" cy="99" rx="4.6" ry="6.5" fill="#a21f4a"/>'+eyes+sad+beak
   +(mood==="talk"?'<path d="M136 70q8 8 0 16M146 64q13 14 0 28" stroke="#22d3ee" stroke-width="3" fill="none" stroke-linecap="round"/>':'')+'</svg>';
}
const mascotHtml=(mood,size,extra)=>'<div class="mascot" data-act="crow" '+(extra||"")+'>'+rooster(mood,size)+'</div>';

let AC=null,SND=localStorage.getItem("snd")!=="0";
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==="suspended")AC.resume();return AC}
function tone(f,t0,d,type,v,f2){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v||0.12,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+0.05)}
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
  return '<h2 style="margin-top:0">'+esc(d.word)+' <span class="mut">'+esc(d.ipa||"")+'</span></h2><div class="big" style="color:var(--b);margin-bottom:8px">'+esc(d.pl)+'</div>'+(d.pronPl?'<div class="fb correct">🗣️ Wymowa po polsku: <b>'+esc(d.pronPl)+'</b></div>':'')+'<div class="row" style="margin:10px 0"><button class="btn" data-act="sayw" data-w="'+esc(d.word)+'">🔊 Posłuchaj</button><button class="btn sec" data-act="sayw" data-w="'+esc(d.word)+'" data-slow="1">🐢 Wolniej</button></div>'+(d.examples||[]).slice(0,2).map(e=>'<div class="fb"><b>'+esc(e.en)+'</b><br><span class="mut">'+esc(e.pl)+'</span></div>').join("")+'<button class="btn full" data-act="addv" '+(have?"disabled":"")+'>'+(have?"✓ W Twoich fiszkach":"＋ Dodaj do fiszek")+'</button>';
}
async function wordSheet(w){
  const word=String(w).replace(/[^\p{L}']/gu,"");if(!word)return;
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
  if(mine&&m.phase==="eval")return'<button class="'+cls+'" disabled>Puszek słucha…</button>';
  return'<button class="'+cls+'" data-act="mic" data-k="'+kind+'" data-id="'+idx+'" '+(m?"disabled":"")+'>🎤 Mów</button>';
}
