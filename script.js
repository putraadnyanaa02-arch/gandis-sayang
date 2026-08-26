const screens=[...document.querySelectorAll(".screen")];
const music=document.getElementById("music");
const musicBtn=document.getElementById("musicBtn");
const noBtn=document.getElementById("noBtn");

function go(n){
  screens.forEach(s=>s.classList.remove("active"));
  document.getElementById("s"+n).classList.add("active");
  window.scrollTo(0,0);
  if(n>1) music.play().catch(()=>{});
}
function toggleMusic(){
  if(music.paused){
    music.play().then(()=>musicBtn.textContent="🔊 Music").catch(()=>alert("Tambahkan file music.mp3 ke folder website untuk mengaktifkan lagu."));
  }else{
    music.pause(); musicBtn.textContent="♫ Music";
  }
}
function escapeNo(){
  noBtn.style.position="fixed";
  noBtn.style.left=Math.max(10,Math.random()*(innerWidth-100))+"px";
  noBtn.style.top=Math.max(70,Math.random()*(innerHeight-120))+"px";
}
function yes(){
  go(7);
  for(let i=0;i<100;i++){
    const x=document.createElement("div");
    x.textContent=["♥","❤","♡","✦","•"][Math.floor(Math.random()*5)];
    x.className="float-heart";
    x.style.left=Math.random()*100+"vw";
    x.style.fontSize=12+Math.random()*26+"px";
    x.style.animationDuration=2+Math.random()*4+"s";
    document.getElementById("hearts").appendChild(x);
    setTimeout(()=>x.remove(),6500);
  }
}
setInterval(()=>{
  const x=document.createElement("div");
  x.className="float-heart"; x.textContent=["♡","♥","✦"][Math.floor(Math.random()*3)];
  x.style.left=Math.random()*100+"vw";
  x.style.fontSize=12+Math.random()*18+"px";
  x.style.animationDuration=6+Math.random()*7+"s";
  document.getElementById("hearts").appendChild(x);
  setTimeout(()=>x.remove(),14000);
},800);
