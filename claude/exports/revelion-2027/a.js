const W=1080,H=1350,L=5,c=document.getElementById('c'),x=c.getContext('2d');
let sd=7;const R=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const G=[255,200,95],RED=[255,74,48],BL=[90,130,255],GR=[70,215,140],PK=[255,110,165],YE=[255,214,80],WH=[255,244,220];
const stars=[...Array(110)].map(()=>[R()*W,R()*820,R()*1.3+.4,R()*6.28,1+(R()*3|0)]);
function burst(t,cx,cy,V,n,col,col2){const p=[];for(let i=0;i<n;i++){const z=R()*2-1,a=R()*6.283,r=Math.sqrt(1-z*z),v=V*(.86+R()*.2);p.push([Math.cos(a)*r*v,Math.sin(a)*r*v,R()<.3?col2:col,1.5+R()*.85,R()*6.28])}return{t,cx,cy,p,V,col}}
const B=[burst(.3,185,290,640,230,RED,YE),burst(.85,905,230,620,220,BL,WH),burst(1.35,150,640,470,160,GR,YE),burst(1.8,935,620,500,170,PK,WH),burst(2.25,205,190,560,200,YE,WH),burst(2.75,880,300,640,230,RED,YE),burst(3.2,160,560,520,170,BL,WH),burst(3.7,925,590,480,160,GR,YE),burst(4.15,400,300,560,200,PK,YE),burst(4.6,720,420,600,210,YE,RED)];
// TUS symbol
const T=[],CX=540,CY=415,K=205/91,seg=(a,b,n)=>{for(let i=0;i<n;i++){const u=i/n;T.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,1])}};
for(let i=0;i<120;i++){const a=i/120*6.2832;T.push([Math.cos(a)*88*K,Math.sin(a)*88*K,0])}
const o=(a,b)=>[(a-137)*K,(b-149)*K];
for(const[p,q,r]of[[[75,149],[131,107],[131,191]],[[134,149],[184,107],[184,191]]]){seg(o(...p),o(...q),25);seg(o(...q),o(...r),29);seg(o(...r),o(...p),25)}
const TS=T.map(p=>({p:[p[0]+(R()-.5)*7,p[1]+(R()-.5)*7,p[2]],s:R()*6.28,f:2+(R()*4|0),d:R()*.5,v:(R()-.5)*50,m:1.9+R()*1.1}));
const mod=(a)=>((a%L)+L)%L,cl=(v)=>Math.max(0,Math.min(1,v)),rgb=(k,a)=>`rgba(${k[0]},${k[1]},${k[2]},${a})`;
const spr={};function glow(px,py,r,k,a){if(a<=.004)return;const id=k.join();if(!spr[id]){const s=document.createElement('canvas');s.width=s.height=64;const q=s.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,rgb(k,1));g.addColorStop(.25,rgb(k,.42));g.addColorStop(1,rgb(k,0));q.fillStyle=g;q.fillRect(0,0,64,64);spr[id]=s}x.globalAlpha=Math.min(1,a);x.drawImage(spr[id],px-r,py-r,2*r,2*r);x.globalAlpha=1}
function rocket(a,dur,cx,cy,k){if(a<0||a>dur)return;for(let i=0;i<16;i++){const u=(a-i*.018)/dur;if(u<0)break;const e=1-(1-u)**2,py=820+(cy-820)*e,px=cx+Math.sin(u*9)*3;glow(px,py,i?7-i*.3:12,i?G:WH,(1-i/16)*.7*(1-u*.35)*cl(u*5))}}
function pos(b,p,a){const k=2.6,e=(1-Math.exp(-k*a))/k;return[b.cx+p[0]*e,b.cy+p[1]*e+62*a*a]}
let gold,lw=430,lh;
function prep(){const im=document.getElementById('l');lh=lw*im.naturalHeight/im.naturalWidth;const m=document.createElement('canvas');m.width=lw*2;m.height=lh*2;const q=m.getContext('2d');q.drawImage(im,0,0,m.width,m.height);const d=q.getImageData(0,0,m.width,m.height);for(let i=0;i<d.data.length;i+=4){const lum=(d.data[i]+d.data[i+1]+d.data[i+2])/3,al=d.data[i+3]/255*(1-lum/255);const y=(i/4/m.width|0)/m.height,n=R()*50-25,s=.5+.5*Math.sin(y*11);d.data[i]=214+s*41+n*.5;d.data[i+1]=158+s*58+n;d.data[i+2]=62+s*62+n;d.data[i+3]=255*cl(al*1.25-.08)}q.putImageData(d,0,0);gold=m}
window.draw=(t)=>{t=mod(t);x.globalCompositeOperation='source-over';
let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#070a1c');g.addColorStop(.55,'#121433');g.addColorStop(.8,'#1a1530');g.addColorStop(1,'#0d0b1a');x.fillStyle=g;x.fillRect(0,0,W,H);
x.globalCompositeOperation='lighter';
for(const s of stars){x.fillStyle=`rgba(255,250,235,${.22+.18*Math.sin(s[3]+t/L*6.2832*s[4])})`;x.beginPath();x.arc(s[0],s[1],s[2],0,7);x.fill()}
for(const b of B){const a=mod(t-b.t);rocket(mod(t-b.t+.55),.55,b.cx,b.cy,b.col);
 if(a>2.4)continue;glow(b.cx,b.cy,430,b.col,.30*Math.exp(-a*2.6));glow(b.cx,b.cy,95,WH,1.1*Math.exp(-a*13));
 x.lineCap='round';for(const p of b.p){const q=a/p[3];if(q>=1)continue;let al=(1-q)**.8;if(q>.55)al*=.6+.4*Math.sin(a*42+p[4]);
  let P=pos(b,p,a);for(let i=1;i<=6;i++){const aa=a-i*.032;if(aa<0)break;const Q=pos(b,p,aa);x.strokeStyle=rgb(p[2],al*(1-i/7)*.75);x.lineWidth=3.4*(1-i/9);x.beginPath();x.moveTo(...P);x.lineTo(...Q);x.stroke();P=Q}
  P=pos(b,p,a);glow(P[0],P[1],9,p[2],al);glow(P[0],P[1],4,WH,al)}}
// hero symbol: burst at .7
const h=mod(t-.7);rocket(mod(t-.7+.7),.7,CX,CY,G);
if(h<4.15){glow(CX,CY,520,G,.34*Math.exp(-h*1.5)+.10*cl(h*2)*cl((3.6-h)));glow(CX,CY,150,WH,1.2*Math.exp(-h*10));
 for(const s of TS){const hold=3.0+s.d*.5,f=(q)=>{const e=1-Math.exp(-5.5*q),d=Math.max(0,q-hold);return[CX+s.p[0]*e+s.v*d,CY+s.p[1]*e+150*d*d+Math.sin(q*3+s.s)*1.2]};
  const al=cl((hold+.65-h)/.65)*(.78+.22*Math.sin(h*6.2832*s.f/1.5+s.s));if(al<=0)continue;let P=f(h);
  if(h<.9||h>hold)for(let i=1;i<=7;i++){const q=h-i*.03;if(q<0)break;const Q=f(q);x.strokeStyle=rgb(G,al*(1-i/8)*.6);x.lineWidth=3*(1-i/10);x.beginPath();x.moveTo(...P);x.lineTo(...Q);x.stroke();P=Q}
  P=f(h);const k=s.p[2]?RED:G;glow(P[0],P[1],s.m*7,k,al*.75);glow(P[0],P[1],s.m*2.5,WH,al);
  if(h>.5)for(let e=0;e<2;e++){const per=.75,ph=((h+s.s+e*.37)%per)/per,b0=h-ph*per;if(b0<.4||b0>hold)continue;const q=ph*per,ang=s.s*37+Math.floor((h+s.s+e*.37)/per)*2.4+e,sp=55+45*Math.sin(s.s*9+e),X0=CX+s.p[0],Y0=CY+s.p[1];const f2=z=>[X0+Math.cos(ang)*sp*z,Y0+Math.sin(ang)*sp*z+110*z*z],A=f2(q),Z=f2(Math.max(0,q-.05));x.strokeStyle=rgb(k,(1-ph)*.75);x.lineWidth=2.2;x.beginPath();x.moveTo(...Z);x.lineTo(...A);x.stroke();glow(A[0],A[1],5,WH,(1-ph)*.55)}}}
// text plate
x.globalCompositeOperation='source-over';g=x.createLinearGradient(0,760,0,900);g.addColorStop(0,'rgba(12,11,28,0)');g.addColorStop(1,'rgba(12,11,28,.82)');x.fillStyle=g;x.fillRect(0,760,W,H-760);
x.textAlign='left';x.textBaseline='alphabetic';x.font='112px DL,DX';const s1='Un 2027 fericit',w1=x.measureText(s1).width,wb=x.measureText('!').width,X=(W-w1-wb-4)/2;x.fillStyle='#fff6e4';x.shadowColor='rgba(255,190,90,.35)';x.shadowBlur=26;x.fillText(s1,X,940);
x.fillText('!',X+w1+4,940);x.shadowBlur=0;x.save();x.beginPath();x.rect(X+w1,917,wb+12,40);x.clip();x.fillStyle='#ff4a30';x.fillText('!',X+w1+4,940);x.restore();
x.textAlign='center';x.fillStyle='#efe6d6';x.font='400 36px Inter';x.fillText('Mulțumesc pentru tot ce am învățat',W/2,1008);x.fillText('și am dezvățat împreună la cursurile de AI.',W/2,1057);
x.fillStyle='#fff6e4';x.font='42px DL,DX';x.fillText('Răzvan',W/2,1128);
const m=document.createElement('canvas');m.width=gold.width;m.height=gold.height;const q=m.getContext('2d');q.drawImage(gold,0,0);q.globalCompositeOperation='source-atop';const u=(mod(t-2.2)/L*2.4-.5)*m.width;const sg=q.createLinearGradient(u-130,0,u+130,60);sg.addColorStop(0,'rgba(255,255,235,0)');sg.addColorStop(.5,'rgba(255,255,235,.85)');sg.addColorStop(1,'rgba(255,255,235,0)');q.fillStyle=sg;q.fillRect(0,0,m.width,m.height);x.drawImage(m,(W-lw)/2,1236-lh/2,lw,lh)};
window.ready=(async()=>{await Promise.all([document.fonts.load('40px DL','Un 2027!'),document.fonts.load('40px DX','ăț'),document.getElementById('l').decode()]);prep()})();
