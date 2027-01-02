'use strict';
const ink='#102e40',soft='#486573',sea='#007c73',ice='#9abfbe',orange='#ea5122',rust='#be431c',rule='#d6e5e6',white='#fff';
const layout={};
function use(id){
 const el=$(id),r=el.getBoundingClientRect(),w=r.width,h=r.height,dpr=Math.min(3,Math.max(1.5,devicePixelRatio||1)),g=el.getContext('2d');
 if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){el.width=Math.round(w*dpr);el.height=Math.round(h*dpr)}
 g.setTransform(el.width/w,0,0,el.height/h,0,0);g.clearRect(0,0,w,h);g.lineCap='round';g.lineJoin='round';
 return {g,w,h};
}
function label(g,x,y,text,color=soft,size=14,align='center',bold=false){
 g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.font=(bold?'bold ':'')+size+'px DM,Arial,sans-serif';g.fillText(localLabel(text),x,y);
}
function path(g,points,color,width=1,fill=null,dash=[]){
 g.beginPath();for(let i=0;i<points.length;i++){const p=points[i];if(i)g.lineTo(...p);else g.moveTo(...p)}
 if(fill){g.fillStyle=fill;g.closePath();g.fill()}
 if(color){g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);g.stroke();g.setLineDash([])}
}
function line(g,a,b,col=rule,sw=1,dash=[]){path(g,[a,b],col,sw,null,dash)}
function circle(g,x,y,r,col,border=null,sw=1){
 g.beginPath();g.arc(x,y,r,0,2*PI);
 if(col){g.fillStyle=col;g.fill()}
 if(border){g.strokeStyle=border;g.lineWidth=sw;g.stroke()}
}
function arrow(g,x,y,X,Y,col,width=1.5,size=6){
 const a=Math.atan2(Y-y,X-x);line(g,[x,y],[X,Y],col,width);
 path(g,[[X-size*Math.cos(a+.48),Y-size*Math.sin(a+.48)],[X,Y],[X-size*Math.cos(a-.48),Y-size*Math.sin(a-.48)]],col,width)
}
// The moving markers reuse the ray geometry and colour stops until the
// scanner, selected path, phantom or viewport actually changes.
let beamCache=new Map(),beamTag='';
function scanner(time){
 const {g,w,h}=use('scan'),x=w*.53,y=h*.45,k=Math.min(w/19.6,(h-51)/18.1),u=(channel-60)/10;
 const tag=[angle,channel,k].join('/');
 if(beamTag!==tag){beamTag=tag;beamCache.clear()}
 layout.scan={x,y,k};
 g.save();g.translate(x,y);
 circle(g,0,0,k*8.15,null,rule);
 for(let i=0;i<360;i+=5){
  const a=i*PI/180,pt=r=>[k*r*Math.cos(a),k*r*Math.sin(a)];
  line(g,pt(8.15),pt(i%30?8.29:8.51),i%30?rule:ice,i%30?1:1.55)
 }
 for(const e of shapes){
  g.beginPath();g.ellipse(e.x*k,-e.y*k,e.a*k,e.b*k,0,0,2*PI);
  g.fillStyle=e.color;g.fill();g.strokeStyle=e===shapes[0]?'#34a69c':'#ffffff77';g.lineWidth=1.2;g.stroke()
 }
 const a=angle*PI/360;
 g.save();g.rotate(-a);
 const start=-6.38*k,stop=6.38*k;
 function beam(s,active,index){
  const X=s*k;
  let cached=beamCache.get(s);
  if(!cached){
  const tr=intervals(s),gr=g.createLinearGradient(0,start,0,stop);
  const c=active?'250,78,18':'0,141,163';
  for(let i=0;i<=28;i++){
   const transmission=tr(-6.38+i/28*12.76);
   gr.addColorStop(i/28,'rgba('+c+','+(active?.24+.76*transmission:.04+.84*transmission)+')')
  }
  cached={tr,gr};beamCache.set(s,cached)
  }
  const {tr,gr}=cached;
  if(active)line(g,[X,start],[X,stop],'#ffffffc0',4.6);
  line(g,[X,start],[X,stop],gr,active?2.7:1.45);
  for(let j=0;j<3;j++){
   const t=-6.38+12.76*((time/2550+index*.17+j/3)%1);
   const v=tr(t),Y=t*k;
   g.globalAlpha=.05+.95*v;
   line(g,[X,Math.max(start,Y-6)],[X,Y],active?'#ff3e00':'#00c7db',active?3.5:2.4);
   circle(g,X,Y,active?1.7:1.35,active?'#ffac53':'#47e8f4');g.globalAlpha=1;
  }
  if(active){arrow(g,X,4.82*k,X,5.48*k,orange,2.1,7)}
 }
 for(let i=-9;i<=9;i++)if(Math.abs(.6*i-u)>.19)beam(.6*i,false,i+9);
 line(g,[-5.92*k,start],[5.92*k,start],ink,.32*k);
 for(let i=-24;i<=24;i++)line(g,[i*.244*k,6.27*k],[i*.244*k,6.62*k],sea,.18*k);
 beam(u,true,1);
 circle(g,u*k,6.46*k,5.2,orange,white,1.7);
 g.restore();
 line(g,[0,0],[5.55*k,0],ink,1,[3,4]);label(g,5.98*k,0,'x',ink,13);
 if(angle>12){
  g.beginPath();g.arc(0,0,1.67*k,-a,0);g.strokeStyle=ink;g.lineWidth=1.3;g.stroke();
  const tx=k*2.35*Math.cos(a/2),ty=-k*2.35*Math.sin(a/2);
  circle(g,tx,ty,10,'#ffffffdd');label(g,tx,ty,'θ',ink,14)
 }
 arrow(g,0,0,5.58*k*C[angle],-5.58*k*S[angle],sea,1.5);
 if(angle>28)label(g,6.04*k*C[angle],-6.04*k*S[angle],'s',sea,15);
 circle(g,0,0,2.8,ink);
 if(hoverShape>0){
  const e=shapes[hoverShape];g.beginPath();g.ellipse(e.x*k,-e.y*k,e.a*k+2,e.b*k+2,0,0,PI*2);
  g.strokeStyle=ink;g.setLineDash([3,4]);g.stroke();g.setLineDash([]);
  circle(g,(e.x+e.a)*k,-e.y*k,5,white,sea,2)
 }
 const fs=w>352?14:13;
 const bottom=y-11;
 line(g,[5-x,bottom-21],[24-x,bottom-21],ink,4.7);
 label(g,33-x,bottom-21,'Émission',ink,fs,'left',true);
 for(let j=0;j<6;j++)line(g,[6-x+j*3.5,bottom-3],[6-x+j*3.5,bottom+3],sea,2.4);
 label(g,33-x,bottom,'Détecteur',sea,fs,'left',true);
 g.restore()
}
function relief(){
 const {g,w,h}=use('relief'),a=tilt,co=Math.cos(a*PI/2);
 // Fit the entire upper plane as well as the profiles. The plane and
 // the data use exactly the same projection, including during the tilt.
 const flat=1-co, sideBySide=innerWidth>760;
 const targetW=layout.sino.W,targetH=layout.sino.H;
 const dx=w*.57*co+targetW*flat,sx=w*.302*co;
 const span=.238*co+.343+.31*a+.425*co;
 const unit=Math.min(h,(h-48)/span);
 const dy=unit*.238*co,sy=-unit*(.343+.31*a)+flat*(unit*.653-targetH),z=unit*.408*co/peak;
 const ox=(w-dx-sx)/2+(sideBySide?0:10*flat),oy=(h-24-unit*span)/2-sy+unit*.425*co+flat*(layout.sino.y-(h-24-unit*.653)/2)*(sideBySide?1:0);
 const pos=(i,j,p=0)=>[ox+dx*i/360+sx*j/120,oy+dy*i/360+sy*j/120-z*p];
 layout.proj={pos,dx,sx,dy,sy,ox,oy,ceiling:peak*.425/.408};
 const grid=[pos(0,0),pos(360,0),pos(360,120),pos(0,120)];
 path(g,grid,rule,1,'#f8fbfb');
 for(let i=0;i<=360;i+=60)line(g,pos(i,0),pos(i,120),rule,.85);
 for(let j=0;j<=120;j+=20)line(g,pos(0,j),pos(360,j),rule,.85);
 if(a>.001){
  g.save();g.transform(dx/360,dy/360,-sx/121,-sy/121,ox+sx,oy+sy);
  if(angle)g.drawImage(map,0,0,angle+1,121,0,0,angle,121);g.restore()
 }
 if(a<.999){
  g.save();g.globalAlpha=1-Math.pow(a,4);
  for(let i=0;i<angle;i+=6){
   const pts=[],p=P[i],from=pos(i,0),to=pos(i,120);
   const grad=g.createLinearGradient(...from,to[0],from[1]);
   for(let j=0;j<=120;j++){
    pts.push(pos(i,j,p[j]));
    if(j%3===0)grad.addColorStop(j/120,paint(p[j]/peak));
   }
   path(g,pts,null,0,grad);
   path(g,pts,'#e1fafa',1.8);
   path(g,pts,'#145467',.88);
  }
  g.restore()
 }
 const outline=Array.from(P[angle],(p,j)=>pos(angle,j,p));
 if(co>.01){
  path(g,outline,null,0,'#ffefe7');
  for(let j=10;j<120;j+=10)line(g,pos(angle,j),outline[j],'#f4b394',1);
  line(g,pos(angle,0),pos(angle,120),ink,1.15)
 }
 path(g,outline,orange,2.5);
 const pt=outline[channel],base=pos(angle,channel);
 line(g,base,pt,orange,1.5);circle(g,...pt,5.4,orange,white,1.8);
 const fs=w<440?12:14;
 for(let i=0;i<=360;i+=w<400||a>.89?120:90){
  const [x,y]=pos(i,0);label(g,x-4*co,y+20,deg(i),angle===i?rust:soft,fs)
 }
 if(a<.7){
  const [x,y]=pos(0,0);
  arrow(g,x,y-5,x,y-z*2.13,ink,1.3);label(g,x-13,y-z*2.13-18,'p',ink,16);
  for(let p=1;p<=2;p++){line(g,[x-4,y-z*p],[x+3,y-z*p],soft);label(g,x-9,y-z*p,''+p,soft,fs,'right')}
  const p=P[angle][channel],bx=w*.96,by=14;
  g.save();g.globalAlpha=clamp((.36-a)*6,0,1);
  label(g,bx,by,'p = '+fmt(p,3),rust,fs+1,'right',true);
  label(g,bx,by+18,'T = '+fmt(100*Math.exp(-p))+' %',soft,fs,'right');
  g.restore();
  if(w>410)label(g,ox+dx*.32,oy+dy*.32+37,'θ',sea,16)
 }
 const [xx,yy]=pos(360,43);
 if(a>.89)label(g,pos(0,120)[0],Math.max(9,pos(0,120)[1]-17),'s (cm)',soft,fs,'left')
 else label(g,Math.min(w-25,xx+27),yy+20,'s (cm)',soft,fs)
}
function sinogram(){
 const {g,w,h}=use('sino'),x=38,W=w-x-18,H=Math.min(W*.68,h-91),y=(h-H-30)*.5,cur=x+W*angle/360,v=y+H*(120-channel)/120;
 layout.sino={x,y,W,H};
 const fs=w>355?14:13;
 label(g,x,y-22,'s (cm)',soft,fs,'left');

 g.fillStyle='#f3f8f8';g.fillRect(x,y,W,H);
 for(let a=0;a<=180;a+=30)line(g,[x+W*a/180,y],[x+W*a/180,y+H]);
 for(let s=-5;s<=5;s+=5){
  const Y=y+H*(6-s)/12;
  line(g,[x,Y],[x+W,Y]);label(g,x-9,Y,(s>0?'+':'')+fmt(s,0),soft,fs,'right')
 }
 if(angle>0)g.drawImage(map,0,0,angle+1,121,x,y,cur-x,H);
 line(g,[cur,y-4],[cur,y+H+4],orange,2.4);
 line(g,[x,v],[cur,v],white,1,[2.5,4]);circle(g,cur,v,5.7,orange,white,2);
 for(let i=0;i<=360;i+=120)label(g,x+i*W/360,y+H+20,deg(i),i===angle?rust:soft,fs);
 const X=x+W*.21,Y=y+H+39,L=W*.58;
 const grad=g.createLinearGradient(X,Y,X+L,Y);for(let i=0;i<=6;i++)grad.addColorStop(i/6,paint(i/6));
 g.fillStyle=grad;g.fillRect(X,Y,L,7);
 label(g,X-8,Y+3,'0',soft,fs,'right');label(g,X+L+8,Y+3,fmt(peak),soft,fs,'left');
 label(g,X+L*.5,Y+17,'p',soft,fs);
}

