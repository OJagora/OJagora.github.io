'use strict';
// Each row is a real conjugate pair. The two sides of one row share the
// same magnification. Partial sums always use the physical amplitudes.
function component(k,j){
 const a=spectrum[angle],u=2*PI*k*j/M;
 return (k===0||k===K?1:2)*(a[2*k]*Math.cos(u)-a[2*k+1]*Math.sin(u))/M;
}
function partial(){
 if(cutoff===K)return P[angle];
 const p=new Float64Array(121);
 for(let k=0;k<=cutoff;k++)for(let j=0;j<=120;j++)p[j]+=component(k,j);
 return p
}
let focused=0,highlight=-1;
const gainMax=i=>[.4,1.2,2.2,3.125][i];
// A fixed magnification per row keeps the input still as the gain moves.
const exposure=()=>1+Math.max(0,edits[0])*6+Math.max(0,edits[1])*1.15;
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const gainAccent='#276bb2',gainText='#205b98',negative='#823ac0';
const targetFiltered=new Float64Array(121);

function transfer(g,b,y,row){
 const {w,h,mid,bar}=b;
 const x0=mid-bar*.46,x1=mid+bar*.46,hi=y+11,lo=h-19;
 const X=k=>x0+(x1-x0)*k/K,Y=a=>lo-(lo-hi)*a/6.25;
 Object.assign(b,{x0,x1,lo,hi});
 const k=cutoff<K?cutoff:anchors[row];
 const pts=Array.from(gains,(v,n)=>[X(n),Y(v)]);
 line(g,[x0,hi],[x0,lo],ice);line(g,[x0,lo],[x1,lo],ice);
 if(edits.some(Boolean))path(g,Array.from(gains,(_,n)=>[X(n),Y(response(n))]),'#93b1ba',1.1,null,[3,3]);
 path(g,[[x0,lo],...pts,[x1,lo]],null,0,'#cbeee87f');
 path(g,pts,sea,2);
 const x=X(k),v=Y(gains[k]);
 line(g,[x,lo],[x,v],gainAccent,1,[2,2]);line(g,[x0,v],[x,v],gainAccent,1,[2,2]);
 for(const n of anchors)circle(g,...pts[n],2.65,sea,white,1);
 circle(g,x,v,4.1,gainAccent,white,1.3);
 label(g,x0+3,hi,'Gain',ink,11,'left',true);
 label(g,x0-4,lo,'0',soft,10,'right');
 label(g,x1+3,lo,'5',soft,10,'left');
 label(g,mid,h-7,w<385?'Fréquence':'Fréquence (cm⁻¹)',soft,11)
}

function profiles(){
 coefficients(angle);
 const {g,w,h}=use('profile'),small=w<390,fs=small?12:14;
 const mid=w*.5,bar=Math.min(146,Math.max(92,w*.275)),L=mid-bar/2-12,R=w-L,margin=6;
 const col=(L+margin)*.5,top=19,H=(h*.675-top-9)/4,Y=i=>top+H*(i+.5);
 const sweep=cutoff<K;
 const ySum=top+4*H+10;
 layout.profile={mid,bar,top,H,L,R,w,h,ySum};
 const row=highlight>=0?highlight:focused;
 // Keep the principal modes in place after their frequency has been reached.
 // Only the active row advances. The bottom profiles include every bin.
 const dot=sweep?anchors.slice(0,3).filter(k=>k<cutoff).length:row;
 const head=small?11:fs;
 label(g,col,10,'Ondes',rust,head,'center',true);
 label(g,mid,10,small?'Fréq. → Gain':'Fréquence → Gain',soft,head,'center',true);
 label(g,w-col,10,w<355?'Filtrées':'Ondes filtrées',sea,head,'center',true);
 for(let i=0;i<4;i++){
  const active=i===dot;
  const y=Y(i),k=sweep&&active?cutoff:anchors[i];
  const f=gains[k],a=spectrum[angle];
  const amp=(k===0||k===K?1:2)*Math.hypot(a[2*k],a[2*k+1])/M;
  const factor=H*.29/Math.max(1e-10,amp)/Math.max(1,f,gainMax(i));
  g.save();
  if(sweep&&i>dot)g.globalAlpha=.18;
  if(active&&(highlight>=0||sweep)){g.fillStyle='#eef6ff';g.fillRect(0,y-H*.5,w,H)}
  const steps=Math.max(150,k*2);
  const samples=Array.from({length:steps+1},(_,u)=>component(k,120*u/steps)*factor);
  for(let j=0;j<2;j++){
   const x0=j?R:margin;
   line(g,[x0,y],[x0+L-margin,y],rule);
   const wave=m=>samples.map((v,u)=>[x0+(L-margin)*u/steps,y-v*m]);
   if(j&&f!==1)path(g,wave(1),'#edb19b',1,null,[2,3]);
   path(g,wave(j?f:1),j?sea:orange,k>105?1.25:1.75)
  }
  const pos=mid-bar/2;
  const yt=sweep?y:y-6;
  label(g,mid,yt,fmt(frequency(k),2)+' → ×'+fmt(f,2),active?gainText:ink,small?11:13,'center',true);
  if(!sweep){
   const u=pos+bar*f/gainMax(i);
   line(g,[pos,y+8],[pos+bar,y+8],rule,3);
   line(g,[pos,y+8],[u,y+8],sea,3);
   circle(g,u,y+8,4.4,active?gainAccent:white,active?white:sea,1.8)
  }
  g.restore()
 }
 const y=ySum,base=y+(h-y)*.54;
 for(const x of [col,w-col]){
  for(let j=1;j<=3;j++)if(!sweep||j<=dot)label(g,x,top+H*j,'+',soft,14,'center',true);
  if(!sweep||dot===3)label(g,x,y-9,'+  …',soft,14,'center',true)
 }
 transfer(g,layout.profile,y,dot);
 for(let j=0;j<2;j++){
  const x0=j?R:margin,p=j?Q[angle]:partial();
  const zero=j?base:y+(h-y)*.91;
  const amp=(h-y-23)*(j?.60:.85/peak)/(j?exposure():1);
  const pts=Array.from(p,(v,k)=>[x0+k*(L-margin)/120,zero-amp*v]);
  const color=j?sea:orange;
  label(g,j?w-col:col,y+12,j?'= Profil filtré':'= Projection',j?sea:rust,fs,'center',true);
  line(g,[x0,zero],[x0+L-margin,zero],ice);
  g.save();g.beginPath();g.rect(x0-2,y+20,L-margin+4,h-y-20);g.clip();
  const area=[[x0,zero],...pts,[x0+L-margin,zero]];
  path(g,area,null,0,j?'#ccede7':'#ffe3d4');
  if(j){
   g.save();g.beginPath();g.rect(x0,zero,L-margin,h-zero);g.clip();
   path(g,area,null,0,'#ead8fa');g.restore()
  }
  if(sweep){
   const target=j?reconstructProfile(angle,K,targetFiltered):P[angle];
   path(g,Array.from(target,(v,k)=>[x0+k*(L-margin)/120,zero-amp*v]),j?'#428e87':'#d4825c',1.45,null,[3,3])
  }
  path(g,pts,color,1.9);
  if(j){
   g.save();g.beginPath();g.rect(x0,zero,L-margin,h-zero);g.clip();path(g,pts,negative,1.9);g.restore()
  }
  circle(g,...pts[channel],3.4,j&&p[channel]<0?negative:color,white,1.2);g.restore()
 }
 if(sweep)label(g,mid,y-6,(cutoff+1)+' / 257',soft,11);
}
