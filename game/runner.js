// ================= MACERA YOLU =================
// Side-scrolling ride: the vehicle drives on its own, the child jumps over low things and ducks under high ones,
// and picks up things along the way. Two maps, three fixed levels each; levels open one after another.
const RUN_MAPS=[
 {id:"vadi",icon:"🦖",name:"Dinozor vadisi",vehicle:"jeep",
  pick:[{e:"🥚",tr:"yumurta",en:"Egg"},{e:"🦴",tr:"fosil",en:"Fossil"}],
  low:["rock","log"],high:["vine","ptero"]},
 {id:"maden",icon:"⛏️",name:"Maden",vehicle:"cart",
  pick:[{e:"💎",tr:"elmas",en:"Diamond"}],
  low:["crate","stone","gap"],high:["beam","bat"]},
];
// level = map + number; speed (screen widths per second) and length (seconds) grow with each level
const RUN_LEVELS=[];RUN_MAPS.forEach(m=>[0,1,2].forEach(i=>RUN_LEVELS.push({map:m,n:i+1,speed:.36+i*.07,secs:55+i*15,seed:(m.id==="vadi"?11:71)+i*13})));
const NUM_TR=n=>{const b=["","bir","iki","üç","dört","beş","altı","yedi","sekiz","dokuz"],o=["","on","yirmi","otuz","kırk","elli","altmış","yetmiş","seksen","doksan"];
  if(n===0)return "sıfır";if(n>=100)return "yüz"+(n%100?" "+NUM_TR(n%100):"");return (o[Math.floor(n/10)]+" "+b[n%10]).trim()};
const cap=s=>s[0].toLocaleUpperCase("tr")+s.slice(1);

function runStats(){const P=prof();P.run=P.run||{open:0,stars:{}};P.run.gold=P.run.gold||{};return P.run}
// each map's 9 golden pieces uncover a skeleton picture, tile by tile
const RUN_PUZZLE={vadi:"trex",maden:"triceratops"};
function puzzle(m){const S=runStats(),idx=RUN_LEVELS.map((L,i)=>L.map===m?i:-1).filter(i=>i>=0),src=`img/${RUN_PUZZLE[m.id]}_sk.jpg`;
  let t="";idx.forEach((li,row)=>[0,1,2].forEach(g=>{const on=(S.gold[li]||[])[g];t+=`<i class="pz ${on?"on":""}" style="background-image:${on?`url(${src})`:"none"};background-position:${g*50}% ${row*50}%"></i>`}));
  return `<div class="puzzle" aria-label="Altın parça yapbozu">${t}</div>`}
function runMenu(){
  const S=runStats();
  view(`<div class="screen"><div class="bar">${homeBtn}${kidFace(who)}<div class="grow"></div>${sayBtn}</div>
    <div class="runmaps">${RUN_MAPS.map(m=>`<div class="runmap run-${m.id}"><span class="rmicon">${m.icon}</span>${puzzle(m)}<div class="rlevels">
      ${RUN_LEVELS.map((L,i)=>L.map!==m?"":`<button class="btn rlevel ${i>S.open?"locked":""}" data-a="lvl" data-v="${i}"><span class="rn">${i>S.open?"🔒":L.n}</span><span class="rs">${"⭐".repeat(S.stars[i]||0)}</span></button>`).join("")}
    </div></div>`).join("")}</div></div>`,
  {home:()=>go(""),again:ask,lvl(i){i=+i;if(i>S.open){sfx("no");return say(["Bu bölüm kilitli. Önce önceki bölümü bitir!"])}sfx("ok");runGame(i)}});
  function ask(){const L=RUN_LEVELS[Math.min(S.open,RUN_LEVELS.length-1)];say(["Macera yolu!",`${L.map.name}, ${NUM_TR(L.n)}. bölüm seni bekliyor!`])}
  ask();
}

