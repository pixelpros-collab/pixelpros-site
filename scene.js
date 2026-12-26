/* Pixel Pros scroll scene: nine app icons, their light strands, and the P logo they turn into. Canvas 2D, no libraries. Pairs with scene.css. */
(() => {
const track = document.getElementById('scene'), app = document.getElementById('app');
if (!track) return;
/* name (ar), name (en), icon, colour, needs rounded corners, 8x8 pixels of the icon as rgba hex */
const APPS = [
  ["مصاريفي", "Masarifi", "/icons/hq-masarifi.png", "#14b8a6", 0, "92bda95975beaeee7abfafff7ebcacff83b9a9ff87b7a7ff88b09fee97a98f5960b5a2ee42aa9aff90c3b7ff82b9acff59a194ff61a194ff659f93ff759c89ee50a694ff319486ff93bdb1ff96bbb0ff5b9d91ff559589ff538e83ff68917fff499585ff71a99effc0d2c7ffc1cfc5ff92b1a7ff4c887eff458077ff5e8674ff438677ff65988eff95b2a9ff68948bff8eaaa2ff497f77ffaec1b3ff7b9583ff40796cff3a726bff185b55ff54817aff94a592ff768b6affb9b890ff718979ff3e6e60ee11504cff114e4aff23564aff9d8d4fff82865bff2a564eff3f5e4eee6f8067593a6052ee355d50ff385e4fff3d5f4dff34584bff385647ee676c4d59"],
  ["قيد", "Qayd", "/icons/hq-qayd.png", "#7c3aed", 0, "6246cc656648d5f26649d5ff5d42c7ff523bb8ff4833a8ff3d2c99f23a2a8f655b41c5f26245d0ff6245d0ffa395ddffb5acdbff523faaff3c2a97ff35268af2523bb8ff563dbeff563dbeff8d7eccffaba2d6ff4a38a3ff392892ff342586ff4733a8ff4934acff5541afffdfddedff9e96c9ffa099c9ff35258aff30227eff3c2b97ff3d2b99ff402f99ffcdcae1ffe2e0eeffb7b2d2ff30217fff2c1f75ff342586ff342588ff968ec0ffb3aed1ffbfbbd6ff6d649fff2a1d72ff271b69ff2c1f76f2442c77ff66427bff927498ff7c608cff5f447cff3c2c6dff20165cf2281e6c65251a67f2261a67ff251a65ff231862ff21175dff1e1557f21e165565"],
  ["متابعة الدوام", "Duty Tracker", "/icons/hq-duty.png", "#f97316", 0, "fcb96767fcb967f3fcb766fff8b060ffed9d4cffec913bfff49037f3f78f3667fbb464f3fbb363fffbb66efff8c088fff6d3b2fff0a667fff38833fff58630f3f4a758fff6ae67fff4af6fffed9d58ffe7904afff5bf97fff6a469fff37d2bffe88d40ffeea86dffeaa66ffffef2e8fffef2e7fff09b61fffac9a9fff17326ffeb7f2ffff3cfb5ffefceb8fff4ddcefff4dccefff1ccb6fff6cbb2ffef6a20fff17a2afff6b082fff19a65ffec6e23ffec6a20fff19360fff5a57cffed611bfff07023f3f06e23fff6ae86fff8c2a5fff8c0a4fff5a883ffec5c18ffeb5714f3f0672067ed631cf3ed601affec5d18ffeb5916ffeb5514ffea5111f3e8511167"],
  ["حاسبة الزيت والغاز", "Oil & Gas Calculator", "/icons/hq-calc.png", "#f59e0b", 0, "edb44567e6b04bf4eeb64effedb143ffeaa832ffe49e1fffd9941af4de971867e5ad44f4f1ba55ffefba5affecb248ffe8a734ffe49d20ffe19817ffd48f15f4edb03fffeeb44cffbf913fff956e28ff956f2dffb57b16ffdd9415ffd68f12ffecaa32ffebac3aff946c24ffa97924ffad8b50ff8b5d0effd38c11ffce890effe8a122ffe6a126ff936617ffbe8219ffb87b11ff885a0bffc8850dffc5830bffe49c1cffe19819ffb27712ff99660eff94620cff9f6a0affbe7e0affba7b08ffd9941af4dc9416ffd38d13ffca8610ffc1800cffba7b09ffb57807ffac7206f4de941667ce8a14f4cc8810ffc3810dffba7b09ffb07407ffa76e06f4ad710267"],
  ["شهاداتي", "Shahadati", "/icons/hq-certs-2.png", "#3b82f6", 0, "3ca6c9653ea5c9f23fa2c5ff3b9abeff3390b4ff2a84aaff20789ef2196c92653ba2c6f241a2c6ff45a0c3ff6f91abff8f8b94ff46879bff207298ff166488f2379bbfff92a0a2ff97c695ff79d4a5ff69c687ff51b175ff1e7f86ff145b7eff3090b4ffc88176ffe9d7b3ffcbdbe4ffb7ccd0ffa0c4c1ff6399a3ff115172ff2986acff716b7fffd0b490ffb3c6d0ffcedce5ffcbe9e3ff659ba2ff0c4664ff217aa0ff237296ff286080ff1b6081ff185777ff6ac5a7ff61b89bff093c58ff176c92f218688eff176286ff155a7cff115070ff23586eff204f63ff07344df20f5f85650e597df20e5274ff0c4a6aff0a4260ff093b56ff07334cf2072f4665"],
  ["صحتي", "Sehati", "/icons/hq-sehati.png", "#06b6d4", 0, "00000000f1f8f827bee1d9af9fd5c6f49fd3def4bee0e7aff1f8f82700000000f1f8f8278accb9eb7cc8b1ffd9eee9ffd9eef2ff81c7d7ff8dc9d9ebf1f8f827c3e2dcb07dc8b2fff4fafafff1f9f8ff83cab5ffc0e4daff7ec5d6ffbfdfe6b0eef5f5f4f1f9f8fff1f9f9ff77c4c1ff06966aff83cbb5ffd6ecf1ff86c7d7f4f0f6f6f4f4fafaff84c8d8ff0991b2ff77c4c1fff1f9f8ffd5ecf0ff86c7d7f4edf3f4b0d5f4f8ffc1e3eaff84c8d8fff1f9f9fff4fafaffb8e7efffc7e3e9b0f1f8f82797e6f1eb8de7f4ffd8f5f8ffd8f5f8ff8de7f4ff96e6f1ebf1f8f82700000000f1f8f827c4edf3af91e4f1f491e4f1f4c4edf3aff1f8f82700000000"],
  ["قوة", "Quwwa", "/icons/qowa.svg", "#22c55e", 1, "19284964182747f1172646ff162443ff18303fff1a383bff193739f116353864182747f1172646ff162443ff152341ff1a383bff193739ff183537ff173334f1172646ff1c3045ff42824bff14223eff183539ff438c46ff1d3f37ff173333ff162443ff4da747ff57c644ff2b5740ff2c5c3eff58c943ff4dab42ff122531ff152341ff35972fff42b82fff205034ff1f4f32ff41b82eff34952cff0e1930ff14213eff15293aff236c2bff111d37ff101c35ff226a27ff10232eff0d172dff131f3cf1121e39ff183535ff183733ff173531ff16322fff0d172dff0b162bf1111e3a64101c37f1101c35ff0f1a32ff0e1930ff0d172dff0b162bf10a142864"],
  ["مدبّر", "Mudabbir", "/icons/mudabbir.png", "#10b981", 0, "56c6bb5e5ac3b8ef5bbeb4ff5ab9afff5ab3abff59aea6ff58a9a2ef54a29a5e46bbaeef46b6aaff46b0a5ff6bc0b7ff6bbbb2ff97b37cff6fa07cff43938cef31ada1ff31a79bff7bcbc1ffdcfbf5ffdcfbf5ffa4c6a3ff428672ff2f827cff1c9e91ff6cc1b7ffe9fdf9fffffffffff7fafaffd0efeaff6cafa7ff1a7069ff119286ff58aba3ffdcebeaffbedad8ff67a9a4ffddebeaff58948fff11645eff118b80ff58a6a0fffdfefeff81b8b4ffdaeae9ffffffffff58908cff115e59ff108379ef398f88ffa8c8c5ffa8c6c4ffa9c4c3ffa9c3c1ff3a7873ff125954ef107c745e0e756cef106f67ff106962ff11635dff115e58ff125954ef1256515e"],
  ["يومي", "Yawmi", "/icons/yawmi-3.png", "#5b8cff", 1, "0a1b3466091e38f20a223eff0b2441ff0b2441ff0a223eff091e38f20a1b3466091d36f20b223fff0b2947ff0c314fff0c314fff0c374dff0b233fff091d36f20a1f3aff0b2744ff0d3c56ff0e4f66ff0f5d6dff10a283ff0b3048ff0a1f3aff0a203bff0d304eff2da4c3ff167383ff15a89eff0f5c69ff0b2b48ff0a203bff0a1f39ff0b2744ff155b79ff2ab2caff126b7cff0d3e58ff0b2744ff0a1f39ff091c36ff0a213dff0b2946ff266e93ff666e45ff0f2c45ff0a213dff091c36ff081931f2091d36ff0a203bff113a5aff313939ff0a203bff091d36ff081931f207162d6608182ff2091b33ff091c35ff091c35ff091b33ff08182ff207162d66"]
].map(([ar, en, src, tint, round, hex]) => ({ ar, en, src, tint, round, px: hex.match(/.{8}/g).map((h) => h.match(/../g).map((v) => parseInt(v, 16))) }));
const LOGO=[[2,3,6.2],[8.8,3,6.2],[15.6,3,6.2],[2,9.8,6.2],[22.4,9.8,6.2],[2,16.6,6.2],[22.4,16.6,6.2],[2,23.4,6.2],[8.8,23.4,6.2],[15.6,23.4,6.2],[2,30.2,6.2],[2,37,6.2],[30,0,4.5],[33,6.5,3]];
const q=s=>track.querySelector(s),cv=q('canvas'),g=cv.getContext('2d'),caps=[...track.querySelectorAll('.sc-cap')],skip=q('.sc-skip'),cta=q('.sc-cta');
const still=matchMedia('(prefers-reduced-motion: reduce)');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* scroll (0..1) -> story time: flat where people read, steep between */
const MAP=[[0,0],[.03,.02],[.15,.97],[.215,1.03],[.335,1.97],[.4,2.03],[.52,2.97],[.585,3.03],[.7,3.98],[.74,4.02],[.92,5],[1,5]];
const story=s=>{for(let i=1;i<MAP.length;i++)if(s<=MAP[i][0]){const[a,b]=MAP[i-1],[c,d]=MAP[i];return mix(b,d,(s-a)/(c-a))}return 5};

/* where each icon sits in every scene: x, y (share of the screen) and size (share of the short side) */
const FOCUS=[,[0,1],[2,3,4],[5,6,7,8]];
const WIDE={0:[[.13,.24],[.27,.84],[.87,.22],[.75,.85],[.07,.62],[.93,.58],[.35,.15],[.62,.13],[.51,.89]],
 1:{0:[.27,.4,.42],1:[.42,.74,.24]},2:{2:[.69,.37,.4],3:[.87,.7,.23],4:[.6,.78,.25]},3:{5:[.17,.3,.27],6:[.39,.38,.27],7:[.61,.3,.27],8:[.83,.38,.27]}};
const TALL={0:[[.2,.17],[.2,.72],[.46,.11],[.8,.7],[.17,.89],[.84,.21],[.42,.28],[.5,.8],[.82,.88]],
 1:{0:[.36,.26,.5],1:[.7,.475,.3]},2:{2:[.63,.25,.48],3:[.24,.4,.28],4:[.64,.505,.29]},3:{5:[.29,.19,.3],6:[.71,.25,.3],7:[.29,.42,.29],8:[.71,.465,.28]}};
let W=1,H=1,U=1,tall=false,D=1,top=0,lb=0,lh=0,q0=2,slow=0;
const ring=(i,t)=>{const a=-Math.PI/2+i/9*Math.PI*2+(t-4)*.7,r=tall?Math.min(W*.37,H*.25):Math.min(H*.36,W*.3);return{x:W/2+Math.cos(a)*r,y:H/2+Math.sin(a)*r,z:U*(tall?.17:.15),a:1,f:0}};
function pose(i,k,t){
 if(k>=4)return ring(i,t);
 const L=tall?TALL:WIDE,p=L[0][i];
 if(!k)return{x:p[0]*W,y:p[1]*H,z:U*(tall?.17:.135),a:1,f:0};
 const q=L[k][i];if(q)return{x:q[0]*W,y:q[1]*H,z:q[2]*U,a:1,f:1};
 const m=1.75;return{x:(.5+(p[0]-.5)*m)*W,y:(.5+(p[1]-.5)*m)*H,z:U*.1,a:0,f:0};
}
/* where the light strands of an icon run to */
function anchor(i,k,t){
 if(k>=4){const n=ring((i+1)%9,t);return{x:n.x,y:n.y,s:.05}}
 const p=pose(i,k,t);
 if(!k){const dx=p.x-W/2,dy=p.y-H/2,d=Math.hypot(dx,dy)||1;return{x:p.x+dx/d*W*.5,y:p.y+dy/d*H*.6,s:.3}}
 if(tall){const T={1:{0:[-.3,.12,.35],1:[1.3,.46,.22]},2:{2:[1.2,.02,.5],3:[-.3,.4,.3],4:[1.3,.5,.22]},3:{5:[-.3,.08,.35],6:[1.3,.1,.35],7:[-.3,.42,.3],8:[1.3,.47,.25]}}[k][i];return T?{x:T[0]*W,y:T[1]*H,s:T[2]}:{x:p.x,y:p.y-H*.3,s:.2}}
 if(k===1)return{x:-W*.15,y:H*(i?1.05:.75),s:.75};
 if(k===2)return{x:W*1.15,y:H*(i===2?.1:.8),s:.7};
 return{x:p.x+(i%2?1:-1)*W*.1,y:-H*.2,s:.35};
}
APPS.forEach((A,i)=>{A.im=new Image();A.im.onload=()=>{A.ok=true;dirty=true};A.load=()=>{A.im.src=A.src};
 A.st=Array.from({length:26},()=>({o:rnd()*2-1,p:rnd()*6.28,v:.5+rnd()*.8,b:.25+rnd()*rnd()*.75,w:.6+rnd()*1.3}));
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),r=x.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,A.tint+'8c');r.addColorStop(.5,A.tint+'30');r.addColorStop(1,A.tint+'00');x.fillStyle=r;x.fillRect(0,0,128,128);A.glow=c});

