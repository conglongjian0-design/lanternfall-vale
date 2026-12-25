// Lanternfall Vale — a complete open-world courier adventure. v2.0
// Explore 6 districts on foot or by horse-cart, follow the golden route,
// complete 6 main quests + 18 side quests, light 7 beacons, visit
// 40 named landmarks, collect 30 star shards, talk to 12 villagers.
import {WORLD,districts,landmarks,questRoute,sideQuests,beacons,roads,trees,houses,npcs,collectibles} from './worldMap.js';
import {drawMinimapHud,drawQuestPanel,drawTitleBanner} from './minimapHud.js';

const cv=document.getElementById('worldCanvas'),ctx=cv.getContext('2d');
const params=new URLSearchParams(location.search);
const shot=params.get('shot')||'';
const player={x:660,y:1560,vx:0,vy:0,dir:1,riding:false,step:0};
let quest=0,shards=0,started=shot!=='',won=false,wonAt=0,time=0,message='Press ENTER to begin your journey';
const keys={};
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key==='Enter')started=true;
  if(e.key.toLowerCase()==='e')interact(); if(e.key.toLowerCase()==='m')mapOpen=!mapOpen;});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let mapOpen=shot==='map';
const sideDone=()=>sideQuests.filter(q=>q.done).length;
const beaconsLit=()=>beacons.filter(b=>b.lit).length;
if(shot==='town'){quest=1;shards=5;sideQuests[1].done=sideQuests[2].done=true;beacons[0].lit=true}
if(shot==='lake'){player.x=1450;player.y=1650;quest=1;player.riding=true;shards=7;
  sideQuests.slice(0,5).forEach(q=>q.done=true);beacons[0].lit=beacons[1].lit=true}
if(shot==='shrine'){player.x=2620;player.y=640;quest=4;player.riding=true;shards=18;
  sideQuests.slice(0,11).forEach(q=>q.done=true);beacons.slice(0,5).forEach(b=>b.lit=true)}
if(shot==='map'){player.x=1750;player.y=900;quest=2;shards=12;
  sideQuests.slice(0,8).forEach(q=>q.done=true);beacons.slice(0,3).forEach(b=>b.lit=true)}
if(shot)message='🏮 24 quests · 40 landmarks · 7 beacons — follow the golden route!';

