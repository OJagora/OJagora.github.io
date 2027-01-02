(()=>{
'use strict';
const N=128,H=N/2,NN=N*N,tau=2*PI,D=216,L=72,T=5,step=D/N;
const grid=()=>new Float64Array(NN);
const m=grid(),re=grid(),im=grid(),outR=grid(),outI=grid();
const wave=Float64Array.from({length:N},(_,i)=>Math.cos(tau*i/N));
const sine=wave.map((_,i)=>Math.sin(tau*i/N));
const swap=wave.map((_,i)=>parseInt(i.toString(2).padStart(7,'0').split('').reverse().join(''),2));
const pos=v=>L+(v+.5)*step, ordinate=v=>T+(v+.5)*step;
const indexX=x=>clamp(Math.floor((x-L)/step),0,N-1),indexY=y=>clamp(Math.floor((y-T)/step),0,N-1);
const kyFor=l=>(l%2?1:-1)*Math.ceil(l/2);
const order=k=>k>0?2*k-1:-2*k;
const lineAt=t=>Math.round(t*(N-1));
let alpha=68,kx=3,bx=23,by=-11,dirty=true,last=-1,changed=true;
const gain=()=>Math.sin(alpha*PI/180);
function texture(n=N){
 const c=document.createElement('canvas');c.width=c.height=n;
 const ctx=c.getContext('2d'),img=ctx.createImageData(n,n);
 return {c,ctx,img,bytes:img.data};
}
const slice=texture(),spectrum=texture(),term=texture(4*N),image=texture();
function put(a){a.ctx.putImageData(a.img,0,0)}
function show(g,a,smooth=false){
 g.imageSmoothingEnabled=smooth;
 g.drawImage(a.c,L,T,D,D);
}
// Centered two-dimensional DFT. Array rows increase downward for both grids.
function fft(R,I,inverse){
 const flip=()=>{
  for(let y=0;y<N;y++)for(let x=(y+1)%2;x<N;x+=2){
   const j=N*y+x;R[j]*=-1;I[j]*=-1;
  }
 };
 flip();
 for(const stride of [1,N])for(let q=0;q<NN;q+=N){
  const base=q/stride;
  for(let i=0;i<N;i++)if(i<swap[i]){
   const a=base+i*stride,b=base+swap[i]*stride;
   let t=R[a];R[a]=R[b];R[b]=t;t=I[a];I[a]=I[b];I[b]=t;
  }
  for(let h=1;h<N;h*=2)for(let start=0;start<N;start+=2*h)for(let i=0;i<h;i++){
   const j=i*H/h,a=base+(start+i)*stride,b=a+h*stride;
   const c=wave[j],s=(inverse?1:-1)*sine[j],r=c*R[b]-s*I[b],v=c*I[b]+s*R[b];
   R[b]=R[a]-r;I[b]=I[a]-v;R[a]+=r;I[a]+=v;
  }
 }
 flip();
 if(inverse)for(let j=0;j<NN;j++){R[j]/=NN;I[j]/=NN}
}
// Analytic teaching phantom. Positions in pixels, one pixel = 2 mm.
function phantom(x,y){
 const a=Math.abs(x),u=a/(46+.026*y),v=y/57,r=Math.hypot(u,v);
 if(r>1.02)return 0;
 if(r>.96)return .66;
 if(r>.904)return .062;
 if(Math.hypot(x-bx,y-by)<6.5)return .99;
 const th=Math.atan2(y,a),fold=th+.016*Math.sin(.53*x+.6*y)+.027*Math.sin(13*th);
 const sulcus=.5+.5*Math.cos(33*fold+.21*y+Math.sin(.19*x));
 const detail=.5+.5*Math.cos(22*th+Math.sin(.33*y)+.11*x);
 if(r>.87-.108*Math.pow(sulcus,4)-.051*Math.pow(detail,4)||a<.65+.54*Math.sin(.35*y)&&Math.abs(y)>14)return .19;
 let p=.56;
 if(r<.71-.18*sulcus-.067*detail&&a>3+1.6*Math.cos(.42*y))p=.75;
 const wing=Math.abs(a-6-.024*(y+4)*(y+4)+1.4*Math.sin(y*.19));
 if(y>-20&&y<13&&wing<2.1+1.6*Math.cos(.39*y+.76))p=.12;
 if(Math.hypot((a-14+.17*y)/4,(y+2)/11)<1)p=.47;
 if(Math.hypot(x/6,(y+20)/4)<1)p=.38;

 return p+.021*Math.sin(x*5+y*3)*Math.cos(y*11-x*2);
}
function prepare(l){
 if(dirty){
  for(let y=0,j=0;y<N;y++)for(let x=0;x<N;x++,j++){
   const v=m[j]=phantom(x-H,H-y);
   re[j]=v;im[j]=0;
   const c=slice.bytes;c[4*j]=255-174*v;c[4*j+1]=255-77*v;c[4*j+2]=255-89*v;c[4*j+3]=255;
  }
  put(slice);fft(re,im,false);dirty=false;changed=true;
 }
 if(l===last&&!changed)return;
 const s=gain();
 for(let y=0,j=0;y<N;y++){
  const acquired=order(H-y)<=l;
  for(let x=0;x<N;x++,j++){
   outR[j]=acquired?re[j]*s:0;outI[j]=acquired?im[j]*s:0;
   if(acquired)pixel(spectrum.bytes,j*4,Math.min(1,Math.log1p(Math.hypot(outR[j],outI[j]))/6.4));
   else spectrum.bytes[j*4+3]=0;
  }
 }
 put(spectrum);fft(outR,outI,true);
 for(let j=0;j<NN;j++)pixel(image.bytes,4*j,Math.min(1,Math.hypot(outR[j],outI[j])));
 put(image);last=l;changed=false;
}
function ellipse(g,x,y,w,h,fill,col,width=1){
 g.beginPath();g.ellipse(x,y,w,h,0,0,tau);
 if(fill){g.fillStyle=fill;g.fill()}
 if(col){g.strokeStyle=col;g.lineWidth=width;g.stroke()}
}
const cx=161,cy=153,R=107,z=.914,f=Math.sqrt(1-z*z);
function spin(g,time){
 const a=alpha*PI/180,r=R*gain(),h=R*z*Math.cos(a),phi=-time*1.1;
 const top=cy-h,tip=[cx+r*Math.cos(phi),top-r*f*Math.sin(phi)];
 ellipse(g,cx,cy,134,134*f,'#e3f5f1',ice);
 for(let i=1;i<=3;i++)ellipse(g,cx,cy,i*33,i*33*f,null,'#bfdfda');
 for(let i=0;i<12;i++){
  const t=i*PI/12,u=134*Math.cos(t),v=f*134*Math.sin(t);
  line(g,[cx-u,cy-v],[cx+u,cy+v],'#bfdfda');
 }
 arrow(g,cx,cy,cx,15,ink,1.65,7);label(g,cx+13,14,'z',ink,15);
 arrow(g,24,112,24,34,sea,2.1,8);label(g,24,128,'B₀',sea,16,'center',true);
 if(r>1){
  const cone=[[cx,cy]];
  for(let i=0;i<=80;i++)cone.push([cx+r*Math.cos(i*tau/80),top-r*f*Math.sin(i*tau/80)]);
  path(g,cone,null,1,'#00938411');
  ellipse(g,cx,top,r,r*f,null,sea,1.35);
  for(let i=14;i>0;i--){
   const t=phi+i*.064;
   circle(g,cx+r*Math.cos(t),top-f*r*Math.sin(t),.4+(15-i)*.15,'rgba(234,81,34,'+(15-i)/20+')');
  }
  line(g,tip,[tip[0],tip[1]+h],sea,1,[3,3]);
  arrow(g,cx,cy,tip[0],tip[1]+h,sea,1.6,5);
 }
 const arc=Array.from({length:91},(_,i)=>[cx+R*Math.sin(i*PI/180),cy-R*z*Math.cos(i*PI/180)]);
 path(g,arc,ice,1.4,null,[3,4]);path(g,arc.slice(0,alpha+1),orange,2.2);
 for(let i=0;i<=90;i+=15)circle(g,...arc[i],1.6,i<=alpha?orange:ice);
 line(g,[cx,cy],arc[alpha],rust,1,[3,4]);
 arrow(g,cx,cy,...tip,orange,3.8,10);
 circle(g,cx,cy,3.5,ink);circle(g,...arc[alpha],6,orange,white,1.9);
 label(g,338,28,'α = '+alpha+'°',rust,17,'right',true);
 label(g,338,51,'RF',soft,13,'right');
 arrow(g,61,28,80,28,orange,2.7,6);label(g,95,28,'M',rust,15,'center',true);
 label(g,11,242,'B₀ = 3 T',ink,14,'left',true);
 label(g,349,242,'f₀ ≈ 127,7 MHz',soft,14,'right');
}
function axes(g,k){
 const x=L-12,y=T+D;
 arrow(g,x,y,x,T+21,soft,1.2,5);
 label(g,x,T+7,k?'kᵧ':'y',ink,14);
 arrow(g,L,y+10,L+D-7,y+10,soft,1.2,5);label(g,L+D+8,y+10,k?'kₓ':'x',ink,14);
}
function locator(g){
 const x=pos(bx+H),y=ordinate(H-by);
 circle(g,x,y,6.5*step,null,white,3.3);
 circle(g,x,y,6.5*step,null,orange,1.8);
}
function encoding(g,ky){
 show(g,slice,true);axes(g,false);
 // A sparse sample of the actual voxel phases, relative to the carrier.
 for(let y=10;y<N;y+=9)for(let x=10;x<N;x+=9){
  const p=m[N*y+x];if(p<.05)continue;
  const phase=(kx*(x-H)+ky*(H-y))&(N-1),a=pos(x),b=ordinate(y);
  const w=7.6*gain()*Math.sqrt(p),active=Math.hypot(x-H-bx,H-y-by)<=6.5;
  circle(g,a,b,6.9,'#ffffff8a');
  if(w>.2)arrow(g,a,b,a+w*wave[phase],b+w*sine[phase],active?rust:ink,1.5,Math.min(w*.55,3.1));
  circle(g,a,b,.85,active?orange:sea);
 }
 locator(g);
 label(g,180,248,'φ = −2π (kₓ x + kᵧ y)',ink,15);
}
function trace(g,ky){
 const row=N*(H-ky),a=32,b=344,at=k=>a+(b-a)*k/(N-1),xx=at(kx+H);
 let scale=1e-10;
 for(let j=row;j<row+N;j++)scale=Math.max(scale,Math.abs(re[j]),Math.abs(im[j]));
 const s=42*gain()/scale;
 for(let i=0;i<2;i++){
  const y=59+i*111,A=i?im:re,col=i?sea:ink,points=[];
  for(let j=0;j<=8;j++)line(g,[at(j*(N-1)/8),y-44],[at(j*(N-1)/8),y+44],rule,.8);
  line(g,[a,y],[b,y],ice,1.4);
  for(let j=0;j<N;j++)points.push([at(j),y-A[row+j]*s]);
  path(g,[[a,y],...points,[b,y]],null,1,i?'#007c7319':'#102e4012');
  path(g,points,col,1.7);
  label(g,13,y,i?'Q':'I',col,17,'center',true);
  line(g,[xx,y-49],[xx,y+49],orange,1.45);
  circle(g,...points[kx+H],4.6,orange,white,1.4);
 }
 label(g,a,242,'−64',soft,13,'left');
 label(g,b,242,'63',soft,13,'right');
 label(g,(a+b)/2,242,'kₓ = '+fmt(kx,0)+' Δk',rust,14,'center',true);
}
function kspace(g,ky){
 g.fillStyle='#f0f6f6';g.fillRect(L,T,D,D);
 for(let i=0;i<=8;i++){
  line(g,[L+i*27,T],[L+i*27,T+D],rule);
  line(g,[L,T+i*27],[L+D,T+i*27],rule);
 }
 show(g,spectrum);axes(g,true);
 const x=pos(kx+H),y=ordinate(H-ky);
 line(g,[L,y],[L+D,y],orange,1.35);
 arrow(g,L+D+21,y,L+D+3,y,orange,2,5);
 circle(g,x,y,4.2,orange,white,1.6);
 label(g,180,248,'kᵧ = '+fmt(ky,0)+' Δk     ·     log (1 + |S|)',ink,13.5);
}
const wave4=Float64Array.from({length:4*N},(_,i)=>Math.cos(tau*i/(4*N)));
const sin4=wave4.map((_,i)=>Math.sin(tau*i/(4*N)));
let lastA,lastB,lastK;
function component(g,ky){
 const j=(H-ky)*N+H+kx,A=re[j]*gain()/NN,B=im[j]*gain()/NN,amp=Math.hypot(A,B);
 // Sample the continuous basis wave at 4× resolution for display only.
 if(lastA!==A||lastB!==B||lastK!==j){
  const n=4*N,C=amp>1e-12?A/amp:0,S=amp>1e-12?B/amp:0;
  for(let y=0,q=0;y<n;y++)for(let x=0;x<n;x++,q++){
   const i=((x-n/2-2)*kx+(n/2+2-y)*ky)&(n-1);
   pixel(term.bytes,4*q,.5+.5*(C*wave4[i]-S*sin4[i]));
  }
  put(term);lastA=A;lastB=B;lastK=j;
 }
 show(g,term,true);
 const m=amp*1000;
 label(g,180,243,(m>0&&m<.001?'A < 0,001':'A = '+fmt(m,3))+' × 10⁻³',ink,14);
 for(let i=0;i<150;i++){
  g.fillStyle=paint(1-i/149);g.fillRect(L+D+14,38+i,8,1.2);
 }
 label(g,316,38,'+A',soft,13,'left');label(g,316,113,'0',soft,13,'left');label(g,316,188,'−A',soft,13,'left');
}
function reconstruction(g,l){
 show(g,image,true);
 const y=T+D-14;
 line(g,[L+12,y],[L+12+step*20,y],white,2);
 for(const x of [L+12,L+12+step*20])line(g,[x,y-3],[x,y+3],white,1.2);
 label(g,L+29,y-12,'4 cm',white,12.5);
 label(g,180,243,(l+1)+' / 128 lignes   ·   |TF⁻¹(S)|',ink,14,'center',true);
}
lab({
 titles:['Bascule et précession','Codage spatial','Signal de l’antenne','Espace k','Onde élémentaire','Image reconstruite'],
 label:'Lignes',ticks:['1','43','86','128'],start:26/127,duration:17,animate:[0],
 hints:[
 'Glisser sur l’arc pour modifier l’angle de bascule RF. Précession au ralenti, sans relaxation.',
 'Déplacer le disque. Les flèches indiquent la phase de quelques voxels dans le repère tournant.',
 'Choisir un échantillon de la ligne. I et Q sont les parties réelle et imaginaire à la même échelle, ajustée par ligne.',
 'En sélectionnant une fréquence spatiale, on affiche la ligne de mesure correspondante. On acquiert les lignes du centre vers les bords, avec un pas Δk = 1 / (25,6 cm).',
 'Partie réelle du terme de Fourier sélectionné, affichée à son propre contraste. Glisser pour changer de fréquence.',
 'Module de la transformée inverse, avec zéros pour les lignes manquantes. Glisser pour déplacer le disque.'
 ],
 draw(i,g,t,clock){
  const l=lineAt(t),ky=kyFor(l);
  if(!i){spin(g,clock);return}
  prepare(l);
  if(i===1)encoding(g,ky);
  if(i===2)trace(g,ky);
  if(i===3)kspace(g,ky);
  if(i===4)component(g,ky);
  if(i===5)reconstruction(g,l);
 },
 pointer(i,x,y,kind,t){
  if(kind==='up')return;
  if(i===0){
   alpha=clamp(Math.round(Math.atan2(Math.max(0,x-cx),Math.max(0,(cy-y)/z))*180/PI),0,90);changed=true;
  }
  if(i===1||i===5){
   const u=indexX(x)-H,v=H-indexY(y);
   const r=Math.max(1,Math.hypot(u/30,v/37));
   bx=Math.round(u/r);by=Math.round(v/r);dirty=true;
  }
  if(i===2)kx=clamp(Math.round((x-32)/312*(N-1)),0,N-1)-H;
  if(i===3||i===4){
   kx=indexX(x)-H;
   return order(H-indexY(y))/(N-1);
  }
 }
});
})();