/* 9 icons x 64 pixels = 576 = the 14 blocks of the P logo */
const STOPS=[[0,20,184,166],[.45,59,130,246],[.75,124,58,237],[1,249,115,22]];
const grad=k=>{for(let i=1;i<4;i++)if(k<=STOPS[i][0]){const a=STOPS[i-1],b=STOPS[i],m=(k-a[0])/(b[0]-a[0]);return[1,2,3].map(j=>mix(a[j],b[j],m))}return STOPS[3].slice(1)};
const cells=[];LOGO.forEach(([x,y,s],n)=>{const c=n<12?7:6,r=6;for(let a=0;a<c;a++)for(let b=0;b<r;b++)cells.push({x:x+s*(a+.5)/c,y:y+s*(b+.5)/r,w:s/c,h:s/r})});
for(let i=cells.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]]}
const tiles=[];APPS.forEach((A,i)=>A.px.forEach((c,n)=>{const d=cells[tiles.length];tiles.push({i,u:(n%8+.5)/8-.5,v:((n>>3)+.5)/8-.5,c,d,e:grad(cl((d.x/36+d.y/44)/2)),q:rnd(),k:rnd()*2-1})}));

function size(){D=Math.min(devicePixelRatio||1,q0);W=cv.clientWidth;const full=cv.clientHeight;if(W*full*D*D>3.6e6)D=Math.sqrt(3.6e6/(W*full));cv.width=W*D;cv.height=full*D;tall=W<=full;
 /* the site header floats over the stage: the picture uses the space under it */
 top=(parseFloat(getComputedStyle(track).getPropertyValue('--top-h'))||0)*(tall?.6:.9);H=full-top;U=tall?Math.min(W,H*.5):Math.min(W,H);
 /* the P stands right above the last words */
 lb=caps[5].offsetTop-top-(tall?22:16);lh=Math.min(lb-24,Math.max(90,caps[5].offsetHeight*1.5),W*.62);dirty=true}
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};

