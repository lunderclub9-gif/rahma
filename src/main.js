import "./style.css";

const scenes=[...document.querySelectorAll(".scene")];

function showScene(name){
  const nextScene=scenes.find(scene=>scene.dataset.scene===name);
  if(!nextScene)return;
  scenes.forEach(scene=>{
    const active=scene===nextScene;
    scene.classList.toggle("is-active",active);
    scene.setAttribute("aria-hidden",String(!active));
  });
}
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lowPower=navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4;
let musicPlayer=null;
let musicFadeTimer=0;
let youtubeApiPromise=null;
let musicStarted=false;

function loadYouTubeApi(){
  if(window.YT&&window.YT.Player)return Promise.resolve(window.YT);
  if(youtubeApiPromise)return youtubeApiPromise;
  youtubeApiPromise=new Promise((resolve,reject)=>{
    const previousCallback=window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady=()=>{
      if(typeof previousCallback==="function")previousCallback();
      resolve(window.YT);
    };
    const script=document.createElement("script");
    script.src="https://www.youtube.com/iframe_api";
    script.async=true;
    script.onerror=()=>reject(new Error("YouTube player could not be loaded"));
    document.head.appendChild(script);
  });
  return youtubeApiPromise;
}

function fadeMusicIn(){
  if(!musicPlayer)return;
  if(musicFadeTimer)window.clearInterval(musicFadeTimer);
  let volume=4;
  musicPlayer.setVolume(volume);
  musicFadeTimer=window.setInterval(()=>{
    volume=Math.min(28,volume+.5);
    musicPlayer.setVolume(Math.round(volume));
    if(volume>=28){
      window.clearInterval(musicFadeTimer);
      musicFadeTimer=0;
    }
  },500);
}

async function startAmbientSound(){
  if(musicStarted)return;
  musicStarted=true;
  const playerShell=document.getElementById("music-player");
  playerShell.classList.add("is-visible");
  try{
    await loadYouTubeApi();
    if(musicPlayer)return;
    musicPlayer=new window.YT.Player("music-player-frame",{
      width:"220",
      height:"124",
      videoId:"U9IWWn7y9ck",
      playerVars:{autoplay:1,controls:1,playsinline:1,rel:0,modestbranding:1},
      events:{
        onReady:event=>{
          event.target.mute();
          event.target.setVolume(4);
          event.target.playVideo();
          event.target.unMute();
          event.target.setVolume(4);
        },
        onStateChange:event=>{
          if(event.data===window.YT.PlayerState.PLAYING)fadeMusicIn();
        },
        onError:event=>{
          console.warn("YouTube music player error:",event.data);
          playerShell.classList.add("has-error");
        }
      }
    });
  }catch(error){
    console.warn("YouTube music player could not start:",error);
    playerShell.classList.add("has-error");
  }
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
  if(!musicPlayer)return;
  if(document.hidden)musicPlayer.pauseVideo();
  else if(musicStarted)musicPlayer.playVideo();
});
