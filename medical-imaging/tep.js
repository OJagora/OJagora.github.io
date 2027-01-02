(()=>{
'use strict';
const max=48000,N=84,H=N/2,dx=4,R=193,c=.299792458;
const size=216,left=72,top=5,mid=113,scale=size/(N*dx);
const float=n=>new Float32Array(n),grid=()=>float(N*N);
const ell=[[0,0,142,107,.0096],[-63,-9,45,73,-.0067],[65,-10,43,71,-.0067],[0,71,18,16,.0036]];
const inside=(x,y,[a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<1;
const axis=j=>((j%N)-H+.5)*dx;
function activity(x,y){
 if(!inside(x,y,ell[0]))return 0;
 let v=inside(x,y,ell[1])||inside(x,y,ell[2])?.045:.2;
 if(inside(x,y,ell[3]))v=.35;
 if(inside(x,y,[10,-26,39,33]))v=.3;
 if(inside(x,y,[22,-28,24,24]))v=inside(x,y,[22,-28,14,14])?.1:1.55;
 if(inside(x,y,[-70,-34,11,11]))v=2.6;
 if(inside(x,y,[0,23,12,12]))v=.62;
 return v;
}
// Coordinates in mm. n=(cos θ,sin θ) is the line normal, u=(sin θ,−cos θ) points to B.
function intervals(s,a,b){
 const spans=[];
 for(const [x,y,w,h,mu] of ell){
  const A=b*b/(w*w)+a*a/(h*h),B=(s*a-x)*b/(w*w)-(s*b-y)*a/(h*h);
  const D=B*B-A*(((s*a-x)/w)**2+((s*b-y)/h)**2-1);
  if(D>0)spans.push([(-B-Math.sqrt(D))/A,(-B+Math.sqrt(D))/A,mu])
 }
 return spans
}
function depth(spans,z){
 let tau=0;
 for(const [l,r,mu] of spans)tau+=mu*clamp(z-l,0,r-l);
 return tau
}
const na=128,ns=128,proj=new Uint16Array(ns*na),trans=float(ns*na),sens=grid(),cdf=grid();
const chan=s=>clamp(Math.floor(ns*(s/320+.5)),0,ns-1);
let total=0;
for(let j=0;j<N*N;j++)cdf[j]=total+=activity(axis(j),axis(Math.floor(j/N)));
for(let k=0;k<na;k++){
 const th=(k+.5)*PI/na,a=Math.cos(th),b=Math.sin(th);
 for(let l=0;l<ns;l++)trans[k*ns+l]=Math.exp(-depth(intervals(((l+.5)/ns-.5)*320,a,b),R));
 for(let j=0;j<N*N;j++)sens[j]+=trans[k*ns+chan(axis(j)*a+axis(Math.floor(j/N))*b)]/na;
}
let seed=31415;
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed+.5)/4294967296}
const cos=float(max),sin=float(max),off=float(max),pos=float(max),noise=float(max),binId=new Uint16Array(max);
for(let i=0;i<max;){
 let lo=0,hi=N*N-1;
 const r=rand()*total;
 while(lo<hi){const m=(lo+hi)>>1;if(cdf[m]<=r)lo=m+1;else hi=m}
 const th=PI*rand(),a=Math.cos(th),b=Math.sin(th);
 const x=axis(lo)+dx*(rand()-.5),y=axis(Math.floor(lo/N))+dx*(rand()-.5);
 const s=x*a+y*b,k=Math.floor(th*na/PI)*ns+chan(s);
 if(rand()>trans[k]||!inside(x,y,ell[0]))continue;
 cos[i]=a;sin[i]=b;off[i]=s;pos[i]=x*b-y*a;binId[i]=k;
 noise[i]=Math.sqrt(-2*Math.log(rand()))*Math.cos(2*PI*rand());i++
}
let width=200,correct=true,sel=0,probe=null,last=0;
const sigma=()=>width*c/2/2.355,measured=i=>pos[i]+noise[i]*sigma();
function select(n,score){
 let best=Infinity;
 for(let i=0;i<n;i++){
  const d=score(i);if(d<best){best=d;sel=i}
 }
 probe=null
}
select(900,i=>(off[i]*cos[i]+pos[i]*sin[i]+70)**2+(off[i]*sin[i]-pos[i]*cos[i]+34)**2+8000*(cos[i]-.52)**2+100*noise[i]**2);
function texture(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h;
 const ctx=el.getContext('2d'),im=ctx.createImageData(w,h);
 return {el,d:im.data,put:()=>ctx.putImageData(im,0,0)}
}
const sino=texture(ns,na),recon=texture(N,N);
const f=grid(),sum=grid(),tmp=grid();
let cols,weights,half,step,prepared=0,dirty=true;
// List-mode EM. The line transmission cancels in each event ratio, but remains
// in the sensitivity. Gaussian timing response, nearest voxel quadrature.
function reset(){
 half=Math.ceil(3*sigma()/dx);step=2*half+1;
 cols=new Uint16Array(max*step);
 weights=Float32Array.from({length:step},(_,k)=>Math.exp(-.5*((k-half)*dx/sigma())**2));
 prepared=0
}
reset();
function reconstruct(n){
 for(let i=prepared;i<n;i++){
  const a=cos[i],b=sin[i],s=off[i],m=measured(i)/dx;
  for(let k=0;k<step;k++){
   const x=Math.floor(H+a*s/dx+b*(m+k-half)),y=Math.floor(H+b*s/dx-a*(m+k-half));
   cols[i*step+k]=x>0&&x<N-1&&y>0&&y<N-1?x+y*N:0
  }
 }
 prepared=Math.max(prepared,n);f.fill(1);f[0]=0;
 for(let iter=0;iter<4;iter++){
  sum.fill(0);
  for(let l=0;l<n*step;l+=step){
   let q=1e-12;
   for(let k=0;k<step;k++)q+=f[cols[l+k]]*weights[k];
   q=1/q;
   for(let k=0;k<step;k++)sum[cols[l+k]]+=q*weights[k];
  }
  for(let j=0;j<N*N;j++)tmp[j]=f[j]*sum[j]/(correct?sens[j]:1);
  for(let j=N+1;j<N*N-N-1;j++){
   f[j]=.52*tmp[j]+.12*(tmp[j-1]+tmp[j+1]+tmp[j-N]+tmp[j+N])
  }
 }
 const gain=total/(n*(correct?8:2));
 for(let j=0;j<N*N;j++)pixel(recon.d,4*j,Math.pow(f[j]*gain,.69));
 recon.put()
}
function acquire(n){
 if(!dirty&&n===last)return;
 if(n<last){proj.fill(0);last=0}
 for(let i=last;i<n;i++)proj[binId[i]]++;
 const norm=Math.log(2.5+n/3000);
 for(let j=0;j<proj.length;j++)pixel(sino.d,4*j,Math.log1p(proj[j])/norm);
 sino.put();reconstruct(n);last=n;dirty=false
}
function geometry(){
 const a=cos[sel],b=sin[sel],s=off[sel],L=Math.sqrt(R*R-s*s),z=pos[sel],m=measured(sel);
 const p=(u,k=.503)=>[180+k*(a*s+b*u),116+k*(b*s-a*u)];
 return {a,b,s,L,z,m,p}
}
function ring(g,time){
 const {L,z,p}=geometry(),A=p(-L),B=p(L),P=p(z);
 function oval(e,fill,stroke){
  const [x,y,w,h]=e;
  g.beginPath();g.ellipse(180+.503*x,116+.503*y,w*.503,h*.503,0,0,2*PI);
  g.fillStyle=fill;g.fill();g.strokeStyle=stroke;g.lineWidth=1;g.stroke()
 }
 circle(g,180,116,94,'#f5fbfa');
 oval(ell[0],'#bcded5','#66af9e');
 for(let i=1;i<=2;i++)oval(ell[i],'#e9f4f3',ice);
 oval(ell[3],'#6baba7',sea);
 oval([10,-26,39,33],'#a2d4c8','#a2d4c8');
 oval([22,-28,24,24],sea,sea);
 oval([22,-28,14,14],'#cee8df',sea);
 oval([-70,-34,11,11],ink,white);
 oval([0,23,12,12],'#44a39b',sea);
 const phase=(time*.51+.33)%1,dist=phase*380;
 for(let k=0;k<96;k++){
  const t=k*PI/48,at=r=>[180+r*Math.cos(t),116+r*Math.sin(t)];
  const [x,y]=at(97);
  const active=Math.hypot(x-A[0],y-A[1])<3.19||Math.hypot(x-B[0],y-B[1])<3.19;
  line(g,at(98),at(108),active?orange:k%6?sea:ink,4.4)
 }
 line(g,A,B,white,4);line(g,A,B,orange,1.8);
 for(const d of [-1,1]){
  const D=d*L-z,E=p(d*L);
  const q=p(z+d*Math.min(dist,Math.abs(D)));
  if(Math.abs(D)>36)arrow(g,...p(z+D*.39),...p(z+D*.61),orange,2,6);
  if(dist>=Math.abs(D))circle(g,...E,8,'#ff713431',orange,1.5);
  circle(g,...q,4.5,orange,white,1.2)
 }
 circle(g,...P,5.5,white,orange,2.4);
 for(const [q,letter] of [[A,'A'],[B,'B']]){
  const x=q[0]>180?311:49,y=116+.9*(q[1]-116);
  line(g,q,[x,y],rust,1,[3,3]);circle(g,x,y,10,white);
  label(g,x,y,letter,rust,15,'center',true)
 }
 label(g,180,243,'511 keV   +   511 keV',ink,15,'center',true)
}
const pscale=m=>Math.min(.74,158/(Math.abs(m)+33));
function tof(g){
 const {m,L}=geometry(),sig=sigma(),maxPs=1800;
 const gx=t=>40+(t+200)/maxPs*299,px=x=>180+x*pscale(m);
 const delta=2*m/c;
 for(const d of [1,-1]){
  const y=d===1?52:97,at=(L+d*m)/c,col=d===1?sea:orange;
  label(g,21,y-12,d===1?'A':'B',col,15,'center',true);
  line(g,[40,y],[339,y],ice);
  const p=[];
  for(let t=-200;t<=maxPs-200;t+=5)p.push([gx(t),y-32*Math.exp(-.5*((t-at)/47)**2)]);
  path(g,[[40,y],...p,[339,y]],null,0,col+'20');path(g,p,col,2);
  line(g,[gx(at),y-37],[gx(at),97],col,1,[3,3])
 }
 line(g,[gx(0),94],[gx(0),100],ink);label(g,gx(0),112,'0',soft,13);
 label(g,339,112,'1 600 ps',soft,13,'right');
 label(g,180,115,'t(A) − t(B) = '+fmt(delta,0)+' ps',ink,14,'center',true);
 const points=[];
 for(let x=-L;x<=L;x+=.5)points.push([px(x),194-55*Math.exp(-.5*((x-m)/sig)**2)]);
 path(g,[[px(-L),194],...points,[px(L),194]],null,0,'#ff703d2b');
 path(g,points,orange,2);
 line(g,[px(-L),194],[px(L),194],ink);
 for(const [x,text] of [[-L,'A'],[0,'O'],[L,'B']]){
  line(g,[px(x),190],[px(x),198],ink);label(g,px(x),209,text,ink,13)
 }
 line(g,[px(m),139],[px(m),194],rust,1,[3,3]);
 const w=width*c/4;
 line(g,[px(m-w),166.5],[px(m+w),166.5],rust,2);
 for(const x of [m-w,m+w])circle(g,px(x),166.5,4.5,white,rust,1.7);
 label(g,20,238,'x = '+fmt(m,1)+' mm',ink,14,'left',true);
 label(g,340,238,fmt(width,0)+' ps  ↔  '+fmt(2*w,0)+' mm',rust,14,'right',true)
}
function attenuation(g){
 const {s,a,b,L,z}=geometry(),sp=intervals(s,a,b),tau=depth(sp,L);
 const x=u=>180+146*u/L,y=v=>197-v*112;
 const P=probe===null?z:probe*L;
 const pa=[],pb=[];
 for(let i=0;i<293;i++){
  const u=(i/146-1)*L,d=depth(sp,u);
  pa.push([x(u),y(Math.exp(-d))]);pb.push([x(u),y(Math.exp(d-tau))]);
  let mu=0;
  for(const [l,r,m] of sp)if(u>l&&u<r)mu+=m;
  if(mu>0){g.fillStyle=mu<.005?'#b9dfd9':mu>.01?ink:sea;g.fillRect(34+i,33,1.2,22)}
 }
 label(g,180,16,'μ à 511 keV',ink,14);
 line(g,[34,55],[326,55],ink);
 label(g,19,44,'A',sea,15,'center',true);label(g,341,44,'B',rust,15,'center',true);
 for(let k=0;k<=2;k++){
  line(g,[34,y(k/2)],[326,y(k/2)],rule);
  label(g,25,y(k/2),fmt(k/2,k===1?1:0),soft,13,'right')
 }
 const prod=Math.exp(-tau);
 path(g,pa,sea,2.3);path(g,pb,orange,2.3);
 line(g,[34,y(prod)],[326,y(prod)],ink,2,[5,4]);
 label(g,34,72,'T vers A',sea,13,'left',true);label(g,326,72,'T vers B',rust,13,'right',true);
 line(g,[x(P),32],[x(P),198],ink,1.3,[3,3]);
 circle(g,x(P),44,6,white,orange,2.2);
 const d=depth(sp,P);
 for(const [v,col] of [[Math.exp(-d),sea],[Math.exp(d-tau),orange],[prod,ink]])circle(g,x(P),y(v),3.7,col,white,1);
 label(g,180,213,'Position de l’annihilation sur AB',soft,13);
 label(g,180,241,fmt(100*Math.exp(-d),1)+' %   ×   '+fmt(100*Math.exp(d-tau),1)+' %   =   '+fmt(prod*100,1)+' %',ink,14,'center',true)
}
function sinogram(g,n){
 const x=180+size*off[sel]/320,y=top+size*Math.acos(cos[sel])/PI;
 g.imageSmoothingEnabled=false;g.drawImage(sino.el,left,top,size,size);
 for(let j=0;j<=4;j++)label(g,left-9,clamp(top+size*j/4,11,217),j*45+'°',soft,13,'right');
 line(g,[left,y],[left+size,y],'#ffffff88');line(g,[x,top],[x,top+size],'#ffffff88');
 circle(g,x,y,6,null,white,3);circle(g,x,y,6,null,orange,2);
 label(g,left,242,'−16',soft,13);label(g,left+size,242,'16 cm',soft,13);
 label(g,180,242,n.toLocaleString('fr-FR')+(n===1?' paire':' paires'),ink,14,'center',true)
}
let count=180,baseX=0,baseW=0,side=1;
function back(g,n){
 const K=Math.min(n,count);
 g.save();g.fillStyle=paint(0);g.fillRect(left,top,size,size);
 g.beginPath();g.rect(left,top,size,size);g.clip();
 g.globalCompositeOperation='lighter';
 function drawLine(i,chosen){
  const a=cos[i],b=sin[i],s=off[i],m=measured(i),L=Math.sqrt(R*R-s*s);
  const p=z=>[180+scale*(s*a+z*b),mid+scale*(s*b-z*a)];
  const A=p(-L),B=p(L),P=p(m-3*sigma()),Q=p(m+3*sigma());
  line(g,A,B,chosen?'#ff602b99':'#63d6c40a',chosen?1.5:.65);
  const grad=g.createLinearGradient(...P,...Q);
  for(let j=-6;j<=6;j++)grad.addColorStop(.5+j/12,'rgba('+(chosen?'255,84,20,':'54,184,158,')+Math.exp(-j*j/8)*(chosen?1:.6)+')');
  line(g,P,Q,grad,chosen?5:1.55)
 }
 for(let i=n-K;i<n;i++)if(i!==sel)drawLine(i,false);
 g.globalCompositeOperation='source-over';drawLine(sel,true);
 g.restore();
 label(g,180,242,K+' ligne'+(K>1?'s récentes':' récente'),ink,14,'center',true)
}
function image(g){
 g.drawImage(recon.el,left,top,size,size);
 const x=left+12,y=top+size-13;
 line(g,[x,y],[x+50*scale,y],white,2);
 label(g,x+16,y-12,'5 cm',white,13);
 label(g,180,242,correct?'Atténuation corrigée':'Sans correction',correct?sea:rust,14,'center',true)
}
const amount=t=>Math.max(1,Math.round(t*max));
lab({
 titles:['Paire de photons','Temps de vol','Atténuation sur la ligne','Sinogramme','Lignes de réponse','Activité reconstruite'],
 label:'Paires',ticks:['1','12 000','24 000','36 000','48 000'],start:.18,duration:17,animate:[0],
 hints:[
 'Glisser sur la couronne pour choisir une paire détectée. Les deux photons partent du même point à la même vitesse.',
 'Écarter les poignées de la gaussienne pour régler la largeur à mi-hauteur de l’erreur temporelle. La position estimée vaut c × (t(A) − t(B)) / 2.',
 'Déplacer le point sur le profil des tissus. Le produit des deux transmissions reste constant pour une même ligne.',
 'Choisir une paire mesurée. Chaque case cumule les détections selon la distance signée au centre et l’angle de la normale.',
 'Glisser horizontalement pour superposer de 1 à 800 lignes récentes. La paire choisie reste en orange. La luminosité suit la réponse temporelle.',
 'Cliquer pour comparer avec et sans correction d’atténuation. L’algorithme ajuste quatre fois l’image par maximum de vraisemblance, avec un léger lissage.'
 ],
 draw(i,g,t,clock){
  const n=amount(t);
  if(sel>=n){sel=n-1;probe=null}
  if(!i)ring(g,clock);
  if(i===1)tof(g);
  if(i===2)attenuation(g);
  if(i>=3)acquire(n);
  if(i===3)sinogram(g,n);
  if(i===4)back(g,n);
  if(i===5)image(g)
 },
 pointer(i,x,y,kind,t){
  if(kind==='up')return;
  const n=amount(t);
  if(!i){
   const X=(x-180)/.503,Y=(y-116)/.503,old=off[sel];
   const r=Math.hypot(X,Y),f=r>R*.9?R/r:1;
   select(n,j=>(f*(X*cos[j]+Y*sin[j])-off[j])**2+.005*(off[j]-old)**2)
  }
  if(i===1){
   if(kind==='down'){
    const m=measured(sel),k=pscale(m);
    side=x>=180+k*m?1:-1;
    baseX=x;baseW=width;
    if(Math.abs(x-180-k*(m+side*width*c/4))>9)
     baseW=4*Math.abs((x-180)/k-m)/c;
   }
   const w=clamp(Math.round((baseW+side*4*(x-baseX)/(.74*c))/10)*10,100,400);
   if(w!==width){width=w;reset();dirty=true}
  }
  if(i===2)probe=clamp((x-180)/146,-1,1);
  if(i===3)select(n,j=>((x-180)/size-off[j]/320)**2+((y-top)/size-Math.acos(cos[j])/PI)**2);
  if(i===4)count=clamp(Math.round(800*(x-left)/size),1,800);
  if(i===5&&kind==='down'){correct=!correct;dirty=true}
 }
})
})();