function draw(t,now){
 g.setTransform(D,0,0,D,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#0b0817';g.fillRect(0,0,W,H+top);g.translate(0,top);
 const k=Math.min(4,Math.floor(t)),f=t-k,out=t>4?t-4:0,T=still.matches?0:now/1000;
 const P=APPS.map((A,i)=>{
  if(out){const p=ring(i,t),z=1-.22*ss(0,.3,out);p.x=mix(W/2,p.x,z);p.y=mix(H/2,p.y,z);return p}
  const e=io(cl(f*1.24-.24*((i*5)%9)/8)),a=pose(i,k,t),b=pose(i,k+1,t),bob=T?U*.008:0;
  return{x:mix(a.x,b.x,e)+Math.sin(T*.7+i*2)*bob,y:mix(a.y,b.y,e)+Math.cos(T*.9+i)*bob,z:mix(a.z,b.z,e),a:mix(a.a,b.a,e),f:mix(a.f,b.f,e),e}});

 /* strands */
 g.globalCompositeOperation='lighter';const N=q0<1.5?10:tall?16:26;
 APPS.forEach((A,i)=>{
  const p=P[i],vis=p.a*(1-ss(.02,.24,out));if(vis<.02)return;
  const a=anchor(i,k,t),b=out?a:anchor(i,k+1,t),e=out?0:p.e,ax=mix(a.x,b.x,e),ay=mix(a.y,b.y,e),sp=mix(a.s,b.s,e)*U;
  const dx=ax-p.x,dy=ay-p.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  const G=g.createLinearGradient(p.x,p.y,ax,ay);G.addColorStop(0,A.tint);G.addColorStop(.7,A.tint+'99');G.addColorStop(1,A.tint+'00');
  const bow=k>=3?L*.22*(k>=4?1:p.e):0;
  for(let n=0;n<N;n++){const s=A.st[n],w1=Math.sin(T*s.v+s.p)*L*.05,w2=Math.cos(T*s.v*.8+s.p*2)*L*.08,o=s.o*sp;
   g.beginPath();g.moveTo(p.x,p.y);
   g.bezierCurveTo(p.x+dx*.33+nx*(o*.08+w1-bow),p.y+dy*.33+ny*(o*.08+w1-bow),p.x+dx*.66+nx*(o*.55+w2-bow),p.y+dy*.66+ny*(o*.55+w2-bow),ax+nx*o,ay+ny*o);
   g.strokeStyle=G;g.globalAlpha=vis*s.b*(.55+.35*p.f);g.lineWidth=s.w*(1+p.f*.7);g.stroke();
   if(n%4===0){g.save();g.setLineDash([L*.05,L*1.6]);g.lineDashOffset=-((T*.22*s.v+s.p)%1.65)*L;g.strokeStyle='#fff';g.globalAlpha=vis*.55;g.lineWidth=s.w*1.5;g.lineCap='round';g.stroke();g.restore()}
  }});

 /* icons */
 const ia=1-ss(.05,.14,out);
 if(ia>0)APPS.map((A,i)=>i).sort((a,b)=>P[a].z-P[b].z).forEach(i=>{const A=APPS[i],p=P[i];if(p.a<.02)return;
  const z=p.z;g.globalCompositeOperation='lighter';g.globalAlpha=p.a*ia;g.drawImage(A.glow,p.x-z*1.15,p.y-z*1.15,z*2.3,z*2.3);
  g.globalCompositeOperation='source-over';if(!A.ok)return;g.save();g.translate(p.x,p.y);g.rotate(out?0:Math.sin(T*.6+i)*.03*(1-cl((k+f-3)*2,0,1)));if(A.round&&g.roundRect){g.beginPath();g.roundRect(-z/2,-z/2,z,z,z*.225);g.clip()}g.drawImage(A.im,-z/2,-z/2,z,z);g.restore();
  if(p.f>.6){g.globalAlpha=ss(.6,1,p.f)*ia;g.fillStyle='#f6f2ff';g.font=`600 ${Math.max(15,U*.024)}px "Outfit","Readex Pro",sans-serif`;g.textAlign='center';g.fillText(app.dataset.lang==='en'?A.en:A.ar,p.x,p.y+z/2+Math.max(26,U*.045))}});

 /* pixels -> P */
 if(out>.03){g.globalCompositeOperation='source-over';
  const sc=lh/43.2,lx=W/2-18*sc,ly=lb-lh,solid=ss(.9,.99,out),ap=ss(.03,.12,out);
  if(out>.5){const z=lh*1.5;g.globalCompositeOperation='lighter';g.globalAlpha=ss(.5,1,out)*.8;g.drawImage(APPS[8].glow,W/2-z,ly+lh/2-z,z*2,z*2);g.globalCompositeOperation='source-over'}
  if(solid<1)for(const q of tiles){const p=P[q.i],e=io(cl((out-.12-q.q*.24)/.5)),m=Math.sin(e*Math.PI),z=p.z/8,gap=1-.16*ss(.05,.14,out);
   const x0=p.x+q.u*p.z*(1+.25*ss(.05,.2,out)),y0=p.y+q.v*p.z*(1+.25*ss(.05,.2,out)),x1=lx+q.d.x*sc,y1=ly+q.d.y*sc,vx=x1-x0,vy=y1-y0,sw=m*(.35+q.k*.25);
   const x=x0+vx*e-vy*sw,y=y0+vy*e+vx*sw,w=mix(z*gap,q.d.w*sc+.6,e)*(1+m*.35*q.q),h=mix(z*gap,q.d.h*sc+.6,e)*(1+m*.35*q.q),c=q.c,d=q.e;
   g.globalAlpha=ap*mix(c[3]/255,1,ss(0,.3,e));g.fillStyle=`rgb(${mix(c[0],d[0],e)|0},${mix(c[1],d[1],e)|0},${mix(c[2],d[2],e)|0})`;g.fillRect(x-w/2,y-h/2,w,h)}
  if(solid){const G=g.createLinearGradient(lx,ly,lx+36*sc,ly+44*sc);STOPS.forEach(s=>G.addColorStop(s[0],`rgb(${s[1]},${s[2]},${s[3]})`));g.fillStyle=G;
   LOGO.forEach(([x,y,s],n)=>{const l=still.matches?0:Math.sin(T*1.6-(x+y)*.09)*.35*solid;g.globalAlpha=solid*(n===13?.75:1);rr(lx+x*sc,ly+(y+l*solid)*sc,s*sc,s*sc,(s>5?1.6:1)*sc)})}
 }
 g.globalAlpha=1;
}
function words(t){caps.forEach((c,i)=>{const d=t-i,last=i===5,o=last?ss(-.14,-.01,d):i===4?1-ss(.05,.13,Math.abs(d)):1-ss(.16,.32,Math.abs(d));c.style.opacity=o;c.style.transform=still.matches?'none':`translateY(${last?(1-o)*40:-d*90}px)`;c.style.pointerEvents=o>.8?'auto':'none'});
 const s=t<4.7;skip.style.opacity=s?1:0;skip.style.pointerEvents=s?'auto':'none'}
let cur=null,last=0,dirty=true;
const goal=()=>cl(-track.getBoundingClientRect().top/(track.offsetHeight-innerHeight));
let live=false;
function tick(now){if(!live)return;requestAnimationFrame(tick);const s=goal(),dt=Math.min(64,now-last);last=now;
 /* a phone that cannot keep up gets a lighter picture: fewer pixels, then fewer strands */
 slow=slow*.95+dt*.05;if(slow>24&&q0>1){q0=q0>1.5?1.5:1;slow=0;size()}
 const old=cur;cur=cur===null||still.matches?s:s+(cur-s)*Math.exp(-dt/120);if(Math.abs(cur-s)<1e-5)cur=s;
 if(still.matches&&old===cur&&!dirty)return;dirty=false;
 let t=story(cur);if(still.matches)t=Math.round(t);words(t);draw(t,now)}
const end=smooth=>scrollTo({top:scrollY+track.getBoundingClientRect().bottom-innerHeight,behavior:smooth&&!still.matches?'smooth':'instant'});
skip.addEventListener('click',()=>end(true));cta.addEventListener('focus',()=>{if(goal()<.93)end(false)});
const ro=new ResizeObserver(size);ro.observe(cv);size();document.fonts&&document.fonts.ready.then(()=>dirty=true);
const lang=new MutationObserver(()=>dirty=true);lang.observe(app,{attributes:true,attributeFilter:['data-lang']});
/* icons load when the scene is a screen or two away; drawing runs only while it is on screen */
const near=new IntersectionObserver(([e])=>{if(e.isIntersecting){APPS.forEach(A=>A.load());near.disconnect()}},{rootMargin:'150% 0px'});near.observe(track);
const seen=new IntersectionObserver(([e])=>{const on=e.isIntersecting;if(on&&!live){live=true;dirty=true;requestAnimationFrame(tick)}else if(!on)live=false});seen.observe(track);
})();
