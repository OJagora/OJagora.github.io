'use strict';
const stage=$('stage'),query=new URLSearchParams(location.search);
const slug=query.get('m'),idx=entries.findIndex(e=>e[0]===slug);
const namesEN=['Radiography','CT scan','MRI','Ultrasound and Doppler','Scintigraphy and SPECT','PET','OCT','Optical microscopy'];
const subtitles=[
 ['Que traverse un rayon X ?','What does an X-ray pass through?'],
 ['Comment isoler une coupe ?','How do we recover a slice?'],
 ['Comment localiser un signal ?','How do we locate a signal?'],
 ['Que raconte un écho ?','What does an echo tell us?'],
 ['Où se fixe le traceur ?','Where does the tracer collect?'],
 ['Où sont nés les deux photons ?','Where did the photon pair originate?'],
 ['Comment distinguer les couches de la rétine ?','How can we distinguish retinal layers?'],
 ['Quand deux points se confondent-ils ?','When do two points merge?']
];
const steps=[['L’examen','The exam'],['Le principe physique','The physics'],['La mesure','The measurement'],['Les calculs','Reconstruction'],['La théorie','Theory']];
const lang=()=>tr('fr','en'),nameAt=i=>tr(entries[i][1],namesEN[i]);
const title=()=>tr('Du signal au pixel','From signal to pixel');
const home=()=>new URL('./',document.baseURI).pathname+'?lang='+lang();
const link=(i,sim=false,n=0)=>home()+'&m='+entries[i][0]+(sim?'&view=sim':n?'&level='+(n+1):'');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let reading=query.get('view')!=='sim',level=clamp(parseInt(query.get('level'),10)||1,1,5)-1;
let displaySimulation=()=>{},refreshGuide=()=>{};
const focusPanel=()=>window.lesson?.[level]?.panel??0;
const script=path=>new Promise((resolve,reject)=>{
 const el=document.createElement('script');el.src=path+'.js?v=lecture2';el.onload=resolve;el.onerror=reject;document.body.appendChild(el)
});
function attr(id,text){$(id).title=text;$(id).setAttribute('aria-label',text)}
function locale(){
 document.documentElement.lang=lang();
 document.title=(idx<0?'':nameAt(idx)+' · ')+title();
 attr('locale',tr('Switch to English','Passer en français'));
 attr('index',tr('Toutes les modalités','All modalities'));
 attr('closeSources',tr('Fermer','Close'));
 attr('dismiss',tr('Fermer','Close'));
 attr('about',tr('Manipulations et modèle','Controls and model'));
 $('index').href=home();$('galleryLabel').textContent=title();
 $('current').textContent=idx<0?tr('Imagerie médicale','Medical imaging'):nameAt(idx);
 $('modes').setAttribute('aria-label',tr('Affichage','View'));
 $('levels').setAttribute('aria-label',tr('Les cinq niveaux','Five levels'));
 $('sheet').textContent=tr('Fiche guidée','Guided tour');$('live').textContent=tr('Simulation libre','Free simulation');
}
// Reference titles stay in their original language. The short reading notes
// describe the part of the guide each reference supports.
const chapter=(title,id,fr,en)=>['Medical Imaging Systems · '+title,'https://www.ncbi.nlm.nih.gov/books/NBK'+id+'/',fr,en];
const emission=chapter('Emission Tomography',546150,'Détection des photons et reconstruction de l’activité','Photon detection and activity reconstruction');
const references={
 radiographie:[
  chapter('X-ray Imaging',546155,'Production des rayons X, atténuation et détection','X-ray production, attenuation and detection'),
  ['NIST · X-Ray Mass Attenuation Coefficients','https://physics.nist.gov/PhysRefData/XrayMassCoef/ComTab/bone.html','Atténuation massique de l’os cortical selon l’énergie','Mass attenuation of cortical bone at different energies']
 ],
 scanner:[
  chapter('Computed Tomography',546157,'Géométrie du scanner, projections et sinogramme','CT geometry, projections and sinograms'),
  ['Kak & Slaney · Principles of Computerized Tomographic Imaging','https://www.slaney.org/pct/pct-toc.html','Chapitre 3 · Filtre rampe et rétroprojection filtrée','Chapter 3 · Ramp filter and filtered backprojection']
 ],
 irm:[
  chapter('Magnetic Resonance Imaging',546152,'Résonance, relaxation, gradients et espace k','Resonance, relaxation, gradients and k-space'),
  ['T1 relaxation: Chemo-physical fundamentals of magnetic resonance imaging and clinical applications','https://pmc.ncbi.nlm.nih.gov/articles/PMC11315875/','Origine du contraste et signaux de l’eau et de la graisse','Contrast formation and water and fat signals']
 ],
 echographie:[
  chapter('Ultrasound',546144,'Propagation, réflexion et formation de l’image','Propagation, reflection and image formation'),
  ['Advances in ultrasonography: image formation and quality assessment','https://pubmed.ncbi.nlm.nih.gov/34669073/','Focalisation des échos et qualité d’image','Echo focusing and image quality'],
  ['Basics for performing a high-quality color Doppler sonography of the vascular access','https://pmc.ncbi.nlm.nih.gov/articles/PMC8607315/','Angle Doppler, fréquence de répétition et repliement','Doppler angle, pulse repetition frequency and aliasing']
 ],
 temp:[
  emission,
  ['EANM practice guideline for quantitative SPECT-CT','https://pubmed.ncbi.nlm.nih.gov/36469107/','Réponse du collimateur et corrections d’atténuation et de diffusion','Collimator response, attenuation and scatter correction']
 ],
 tep:[
  emission,
  ['Recent developments in time-of-flight PET','https://pmc.ncbi.nlm.nih.gov/articles/PMC4754240/','Temps de vol et incertitude sur la position de l’annihilation','Time of flight and uncertainty in annihilation position']
 ],
 oct:[
  ['Seeing is believing: The development of optical coherence tomography','https://pmc.ncbi.nlm.nih.gov/articles/PMC10523475/','Interférométrie et mesure de profondeur','Interferometry and depth measurement'],
  ['On the inverse problem in optical coherence tomography','https://pubmed.ncbi.nlm.nih.gov/36707545/','Reconstruction à partir des franges spectrales','Reconstruction from spectral fringes']
 ],
 microscopie:[
  ['Nikon MicroscopyU · Resolution','https://www.microscopyu.com/microscopy-basics/resolution','Ouverture numérique et critère de Rayleigh','Numerical aperture and the Rayleigh criterion'],
  ['Nikon MicroscopyU · Modulation Transfer Function','https://www.microscopyu.com/microscopy-basics/modulation-transfer-function','Contraste et fréquences spatiales transmises par l’objectif','Contrast and spatial frequencies transmitted by the objective'],
  ['Epi-Fluorescence Microscopy','https://pmc.ncbi.nlm.nih.gov/articles/PMC3483677/','Fluorescence, formation et traitement de l’image','Fluorescence, image formation and processing']
 ]
};
function openSources(){
 const modal=$('bibliography'),list=$('refList');
 $('refTitle').textContent=idx<0?'Sources':'Sources · '+nameAt(idx);
 $('creditNote').textContent=tr('Les schémas et les simulations utilisent des données synthétiques. Les références ci-dessous détaillent les principes physiques et les méthodes de calcul.','The diagrams and simulations use synthetic data. These references describe the underlying physics and calculations.');
 list.replaceChildren();
 entries.forEach(([key],i)=>{
  if(idx>=0&&idx!==i)return;
  if(idx<0){
   const h=document.createElement('h3');h.textContent=nameAt(i);list.append(h)
  }
  for(const [title,url,fr,en] of references[key]){
   const link=document.createElement('a'),caption=document.createElement('span'),cite=document.createElement('cite');
   link.href=url;link.target='_blank';link.rel='noopener noreferrer';
   caption.textContent=tr(fr,en);cite.lang='en';cite.textContent=title;
   link.append(caption,cite);list.append(link)
  }
 });
 modal.showModal();modal.scrollTop=0
}

