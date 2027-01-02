'use strict';
const $=id=>document.getElementById(id), PI=Math.PI, clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const fmt=(x,n=1)=>x.toFixed(n).replace('.',',').replace('-','−'), deg=i=>fmt(i/2,i%2)+'°';
const initial=()=>[
 {x:0,y:0,a:5,b:5,m:.17,color:'#c6eae2'},
 {x:-1.9,y:1,a:1.45,b:2,m:-.11,color:'#86c8be'},
 {x:.3,y:-2,a:1.9,b:1,m:.05,color:'#5aada2'},
 {x:1.6,y:1.7,a:.8,b:.8,m:.245,color:'#087b73'}];
let peak=2.2, shapes=initial(), angle=240, channel=67, tilt=0;
const C=Float64Array.from({length:361},(_,i)=>Math.cos(i*PI/360)),S=Float64Array.from(C,(_,i)=>Math.sin(i*PI/360));
const stack=()=>Array.from({length:361},()=>new Float64Array(121)),P=stack(),Q=stack();

// Scanner angles use half-degree units. The physical deck only has 36 slots.
const stride=10,views=Array.from({length:36},(_,i)=>stride*i);
const nested=[0,5,2,7,4,9,1,6,3,8].flatMap(d=>views.map(i=>i+d));
// Zero padding separates the periodic copies of the 121 detector samples.
// Positive FFT bins (and their conjugates) each contribute one real sinusoid.
const M=512,K=M/2,ds=.1,frequency=k=>k/(M*ds);
const spectrum=Array.from(P,()=>new Float64Array(2*M));
const rev=Array.from({length:M},(_,j)=>parseInt(j.toString(2).padStart(9,'0').split('').reverse().join(''),2));
const cos=Float64Array.from(rev,(_,k)=>Math.cos(2*PI*k/M)),sin=cos.map((_,k)=>Math.sin(2*PI*k/M));
function fft(a,inv){
 for(let j=0;j<M;j++){
  const i=rev[j];if(j<i){
   for(let p=0;p<2;p++){const t=a[j*2+p];a[j*2+p]=a[i*2+p];a[i*2+p]=t}
  }
 }
 for(let span=1;span<M;span*=2){
  const step=M/(2*span);
  for(let b=0;b<M;b+=span*2)for(let k=0;k<span;k++){
   const j=2*(b+k),l=j+2*span,c=cos[k*step],s=inv?sin[k*step]:-sin[k*step];
   const x=a[l]*c-a[l+1]*s,y=a[l]*s+a[l+1]*c;
   a[l]=a[j]-x;a[l+1]=a[j+1]-y;a[j]+=x;a[j+1]+=y;
  }
 }
 if(inv)for(let i=0;i<2*M;i++)a[i]/=M;
}
const anchors=[4,16,64,128];
const edits=[0,0,0,0];
const response=frequency; // Ram-Lak, positive half of |f|.
function gainAt(k){
 const b=anchors.findIndex(t=>t>=k);
 if(b<0)return Math.max(0,response(k)+edits[3]*k/anchors[3]);
 const lo=b?anchors[b-1]:0,t=(k-lo)/(anchors[b]-lo);
 return Math.max(0,response(k)+t*edits[b]+(b?edits[b-1]*(1-t):0))
}
const gains=new Float64Array(K+1),work=new Float64Array(2*M);
let cutoff=K;
const transformed=new Uint8Array(361),filteredReady=new Uint8Array(361);
function coefficients(i){
 const a=spectrum[i];
 if(!transformed[i]){
  a.fill(0);
  for(let j=0;j<=120;j++)a[2*j]=P[i][j];
  fft(a,false);transformed[i]=1;
 }
 return a
}
function filterAll(){
 for(let k=0;k<=K;k++)gains[k]=gainAt(k);
 filteredReady.fill(0);clearSums()
}
function filteredProfile(i){
 if(!filteredReady[i]){
  reconstructProfile(i,cutoff,Q[i]);
  filteredReady[i]=1;
 }
 return Q[i]
}
function reconstructProfile(i,limit,q){
  const a=coefficients(i);
  for(let j=0;j<M;j++){
   const k=Math.min(j,M-j),f=k<=limit?gains[k]:0;
   work[2*j]=a[2*j]*f;work[2*j+1]=a[2*j+1]*f;
  }
  fft(work,true);
  for(let j=0;j<=120;j++)q[j]=work[j*2];
 return q
}
const ramp=[[15,43,65],[16,71,86],[12,106,109],[31,143,131],[92,187,164],[167,224,189],[255,248,184]];
const colors=Array.from({length:1025},(_,i)=>{
 const f=i*6/1024,k=Math.min(5,Math.floor(f));return ramp[k].map((c,j)=>Math.round(c+(f-k)*(ramp[k+1][j]-c)))
});
const bin=v=>Math.round(clamp(v,0,1)*1024),paint=v=>'rgb('+colors[bin(v)].join(',')+')';
function pixel(d,i,v,signed=false){
 const rgb=signed&&v<0?[188,136,246]:colors[bin(v)], f=signed&&v<0?clamp(-v,0,1):1;
 for(let j=0;j<3;j++)d[i+j]=rgb[j]*f+colors[0][j]*(1-f);
 d[i+3]=255;
}
const map=document.createElement('canvas');map.width=361;map.height=121;
const mctx=map.getContext('2d'),texture=mctx.createImageData(361,121);
// Parallel projections: exact length intercepted by each ellipse, signed contrast inside the disk.
function project(){
 peak=2.2;transformed.fill(0);
 for(let i=0;i<=360;i++){
  const p=P[i],c=C[i],s=S[i];p.fill(0);
  for(const e of shapes){
   const h=Math.hypot(e.a*c,e.b*s),off=e.x*c+e.y*s,f=2*e.m*e.a*e.b/h;
   for(let j=0;j<=120;j++){
    const u=((j-60)/10-off)/h;
    if(Math.abs(u)<1)p[j]+=f*Math.sqrt(1-u*u);
   }
  }
  for(let j=0;j<=120;j++)peak=Math.max(peak,p[j]);
 }
 peak=Math.ceil(peak*10)/10;
 for(let i=0;i<=360;i++)for(let j=0;j<=120;j++)pixel(texture.data,4*((120-j)*361+i),P[i][j]/peak);
 mctx.putImageData(texture,0,0);
 filterAll();
}
// Optical depth at position t along a ray. One interval for each crossed material.
function intervals(u){
 const c=C[angle],s=S[angle],segments=[];
 for(const e of shapes){
  const x=(u*c-e.x)/e.a,y=(u*s-e.y)/e.b,dx=s/e.a,dy=-c/e.b;
  const a=dx*dx+dy*dy,b=x*dx+y*dy,d=b*b-a*(x*x+y*y-1);
  if(d>0)segments.push([(-b-Math.sqrt(d))/a,(-b+Math.sqrt(d))/a,e.m]);
 }
 return t=>{let depth=0;for(const [l,r,m] of segments)depth+=m*clamp(t-l,0,r-l);return Math.exp(-depth)};
}
// Orthogonal backprojection. Sum signed scalar contributions in the object plane.
const N=192,rawSum=new Float64Array(N*N),filteredSum=new Float64Array(N*N);
let history=[];
function clearSums(){history=[];rawSum.fill(0);filteredSum.fill(0)}
function addAngle(i,k){
 const px=120/N,dx=px*C[i],dy=-px*S[i],p=P[i],q=filteredProfile(i);
 for(let y=0,d=0;y<N;y++){
  let u=60-(N-1)*dx/2+(y-(N-1)/2)*dy;
  for(let x=0;x<N;x++,d++,u+=dx){
   if(u<0||u>=120)continue;
   const j=u|0,f=u-j;
   rawSum[d]+=k*(p[j]+f*(p[j+1]-p[j]));
   filteredSum[d]+=k*(q[j]+f*(q[j+1]-q[j]));
  }
 }
}
function acquired(i=angle){
 return Math.min(views.length,1+Math.floor(i/stride))
}
// Refinement appends interleaved angles to the numerical sum only.
// No extra image or sheet is allocated for those angles.
function accumulate(n){
 if(history.length-n>n)clearSums();
 while(history.length>n)addAngle(history.pop(),-1);
 while(history.length<n){
  const i=nested[history.length];addAngle(i,1);history.push(i)
 }
}
