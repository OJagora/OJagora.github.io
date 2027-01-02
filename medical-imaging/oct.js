(()=>{
// z = D/2 in optical µm. 512 uniformly spaced samples in k, zero-filled
// to 2048 points. The resulting spacing in z is π/(N dk) = 0.5 µm.
const N=2048,M=512,W=301,H=400,dk=2*PI/N,k0=2*PI/.84;
const vec=n=>new Float64Array(n),re=vec(N),im=vec(N),cs=vec(N),sn=vec(N);
for(let j=0;j<N;j++){cs[j]=Math.cos(j*dk);sn[j]=Math.sin(j*dk)}
function fft(dir){
 for(let i=1,j=0;i<N;i++){
  let b=N>>1;for(;j&b;b>>=1)j^=b;j^=b;
  if(i<j){
   const a=re[i],c=im[i];re[i]=re[j];im[i]=im[j];re[j]=a;im[j]=c
  }
 }
 for(let n=1;n<N;n*=2)for(let j=0;j<n;j++){
  const p=j*N/(2*n),c=cs[p],s=sn[p]*dir;
  for(let i=j;i<N;i+=2*n){
   const r=c*re[i+n]-s*im[i+n],q=s*re[i+n]+c*im[i+n];
   re[i+n]=re[i]-r;im[i+n]=im[i]-q;re[i]+=r;im[i]+=q
  }
 }
}
const power=[.96,.29,.45,.26,.56,.42,1.05],K=j=>k0+dk*(j-M/2);
let seed=138,band=50,selected=0,channel=255,drag='';
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const sq=x=>x*x;
const lines=[],u=vec(H),v=vec(H);
for(let i=0;i<W;i++){
 const x=i/300,pit=Math.exp(-sq((x-.51)/.15)),arch=7*Math.cos(x*5+.2)+2*Math.sin(x*11);
 const a=37+arch+54*pit,b=155+arch+3*Math.sin(x*7);
 const z=[a,a+(b-a)*.16,a+(b-a)*.31,a+(b-a)*.48,b-22,b-13,b].map(y=>Math.round(y*2)/2);
 re.fill(0);im.fill(0);
 // Laterally correlated diffuse scatterers in layers, with an additional
 // attenuated, structured scattering region beneath the last interface.
 let layer=0;
 for(let h=0;h<H;h++){
  const y=h/2;
  while(layer<z.length&&y>=z[layer])layer++;
  let amp=[0,.036,.009,.031,.006,.02,.046,.054][layer];
  if(layer===7){
   amp*=Math.exp(-(y-b)/31);
   if(Math.cos(55*x+.11*y)+Math.sin(.36*y+5*x)+.45*Math.sin(91*x-.25*y)>.78)amp*=.07
  }
  u[h]=.64*u[h]+(rand()+rand()-1);v[h]=.64*v[h]+(rand()+rand()-1);
  re[h]=amp*u[h];im[h]=amp*v[h]
 }
 z.forEach((y,l)=>{
  re[2*y]+=power[l]*Math.cos(k0*2*y);
  im[2*y]+=power[l]*Math.sin(k0*2*y)
 });
 // The real part is the reference–sample cross term up to a common
 // factor. Ignore sample–sample terms (strong reference).
 fft(1);
 const signal=vec(M);
 for(let j=0;j<M;j++)signal[j]=re[(N+j-M/2)%N]+.12*(rand()-.5);
 lines.push({z,signal,profile:vec(H)})
}
const image=document.createElement('canvas');image.width=W;image.height=H;
const ctx=image.getContext('2d'),buf=ctx.createImageData(W,H),source=vec(M);
let cached;
function reconstruct(){
 if(cached===band)return;
 cached=band;
 const width=2*PI*band/1000/sq(.84);
 let norm=0;
 for(let j=0;j<M;j++)norm+=source[j]=Math.exp(-4*Math.LN2*sq((K(j)-k0)/width));
 for(let i=0;i<W;i++){
  const {signal,profile}=lines[i];
  re.fill(0);im.fill(0);
  for(let j=0;j<M;j++)re[(N+j-M/2)%N]=signal[j]*source[j];
  fft(-1);
  for(let h=0;h<H;h++){
   const a=profile[h]=2*Math.hypot(re[h],im[h])/norm;
   pixel(buf.data,4*(h*W+i),1+20*Math.log10(a/1.1+1e-7)/44)
  }
 }
 ctx.putImageData(buf,0,0)
}
const X=39,Y=29;
const depth=i=>lines[i].z[selected];
function ruler(g){
 for(let z=0;z<=200;z+=10){
  line(g,[X-(z%50?3:6),Y+z],[X,Y+z],z%50?ice:soft);
  if(z%50===0)label(g,X-9,Y+z,z+'',soft,13,'right')
 }
}
const fills=['#a4d5c9','#e3f3ec','#75bbae','#d0e7e2','#f9ebc8','#6da3a0','#376575'];
function layers(g,left,top,sx,sy){
 for(let l=0;l<7;l++){
  const pts=lines.map((s,i)=>[left+i*sx,top+s.z[l]*sy]);
  path(g,[...pts,[left+300*sx,top+200*sy],[left,top+200*sy]],null,0,fills[l]);
  path(g,pts,l===selected?orange:sea,l===selected?2.45:1)
 }
}
function optics(g,i,clock){
 const x=175,y=93,z=depth(i),target=160+.29*z;
 g.fillStyle='#f0f8f6';g.fillRect(22,160,306,58);
 layers(g,22,160,1.02,.29);
 const xx=22+1.02*i;
 line(g,[xx,160],[xx,218],orange,1.6);circle(g,xx,target,4.7,white,orange,2);
 // A scanning objective translates the collimated beam to the sample.
 path(g,[[x-7,114],[x+7,114],[xx+2,160],[xx-2,160]],null,0,'#ffa77036');
 line(g,[x,y],[x,114],orange,2);
 line(g,[x,114],[xx,160],orange,1.9);
 g.beginPath();g.ellipse(x,114,24,4,0,0,2*PI);g.fillStyle='#dbf0ee';g.fill();g.strokeStyle=sea;g.lineWidth=1.1;g.stroke();
 label(g,22,17,'Source',ink,14,'left',true);
 label(g,22,38,'840 nm',soft,14,'left');
 g.fillStyle=ink;g.fillRect(24,y-12,31,24);
 line(g,[56,y-10],[56,y+10],sea,3);
 path(g,[[57,y-8],[x,y-8],[x,y+8],[57,y+8]],null,0,'#c7e8df');
 arrow(g,57,y,119,y,sea,1.7);
 line(g,[119,y],[x,y],sea,1.7);
 label(g,305,56,'Miroir',ink,14);
 line(g,[307,y-23],[307,y+23],ink,5);
 for(let j=-20;j<=20;j+=5)line(g,[310,y+j],[317,y+j-4],ice);
 line(g,[x,y-4],[304,y-4],sea,1.8);
 arrow(g,214,y-4,252,y-4,sea,1.8);
 line(g,[304,y+4],[x,y+4],sea,1.8);
 arrow(g,270,y+4,233,y+4,sea,1.8);
 line(g,[x-3,y],[x-3,43],sea,2);
 line(g,[x+3,y],[x+3,43],orange,2);
 arrow(g,x+3,75,x+3,57,orange,1.6);
 line(g,[x-14,y-14],[x+14,y+14],ink,3.8);
 line(g,[x-12,y-15],[x+15,y+12],ice,1.3);
 label(g,151,66,'Séparateur',soft,13,'right');
 label(g,x,14,'Spectromètre',ink,14,'center',true);
 reconstruct();
 for(let j=0;j<M;j++){
  const h=x-54+108*j/M;
  g.fillStyle=paint(.07+source[j]*(.6+.1*lines[i].signal[j]));
  g.fillRect(h,29,.65,12)
 }
 const f=(clock*.46)%1;
 for(let m=0;m<2;m++){
  const q=(f+.5*m)%1;
  circle(g,57+115*q,y,3,sea,white,1);
  circle(g,x+128*(1-Math.abs(2*q-1)),y+(q<.5?-4:4),3,sea,white,1);
  const a=1-Math.abs(2*q-1);
  circle(g,x+(xx-x)*a,114+46*a,3,orange,white,1)
 }
 label(g,22,243,'Bande Δλ',ink,14,'left',true);
 line(g,[103,243],[253,243],rule,4);
 const p=103+(band-10)*3;
 line(g,[103,243],[p,243],sea,3);
 circle(g,p,243,5.6,white,orange,2.4);
 label(g,328,243,band+' nm',rust,14,'right',true)
}
function sample(g,i){
 ruler(g);
 g.fillStyle='#f2f8f7';g.fillRect(X,Y,300,200);
 layers(g,X,Y,1,1);
 for(let j=4;j<298;j+=8){
  const z=lines[j].z;
  for(const l of [0,2,3,5]){
   const h=z[l+1]-z[l],y=Y+z[l]+h/2;
   g.beginPath();g.ellipse(X+j,y,2.55,h*.29,.17*Math.cos(j*.05),0,2*PI);
   g.fillStyle=l===5?'#ffffff65':'#17686246';g.fill()
  }
  g.beginPath();g.ellipse(X+j,Y+z[6]+16+5*Math.sin(j/12),3,7,-.6,0,2*PI);
  g.fillStyle='#81b0b565';g.fill()
 }
 const xx=X+i,zz=Y+depth(i);
 line(g,[xx,Y],[xx,Y+200],'#ffffffbe',4);
 line(g,[xx,Y],[xx,Y+200],orange,1.7);
 for(const z of lines[i].z)circle(g,xx,Y+z,2.9,orange,white,1);
 circle(g,xx,zz,5.5,white,orange,2.6);
 path(g,[[xx-6,Y-3],[xx+6,Y-3],[xx,Y+6]],null,0,orange);
 label(g,X,12,'D/2  (µm)',soft,13,'left');
 label(g,339,12,'Interface '+(selected+1),rust,14,'right',true);
 label(g,X,246,'D/2 = '+fmt(depth(i))+' µm',ink,14,'left',true);
 label(g,339,246,'Aller-retour  '+fmt(2*depth(i),0)+' µm',rust,14,'right',true)
}
const L=22,R=337,pos=j=>L+(R-L)*j/(M-1);
function waves(g,i,clock){
 const angle=2*depth(i)*K(channel),f=Math.cos(angle);
 const phase=Math.atan2(Math.sin(angle),f)*180/PI;
 label(g,L,13,'λ = '+fmt(2000*PI/K(channel))+' nm',ink,14,'left',true);
 label(g,R,13,'Δφ = '+fmt(phase,0)+'°',rust,14,'right',true);
 const wave=(j,r)=>Math.cos(j*PI/50+(r?angle:0)-clock*3);
 for(let r=0;r<3;r++){
  const y=[65,124,193][r],col=[sea,orange,ink][r],pts=[];
  label(g,L,y-(r===2?39:28),['Référence','Interface '+(selected+1),'Somme'][r],col,13,'left',true);
  line(g,[L,y],[R,y],ice);
  for(let j=0;j<=300;j++)pts.push([L+(R-L)*j/300,y-16*(r===2?wave(j,0)+wave(j,1):wave(j,r))]);
  path(g,pts,col,2);
  circle(g,...pts[150],3.7,col,white,1)
 }
 const intensity=(1+f)/2;
 label(g,L,244,'I / I max',ink,14,'left',true);
 line(g,[95,244],[269,244],rule,7);
 if(intensity>.001)line(g,[95,244],[95+174*intensity,244],sea,7);
 label(g,R,244,fmt(intensity*100,0)+' %',ink,14,'right',true)
}
function fringes(g,i){
 const z=depth(i),x=pos(channel);
 const only=[],full=[];
 for(let j=0;j<M;j++){
  only.push([pos(j),69-38*source[j]*Math.cos(2*z*K(j))]);
  full.push([pos(j),177-12*source[j]*lines[i].signal[j]])
 }
 for(const y of [69,177])line(g,[L,y],[R,y],ice);
 for(const sign of [-1,1])path(g,Array.from(source,(s,j)=>[pos(j),69+38*sign*s]),ice,1,null,[3,3]);
 path(g,only,orange,1.45);path(g,full,sea,1.4);
 line(g,[x,26],[x,111],rust,1,[3,3]);
 line(g,[x,132],[x,222],rust,1,[3,3]);
 circle(g,...only[channel],4,orange,white,1.4);
 circle(g,...full[channel],4,orange,white,1.4);
 label(g,L,13,'Interface '+(selected+1),rust,14,'left',true);
 label(g,R,13,'Période  '+fmt(PI/z,3)+' rad/µm',ink,13,'right');
 label(g,L,122,'Signal sans fond',sea,14,'left',true);
 label(g,R,122,'k = '+fmt(K(channel),3),rust,14,'right',true);
 for(let k=6.8;k<=8.01;k+=.3){
  const xx=pos((k-k0)/dk+M/2);
  line(g,[xx,223],[xx,229],ice);
  label(g,xx,244,fmt(k),soft,13)
 }
 label(g,355,244,'rad/µm',soft,12.5,'right')
}
function profile(g,i){
 ruler(g);
 label(g,X,12,'D/2  (µm)',soft,13,'left');
 label(g,339,12,'Module de Fourier',ink,14,'right',true);
 for(let h=0;h<=200;h+=50)line(g,[X,Y+h],[339,Y+h],rule);
 line(g,[X,Y],[X,Y+200],ice);
 const p=lines[i].profile,gain=291/Math.max(1.265,...p),pts=Array.from(p,(a,j)=>[X+gain*a,Y+j/2]);
 path(g,[[X,Y],...pts,[X,Y+200]],null,0,'#d7f0e9');
 path(g,pts,sea,1.7);
 const z=depth(i),[x,y]=pts[z*2];
 line(g,[X,y],[339,y],orange,1.2,[4,4]);
 circle(g,x,y,4.9,white,orange,2.3);
 label(g,X,246,'D/2 = '+fmt(z)+' µm',rust,14,'left',true);
 label(g,339,246,'Résolution  '+fmt(4*Math.LN2*.84*.84*1000/(2*PI*band))+' µm',ink,14,'right',true)
}
function scan(g,i){
 ruler(g);
 label(g,X,12,'D/2  (µm)',soft,13,'left');
 label(g,339,12,(i+1)+' / 301 profils',ink,14,'right',true);
 g.fillStyle=paint(0);g.fillRect(X,Y,300,200);
 g.drawImage(image,0,0,i+1,H,X,Y-.25,(i+1)*300/W,200);
 line(g,[X+i,Y],[X+i,Y+200],orange,1.6);
 circle(g,X+i,Y+depth(i),4.3,null,white,1.5);
 label(g,X,246,'x = '+fmt(i*.01,2)+' mm',rust,14,'left',true);
 label(g,194,246,'−44',soft,13,'right');
 for(let n=0;n<100;n++){g.fillStyle=paint(n/99);g.fillRect(200+n,242,1.2,8)}
 label(g,339,246,'0 dB',soft,13,'right')
}
lab({
 titles:['Interféromètre','Interfaces du tissu','Interférence des champs','Franges spectrales','Profil en profondeur','Coupe OCT'],
 label:'Position x',ticks:['0 mm','1,5 mm','3 mm'],start:.64,duration:12,animate:[0,2],
 hints:[
 'On peut déplacer le faisceau sur le tissu ou régler la largeur spectrale de la source gaussienne à 840 nm. Les trajets sont schématiques.',
 'Choisissons une interface et déplaçons le faisceau. La profondeur optique D/2 est mesurée par rapport au miroir, en micromètres.',
 'Un glissement horizontal permet de changer de longueur d’onde. Les deux champs sont ramenés à la même amplitude pour illustrer leur somme et l’intensité moyenne relative.',
 'Déplaçons le curseur en k. On voit en haut la contribution normalisée de l’interface choisie et en bas toutes les réflexions après retrait du fond, avec une référence dominante.',
 'Cliquons à la profondeur d’une interface. Le profil provient de la transformée de Fourier du signal échantillonné régulièrement en k. La résolution indiquée est optique.',
 'En déplaçant le faisceau de gauche à droite, on assemble les profils. Les amplitudes sont affichées sur une échelle logarithmique de 44 dB.'
 ],
 draw(i,g,t,clock){
  const j=Math.round(300*t);
  if(i>=3)reconstruct();
  [optics,sample,waves,fringes,profile,scan][i](g,j,clock)
 },
 pointer(i,x,y,kind,t){
  if(kind==='up'){drag='';return}
  if(kind==='down')drag=i===0&&y>=226?'band':i===1&&y>=Y?'layer':'';
  if(i===0){
   if(drag==='band')band=clamp(Math.round((x-103)/3)+10,10,60);
   else return clamp((x-22)/306,0,1)
  }
  if(i===2||i===3)channel=clamp(Math.round((M-1)*(x-L)/(R-L)),0,M-1);
  if(i===4||drag==='layer'&&kind==='down'){
   const j=i===4?Math.round(t*300):clamp(Math.round(x-X),0,300);
   const z=lines[j].z;
   selected=z.reduce((r,d,l)=>Math.abs(y-Y-d)<Math.abs(y-Y-z[r])?l:r,0)
  }
  if(i===1||i===5)return clamp((x-X)/300,0,1)
 }
})
})();
