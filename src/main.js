import "./style.css";

const scenes=[...document.querySelectorAll(".scene")];
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lowPower=navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4;
let audioContext;
let musicBus;
let musicTimer;
let musicStep=0;

function showScene(name){
  scenes.forEach(scene=>{
    const active=scene.dataset.scene===name;
    scene.classList.toggle("is-active",active);
    scene.setAttribute("aria-hidden",String(!active));
  });
}

function playSoftNote(frequency,when,duration=.95,volume=.045){
  if(!audioContext)return;
  const oscillator=audioContext.createOscillator();
  const tone=audioContext.createGain();
  const filter=audioContext.createBiquadFilter();
  oscillator.type="sine";
  oscillator.frequency.setValueAtTime(frequency,when);
  filter.type="lowpass";
  filter.frequency.setValueAtTime(1250,when);
  tone.gain.setValueAtTime(.0001,when);
  tone.gain.exponentialRampToValueAtTime(volume,when+.08);
  tone.gain.exponentialRampToValueAtTime(.0001,when+duration);
  oscillator.connect(filter);
  filter.connect(tone);
  tone.connect(musicBus);
  oscillator.start(when);
  oscillator.stop(when+duration+.04);
}

function playMusicPhrase(){
  if(!audioContext||audioContext.state!=="running")return;
  const now=audioContext.currentTime+.04;
  const chords=[
    [261.63,329.63,392,493.88],
    [220,261.63,329.63,392],
    [174.61,220,261.63,349.23],
    [196,246.94,293.66,392]
  ];
  const chord=chords[Math.floor(musicStep/4)%chords.length];
  chord.forEach((frequency,index)=>playSoftNote(frequency,now+index*.055,3.4,index===0?.025:.012));
  const melody=[523.25,493.88,440,392,440,523.25,587.33,523.25,493.88,440,392,329.63,392,440,493.88,440];
  playSoftNote(melody[musicStep%melody.length],now+.12,1.15,.035);
  if(musicStep%2===0)playSoftNote(melody[(musicStep+4)%melody.length]*.5,now+.85,.8,.018);
  musicStep+=1;
}

function startAmbientSound(){
  if(audioContext)return;
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)return;
  audioContext=new AudioContextClass();
  const master=audioContext.createGain();
  master.gain.setValueAtTime(.0001,audioContext.currentTime);
  master.gain.exponentialRampToValueAtTime(.72,audioContext.currentTime+4);
  master.connect(audioContext.destination);
  musicBus=master;
  // A gentle original melody is composed in-browser; no external track or playback controls.
  playMusicPhrase();
  musicTimer=window.setInterval(playMusicPhrase,1450);
}

function makeStars(){
  const container=document.getElementById("starfield");
  const fragment=document.createDocumentFragment();
  const count=reducedMotion||lowPower?38:96;
  for(let i=0;i<count;i++){
    const star=document.createElement("i");
    star.className="star";
    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";
    star.style.setProperty("--delay",Math.random()*6+"s");
    star.style.setProperty("--duration",2+Math.random()*4+"s");
    star.style.setProperty("--size",1+Math.random()*2.2+"px");
    fragment.appendChild(star);
  }
  container.appendChild(fragment);
}
makeStars();

const flightPetals=document.getElementById("flight-petals");
for(let i=0;i<(lowPower?14:28);i++){
  const petal=document.createElement("span");
  petal.className="flight-petal";
  const angle=Math.random()*Math.PI*2;
  const radius=90+Math.random()*Math.min(window.innerWidth,window.innerHeight)*.42;
  petal.style.setProperty("--petal-x",Math.cos(angle)*radius+"px");
  petal.style.setProperty("--petal-y",Math.sin(angle)*radius+"px");
  petal.style.setProperty("--petal-rotation",Math.round(Math.random()*700-350)+"deg");
  petal.style.setProperty("--petal-delay",Math.random()*1.4+"s");
  flightPetals.appendChild(petal);
}

async function enableDeviceMotion(){
  if(typeof DeviceOrientationEvent==="undefined")return;
  if(typeof DeviceOrientationEvent.requestPermission==="function"){
    try{
      if(await DeviceOrientationEvent.requestPermission()!=="granted")return;
    }catch{return;}
  }
  window.addEventListener("deviceorientation",event=>{
    if(reducedMotion)return;
    const x=Math.max(-1,Math.min(1,(event.gamma||0)/35));
    const y=Math.max(-1,Math.min(1,(event.beta||0)/55));
    document.documentElement.style.setProperty("--pointer-x",x.toFixed(3));
    document.documentElement.style.setProperty("--pointer-y",y.toFixed(3));
  },{passive:true});
}

document.getElementById("begin").addEventListener("click",async()=>{
  startAmbientSound();
  if(audioContext?.state==="suspended")await audioContext.resume();
  enableDeviceMotion();
  showScene("flight");
  window.setTimeout(()=>showScene("universe"),reducedMotion?250:3900);
});

document.getElementById("open-envelope").addEventListener("click",()=>{
  const envelope=document.getElementById("open-envelope");
  envelope.classList.add("is-opening");
  window.setTimeout(()=>showScene("letter"),reducedMotion?100:1300);
});

document.getElementById("reveal-letter").addEventListener("click",()=>{
  const envelope=document.getElementById("reveal-letter");
  envelope.classList.add("is-unsealed");
  window.setTimeout(()=>{
    document.getElementById("parchment").classList.add("is-revealed");
    document.querySelector(".letter-intro").classList.add("is-hidden");
    envelope.classList.add("is-hidden");
    document.getElementById("finish-letter").classList.add("is-visible");
  },reducedMotion?50:1050);
});

document.getElementById("finish-letter").addEventListener("click",()=>{
  showScene("ending");
  document.getElementById("ending-petals").classList.add("is-falling");
});

window.addEventListener("pointermove",event=>{
  if(reducedMotion)return;
  const x=(event.clientX/window.innerWidth-.5)*2;
  const y=(event.clientY/window.innerHeight-.5)*2;
  document.documentElement.style.setProperty("--pointer-x",x.toFixed(3));
  document.documentElement.style.setProperty("--pointer-y",y.toFixed(3));
},{passive:true});

const petals=document.getElementById("ending-petals");
for(let i=0;i<(lowPower?12:24);i++){
  const petal=document.createElement("span");
  petal.className="falling-petal";
  petal.style.left=Math.random()*100+"%";
  petal.style.setProperty("--fall-delay",Math.random()*8+"s");
  petal.style.setProperty("--fall-duration",7+Math.random()*9+"s");
  petal.style.setProperty("--fall-rotate",Math.random()*360+"deg");
  petals.appendChild(petal);
}

document.addEventListener("visibilitychange",()=>{
  if(!audioContext)return;
  if(document.hidden&&audioContext.state==="running")audioContext.suspend();
  else if(!document.hidden&&audioContext.state==="suspended")audioContext.resume();
});
