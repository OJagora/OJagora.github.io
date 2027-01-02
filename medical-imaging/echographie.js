(()=>{
// All lengths in mm, flight times in µs. A plane wave illuminates a
// 30 mm receive aperture. Each matrix isolates a single scatterer's RF.
const c=1.54, f=3, channels=121, blue='#2669b1', dark='#0a2638';
let rx=120, lateral=30, comp=1, angle=54, speed=36, prf=4000, drag='';
const delay=(s,z)=>(Math.hypot(s,z)-z)/c;
const rf=t=>Math.exp(-t*t/.135)*Math.cos(2*PI*f*t);
const signed=x=>(x>.49?'+':'')+Math.round(x);
function raster(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h;return el
}
function chart(g,x,y,w,u){
 line(g,[x,y],[x+w,y],ice,3);
 line(g,[x,y],[x+w*u,y],sea,3);
 circle(g,x+w*u,y,5.6,white,orange,2.4)
}
function ruler(g,x,y,k){
 for(let d=0;d<=40;d+=2){
  line(g,[x-(d%10?3:6),y+k*d],[x,y+k*d],d%10?ice:soft);
  if(!(d%10))label(g,x-10,y+k*d,d+'',soft,13,'right')
 }
}
const K=4.95,X=40,Y=30,W=K*60,H=K*40;
const wave=(s)=>Math.sin(s);
// Synthetic tissue section. The two quadratures are spatially correlated
// scatter noise, with anisotropic resolution and log envelope compression.
function tissue(){
 const w=600,h=400,el=raster(w,h),g=el.getContext('2d'),im=g.createImageData(w,h);
 let seed=127;
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 function field(){
  const q=new Float32Array(w*h),a=new Float32Array(w*h);
  for(let i=0;i<q.length;i++)q[i]=random()+random()+random()-1.5;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   let v=0;
   for(let d=-5;d<=5;d++)v+=q[j*w+clamp(i+d,0,w-1)]*(6-Math.abs(d));
   a[j*w+i]=v/8.54
  }
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   let v=0;
   for(let d=-2;d<=2;d++)v+=a[clamp(j+d,0,h-1)*w+i]*(3-Math.abs(d));
   q[j*w+i]=v/4.36
  }
  return q
 }
 const I=field(),Q=field(),gauss=(x,r)=>Math.exp(-(x*x)/(r*r));
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const p=j*w+i,x=i/10,z=j/10;
  const layer=z-.54*wave(.21*x)-.32*wave(.54*x)-.15*wave(.82*x);
  const a=layer-.06*x, m=layer-1.6*wave(x*.12);
  let b=.4+.13*wave(.29*x+.55*z)+.08*wave(.12*x-.85*z)+.06*wave(x*.85+z*.18);
  if(z<10)b*=.7;
  b+=3*gauss(z-1.2-.22*wave(.17*x),.27)+1.4*gauss(layer-3.5,.3)
    +1.25*gauss(a-6,.26)+1.45*gauss(a-6.7,.19)+.68*gauss(m-11,.33)
    +1.8*gauss(m-36,.32)+1.6*gauss(m-36.9,.25)+.38*gauss(m-31,.42);
  b+=.09*Math.pow(wave(x*.36+layer*2.7+.47*wave(x*.9)),8);
  const v=Math.abs(z-19.6-.54*wave(.14*x))-(3.26+.26*wave(x*.24));
  if(v<0)b*=.006+.99*gauss(v,.3);
  b+=2.45*gauss(v,.25)+.55*gauss(v-.78,.22);
  for(const [xx,zz,r] of [[15,29,4.5],[43,26.8,2.4],[50,12.5,1.9]]){
   const d=Math.hypot((x-xx)*.86,z-zz)-r;
   if(d<0)b*=.02+.98*gauss(d,.52);
   b+=gauss(d,.31)*(.15+.95*Math.abs(z-zz)/r);
   if(z>zz+r)b*=1+.7*gauss(x-xx,r)
  }
  const env=b*(.08+Math.hypot(I[p],Q[p]));
  const val=clamp(1+20*Math.log10(env/4+.0001)/46,0,1);
  im.data[p*4]=im.data[p*4+1]=im.data[p*4+2]=Math.round(255*val);im.data[p*4+3]=255
 }
 g.putImageData(im,0,0);return el
}
const phantom=tissue();
function probe(g,z,clock){
 const x=X+K*lateral,y=Y+K*z,u=(rx-60)/4,r=x+K*u;
 const length=z+Math.hypot(z,u),travel=(clock%3.25)/3.25*(length+8);
 const shade=g.createLinearGradient(0,Y,0,Y+H);shade.addColorStop(0,'#e1f3f1');shade.addColorStop(1,'#fafcfc');
 g.fillStyle=shade;g.fillRect(X,Y,W,H);
 g.save();g.beginPath();g.rect(X,Y,W,H);g.clip();
 g.globalAlpha=.072;g.drawImage(phantom,X,Y,W,H);g.globalAlpha=1;
 for(let j=0;j<=120;j+=12)line(g,[x+(j-60)*K/4,Y],[x,y],'#76a3a6a0',1);
 for(let j=-2;j<=2;j++){
  const p=travel*K+j*2.8;
  if(p>0)line(g,[x-K*15,Y+p],[x+K*15,Y+p],j%2?'#ffffffb0':sea,j?1.45:2.6);
  if(p>K*z){
   g.beginPath();g.arc(x,y,p-K*z,PI,2*PI);g.strokeStyle=j%2?'#ffffffc0':orange;g.lineWidth=j?1.25:2.5;g.stroke()
  }
 }
 line(g,[x,Y],[x,y],sea,2.2);line(g,[x,y],[r,Y],orange,2.1);
 if(z>6)arrow(g,x,Y+K*z*.19,x,Y+K*z*.51,sea,1.9);
 if(Math.hypot(z,u)>6)arrow(g,x+.35*(r-x),y-K*z*.35,x+.63*(r-x),y-K*z*.63,orange,1.9);
 if(travel<length){
  const k=travel<z?0:(travel-z)/(length-z);
  circle(g,x+k*(r-x),travel<z?Y+travel*K:y-k*K*z,4,travel<z?sea:orange,white,1.3)
 }
 g.restore();
 ruler(g,X,Y,K);
 g.fillStyle=ink;g.fillRect(x-15*K-3,6,30*K+6,10);
 for(let j=0;j<=40;j++)line(g,[x+(j-20)*K*.75,18],[x+(j-20)*K*.75,27],Math.abs(j*3-rx)<1.6?orange:sea,2.6);
 circle(g,r,22,5,orange,white,1.6);circle(g,x,y,5.2,white,orange,2.7);
 label(g,X,246,'z = '+fmt(z)+' mm',ink,14,'left',true);
 label(g,X+W,246,'Aller-retour  '+fmt(length/c,2)+' µs',rust,14,'right',true)
}
// Raw signal time increases from left to right. In each row, subtract
// a tunable fraction of the geometric delay before summation.
const maps=[raster(600,channels),raster(600,channels)],tags=[];
function matrix(g,z,align){
 const idx=+align,el=maps[idx],w=el.width,ctx=el.getContext('2d');
 const base=2*z/c,extra=delay(15,z),range=extra+2.35,start=-1.175;
 const x=47,y=33,width=291,height=129,b=207;
 const pos=d=>x+(d-start)*width/range,frac=align?comp:0,sel=(rx-60)/4;
 const tag=z+'/'+frac;
 if(tags[idx]!==tag){
  const im=ctx.createImageData(w,channels);
  for(let j=0;j<channels;j++){
   const shift=delay((j-60)/4,z)*(1-frac);
   for(let i=0;i<w;i++){
    const t=start+range*(i+.5)/w-shift;
    const a=Math.abs(t)>1.15?0:rf(t),k=4*(j*w+i);
    const v=Math.abs(a),q=a>0;
    im.data[k]=13+v*(q?224:1);im.data[k+1]=46+v*(q?208:117);
    im.data[k+2]=62+v*(q?178:125);im.data[k+3]=255
   }
  }
  ctx.putImageData(im,0,0);tags[idx]=tag
 }
 if(align){
  label(g,x,14,'Retards',ink,14,'left',true);
  chart(g,116,14,140,comp);label(g,x+width,14,Math.round(100*comp)+' %',rust,14,'right',true)
 }else{
  label(g,x,14,'Élément à '+(sel>0?'+':'')+fmt(sel,2)+' mm',ink,14,'left',true);
  label(g,x+width,14,'Retard  '+fmt(delay(sel,z),2)+' µs',rust,14,'right',true)
 }
 g.drawImage(el,x,y,width,height);
 for(let k=-15;k<=15;k+=5){
  const yy=y+height*(k+15)/30;
  label(g,x-8,yy,(k>0?'+':'')+k,soft,13,'right');
  if(k%15===0)line(g,[x,yy],[x+width,yy],'#ffffff46',.8,[3,4])
 }
 const yy=y+(rx+.5)*height/channels,s=delay(sel,z)*(1-frac);
 if(!align){
  line(g,[x,yy],[x+width,yy],orange,1.5);circle(g,pos(s),yy,4.2,orange,white,1.5)
 }else{
  line(g,[pos(0),y],[pos(0),y+height],'#ffa17b',1.45,[4,4]);
  for(let j=0;j<=120;j+=12){
   const h=y+height*(j+.5)/channels,d=delay((j-60)/4,z);
   if(pos(d*frac)-pos(0)>15)arrow(g,pos(d),h,pos(d*(1-frac))+4,h,'#ffa17b',1.25,4)
  }
 }
 const pts=[];
 for(let i=0;i<=540;i++){
  const t=start+range*i/540;
  let a=0;
  if(!align)a=rf(t-s);
  else if(frac===1)a=rf(t);
  else for(let j=0;j<channels;j++)a+=rf(t-delay((j-60)/4,z)*(1-frac))/channels;
  pts.push([x+width*i/540,b-28*a])
 }
 line(g,[x,b],[x+width,b],ice);
 line(g,[pos(s),y+height],[pos(s),b+20],ice,1,[3,4]);
 path(g,pts,align?sea:orange,1.8);
 label(g,x-9,b,align?'Moy.':'u',ink,14,'right',true);
 const step=range>8?3:range>5?2:1;
 for(let i=0;i*step<=extra+.88;i++){
  const xx=pos(i*step);
  if(xx>307)break;
  line(g,[xx,b+22],[xx,b+26],ice);
  label(g,xx,244,fmt(base+i*step,1),soft,12.5)
 }
 label(g,349,244,'µs',soft,13,'right')
}
function modeB(g,z){
 const x=X+K*lateral,y=Y+K*z;
 label(g,X,13,'Enveloppe · 46 dB',ink,14,'left',true);
 label(g,X+W,13,'z = c t / 2',sea,14,'right',true);
 g.fillStyle='#07151e';g.fillRect(X,Y,W,H);
 if(z>0)g.drawImage(phantom,0,0,600,z*10,X,Y,W,z*K);
 ruler(g,X,Y,K);
 line(g,[X,y],[X+W,y],orange,1.7);
 line(g,[x,Y],[x,y],'#ffffffaa',1,[3,4]);
 circle(g,x,y,4.9,orange,white,1.8);
 label(g,X,246,'t = '+fmt(z*2/c,2)+' µs',rust,14,'left',true);
 label(g,X+W,246,'z = '+fmt(z)+' mm',ink,14,'right',true)
}
const rad=()=>angle*PI/180,axial=()=>angle===90||!speed?0:speed*Math.cos(rad()),doppler=()=>2*f*10*axial()/c;
const freqColor=v=>Math.abs(v)<.5?soft:v>0?rust:blue;
function axialText(){
 const v=axial();
 return 'Vitesse axiale  '+(v>0?'+':'')+fmt(v,v&&Math.abs(v)<.05?2:1)+' cm/s'
}
function direction(){
 if(!speed)return tr('Sang immobile','No blood flow');
 if(angle===90)return tr('Flux perpendiculaire au faisceau','Flow perpendicular to the beam');
 return angle<90?tr('Le sang se rapproche de la sonde','Towards the probe'):tr('Le sang s’éloigne de la sonde','Away from the probe')
}
function flow(g,clock){
 const a=rad(),x=180,y=148,r=115,u=Math.cos(a),v=Math.sin(a);
 const gr=g.createLinearGradient(0,y-33,0,y+33);
 gr.addColorStop(0,'#a8cfce');gr.addColorStop(.4,'#e5f4f1');gr.addColorStop(1,'#b4d7d4');
 g.fillStyle=gr;g.fillRect(22,y-33,316,66);
 for(const d of [-1,1]){
  line(g,[22,y+d*33],[338,y+d*33],sea,2.1);
  line(g,[22,y+d*37],[338,y+d*37],ice,1.3)
 }
 g.save();g.beginPath();g.rect(22,y-32,316,64);g.clip();
 for(let j=0;j<68;j++){
  const h=((j*.618033989)%1-.5)*57,t=(332*Math.abs(wave(j*931.43)*16373%1)+clock*3*speed*(1-h*h/1089))%332;
  g.beginPath();g.ellipse(14+t,y+h,5.6,2.65,.5*wave(j),0,2*PI);
  g.fillStyle='#45938e77';g.fill()
 }
 g.restore();
 g.beginPath();g.arc(x,y,r,PI,2*PI);g.strokeStyle=ice;g.lineWidth=1.1;g.stroke();
 for(let j=0;j<=180;j+=5){
  const pt=l=>[x+l*Math.cos(j*PI/180),y-l*Math.sin(j*PI/180)];
  line(g,pt(r-3),pt(r+(j%15?1:6)),j%15?ice:soft,j%15?1:1.55)
 }
 g.save();g.translate(x,y);g.rotate(PI/2-a);
 path(g,[[-3,0],[-13,-r],[13,-r],[3,0]],null,0,'#f9753438');
 line(g,[0,-r],[0,0],rust,1.6,[5,3]);
 g.fillStyle=ink;g.fillRect(-18,-r-15,36,13);
 for(let j=-5;j<=5;j++)line(g,[3*j,-r],[3*j,-r+6],orange,2);
 circle(g,0,-r-8,4,white,orange,1.7);
 g.restore();
 line(g,[x,y],[x+97,y],soft,1,[3,3]);
 g.beginPath();g.arc(x,y,31,-a,0);g.strokeStyle=rust;g.lineWidth=2;g.stroke();
 const len=1.17*speed,proj=len*u;
 line(g,[x+len,y],[x+proj*u,y-proj*v],soft,1,[3,4]);
 if(len>2)arrow(g,x,y,x+len,y,sea,3,7);
 if(Math.abs(proj)>2)arrow(g,x,y,x+proj*u,y-proj*v,freqColor(doppler()),2.8,Math.min(7,Math.abs(proj)*.6));
 circle(g,x,y,4.7,white,orange,2);
 label(g,22,17,'Angle  '+angle+'°',ink,15,'left',true);
 label(g,338,17,'3 MHz',soft,14,'right');
 label(g,180,reading?207:199,axialText(),freqColor(doppler()),15,'center',true);
 label(g,180,reading?232:217,direction(),soft,reading?15:13);
 if(!reading){
  label(g,22,241,'Vitesse',ink,14,'left',true);chart(g,90,241,149,speed/80);
  label(g,338,241,speed+' cm/s',sea,14,'right',true)
 }
}
function phase(g){
 const hz=doppler(),measured=hz-prf*Math.floor(hz/prf+.5);
 const alias=Math.abs(hz-measured)>1,a=measured*2*PI/prf,col=freqColor(measured);
 const x=83,y=76,r=50;
 circle(g,x,y,r,'#f2f8f8',ice,1.25);
 for(let j=0;j<24;j++){
  const pt=l=>[x+l*Math.cos(PI*j/12),y+l*Math.sin(PI*j/12)];
  line(g,pt(r-4),pt(r),ice,1)
 }
 line(g,[x-r-5,y],[x+r+5,y],ice);line(g,[x,y-r-5],[x,y+r+5],ice);
 arrow(g,x,y,x+r,y,ink,1.8);
 g.beginPath();g.arc(x,y,25,0,-a,a>0);g.strokeStyle=col;g.lineWidth=2;g.stroke();
 arrow(g,x,y,x+r*Math.cos(a),y-r*Math.sin(a),col,2.6,7);
 circle(g,x,y,3.2,ink);
 label(g,162,20,'Doppler  '+signed(hz)+' Hz',freqColor(hz),15,'left',true);
 label(g,162,48,'Phase  '+signed(a*180/PI)+'°',ink,15,'left');
 label(g,162,76,'Mesuré  '+signed(measured)+' Hz',col,15,'left',true);
 label(g,162,105,alias?'Repliement spectral':'Limite ±'+prf/2+' Hz',alias?rust:soft,14,'left',alias);
 const L=29,R=331,b=183;
 for(let j=0;j<=12;j++)line(g,[L+(R-L)*j/12,b-37],[L+(R-L)*j/12,b+37],rule,.9);
 line(g,[L,b],[R,b],ice);
 const sinus=(j,h)=>[L+(R-L)*j/12,b-32*Math.cos(2*PI*j*h/prf)];
 if(alias)path(g,Array.from({length:481},(_,i)=>sinus(i/40,hz)),freqColor(hz),1.25,null,[3,3]);
 path(g,Array.from({length:481},(_,i)=>sinus(i/40,measured)),col,1.9);
 for(let j=0;j<=12;j++)circle(g,...sinus(j,hz),3.7,ink,white,1.25);
 label(g,L,241,'PRF  '+fmt(prf/1000,1)+' kHz',ink,13,'left',true);chart(g,124,241,114,(prf-2000)/6000);
 label(g,R,241,fmt(12000/prf,2)+' ms',soft,13,'right')
}
lab({
 titles:['Onde plane et écho','Tensions reçues','Retards et somme','Image en mode B','Angle du flux sanguin','Phase entre deux échos'],
 controls:{
  panel:4,className:'doppler-controls',
  describe:()=>localLabel(axialText())+', '+direction(),
  items:[
   {label:['Angle','Angle'],max:180,unit:'°',get:()=>angle,set:x=>angle=x},
   {label:['Vitesse','Speed'],max:80,unit:' cm/s',get:()=>speed,set:x=>speed=x}
  ]
 },
 start:.75,label:'Profondeur',ticks:['0 mm','10 mm','20 mm','30 mm','40 mm'],duration:12,animate:[0,4],
 hints:[
 'On peut déplacer le point de diffusion dans le tissu ou choisir un récepteur sur la barrette. Les fronts d’onde sont ralentis.',
 'En sélectionnant une ligne, on voit la tension du récepteur et son retard par rapport au centre. Les positions sont en mm.',
 'Réglons la fraction des retards corrigés pour aligner les échos du point isolé. En bas, on voit la somme normalisée des tensions.',
 'On change de profondeur en déplaçant le point. Le mode B simule les tissus avec une focalisation complète et une compression logarithmique.',
 'Déplaçons la sonde sur le demi-cercle, puis réglons la vitesse du sang. La flèche axiale pointe vers la sonde si la vitesse est positive et dans le sens opposé si elle est négative.',
 'Faisons varier la fréquence de répétition des impulsions (PRF). Les points sont les échantillons de la composante réelle. En cas de repliement, le signal initial est en pointillés.'
 ],
 draw(i,g,t,clock){
  const z=40*t;
  if(i===0)probe(g,z,clock);
  if(i===1||i===2)matrix(g,z,i===2);
  if(i===3)modeB(g,z);
  if(i===4)flow(g,clock);
  if(i===5)phase(g)
 },
 pointer(i,x,y,kind){
  if(kind==='up'){drag='';return}
  if(kind==='down')drag=i===0&&y<29?'rx':i===4&&!reading&&y>=228?'speed':'';
  if(i===0&&drag==='rx')rx=clamp(Math.round(60+4*((x-X)/K-lateral)),0,120);
  else if(i===0||i===3){
   lateral=clamp((x-X)/K,15,45);return clamp((y-Y)/H,0,1)
  }else if(i===1)rx=clamp(Math.round((y-33)*120/129),0,120);
  else if(i===2)comp=Math.round(clamp((x-116)/140,0,1)*100)/100;
  else if(i===5)prf=2000+100*clamp(Math.round((x-124)*60/114),0,60);
  else if(i===4){
   if(drag==='speed')speed=clamp(Math.round(80*(x-90)/149),0,80);
   else if(kind==='drag'||y<=185)angle=Math.round(Math.atan2(Math.max(0,148-y),x-180)*180/PI)
  }
 }
})
})();
