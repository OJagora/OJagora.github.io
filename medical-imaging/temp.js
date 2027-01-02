(()=>{
'use strict';
// Renal activity phantom, 5 mm voxels. Sensor position s = x cos θ + y sin θ.
const N=64, M=72, O=(N-1)/2, NN=N*N, tau=2*PI;
const vec=n=>new Float32Array(n);
let d=1.6,windowE=14,z=25,px=15.5,py=5.5,iterations=9;
const fov=[],volume=vec(NN*N);
for(let y=0,j=0;y<N;y++)for(let x=0;x<N;x++,j++){
 const u=x-O,v=y-O,r=(u/28)**2+(v/19)**2;
 if(r>1)continue;
 fov.push(j);
 for(let h=0;h<N;h++){
  let b=.048+.009*Math.sin(.63*u+.5*v+.4*h);
  if(r>.83)b*=.35;
  if(u*u+(v-7)**2<15)b*=.25;
  // Asymmetric renal cortices and collecting systems.
  const w=h-(u<0?23:27),l=Math.abs(u)-14-.12*w,k=v-5+.09*w;
  const kidney=(l/7)**2+(k/5.6)**2+(w/14)**2;
  if(kidney<1&&((l+6)/4)**2+(w/7)**2+(k/4)**2>1)
   b+=(u<0?1:.8)*(kidney<.47?.57:1.04);
  if(((l+2)/2.4)**2+(w/5)**2+(k/2.5)**2<1)b+=.59;
  if((u/6.5)**2+((v+7)/5.5)**2+((h-53)/6.7)**2<1)b+=1.38;
  volume[h*NN+j]=b;
 }
}
const views=Array.from({length:M},(_,m)=>{
 const a=m*tau/M,c=Math.cos(a),s=Math.sin(a),pos=new Uint8Array(NN),frac=vec(NN);
 for(const j of fov){
  const u=(j%N-O)*c+((j>>6)-O)*s+O;
  pos[j]=Math.floor(u);frac[j]=u-pos[j];
 }
 return {a,c,s,pos,frac}
});
function forward(v,off,{pos,frac},p){
 p.fill(0);
 for(let k=0;k<fov.length;k++){
  const j=fov[k],i=pos[j],x=v[off+j],w=frac[j];
  p[i]+=x*(1-w);p[i+1]+=x*w;
 }
}
function back(p,{pos,frac},v){
 for(let k=0;k<fov.length;k++){
  const j=fov[k],i=pos[j],w=frac[j];
  v[j]+=p[i]+w*(p[i+1]-p[i]);
 }
}
const gaussian=(x,u,s)=>Math.exp(-.5*((x-u)/s)**2);
const peak=[],scatter=[];
for(let e=70;e<=180;e++){
 peak[e]=gaussian(e,140,6);
 scatter[e]=.11*gaussian(e,112,21)/(1+Math.exp((e-137)/3));
}
let direct,fog,gain,weights,keep,range,observed=-1,current=-1,done=-1;
const sino=vec(N*M),plane=vec(NN),bg=vec(N),estimate=vec(NN);
const tmp=vec(N),smooth=vec(N),correction=vec(NN),sensitivity=vec(NN);
function setup(){
 let sum=0;direct=fog=0;
 for(let e=70;e<=180;e++){
  sum+=peak[e]+scatter[e];
  if(Math.abs(e-140)<=windowE){direct+=peak[e];fog+=scatter[e]}
 }
 keep=(direct+fog)/sum;
 // Parallel-hole sensitivity and effective resolution for a fixed representative depth.
 gain=2.6*(d/1.6)**2;
 direct*=gain/15.04;fog*=gain/15.04;
 range=Math.ceil(3*d*.62);
 weights=vec(2*range+1);sum=0;
 for(let k=-range;k<=range;k++)sum+=weights[k+range]=gaussian(k,0,.62*d);
 for(let k=0;k<weights.length;k++)weights[k]/=sum;
 for(let h=0;h<N;h++){
  let total=0;
  for(const j of fov)total+=volume[h*NN+j];
  bg[h]=total*fog/N;
 }
 observed=current=done=-1;
}
setup();
function blur(p,out){
 out.fill(0);
 for(let k=-range;k<=range;k++){
  const w=weights[k+range],end=Math.min(N,N-k);
  for(let i=Math.max(0,-k);i<end;i++)out[i]+=p[i+k]*w;
 }
}
function acquire(h,m,data,off){
 forward(volume,h*NN,views[m],tmp);blur(tmp,smooth);
 // Seed per row and angle makes repeated measurements identical on replay.
 let seed=(((h*M+m+1)*2654435761)>>>0)||17;
 for(let i=0;i<N;i++){
  const stop=Math.exp(-direct*smooth[i]-bg[h]);
  let q=1,n=-1;
  do{
   seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
   q*=((seed>>>0)+.5)/4294967296;n++;
  }while(q>stop);
  data[off+i]=n;
 }
}
function measure(){
 if(observed===z)return;
 for(let m=0;m<M;m++)acquire(z,m,sino,m*N);
 observed=z;done=-1;
}
// ML-EM uses the same collimator blur, interpolation and known scatter background.
let lastIter;
function reconstruct(m){
 measure();
 if(done===m&&lastIter===iterations)return;
 estimate.fill(0);sensitivity.fill(0);
 for(const j of fov)estimate[j]=.15;
 tmp.fill(1);blur(tmp,smooth);
 for(let a=0;a<=m;a++)back(smooth,views[a],sensitivity);
 for(let it=0;it<iterations;it++){
  correction.fill(0);
  for(let a=0;a<=m;a++){
   forward(estimate,0,views[a],tmp);blur(tmp,smooth);
   for(let i=0;i<N;i++)smooth[i]=sino[a*N+i]/(smooth[i]*direct+bg[z]+1e-8);
   blur(smooth,tmp);back(tmp,views[a],correction);
  }
  for(const j of fov)estimate[j]*=correction[j]/sensitivity[j];
 }
 done=m;lastIter=iterations;
}
function raster(h){
 const c=document.createElement('canvas');c.width=N;c.height=h;
 const ctx=c.getContext('2d'),img=ctx.createImageData(N,h);
 return (g,data,x,y,w,height,scale,n=data.length)=>{
  for(let j=0;j<data.length;j++)pixel(img.data,4*j,j<n?Math.sqrt(data[j]/scale):0);
  ctx.putImageData(img,0,0);g.drawImage(c,x,y,w,height);
 }
}
const image=raster(N),map=raster(M),slice=raster(N);
const view=t=>Math.min(M-1,Math.floor(t*M+1e-8));
const project=({c,s})=>px*c+py*s;
const row=()=>Math.round(gain*19);
function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function scale(g,x,y,h,max,unit){
 for(let i=0;i<h;i++)rect(g,x,y+i,7,1.1,paint(1-i/h));
 label(g,x+12,y,max,ink,13,'left');label(g,x+12,y+h-2,'0',soft,13,'left');
 label(g,x+3,y+h+16,unit,soft,12.5);
}
function dial(g,k,caption){
 label(g,22,242,caption,ink,14,'left',true);
 line(g,[165,242],[329,242],rule,4);
 const x=165+164*k;line(g,[165,242],[x,242],sea,3);circle(g,x,242,6,white,sea,2.4)
}
function camera(g,v,m,clock){
 g.translate(180,130);
 circle(g,0,0,85,null,rule,1.5);
 for(let i=0;i<M;i++){
  const a=i*tau/M,x=Math.sin(a),y=-Math.cos(a);
  line(g,[82*x,82*y],[x*(i%9?87:91),y*(i%9?87:91)],i<=m?sea:ice,i%9?1.1:2.1)
 }
 g.beginPath();g.ellipse(0,0,70,47.5,0,0,tau);g.fillStyle='#edf6f5';g.fill();g.strokeStyle=ice;g.lineWidth=1.3;g.stroke();
 for(const j of fov){
  const b=volume[z*NN+j],x=(j%N-O)*2.5,y=((j>>6)-O)*2.5;
  if(b>.18)rect(g,x-1.3,y-1.3,2.6,2.6,paint(.14+.53*b));
  if((j*6817%37)<b*7)circle(g,x,y,.86,b>.18?'#f8ffbb':ice);
 }
 const X=px*2.5,Y=py*2.5;
 for(let i=0;i<11;i++){
  const a=i*tau/11+.13,r=16+10*(.5+.5*Math.sin(i*4.3));
  arrow(g,X+6*Math.cos(a),Y+6*Math.sin(a),X+r*Math.cos(a),Y+r*Math.sin(a),'#e675498c',1,3)
 }
 g.save();g.rotate(v.a);
 const s=project(v)*2.5,h=(py*v.c-px*v.s)*2.5;
 rect(g,-80,-98,160,11,ink);
 rect(g,-80,-91,160,4,sea);
 for(let i=-80;i<=80;i+=4)rect(g,i-1,-87,2,7,soft);
 rect(g,s-2.6,-95,5.2,15,orange);
 line(g,[s,h],[s,-91],orange,1.8);
 circle(g,s,h+(-91-h)*((clock*.8)%1),3.7,orange,white,1.2);
 g.restore();circle(g,X,Y,5,white,orange,2.5);
 label(g,-149,-111,'⁹⁹ᵐTc',sea,16,'left',true);
 label(g,150,111,m*5+'°',rust,16,'right',true);
}
function collimator(g,v,m,clock){
 const X=128,Y=194,H=132,F=78,w=13*d/1.6;
 const phase=(clock*.8)%1,flash=Math.exp(-((1-phase)*10));
 for(let k=-2;k<=2;k++){
  const x=X+k*42,b=gaussian(k,0,.78);
  rect(g,x-16,15+20*(1-b),32,20*b,sea);
  path(g,[[x-13,39],[x+13,39],[x+13,49],[x+19,57],[x-19,57],[x-13,49]],soft,1.1,'#e1eeee');
  line(g,[x-17,54],[x+17,54],ink,1.4);
 }
 rect(g,23,59,210,17,'#b4e5cf');
 for(let k=-5;k<5;k++){
  const x=X+k*21+w/2;
  rect(g,x,F,21-w,H-F,ink);rect(g,x,F,1.5,H-F,soft)
 }
 // The oblique photon enters the next bore and stops at its far wall.
 const hit=Y-(21+w/2)/.30;
 arrow(g,X,Y,X+21+w/2,hit,rust,2,5);
 circle(g,X+21+w/2,hit,3.8,orange);
 arrow(g,X,Y,X,68,sea,2.4,6);
 circle(g,X,Y+(68-Y)*phase,3,orange);
 for(let k=-5;k<=5;k++)line(g,[X,68],[X+16*k,57],'#00807185',1);
 circle(g,X,68,5+9*flash,'#fff9c6bc');
 circle(g,X,68,3.5,'#fff8a0',orange);
 for(let k=0;k<9;k++){
  const a=k*tau/9;line(g,[X+4*Math.cos(a),Y+4*Math.sin(a)],[X+11*Math.cos(a),Y+11*Math.sin(a)],ice,1.3)
 }
 circle(g,X,Y,5,orange);
 label(g,X-16,174,'γ',sea,17);
 label(g,171,193,'⁹⁹ᵐTc',rust,14);
 for(const [h,name] of [[45,'Capteurs'],[68,'NaI(Tl)'],[102,'Plomb']]){
  line(g,[234,h],[246,h],ice);label(g,252,h,name,ink,14,'left')
 }
 label(g,251,154,'Sensibilité',soft,13,'left');
 label(g,251,175,'× '+fmt(gain/2.6,2),sea,16,'left',true);
 dial(g,(d-.8)/1.6,'Ø  '+fmt(d)+' mm')
}
const E=e=>29+(e-70)*2.72;
function spectrum(g){
 const y=206,L=E(140-windowE),R=E(140+windowE);
 label(g,25,17,(140-windowE)+' – '+(140+windowE)+' keV',rust,15,'left',true);
 label(g,335,17,fmt(100*keep,0)+' % retenus',sea,14,'right',true);
 rect(g,L,38,R-L,y-38,'#fff0e8');
 for(let e=70;e<=180;e++){
  const x=E(e),b=146*scatter[e],p=146*peak[e];
  rect(g,x-1.36,y-b,2.74,b,soft);rect(g,x-1.36,y-b-p,2.74,p,sea)
 }
 for(const x of [L,R]){
  line(g,[x,38],[x,y],orange,1.5);circle(g,x,76,5.5,white,orange,2.3)
 }
 line(g,[E(70),y],[E(180),y],ink);
 for(let e=80;e<=180;e+=20){
  line(g,[E(e),y],[E(e),y+5],ink);label(g,E(e),221,String(e),e===140?sea:soft,13);
 }
 label(g,180,244,'Énergie (keV)',ink,14);
 label(g,30,53,'Spectre relatif',soft,13,'left');
 label(g,30,106,'Pic γ',sea,14,'left',true);
 line(g,[67,106],[E(131),106],sea,1,[3,3]);
 label(g,30,163,'Diffusion',soft,14,'left');
 path(g,[[96,163],[110,163],[126,188]],soft);
}
const L=74,T=5,W=212,U=W/N;
function scintigraphy(g,v,m){
 if(current!==m){
  for(let h=0;h<N;h++)acquire(h,m,plane,h*N);
  current=m;
 }
 image(g,plane,L,T,W,W,row());
 const x=180+project(v)*U,y=T+(z+.5)*U;
 line(g,[L-11,y],[L+W+11,y],orange,1.3);
 circle(g,x,y,4.7,null,white,1.6);circle(g,L-8,y,4.5,white,orange,2);
 label(g,49,108,'z',soft,15,'right');
 scale(g,303,36,128,row(),'coups');
 let count=0;for(let i=0;i<NN;i++)count+=plane[i];
 label(g,L,240,m*5+'°',rust,15,'left',true);
 label(g,L+W,240,count.toLocaleString('fr-FR')+' détections',ink,14,'right')
}
const S=57,B=10,D=246,A=207;
function sinogram(g,v,m){
 measure();
 g.imageSmoothingEnabled=false;
 map(g,sino,S,B,D,A,row(),(m+1)*N);
 for(let i=0;i<=4;i++){
  const y=B+i*A/4;
  line(g,[S-4,y],[S,y],soft);label(g,S-8,y,90*i+'°',soft,13,'right');
 }
 const x=180+project(v)*D/N,y=B+(m+.5)*A/M;
 const pts=views.map((u,i)=>[180+project(u)*D/N,B+(i+.5)*A/M]);
 path(g,pts,'#ffb294',1.45,null,[3,3]);
 line(g,[S,y],[S+D+8,y],orange,1.5);
 circle(g,x,y,4.2,orange,white,1.6);
 label(g,180,240,'Position (cm)',ink,14);
 label(g,S,240,'−16',soft,13);
 label(g,S+D,240,'16',soft,13)
}
function reconstruction(g,v,m){
 reconstruct(m);
 slice(g,estimate,L,T,W,W,1.3);
 const x=180+px*U,y=T+W/2+py*U;
 circle(g,x,y,6,null,ink,3);circle(g,x,y,6,null,'#ff8855',1.9);
 scale(g,304,36,128,'1,3','u. a.');
 label(g,42,99,m+1+' / '+M,sea,13,'center',true);label(g,42,117,'vues',soft,13);
 dial(g,(iterations-1)/23,iterations+(iterations===1?' itération':' itérations'))
}
let mode;
lab({
 titles:['Rotation de la caméra','Collimation et détection','Fenêtre en énergie','Scintigraphie planaire','Sinogramme de la coupe','Coupe TEMP · ML-EM'],
 label:'Rotation',ticks:['0°','90°','180°','270°','360°'],start:21/72,duration:14,animate:[0,1],
 hints:[
 'On peut faire tourner la caméra autour de la coupe ou déplacer le point orange dans les reins simulés.',
 'Régler le diamètre des canaux. Une ouverture plus grande augmente les comptages et élargit la réponse spatiale.',
 'Déplacer une limite de la fenêtre centrée sur 140 keV. Le modèle compte les photons directs et un fond diffusé uniforme.',
 'Glisser la ligne orange pour choisir la coupe. Chaque vue simule un comptage de Poisson, sans atténuation.',
 'Choisir une orientation en glissant verticalement. Les pointillés indiquent la trajectoire théorique du point orange.',
 'Déplacer le point repère ou régler le nombre d’itérations de la reconstruction par maximum de vraisemblance.'
 ],
 draw(i,g,t,clock){
  const m=view(t),v=views[m];
  [camera,collimator,spectrum,scintigraphy,sinogram,reconstruction][i](g,v,m,clock)
 },
 pointer(i,x,y,kind,t){
  if(kind==='up')return;
  if(kind==='down'){
   mode=i===0&&Math.hypot(x-180,y-130)>76?'rotate':i===5&&y>224?'iter':'pick'
  }
  if(i===0&&mode==='rotate')return ((Math.atan2(x-180,130-y)/tau+1)%1);
  if(i===0||i===5&&mode==='pick'){
   const u=(x-180)/(i===0?2.5:U),v=(y-(i===0?130:T+W/2))/(i===0?2.5:U);
   const k=Math.max(1,Math.hypot(u/27,v/18));px=u/k;py=v/k
  }
  if(i===1){d=.8+Math.round(16*clamp((x-165)/164,0,1))/10;setup()}
  if(i===2){windowE=clamp(Math.round(Math.abs(x-E(140))/2.72),4,36);setup()}
  if(i===3)z=clamp(Math.floor((y-T)/U),0,N-1);
  if(i===4)return clamp((y-B)/A,0,1);
  if(i===5&&mode==='iter')iterations=1+Math.round(23*clamp((x-165)/164,0,1))
 }
});
})();