function gallery(){
 document.body.className='gallery';
 stage.innerHTML='<div class="mast"><h1>'+tr('Du signal <em>au pixel</em>','From signal <em>to pixel</em>')+'</h1></div><div class="atlas"></div>';
 const atlas=document.querySelector('.atlas');
 entries.forEach(([key],i)=>{
  const box=document.createElement('section');
  const label=nameAt(i),action=tr('Fiche','Guide');
  box.innerHTML='<a href="'+link(i)+'"><canvas aria-hidden="true"></canvas><h2>'+label+'</h2><p>'+tr(...subtitles[i])+'</p></a>'+
   '<div><a href="'+link(i)+'" aria-label="'+action+' · '+label+'">'+action+'</a><a href="'+link(i,true)+'" aria-label="Simulation · '+label+'"><svg><use href="#play"/></svg>Simulation</a></div>';
  atlas.append(box)
 });
 if(window.paintAtlas)paintAtlas();else script('atlas')
}
function setupGuide(titles,hints){
 refreshGuide=()=>{
  const [,names,model,...tips]=translations[slug];
  $('model').textContent=tr(models[slug],model);
  $('modalName').textContent=nameAt(idx);
  const dl=document.querySelector('dl');dl.replaceChildren();
  titles.forEach((v,i)=>{
   const dt=document.createElement('dt'),dd=document.createElement('dd');
   dt.textContent=tr(v,names[i]);dd.textContent=tr(hints[i],tips[i]);dl.append(dt,dd)
  })
 };
 refreshGuide();
 $('about').onclick=()=>$('guide').showModal();
 $('dismiss').onclick=()=>$('guide').close();
 $('guide').onclick=e=>{if(e.target===$('guide')){
  const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
 }}
}
function scannerFrame(){
 const frame=document.createElement('iframe');
 const labels=['Scanner','Projection','Sinogramme','Rétroprojection sans filtre','Filtre','Rétroprojection filtrée'];
 const hints=['On peut déplacer les inclusions ou faire tourner la couronne. Pour suivre un rayon, on clique dessus.','Pour voir les profils de dessus, on fait glisser la souris vers le haut ou on double-clique. Sur téléphone, on fait glisser le doigt vers la droite.','On sélectionne une mesure en cliquant dans la carte.','En cliquant sur une pile, on voit la coupe. On peut isoler une feuille en faisant glisser le pointeur sur la pile.','On déplace les points pour régler le gain. Le point sélectionné apparaît en bleu. Un double-clic rétablit la rampe initiale. La flèche montre comment les ondes filtrées s’additionnent.','Comparons cette somme à celle obtenue sans filtre. Le violet marque les contributions négatives.'];
 setupGuide(labels,hints);
 displaySimulation=()=>{
  frame.title=nameAt(idx);
  frame.contentWindow?.setView?.(english,reading?focusPanel():-1,tr(labels,translations.scanner[1]),tr(hints,translations.scanner.slice(3)))
 };
 frame.onload=displaySimulation;frame.src='scanner/?v=lecture2&lang='+lang();$('lab').append(frame)
}
function navigate(){
 const url=link(idx,!reading,level);
 if(location.pathname+location.search!==url)history.replaceState(null,'',url);
 $('sheet').href=link(idx,false,level);$('live').href=link(idx,true);
}
function showPanel(){
 $('gesture').textContent=lesson[level][lang()][5];
 Array.from($('levels').children).forEach((a,i)=>{
  a.setAttribute('aria-current',i===level?'step':'false');
 });
 displaySimulation();
 if(reading&&!reducedMotion.matches)$('lab').animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:245});
 navigate()
}
function place(i,animate=false){
 const el=$('level'+i);
 if(!reading||!el)return;
 const y=i===0?0:window.scrollY+el.getBoundingClientRect().top-parseFloat(getComputedStyle(el).scrollMarginTop);
 window.scrollTo({top:y,behavior:animate&&!reducedMotion.matches&&Math.abs(i-level)===1?'smooth':'instant'})
}
function setMode(read,scroll=true){
 reading=read;document.body.className=read?'reading':'sim';
 $('sheet').setAttribute('aria-current',read?'page':'false');$('live').setAttribute('aria-current',read?'false':'page');
 showPanel();
 if(scroll){if(read)place(level);else window.scrollTo(0,0)}
}
function diagram(page,frTitle,enTitle,frCaption,enCaption){
 const title=tr(frTitle,enTitle),caption=tr(frCaption,enCaption);
 const figure=document.createElement('figure'),button=document.createElement('button');
 const label=document.createElement('figcaption'),img=document.createElement('img');
 const action=tr('Agrandir','Enlarge');
 img.alt=title;img.loading='lazy';img.decoding='async';
 img.src='figures/'+page+([1,37].includes(page)?'':'-'+lang())+'.webp?v=lecture2';
 img.style.aspectRatio=page===1?'2100/1230':[8,17,25,29,35,39,46,52].includes(page)?'2414/1203':page===10?'1935/763':page===11?'1935/774':page===13?'1935/580':page===14?'1935/698':page===31?'1935/731':'2100/714';
 button.type='button';button.title=action;button.setAttribute('aria-label',action+' · '+title);
 button.innerHTML='<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg></span>';
 button.prepend(img);label.textContent=caption;
 button.onclick=()=>openDiagram(img,title,caption);
 figure.className='plate';figure.append(button,label);
 return figure
}
function openDiagram(img,title,caption){
 const box=document.createElement('dialog');box.className='enlarged';box.setAttribute('aria-label',title);
 const area=document.createElement('div'),image=img.cloneNode();image.loading='eager';
 const bar=document.createElement('div'),heading=document.createElement('strong');
 const zoom=document.createElement('button'),close=document.createElement('button');
 close.setAttribute('aria-label',tr('Fermer','Close'));close.innerHTML='<svg><use href="#close"/></svg>';
 heading.textContent=title;
 const desc=document.createElement('p');desc.textContent=caption;
 function size(expand,x=0,y=0){
  area.classList.toggle('zoom',expand);
  zoom.textContent=expand?'−':'+';
  zoom.setAttribute('aria-label',expand?tr('Réduire','Zoom out'):tr('Agrandir','Zoom in'));
  zoom.title=zoom.getAttribute('aria-label');
  area.scrollLeft=x*area.scrollWidth-area.clientWidth/2;
  area.scrollTop=y*area.scrollHeight-area.clientHeight/2
 }
 zoom.onclick=()=>size(!area.classList.contains('zoom'));
 image.onclick=e=>{
  const r=image.getBoundingClientRect();
  const scale=Math.min(r.width/image.naturalWidth,r.height/image.naturalHeight);
  const x=.5+(e.clientX-r.left-r.width/2)/(image.naturalWidth*scale);
  const y=.5+(e.clientY-r.top-r.height/2)/(image.naturalHeight*scale);
  size(!area.classList.contains('zoom'),x,y)
 };
 area.className='plateView';area.tabIndex=0;
 area.append(image);bar.append(heading,zoom,close);box.append(bar,area,desc);
 close.onclick=()=>box.close();
 box.onclick=e=>{if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}};
 box.onclose=()=>box.remove();document.body.append(box);box.showModal();size(false);close.focus()
}
function addExplanation(s,i){
 const extra=window.deeper?.[slug]?.[i]?.[Number(english)];
 const drawings=plates[slug]?.[i+1]||[];
 if(!extra&&!drawings.length)return;
 const el=document.createElement('details'),head=document.createElement('summary');
 head.textContent=tr('Aller plus loin','Explore further');el.append(head);
 const lines=extra?extra.split('\n\n'):[];
 // Pair the two relaxation diagrams with the relevant MRI paragraphs.
 const inline=slug==='irm'&&i===4;
 lines.forEach((line,n)=>{
  const p=document.createElement('p');p.textContent=line;el.append(p);
  if(inline&&(n===1||n===3))el.append(diagram(...drawings[n===1?0:1]))
 });
 if(!inline)drawings.forEach(args=>el.append(diagram(...args)));
 s.append(el)
}
function drawGuide(){
 const list=$('levels'),article=$('text');
 list.replaceChildren();article.replaceChildren();
 lesson.forEach(({panel,...data},i)=>{
  const [q,p1,p2,formula,example]=data[lang()];
  const step=tr(...steps[i]);
  const btn=document.createElement('button');btn.innerHTML='<b></b><span>'+step+'</span>';
  btn.setAttribute('aria-label',(i+1)+' · '+step);btn.onclick=()=>place(i,true);list.append(btn);
  const section=document.createElement('section');section.id='level'+i;
  section.innerHTML='<small>'+tr('Niveau ','Level ')+(i+1)+' / 5 &nbsp; · &nbsp; '+step+'</small><h2></h2><p></p><p></p><div class="formula"></div><p class="example"></p>';
  const items=section.children;
  [q,p1,p2,formula,example].forEach((v,j)=>{items[j+1].textContent=v});
  if(!formula)items[4].remove();
  const act=document.createElement('p');act.className='action';act.textContent=data[lang()][5];section.children[1].after(act);addExplanation(section,i);article.append(section);
 });
 const footer=document.createElement('footer'),next=(idx+1)%entries.length;
 footer.innerHTML='<a href="'+home()+'">'+tr('Toutes les modalités','All modalities')+'</a><a href="'+link(next)+'">'+tr('Suite','Next')+' · '+nameAt(next)+' <svg><use href="#next"/></svg></a>';
 article.append(footer)
}
function track(){
 if(!reading||!window.lesson||idx<0)return;
 const margin=parseFloat(getComputedStyle($('level0')).scrollMarginTop);
 const pos=margin+(innerHeight-margin)*.45;
 let n=0;
 for(let i=1;i<5;i++)if($('level'+i).getBoundingClientRect().top<=pos)n=i;
 if(n!==level){level=n;showPanel()}
}
async function start(){
 locale();
 if(idx<0){gallery();return}
 await Promise.all([script('lessons/'+slug),script('figures'),...(['scanner','irm'].includes(slug)?[script('deeper')]:[])]);
 drawGuide();setMode(reading,false);
 if(slug==='scanner')scannerFrame();else await script(slug);
 for(const id of ['sheet','live'])$(id).onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();if(reading!==(id==='sheet'))setMode(id==='sheet')
 };
 if(level){place(level);document.fonts.ready.then(()=>place(level))}
 document.addEventListener('scroll',track,{passive:true});
 window.addEventListener('resize',track);
}
$('locale').onclick=()=>{
 english=!english;locale();
 if(idx<0){history.replaceState(null,'',home());gallery();return}
 if(!window.lesson)return;
 const opened=[...document.querySelectorAll('#text details')].map(e=>e.open);
 const section=$('level'+level),delta=section.getBoundingClientRect().top;
 drawGuide();document.querySelectorAll('#text details').forEach((e,i)=>e.open=opened[i]);refreshGuide();showPanel();
 if(reading)window.scrollBy(0,($('level'+level).getBoundingClientRect().top-delta));
};
$('sources').onclick=openSources;
$('closeSources').onclick=()=>$('bibliography').close();
$('bibliography').onclick=e=>{
 if(e.target!==e.currentTarget)return;
 const r=e.target.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
};
start().catch(e=>{console.error(e);stage.textContent=tr('Chargement interrompu. Recharger la page.','Loading interrupted. Please reload the page.')});
