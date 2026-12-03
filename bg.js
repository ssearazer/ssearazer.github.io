(()=>{const c=document.createElement('canvas');c.id='bg';document.body.prepend(c);
// Soft glow blobs + cursor glow are plain DOM layers moved with transform only (compositor, no main-thread painting); the canvas only draws dots and links.
const gl=document.createElement('div');gl.id='bgl';gl.setAttribute('aria-hidden','true');gl.innerHTML='<i></i><i></i><i></i><b></b>';document.body.prepend(gl);
const B=[...gl.querySelectorAll('i')],mg=gl.querySelector('b');
const x=c.getContext('2d'),rm=matchMedia('(prefers-reduced-motion:reduce)'),d=Math.min(devicePixelRatio||1,1.5);
let w,h,R=0,P=[],S=[],m={x:-999,y:-999},t=0,run=1,k='255,255,255',kc=0;
const size=()=>{w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);R=Math.max(w,h)*.38;B.forEach(e=>{e.style.width=e.style.height=R*2+'px'});P=Array.from({length:Math.min(110,w*h/14000|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.4}))};
addEventListener('resize',size);addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});document.addEventListener('pointerleave',()=>m.x=-999);
document.addEventListener('visibilitychange',()=>{run=!document.hidden;last=0;if(run)requestAnimationFrame(loop)});
window.burst=(bx,by,n=36)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,v=Math.random()*5+1.5;S.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1})}};
const IGN='a,button,select,input,textarea,.shot,.lb,.mp,label';let dn=null,lx=0,ly=0;
window.addNode=(nx,ny)=>{const u=P.filter(p=>p.u);if(u.length>=70)P.splice(P.indexOf(u[0]),1);P.push({x:nx,y:ny,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,r:2.4,u:1,t:0});burst(nx,ny,8)};
window.bgCount=()=>P.length;
document.addEventListener('pointerdown',e=>{if(e.target.closest(IGN)||(e.pointerType==='mouse'&&e.button))return;dn={x:e.clientX,y:e.clientY,d:0};lx=e.clientX;ly=e.clientY});
document.addEventListener('pointermove',e=>{if(!dn||e.pointerType!=='mouse'||e.buttons!==1)return;if(Math.hypot(e.clientX-lx,e.clientY-ly)>38){addNode(e.clientX,e.clientY);lx=e.clientX;ly=e.clientY;dn.d=1}});
document.addEventListener('pointerup',e=>{if(dn&&!dn.d&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<10)addNode(e.clientX,e.clientY);dn=null});
const g=()=>getComputedStyle(document.documentElement).getPropertyValue('--glow').trim()||'255,255,255';
// Frame-rate independent + adaptive: motion advances by real elapsed time (K = elapsed / 16.67 ms), the display refresh rate is measured
// (window.disp.hz) and, if drawing still costs too much of a frame, the canvas is drawn every 2nd-4th frame so the main thread stays free for the player.
const D=window.disp={hz:60,dt:1000/60,cost:0},fr=[];let last=0,acc=0,fc=0,skip=1,wk=0,nm=0;
function measure(dt){fr.push(dt);if(fr.length>45)fr.shift();if(++nm%30===0&&fr.length>=20){const q=[...fr].sort((a,b)=>a-b)[fr.length>>2];if(q>2&&q<40){D.dt=q;D.hz=Math.round(1000/q)}}}
const L=[[],[],[],[],[]];
function draw(K){if(kc--<=0){k=g();kc=30}x.clearRect(0,0,w,h);const mv=!rm.matches;if(mv)t+=.004*K;
 for(let j=0;j<3;j++)B[j].style.transform=`translate3d(${w*(.5+.4*Math.sin(t*(1+j*.7)+j*2))-R}px,${h*(.5+.35*Math.cos(t*(.8+j*.5)+j))-R}px,0)`;
 if(m.x>0){mg.style.opacity=1;mg.style.transform=`translate3d(${m.x}px,${m.y}px,0)`}else mg.style.opacity=0;
 x.fillStyle=`rgba(${k},.7)`;x.beginPath();
 for(const p of P){if(mv){p.x+=p.vx*K;p.y+=p.vy*K}const dx=p.x-m.x,dy=p.y-m.y,ds=dx*dx+dy*dy;if(ds<22500&&!p.u){const f=1-Math.sqrt(ds)/150;p.x+=dx*f*.03*K;p.y+=dy*f*.03*K}
  if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;x.moveTo(p.x+p.r,p.y);x.arc(p.x,p.y,p.r,0,6.3)}
 x.fill();
 for(const p of P)if(p.u&&p.t<45){x.strokeStyle=`rgba(${k},${.8*(1-p.t/45)})`;x.beginPath();x.arc(p.x,p.y,4+p.t*1.4,0,6.3);x.stroke();p.t+=K}
 for(const l of L)l.length=0;
 for(let i=0;i<P.length;i++){const a=P[i];for(let j=i+1;j<P.length;j++){const b=P[j],dx=a.x-b.x,dy=a.y-b.y,ds=dx*dx+dy*dy;if(ds<9000){L[Math.min(4,(1-ds/9000)*5|0)].push(a.x,a.y,b.x,b.y)}}}
 for(let q=0;q<5;q++){const l=L[q];if(!l.length)continue;x.strokeStyle=`rgba(${k},${.18*(q+.5)/5})`;x.beginPath();for(let n=0;n<l.length;n+=4){x.moveTo(l[n],l[n+1]);x.lineTo(l[n+2],l[n+3])}x.stroke()}
 const dm=Math.pow(.95,K);S=S.filter(s=>s.l>0);for(const s of S){s.x+=s.vx*K;s.y+=s.vy*K;s.vx*=dm;s.vy=s.vy*dm+.08*K;s.l-=.02*K;x.fillStyle=`rgba(${k},${Math.max(s.l,0)})`;x.beginPath();x.arc(s.x,s.y,Math.max(2.2*s.l+.5,.1),0,6.3);x.fill()}}
function loop(now){if(!run)return;requestAnimationFrame(loop);now=now||performance.now();let dt=last?now-last:1000/60;last=now;if(dt>100)dt=1000/60;else measure(dt);acc+=dt/16.667;
 if(++fc%skip)return;const K=Math.min(acc,6),t0=performance.now();acc=0;draw(K);const cs=performance.now()-t0;wk=wk?wk*.9+cs*.1:cs;D.cost=wk;
 if(fc%30===0)skip=Math.min(4,Math.max(1,Math.ceil(wk/(1000/D.hz*.3))))}
size();requestAnimationFrame(loop)})();
