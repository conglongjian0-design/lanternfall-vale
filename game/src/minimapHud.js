// HUD: title banner, quest tracker panel, minimap and full world map.
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
export function drawTitleBanner(ctx,shards,riding){
  ctx.fillStyle='rgba(16,24,32,.88)';rr(ctx,18,16,470,64,16);ctx.fill();
  ctx.strokeStyle='#ffca28';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#ffe082';ctx.font='bold 30px Georgia';ctx.textAlign='left';
  ctx.fillText('🏮 LANTERNFALL VALE',38,58);
  ctx.fillStyle='rgba(16,24,32,.88)';rr(ctx,1010,16,252,64,16);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='bold 24px Georgia';
  ctx.fillText('⭐ '+shards+'/30   '+(riding?'🐴 Riding':'🚶 On foot'),1032,58);
}
export function drawQuestPanel(ctx,route,quest,message){
  ctx.fillStyle='rgba(255,251,235,.94)';rr(ctx,18,500,430,202,18);ctx.fill();
  ctx.strokeStyle='#d4a017';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#4e342e';ctx.font='bold 25px Georgia';ctx.textAlign='left';
  ctx.fillText('📜 LANTERN QUEST  '+Math.min(quest,6)+'/6',40,540);
  ctx.font='20px Georgia';
  route.forEach((q,i)=>{
    ctx.fillStyle=i<quest?'#2e7d32':i===quest?'#e65100':'#757575';
    ctx.fillText((i<quest?'✓ ':i===quest?'▶ ':'○ ')+q.name,44,572+i*21);
  });
  ctx.fillStyle='rgba(16,24,32,.9)';rr(ctx,470,656,760,48,14);ctx.fill();
  ctx.fillStyle='#ffe082';ctx.font='bold 21px Georgia';ctx.textAlign='center';
  ctx.fillText(message,850,688);
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.font='17px Georgia';ctx.textAlign='left';
  ctx.fillText('WASD walk · E interact/ride · M map',40,488);
}
export function drawMinimapHud(ctx,s){
  const big=s.mapOpen, mw=big?900:300, mh=big?560:206, mx=big?190:962, my=big?90:118;
  const sx=mw/s.WORLD.w, sy=mh/s.WORLD.h;
  ctx.fillStyle='rgba(16,24,32,.92)';rr(ctx,mx-10,my-38,mw+20,mh+52,18);ctx.fill();
  ctx.strokeStyle='#ffca28';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#ffe082';ctx.font='bold '+(big?30:20)+'px Georgia';ctx.textAlign='left';
  ctx.fillText(big?'🗺 WORLD MAP — LANTERNFALL VALE':'🗺 MAP  [M]',mx,my-10);
  for(const d of s.districts){ctx.fillStyle=d.color;rr(ctx,mx+d.x*sx,my+d.y*sy,d.w*sx,d.h*sy,10);ctx.fill();
    if(big){ctx.fillStyle='rgba(0,0,0,.6)';ctx.font='bold 20px Georgia';ctx.textAlign='center';
      ctx.fillText(d.label,mx+(d.x+d.w/2)*sx,my+(d.y+d.h/2)*sy);}}
  ctx.strokeStyle='#ff8f00';ctx.lineWidth=big?6:4;ctx.setLineDash([8,7]);ctx.beginPath();
  s.questRoute.forEach((p,i)=>i?ctx.lineTo(mx+p.x*sx,my+p.y*sy):ctx.moveTo(mx+p.x*sx,my+p.y*sy));ctx.stroke();ctx.setLineDash([]);
  ctx.textAlign='center';
  for(const l of s.landmarks){ctx.font=(big?30:17)+'px serif';ctx.fillText(l.icon,mx+l.x*sx,my+l.y*sy+6);
    if(big){ctx.fillStyle='#263238';ctx.font='bold 16px Georgia';ctx.fillText(l.name,mx+l.x*sx,my+l.y*sy+30);}}
  const t=s.questRoute[s.quest];
  if(t){ctx.font=(big?42:26)+'px serif';ctx.fillText('🏮',mx+t.x*sx,my+t.y*sy-8);}
  ctx.fillStyle='#d84315';ctx.beginPath();ctx.arc(mx+s.player.x*sx,my+s.player.y*sy,big?13:8,0,7);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='bold '+(big?20:14)+'px Georgia';
  ctx.fillText('YOU',mx+s.player.x*sx,my+s.player.y*sy-(big?20:14));
}