function completeSide(q){
  q.done=true;
  message='✉ Side quest done: '+q.name+'  ('+sideDone()+'/18)';
}
function lightBeacon(b){
  b.lit=true;
  message='🔥 '+b.name+' lit!  ('+beaconsLit()+'/7 beacons)';
  if(beaconsLit()===7)message='🔥 All 7 beacons lit — the whole vale glows!';
}
function interact(){
  const target=questRoute[quest];
  if(target&&Math.hypot(player.x-target.x,player.y-target.y)<130){
    quest++;message=quest>=questRoute.length?'🎉 The vale is lit again! You win!':'✓ '+(questRoute[quest-1].name)+' complete!';
    if(quest>=questRoute.length&&!won){won=true;wonAt=time} return;
  }
  for(const b of beacons)if(!b.lit&&Math.hypot(player.x-b.x,player.y-b.y)<110){lightBeacon(b);return;}
  for(const q of sideQuests)if(!q.done&&Math.hypot(player.x-q.x,player.y-q.y)<110){completeSide(q);return;}
  if(Math.hypot(player.x-680,player.y-1580)<90){player.riding=!player.riding;message=player.riding?'🐴 Riding the horse-cart — twice as fast!':'On foot again.';return;}
  for(const n of npcs)if(Math.hypot(player.x-n.x,player.y-n.y)<80){message=n.name+': "'+n.line+'"';return;}
}
function update(dt){
  time+=dt; if(!started)return;
  const sp=(player.riding?430:215)*dt; let dx=0,dy=0;
  if(keys['a']||keys['arrowleft'])dx-=sp; if(keys['d']||keys['arrowright'])dx+=sp;
  if(keys['w']||keys['arrowup'])dy-=sp; if(keys['s']||keys['arrowdown'])dy+=sp;
  if(dx||dy){const m=Math.hypot(dx,dy);player.x+=dx/m*sp;player.y+=dy/m*sp;player.dir=dx<0?-1:dx>0?1:player.dir;player.step+=dt*10;}
  player.x=Math.max(40,Math.min(WORLD.w-40,player.x));player.y=Math.max(40,Math.min(WORLD.h-40,player.y));
  for(const c of collectibles)if(!c.taken&&Math.hypot(player.x-c.x,player.y-c.y)<42){c.taken=true;shards++;message='⭐ Star shard '+shards+'/30';}
  const t=questRoute[quest];
  if(t&&Math.hypot(player.x-t.x,player.y-t.y)<70)interact();
  for(const b of beacons)if(!b.lit&&Math.hypot(player.x-b.x,player.y-b.y)<64)lightBeacon(b);
  for(const q of sideQuests)if(!q.done&&Math.hypot(player.x-q.x,player.y-q.y)<64)completeSide(q);
}
function roundRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function drawWorld(camX,camY){
  ctx.fillStyle='#79a85b';ctx.fillRect(0,0,1280,720);
  for(const d of districts){ctx.fillStyle=d.color;roundRect(d.x-camX,d.y-camY,d.w,d.h,60);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.55)';ctx.font='bold 26px Georgia';ctx.textAlign='center';
    ctx.fillText(d.label,d.x-camX+d.w/2,d.y-camY+44);}
  // lake waves
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=3;
  for(let i=0;i<14;i++){ctx.beginPath();ctx.arc(1350+i*52-camX,1500+((i*67)%380)-camY,22,0.2,2.6);ctx.stroke();}
  // roads + golden quest route ribbon
  ctx.lineCap='round';
  for(const road of roads){ctx.strokeStyle='#c9a86a';ctx.lineWidth=26;ctx.beginPath();
    road.forEach((p,i)=>i?ctx.lineTo(p[0]-camX,p[1]-camY):ctx.moveTo(p[0]-camX,p[1]-camY));ctx.stroke();
    ctx.strokeStyle='#e6cf9a';ctx.lineWidth=4;ctx.setLineDash([18,16]);ctx.stroke();ctx.setLineDash([]);}
  ctx.strokeStyle='rgba(255,190,0,.95)';ctx.lineWidth=7;ctx.setLineDash([4,14]);ctx.beginPath();
  questRoute.forEach((p,i)=>i?ctx.lineTo(p.x-camX,p.y-camY):ctx.moveTo(p.x-camX,p.y-camY));ctx.stroke();ctx.setLineDash([]);
  // houses with roofs
  for(const h of houses){const x=h.x-camX,y=h.y-camY;if(x<-90||y<-90||x>1370||y>810)continue;
    ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x+5,y+8,h.w,h.h);
    ctx.fillStyle=h.c;ctx.fillRect(x,y,h.w,h.h);ctx.fillStyle='#8d4e2f';
    ctx.beginPath();ctx.moveTo(x-6,y);ctx.lineTo(x+h.w/2,y-26);ctx.lineTo(x+h.w+6,y);ctx.closePath();ctx.fill();
    ctx.fillStyle='#5d4037';ctx.fillRect(x+h.w/2-7,y+h.h-22,14,22);
    ctx.fillStyle='#fff59d';ctx.fillRect(x+8,y+10,10,10);ctx.fillRect(x+h.w-18,y+10,10,10);}
  // trees
  for(const t of trees){const x=t.x-camX,y=t.y-camY;if(x<-60||y<-60||x>1340||y>780)continue;
    ctx.fillStyle='#6d4c41';ctx.fillRect(x-3,y,6,16*t.s);
    ctx.fillStyle='#2e6b34';ctx.beginPath();ctx.arc(x,y-14*t.s,20*t.s,0,7);ctx.fill();
    ctx.fillStyle='#43a047';ctx.beginPath();ctx.arc(x-9*t.s,y-24*t.s,13*t.s,0,7);ctx.fill();}
  // collectibles
  ctx.font='26px serif';ctx.textAlign='center';
  for(const c of collectibles)if(!c.taken)ctx.fillText('⭐',c.x-camX,c.y-camY+Math.sin(time*3+c.x)*4);
  // side quest markers
  for(const q of sideQuests){if(q.done)continue;const x=q.x-camX,y=q.y-camY;
    if(x<-60||y<-60||x>1340||y>780)continue;
    ctx.fillStyle='#1565c0';ctx.beginPath();ctx.arc(x+34,y-58+Math.sin(time*3+q.x)*4,15,0,7);ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#fff';ctx.font='bold 19px Georgia';ctx.fillText('!',x+34,y-51+Math.sin(time*3+q.x)*4);}
  // landmarks with name plates
  for(const l of landmarks){const x=l.x-camX,y=l.y-camY;if(x<-170||y<-120||x>1450||y>840)continue;
    const w=Math.max(128,l.name.length*11+34);
    ctx.fillStyle='rgba(255,255,255,.9)';roundRect(x-w/2,y-70,w,36,11);ctx.fill();
    ctx.strokeStyle=l.color;ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#263238';ctx.font='bold 17px Georgia';ctx.fillText(l.icon+' '+l.name,x,y-46);
    ctx.font='48px serif';ctx.fillText(l.icon,x,y+20);}
  // beacons: stone plinth, flame when lit, dashed ring when not
  for(const b of beacons){const x=b.x-camX,y=b.y-camY;if(x<-120||y<-140||x>1400||y>860)continue;
    ctx.fillStyle='#78909c';roundRect(x-20,y+6,40,30,6);ctx.fill();
    ctx.fillStyle='#546e7a';roundRect(x-13,y-22,26,30,5);ctx.fill();
    if(b.lit){const f=1+Math.sin(time*6+b.x)*0.12;
      ctx.font=Math.round(52*f)+'px serif';ctx.fillText('🔥',x,y-26);
      ctx.fillStyle='rgba(255,167,38,.22)';ctx.beginPath();ctx.arc(x,y-40,64+Math.sin(time*4)*8,0,7);ctx.fill();}
    else{ctx.font='38px serif';ctx.fillText('🕯️',x,y-26);
      ctx.strokeStyle='rgba(255,202,40,.85)';ctx.lineWidth=3;ctx.setLineDash([8,8]);
      ctx.beginPath();ctx.arc(x,y-6,52+Math.sin(time*3)*5,0,7);ctx.stroke();ctx.setLineDash([]);}
    ctx.fillStyle='rgba(0,0,0,.65)';roundRect(x-82,y+40,164,24,8);ctx.fill();
    ctx.fillStyle=b.lit?'#ffcc80':'#fff';ctx.font='bold 14px Georgia';
    ctx.fillText((b.lit?'🔥 ':'🕯️ ')+b.name,x,y+57);}
  // quest beacon marker
  const t=questRoute[quest];
  if(t){const x=t.x-camX,y=t.y-camY;const pulse=46+Math.sin(time*4)*10;
    ctx.strokeStyle='#ffca28';ctx.lineWidth=6;ctx.beginPath();ctx.arc(x,y,pulse,0,7);ctx.stroke();
    ctx.font='44px serif';ctx.fillText('🏮',x,y-70+Math.sin(time*3)*8);}
  // npcs
  for(const n of npcs){const x=n.x-camX,y=n.y-camY;if(x<-90||y<-90||x>1370||y>810)continue;drawPerson(x,y,n.c,n.name);}
  // horse cart + player
  if(player.riding)drawHorseCart(player.x-camX,player.y-camY);
  drawPerson(player.x-camX,player.y-camY- (player.riding?34:0),'#d84315','YOU · Courier',true);
  // cart station sign
  ctx.fillStyle='rgba(255,255,255,.92)';roundRect(680-camX-110,1580-camY-78,220,38,10);ctx.fill();
  ctx.fillStyle='#4e342e';ctx.font='bold 18px Georgia';ctx.fillText('🐴 Horse-Cart Station [E]',680-camX,1580-camY-53);
  ctx.font='46px serif';ctx.fillText('🐴',680-camX,1580-camY+18);
}
function drawPerson(x,y,color,name,hero=false){
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,y+26,20,7,0,0,7);ctx.fill();
  ctx.fillStyle=color;roundRect(x-15,y-8,30,38,12);ctx.fill();
  ctx.fillStyle='#ffcc9e';ctx.beginPath();ctx.arc(x,y-24,15,0,7);ctx.fill();
  ctx.fillStyle=hero?'#ffca28':'#5d4037';ctx.beginPath();ctx.arc(x,y-32,16,Math.PI,0);ctx.fill();
  if(hero){ctx.font='30px serif';ctx.fillText('🏮',x+30,y-6);}
  ctx.fillStyle='rgba(0,0,0,.65)';roundRect(x-62,y+34,124,24,8);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='bold 14px Georgia';ctx.textAlign='center';ctx.fillText(name,x,y+51);
}
function drawHorseCart(x,y){
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,y+34,74,12,0,0,7);ctx.fill();
  ctx.fillStyle='#8d6e63';roundRect(x-72,y-6,96,42,10);ctx.fill();
  ctx.fillStyle='#ffecb3';roundRect(x-64,y-30,78,30,12);ctx.fill();
  ctx.fillStyle='#4e342e';for(const wx of[-48,8]){ctx.beginPath();ctx.arc(x+wx,y+40,15,0,7);ctx.fill();}
  ctx.font='62px serif';ctx.fillText('🐴',x+72,y+24);
}
function draw(){
  const camX=Math.max(0,Math.min(WORLD.w-1280,player.x-640));
  const camY=Math.max(0,Math.min(WORLD.h-720,player.y-360));
  drawWorld(camX,camY);
  if(!mapOpen){drawTitleBanner(ctx,{shards,riding:player.riding,sideDone:sideDone(),beaconsLit:beaconsLit()});
  drawQuestPanel(ctx,{route:questRoute,quest,message,sideQuests,sideDone:sideDone(),beaconsLit:beaconsLit()});}
  drawMinimapHud(ctx,{WORLD,districts,landmarks,questRoute,sideQuests,beacons,player,quest,mapOpen});
  if(!started){ctx.fillStyle='rgba(10,16,24,.72)';ctx.fillRect(0,0,1280,720);
    ctx.fillStyle='#ffe082';ctx.font='bold 76px Georgia';ctx.textAlign='center';
    ctx.fillText('🏮 LANTERNFALL VALE',640,230);
    ctx.fillStyle='#fff';ctx.font='30px Georgia';
    ctx.fillText('An open-world courier adventure across 6 districts',640,295);
    ctx.font='24px Georgia';
    ctx.fillText('WASD / Arrows — walk      E — interact / ride horse-cart      M — world map',640,375);
    ctx.fillText('6 main quests · 18 side quests · 7 beacons · 40 landmarks · 30 star shards',640,422);
    ctx.fillStyle='#ffca28';ctx.font='bold 34px Georgia';ctx.fillText('▶  Press ENTER to begin',640,530);}
  if(won&&time-wonAt<7){ctx.fillStyle='rgba(20,14,0,.55)';ctx.fillRect(0,0,1280,720);
    ctx.fillStyle='#ffe082';ctx.font='bold 72px Georgia';ctx.textAlign='center';
    ctx.fillText('🎉 THE VALE IS LIT!',640,310);
    ctx.fillStyle='#fff';ctx.font='30px Georgia';
    ctx.fillText('Main quest complete · ✉ '+sideDone()+'/18 side quests · 🔥 '+beaconsLit()+'/7 beacons · ⭐ '+shards+'/30',640,382);
    ctx.font='24px Georgia';ctx.fillText('Keep exploring — the vale is yours.',640,432);}
}
let last=performance.now();
function loop(now){update(Math.min(.05,(now-last)/1000));last=now;draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);

// Lanternfall Vale v2.0 — 24 quests, 40 landmarks, 7 beacons
