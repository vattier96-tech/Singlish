// Test dymny: ładuje skrypt z index.html na atrapie DOM (bez importów Firebase)
import {readFileSync} from "node:fs";

const els={};const handlers={};
const el=id=>els[id]||(els[id]={innerHTML:"",value:"",dataset:{},style:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},focus(){},querySelector(){return null},querySelectorAll(){return[]},scrollIntoView(){},remove(){},appendChild(){},setAttribute(){},getAttribute(){return null},textContent:""});
globalThis.document={querySelector:s=>el(s),getElementById:i=>el("#"+i),querySelectorAll:()=>[],addEventListener(ev,fn){(handlers[ev]=handlers[ev]||[]).push(fn)},createElement:()=>el("x"+Math.random()),body:el("body"),documentElement:el("html"),head:el("head"),title:"",hidden:false};
globalThis.window=globalThis;globalThis.addEventListener=()=>{};globalThis.scrollTo=()=>{};
const ls={};globalThis.localStorage={getItem:k=>ls[k]??null,setItem:(k,v)=>{ls[k]=String(v)},removeItem:k=>{delete ls[k]}};
Object.defineProperty(globalThis,"navigator",{configurable:true,value:{userAgent:"node",clipboard:{writeText:async()=>{}},mediaDevices:{}}});
globalThis.speechSynthesis={speak(u){},cancel(){},getVoices:()=>[],addEventListener(){}};
globalThis.SpeechSynthesisUtterance=function(t){this.text=t};
globalThis.__plays=[];globalThis.__stops=0;globalThis.__decoded=0;
const param=()=>({setTargetAtTime(){},setValueAtTime(){},exponentialRampToValueAtTime(){},linearRampToValueAtTime(){},cancelScheduledValues(){},value:1});
globalThis.AudioContext=function(){this.currentTime=0;this.state="running";this.destination={};this.resume=async()=>{};
 this.decodeAudioData=(ab,ok,err)=>{globalThis.__decoded++;setTimeout(()=>ok({duration:1,len:ab.byteLength}),0)};
 this.createBufferSource=()=>({buffer:null,connect(){},start(){globalThis.__plays.push(this.buffer&&this.buffer.len)},stop(){globalThis.__stops++},onended:null});
 this.createGain=()=>({gain:param(),connect(){}});
 this.createOscillator=()=>({type:"",frequency:param(),connect(){},start(){},stop(){}});
 this.sampleRate=44100;this.createBuffer=(c,n)=>({getChannelData:()=>new Float32Array(n)});this.createDynamicsCompressor=()=>({threshold:param(),ratio:param(),connect(){},disconnect(){}});
 this.createBiquadFilter=()=>({type:"",frequency:param(),Q:{value:0},connect(){}});};
