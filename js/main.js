import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

(() => {
  const canvas=document.getElementById("scene");
  const playBtn=document.getElementById("play");
  const scrub=document.getElementById("scrub");
  const speedInput=document.getElementById("speed");
  const brightnessInput=document.getElementById("brightness");
  const recordBtn=document.getElementById("record");
  const recordHint=document.getElementById("record-hint");
  const title=document.getElementById("scene-title");
  const titles=["Meet the elephant","Forest environment","Moving character"];
  const clamp=THREE.MathUtils.clamp;

  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  renderer.setSize(canvas.clientWidth||540,canvas.clientHeight||960,false);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.15;

  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0x8ac9d0);
  scene.fog=new THREE.FogExp2(0x9ac8a2,.018);
  const camera=new THREE.PerspectiveCamera(39,(canvas.clientWidth||540)/(canvas.clientHeight||960),.1,100);
  camera.position.set(0,5.2,16.8);
  const hemi=new THREE.HemisphereLight(0xdaf7ff,0x345b36,2.0);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xffe2a2,3.1);
  sun.position.set(-7,13,8);sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.camera.left=-13;sun.shadow.camera.right=13;
  sun.shadow.camera.top=15;sun.shadow.camera.bottom=-12;
  sun.shadow.bias=-.0004;scene.add(sun);
  const rim=new THREE.DirectionalLight(0x69d7e8,1.15);rim.position.set(8,6,-8);scene.add(rim);

  const material=(color,roughness=.88,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
  const mats={
    bark:material(0x70472d),barkLight:material(0x95613a),
    leaves:[0x17623b,0x247d43,0x36934b,0x56a650,0x8abb54].map(c=>material(c)),
    ground:material(0x548747),rock:material(0x718477),
    skin:material(0x879496,.96),skinLight:material(0xaeb9b5,.94),
    skinDark:material(0x62777a),innerEar:material(0xb9827c),
    ivory:material(0xffedc9,.38),eye:material(0x101a1b,.2),
    flower:[0xffd45c,0xff83aa,0xa991ff,0xfff0d9].map(c=>material(c))
  };
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),mats.ground);
  floor.rotation.x=-Math.PI/2;floor.position.y=-.08;floor.receiveShadow=true;scene.add(floor);

  // Distant jungle ridges and the warm sun.
  for(let i=0;i<8;i++){
    const hill=new THREE.Mesh(new THREE.SphereGeometry(1,18,12),material([0x6d9d7c,0x54866d,0x8db58b][i%3]));
    hill.scale.set(4.5+(i%3),1.8,1.5);
    hill.position.set(-16+i*4.6,1.05,-16-(i%2)*2);scene.add(hill);
  }
  const sunDisc=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.MeshBasicMaterial({color:0xffe6a2}));
  sunDisc.scale.set(1.05,1.05,.12);sunDisc.position.set(-8,10,-22);scene.add(sunDisc);

  // Multi-layer trees: roots, textured trunk, branches, leaf clusters and hanging vines.
  const swayingCanopies=[];
  function addTree(x,z,scale=1,variant=0){
    const root=new THREE.Group();root.position.set(x,0,z);root.scale.setScalar(scale);scene.add(root);
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.42,4.2,10),mats.bark);
    trunk.position.y=2.1;trunk.castShadow=true;root.add(trunk);
    for(let k=0;k<4;k++){
      const r=new THREE.Mesh(new THREE.CylinderGeometry(.025,.16,1.05,7),mats.barkLight);
      r.position.set(Math.cos(k*Math.PI/2)*.43,.35,Math.sin(k*Math.PI/2)*.43);
      r.rotation.z=r.position.x>0?-.65:.65;r.rotation.x=r.position.z*.6;r.castShadow=true;root.add(r);
    }
    for(let k=0;k<3;k++){
      const b=new THREE.Mesh(new THREE.CylinderGeometry(.06,.14,1.6,7),mats.barkLight);
      b.position.set((k-1)*.42,3.25,0);b.rotation.z=(k-1)*-.65;b.rotation.x=.3;b.castShadow=true;root.add(b);
    }
    const crown=new THREE.Group();crown.position.y=4.05;root.add(crown);
    for(let j=0;j<13;j++){
      const a=j*2.399,r=.25+(j%4)*.23;
      const blob=new THREE.Mesh(new THREE.IcosahedronGeometry(.82+(j%3)*.12,1),mats.leaves[(j+variant)%mats.leaves.length]);
      blob.position.set(Math.cos(a)*r,(j%4)*.27,Math.sin(a)*r);
      blob.scale.set(1.25,.85,1.05);blob.castShadow=true;blob.receiveShadow=true;crown.add(blob);
    }
    for(let v=0;v<2;v++){
      const curve=new THREE.CatmullRomCurve3([
        new THREE.Vector3(v?-.6:.6,.25,0),
        new THREE.Vector3(v?-.8:.8,-.45,.1),
        new THREE.Vector3(v?-.7:.7,-1.1,.18)
      ]);
      crown.add(new THREE.Mesh(new THREE.TubeGeometry(curve,10,.022,5,false),material(0x28653a)));
    }
    swayingCanopies.push({crown,phase:variant*1.7+x*.2});
  }
  for(let i=0;i<20;i++){
    const side=i%2?-1:1;
    addTree(side*(5.5+Math.random()*9),-11+Math.random()*22,.65+Math.random()*.65,i);
  }
  // Foreground bushes and small flowering plants.
  for(let i=0;i<40;i++){
    const x=(Math.random()-.5)*24,z=(Math.random()-.5)*19;
    const bush=new THREE.Mesh(new THREE.IcosahedronGeometry(.45+Math.random()*.35,1),mats.leaves[i%5]);
    bush.position.set(x,.28,z);bush.scale.set(1.3,.75,1);bush.castShadow=true;scene.add(bush);
  }
  for(let i=0;i<65;i++){
    const x=(Math.random()-.5)*24,z=(Math.random()-.5)*20;
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(.012,.025,.38,5),material(0x34733c));
    stem.position.set(x,.19,z);scene.add(stem);
    const bloom=new THREE.Mesh(new THREE.SphereGeometry(.12,8,7),mats.flower[i%4]);
    bloom.position.set(x,.42,z);bloom.scale.set(1,.7,1);scene.add(bloom);
  }
  for(let i=0;i<16;i++){
    const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.3+Math.random()*.35,0),mats.rock);
    rock.position.set((Math.random()-.5)*23,.12,(Math.random()-.5)*20);rock.scale.y=.55;rock.castShadow=true;scene.add(rock);
  }

  // Soft moving clouds.
  const clouds=[];
  for(let i=0;i<5;i++){
    const g=new THREE.Group();
    for(let j=0;j<4;j++){
      const c=new THREE.Mesh(new THREE.SphereGeometry(.55+(j%2)*.18,12,9),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.62}));
      c.position.set((j-1.5)*.55,(j%2)*.17,0);g.add(c);
    }
    g.position.set(-9+i*5,7+(i%2)*1.2,-17);scene.add(g);clouds.push(g);
  }

  // Main elephant model: sculpted from shaded 3D forms, not flat drawings.
  const elephant=new THREE.Group();scene.add(elephant);
  const torso=new THREE.Group();elephant.add(torso);
  function sphere(parent,pos,size,mat,segments=24){
    const m=new THREE.Mesh(new THREE.SphereGeometry(1,segments,16),mat);
    m.position.set(...pos);m.scale.set(...size);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function tube(parent,points,radius,mat,segments=20){
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    const m=new THREE.Mesh(new THREE.TubeGeometry(curve,segments,radius,9,false),mat);
    m.castShadow=true;parent.add(m);return m;
  }
  sphere(torso,[0,1.9,0],[1.62,1.12,.9],mats.skin,32);
  sphere(torso,[.95,2.0,0],[.84,1.03,.91],mats.skinLight,28);
  sphere(torso,[-1.0,2.0,0],[.76,.98,.85],mats.skin,28);

  const head=new THREE.Group();head.position.set(1.1,2.45,0);torso.add(head);
  sphere(head,[.1,-.1,0],[.72,.85,.75],mats.skin,28);
  sphere(head,[.58,.35,0],[.91,1,.79],mats.skinLight,32);
  sphere(head,[.67,.85,0],[.7,.52,.69],mats.skin,28);
  sphere(head,[1.0,-.18,0],[.57,.53,.64],mats.skinLight,28);
  sphere(head,[.62,-.24,.57],[.55,.53,.28],mats.skin,24);
  sphere(head,[.62,-.24,-.57],[.55,.53,.28],mats.skin,24);

  const ears=[];
  for(const side of [-1,1]){
    const pivot=new THREE.Group();pivot.position.set(.02,.42,side*.58);head.add(pivot);
    const outer=sphere(pivot,[0,0,0],[.72,.94,.19],mats.skin,28);outer.rotation.z=side*.17;
    const inner=sphere(pivot,[.02,.02,side*.105],[.56,.76,.045],mats.innerEar,24);inner.rotation.z=side*.17;
    ears.push({pivot,side});
    sphere(head,[1.02,.42,side*.69],[.22,.24,.075],mats.skinDark,18);
    sphere(head,[1.07,.43,side*.755],[.105,.13,.04],mats.eye,18);
    sphere(head,[1.10,.48,side*.79],[.033,.04,.016],new THREE.MeshBasicMaterial({color:0xffffff}),12);
    const brow=sphere(head,[1.0,.66,side*.70],[.23,.06,.07],mats.skinDark,14);brow.rotation.z=-.15;
    tube(head,[[1.0,-.42,side*.46],[1.25,-.63,side*.62],[1.4,-.52,side*.7],[1.42,-.24,side*.72]],.095,mats.ivory);
  }
  // Visible trunk with seven articulated sections and a readable tip.
  const trunk=new THREE.Group();trunk.position.set(1.34,-.4,0);head.add(trunk);
  const trunkLinks=[];let parent=trunk;
  for(let i=0;i<7;i++){
    const link=new THREE.Group();if(i>0)link.position.y=-.30;parent.add(link);
    const radius=.30-i*.026;
    const section=new THREE.Mesh(new THREE.CylinderGeometry(radius*.94,radius,.38,18),i%2?mats.skin:mats.skinLight);
    section.position.y=-.16;section.castShadow=true;section.receiveShadow=true;link.add(section);
    sphere(link,[0,-.32,0],[radius*.94,.05,radius*.94],mats.skinDark,14);
    trunkLinks.push(link);parent=link;
  }
  sphere(parent,[0,-.25,0],[.18,.13,.18],mats.skinDark,16);
  for(let n=0;n<2;n++)sphere(parent,[n?-.08:.08,-.32,.11],[.035,.04,.025],mats.eye,10);
  // Fine wrinkles across the cheek and shoulder.
  for(let i=0;i<5;i++)tube(head,[[.42-i*.035,-.17,.79],[.52-i*.035,-.27,.81],[.6-i*.035,-.36,.78]],.012,mats.skinDark,8);
  for(let i=0;i<4;i++)tube(torso,[[.58,1.55+i*.15,.76],[.8,1.48+i*.15,.81],[1,1.57+i*.15,.77]],.012,mats.skinDark,8);

  // Four clearly separated legs with feet and ivory toenails.
  const legs=[];
  for(let i=0;i<4;i++){
    const front=i<2,side=i%2===0?1:-1;
    const pivot=new THREE.Group();pivot.position.set(front?.85:-1,.98,side*.48);torso.add(pivot);
    sphere(pivot,[0,-.28,0],[.39,.55,.38],mats.skin,20);
    const shin=new THREE.Mesh(new THREE.CylinderGeometry(.28,.31,.68,18),mats.skinLight);
    shin.position.y=-.75;shin.castShadow=true;shin.receiveShadow=true;pivot.add(shin);
    sphere(pivot,[0,-1.03,0],[.32,.23,.33],mats.skin,18);
    sphere(pivot,[.13,-1.13,.02],[.46,.24,.41],mats.skinLight,20);
    for(let n=0;n<3;n++)sphere(pivot,[.4,-1.18,(n-1)*.19],[.095,.07,.10],mats.ivory,12);
    legs.push({pivot,phase:i%2?Math.PI:0});
  }
  const tailPivot=new THREE.Group();tailPivot.position.set(-1.53,2.25,0);torso.add(tailPivot);
  tube(tailPivot,[[0,0,0],[-.12,-.38,0],[-.05,-.78,.03],[.13,-1.02,.06]],.05,mats.skinDark,16);
  sphere(tailPivot,[.13,-1.04,.06],[.1,.18,.1],mats.skinDark,12);

  // Metal weighing platform and glowing display.
  const platform=new THREE.Group();platform.position.set(0,0,1.1);scene.add(platform);
  const base=new THREE.Mesh(new THREE.BoxGeometry(5.1,.25,3.6),material(0x344f55,.4,.45));
  base.position.y=.16;base.castShadow=true;base.receiveShadow=true;platform.add(base);
  const deck=new THREE.Mesh(new THREE.BoxGeometry(4.98,.11,3.48),material(0xb4c9bd,.35,.3));
  deck.position.y=.34;deck.castShadow=true;platform.add(deck);
  for(const x of [-2,2])for(const z of [-1.25,1.25]){
    const foot=new THREE.Mesh(new THREE.BoxGeometry(.3,.52,.3),material(0x263e42,.4,.4));
    foot.position.set(x,-.18,z);platform.add(foot);
  }
  const displayMat=new THREE.MeshStandardMaterial({color:0x082923,emissive:0x08704b,emissiveIntensity:1.5});
  const display=new THREE.Mesh(new THREE.BoxGeometry(1.7,.43,.12),displayMat);
  display.position.set(0,.78,1.83);platform.add(display);
  const displayCanvas=document.createElement("canvas");displayCanvas.width=512;displayCanvas.height=128;
  const dctx=displayCanvas.getContext("2d");const displayTexture=new THREE.CanvasTexture(displayCanvas);
  displayTexture.colorSpace=THREE.SRGBColorSpace;
  const displayLabel=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.34),new THREE.MeshBasicMaterial({map:displayTexture}));
  displayLabel.position.set(0,.79,1.9);platform.add(displayLabel);
  function setDisplay(text){
    dctx.clearRect(0,0,512,128);dctx.fillStyle="#09251f";dctx.fillRect(0,0,512,128);
    dctx.font="bold 76px monospace";dctx.textAlign="center";dctx.textBaseline="middle";
    dctx.fillStyle="#72ffc0";dctx.shadowColor="#49ffac";dctx.shadowBlur=18;dctx.fillText(text,256,66);
    displayTexture.needsUpdate=true;
  }
  setDisplay("READY");

  // Floating golden pollen and colourful butterflies.
  const pollenCount=110,positions=new Float32Array(pollenCount*3);
  for(let i=0;i<pollenCount;i++){
    positions[i*3]=(Math.random()-.5)*25;positions[i*3+1]=Math.random()*7;
    positions[i*3+2]=(Math.random()-.5)*20;
  }
  const pollenGeo=new THREE.BufferGeometry();pollenGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));
  const pollen=new THREE.Points(pollenGeo,new THREE.PointsMaterial({color:0xffe6a0,size:.055,transparent:true,opacity:.8}));
  scene.add(pollen);
  const butterflies=[];
  for(let i=0;i<6;i++){
    const g=new THREE.Group();const wingMat=new THREE.MeshStandardMaterial({color:[0xffc04f,0xff72a7,0x55dcd4,0xb49aff][i%4],side:THREE.DoubleSide});
    const body=new THREE.Mesh(new THREE.CylinderGeometry(.02,.03,.24,7),material(0x293a32));g.add(body);
    const wings=[];
    for(const side of [-1,1]){
      const w=new THREE.Mesh(new THREE.SphereGeometry(.15,10,8),wingMat);
      w.scale.set(1.2,.72,.12);w.position.x=side*.13;g.add(w);wings.push({mesh:w,side});
    }
    g.position.set((Math.random()-.5)*13,1.2+Math.random()*3,(Math.random()-.5)*11);
    scene.add(g);butterflies.push({g,wings,phase:Math.random()*6});
  }
  const birds=[];
  for(let i=0;i<4;i++){
    const g=new THREE.Group();
    for(const side of [-1,1]){
      const wing=new THREE.Mesh(new THREE.PlaneGeometry(.4,.08),new THREE.MeshBasicMaterial({color:0x29443d,side:THREE.DoubleSide}));
      wing.position.x=side*.19;wing.rotation.z=side*.2;g.add(wing);
    }
    g.position.set(-12+i*6,5+i%2,-14);scene.add(g);birds.push({g,phase:i});
  }

  let playing=true,elapsed=0,speed=1,brightness=1,activeScene=0,last=performance.now(),recording=false,recorder,chunks=[];
  let cameraMode=0,dragging=false,lastX=0,lastY=0,azimuth=0,elevation=0;
  const caption=document.getElementById("caption");
  const status=document.getElementById("play-state");
  const outputStatus=document.querySelector(".ready");
  function updateSize(){
    const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);
    renderer.setSize(w,h,false);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
    camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  new ResizeObserver(updateSize).observe(canvas);
  updateSize();

  canvas.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener("pointerup",()=>dragging=false);
  canvas.addEventListener("pointermove",e=>{
    if(!dragging)return;
    azimuth+=(e.clientX-lastX)*.004;elevation=clamp(elevation+(e.clientY-lastY)*.003,-.25,.35);
    lastX=e.clientX;lastY=e.clientY;
  });
  canvas.addEventListener("wheel",e=>{
    camera.position.multiplyScalar(e.deltaY>0?1.045:.955);
    camera.position.clampLength(9,25);
  },{passive:true});

  function replay(){
    elapsed=0;elephant.position.set(-12,0,1.1);setDisplay("READY");outputStatus.textContent="READY";
    document.getElementById("scrub").value=0;
    document.getElementById("record-hint").textContent="Records the live 3D canvas as WebM.";
  }
  document.getElementById("restart").addEventListener("click",()=>{replay();playing=true;playBtn.textContent="Ⅱ";status.textContent="PLAYING";});
  playBtn.addEventListener("click",()=>{
    playing=!playing;playBtn.textContent=playing?"Ⅱ":"▶";
    playBtn.setAttribute("aria-label",playing?"Pause animation":"Play animation");
    status.textContent=playing?"PLAYING":"PAUSED";
  });
  scrub.addEventListener("input",()=>{elapsed=Number(scrub.value);});
  speedInput.addEventListener("input",()=>{
    speed=Number(speedInput.value);document.getElementById("speed-value").textContent=speed.toFixed(1)+"×";
  });
  brightnessInput.addEventListener("input",()=>{
    brightness=Number(brightnessInput.value)/100;
    document.getElementById("brightness-value").textContent=brightnessInput.value+"%";
    sun.intensity=3.1*brightness;hemi.intensity=2*brightness;
  });
  document.querySelectorAll(".scene").forEach(btn=>btn.addEventListener("click",()=>{
    activeScene=Number(btn.dataset.scene);
    document.querySelectorAll(".scene").forEach(b=>{
      b.classList.toggle("active",b===btn);b.querySelector(".scene-state").textContent=b===btn?"●":"○";
    });
    title.textContent=titles[activeScene];replay();
  }));
  const cameraViews=[
    new THREE.Vector3(0,5.2,16.8),
    new THREE.Vector3(4.4,4.2,9.6),
    new THREE.Vector3(0,8.5,19)
  ];
  let cameraTweenActive=false;
  document.getElementById("camera").addEventListener("click",()=>{
    cameraMode=(cameraMode+1)%3;
    const desired=cameraViews[cameraMode].clone().applyAxisAngle(new THREE.Vector3(0,1,0),azimuth);
    desired.y+=elevation*7;
    if(window.gsap){
      cameraTweenActive=true;
      window.gsap.to(camera.position,{x:desired.x,y:desired.y,z:desired.z,duration:1.15,ease:"power2.inOut",onComplete:()=>cameraTweenActive=false});
    }else camera.position.copy(desired);
    caption.textContent=["Cinematic wide view","Elephant close-up","Jungle overview"][cameraMode];
  });

  const voiceSelect=document.getElementById("voice-select");
  const voiceRate=document.getElementById("voice-rate");
  const voiceHint=document.getElementById("voice-hint");
  const synth=window.speechSynthesis;
  let deviceVoices=[];
  function loadVoices(){
    if(!synth){voiceSelect.innerHTML='<option value="">Speech synthesis unavailable</option>';voiceHint.textContent="Speech synthesis unavailable in this browser.";return;}
    deviceVoices=synth.getVoices();
    const hindi=deviceVoices.filter(v=>/^hi([-_]|$)/i.test(v.lang));
    const list=hindi.length?hindi:deviceVoices;
    voiceSelect.innerHTML="";
    if(!list.length){voiceSelect.innerHTML='<option value="">No device voices found</option>';voiceHint.textContent="No voices found yet. Try reloading after device voices finish loading.";return;}
    list.forEach(v=>{const o=document.createElement("option");o.value=String(deviceVoices.indexOf(v));o.textContent=v.name+" ("+v.lang+")";voiceSelect.appendChild(o);});
    voiceHint.textContent=hindi.length+" Hindi voice(s) found. Voice quality depends on the device speech engine.";
  }
  if(synth){loadVoices();synth.onvoiceschanged=loadVoices;}
  voiceRate.addEventListener("input",()=>document.getElementById("voice-rate-value").textContent=Number(voiceRate.value).toFixed(2)+"×");
  document.getElementById("speak").addEventListener("click",()=>{
    if(!synth){voiceHint.textContent="Speech synthesis is not supported.";return;}
    const narration=document.getElementById("narration-text").value.trim();
    if(!narration){voiceHint.textContent="Pehle narration likhein.";return;}
    synth.cancel();
    const utterance=new SpeechSynthesisUtterance(narration);
    const chosen=deviceVoices[Number(voiceSelect.value)];
    if(chosen)utterance.voice=chosen;
    utterance.lang=chosen?.lang||"hi-IN";utterance.rate=Number(voiceRate.value);utterance.pitch=1;utterance.volume=1;
    utterance.onstart=()=>voiceHint.textContent="Hindi narration preview playing…";
    utterance.onend=()=>voiceHint.textContent="Preview complete. This voice is not yet mixed into recorded video.";
    utterance.onerror=()=>voiceHint.textContent="Voice preview failed. Try another available voice.";
    synth.speak(utterance);
  });
  document.getElementById("stop-voice").addEventListener("click",()=>{synth?.cancel();voiceHint.textContent="Voice preview stopped.";});
  const narrationAudio=document.getElementById("narration-audio");
  const audioFile=document.getElementById("audio-file");
  let audioContext=null,audioSource=null,audioDestination=null,audioObjectUrl=null;
  audioFile.addEventListener("change",()=>{
    const file=audioFile.files?.[0];if(!file)return;
    if(audioObjectUrl)URL.revokeObjectURL(audioObjectUrl);
    audioObjectUrl=URL.createObjectURL(file);narrationAudio.src=audioObjectUrl;
    try{
      audioContext=audioContext||new AudioContext();
      if(!audioSource){
        audioSource=audioContext.createMediaElementSource(narrationAudio);
        audioDestination=audioContext.createMediaStreamDestination();
        audioSource.connect(audioContext.destination);
        audioSource.connect(audioDestination);
      }
      voiceHint.textContent="Audio loaded: "+file.name+". It can be included in the WebM recording.";
    }catch(err){voiceHint.textContent="Audio loaded, but this browser could not prepare the recording audio track.";}
  });
  document.getElementById("play-audio").addEventListener("click",async()=>{
    try{if(audioContext)await audioContext.resume();await narrationAudio.play();}
    catch(err){voiceHint.textContent="Select an audio file first, then try play again.";}
  });
  document.getElementById("stop-audio").addEventListener("click",()=>{narrationAudio.pause();narrationAudio.currentTime=0;});
  document.getElementById("apply-caption").addEventListener("click",()=>{
    const value=document.getElementById("caption-text").value.trim();
    if(value)caption.textContent=value;
  });
  recordBtn.addEventListener("click",()=>{
    if(recording){recorder.stop();return;}
    if(!canvas.captureStream||!window.MediaRecorder){
      recordHint.textContent="Canvas recording is not supported in this browser. Try a current desktop Chrome or Edge.";return;
    }
    const stream=canvas.captureStream(24);\n    if(audioDestination)audioDestination.stream.getAudioTracks().forEach(track=>stream.addTrack(track));\n    if(audioContext)audioContext.resume();\n    let mime="video/webm;codecs=vp9";
    if(!MediaRecorder.isTypeSupported(mime))mime="video/webm";
    try{
      chunks=[];recorder=new MediaRecorder(stream,{mimeType:mime});
      recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
      recorder.onstop=()=>{
        const blob=new Blob(chunks,{type:"video/webm"}),url=URL.createObjectURL(blob);
        const a=document.createElement("a");a.href=url;a.download="elephant-jungle-3d.webm";a.click();
        setTimeout(()=>URL.revokeObjectURL(url),1500);
        recordBtn.textContent="●  RECORD WEBM";recording=false;
        recordHint.textContent=audioDestination?"WebM saved with imported audio. MP4 conversion is a separate export step.":"Silent WebM saved. Import an MP3/WAV narration to record audio next time.";
      };
      recorder.start();recording=true;recordBtn.textContent="■  STOP & SAVE";
      recordHint.textContent=audioDestination?"Recording 3D preview with imported narration audio…":"Recording silent 3D preview… click stop when finished.";
    }catch(e){recordHint.textContent="Recording could not start in this browser.";}
  });

  function animate(now){
    requestAnimationFrame(animate);
    const dt=Math.min((now-last)/1000,.04);last=now;
    if(playing){elapsed=Math.min(12,elapsed+dt*speed);scrub.value=elapsed;}
    const t=elapsed,progress=t;
    const walk=activeScene===2&&progress<8.8;
    const arrival=clamp(progress/7.5,0,1);
    elephant.position.x=activeScene===2
      ?THREE.MathUtils.lerp(-12,-.15,THREE.MathUtils.smoothstep(arrival,0,1))
      :-0.15;
    elephant.position.z=1.1;
    elephant.position.y=walk?Math.abs(Math.sin(t*5))*.045:0;
    elephant.rotation.y=Math.sin(t*.35)*.025;
    torso.position.y=walk?Math.sin(t*10)*.035:0;
    legs.forEach((leg,i)=>leg.pivot.rotation.x=walk?Math.sin(t*5.2+leg.phase)*.34:Math.sin(t*1.1+leg.phase)*.012);
    head.rotation.x=Math.sin(t*1.1)*.035;head.rotation.z=Math.sin(t*.7)*.025;
    ears.forEach(e=>e.pivot.rotation.z=e.side*(.12+Math.sin(t*2.2)*.07));
    trunkLinks.forEach((link,i)=>{link.rotation.x=Math.sin(t*1.8+i*.32)*.1;link.rotation.z=Math.sin(t*1.5+i*.25)*.045;});
    tailPivot.rotation.z=Math.sin(t*2.2)*.18;
    swayingCanopies.forEach(c=>c.crown.rotation.z=Math.sin(t*.8+c.phase)*.025);
    clouds.forEach((c,i)=>{c.position.x=-9+((t*.12+i*5)%22);});
    butterflies.forEach(b=>{
      b.g.position.y+=Math.sin(t*2+b.phase)*.0015;
      b.g.position.x+=Math.sin(t*.5+b.phase)*.0018;
      b.wings.forEach(w=>w.mesh.rotation.y=Math.sin(t*15+b.phase)*.65*w.side);
    });
    birds.forEach(b=>{
      b.g.position.x+=dt*.35;if(b.g.position.x>15)b.g.position.x=-15;
      b.g.children.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.2+Math.sin(t*8+b.phase)*.3));
    });
    const p=pollenGeo.attributes.position;
    for(let i=0;i<pollenCount;i++){
      p.array[i*3+1]+=.002*Math.sin(t+i);
      p.array[i*3]+=.001*Math.cos(t*.5+i);
      if(p.array[i*3+1]>8)p.array[i*3+1]=.1;
    }
    p.needsUpdate=true;

    if(progress>9.3&&progress<11.4){setDisplay("SCANNING");document.getElementById("readout").textContent="SCANNING";outputStatus.textContent="MEASURING";caption.textContent="The digital platform is measuring the elephant.";}
    else if(progress>=11.4){setDisplay("5000 KG");document.getElementById("readout").textContent="5000 KG";outputStatus.textContent="SAMPLE";caption.textContent="Sample reading: 5,000 kg. Actual elephant weights vary.";}
    else if(progress>7){caption.textContent="The elephant settles onto the weighing platform.";}
    else if(activeScene===0){caption.textContent="Meet the gentle giant — explore the 3D character.";outputStatus.textContent="READY";}
    else if(activeScene===1){caption.textContent="Explore the layered jungle, detailed trees and drifting wildlife.";outputStatus.textContent="JUNGLE";}
    else{caption.textContent="Watch the elephant walk with articulated legs and a swinging trunk.";outputStatus.textContent="WALK CYCLE";}

    const target=new THREE.Vector3(0,2.25,0);
    const views=[
      new THREE.Vector3(0,5.2,16.8),
      new THREE.Vector3(4.4,4.2,9.6),
      new THREE.Vector3(0,8.5,19)
    ];
    const desired=views[cameraMode].clone().applyAxisAngle(new THREE.Vector3(0,1,0),azimuth);
    desired.y+=elevation*7;
    if(!cameraTweenActive)camera.position.lerp(desired,.045);camera.lookAt(target);
    renderer.render(scene,camera);
    document.getElementById("timecode").textContent="00:"+String(Math.floor(elapsed)).padStart(2,"0")+" / 00:12";
  }

  // Lightweight Lemo-inspired director prompt builder. It creates an agent brief;
  // rendering remains in the existing browser studio or a compatible coding agent.
  const buildDirectorPromptButton=document.getElementById("build-director-prompt");
  const copyDirectorPromptButton=document.getElementById("copy-director-prompt");
  const directorPromptOutput=document.getElementById("director-prompt");
  const directorHint=document.getElementById("director-hint");
  buildDirectorPromptButton?.addEventListener("click",()=>{
    const topic=document.getElementById("film-topic").value.trim();
    const style=document.getElementById("film-style").value;
    const duration=document.getElementById("film-duration").value;
    if(!topic){
      directorHint.textContent="Pehle film ka topic likhein, phir prompt banayein.";
      document.getElementById("film-topic").focus();
      return;
    }
    const styleRule=style.startsWith("Lemo-Opuscar")
      ? "First browse the official Lemo-Opuscar gallery (https://lemomo-ai.github.io/lemo-opuscar/), choose one suitable style, read that style's own guide, and report its name. Do not copy its demo film, characters, exact shots, assets, music or proprietary prompt text."
      : "Use "+style+" as the consistent visual language throughout the film. Define its palette, materials, line/shape language, composition, motion grammar, transitions and sound direction before animating.";
    const prompt=[
      "Act as a cinematic animation director, storyboard artist, camera operator, animator, sound designer and quality-control editor.",
      "PROJECT: Rahul's Animation Studio — original Hindi short film.",
      "TOPIC: "+topic,
      "TARGET DURATION: "+duration+".",
      "VISUAL STYLE: "+style+".",
      styleRule,
      "FORMAT: vertical 9:16, 1080×1920 delivery target, 30 fps; create lightweight previews first for a 4 GB RAM Windows laptop. Keep the current browser-first Three.js/GSAP prototype usable; do not install large local AI models or the full Lemo rendering stack by default.",
      "PRE-PRODUCTION: write a concise treatment, story arc, character/environment continuity bible, shot list with shot size/angle/movement/duration/purpose, beat sheet, narration, music and sound-cue map, and Hindi caption plan. Ask before full production only if an essential creative decision is missing.",
      "ANIMATION: use clear start pose, anticipation, main action, contact/weight response, follow-through, settle, secondary motion and readable facial reactions. Give every camera move a story purpose. Keep character proportions, props, lighting and screen direction consistent.",
      "TIMELINE: use one deterministic timeline for visuals, camera, narration, music, sound effects and captions. Each frame should be reproducible from time alone; seed any procedural randomness.",
      "AUDIO: natural Hindi narration (hi-IN), character-specific delivery, licensed/original music and foley, duck music under speech. Never clone a real person's voice without permission.",
      "CAPTIONS: bold, mobile-readable Hindi captions inside the 9:16 safe area, synced to phrases and kept clear of faces/action.",
      "QUALITY CONTROL: inspect key frames/contact sheets, watch the complete preview with audio, check continuity, hands/props, camera cuts, blank frames, caption timing, clipping and safe margins. Fix issues before delivery.",
      "DELIVER: treatment, storyboard/shot list, editable scene/source files, preview video, narration/audio assets, SRT captions, credits and exact run/export instructions. Clearly label anything that is a mock-up or not yet implemented.",
      "LICENSING: create original characters, shots, music and assets. Follow the exact upstream licence for any referenced code or media and retain required attribution."
    ].join("\n\n");
    directorPromptOutput.value=prompt;
    directorHint.textContent="Prompt ready. Copy it into your coding agent; the Lemo gallery link opens the style reference.";
  });
  copyDirectorPromptButton?.addEventListener("click",async()=>{
    const value=directorPromptOutput?.value||"";
    if(!value){directorHint.textContent="Pehle BUILD DIRECTOR PROMPT dabayein.";return;}
    try{
      await navigator.clipboard.writeText(value);
      directorHint.textContent="Production prompt copied.";
    }catch(err){
      directorPromptOutput.focus();directorPromptOutput.select();
      const copied=document.execCommand("copy");
      directorHint.textContent=copied?"Production prompt copied.":"Text selected — copy it manually.";
    }
  });

  replay();requestAnimationFrame(animate);
})();