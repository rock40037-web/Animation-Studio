(() => {
  const canvas = document.getElementById("scene");
  const ctx = canvas.getContext("2d");
  const playBtn = document.getElementById("play");
  const scrub = document.getElementById("scrub");
  const speedInput = document.getElementById("speed");
  const brightnessInput = document.getElementById("brightness");
  const recordBtn = document.getElementById("record");
  const recordHint = document.getElementById("record-hint");
  const title = document.getElementById("scene-title");
  const titles = ["Meet the elephant", "Forest environment", "Moving character"];
  let playing = true, elapsed = 0, speed = 1, brightness = 1, activeScene = 0, last = performance.now(), recording = false, recorder, chunks = [];

  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
  function ellipse(x,y,rx,ry,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();}
  function rounded(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}
  function drawTree(x,y,s,t){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    rounded(-9,-145,18,150,8,"#79563e");
    for(let i=0;i<4;i++){const sway=Math.sin(t*.5+i)*4;ellipse(sway,(i-1.4)*27-150,53-i*5,49-i*3,["#1b765d","#238565","#2d9970","#3aa57a"][i]);}
    ellipse(-24,-183,22,13,"#53b783");ellipse(26,-130,20,12,"#55b980");ctx.restore();
  }
  function drawElephant(t,walk){
    const step=Math.sin(t*5)*11*walk, bob=Math.abs(Math.sin(t*5))*5*walk;
    ctx.save();ctx.translate(270+Math.sin(t*.55)*10,650-bob);
    // Tail
    ctx.strokeStyle="#657f89";ctx.lineWidth=13;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-105,-70);ctx.quadraticCurveTo(-147,-45,-137,-5+Math.sin(t*4)*7);ctx.stroke();
    ellipse(-139,-2,10,17,"#4d6874");
    // Legs, behind body
    rounded(-93,-5+step,43,135,17,"#748e98");rounded(51,-5-step,43,135,17,"#829ca5");
    rounded(-91,104+step,49,23,10,"#536d78");rounded(49,104-step,49,23,10,"#536d78");
    // Body and shoulder
    ellipse(-8,-87,139,116,"#91aab1");ellipse(49,-109,87,96,"#a9bec2");
    // Ear
    ctx.save();ctx.translate(85,-151);ctx.rotate(-.15+Math.sin(t*1.3)*.035);ellipse(0,0,69,88,"#718f99");ellipse(3,3,49,67,"#c58d91");ctx.restore();
    // Head
    ellipse(119,-170,82,78,"#a8bec2");
    // Brow and eye
    ellipse(153,-194,22,18,"#d5e2df");ellipse(159,-192,9,11,"#172b37");ellipse(162,-196,3,4,"#fff");
    // Tusks
    ctx.fillStyle="#fff0cf";ctx.beginPath();ctx.moveTo(159,-111);ctx.quadraticCurveTo(204,-91,181,-63);ctx.quadraticCurveTo(178,-93,153,-97);ctx.fill();
    // Trunk: curved animated path
    const curl=Math.sin(t*1.8)*13;
    ctx.strokeStyle="#91aab1";ctx.lineWidth=39;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();ctx.moveTo(184,-137);ctx.bezierCurveTo(228,-106,221,-42+curl,197,-7+curl);ctx.bezierCurveTo(181,19+curl,153,3+curl,161,-17+curl);ctx.stroke();
    ctx.strokeStyle="#718e98";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(169,-3+curl);ctx.lineTo(160,5+curl);ctx.stroke();
    // Cheek
    ellipse(111,-125,23,15,"#b8cbca");
    ctx.restore();
  }
  function render(t){
    ctx.save();ctx.clearRect(0,0,540,960);ctx.filter="brightness("+brightness+")";
    const sky=ctx.createLinearGradient(0,0,0,960);sky.addColorStop(0,"#80c9d8");sky.addColorStop(.58,"#c5e3d4");sky.addColorStop(1,"#f3d6a0");ctx.fillStyle=sky;ctx.fillRect(0,0,540,960);
    // Sun and clouds
    ellipse(420,145,56,56,"#ffe9a6");
    for(let i=0;i<3;i++){const x=((i*225+t*13)%700)-80;ellipse(x,175+i*42,52,17,"#ffffff9c");ellipse(x+35,167+i*42,34,20,"#ffffffad");}
    // distant hills
    ctx.fillStyle="#7bb9a0";ctx.beginPath();ctx.moveTo(0,490);ctx.quadraticCurveTo(140,350,270,480);ctx.quadraticCurveTo(420,340,540,455);ctx.lineTo(540,800);ctx.lineTo(0,800);ctx.fill();
    ctx.fillStyle="#478f72";ctx.beginPath();ctx.moveTo(0,600);ctx.quadraticCurveTo(160,460,300,600);ctx.quadraticCurveTo(420,470,540,580);ctx.lineTo(540,850);ctx.lineTo(0,850);ctx.fill();
    // trees
    drawTree(40,690,.9,t);drawTree(490,690,1.08,t+2);drawTree(390,570,.62,t+1);
    // ground
    const ground=ctx.createLinearGradient(0,680,0,960);ground.addColorStop(0,"#76a96c");ground.addColorStop(1,"#326e58");ctx.fillStyle=ground;ctx.fillRect(0,690,540,270);
    // grass strokes
    for(let i=0;i<34;i++){const x=(i*83)%540,y=720+(i*47)%220;ctx.strokeStyle=i%2?"#a8c87c":"#4e9565";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-5,y-12-(i%4)*3);ctx.stroke();}
    if(activeScene===0){drawElephant(t,0);rounded(30,55,270,54,14,"#0c2636bb");ctx.fillStyle="#fff";ctx.font="bold 21px system-ui";ctx.fillText("Meet the gentle giant",48,89);}
    else if(activeScene===1){drawElephant(t*.7,0);rounded(30,55,300,54,14,"#0c2636bb");ctx.fillStyle="#fff";ctx.font="bold 21px system-ui";ctx.fillText("A world full of green",48,89);}
    else {drawElephant(t,1);rounded(30,55,280,54,14,"#0c2636bb");ctx.fillStyle="#fff";ctx.font="bold 21px system-ui";ctx.fillText("Watch the elephant walk",48,89);}
    // subtle foreground vignette
    const v=ctx.createRadialGradient(270,460,250,270,460,650);v.addColorStop(.55,"#00121a00");v.addColorStop(1,"#061b2590");ctx.fillStyle=v;ctx.fillRect(0,0,540,960);
    ctx.restore();
  }
  function frame(now){const dt=Math.min((now-last)/1000,.05);last=now;if(playing){elapsed=(elapsed+dt*speed)%12;scrub.value=elapsed;}render(elapsed);document.getElementById("timecode").textContent="00:"+String(Math.floor(elapsed)).padStart(2,"0")+" / 00:12";requestAnimationFrame(frame);}
  playBtn.addEventListener("click",()=>{playing=!playing;playBtn.textContent=playing?"Ⅱ":"▶";playBtn.setAttribute("aria-label",playing?"Pause animation":"Play animation");document.getElementById("play-state").textContent=playing?"PLAYING":"PAUSED";});
  document.getElementById("restart").addEventListener("click",()=>{elapsed=0;scrub.value=0;playing=true;playBtn.textContent="Ⅱ";document.getElementById("play-state").textContent="PLAYING";});
  scrub.addEventListener("input",()=>{elapsed=Number(scrub.value);render(elapsed);});
  speedInput.addEventListener("input",()=>{speed=Number(speedInput.value);document.getElementById("speed-value").textContent=speed.toFixed(1)+"×";});
  brightnessInput.addEventListener("input",()=>{brightness=Number(brightnessInput.value)/100;document.getElementById("brightness-value").textContent=brightnessInput.value+"%";});
  document.querySelectorAll(".scene").forEach(btn=>btn.addEventListener("click",()=>{activeScene=Number(btn.dataset.scene);document.querySelectorAll(".scene").forEach(b=>{b.classList.toggle("active",b===btn);b.querySelector(".scene-state").textContent=b===btn?"●":"○";});title.textContent=titles[activeScene];elapsed=0;scrub.value=0;}));
  recordBtn.addEventListener("click",()=>{
    if(recording){recorder.stop();return;}
    if(!canvas.captureStream||!window.MediaRecorder){recordHint.textContent="This browser does not support canvas recording. Try a current desktop version of Chrome or Edge.";return;}
    const stream=canvas.captureStream(24);let mime="video/webm;codecs=vp9";if(!MediaRecorder.isTypeSupported(mime))mime="video/webm";
    try{chunks=[];recorder=new MediaRecorder(stream,{mimeType:mime});recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};recorder.onstop=()=>{const blob=new Blob(chunks,{type:"video/webm"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="animation-studio-preview.webm";a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);recordBtn.textContent="●  RECORD WEBM";recording=false;recordHint.textContent="Recording saved as WebM. MP4 conversion is a later render-pipeline step.";};recorder.start();recording=true;recordBtn.textContent="■  STOP & SAVE";recordHint.textContent="Recording canvas preview… click stop when finished.";}catch(e){recordHint.textContent="Recording could not start in this browser.";recording=false;}
  });
  render(0);requestAnimationFrame(frame);
  document.getElementById("clock").textContent="ENGINE ONLINE";
})();