function runGame(li){
  const L=RUN_LEVELS[li],M=L.map,S=runStats();
  view(`<div class="run-screen run-${M.id}"><canvas id="rc"></canvas>
    <div class="hud-top"><div class="hudl"><button class="btn icon" data-a="back" aria-label="Geri">🏠</button>${kidFace(who)}</div>
      <div class="hearts"><span>❤️</span><span>❤️</span><span>❤️</span></div>
      <div class="picks">${M.pick.map(p=>`<span class="pk"><i>${p.e}</i><b>0</b></span>`).join("")}</div></div>
    <div class="runprog"><div class="fill"></div><span class="cp" style="left:33.3%">🚩</span><span class="cp" style="left:66.6%">🚩</span><span class="flag">🏁</span></div>
    <div class="warn" hidden><span class="wi"></span><span class="wa"></span></div><div class="hand" hidden>👇</div>
    <button class="btn runbtn duck" aria-label="Eğil">⬇️</button><button class="btn runbtn jump" aria-label="Zıpla">⬆️</button></div>`,
  {back:()=>runMenu()});
  const cv=app.querySelector("#rc"),ctx=cv.getContext("2d"),heartEls=[...app.querySelectorAll(".hearts span")],pickEls=[...app.querySelectorAll(".pk b")],fillEl=app.querySelector(".runprog .fill"),warnEl=app.querySelector(".warn"),handEl=app.querySelector(".hand"),cpEls=[...app.querySelectorAll(".runprog .cp")];
  let dpr=1,W=0,H=0;
  function resize(){dpr=Math.min(2,window.devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);buildBg()}

  // ---- fixed level layout from the level's seed: same level, same road every time ----
  let seed=L.seed;const rnd1=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
  const total=L.speed*L.secs; // in screen widths
  const things=[]; // {x (screen widths), kind, ...}
  let x=1.2;
  while(x<total-1){
    const kindLow=rnd1()<.6;
    const kind=kindLow?M.low[Math.floor(rnd1()*M.low.length)]:M.high[Math.floor(rnd1()*M.high.length)];
    things.push({x,kind,low:kindLow,hit:false});
    // treats: an arc over low things (reward for jumping), a line under high ones (reward for ducking)
    const p=M.pick[Math.floor(rnd1()*M.pick.length)];
    if(kindLow)for(let k=-2;k<=2;k++)things.push({x:x+k*.045,pick:p,arc:1-Math.abs(k)/3});
    else for(let k=-2;k<=2;k++)things.push({x:x+k*.05,pick:p,arc:-.2});
    // free stretch with a few treats on the ground
    const gapW=L.speed*(1.5+rnd1()*1.3);
    for(let k=1;k<4;k++)if(rnd1()<.5)things.push({x:x+gapW*k/4,pick:M.pick[Math.floor(rnd1()*M.pick.length)],arc:0});
    x+=gapW;
  }
  const GOLD={e:M.id==="vadi"?"🦴":"💎",tr:"altın parça"};
  [.25,.55,.85].forEach((f,gi)=>{const ob=things.filter(t=>!t.pick).reduce((a,t)=>Math.abs(t.x-total*f)<Math.abs(a.x-total*f)?t:a);
    const gx=ob.x+(ob.low?0:.02);for(let i=things.length-1;i>=0;i--)if(things[i].pick&&Math.abs(things[i].x-gx)<.03)things.splice(i,1);
    things.push({x:gx,pick:GOLD,gold:true,gi,arc:ob.low?1.05:-.2})});
  things.sort((a,b)=>a.x-b.x);
  const picksTotal=M.pick.map(p=>things.filter(t=>t.pick===p).length),got=M.pick.map(()=>0),goldGot=[false,false,false];

  // ---- player ----
  const pl={y:0,vy:0,duckUntil:0,hurtAt:-1e9,held:false,jumpBuf:0,helmet:false};
  const CPS=[total/3,total*2/3],CHASE=total-L.speed*11;let chasing=false;let lastCp=0,cpFails={},speedMul=1,ts=1,tsTarget=1,introduced=new Set(),teach=null,warned=null,fx=[];
  const ICON={rock:"🪨",log:"🪵",crate:"📦",stone:"🪨",gap:"🕳️",vine:"🌿",ptero:"🦅",beam:"🪵",bat:"🦇"};
  let hearts=3,dist=0,last=performance.now(),raf=0,over=false,nextName=0,said=new Set(),fallAt=0;
  const GROUND=()=>H*.8;
  function jump(){if(over)return;if(pl.y===0){pl.vy=-H*1.75;sfx2(520,780,.12)}else pl.jumpBuf=performance.now()+200}
  function duck(){if(!over){pl.duckUntil=performance.now()+700;if(pl.y<0)pl.vy=Math.max(pl.vy,H*1.6);sfx2(360,240,.1)}}
  const jb=app.querySelector(".runbtn.jump"),db=app.querySelector(".runbtn.duck");
  jb.addEventListener("pointerdown",e=>{e.preventDefault();jump()});db.addEventListener("pointerdown",e=>{e.preventDefault();pl.held=true;duck()});["pointerup","pointercancel","pointerleave"].forEach(ev=>db.addEventListener(ev,()=>{if(pl.held)pl.duckUntil=Math.max(pl.duckUntil,performance.now()+150);pl.held=false}));
  // swipes on the picture work too: up = jump, down = duck, a simple tap = jump
  let sy=null;cv.addEventListener("pointerdown",e=>{sy=e.clientY});cv.addEventListener("pointerup",e=>{if(sy==null)return;const d=e.clientY-sy;sy=null;if(d>40)duck();else jump()});
  function sfx2(f1,f2,len){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type="triangle";o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+len);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+len+.05);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+len+.08)}catch(_){}}

  // ---- backgrounds: drawn once into wide strips, then scrolled at different speeds ----
  let bg=[];
  function strip(w,h,paint){const c=document.createElement("canvas");c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const g=c.getContext("2d");g.scale(dpr,dpr);paint(g,w,h);return c}
  function buildBg(){if(!W)return;const w=W*2;
    if(M.id==="vadi")bg=[
      {k:.08,c:strip(w,H,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#ffb46b");s.addColorStop(.55,"#ffe0a8");s.addColorStop(1,"#f6d39b");g.fillStyle=s;g.fillRect(0,0,w,h);
        g.fillStyle="#fff2c4";g.beginPath();g.arc(w*.2,h*.22,h*.08,0,7);g.fill();g.arc(w*.7,h*.22,h*.08,0,7);
        for(const vx of [.35,.85]){g.fillStyle="#8a5a4a";g.beginPath();g.moveTo(w*(vx-.12),h*.62);g.lineTo(w*(vx-.02),h*.3);g.lineTo(w*(vx+.02),h*.3);g.lineTo(w*(vx+.12),h*.62);g.fill();
          g.fillStyle="#e2593a";g.beginPath();g.moveTo(w*(vx-.02),h*.3);g.lineTo(w*(vx+.02),h*.3);g.lineTo(w*(vx+.01),h*.36);g.lineTo(w*(vx-.015),h*.38);g.fill();
          g.fillStyle="rgba(120,110,110,.35)";for(let i=0;i<4;i++){g.beginPath();g.arc(w*vx+i*h*.02,h*(.27-i*.05),h*(.03+i*.012),0,7);g.fill()}}})},
      {k:.25,c:strip(w,H,(g,w,h)=>{g.fillStyle="#9fbf6a";g.beginPath();g.moveTo(0,h*.72);for(let i=0;i<=8;i++)g.quadraticCurveTo(w*(i/8-.06),h*(.55+(i%2)*.06),w*i/8,h*.66);g.lineTo(w,h);g.lineTo(0,h);g.fill();
        g.font=`${h*.16}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;g.textBaseline="bottom";g.globalAlpha=.55;g.fillText("🦕",w*.15,h*.7);g.fillText("🦕",w*.62,h*.69);g.globalAlpha=1})},
      {k:.55,c:strip(w,H,(g,w,h)=>{for(let i=0;i<7;i++){const px=w*(i+.3)/7,b=h*.8;g.strokeStyle="#7a5a32";g.lineWidth=h*.018;g.beginPath();g.moveTo(px,b);g.quadraticCurveTo(px+h*.03,b-h*.15,px+h*.01,b-h*.28);g.stroke();
        g.fillStyle=i%2?"#3f8f3a":"#4ea446";for(let a=0;a<6;a++){g.beginPath();g.ellipse(px+h*.01+Math.cos(a)*h*.06,b-h*.28+Math.sin(a)*h*.02,h*.08,h*.025,a,0,7);g.fill()}}})}];
    else bg=[
      {k:.08,c:strip(w,H,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#1d1410");s.addColorStop(1,"#3b2a1e");g.fillStyle=s;g.fillRect(0,0,w,h);
        for(let i=0;i<40;i++){const px=(i*97%100)/100*w,py=(i*53%70)/100*h;g.fillStyle=["#5fd3ff","#b98cff","#7dffb3"][i%3];g.globalAlpha=.55;g.beginPath();g.moveTo(px,py-h*.02);g.lineTo(px+h*.01,py);g.lineTo(px,py+h*.02);g.lineTo(px-h*.01,py);g.fill()}g.globalAlpha=1})},
      {k:.55,c:strip(w,H,(g,w,h)=>{for(let i=0;i<5;i++){const px=w*(i+.5)/5;g.fillStyle="#6b4424";g.fillRect(px-h*.02,h*.12,h*.04,h*.68);g.fillRect(px-h*.12,h*.12,h*.24,h*.04);
        const gl=g.createRadialGradient(px+h*.06,h*.24,0,px+h*.06,h*.24,h*.12);gl.addColorStop(0,"rgba(255,210,120,.65)");gl.addColorStop(1,"rgba(255,210,120,0)");g.fillStyle=gl;g.beginPath();g.arc(px+h*.06,h*.24,h*.12,0,7);g.fill();
        g.fillStyle="#ffcf6b";g.fillRect(px+h*.045,h*.21,h*.03,h*.05)}})}];
  }
  resize();window.addEventListener("resize",resize);

  // ---- emoji sprites ----
  const spr={};function es(e){if(spr[e])return spr[e];const px=96,c=document.createElement("canvas");c.width=c.height=px;const g=c.getContext("2d");g.font=`${px*.8}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(e,px/2,px*.53);return spr[e]=c}
  const kidIm=new Image();kidIm.src=KIDS[who].img;

  // ---- obstacles: size/position in units of H; low ones are jumped, high ones are ducked ----
  function obsBox(t,sx){const G=GROUND();
    switch(t.kind){
      case "rock":return {x:sx-H*.06,y:G-H*.11,w:H*.12,h:H*.11};
      case "log":return {x:sx-H*.075,y:G-H*.08,w:H*.15,h:H*.08};
      case "crate":return {x:sx-H*.06,y:G-H*.12,w:H*.12,h:H*.12};
      case "stone":return {x:sx-H*.05,y:G-H*.14,w:H*.1,h:H*.14};
      case "gap":return {x:sx-H*.08,y:G,w:H*.16,h:H*.2,gap:true};
      case "vine":return {x:sx-H*.06,y:0,w:H*.12,h:G-H*.27};
      case "ptero":return {x:sx-H*.09,y:G-H*.37,w:H*.18,h:H*.11};
      case "beam":return {x:sx-H*.1,y:0,w:H*.2,h:G-H*.27};
      case "bat":return {x:sx-H*.06,y:G-H*.37,w:H*.12,h:H*.11};
    }}
  function drawObs(t,b,now){const G=GROUND();ctx.save();
    switch(t.kind){
      case "rock":ctx.fillStyle="#8d8a86";ctx.beginPath();ctx.ellipse(b.x+b.w/2,G-b.h*.45,b.w/2,b.h*.6,0,Math.PI,0);ctx.fill();ctx.fillStyle="#a9a6a1";ctx.beginPath();ctx.ellipse(b.x+b.w*.4,G-b.h*.65,b.w*.2,b.h*.15,0,0,7);ctx.fill();break;
      case "log":ctx.fillStyle="#7a4b24";ctx.fillRect(b.x,b.y,b.w,b.h);ctx.fillStyle="#c98a4b";ctx.beginPath();ctx.ellipse(b.x+b.w,b.y+b.h/2,b.h*.3,b.h/2,0,0,7);ctx.fill();ctx.strokeStyle="#7a4b24";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(b.x+b.w,b.y+b.h/2,b.h*.15,b.h*.25,0,0,7);ctx.stroke();break;
      case "crate":ctx.fillStyle="#a8743a";ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeStyle="#6b4420";ctx.lineWidth=H*.012;ctx.strokeRect(b.x,b.y,b.w,b.h);ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x+b.w,b.y+b.h);ctx.moveTo(b.x+b.w,b.y);ctx.lineTo(b.x,b.y+b.h);ctx.stroke();break;
      case "stone":ctx.fillStyle="#6d6258";ctx.beginPath();ctx.moveTo(b.x,G);ctx.lineTo(b.x+b.w*.35,b.y);ctx.lineTo(b.x+b.w*.7,b.y+b.h*.3);ctx.lineTo(b.x+b.w,G);ctx.fill();ctx.fillStyle="#9de3ff";ctx.beginPath();ctx.moveTo(b.x+b.w*.4,b.y+b.h*.3);ctx.lineTo(b.x+b.w*.5,b.y+b.h*.1);ctx.lineTo(b.x+b.w*.55,b.y+b.h*.4);ctx.fill();break;
      case "gap":ctx.fillStyle="#0d0906";ctx.fillRect(b.x,G-2,b.w,H-G+4);break;
      case "vine":{ctx.strokeStyle="#3f7d2e";ctx.lineWidth=H*.012;for(let k=0;k<3;k++){const vx=b.x+b.w*(.2+k*.3);ctx.beginPath();ctx.moveTo(vx,0);ctx.quadraticCurveTo(vx+Math.sin(now/400+k)*H*.02,b.h*.5,vx,b.h);ctx.stroke();
        ctx.fillStyle="#5fae45";for(let l=1;l<6;l++){ctx.beginPath();ctx.ellipse(vx+(l%2?1:-1)*H*.018,b.h*l/6,H*.022,H*.01,(l%2?.6:-.6),0,7);ctx.fill()}}break}
      case "ptero":{const fl=Math.sin(now/120)*b.h*.4;ctx.fillStyle="#b2603a";ctx.beginPath();ctx.moveTo(b.x,b.y+b.h/2+fl);ctx.lineTo(b.x+b.w/2,b.y+b.h/2);ctx.lineTo(b.x+b.w,b.y+b.h/2+fl);ctx.lineTo(b.x+b.w/2,b.y+b.h*.75);ctx.fill();
        ctx.fillStyle="#8a4426";ctx.beginPath();ctx.ellipse(b.x+b.w/2,b.y+b.h*.6,b.w*.12,b.h*.18,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(b.x+b.w*.42,b.y+b.h*.55);ctx.lineTo(b.x+b.w*.15,b.y+b.h*.45);ctx.lineTo(b.x+b.w*.42,b.y+b.h*.62);ctx.fill();break}
      case "beam":ctx.fillStyle="#7b4f2a";ctx.fillRect(b.x,b.h-H*.07,b.w,H*.07);ctx.fillRect(b.x+b.w*.1,0,H*.03,b.h);ctx.fillRect(b.x+b.w*.9-H*.03,0,H*.03,b.h);ctx.fillStyle="#f6c843";ctx.fillRect(b.x,b.h-H*.025,b.w,H*.012);break;
      case "bat":ctx.drawImage(es("🦇"),b.x,b.y+Math.sin(now/150)*H*.02,b.w,b.h);break;
    }ctx.restore()}

  // ---- the vehicle with the child in it ----
  const PX=()=>W*.22;
  function playerBox(now){const ducking=(pl.held||now<pl.duckUntil)&&pl.y===0,G=GROUND(),h=ducking?H*.17:H*.3;return {x:PX()-H*.1,y:G+pl.y-h,w:H*.2,h,ducking}}
  function drawPlayer(now){
    const G=GROUND(),x=PX(),y=G+pl.y,b=playerBox(now),hurt=now-pl.hurtAt<1200&&Math.floor(now/100)%2;if(hurt)ctx.globalAlpha=.45;
    const col=who==="aslan"?"#2f5fd0":"#d9781a",wheel=(dist*W/(H*.05))%(Math.PI*2);
    // child: upper body above the vehicle (lower when ducking)
    if(kidIm.complete&&kidIm.naturalWidth){const sh=kidIm.naturalHeight*.48,sw=kidIm.naturalWidth,dh=b.ducking?H*.1:H*.2,dw=dh*sw/sh;ctx.drawImage(kidIm,0,0,sw,sh,x-dw/2-H*.01,y-H*.08-dh+(b.ducking?H*.03:0),dw,dh)}
    if(M.vehicle==="jeep"){ctx.fillStyle=col;rr(x-H*.13,y-H*.1,H*.26,H*.07,H*.02);ctx.fill();ctx.fillStyle="#1d2630";rr(x+H*.04,y-H*.14,H*.07,H*.05,H*.01);ctx.fill();ctx.fillStyle="#9fd8ff";ctx.fillRect(x+H*.05,y-H*.135,H*.05,H*.03);
      ctx.strokeStyle="#333";ctx.lineWidth=H*.012;ctx.beginPath();ctx.moveTo(x-H*.1,y-H*.1);ctx.lineTo(x-H*.08,y-H*.2);ctx.lineTo(x+H*.02,y-H*.2);ctx.lineTo(x+H*.04,y-H*.1);if(!b.ducking)ctx.stroke();
      ctx.fillStyle="#ffe27a";ctx.beginPath();ctx.arc(x+H*.125,y-H*.075,H*.012,0,7);ctx.fill()}
    else{ctx.fillStyle="#7c858f";ctx.beginPath();ctx.moveTo(x-H*.12,y-H*.13);ctx.lineTo(x+H*.12,y-H*.13);ctx.lineTo(x+H*.1,y-H*.035);ctx.lineTo(x-H*.1,y-H*.035);ctx.fill();ctx.fillStyle=col;ctx.fillRect(x-H*.12,y-H*.13,H*.24,H*.025)}
    for(const wx of [-.075,.075]){ctx.fillStyle="#1b1b1b";ctx.beginPath();ctx.arc(x+wx*H,y-H*.03,H*.035,0,7);ctx.fill();ctx.strokeStyle="#bbb";ctx.lineWidth=H*.008;ctx.beginPath();ctx.moveTo(x+wx*H,y-H*.03);ctx.lineTo(x+wx*H+Math.cos(wheel)*H*.025,y-H*.03+Math.sin(wheel)*H*.025);ctx.stroke()}
    ctx.globalAlpha=1}
  function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}

  function hit(now,why){if(now-pl.hurtAt<1200||over)return;pl.hurtAt=now;
    const x=PX(),y=GROUND()+pl.y-H*.12;for(let i=0;i<10;i++)fx.push({t:now,x,y,vx:(Math.random()-.5)*H*.9,vy:-Math.random()*H*.5,dust:true});
    sfx("no");
    if(pl.helmet){pl.helmet=false;say(["Kask korudu!"]);return}
    hearts--;heartEls[hearts]&&heartEls[hearts].classList.add("lost");
    if(hearts<=0){respawn(now);return}
    say([rnd(["Ups!","Hoppala!","Aman!"])])}
  // all hearts gone: a tow truck brings him back to the last flag; after two tries there, a bit slower and a helmet
  function respawn(now){
    over=true;cpFails[lastCp]=(cpFails[lastCp]||0)+1;
    const help=cpFails[lastCp]>=2;
    say(["Çekici geldi!",lastCp?"Bayraktan devam!":"Baştan başlıyoruz!",...(help?["Sana bir kask verdim!"]:[])]);
    setTimeout(()=>{if(done)return;
      dist=Math.max(0,lastCp-L.speed*.6);hearts=3;heartEls.forEach(e=>e.classList.remove("lost"));pl.y=0;pl.vy=0;pl.hurtAt=performance.now();
      for(const t of things)if(t.x>dist-.05&&!t.pick){t.done=false;t.hit=false}
      if(help){speedMul=.9;pl.helmet=true}
      over=false;last=performance.now()},1300);
  }
  function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}

  function update(dt,now){
    ts+=(tsTarget-ts)*Math.min(1,dt*8);dt*=ts;
    if(!chasing&&dist>=CHASE){chasing=true;sfx2(220,110,.5);say([M.id==="vadi"?"Dost Ti Reks oyun oynamak istiyor! Kaç kaç!":"Eyvah, kocaman bir kaya yuvarlanıyor! Hızlan!"])}
    dist+=L.speed*speedMul*(chasing?1.12:1)*dt;
    // jump physics
    if(pl.y<0||pl.vy<0){pl.vy+=H*4.4*dt;pl.y+=pl.vy*dt;if(pl.y>=0){pl.y=0;pl.vy=0;if(now<pl.jumpBuf){pl.jumpBuf=0;pl.vy=-H*1.75;sfx2(520,780,.12)}}}
    // checkpoints
    CPS.forEach((c,i)=>{if(dist>=c&&lastCp<c){lastCp=c;cpEls[i].classList.add("on");sfx2(660,990,.15);say(["Bayrak!"])}});
    // warnings: the next obstacle shows at the edge ~2 s ahead, its button glows ~1 s ahead;
    // the first time each kind appears the game slows down and a hand points at the right button
    const v=L.speed*speedMul*W,nx=things.find(t=>!t.pick&&!t.done&&!t.hit&&(t.x-dist)*W>-H*.1);
    if(nx){const tt=(nx.x-dist)*W/v,btn=nx.low?jb:db,other=nx.low?db:jb;
      if(tt<2.2&&tt>.05){if(warned!==nx){warned=nx;sfx2(nx.low?660:440,nx.low?880:330,.1)}warnEl.hidden=tt<.9;warnEl.firstChild.textContent=ICON[nx.kind];warnEl.lastChild.textContent=nx.low?"⬆️":"⬇️"}else warnEl.hidden=true;
      btn.classList.toggle("hint",tt<1.1&&tt>-.2);other.classList.remove("hint");
      if(!introduced.has(nx.kind)&&tt<1.2){introduced.add(nx.kind);teach=nx;tsTarget=.3;handEl.hidden=false;handEl.className="hand "+(nx.low?"atjump":"atduck");say([nx.low?"Zıpla!":"Eğil!"])}}
    else{warnEl.hidden=true;jb.classList.remove("hint");db.classList.remove("hint")}
    if(teach&&((teach.x-dist)*W<-H*.25||teach.hit)){teach=null;tsTarget=1;handEl.hidden=true}
    const pb=playerBox(now);
    for(const t of things){if(t.done)continue;const sx=(t.x-dist)*W+PX();if(sx<-W*.2){t.done=true;continue}if(sx>W*1.2)break;
      if(t.pick){const py=GROUND()-H*.12-(t.arc>0?t.arc*H*.3:t.arc<0?-H*.02:0),s=H*.07;const box={x:sx-s/2,y:py-s/2,w:s,h:s};t.box=box;
        if(overlap(pb,box)&&t.gold){t.done=true;goldGot[t.gi]=true;sfx2(990,1760,.25);say(["Altın parça!"]);continue}
        if(overlap(pb,box)){t.done=true;const i=M.pick.indexOf(t.pick);got[i]++;pickEls[i].textContent=got[i];sfx2(880,1320,.08);
          if(!said.has(i)&&now>nextName){said.add(i);nextName=now+1500;say([cap(t.pick.tr)+"!",{t:t.pick.en+"!",lang:"en-US"}])}}continue}
      const b=obsBox(t,sx);t.box=b;
      if(b.gap){if(pl.y===0&&pb.x+pb.w*.3>b.x&&pb.x+pb.w*.7<b.x+b.w&&!t.hit){t.hit=true;hit(now,"gap");pl.vy=-H*1.2;pl.y=-1}continue}
      const ib={x:b.x+b.w*.12,y:b.y+b.h*.12,w:b.w*.76,h:b.h*.76};if(!t.hit&&overlap({x:pb.x+pb.w*.2,y:pb.y+pb.h*.15,w:pb.w*.6,h:pb.h*.75},ib)){t.hit=true;hit(now)}}
    fillEl.style.width=Math.min(100,dist/total*100)+"%";
    if(dist>=total&&!over){over=true;finish(true)}
  }
  function draw(now){
    ctx.setTransform(dpr,0,0,dpr,0,0);
    for(const l of bg){const w=l.c.width/dpr,off=((dist*W*l.k)%w+w)%w;ctx.drawImage(l.c,-off,0,w,H);ctx.drawImage(l.c,w-off,0,w,H)}
    const G=GROUND();
    if(M.id==="vadi"){ctx.fillStyle="#b8875a";ctx.fillRect(0,G,W,H-G);ctx.fillStyle="#6fae4a";ctx.fillRect(0,G-H*.012,W,H*.03);ctx.fillStyle="rgba(90,60,30,.25)";const o=(dist*W)%(H*.12);for(let i=-1;i<W/(H*.12)+1;i++)ctx.fillRect(i*H*.12-o,G+H*.08,H*.05,H*.012)}
    else{ctx.fillStyle="#3a2c22";ctx.fillRect(0,G,W,H-G);const o=(dist*W)%(H*.09);ctx.fillStyle="#5a3c22";for(let i=-1;i<W/(H*.09)+1;i++)ctx.fillRect(i*H*.09-o,G+H*.005,H*.035,H*.03);ctx.fillStyle="#b9c0c8";ctx.fillRect(0,G-H*.008,W,H*.012)}
    for(const t of things){if(t.done||!t.box)continue;const sx=(t.x-dist)*W+PX();if(sx<-W*.2)continue;if(sx>W*1.2)break;
      if(t.pick){const b=t.box,bob=Math.sin(now/250+t.x*40)*H*.008;
        if(t.gold){const cx=b.x+b.w/2,cy=b.y+b.h/2+bob,gl=ctx.createRadialGradient(cx,cy,0,cx,cy,b.w*1.3);gl.addColorStop(0,"rgba(255,215,60,.95)");gl.addColorStop(1,"rgba(255,215,60,0)");ctx.fillStyle=gl;ctx.beginPath();ctx.arc(cx,cy,b.w*1.3*(1+.1*Math.sin(now/150)),0,7);ctx.fill();ctx.drawImage(es(t.pick.e),b.x-b.w*.15,b.y+bob-b.h*.15,b.w*1.3,b.h*1.3)}
        else ctx.drawImage(es(t.pick.e),b.x,b.y+bob,b.w,b.h)}else drawObs(t,t.box,now)}
    if(chasing){const k=Math.min(1,(dist-CHASE)/(total-CHASE)),cx=PX()-W*.17+W*.1*k,G2=GROUND();
      if(M.id==="vadi"){const sz=H*.42,st=Math.abs(Math.sin(now/110))*H*.02;ctx.save();ctx.translate(cx,G2-sz/2-st);ctx.scale(-1,1);ctx.drawImage(es("🦖"),-sz/2,-sz/2,sz,sz);ctx.restore()}
      else{const r=H*.17,an=dist*W/r;ctx.save();ctx.translate(cx,G2-r);ctx.rotate(an);ctx.fillStyle="#857a70";ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.strokeStyle="#5d544c";ctx.lineWidth=H*.012;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(r*.2,0,r*(.3+i*.2),i,i+1.6);ctx.stroke()}ctx.restore()}}
    for(const c of CPS){const cx=(c-dist)*W+PX();if(cx>-H*.2&&cx<W*1.2){ctx.font=`${H*.12}px "Apple Color Emoji",sans-serif`;ctx.textBaseline="bottom";ctx.fillText("🚩",cx,G)}}
    // bump: the vehicle wobbles, dust puffs out, stars circle his head
    const bump=Math.max(0,1-(now-pl.hurtAt)/700);
    ctx.save();if(bump>0){ctx.translate(PX(),G);ctx.rotate(Math.sin(now/40)*.08*bump);ctx.translate(-PX(),-G)}drawPlayer(now);ctx.restore();
    fx=fx.filter(p=>now-p.t<600);for(const p of fx){const a=(now-p.t)/600;ctx.globalAlpha=1-a;ctx.fillStyle="#c9b89d";ctx.beginPath();ctx.arc(p.x+p.vx*a,p.y+p.vy*a+H*.3*a*a,H*.02*(1+a*2),0,7);ctx.fill()}ctx.globalAlpha=1;
    const dz=now-pl.hurtAt;if(dz<1200){const hx=PX(),hy=GROUND()+pl.y-H*.33;for(let i=0;i<3;i++){const an=now/180+i*2.1;ctx.drawImage(es("⭐"),hx+Math.cos(an)*H*.07-H*.02,hy+Math.sin(an)*H*.02-H*.02,H*.04,H*.04)}}
    if(pl.helmet){ctx.drawImage(es("⛑️"),PX()-H*.045,GROUND()+pl.y-H*.36,H*.08,H*.08)}
    // finish flag
    const flagX=(total-dist)*W+PX();if(flagX<W*1.2){ctx.font=`${H*.18}px "Apple Color Emoji",sans-serif`;ctx.textBaseline="bottom";ctx.fillText("🏁",flagX,G)}
  }
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!over)update(dt,now);draw(now);if(!done)raf=requestAnimationFrame(frame)}
  let done=false;raf=requestAnimationFrame(t=>{last=t;frame(t)});
  onLeave=()=>{done=true;over=true;cancelAnimationFrame(raf);window.removeEventListener("resize",resize);save()};
  window.__run={things,pl,get hearts(){return hearts},finish:ok=>finish(ok),get dist(){return dist},set dist(v){dist=v}}; // test hook
  say([`${M.name}! ${cap(NUM_TR(L.n))}. bölüm!`,"Zıplamak için yukarı, eğilmek için aşağı düğmesine bas!"]);

  function finish(ok){
    done=true;cancelAnimationFrame(raf);
    const frac=got.reduce((a,b)=>a+b,0)/Math.max(1,picksTotal.reduce((a,b)=>a+b,0)),stars=ok?(frac>=.8?3:frac>=.5?2:1):0;
    const gs=S.gold[li]=S.gold[li]||[false,false,false];goldGot.forEach((g,i)=>{if(g)gs[i]=true});
    if(ok){S.stars[li]=Math.max(S.stars[li]||0,stars);if(S.open===li&&li+1<RUN_LEVELS.length)S.open=li+1}save();
    const next=ok&&RUN_LEVELS[li+1];
    const counts=M.pick.map((p,i)=>`${NUM_TR(got[i])} ${p.tr}`).join(", ");
    view(`<div class="screen result">
      <div class="winrow">${kidImg(who,"cheer")}<div class="wincol">
        <div class="stars">${[0,1,2].map(k=>`<span class="${k<stars?"":"off"}">⭐</span>`).join("")}</div>
        <div class="newtoys">${M.pick.map((p,i)=>`${p.e} ${got[i]}`).join("&nbsp;&nbsp;")}</div>
        <div class="golds">${goldGot.map(g=>`<span class="${g?"":"off"}">${GOLD.e}</span>`).join("")}</div></div></div>
      <div class="row"><button class="btn" data-a="again" aria-label="Tekrar">🔁</button>${next?`<button class="btn nextmap" data-a="next" aria-label="Sonraki bölüm">${next.map.icon}➡️</button>`:""}<button class="btn" data-a="menu" aria-label="Bölümler">🗺️</button><button class="btn" data-a="home" aria-label="Ana ekran">🏠</button></div></div>`,
    {again:()=>runGame(li),next:()=>runGame(li+1),menu:runMenu,home:()=>go("")});
    if(ok){sfx("win");burst(app.querySelector(".stars"))}
    const gn=goldGot.filter(Boolean).length;
    say([M.id==="vadi"?"Ti Reks yetişti ve seni yaladı! Hihi!":"Kaya kenara yuvarlandı, kurtuldun!","Bitti! Harikasın!",...(gn?[`${cap(NUM_TR(gn))} altın parça buldun! Yapbozuna eklendi!`]:[]),cap(counts)+" topladın!",...(next&&next.map!==M?[next.map.name+" haritası açıldı!"]:[])]);
  }
}
