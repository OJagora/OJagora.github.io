'use strict';
let hoverShape=-1,running=false,sweeping=false,phase=angle;
let flip=null,dirty=true,math=true,redraw=true,lower=true,last=0,beamTime=0;
let resample=false,profileDirty=true,orbit=null,sliceN=0,filterTime=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function buttons(){
 for(const [el,on,txt] of [
  [document.querySelector('.run'),running,'Faire tourner le scanner'],
  [$('sweep'),sweeping,'Recomposer les deux profils, onde par onde'],
 ]){
  el.querySelector('use').setAttribute('href',on?'#pause':'#go');
  el.title=on?'Pause':tr(txt,el.id==='sweep'?'Recompose the two profiles, wave by wave':'Rotate the scanner');el.setAttribute('aria-label',el.title);
 }
}
function stop(){
 running=sweeping=false;flip=orbit=null;
 if(fall||examine!==null){fall=examine=null;lower=redraw=true}
 buttons()
}
function pauseForFilter(){
 if(fall){fall=null;lower=redraw=true}
 running=sweeping=false;
 buttons()
}
function changeAngle(i){i=clamp(Math.round(i),0,360);if(angle!==i){
 if(i===360||angle===360)lower=true;
 angle=i;dirty=true
}}
function changeChannel(j){j=clamp(Math.round(j),0,120);if(channel!==j){channel=j;dirty=true}}
function play(){
 if(running){running=false;buttons();return}
 if(fall){setCutoff(K);running=true;buttons();return}
 stop();setCutoff(K);if(angle===360)changeAngle(0);
 phase=angle;firstDrop=angle===0?0:acquired();running=true;buttons()
}
document.querySelector('.run').onclick=play;
$('angle').oninput=e=>{stop();changeAngle(+e.target.value)};
function setCutoff(v){
 if(v===cutoff)return;
 cutoff=v;resample=true;
}
$('sweep').onclick=()=>{
 if(sweeping){sweeping=false;buttons();return}
 pauseForFilter();
 if(cutoff===K){filterTime=0;setCutoff(0)}
 sweeping=true;buttons()
};
function openPlanes(value){
 examine=null;spread=clamp(value,0,1);redraw=true;
}
function tiltTo(v){
 orbit={a:spread,b:v,t:performance.now()};
 if(reduced){openPlanes(v);orbit=null}
}
function pointer(id,begin,drag,move){
 const el=$(id);let data=null;
 function point(e){
  const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top,r.width,r.height]
 }
 el.onpointerdown=e=>{
  if(data||e.button!==0)return;
  if(id==='profile')pauseForFilter();else stop();flip=null;el.setPointerCapture(e.pointerId);data=begin(...point(e));data.pointer=e.pointerId;
 };
 el.onpointermove=e=>{if(data&&e.pointerId===data.pointer)drag(data,...point(e));else if(!data&&move)move(...point(e))};
 el.onlostpointercapture=el.onpointercancel=e=>{if(data&&data.pointer===e.pointerId){data=null;hoverShape=-1;dirty=true}};
 el.onpointerleave=()=>{if(!data){hoverShape=-1;dirty=true}};
 el.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();stop();

  if(e.key==='ArrowLeft'||e.key==='ArrowRight')changeAngle(angle+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?10:1));
  else changeChannel(channel+(e.key==='ArrowUp'?1:-1))
 }
}
function scanPoint(X,Y){
 const b=layout.scan,x=(X-b.x)/b.k,y=(b.y-Y)/b.k;
 const r=Math.hypot(x,y),u=x*C[angle]+y*S[angle],v=x*S[angle]-y*C[angle];
 let hit=-1,side=false;
 for(let i=shapes.length-1;i>0;i--){
  const e=shapes[i];
  if(Math.hypot(x-e.x-e.a,y-e.y)<.33){hit=i;side=true;break}
  if(Math.hypot((x-e.x)/e.a,(y-e.y)/e.b)<1){hit=i;break}
 }
 return {x,y,r,u,v,hit,side}
}
function valid(candidate,i){
 for(let j=0;j<48;j++){
  const a=j*PI/24,x=candidate.x+candidate.a*Math.cos(a),y=candidate.y+candidate.b*Math.sin(a);
  if(Math.hypot(x,y)>4.99)return false;
  for(let l=1;l<shapes.length;l++)if(l!==i){
   const e=shapes[l];if(Math.hypot((x-e.x)/e.a,(y-e.y)/e.b)<1.02)return false
  }
 }
 return !shapes.some((e,l)=>l>0&&l!==i&&Math.hypot((candidate.x-e.x)/e.a,(candidate.y-e.y)/e.b)<1)
}
pointer('scan',(x,y)=>{
 const pt=scanPoint(x,y);hoverShape=pt.hit;dirty=true;
 if(pt.hit>0)return {...pt,orig:{...shapes[pt.hit]}};
 if(pt.r>=7.05||pt.v< -5.95)return {rot:true,alpha:Math.atan2(pt.y,pt.x),start:angle};
 changeChannel(60+pt.u*10);return {beam:true}
},(st,X,Y)=>{
 const pt=scanPoint(X,Y);
 if(st.rot){
  const delta=Math.atan2(pt.y,pt.x)-st.alpha;changeAngle(st.start+Math.atan2(Math.sin(delta),Math.cos(delta))*360/PI);
 }else if(st.beam)changeChannel(60+10*pt.u);
 else{
  const e={...st.orig};
  if(st.side){
   const f=clamp((pt.x-e.x)/e.a,.26/Math.min(e.a,e.b),3);
   e.a*=f;e.b*=f
  }else{e.x+=pt.x-st.x;e.y+=pt.y-st.y}
  if(valid(e,st.hit)){shapes[st.hit]=e;math=true}
 }
},(X,Y)=>{
 const pt=scanPoint(X,Y);
 if(hoverShape!==pt.hit){hoverShape=pt.hit;dirty=true}
 $('scan').style.cursor=pt.side?'ew-resize':pt.hit>0||pt.r>=7.05||pt.v< -5.95?'grab':'crosshair';
});
function pickSino(x,y){
 const b=layout.sino;changeAngle((x-b.x)/b.W*360);changeChannel(120*(1-(y-b.y)/b.H));return {}
}
pointer('sino',pickSino,(_,x,y)=>pickSino(x,y));
pointer('relief',(x,y)=>({x,y,a:angle,b:tilt}),(st,x,y,w,h)=>{
 if(!st.axis&&Math.hypot(x-st.x,y-st.y)>3)st.axis=Math.abs(x-st.x)>Math.abs(y-st.y)?'x':'y';
 if(st.axis==='x'&&innerWidth<=760){tilt=clamp(st.b+(x-st.x)*1.6/w,0,1);dirty=true;return}
 if(st.axis==='x')changeAngle(st.a+(x-st.x)*360/w);
 if(st.axis==='y'){tilt=clamp(st.b+(st.y-y)*1.6/h,0,1);dirty=true}
});
function flipView(){
 const end=tilt>.5?0:1;
 if(reduced){tilt=end;dirty=true}
 else flip={from:tilt,to:end,t:performance.now()};
}
$('relief').ondblclick=flipView;
$('relief').addEventListener('keydown',e=>{if(e.key==='Enter')flipView()});
$('profile').ondblclick=()=>{
 pauseForFilter();edits.fill(0);setCutoff(K);resample=true
};
function adjust(row,value){
 focused=row;
 const k=anchors[row],v=clamp(value,0,gainMax(row));
 if(edits[row]===v-response(k))return;
 edits[row]=v-response(k);resample=true
}
function graphHandle(b,x,y){
 if(b.x0===undefined||y<b.ySum||x<b.x0-9||x>b.x1+9)return -1;
 let best=Infinity,index=0;
 for(let i=0;i<4;i++){
  const k=anchors[i],d=Math.hypot(x-b.x0-(b.x1-b.x0)*k/K,y-b.lo+(b.lo-b.hi)*gains[k]/6.25);
  if(d<best){best=d;index=i}
 }
 return index
}
pointer('profile',(x,y)=>{
 const b=layout.profile;
 const i=clamp(Math.floor((y-b.top)/b.H),0,3);
 if(cutoff!==K){setCutoff(K);return {}}
 if(y>b.ySum){
  const k=graphHandle(b,x,y);
  if(k>=0){
   focused=highlight=k;profileDirty=true;
   return {handle:k,start:y,initial:gains[anchors[k]]}
  }
  if(x<b.L||x>b.R){
   const pos=x<b.mid?x-6:x-b.R;
   changeChannel(pos/(b.L-6)*120);return {curve:true}
  }
  return {}
 }
 focused=highlight=i;profileDirty=true;
 if(Math.abs(x-b.mid)>b.bar/2+6||y<b.top+(i+.5)*b.H-2)return {};
 adjust(i,(.5+(x-b.mid)/b.bar)*gainMax(i));return {row:i}
},(st,x,y)=>{
 const b=layout.profile;
 if(st.handle!==undefined)adjust(st.handle,st.initial+(st.start-y)*6.25/(b.lo-b.hi));
 if(st.row!==undefined)adjust(st.row,(.5+(x-b.mid)/b.bar)*gainMax(st.row));
 if(st.curve)changeChannel((x<b.mid?x-6:x-b.R)/(b.L-6)*120)
},(x,y)=>{
 const b=layout.profile,i=Math.floor((y-b.top)/b.H);
 const k=graphHandle(b,x,y),over=i>=0&&i<4;
 const hit=over&&Math.abs(x-b.mid)<b.bar/2+6&&y>b.top+(i+.5)*b.H-2;
 const next=k>=0?k:over?i:-1;
 if(highlight!==next){highlight=next;profileDirty=true}
 $('profile').style.cursor=k>=0?'ns-resize':hit?'ew-resize':'pointer';
 $('profile').title=k>=0?tr('Déplacer un point du profil de gain','Drag a point on the gain curve'):hit?tr('Régler cette onde et les fréquences voisines. Double-clic pour rétablir les gains.','Adjust this wave and nearby frequencies. Double-click to reset gains.'):over?tr('Même agrandissement à gauche et à droite sur chaque ligne','Both sides of each row share a scale'):'';
});
$('profile').addEventListener('pointerleave',()=>{highlight=-1;profileDirty=true});
$('profile').onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
 e.preventDefault();pauseForFilter();setCutoff(K);
 if(['ArrowUp','ArrowDown'].includes(e.key)){focused=clamp(focused+(e.key==='ArrowUp'?-1:1),0,3);profileDirty=true;return}
 adjust(focused,e.key==='Home'?0:e.key==='End'?gainMax(focused):gainAt(anchors[focused])+(e.key==='ArrowRight'?.02:-.02))
};
for(const id of ['raw','fbp']){
 const el=$(id);let drag=null;
 el.onpointerdown=e=>{
  if(e.button!==0)return;
  orbit=null;
  el.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,moved:false}
 };
 el.onpointermove=e=>{
  if(!drag)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.abs(dx)+Math.abs(dy)<4&&!drag.moved)return;
  if(!drag.moved)pauseForFilter();
  drag.moved=true;
  const b=el.getBoundingClientRect();
  openPlanes(1);
  examine=clamp(innerWidth<=760?(e.clientX-b.left)/b.width:1-(e.clientY-b.top)/b.height,0,1)
 };
 el.onpointerup=()=>{
  if(drag&&!drag.moved){
   if(examine!==null){examine=null;redraw=true}
   else tiltTo(spread>.5?0:1)
  }
  drag=null
 };
 el.onlostpointercapture=el.onpointercancel=()=>{drag=null};
 el.onkeydown=e=>{
  if(e.key==='Enter')tiltTo(spread>.5?0:1);
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
   e.preventDefault();pauseForFilter();const v=examine??.5;openPlanes(1);
   examine=clamp(v+(e.key==='ArrowUp'?1:-1)/Math.max(1,sliceN-1),0,1)
  }
 }
}
document.addEventListener('keydown',e=>{
 if(e.code==='Space'&&!e.repeat&&!e.target.closest('button,input,select')){e.preventDefault();play()}
});
function falling(i,t){
 const u=clamp(t/.83,0,1);
 return {i,height:1-u*u,landed:u===1}
}
let nextRefine=0,firstDrop=0;
function advance(dt){
 phase=Math.min(360,phase+dt*.03);
 if(phase>359.999999)phase=360;
 changeAngle(Math.floor(phase));
 const slot=Math.floor(phase/stride),u=phase/stride-slot;
 // Use the last acquired orientation, never a future ray or a moving angle.
 if(slot>=firstDrop&&slot<views.length){
  fall=falling(views[slot],u);
  redraw=true
 }else fall=null;
 if(phase>=360)stop()
}
function deposited(){
 return fall&&!fall.landed?fall.i/stride:acquired()
}
function update(){
 $('angle').value=angle;$('angle').style.setProperty('--prog',angle/3.6+'%');$('angle').setAttribute('aria-valuetext',deg(angle));
 sinogram();relief();linkProjection();profileDirty=true;
}
function frame(t){
 const elapsed=t-last,dt=Math.min(100,elapsed);last=t;
 if(flip){
  const u=clamp((t-flip.t)/750,0,1);
  tilt=flip.from+(flip.to-flip.from)*u*u*(3-2*u);dirty=true;
  if(u===1)flip=null
 }
 if(orbit){
  const u=clamp((t-orbit.t)/1050,0,1);
  openPlanes(orbit.a+(orbit.b-orbit.a)*u*u*(3-2*u));
  if(u===1)orbit=null
 }
 if(running)advance(dt);
 if(deposited()!==sliceN)lower=true;
 if(sweeping){
  filterTime+=Math.min(elapsed,180);
  // Linger on the first modes, then accumulate faster as the fine detail arrives.
  const s=filterTime/1000;
  setCutoff(Math.min(K,Math.floor(3*s+.27*s*s*s)));
  if(cutoff===K){sweeping=false;buttons()}
 }
 if(math||resample){
  if(math){project();beamCache.clear();dirty=true}else filterAll();
  invalidateLayers(math);lower=redraw=profileDirty=true;math=resample=false;
  nextRefine=t+145;
 }
 if(dirty||(!reduced&&t-beamTime>40&&$('scan').getBoundingClientRect().bottom>=0)){
  scanner(reduced?0:t);beamTime=t
 }
 if(dirty){update();dirty=false}
 if(profileDirty){
  filteredProfile(angle);profiles();profileDirty=false
 }
 if(lower){
  sliceN=deposited();
  accumulate(sliceN);makeSums(sliceN);
  if(angle===360)nextRefine=Math.max(nextRefine,t+40);
  lower=false;redraw=true;
 }
 // Expensive refinement is reserved for the stationary end frame.
 // Add at most one uniform 36-angle batch per frame, without touching the deck.
 if(angle===360&&sliceN===36&&history.length<360&&t>=nextRefine&&!sweeping){
  accumulate(Math.min(360,history.length+36));makeSums(history.length);
  nextRefine=t+40;redraw=true
 }
 if(redraw){
  drawVolume('raw',sliceN);drawVolume('fbp',sliceN);redraw=false
 }
 requestAnimationFrame(frame)
}
new ResizeObserver(()=>{dirty=redraw=true}).observe(document.querySelector('main'));
document.fonts.ready.then(()=>dirty=redraw=true);
window.addEventListener('resize',()=>{dirty=redraw=true});
buttons();requestAnimationFrame(frame)
window.setView=(en,focus,names,hints)=>{
 english=en;
 document.documentElement.lang=en?'en':'fr';
 document.title=tr('Scanner X en mouvement','CT in motion');
 $('angle').setAttribute('aria-label',tr('Angle du scanner','Scanner angle'));
 document.body.classList.toggle('detail',focus>=0);
 document.querySelectorAll('main canvas').forEach((el,i)=>{
  const panel=el.closest('.acquire>div,.processing>section');
  panel.classList.toggle('chosen',i===focus);
  panel.querySelector('h2').textContent=names[i];
  el.title=hints[i];el.setAttribute('aria-label',names[i]+'. '+hints[i])
 });
 buttons();dirty=redraw=profileDirty=true
};