globalThis.webkitAudioContext=globalThis.AudioContext;
globalThis.matchMedia=()=>({matches:false});globalThis.requestAnimationFrame=f=>setTimeout(f,0);
globalThis.confirm=()=>true;globalThis.alert=()=>{};globalThis.prompt=()=>null;
globalThis.location={href:"x",search:"",hash:""};globalThis.history={replaceState(){}};
Object.assign(globalThis,(()=>{const initializeApp=()=>({}),getFirestore=()=>({}),collection=(d,n)=>({n}),doc=(d,c,i)=>({c,i}),increment=n=>n;
const addDoc=async()=>({id:"n"}),setDoc=async()=>{},getDoc=async()=>({exists:()=>false}),updateDoc=async()=>{},deleteDoc=async()=>{},onSnapshot=()=>()=>{};
return{initializeApp,getFirestore,collection,doc,increment,addDoc,setDoc,getDoc,updateDoc,deleteDoc,onSnapshot}})());
const src=readFileSync(new URL("../index.html",import.meta.url),"utf8").match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace(/^import .*$/gm,"");
eval(src+`
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 if(Object.keys(SFXDATA).length!==15||!SFXDATA.menu)throw new Error("sfxdata");
 S.students=[{id:"s1",name:"Ola",lang:"es",emoji:"🦊"}];S.sid="s1";S.paths=[];S.attempts=[];
 // before any gesture: nothing decoded, sfx falls back to synth without throwing
 sfx("ok");if(__plays.length)throw new Error("played before decode");
 // first tap -> unlock + decode everything
 for(const h of handlers.pointerdown)h();await sleep(50);
 if(__decoded!==15||Object.keys(SFXB).length!==15)throw new Error("decode "+__decoded+" "+Object.keys(SFXB).length);
 // effects use files, character voices are synthesized
 let n0=__plays.length;sfx("ok");sfx("bad");sfx("star",1);sfx("levelup");
 if(__plays.length!==n0+4)throw new Error("effects not played from files "+(__plays.length-n0));
 for(let i=0;i<40;i++)for(const k of Object.keys(VOX))VOX[k]();
 if(!(babble("bal","Sprzeciw! To błąd.")>0&&babble("chrom","Czyżby?")>0))throw new Error("babble");
 n0=__plays.length;sfx("record");if(__plays.length!==n0)throw new Error("record should fall back to synth");
 // Baltazar: lines don't repeat until the whole pool was used
 for(const[k,arr]of Object.entries(BQ)){const seen=new Set();for(let i=0;i<arr.length;i++)seen.add(bag(k,arr.length));if(seen.size!==arr.length)throw new Error("bag "+k)}
 // Baltazar's quiz: 4 questions built from the stage material
 const q=buildQuiz({teach:[{words:[["dog","pies"],["cat","kot"],["house","dom"],["tree","drzewo"]].map(([w,pl])=>({w,pl})),examples:[]}],base:[]});
 if(q.length!==4||q.some(x=>x.options[x.ci]!==x.answer))throw new Error("quiz");
 // tapping any rooster makes a sound; idle clucking runs and can be switched off
 for(const act of ["crow","balTap","chromTap","gdak"])if(!src.includes('case"'+act+'":'))throw new Error("no handler "+act);
 coopTick();
 // menu: student home -> jingle plays once
 S.role="student";S.page="home";menuLast=0;render(true);await sleep(20);
 if(!MENU)throw new Error("menu music not started in student home");
 const plays=__plays.length;render(true);if(__plays.length!==plays)throw new Error("menu must not restart on re-render");
 // leaving menu (lesson/course/etc) stops it
 S.page="lesson";S.les={phase:"loading",title:"x"};render(true);if(MENU)throw new Error("menu must stop in lesson");if(__stops<1)throw new Error("stop not called");
 S.les=null;S.page="path";menuLast=0;render(true);if(MENU)throw new Error("no menu music in course page");
 S.page="tasks";render(true);if(MENU)throw new Error("no music in tasks");
 // back to home within 2 min does NOT replay; after 2 min it does
 menuLast=Date.now()-5000;S.page="home";render(true);if(MENU)throw new Error("must not replay within 2 min");
 menuLast=Date.now()-130000;render(true);if(!MENU)throw new Error("should replay after 2 min");
 // not looping: single source, no loop flag
 // toggle off
 stopMenu();localStorage.setItem("menumusic","0");menuLast=0;render(true);if(MENU)throw new Error("music off must not play");
 if(!els["#app"].innerHTML.includes("Muzyka w menu: wyłączona"))throw new Error("toggle label");
 // global sound off stops music
 localStorage.setItem("menumusic","1");menuLast=0;render(true);if(!MENU)throw new Error("restart");stopSnd();if(MENU)throw new Error("sound off must stop menu");
 stopSnd();
 // teacher: no music
 S.role="teacher";menuLast=0;render(true);if(MENU)throw new Error("teacher no music");
 console.log("V23 OK");process.exit(0);
})().catch(e=>{console.log("ERR",e.stack.split("\\n").slice(0,5).join("\\n"));process.exit(1)});
`);
