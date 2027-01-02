'use strict';
const $=id=>document.getElementById(id),PI=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
function fmt(x,n=1){return x.toFixed(n).replace('.',',').replace('-','−')}
const ink='#102e40',soft='#486573',sea='#007c73',ice='#9abfbe',orange='#ea5122',rust='#be431c',rule='#d6e5e6',white='#fff';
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
const ramp=[[15,43,65],[16,71,86],[12,106,109],[31,143,131],[92,187,164],[167,224,189],[255,248,184]];
const colors=Array.from({length:1025},(_,i)=>{
 const f=i*6/1024,k=Math.min(5,Math.floor(f));return ramp[k].map((c,j)=>Math.round(c+(f-k)*(ramp[k+1][j]-c)))
});
const bin=v=>Math.round(clamp(v,0,1)*1024),paint=v=>'rgb('+colors[bin(v)].join(',')+')';
function pixel(d,i,v,signed=false){
 const rgb=signed&&v<0?[244,99,44]:colors[bin(v)], f=signed&&v<0?clamp(-v,0,1):1;
 for(let j=0;j<3;j++)d[i+j]=rgb[j]*f+colors[0][j]*(1-f);
 d[i+3]=255;
}
const entries=[
 ['radiographie','Radiographie',4,8],
 ['scanner','Scanner X',9,18],
 ['irm','IRM',19,26],
 ['echographie','Échographie et Doppler',27,32],
 ['temp','Scintigraphie et TEMP',33,36],
 ['tep','TEP',37,40],
 ['oct','OCT',45,48],
 ['microscopie','Microscopie optique',49,52]
];
const models={
 radiographie:'Un faisceau parallèle traverse un objet simulé à une énergie unique. Le modèle calcule le signal direct et corrige le fond et la sensibilité du détecteur. Les photons diffusés sont exclus.',
 scanner:'Chaque rayon traverse des ellipses homogènes. La somme des longueurs pondérées donne la projection. Le filtre rampe agit sur les fréquences spatiales. On empile une vue tous les 5°. Quand le curseur atteint 180°, on affine la reconstruction avec 360 projections espacées de 0,5°.',
 irm:'Dans une coupe simulée à 3 T, le signal varie avec le sinus de l’angle de bascule. Les 128 lignes du plan k sont acquises du centre vers les bords. On remplace les lignes manquantes par des zéros avant la transformée de Fourier inverse. La sensibilité de l’antenne est uniforme. On néglige la relaxation et le bruit.',
 echographie:'La moyenne de 121 signaux reçus montre l’effet des retards pour un diffuseur isolé. L’image en mode B simule séparément une focalisation complète, même quand on réduit la compensation. La seconde expérience montre le Doppler à 3 MHz et le repliement des fréquences.',
 temp:'La caméra tourne par pas de 5° et acquiert 72 vues de deux reins simulés. Les comptages incluent un bruit de Poisson et un fond diffusé uniforme. La reconstruction itérative suppose une résolution indépendante de la profondeur et néglige l’atténuation.',
 tep:'La simulation suit jusqu’à 48 000 paires de photons de 511 keV dans une coupe thoracique. La reconstruction utilise le temps de vol et une correction d’atténuation désactivable. En déplaçant le point le long d’une même droite, on peut vérifier que le produit des deux transmissions reste constant. Le modèle exclut les coïncidences fortuites et diffusées.',
 oct:'La transformée de Fourier de 512 mesures régulièrement espacées en nombre d’onde donne un profil de profondeur optique. La coupe réunit 301 profils. Les trajets sont schématiques. Les deux ondes dessinées ont la même amplitude pour illustrer leur somme, tandis que le calcul des franges suppose une référence dominante.',
 microscopie:'Deux points fluorescents montrent comment l’ouverture de l’objectif modifie la tache de diffraction. La caméra additionne les contributions de la préparation. La longueur d’onde vaut 550 nm et le flux total reste normalisé quand l’ouverture change. La déconvolution atténue le flou, mais une correction trop forte amplifie le bruit de lecture simulé.'
};
// The simulation clock runs from 0 to 1. Native range controls expose the
// physical units and the acquisition steps used by the selected modality.
function acquisitionScale(key){
 const scales={
  radiographie:[0,16,.1,' cm'],irm:[1,128,1,''],echographie:[0,40,.1,' mm'],
  temp:[0,360,5,'°'],tep:[1,48000,1,''],oct:[0,3,.01,' mm'],microscopie:[0,100,1,' %']
 };
 const [min,max,step,suffix]=scales[key];
 function value(t){
  if(key==='tep')return Math.max(1,Math.round(t*max));
  if(key==='temp')return t===1?360:5*Math.floor(72*t+1e-8);
  return min+Math.round(t*(max-min)/step)*step
 }
 return {min,max,step,value,
  position:x=>key==='tep'?x/max:(x-min)/(max-min),
  describe(t){
   const x=value(t);
   if(key==='temp'&&x===360)return tr('Tour complet, dernière vue à 355°','Full turn, last view at 355°');
   if(key==='irm')return tr(x===1?'1 ligne':x+' lignes',x===1?'1 line':x+' lines');
   if(key==='tep')return tr(x===1?'1 paire':x+' paires',x===1?'1 pair':x+' pairs');
   return localLabel(fmt(x,step===.01?2:step===.1?1:0))+suffix
  }
 }
}
const firstMove={
 radiographie:['Déplaçons un os','Move a bone'],
 irm:['Faisons glisser l’arc orange','Drag the orange arc'],
 echographie:['Déplaçons le point orange','Move the orange dot'],
 temp:['Faisons tourner la caméra','Rotate the camera'],
 tep:['Sélectionnons une paire','Pick a photon pair'],
 oct:['Déplaçons le faisceau','Move the beam'],
 microscopie:['Ouvrons le diaphragme','Open the aperture']
};
function lab(config){
 const {titles,hints=[],ticks,draw,pointer,animate=[],duration=12}=config;
 let t=config.start??.6,playing=false,dirty=true,last=0,idle=0,clock=0,raf=0;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const grid=document.createElement('div');grid.id='simulation';$('lab').appendChild(grid);
 const panels=titles.map((title,i)=>{
  const section=document.createElement('section'),h=document.createElement('h2'),c=document.createElement('canvas');
  h.textContent=title;c.setAttribute('role','img');c.setAttribute('aria-label',[title,hints[i]].filter(Boolean).join('. '));
  section.append(h,c);grid.appendChild(section);
  if(hints[i])c.title=hints[i];
  if(pointer&&hints[i]&&!config.readOnly?.includes(i)){
   c.className='interactive';c.tabIndex=0;
   let capture=null, pending=null;
   function act(e,kind){
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*260/r.height;
    const value=pointer(i,x,y,kind,t);
    if(Number.isFinite(value))seek(value);
    syncControls();refresh()
   }
   c.onpointerdown=e=>{
    if(e.button!==0||capture!==null)return;
    capture=e.pointerId;c.setPointerCapture(capture);
    if(e.pointerType==='touch'){pending={clientX:e.clientX,clientY:e.clientY};return}
    pause();act(e,'down')
   };
   c.onpointermove=e=>{
    if(capture!==e.pointerId)return;
    if(pending){
     const x=Math.abs(e.clientX-pending.clientX),y=Math.abs(e.clientY-pending.clientY);
     if(x<6||y>x)return;
     pause();act(pending,'down');pending=null
    }
    act(e,'drag')
   };
   c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{
    if(capture!==e.pointerId)return;
    capture=null;
    if(pending){
     pending=null;
     if(e.type!=='pointerup')return;
     pause();act(e,'down')
    }
    act(e,'up')
   };
   c.onkeydown=e=>{
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
    e.preventDefault();pause();
    const delta=e.key==='ArrowRight'?1:-1;
    if(config.controls?.panel===i){
     const knob=config.controls.items[0];
     knob.set(clamp(knob.get()+delta,0,knob.max));syncControls();refresh()
    }else seek(scale.position(clamp(scale.value(t)+delta*scale.step,scale.min,scale.max)))
   }
  }
  return c
 });
 const transport=document.createElement('div');transport.className='transport';
 transport.innerHTML='<button id="go" aria-label="Lecture"><svg><use href="#play"/></svg></button><label for="time"></label><div class="track"><input type="range" id="time"><div></div></div>';
 $('lab').append(transport);transport.querySelector('label').textContent=config.label;
 const tickRow=transport.querySelector('.track>div');
 tickRow.setAttribute('aria-hidden','true');
 const marks=ticks.map(()=>tickRow.appendChild(document.createElement('span')));
 const slider=$('time'),button=$('go'),scale=acquisitionScale(slug);
 slider.min=scale.min;slider.max=scale.max;slider.step=scale.step;
 const controls=config.controls,group=document.createElement('div');
 const knobs=controls?.items.map(item=>{
  const label=document.createElement('label'),name=document.createElement('span');
  const current=document.createElement('b'),input=document.createElement('input');
  current.setAttribute('aria-hidden','true');
  input.type='range';input.min=0;input.max=item.max;input.step=1;
  input.oninput=()=>{item.set(+input.value);syncControls();refresh()};
  label.append(name,current,input);group.append(label);
  return {item,name,current,input}
 });
 if(controls){group.className=controls.className;$('lab').append(group)}
 function syncControls(){
  if(!knobs||group.hidden)return;
  for(const {item,name,current,input} of knobs){
   const x=item.get(),text=x+item.unit;
   name.textContent=tr(...item.label);current.textContent=text;
   input.value=x;input.style.setProperty('--prog',(100*x/item.max)+'%');
   input.setAttribute('aria-valuetext',text+', '+controls.describe())
  }
 }
 function refresh(){dirty=true;if(!raf)raf=requestAnimationFrame(frame)}
 function seek(value){
  t=clamp(value,0,1);slider.value=scale.value(t);slider.style.setProperty('--prog',(100*scale.position(+slider.value))+'%');
  slider.setAttribute('aria-valuetext',scale.describe(t));refresh()
 }
 function toggle(){if(playing)return pause();if(t>=.9999)seek(0);playing=true;last=performance.now();state();refresh()}
 function state(){button.setAttribute('aria-label',playing?'Pause':tr('Lecture','Play'));button.querySelector('use').setAttribute('href',playing?'#pause':'#play')}
 function pause(){playing=false;state()}
 button.onclick=toggle;
 slider.oninput=()=>{pause();seek(scale.position(+slider.value))};
 document.addEventListener('keydown',e=>{if(!reading&&e.code==='Space'&&!e.repeat&&!e.target.closest('button,input,dialog')&&!$('guide').open){e.preventDefault();toggle()}});
 $('about').addEventListener('click',pause);
 function frame(now){
  raf=0;
  const dt=last?clamp(now-last,0,120):0;last=now;
  clock+=dt/1000;
  if(playing){seek(t+dt/1000/duration);if(t>=1)pause()}
  const pulse=now-idle>=40&&!motion.matches;
  if(dirty||pulse){
   const ratio=Math.min(3,Math.max(1.5,devicePixelRatio||1));
   for(let i=0;i<6;i++){
    if(!dirty&&!animate.includes(i))continue;
    const c=panels[i],r=c.getBoundingClientRect();
    if(!r.width||r.bottom<0||r.top>innerHeight)continue;
    const W=Math.round(r.width*ratio),H=Math.round(W*260/360);
    if(c.width!==W||c.height!==H){c.width=W;c.height=H}
    const g=c.getContext('2d');g.save();g.clearRect(0,0,W,H);g.scale(W/360,H/260);g.lineCap='round';g.lineJoin='round';
    draw(i,g,t,clock);g.restore()
   }
   dirty=false;idle=now
  }
  if(!raf&&(playing||(!motion.matches&&animate.length)))raf=requestAnimationFrame(frame);
 }
 const observer=new IntersectionObserver(refresh);panels.forEach(p=>observer.observe(p));
 new ResizeObserver(refresh).observe(grid);window.addEventListener('resize',refresh);document.fonts.ready.then(refresh);
 displaySimulation=()=>{
  const [param,names,...tips]=translations[slug];
  panels.forEach((canvas,i)=>{
   const name=tr(titles[i],names[i]),hint=tr(hints[i],tips[i+1]);
   canvas.previousElementSibling.textContent=name;
   canvas.title=hint;canvas.setAttribute('aria-label',name+'. '+hint);
   canvas.parentElement.hidden=reading&&i!==focusPanel()
  });
  if(controls){
   const show=reading&&focusPanel()===controls.panel;
   transport.hidden=show;group.hidden=!show;
   panels[controls.panel].tabIndex=show?-1:0;
   if(show){pause();syncControls()}
  }
  marks.forEach((mark,i)=>{mark.textContent=localLabel(ticks[i])});
  slider.setAttribute('aria-valuetext',scale.describe(t));
  grid.firstElementChild.dataset.tip=tr(...firstMove[slug]);
  if(slug==='tep')grid.lastElementChild.dataset.tip=tr('Cliquons sur l’image pour comparer','Click the image to compare');
  const units=tr(config.label,param);
  transport.querySelector('label').textContent=units;
  state();refresh()
 };
 setupGuide(titles,hints);displaySimulation();seek(t);document.fonts.load('bold 14px DM').then(refresh)
}