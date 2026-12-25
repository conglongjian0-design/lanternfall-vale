// HUD: title banner, quest tracker panel, minimap and full world map.
// v2.0: tracks 6 main quests, 18 side quests and 7 beacons.
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
export function drawTitleBanner(ctx,s){
  ctx.fillStyle='rgba(16,24,32,.88)';rr(ctx,18,16,470,64,16);ctx.fill();
  ctx.strokeStyle='#ffca28';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#ffe082';ctx.font='bold 30px Georgia';ctx.textAlign='left';
  ctx.fillText('🏮 LANTERNFALL VALE',38,58);
  ctx.fillStyle='rgba(16,24,32,.88)';rr(ctx,820,16,442,64,16);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='bold 22px Georgia';
  ctx.fillText('⭐ '+s.shards+'/30  🔥 '+s.beaconsLit+'/7  📜 '+s.sideDone+'/18  '+(s.riding?'🐴':'🚶'),842,58);
}
export function drawQuestPanel(ctx,s){
  ctx.fillStyle='rgba(255,251,235,.94)';rr(ctx,18,452,452,250,18);ctx.fill();
  ctx.strokeStyle='#d4a017';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#4e342e';ctx.font='bold 24px Georgia';ctx.textAlign='left';
  ctx.fillText('📜 LANTERN QUEST  '+Math.min(s.quest,6)+'/6',40,488);
  ctx.font='19px Georgia';
  s.route.forEach((q,i)=>{
    ctx.fillStyle=i<s.quest?'#2e7d32':i===s.quest?'#e65100':'#757575';
    ctx.fillText((i<s.quest?'✓ ':i===s.quest?'▶ ':'○ ')+q.name,44,516+i*20);
  });
  ctx.fillStyle='#4e342e';ctx.font='bold 20px Georgia';
  ctx.fillText('✉ SIDE  '+s.sideDone+'/18    🔥 BEACONS  '+s.beaconsLit+'/7',40,652);
  ctx.font='17px Georgia';ctx.fillStyle='#6d4c41';
  const next=s.sideQuests.filter(q=>!q.done).slice(0,2);
  ctx.fillText(next.length?('Next: '+next.map(q=>q.place).join(' · ')):'All side quests complete!',40,680);
  ctx.fillStyle='rgba(16,24,32,.9)';rr(ctx,490,656,772,48,14);ctx.fill();
  ctx.fillStyle='#ffe082';ctx.font='bold 21px Georgia';ctx.textAlign='center';
  ctx.fillText(s.message,876,688);
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.font='17px Georgia';ctx.textAlign='left';
  ctx.fillText('WASD walk · E interact/ride · M map',40,440);
}
export function drawMinimapHud(ctx,s){
  const big=s.mapOpen, mw=big?900:300, mh=big?520:206, mx=big?190:962, my=big?84:118;
  const sx=mw/s.WORLD.w, sy=mh/s.WORLD.h;
  ctx.fillStyle='rgba(16,24,32,.92)';rr(ctx,mx-10,my-38,mw+20,mh+52,18);ctx.fill();
  ctx.strokeStyle='#ffca28';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#ffe082';ctx.font='bold '+(big?30:20)+'px Georgia';ctx.textAlign='left';
  ctx.fillText(big?'🗺 WORLD MAP — 40 LANDMARKS · 24 QUESTS · 7 BEACONS':'🗺 MAP  [M]',mx,my-10);
  for(const d of s.districts){ctx.fillStyle=d.color;rr(ctx,mx+d.x*sx,my+d.y*sy,d.w*sx,d.h*sy,10);ctx.fill();
    if(big){ctx.fillStyle='rgba(0,0,0,.55)';ctx.font='bold 18px Georgia';ctx.textAlign='center';
      ctx.fillText(d.label,mx+(d.x+d.w/2)*sx,my+(d.y+d.h-26)*sy);}}
  ctx.strokeStyle='#ff8f00';ctx.lineWidth=big?6:4;ctx.setLineDash([8,7]);ctx.beginPath();
  s.questRoute.forEach((p,i)=>i?ctx.lineTo(mx+p.x*sx,my+p.y*sy):ctx.moveTo(mx+p.x*sx,my+p.y*sy));ctx.stroke();ctx.setLineDash([]);
  ctx.textAlign='center';
  for(const l of s.landmarks){ctx.font=(big?24:14)+'px serif';ctx.fillText(l.icon,mx+l.x*sx,my+l.y*sy+6);}
  // side quest markers
  for(const q of s.sideQuests){if(q.done)continue;
    ctx.fillStyle='#1565c0';ctx.beginPath();ctx.arc(mx+q.x*sx,my+q.y*sy,big?11:6,0,7);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='bold '+(big?15:9)+'px Georgia';ctx.fillText('!',mx+q.x*sx,my+q.y*sy+(big?5:3));}
  // beacons
  for(const b of s.beacons){ctx.font=(big?30:18)+'px serif';
    ctx.fillText(b.lit?'🔥':'🕯️',mx+b.x*sx,my+b.y*sy+(big?4:-8));
    if(big){ctx.fillStyle='#263238';ctx.font='bold 14px Georgia';ctx.fillText(b.name,mx+b.x*sx,my+b.y*sy+24);}}
  const t=s.questRoute[s.quest];
  if(t){ctx.font=(big?42:26)+'px serif';ctx.fillText('🏮',mx+t.x*sx,my+t.y*sy-8);}
  ctx.fillStyle='#d84315';ctx.beginPath();ctx.arc(mx+s.player.x*sx,my+s.player.y*sy,big?13:8,0,7);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='bold '+(big?20:14)+'px Georgia';
  ctx.fillText('YOU',mx+s.player.x*sx,my+s.player.y*sy-(big?20:14));
  if(big){ctx.fillStyle='#ffe082';ctx.font='bold 18px Georgia';ctx.textAlign='left';
    ctx.fillText('🏮 main quest   ! side quest   🔥 beacon lit   🕯️ beacon unlit',mx,my+mh-6);}
}
