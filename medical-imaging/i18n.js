'use strict';
let english=new URLSearchParams(location.search).get('lang')==='en';
const tr=(a,b)=>english?b:a;
const glossary={
 'Aller-retour':'Round trip','Retards':'Delays','Élément à':'Element at','Retard':'Delay','Moy.':'Avg.','Enveloppe':'Envelope','Vitesse axiale':'Axial velocity','Vitesse':'Speed','Mesuré':'Measured','Repliement spectral':'Aliasing','Limite':'Limit',
 'lignes':'lines','TF⁻¹':'FT⁻¹','Rayon de Rayleigh':'Rayleigh radius','Chaque point':'Each source','Somme':'Sum','Colonnes éclairées':'Lit columns','Pas du capteur ramené à l’objet':'Pixel pitch at specimen',
 'Miroir':'Mirror','Séparateur':'Beam splitter','Spectromètre':'Spectrometer','Bande':'Width','Référence':'Reference','Période':'Period','Signal sans fond':'Background removed','Module de Fourier':'Fourier magnitude','Résolution':'Resolution','profils':'profiles',
 'Tissu mou':'Soft tissue','Os':'Bone','Moelle':'Marrow','Rayons X':'X-rays','Intensité relative':'Relative intensity','Trajet du rayon':'Path length','Fond':'Dark','À vide':'Open beam','Avec objet':'With object',
 'Capteurs':'Sensors','Plomb':'Lead','Sensibilité':'Sensitivity','retenus':'kept','Énergie':'Energy','Spectre relatif':'Relative spectrum','Pic γ':'γ peak','Diffusion':'Scatter','coups':'counts','détections':'counts','u. a.':'a.u.','vues':'views','itérations':'iterations','itération':'iteration',
 'μ à':'μ at','T vers':'T to','Position de l’annihilation sur AB':'Annihilation position on AB','paires':'pairs','paire':'pair','Atténuation corrigée':'Attenuation corrected','Sans correction':'Uncorrected',
 'Fréquence':'Frequency','Fréq.':'Freq.','Ondes filtrées':'Filtered waves','Ondes':'Waves','Filtrées':'Filtered','Profil filtré':'Filtered profile','Émission':'Source','Détecteur':'Detector'
};
const termRE=new RegExp(Object.keys(glossary).sort((a,b)=>b.length-a.length).map(x=>x.replaceAll('.','\\.')).join('|'),'g');
function localLabel(value){
 if(!english||typeof value!=='string')return value;
 return value.replace(/(\d),(?=\d)/g,'$1.').replace(/(\d+) lignes? récente[s]?/,(_,n)=>n+' recent line'+(n==='1'?'':'s')).replace(termRE,m=>glossary[m]);
}