// Join the facing edges across independent canvases in CSS pixels. Nothing
// in the overlay participates in hit testing or changes the acquisition.
let guideSignature='';
function linkProjection(){
 const svg=$('projectionGuide'),r=svg.getBoundingClientRect();
 const p=$('relief').getBoundingClientRect(),s=$('sino').getBoundingClientRect();
 const {pos,ceiling}=layout.proj,{x,y,W,H}=layout.sino;
 const signature=[tilt,p.width,p.height,p.left-r.left,p.top-r.top,s.left-r.left,s.top-r.top,W,H,y].join('/');
 if(guideSignature===signature)return;
 guideSignature=signature;
 const corner=(i,j)=>{
  const [u,v]=pos(i,j,ceiling);
  return [u+p.left-r.left,v+p.top-r.top]
 };
 const near=corner(0,0),far=corner(0,120),right=corner(360,120),front=corner(360,0);
 const left=s.left-r.left+x,top=s.top-r.top+y;
 const a=[left,top],b=[left,top+H],c=[left+W,top];
 const vertical=s.top>=p.bottom-1;
 const frame=[near,far,right,front];
 const ends=vertical?[near,front,a,c]:[right,front,a,b];
 // Ease into the two corners horizontally, outside the s tick labels.
 const connect=([u,v],[X,Y])=>{
  const end=X-26;
  return 'M'+[u,v]+'C'+[u+(end-u)*.34,v]+' '+[end-(end-u)*.35,Y]+' '+[end,Y]+'H'+X;
 };
 let links=connect(right,a)+connect(front,b);
 if(vertical){
  // Stay clear of the angle ticks and heading when the plots are stacked.
  const west=2,east=r.width-2;
  const drop=([u,v],edge,[X,Y])=>{
   const turn=edge===west?Math.min(7,(u-edge)/2):Math.min(26,(edge-u)/2);
   return 'M'+[u,v]+'H'+(edge===west?edge+turn:edge-turn)+'Q'+[edge,v]+' '+[edge,v+turn]+
          'L'+[edge,Y-28]+'Q'+[edge,Y]+' '+[X,Y];
  };
  links=drop(near,west,a)+drop(front,east,c);
 }
 svg.style.setProperty('--veil',.075*(1-tilt));
 svg.children[0].setAttribute('d','M'+frame.join('L')+'Z');
 svg.children[1].setAttribute('d',links);
 svg.children[2].setAttribute('d',ends.map(([u,v])=>'M'+(u-2.6)+','+v+'a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0').join(''));
}
