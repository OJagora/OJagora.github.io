(()=>{
const lambda=.55,n=1.33,rayleigh=()=>3.831706*lambda/(2*PI*na),round=Math.round;
let na=1.10,d=.44,logAlpha=-2.0;
const angle=()=>Math.asin(na/n);
function track(g,x,X,y,u){
 const a=x+(X-x)*u;
 line(g,[x,y],[X,y],rule,4);line(g,[x,y],[a,y],sea,4);
 circle(g,a,y,6,white,orange,2.4)
}
function objective(g){
 const a=angle(),r=94*Math.tan(a);
 const edge=g.createLinearGradient(0,39,0,89);
 edge.addColorStop(0,'#e5f7f5');edge.addColorStop(.76,'#acdfd9');edge.addColorStop(1,'#e9f9f8');
 g.beginPath();g.moveTo(28,66);g.bezierCurveTo(83,31,277,31,332,66);
 g.bezierCurveTo(277,101,83,101,28,66);g.fillStyle=edge;g.fill();g.strokeStyle=sea;g.lineWidth=1.3;g.stroke();
 label(g,22,15,'λ₀ = 550 nm',ink,15,'left');label(g,338,15,'n = 1,33',ink,15,'right');
 path(g,[[180,188],[180-r,94],[180-r,32],[180+r,32],[180+r,94]],null,0,'#20b98b20');
 line(g,[180,25],[180,198],soft,1,[3,4]);
 for(let k=-4;k<=4;k++){
  if(!k)continue;
  const x=180+r*k/4,b=Math.abs(k)===4;
  path(g,[[180,188],[x,94],[x,32]],b?orange:'#168f858a',b?1.9:1);
  if(k%2===0)arrow(g,x,50,x,32,b?orange:sea,1.3,5);
 }
 for(let s of [-1,1]){
  const x=180+s*r;
  line(g,[180+153*s,94],[x,94],ink,6);
  circle(g,x,94,5.7,white,orange,2.5);
 }
 g.beginPath();g.arc(180,188,47,-PI/2,-PI/2+a);g.strokeStyle=rust;g.lineWidth=1.7;g.stroke();
 label(g,180+62*Math.sin(a/2),188-62*Math.cos(a/2),'α',rust,15,'center',true);
 path(g,[[41,192],[318,192],[331,201],[54,201]],ice,1,'#d7f0ed');
 line(g,[54,201],[331,201],sea,1.6);circle(g,180,188,5,orange,white,1.3);
 label(g,25,220,'NA = '+fmt(na,2),ink,16,'left',true);
 label(g,335,220,'α = '+fmt(a*180/PI,1)+'°',soft,14,'right');
 track(g,30,330,244,(na-.45)/.65)
}
// Circular pupil: evaluate J1(q) by its power series for q <= 16.
const airy=new Float64Array(16001);
for(let i=0;i<airy.length;i++){
 const w=-((i/2000)**2);
 let v=1,p=1;
 for(let j=1;j<=36;j++){
  p*=w/(j*(j+1));v+=p;
  if(Math.abs(p)<1e-14)break
 }
 airy[i]=v*v
}
function psf(r){
 const q=2*PI*na*Math.abs(r)/lambda;
 if(q>=16)return 8/(PI*q**3)*(Math.cos(q-3*PI/4)-.375/q*Math.sin(q-3*PI/4))**2;
 const a=q*1000,j=Math.floor(a);
 return airy[j]+(a-j)*(airy[j+1]-airy[j])
}
function image(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const ctx=c.getContext('2d'),buf=ctx.createImageData(w,h);
 return {c,data:buf.data,update:()=>ctx.putImageData(buf,0,0)}
}
const pair=image(640,408),zoom=136;
let pairKey='';
function spots(g){
 const h=zoom*d/2;
 if(pairKey!==na+' '+d){
  pairKey=na+' '+d;
  for(let y=0;y<204;y++)for(let x=0;x<320;x++){
   const u=(x+.5)/2/zoom,v=(y+.5)/2/zoom;
   const val=Math.pow((psf(Math.hypot(u-d/2,v))+psf(Math.hypot(u+d/2,v)))/2,.33);
   const p=(204+y)*640,q=(203-y)*640;
   pixel(pair.data,4*(p+320+x),val);pixel(pair.data,4*(p+319-x),val);
   pixel(pair.data,4*(q+320+x),val);pixel(pair.data,4*(q+319-x),val);
  }
  pair.update()
 }
 g.drawImage(pair.c,20,8,320,204);
 label(g,180,26,'d = '+fmt(d,2)+' µm',white,15,'center',true);
 line(g,[180-h,48],[180+h,48],orange,2);
 for(let x of [180-h,180+h]){
  line(g,[x,48],[x,105],'#ffffffad',1,[3,4]);circle(g,x,48,4.7,white,orange,2.2);
 }
 for(let x of [20,310])line(g,[x,110],[x+30,110],orange,1.8);
 line(g,[243,192],[311,192],white,2.7);label(g,277,177,'0,5 µm',white,13);
 label(g,20,236,'Rayon de Rayleigh',soft,14,'left');
 label(g,340,236,fmt(rayleigh(),3)+' µm',sea,16,'right',true)
}
const X=193,W=150;
function profiles(g){
 line(g,[37,18],[64,18],sea,2,[4,3]);label(g,72,18,'Chaque point',soft,13.5,'left');
 line(g,[219,18],[246,18],ink,2.6);label(g,254,18,'Somme',ink,13.5,'left');
 const sum=[],a=[],b=[],top=2*psf(d/2)>1.20?2:1.25;
 const y=v=>207-v*154/top;
 for(let j=0;j<=top;j+=.5){
  line(g,[43,y(j)],[343,y(j)],rule);
  label(g,35,y(j),fmt(j,j%1?1:0),soft,13,'right')
 }
 for(let j=-1;j<=1;j+=.5){
  const x=X+j*W;
  line(g,[x,207],[x,212],soft);
  label(g,x,225,fmt(j,j%1?1:0),soft,13)
 }
 for(let i=-150;i<=150;i++){
  const l=psf(i/W+d/2),r=psf(i/W-d/2);
  a.push([X+i,y(l)]);b.push([X+i,y(r)]);sum.push([X+i,y(l+r)])
 }
 path(g,[[43,207],...sum,[343,207]],null,0,'#1baa8b1a');
 path(g,sum,ink,2.7);
 for(const p of [a,b])path(g,p,'#0e9c8c',1.7,null,[4,4]);
 for(const x of [X-d*W/2,X+d*W/2]){
  line(g,[x,y(1)],[x,207],orange,1.1,[3,4]);circle(g,x,y(1),4.8,white,orange,2)
 }
 label(g,X,246,'Position (µm)',soft,14)
}
// Synthetic 2D section sampled every 60 nm. Blank margin for the FFT.
const N=256,L=N*N,dx=.06,B=224,H=144,left=16,base=56;
const vec=(size=L)=>new Float32Array(size),object=vec(),source=vec(),noise=vec(),zero=vec();
let seed=9310;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function spot(target,x,y,r,v){
 const h=Math.ceil(2.7*r);
 for(let j=round(y)-h;j<=round(y)+h;j++)for(let i=round(x)-h;i<=round(x)+h;i++){
  if(i>=0&&j>=0&&i<N&&j<N)target[j*N+i]+=v*Math.exp(-.5*((i-x)**2+(j-y)**2)/(r*r))
 }
}
function cell(cx,cy,rx,ry,phi,phase){
 const c=Math.cos(phi),s=Math.sin(phi),q=(x,y,r,v)=>spot(object,cx+x*c-y*s,cy+x*s+y*c,r,v);
 function rim(a){
  return 1+.08*Math.sin(3*a+phase)+.055*Math.cos(5*a+2)+.026*Math.sin(9*a)
 }
 function pos(a,r){return [rx*r*rim(a)*Math.cos(a),ry*r*rim(a)*Math.sin(a)]}
 for(let k=0;k<1100;k++){
  const a=2*PI*k/1100;
  q(...pos(a,1),.68,.17*(.4+rand()));
  q(...pos(a,.95),.46,.11*rand());
  q(...pos(a,Math.sqrt(rand())),1+2*rand(),.012)
 }
 for(let k=0;k<49;k++){
  const a=rand()*6.28,turn=(rand()-.5)*1.6,val=.025+.14*rand(),r=.37+.41*rand();
  const width=.36+.55*rand();
  for(let j=0;j<90;j++){
   const t=j/90;
   q(...pos(a+turn*t+.06*Math.sin(t*7+a*3),r+(1-r)*t),width,val*rand())
  }
 }
 for(let k=0;k<130;k++){
  const [x,y]=pos(rand()*6.28,.45+.46*rand());
  const a=rand()*6.28,l=rand()*9,rad=.46+.64*rand(),v=.12+.34*rand();
  for(let j=0;j<l;j++)q(x+j*Math.cos(a),y+j*Math.sin(a)+1.3*Math.sin(j*.6),rad,v*(.8+.4*rand()))
 }
 for(let k=0;k<600;k++){
  const a=2*PI*k/600,r=1+.044*Math.sin(a*4+phase);
  const x=rx*.34*r*Math.cos(a),y=ry*.4*r*Math.sin(a);
  q(x,y,.76,.064+.05*rand());
  const u=Math.sqrt(rand());
  q(x*u,y*u,.65+1.6*rand(),.02+.075*rand())
 }
 for(let k=0;k<5;k++)q((rand()-.5)*rx*.4,(rand()-.5)*ry*.35,1.7+rand(),.45)
}
cell(104,132,73,53,-.34,2.3);cell(204,143,33,49,.24,1);
for(let y=0;y<N;y++)for(let x=174;x<N;x++)object[y*N+x]*=.64;
for(let k=0;k<L;k++){
 object[k]*=.66+rand()*.65;
 noise[k]=.011*Math.sqrt(-2*Math.log(1-rand()))*Math.sin(2*PI*rand())
}
// Iterative radix-2 FFT on both axes with precomputed twiddles.
const cos=vec(N),sin=vec(N),rev=new Uint16Array(N);
for(let j=0;j<N;j++){
 cos[j]=Math.cos(2*PI*j/N);sin[j]=Math.sin(2*PI*j/N);
 rev[j]=(rev[j>>1]>>1)|((j&1)<<7)
}
function fft(r,i,dir){
 for(let stride of [1,N])for(let row=0;row<N;row++){
  const offset=row*(N/stride);
  for(let j=0;j<N;j++)if(rev[j]>j){
   const u=offset+j*stride,v=offset+rev[j]*stride,rr=r[u],ii=i[u];
   r[u]=r[v];r[v]=rr;i[u]=i[v];i[v]=ii
  }
  for(let h=1;h<N;h*=2)for(let k=0;k<N;k+=h*2)for(let j=0;j<h;j++){
   const u=offset+(k+j)*stride,v=u+h*stride,p=j*N/(2*h);
   const a=cos[p],b=dir*sin[p],x=r[v]*a-i[v]*b,y=r[v]*b+i[v]*a;
   r[v]=r[u]-x;i[v]=i[u]-y;r[u]+=x;i[u]+=y
  }
 }
 if(dir>0)for(let k=0;k<L;k++){r[k]/=L;i[k]/=L}
}
fft(noise,zero,-1);
const transfer=vec(),fr=vec(),fi=vec(),mr=vec(),mi=vec(),rr=vec(),ri=vec();
const images=[0,1,2].map(()=>image(B,H));
function show(index,input){
 const buffer=images[index];
 for(let y=0;y<H;y++)for(let x=0;x<B;x++){
  const v=input[(base+y)*N+left+x];
  pixel(buffer.data,4*(y*B+x),Math.sqrt(Math.max(0,v)*1.3))
 }
 buffer.update()
}
let oldD,oldNA,oldStep,oldAlpha;
function compute(step){
 if(oldD!==d){
  source.set(object);
  for(let s of [-1,1])spot(source,63.5+s*d/(2*dx),78,.65,3.8);
  show(0,source)
 }
 if(oldNA!==na){
  const cutoff=N*dx*2*na/lambda;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const u=Math.hypot(Math.min(x,N-x),Math.min(y,N-y))/cutoff;
   transfer[y*N+x]=u>=1?0:2*(Math.acos(u)-u*Math.sqrt(1-u*u))/PI
  }
 }
 const changed=oldStep!==step||oldD!==d;
 if(changed){
  fr.fill(0);fi.fill(0);
  for(let y=base;y<base+H;y++){
   const k=y*N+left;
   fr.set(source.subarray(k,k+step),k)
  }
  fft(fr,fi,-1)
 }
 if(changed||oldNA!==na||oldAlpha!==logAlpha){
  const alpha=10**logAlpha;
  for(let k=0;k<L;k++){
   const h=transfer[k],w=h/(h*h+alpha);
   mr[k]=fr[k]*h+noise[k];mi[k]=fi[k]*h+zero[k];
   rr[k]=mr[k]*w;ri[k]=mi[k]*w
  }
  if(changed||oldNA!==na){fft(mr,mi,1);show(1,mr)}
  fft(rr,ri,1);show(2,rr);
  oldStep=step;oldD=d;oldNA=na;oldAlpha=logAlpha
 }
}
function field(g,i,t){
 const step=round(B*t),x=19+step*322/B;
 compute(step);
 g.drawImage(images[i].c,19,6,322,207);
 if(i===0){
  g.fillStyle='#061d344d';g.fillRect(x,6,341-x,207);
  line(g,[x,6],[x,213],orange,1.8);
  circle(g,x,213,4.6,white,orange,2);
  label(g,19,238,'Colonnes éclairées',soft,14,'left');
  label(g,341,238,step+' / '+B,ink,15,'right',true)
 }
 if(i===1){
  label(g,19,238,'Pas du capteur ramené à l’objet',soft,13.5,'left');
  label(g,341,238,'60 nm',ink,15,'right',true)
 }
 if(i===2){
  label(g,19,238,'α = '+fmt(10**logAlpha,4),ink,14,'left',true);
  track(g,123,333,238,(logAlpha+4)/3)
 }
 line(g,[32,199],[32+322/(dx*B),199],white,2.7);
 label(g,64,199,'1 µm',white,13,'left')
}
lab({
 titles:['Le cône de collecte','Deux points fluorescents','Les profils d’intensité','La préparation fluorescente','L’image de la caméra','La déconvolution'],
 label:'Part éclairée',ticks:['0 %','25 %','50 %','75 %','100 %'],start:.62,duration:11,
 hints:[
 'On peut modifier l’ouverture du diaphragme avec la réglette. NA = n sin α. La longueur d’onde dans le vide vaut 550 nm.',
 'Écartons les points. Le rayon de Rayleigh est le premier zéro de la tache d’Airy isolée. Le contraste de l’image est renforcé pour montrer les anneaux.',
 'Déplaçons un repère orange. Les deux profils en pointillé ont un maximum de 1. Le trait plein donne la somme des intensités.',
 'Déplaçons la ligne pour éclairer le champ de gauche à droite. Les deux points en haut à gauche servent de repère.',
 'En faisant glisser le repère, on additionne les contributions des colonnes éclairées. La réponse d’Airy est normalisée et un bruit de lecture simulé est ajouté.',
 'Faisons varier la pénalité quadratique α. Une valeur faible accentue les détails et le bruit. Les fréquences coupées restent absentes.'
 ],
 draw(i,g,t){
  if(i===0)objective(g);
  else if(i===1)spots(g);
  else if(i===2)profiles(g);
  else field(g,i-3,t)
 },
 pointer(i,x,y,kind){
  if(kind==='up')return;
  if(i===0){
   const value=y>205?.45+.65*(x-30)/300:n*Math.sin(Math.atan(Math.abs(x-180)/94));
   na=round(clamp(value,.45,1.1)*100)/100
  }
  if(i===1||i===2)d=round(clamp(2*Math.abs(x-(i===1?180:X))/(i===1?zoom:W),.10,1.1)*100)/100;
  if(i===3||i===4)return (x-19)/322;
  if(i===5)logAlpha=-4+3*clamp((x-123)/210,0,1)
 }
})
})();
