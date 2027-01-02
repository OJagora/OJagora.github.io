(()=>{
// Transverse coordinates x, z. Longitudinal coordinate y follows the readout.
const N=224,L=16,mid=180,scale=18;
let pick=1.6,offset=[0,0],drag=null,stale=true;
const materials=['Tissu mou','Os','Moelle'],mu=[.17,.49,.135],fill=['#c2e9e2','#218c83','#f8eaca'];
const maps=[0,1].map(()=>{
 const c=document.createElement('canvas');c.width=c.height=N;return c
});
function cross(t){
 const end=Math.pow(Math.abs(2*t-1),5);
 const a=5.75+.39*Math.cos(4.4*t)+.18*Math.sin(t*5.2),b=4.2+.22*Math.cos(t*6);
 const parts=[{x:0,z:0,a,b,m:0}];
 for(let k=0;k<2;k++){
  const side=k?1:-1;
  const x=side*(1.9+.43*Math.sin(t*PI))+offset[k];
  const z=(k?.43:-.52)+.4*Math.cos(3*t+k);
  const r=(k?.81+.24*t:1.04-.22*t)+end*(k?.56:.4)+.04*Math.sin(t*16+k);
  parts.push({x,z,a:r,b:r*1.04,m:1},{x,z,a:r*(.54+.12*end),b:r*.61,m:2});
 }
 return parts
}
function segments(parts,x){
 const hits=[];
 for(const a of parts){
  const u=(x-a.x)/a.a;if(Math.abs(u)>=1)continue;
  const d=a.b*Math.sqrt(1-u*u);
  hits.push([a.z-d,a.m],[a.z+d,a.m-1])
 }
 hits.sort((a,b)=>a[0]-b[0]);return hits
}
function loss(h,z=7){
 let v=0;
 for(let j=1;j<h.length&&z>h[j-1][0];j++){
  const a=h[j-1];if(a[1]!==-1)v+=mu[a[1]]*(Math.min(h[j][0],z)-a[0])
 }
 return v
}
function ref(x,t){
 const dark=45+8*Math.sin(t*13);
 return [dark,3800*(1-.38*(x/8)**2)*(1+.09*Math.sin(x*5)+.07*Math.cos(t*20)+.038*Math.sin(x*43))]
}
function update(){
 if(!stale)return;
 const images=maps.map(c=>c.getContext('2d').createImageData(N,N));
 for(let j=0;j<N;j++){
  const t=(j+.5)/N,c=cross(t);
  for(let k=0;k<N;k++){
   const x=L*((k+.5)/N-.5),p=loss(segments(c,x)),[d,a]=ref(x,t),signal=d+a*Math.exp(-p);
   const v=-Math.log((signal-d)/a);
   const pos=4*(k+j*N);
   pixel(images[0].data,pos,Math.sqrt(signal/4900));
   const b=clamp(v/2.3,0,1);
   const data=images[1].data;
   data[pos]=10+240*b;data[pos+1]=24+225*b;data[pos+2]=36+213*b;data[pos+3]=255
  }
 }
 images.forEach((v,i)=>maps[i].getContext('2d').putImageData(v,0,0));stale=false
}
const X=x=>mid+x*scale,Z=z=>114+z*13.4;
function geometry(g,t,time){
 const c=cross(t);
 for(const a of c){
  g.beginPath();g.ellipse(X(a.x),Z(a.z),scale*a.a,13.4*a.b,0,0,PI*2);
  g.fillStyle=fill[a.m];g.fill();g.strokeStyle=a.m?white:ice;g.lineWidth=1.25;g.stroke()
 }
 function beam(x,on){
  const hits=segments(c,x),xp=X(x),tr=z=>Math.exp(-loss(hits,z)),col=on?orange:sea;
  const grad=g.createLinearGradient(0,Z(-6.5),0,Z(6.5));
  for(let j=0;j<=32;j++)grad.addColorStop(j/32,col+Math.round(255*(.09+.91*tr(j*13/32-6.5))).toString(16).padStart(2,'0'));
  if(on)line(g,[xp,Z(-6.5)],[xp,Z(6.5)],white,4);
  line(g,[xp,Z(-6.5)],[xp,Z(6.5)],grad,on?2.8:1.3);
  for(let j=0;j<3;j++){
   const z=-6.5+13*((time*.51+j/3+x*.7+12)%1);
   g.globalAlpha=tr(z);circle(g,xp,Z(z),on?2.6:1.7,on?orange:'#36d5d5');g.globalAlpha=1
  }
 }
 for(let i=-12;i<=12;i++)if(Math.abs(i*.62-pick)>.21)beam(.62*i,false);
 beam(pick,true);
 line(g,[X(-8),23],[X(8),23],ink,5);
 for(let j=-35;j<=35;j++)line(g,[X(j*8/35),203],[X(j*8/35),211],sea,2.8);
 circle(g,X(pick),207,5,orange,white,1.3);
 label(g,mid,9,'Rayons X',ink,13);
 for(let i=0;i<3;i++){const x=[43,163,236][i];circle(g,x,238,5.7,fill[i],ice,1);label(g,x+11,238,materials[i],ink,13,'left')}
 for(let a of [c[1],c[3]]){let x=X(a.x),y=Z(a.z);arrow(g,x,y,x-9,y,ink,1.2,4);arrow(g,x,y,x+9,y,ink,1.2,4)}
}
function depth(g,t){
 const hits=segments(cross(t),pick),x=z=>181+z*21,y=v=>197-v*143;
 for(let i=1;i<hits.length;i++){
  const [z,m]=hits[i-1];if(m<0)continue;
  g.fillStyle=fill[m];g.globalAlpha=.6;g.fillRect(x(z),39,x(hits[i][0])-x(z),158);g.globalAlpha=1
 }
 for(let j=0;j<=4;j++){
  const Y=y(j/4);line(g,[55,Y],[307,Y],j?white:rule,1);
  label(g,47,Y,j*25+'',soft,12,'right')
 }
 const points=Array.from({length:241},(_,j)=>[55+252*j/240,y(Math.exp(-loss(hits,j/20-6)))]);
 path(g,points,orange,2.5);
 circle(g,...points.at(-1),4.6,orange,white,1.5);
 label(g,55,18,'Intensité relative (%)',ink,14,'left',true);
 label(g,307,18,fmt(Math.exp(-loss(hits))*100)+' %',rust,15,'right',true);
 for(let j=0;j<=12;j+=3)label(g,55+21*j,212,String(j),soft,12);
 label(g,181,240,'Trajet du rayon (cm)',soft,14)
}
function detector(g,t){
 const p=loss(segments(cross(t),pick)),T=Math.exp(-p),[d,a]=ref(pick,t);
 for(let i=0;i<3;i++){
  const y=43+i*47,w=255;
  const v=[d,d+a,d+a*T][i];
  label(g,47,y,['D','Y₀','Y'][i],ink,15,'right',true);
  g.fillStyle='#eff4f5';g.fillRect(60,y-8,w,16);
  g.fillStyle=[ink,sea,orange][i];g.fillRect(60,y-8,w*v/4900,16);
  label(g,60,y-21,['Fond','À vide','Avec objet'][i],soft,13,'left');
  label(g,315,y-21,fmt(v,0),ink,13,'right',true)
 }
 label(g,73,202,'T  =',ink,18);
 label(g,147,189,'Y − D',rust,16,'center',true);label(g,147,218,'Y₀ − D',sea,16,'center',true);
 line(g,[108,203],[186,203],ink,1.4);label(g,206,202,'=',ink,19);
 label(g,260,202,fmt(100*T)+' %',rust,18,'center',true)
}
const left=72,top=10,size=216;
function image(g,t,j){
 update();
 const h=t*size;
 g.fillStyle='#edf4f5';g.fillRect(left,top,size,size);
 if(t>0)g.drawImage(maps[j],0,0,N,t*N,left,top,size,h);
 const x=left+size*(.5+pick/L),y=top+h;
 line(g,[left-6,y],[left+size+6,y],orange,1.6);
 line(g,[x,top],[x,y],'#ffffffbf',1,[3,3]);circle(g,x,y,4.6,orange,white,1.5);
 for(let i=0;i<=4;i++){
  const y=top+size*i/4;label(g,left-10,y,fmt(4*i,0),soft,12,'right')
 }
 const v=loss(segments(cross(t),pick)),[d,a]=ref(pick,t);
 label(g,180,244,j?'p = '+fmt(v,2):'Y = '+fmt(d+a*Math.exp(-v),0),rust,15,'center',true)
}
function profiles(g,t){
 const c=cross(t);
 for(let i=0;i<2;i++){
  const y=i?224:96,h=63;
  label(g,39,y-h-15,i?'p = −ln T':'Transmission T',i?sea:ink,14,'left',true);
  const points=Array.from({length:241},(_,k)=>{
   const p=loss(segments(c,(k/240-.5)*L));return [39+282*k/240,y-(i?p/2.3:Math.exp(-p))*h]
  });
  line(g,[39,y],[321,y],rule);
  path(g,[[39,y],...points,[321,y]],null,0,i?'#c5ede5':'#ffdfd2');
  path(g,points,i?sea:orange,2);
  const x=39+282*(pick/L+.5),p=loss(segments(c,pick)),v=i?p:Math.exp(-p);
  line(g,[x,y-h],[x,y],orange,1,[2,3]);circle(g,x,y-(i?v/2.3:v)*h,4.4,orange,white,1.5);
  label(g,321,y-h-15,fmt(v,3),rust,14,'right',true)
 }
 arrow(g,180,104,180,121,ice,1.7,6);
 for(let j=0;j<=4;j++)label(g,39+282*j/4,242,['−8','−4','0','4','8'][j],soft,12);
 label(g,342,242,'cm',soft,12)
}
lab({readOnly:[1,2],
 titles:['Faisceau et tissus','Atténuation','Étalonnage','Signal brut','Passage au logarithme','Radiographie'],
 label:'Ligne',ticks:['0 cm','4','8','12','16 cm'],start:.69,duration:10,animate:[0],
 hints:['Déplacer un os horizontalement ou sélectionner un rayon à travers la coupe.','Suivre la perte d’intensité du rayon orange dans les tissus.','Comparer les deux signaux après retrait du fond électronique.','Choisir une ligne et un rayon dans le signal non corrigé.','Déplacer le point orange pour comparer transmission et atténuation cumulée.','Cliquer sur un pixel pour retrouver son trajet dans la coupe.'],
 draw(i,g,t,time){if(i===0)geometry(g,t,time);if(i===1)depth(g,t);if(i===2)detector(g,t);if(i===3||i===5)image(g,t,+(i===5));if(i===4)profiles(g,t)},
 pointer(i,x,y,kind,t){
  if(kind==='up'){drag=null;return}
  if(i===0){
   const u=(x-mid)/scale;
   if(kind==='down'){
    const c=cross(t);
    for(let k=0;k<2;k++){
     const a=c[1+k*2];if(Math.hypot((u-a.x)/a.a,(y-Z(a.z))/(13.4*a.b))<1)drag={k,x,old:offset[k]}
    }
   }
   if(drag){offset[drag.k]=clamp(drag.old+(x-drag.x)/scale,-.45,.45);stale=true}
   else pick=clamp(u,-8,8)
  }
  if(i===3||i===5){pick=L*(clamp((x-left)/size,0,1)-.5);return clamp((y-top)/size,0,1)}
  if(i===4)pick=L*(clamp((x-39)/282,0,1)-.5)
 }
});
})();
