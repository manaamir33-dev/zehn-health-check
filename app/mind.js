/* The living dot: one field of points that becomes noise, a crowd, one dot, a mind, then the name. */
const MIND=(()=>{
const cv=document.getElementById('mind'),c=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,N=1500;
let up=0,uw=0,W,H,D,run=false,at=3,to=3,burst=0,shake=0,fill=0,S=[],t0=0;
const R=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const build=()=>{D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;
 const col=Math.round(Math.sqrt(N*W/H)),gap=W*1.06/col,mid=Math.round(N*.36/col)*col+Math.round(col/2);
 const o=document.createElement('canvas'),s=Math.min(W*.8,430);o.width=s;o.height=s*.42;const x=o.getContext('2d');x.font=`600 ${s*.36}px O`;x.textAlign='center';x.textBaseline='middle';x.fillText('Zehn',s*.46,s*.21);const d=x.getImageData(0,0,o.width,o.height).data,pt=[];for(let yy=0;yy<o.height;yy+=3)for(let xx=0;xx<o.width;xx+=3)if(d[(yy*o.width+xx)*4+3]>128)pt.push([xx-s/2,yy-s*.21]);
 const gx=s*.445,gy=s*.105;
 S=[...Array(N)].map((_,i)=>{const th=Math.acos(1-2*(i+.5)/N),ph=i*2.399963,dot=i%7==0,a=R(i,5)*6.283,q=Math.sqrt(R(i,6))*s*.036,p=dot?[gx+Math.cos(a)*q,gy+Math.sin(a)*q]:pt.length?pt[Math.floor(R(i,7)*pt.length)]:[0,0];
  return{n:[(R(i,1)-.5)*W*1.5,(R(i,2)-.5)*H*1.25,(R(i,3)-.5)*500],g:[(i%col-col/2+.5)*gap,(Math.floor(i/col)-N/col/2+.5)*gap,0],s:[Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph)],w:[p[0],p[1],0],dot,hero:i==mid,r:R(i,4)}})};
const E=x=>x<0?0:x>1?1:x*x*(3-2*x),mix=(a,b,k)=>a+(b-a)*k;
const draw=t=>{const T=calm?0:t/1000;at+=(to-at)*(calm?1:.075);up+=(uw-up)*(calm?1:.1);fill*=1;shake*=.9;if(burst>0)burst=Math.min(1,burst+.03);
 c.setTransform(D,0,0,D,0,0);c.fillStyle='#0b0a0c';c.fillRect(0,0,W,H);
 const cx=W/2+Math.sin(t/22)*shake,cy=H*mix(.36,.3,E(at-3))-H*.085*up,rad=Math.min(W*.37,H*.24,210)*(1-.27*up)*(1+Math.sin(T*1.1)*.012+fill*.1),sph=Math.min(E(at-2),1-E(at-3)),lit=Math.max(sph,E(at-3)*.5,E(at-1)*.45*(1-E(at-2)));
 const gl=c.createRadialGradient(cx,cy,0,cx,cy,rad*(2.3+fill));gl.addColorStop(0,`rgba(168,44,62,${.55*lit+fill*.25})`);gl.addColorStop(.45,`rgba(138,36,50,${.24*lit})`);gl.addColorStop(1,'rgba(138,36,50,0)');c.fillStyle=gl;c.fillRect(0,0,W,H);
 const ry=T*.32,cr=Math.cos(ry),sr=Math.sin(ry),k=Math.floor(at),f=E(at-k);
 for(let i=0;i<N;i++){const p=S[i],P=m=>{if(m<=0){const a=T*(.5+p.r)+p.r*9;return[p.n[0]+Math.cos(a)*26,p.n[1]+Math.sin(a*1.3)*26,p.n[2]]}if(m==1)return p.g;if(m==2)return p.hero?[0,0,0]:[p.g[0]*1.16,p.g[1]*1.16,0];if(m==3){const x=p.s[0]*cr+p.s[2]*sr,z=-p.s[0]*sr+p.s[2]*cr,w=1+Math.sin(p.s[1]*7+T*1.7+p.s[0]*4)*.045;return[x*rad*w,p.s[1]*rad*w,z*rad*w]}return p.w};
  const a=P(k),b=f?P(k+1):a;let x=mix(a[0],b[0],f),y=mix(a[1],b[1],f),z=mix(a[2],b[2],f);if(burst){const q=1+burst*burst*(6+p.r*5);x*=q;y*=q}
  const ps=700/(700-z),de=sph?(z/rad+1)/2:.5;let sz=mix(1.25,2.5,de)*ps,al=mix(.16,1,de),cr1=243,cg=238,cb=229;
  const two=E(at-1)*(1-E(at-2)),one=at<1.02?1:0;
  if(sph>.01){const hi=Math.pow(Math.max(0,(-p.s[1]*.55+de-.25)),2.2)*1.25,q=Math.min(1,hi);cr1=mix(cr1,mix(184,255,q),sph);cg=mix(cg,mix(50,226,q),sph);cb=mix(cb,mix(68,214,q),sph)}
  if(at<2.4&&!p.hero)al*=mix(1,.34,two)*mix(mix(.35,.95,p.r),.7,E(at));
  if(at>3&&p.dot){const q=E(at-3);cr1=mix(cr1,214,q);cg=mix(cg,70,q);cb=mix(cb,88,q)}
  if(at>3)al=mix(al,.95,E(at-3));if(at>3)sz=mix(sz,2.1,E(at-3));
  if(p.hero){const q=E(at-1)*(1-E((at-2)*2.4));if(q>0){const r0=mix(2,30+Math.sin(T*2)*1.5,q),g=c.createRadialGradient(cx+x-r0*.3,cy+y-r0*.35,0,cx+x,cy+y,r0);g.addColorStop(0,'#ee7b87');g.addColorStop(.5,'#c2414f');g.addColorStop(1,'#7c1f2d');c.globalAlpha=1;c.fillStyle=g;c.beginPath();c.arc(cx+x,cy+y,r0,0,7);c.fill();continue}}
  c.globalAlpha=Math.max(0,al*(1-burst));c.fillStyle=`rgb(${cr1|0},${cg|0},${cb|0})`;c.fillRect(cx+x*ps-sz/2,cy+y*ps-sz/2,sz,sz)}
 c.globalAlpha=1};
const loop=t=>{if(!run)return;draw(t);if(!calm||Math.abs(to-at)>.001)requestAnimationFrame(loop)};
addEventListener('resize',()=>{if(run){build();if(calm)draw(0)}});
return{show(s,jump){to=s;if(jump)at=s;burst=0;cv.hidden=false;if(!run||calm){if(!run)build();run=true;requestAnimationFrame(loop)}},go(s){to=s;if(calm&&run)requestAnimationFrame(loop)},fill(v){fill=v},lift(v){uw=v},no(){shake=16;if(calm)draw(0)},async boom(){burst=.01;await new Promise(r=>setTimeout(r,calm?0:520));run=false;cv.hidden=true;burst=0;fill=0},hide(){run=false;cv.hidden=true},calm}
})();
