'use strict';
// World coordinates: x,y in a common slice, z the separation of the views.
// An orthographic camera makes every plane an affine map of its native texture.
function makeSurface(n){
 const c=document.createElement('canvas');c.width=c.height=n;
 const ctx=c.getContext('2d');return {c,ctx,img:ctx.createImageData(n,n)}
}
const sums=[makeSurface(N),makeSurface(N)];
function makeSums(n){

 for(let j=0;j<2;j++){
  const out=sums[j],rgba=out.img.data;
  const scale=(j?PI/.415:1/peak)/Math.max(1,n)/(j?exposure():1);
  const field=j?filteredSum:rawSum;
  for(let i=0;i<field.length;i++)pixel(rgba,4*i,field[i]*scale);
  out.ctx.putImageData(out.img,0,0);
 }
}
// Each backprojection is constant along its rays. A small 1D colour strip
// extruded in the ray direction suffices, even when viewed obliquely.
let spread=1,yaw=.46,examine=null,fall=null;
const strips=[new Map(),new Map()];
const decks=[0,1].map(()=>({canvas:document.createElement('canvas'),tag:'',n:0}));
function invalidateLayers(all){
 for(let f=all?0:1;f<2;f++){strips[f].clear();decks[f].tag=''}
}
function strip(i,f){
 const cache=strips[f];
 if(cache.has(i))return cache.get(i);
 const c=document.createElement('canvas');c.width=721;c.height=1;
 const ctx=c.getContext('2d'),img=ctx.createImageData(721,1);
 const p=f?filteredProfile(i):P[i],signed=f;
 for(let j=0;j<721;j++){
  const u=j/4-30,l=u|0;
  const v=u<0||u>=120?0:p[l]+(p[l+1]-p[l])*(u-l);
  const a=signed?v/.185:v/peak;
  pixel(img.data,j*4,a<0?a*1.6:.15+.85*clamp(a,0,1),true);
 }
 ctx.putImageData(img,0,0);cache.set(i,c);return c
}
// The sum is a separate, fixed plane. A landing only changes its texture.
const layerFraction=j=>.8*j/(views.length-1);
function drawVolume(id,n){
 const {g,w,h}=use(id),f=+(id==='fbp'),small=w<275,r=spread;
 const inspect=examine!==null&&n>0,playing=fall!==null&&!inspect&&r>.1;
 const b=yaw*r,ca=Math.cos(b),sa=Math.sin(b);
 const pitch=1-r*(inspect?.68:.53);
 const width=w-(small?27:51)*r-10,diag=ca+sa;
 const size=Math.min(width/diag,(h-12)*(1-(inspect?.64:.53)*r)/(diag*pitch));
 const depth=size*diag*pitch,room=(h-depth-14)*r,base=h/2+room/2,cx=w/2+(small?10:17)*r;
 const gap=room*.61;
 const selected=inspect?Math.round(examine*(n-1)):-1;
 const level=k=>inspect?k*(room-gap)/n+(k>selected?gap:0):room*layerFraction(k);
 const xv=[ca*size,sa*size*pitch],yv=[-sa*size,ca*size*pitch];
 const point=(x,y,z)=>[cx+x*xv[0]+y*yv[0],base+x*xv[1]+y*yv[1]-z];
 const corners=z=>[point(-.5,-.5,z),point(.5,-.5,z),point(.5,.5,z),point(-.5,.5,z)];
 function plane(ctx,z,i,alpha,edge,weight){
  const c=corners(z);
  ctx.save();ctx.globalAlpha=alpha;
  ctx.save();ctx.transform(...xv,...yv,...c[0]);
  if(i===null)ctx.drawImage(sums[f].c,0,0,1,1);
  else{
   ctx.beginPath();ctx.rect(0,0,1,1);ctx.clip();
   ctx.translate(.5,.5);ctx.rotate(-i*PI/360);
   ctx.drawImage(strip(i,f),-721/960,-.75,721/480,1.5)
  }
  ctx.restore();path(ctx,[...c,c[0]],edge,weight);ctx.restore()
 }
 function caption(z,txt,col,fs){
  if(r<.4)return;
  const [x,y]=point(-.5,.5,z);
  if(txt!=='Σ'&&x<txt.length*fs*.62+6)label(g,4,y-15,txt,col,fs,'left',true);
  else label(g,x-(small?4:8),y,txt,col,fs,'right',true)
 }
 // Commit each arriving sheet exactly once to a single persistent raster.
 // Rebuild only for a new view transform, a rewind, or changed physical data.
 if(r>.005&&n){
  const deck=decks[f],canvas=deck.canvas,ctx=canvas.getContext('2d');
  const tag=[w,h,g.canvas.width,g.canvas.height,r,selected,inspect?n:0].join('/');
  if(deck.tag!==tag||deck.n>n){
   if(canvas.width!==g.canvas.width||canvas.height!==g.canvas.height){
    canvas.width=g.canvas.width;canvas.height=g.canvas.height
   }
   ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
   ctx.clearRect(0,0,w,h);deck.tag=tag;deck.n=0;
  }
  for(;deck.n<n;deck.n++){
   const j=deck.n;
   plane(ctx,level(j),views[j],1,'#e1f4ef',.7)
  }
  g.drawImage(canvas,0,0,w,h);
  if(inspect)caption(level(selected),deg(views[selected]),soft,small?9:13)
 }
 // The new projection starts behind the sum and joins the deck below it.
 // Both its height and its outline settle monotonically, with no rebound.
 if(playing&&!fall.landed){
  const z=level(n)+(room-level(n))*fall.height;
  const edge=fall.height>.04?ice:'#e1f4ef';
  plane(g,z,fall.i,1,edge,.7+fall.height*.68);
  if(room-z>23)caption(z,deg(fall.i),soft,small?9:13)
 }
 // Draw this last, fully opaque, even while the next stripes pass beneath.
 plane(g,room,null,1,white,1.2);
 caption(room,'Σ',ink,small?15:21)
}
