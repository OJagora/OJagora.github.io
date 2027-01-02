const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./game-Ci3J-XzN.js","./game-DJ_2vUVS.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const th="modulepreload",nh=function(i,e){return new URL(i,e).href},ul={},ih=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){const s=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),o=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));r=Promise.all(t.map(l=>{if(l=nh(l,n),l in ul)return;ul[l]=!0;const c=l.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(!!n)for(let f=s.length-1;f>=0;f--){const g=s[f];if(g.href===l&&(!c||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":th,c||(h.as="script",h.crossOrigin=""),h.href=l,o&&h.setAttribute("nonce",o),document.head.appendChild(h),c)return new Promise((f,g)=>{h.addEventListener("load",f),h.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}return r.then(()=>e()).catch(s=>{const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=s,window.dispatchEvent(a),!a.defaultPrevented)throw s})},rh=[{mission:"hubble",name:"Red Spider Nebula",title:"The Red Spider Nebula: surfing in Sagittarius - not for the faint-hearted!",ra:271.30578,dec:-19.84238,url:"https://esahubble.org/images/heic0109a/",id:"heic0109a",field:[2.18,1.21,50.14],credit:"ESA & Garrelt Mellema (Leiden University, the Netherlands)"},{mission:"hubble",name:"Arp 188",title:"A 'wallpaper' of distant galaxies is a stunning backdrop for a runaway galaxy",ra:241.54953,dec:55.431,url:"https://esahubble.org/images/heic0206a/",id:"heic0206a",field:[3.61,3.15,144.7],credit:"NASA, Holland Ford (JHU), the ACS Science Team and ESA"},{mission:"hubble",name:"Mice Galaxies",title:"Hubble's newest camera takes a deep look at two merging galaxies",ra:191.54335,dec:30.72744,url:"https://esahubble.org/images/heic0206b/",id:"heic0206b",field:[3.21,2.41,-64.56],credit:"NASA, Holland Ford (JHU), the ACS Science Team and ESA"},{mission:"hubble",name:"Cone Nebula",title:"Hubble's newest camera images ghostly star-forming pillar of gas and dust",ra:100.30159,dec:9.42683,url:"https://esahubble.org/images/heic0206c/",id:"heic0206c",field:[3.43,2.58,-4.18],credit:"NASA, Holland Ford (JHU), the ACS Science Team and ESA"},{mission:"hubble",name:"Hubble Ultra Deep Field",title:"Hubble sees galaxies galore",ra:53.16212,dec:-27.79139,url:"https://esahubble.org/images/heic0406a/",id:"heic0406a",field:[3.1,3.1,46.54],credit:"NASA, ESA, and S. Beckwith (STScI) and the HUDF Team"},{mission:"hubble",name:"LHA 120-N 11B",title:"Hubble studies sequences of star formation in neighbouring galaxy",ra:74.21533,dec:-66.40812,url:"https://esahubble.org/images/heic0411a/",id:"heic0411a",field:[2.22,1.14,-155.42],credit:"NASA/ ESA and the Hubble Heritage Team (AURA / STScI /HEIC)"},{mission:"hubble",name:"V838 Mon",title:"Light continues to echo three years after stellar outburst",ra:106.02138,dec:-3.84682,url:"https://esahubble.org/images/heic0503a/",id:"heic0503a",field:[2.84,2.82,.16],credit:"NASA, ESA, and The Hubble Heritage Team (AURA / STScI)"},{mission:"hubble",name:"Whirlpool Galaxy",title:"Out of this whirl: The Whirlpool Galaxy (M51) and companion galaxy",ra:202.46807,dec:47.21317,url:"https://esahubble.org/images/heic0506a/",id:"heic0506a",field:[9.56,6.64,-91.90815],credit:"NASA, ESA, S. Beckwith (STScI), and The Hubble Heritage Team (STScI / AURA)"},{mission:"hubble",name:"Eagle Nebula",title:"The Eagle has risen: stellar spire in the Eagle Nebula",ra:274.81746,dec:-13.75655,url:"https://esahubble.org/images/heic0506b/",id:"heic0506b",field:[3.21,6.5,96.8],credit:"NASA, ESA, and The Hubble Heritage Team (STScI / AURA)"},{mission:"hubble",name:"N66",title:"Young stars sculpt gas with powerful outflows",ra:14.78005,dec:-72.17476,url:"https://esahubble.org/images/heic0514a/",id:"heic0514a",field:[2.69,3.14,-181.1632],credit:"NASA, ESA and A. Nota (ESA / STScI, STScI / AURA)"},{mission:"hubble",name:"Crab Nebula",title:"Most detailed image of the Crab Nebula",ra:83.63553,dec:22.01524,url:"https://esahubble.org/images/heic0515a/",id:"heic0515a",field:[6.41,6.41,0],credit:"NASA, ESA and Allison Loll/Jeff Hester (Arizona State University). Acknowledgement: Davide De Martin (ESA / Hubble)"},{mission:"hubble",name:"Orion Nebula",title:"Hubble's sharpest view of the Orion Nebula",ra:83.79053,dec:-5.41398,url:"https://esahubble.org/images/heic0601a/",id:"heic0601a",field:[30.03,30.03,0],credit:"NASA, ESA, M. Robberto (Space Telescope Science Institute / ESA) and the Hubble Space Telescope Orion Treasury Project Team"},{mission:"hubble",name:"Messier 101",title:"Largest ever galaxy portrait - stunning HD image of Pinwheel Galaxy",ra:210.89462,dec:54.30101,url:"https://esahubble.org/images/heic0602a/",id:"heic0602a",field:[13.2,10.32,-3.54],credit:"Image: European Space Agency & NASA Acknowledgements: Project Investigators for the original Hubble data: K.D. Kuntz (GSFC), F. Bresolin (University of Hawaii), J. Trauger (JPL), J. Mould (NOAO), and Y.-H. Chu (University of Illinois, Urbana) Image processing: Davide De Martin (ESA / Hubble) CFHT image: Canada-France-Hawaii Telescope/J.-C. Cuillandre/Coelum NOAO image: George Jacoby, Bruce Bohannan, Mark Hanna/NOAO/AURA/NSF"},{mission:"hubble",name:"Cigar Galaxy",title:"The magnificent starburst galaxy Messier 82",ra:148.97915,dec:69.68171,url:"https://esahubble.org/images/heic0604a/",id:"heic0604a",field:[7.91,6.17,50.1],credit:"NASA, ESA and the Hubble Heritage Team (STScI / AURA). Acknowledgment: J. Gallagher (University of Wisconsin), M. Mountain (STScI) and P. Puxley (NSF)."},{mission:"hubble",name:"N90",title:"New stars shed light on the past",ra:22.37025,dec:-73.55562,url:"https://esahubble.org/images/heic0702a/",id:"heic0702a",field:[3.13,3.05,90.04],credit:"NASA, ESA and the Hubble Heritage Team (STScI / AURA)- ESA / Hubble Collaboration"},{mission:"hubble",name:"NGC 1672",title:"Stellar nursery in the arms of NGC 1672",ra:71.4325,dec:-59.24595,url:"https://esahubble.org/images/heic0706a/",id:"heic0706a",field:[4.42,3.17,34.04143],credit:"NASA, ESA"},{mission:"hubble",name:"Carina Nebula",title:"Star birth in the extreme",ra:161.12,dec:-59.59652,url:"https://esahubble.org/images/heic0707a/",id:"heic0707a",field:[24.6,11.92,-50.32],credit:"NASA, ESA, N. Smith (University of California, Berkeley), and The Hubble Heritage Team (STScI/AURA)"},{mission:"hubble",name:"NGC 3603",title:"Extreme star cluster bursts into life in new Hubble image",ra:168.78586,dec:-61.26243,url:"https://esahubble.org/images/heic0715a/",id:"heic0715a",field:[3.24,3.26,61.56],credit:"NASA, ESA and the Hubble Heritage (STScI/AURA)-ESA/Hubble Collaboration"},{mission:"hubble",name:"M74",title:"Holiday wishes from the Hubble Space Telescope",ra:24.1657,dec:15.77605,url:"https://esahubble.org/images/heic0719a/",id:"heic0719a",field:[3.34,3.22,23.3],credit:"NASA, ESA, and The Hubble Heritage (STScI/AURA)-ESA/Hubble Collaboration"},{mission:"hubble",name:"Abell 2218",title:"Abell 2218",ra:248.96621,dec:66.21075,url:"https://esahubble.org/images/heic0814a/",id:"heic0814a",field:[3.16,3,-8.8],credit:"NASA, ESA, and Johan Richard (Caltech, USA) Acknowledgement: Davide de Martin & James Long (ESA/Hubble)"},{mission:"hubble",name:"Abell 1703",title:"Abell 1703",ra:198.76528,dec:51.82386,url:"https://esahubble.org/images/heic0814b/",id:"heic0814b",field:[3.19,3.31,-130.18],credit:"NASA, ESA, and Johan Richard (Caltech, USA) Acknowledgement: Davide de Martin & James Long (ESA/Hubble)"},{mission:"hubble",name:"NGC 1275",title:"Magnetic monster NGC 1275",ra:49.95162,dec:41.51139,url:"https://esahubble.org/images/heic0817a/",id:"heic0817a",field:[3.86,2.99,8.5],credit:"NASA, ESA and Andy Fabian (University of Cambridge, UK)"},{mission:"hubble",name:"NGC 7049",title:"Dramatically backlit dust lanes in NGC 7049",ra:319.75069,dec:-48.56199,url:"https://esahubble.org/images/heic0905a/",id:"heic0905a",field:[1.47,1.62,46.18],credit:"NASA, ESA and W. Harris (McMaster University, Ontario, Canada)"},{mission:"hubble",name:"Carina Nebula",title:"WFC3 visible image of the Carina Nebula",ra:160.96181,dec:-59.92284,url:"https://esahubble.org/images/heic0910e/",id:"heic0910e",field:[3.02,1.75,-13.1],credit:"NASA, ESA and the Hubble SM4 ERO Team"},{mission:"hubble",name:"Bug Nebula",title:"Butterfly emerges from stellar demise in planetary nebula NGC 6302",ra:258.43232,dec:-37.10348,url:"https://esahubble.org/images/heic0910h/",id:"heic0910h",field:[2.35,2.74,-128.4],credit:"NASA, ESA and the Hubble SM4 ERO Team"},{mission:"hubble",name:"Hickson Compact Group 92",title:"Galactic wreckage in Stephan's Quintet",ra:338.99628,dec:33.96011,url:"https://esahubble.org/images/heic0910i/",id:"heic0910i",field:[4.02,4.49,-88.27],credit:"NASA, ESA and the Hubble SM4 ERO Team"},{mission:"hubble",name:"NGC 6217",title:"Barred spiral galaxy NGC 6217",ra:248.16325,dec:78.19662,url:"https://esahubble.org/images/heic0910s/",id:"heic0910s",field:[2.2,2.74,-.05],credit:"NASA, ESA and the Hubble SM4 ERO Team"},{mission:"hubble",name:"Carina Nebula",title:"Hubble captures view of “Mystic Mountain”",ra:161.00993,dec:-59.50821,url:"https://esahubble.org/images/heic1007a/",id:"heic1007a",field:[1.39,1.28,165.49],credit:"NASA, ESA, M. Livio and the Hubble 20th Anniversary Team (STScI)"},{mission:"hubble",name:"NGC 2841",title:"Flocculent spiral NGC 2841",ra:140.51364,dec:50.97617,url:"https://esahubble.org/images/heic1104a/",id:"heic1104a",field:[2.58,2.02,84.36],credit:"NASA, ESA and the Hubble Heritage (STScI/AURA)-ESA/Hubble Collaboration Acknowledgment: M. Crockett and S. Kaviraj (Oxford University, UK), R. O'Connell (University of Virginia), B. Whitmore (STScI) and the WFC3 Scientific Oversight Committee."},{mission:"hubble",name:"30 Doradus",title:"Hubble snaps close-up of the Tarantula",ra:84.43453,dec:-69.18671,url:"https://esahubble.org/images/heic1105a/",id:"heic1105a",field:[3.23,3.3,-15.76],credit:"NASA, ESA"},{mission:"hubble",name:"Centaurus A",title:"Spectacular Hubble view of Centaurus A",ra:201.34395,dec:-43.00662,url:"https://esahubble.org/images/heic1110a/",id:"heic1110a",field:[2.66,2.76,-69.1],credit:"NASA, ESA, and the Hubble Heritage (STScI/AURA)-ESA/Hubble Collaboration. Acknowledgment: R. O’Connell (University of Virginia) and the WFC3 Scientific Oversight Committee"},{mission:"hubble",name:"M 106",title:"Hubble view of Messier 106",ra:184.73738,dec:47.31131,url:"https://esahubble.org/images/heic1302a/",id:"heic1302a",field:[6.59,5.15,-34.3875],credit:"NASA, ESA, the Hubble Heritage Team (STScI/AURA), and R. Gendler (for the Hubble Heritage Team). Acknowledgment: J. GaBany"},{mission:"hubble",name:"Messier 77",title:"Hubble image of Messier 77",ra:40.6708,dec:-.01454,url:"https://esahubble.org/images/heic1305a/",id:"heic1305a",field:[2.46,1.94,42.48],credit:"NASA, ESA & A. van der Hoeven"},{mission:"hubble",name:"Horsehead Nebula",title:"New infrared view of the Horsehead Nebula — Hubble’s 23rd anniversary image",ra:85.25413,dec:-2.45331,url:"https://esahubble.org/images/heic1307a/",id:"heic1307a",field:[5.78,6.04,103],credit:"NASA, ESA, and the Hubble Heritage Team (AURA / STScI)"},{mission:"hubble",name:"Ring Nebula",title:"Hubble image of the Ring Nebula (Messier 57)",ra:283.39672,dec:33.02893,url:"https://esahubble.org/images/heic1310a/",id:"heic1310a",field:[2.1,2.1,11.7],credit:"NASA, ESA, and C. Robert O’Dell (Vanderbilt University)."},{mission:"hubble",name:"RS Puppis",title:"Hubble image of variable star RS Puppis",ra:123.26748,dec:-34.57853,url:"https://esahubble.org/images/heic1323a/",id:"heic1323a",field:[3.32,3.26,-90.98],credit:"NASA, ESA, and the Hubble Heritage Team (STScI/AURA)-Hubble/Europe Collaboration Acknowledgment: H. Bond (STScI and Penn State University)"},{mission:"hubble",name:"NGC 2174",title:"New Hubble image of NGC 2174",ra:92.29118,dec:20.45907,url:"https://esahubble.org/images/heic1406a/",id:"heic1406a",field:[3.97,3.97,-145.06],credit:"NASA, ESA, and the Hubble Heritage Team (STScI/AURA)"},{mission:"hubble",name:"Pillars of Creation",title:"New view of the Pillars of Creation — visible",ra:274.71966,dec:-13.83944,url:"https://esahubble.org/images/heic1501a/",id:"heic1501a",field:[4.53,4.72,34.98],credit:"NASA, ESA/Hubble and the Hubble Heritage Team"},{mission:"hubble",name:"Andromeda Galaxy",title:"Sharpest ever view of the Andromeda Galaxy",ra:11.15414,dec:41.59272,url:"https://esahubble.org/images/heic1502a/",id:"heic1502a",field:[57.98,18.54,-123.54748],credit:"NASA, ESA, J. Dalcanton (University of Washington, USA), B. F. Williams (University of Washington, USA), L. C. Johnson (University of Washington, USA), the PHAT team, and R. Gendler."},{mission:"hubble",name:"Arp 284",title:"Hubble image of NGC 7714",ra:354.04806,dec:2.14459,url:"https://esahubble.org/images/heic1503a/",id:"heic1503a",field:[2.72,1.86,14.76935],credit:"ESA, NASA Acknowledgement: A. Gal-Yam (Weizmann Institute of Science)"},{mission:"hubble",name:"Gum 29",title:"Westerlund 2 — Hubble’s 25th anniversary image",ra:156.0271,dec:-57.76345,url:"https://esahubble.org/images/heic1509a/",id:"heic1509a",field:[7.44,5.57,8.78],credit:"NASA, ESA, the Hubble Heritage Team (STScI/AURA), A. Nota (ESA/STScI), and the Westerlund 2 Science Team The original observations of Westerlund 2 were obtained by the science team: Antonella Nota (ESA/STScI), Elena Sabbi (STScI), Eva Grebel and Peter Zeidler (Astronomisches Rechen-Institut Heidelberg), Monica Tosi (INAF, Osservatorio Astronomico di Bologna), Alceste Bonanos (National Observatory of Athens, Astronomical Institute), Carol Christian (STScI/AURA) and Selma de Mink (University of Amsterdam). Follow-up observations were made by the Hubble Heritage team: Zoltan Levay (STScI), Max Mutchler, Jennifer Mack, Lisa Frattare, Shelly Meyett, Mario Livio, Carol Christian (STScI/AURA), and Keith Noll (NASA/GSFC)."},{mission:"hubble",name:"ESO 381-12",title:"Hubble image of ESO 381-12",ra:191.01922,dec:-34.19958,url:"https://esahubble.org/images/heic1516a/",id:"heic1516a",field:[3.28,3.21,-129],credit:"NASA, ESA, P. Goudfrooij (STScI)"},{mission:"hubble",name:"M2-9",title:"The Twin Jet Nebula",ra:256.4081,dec:-10.14238,url:"https://esahubble.org/images/heic1518a/",id:"heic1518a",field:[.82,.69,92.9],credit:"ESA/Hubble & NASA Acknowledgement: Judy Schmidt"},{mission:"hubble",name:"Cygnus Loop",title:"Revisiting the Veil Nebula",ra:311.42759,dec:30.96498,url:"https://esahubble.org/images/heic1520a/",id:"heic1520a",field:[7.11,4.74,137.66],credit:"NASA, ESA, Hubble Heritage Team"},{mission:"hubble",name:"Bubble Nebula",title:"The Bubble Nebula",ra:350.17539,dec:61.19122,url:"https://esahubble.org/images/heic1608a/",id:"heic1608a",field:[5.19,4.93,33.58],credit:"NASA, ESA, Hubble Heritage Team"},{mission:"hubble",name:"ngc 1510",title:"NGC 1512 and NGC 1510",ra:60.93697,dec:-43.37049,url:"https://esahubble.org/images/heic1712a/",id:"heic1712a",field:[7.54,2.76,37.46],credit:"ESA/Hubble, NASA"},{mission:"hubble",name:"NGC 1052-DF2",title:"A ghostly galaxy lacking dark matter",ra:40.4443,dec:-8.40247,url:"https://esahubble.org/images/heic1806a/",id:"heic1806a",field:[2.5,1.67,-21.48],credit:"NASA, ESA, and P. van Dokkum (Yale University)"},{mission:"hubble",name:"Lagoon Nebula",title:"Hubble's 28th birthday picture: The Lagoon Nebula",ra:270.91427,dec:-24.38049,url:"https://esahubble.org/images/heic1808a/",id:"heic1808a",field:[3.19,4.02,-45.12],credit:"NASA, ESA, STScI"},{mission:"hubble",name:"NGC 3256",title:"Peculiar galaxy NGC 3256",ra:156.97011,dec:-43.90319,url:"https://esahubble.org/images/heic1811a/",id:"heic1811a",field:[3.29,3.31,95.2],credit:"ESA/Hubble, NASA"},{mission:"hubble",name:"Hen 2-104",title:"The Crab of the Southern Sky",ra:212.9676,dec:-51.44137,url:"https://esahubble.org/images/heic1907a/",id:"heic1907a",field:[1.39,1.62,16.32],credit:"NASA, ESA, and STScI"},{mission:"hubble",name:"NGC 2014",title:"Tapestry of Blazing Starbirth",ra:83.09729,dec:-67.70117,url:"https://esahubble.org/images/heic2007a/",id:"heic2007a",field:[11.37,7.81,23.98],credit:"NASA, ESA, and STScI"},{mission:"hubble",name:"NGC 2525",title:"Galaxy NGC 2525",ra:121.40729,dec:-11.42659,url:"https://esahubble.org/images/heic2018b/",id:"heic2018b",field:[2.42,2.59,-117.24],credit:"ESA/Hubble & NASA, A. Riess and the SH0ES team Acknowledgment: Mahdi Zamani"},{mission:"hubble",name:"AG Carinae",title:"Hubble Celebrates its 31st anniversary with a magnificent view of AG Carinae",ra:164.04816,dec:-60.45356,url:"https://esahubble.org/images/heic2105a/",id:"heic2105a",field:[2.44,1.5,49.90436],credit:"NASA, ESA and STScI"},{mission:"hubble",name:"Carina Nebula",title:"Light and shadow in the Carina Nebula",ra:161.18008,dec:-59.64905,url:"https://esahubble.org/images/opo0006a/",id:"opo0006a",field:[3.95,2.53,182.5],credit:"NASA / ESA, The Hubble Heritage Team (AURA / STScI)"},{mission:"hubble",name:"NGC 1999",title:"A reflection nebula in Orion",ra:84.10389,dec:-6.71529,url:"https://esahubble.org/images/opo0010a/",id:"opo0010a",field:[1.24,1.26,-24.62],credit:"NASA / ESA and the Hubble Heritage Team (STScI)"},{mission:"hubble",name:"IC 418",title:"The Spirograph Nebula",ra:81.86775,dec:-12.69729,url:"https://esahubble.org/images/opo0028a/",id:"opo0028a",field:[.35,.38,42.8],credit:"NASA / ESA and The Hubble Heritage Team (STScI / AURA)"},{mission:"hubble",name:"ESO 510-G13",title:"Galaxy playing twister",ra:208.7673,dec:-26.78112,url:"https://esahubble.org/images/opo0123a/",id:"opo0123a",field:[2.38,1.22,-34.32],credit:"NASA / ESA and The Hubble Heritage Team (STScI / AURA)"},{mission:"hubble",name:"Sombrero Galaxy",title:"Hubble mosaic of the majestic Sombrero Galaxy",ra:189.99703,dec:-11.62275,url:"https://esahubble.org/images/opo0328a/",id:"opo0328a",field:[9.57,5.36,-5.02],credit:"NASA / ESA and The Hubble Heritage Team (STScI / AURA)"},{mission:"hubble",name:"NGC 1300",title:"A poster-size image of the beautiful barred spiral galaxy NGC 1300",ra:49.91925,dec:-19.41205,url:"https://esahubble.org/images/opo0501a/",id:"opo0501a",field:[5.54,3.16,-29.9],credit:"NASA, ESA, and The Hubble Heritage Team (STScI / AURA)"},{mission:"hubble",name:"Fornax A",title:"Hubble spies cosmic dust bunnies",ra:50.6739,dec:-37.20828,url:"https://esahubble.org/images/opo0511a/",id:"opo0511a",field:[2.69,2.73,-98.6],credit:"NASA, ESA, and The Hubble Heritage Team (STScI / AURA)"},{mission:"hubble",name:"NGC 5866",title:"ACS image of NGC 5866",ra:226.62642,dec:55.76019,url:"https://esahubble.org/images/opo0624a/",id:"opo0624a",field:[2.66,3.13,79.94],credit:"NASA, ESA, and The Hubble Heritage Team (STScI / AURA)"},{mission:"hubble",name:"M81",title:"Spiral galaxy M81",ra:148.94005,dec:69.01263,url:"https://esahubble.org/images/opo1438b/",id:"opo1438b",field:[8.8,6.02,.56],credit:"NASA, ESA, A. Zezas (CfA), and A. Filippenko (UC Berkeley) Acknowledgment: Hubble Heritage Team (STScI/AURA) & O. Fox (University of California, Berkeley)"},{mission:"hubble",name:"IC 2163",title:"A grazing encounter between two spiral galaxies",ra:94.10457,dec:-21.37628,url:"https://esahubble.org/images/opo9941a/",id:"opo9941a",field:[4.82,2.47,-191.25],credit:"NASA / ESA and The Hubble Heritage Team (STScI)"},{mission:"hubble",name:"Antennae",title:"Antennae Galaxies reloaded",ra:180.47424,dec:-18.87538,url:"https://esahubble.org/images/potw1345a/",id:"potw1345a",field:[2.8,2.78,-.04],credit:"ESA/Hubble & NASA"},{mission:"hubble",name:"Large Magellanic Cloud",title:"Turquoise-tinted plumes in the Large Magellanic Cloud",ra:84.53895,dec:-69.03036,url:"https://esahubble.org/images/potw1441a/",id:"potw1441a",field:[2.46,1.98,-58.04],credit:"ESA/Hubble & NASA Acknowledgement: Josh Barrington"},{mission:"hubble",name:"M 94",title:"Starburst galaxy Messier 94",ra:192.71884,dec:41.12221,url:"https://esahubble.org/images/potw1542a/",id:"potw1542a",field:[1.67,1.64,-75.06],credit:"ESA/Hubble & NASA"},{mission:"hubble",name:"Messier 79",title:"A snowstorm of stars",ra:81.04519,dec:-24.52355,url:"https://esahubble.org/images/potw1751a/",id:"potw1751a",field:[2.51,1.67,.12],credit:"NASA and ESA Acknowledgement: S. Djorgovski (Caltech) and F. Ferraro (University of Bologna)"},{mission:"hubble",name:"NGC 3201",title:"Standout stars",ra:154.40405,dec:-46.41086,url:"https://esahubble.org/images/potw1804a/",id:"potw1804a",field:[2.51,2.59,20.4],credit:"ESA/Hubble & NASA"},{mission:"hubble",name:"NGC 7331",title:"Twins with differences",ra:339.27223,dec:34.40873,url:"https://esahubble.org/images/potw1805a/",id:"potw1805a",field:[2.68,2.01,-56.34],credit:"ESA/Hubble & NASA/D. Milisavljevic (Purdue University)"},{mission:"hubble",name:"NGC 1015",title:"Spirals and supernovae",ra:39.5488,dec:-1.31862,url:"https://esahubble.org/images/potw1811a/",id:"potw1811a",field:[1.97,2.27,-21.98],credit:"ESA/Hubble & NASA, A. Riess (STScl/JHU)"},{mission:"hubble",name:"SDSS J1156+1911",title:"A green cosmic arc",ra:179.02098,dec:19.1931,url:"https://esahubble.org/images/potw1822a/",id:"potw1822a",field:[2.29,2.01,18.2],credit:"ESA/Hubble & NASA Acknowledgement: Judy Schmidt (Geckzilla)"},{mission:"hubble",name:"NGC 1866",title:"Different generations",ra:78.41085,dec:-65.46472,url:"https://esahubble.org/images/potw1847a/",id:"potw1847a",field:[2.69,2.62,140.98],credit:"ESA/Hubble & NASA"},{mission:"hubble",name:"Coma Cluster",title:"Clusters within clusters",ra:194.97491,dec:27.9767,url:"https://esahubble.org/images/potw1849a/",id:"potw1849a",field:[15.24,8.57,.02],credit:"NASA, ESA, J. Mack, and J. Madrid et al."},{mission:"hubble",name:"M 100",title:"25 years of stunning definition",ra:185.72409,dec:15.81758,url:"https://esahubble.org/images/potw1850a/",id:"potw1850a",field:[2.43,2.41,8.08],credit:"NASA, ESA"},{mission:"hubble",name:"NGC 4621",title:"Bucking the trend",ra:190.50902,dec:11.64652,url:"https://esahubble.org/images/potw1921a/",id:"potw1921a",field:[3.13,2.5,-105.82],credit:"ESA/Hubble & NASA, P. Cote"},{mission:"hubble",name:"IC 10",title:"Spiral, elliptical, irregular",ra:5.08137,dec:59.30764,url:"https://esahubble.org/images/potw1924a/",id:"potw1924a",field:[5.1,2.87,-59.66],credit:"NASA, ESA and F. Bauer"},{mission:"hubble",name:"NGC 2022",title:"The Inky Abyss",ra:85.52606,dec:9.08643,url:"https://esahubble.org/images/potw1932a/",id:"potw1932a",field:[.85,.86,103.78],credit:"ESA/Hubble & NASA, R. Wade"},{mission:"hubble",name:"NGC 2371",title:"The Death of a Star",ra:111.39484,dec:29.49079,url:"https://esahubble.org/images/potw1933a/",id:"potw1933a",field:[.84,.87,82.1],credit:"ESA/Hubble & NASA, R. Wade et al."},{mission:"hubble",name:"NGC 3717",title:"A Spiral in Profile",ra:172.88192,dec:-30.30638,url:"https://esahubble.org/images/potw1940a/",id:"potw1940a",field:[2.7,2.5,-134.46],credit:"ESA/Hubble & NASA, D. Rosario"},{mission:"hubble",name:"NGC 2008",title:"Open Arms",ra:83.76627,dec:-50.96638,url:"https://esahubble.org/images/potw2006a/",id:"potw2006a",field:[2.61,1.57,176.98],credit:"ESA/Hubble & NASA, A. Bellini"},{mission:"hubble",name:"NGC 1805",title:"A Pocketful of Stars",ra:75.58717,dec:-66.11623,url:"https://esahubble.org/images/potw2036a/",id:"potw2036a",field:[2.59,2.52,177.7],credit:"ESA/Hubble & NASA, J. Kalirai"},{mission:"hubble",name:"UGCA 193",title:"A Waterfall of Stars",ra:150.64923,dec:-6.01752,url:"https://esahubble.org/images/potw2044a/",id:"potw2044a",field:[3.23,3.31,-1.72],credit:"ESA/Hubble & NASA, R. Tully Acknowledgement: Gagandeep Anand"},{mission:"hubble",name:"NGC 1792",title:"The Stellar Forge",ra:76.30827,dec:-37.98022,url:"https://esahubble.org/images/potw2049a/",id:"potw2049a",field:[2.67,2.51,-208.88],credit:"ESA/Hubble & NASA, J. Lee Acknowledgement: Leo Shatz"},{mission:"hubble",name:"GAL-CLUS-022058s",title:"Rings of Relativity",ra:35.23998,dec:-38.55119,url:"https://esahubble.org/images/potw2050a/",id:"potw2050a",field:[2.34,1.36,-67],credit:"ESA/Hubble & NASA, S. Jha Acknowledgement: L. Shatz"},{mission:"hubble",name:"NGC 4826",title:"Eye in the Sky",ra:194.18145,dec:21.68345,url:"https://esahubble.org/images/potw2108a/",id:"potw2108a",field:[2.66,2.3,-142.9],credit:"ESA/Hubble & NASA, J. Lee and the PHANGS-HST Team Acknowledgement: Judy Schmidt"},{mission:"hubble",name:"AFGL 5180",title:"Through the Clouds",ra:92.22493,dec:21.64214,url:"https://esahubble.org/images/potw2110a/",id:"potw2110a",field:[2.19,1.96,45.54],credit:"ESA/Hubble & NASA, J. C. Tan (Chalmers University & University of Virginia), R. Fedriani (Chalmers University) Acknowledgement: Judy Schmidt"},{mission:"hubble",name:"M 61",title:"Spiral Snapshot",ra:185.48054,dec:4.47415,url:"https://esahubble.org/images/potw2114a/",id:"potw2114a",field:[2.69,2.63,-25.22],credit:"ESA/Hubble & NASA, ESO, J. Lee and the PHANGS-HST Team"},{mission:"hubble",name:"NGC 6984",title:"Cosmic Fireworks",ra:314.48352,dec:-51.87563,url:"https://esahubble.org/images/potw2144a/",id:"potw2144a",field:[1.96,2.05,125.44],credit:"ESA/Hubble & NASA, D. Milisavljevic"},{mission:"webb",name:"Arp 220",title:"Webb captures the spectacular galactic merger Arp 220",ra:233.73857,dec:23.5029,url:"https://esawebb.org/images/arp220a/",id:"arp220a",field:[1.67,1.98,318.48],credit:"NASA, ESA, CSA, K. Pontoppidan (STScI), A. Pagan (STScI)"},{mission:"webb",name:"Carina Nebula",title:"Carina Nebula Jets (NIRCam Narrowband Filters)",ra:159.21304,dec:-58.62022,url:"https://esawebb.org/images/carinanebula3/",id:"carinanebula3",field:[7.29,4.23,-102.98],credit:"NASA, ESA, CSA, and STScI, J. DePasquale (STScI)"},{mission:"webb",name:"CEERS",title:"Cosmic Evolution Early Release Science (CEERS) survey (NIRCam image)",ra:214.91496,dec:52.87162,url:"https://esawebb.org/images/CEERS1/",id:"CEERS1",field:[23.11,7.7,49.66],credit:"NASA, ESA, CSA, S. Finkelstein (UT Austin), M. Bagley (UT Austin), R. Larson (UT Austin), A. Pagan (STScI)"},{mission:"webb",name:"CEERS crop",title:"CEERS crop (NIRCam image)",ra:214.96772,dec:52.85762,url:"https://esawebb.org/images/CEERS11/",id:"CEERS11",field:[4.23,2.05,49.6],credit:"NASA, ESA, CSA, Steve Finkelstein (UT Austin)"},{mission:"webb",name:"Quasar J0100+2802",title:"Quasar J0100+2802 (NIRCam Image)",ra:15.05325,dec:28.04073,url:"https://esawebb.org/images/EIGER1/",id:"EIGER1",field:[6.67,3.29,123.38],credit:"NASA, ESA, CSA, S. Lilly (ETH Zurich), D. Kashino (Nagoya University), J. Matthee (ETH Zurich), C. Eilers (MIT), R. Simcoe (MIT), R. Bordoloi (MIT), R. Mackenzie (ETH Zurich), A. Pagan (STScI)"},{mission:"webb",name:"El Gordo",title:"Webb spotlights gravitational arcs in ‘El Gordo’ galaxy cluster (NIRCam image)",ra:15.73067,dec:-49.26039,url:"https://esawebb.org/images/elgordo1/",id:"elgordo1",field:[2.21,2.21,-5.2],credit:"NASA, ESA, CSA, J. Diego (Instituto de Física de Cantabria), B. Frye (University of Arizona), P. Kamieneski (Arizona State University), T. Carleton (Arizona State University), R. Windhorst (Arizona State University), A. Pagan (STScI), J. Summers (Arizona State University), J. D’Silva (University of Western Australia), A. Koekemoer (STScI), A. Robotham (University of Western Australia)"},{mission:"webb",name:"GOODS-S field",title:"GOODS-S field (NIRCam image)",ra:53.1648,dec:-27.78511,url:"https://esawebb.org/images/JADES2/",id:"JADES2",field:[6.04,4.24,-298.98],credit:"NASA, ESA, CSA, B. Robertson (UC Santa Cruz), B. Johnson (Center for Astrophysics, Harvard & Smithsonian), S. Tacchella (University of Cambridge, M. Rieke (Univ. of Arizona), D. Eisenstein (Center for Astrophysics, Harvard & Smithsonian), A. Pagan (STScI)"},{mission:"webb",name:"JADES-GS-z14-0",title:"Webb finds most distant known galaxy (JADES-GS-z14-0 environment NIRCam image)",ra:53.08988,dec:-27.86456,url:"https://esawebb.org/images/jades5/",id:"jades5",field:[6.19,6.04,-37.96],credit:"NASA, ESA, CSA, J. Olmsted (STScI), S. Carniani (Scuola Normale Superiore), JADES Collaboration"},{mission:"webb",name:"L1527",title:"L1527 (MIRI image)",ra:69.97419,dec:26.05335,url:"https://esawebb.org/images/L1527-1/",id:"L1527-1",field:[2.37,1.89,96.1],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"M 74",title:"Webb Inspects the Heart of the Phantom Galaxy",ra:24.17349,dec:15.78274,url:"https://esawebb.org/images/potm2208a/",id:"potm2208a",field:[3.66,2.09,110.08],credit:"ESA/Webb, NASA & CSA, J. Lee and the PHANGS-JWST Team. Acknowledgement: J. Schmidt"},{mission:"webb",name:"Webb Reveals Complex Galactic Structures",title:"Webb Reveals Complex Galactic Structures",ra:353.61424,dec:-36.09986,url:"https://esawebb.org/images/potm2209a/",id:"potm2209a",field:[2.55,2.12,91.74],credit:"ESA/Webb, NASA & CSA, J. Lee and the PHANGS-JWST and PHANGS-HST Teams"},{mission:"webb",name:"IC 1623",title:"Webb Explores a Pair of Merging Galaxies",ra:16.94659,dec:-17.50547,url:"https://esawebb.org/images/potm2210a/",id:"potm2210a",field:[1.86,1.78,98.1],credit:"ESA/Webb, NASA & CSA, L. Armus & A. Evans Acknowledgement: R. Colombari"},{mission:"webb",name:"II ZW 96",title:"Galactic Get-Together",ra:314.35097,dec:17.12831,url:"https://esawebb.org/images/potm2211a/",id:"potm2211a",field:[1.83,1.31,-106.36],credit:"ESA/Webb, NASA & CSA, L. Armus, A. Evans"},{mission:"webb",name:"NGC 7469",title:"A Wreath of Star Formation in NGC 7469",ra:345.81304,dec:8.87471,url:"https://esawebb.org/images/potm2212a/",id:"potm2212a",field:[2.15,2.14,117.92],credit:"ESA/Webb, NASA & CSA, L. Armus, A. S. Evans"},{mission:"webb",name:"LEDA 2046648",title:"A Spiral Amongst Thousands",ra:254.63715,dec:34.27588,url:"https://esawebb.org/images/potm2301a/",id:"potm2301a",field:[2.17,1.46,72.44],credit:"ESA/Webb, NASA & CSA, A. Martel"},{mission:"webb",name:"RX J2129.6+0005",title:"Seeing Triple",ra:322.40796,dec:.09204,url:"https://esawebb.org/images/potm2302a/",id:"potm2302a",field:[2.25,1.8,-173.18],credit:"ESA/Webb, NASA & CSA, P. Kelly"},{mission:"webb",name:"Cosmic Seahorse",title:"Cosmic seahorse",ra:186.70369,dec:21.83312,url:"https://esawebb.org/images/potm2303a/",id:"potm2303a",field:[2.31,1.44,154.16],credit:"ESA/Webb, NASA & CSA, J. Rigby"},{mission:"webb",name:"NGC 5068",title:"Webb peers behind bars",ra:199.71019,dec:-21.03383,url:"https://esawebb.org/images/potm2305a/",id:"potm2305a",field:[3.7,2.15,-37.5],credit:"ESA/Webb, NASA & CSA, J. Lee and the PHANGS-JWST Team"},{mission:"webb",name:"NGC 3256",title:"Clash of the Titans",ra:156.96567,dec:-43.90291,url:"https://esawebb.org/images/potm2306a/",id:"potm2306a",field:[2.2,1.84,52.96],credit:"ESA/Webb, NASA & CSA, L. Armus, A. Evans"},{mission:"webb",name:"NGC 6822",title:"The life and times of dust",ra:296.24266,dec:-14.80097,url:"https://esawebb.org/images/potm2307a/",id:"potm2307a",field:[5.41,1.8,-92.56],credit:"ESA/Webb, NASA & CSA, M. Meixner"},{mission:"webb",name:"A FEAST for the eyes",title:"A FEAST for the eyes",ra:202.4659,dec:47.19886,url:"https://esawebb.org/images/potm2308a/",id:"potm2308a",field:[5.41,1.83,44.32],credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team"},{mission:"webb",name:"NIRCam’s view of NGC 6822",title:"NIRCam’s view of NGC 6822",ra:296.23428,dec:-14.79782,url:"https://esawebb.org/images/potm2309a/",id:"potm2309a",field:[5.84,4.19,-92.56],credit:"ESA/Webb, NASA & CSA, M. Meixner"},{mission:"webb",name:"M83",title:"No tricks, just treats",ra:204.25695,dec:-29.8681,url:"https://esawebb.org/images/potm2310a/",id:"potm2310a",field:[5.89,1.87,-315.02],credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team"},{mission:"webb",name:"HH 797",title:"A prominent protostar in Perseus",ra:55.97715,dec:32.05572,url:"https://esawebb.org/images/potm2311a/",id:"potm2311a",field:[2.42,2.34,104.72],credit:"ESA/Webb, NASA & CSA, T. Ray (Dublin Institute for Advanced Studies)"},{mission:"webb",name:"Galactic gathering",title:"Galactic gathering",ra:186.71765,dec:21.87299,url:"https://esawebb.org/images/potm2312a/",id:"potm2312a",field:[1.2,1.47,64.08],credit:"ESA/Webb, NASA & CSA, J. Rigby and the JWST TEMPLATES team"},{mission:"webb",name:"LMC N79",title:"A massive cluster is born",ra:72.99007,dec:-69.39473,url:"https://esawebb.org/images/potm2401a/",id:"potm2401a",field:[2.07,2.44,75.24],credit:"ESA/Webb, NASA & CSA, O. Nayak, M. Meixner"},{mission:"webb",name:"NGC 1559",title:"A galactic treasury",ra:64.3991,dec:-62.78484,url:"https://esawebb.org/images/potm2402a/",id:"potm2402a",field:[2.22,2.25,74.66],credit:"ESA/Webb, NASA & CSA, A. Leroy, J. Lee and the PHANGS Team"},{mission:"webb",name:"I Zw 18",title:"A duo of starbursts in I Zwicky 18",ra:143.5098,dec:55.24095,url:"https://esawebb.org/images/potm2403a/",id:"potm2403a",field:[1.03,.72,-113.52],credit:"ESA/Webb, NASA, CSA, A. Hirschauer, M. Meixner et al."},{mission:"webb",name:"NGC 6440",title:"Star-studded cluster",ra:267.2177,dec:-20.35949,url:"https://esawebb.org/images/potm2404a/",id:"potm2404a",field:[1.84,1.18,-92.44],credit:"ESA/Webb, NASA & CSA, P. Freire Acknowledgement: M. Cadelano and C. Pallanca"},{mission:"webb",name:"NGC 4449",title:"Fireworks of stellar starbursts",ra:187.04525,dec:44.0958,url:"https://esawebb.org/images/potm2405a/",id:"potm2405a",field:[3.5,2.06,-137],credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team"},{mission:"webb",name:"NGC 4449",title:"NGC 4449 (NIRCam)",ra:187.04458,dec:44.09419,url:"https://esawebb.org/images/potm2405b/",id:"potm2405b",field:[5.67,2.52,-131.96],credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team"},{mission:"webb",name:"QSO J1131-1231",title:"Jewelled ring",ra:172.96426,dec:-12.53306,url:"https://esawebb.org/images/potm2406a/",id:"potm2406a",field:[.66,.65,-119.86],credit:"ESA/Webb, NASA & CSA, A. Nierenberg"},{mission:"webb",name:"Messier 106",title:"The hidden intricacies of Messier 106",ra:184.71969,dec:47.30728,url:"https://esawebb.org/images/potm2407a/",id:"potm2407a",field:[3.85,4.88,273.38],credit:"ESA/Webb, NASA & CSA, J. Glenn"},{mission:"webb",name:"NGC 1333",title:"Peeking into Perseus",ra:52.24899,dec:31.3264,url:"https://esawebb.org/images/potm2408a/",id:"potm2408a",field:[4.46,3.65,18.84],credit:"ESA/Webb, NASA & CSA, A. Scholz, K. Muzic, A. Langeveld, R. Jayawardhana"},{mission:"webb",name:"Westerlund 1",title:"The exotic stellar population of Westerlund 1",ra:251.76623,dec:-45.85133,url:"https://esawebb.org/images/potm2409a/",id:"potm2409a",field:[5.76,3.76,-284.34],credit:"ESA/Webb, NASA & CSA, M. Zamani (ESA/Webb), M. G. Guarcello (INAF-OAPA) and the EWOCS team"},{mission:"webb",name:"M 74",title:"Catching the edge of the Phantom Galaxy",ra:24.17412,dec:15.78344,url:"https://esawebb.org/images/potm2410a/",id:"potm2410a",field:[5.73,1.76,-253.8],credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team"},{mission:"webb",name:"NGC 2090",title:"Tracing spiral arms in infrared",ra:86.757,dec:-34.24934,url:"https://esawebb.org/images/potm2411a/",id:"potm2411a",field:[2.24,2.13,80.46],credit:"ESA/Webb, NASA & CSA, A. Leroy"},{mission:"webb",name:"NGC 2566",title:"Close look at a local galaxy",ra:124.69133,dec:-25.49986,url:"https://esawebb.org/images/potm2412a/",id:"potm2412a",field:[2.05,2.25,-91.12],credit:"ESA/Webb, NASA & CSA, A. Leroy"},{mission:"webb",name:"NGC 2566",title:"NGC 2566 (MIRI image)",ra:124.68962,dec:-25.4992,url:"https://esawebb.org/images/potm2412b/",id:"potm2412b",field:[2.58,3.81,-95.56],credit:"ESA/Webb, NASA & CSA, A. Leroy"},{mission:"webb",name:"HH 30",title:"Webb investigates a dusty and dynamic disc",ra:67.9062,dec:18.20668,url:"https://esawebb.org/images/potm2501a/",id:"potm2501a",field:[.17,.17,-33.38],credit:"ESA/Webb, NASA & CSA, Tazaki et al."},{mission:"webb",name:"NGC 2283",title:"Webb visits a star-forming spiral",ra:101.46865,dec:-18.20965,url:"https://esawebb.org/images/potm2502a/",id:"potm2502a",field:[2.22,2.07,-52.14],credit:"ESA/Webb, NASA & CSA, A. Leroy"},{mission:"webb",name:"Spying a spiral through a cosmic lens",title:"Spying a spiral through a cosmic lens",ra:6.9712,dec:-75.62486,url:"https://esawebb.org/images/potm2503a/",id:"potm2503a",field:[.2,.2,-7.58],credit:"ESA/Webb, NASA & CSA, G. Mahler Acknowledgement: M. A. McDonald"},{mission:"webb",name:"A visual feast of galaxies",title:"A visual feast of galaxies",ra:149.92813,dec:2.53111,url:"https://esawebb.org/images/potm2504a/",id:"potm2504a",field:[6.44,6.44,-19.99856],credit:"ESA/Webb, NASA & CSA, G. Gozaliasl, A. Koekemoer, M. Franco, and the COSMOS-Web team"},{mission:"webb",name:"Abell S1063",title:"A glimpse of the distant past",ra:342.18363,dec:-44.53015,url:"https://esawebb.org/images/potm2505a/",id:"potm2505a",field:[2.31,2.21,63.72],credit:"ESA/Webb, NASA & CSA, H. Atek, M. Zamani (ESA/Webb) Acknowledgement: R. Endsley"},{mission:"webb",name:"M82",title:"A starburst shines in infrared",ra:148.96494,dec:69.6797,url:"https://esawebb.org/images/potm2506a/",id:"potm2506a",field:[5.85,2.47,130.5],credit:"ESA/Webb, NASA & CSA, A. Bolatto"},{mission:"webb",name:"M82",title:"A starburst shines in infrared",ra:148.96215,dec:69.68179,url:"https://esawebb.org/images/potm2506b/",id:"potm2506b",field:[4.4,1.87,99.8],credit:"ESA/Webb, NASA & CSA, A. Bolatto"},{mission:"webb",name:"A fresh look at a classic deep field",title:"A fresh look at a classic deep field",ra:53.15991,dec:-27.78357,url:"https://esawebb.org/images/potm2507a/",id:"potm2507a",field:[2.11,1.78,63.78],credit:"ESA/Webb, NASA & CSA, G. Östlin, P. G. Perez-Gonzalez, J. Melinder, the JADES Collaboration, the MIDIS collaboration, M. Zamani (ESA/Webb)"},{mission:"webb",name:"Dusty wisps round a dusty disc",title:"Dusty wisps round a dusty disc",ra:68.32447,dec:22.8913,url:"https://esawebb.org/images/potm2508a/",id:"potm2508a",field:[1.78,1.04,187.3],credit:"ESA/Webb, NASA & CSA, M. Villenave et al."},{mission:"webb",name:"Zoom in on a dusty disc",title:"Zoom in on a dusty disc",ra:68.31915,dec:22.88944,url:"https://esawebb.org/images/potm2508b/",id:"potm2508b",field:[.43,.43,-83.86],credit:"ESA/Webb, NASA & CSA, M. Villenave et al."},{mission:"webb",name:"Red Spider Nebula",title:"The Red Spider Nebula, caught by Webb",ra:271.30603,dec:-19.84177,url:"https://esawebb.org/images/potm2510a/",id:"potm2510a",field:[2.43,2.44,88.1],credit:"ESA/Webb, NASA & CSA, J. H. Kastner (Rochester Institute of Technology)"},{mission:"webb",name:"NGC 4485",title:"A dance of dwarf galaxies",ra:187.63911,dec:41.66209,url:"https://esawebb.org/images/potm2511a/",id:"potm2511a",field:[5.86,2.22,-67.34],credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University), G. Bortolini, and the FEAST JWST team"},{mission:"webb",name:"Westerlund 2",title:"Dwarf stars in a glittering sky",ra:155.99418,dec:-57.74462,url:"https://esawebb.org/images/potm2512a/",id:"potm2512a",field:[2.12,2.14,218.58],credit:"ESA/Webb, NASA & CSA, V. Almendros-Abad, M. Guarcello, K. Monsch, and the EWOCS team."},{mission:"webb",name:"MACS J1149.5+2223",title:"A celebrity cluster in the spotlight",ra:177.40073,dec:22.39847,url:"https://esawebb.org/images/potm2601a/",id:"potm2601a",field:[2.4,2.41,-31.82],credit:"ESA/Webb, NASA & CSA, C. Willott (National Research Council Canada), R. Tripodi (INAF - Astronomical Observatory of Rome)"},{mission:"webb",name:"NGC 5134",title:"The stellar lifecycle in a nearby spiral",ra:201.32778,dec:-21.13389,url:"https://esawebb.org/images/potm2602a/",id:"potm2602a",field:[2.16,2.15,-102.2],credit:"ESA/Webb, NASA & CSA, A. Leroy"},{mission:"webb",name:"Oph 163131",title:"Oph 163131 (wide view)",ra:247.88028,dec:-24.44148,url:"https://esawebb.org/images/potm2603b/",id:"potm2603b",field:[.5,.33,41.1],credit:"ESA/Webb, NASA & CSA, ESA/Hubble, ALMA (ESO/NAOJ/NRAO), M. Villenave"},{mission:"webb",name:"A beacon of light in swirls of dust",title:"A beacon of light in swirls of dust",ra:40.66933,dec:-.0134,url:"https://esawebb.org/images/potm2604a/",id:"potm2604a",field:[1.96,2.38,26.46],credit:"ESA/Webb, NASA & CSA, A. Leroy"},{mission:"webb",name:"Messier 77",title:"Messier 77 (MIRI + NIRCam)",ra:40.66904,dec:-.01237,url:"https://esawebb.org/images/potm2604b/",id:"potm2604b",field:[2.1,2.13,26.54],credit:"ESA/Webb, NASA & CSA, A. Leroy"},{mission:"webb",name:"Orion Molecular Cloud 2",title:"Webb unveils young stars across every stage of formation",ra:83.85874,dec:-5.11059,url:"https://esawebb.org/images/potm2605a/",id:"potm2605a",field:[6.69,3.93,-77.42],credit:"ESA/Webb, NASA & CSA, T. Megeath, M. Zamani (ESA/Webb) Acknowledgement: M. H. Özsaraç"},{mission:"webb",name:"MACS J0553.4-3342",title:"A cosmic construction project",ra:88.34587,dec:-33.70761,url:"https://esawebb.org/images/potm2606a/",id:"potm2606a",field:[4.5,2.22,-10.62],credit:"ESA/Webb, NASA & CSA, S. Fujimoto"},{mission:"webb",name:"Treasure Chest Cluster",title:"Webb opens a Treasure Chest filled with stars",ra:161.4711,dec:-59.96275,url:"https://esawebb.org/images/potm2607a/",id:"potm2607a",field:[4.26,5.83,18.16],credit:"ESA/Webb, NASA & CSA, M. Reiter Acknowledgement: M. H. Özsaraç"},{mission:"webb",name:"Striking star clusters and irregular clumps",title:"Striking star clusters and irregular clumps",ra:156.2723,dec:17.1643,url:"https://esawebb.org/images/potm2608a/",id:"potm2608a",field:[2.2,2.22,156.2],credit:"ESA/Webb, NASA & CSA, A. Leroy"},{mission:"webb",name:"MACS J0454.1-0300",title:"Galaxies in a cosmic house of mirrors",ra:73.54599,dec:-3.01438,url:"https://esawebb.org/images/potm2609a/",id:"potm2609a",field:[2.22,2.15,-69.56],credit:"ESA/Webb, NASA & CSA, L. Furtak, S. Fujimoto"},{mission:"webb",name:"Stars brewing in a nebulous cauldron",title:"Stars brewing in a nebulous cauldron",ra:84.97059,dec:-69.75457,url:"https://esawebb.org/images/potm2610a/",id:"potm2610a",field:[5.04,3.36,24.36],credit:"ESA/Webb, NASA & CSA, E. Sabbi, M. Zamani (ESA/Webb) Acknowledgement: M. H. Özsaraç"},{mission:"webb",name:"Carina Nebula",title:"Heavyweight stars at the heart of the Carina Nebula",ra:160.93908,dec:-59.68291,url:"https://esawebb.org/images/potm2611a/",id:"potm2611a",field:[17.81,5.84,-51.86],credit:"ESA/Webb, NASA & CSA, M. Reiter"},{mission:"webb",name:"MACS J0417.5-1154",title:"Lensed Question Mark Galaxy (NIRCam)",ra:64.39469,dec:-11.90866,url:"https://esawebb.org/images/questionmark1/",id:"questionmark1",field:[.86,.69,-2.24],credit:"NASA, ESA, CSA, STScI, V. Estrada-Carpenter (Saint Mary’s University)"},{mission:"webb",name:"SN 1987A",title:"SN 1987A (NIRCam image)",ra:83.86731,dec:-69.27102,url:"https://esawebb.org/images/SN1987a-1/",id:"SN1987a-1",field:[.13,.12,15.72],credit:"NASA, ESA, CSA, M. Matsuura (Cardiff University), R. Arendt (NASA’s Goddard Spaceflight Center & University of Maryland, Baltimore County), C. Fransson (Stockholm University), J. Larsson (KTH Royal Institute of Technology), A. Pagan (STScI)"},{mission:"webb",name:"NGC 3132",title:"Southern Ring Nebula’s Spokes (NIRCam and MIRI Composite Image)",ra:151.75465,dec:-40.43712,url:"https://esawebb.org/images/southernring3/",id:"southernring3",field:[2.5,2.49,.08],credit:"NASA, ESA, CSA, STScI, O. De Marco (Macquarie University), J. DePasquale (STScI)"},{mission:"webb",name:"Galaxy cluster WHL0137-08",title:"Galaxy cluster WHL0137-08",ra:24.35425,dec:-8.45705,url:"https://esawebb.org/images/sunrisearc1/",id:"sunrisearc1",field:[2.17,2.21,17.2],credit:"NASA, ESA, CSA, D. Coe (AURA/STScI for ESA), Z. Levay"},{mission:"webb",name:"VV 191",title:"Galaxy Pair VV 191 (Webb and Hubble Composite Image)",ra:207.0917,dec:25.67712,url:"https://esawebb.org/images/VV191a/",id:"VV191a",field:[.93,.92,-117],credit:"NASA, ESA, CSA, Rogier Windhorst (ASU), William Keel (University of Alabama), Stuart Wyithe (University of Melbourne), JWST PEARLS Team, Alyssa Pagan (STScI)"},{mission:"webb",name:"Carina Nebula",title:"NIRCam Image of the “Cosmic Cliffs” in Carina",ra:159.21262,dec:-58.62002,url:"https://esawebb.org/images/weic2205a/",id:"weic2205a",field:[7.29,4.22,-102.98495],credit:"NASA, ESA, CSA, and STScI"},{mission:"webb",name:"NGC 3132",title:"Southern Ring Nebula (NIRCam Image)",ra:151.75706,dec:-40.43643,url:"https://esawebb.org/images/weic2207b/",id:"weic2207b",field:[2.42,2.25,-111.98887],credit:"NASA, ESA, CSA, STScI, and the Webb ERO Production Team"},{mission:"webb",name:"Southern Ring Nebula",title:"Southern Ring Nebula (MIRI Image)",ra:151.75339,dec:-40.43531,url:"https://esawebb.org/images/weic2207c/",id:"weic2207c",field:[2.39,2.07,-124.65159],credit:"NASA, ESA, CSA, STScI, and the Webb ERO Production Team"},{mission:"webb",name:"Stephan’s Quintet",title:"Stephan’s Quintet (NIRCam + MIRI Imaging)",ra:338.99823,dec:33.9584,url:"https://esawebb.org/images/weic2208a/",id:"weic2208a",field:[6.34,6.08,-62.01956],credit:"NASA, ESA, CSA, and STScI"},{mission:"webb",name:"Webb’s First Deep Field",title:"Webb’s First Deep Field (NIRCam Image)",ra:110.78568,dec:-73.44977,url:"https://esawebb.org/images/weic2209a/",id:"weic2209a",field:[2.27,2.31,34.96855],credit:"NASA, ESA, CSA, and STScI"},{mission:"webb",name:"Cartwheel Galaxy",title:"Cartwheel Galaxy (NIRCam and MIRI Composite Image)",ra:9.42321,dec:-33.71306,url:"https://esawebb.org/images/weic2211a/",id:"weic2211a",field:[2.34,2.16,27.97402],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"Cartwheel Galaxy",title:"Cartwheel Galaxy (MIRI)",ra:9.41716,dec:-33.70357,url:"https://esawebb.org/images/weic2211b/",id:"weic2211b",field:[2.04,2.16,23.27288],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"Pillars of Creation",title:"Webb Takes a Stunning, Star-Filled Portrait of the Pillars of Creation (Full View)",ra:274.72993,dec:-13.85174,url:"https://esawebb.org/images/weic2216b/",id:"weic2216b",field:[4.21,7.3,-2.56461],credit:"NASA, ESA, CSA, STScI; J. DePasquale, A. Koekemoer, A. Pagan (STScI)."},{mission:"webb",name:"Pillars of Creation",title:"Pillars of Creation (MIRI Image)",ra:274.72681,dec:-13.83767,url:"https://esawebb.org/images/weic2218a/",id:"weic2218a",field:[3.67,3.36,-7.24],credit:"NASA, ESA, CSA, STScI, J. DePasquale (STScI), A. Pagan (STScI)"},{mission:"webb",name:"LDN 1527",title:"Protostar L1527",ra:69.97381,dec:26.05247,url:"https://esawebb.org/images/weic2219a/",id:"weic2219a",field:[2.25,2.3,100.48539],credit:"NASA, ESA, CSA, and STScI, J. DePasquale (STScI)"},{mission:"webb",name:"Webb Inspects NGC 346",title:"Webb Inspects NGC 346 (NIRCam Image)",ra:14.76798,dec:-72.1738,url:"https://esawebb.org/images/weic2301a/",id:"weic2301a",field:[4.11,5.96,-5.4],credit:"NASA, ESA, CSA, STScI, A. Pagan (STScI)"},{mission:"webb",name:"Cha 1",title:"Webb’s View of the Molecular Cloud Chameleon I",ra:166.65078,dec:-77.38714,url:"https://esawebb.org/images/weic2303a/",id:"weic2303a",field:[4.73,2.32,23.22],credit:"NASA, ESA, CSA, and M. Zamani (ESA/Webb); Science: F. Sun (Steward Observatory), Z. Smith (Open University), and the Ice Age ERS Team."},{mission:"webb",name:"Abell 2744",title:"Pandora’s Cluster (Abell 2744)",ra:3.57618,dec:-30.37903,url:"https://esawebb.org/images/weic2305a/",id:"weic2305a",field:[5.88,4.47,-42.36],credit:"NASA, ESA, CSA, I. Labbe (Swinburne University of Technology), R. Bezanson (University of Pittsburgh), A. Pagan (STScI)"},{mission:"webb",name:"NGC 1433",title:"NGC 1433 (MIRI Image)",ra:55.507,dec:-47.22174,url:"https://esawebb.org/images/weic2306a/",id:"weic2306a",field:[3.66,2.48,24.94],credit:"NASA, ESA, CSA, and J. Lee (NOIRLab), A. Pagan (STScI)"},{mission:"webb",name:"NGC 7496",title:"NGC 7496 (MIRI Image)",ra:347.44608,dec:-43.42844,url:"https://esawebb.org/images/weic2306c/",id:"weic2306c",field:[2.54,2.07,-276.82],credit:"NASA, ESA, CSA, and J. Lee (NOIRLab), A. Pagan (STScI)"},{mission:"webb",name:"NGC 1365",title:"NGC 1365 (MIRI Image)",ra:53.38909,dec:-36.146,url:"https://esawebb.org/images/weic2306e/",id:"weic2306e",field:[3.74,2.48,-175.48],credit:"NASA, ESA, CSA, and J. Lee (NOIRLab), A. Pagan (STScI)"},{mission:"webb",name:"WR 124",title:"Wolf-Rayet 124 (NIRCam and MIRI composite image)",ra:287.87924,dec:16.86036,url:"https://esawebb.org/images/weic2307a/",id:"weic2307a",field:[2.21,2.18,-40.64],credit:"NASA, ESA, CSA, STScI, Webb ERO Production Team"},{mission:"webb",name:"Cas A",title:"Cassiopeia A (MIRI Image)",ra:350.85818,dec:58.81815,url:"https://esawebb.org/images/weic2311a/",id:"weic2311a",field:[7.41,7.41,.46],credit:"NASA, ESA, CSA, D. Milisavljevic (Purdue University), T. Temim (Princeton University), I. De Looze (UGent), J. DePasquale (STScI)"},{mission:"webb",name:"Rho Ophiuchi cloud complex",title:"Rho Ophiuchi cloud complex",ra:246.62735,dec:-24.38539,url:"https://esawebb.org/images/weic2316a/",id:"weic2316a",field:[6.65,6.23,80.56],credit:"NASA, ESA, CSA, STScI, K. Pontoppidan (STScI), A. Pagan (STScI)"},{mission:"webb",name:"HH 211",title:"HH 211 (NIRCam image, cropped)",ra:55.98736,dec:32.01374,url:"https://esawebb.org/images/weic2322a/",id:"weic2322a",field:[2.01,1.64,14.52],credit:"ESA/Webb, NASA, CSA, T. Ray (Dublin Institute for Advanced Studies)"},{mission:"webb",name:"NGC 346",title:"NGC 346 (MIRI image)",ra:14.77112,dec:-72.16916,url:"https://esawebb.org/images/weic2324a/",id:"weic2324a",field:[3.42,3.57,-5.24],credit:"NASA, ESA, CSA, N. Habel (JPL), P. Kavanagh (Maynooth University)"},{mission:"webb",name:"MACS J0416.1-2403",title:"Galaxy cluster MACS0416 (Hubble and Webb composite image)",ra:64.03757,dec:-24.07435,url:"https://esawebb.org/images/weic2327a/",id:"weic2327a",field:[2.22,2.06,67.64],credit:"NASA, ESA, CSA, STScI, J. Diego (Instituto de Física de Cantabria, Spain), J. D’Silva (U. Western Australia), A. Koekemoer (STScI), J. Summers & R. Windhorst (ASU), and H. Yan (U. Missouri)"},{mission:"webb",name:"Sagittarius C",title:"Sagittarius C (NIRCam Image)",ra:266.17033,dec:-29.44766,url:"https://esawebb.org/images/weic2328a/",id:"weic2328a",field:[5.99,2.27,-91.57021],credit:"NASA, ESA, CSA, STScI, S. Crowe (UVA)"},{mission:"webb",name:"IC 348",title:"Star Cluster IC 348 (NIRCam image)",ra:56.14311,dec:32.16033,url:"https://esawebb.org/images/weic2331a/",id:"weic2331a",field:[3.97,5.32,17.76],credit:"NASA, ESA, CSA, STScI, and K. Luhman (Penn State University) and C. Alves de Oliveira (European Space Agency)"},{mission:"webb",name:"NGC 604",title:"NGC 604 (NIRCam image)",ra:23.6414,dec:30.78253,url:"https://esawebb.org/images/weic2407a/",id:"weic2407a",field:[2.16,1.76,-65.28],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"NGC 5468",title:"NGC 5468 — Cepheid host galaxy",ra:211.64558,dec:-5.45379,url:"https://esawebb.org/images/weic2408a/",id:"weic2408a",field:[2.12,2.14,-114.58],credit:"NASA, ESA, CSA, STScI, A. Riess (JHU/STScI)"},{mission:"webb",name:"Parallel field to protostar IRAS23385",title:"Parallel field to protostar IRAS23385",ra:355.20531,dec:61.1898,url:"https://esawebb.org/images/weic2409a/",id:"weic2409a",field:[1.24,1.93,150.6149],credit:"ESA/Webb, NASA, CSA, W. Rocha et al. (Leiden University)"},{mission:"webb",name:"M82",title:"M82 (NIRCam image - longer wavelengths)",ra:148.96514,dec:69.67928,url:"https://esawebb.org/images/weic2410b/",id:"weic2410b",field:[.76,.76,52.88],credit:"NASA, ESA, CSA, STScI, A. Bolatto (UMD)"},{mission:"webb",name:"M82",title:"M82 (NIRCam image - shorter wavelengths)",ra:148.96514,dec:69.67928,url:"https://esawebb.org/images/weic2410c/",id:"weic2410c",field:[.76,.76,52.88],credit:"NASA, ESA, CSA, STScI, A. Bolatto (UMD)"},{mission:"webb",name:"Horsehead Nebula",title:"Horsehead Nebula (NIRCam image)",ra:85.21924,dec:-2.47986,url:"https://esawebb.org/images/weic2411a/",id:"weic2411a",field:[2.13,2.14,112.22],credit:"ESA/Webb, NASA, CSA, K. Misselt (University of Arizona) and A. Abergel (IAS/University Paris-Saclay, CNRS)"},{mission:"webb",name:"ZS7",title:"ZS7 environment (NIRcam image)",ra:150.09901,dec:2.3436,url:"https://esawebb.org/images/weic2413a/",id:"weic2413a",field:[3,3,0],credit:"ESA/Webb, NASA, CSA, J. Dunlop, D. Magee, P. G. Pérez-González, H. Übler, R. Maiolino, et. al"},{mission:"webb",name:"Serpens Nebula",title:"Serpens Nebula (NIRCam image)",ra:277.48251,dec:1.24297,url:"https://esawebb.org/images/weic2415a/",id:"weic2415a",field:[6.59,4.17,108.94],credit:"NASA, ESA, CSA, STScI, K. Pontoppidan (NASA’s Jet Propulsion Laboratory), J. Green (Space Telescope Science Institute)"},{mission:"webb",name:"Crab Nebula",title:"Crab Nebula (MIRI and NIRCam image)",ra:83.63568,dec:22.01633,url:"https://esawebb.org/images/weic2417a/",id:"weic2417a",field:[5.33,4.62,-1.92],credit:"NASA, ESA, CSA, STScI, T. Temim (Princeton University)"},{mission:"webb",name:"[SCB2018] SPTJ0615-JD1",title:"Galaxy cluster SPT-CL J0615−5746 (cropped)",ra:93.96796,dec:-57.78027,url:"https://esawebb.org/images/weic2418a/",id:"weic2418a",field:[1.79,1.25,65.64],credit:"ESA/Webb, NASA & CSA, L. Bradley (STScI), A. Adamo (Stockholm University) and the Cosmic Spring collaboration"},{mission:"webb",name:"Arp 142",title:"Interacting galaxies Arp 142 (NIRCam and MIRI image)",ra:144.42928,dec:2.75667,url:"https://esawebb.org/images/weic2420a/",id:"weic2420a",field:[2.23,3.11,-18.5],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"Arp 142",title:"Interacting galaxies Arp 142 (MIRI image)",ra:144.43352,dec:2.7592,url:"https://esawebb.org/images/weic2420b/",id:"weic2420b",field:[3.44,2.27,-22.8],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"[YKT2006b] Cloud2-S",title:"Digel Cloud 2S",ra:42.12435,dec:58.39389,url:"https://esawebb.org/images/weic2422a/",id:"weic2422a",field:[1.77,1.3,2.92],credit:"NASA, ESA, CSA, STScI, M. Ressler (NASA-JPL)"},{mission:"webb",name:"NGC 602",title:"NGC 602 (NIRCam and MIRI image)",ra:22.34834,dec:-73.56099,url:"https://esawebb.org/images/weic2425a/",id:"weic2425a",field:[4.43,2.9,-8.74],credit:"ESA/Webb, NASA & CSA, P. Zeidler, E. Sabbi, A. Nota, M. Zamani (ESA/Webb)"},{mission:"webb",name:"NGC 602",title:"NGC 602 (Hubble image)",ra:22.36944,dec:-73.56135,url:"https://esawebb.org/images/weic2425b/",id:"weic2425b",field:[3.02,2.44,-.02],credit:"NASA, ESA and the Hubble Heritage Team (STScI/AURA)-ESA/Hubble Collaboration"},{mission:"webb",name:"IC 2163",title:"Galaxies IC 2163 and NGC 2207 (Webb and Hubble image)",ra:94.10521,dec:-21.37479,url:"https://esawebb.org/images/weic2426a/",id:"weic2426a",field:[4.81,2.26,-11.88],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"Sombrero galaxy",title:"Sombrero galaxy (MIRI)",ra:189.99726,dec:-11.62246,url:"https://esawebb.org/images/weic2427a/",id:"weic2427a",field:[7.22,2.41,-12.18],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"Spiderweb Protocluster",title:"Spiderweb Protocluster (NIRCam)",ra:175.19918,dec:-26.48932,url:"https://esawebb.org/images/weic2428a/",id:"weic2428a",field:[5.86,3.67,70.98],credit:"ESA/Webb, NASA & CSA, H. Dannerbauer"},{mission:"webb",name:"MACS J1423.8+2404",title:"Galaxy cluster MACS J1423 (NIRCam image)",ra:215.94781,dec:24.07667,url:"https://esawebb.org/images/weic2429a/",id:"weic2429a",field:[2.42,2.4,9.56],credit:"NASA, ESA, CSA, STScI, C. Willott (NRC-Canada), L. Mowla (Wellesley College), K. Iyer (Columbia)"},{mission:"webb",name:"LDN 483",title:"Actively forming star system Lynds 483 (NIRCam image)",ra:274.38156,dec:-4.66155,url:"https://esawebb.org/images/weic2503a/",id:"weic2503a",field:[2.22,2.35,-92.38],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"HH 49",title:"Herbig-Haro 49/50 (NIRCam and MIRI Image)",ra:166.48957,dec:-77.55063,url:"https://esawebb.org/images/weic2506a/",id:"weic2506a",field:[2.15,2.62,-152.64],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"Cat’s Paw Nebula",title:"Cat’s Paw Nebula (NIRCam)",ra:260.17505,dec:-35.82716,url:"https://esawebb.org/images/weic2513a/",id:"weic2513a",field:[5.76,6.32,264.92],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"NGC 6072",title:"NGC 6072 (NIRCam image)",ra:243.24462,dec:-36.23062,url:"https://esawebb.org/images/weic2514a/",id:"weic2514a",field:[2.25,2.4,-91.04],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"NGC 6072",title:"NGC 6072 (MIRI image)",ra:243.24281,dec:-36.23047,url:"https://esawebb.org/images/weic2514b/",id:"weic2514b",field:[2.4,2.03,-93.84],credit:"NASA, ESA, CSA, STScI"},{mission:"webb",name:"NGC 6302",title:"Butterfly Nebula NGC 6302 (Webb and ALMA image)",ra:258.43504,dec:-37.10343,url:"https://esawebb.org/images/weic2517b/",id:"weic2517b",field:[.3,.26,-12.3],credit:"ESA/Webb, NASA & CSA, M. Matsuura, ALMA (ESO/NAOJ/NRAO), N. Hirano, M. Zamani (ESA/Webb)"},{mission:"webb",name:"Pismis 24",title:"Pismis 24 (NIRCam image)",ra:261.18498,dec:-34.19332,url:"https://esawebb.org/images/weic2518a/",id:"weic2518a",field:[4.22,5.83,-182.66],credit:"NASA, ESA, CSA, and STScI, A. Pagan (STScI)"},{mission:"webb",name:"Stellar jet in Sh2-284",title:"Stellar jet in Sh2-284 (NIRCam image)",ra:101.56573,dec:.10522,url:"https://esawebb.org/images/weic2519a/",id:"weic2519a",field:[1.56,1.49,-10.26],credit:"NASA, ESA, CSA, STScI, Y. Cheng (NAOJ), J. DePasquale (STScI)"},{mission:"webb",name:"Sagittarius B2",title:"Sagittarius B2 (NIRCam image)",ra:266.8347,dec:-28.39778,url:"https://esawebb.org/images/weic2520a/",id:"weic2520a",field:[5.86,2.54,-90.2],credit:"NASA, ESA, CSA, STScI, A. Ginsburg (University of Florida), N. Budaiev (University of Florida), T. Yoo (University of Florida). Image processing: A. Pagan (STScI)"},{mission:"webb",name:"Helix Nebula",title:"Helix Nebula (NIRCam image)",ra:337.35166,dec:-20.87202,url:"https://esawebb.org/images/weic2601a/",id:"weic2601a",field:[5.81,4.21,-63.64],credit:"NASA, ESA, CSA, STScI, A. Pagan (STScI)"},{mission:"webb",name:"Star-forming regions in M51",title:"Star-forming regions in M51",ra:202.49751,dec:47.22729,url:"https://esawebb.org/images/weic2608a/",id:"weic2608a",field:[1.92,.92,-40.82],credit:"ESA/Webb, NASA & CSA, A. Pedrini, A. Adamo (Stockholm University) and the FEAST JWST team"},{mission:"webb",name:"Terzan 5",title:"Bulge fossil fragment Terzan 5 (Webb and Hubble image)",ra:267.01963,dec:-24.77979,url:"https://esawebb.org/images/weic2611a/",id:"weic2611a",field:[2.12,1.55,-91.34],credit:"NASA, ESA, CSA, STScI, G. Zullo (University of Bologna), F. R. Ferraro (University of Bologna). Image Processing: A. Pagan (STScI)"},{mission:"webb",name:"M82",title:"The Cigar Galaxy: M82 (Webb and Hubble image)",ra:148.97399,dec:69.6809,url:"https://esawebb.org/images/weic2612a/",id:"weic2612a",field:[9.48,6.39,32.26],credit:"NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester). Image processing: A. Pagan (STScI)."},{mission:"webb",name:"Centaurus A",title:"Centaurus A (MIRI image)",ra:201.36232,dec:-43.02496,url:"https://esawebb.org/images/weic2615a/",id:"weic2615a",field:[8.31,3.44,-24.92],credit:"NASA, ESA, CSA, STScI. Image Processing: A. Pagan (STScI), J. Depasquale (STScI), M. Garcia Marin (ESA Office at STScI)"},{mission:"webb",name:"Lion Nebula",title:"Lion Nebula (NIRCam + MIRI image)",ra:112.29506,dec:20.91214,url:"https://esawebb.org/images/weic2616a/",id:"weic2616a",field:[1.77,1.77,170.04],credit:"NASA, ESA, CSA, STScI. Image Processing: A. Pagan (STScI)."},{mission:"webb",name:"Galactic Centre",title:"IRS 3 Field (NIRCam and MIRI image)",ra:266.41687,dec:-29.00779,url:"https://esawebb.org/images/weic2617a/",id:"weic2617a",field:[2.48,1.8,-14.94],credit:"ESA/Webb, NASA & CSA, F. Peißker, J. Lu, F. Yusef-Zadeh, N. B. Sabha, C. Chan"},{mission:"webb",name:"IC 348",title:"Star-forming region IC 348 (NIRCam image)",ra:56.12858,dec:32.14155,url:"https://esawebb.org/images/weic2619a/",id:"weic2619a",field:[16.09,19.92,108.3],credit:"ESA/Webb, NASA, CSA, K. Luhman, C. Alves De Oliveira, M. Zamani (ESA/Webb)"},{mission:"webb",name:"NGC 7129",title:"NGC 7129 (NIRCam image)",ra:325.77053,dec:66.11251,url:"https://esawebb.org/images/weic2620a/",id:"weic2620a",field:[6.26,5.84,-148.28],credit:"NASA, ESA, CSA, STScI; Image Processing: A. Pagan (STScI)"},{mission:"webb",name:"Cas A",title:"Cassiopeia A (MIRI image)",ra:350.85824,dec:58.81754,url:"https://esawebb.org/images/weic2624a/",id:"weic2624a",field:[5.38,4.91,-41.22],credit:"NASA, ESA, CSA, T. Temim (Columbia University), R. Arendt (UMBC), D. Milisavljevic (Purdue University). Image Processing: J. DePasquale (STScI)."},{mission:"webb",name:"Wolf–Rayet 140",title:"Webb Finds Star Duo Forms ‘Fingerprint’ in Space",ra:305.10887,dec:43.85546,url:"https://esawebb.org/images/WR140a/",id:"WR140a",field:[2.03,1.35,86.67039],credit:"NASA, ESA, CSA, STScI, JPL-Caltech"},{mission:"roman",name:"Abell 3128",title:"Abell 3128",ra:52.5,dec:-52.5961111,url:"https://science.nasa.gov/asset/roman/abell-3128/",id:"abell-3128",credit:"Image: NASA, Caltech/IPAC, STScI; Image Processing: Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Joseph DePasquale (STScI), Dario Fadda (STScI), Vihang Mehta (Caltech/IPAC), Maxime Rizzo (NASA-GSFC)"},{mission:"roman",name:"Beta Carinae",title:"Coronagraph image sequence",ra:138.3,dec:-69.7171944,url:"https://science.nasa.gov/asset/roman/roman-cancels-out-beta-carinaes-light/",id:"roman-cancels-out-beta-carinaes-light",credit:"NASA, Caltech/IPAC, STScI; Image Processing: Garreth Ruane (JPL), Joon Seo (JPL)"},{mission:"roman",name:"Carina Nebula Complex",title:"Carina Nebula Complex",ra:159.24583,dec:-58.6166667,url:"https://science.nasa.gov/asset/roman/carina-nebula-complex/",id:"carina-nebula-complex",credit:"Image: NASA, STScI, Caltech/IPAC; Image Processing: Joseph DePasquale (STScI), Alyssa Pagan (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)"},{mission:"roman",name:"Fornax A",title:"Fornax A",ra:50.67375,dec:-37.2083333,url:"https://science.nasa.gov/asset/roman/fornax-a/",id:"fornax-a",credit:"Image: NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)"},{mission:"roman",name:"Galactic Center",title:"Galactic Center",ra:266.41683,dec:-29.0078056,url:"https://science.nasa.gov/asset/roman/galactic-center/",id:"galactic-center",credit:"Image: NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)"},{mission:"roman",name:"Large Magellanic Cloud",title:"Large Magellanic Cloud",ra:81.67163,dec:-69.185875,url:"https://science.nasa.gov/asset/roman/large-magellanic-cloud/",id:"large-magellanic-cloud",credit:"Image: NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC), Rachel Akeson (Caltech/IPAC), Andrea Bellini (STScI)"},{mission:"roman",name:"Orion Nebula",title:"Orion Nebula",ra:83.84279,dec:-5.4082306,url:"https://science.nasa.gov/asset/roman/orion-nebula/",id:"orion-nebula",credit:"Image: NASA, STScI, Caltech/IPAC; Image Processing: Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)"}];/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Co="187",sh=0,hl=1,ah=2,Fi=1,oh=2,nr=3,ui=0,Jt=1,un=2,Oi=0,sr=1,La=2,dl=3,fl=4,lh=5,Ui=100,ch=101,uh=102,hh=103,dh=104,fh=200,ph=201,mh=202,gh=203,Tc=204,Rc=205,_h=206,vh=207,bh=208,Sh=209,xh=210,wh=211,Mh=212,Ah=213,yh=214,Pa=0,Na=1,Ia=2,lr=3,Ua=4,Da=5,Fa=6,Oa=7,Cc=0,Eh=1,Th=2,On=0,Lc=1,Pc=2,Nc=3,Ic=4,Uc=5,Dc=6,Fc=7,Oc=300,zi=301,cr=302,Ys=303,Zs=304,hi=1e3,Dn=1001,Ba=1002,Dt=1003,Rh=1004,Cr=1005,Xt=1006,Ks=1007,Fn=1008,Qt=1009,Bc=1010,zc=1011,ur=1012,Lo=1013,An=1014,vn=1015,yn=1016,Po=1017,No=1018,Hi=1020,Hc=35902,Gc=35899,kc=1021,Vc=1022,bn=1023,$n=1026,Kn=1027,Ds=1028,Io=1029,di=1030,Uo=1031,Do=1033,ds=33776,fs=33777,ps=33778,ms=33779,za=35840,Ha=35841,Ga=35842,ka=35843,Va=36196,Wa=37492,Xa=37496,qa=37488,Ja=37489,ws=37490,Ya=37491,Za=37808,Ka=37809,$a=37810,Qa=37811,ja=37812,eo=37813,to=37814,no=37815,io=37816,ro=37817,so=37818,ao=37819,oo=37820,lo=37821,co=36492,uo=36494,ho=36495,fo=36283,po=36284,Ms=36285,mo=36286,Ch=3200,go=0,Lh=1,Yn="",nn="srgb",As="srgb-linear",ys="linear",dt="srgb",$s=7680,Ph=519,Nh=512,Ih=513,Uh=514,Wc=515,Dh=516,Fh=517,Xc=518,qc=519,Jc=35044,pl="300 es",dn=2e3,hr=2001;function Oh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bh(){const i=dr("canvas");return i.style.display="block",i}const ml={};function Es(...i){const e="THREE."+i.shift();console.log(e,...i)}function Yc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Yc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=Yc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gs(...i){const e=i.join(" ");e in ml||(ml[e]=!0,ke(...i))}function zh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Hh={[Pa]:Pa,[Ia]:Fa,[Ua]:Ua,[lr]:Da,[Na]:Na,[Fa]:Ia,[Oa]:Oa,[Da]:lr};class mi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_s=Math.PI/180,_o=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Gh(i,e){return(i%e+e)%e}function Qs(i,e,t){return(1-t)*i+t*e}function kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fs(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zc(i,e){if(e.constructor===Float32Array)return i;const t=Fs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kc(i,e){if(e.constructor===Float32Array)return i;const t=Fs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Zo=class Zo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zo.prototype.isVector2=!0;let me=Zo;class Wi{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],f=s[a+1],g=s[a+2],S=s[a+3];if(d!==S||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*S;m<0&&(h=-h,f=-f,g=-g,S=-S,m=-m);let p=1-o;if(m<.9995){const v=Math.acos(m),x=Math.sin(v);p=Math.sin(p*v)/x,o=Math.sin(o*v)/x,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+S*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+S*o;const v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),h=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ko=class Ko{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return js.copy(this).projectOnVector(e),this.sub(js)}reflect(e){return this.sub(js.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ko.prototype.isVector3=!0;let D=Ko;const js=new D,gl=new Wi,$o=class $o{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],S=r[0],m=r[3],p=r[6],v=r[1],x=r[4],b=r[7],E=r[2],M=r[5],_=r[8];return s[0]=a*S+o*v+l*E,s[3]=a*m+o*x+l*M,s[6]=a*p+o*b+l*_,s[1]=c*S+u*v+d*E,s[4]=c*m+u*x+d*M,s[7]=c*p+u*b+d*_,s[2]=h*S+f*v+g*E,s[5]=h*m+f*x+g*M,s[8]=h*p+f*b+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,g=t*d+n*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return e[0]=d*S,e[1]=(r*c-u*n)*S,e[2]=(o*n-r*a)*S,e[3]=h*S,e[4]=(u*t-r*l)*S,e[5]=(r*s-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ea.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$o.prototype.isMatrix3=!0;let We=$o;const ea=new We,_l=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vh(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=Bn(r.r),r.g=Bn(r.g),r.b=Bn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yn?ys:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:ys,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}const st=Vh();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _i;class Wh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_i===void 0&&(_i=dr("canvas")),_i.width=e.width,_i.height=e.height;const r=_i.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=_i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Bn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xh=0;class Fo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ta(r[a].image)):s.push(ta(r[a]))}else s=ta(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let qh=0;const na=new D;class Nt extends mi{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=Dn,r=Dn,s=Xt,a=Fn,o=bn,l=Qt,c=Nt.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ti(),this.name="",this.source=new Fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Oc;Nt.DEFAULT_ANISOTROPY=1;const Qo=class Qo{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,b=(f+1)/2,E=(p+1)/2,M=(u+h)/4,_=(d+S)/4,w=(g+m)/4;return x>b&&x>E?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=M/n,s=_/n):b>E?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=M/r,s=w/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=_/s,r=w/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-S)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qo.prototype.isVector4=!0;let bt=Qo;class Jh extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Nt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends Jh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class $c extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yh extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Us=class Us{constructor(e,t,n,r,s,a,o,l,c,u,d,h,f,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,d,h,f,g,S,m)}set(e,t,n,r,s,a,o,l,c,u,d,h,f,g,S,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Us().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/vi.setFromMatrixColumn(e,0).length(),s=1/vi.setFromMatrixColumn(e,1).length(),a=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,S=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,g=c*u,S=c*d;t[0]=h+S*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=S+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,g=c*u,S=c*d;t[0]=h-S*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=S-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,S=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+S,t[1]=l*d,t[5]=S*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,g=o*l,S=o*c;t[0]=l*u,t[4]=S-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-S*d}else if(e.order==="XZY"){const h=a*l,f=a*c,g=o*l,S=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+S,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zh,e,Kh)}lookAt(e,t,n){const r=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),kn.crossVectors(n,Zt),kn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),kn.crossVectors(n,Zt)),kn.normalize(),Lr.crossVectors(Zt,kn),r[0]=kn.x,r[4]=Lr.x,r[8]=Zt.x,r[1]=kn.y,r[5]=Lr.y,r[9]=Zt.y,r[2]=kn.z,r[6]=Lr.z,r[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],S=n[6],m=n[10],p=n[14],v=n[3],x=n[7],b=n[11],E=n[15],M=r[0],_=r[4],w=r[8],L=r[12],T=r[1],P=r[5],N=r[9],I=r[13],R=r[2],B=r[6],G=r[10],H=r[14],Q=r[3],z=r[7],k=r[11],Y=r[15];return s[0]=a*M+o*T+l*R+c*Q,s[4]=a*_+o*P+l*B+c*z,s[8]=a*w+o*N+l*G+c*k,s[12]=a*L+o*I+l*H+c*Y,s[1]=u*M+d*T+h*R+f*Q,s[5]=u*_+d*P+h*B+f*z,s[9]=u*w+d*N+h*G+f*k,s[13]=u*L+d*I+h*H+f*Y,s[2]=g*M+S*T+m*R+p*Q,s[6]=g*_+S*P+m*B+p*z,s[10]=g*w+S*N+m*G+p*k,s[14]=g*L+S*I+m*H+p*Y,s[3]=v*M+x*T+b*R+E*Q,s[7]=v*_+x*P+b*B+E*z,s[11]=v*w+x*N+b*G+E*k,s[15]=v*L+x*I+b*H+E*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],S=e[7],m=e[11],p=e[15],v=l*f-c*h,x=o*f-c*d,b=o*h-l*d,E=a*f-c*u,M=a*h-l*u,_=a*d-o*u;return t*(S*v-m*x+p*b)-n*(g*v-m*E+p*M)+r*(g*x-S*E+p*_)-s*(g*b-S*M+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],S=e[13],m=e[14],p=e[15],v=t*o-n*a,x=t*l-r*a,b=t*c-s*a,E=n*l-r*o,M=n*c-s*o,_=r*c-s*l,w=u*S-d*g,L=u*m-h*g,T=u*p-f*g,P=d*m-h*S,N=d*p-f*S,I=h*p-f*m,R=v*I-x*N+b*P+E*T-M*L+_*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/R;return e[0]=(o*I-l*N+c*P)*B,e[1]=(r*N-n*I-s*P)*B,e[2]=(S*_-m*M+p*E)*B,e[3]=(h*M-d*_-f*E)*B,e[4]=(l*T-a*I-c*L)*B,e[5]=(t*I-r*T+s*L)*B,e[6]=(m*b-g*_-p*x)*B,e[7]=(u*_-h*b+f*x)*B,e[8]=(a*N-o*T+c*w)*B,e[9]=(n*T-t*N-s*w)*B,e[10]=(g*M-S*b+p*v)*B,e[11]=(d*b-u*M-f*v)*B,e[12]=(o*L-a*P-l*w)*B,e[13]=(t*P-n*L+r*w)*B,e[14]=(S*x-g*E-m*v)*B,e[15]=(u*E-d*x+h*v)*B,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,g=s*d,S=a*u,m=a*d,p=o*d,v=l*c,x=l*u,b=l*d,E=n.x,M=n.y,_=n.z;return r[0]=(1-(S+p))*E,r[1]=(f+b)*E,r[2]=(g-x)*E,r[3]=0,r[4]=(f-b)*M,r[5]=(1-(h+p))*M,r[6]=(m+v)*M,r[7]=0,r[8]=(g+x)*_,r[9]=(m-v)*_,r[10]=(1-(h+S))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=vi.set(r[0],r[1],r[2]).length();const o=vi.set(r[4],r[5],r[6]).length(),l=vi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),an.copy(this);const c=1/a,u=1/o,d=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=d,an.elements[9]*=d,an.elements[10]*=d,t.setFromRotationMatrix(an),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=dn,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r);let g,S;if(l)g=s/(a-s),S=a*s/(a-s);else if(o===dn)g=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===hr)g=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=dn,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r);let g,S;if(l)g=1/(a-s),S=a/(a-s);else if(o===dn)g=-2/(a-s),S=-(a+s)/(a-s);else if(o===hr)g=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Us.prototype.isMatrix4=!0;let pt=Us;const vi=new D,an=new pt,Zh=new D(0,0,0),Kh=new D(1,1,1),kn=new D,Lr=new D,Zt=new D,bl=new pt,Sl=new Wi;class Qn{constructor(e=0,t=0,n=0,r=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";class Qc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $h=0;const xl=new D,bi=new Wi,Rn=new pt,Pr=new D,Ji=new D,Qh=new D,jh=new Wi,wl=new D(1,0,0),Ml=new D(0,1,0),Al=new D(0,0,1),yl={type:"added"},ed={type:"removed"},Si={type:"childadded",child:null},ia={type:"childremoved",child:null};class Et extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new D,t=new Qn,n=new Wi,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new We}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(wl,e)}rotateY(e){return this.rotateOnAxis(Ml,e)}rotateZ(e){return this.rotateOnAxis(Al,e)}translateOnAxis(e,t){return xl.copy(e).applyQuaternion(this.quaternion),this.position.add(xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wl,e)}translateY(e){return this.translateOnAxis(Ml,e)}translateZ(e){return this.translateOnAxis(Al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pr.copy(e):Pr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Ji,Pr,this.up):Rn.lookAt(Pr,Ji,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),bi.setFromRotationMatrix(Rn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yl),Si.child=e,this.dispatchEvent(Si),Si.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ed),ia.child=e,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yl),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,Qh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,jh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Et.DEFAULT_UP=new D(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Nr extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const td={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const m=t.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(td)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function sa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=Gh(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=sa(a,s,e+1/3),this.g=sa(a,s,e),this.b=sa(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=nn){function n(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){const n=jc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return st.workingToColorSpace(zt.copy(this),e),Math.round(je(zt.r*255,0,255))*65536+Math.round(je(zt.g*255,0,255))*256+Math.round(je(zt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(zt.copy(this),t);const n=zt.r,r=zt.g,s=zt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=nn){st.workingToColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,r=zt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Ir);const n=Qs(Vn.h,Ir.h,t),r=Qs(Vn.s,Ir.s,t),s=Qs(Vn.l,Ir.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new et;et.NAMES=jc;class Oo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=t}clone(){return new Oo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Os extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const on=new D,Cn=new D,aa=new D,Ln=new D,xi=new D,wi=new D,El=new D,oa=new D,la=new D,ca=new D,ua=new bt,ha=new bt,da=new bt;class jt{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),on.subVectors(e,t),r.cross(on);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){on.subVectors(r,t),Cn.subVectors(n,t),aa.subVectors(e,t);const a=on.dot(on),o=on.dot(Cn),l=on.dot(aa),c=Cn.dot(Cn),u=Cn.dot(aa),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return ua.setScalar(0),ha.setScalar(0),da.setScalar(0),ua.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ua,s.x),a.addScaledVector(ha,s.y),a.addScaledVector(da,s.z),a}static isFrontFacing(e,t,n,r){return on.subVectors(n,t),Cn.subVectors(e,t),on.cross(Cn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),on.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return jt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;xi.subVectors(r,n),wi.subVectors(s,n),oa.subVectors(e,n);const l=xi.dot(oa),c=wi.dot(oa);if(l<=0&&c<=0)return t.copy(n);la.subVectors(e,r);const u=xi.dot(la),d=wi.dot(la);if(u>=0&&d<=u)return t.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(xi,a);ca.subVectors(e,s);const f=xi.dot(ca),g=wi.dot(ca);if(g>=0&&f<=g)return t.copy(s);const S=f*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(wi,o);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return El.subVectors(s,r),o=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(El,o);const p=1/(m+S+h);return a=S*p,o=h*p,t.copy(n).addScaledVector(xi,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class vr{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(s,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yi),Dr.subVectors(this.max,Yi),Mi.subVectors(e.a,Yi),Ai.subVectors(e.b,Yi),yi.subVectors(e.c,Yi),Wn.subVectors(Ai,Mi),Xn.subVectors(yi,Ai),si.subVectors(Mi,yi);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-si.z,si.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,si.z,0,-si.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-si.y,si.x,0];return!fa(t,Mi,Ai,yi,Dr)||(t=[1,0,0,0,1,0,0,0,1],!fa(t,Mi,Ai,yi,Dr))?!1:(Fr.crossVectors(Wn,Xn),t=[Fr.x,Fr.y,Fr.z],fa(t,Mi,Ai,yi,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Pn=[new D,new D,new D,new D,new D,new D,new D,new D],ln=new D,Ur=new vr,Mi=new D,Ai=new D,yi=new D,Wn=new D,Xn=new D,si=new D,Yi=new D,Dr=new D,Fr=new D,ai=new D;function fa(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ai.fromArray(i,s);const o=r.x*Math.abs(ai.x)+r.y*Math.abs(ai.y)+r.z*Math.abs(ai.z),l=e.dot(ai),c=t.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const yt=new D,Or=new me;let nd=0;class Ut extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Fs(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kc(e,this.array)}}class eu extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tu extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}}const id=new vr,Zi=new D,pa=new D;class Bs{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):id.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zi.subVectors(e,this.center);const t=Zi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Zi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zi.copy(e.center).add(pa)),this.expandByPoint(Zi.copy(e.center).sub(pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rd=0;const tn=new pt,ma=new Et,Ei=new D,Kt=new vr,Ki=new vr,Pt=new D;class Mt extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?tu:eu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return ma.lookAt(e),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(Kt.min,Ki.min),Kt.expandByPoint(Pt),Pt.addVectors(Kt.max,Ki.max),Kt.expandByPoint(Pt)):(Kt.expandByPoint(Ki.min),Kt.expandByPoint(Ki.max))}Kt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Pt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Pt.fromBufferAttribute(o,c),l&&(Ei.fromBufferAttribute(e,c),Pt.add(Ei)),r=Math.max(r,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new D,l[L]=new D;const u=new D,d=new D,h=new D,f=new me,g=new me,S=new me,m=new D,p=new D;function v(L,T,P){c[L]=c[T]=c[P]=1,u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,P),f.fromBufferAttribute(s,L),g.fromBufferAttribute(s,T),S.fromBufferAttribute(s,P),d.sub(u),h.sub(u),g.sub(f),S.sub(f);const N=1/(g.x*S.y-S.x*g.y);isFinite(N)&&(m.copy(d).multiplyScalar(S.y).addScaledVector(h,-g.y).multiplyScalar(N),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-S.x).multiplyScalar(N),o[L].add(m),o[T].add(m),o[P].add(m),l[L].add(p),l[T].add(p),l[P].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,T=x.length;L<T;++L){const P=x[L],N=P.start,I=P.count;for(let R=N,B=N+I;R<B;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const b=new D,E=new D,M=new D,_=new D;function w(L){M.fromBufferAttribute(r,L),_.copy(M);const T=o[L];b.copy(T),b.sub(M.multiplyScalar(M.dot(T))).normalize(),E.crossVectors(_,T);const N=E.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,N)}for(let L=0,T=n.count;L<T;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const r=new D,s=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),S=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Ut(h,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Tl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Tl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Tl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Vt=new D;class Ts{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Fs(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Es("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ts(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Es("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kc(e,this.data.array)}}const ga=new D,ad=new D,od=new We;class Jn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ga.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(ga),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||od.getNormalMatrix(e),r=this.coplanarPoint(ga).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ld=0;class gi extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=sr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Rc,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class cd extends gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ti;const $i=new D,Ri=new D,Ci=new D,Li=new me,Qi=new me,nu=new pt,Br=new D,ji=new D,zr=new D,Rl=new me,_a=new me,Cl=new me;class nS extends Et{constructor(e=new cd){if(super(),this.isSprite=!0,this.type="Sprite",Ti===void 0){Ti=new Mt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sd(t,5);Ti.setIndex([0,1,2,0,2,3]),Ti.setAttribute("position",new Ts(n,3,0,!1)),Ti.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=Ti,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ri.setFromMatrixScale(this.matrixWorld),nu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ci.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ri.multiplyScalar(-Ci.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Hr(Br.set(-.5,-.5,0),Ci,a,Ri,r,s),Hr(ji.set(.5,-.5,0),Ci,a,Ri,r,s),Hr(zr.set(.5,.5,0),Ci,a,Ri,r,s),Rl.set(0,0),_a.set(1,0),Cl.set(1,1);let o=e.ray.intersectTriangle(Br,ji,zr,!1,$i);if(o===null&&(Hr(ji.set(-.5,.5,0),Ci,a,Ri,r,s),_a.set(0,1),o=e.ray.intersectTriangle(Br,zr,ji,!1,$i),o===null))return;const l=e.ray.origin.distanceTo($i);l<e.near||l>e.far||t.push({distance:l,point:$i.clone(),uv:jt.getInterpolation($i,Br,ji,zr,Rl,_a,Cl,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Hr(i,e,t,n,r,s){Li.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Qi.x=s*Li.x-r*Li.y,Qi.y=r*Li.x+s*Li.y):Qi.copy(Li),i.copy(e),i.x+=Qi.x,i.y+=Qi.y,i.applyMatrix4(nu)}const Nn=new D,va=new D,Gr=new D,kr=new D;class iu{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){va.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(va);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=kr.dot(this.direction),l=-kr.dot(Gr),c=kr.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){const S=1/u;d*=S,h*=S,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(va).addScaledVector(Gr,h),f}intersectSphere(e,t){if(e.radius<0)return null;Nn.subVectors(e.center,this.origin);const n=Nn.dot(this.direction),r=Nn.dot(Nn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,S=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,x=n.z-a.z,b=Math.abs(l),E=Math.abs(c),M=Math.abs(u);let _,w,L,T,P,N,I,R,B,G,H,Q;if(b>=E&&b>=M?(L=l,N=d,B=g,Q=p,l>=0?(_=c,w=u,T=h,P=f,I=S,R=m,G=v,H=x):(_=u,w=c,T=f,P=h,I=m,R=S,G=x,H=v)):E>=M?(L=c,N=h,B=S,Q=v,c>=0?(_=u,w=l,T=f,P=d,I=m,R=g,G=x,H=p):(_=l,w=u,T=d,P=f,I=g,R=m,G=p,H=x)):(L=u,N=f,B=m,Q=x,u>=0?(_=l,w=c,T=d,P=h,I=g,R=S,G=p,H=v):(_=c,w=l,T=h,P=d,I=S,R=g,G=v,H=p)),L===0)return null;const z=_/L,k=w/L,Y=1/L,le=T-z*N,Ee=P-k*N,q=I-z*B,ie=R-k*B,ge=G-z*Q,Re=H-k*Q,ne=ge*ie-Re*q,Me=le*Re-Ee*ge,Xe=q*Ee-ie*le;if(r){if(ne<0||Me<0||Xe<0)return null}else if((ne<0||Me<0||Xe<0)&&(ne>0||Me>0||Xe>0))return null;const Pe=ne+Me+Xe;if(Pe===0)return null;const Be=Y*(ne*N+Me*B+Xe*Q);return(Pe>0?Be<0:Be>0)?null:this.at(Be/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ud extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ll=new pt,oi=new iu,Vr=new Bs,Pl=new D,Wr=new D,Xr=new D,qr=new D,ba=new D,Jr=new D,Nl=new D,Yr=new D;class en extends Et{constructor(e=new Mt,t=new ud){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Jr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(ba.fromBufferAttribute(d,e),a?Jr.addScaledVector(ba,u):Jr.addScaledVector(ba.sub(t),u))}t.add(Jr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),oi.copy(e.ray).recast(e.near),!(Vr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Vr,Pl)===null||oi.origin.distanceToSquared(Pl)>(e.far-e.near)**2))&&(Ll.copy(s).invert(),oi.copy(e.ray).applyMatrix4(Ll),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=h.length;g<S;g++){const m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=x;b<E;b+=3){const M=o.getX(b),_=o.getX(b+1),w=o.getX(b+2);r=Zr(this,p,e,n,c,u,d,M,_,w),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){const v=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);r=Zr(this,a,e,n,c,u,d,v,x,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=h.length;g<S;g++){const m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,E=x;b<E;b+=3){const M=b,_=b+1,w=b+2;r=Zr(this,p,e,n,c,u,d,M,_,w),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){const v=m,x=m+1,b=m+2;r=Zr(this,a,e,n,c,u,d,v,x,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function hd(i,e,t,n,r,s,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===ui,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:i}}function Zr(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Wr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,qr);const u=hd(i,e,t,n,Wr,Xr,qr,Nl);if(u){const d=new D;jt.getBarycoord(Nl,Wr,Xr,qr,d),r&&(u.uv=jt.getInterpolatedAttribute(r,o,l,c,d,new me)),s&&(u.uv1=jt.getInterpolatedAttribute(s,o,l,c,d,new me)),a&&(u.normal=jt.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new D,materialIndex:0};jt.getNormal(Wr,Xr,qr,h.normal),u.face=h,u.barycoord=d}return u}class ru extends Nt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Dt,u=Dt,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const li=new Bs,dd=new me(.5,.5),Kr=new D;class fr{constructor(e=new Jn,t=new Jn,n=new Jn,r=new Jn,s=new Jn,a=new Jn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],S=s[9],m=s[10],p=s[11],v=s[12],x=s[13],b=s[14],E=s[15];if(r[0].setComponents(c-a,f-u,p-g,E-v).normalize(),r[1].setComponents(c+a,f+u,p+g,E+v).normalize(),r[2].setComponents(c+o,f+d,p+S,E+x).normalize(),r[3].setComponents(c-o,f-d,p-S,E-x).normalize(),n)r[4].setComponents(l,h,m,b).normalize(),r[5].setComponents(c-l,f-h,p-m,E-b).normalize();else if(r[4].setComponents(c-l,f-h,p-m,E-b).normalize(),t===dn)r[5].setComponents(c+l,f+h,p+m,E+b).normalize();else if(t===hr)r[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){li.center.set(0,0,0);const t=dd.distanceTo(e.center);return li.radius=.7071067811865476+t,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Kr.x=r.normal.x>0?e.max.x:e.min.x,Kr.y=r.normal.y>0?e.max.y:e.min.y,Kr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Il=new pt;class Bo{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Il.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new fr),n[r].setFromProjectionMatrix(Il,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Bo().copy(this)}}class fd extends gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rs=new D,Cs=new D,Ul=new pt,er=new iu,$r=new Bs,Sa=new D,Dl=new D;class pd extends Et{constructor(e=new Mt,t=new fd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Rs.fromBufferAttribute(t,r-1),Cs.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Rs.distanceTo(Cs);e.setAttribute("lineDistance",new at(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),$r.radius+=s,e.ray.intersectsSphere($r)===!1)return;Ul.copy(r).invert(),er.copy(e.ray).applyMatrix4(Ul);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let S=f,m=g-1;S<m;S+=c){const p=u.getX(S),v=u.getX(S+1),x=Qr(this,e,er,l,p,v,S);x&&t.push(x)}if(this.isLineLoop){const S=u.getX(g-1),m=u.getX(f),p=Qr(this,e,er,l,S,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let S=f,m=g-1;S<m;S+=c){const p=Qr(this,e,er,l,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){const S=Qr(this,e,er,l,g-1,f,g-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Qr(i,e,t,n,r,s,a){const o=i.geometry.attributes.position;if(Rs.fromBufferAttribute(o,r),Cs.fromBufferAttribute(o,s),t.distanceSqToSegment(Rs,Cs,Sa,Dl)>n)return;Sa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Sa);if(!(c<e.near||c>e.far))return{distance:c,point:Dl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Fl=new D,Ol=new D;class iS extends pd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Fl.fromBufferAttribute(t,r),Ol.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Fl.distanceTo(Ol);e.setAttribute("lineDistance",new at(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class su extends Nt{constructor(e=[],t=zi,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class md extends Nt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gi extends Nt{constructor(e,t,n=An,r,s,a,o=Dt,l=Dt,c,u=$n,d=1){if(u!==$n&&u!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class au extends Gi{constructor(e,t=An,n=zi,r,s,a=Dt,o=Dt,l,c=$n){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ou extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class br extends Mt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function g(S,m,p,v,x,b,E,M,_,w,L){const T=b/_,P=E/w,N=b/2,I=E/2,R=M/2,B=_+1,G=w+1;let H=0,Q=0;const z=new D;for(let k=0;k<G;k++){const Y=k*P-I;for(let le=0;le<B;le++){const Ee=le*T-N;z[S]=Ee*v,z[m]=Y*x,z[p]=R,c.push(z.x,z.y,z.z),z[S]=0,z[m]=0,z[p]=M>0?1:-1,u.push(z.x,z.y,z.z),d.push(le/_),d.push(1-k/w),H+=1}}for(let k=0;k<w;k++)for(let Y=0;Y<_;Y++){const le=h+Y+B*k,Ee=h+Y+B*(k+1),q=h+(Y+1)+B*(k+1),ie=h+(Y+1)+B*k;l.push(le,Ee,ie),l.push(Ee,q,ie),Q+=6}o.addGroup(f,Q,L),f+=Q,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class lu extends Mt{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=n*2+s,S=r+1,m=new D,p=new D;for(let v=0;v<=g;v++){let x=0,b=0,E=0,M=0;if(v<=n){const L=v/n,T=L*Math.PI/2;b=-u-e*Math.cos(T),E=e*Math.sin(T),M=-e*Math.cos(T),x=L*d}else if(v<=n+s){const L=(v-n)/s;b=-u+L*t,E=e,M=0,x=d+L*h}else{const L=(v-n-s)/n,T=L*Math.PI/2;b=u+e*Math.sin(T),E=e*Math.cos(T),M=e*Math.sin(T),x=d+h+L*d}const _=Math.max(0,Math.min(1,x/f));let w=0;v===0?w=.5/r:v===g&&(w=-.5/r);for(let L=0;L<=r;L++){const T=L/r,P=T*Math.PI*2,N=Math.sin(P),I=Math.cos(P);p.x=-E*I,p.y=b,p.z=E*N,o.push(p.x,p.y,p.z),m.set(-E*I,M,E*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+w,_)}if(v>0){const L=(v-1)*S;for(let T=0;T<r;T++){const P=L+T,N=L+T+1,I=v*S+T,R=v*S+T+1;a.push(P,N,I),a.push(N,R,I)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class cu extends Mt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],f=[];let g=0;const S=[],m=n/2;let p=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function v(){const b=new D,E=new D;let M=0;const _=(t-e)/n;for(let w=0;w<=s;w++){const L=[],T=w/s,P=T*(t-e)+e;for(let N=0;N<=r;N++){const I=N/r,R=I*l+o,B=Math.sin(R),G=Math.cos(R);E.x=P*B,E.y=-T*n+m,E.z=P*G,d.push(E.x,E.y,E.z),b.set(B,_,G).normalize(),h.push(b.x,b.y,b.z),f.push(I,1-T),L.push(g++)}S.push(L)}for(let w=0;w<r;w++)for(let L=0;L<s;L++){const T=S[L][w],P=S[L+1][w],N=S[L+1][w+1],I=S[L][w+1];(e>0||L!==0)&&(u.push(T,P,I),M+=3),(t>0||L!==s-1)&&(u.push(P,N,I),M+=3)}c.addGroup(p,M,0),p+=M}function x(b){const E=g,M=new me,_=new D;let w=0;const L=b===!0?e:t,T=b===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,m*T,0),h.push(0,T,0),f.push(.5,.5),g++;const P=g;for(let N=0;N<=r;N++){const R=N/r*l+o,B=Math.cos(R),G=Math.sin(R);_.x=L*G,_.y=m*T,_.z=L*B,d.push(_.x,_.y,_.z),h.push(0,T,0),M.x=B*.5+.5,M.y=G*.5*T+.5,f.push(M.x,M.y),g++}for(let N=0;N<r;N++){const I=E+N,R=P+N;b===!0?u.push(R,R+1,I):u.push(R+1,R,I),w+=3}c.addGroup(p,w,b===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sr extends Mt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new D,b=new D,E=new D;for(let M=0;M<t.length;M+=3)f(t[M+0],x),f(t[M+1],b),f(t[M+2],E),l(x,b,E,v)}function l(v,x,b,E){const M=E+1,_=[];for(let w=0;w<=M;w++){_[w]=[];const L=v.clone().lerp(b,w/M),T=x.clone().lerp(b,w/M),P=M-w;for(let N=0;N<=P;N++)N===0&&w===M?_[w][N]=L:_[w][N]=L.clone().lerp(T,N/P)}for(let w=0;w<M;w++)for(let L=0;L<2*(M-w)-1;L++){const T=Math.floor(L/2);L%2===0?(h(_[w][T+1]),h(_[w+1][T]),h(_[w][T])):(h(_[w][T+1]),h(_[w+1][T+1]),h(_[w+1][T]))}}function c(v){const x=new D;for(let b=0;b<s.length;b+=3)x.x=s[b+0],x.y=s[b+1],x.z=s[b+2],x.normalize().multiplyScalar(v),s[b+0]=x.x,s[b+1]=x.y,s[b+2]=x.z}function u(){const v=new D;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];const b=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(b,1-E)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){const x=a[v+0],b=a[v+2],E=a[v+4],M=Math.max(x,b,E),_=Math.min(x,b,E);M>.9&&_<.1&&(x<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function f(v,x){const b=v*3;x.x=e[b+0],x.y=e[b+1],x.z=e[b+2]}function g(){const v=new D,x=new D,b=new D,E=new D,M=new me,_=new me,w=new me;for(let L=0,T=0;L<s.length;L+=9,T+=6){v.set(s[L+0],s[L+1],s[L+2]),x.set(s[L+3],s[L+4],s[L+5]),b.set(s[L+6],s[L+7],s[L+8]),M.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),E.copy(v).add(x).add(b).divideScalar(3);const P=m(E);S(M,T+0,v,P),S(_,T+2,x,P),S(w,T+4,b,P)}}function S(v,x,b,E){E<0&&v.x===1&&(a[x]=v.x-1),b.x===0&&b.z===0&&(a[x]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.vertices,e.indices,e.radius,e.detail)}}class uu extends Sr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new uu(e.radius,e.detail)}}const jr=new D,es=new D,xa=new D,ts=new jt;class rS extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(_s*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h=new Map,f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:S,b:m,c:p}=ts;if(S.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),ts.getNormal(xa),d[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){const x=(v+1)%3,b=d[v],E=d[x],M=ts[u[v]],_=ts[u[x]],w=`${b}_${E}`,L=`${E}_${b}`,T=h.get(L);T?(xa.dot(T.normal)<=s&&(f.push(M.x,M.y,M.z),f.push(_.x,_.y,_.z)),h.set(L,null)):h.has(w)||h.set(w,{index0:c[v],index1:c[x],normal:xa.clone()})}}for(const g of h.values())if(g){const{index0:S,index1:m}=g;jr.fromBufferAttribute(o,S),es.fromBufferAttribute(o,m),f.push(jr.x,jr.y,jr.z),f.push(es.x,es.y,es.z)}this.setAttribute("position",new at(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],h=n[r+1]-u,f=(a-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new me:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,r=[],s=[],a=[],o=new D,l=new pt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(je(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(je(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class zo extends En{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gd extends zo{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ho(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,r(a,o,h,f)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const Bl=new D,zl=new D,wa=new Ho,Ma=new Ho,Aa=new Ho;class _d extends En{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(zl.subVectors(r[0],r[1]).add(r[0]),c=zl);const d=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Bl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Bl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),wa.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,S,m),Ma.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,S,m),Aa.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,S,m)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Ma.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Aa.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(wa.calc(l),Ma.calc(l),Aa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hl(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function vd(i,e){const t=1-i;return t*t*e}function bd(i,e){return 2*(1-i)*i*e}function Sd(i,e){return i*i*e}function ar(i,e,t,n){return vd(i,e)+bd(i,t)+Sd(i,n)}function xd(i,e){const t=1-i;return t*t*t*e}function wd(i,e){const t=1-i;return 3*t*t*i*e}function Md(i,e){return 3*(1-i)*i*i*e}function Ad(i,e){return i*i*i*e}function or(i,e,t,n,r){return xd(i,e)+wd(i,t)+Md(i,n)+Ad(i,r)}class hu extends En{constructor(e=new me,t=new me,n=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new me){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(or(e,r.x,s.x,a.x,o.x),or(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yd extends En{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(or(e,r.x,s.x,a.x,o.x),or(e,r.y,s.y,a.y,o.y),or(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class du extends En{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ed extends En{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fu extends En{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ar(e,r.x,s.x,a.x),ar(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Td extends En{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ar(e,r.x,s.x,a.x),ar(e,r.y,s.y,a.y),ar(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pu extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(Hl(o,l.x,c.x,u.x,d.x),Hl(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new me().fromArray(r))}return this}}var vo=Object.freeze({__proto__:null,ArcCurve:gd,CatmullRomCurve3:_d,CubicBezierCurve:hu,CubicBezierCurve3:yd,EllipseCurve:zo,LineCurve:du,LineCurve3:Ed,QuadraticBezierCurve:fu,QuadraticBezierCurve3:Td,SplineCurve:pu});class Rd extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new vo[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Gl extends Rd{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new du(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new fu(this.currentPoint.clone(),new me(e,t),new me(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new hu(this.currentPoint.clone(),new me(e,t),new me(n,r),new me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new pu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){const c=new zo(e,t,n,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Cd extends Gl{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Gl().fromJSON(r))}return this}}function Ld(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=mu(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Dd(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let h=t;h<r;h+=t){const f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return pr(s,a,t,o,l,c,0),a}function mu(i,e,t,n,r){let s;if(r===qd(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=kl(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=kl(a/n|0,i[a],i[a+1],s);return s&&ki(s,s.next)&&(gr(s),s=s.next),s}function fi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ki(t,t.next)||St(t.prev,t,t.next)===0)){if(gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Hd(i,n,r,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Nd(i,n,r,s):Pd(i)){e.push(l.i,i.i,c.i),gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Id(fi(i),e),pr(i,e,t,n,r,s,2)):a===2&&Ud(i,e,t,n,r,s):pr(fi(i),e,t,n,r,s,1);break}}}function Pd(i){const e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,s,a),d=Math.min(o,l,c),h=Math.max(r,s,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&ir(r,o,s,l,a,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Nd(i,e,t,n){const r=i.prev,s=i,a=i.next;if(St(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),S=Math.max(o,l,c),m=Math.max(u,d,h),p=bo(f,g,e,t,n),v=bo(S,m,e,t,n);let x=i.prevZ,b=i.nextZ;for(;x&&x.z>=p&&b&&b.z<=v;){if(x.x>=f&&x.x<=S&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&ir(o,u,l,d,c,h,x.x,x.y)&&St(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=f&&b.x<=S&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&ir(o,u,l,d,c,h,b.x,b.y)&&St(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=S&&x.y>=g&&x.y<=m&&x!==r&&x!==a&&ir(o,u,l,d,c,h,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=S&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&ir(o,u,l,d,c,h,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Id(i,e){let t=i;do{const n=t.prev,r=t.next.next;!ki(n,r)&&_u(n,t,t.next,r)&&mr(n,r)&&mr(r,n)&&(e.push(n.i,t.i,r.i),gr(t),gr(t.next),t=i=r),t=t.next}while(t!==i);return fi(t)}function Ud(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vd(a,o)){let l=vu(a,o);a=fi(a,a.next),l=fi(l,l.next),pr(a,e,t,n,r,s,0),pr(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Dd(i,e,t,n){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=mu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(kd(c))}r.sort(Fd);for(let s=0;s<r.length;s++)t=Od(r[s],t);return t}function Fd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Od(i,e){const t=Bd(i,e);if(!t)return e;const n=vu(t,i);return fi(n,n.next),fi(t,t.next)}function Bd(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,a;if(ki(i,t))return t;do{if(ki(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gu(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const d=Math.abs(r-t.y)/(n-t.x);mr(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&zd(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function zd(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Hd(i,e,t,n){let r=i;do r.z===0&&(r.z=bo(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Gd(r)}function Gd(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function bo(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gu(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function ir(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&gu(i,e,t,n,r,s,a,o)}function Vd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wd(i,e)&&(mr(i,e)&&mr(e,i)&&Xd(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||ki(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ki(i,e){return i.x===e.x&&i.y===e.y}function _u(i,e,t,n){const r=is(St(i,e,t)),s=is(St(i,e,n)),a=is(St(t,n,i)),o=is(St(t,n,e));return!!(r!==s&&a!==o||r===0&&ns(i,t,e)||s===0&&ns(i,n,e)||a===0&&ns(t,i,n)||o===0&&ns(t,e,n))}function ns(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function is(i){return i>0?1:i<0?-1:0}function Wd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_u(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mr(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Xd(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vu(i,e){const t=So(i.i,i.x,i.y),n=So(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function kl(i,e,t,n){const r=So(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function So(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qd(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class Jd{static triangulate(e,t,n=2){return Ld(e,t,n)}}class Di{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Di.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Vl(e),Wl(n,e);let a=e.length;t.forEach(Vl);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Wl(n,t[l]);const o=Jd.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Vl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class bu extends Mt{constructor(e=new Cd([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new at(r,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Yd;let x,b=!1,E,M,_,w;if(p){x=p.getSpacedPoints(u),b=!0,h=!1;const j=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(u,j),M=new D,_=new D,w=new D}h||(m=0,f=0,g=0,S=0);const L=o.extractPoints(c);let T=L.shape;const P=L.holes;if(!Di.isClockWise(T)){T=T.reverse();for(let j=0,se=P.length;j<se;j++){const ae=P[j];Di.isClockWise(ae)&&(P[j]=ae.reverse())}}function I(j){const ae=10000000000000001e-36;let xe=j[0];for(let ce=1;ce<=j.length;ce++){const Ve=ce%j.length,Ue=j[Ve],Ye=Ue.x-xe.x,Ke=Ue.y-xe.y,tt=Ye*Ye+Ke*Ke,O=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(xe.x),Math.abs(xe.y)),_t=ae*O*O;if(tt<=_t){j.splice(Ve,1),ce--;continue}xe=Ue}}I(T),P.forEach(I);const R=P.length,B=T;for(let j=0;j<R;j++){const se=P[j];T=T.concat(se)}function G(j,se,ae){return se||lt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(se,ae)}const H=T.length;function Q(j,se,ae){let xe,ce,Ve;const Ue=j.x-se.x,Ye=j.y-se.y,Ke=ae.x-j.x,tt=ae.y-j.y,O=Ue*Ue+Ye*Ye,_t=Ue*tt-Ye*Ke;if(Math.abs(_t)>Number.EPSILON){const Je=Math.sqrt(O),ct=Math.sqrt(Ke*Ke+tt*tt),fe=se.x-Ye/Je,ft=se.y+Ue/Je,Fe=ae.x-tt/ct,Ge=ae.y+Ke/ct,C=((Fe-fe)*tt-(Ge-ft)*Ke)/(Ue*tt-Ye*Ke);xe=fe+Ue*C-j.x,ce=ft+Ye*C-j.y;const A=xe*xe+ce*ce;if(A<=2)return new me(xe,ce);Ve=Math.sqrt(A/2)}else{let Je=!1;Ue>Number.EPSILON?Ke>Number.EPSILON&&(Je=!0):Ue<-Number.EPSILON?Ke<-Number.EPSILON&&(Je=!0):Math.sign(Ye)===Math.sign(tt)&&(Je=!0),Je?(xe=-Ye,ce=Ue,Ve=Math.sqrt(O)):(xe=Ue,ce=Ye,Ve=Math.sqrt(O/2))}return new me(xe/Ve,ce/Ve)}const z=[];for(let j=0,se=B.length,ae=se-1,xe=j+1;j<se;j++,ae++,xe++)ae===se&&(ae=0),xe===se&&(xe=0),z[j]=Q(B[j],B[ae],B[xe]);const k=[];let Y,le=z.concat();for(let j=0,se=R;j<se;j++){const ae=P[j];Y=[];for(let xe=0,ce=ae.length,Ve=ce-1,Ue=xe+1;xe<ce;xe++,Ve++,Ue++)Ve===ce&&(Ve=0),Ue===ce&&(Ue=0),Y[xe]=Q(ae[xe],ae[Ve],ae[Ue]);k.push(Y),le=le.concat(Y)}let Ee;if(m===0)Ee=Di.triangulateShape(B,P);else{const j=[],se=[];for(let ae=0;ae<m;ae++){const xe=ae/m,ce=f*Math.cos(xe*Math.PI/2),Ve=g*Math.sin(xe*Math.PI/2)+S;for(let Ue=0,Ye=B.length;Ue<Ye;Ue++){const Ke=G(B[Ue],z[Ue],Ve);Me(Ke.x,Ke.y,-ce),xe===0&&j.push(Ke)}for(let Ue=0,Ye=R;Ue<Ye;Ue++){const Ke=P[Ue];Y=k[Ue];const tt=[];for(let O=0,_t=Ke.length;O<_t;O++){const Je=G(Ke[O],Y[O],Ve);Me(Je.x,Je.y,-ce),xe===0&&tt.push(Je)}xe===0&&se.push(tt)}}Ee=Di.triangulateShape(j,se)}const q=Ee.length,ie=g+S;for(let j=0;j<H;j++){const se=h?G(T[j],le[j],ie):T[j];b?(_.copy(E.normals[0]).multiplyScalar(se.x),M.copy(E.binormals[0]).multiplyScalar(se.y),w.copy(x[0]).add(_).add(M),Me(w.x,w.y,w.z)):Me(se.x,se.y,0)}for(let j=1;j<=u;j++)for(let se=0;se<H;se++){const ae=h?G(T[se],le[se],ie):T[se];b?(_.copy(E.normals[j]).multiplyScalar(ae.x),M.copy(E.binormals[j]).multiplyScalar(ae.y),w.copy(x[j]).add(_).add(M),Me(w.x,w.y,w.z)):Me(ae.x,ae.y,d/u*j)}for(let j=m-1;j>=0;j--){const se=j/m,ae=f*Math.cos(se*Math.PI/2),xe=g*Math.sin(se*Math.PI/2)+S;for(let ce=0,Ve=B.length;ce<Ve;ce++){const Ue=G(B[ce],z[ce],xe);Me(Ue.x,Ue.y,d+ae)}for(let ce=0,Ve=P.length;ce<Ve;ce++){const Ue=P[ce];Y=k[ce];for(let Ye=0,Ke=Ue.length;Ye<Ke;Ye++){const tt=G(Ue[Ye],Y[Ye],xe);b?Me(tt.x,tt.y+x[u-1].y,x[u-1].x+ae):Me(tt.x,tt.y,d+ae)}}}ge(),Re();function ge(){const j=r.length/3;if(h){let se=0,ae=H*se;for(let xe=0;xe<q;xe++){const ce=Ee[xe];Xe(ce[2]+ae,ce[1]+ae,ce[0]+ae)}se=u+m*2,ae=H*se;for(let xe=0;xe<q;xe++){const ce=Ee[xe];Xe(ce[0]+ae,ce[1]+ae,ce[2]+ae)}}else{for(let se=0;se<q;se++){const ae=Ee[se];Xe(ae[2],ae[1],ae[0])}for(let se=0;se<q;se++){const ae=Ee[se];Xe(ae[0]+H*u,ae[1]+H*u,ae[2]+H*u)}}n.addGroup(j,r.length/3-j,0)}function Re(){const j=r.length/3;let se=0;ne(B,se),se+=B.length;for(let ae=0,xe=P.length;ae<xe;ae++){const ce=P[ae];ne(ce,se),se+=ce.length}n.addGroup(j,r.length/3-j,1)}function ne(j,se){let ae=j.length;for(;--ae>=0;){const xe=ae;let ce=ae-1;ce<0&&(ce=j.length-1);for(let Ve=0,Ue=u+m*2;Ve<Ue;Ve++){const Ye=H*Ve,Ke=H*(Ve+1),tt=se+xe+Ye,O=se+ce+Ye,_t=se+ce+Ke,Je=se+xe+Ke;Pe(tt,O,_t,Je)}}}function Me(j,se,ae){l.push(j),l.push(se),l.push(ae)}function Xe(j,se,ae){Be(j),Be(se),Be(ae);const xe=r.length/3,ce=v.generateTopUV(n,r,xe-3,xe-2,xe-1);ze(ce[0]),ze(ce[1]),ze(ce[2])}function Pe(j,se,ae,xe){Be(j),Be(se),Be(xe),Be(se),Be(ae),Be(xe);const ce=r.length/3,Ve=v.generateSideWallUV(n,r,ce-6,ce-3,ce-2,ce-1);ze(Ve[0]),ze(Ve[1]),ze(Ve[3]),ze(Ve[1]),ze(Ve[2]),ze(Ve[3])}function Be(j){r.push(l[j*3+0]),r.push(l[j*3+1]),r.push(l[j*3+2])}function ze(j){s.push(j.x),s.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zd(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vo[r.type]().fromJSON(r)),new bu(n,e.options)}}const Yd={generateTopUV:function(i,e,t,n,r){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new me(s,a),new me(o,l),new me(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[r*3],f=e[r*3+1],g=e[r*3+2],S=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-d),new me(h,1-g),new me(S,1-p)]:[new me(o,1-l),new me(u,1-d),new me(f,1-g),new me(m,1-p)]}};function Zd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Go extends Sr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Go(e.radius,e.detail)}}class Su extends Sr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Su(e.radius,e.detail)}}class xr extends Mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],S=[],m=[];for(let p=0;p<u;p++){const v=p*h-a;for(let x=0;x<c;x++){const b=x*d-s;g.push(b,-v,0),S.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const x=v+c*p,b=v+c*(p+1),E=v+1+c*(p+1),M=v+1+c*p;f.push(x,b,M),f.push(b,E,M)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(S,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.width,e.height,e.widthSegments,e.heightSegments)}}class xu extends Mt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new D,h=new D,f=[],g=[],S=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n,b=a+x*o,E=e*Math.cos(b),M=Math.sqrt(e*e-E*E);let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const L=w/t,T=r+L*s;d.x=-M*Math.cos(T),d.y=E,d.z=M*Math.sin(T),g.push(d.x,d.y,d.z),h.copy(d).normalize(),S.push(h.x,h.y,h.z),m.push(L+_,1-x),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const x=u[p][v+1],b=u[p][v],E=u[p+1][v],M=u[p+1][v+1];(p!==0||a>0)&&f.push(x,b,M),(p!==n-1||l<Math.PI)&&f.push(b,E,M)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(S,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wu extends Mt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],d=[],h=new D,f=new D,g=new D;for(let S=0;S<=n;S++){const m=a+S/n*o;for(let p=0;p<=r;p++){const v=p/r*s;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/r),d.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=r;m++){const p=(r+1)*S+m-1,v=(r+1)*(S-1)+m-1,x=(r+1)*(S-1)+m,b=(r+1)*S+m;l.push(p,v,b),l.push(v,x,b)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Vi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Xl(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Xl(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Wt(i){const e={};for(let t=0;t<i.length;t++){const n=Vi(i[t]);for(const r in n)e[r]=n[r]}return e}function Xl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const $d={clone:Vi,merge:Wt};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=Kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(r.value);break;case"v2":this.uniforms[n].value=new me().fromArray(r.value);break;case"v3":this.uniforms[n].value=new D().fromArray(r.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new We().fromArray(r.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ef extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ko extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tf extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nf extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ya={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ql(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ql(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ql(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class rf{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sf=new rf;class Vo{constructor(e){this.manager=e!==void 0?e:sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pi=new WeakMap;class af extends Vo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ya.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Pi.get(a);d===void 0&&(d=[],Pi.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=dr("img");function l(){u(),t&&t(this);const d=Pi.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}Pi.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),ya.remove(`image:${e}`);const h=Pi.get(this)||[];for(let f=0;f<h.length;f++){const g=h[f];g.onError&&g.onError(d)}Pi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ya.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Au extends Vo{constructor(e){super(e)}load(e,t,n,r){const s=new Nt,a=new af(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Wo extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class yu extends Wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ea=new pt,Jl=new D,Yl=new D;class Eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Qt,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jl),Yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ea,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rs=new D,ss=new Wi,mn=new D;class Tu extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rs,ss,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ss,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(rs,ss,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ss,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qn=new D,Zl=new me,Kl=new me;class $t extends Tu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,Zl,Kl),t.subVectors(Kl,Zl)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_s*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class of extends Eu{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}}class sS extends Wo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class zs extends Tu{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lf extends Eu{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ru extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new lf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ni=-90,Ii=1;class xo extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $t(Ni,Ii,e,t);r.layers=this.layers,this.add(r);const s=new $t(Ni,Ii,e,t);s.layers=this.layers,this.add(s);const a=new $t(Ni,Ii,e,t);a.layers=this.layers,this.add(a);const o=new $t(Ni,Ii,e,t);o.layers=this.layers,this.add(o);const l=new $t(Ni,Ii,e,t);l.layers=this.layers,this.add(l);const c=new $t(Ni,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class cf extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function $l(i,e,t,n){const r=uf(n);switch(t){case kc:return i*e;case Ds:return i*e/r.components*r.byteLength;case Io:return i*e/r.components*r.byteLength;case di:return i*e*2/r.components*r.byteLength;case Uo:return i*e*2/r.components*r.byteLength;case Vc:return i*e*3/r.components*r.byteLength;case bn:return i*e*4/r.components*r.byteLength;case Do:return i*e*4/r.components*r.byteLength;case ds:case fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ps:case ms:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:case ka:return Math.max(i,16)*Math.max(e,8)/4;case za:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Va:case Wa:case qa:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case ws:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case co:case uo:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ms:case mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uf(i){switch(i){case Qt:case Bc:return{byteLength:1,components:1};case ur:case zc:case yn:return{byteLength:2,components:1};case Po:case No:return{byteLength:2,components:4};case An:case Lo:case vn:return{byteLength:4,components:1};case Hc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Co}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Co);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cu(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function hf(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],S=d[f];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++h,d[h]=S)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const S=d[f];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ef=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ff=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ip=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,up=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,am=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Sm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Am=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ym=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Em=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Lm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Im=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:_f,aomap_fragment:vf,aomap_pars_fragment:bf,batching_pars_vertex:Sf,batching_vertex:xf,begin_vertex:wf,beginnormal_vertex:Mf,bsdfs:Af,iridescence_fragment:yf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Lf,color_fragment:Pf,color_pars_fragment:Nf,color_pars_vertex:If,color_vertex:Uf,common:Df,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Of,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:Hf,colorspace_fragment:Gf,colorspace_pars_fragment:kf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:Jf,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Kf,fog_pars_fragment:$f,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:jf,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:rp,lights_toon_pars_fragment:sp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:up,lights_fragment_maps:hp,lights_fragment_end:dp,lightprobes_pars_fragment:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:_p,map_fragment:vp,map_pars_fragment:bp,map_particle_fragment:Sp,map_particle_pars_fragment:xp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:Ap,morphcolor_vertex:yp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Tp,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Lp,normal_pars_fragment:Pp,normal_pars_vertex:Np,normal_vertex:Ip,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Bp,opaque_fragment:zp,packing:Hp,premultiplied_alpha_fragment:Gp,project_vertex:kp,dithering_fragment:Vp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:Yp,shadowmap_vertex:Zp,shadowmask_pars_fragment:Kp,skinbase_vertex:$p,skinning_pars_vertex:Qp,skinning_vertex:jp,skinnormal_vertex:em,specularmap_fragment:tm,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:rm,transmission_fragment:sm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:um,background_vert:hm,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:_m,depth_frag:vm,distance_vert:bm,distance_frag:Sm,equirect_vert:xm,equirect_frag:wm,linedashed_vert:Mm,linedashed_frag:Am,meshbasic_vert:ym,meshbasic_frag:Em,meshlambert_vert:Tm,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Lm,meshnormal_vert:Pm,meshnormal_frag:Nm,meshphong_vert:Im,meshphong_frag:Um,meshphysical_vert:Dm,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:zm,points_frag:Hm,shadow_vert:Gm,shadow_frag:km,sprite_vert:Vm,sprite_frag:Wm},ye={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},_n={basic:{uniforms:Wt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Wt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Wt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Wt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Wt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new et(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Wt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Wt([ye.points,ye.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Wt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Wt([ye.common,ye.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Wt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Wt([ye.sprite,ye.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Wt([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Wt([ye.lights,ye.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};_n.physical={uniforms:Wt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const as={r:0,b:0,g:0},Xm=new pt,Lu=new We;Lu.set(-1,0,0,0,1,0,0,0,1);function qm(i,e,t,n,r,s){const a=new et(0);let o=r===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){const b=v.backgroundBlurriness>0;x=e.get(x,b)}return x}function g(v){let x=!1;const b=f(v);b===null?m(a,o):b&&b.isColor&&(m(b,1),x=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(v,x){const b=f(x);b&&b.isCubeTexture?(c===void 0&&(c=new en(new br(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Vi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(x.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lu),c.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,(u!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new en(new xr(2,2),new zn({name:"BackgroundMaterial",uniforms:Vi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(as,Mu(i)),t.buffers.color.setClear(as.r,as.g,as.b,x,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),o=x,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:S,dispose:p}}function Jm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(P,N,I,R,B){let G=!1;const H=d(P,R,I,N);s!==H&&(s=H,c(s.object)),G=f(P,R,I,B),G&&g(P,R,I,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(P,N,I,R),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,N,I,R){const B=R.wireframe===!0;let G=n[N.id];G===void 0&&(G={},n[N.id]=G);const H=P.isInstancedMesh===!0?P.id:0;let Q=G[H];Q===void 0&&(Q={},G[H]=Q);let z=Q[I.id];z===void 0&&(z={},Q[I.id]=z);let k=z[B];return k===void 0&&(k=h(l()),z[B]=k),k}function h(P){const N=[],I=[],R=[];for(let B=0;B<t;B++)N[B]=0,I[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:R,object:P,attributes:{},index:null}}function f(P,N,I,R){const B=s.attributes,G=N.attributes;let H=0;const Q=I.getAttributes();for(const z in Q)if(Q[z].location>=0){const Y=B[z];let le=G[z];if(le===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(le=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(le=P.instanceColor)),Y===void 0||Y.attribute!==le||le&&Y.data!==le.data)return!0;H++}return s.attributesNum!==H||s.index!==R}function g(P,N,I,R){const B={},G=N.attributes;let H=0;const Q=I.getAttributes();for(const z in Q)if(Q[z].location>=0){let Y=G[z];Y===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));const le={};le.attribute=Y,Y&&Y.data&&(le.data=Y.data),B[z]=le,H++}s.attributes=B,s.attributesNum=H,s.index=R}function S(){const P=s.newAttributes;for(let N=0,I=P.length;N<I;N++)P[N]=0}function m(P){p(P,0)}function p(P,N){const I=s.newAttributes,R=s.enabledAttributes,B=s.attributeDivisors;I[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),B[P]!==N&&(i.vertexAttribDivisor(P,N),B[P]=N)}function v(){const P=s.newAttributes,N=s.enabledAttributes;for(let I=0,R=N.length;I<R;I++)N[I]!==P[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function x(P,N,I,R,B,G,H){H===!0?i.vertexAttribIPointer(P,N,I,B,G):i.vertexAttribPointer(P,N,I,R,B,G)}function b(P,N,I,R){S();const B=R.attributes,G=I.getAttributes(),H=N.defaultAttributeValues;for(const Q in G){const z=G[Q];if(z.location>=0){let k=B[Q];if(k===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){const Y=k.normalized,le=k.itemSize,Ee=e.get(k);if(Ee===void 0)continue;const q=Ee.buffer,ie=Ee.type,ge=Ee.bytesPerElement,Re=ie===i.INT||ie===i.UNSIGNED_INT||k.gpuType===Lo;if(k.isInterleavedBufferAttribute){const ne=k.data,Me=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Xe=k.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let Pe=0;Pe<z.locationSize;Pe++)p(z.location+Pe,ne.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Pe=0;Pe<z.locationSize;Pe++)m(z.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Pe=0;Pe<z.locationSize;Pe++)x(z.location+Pe,le/z.locationSize,ie,Y,Me*ge,(Xe+le/z.locationSize*Pe)*ge,Re)}else{if(k.isInstancedBufferAttribute){for(let ne=0;ne<z.locationSize;ne++)p(z.location+ne,k.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ne=0;ne<z.locationSize;ne++)m(z.location+ne);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ne=0;ne<z.locationSize;ne++)x(z.location+ne,le/z.locationSize,ie,Y,le*ge,le/z.locationSize*ne*ge,Re)}}else if(H!==void 0){const Y=H[Q];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(z.location,Y);break;case 3:i.vertexAttrib3fv(z.location,Y);break;case 4:i.vertexAttrib4fv(z.location,Y);break;default:i.vertexAttrib1fv(z.location,Y)}}}}v()}function E(){L();for(const P in n){const N=n[P];for(const I in N){const R=N[I];for(const B in R){const G=R[B];for(const H in G)u(G[H].object),delete G[H];delete R[B]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;const N=n[P.id];for(const I in N){const R=N[I];for(const B in R){const G=R[B];for(const H in G)u(G[H].object),delete G[H];delete R[B]}}delete n[P.id]}function _(P){for(const N in n){const I=n[N];for(const R in I){const B=I[R];if(B[P.id]===void 0)continue;const G=B[P.id];for(const H in G)u(G[H].object),delete G[H];delete B[P.id]}}}function w(P){for(const N in n){const I=n[N],R=P.isInstancedMesh===!0?P.id:0,B=I[R];if(B!==void 0){for(const G in B){const H=B[G];for(const Q in H)u(H[Q].object),delete H[Q];delete B[G]}delete I[R],Object.keys(I).length===0&&delete n[N]}}}function L(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:v}}function Ym(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Zm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Qt&&_!==vn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:b,maxSamples:E,samples:M}}function Km(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Jn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const v=s?0:n,x=v*4;let b=p.clippingState||null;l.value=b,b=u(g,h,x,f);for(let E=0;E!==x;++E)b[E]=t[E];p.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){const S=d!==null?d.length:0;let m=null;if(S!==0){if(m=l.value,g!==!0||m===null){const p=f+S*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=f;x!==S;++x,b+=4)a.copy(d[x]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}class Xo extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new br(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Oi});s.uniforms.tEquirect.value=t;const a=new en(r,s),o=t.minFilter;return t.minFilter===Fn&&(t.minFilter=Xt),new xo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const Ql=256,$m=3,Qm=20,Pu=256,Nu=16,jm=3,e0=new D,t0=new et;class Ls{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xo(1,10,null),this._boxMesh=new en(new br(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=e0}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(t0));const m=new xo(n,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ql,kh(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===cr?this._setSize(e.image.length===0?Ql:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=jl(e,!1,!1),n=Math.log2(e)-$m;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zi||e.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=tc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ec()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=n0(),this._integrationMaterial=i0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Nu);for(let a=0;a<=n;a++){const o=Ls.lodToRoughness(a,n);if(a>n-jm)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Pu*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r0());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function jl(i,e,t){return new Xo(i,{minFilter:Fn,generateMipmaps:e,type:yn,colorSpace:As,depthBuffer:t})}function wr(i,e,t){return new zn({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Jt,blending:Oi,depthTest:!1,depthWrite:!1})}function n0(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function i0(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function r0(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ec(){return wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tc(){return wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s0(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===Ys||f===Zs)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const S=new Xo(g.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===Ys||f===Zs,S=f===zi||f===cr;if(g||S){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Ls(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const v=h.image;return g&&v&&v.height>0||S&&v&&l(v)?(n===null&&(n=new Ls(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Ys?h.mapping=zi:f===Zs&&(h.mapping=cr),h}function l(h){let f=0;const g=6;for(let S=0;S<g;S++)h[S]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function a0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&gs("WebGLRenderer: "+n+" extension not supported."),r}}}function o0(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const S=s.get(g);S&&(e.remove(S),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(g){const S=g.attributes;for(const m in S)e.update(S[m],i.ARRAY_BUFFER)}function d(g){const S=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const v=S!==null?S.array.length:m.array.length/3-1,x=m.count>=65535?tu:eu,b=new x(Math.ceil(v/3)*6,1),E=b.array;if(S!==null){const _=S.array;p=S.version;for(let w=0,L=0;w<v;w+=3){const T=_[w+0],P=_[w+1],N=_[w+2];E[L++]=T,E[L++]=P,E[L++]=P,E[L++]=N,E[L++]=N,E[L++]=T}}else{p=m.version;for(let _=0,w=0;_<v;_+=3){const L=_+0,T=_+1,P=_+2;E[w++]=L,E[w++]=T,E[w++]=T,E[w++]=P,E[w++]=P,E[w++]=L}}b.version=p;const M=s.get(g);M&&e.remove(M),s.set(g,b)}function h(g){const S=s.get(g);if(S){const m=g.index;m!==null&&S.version<m.version&&d(g)}else d(g);return s.get(g)}function f(){for(const g in r){const S=r[g].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function l0(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,s,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,s,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let S=0;for(let m=0;m<f;m++)S+=h[m];t.update(S,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function c0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function u0(i,e,t){const n=new WeakMap,r=new bt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),S===!0&&(x=3);let b=o.attributes.position.count*x,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const M=new Float32Array(b*E*4*d),_=new $c(M,b,E,d);_.type=vn,_.needsUpdate=!0;const w=x*4;for(let T=0;T<d;T++){const P=m[T],N=p[T],I=v[T],R=b*E*4*T;for(let B=0;B<P.count;B++){const G=B*w;f===!0&&(r.fromBufferAttribute(P,B),M[R+G+0]=r.x,M[R+G+1]=r.y,M[R+G+2]=r.z,M[R+G+3]=0),g===!0&&(r.fromBufferAttribute(N,B),M[R+G+4]=r.x,M[R+G+5]=r.y,M[R+G+6]=r.z,M[R+G+7]=0),S===!0&&(r.fromBufferAttribute(I,B),M[R+G+8]=r.x,M[R+G+9]=r.y,M[R+G+10]=r.z,M[R+G+11]=I.itemSize===4?r.w:1)}}h={count:d,texture:_,size:new me(b,E)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function h0(i,e,t,n,r){let s=new WeakMap;function a(c){const u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const d0={[Lc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};function f0(i,e,t,n,r,s){const a=new wn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Mt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));const d=new ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new en(u,d),f=new zs(-1,1,1,-1,0,1);let g=null,S=null,m=!1,p,v=null,x=[],b=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),l!==null&&l.setSize(E,M);for(let _=0;_<x.length;_++){const w=x[_];w.setSize&&w.setSize(E,M)}},this.setEffects=function(E){x=E,b=x.length>0&&x[0].isRenderPass===!0;const M=a.width,_=a.height;x.length>0&&o===null&&(o=new wn(M,_,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(M,_,{type:yn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&x.some(L=>L.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Gi(M,_),s===!0&&(c.format=Kn,c.type=Hi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let L=0;L<x.length;L++){const T=x[L];T.setSize&&T.setSize(M,_),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,M){if(m||E.toneMapping===On&&x.length===0)return!1;if(v=M,M!==null){const _=M.width,w=M.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return b===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=On,!0},this.hasRenderPass=function(){return b},this.end=function(E,M){E.toneMapping=p,m=!0;let _=a,w=o;for(let L=0;L<x.length;L++){const T=x[L];T.enabled!==!1&&(T.render(E,w,_,M),T.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(g!==E.outputColorSpace||S!==E.toneMapping){g=E.outputColorSpace,S=E.toneMapping,d.defines={},st.getTransfer(g)===dt&&(d.defines.SRGB_TRANSFER="");const L=d0[S];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Iu=new Nt,Uu=new Gi(1,1),Du=new au(1),Fu=new $c,Ou=new Yh,Bu=new su,nc=[],ic=[],rc=new Float32Array(16),sc=new Float32Array(9),ac=new Float32Array(4);function Xi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=nc[r];if(s===void 0&&(s=new Float32Array(r),nc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hs(i,e){let t=ic[e];t===void 0&&(t=new Int32Array(e),ic[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function p0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function m0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function g0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function _0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function v0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Tt(t,n))return;ac.set(n),i.uniformMatrix2fv(this.addr,!1,ac),Rt(t,n)}}function b0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Tt(t,n))return;sc.set(n),i.uniformMatrix3fv(this.addr,!1,sc),Rt(t,n)}}function S0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Tt(t,n))return;rc.set(n),i.uniformMatrix4fv(this.addr,!1,rc),Rt(t,n)}}function x0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function w0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function M0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function A0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function y0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function E0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function T0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function R0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Gs(i){return i.version===0&&(i.compareFunction=qc,i.needsUpdate=!0),i}function C0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Gs(Uu):s=Iu,t.setTexture2D(e||s,r)}function L0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ou,r)}function P0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Gs(Du):s=Bu,t.setTextureCube(e||s,r)}function N0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Fu,r)}function I0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return _0;case 35674:return v0;case 35675:return b0;case 35676:return S0;case 5124:case 35670:return x0;case 35667:case 35671:return w0;case 35668:case 35672:return M0;case 35669:case 35673:return A0;case 5125:return y0;case 36294:return E0;case 36295:return T0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return N0}}function U0(i,e){i.uniform1fv(this.addr,e)}function D0(i,e){const t=Xi(e,this.size,2);i.uniform2fv(this.addr,t)}function F0(i,e){const t=Xi(e,this.size,3);i.uniform3fv(this.addr,t)}function O0(i,e){const t=Xi(e,this.size,4);i.uniform4fv(this.addr,t)}function B0(i,e){const t=Xi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function z0(i,e){const t=Xi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function H0(i,e){const t=Xi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G0(i,e){i.uniform1iv(this.addr,e)}function k0(i,e){i.uniform2iv(this.addr,e)}function V0(i,e){i.uniform3iv(this.addr,e)}function W0(i,e){i.uniform4iv(this.addr,e)}function X0(i,e){i.uniform1uiv(this.addr,e)}function q0(i,e){i.uniform2uiv(this.addr,e)}function J0(i,e){i.uniform3uiv(this.addr,e)}function Y0(i,e){i.uniform4uiv(this.addr,e)}function Z0(i,e,t){const n=this.cache,r=e.length,s=Hs(t,r);Tt(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gs(Uu):a=Iu;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function K0(i,e,t){const n=this.cache,r=e.length,s=Hs(t,r);Tt(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ou,s[a])}function $0(i,e,t){const n=this.cache,r=e.length,s=Hs(t,r);Tt(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gs(Du):a=Bu;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Q0(i,e,t){const n=this.cache,r=e.length,s=Hs(t,r);Tt(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Fu,s[a])}function j0(i){switch(i){case 5126:return U0;case 35664:return D0;case 35665:return F0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return k0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return J0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return Q0}}class eg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I0(t.type)}}class tg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j0(t.type)}}class ng{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ta=/(\w+)(\])?(\[|\.)?/g;function oc(i,e){i.seq.push(e),i.map[e.id]=e}function ig(i,e,t){const n=i.name,r=n.length;for(Ta.lastIndex=0;;){const s=Ta.exec(n),a=Ta.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){oc(t,c===void 0?new eg(o,i,e):new tg(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ng(o),oc(t,d)),t=d}}}class vs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ig(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function lc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const rg=37297;let sg=0;function ag(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const cc=new We;function og(i){st._getMatrix(cc,st.workingColorSpace,i);const e=`mat3( ${cc.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case ys:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+ag(i.getShaderSource(e),o)}else return s}function lg(i,e){const t=og(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cg={[Lc]:"Linear",[Pc]:"Reinhard",[Nc]:"Cineon",[Ic]:"ACESFilmic",[Dc]:"AgX",[Fc]:"Neutral",[Uc]:"Custom"};function ug(i,e){const t=cg[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const os=new D;function hg(){st.getLuminanceCoefficients(os);const i=os.x.toFixed(4),e=os.y.toFixed(4),t=os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function fg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rr(i){return i!==""}function hc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(i){return i.replace(mg,gg)}function gg(i,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wo(t)}const _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fc(i){return i.replace(_g,vg)}function vg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const bg={[Fi]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function Sg(i){return bg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xg={[cr]:"ENVMAP_MODE_REFRACTION"};function wg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Mg={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[Eh]:"ENVMAP_BLENDING_MIX",[Th]:"ENVMAP_BLENDING_ADD"};function Ag(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mg[i.combine]||"ENVMAP_BLENDING_NONE"}function yg(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Sg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wg(t),d=Ag(t),h=dg(t),f=fg(s),g=r.createProgram();let S,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rr).join(`
`),m.length>0&&(m+=`
`)):(S=[pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),m=[pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Qe.tonemapping_pars_fragment:"",t.toneMapping!==On?ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,lg("linearToOutputTexel",t.outputColorSpace),hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=wo(a),a=hc(a,t),a=dc(a,t),o=wo(o),o=hc(o,t),o=dc(o,t),a=fc(a),o=fc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=p+S+a,x=p+m+o,b=lc(r,r.VERTEX_SHADER,v),E=lc(r,r.FRAGMENT_SHADER,x);r.attachShader(g,b),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(T){if(i.debug.checkShaderErrors){const P=r.getProgramInfoLog(g)||"",N=r.getShaderInfoLog(b)||"",I=r.getShaderInfoLog(E)||"",R=P.trim(),B=N.trim(),G=I.trim();let H=!0,Q=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,b,E);else{const z=uc(r,b,"vertex"),k=uc(r,E,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+z+`
`+k)}else R!==""?ke("WebGLProgram: Program Info Log:",R):(B===""||G==="")&&(Q=!1);Q&&(T.diagnostics={runnable:H,programLog:R,vertexShader:{log:B,prefix:S},fragmentShader:{log:G,prefix:m}})}r.deleteShader(b),r.deleteShader(E),_=new vs(r,g),w=pg(r,g)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(g,rg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=E,this}let Eg=0;class Tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Rg(e),t.set(e,n)),n}}class Rg{constructor(e){this.id=Eg++,this.code=e,this.usedTimes=0}}function Cg(i){return i===di||i===ws||i===Ms}function Lg(i,e,t,n,r,s){const a=new Qc,o=new Tg,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,L,T,P,N){const I=T.fog,R=P.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||B,G),Q=h[_.type];let z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));const k=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Y=k!==void 0?k.length:0;let le=0;R.morphAttributes.position!==void 0&&(le=1),R.morphAttributes.normal!==void 0&&(le=2),R.morphAttributes.color!==void 0&&(le=3);let Ee,q,ie,ge;if(Q){const Ae=_n[Q];Ee=Ae.vertexShader,q=Ae.fragmentShader}else{Ee=_.vertexShader,q=_.fragmentShader;const Ae=o.getVertexShaderStage(_),ht=o.getFragmentShaderStage(_);o.update(_,Ae,ht),ie=Ae.id,ge=ht.id}const Re=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),Me=P.isInstancedMesh===!0,Xe=P.isBatchedMesh===!0,Pe=!!_.map,Be=!!_.matcap,ze=!!H,j=ze&&H.isPMREMTexture===!0,se=!!_.aoMap,ae=!!_.lightMap,xe=!!_.bumpMap&&_.wireframe===!1,ce=!!_.normalMap,Ve=!!_.displacementMap,Ue=!!_.emissiveMap,Ye=!!_.metalnessMap,Ke=!!_.roughnessMap,tt=_.anisotropy>0,O=_.clearcoat>0,_t=_.diffuseRoughness>0,Je=_.dispersion>0,ct=_.retroreflectivity>0,fe=_.iridescence>0,ft=_.sheen>0,Fe=_.transmission>0,Ge=tt&&!!_.anisotropyMap,C=O&&!!_.clearcoatMap,A=O&&!!_.clearcoatNormalMap,V=O&&!!_.clearcoatRoughnessMap,re=_t&&!!_.diffuseRoughnessMap,te=fe&&!!_.iridescenceMap,ue=fe&&!!_.iridescenceThicknessMap,pe=ft&&!!_.sheenColorMap,Z=ft&&!!_.sheenRoughnessMap,$=!!_.specularMap,he=!!_.specularColorMap,U=!!_.specularIntensityMap,ee=Fe&&!!_.transmissionMap,K=Fe&&!!_.thicknessMap,be=!!_.gradientMap,de=!!_.alphaMap,ve=_.alphaTest>0,Oe=!!_.alphaHash,$e=!!_.extensions;let oe=On;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(oe=i.toneMapping);const He=j?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ze={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:q,defines:_.defines,customVertexShaderID:ie,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:Xe,batchingColor:Xe&&P._colorsTexture!==null,instancing:Me,instancingColor:Me&&P.instanceColor!==null,instancingMorph:Me&&P.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:Be,envMap:ze,envMapMode:ze&&H.mapping,envMapPMREM:j,envMapMaxLod:j?He.length-1:null,envMapSize:j?He[0].width:null,aoMap:se,lightMap:ae,bumpMap:xe,normalMap:ce,displacementMap:Ve,emissiveMap:Ue,normalMapObjectSpace:ce&&_.normalMapType===Lh,normalMapTangentSpace:ce&&_.normalMapType===go,packedNormalMap:ce&&_.normalMapType===go&&Cg(_.normalMap.format),metalnessMap:Ye,roughnessMap:Ke,anisotropy:tt,anisotropyMap:Ge,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:V,diffuseRoughness:_t,diffuseRoughnessMap:re,dispersion:Je,retroreflection:ct,iridescence:fe,iridescenceMap:te,iridescenceThicknessMap:ue,sheen:ft,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:$,specularColorMap:he,specularIntensityMap:U,transmission:Fe,transmissionMap:ee,thicknessMap:K,gradientMap:be,opaque:_.transparent===!1&&_.blending===sr&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:ve,alphaHash:Oe,combine:_.combine,mapUv:Pe&&f(_.map.channel),aoMapUv:se&&f(_.aoMap.channel),lightMapUv:ae&&f(_.lightMap.channel),bumpMapUv:xe&&f(_.bumpMap.channel),normalMapUv:ce&&f(_.normalMap.channel),displacementMapUv:Ve&&f(_.displacementMap.channel),emissiveMapUv:Ue&&f(_.emissiveMap.channel),metalnessMapUv:Ye&&f(_.metalnessMap.channel),roughnessMapUv:Ke&&f(_.roughnessMap.channel),anisotropyMapUv:Ge&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:$&&f(_.specularMap.channel),specularColorMapUv:he&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:ee&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:de&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ce||tt),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Pe||de),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===un,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function S(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)w.push(L),w.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(w,_),p(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function p(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const w=h[_.type];let L;if(w){const T=_n[w];L=$d.clone(T.uniforms)}else L=_.uniforms;return L}function x(_,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new yg(i,w,_,r),c.push(L),u.set(w,L)),L}function b(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:v,acquireProgram:x,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:M}}function Pg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,S,m,p){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:p},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=S,v.renderOrder=h.renderOrder,v.z=m,v.group=p),e++,v}function l(h,f,g,S,m,p,v){v.reversedDepth===!0&&(m=-m);const x=o(h,f,g,S,m,p);g.transmission>0?n.push(x):g.transparent===!0?r.push(x):t.push(x)}function c(h,f,g,S,m,p){const v=o(h,f,g,S,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Ng),n.length>1&&n.sort(f||mc),r.length>1&&r.sort(f||mc)}function d(){for(let h=e,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function Ig(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new gc,i.set(n,[a])):r>=s.length?(a=new gc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ug(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new et};break;case"SpotLight":t={position:new D,direction:new D,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Dg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Fg=0;function Og(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bg(i){const e=new Ug,t=Dg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const r=new D,s=new pt,a=new pt;function o(c){let u=0,d=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,g=0,S=0,m=0,p=0,v=0,x=0,b=0,E=0,M=0,_=0,w=0,L=0,T=0;c.sort(Og);for(let N=0,I=c.length;N<I;N++){const R=c[N],B=R.color,G=R.intensity,H=R.distance;let Q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===di?Q=R.shadow.map.texture:Q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=B.r*G,d+=B.g*G,h+=B.b*G;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],G);T++}else if(R.isSunLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const k=R.shadow,Y=t.get(R);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=Q;const le=k.getViewportCount();for(let Ee=0;Ee<le;Ee++)n.sunShadowMatrix[S+Ee]=k.getMatrix(Ee),n.sunShadowCascade[S+Ee]=k._cascadeData[Ee];S+=le,g++}n.sun[f]=z,f++}else if(R.isDirectionalLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const k=R.shadow,Y=t.get(R);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=z,m++}else if(R.isSpotLight){const z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(B).multiplyScalar(G),z.distance=H,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;const k=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,k.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[v]=k.matrix,R.castShadow){const Y=t.get(R);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=Q,_++}v++}else if(R.isRectAreaLight){const z=e.get(R);z.color.copy(B).multiplyScalar(G),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[x]=z,x++}else if(R.isPointLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const k=R.shadow,Y=t.get(R);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=z,p++}else if(R.isHemisphereLight){const z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(G),z.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[b]=z,b++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==x||P.hemiLength!==b||P.numSunShadows!==g||P.numDirectionalShadows!==E||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==w||P.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=x,n.point.length=p,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=T,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=v,P.rectAreaLength=x,P.hemiLength=b,P.numSunShadows=g,P.numDirectionalShadows=E,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=w,P.numLightProbes=T,n.version=Fg++)}function l(c,u){let d=0,h=0,f=0,g=0,S=0,m=0;const p=u.matrixWorldInverse;for(let v=0,x=c.length;v<x;v++){const b=c[v];if(b.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),d++}else if(b.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),h++}else if(b.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(b.isRectAreaLight){const E=n.rectArea[S];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(b.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function _c(i){const e=new Bg(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zg(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new _c(i),e.set(r,[o])):s>=a.length?(o=new _c(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kg=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Vg=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],vc=new pt,tr=new D,Ra=new D;function Wg(i,e,t){let n=new fr;const r=new me,s=new me,a=new bt,o=new tf,l=new nf,c={},u=t.maxTextureSize,d={[ui]:Jt,[Jt]:ui,[un]:un},h=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Hg,fragmentShader:Gg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Mt;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new en(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fi;let p=this.type;this.render=function(M,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===oh&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fi);const L=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Oi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const I=p!==this.type;I&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=M.length;R<B;R++){const G=M[R],H=G.shadow;if(H===void 0){ke("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const Q=H.getFrameExtents();r.multiply(Q),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,H.mapSize.y=s.y));const z=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===nr){if(G.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new wn(r.x,r.y,{format:di,type:yn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new Gi(r.x,r.y,vn),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=$n,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dt,H.map.depthTexture.magFilter=Dt}else G.isPointLight?(H.map=new Xo(r.x),H.map.depthTexture=new au(r.x,An)):(H.map=new wn(r.x,r.y),H.map.depthTexture=new Gi(r.x,r.y,An)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=$n,this.type===Fi?(H.map.depthTexture.compareFunction=z?Xc:Wc,H.map.depthTexture.minFilter=Xt,H.map.depthTexture.magFilter=Xt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dt,H.map.depthTexture.magFilter=Dt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const k=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,w);const Y=H.camera.layers.mask&4294967294?H.camera.layers:w.layers;for(let le=0;le<k;le++){const Ee=H.getCamera(le);if(G.isPointLight){const q=H.camera,ie=H.matrix,ge=G.distance||q.far;ge!==q.far&&(q.far=ge,q.updateProjectionMatrix()),tr.setFromMatrixPosition(G.matrixWorld),q.position.copy(tr),Ra.copy(q.position),Ra.add(kg[le]),q.up.copy(Vg[le]),q.lookAt(Ra),q.updateMatrixWorld(),ie.makeTranslation(-tr.x,-tr.y,-tr.z),vc.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(vc,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,le),i.clear();else{le===0&&(i.setRenderTarget(H.map),i.clear());const q=H.getViewport(le);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),N.viewport(a)}n=H.getFrustum(le),b(_,w,Ee,G,Y,this.type)}H.isPointLightShadow!==!0&&this.type===nr&&v(H,w),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,T,P)};function v(M,_){const w=e.update(S);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new wn(r.x,r.y,{format:di,type:yn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,w,h,S,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,w,f,S,null)}function x(M,_,w,L){let T=null;const P=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)T=P;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=T.uuid,I=_.uuid;let R=c[N];R===void 0&&(R={},c[N]=R);let B=R[I];B===void 0&&(B=T.clone(),R[I]=B,_.addEventListener("dispose",E)),T=B}if(T.visible=_.visible,T.wireframe=_.wireframe,L===nr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=i.properties.get(T);N.light=w}return T}function b(M,_,w,L,T,P){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===nr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);const R=e.update(M),B=M.material;if(Array.isArray(B)){const G=R.groups;for(let H=0,Q=G.length;H<Q;H++){const z=G[H],k=B[z.materialIndex];if(k&&k.visible){const Y=x(M,k,L,P);M.onBeforeShadow(i,M,_,w,R,Y,z),i.renderBufferDirect(w,null,R,Y,M,z),M.onAfterShadow(i,M,_,w,R,Y,z)}}}else if(B.visible){const G=x(M,B,L,P);M.onBeforeShadow(i,M,_,w,R,G,null),i.renderBufferDirect(w,null,R,G,M,null),M.onAfterShadow(i,M,_,w,R,G,null)}}const I=M.children;for(let R=0,B=I.length;R<B;R++)b(I[R],_,w,L,T,P)}function E(M){M.target.removeEventListener("dispose",E);for(const w in c){const L=c[w],T=M.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function Xg(i,e){function t(){let U=!1;const ee=new bt;let K=null;const be=new bt(0,0,0,0);return{setMask:function(de){K!==de&&!U&&(i.colorMask(de,de,de,de),K=de)},setLocked:function(de){U=de},setClear:function(de,ve,Oe,$e,oe){oe===!0&&(de*=$e,ve*=$e,Oe*=$e),ee.set(de,ve,Oe,$e),be.equals(ee)===!1&&(i.clearColor(de,ve,Oe,$e),be.copy(ee))},reset:function(){U=!1,K=null,be.set(-1,0,0,0)}}}function n(){let U=!1,ee=!1,K=null,be=null,de=null;return{setReversed:function(ve){if(ee!==ve){const Oe=e.get("EXT_clip_control");ve?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ee=ve;const $e=de;de=null,this.setClear($e)}},getReversed:function(){return ee},setTest:function(ve){ve?ne(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ve){K!==ve&&!U&&(i.depthMask(ve),K=ve)},setFunc:function(ve){if(ee&&(ve=Hh[ve]),be!==ve){switch(ve){case Pa:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ve}},setLocked:function(ve){U=ve},setClear:function(ve){de!==ve&&(de=ve,ee&&(ve=1-ve),i.clearDepth(ve))},reset:function(){U=!1,K=null,be=null,de=null,ee=!1}}}function r(){let U=!1,ee=null,K=null,be=null,de=null,ve=null,Oe=null,$e=null,oe=null;return{setTest:function(He){U||(He?ne(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(He){ee!==He&&!U&&(i.stencilMask(He),ee=He)},setFunc:function(He,Ze,Ae){(K!==He||be!==Ze||de!==Ae)&&(i.stencilFunc(He,Ze,Ae),K=He,be=Ze,de=Ae)},setOp:function(He,Ze,Ae){(ve!==He||Oe!==Ze||$e!==Ae)&&(i.stencilOp(He,Ze,Ae),ve=He,Oe=Ze,$e=Ae)},setLocked:function(He){U=He},setClear:function(He){oe!==He&&(i.clearStencil(He),oe=He)},reset:function(){U=!1,ee=null,K=null,be=null,de=null,ve=null,Oe=null,$e=null,oe=null}}}const s=new t,a=new n,o=new r;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],S=null,m=!1,p=null,v=null,x=null,b=null,E=null,M=null,_=null,w=new et(0,0,0),L=0,T=!1,P=null,N=null,I=null,R=null,B=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=Q>=2);let k=null,Y={};const le=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),q=new bt().fromArray(le),ie=new bt().fromArray(Ee);function ge(U,ee,K,be){const de=new Uint8Array(4),ve=i.createTexture();i.bindTexture(U,ve),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<K;Oe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ee+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ve}const Re={};Re[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(lr),xe(!1),ce(hl),ne(i.CULL_FACE),se(Oi);function ne(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Me(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Xe(U,ee){return h[U]!==ee?(i.bindFramebuffer(U,ee),h[U]=ee,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ee),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Pe(U,ee){let K=g,be=!1;if(U){K=f.get(ee),K===void 0&&(K=[],f.set(ee,K));const de=U.textures;if(K.length!==de.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Oe=de.length;ve<Oe;ve++)K[ve]=i.COLOR_ATTACHMENT0+ve;K.length=de.length,be=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,be=!0);be&&i.drawBuffers(K)}function Be(U){return S!==U?(i.useProgram(U),S=U,!0):!1}const ze={[Ui]:i.FUNC_ADD,[ch]:i.FUNC_SUBTRACT,[uh]:i.FUNC_REVERSE_SUBTRACT};ze[hh]=i.MIN,ze[dh]=i.MAX;const j={[fh]:i.ZERO,[ph]:i.ONE,[mh]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[xh]:i.SRC_ALPHA_SATURATE,[bh]:i.DST_COLOR,[_h]:i.DST_ALPHA,[gh]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[Sh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[wh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[Ah]:i.CONSTANT_ALPHA,[yh]:i.ONE_MINUS_CONSTANT_ALPHA};function se(U,ee,K,be,de,ve,Oe,$e,oe,He){if(U===Oi){m===!0&&(Me(i.BLEND),m=!1);return}if(m===!1&&(ne(i.BLEND),m=!0),U!==lh){if(U!==p||He!==T){if((v!==Ui||E!==Ui)&&(i.blendEquation(i.FUNC_ADD),v=Ui,E=Ui),He)switch(U){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",U);break}else switch(U){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",U);break}x=null,b=null,M=null,_=null,w.set(0,0,0),L=0,p=U,T=He}return}de=de||ee,ve=ve||K,Oe=Oe||be,(ee!==v||de!==E)&&(i.blendEquationSeparate(ze[ee],ze[de]),v=ee,E=de),(K!==x||be!==b||ve!==M||Oe!==_)&&(i.blendFuncSeparate(j[K],j[be],j[ve],j[Oe]),x=K,b=be,M=ve,_=Oe),($e.equals(w)===!1||oe!==L)&&(i.blendColor($e.r,$e.g,$e.b,oe),w.copy($e),L=oe),p=U,T=!1}function ae(U,ee){U.side===un?Me(i.CULL_FACE):ne(i.CULL_FACE);let K=U.side===Jt;ee&&(K=!K),xe(K),U.blending===sr&&U.transparent===!1?se(Oi):se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const be=U.stencilWrite;o.setTest(be),be&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function ce(U){U!==sh?(ne(i.CULL_FACE),U!==N&&(U===hl?i.cullFace(i.BACK):U===ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),N=U}function Ve(U){U!==I&&(H&&i.lineWidth(U),I=U)}function Ue(U,ee,K){U?(ne(i.POLYGON_OFFSET_FILL),(R!==ee||B!==K)&&(R=ee,B=K,a.getReversed()&&(ee=-ee,K=-K),i.polygonOffset(ee,K))):Me(i.POLYGON_OFFSET_FILL)}function Ye(U){U?ne(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function Ke(U){U===void 0&&(U=i.TEXTURE0+G-1),k!==U&&(i.activeTexture(U),k=U)}function tt(U,ee,K){K===void 0&&(k===null?K=i.TEXTURE0+G-1:K=k);let be=Y[K];be===void 0&&(be={type:void 0,texture:void 0},Y[K]=be),(be.type!==U||be.texture!==ee)&&(k!==K&&(i.activeTexture(K),k=K),i.bindTexture(U,ee||Re[U]),be.type=U,be.texture=ee)}function O(){const U=Y[k];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function Je(){try{i.compressedTexImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function ct(){try{i.texSubImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function fe(){try{i.texSubImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function Ge(){try{i.texStorage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function A(){try{i.texImage2D(...arguments)}catch(U){lt("WebGLState:",U)}}function V(){try{i.texImage3D(...arguments)}catch(U){lt("WebGLState:",U)}}function re(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function te(U,ee){d[U]!==ee&&(i.pixelStorei(U,ee),d[U]=ee)}function ue(U){q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function pe(U){ie.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ie.copy(U))}function Z(U,ee){let K=c.get(ee);K===void 0&&(K=new WeakMap,c.set(ee,K));let be=K.get(U);be===void 0&&(be=i.getUniformBlockIndex(ee,U.name),i.uniformBlockBinding(ee,be,be),K.set(U,be))}function $(U,ee,K){const de=c.get(ee).get(U);l[de]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,K),l[de]=K)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},k=null,Y={},h={},l={},f=new WeakMap,g=[],S=null,m=!1,p=null,v=null,x=null,b=null,E=null,M=null,_=null,w=new et(0,0,0),L=0,T=!1,P=null,N=null,I=null,R=null,B=null,q.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ne,disable:Me,bindFramebuffer:Xe,drawBuffers:Pe,useProgram:Be,setBlending:se,setMaterial:ae,setFlipSided:xe,setCullFace:ce,setLineWidth:Ve,setPolygonOffset:Ue,setScissorTest:Ye,activeTexture:Ke,bindTexture:tt,unbindTexture:O,compressedTexImage2D:_t,compressedTexImage3D:Je,texImage2D:A,texImage3D:V,pixelStorei:te,getParameter:re,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:Ge,texStorage3D:C,texSubImage2D:ct,texSubImage3D:fe,compressedTexSubImage2D:ft,compressedTexSubImage3D:Fe,scissor:ue,viewport:pe,reset:he}}function qg(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,d=new Set;let h;const f=new WeakMap,g=new Set,S=new FinalizationRegistry(C=>g.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,A){return m?new OffscreenCanvas(C,A):dr("canvas")}function v(C,A,V){let re=1;const te=Ge(C);if((te.width>V||te.height>V)&&(re=V/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ue=Math.floor(re*te.width),pe=Math.floor(re*te.height);h===void 0&&(h=p(ue,pe));const Z=A?p(ue,pe):h;return Z.width=ue,Z.height=pe,Z.getContext("2d").drawImage(C,0,0,ue,pe),ke("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ue+"x"+pe+")."),Z}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function x(C){return C.generateMipmaps}function b(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,A,V,re,te,ue=!1){if(C!==null){if(i[C]!==void 0)return i[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=A;if(A===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8),V===i.UNSIGNED_SHORT&&pe&&(Z=pe.R16_EXT),V===i.SHORT&&pe&&(Z=pe.R16_SNORM_EXT)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),A===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8),V===i.UNSIGNED_SHORT&&pe&&(Z=pe.RG16_EXT),V===i.SHORT&&pe&&(Z=pe.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&(V===i.UNSIGNED_SHORT&&pe&&(Z=pe.RGB16_EXT),V===i.SHORT&&pe&&(Z=pe.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),A===i.RGBA){const $=ue?ys:st.getTransfer(te);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=$===dt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&pe&&(Z=pe.RGBA16_EXT),V===i.SHORT&&pe&&(Z=pe.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,A){let V;return C?A===null||A===An||A===Hi?V=i.DEPTH24_STENCIL8:A===vn?V=i.DEPTH32F_STENCIL8:A===ur&&(V=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===An||A===Hi?V=i.DEPTH_COMPONENT24:A===vn?V=i.DEPTH_COMPONENT32F:A===ur&&(V=i.DEPTH_COMPONENT16),V}function w(C,A){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dt&&C.minFilter!==Xt?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function L(C){const A=new WeakRef(C);n.get(C).__ref=A,g.add(A),S.register(C,A,A)}function T(C){const A=n.get(C).__ref;A!==void 0&&(g.delete(A),S.unregister(A))}function P(C){I(C.target)}function N(C){R(C.target)}function I(C){C.removeEventListener("dispose",P),T(C),G(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function R(C){C.removeEventListener("dispose",N),T(C),Q(C)}function B(){for(const C of g){const A=C.deref();A!==void 0&&(A.isRenderTarget===!0?R(A):I(A))}g.clear(),d.clear()}function G(C){const A=n.get(C);if(A.__webglInit===void 0)return;const V=C.source,re=f.get(V);if(re){const te=re[A.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(C),Object.keys(re).length===0&&f.delete(V)}n.remove(C)}function H(C){const A=n.get(C);i.deleteTexture(A.__webglTexture);const V=C.source,re=f.get(V);delete re[A.__cacheKey],a.memory.textures--}function Q(C){const A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();const V=C.depthTexture;if(V&&V.renderTarget===C&&I(V),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let ue=0;ue<A.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)i.deleteFramebuffer(A.__webglFramebuffer[te]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const re=C.textures;for(let te=0,ue=re.length;te<ue;te++){const pe=n.get(re[te]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(re[te])}n.remove(C)}let z=0;function k(){z=0}function Y(){return z}function le(C){z=C}function Ee(){const C=z;return C>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,C}function q(C){const A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function ie(C,A){const V=n.get(C);if(C.isVideoTexture&&ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const re=C.image;if(re===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(V,C,A);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function ge(C,A){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ae(V,C,A);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function Re(C,A){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ae(V,C,A);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function ne(C,A){const V=n.get(C);if(C.version>0&&V.__version!==C.version){xe(V,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}const Me={[hi]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},Xe={[Dt]:i.NEAREST,[Rh]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Ks]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},Pe={[Nh]:i.NEVER,[qc]:i.ALWAYS,[Ih]:i.LESS,[Wc]:i.LEQUAL,[Uh]:i.EQUAL,[Xc]:i.GEQUAL,[Dh]:i.GREATER,[Fh]:i.NOTEQUAL};function Be(C,A){if(A.type===vn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Xt||A.magFilter===Ks||A.magFilter===Cr||A.magFilter===Fn||A.minFilter===Xt||A.minFilter===Ks||A.minFilter===Cr||A.minFilter===Fn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Me[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Me[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Me[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Xe[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Xe[A.minFilter]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Pe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Dt||A.minFilter!==Cr&&A.minFilter!==Fn||A.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ze(C,A){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",P),L(A));const re=A.source;let te=f.get(re);te===void 0&&(te={},f.set(re,te));const ue=q(A);if(ue!==C.__cacheKey){te[ue]===void 0&&(te[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),te[ue].usedTimes++;const pe=te[C.__cacheKey];pe!==void 0&&(te[C.__cacheKey].usedTimes--,pe.usedTimes===0&&H(A)),C.__cacheKey=ue,C.__webglTexture=te[ue].texture}return V}function j(C,A,V){return Math.floor(Math.floor(C/V)/A)}function se(C,A,V,re){const ue=C.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,V,re,A.data);else{ue.sort((U,ee)=>U.start-ee.start);let pe=0;for(let U=1;U<ue.length;U++){const ee=ue[pe],K=ue[U],be=ee.start+ee.count,de=j(K.start,A.width,4),ve=j(ee.start,A.width,4);K.start<=be+1&&de===ve&&j(K.start+K.count-1,A.width,4)===de?ee.count=Math.max(ee.count,K.start+K.count-ee.start):(++pe,ue[pe]=K)}ue.length=pe+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let U=0,ee=ue.length;U<ee;U++){const K=ue[U],be=Math.floor(K.start/4),de=Math.ceil(K.count/4),ve=be%A.width,Oe=Math.floor(be/A.width),$e=de,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,ve,Oe,$e,oe,V,re,A.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function ae(C,A,V){let re=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(re=i.TEXTURE_3D);const te=ze(C,A),ue=A.source;t.bindTexture(re,C.__webglTexture,i.TEXTURE0+V);const pe=n.get(ue);if(ue.version!==pe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const oe=st.getPrimaries(st.workingColorSpace),He=A.colorSpace===Yn?null:st.getPrimaries(A.colorSpace),Ze=A.colorSpace===Yn||oe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let $=v(A.image,!1,r.maxTextureSize);$=Fe(A,$);const he=s.convert(A.format,A.colorSpace),U=s.convert(A.type);let ee=M(A.internalFormat,he,U,A.normalized,A.colorSpace,A.isVideoTexture);Be(re,A);let K;const be=A.mipmaps,de=A.isVideoTexture!==!0,ve=pe.__version===void 0||te===!0,Oe=ue.dataReady,$e=w(A,$);if(A.isDepthTexture)ee=_(A.format===Kn,A.type),ve&&(de?t.texStorage2D(i.TEXTURE_2D,1,ee,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,he,U,null));else if(A.isDataTexture)if(be.length>0){de&&ve&&t.texStorage2D(i.TEXTURE_2D,$e,ee,be[0].width,be[0].height);for(let oe=0,He=be.length;oe<He;oe++)K=be[oe],de?Oe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,he,U,K.data):t.texImage2D(i.TEXTURE_2D,oe,ee,K.width,K.height,0,he,U,K.data);A.generateMipmaps=!1}else de?(ve&&t.texStorage2D(i.TEXTURE_2D,$e,ee,$.width,$.height),Oe&&se(A,$,he,U)):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,he,U,$.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){de&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,ee,be[0].width,be[0].height,$.depth);for(let oe=0,He=be.length;oe<He;oe++)if(K=be[oe],A.format!==bn)if(he!==null)if(de){if(Oe)if(A.layerUpdates.size>0){const Ze=$l(K.width,K.height,A.format,A.type);for(const Ae of A.layerUpdates){const ht=K.data.subarray(Ae*Ze/K.data.BYTES_PER_ELEMENT,(Ae+1)*Ze/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ae,K.width,K.height,1,he,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,$.depth,he,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ee,K.width,K.height,$.depth,0,K.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,$.depth,he,U,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ee,K.width,K.height,$.depth,0,he,U,K.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{de&&ve&&t.texStorage2D(i.TEXTURE_2D,$e,ee,be[0].width,be[0].height);for(let oe=0,He=be.length;oe<He;oe++)K=be[oe],A.format!==bn?he!==null?de?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ee,K.width,K.height,0,K.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Oe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,he,U,K.data):t.texImage2D(i.TEXTURE_2D,oe,ee,K.width,K.height,0,he,U,K.data)}else if(A.isDataArrayTexture)if(de){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,ee,$.width,$.height,$.depth),Oe)if(A.layerUpdates.size>0){const oe=$l($.width,$.height,A.format,A.type);for(const He of A.layerUpdates){const Ze=$.data.subarray(He*oe/$.data.BYTES_PER_ELEMENT,(He+1)*oe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,$.width,$.height,1,he,U,Ze)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,he,U,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,he,U,$.data);else if(A.isData3DTexture)de?(ve&&t.texStorage3D(i.TEXTURE_3D,$e,ee,$.width,$.height,$.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,he,U,$.data)):t.texImage3D(i.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,he,U,$.data);else if(A.isFramebufferTexture){if(ve)if(de)t.texStorage2D(i.TEXTURE_2D,$e,ee,$.width,$.height);else{let oe=$.width,He=$.height;for(let Ze=0;Ze<$e;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,ee,oe,He,0,he,U,null),oe>>=1,He>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){const oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),$.parentNode!==oe){oe.appendChild($),d.add(A),oe.onpaint=He=>{const Ze=He.changedElements;for(const Ae of d)Ze.includes(Ae.image)&&(Ae.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{const Ze=i.RGBA,Ae=i.RGBA,ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ze,Ae,ht,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(de&&ve){const oe=Ge(be[0]);t.texStorage2D(i.TEXTURE_2D,$e,ee,oe.width,oe.height)}for(let oe=0,He=be.length;oe<He;oe++)K=be[oe],de?Oe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,he,U,K):t.texImage2D(i.TEXTURE_2D,oe,ee,he,U,K);A.generateMipmaps=!1}else if(de){if(ve){const oe=Ge($);t.texStorage2D(i.TEXTURE_2D,$e,ee,oe.width,oe.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,U,$)}else t.texImage2D(i.TEXTURE_2D,0,ee,he,U,$);x(A)&&A.mipmapsAutoUpdate===!0&&b(re),pe.__version=ue.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function xe(C,A,V){if(A.image.length!==6)return;const re=ze(C,A),te=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const ue=n.get(te);if(te.version!==ue.__version||re===!0){t.activeTexture(i.TEXTURE0+V);const pe=st.getPrimaries(st.workingColorSpace),Z=A.colorSpace===Yn?null:st.getPrimaries(A.colorSpace),$=A.colorSpace===Yn||pe===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const he=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,ee=[];for(let Ae=0;Ae<6;Ae++)!he&&!U?ee[Ae]=v(A.image[Ae],!0,r.maxCubemapSize):ee[Ae]=U?A.image[Ae].image:A.image[Ae],ee[Ae]=Fe(A,ee[Ae]);const K=ee[0],be=s.convert(A.format,A.colorSpace),de=s.convert(A.type);let ve=M(A.internalFormat,be,de,A.normalized,A.colorSpace);const Oe=A.isVideoTexture!==!0,$e=ue.__version===void 0||re===!0,oe=te.dataReady;let He=w(A,K);Be(i.TEXTURE_CUBE_MAP,A);let Ze;if(A.isDepthTexture){if(ve=_(A.format===Kn,A.type),$e)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,K.width,K.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ve,K.width,K.height,0,be,de,null)}else if(he){Oe&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ve,K.width,K.height);for(let Ae=0;Ae<6;Ae++){Ze=ee[Ae].mipmaps;for(let ht=0;ht<Ze.length;ht++){const Ct=Ze[ht];A.format!==bn?be!==null?Oe?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Ct.width,Ct.height,be,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,ve,Ct.width,Ct.height,0,Ct.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Ct.width,Ct.height,be,de,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,ve,Ct.width,Ct.height,0,be,de,Ct.data)}}}else{if(Ze=A.mipmaps,Oe&&$e){Ze.length>0&&He++;const Ae=Ge(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ve,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(U){Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ee[Ae].width,ee[Ae].height,be,de,ee[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ve,ee[Ae].width,ee[Ae].height,0,be,de,ee[Ae].data);for(let ht=0;ht<Ze.length;ht++){const Hn=Ze[ht].image[Ae].image;Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,Hn.width,Hn.height,be,de,Hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,ve,Hn.width,Hn.height,0,be,de,Hn.data)}}else{Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,be,de,ee[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ve,be,de,ee[Ae]);for(let ht=0;ht<Ze.length;ht++){const Ct=Ze[ht];Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,be,de,Ct.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,ve,be,de,Ct.image[Ae])}}}x(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ue.__version=te.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ce(C,A,V,re,te,ue){const pe=s.convert(V.format,V.colorSpace),Z=s.convert(V.type),$=M(V.internalFormat,pe,Z,V.normalized,V.colorSpace),he=n.get(A),U=n.get(V);if(U.__renderTarget=A,!he.__hasExternalTextures){const ee=Math.max(1,A.width>>ue),K=Math.max(1,A.height>>ue);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ue,$,ee,K,A.depth,0,pe,Z,null):t.texImage2D(te,ue,$,ee,K,0,pe,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),fe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,U.__webglTexture,0,ct(A)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,te,U.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(C,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){const re=A.depthTexture,te=re&&re.isDepthTexture?re.type:null,ue=_(A.stencilBuffer,te),pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(A),ue,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(A),ue,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ue,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,C)}else{const re=A.textures;for(let te=0;te<re.length;te++){const ue=re[te],pe=s.convert(ue.format,ue.colorSpace),Z=s.convert(ue.type),$=M(ue.internalFormat,pe,Z,ue.normalized,ue.colorSpace);fe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(A),$,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(A),$,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,$,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(C,A,V){const re=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(A.depthTexture);te.__renderTarget=A;const ue=re?A.depthTexture.image[0]:A.depthTexture.image;(!te.__webglTexture||ue.width!==A.width||ue.height!==A.height)&&(ue.width=A.width,ue.height=A.height,A.depthTexture.needsUpdate=!0),re?ne(A.depthTexture,0):ie(A.depthTexture,0);const pe=te.__webglTexture,Z=ct(A),$=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,he=A.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===$n)fe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,$,pe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,he,$,pe,0);else if(A.depthTexture.format===Kn)fe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,$,pe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,he,$,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(C){const A=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){const re=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),re){const te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),A.__depthDisposeCallback=te}A.__boundDepthTexture=re}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)Ue(A.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?Ue(A.__webglFramebuffer[0],C,0):Ue(A.__webglFramebuffer,C,0);else if(V){A.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[re]),A.__webglDepthbuffer[re]===void 0)A.__webglDepthbuffer[re]=i.createRenderbuffer(),Ve(A.__webglDepthbuffer[re],C,!1);else{const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=A.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ve(A.__webglDepthbuffer,C,!1);else{const te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(C,A,V){const re=n.get(C);A!==void 0&&ce(re.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ye(C)}function tt(C){const A=C.texture,V=n.get(C),re=n.get(A);C.addEventListener("dispose",N),L(C);const te=C.textures,ue=C.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=A.version,a.memory.textures++),ue){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let $=0;$<A.mipmaps.length;$++)V.__webglFramebuffer[Z][$]=i.createFramebuffer()}else V.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(A.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<A.mipmaps.length;Z++)V.__webglFramebuffer[Z]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(pe)for(let Z=0,$=te.length;Z<$;Z++){const he=n.get(te[Z]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&fe(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){const $=te[Z];V.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);const he=s.convert($.format,$.colorSpace),U=s.convert($.type),ee=M($.internalFormat,he,U,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),K=ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Be(i.TEXTURE_CUBE_MAP,A);for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0)for(let $=0;$<A.mipmaps.length;$++)ce(V.__webglFramebuffer[Z][$],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else ce(V.__webglFramebuffer[Z],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);x(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Z=0,$=te.length;Z<$;Z++){const he=te[Z],U=n.get(he);let ee=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,U.__webglTexture),Be(ee,he),ce(V.__webglFramebuffer,C,he,i.COLOR_ATTACHMENT0+Z,ee,0),x(he)&&b(ee)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,re.__webglTexture),Be(Z,A),A.mipmaps.length>0)for(let $=0;$<A.mipmaps.length;$++)ce(V.__webglFramebuffer[$],C,A,i.COLOR_ATTACHMENT0,Z,$);else ce(V.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,Z,0);x(A)?b(Z):A.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ye(C)}function O(C){const A=C.textures;for(let V=0,re=A.length;V<re;V++){const te=A[V];if(x(te)&&te.mipmapsAutoUpdate===!0){const ue=E(C),pe=n.get(te).__webglTexture;t.bindTexture(ue,pe),b(ue),t.unbindTexture()}}}const _t=[];function Je(C){if(C.samples>0){if(fe(C)===!1){const A=C.textures,V=C.width,re=C.height;let te=i.COLOR_BUFFER_BIT;const ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(C),Z=A.length>1;if(Z)for(let he=0;he<A.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<A.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);const U=n.get(A[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,V,re,0,0,V,re,te,i.NEAREST),l===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&_t.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let he=0;he<A.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);const U=n.get(A[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ct(C){return Math.min(r.maxSamples,C.samples)}function fe(C){const A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ft(C){const A=a.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function Fe(C,A){const V=C.colorSpace,re=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==As&&V!==Yn&&(st.getTransfer(V)===dt?(re!==bn||te!==Qt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",V)),A}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=k,this.getTextureUnits=Y,this.setTextureUnits=le,this.setTexture2D=ie,this.setTexture2DArray=ge,this.setTexture3D=Re,this.setTextureCube=ne,this.rebindTextures=Ke,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=fe,this.dispose=B}function Jg(i,e){function t(n,r=Yn){let s;const a=st.getTransfer(r);if(n===Qt)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===zc)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===Vc)return i.RGB;if(n===bn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Ds)return i.RED;if(n===Io)return i.RED_INTEGER;if(n===di)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===ds||n===fs||n===ps||n===ms)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ms)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ps)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ms)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Ha||n===Ga||n===ka)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Wa||n===Xa||n===qa||n===Ja||n===ws||n===Ya)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Va||n===Wa)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===qa)return s.COMPRESSED_R11_EAC;if(n===Ja)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ws)return s.COMPRESSED_RG11_EAC;if(n===Ya)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Za||n===Ka||n===$a||n===Qa||n===ja||n===eo||n===to||n===no||n===io||n===ro||n===so||n===ao||n===oo||n===lo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Za)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===so)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===uo||n===ho)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===co)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===Ms||n===mo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===po)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ms)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Kg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new zn({vertexShader:Yg,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new xr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $g extends mi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const S=typeof XRWebGLBinding<"u",m=new Kg,p={},v=t.getContextAttributes();let x=null,b=null;const E=[],M=[],_=new me;let w=null,L=null;const T=new $t;T.viewport=new bt;const P=new $t;P.viewport=new bt;const N=[T,P],I=new cf;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=E[q];return ie===void 0&&(ie=new ra,E[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=E[q];return ie===void 0&&(ie=new ra,E[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=E[q];return ie===void 0&&(ie=new ra,E[q]=ie),ie.getHandSpace()};function G(q){const ie=M.indexOf(q.inputSource);if(ie===-1)return;const ge=E[ie];ge!==void 0&&(ge.update(q.inputSource,q.frame,c||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",Q);for(let q=0;q<E.length;q++){const ie=M[q];ie!==null&&(M[q]=null,E[q].disconnect(ie))}R=null,B=null,m.reset();for(const q in p)delete p[q];if(e.setRenderTarget(x),f=null,h=null,d=null,r=null,b=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),L!==null){const q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",H),r.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Re=null,ne=null;v.depth&&(ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?Kn:$n,Re=v.stencil?Hi:An);const Me={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Me),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new wn(h.textureWidth,h.textureHeight,{format:bn,type:Qt,depthTexture:new Gi(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new wn(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ee.setContext(r),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(q){for(let ie=0;ie<q.removed.length;ie++){const ge=q.removed[ie],Re=M.indexOf(ge);Re>=0&&(M[Re]=null,E[Re].disconnect(ge))}for(let ie=0;ie<q.added.length;ie++){const ge=q.added[ie];let Re=M.indexOf(ge);if(Re===-1){for(let Me=0;Me<E.length;Me++)if(Me>=M.length){M.push(ge),Re=Me;break}else if(M[Me]===null){M[Me]=ge,Re=Me;break}if(Re===-1)break}const ne=E[Re];ne&&ne.connect(ge)}}function z(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ie=q.near,ge=q.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),I.near=P.near=T.near=ie,I.far=P.far=T.far=ge,(R!==I.near||B!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),R=I.near,B=I.far),I.layers.mask=q.layers.mask|6,T.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;const Re=q.parent,ne=I.cameras;z(I,Re);for(let Me=0;Me<ne.length;Me++)z(ne[Me],Re);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),k(q,I,Re)};function k(q,ie,ge){ge===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=_o*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(q){return p[q]};let Y=null;function le(q,ie){if(u=ie.getViewerPose(c||a),g=ie,u!==null){const ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Re=!1;ge.length!==I.cameras.length&&(I.cameras.length=0,Re=!0);for(let Pe=0;Pe<ge.length;Pe++){const Be=ge[Pe];let ze=null;if(f!==null)ze=f.getViewport(Be);else{const se=d.getViewSubImage(h,Be);ze=se.viewport,Pe===0&&(e.setRenderTargetTextures(b,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(b))}let j=N[Pe];j===void 0&&(j=new $t,j.layers.enable(Pe),j.viewport=new bt,N[Pe]=j),j.matrix.fromArray(Be.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Be.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ze.x,ze.y,ze.width,ze.height),Pe===0&&(I.matrix.copy(j.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Re===!0&&I.cameras.push(j)}const ne=r.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=n.getBinding();const Pe=d.getDepthInformation(ge[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,r.renderState)}if(ne&&ne.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let Pe=0;Pe<ge.length;Pe++){const Be=ge[Pe].camera;if(Be){let ze=p[Be];ze||(ze=new ou,p[Be]=ze);const j=d.getCameraImage(Be);ze.sourceTexture=j}}}}for(let ge=0;ge<E.length;ge++){const Re=M[ge],ne=E[ge];Re!==null&&ne!==void 0&&ne.update(Re,ie,c||a)}Y&&Y(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Ee=new Cu;Ee.setAnimationLoop(le),this.setAnimationLoop=function(q){Y=q},this.dispose=function(){}}}const Qg=new pt,zu=new We;zu.set(-1,0,0,0,1,0,0,0,1);function jg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,x,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),S(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),x=v.envMap,b=v.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(b)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function e1(i,e,t,n){let r={},s={};function a(v,x){const b=x.program;n.uniformBlockBinding(v,b,r[v.id])}function o(v,x){let b=r[v.id];b===void 0&&(g(v),b=l(v),r[v.id]=b,v.addEventListener("dispose",m));const E=x.program;n.updateUBOMapping(v,E);const M=e.render.frame;s[v.id]!==M&&(c(v),s[v.id]=M)}function l(v){const x=i.createBuffer(),b=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(v){const x=r[v.id],b=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,_=b.length;M<_;M++){const w=b[M];if(Array.isArray(w))for(let L=0,T=w.length;L<T;L++)u(w[L],M,L,E);else u(w,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,x,b,E){if(h(v,x,b,E)===!0){const M=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let L=0;L<_.length;L++){const T=_[L],P=S(T,!0);d(T,v.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,x,b){typeof v=="number"||typeof v=="boolean"?x[b]=v:v.isMatrix3?(x[b]=v.elements[0],x[b+1]=v.elements[1],x[b+2]=v.elements[2],x[b+3]=0,x[b+4]=v.elements[3],x[b+5]=v.elements[4],x[b+6]=v.elements[5],x[b+7]=0,x[b+8]=v.elements[6],x[b+9]=v.elements[7],x[b+10]=v.elements[8],x[b+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-b),b):v.toArray(x,b)}function h(v,x,b,E){const M=v.value,_=x+"_"+b;if(Array.isArray(M)){E[_]===void 0&&(E[_]=[]);const w=E[_];let L=!1;for(let T=0;T<M.length;T++)f(M[T],w,T)===!0&&(L=!0);return L}return f(M,E,_)}function f(v,x,b){if(x[b]===void 0)return typeof v=="number"||typeof v=="boolean"?x[b]=v:ArrayBuffer.isView(v)?x[b]=v.slice():x[b]=v.clone(),!0;{const E=x[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return x[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){const x=v.uniforms;let b=0;const E=16;for(let _=0,w=x.length;_<w;_++){const L=Array.isArray(x[_])?x[_]:[x[_]];for(let T=0,P=L.length;T<P;T++){const N=L[T],I=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(x[_])||Array.isArray(N.value);let B=b;for(let H=0,Q=I.length;H<Q;H++){const z=I[H],k=S(z,R),Y=b%E,le=Y%k.boundary,Ee=Y+le;b+=le,Ee!==0&&E-Ee<k.storage&&(b+=E-Ee),H===0&&(B=b),b+=k.storage}const G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((b-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}const M=b%E;return M>0&&(b+=E-M),v.__size=b,v.__cache={},this}function S(v,x){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){const x=v.target;x.removeEventListener("dispose",m),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:p}}const t1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gn=null;function n1(){return gn===null&&(gn=new ru(t1,16,16,di,yn),gn.name="DFG_LUT",gn.minFilter=Xt,gn.magFilter=Xt,gn.wrapS=Dn,gn.wrapT=Dn,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}class ks{constructor(e={}){const{canvas:t=Bh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Qt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const S=f,m=new Set([Do,Uo,Io]),p=new Set([Qt,An,ur,Hi,Po,No]),v=new Uint32Array(4),x=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let E=null,M=null;const _=[],w=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let P=!1,N=null,I=null,R=null,B=null;this._outputColorSpace=nn;let G=0,H=0,Q=null,z=-1,k=null;const Y=new bt,le=new bt;let Ee=null;const q=new et(0);let ie=0,ge=t.width,Re=t.height,ne=1,Me=null,Xe=null;const Pe=new bt(0,0,ge,Re),Be=new bt(0,0,ge,Re);let ze=!1;const j=new fr,se=new Bo;let ae=!1,xe=!1;const ce=new pt,Ve=new D,Ue=new bt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function tt(){return Q===null?ne:1}let O=n;function _t(y,F){return t.getContext(y,F)}let Je,ct,fe,ft,Fe,Ge,C,A,V,re,te,ue,pe,Z,$,he,U,ee,K,be,de,ve,Oe;try{const y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Co}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){const F="webgl2";if(O=_t(F,y),O===null)throw _t(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(y){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),lt("WebGLRenderer: "+y.message),y}function $e(){Je=new a0(O),Je.init(),de=new Jg(O,Je),ct=new Zm(O,Je,e,de),fe=new Xg(O,Je),ct.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),I=O.createFramebuffer(),R=O.createFramebuffer(),B=O.createFramebuffer(),ft=new c0(O),Fe=new Pg,Ge=new qg(O,Je,fe,Fe,ct,de,ft),C=new s0(T),A=new hf(O),ve=new Jm(O,A),V=new o0(O,A,ft,ve),re=new h0(O,V,A,ve,ft),ee=new u0(O,ct,Ge),$=new Km(Fe),te=new Lg(T,C,Je,ct,ve,$),ue=new jg(T,Fe),pe=new Ig,Z=new zg(Je),U=new qm(T,C,fe,re,g,l),he=new Wg(T,re,ct),Oe=new e1(O,ft,ct,fe),K=new Ym(O,Je,ft),be=new l0(O,Je,ft),ft.programs=te.programs,T.capabilities=ct,T.extensions=Je,T.properties=Fe,T.renderLists=pe,T.shadowMap=he,T.state=fe,T.info=ft}S!==Qt&&(L=new f0(S,t.width,t.height,o,r,s));const oe=new $g(T,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const y=Je.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Je.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(y){y!==void 0&&(ne=y,this.setSize(ge,Re,!1))},this.getSize=function(y){return y.set(ge,Re)},this.setSize=function(y,F,J=!0){if(oe.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=y,Re=F,t.width=Math.floor(y*ne),t.height=Math.floor(F*ne),J===!0&&(t.style.width=y+"px",t.style.height=F+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(ge*ne,Re*ne).floor()},this.setDrawingBufferSize=function(y,F,J){ge=y,Re=F,ne=J,t.width=Math.floor(y*J),t.height=Math.floor(F*J),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(S===Qt){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Y)},this.getViewport=function(y){return y.copy(Pe)},this.setViewport=function(y,F,J,W){y.isVector4?Pe.set(y.x,y.y,y.z,y.w):Pe.set(y,F,J,W),fe.viewport(Y.copy(Pe).multiplyScalar(tt()).round())},this.getScissor=function(y){return y.copy(Be)},this.setScissor=function(y,F,J,W){y.isVector4?Be.set(y.x,y.y,y.z,y.w):Be.set(y,F,J,W),fe.scissor(le.copy(Be).multiplyScalar(tt()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(y){fe.setScissorTest(ze=y)},this.setOpaqueSort=function(y){Me=y},this.setTransparentSort=function(y){Xe=y},this.getClearColor=function(y){return y.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,J=!0){let W=0;if(y){let X=!1;if(Q!==null){const we=Q.texture.format;X=m.has(we)}if(X){const we=Q.texture.type,Le=p.has(we),Se=U.getClearColor(),Te=U.getClearAlpha(),De=Se.r,qe=Se.g,nt=Se.b;Le?(v[0]=De,v[1]=qe,v[2]=nt,v[3]=Te,O.clearBufferuiv(O.COLOR,0,v)):(x[0]=De,x[1]=qe,x[2]=nt,x[3]=Te,O.clearBufferiv(O.COLOR,0,x))}else W|=O.COLOR_BUFFER_BIT}F&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),N=y},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),U.dispose(),pe.dispose(),Z.dispose(),Ge.dispose(),Fe.dispose(),C.dispose(),re.dispose(),V.dispose(),ve.dispose(),Oe.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",el),oe.removeEventListener("sessionend",tl),ni.stop()};function He(y){y.preventDefault(),Es("WebGLRenderer: Context Lost."),P=!0}function Ze(){Es("WebGLRenderer: Context Restored."),P=!1;const y=ft.autoReset,F=he.enabled,J=he.autoUpdate,W=he.needsUpdate,X=he.type;$e(),ft.autoReset=y,he.enabled=F,he.autoUpdate=J,he.needsUpdate=W,he.type=X}function Ae(y){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ht(y){const F=y.target;F.removeEventListener("dispose",ht),Ct(F)}function Ct(y){Hn(y),Fe.remove(y)}function Hn(y){const F=Fe.get(y).programs;F!==void 0&&(F.forEach(function(J){te.releaseProgram(J)}),y.isShaderMaterial&&te.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,J,W,X,we){F===null&&(F=Ye);const Le=X.isMesh&&X.matrixWorld.determinantAffine()<0,Se=Qu(y,F,J,W,X);fe.setMaterial(W,Le);let Te=J.index,De=1;if(W.wireframe===!0){if(Te=V.getWireframeAttribute(J),Te===void 0)return;De=2}const qe=J.drawRange,nt=J.attributes.position;let Ne=qe.start*De,it=(qe.start+qe.count)*De;we!==null&&(Ne=Math.max(Ne,we.start*De),it=Math.min(it,(we.start+we.count)*De)),Te!==null?(Ne=Math.max(Ne,0),it=Math.min(it,Te.count)):nt!=null&&(Ne=Math.max(Ne,0),it=Math.min(it,nt.count));const At=it-Ne;if(At<0||At===1/0)return;ve.setup(X,W,Se,J,Te);let gt,mt=K;if(Te!==null&&(gt=A.get(Te),mt=be,mt.setIndex(gt)),X.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*tt()),mt.setMode(O.LINES)):mt.setMode(O.TRIANGLES);else if(X.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),fe.setLineWidth(Ft*tt()),X.isLineSegments?mt.setMode(O.LINES):X.isLineLoop?mt.setMode(O.LINE_LOOP):mt.setMode(O.LINE_STRIP)}else X.isPoints?mt.setMode(O.POINTS):X.isSprite&&mt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ft=X._multiDrawStarts,Ie=X._multiDrawCounts,kt=X._multiDrawCount,ut=Te?A.get(Te).bytesPerElement:1,ii=Fe.get(W).currentProgram.getUniforms();for(let Ot=0;Ot<kt;Ot++)ii.setValue(O,"_gl_DrawID",Ot),mt.render(Ft[Ot]/ut,Ie[Ot])}else if(X.isInstancedMesh)mt.renderInstances(Ne,At,X.count);else if(J.isInstancedBufferGeometry){const Ft=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ie=Math.min(J.instanceCount,Ft);mt.renderInstances(Ne,At,Ie)}else mt.render(Ne,At)};function jo(y,F,J,W){N!==null&&y.isNodeMaterial&&N.setObject(W,y),ae===!0&&$.setState(y,J,!1),y.transparent===!0&&y.side===un&&y.forceSinglePass===!1?(y.side=Jt,y.needsUpdate=!0,qi(y,F,W),y.side=ui,y.needsUpdate=!0,qi(y,F,W),y.side=un):qi(y,F,W)}this.compile=function(y,F,J=null){J===null&&(J=y),N!==null&&N.renderStart(y,F,J),M=Z.get(J),M.init(F),w.push(M),J.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),y!==J&&y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),xe=this.localClippingEnabled,ae=$.init(this.clippingPlanes,xe),ae===!0&&$.setGlobalState(this.clippingPlanes,F),N!==null&&he.render(M.state.shadowsArray,J,F);const W=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const we=X.material;if(we)if(Array.isArray(we))for(let Le=0;Le<we.length;Le++){const Se=we[Le];jo(Se,J,F,X),W.add(Se)}else jo(we,J,F,X),W.add(we)}),M=w.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(y,F,J=null){const W=this.compile(y,F,J);return new Promise(X=>{function we(){if(W.forEach(function(Le){const Te=Fe.get(Le).currentProgram;(Te===void 0||Te.isReady())&&W.delete(Le)}),W.size===0){X(y);return}setTimeout(we,10)}Je.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let qs=null;function Ku(y){qs&&qs(y)}function el(){ni.stop()}function tl(){ni.start()}const ni=new Cu;ni.setAnimationLoop(Ku),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(y){qs=y,oe.setAnimationLoop(y),y===null?ni.stop():ni.start()},oe.addEventListener("sessionstart",el),oe.addEventListener("sessionend",tl),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(y,F);const J=oe.enabled===!0&&oe.isPresenting===!0,W=L!==null&&(Q===null||J)&&L.begin(T,Q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(F),F=oe.getCamera()),y.isScene===!0&&y.onBeforeRender(T,y,F,Q),M=Z.get(y,w.length),M.init(F),M.state.textureUnits=Ge.getTextureUnits(),w.push(M),ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?se.setFromArrayCamera(F):j.setFromProjectionMatrix(ce,dn,F.reversedDepth),xe=this.localClippingEnabled,ae=$.init(this.clippingPlanes,xe),E=pe.get(y,_.length),E.init(),_.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Le=T.xr.getDepthSensingMesh();Le!==null&&Js(Le,F,-1/0,T.sortObjects)}Js(y,F,0,T.sortObjects),E.finish(),N!==null&&N.updateLights(M.state.lightsArray),T.sortObjects===!0&&E.sort(Me,Xe),Ke=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ke&&U.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),ae===!0&&$.beginShadows();const X=M.state.shadowsArray;if(he.render(X,y,F),ae===!0&&$.endShadows(),(W&&L.hasRenderPass())===!1){const Le=E.opaque,Se=E.transmissive;if(M.setupLights(),F.isArrayCamera){const Te=F.cameras;if(Se.length>0)for(let De=0,qe=Te.length;De<qe;De++){const nt=Te[De];il(Le,Se,y,nt)}Ke&&U.render(y);for(let De=0,qe=Te.length;De<qe;De++){const nt=Te[De];nl(E,y,nt,nt.viewport)}}else Se.length>0&&il(Le,Se,y,F),Ke&&U.render(y),nl(E,y,F)}Q!==null&&H===0&&(Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q)),W&&L.end(T),y.isScene===!0&&y.onAfterRender(T,y,F),ve.resetDefaultState(),z=-1,k=null,w.pop(),w.length>0?(M=w[w.length-1],Ge.setTextureUnits(M.state.textureUnits),ae===!0&&$.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function Js(y,F,J,W){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)J=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){const Le=F.isArrayCamera?se:j;if(!y.frustumCulled||y.intersectsFrustum(Le)){W&&Ue.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ce);const Se=re.update(y),Te=y.material;Te.visible&&E.push(y,Se,Te,J,Ue.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){const Le=F.isArrayCamera?se:j;if(!y.frustumCulled||y.intersectsFrustum(Le)){const Se=re.update(y),Te=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ue.copy(y.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ue.copy(Se.boundingSphere.center)),Ue.applyMatrix4(y.matrixWorld).applyMatrix4(ce)),Array.isArray(Te)){const De=Se.groups;for(let qe=0,nt=De.length;qe<nt;qe++){const Ne=De[qe],it=Te[Ne.materialIndex];it&&it.visible&&E.push(y,Se,it,J,Ue.z,Ne,F)}}else Te.visible&&E.push(y,Se,Te,J,Ue.z,null,F)}}}const we=y.children;for(let Le=0,Se=we.length;Le<Se;Le++)Js(we[Le],F,J,W)}function nl(y,F,J,W){const{opaque:X,transmissive:we,transparent:Le}=y;M.setupLightsView(J),ae===!0&&$.setGlobalState(T.clippingPlanes,J),W&&fe.viewport(Y.copy(W)),X.length>0&&Tr(X,F,J),we.length>0&&Tr(we,F,J),Le.length>0&&Tr(Le,F,J),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function il(y,F,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){const Ne=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new wn(1,1,{generateMipmaps:!0,type:Ne?yn:Qt,minFilter:Fn,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const we=M.state.transmissionRenderTarget[W.id],Le=W.viewport||Y;we.setSize(Le.z*T.transmissionResolutionScale,Le.w*T.transmissionResolutionScale);const Se=T.getRenderTarget(),Te=T.getActiveCubeFace(),De=T.getActiveMipmapLevel();T.setRenderTarget(we),T.getClearColor(q),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),Ke&&U.render(J);const qe=T.toneMapping;T.toneMapping=On;const nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),ae===!0&&$.setGlobalState(T.clippingPlanes,W),Tr(y,J,W),Ge.updateMultisampleRenderTarget(we),Ge.updateRenderTargetMipmap(we),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let it=0,At=F.length;it<At;it++){const gt=F[it],{object:mt,geometry:Ft,material:Ie,group:kt}=gt;if(Ie.side===un&&mt.layers.test(W.layers)){const ut=Ie.side;Ie.side=Jt,Ie.needsUpdate=!0,rl(mt,J,W,Ft,Ie,kt),Ie.side=ut,Ie.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ge.updateMultisampleRenderTarget(we),Ge.updateRenderTargetMipmap(we))}T.setRenderTarget(Se,Te,De),T.setClearColor(q,ie),nt!==void 0&&(W.viewport=nt),T.toneMapping=qe}function Tr(y,F,J){const W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,we=y.length;X<we;X++){const Le=y[X],{object:Se,geometry:Te,group:De}=Le;let qe=Le.material;qe.allowOverride===!0&&W!==null&&(qe=W),Se.layers.test(J.layers)&&rl(Se,F,J,Te,qe,De)}}function rl(y,F,J,W,X,we){N!==null&&X.isNodeMaterial&&N.setObject(y,X),y.onBeforeRender(T,F,J,W,X,we),y.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(T,F,J,W,y,we),X.transparent===!0&&X.side===un&&X.forceSinglePass===!1?(X.side=Jt,X.needsUpdate=!0,T.renderBufferDirect(J,F,W,X,y,we),X.side=ui,X.needsUpdate=!0,T.renderBufferDirect(J,F,W,X,y,we),X.side=un):T.renderBufferDirect(J,F,W,X,y,we),y.onAfterRender(T,F,J,W,X,we)}function sl(y){let F=0;for(const J of y)J.texture!==null&&F++;return F}function qi(y,F,J){F.isScene!==!0&&(F=Ye);const W=Fe.get(y),X=M.state.lights,we=M.state.shadowsArray,Le=X.state.version,Se=te.getParameters(y,X.state,we,F,J,M.state.lightProbeGridArray),Te=te.getProgramCacheKey(Se);let De=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;const qe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=C.get(y.envMap||W.environment,qe),W.envMapRotation=W.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",ht),De=new Map,W.programs=De,W.programVariants=new Map);let nt=De.get(Te);if(nt!==void 0){if(W.currentProgram===nt&&W.lightsStateVersion===Le)return ol(y,Se),nt}else Se.uniforms=te.getUniforms(y),N!==null&&y.isNodeMaterial&&N.build(y,J,Se),y.onBeforeCompile(Se,T),nt=te.acquireProgram(Se,Te),De.set(Te,nt),W.uniforms=Se.uniforms;const Ne=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ne.clippingPlanes=$.uniform),ol(y,Se),W.needsLights=eh(y),W.lightsStateVersion=Le,W.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.lightProbe.value=X.state.probe,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=sl(M.state.lightProbeGridArray),W.currentProgram=nt,W.uniformsList=null,nt}function $u(y,F,J,W,X){const we=Fe.get(y),Le=we.currentProgram.id+","+W+","+X;let Se=we.programVariants.get(Le);return Se===void 0?(Se=qi(y,F,J),we.programVariants.set(Le,Se)):(we.currentProgram=Se,we.uniformsList=null,we.outputColorSpace=W,we.toneMapping=X),Se}function al(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=vs.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function ol(y,F){const J=Fe.get(y);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Qu(y,F,J,W,X){F.isScene!==!0&&(F=Ye),Ge.resetTextureUnits();const we=F.fog,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Se=Q===null?T.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:st.workingColorSpace,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,De=C.get(W.envMap||Le,Te),qe=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,nt=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ne=!!J.morphAttributes.position,it=!!J.morphAttributes.normal,At=!!J.morphAttributes.color;let gt=On;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(gt=T.toneMapping);const mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ft=mt!==void 0?mt.length:0,Ie=Fe.get(W),kt=M.state.lights;if(ae===!0&&(xe===!0||y!==k)){const vt=y===k&&W.id===z;$.setState(W,y,vt)}let ut=!1,ii=!1;W.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==kt.state.version||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==De||W.fog===!0&&Ie.fog!==we||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==$.numPlanes||Ie.numIntersection!==$.numIntersection)||Ie.vertexAlphas!==qe||Ie.vertexTangents!==nt||Ie.morphTargets!==Ne||Ie.morphNormals!==it||Ie.morphColors!==At||Ie.morphTargetsCount!==Ft||Ie.numLightProbeGrids!==sl(M.state.lightProbeGridArray)?ut=!0:(Ie.outputColorSpace!==Se||Ie.toneMapping!==gt)&&(ii=!0):(ut=!0,Ie.__version=W.version);let Ot=Ie.currentProgram;(ut===!0||ii===!0)&&(Ot=ii===!0?$u(W,F,X,Se,gt):qi(W,F,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,Ot,Ie));let Rr=!1,Gn=!1,ri=!1;const ot=Ot.getUniforms(),It=Ie.uniforms;if(fe.useProgram(Ot.program)&&(Rr=!0,Gn=!0,ri=!0),W.id!==z&&(z=W.id,Gn=!0),Rr||k!==y){fe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ot.setValue(O,"projectionMatrix",y.projectionMatrix),ot.setValue(O,"viewMatrix",y.matrixWorldInverse);const Lt=ot.map.cameraPosition;Lt!==void 0&&Lt.setValue(O,Ve.setFromMatrixPosition(y.matrixWorld)),ct.logarithmicDepthBuffer&&ot.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ot.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),k!==y&&(k=y,Gn=!0,ri=!0)}if(Ie.needsLights&&(kt.state.sunShadowMap.length>0&&ot.setValue(O,"sunShadowMap",kt.state.sunShadowMap,Ge),kt.state.directionalShadowMap.length>0&&ot.setValue(O,"directionalShadowMap",kt.state.directionalShadowMap,Ge),kt.state.spotShadowMap.length>0&&ot.setValue(O,"spotShadowMap",kt.state.spotShadowMap,Ge),kt.state.pointShadowMap.length>0&&ot.setValue(O,"pointShadowMap",kt.state.pointShadowMap,Ge)),X.isSkinnedMesh){ot.setOptional(O,X,"bindMatrix"),ot.setOptional(O,X,"bindMatrixInverse");const vt=X.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),ot.setValue(O,"boneTexture",vt.boneTexture,Ge))}X.isBatchedMesh&&(ot.setOptional(O,X,"batchingTexture"),ot.setValue(O,"batchingTexture",X._matricesTexture,Ge),ot.setOptional(O,X,"batchingIdTexture"),ot.setValue(O,"batchingIdTexture",X._indirectTexture,Ge),ot.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ot.setValue(O,"batchingColorTexture",X._colorsTexture,Ge));const sn=J.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&ee.update(X,J,Ot),(Gn||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,ot.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(It.envMapIntensity.value=F.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=n1()),Gn){if(ot.setValue(O,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&ju(It,ri),we&&W.fog===!0&&ue.refreshFogUniforms(It,we),ue.refreshMaterialUniforms(It,W,ne,Re,M.state.transmissionRenderTarget[y.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const vt=b;let Lt=0;for(const Tn of M.state.lightProbeGridArray)Tn.texture!==null&&(vt.textures[Lt]=Tn.texture,vt.min[Lt]=Tn.boundingBox.min,vt.max[Lt]=Tn.boundingBox.max,vt.resolution[Lt]=Tn.resolution,Lt++);for(const Tn in vt)vt[Tn].length=Lt;It.probesSH.value=vt.textures,It.probesMin.value=vt.min,It.probesMax.value=vt.max,It.probesResolution.value=vt.resolution}vs.upload(O,al(Ie),It,Ge)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(vs.upload(O,al(Ie),It,Ge),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ot.setValue(O,"center",X.center),ot.setValue(O,"modelViewMatrix",X.modelViewMatrix),ot.setValue(O,"normalMatrix",X.normalMatrix),ot.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const vt=W.uniformsGroups;for(let Lt=0,Tn=vt.length;Lt<Tn;Lt++){const cl=vt[Lt];Oe.update(cl,Ot),Oe.bind(cl,Ot)}}return Ot}function ju(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function eh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(y,F,J){const W=Fe.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Fe.get(y.texture).__webglTexture=F,Fe.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const J=Fe.get(y);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,J=0){Q=y,G=F,H=J;let W=null,X=!1,we=!1;if(y){const Se=Fe.get(y);if(Se.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,Se.__webglFramebuffer),Y.copy(y.viewport),le.copy(y.scissor),Ee=y.scissorTest,fe.viewport(Y),fe.scissor(le),fe.setScissorTest(Ee),z=-1;return}else if(Se.__webglFramebuffer===void 0)Ge.setupRenderTarget(y);else if(Se.__hasExternalTextures)Ge.rebindTextures(y,Fe.get(y.texture).__webglTexture,Fe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const qe=y.depthTexture;if(Se.__boundDepthTexture!==qe){if(qe!==null&&Fe.has(qe)&&(y.width!==qe.image.width||y.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(y)}}const Te=y.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(we=!0);const De=Fe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[F])?W=De[F][J]:W=De[F],X=!0):y.samples>0&&Ge.useMultisampledRTT(y)===!1?W=Fe.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?W=De[J]:W=De,Y.copy(y.viewport),le.copy(y.scissor),Ee=y.scissorTest}else Y.copy(Pe).multiplyScalar(ne).floor(),le.copy(Be).multiplyScalar(ne).floor(),Ee=ze;if(J!==0&&(W=I),fe.bindFramebuffer(O.FRAMEBUFFER,W)&&fe.drawBuffers(y,W),fe.viewport(Y),fe.scissor(le),fe.setScissorTest(Ee),X){const Se=Fe.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,J)}else if(we){const Se=F;for(let Te=0;Te<y.textures.length;Te++){const De=Fe.get(y.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,De.__webglTexture,J,Se)}}else if(y!==null&&J!==0){const Se=Fe.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,J)}z=-1};function ll(y){const F=Fe.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=ct.textureFormatReadable(y.format),F.__typeReadable=ct.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,J,W,X,we,Le,Se=0){if(!(y&&y.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le],Array.isArray(Te)&&(Te=Te[0])),Te){fe.bindFramebuffer(O.FRAMEBUFFER,Te);try{const De=y.textures[Se],qe=De.format,nt=De.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);const Ne=ll(De);if(Ne.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-W&&J>=0&&J<=y.height-X&&O.readPixels(F,J,W,X,de.convert(qe),de.convert(nt),we)}finally{const De=Q!==null?Fe.get(Q).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,F,J,W,X,we,Le,Se=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le],Array.isArray(Te)&&(Te=Te[0])),Te)if(F>=0&&F<=y.width-W&&J>=0&&J<=y.height-X){fe.bindFramebuffer(O.FRAMEBUFFER,Te);const De=y.textures[Se],qe=De.format,nt=De.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);const Ne=ll(De);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,it),O.bufferData(O.PIXEL_PACK_BUFFER,we.byteLength,O.STREAM_READ),O.readPixels(F,J,W,X,de.convert(qe),de.convert(nt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const At=Q!==null?Fe.get(Q).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,At);const gt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await zh(O,gt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,it),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,we),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(it),O.deleteSync(gt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,J=0){const W=Math.pow(2,-J),X=Math.floor(y.image.width*W),we=Math.floor(y.image.height*W),Le=F!==null?F.x:0,Se=F!==null?F.y:0;Ge.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Le,Se,X,we),fe.unbindTexture()},this.copyTextureToTexture=function(y,F,J=null,W=null,X=0,we=0){let Le,Se,Te,De,qe,nt,Ne,it,At;const gt=y.isCompressedTexture?y.mipmaps[we]:y.image;if(J!==null)Le=J.max.x-J.min.x,Se=J.max.y-J.min.y,Te=J.isBox3?J.max.z-J.min.z:1,De=J.min.x,qe=J.min.y,nt=J.isBox3?J.min.z:0;else{const ot=Math.pow(2,-X);Le=Math.floor(gt.width*ot),Se=Math.floor(gt.height*ot),y.isDataArrayTexture?Te=gt.depth:y.isData3DTexture?Te=Math.floor(gt.depth*ot):Te=1,De=0,qe=0,nt=0}W!==null?(Ne=W.x,it=W.y,At=W.z):(Ne=0,it=0,At=0);const mt=de.convert(F.format),Ft=de.convert(F.type);let Ie;F.isData3DTexture?(Ge.setTexture3D(F,0),Ie=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ge.setTexture2DArray(F,0),Ie=O.TEXTURE_2D_ARRAY):(Ge.setTexture2D(F,0),Ie=O.TEXTURE_2D),fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const kt=fe.getParameter(O.UNPACK_ROW_LENGTH),ut=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),ii=fe.getParameter(O.UNPACK_SKIP_PIXELS),Ot=fe.getParameter(O.UNPACK_SKIP_ROWS),Rr=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,gt.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,De),fe.pixelStorei(O.UNPACK_SKIP_ROWS,qe),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,nt);const Gn=y.isDataArrayTexture||y.isData3DTexture,ri=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const ot=Fe.get(y),It=Fe.get(F),sn=Fe.get(ot.__renderTarget),vt=Fe.get(It.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,sn.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Lt=0;Lt<Te;Lt++)Gn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(y).__webglTexture,X,nt+Lt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(F).__webglTexture,we,At+Lt)),O.blitFramebuffer(De,qe,De+Le,qe+Se,Ne,it,Ne+Le,it+Se,O.DEPTH_BUFFER_BIT,O.NEAREST);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Fe.has(y)){const ot=Fe.get(y),It=Fe.get(F);fe.bindFramebuffer(O.READ_FRAMEBUFFER,R),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let sn=0;sn<Te;sn++)Gn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.__webglTexture,X,nt+sn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ot.__webglTexture,X),ri?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.__webglTexture,we,At+sn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,we),X!==0?O.blitFramebuffer(De,qe,De+Le,qe+Se,Ne,it,Ne+Le,it+Se,O.COLOR_BUFFER_BIT,O.NEAREST):ri?O.copyTexSubImage3D(Ie,we,Ne,it,At+sn,De,qe,Le,Se):O.copyTexSubImage2D(Ie,we,Ne,it,De,qe,Le,Se);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ri?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(Ie,we,Ne,it,At,Le,Se,Te,mt,Ft,gt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Ie,we,Ne,it,At,Le,Se,Te,mt,gt.data):O.texSubImage3D(Ie,we,Ne,it,At,Le,Se,Te,mt,Ft,gt):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,we,Ne,it,Le,Se,mt,Ft,gt.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,we,Ne,it,gt.width,gt.height,mt,gt.data):O.texSubImage2D(O.TEXTURE_2D,we,Ne,it,Le,Se,mt,Ft,gt);fe.pixelStorei(O.UNPACK_ROW_LENGTH,kt),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,ii),fe.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,Rr),we===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Ie),fe.unbindTexture()},this.initRenderTarget=function(y){Fe.get(y).__webglFramebuffer===void 0&&Ge.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ge.setTextureCube(y,0):y.isData3DTexture?Ge.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ge.setTexture2DArray(y,0):Ge.setTexture2D(y,0),fe.unbindTexture()},this.resetState=function(){G=0,H=0,Q=null,fe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const xt=Math.PI/180,Mr=i=>(i%360+360)%360,Ht=(i,e,t)=>Math.min(t,Math.max(e,i));function hn(i,e){const t=Math.cos(e*xt);return new D(t*Math.cos(i*xt),t*Math.sin(i*xt),Math.sin(e*xt))}function Ca(i,e,t,n){return{up:i,east:e,north:i.clone().cross(e),az:t,alt:n}}const bc=hn(330,6),wt={Moon:Ca(bc,hn(270,66.54).cross(bc).normalize(),270,17),"North Pole":Ca(hn(0,90),hn(90,0),120,12),"South Pole":Ca(hn(0,-90),hn(90,0),260,12)};function Ps(i,e){return{az:Mr(Math.atan2(i.dot(e.east),i.dot(e.north))/xt),alt:Math.asin(Ht(i.dot(e.up),-1,1))/xt}}function Vs({site:i,az:e,alt:t,zoom:n},r,s){const a=i.north.clone().multiplyScalar(Math.cos(e*xt)).addScaledVector(i.east,Math.sin(e*xt)),o=a.clone().multiplyScalar(Math.cos(t*xt)).addScaledVector(i.up,Math.sin(t*xt)),l=a.cross(i.up),c=l.clone().cross(o),u=Math.max(s*.85,r*.39)*n,d=1/Math.hypot(1,r/(2*u),s/(2*u));function h(f,g=0){const S=f.dot(o);if(S<d-.12||S<=0)return;const m=r/2+f.dot(l)*u/S,p=s/2-f.dot(c)*u/S;if(!(m<-g||m>r+g||p<-g||p>s+g))return{x:m,y:p}}return{site:i,forward:o,right:l,vertical:c,focal:u,width:r,height:s,project:h}}function i1(i){const[e,t,n]=i.field,r=hn(i.ra+90,0),s=i.p.clone().cross(r),a=n*xt;return{x:r.clone().multiplyScalar(-Math.cos(a)).addScaledVector(s,-Math.sin(a)),y:r.clone().multiplyScalar(Math.sin(a)).addScaledVector(s,-Math.cos(a)),width:2*Math.tan(e*xt/120),height:2*Math.tan(t*xt/120)}}const r1=`
  uniform vec3 forward, right, vertical, east, north, zenith;
  uniform sampler2D galaxy, earth, faint;
  uniform bool moon, arctic;
  uniform float focus;
  varying vec2 screen;
  const float pi = 3.14159265;
  float noise(vec2 p) {
    return fract(52.982 * fract(dot(p, vec2(.06711,.005837))));
  }
  float cloud(vec2 p) {
    vec2 i=floor(p),f=smoothstep(0.,1.,fract(p));
    return mix(mix(noise(i),noise(i+vec2(1.,0.)),f.x),
        mix(noise(i+vec2(0.,1.)),noise(i+1.),f.x),f.y);
  }
  void main() {
    vec3 ray = normalize(forward + right*screen.x + vertical*screen.y);
    float az = atan(dot(ray,east),dot(ray,north));
    float h = asin(clamp(dot(ray,zenith),-1.,1.));
    vec2 uv = vec2(.5-atan(ray.y,ray.x)/(2.*pi), .5+asin(ray.z)/pi);
    // Sample on the unwrapped longitude derivative across the 12 h meridian.
    vec2 dx=dFdx(uv), dy=dFdy(uv);
    dx.x-=round(dx.x);
    dy.x-=round(dy.x);
    vec3 dust=textureGrad(galaxy,uv,dx,dy).rgb;
    float distant=textureGrad(faint,uv,.74*dx,.74*dy).r;
    float density = dot(dust,vec3(.27,.58,.15));
    float glow = exp(-max(h,0.)*3.);
    vec3 sky = vec3(.009,.013,.031) + vec3(.015,.021,.036)*glow;
    // Compress the bright galactic bulge, retain warm dust and cool faint stars.
    float dark=1.-.33*exp(-density*10.);
    sky += dust*vec3(.46,.51,.73)*dark*(.86+.44*density);
    sky += vec3(.39,.21,.07)*density*density;
    sky += vec3(.74,.82,1.)*distant*.39*min(1.,focus*.6);
    sky = min(sky, .65+.32*(1.-exp(-max(sky-.65,0.)*3.1)));
    float grain = noise(gl_FragCoord.xy)-.5;
    if (moon) {
      // EPIC disk, limb scattering and the terminator of a gibbous Earth.
      // Use the same light vector as the shadow camera on the lunar surface.
      vec3 local=vec3(dot(ray,east),dot(ray,zenith),dot(ray,north));
      float a=radians(236.), b=radians(12.);
      vec3 center=vec3(sin(a)*cos(b),sin(b),cos(a)*cos(b));
      vec3 tangent=vec3(cos(a),0.,-sin(a));
      vec3 up=cross(center,tangent);
      vec2 p=vec2(dot(local,tangent),dot(local,up))/sin(radians(.955));
      float r=length(p);
      float aa=max(.001,fwidth(r));
      vec3 normal=vec3(p,sqrt(max(0.,1.-r*r)));
      float light=dot(normal,normalize(vec3(.81,.51,.51)));
      float day=smoothstep(-.05,.26,light);
      vec3 globe=texture2D(earth,vec2(.507,.494)+.394*p).rgb;
      globe=pow(globe,vec3(1.38,1.15,.98))*vec3(1.18,1.17,1.3);
      globe=globe*day*pow(max(0.,light),.23)+vec3(.018,.034,.074);
      globe+=vec3(.28,.65,.92)*pow(min(1.,r),9.)*(.06+.6*day);
      if(dot(local,center)>.9) {
        float corona=exp(-abs(r-1.)*11.)*.42+exp(-r*1.23)*.32;
        sky=mix(sky,globe,1.-smoothstep(1.-aa,1.+aa,r));
        sky+=vec3(.32,.68,1.)*corona*(.23+.77*day);
      }
    } else {
      float haze=exp(-max(h,0.)*8.6);
      vec3 fog=arctic ? vec3(.268,.455,.561) : vec3(.327,.452,.604);
      float solar=pow(max(0.,cos(az-(arctic?1.31:-.86))),7.);
      sky*=1.-.58*haze;
      sky+=vec3(.046,.11,.21)*glow;
      sky=mix(sky,vec3(.14,.28,.435),haze*.73);
      sky+=solar*vec3(.33,.145,.076)*exp(-h*h*45.);
      if(h<.38) {
        // Ray through the shallow layer of ice haze over the horizon.
        vec2 p=vec2(sin(az),cos(az))*1.65/(max(h,0.)+.056);
        p.y*=1.83;
        p+=.81*cloud(p*.74);
        float mist=cloud(p)*.54+cloud(p*2.7)*.25+cloud(p*6.2)*.14+cloud(p*14.)*.07;
        float streaks=smoothstep(.33,.89,mist)*(1.-smoothstep(.02,.38,h));
        sky=mix(sky,fog+solar*vec3(.22,.09,.04),streaks*.23);
        sky=mix(sky,fog,exp(-max(0.,h-.004)*(25.-streaks*8.)));
      }
      if (h < 0.) {
        vec2 p = vec2(sin(az),cos(az))/max(-h,.0002);
        float ripple = sin(p.x*7.+sin(p.y*2.))+sin(p.y*10.+sin(p.x*5.));
        sky = mix(vec3(.14,.23,.36),fog,exp(h*20.));
        sky += (ripple*.014+grain*.022)*smoothstep(.0,.08,-h);
      }
    }
    gl_FragColor = vec4(sky+grain*.012,1.);
  }`;function Mo(i,e=i.width){const t=document.createElement("canvas");t.width=e,t.height=e/2;const n=t.getContext("2d");return n.drawImage(i,0,0,t.width,t.height),n.getImageData(0,0,t.width,t.height).data}function s1(i){const e=Mo(i),t=new Float32Array(i.width);for(let n=0;n<i.width;n++){let r=0;for(;r<i.height&&e[4*(r*i.width+n)+3]<128;)r++;t[n]=Math.max(0,(.463-r/i.height)/(.64*xt))}return n=>t[Math.floor(Mr(n+360*.68)*i.width/360)]}function a1(i,e,t,n,r,s){if(!e)return o1(i,t,n);const a=new ks({canvas:i,context:e}),o=new Os,l=new zs(-1,1,1,-1,0,2);function c(f){const g=new Nt(f);return f===s&&(g.format=Ds),g.wrapS=hi,g.needsUpdate=!0,{value:g}}const u={galaxy:c(t),earth:c(r),faint:c(s),moon:{value:!0},arctic:{value:!1},focus:{value:1}};for(const f of["forward","right","vertical","east","north","zenith"])u[f]={value:new D};const d=new zn({uniforms:u,vertexShader:`varying vec2 screen;
      void main(){screen=position.xy;gl_Position=vec4(screen,0.,1.);}`,fragmentShader:r1}),h=new en(new xr(2,2),d);return h.frustumCulled=!1,o.add(h),({width:f,height:g,focal:S,forward:m,right:p,vertical:v,site:x},b)=>{const E=Math.round(f*b),M=Math.round(g*b);(i.width!==E||i.height!==M)&&a.setSize(E,M,!1),u.forward.value.copy(m),u.right.value.copy(p).multiplyScalar(f/(2*S)),u.vertical.value.copy(v).multiplyScalar(g/(2*S)),u.east.value.copy(x.east),u.north.value.copy(x.north),u.zenith.value.copy(x.up),u.moon.value=x===wt.Moon,u.arctic.value=x===wt["North Pole"],u.focus.value=S/g,a.render(o,l)}}function o1(i,e,t){const n=i.getContext("2d"),r=Mo(e,3072),s=Mo(t),a=new D;return({width:o,height:l,focal:c,forward:u,right:d,vertical:h,site:f},g,S)=>{const m=Math.min(1,(S?520:1400)/o),p=i.width=Math.round(o*m),v=i.height=Math.round(l*m),x=n.createImageData(p,v),b=f===wt.Moon;for(let E=0,M=0;E<v;E++)for(let _=0;_<p;_++,M+=4){a.copy(u).addScaledVector(d,(_-p/2)/(m*c)).addScaledVector(h,(v/2-E)/(m*c)).normalize();const w=Math.atan2(a.dot(f.east),a.dot(f.north)),L=Math.asin(a.dot(f.up)),T=(.5-Math.atan2(a.y,a.x)/(2*Math.PI))*3072,P=(.5-Math.asin(a.z)/Math.PI)*1536,N=4*((T|0)+3072*(P|0)),I=4*(((.68+w/(2*Math.PI))%1*t.width|0)+((.463-L*(L>0?.64:.29))*t.height|0)*t.width),R=Math.exp(-Math.max(0,L)*3),B=b&&s[I+3]>127;for(let G=0;G<3;G++){const H=3+5*G+(11+7*G)*R+r[N+G]*(.36+.14*G+.32*r[N+1]/255);x.data[M+G]=B?5+155*(s[I]/255)**1.55:b?H:L<0?40+G*19:H+(26+G*16)*R}x.data[M+3]=255}n.putImageData(x,0,0)}}const l1=[["Andromeda",[.75,43],[[[30.9748,42.3297],[17.433,35.6206],[9.832,30.861],[2.0969,29.0904]],[[14.3017,23.4176],[11.8347,24.2672],[9.6389,29.3118],[9.832,30.861],[9.2202,33.7193],[-5.4658,43.2681],[-14.5197,42.326]],[[-5.4658,43.2681],[-4.8979,44.3339],[-5.609,46.4582]],[[17.433,35.6206],[14.1884,38.4993],[12.4535,41.0789],[17.3755,47.2418],[24.4982,48.6282]],[[-4.8979,44.3339],[-3.4915,46.4203]]]],["Antlia",[156,-36],[[[142.3113,-35.9513],[156.7879,-31.0678],[164.1794,-37.1378]]]],["Apus",[-120,-74],[[[-138.0345,-79.0448],[-114.9133,-78.6957],[-109.2306,-77.5174],[-111.6372,-78.8971]]]],["Aquarius",[-22.5,-5],[[[-48.081,-9.4958],[-46.8365,-8.9833],[-37.1103,-5.5712],[-28.554,-.3199],[-24.5859,-1.3873],[-22.792,-.02],[-21.1609,-.1175],[-16.8464,-7.5796],[-10.5241,-9.1825],[-12.6383,-21.1724]],[[-37.1103,-5.5712],[-28.3907,-13.8697]],[[-28.554,-.3199],[-25.7915,-7.7833]],[[-22.792,-.02],[-23.6807,1.3774]],[[-9.2574,-20.1006],[-10.5241,-9.1825],[-4.5591,-17.8165]]]],["Aquila",[-69,8],[[[-63.4351,10.6133],[-62.3042,8.8683],[-61.1717,6.4068],[-57.1738,-.8215],[-61.8818,1.0057],[-68.6254,3.1148],[-73.6475,13.8635],[-62.3042,8.8683],[-68.6254,3.1148],[-73.4378,-4.8826]]]],["Ara",[-102,-56],[[[-98.6514,-56.3777],[-97.2254,-60.6838],[-107.5535,-59.0414],[-105.345,-55.9901],[-105.104,-53.1604],[-97.0396,-49.8761],[-98.675,-55.5299]]]],["Aries",[42,22],[[[42.496,27.2605],[31.7934,23.4624],[28.66,20.808],[28.3826,19.2939]]]],["Auriga",[82.5,37],[[[89.8822,44.9474],[79.1723,45.998],[76.6287,41.2345],[74.2484,33.1661],[81.573,28.6075],[89.9303,37.2126],[89.8822,44.9474],[89.8818,54.2847],[79.1723,45.998],[75.4922,43.8233],[75.6195,41.0758]]]],["Boötes",[-136.5,35],[[[-153.1844,17.4569],[-151.3288,18.3977],[-146.0847,19.1824],[-142.0425,30.3714],[-141.9805,38.3083],[-134.5135,40.3906],[-131.1243,33.3148],[-138.7533,27.0742],[-146.0847,19.1824],[-139.7127,13.7283]],[[-141.9805,38.3083],[-145.9041,46.0883],[-146.6341,51.7879],[-143.7008,51.8507],[-145.9041,46.0883]]]],["Caelum",[73.5,-42],[[[67.7087,-44.9537],[70.1405,-41.8638],[70.5145,-37.1443],[76.1017,-35.483]]]],["Camelopardalis",[84,72],[[[74.3217,53.7521],[75.8545,60.4422],[73.5125,66.3427],[57.5896,71.3323],[57.3803,65.526],[52.2672,59.9403]],[[73.5125,66.3427],[94.7116,69.3198],[105.0168,76.9774]]]],["Cancer",[128.25,27],[[[134.6218,11.8577],[131.1712,18.1543],[130.8214,21.4685],[131.6666,28.7651]],[[131.1712,18.1543],[124.1288,9.1855]]]],["Canes Venatici",[-168,43],[[[-165.9981,38.3149],[-171.5644,41.3575]]]],["Canis Major",[97.5,-26],[[[95.6749,-17.9559],[101.2872,-16.7161],[105.7561,-23.8333],[107.0979,-26.3932],[105.4298,-27.9348],[104.6565,-28.9721],[95.0783,-30.0634]],[[111.0238,-29.3031],[107.0979,-26.3932]],[[101.2872,-16.7161],[104.0343,-17.0542],[105.9396,-15.6333],[103.5475,-12.0386],[104.0343,-17.0542]]]],["Canis Minor",[109.5,5],[[[114.8255,5.225],[111.7877,8.2893]]]],["Capricornus",[-45,-22],[[[-55.588,-12.5082],[-54.7472,-14.7814],[-52.7849,-17.8137],[-48.4761,-25.2709],[-47.0446,-26.9191],[-38.3332,-22.4113],[-33.2398,-16.1273],[-34.9773,-16.6623],[-39.4383,-16.8345],[-43.5132,-17.2329],[-55.588,-12.5082]]]],["Carina",[144,-66],[[[99.4403,-43.1959],[95.988,-52.6957],[138.2999,-69.7172],[153.4342,-70.0379],[160.7392,-64.3945],[158.0061,-61.6853],[154.2707,-61.3323],[139.2725,-59.2752],[125.6285,-59.5095],[119.1946,-52.9824],[122.3831,-47.3366],[131.1759,-54.7088],[139.2725,-59.2752]],[[160.7392,-64.3945],[166.6351,-62.4241],[167.1417,-61.9472],[168.1501,-60.3176],[167.1475,-58.975],[163.3736,-58.8532],[158.0061,-61.6853]]]],["Cassiopeia",[-6,55.5],[[[28.5989,63.6701],[21.454,60.2353],[14.1772,60.7167],[10.1268,56.5373],[2.2945,59.1498]]]],["Centaurus",[-160.5,-40],[[[170.2517,-54.491],[-177.9104,-50.7224],[-172.9901,-50.2306],[-169.6207,-48.9599],[-155.0281,-53.4664],[-151.1151,-47.2884],[-152.5959,-42.4737],[-152.6238,-41.6877],[-148.3294,-36.37],[-141.1232,-42.1578],[-135.2096,-42.1042]],[[-152.6238,-41.6877],[-159.8508,-36.7123]],[[-140.1038,-60.8372],[-155.0281,-53.4664],[-149.0441,-60.373]],[[-172.9901,-50.2306],[-177.087,-52.3685],[172.942,-59.4421]]]],["Cepheus",[-22.5,71],[[[-52.6046,62.9941],[-48.6776,61.8388],[-40.3551,62.5856],[-34.1231,58.78],[-26.2409,57.0436],[-27.2863,58.2013],[-22.7072,58.4152],[-17.5799,66.2004],[-5.1631,77.6323],[-37.835,70.5607],[-40.3551,62.5856]],[[-37.835,70.5607],[-17.5799,66.2004]]]],["Cetus",[28.5,-5],[[[40.8252,3.2358],[38.9686,5.5932],[37.0398,8.4601],[41.2356,10.1141],[44.9288,8.9074],[45.5699,4.0897],[40.8252,3.2358],[39.8707,.3285],[34.8366,-2.9776],[27.8651,-10.335],[26.017,-15.9375],[10.8974,-17.9866],[4.857,-8.8239],[17.1475,-10.1823],[21.0059,-8.1833],[27.8651,-10.335]]]],["Chamaeleon",[-171,-81],[[[124.6315,-76.9197],[158.8671,-78.6078],[161.318,-80.4696],[-175.4132,-79.3122],[179.9066,-78.2218],[158.8671,-78.6078]]]],["Circinus",[-142.5,-67],[[[-130.6215,-58.8012],[-139.3733,-64.9751],[-129.1556,-59.3208]]]],["Columba",[85.5,-39],[[[95.5285,-33.4364],[87.74,-35.7683],[84.9122,-34.0741],[82.8031,-35.4705]],[[87.74,-35.7683],[89.7867,-42.8151]]]],["Coma Berenices",[-166.5,24],[[[-162.503,17.5294],[-162.0317,27.8782],[-173.2655,28.2684]]]],["Corona Austrina",[-78,-40],[[[-75.3193,-37.1074],[-73.3954,-37.0634],[-72.6319,-37.9045],[-72.4927,-39.3408],[-72.9126,-40.4967],[-74.2213,-42.0951],[-77.6042,-43.4341],[-81.6242,-42.3125]]]],["Corona Borealis",[-121.5,32],[[[-126.7676,31.3591],[-128.0428,29.1057],[-126.328,26.7147],[-124.3143,26.2956],[-122.6015,26.0684],[-120.6031,26.8779],[-119.6393,29.8511]]]],["Corvus",[-174,-19.5],[[[-177.8966,-24.7289],[-177.4688,-22.6198],[-176.0485,-17.5419],[-172.5339,-16.5154],[-171.4032,-23.3968],[-177.4688,-22.6198]]]],["Crater",[174.75,-15],[[[174.1705,-9.8022],[171.1525,-10.8593],[169.8352,-14.7785],[164.9436,-18.2988],[167.9145,-22.8258],[170.8412,-18.78],[171.2205,-17.684],[176.1907,-18.3507],[179.004,-17.1508]],[[169.8352,-14.7785],[171.2205,-17.684]]]],["Crux",[-166.5,-62],[[[-168.0697,-59.6888],[-176.2137,-58.7489]],[[-173.3504,-63.0991],[-172.2085,-57.1132]]]],["Cygnus",[-52.5,50],[[[-41.7659,30.2269],[-48.4472,33.9703],[-54.4429,40.2567],[-63.7563,45.1308],[-67.5735,51.7298],[-70.7243,53.3685]],[[-49.642,45.2803],[-54.4429,40.2567],[-60.9235,35.0834],[-67.3197,27.9597]]]],["Delphinus",[-51,6],[[[-51.6968,11.3033],[-50.6127,14.5951],[-50.0905,15.9121],[-48.3381,16.1241],[-49.1353,15.0746],[-50.6127,14.5951]]]],["Dorado",[76.5,-64],[[[64.0066,-51.4866],[68.4991,-55.045],[83.4063,-62.4898],[86.1932,-65.7355],[88.5252,-63.0896],[83.4063,-62.4898],[76.3777,-57.4727],[68.4991,-55.045]]]],["Draco",[-91.5,64],[[[-91.6178,56.8726],[-90.8485,51.4889],[-97.3918,52.3014],[-96.9332,55.173],[-91.6178,56.8726],[-71.8612,67.6615],[-84.8107,71.3378],[-102.8034,65.7147],[-114.0021,61.5142],[-119.5277,58.5653],[-128.7676,58.9661],[-148.9027,64.3759],[-171.6294,69.7882],[172.8509,69.3311]],[[-84.8107,71.3378],[-84.7359,72.7328]],[[-71.8612,67.6615],[-62.9569,70.2679]]]],["Equuleus",[-39.75,11.5],[[[-41.044,5.2478],[-41.3799,10.007],[-42.4146,10.1316]]]],["Eridanus",[52.5,-18],[[[76.9624,-5.0864],[71.3756,-3.2547],[69.0798,-3.3525],[62.9664,-6.8376],[59.5074,-13.5085],[56.5356,-12.1016],[55.8121,-9.7634],[53.2327,-9.4583],[44.1069,-8.8981],[41.0306,-13.8587],[41.2758,-18.5726],[45.5979,-23.6245],[49.8792,-21.7579],[53.447,-21.6329],[56.712,-23.2497],[68.8877,-30.5623],[66.0092,-34.0168],[64.4736,-33.7983],[57.3635,-36.2003],[54.2737,-40.2745],[49.9819,-43.0698],[44.5653,-40.3047],[40.1668,-39.8554],[36.7463,-47.7038],[34.1274,-51.5122],[28.9895,-51.6089],[24.4285,-57.2368]]]],["Fornax",[40.5,-28],[[[48.0189,-28.9876],[42.2726,-32.4059],[31.1227,-29.2968]]]],["Gemini",[107.25,23.5],[[[93.7194,22.5068],[95.7401,22.5136],[100.983,25.1311],[107.7849,30.2452],[113.6494,31.8883],[116.329,28.0262],[113.9806,26.8957],[110.0307,21.9823],[106.0272,20.5703],[99.4279,16.3993],[101.3224,12.8956]],[[110.0307,21.9823],[109.5232,16.5404]]]],["Grus",[-18,-41.5],[[[-14.78,-52.7541],[-17.8613,-51.3169],[-19.3331,-46.8846],[-22.5607,-43.7492],[-27.9417,-46.961],[-19.3331,-46.8846]],[[-22.6826,-43.4956],[-26.0962,-41.3467],[-28.4713,-39.5434],[-31.5178,-37.3649]]]],["Hercules",[-106.5,35],[[[-114.5199,19.1531],[-112.445,21.4896],[-109.6785,31.6027],[-109.276,38.9223],[-111.4742,42.437],[-115.0648,46.3134],[-117.8076,44.9349],[-121.8311,42.4515]],[[-109.6785,31.6027],[-104.9276,30.9264]],[[-109.276,38.9223],[-101.2382,36.8092]],[[-90.9367,37.2505],[-99.0794,37.1459],[-101.2382,36.8092],[-104.9276,30.9264],[-101.242,24.8392],[-93.3853,27.7207],[-90.5588,29.2479],[-88.1144,28.7625]],[[-101.3381,14.3903],[-112.445,21.4896]]]],["Horologium",[51,-52],[[[63.5005,-42.2944],[40.6394,-50.8003],[39.3515,-52.5431],[40.1651,-54.5499],[45.9034,-59.7378],[44.6992,-64.0713]]]],["Hydra",[150,-22],[[[131.6938,6.4188],[132.1082,5.8378],[130.8061,3.3987],[129.6893,3.3414],[129.414,5.7038],[131.6938,6.4188],[133.8484,5.9456],[138.5911,2.3143],[144.964,-1.1428],[141.8968,-8.6586],[147.8696,-14.8466],[152.647,-12.3541],[156.5226,-16.8363],[162.4062,-16.1936],[173.2505,-31.8576],[178.2272,-33.9081],[-160.2696,-23.1715],[-148.4071,-26.6824],[-137.4279,-27.9604]]]],["Hydrus",[34.5,-72],[[[6.4378,-77.2542],[56.8098,-74.239],[39.8973,-68.2669],[35.4373,-68.6594],[28.7339,-67.6473],[29.6925,-61.5699]]]],["Indus",[-42,-55.5],[[[-50.6082,-47.2915],[-48.9903,-51.921],[-46.2975,-58.4542],[-30.5205,-54.9926],[-40.0334,-53.4494],[-50.6082,-47.2915]]]],["Lacerta",[-18,47],[[[-24.1099,52.229],[-22.1771,50.2825],[-22.6174,47.7069],[-24.7436,46.5366],[-22.3781,43.1234],[-19.8714,44.2763],[-22.6174,47.7069],[-23.8709,49.4764],[-24.1099,52.229]],[[-22.3781,43.1234],[-26.5303,39.7149],[-26.0076,37.7487]]]],["Leo",[159,15],[[[152.093,11.9672],[151.8331,16.7627],[154.9931,19.8415],[168.5271,20.5237],[177.2649,14.5721],[168.56,15.4296],[152.093,11.9672]],[[154.9931,19.8415],[154.1726,23.4173],[148.1909,26.007],[146.4628,23.7743]]]],["Leo Minor",[157.5,30],[[[151.8573,35.2447],[156.4784,33.7961],[163.3279,34.2149],[156.9708,36.7072],[151.8573,35.2447],[143.5558,36.3976]]]],["Lepus",[88.5,-25],[[[91.5388,-14.9353],[89.1012,-14.1677],[86.7389,-14.822],[83.1826,-17.8223],[78.2329,-16.2055],[76.3653,-22.371],[82.0613,-20.7594],[86.1158,-22.4484],[87.8304,-20.8791]],[[78.3078,-12.9413],[78.2329,-16.2055],[79.8939,-13.1768]]]],["Libra",[-129,-26],[[[-133.9824,-25.282],[-137.2804,-16.0418],[-130.7483,-9.3829],[-126.1184,-14.7895],[-125.744,-28.1351],[-125.336,-29.7778]],[[-137.2804,-16.0418],[-126.1184,-14.7895]]]],["Lupus",[-131.25,-35],[[[-122.2603,-33.6272],[-125.0584,-34.4119],[-129.5485,-36.2614],[-129.657,-40.6475],[-135.367,-43.134],[-139.5177,-47.3882],[-131.9288,-52.0992],[-130.3666,-47.8753],[-129.3297,-44.6896],[-126.2148,-41.1668],[-119.9695,-38.3967],[-118.3519,-36.8023]],[[-129.657,-40.6475],[-126.2148,-41.1668]]]],["Lynx",[121.5,49],[[[94.9058,59.011],[104.3192,58.4228],[111.6785,49.2115],[125.7088,43.1881],[135.1599,41.7829],[139.711,36.8026],[140.2638,34.3926]]]],["Lyra",[-81,30],[[[-78.8068,37.6051],[-78.9051,39.6127],[-80.7653,38.7837],[-78.8068,37.6051],[-76.3738,36.8986],[-75.2641,32.6896],[-77.48,33.3627],[-78.8068,37.6051]]]],["Mensa",[82.5,-80],[[[92.5603,-74.753],[82.9709,-76.341],[73.7967,-74.9369],[75.6792,-71.3143]]]],["Microscopium",[-43.5,-37],[[[-47.508,-33.7797],[-47.8786,-43.9885],[-39.8098,-40.8095],[-40.5155,-32.1725],[-44.6772,-32.2578],[-47.508,-33.7797]]]],["Monoceros",[114.75,-6],[[[115.3118,-9.5511],[122.1485,-2.9838],[107.9661,-.4928],[97.2045,-7.0331],[93.7139,-6.2748]],[[107.9661,-.4928],[101.9652,2.4122],[95.942,4.5929],[98.2259,7.333],[100.2444,9.8958]]]],["Musca",[-165,-73],[[[176.4017,-66.7288],[-175.6072,-67.9607],[-170.7041,-69.1356],[-168.43,-68.1081],[-164.4322,-71.5489],[-171.8833,-72.133],[-170.7041,-69.1356]]]],["Norma",[-117,-52],[[[-118.3773,-45.1732],[-113.204,-47.5548],[-115.0399,-50.1555],[-119.1963,-49.2297],[-118.3773,-45.1732]]]],["Octans",[-60,-80],[[[-143.2699,-83.6679],[-18.4854,-81.3816],[-34.6306,-77.39],[-143.2699,-83.6679]]]],["Ophiuchus",[-102,3],[[[-90.2434,-9.7736],[-93.0268,2.7073],[-94.1319,4.5673],[-96.2664,12.56],[-105.5829,9.375],[-112.2716,1.9839],[-116.4136,-3.6943],[-115.4196,-4.6925],[-110.7103,-10.5671],[-102.4055,-15.7249]],[[-105.5829,9.375],[-110.7103,-10.5671],[-112.2151,-16.6127],[-113.244,-18.4563],[-113.9742,-20.0373],[-113.6037,-23.4472]],[[-94.1319,4.5673],[-102.4055,-15.7249],[-99.4976,-24.9995],[-98.1614,-29.867]]]],["Orion",[84,13],[[[91.893,14.7685],[88.5958,20.2762],[90.9799,20.1385],[92.985,14.2088],[90.5958,9.6473],[88.7929,7.4071],[81.2828,6.3497],[73.7239,10.1508]],[[74.6371,1.714],[73.5629,2.4407],[72.8015,5.6051],[72.46,6.9613],[72.653,8.9002],[73.7239,10.1508],[74.0928,13.5145],[76.1423,15.4041],[77.4248,15.5972]],[[78.6345,-8.2016],[81.1192,-2.3971],[83.0017,-.2991],[81.2828,6.3497],[83.7845,9.9342],[88.7929,7.4071],[85.1897,-1.9426],[86.9391,-9.6696]],[[85.1897,-1.9426],[84.0534,-1.2019],[83.0017,-.2991]]]],["Pavo",[-63,-62],[[[-53.5881,-56.7351],[-48.7604,-66.2032],[-57.8183,-66.1821],[-76.9457,-62.1876],[-84.1932,-61.4939],[-87.8549,-63.6686],[-93.5667,-64.7239],[-79.2411,-71.4281],[-59.8519,-72.9105],[-48.7604,-66.2032],[-38.3891,-65.3662]]]],["Pegasus",[-25.5,16],[[[-27.5031,33.1782],[-19.2494,30.2212],[-14.0564,28.0828],[2.0969,29.0904],[3.309,15.1836],[-13.8098,15.2053],[-18.3267,12.1729],[-19.6345,10.8314],[-27.4501,6.1979],[-33.9535,9.875]],[[-13.8098,15.2053],[-14.0564,28.0828],[-17.4992,24.6016],[-18.3672,23.5657],[-28.2472,25.3451],[-33.8386,25.645]]]],["Perseus",[66,45],[[[56.0797,32.2882],[58.533,31.8836],[59.7413,35.791],[59.4635,40.0102],[56.2985,42.5785],[55.7313,47.7876],[54.1224,48.1926],[51.0807,49.8612],[46.1991,53.5064],[42.6742,55.8955],[43.5644,52.7625],[47.2667,49.6133],[47.374,44.8575],[47.0422,40.9556],[47.8224,39.6116],[46.2941,38.8403],[44.6903,39.6627],[44.9162,41.0329],[47.0422,40.9556]],[[61.646,50.3513],[63.7244,48.4093],[62.1654,47.7125],[55.7313,47.7876]],[[47.2667,49.6133],[41.0499,49.2284],[25.9152,50.6887]]]],["Phoenix",[16.5,-43],[[[6.571,-42.306],[16.521,-46.7184],[22.0914,-43.3182],[22.8129,-49.0727],[17.0962,-55.2458],[16.521,-46.7184],[2.3527,-45.7474],[6.571,-42.306]]]],["Pictor",[82.5,-50],[[[102.0477,-61.9414],[87.4569,-56.1667],[86.8212,-51.0665]]]],["Pisces",[19.5,15],[[[18.4373,24.5837],[17.9152,30.0896],[19.8666,27.2641],[18.4373,24.5837],[17.8634,21.0347],[22.8709,15.3458],[26.3485,9.1577],[30.5118,2.7638],[28.389,3.1875],[25.3579,5.4876],[22.5463,6.1438],[18.4329,7.5754],[15.7359,7.8901],[12.1706,7.5851],[-.1721,6.8633],[-5.0123,5.6263],[-8.0079,6.379],[-9.9142,5.3813],[-10.7086,3.2823],[-8.2669,1.2556],[-4.4883,1.78],[-3.402,3.4868],[-5.0123,5.6263]],[[-10.7086,3.2823],[-14.0308,3.82]]]],["Piscis Austrinus",[-27,-29],[[[-19.8361,-27.0436],[-15.5873,-29.6222],[-16.0129,-32.5396],[-16.8686,-32.8755],[-22.1236,-32.3461],[-27.9041,-32.9885],[-33.7633,-33.0258],[-33.066,-30.8983],[-27.9041,-32.9885],[-19.8361,-27.0436]]]],["Puppis",[111,-46],[[[99.4403,-43.1959],[109.2857,-37.0975],[113.8454,-28.3693],[114.7078,-26.8038],[117.3236,-24.8598],[119.2147,-22.8801],[121.886,-24.3043],[120.896,-40.0031],[122.3831,-47.3366]],[[117.3236,-24.8598],[117.0215,-25.9372],[115.952,-28.9548],[113.8454,-28.3693]]]],["Pyxis",[132,-24],[[[120.896,-40.0031],[130.0256,-35.3084],[130.8981,-33.1864],[132.633,-27.7098]]]],["Reticulum",[55.5,-61],[[[63.6062,-62.4739],[64.121,-59.3022],[59.6865,-61.4002],[56.0499,-64.8069],[63.6062,-62.4739]]]],["Sagitta",[-69,18],[[[-64.9759,18.0139],[-63.1531,18.5343],[-60.3107,19.4921]],[[-64.7378,17.476],[-63.1531,18.5343]]]],["Sagittarius",[-67.5,-34],[[[-85.5932,-36.7617],[-83.957,-34.3846],[-84.7515,-29.8281],[-83.0073,-25.4217],[-86.5591,-21.0588]],[[-69.3404,-44.459],[-69.0284,-40.6159],[-74.347,-29.8801],[-78.5859,-26.9908],[-83.0073,-25.4217]],[[-61.1846,-41.8683],[-60.0659,-35.2763],[-61.0402,-26.2995],[-65.8232,-24.8836],[-68.6813,-24.5086],[-71.1149,-25.2567],[-76.1836,-26.2967],[-78.5859,-26.9908],[-84.7515,-29.8281],[-88.548,-30.4241],[-83.957,-34.3846],[-74.347,-29.8801],[-73.265,-27.6704],[-76.1836,-26.2967],[-73.8292,-21.7415],[-72.559,-21.0236],[-70.5913,-18.9529],[-69.5818,-17.8472],[-69.5682,-15.955]],[[-73.8292,-21.7415],[-75.5675,-21.1067],[-76.4576,-22.7448],[-76.1836,-26.2967]]]],["Scorpius",[-111,-38],[[[-120.287,-26.1141],[-119.9166,-22.6217],[-118.6407,-19.8055]],[[-119.9166,-22.6217],[-114.7028,-25.5928],[-112.6481,-26.432],[-111.0294,-28.216],[-107.4591,-34.2932],[-107.0324,-38.0474],[-106.3541,-42.3613],[-101.9617,-43.2392],[-95.6703,-42.9978],[-93.1038,-40.127],[-94.378,-39.03],[-96.5978,-37.1038]]]],["Sculptor",[1.5,-33],[[[14.6515,-29.3574],[-2.7686,-28.1303],[-10.294,-32.532],[-6.7573,-37.8183]]]],["Scutum",[-78,-12.5],[[[-81.1982,-8.2441],[-78.2064,-4.7479],[-79.4316,-9.0525],[-82.7006,-14.5658],[-81.1982,-8.2441]]]],["Serpens Caput",[-127.5,5],[[[-123.4531,15.4218],[-124.6123,19.6704],[-122.8151,18.1416],[-120.8867,15.6616],[-123.4531,15.4218],[-126.2994,10.5389],[-123.933,6.4256],[-122.296,4.4777],[-116.4136,-3.6943]]]],["Serpens Cauda",[-79.5,3],[[[-102.4055,-15.7249],[-95.6033,-15.3986],[-90.2434,-9.7736],[-89.2295,-8.1803],[-84.6725,-2.8988],[-75.9451,4.2036]]]],["Sextans",[157.5,-7],[[[151.9845,-.3716],[148.1268,-8.105],[157.3696,-2.7391],[157.5728,-.637]]]],["Taurus",[54,15],[[[84.4112,21.1425],[68.9802,16.5093],[67.1656,15.8709],[64.9483,15.6276],[65.7337,17.5425],[67.1542,19.1804],[81.573,28.6075]],[[64.9483,15.6276],[60.1701,12.4903],[51.7923,9.7327],[60.7891,5.9893]],[[51.7923,9.7327],[51.2033,9.0289],[54.2183,.4017]]]],["Telescopium",[-82.5,-54],[[[-87.1927,-45.9544],[-83.2566,-45.9685],[-82.7923,-49.0706]]]],["Triangulum",[27,34],[[[28.2704,29.5788],[32.3859,34.9873],[34.3286,33.8472],[28.2704,29.5788]]]],["Triangulum Australe",[-120,-67.5],[[[-107.8338,-69.0277],[-121.2143,-63.4307],[-130.2726,-68.6795],[-107.8338,-69.0277]]]],["Tucana",[-12,-64],[[[-25.3746,-60.2596],[-10.6426,-58.2357],[7.8861,-62.9582],[5.0178,-64.8748],[-.0209,-65.5771],[-23.1668,-64.9664],[-25.3746,-60.2596]]]],["Ursa Major",[165,48],[[[-176.1435,57.0326],[165.932,61.751],[165.4603,56.3824],[178.4577,53.6948],[-176.1435,57.0326],[-166.4927,55.9598],[-159.0186,54.9254],[-153.1148,49.3133]],[[178.4577,53.6948],[176.5126,47.7794],[169.6197,33.0943],[169.5468,31.5308]],[[176.5126,47.7794],[167.4159,44.4985],[155.5823,41.4995]],[[167.4159,44.4985],[154.2741,42.9144]],[[165.932,61.751],[142.8821,63.0619],[127.5661,60.7182],[147.7473,59.0387],[165.4603,56.3824]],[[165.4603,56.3824],[148.0265,54.0643],[143.2143,51.6773],[134.8019,48.0418]],[[135.9064,47.1565],[143.2143,51.6773]]]],["Ursa Minor",[-133.5,68],[[[-123.9853,77.7945],[-115.6238,75.7553],[-129.8179,71.834],[-137.3236,74.1555],[-123.9853,77.7945],[-108.5073,82.0373],[-96.9458,86.5865],[37.9545,89.2641]]]],["Vela",[143.25,-46],[[[131.1759,-54.7088],[140.5284,-55.0107],[149.2156,-54.5678],[161.6924,-49.4203],[153.684,-42.1219],[142.675,-40.4668],[136.999,-43.4326],[122.3831,-47.3366]]]],["Virgo",[-160.5,-4],[[[176.4648,6.5294],[177.6738,1.7647],[-175.0235,-.6668],[-169.5848,-1.4494],[-162.5125,-5.539],[-158.7018,-11.1613],[-145.9964,-6.0005],[-139.2349,-5.6582]],[[-164.4558,10.9592],[-166.0991,3.3975],[-169.5848,-1.4494]],[[-162.5125,-5.539],[-156.3267,-.5958],[-149.5884,1.5445],[-138.4378,1.8929]]]],["Volans",[111,-73],[[[135.6116,-66.3961],[126.4341,-66.1369],[121.9825,-68.6171],[109.2076,-67.9572],[107.1869,-70.4989],[121.9825,-68.6171],[135.6116,-66.3961]]]],["Vulpecula",[-64.5,21],[[[-70.9457,21.3904],[-67.8236,24.6649],[-61.6346,24.0796],[-59.7248,27.7536],[-56.0578,27.8142]]]]],c1=Vs({site:wt.Moon,az:236,alt:12,zoom:1},1,1).forward,u1=Math.cos(.955*xt),h1=l1.map(([i,e,t])=>({name:i,label:hn(...e),lines:t.map(n=>n.map(r=>hn(...r)))}));function d1(i){const e=new DataView(i),t=[];for(let n=0;n<e.byteLength;n+=6){const r=hn(e.getInt16(n,!0)/180,e.getInt16(n+2,!0)/360),s=e.getUint8(n+5)/80-.5,a=s<.1?"174,204,255":s<.6?"224,234,255":s<1.1?"255,243,222":"255,202,157";t.push({p:r,mag:e.getUint8(n+4)/20-2,rgb:a})}return t}function f1(i,e,t,n,r){const s=i.getContext("2d"),a=d1(e);let o,l;function c(d){if(d.dot(o.up)<0)return!1;if(o!==wt.Moon)return!0;const{alt:h,az:f}=Ps(d,o);return h>t(f)&&(!r||d.dot(c1)<u1)}function u(d,h,f,g,S){const m=6.7-f+Math.log2(S)*.68,p=Ht(.74+.11*m+.18*Math.max(m-3,0),.4,2.8),v=Ht(.52+m*.19,.18,1);if(m>2){const x=p*(m>4?9:5),b=s.createRadialGradient(d,h,0,d,h,x);b.addColorStop(0,"rgba("+g+",.85)"),b.addColorStop(.24,"rgba("+g+","+Math.min(.41,.055*m)+")"),b.addColorStop(1,"rgba("+g+",0)"),s.fillStyle=b,s.fillRect(d-x,h-x,2*x,2*x)}s.fillStyle="rgba("+g+","+v+")",s.beginPath(),s.arc(d,h,p,0,Math.PI*2),s.fill(),m>4.5&&(s.fillStyle="white",s.beginPath(),s.arc(d,h,p*.72,0,Math.PI*2),s.fill())}return(d,h,f)=>{const{width:g,height:S,project:m,site:p}=d;o!==p&&(o=p,l=a.filter(_=>c(_.p)));const v=Math.round(g*h),x=Math.round(S*h);(i.width!==v||i.height!==x)&&(i.width=v,i.height=x,s.setTransform(h,0,0,h,0,0)),s.clearRect(0,0,g,S);const b=[];for(const _ of n){if(!f.enabled.has(_.mission)||!c(_.p))continue;const w=m(_.p);w&&w.y>12&&w.y<S-12&&w.x>10&&w.x<g-10&&b.push({...w,item:_})}const E=[];if(f.lines&&!f.immersive){s.lineWidth=1,s.strokeStyle="rgba(174,201,255,.48)",s.beginPath();for(const _ of h1){for(const L of _.lines){let T;for(const P of L){const N=m(P,Math.max(g,S));N&&T&&c(P)&&c(T.p)&&(s.moveTo(T.x,T.y),s.lineTo(N.x,N.y)),T=N&&{...N,p:P}}}const w=m(_.label);w&&c(_.label)&&E.push({...w,name:_.name})}s.stroke()}for(const _ of l){const w=m(_.p,6);if(w){const L=p===wt.Moon?0:2.8*Math.exp(-_.p.dot(p.up)*13);u(w.x,w.y,_.mag+L,_.rgb,f.zoom)}}s.font=g>700?"500 11px DM, sans-serif":"500 9px DM, sans-serif",s.letterSpacing=g>700?"2.4px":"1.4px",s.textAlign="center",s.fillStyle="#cedafbdb",s.shadowColor="#080c22",s.shadowBlur=5;const M=[];for(const{name:_,x:w,y:L}of E){const T=_.toUpperCase(),P=s.measureText(T).width/2+12;if(w<P||w>g-P||L<86||L>S-96)continue;const N=[L,L-26,L+26].find(I=>!b.some(R=>Math.abs(R.x-w)<P&&Math.abs(R.y-I+4)<21)&&!M.some(R=>Math.abs(R.x-w)<P+R.half&&Math.abs(R.y-I)<42));N&&(s.fillText(T,w,N),M.push({x:w,y:N,half:P}))}return s.shadowBlur=0,b}}const p1=""+new URL("CEERS1-DsTfVaRS.webp",import.meta.url).href,m1=""+new URL("CEERS11-JHT7we1E.webp",import.meta.url).href,g1=""+new URL("EIGER1-BT3TVkR0.webp",import.meta.url).href,_1=""+new URL("JADES2-uh-RLwzn.webp",import.meta.url).href,v1=""+new URL("L1527-1-vm5LZfW5.webp",import.meta.url).href,b1=""+new URL("SN1987a-1-DnIvGCHE.webp",import.meta.url).href,S1=""+new URL("VV191a-DT93cA8t.webp",import.meta.url).href,x1=""+new URL("WR140a-RANIF2Bu.webp",import.meta.url).href,w1=""+new URL("abell-3128-CUGX72xE.webp",import.meta.url).href,M1=""+new URL("arp220a-BT7JlGPK.webp",import.meta.url).href,A1=""+new URL("carina-nebula-complex-CdFxuAzd.webp",import.meta.url).href,y1=""+new URL("carinanebula3-DodyVi-Z.webp",import.meta.url).href,E1=""+new URL("elgordo1-6t_QJHaQ.webp",import.meta.url).href,T1=""+new URL("fornax-a-CcAk0GWn.webp",import.meta.url).href,R1=""+new URL("galactic-center-BTp5yJg0.webp",import.meta.url).href,C1=""+new URL("heic0109a-DBAq23Y2.webp",import.meta.url).href,L1=""+new URL("heic0206a-Ci1DIRuW.webp",import.meta.url).href,P1=""+new URL("heic0206b-DG5HZaFV.webp",import.meta.url).href,N1=""+new URL("heic0206c-f9Uf6c-L.webp",import.meta.url).href,I1=""+new URL("heic0406a-rh54C_Ye.webp",import.meta.url).href,U1=""+new URL("heic0411a-1njPeThz.webp",import.meta.url).href,D1=""+new URL("heic0503a-hfKWfqVa.webp",import.meta.url).href,F1=""+new URL("heic0506a-DDtoNQsw.webp",import.meta.url).href,O1=""+new URL("heic0506b-B3jne2kE.webp",import.meta.url).href,B1=""+new URL("heic0514a-CtVxyA8R.webp",import.meta.url).href,z1=""+new URL("heic0515a-cKMhXkfM.webp",import.meta.url).href,H1=""+new URL("heic0601a-BvGLWOIZ.webp",import.meta.url).href,G1=""+new URL("heic0602a-Db-HAVb8.webp",import.meta.url).href,k1=""+new URL("heic0604a-C7D_YXDW.webp",import.meta.url).href,V1=""+new URL("heic0702a-BD4oOYtI.webp",import.meta.url).href,W1=""+new URL("heic0706a-8dZpcX4G.webp",import.meta.url).href,X1=""+new URL("heic0707a-C1rU9-bl.webp",import.meta.url).href,q1=""+new URL("heic0715a-lSFoueJs.webp",import.meta.url).href,J1=""+new URL("heic0719a-B2yVEiyg.webp",import.meta.url).href,Y1=""+new URL("heic0814a-Nk-tpTEa.webp",import.meta.url).href,Z1=""+new URL("heic0814b-CcFsEwLD.webp",import.meta.url).href,K1=""+new URL("heic0817a-CZjiN85y.webp",import.meta.url).href,$1=""+new URL("heic0905a-DAyiE-en.webp",import.meta.url).href,Q1=""+new URL("heic0910e-DJAvhJhU.webp",import.meta.url).href,j1=""+new URL("heic0910h-DDV2Y0Rr.webp",import.meta.url).href,e_=""+new URL("heic0910i-DGuPfBcB.webp",import.meta.url).href,t_=""+new URL("heic0910s-2B1cVsb-.webp",import.meta.url).href,n_=""+new URL("heic1007a-BtRCrQ3k.webp",import.meta.url).href,i_=""+new URL("heic1104a-BMq_4fUS.webp",import.meta.url).href,r_=""+new URL("heic1105a-DqMl_DbY.webp",import.meta.url).href,s_=""+new URL("heic1110a-xMqUPf16.webp",import.meta.url).href,a_=""+new URL("heic1302a-Br7zzAeV.webp",import.meta.url).href,o_=""+new URL("heic1305a-DjByFq2b.webp",import.meta.url).href,l_=""+new URL("heic1307a-BVd-eJgS.webp",import.meta.url).href,c_=""+new URL("heic1310a-HIGxqoTR.webp",import.meta.url).href,u_=""+new URL("heic1323a-D17wrev6.webp",import.meta.url).href,h_=""+new URL("heic1406a-BOkgP6ox.webp",import.meta.url).href,d_=""+new URL("heic1501a-Bubx0le6.webp",import.meta.url).href,f_=""+new URL("heic1502a-BR4K_Xu2.webp",import.meta.url).href,p_=""+new URL("heic1503a-CbecIesJ.webp",import.meta.url).href,m_=""+new URL("heic1509a-DFG51hrZ.webp",import.meta.url).href,g_=""+new URL("heic1516a-bo8_rAmy.webp",import.meta.url).href,__=""+new URL("heic1518a-P6RCcvrF.webp",import.meta.url).href,v_=""+new URL("heic1520a-BukMNpTz.webp",import.meta.url).href,b_=""+new URL("heic1608a-DBeNgmuI.webp",import.meta.url).href,S_=""+new URL("heic1712a-Z6z8djQE.webp",import.meta.url).href,x_=""+new URL("heic1806a-c1eRx-22.webp",import.meta.url).href,w_=""+new URL("heic1808a-BkfZ0NkC.webp",import.meta.url).href,M_=""+new URL("heic1811a-ZLDZlkKT.webp",import.meta.url).href,A_=""+new URL("heic1907a-CmKudDgn.webp",import.meta.url).href,y_=""+new URL("heic2007a-MjZK9pqu.webp",import.meta.url).href,E_=""+new URL("heic2018b-1OGOVIGb.webp",import.meta.url).href,T_=""+new URL("heic2105a-W5JwHm5J.webp",import.meta.url).href,R_=""+new URL("jades5-CUACOmXB.webp",import.meta.url).href,C_=""+new URL("large-magellanic-cloud-VNn0GhK4.webp",import.meta.url).href,L_=""+new URL("opo0006a-QdRS1mph.webp",import.meta.url).href,P_=""+new URL("opo0010a-ic4Zky3l.webp",import.meta.url).href,N_=""+new URL("opo0028a-DoTVkyF3.webp",import.meta.url).href,I_=""+new URL("opo0123a-c9LeYzVp.webp",import.meta.url).href,U_=""+new URL("opo0328a-Ctbi890P.webp",import.meta.url).href,D_=""+new URL("opo0501a-p7c1PNs9.webp",import.meta.url).href,F_=""+new URL("opo0511a-CPFynkLy.webp",import.meta.url).href,O_=""+new URL("opo0624a-D9awYmDU.webp",import.meta.url).href,B_=""+new URL("opo1438b-ClcNM-bm.webp",import.meta.url).href,z_=""+new URL("opo9941a-D2iw_ZvK.webp",import.meta.url).href,H_=""+new URL("orion-nebula-jFr5WURO.webp",import.meta.url).href,G_=""+new URL("potm2208a-BFFxYfa1.webp",import.meta.url).href,k_=""+new URL("potm2209a-Dh5H5ssx.webp",import.meta.url).href,V_=""+new URL("potm2210a-B92nOy_S.webp",import.meta.url).href,W_=""+new URL("potm2211a-BrAPH0Hd.webp",import.meta.url).href,X_=""+new URL("potm2212a-DMjeEsVC.webp",import.meta.url).href,q_=""+new URL("potm2301a-BJXpoKOh.webp",import.meta.url).href,J_=""+new URL("potm2302a-Wc4YjYpO.webp",import.meta.url).href,Y_=""+new URL("potm2303a-DwyRXAP7.webp",import.meta.url).href,Z_=""+new URL("potm2305a-DYTbCS4d.webp",import.meta.url).href,K_=""+new URL("potm2306a-BzmuiJzJ.webp",import.meta.url).href,$_=""+new URL("potm2307a-DjLXa8oY.webp",import.meta.url).href,Q_=""+new URL("potm2308a-R5j-Exn1.webp",import.meta.url).href,j_=""+new URL("potm2309a-gZP40JEx.webp",import.meta.url).href,ev=""+new URL("potm2310a-CoJV36O7.webp",import.meta.url).href,tv=""+new URL("potm2311a-C26PNSar.webp",import.meta.url).href,nv=""+new URL("potm2312a-DzNv-q33.webp",import.meta.url).href,iv=""+new URL("potm2401a-CPdfRse2.webp",import.meta.url).href,rv=""+new URL("potm2402a-w_I0eGWZ.webp",import.meta.url).href,sv=""+new URL("potm2403a-CzXyoHqF.webp",import.meta.url).href,av=""+new URL("potm2404a-CtZwo7iH.webp",import.meta.url).href,ov=""+new URL("potm2405a-C0XyyXAh.webp",import.meta.url).href,lv=""+new URL("potm2405b-DF5IqZhi.webp",import.meta.url).href,cv=""+new URL("potm2406a-BsykJMxT.webp",import.meta.url).href,uv=""+new URL("potm2407a-QD18Sn8j.webp",import.meta.url).href,hv=""+new URL("potm2408a-DAzX4A41.webp",import.meta.url).href,dv=""+new URL("potm2409a-CzXcPJrV.webp",import.meta.url).href,fv=""+new URL("potm2410a-CaMAtqh0.webp",import.meta.url).href,pv=""+new URL("potm2411a-BaZbu7QP.webp",import.meta.url).href,mv=""+new URL("potm2412a-BKZyJDb7.webp",import.meta.url).href,gv=""+new URL("potm2412b-BFqjuGqE.webp",import.meta.url).href,_v=""+new URL("potm2501a-CQxNzSxB.webp",import.meta.url).href,vv=""+new URL("potm2502a-hdxJgNHH.webp",import.meta.url).href,bv=""+new URL("potm2503a-CP_IP6Qq.webp",import.meta.url).href,Sv=""+new URL("potm2504a-C07OeLHY.webp",import.meta.url).href,xv=""+new URL("potm2505a-Ha7AbsPQ.webp",import.meta.url).href,wv=""+new URL("potm2506a-CyotOFei.webp",import.meta.url).href,Mv=""+new URL("potm2506b-CNoWbZgH.webp",import.meta.url).href,Av=""+new URL("potm2507a-DQ6T3qt-.webp",import.meta.url).href,yv=""+new URL("potm2508a-CYw33_IB.webp",import.meta.url).href,Ev=""+new URL("potm2508b-XPRq6izy.webp",import.meta.url).href,Tv=""+new URL("potm2510a-MoWayGqq.webp",import.meta.url).href,Rv=""+new URL("potm2511a-HufPlwWf.webp",import.meta.url).href,Cv=""+new URL("potm2512a-Bl_5Y0Fh.webp",import.meta.url).href,Lv=""+new URL("potm2601a-SvM6OzxJ.webp",import.meta.url).href,Pv=""+new URL("potm2602a-CyJidF6e.webp",import.meta.url).href,Nv=""+new URL("potm2603b-C184bfX-.webp",import.meta.url).href,Iv=""+new URL("potm2604a-Q6f_OKR-.webp",import.meta.url).href,Uv=""+new URL("potm2604b-DXFElI8d.webp",import.meta.url).href,Dv=""+new URL("potm2605a-FZzPRNFb.webp",import.meta.url).href,Fv=""+new URL("potm2606a-Dvd_A7-h.webp",import.meta.url).href,Ov=""+new URL("potm2607a-C0gCoRxT.webp",import.meta.url).href,Bv=""+new URL("potm2608a-DQyKCsP-.webp",import.meta.url).href,zv=""+new URL("potm2609a-npKKWRGx.webp",import.meta.url).href,Hv=""+new URL("potm2610a-DGvVyLPJ.webp",import.meta.url).href,Gv=""+new URL("potm2611a-YWhuG-GD.webp",import.meta.url).href,kv=""+new URL("potw1345a-UB4cH-bC.webp",import.meta.url).href,Vv=""+new URL("potw1441a-Bi73WMB2.webp",import.meta.url).href,Wv=""+new URL("potw1542a-DMD73fG9.webp",import.meta.url).href,Xv=""+new URL("potw1751a-CH7jVh9W.webp",import.meta.url).href,qv=""+new URL("potw1804a-BL3BE2SC.webp",import.meta.url).href,Jv=""+new URL("potw1805a-CU36blV_.webp",import.meta.url).href,Yv=""+new URL("potw1811a-De3A-gX7.webp",import.meta.url).href,Zv=""+new URL("potw1822a-DYeQ8tT-.webp",import.meta.url).href,Kv=""+new URL("potw1847a-BXOIrrG1.webp",import.meta.url).href,$v=""+new URL("potw1849a-DIL1QXUD.webp",import.meta.url).href,Qv=""+new URL("potw1850a-jFJFFdVK.webp",import.meta.url).href,jv=""+new URL("potw1921a-Biyf7WBP.webp",import.meta.url).href,e2=""+new URL("potw1924a-CZnNqg7p.webp",import.meta.url).href,t2=""+new URL("potw1932a-MDWJPrGZ.webp",import.meta.url).href,n2=""+new URL("potw1933a-BYhYxk7q.webp",import.meta.url).href,i2=""+new URL("potw1940a-C2LwJdlH.webp",import.meta.url).href,r2=""+new URL("potw2006a-BAWJfR61.webp",import.meta.url).href,s2=""+new URL("potw2036a-BDfyVEqA.webp",import.meta.url).href,a2=""+new URL("potw2044a-CQWLRJu_.webp",import.meta.url).href,o2=""+new URL("potw2049a-CH8MbvW8.webp",import.meta.url).href,l2=""+new URL("potw2050a-CFLK305g.webp",import.meta.url).href,c2=""+new URL("potw2108a-mup_rfat.webp",import.meta.url).href,u2=""+new URL("potw2110a-CP0cPr2p.webp",import.meta.url).href,h2=""+new URL("potw2114a-B4qtYnVo.webp",import.meta.url).href,d2=""+new URL("potw2144a-C4PrAAtV.webp",import.meta.url).href,f2=""+new URL("questionmark1-DDhQcp9z.webp",import.meta.url).href,p2=""+new URL("roman-cancels-out-beta-carinaes-light-DpzjGKCC.webp",import.meta.url).href,m2=""+new URL("southernring3-_82SPYq7.webp",import.meta.url).href,g2=""+new URL("sunrisearc1-B_AoeuCi.webp",import.meta.url).href,_2=""+new URL("weic2205a--UWHfnVH.webp",import.meta.url).href,v2=""+new URL("weic2207b-BX_Zzlvt.webp",import.meta.url).href,b2=""+new URL("weic2207c-NHQS4H4x.webp",import.meta.url).href,S2=""+new URL("weic2208a-Ch7yDOoR.webp",import.meta.url).href,x2=""+new URL("weic2209a-zYWs-crp.webp",import.meta.url).href,w2=""+new URL("weic2211a-CQCUe3pP.webp",import.meta.url).href,M2=""+new URL("weic2211b-D0vtQdzd.webp",import.meta.url).href,A2=""+new URL("weic2216b-vPw78X81.webp",import.meta.url).href,y2=""+new URL("weic2218a-CF_qEUsT.webp",import.meta.url).href,E2=""+new URL("weic2219a-BnRV2-5i.webp",import.meta.url).href,T2=""+new URL("weic2301a-C8qcGKfs.webp",import.meta.url).href,R2=""+new URL("weic2303a-R-vbulS5.webp",import.meta.url).href,C2=""+new URL("weic2305a-CdM3EROq.webp",import.meta.url).href,L2=""+new URL("weic2306a-hTi2kf8p.webp",import.meta.url).href,P2=""+new URL("weic2306c-D8gJebkP.webp",import.meta.url).href,N2=""+new URL("weic2306e-BFQgVKWf.webp",import.meta.url).href,I2=""+new URL("weic2307a-CyRppiw9.webp",import.meta.url).href,U2=""+new URL("weic2311a-CTpph4Qq.webp",import.meta.url).href,D2=""+new URL("weic2316a-CCswHViE.webp",import.meta.url).href,F2=""+new URL("weic2322a-B1cZPdWC.webp",import.meta.url).href,O2=""+new URL("weic2324a-DdXPMOpk.webp",import.meta.url).href,B2=""+new URL("weic2327a-C0JPUh-C.webp",import.meta.url).href,z2=""+new URL("weic2328a-B6wyCSWk.webp",import.meta.url).href,H2=""+new URL("weic2331a-DI0P1fNC.webp",import.meta.url).href,G2=""+new URL("weic2407a-CoGl8KDD.webp",import.meta.url).href,k2=""+new URL("weic2408a-CTR4-bSU.webp",import.meta.url).href,V2=""+new URL("weic2409a-BSS7rbU-.webp",import.meta.url).href,W2=""+new URL("weic2410b-BIkfTg3G.webp",import.meta.url).href,X2=""+new URL("weic2410c-hIyWr3zn.webp",import.meta.url).href,q2=""+new URL("weic2411a-BpixbwFz.webp",import.meta.url).href,J2=""+new URL("weic2413a-Cgryrjun.webp",import.meta.url).href,Y2=""+new URL("weic2415a-bgtQ-PNG.webp",import.meta.url).href,Z2=""+new URL("weic2417a-DrfyMZr2.webp",import.meta.url).href,K2=""+new URL("weic2418a-CMih7pKv.webp",import.meta.url).href,$2=""+new URL("weic2420a-DhQAFv2A.webp",import.meta.url).href,Q2=""+new URL("weic2420b-CZFLZkwD.webp",import.meta.url).href,j2=""+new URL("weic2422a-DBOPMh5J.webp",import.meta.url).href,eb=""+new URL("weic2425a-BN21axUe.webp",import.meta.url).href,tb=""+new URL("weic2425b-e8GUSjTz.webp",import.meta.url).href,nb=""+new URL("weic2426a-Cm-eaWH0.webp",import.meta.url).href,ib=""+new URL("weic2427a-DjANZ_3o.webp",import.meta.url).href,rb=""+new URL("weic2428a-v1GRxLsm.webp",import.meta.url).href,sb=""+new URL("weic2429a-Bh24lyGN.webp",import.meta.url).href,ab=""+new URL("weic2503a-Br-Bjay2.webp",import.meta.url).href,ob=""+new URL("weic2506a-DFFOKiUZ.webp",import.meta.url).href,lb=""+new URL("weic2513a-DE0USE_t.webp",import.meta.url).href,cb=""+new URL("weic2514a-BxRmEySP.webp",import.meta.url).href,ub=""+new URL("weic2514b-ClipQm5B.webp",import.meta.url).href,hb=""+new URL("weic2517b-DlzJJ6lN.webp",import.meta.url).href,db=""+new URL("weic2518a-jLCWY6f4.webp",import.meta.url).href,fb=""+new URL("weic2519a-57Ge2152.webp",import.meta.url).href,pb=""+new URL("weic2520a-D_zaRXav.webp",import.meta.url).href,mb=""+new URL("weic2601a-0zsmOhEL.webp",import.meta.url).href,gb=""+new URL("weic2608a-DqzQSXgK.webp",import.meta.url).href,_b=""+new URL("weic2611a-BtNQGGbJ.webp",import.meta.url).href,vb=""+new URL("weic2612a-CijVXhiV.webp",import.meta.url).href,bb=""+new URL("weic2615a-BY_VO6nl.webp",import.meta.url).href,Sb=""+new URL("weic2616a-DmDpKwTN.webp",import.meta.url).href,xb=""+new URL("weic2617a-CfM1_VPL.webp",import.meta.url).href,wb=""+new URL("weic2619a-CMhvcTW8.webp",import.meta.url).href,Mb=""+new URL("weic2620a-Dy5g3Y1P.webp",import.meta.url).href,Ab=""+new URL("weic2624a-BYiXPkaS.webp",import.meta.url).href,yb=Object.assign({"./previews/CEERS1.webp":p1,"./previews/CEERS11.webp":m1,"./previews/EIGER1.webp":g1,"./previews/JADES2.webp":_1,"./previews/L1527-1.webp":v1,"./previews/SN1987a-1.webp":b1,"./previews/VV191a.webp":S1,"./previews/WR140a.webp":x1,"./previews/abell-3128.webp":w1,"./previews/arp220a.webp":M1,"./previews/carina-nebula-complex.webp":A1,"./previews/carinanebula3.webp":y1,"./previews/elgordo1.webp":E1,"./previews/fornax-a.webp":T1,"./previews/galactic-center.webp":R1,"./previews/heic0109a.webp":C1,"./previews/heic0206a.webp":L1,"./previews/heic0206b.webp":P1,"./previews/heic0206c.webp":N1,"./previews/heic0406a.webp":I1,"./previews/heic0411a.webp":U1,"./previews/heic0503a.webp":D1,"./previews/heic0506a.webp":F1,"./previews/heic0506b.webp":O1,"./previews/heic0514a.webp":B1,"./previews/heic0515a.webp":z1,"./previews/heic0601a.webp":H1,"./previews/heic0602a.webp":G1,"./previews/heic0604a.webp":k1,"./previews/heic0702a.webp":V1,"./previews/heic0706a.webp":W1,"./previews/heic0707a.webp":X1,"./previews/heic0715a.webp":q1,"./previews/heic0719a.webp":J1,"./previews/heic0814a.webp":Y1,"./previews/heic0814b.webp":Z1,"./previews/heic0817a.webp":K1,"./previews/heic0905a.webp":$1,"./previews/heic0910e.webp":Q1,"./previews/heic0910h.webp":j1,"./previews/heic0910i.webp":e_,"./previews/heic0910s.webp":t_,"./previews/heic1007a.webp":n_,"./previews/heic1104a.webp":i_,"./previews/heic1105a.webp":r_,"./previews/heic1110a.webp":s_,"./previews/heic1302a.webp":a_,"./previews/heic1305a.webp":o_,"./previews/heic1307a.webp":l_,"./previews/heic1310a.webp":c_,"./previews/heic1323a.webp":u_,"./previews/heic1406a.webp":h_,"./previews/heic1501a.webp":d_,"./previews/heic1502a.webp":f_,"./previews/heic1503a.webp":p_,"./previews/heic1509a.webp":m_,"./previews/heic1516a.webp":g_,"./previews/heic1518a.webp":__,"./previews/heic1520a.webp":v_,"./previews/heic1608a.webp":b_,"./previews/heic1712a.webp":S_,"./previews/heic1806a.webp":x_,"./previews/heic1808a.webp":w_,"./previews/heic1811a.webp":M_,"./previews/heic1907a.webp":A_,"./previews/heic2007a.webp":y_,"./previews/heic2018b.webp":E_,"./previews/heic2105a.webp":T_,"./previews/jades5.webp":R_,"./previews/large-magellanic-cloud.webp":C_,"./previews/opo0006a.webp":L_,"./previews/opo0010a.webp":P_,"./previews/opo0028a.webp":N_,"./previews/opo0123a.webp":I_,"./previews/opo0328a.webp":U_,"./previews/opo0501a.webp":D_,"./previews/opo0511a.webp":F_,"./previews/opo0624a.webp":O_,"./previews/opo1438b.webp":B_,"./previews/opo9941a.webp":z_,"./previews/orion-nebula.webp":H_,"./previews/potm2208a.webp":G_,"./previews/potm2209a.webp":k_,"./previews/potm2210a.webp":V_,"./previews/potm2211a.webp":W_,"./previews/potm2212a.webp":X_,"./previews/potm2301a.webp":q_,"./previews/potm2302a.webp":J_,"./previews/potm2303a.webp":Y_,"./previews/potm2305a.webp":Z_,"./previews/potm2306a.webp":K_,"./previews/potm2307a.webp":$_,"./previews/potm2308a.webp":Q_,"./previews/potm2309a.webp":j_,"./previews/potm2310a.webp":ev,"./previews/potm2311a.webp":tv,"./previews/potm2312a.webp":nv,"./previews/potm2401a.webp":iv,"./previews/potm2402a.webp":rv,"./previews/potm2403a.webp":sv,"./previews/potm2404a.webp":av,"./previews/potm2405a.webp":ov,"./previews/potm2405b.webp":lv,"./previews/potm2406a.webp":cv,"./previews/potm2407a.webp":uv,"./previews/potm2408a.webp":hv,"./previews/potm2409a.webp":dv,"./previews/potm2410a.webp":fv,"./previews/potm2411a.webp":pv,"./previews/potm2412a.webp":mv,"./previews/potm2412b.webp":gv,"./previews/potm2501a.webp":_v,"./previews/potm2502a.webp":vv,"./previews/potm2503a.webp":bv,"./previews/potm2504a.webp":Sv,"./previews/potm2505a.webp":xv,"./previews/potm2506a.webp":wv,"./previews/potm2506b.webp":Mv,"./previews/potm2507a.webp":Av,"./previews/potm2508a.webp":yv,"./previews/potm2508b.webp":Ev,"./previews/potm2510a.webp":Tv,"./previews/potm2511a.webp":Rv,"./previews/potm2512a.webp":Cv,"./previews/potm2601a.webp":Lv,"./previews/potm2602a.webp":Pv,"./previews/potm2603b.webp":Nv,"./previews/potm2604a.webp":Iv,"./previews/potm2604b.webp":Uv,"./previews/potm2605a.webp":Dv,"./previews/potm2606a.webp":Fv,"./previews/potm2607a.webp":Ov,"./previews/potm2608a.webp":Bv,"./previews/potm2609a.webp":zv,"./previews/potm2610a.webp":Hv,"./previews/potm2611a.webp":Gv,"./previews/potw1345a.webp":kv,"./previews/potw1441a.webp":Vv,"./previews/potw1542a.webp":Wv,"./previews/potw1751a.webp":Xv,"./previews/potw1804a.webp":qv,"./previews/potw1805a.webp":Jv,"./previews/potw1811a.webp":Yv,"./previews/potw1822a.webp":Zv,"./previews/potw1847a.webp":Kv,"./previews/potw1849a.webp":$v,"./previews/potw1850a.webp":Qv,"./previews/potw1921a.webp":jv,"./previews/potw1924a.webp":e2,"./previews/potw1932a.webp":t2,"./previews/potw1933a.webp":n2,"./previews/potw1940a.webp":i2,"./previews/potw2006a.webp":r2,"./previews/potw2036a.webp":s2,"./previews/potw2044a.webp":a2,"./previews/potw2049a.webp":o2,"./previews/potw2050a.webp":l2,"./previews/potw2108a.webp":c2,"./previews/potw2110a.webp":u2,"./previews/potw2114a.webp":h2,"./previews/potw2144a.webp":d2,"./previews/questionmark1.webp":f2,"./previews/roman-cancels-out-beta-carinaes-light.webp":p2,"./previews/southernring3.webp":m2,"./previews/sunrisearc1.webp":g2,"./previews/weic2205a.webp":_2,"./previews/weic2207b.webp":v2,"./previews/weic2207c.webp":b2,"./previews/weic2208a.webp":S2,"./previews/weic2209a.webp":x2,"./previews/weic2211a.webp":w2,"./previews/weic2211b.webp":M2,"./previews/weic2216b.webp":A2,"./previews/weic2218a.webp":y2,"./previews/weic2219a.webp":E2,"./previews/weic2301a.webp":T2,"./previews/weic2303a.webp":R2,"./previews/weic2305a.webp":C2,"./previews/weic2306a.webp":L2,"./previews/weic2306c.webp":P2,"./previews/weic2306e.webp":N2,"./previews/weic2307a.webp":I2,"./previews/weic2311a.webp":U2,"./previews/weic2316a.webp":D2,"./previews/weic2322a.webp":F2,"./previews/weic2324a.webp":O2,"./previews/weic2327a.webp":B2,"./previews/weic2328a.webp":z2,"./previews/weic2331a.webp":H2,"./previews/weic2407a.webp":G2,"./previews/weic2408a.webp":k2,"./previews/weic2409a.webp":V2,"./previews/weic2410b.webp":W2,"./previews/weic2410c.webp":X2,"./previews/weic2411a.webp":q2,"./previews/weic2413a.webp":J2,"./previews/weic2415a.webp":Y2,"./previews/weic2417a.webp":Z2,"./previews/weic2418a.webp":K2,"./previews/weic2420a.webp":$2,"./previews/weic2420b.webp":Q2,"./previews/weic2422a.webp":j2,"./previews/weic2425a.webp":eb,"./previews/weic2425b.webp":tb,"./previews/weic2426a.webp":nb,"./previews/weic2427a.webp":ib,"./previews/weic2428a.webp":rb,"./previews/weic2429a.webp":sb,"./previews/weic2503a.webp":ab,"./previews/weic2506a.webp":ob,"./previews/weic2513a.webp":lb,"./previews/weic2514a.webp":cb,"./previews/weic2514b.webp":ub,"./previews/weic2517b.webp":hb,"./previews/weic2518a.webp":db,"./previews/weic2519a.webp":fb,"./previews/weic2520a.webp":pb,"./previews/weic2601a.webp":mb,"./previews/weic2608a.webp":gb,"./previews/weic2611a.webp":_b,"./previews/weic2612a.webp":vb,"./previews/weic2615a.webp":bb,"./previews/weic2616a.webp":Sb,"./previews/weic2617a.webp":xb,"./previews/weic2619a.webp":wb,"./previews/weic2620a.webp":Mb,"./previews/weic2624a.webp":Ab}),Eb=i=>yb["./previews/"+i.id+".webp"],Tb={hubble:"Hubble",webb:"James Webb",roman:"Roman"};function qo(i){const e=new Image;return e.loading="lazy",e.alt=i.title,e.src=Eb(i),e}function Rb(i){const e=document.querySelector("#preview"),t=e.querySelector(".picture"),n=e.querySelector(".previous"),r=e.querySelector(".next"),s=e.querySelector(".fit");let a,o,l,c,u;function d(){clearTimeout(c),a==null||a.classList.remove("peeking"),a=null,e.hidden=!0,u=!1}function h(){const p=a.getBoundingClientRect(),{offsetWidth:v,offsetHeight:x}=e,b=p.x+p.width/2,E=p.y+p.height/2,M=b+30+v<innerWidth&&(b<innerWidth/2||b-30-v<0)?1:b-30-v>0?-1:0,_=M?b+(M>0?22:-22-v):b-v/2,w=M?E-x/2:E>innerHeight/2?E-22-x:E+22;e.style.left=Ht(_,8,innerWidth-v-8)+"px",e.style.top=Ht(w,8,innerHeight-x-8)+"px"}function f(p){l=(p+o.length)%o.length;const v=o[l];e.dataset.mission=v.mission,t.href=e.querySelector(".original").href=v.url,t.replaceChildren(qo(v)),e.querySelector("strong").textContent=v.name,e.querySelector(".instrument").textContent=Tb[v.mission],e.querySelector(".count").textContent=o.length>1?l+1+" / "+o.length:"",e.querySelector(".credit").textContent=v.credit,e.querySelector(".credit").scrollTop=0,n.hidden=r.hidden=o.length<2,s.hidden=!v.field,s.title=v.field?v.field[0]+"′ × "+v.field[1]+"′":"",h()}function g(p,v,x=!1){a!==p&&(d(),a=p,o=v,e.hidden=!1,p.classList.add("peeking"),f(0)),clearTimeout(c),u=x}function S(){clearTimeout(c),u||(c=setTimeout(d,240))}n.onclick=()=>f(l-1),r.onclick=()=>f(l+1),s.onclick=()=>{const p=o[l];d(),i(p)},e.querySelector(".dismiss").onclick=d,e.onpointerenter=()=>clearTimeout(c),e.onpointerleave=S,e.onfocusin=()=>clearTimeout(c),e.onfocusout=S,document.addEventListener("keydown",p=>{p.key==="Escape"&&d()});function m(p,v,x){p.onpointerenter=b=>{b.pointerType==="mouse"&&!b.buttons&&!x()&&g(p,v)},p.onpointerleave=S,p.onfocus=()=>{p.matches(":focus-visible")&&g(p,v)},p.onblur=S,p.onkeydown=b=>{b.key===" "&&(b.preventDefault(),g(p,v),t.focus())},p.addEventListener("click",b=>{(b.pointerType==="touch"||b.pointerType==="pen"||b.detail&&!b.pointerType&&matchMedia("(hover: none)").matches)&&(b.preventDefault(),b.stopImmediatePropagation(),g(p,v,!0))},!0)}return{bind:m,hide:d,show:g,get anchor(){return a}}}class Ws{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,s;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),u=(3-Math.sqrt(3))/6,d=(l+c)*u,h=l-d,f=c-d,g=e-h,S=t-f;let m,p;g>S?(m=1,p=0):(m=0,p=1);const v=g-m+u,x=S-p+u,b=g-1+2*u,E=S-1+2*u,M=l&255,_=c&255,w=this.perm[M+this.perm[_]]%12,L=this.perm[M+m+this.perm[_+p]]%12,T=this.perm[M+1+this.perm[_+1]]%12;let P=.5-g*g-S*S;P<0?n=0:(P*=P,n=P*P*this._dot(this.grad3[w],g,S));let N=.5-v*v-x*x;N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[L],v,x));let I=.5-b*b-E*E;return I<0?s=0:(I*=I,s=I*I*this._dot(this.grad3[T],b,E)),70*(n+r+s)}noise3d(e,t,n){let r,s,a,o;const c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),d=Math.floor(t+c),h=Math.floor(n+c),f=1/6,g=(u+d+h)*f,S=u-g,m=d-g,p=h-g,v=e-S,x=t-m,b=n-p;let E,M,_,w,L,T;v>=x?x>=b?(E=1,M=0,_=0,w=1,L=1,T=0):v>=b?(E=1,M=0,_=0,w=1,L=0,T=1):(E=0,M=0,_=1,w=1,L=0,T=1):x<b?(E=0,M=0,_=1,w=0,L=1,T=1):v<b?(E=0,M=1,_=0,w=0,L=1,T=1):(E=0,M=1,_=0,w=1,L=1,T=0);const P=v-E+f,N=x-M+f,I=b-_+f,R=v-w+2*f,B=x-L+2*f,G=b-T+2*f,H=v-1+3*f,Q=x-1+3*f,z=b-1+3*f,k=u&255,Y=d&255,le=h&255,Ee=this.perm[k+this.perm[Y+this.perm[le]]]%12,q=this.perm[k+E+this.perm[Y+M+this.perm[le+_]]]%12,ie=this.perm[k+w+this.perm[Y+L+this.perm[le+T]]]%12,ge=this.perm[k+1+this.perm[Y+1+this.perm[le+1]]]%12;let Re=.6-v*v-x*x-b*b;Re<0?r=0:(Re*=Re,r=Re*Re*this._dot3(this.grad3[Ee],v,x,b));let ne=.6-P*P-N*N-I*I;ne<0?s=0:(ne*=ne,s=ne*ne*this._dot3(this.grad3[q],P,N,I));let Me=.6-R*R-B*B-G*G;Me<0?a=0:(Me*=Me,a=Me*Me*this._dot3(this.grad3[ie],R,B,G));let Xe=.6-H*H-Q*Q-z*z;return Xe<0?o=0:(Xe*=Xe,o=Xe*Xe*this._dot3(this.grad3[ge],H,Q,z)),32*(r+s+a+o)}noise4d(e,t,n,r){const s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let u,d,h,f,g;const S=(e+t+n+r)*l,m=Math.floor(e+S),p=Math.floor(t+S),v=Math.floor(n+S),x=Math.floor(r+S),b=(m+p+v+x)*c,E=m-b,M=p-b,_=v-b,w=x-b,L=e-E,T=t-M,P=n-_,N=r-w,I=L>T?32:0,R=L>P?16:0,B=T>P?8:0,G=L>N?4:0,H=T>N?2:0,Q=P>N?1:0,z=I+R+B+G+H+Q,k=a[z][0]>=3?1:0,Y=a[z][1]>=3?1:0,le=a[z][2]>=3?1:0,Ee=a[z][3]>=3?1:0,q=a[z][0]>=2?1:0,ie=a[z][1]>=2?1:0,ge=a[z][2]>=2?1:0,Re=a[z][3]>=2?1:0,ne=a[z][0]>=1?1:0,Me=a[z][1]>=1?1:0,Xe=a[z][2]>=1?1:0,Pe=a[z][3]>=1?1:0,Be=L-k+c,ze=T-Y+c,j=P-le+c,se=N-Ee+c,ae=L-q+2*c,xe=T-ie+2*c,ce=P-ge+2*c,Ve=N-Re+2*c,Ue=L-ne+3*c,Ye=T-Me+3*c,Ke=P-Xe+3*c,tt=N-Pe+3*c,O=L-1+4*c,_t=T-1+4*c,Je=P-1+4*c,ct=N-1+4*c,fe=m&255,ft=p&255,Fe=v&255,Ge=x&255,C=o[fe+o[ft+o[Fe+o[Ge]]]]%32,A=o[fe+k+o[ft+Y+o[Fe+le+o[Ge+Ee]]]]%32,V=o[fe+q+o[ft+ie+o[Fe+ge+o[Ge+Re]]]]%32,re=o[fe+ne+o[ft+Me+o[Fe+Xe+o[Ge+Pe]]]]%32,te=o[fe+1+o[ft+1+o[Fe+1+o[Ge+1]]]]%32;let ue=.6-L*L-T*T-P*P-N*N;ue<0?u=0:(ue*=ue,u=ue*ue*this._dot4(s[C],L,T,P,N));let pe=.6-Be*Be-ze*ze-j*j-se*se;pe<0?d=0:(pe*=pe,d=pe*pe*this._dot4(s[A],Be,ze,j,se));let Z=.6-ae*ae-xe*xe-ce*ce-Ve*Ve;Z<0?h=0:(Z*=Z,h=Z*Z*this._dot4(s[V],ae,xe,ce,Ve));let $=.6-Ue*Ue-Ye*Ye-Ke*Ke-tt*tt;$<0?f=0:($*=$,f=$*$*this._dot4(s[re],Ue,Ye,Ke,tt));let he=.6-O*O-_t*_t-Je*Je-ct*ct;return he<0?g=0:(he*=he,g=he*he*this._dot4(s[te],O,_t,Je,ct)),27*(u+d+h+f+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}}const Ao=Math.PI*2,Un=i=>Math.max(0,Math.min(1,i)),Zn=i=>i*i*(3-2*i);function Sc(i,e){return e*(1+.135*Math.sin(4*i+e*.72)+.087*Math.sin(7*i+e*.36))}function Cb(i,e){const t=new Ws({random:e}),n=(s,a)=>t.noise(s,a);function r(s,a){const o=Math.sqrt(s*s+a*a),l=Math.atan2(a,s),c=i?s:-s,u=1-Zn(Un((o-5)/18)),d=1-Zn(Un((o-18)/54)),h=a+.045*c+.77*n(s*.054,a*.095)+.105*n(s*.22,a*.32),f=n(c*.069,h*.265),g=Zn(Un(.51+.84*f)),S=n(c*.165,h*.79+.12*f),m=Zn(Un(.35+1.08*S)),p=u*(.064*m+.025*n(c*.52,h*1.6)),v=d*(g*g*(.35+.14*n(s*.08,a*.13))+p);if(i){let b=0;if(o>4&&o<68){const _=o<17?12:o<34?25:48,w=o-Sc(l,_);b=.36*(1-.78*Math.exp(-((l-.52)**2)*15))*Math.exp(-w*w*.115)*(.8+.2*n(s*.3,a*.2))}const E=a-.51*s+.48*n(s*.135,a*.09),M=Zn(Un((Math.abs(E)-.52)*.85));return b+M*(.11+.12*d*n(s*.088,a*.093)+.38*v)+.008*n(s*.08,a*.09)}const x=.52*n(s*.07,a*.098)+.48*n(s*.026,a*.12);return 1.28*n(s*.013,a*.019)+.38*n(s*.032,a*.048)+d*.21*n(s*.102,a*.16)+v+d*.28*x}return r.ridgeRadius=Sc,r}function Hu(i,e,t){const n=new ru(i,e,e,t);return n.wrapS=n.wrapT=hi,n.magFilter=Xt,n.minFilter=Fn,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}function Lb(i){const n=new Uint8Array(1048576);function r(a,o,l,c){for(let u=Math.floor(o-l);u<=o+l;u++)for(let d=Math.floor(a-l);d<=a+l;d++){const h=(u&1023)*1024+(d&1023),f=Un(l-Math.sqrt((a-d)**2+(o-u)**2));n[h]=Math.max(n[h],f*c)}}function s(a,o,l,c,u,d){const h=110+145*i(),f=l;for(let g=0;g<c;g++){i()<.08&&(l+=(i()-.5)*.37+.15*(f-l)),a+=Math.cos(l),o+=Math.sin(l);const S=1-g/c;if(r(a,o,.76+u*(.32+.37*i()+.5*S),h*Math.sqrt(S)),d&&i()<.014){const m=(i()<.5?1:-1)*(.36+i()*.95);s(a,o,l+m,c*(.08+i()*.32),u*.53,d-1)}}}for(let a=0;a<8;a++){const o=i()*1024,l=i()*1024,c=i()*Ao;for(let u=0;u<3;u++)s(o,l,c+u*Ao/3+i()*.6,180+i()*560,1+i()*1.8,2)}for(let a=0;a<200;a++){const o=i()*1024,l=i()*1024;for(let c=0;c<13;c++)r(o+24*(i()-.5),l+18*(i()-.5),.8+i()**4*1.65,60+102*i())}return Hu(n,1024,Ds)}let ls;function yo(){if(ls)return ls;let i=8129;const e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=256,n=new Uint8Array(t*t*4),r=Float32Array.from({length:t*t},e);function s(a,o,l){const c=a*l/t,u=o*l/t,d=c|0,h=u|0,f=Zn(c-d),g=Zn(u-h),S=(d+1)%l,m=(h+1)%l;return((1-f)*r[h*t+d]+f*r[h*t+S])*(1-g)+((1-f)*r[m*t+d]+f*r[m*t+S])*g}for(let a=0;a<t;a++)for(let o=0;o<t;o++){const l=a*t+o;n[l*4]=s(o,a,16)*255,n[l*4+1]=s(o,a,32)*148+s(o,a,64)*70+s(o,a,128)*37,n[l*4+2]=r[l]*255,n[l*4+3]=255}return ls={detail:Hu(n,t),cracks:Lb(e)},ls}const Gu=`
  vec2 p=vSnow.xy;
  vec4 banks=texture2D(snowDetail,p*vec2(.032,.068));
  vec2 wind=vec2(p.x,p.y-.14*p.x+.34*banks.r+.045*banks.g);
  vec2 uv=wind*vec2(.081,.4);
  vec4 flutes=texture2D(snowDetail,uv);
  vec4 rime=texture2D(snowDetail,wind*vec2(.35,1.3));
  float exposed=smoothstep(.36,.60,vSnow.z+.44*(banks.g-.5)+.23*(flutes.r-.5)+.14*(rime.g-.5));
`;function aS(i){i.uniforms.snowDetail={value:yo().detail},i.vertexShader=`attribute float crust; varying vec3 vSnow;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSnow=vec3((modelMatrix*vec4(position,1.)).xz,crust);
    `),i.fragmentShader=`varying vec3 vSnow; uniform sampler2D snowDetail;
`+i.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      ${Gu}
      diffuseColor.a*=1.-smoothstep(.0,.24,exposed);
    `)}function Pb(i,e){const t=new ko({normalMap:e,normalScale:new me(.64,.64),roughness:.65});return t.userData.sky={value:null},t.onBeforeCompile=n=>{n.uniforms.polarSky=t.userData.sky,n.uniforms.snowDetail={value:yo().detail},n.uniforms.iceCracks={value:yo().cracks},n.uniforms.packIce={value:i?1:0},n.vertexShader=`attribute vec2 crust; varying vec4 vSnow;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSnow=vec4(position.xz,crust);`),n.fragmentShader=`varying vec4 vSnow; uniform sampler2D snowDetail, iceCracks, polarSky; uniform float packIce;
`+n.fragmentShader.replace("#include <color_fragment>",`
        ${Gu}
        vec4 grains=texture2D(snowDetail,p*.88);
        float ice=exposed*mix(.47,1.,packIce);
        // The break is visible at the surface and through the ice below it.
        // Trace the refracted view into the slab so oblique cracks widen.
        vec3 ray=refract(normalize(vec3(p.x-cameraPosition.x,-cameraPosition.y,p.y-cameraPosition.z)),vec3(0.,1.,0.),.763);
        vec2 depth=ray.xz*(.009+.004*banks.g)/(-ray.y);
        vec2 splitUV=p*.176+.004*banks.rg+.0006*(rime.rg-.5);
        float crack=texture2D(iceCracks,splitUV).r;
        float inner=texture2D(iceCracks,splitUV+depth*.32).r;
        float seam=texture2D(iceCracks,splitUV+depth).r;
        float fissure=texture2D(iceCracks,splitUV.yx*2.17+.115).r*smoothstep(.26,.64,banks.g);
        float scallop=smoothstep(.34,.77,flutes.r+.23*(flutes.g-.5)+.15*(rime.g-.5));
        float fine=(rime.g-.5)*.24+(grains.b-.5)*.27;
        float occlusion=vSnow.w*(.86+.13*scallop+.14*(flutes.g-.5)+fine);
        vec3 frost=vec3(.85,.925,1.);
        vec3 blue=vec3(.072,.245,.35)*(.72+.42*banks.g+.39*banks.r);
        diffuseColor.rgb=mix(frost,blue,ice)*occlusion;
        diffuseColor.rgb*=1.-ice*seam*.73;
      `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(.73+.12*fine,.29+.1*rime.g,ice);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        // Windward scour and leeward deposits have different slopes.
        // Differentiate the relief in ground coordinates to avoid pixel-grid
        // artefacts as the camera turns, particularly near the horizon.
        vec2 off=vec2(.006,0.);
        float relief=texture2D(snowDetail,uv+off.yx).r-texture2D(snowDetail,uv-off.yx).r;
        float bankSlope=relief*(.37+.97*scallop)*(1.-ice);
        normal=normalize(mix(normal,nonPerturbedNormal,ice*.91)-
           mat3(viewMatrix)*vec3(-.14*bankSlope,0.,bankSlope));
      `).replace("#include <opaque_fragment>",`
        float edge=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.);
        float interior=crack*.82+inner*.48+fissure*.38;
        float transmission=(.28+.85*grains.g)*(.45+.93*flutes.g)*occlusion;
        outgoingLight+=vec3(.155,.297,.36)*interior*ice*transmission;
        // Reflect the auroral light probe around the local ice normal.
        // The probe faces azimuth 120 degrees in the east/up/south basis.
        vec3 bounce=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float front=dot(bounce.xz,vec2(.8660254,.5));
        vec2 st=vec2(dot(bounce.xz,vec2(-.5,.8660254)),bounce.y);
        st=.5+.5*st*vec2(.55,1.1)/max(front,.02);
        vec3 curtain=texture2D(polarSky,st).rgb;
        outgoingLight+=curtain*(curtain+.11)*ice*packIce*(.65+1.4*edge)*occlusion*
          smoothstep(.2,.7,front)*smoothstep(0.,.1,bounce.y);
        outgoingLight+=vec3(.052,.126,.17)*edge*ice+
          vec3(.007,.013,.022)*occlusion*(1.-ice);
        // Sparse glints disappear naturally when the camera no longer
        // resolves individual crystals.
        float glitter=smoothstep(.85,.99,grains.b)*smoothstep(.59,.82,rime.r);
        outgoingLight+=glitter*(.08+reflectedLight.directDiffuse)*vec3(.62,.85,1.);
        #include <opaque_fragment>
      `)},t}function Nb(i,e,t){const n=Cb(i,e),r=512,s=256,a=(s+1)*r,o=new Float32Array(a*3),l=new Float32Array(a*2),c=new Float32Array(a*2),u=new Uint32Array(r*s*6),d=new Ws({random:e}),h=(S,m)=>d.noise(S,m);n.crust=(S,m)=>{const p=.14+.36*h(S*.14,m*.34)+.14*h(S*.4,m*1.2),v=i?.84*Zn(Un(1.35-Math.abs(m-.51*S+.48*h(S*.14,m*.09)))):0;return Un(p+v)};for(let S=0;S<=s;S++){const m=S/s,p=m<.75?1.65*Math.expm1(m*3.86):1.65*Math.expm1(.75*3.86)*Math.exp((m-.75)*11);for(let v=0;v<r;v++){const x=v*Ao/r,b=p*Math.cos(x),E=p*Math.sin(x),M=S*r+v,_=n(b,E)+Math.max(p-60,0)*(.013+.006*h(b*.01,E*.01));if(o[3*M]=b,o[3*M+1]=_,o[3*M+2]=E,l[2*M]=b/3.5+E*.08,l[2*M+1]=E/2.5+b*.03,c[2*M]=n.crust(b,E),!S)continue;const w=M-r,L=(v+1)%r+(S-1)*r;u.set([w,L,M,L,L+r,M],w*6)}}for(let S=0;S<=s;S++)for(let m=0;m<r;m++){const p=S*r+m,v=Math.hypot(o[p*3],o[p*3+2]),x=Math.max(1,Math.min(16,Math.round(13/(1+v*.75)))),b=Math.max(1,Math.min(32,Math.round(31/(1+v)))),E=_=>o[_*3+1]-o[p*3+1],M=E(p+Math.min(x,s-S)*r)+E(p-Math.min(x,S)*r)+E(S*r+(m+b)%r)+E(S*r+(m+r-b)%r);c[2*p+1]=1-.42*Un(M*1.9)}const f=new Mt;f.setAttribute("position",new Ut(o,3)),f.setAttribute("crust",new Ut(c,2)),f.setAttribute("uv",new Ut(l,2)),f.setIndex(new Ut(u,1)),f.computeVertexNormals();const g=new en(f,Pb(i,t));return g.material.shadowSide=un,g.receiveShadow=g.castShadow=!0,{mesh:g,height:n}}const Ib=`
varying vec3 icePosition;
varying vec3 iceLayer;
uniform sampler2D frostMap;

float iceHash(vec3 v) {
  v = fract(v * vec3(.1031,.1030,.0973));
  v += dot(v,v.yzx + 33.33);
  return fract((v.x+v.y)*v.z);
}
float iceNoise(vec3 v) {
  vec3 p=floor(v);
  vec3 a=fract(v);
  a=a*a*(3.-2.*a);
  vec3 e=vec3(1.,0.,0.);
  return mix(
    mix(mix(iceHash(p),iceHash(p+e.xyy),a.x),
        mix(iceHash(p+e.yxy),iceHash(p+e.xxy),a.x),a.y),
    mix(mix(iceHash(p+e.yyx),iceHash(p+e.xyx),a.x),
        mix(iceHash(p+e.yxx),iceHash(p+e.xxx),a.x),a.y),a.z);
}
float seam(float edge) {
  float width=max(.003,fwidth(edge));
  return (1.-smoothstep(.0,width,abs(edge)))*min(1.,.017/width);
}
`,Ub=`
  vec3 face=normalize(cross(dFdx(-vViewPosition),dFdy(-vViewPosition)));
  vec3 p=icePosition;
  float rind=iceLayer.y;
  float exposed=iceLayer.x;
  float id=iceLayer.z;
  vec3 macro=normalize(mix(face,normal,.54+.31*rind));
  vec3 worldN=transformDirectionByInverseViewMatrix(macro,viewMatrix);
  vec3 w=pow(abs(worldN),vec3(4.));
  w/=dot(w,vec3(1.));
  vec2 bx=texture2D(frostMap,p.zy*.9).rg-.5;
  vec2 by=texture2D(frostMap,p.xz*.9).rg-.5;
  vec2 bz=texture2D(frostMap,p.xy*.9).rg-.5;
  vec3 frost=w.x*vec3(0.,bx.yx)+w.y*vec3(by.x,0.,by.y)+w.z*vec3(bz,0.);
  float n=iceNoise(p*6.);
  float grit=iceNoise(p*39.);
  float fissures=iceNoise(p*vec3(27.,81.,28.)+vec3(.0,n,grit));
  float drift=iceNoise(p*vec3(2.,3.,1.4)+vec3(.16,.27,.15)*n);
  float weather=n*.54+grit*.21+drift*.25;
  float snow=smoothstep(.52,.98,worldN.y*.39+rind*.48+.41*weather+.21*fissures+.31*drift-.32*id);
  vec3 snowColor=vec3(.69,.81,.94)*(.83+.25*weather);
  // Brine channels follow intersecting compression planes through the whole
  // floe. The depth offset moves their buried branches away from the surface.
  vec3 viewRay=transformDirectionByInverseViewMatrix(normalize(vViewPosition),viewMatrix);
  vec3 core=p-.028*viewRay;
  vec3 plane=normalize(vec3(.81,id-.21,.26-id));
  float vein=dot(core,plane)*(1.28+id)+iceNoise(core*4.)*.53+id+.046*grit;
  float fractures=seam(fract(vein)-.5)*smoothstep(.24,.7,weather)
    +.44*seam(fract(dot(p,plane.yzx)*2.5-.55*n+.038*fissures)-.5)*smoothstep(.31,.6,drift)
    +.48*seam(drift+.12*grit-.51)*smoothstep(.25,.57,n);
  float bubbles=smoothstep(.7,.95,fissures)*.23;
  float clearIce=1.-snow;
  float thickness=clamp(.08+exposed*.58+.33*weather+.34*drift-.14*id,.0,1.);
  vec3 blue=mix(vec3(.018,.053,.105),vec3(.15,.55,.64),thickness);
  blue*=.54+.34*fissures+.32*grit+.29*n;
  blue+=vec3(.32,.44,.47)*(fractures*.7+bubbles);
  float contact=.21+.79*smoothstep(-.05,.42,exposed);
  diffuseColor.rgb=mix(blue,snowColor,snow)*contact;
  normal=normalize(macro+mat3(viewMatrix)*frost*mix(1.25,2.4,snow));
  roughnessFactor=mix(.32+.14*weather,.78,snow);
  // Approximate light diffusing through thin, backlit ice with blue-green
  // attenuation. The sky reflection brightens the grazing fracture surfaces.
  float rim=pow(1.-saturate(dot(macro,normalize(vViewPosition))),3.);
  float towardLight=saturate(dot(-viewRay,normalize(vec3(14.,5.,-18.))));
  totalEmissiveRadiance+=clearIce*contact*(
    vec3(.005,.078,.095)*pow(thickness,2.)*(.23+.72*towardLight)
    +vec3(.022,.055,.086)*rim+vec3(.04,.08,.105)*fractures);
`;function Db(i){const e=new ko;return e.onBeforeCompile=t=>{t.uniforms.frostMap={value:i},t.vertexShader=`attribute vec3 layer; varying vec3 icePosition; varying vec3 iceLayer;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 icePosition=position; iceLayer=layer;`),t.fragmentShader=Ib+t.fragmentShader.replace("#include <normal_fragment_maps>",Ub).replace("#include <opaque_fragment>",`
        // Compress only the strongest specular glints on glossy fracture planes.
        outgoingLight-=totalSpecular;
        outgoingLight+=totalSpecular/(1.+totalSpecular*2.35);
        #include <opaque_fragment>
      `)},e}function Fb(){const t=new Float32Array(589824);function n(s,a,o,l,c,u){if(s*s+a*a>31*31)return;const d=Math.max(1.2,12*o),h=d*1.7,f=s*12+768/2,g=a*12+768/2,S=Math.min(768,f+h),m=Math.min(768,g+h),p=.71*Math.min(1,o*6);for(let v=Math.max(0,Math.floor(g-h));v<m;v++)for(let x=Math.max(0,Math.floor(f-h));x<S;x++){const b=((x-f)*c+(v-g)*u)/d,E=((v-g)*c-(x-f)*u)/((l+.08)*d),M=Math.max(0,Math.min(1,1.51-.54*(b*b+E*E))),_=v*768+x;t[_]=Math.max(t[_],M*M*p)}}function r(s){const{position:a,crust:o}=s.attributes;for(let l=0;l<a.count;l++){const c=a.getX(l)*12+384,u=a.getZ(l)*12+768/2;if(c<0||c>=767||u<0||u>=767)continue;const d=(u|0)*768+(c|0),h=c-(c|0),f=u-(u|0),g=t[d]*(1-h)+t[d+1]*h,S=t[d+768]*(1-h)+t[d+768+1]*h;o.setY(l,o.getY(l)*(1-g*(1-f)-S*f))}o.needsUpdate=!0}return{add:n,bake:r}}function Ob(i,e,t,n){const r=Math.PI*2,s=[],a=[],o=[],l=Fb();function c(g,S,m,p,v,x){return s.push(g,S,m),a.push(p,v,x),s.length/3-1}function u(g,S){const m=new Map,p=o.length;let v=g;function x(){return v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296-.5}function b(E,M){const _=Math.min(E,M)*1048576+Math.max(E,M),w=m.get(_);if(w!==void 0)return w;E*=3,M*=3;const L=(a[E+1]+a[M+1])*.5,T=S*(1.1-.6*L),P=c((s[E]+s[M])*.5+x()*T,(s[E+1]+s[M+1])*.5+x()*T,(s[E+2]+s[M+2])*.5+x()*T,(a[E]+a[M])*.5,L+x()*.12,a[E+2]);return m.set(_,P),P}for(let E=g;E<p;E+=3){const M=o[E],_=o[E+1],w=o[E+2],L=b(M,_),T=b(_,w),P=b(w,M);o[E+1]=L,o[E+2]=P,o.push(L,_,T,T,w,P,L,T,P)}}function d(g,S,m,p,v,x){const b=m,E=g*g+S*S<420&&b>.14,M=E?14:7,_=i(g,S),w=(e()-.5)*.92,L=(e()-.5)*.57,T=e(),P=x+b*(.18+e()**1.25*.54),N=Math.cos(v),I=Math.sin(v);l.add(g,S,b,p,N,I);const R=s.length/3,B=E?5:3;for(let Q=0;Q<M;Q++){let ne=function(Me,Xe,Pe){const Be=Ee*Me-w*Xe*.43,ze=q*Me-L*Xe*.67;c(g+Be*N-ze*I,_+Xe,S+Be*I+ze*N,Xe/b,Pe,T)};const z=r*(Q+e()*.52)/M,k=Math.cos(z),Y=Math.sin(z),le=(.74+.34*e())/Math.pow(k**4+Y**4,.25),Ee=b*k*le,q=b*Y*le*p,ie=Math.max(P*.12,P+Ee*w+q*L+b*.23*(e()-.5)),ge=e()*.14,Re=.68+e()*.32;ne(1.17,-.55*b,0),E&&ne(1.05-ge*.65,ie*.28,0),ne(.92-ge,ie*(.74-ge),.14),ne(.79-ge,ie*.98,Re),E&&ne(.56-ge,ie*.68+P*.37,1)}const G=c(g,_+P+b*.045,S,P/b,1,T),H=o.length;for(let Q=0;Q<M;Q++){let z=R+Q*B,k=R+(Q+1)%M*B;for(let Y=1;Y<B;Y++,z++,k++)o.push(z,z+1,k,k,z+1,k+1);o.push(z,G,k)}E&&b>.59&&(u(H,b*.084),b>1.1&&g*g+S*S<222&&u(H,b*.043))}for(const g of[12,25,48]){const S=Math.floor(2.4*g),m=e()*r;for(let p=0;p<S;p++){const v=(p+e()*.65)*r/S,x=i.ridgeRadius(v,g),b=.5+.5*Math.sin(5*v+m)*Math.cos(3*v-m),E=g===12?.26+.85*Math.abs(Math.sin(v-.52)):.73,M=(.46+b*.92)*E*(1+g*.013),_=Math.cos(v)*x,w=Math.sin(v)*x,L=v+Math.PI/2+.91*(e()-.5);d(_,w,1.48*M,.63,L,.14*M);for(let T=0;T<6;T++){const P=r*e(),N=(.87+1.55*e())*M,I=(.18+.8*e()**1.5)*M;d(_+Math.cos(P)*N,w+Math.sin(P)*N,I,.45+.37*e(),L+(e()-.5)*1.24,0)}}}for(let g=0;g<28;g++){const S=r*(g+e()*.75)/28,m=3.1+e()*7.8,p=Math.cos(S)*m,v=Math.sin(S)*m,x=.12+.48*e()**1.6;d(p,v,x,.65,S+.63,0);for(let b=0;b<12;b++){const E=e()*r,M=x*(.54+e()*2.2);d(p+Math.cos(E)*M,v+Math.sin(E)*M,x*(.05+.48*e()**2),.47+.41*e(),E,0)}}for(let g=0;g<95;g++){const S=r*(g+e())/95,m=i.ridgeRadius(S,12)-.4-e()*2.2,p=Math.cos(S)*m,v=Math.sin(S)*m,x=.08+.46*e()**2;for(let b=0;b<7;b++){const E=e()*r,M=e()*x*2;d(p+Math.cos(E)*M,v+Math.sin(E)*M,x*(.09+.87*e()**2),.36+.45*e(),E,0)}}n&&l.bake(n);const h=new Mt;h.setAttribute("position",new at(s,3)),h.setAttribute("layer",new at(a,3)),h.setIndex(o),h.computeVertexNormals();const f=new en(h,Db(t));return f.receiveShadow=f.castShadow=!0,f}function Bb(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function zb(i,e){const t=Bb(i?941:3571),n=new Os;n.fog=new Oo(i?4486287:5469082,i?.028:.019);const{mesh:r,height:s}=Nb(i,t,e);n.add(r),i&&n.add(Ob(s,t,e,r.geometry));const a=new Ru(13232895,2.55);a.position.set(i?14:-12,5,-18),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-23,right:23,bottom:-23,top:23,near:.1,far:65}),a.shadow.normalBias=.018,a.shadow.bias=-2e-4;const o=new yu(9747695,4353685,.51);return n.add(a,o),n.userData={mesh:r,light:a,dome:o,height:s},n}function Hb(i){const e=new Map,t=new $t,n=new pt;let r,s,a,o;return(l,c,u)=>{var P;if(a=l,i.hidden=!l,!l)return;const{site:d,width:h,height:f,focal:g,forward:S,vertical:m,right:p}=l;if(!r){const N=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!N)return;r=new ks({canvas:i,context:N,alpha:!0,antialias:!0}),r.shadowMap.enabled=!0,r.shadowMap.type=Fi,r.shadowMap.autoUpdate=!1}s||(s=new Au().load(new URL(""+new URL("frost-CLTM1vwa.jpg",import.meta.url).href,import.meta.url).href,()=>{a&&r.render(e.get(a.site),t)}),s.wrapS=s.wrapT=hi,s.anisotropy=4),e.has(d)||(e.set(d,zb(d===wt["North Pole"],s)),r.shadowMap.needsUpdate=!0);const v=N=>new D(N.dot(d.east),N.dot(d.up),-N.dot(d.north));n.makeBasis(v(p),v(m),v(S).negate()),t.quaternion.setFromRotationMatrix(n),l.position?t.position.copy(l.position):t.position.set(0,1.63,0),t.fov=2*Math.atan(f/(2*g))/xt,t.aspect=h/f,t.updateProjectionMatrix();const x=Math.min(c,1.5),b=Math.round(h*x),E=Math.round(f*x);(i.width!==b||i.height!==E)&&r.setSize(b,E,!1);const M=e.get(d),{mesh:_,light:w,dome:L}=M.userData,T=d===wt["North Pole"];T&&u&&(o??(o=new md(u)),o.needsUpdate=!0),_.material.userData.sky.value=T&&u?o:null,w.color.setHex(u?T?11862003:14537983:13232895),L.color.setHex(u?T?7915226:9483502:9747695),(P=l.visit)==null||P.call(l,M,t,r),r.render(M,t)}}const ku=1.65,qt=768,cs=Math.PI*2,xc=236*xt;function cn(i,e,t,n,r){const s=((i-t)**2+(e-n)**2)/(r*r);if(s>4)return 0;const a=Math.sqrt(s),o=Math.max(0,1-s);return r*(.082*Math.exp(-32*(a-1)**2)-.32*o*o)}function Gb(i,e,t){const n=new Os;let r=93714;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296),a=new Ws({random:s}),o=(I,R)=>a.noise(I,R);function l(I,R,B){const G=.14*o(I*.094,R*.094)+.055*o(I*.19,R*.19)+.018*o(I*.42,R*.42)+.007*o(I*1.6,R*1.6)+.002*o(I*3.2,R*3.2),H=.5*o(I*.021,R*.021)+1.4*o(I*.009,R*.009),Q=.048*B,z=I+Q*o(I*.18,R*.18),k=R+Q*o(R*.19,I*.19),Y=cn(z,k,-16,3,6.6)+cn(z,k,-9,-5,2.1)+cn(z,k,5,7,3.8)+cn(I,R,18,-34,18)+cn(z,k,-5,1.3,1.45)+cn(z,k,0,-4,1.2)+cn(I,R,-90,-15,49)+cn(I,R,-42,54,24)+cn(I,R,10,46,16)+cn(z,k,-12,-1.7,.88)+cn(z,k,-7.2,-2.5,.57);if(B<120)return G+H+Y;const Ee=.052+.82*Math.max(0,(-.83*I-.56*R)/B-.84)**1.05+.054*o(I/350,R/350)+.016*o(I/110,R/110)+.006*o(I/48,R/48)+.003*o(I/26,R/26);return G+H+Y+(B-120)*Ee}const c=258,u=qt*(c+1),d=new Ut(new Float32Array(u*3),3),h=new Ut(new Float32Array(u*2),2),f=new Ut(new Float32Array(u*3),3),g=new Ut(new Uint32Array(qt*c*6),3);for(let I=0;I<=c;I++){const R=I<175?1.75*Math.expm1(I/175*4.29):126+(I-175)*8;for(let B=0;B<qt;B++){const G=I*qt+B,H=B*cs/qt,Q=R*Math.sin(H),z=-R*Math.cos(H),k=l(Q,z,R);i[B]=Math.max(i[B],Math.atan2(k-ku,R)/xt),d.setXYZ(G,Q,k,z),h.setXY(G,Q/4,z/4);const Y=.86+.14*o(Q*.13,z*.13)+.09*o(Q*.38,z*.38)+.04*o(Q*2,z*2);if(f.setXYZ(G,Y,Y,Y),!I)continue;const le=(I-1)*qt+B,Ee=(I-1)*qt+(B+1)%qt;g.setXYZ(le*2,le,Ee,le+qt),g.setXYZ(le*2+1,Ee,Ee+qt,le+qt)}}const S=new Mt;S.setAttribute("position",d),S.setAttribute("uv",h),S.setAttribute("color",f),S.setIndex(new Ut(g.array,1)),S.computeVertexNormals();const m=new ko({vertexColors:!0,map:t,normalMap:e,roughness:.92,color:11646403});m.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <normal_fragment_maps>",`
        vec3 sampleNormal=texture2D(normalMap,vNormalMapUv).rgb;
        vec3 reg=sampleNormal*2.-1.;
        vec2 st=vec2(-vNormalMapUv.y,vNormalMapUv.x);
        vec2 aggregate=texture2D(normalMap,st*.28).rg*2.-1.;
        vec2 fine=texture2D(normalMap,vNormalMapUv*3.4).rg*2.-1.;
        vec2 macro=texture2D(normalMap,vNormalMapUv*.034).rg*2.-1.;
        reg.xy=.63*reg.xy+.36*vec2(aggregate.y,-aggregate.x)+.3*fine+.28*macro;
        if(sampleNormal.b==0.)reg=vec3(0.,0.,1.);
        normal=normalize(tbn*reg);
      `).replace("#include <map_fragment>",`
        float cavity=texture2D(map,vMapUv).r;
        diffuseColor.rgb *= cavity == 0.0 ? 1.0 : cavity * cavity;
      `)};const p=new en(S,m);p.castShadow=p.receiveShadow=!0,n.add(p);const v=[0,1,3].map(I=>new Go(1,I)),x=[],b=[],E=[],M=new D,_=new D,w=new D;function L(I,R,B){const G=l(I,R,Math.hypot(I,R))-.095*B,H=v[B>.34?2:B>.09?1:0].attributes.position,Q=s()*cs,z=Math.cos(Q),k=Math.sin(Q),Y=.48+.45*s(),le=.52+.57*s(),Ee=.7+.5*s();for(let q=0;q<H.count;q++){const ie=H.getX(q),ge=H.getY(q),Re=H.getZ(q),ne=B*(1+.15*o(ie*1.2+I,Re+ge*.74+R)+.065*o(4*Re+I,3*ie+ge+R)),Me=ne*(Ee*ie+.24*ge),Xe=ne*(le*ge+.17*Re),Pe=ne*Re;if(x.push(I+z*Me+k*Pe,G+Xe,R-k*Me+z*Pe),b.push(0,0),q%3===2){const ze=x.length-9,j=b.length-6;M.fromArray(x,ze),_.fromArray(x,ze+3).sub(M);const se=_.cross(w.fromArray(x,ze+6).sub(M)),ae=Math.abs(se.y)<Math.max(Math.abs(se.x),Math.abs(se.z)),xe=Math.abs(se.z)>Math.abs(se.x)?0:2;for(let ce=0;ce<3;ce++)b[j+2*ce]=x[ze+3*ce+(ae?xe:0)]/1.35,b[j+2*ce+1]=x[ze+3*ce+(ae?1:2)]/1.35}const Be=Y*(.77+.22*ge);E.push(Be,Be,Be)}}for(let I=0;I<2170;I++){const R=cs*s(),B=.8+32*s()**1.67,G=(.009+.16*s()**5)*Math.min(1,B*.48);L(B*Math.sin(R),-B*Math.cos(R),G)}for(const[I,R,B]of[[-12,-4.8,.91],[-11.3,-4.1,.49],[-8,-5.7,.64],[-10,7,.54],[-5,3.2,.25],[7,4,.85],[3,-6,.43],[-3,-7,.6]]){L(I,R,B);for(let G=0;G<32;G++)L(I+4*B*(s()-.5),R+4*B*(s()-.5),B*(.02+.27*s()**3))}for(let I=0;I<320;I++){const R=cs*s(),B=6.6+3*s()**3;L(-16+Math.sin(R)*B,3+Math.cos(R)*B,.035+.28*s()**4)}v.forEach(I=>I.dispose());const T=new Mt;T.setAttribute("position",new at(x,3)),T.setAttribute("color",new at(E,3)),T.setAttribute("uv",new at(b,2)),T.computeVertexNormals();const P=new en(T,m);P.castShadow=P.receiveShadow=!0,n.add(P);const N=new Ru(15003391,3.15);return N.position.set(45*Math.sin(xc),45*Math.tan(12*xt),-45*Math.cos(xc)),N.castShadow=!0,N.shadow.mapSize.set(2048,2048),Object.assign(N.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.1,far:90}),N.shadow.bias=-9e-5,N.shadow.normalBias=.014,N.shadow.radius=1.2,n.add(N,new yu(9544644,5855600,.31)),n.userData.height=(I,R)=>l(I,R,Math.hypot(I,R)),n}function kb(i){const e=new $t(50,1,.1,1800),t=new pt,n=new Float32Array(qt);let r,s,a;function o(l,c=1){var E;if(i.hidden=!l,a=l,!l)return;if(!r){let w=function(L){const T=_.load(L.href,()=>{a&&r.render(s,e)});return T.wrapS=T.wrapT=hi,T.anisotropy=4,T};const M=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!M)return;r=new ks({canvas:i,context:M,alpha:!0,antialias:!0}),r.shadowMap.enabled=!0,r.shadowMap.type=Fi,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const _=new Au;s=Gb(n,w(new URL(""+new URL("lunar-normal-H_aZImRh.jpg",import.meta.url).href,import.meta.url)),w(new URL(""+new URL("lunar-ao-DKWSjD7v.webp",import.meta.url).href,import.meta.url))),o.supported=!0}const{site:u,width:d,height:h,focal:f,forward:g,vertical:S,right:m}=l,p=M=>new D(M.dot(u.east),M.dot(u.up),-M.dot(u.north));t.makeBasis(p(m),p(S),p(g).negate()),e.quaternion.setFromRotationMatrix(t),l.position?e.position.copy(l.position):e.position.set(0,ku,0),e.fov=2*Math.atan(h/(2*f))/xt,e.aspect=d/h,e.updateProjectionMatrix();const v=Math.min(c,1.6),x=Math.round(d*v),b=Math.round(h*v);(i.width!==x||i.height!==b)&&r.setSize(x,b,!1),(E=l.visit)==null||E.call(l,s,e,r),r.render(s,e)}return o.horizon=l=>{const c=Mr(l)*qt/360,u=Math.floor(c),d=c-u;return(1-d)*n[u]+d*n[(u+1)%qt]},o.supported=!1,o}const Vb=`
  uniform vec3 forward, right, vertical;
  uniform float seconds, pole;
  varying vec4 samplePoint;
  void main() {
    float x=position.x, h=position.y, band=floor(position.z);
    float depth=fract(position.z)*5.-2.;
    float t=seconds*.075+(pole<0.?-2.35:0.);
    float u=x*.008+band*17.0+t*.22;
    float phi=u+.6*sin(1.71*u+t*.36)+.18*sin(u*4.4-t*.66);
    float curl=sin(phi*2.9+t+1.23*sin(1.3*u));
    float arc=sin(.59*u-.7+t*.2);
    float n=.5*sin(x*.11+.8*t)+.21*sin(x*.247-2.*t)+.07*sin(x*.39+t);
    float side=x+20.*curl+9.*sin(phi*5.2+t)+2.*n;
    float range=310.+134.*arc+75.*sin(phi+.7)+58.*curl+7.*n;
    range+=band*195.+depth*abs(depth)*4.;
    side+=h*(.055*pole+.04*band)+depth*abs(depth)*1.9;
    range+=h*(.05-.075*pole);
    float height=h+94.+6.*sin(u*.9+t)+1.2*n-(range*range+side*side)/12742.;
    vec3 local=vec3(side*pole,height,range);
    gl_Position=vec4(dot(local,right),dot(local,vertical),0.,dot(local,forward));
    samplePoint=vec4(x,h,position.z,length(local));
  }`,Wb=`
  varying vec4 samplePoint;
  uniform float seconds, pole;
  float hash(float x){return fract(sin(x*91.977)*4657.42);}
  float cloud(float x){
    float i=floor(x),f=fract(x);
    return mix(hash(i),hash(i+1.),smoothstep(0.,1.,f));
  }
  void main(){
    float x=samplePoint.x, h=samplePoint.y, band=floor(samplePoint.z+.01);
    float depth=abs((samplePoint.z-band)*5.-2.);
    float t=seconds*.26+(pole<0.?4.4:0.);
    float u=x*.015+6.6*band;
    float ripple=cloud(u*1.6+t*.47)+.4*cloud(u*6.-t*.62);
    float rays=.24+.36*cloud(u*16.+t)+.31*cloud(u*39.+t*1.33)+.21*cloud(u*74.-t*1.7);
    float power=.49+.47*cloud(u*.39-t*.14)+.44*ripple;
    float bottom=1.+6.*cloud(u+t*.15)+3.*ripple;
    float a=h-bottom;
    float bottomEdge=smoothstep(-6.-depth*7.,6.+depth*6.,a);
    float column=exp(-max(0.,a)*(.035-.012*ripple-.008*rays));
    float green=bottomEdge*column;
    float red=smoothstep(0.,62.,a)*exp(-max(0.,a-62.)*.018);
    float rim=exp(-.038*a*a);
    vec3 rgb=vec3(.14,1.,.51)*green+vec3(.25,.07,.29)*red*rays+
        vec3(.22,.2,.26)*rim;
    if(pole<0.) rgb=vec3(.14,.79,.64)*green+vec3(.49,.08,.51)*red*rays+vec3(.28,.11,.14)*rim;
    float fade=smoothstep(0.,1.,1.-abs(x)/1260.)*smoothstep(0.,28.,h+15.);
    float weight=(band<.5?1.:.44)*fade*pow(power,2.)*rays;
    weight*=exp(-depth*depth*.54);
    weight*=1.-.84*smoothstep(1.3,9.,fwidth(x));
    weight*=min(1.4,410./samplePoint.w);
    weight*=1.-smoothstep(145.,225.,h);
    gl_FragColor=vec4(rgb*weight*.25,1.);
  }`;function Xb(){const i=[],e=[];for(let n=0;n<10;n++)for(let r=0;r<=1024;r++){const s=(r/512-1)*1260,a=i.length/3;for(let o=0;o<=4;o++)i.push(s,60*o-15,n/5),r&&o&&e.push(a+o-6,a+o-1,a+o,a+o-6,a+o,a+o-5)}const t=new Mt;return t.setAttribute("position",new at(i,3)),t.setIndex(e),t}function qb(i){const e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Os,n=new zs,r=document.createElement("canvas");r.width=512,r.height=256;const s=r.getContext("2d"),a={seconds:{value:0},pole:{value:1},forward:{value:new D},right:{value:new D},vertical:{value:new D}};let o,l,c=0,u=0,d,h=-1/0;function f(S){!d||document.hidden||(e.matches||(l=requestAnimationFrame(f)),!(S-c<48)&&(u+=Math.min(.1,(S-c)/1e3),c=S,a.seconds.value=u,o.render(t,n)))}function g(){cancelAnimationFrame(l),d&&(l=requestAnimationFrame(f))}return document.addEventListener("visibilitychange",g),e.addEventListener("change",g),S=>{if(i.hidden=!S,!S){d=null,g();return}if(!o){const B=i.getContext("webgl2",{alpha:!1,antialias:!1});if(!B)return;o=new ks({canvas:i,context:B});const G=new zn({uniforms:a,vertexShader:Vb,fragmentShader:Wb,side:un,transparent:!0,blending:La,depthTest:!1,depthWrite:!1});G.forceSinglePass=!0;const H=new en(Xb(),G);H.frustumCulled=!1,t.add(H)}const{width:m,height:p,focal:v,forward:x,right:b,vertical:E,site:M}=S;a.pole.value=M===wt["North Pole"]?1:-1,a.pole.value===1&&u-h>1&&(o.setSize(r.width,r.height,!1),a.forward.value.set(0,0,1),a.right.value.set(.55,0,0),a.vertical.value.set(0,1.1,0),o.render(t,n),s.filter="blur(4px)",s.drawImage(i,0,0),h=u);const _=Math.min(1,1080/Math.max(m,p)),w=Math.round(m*_),L=Math.round(p*_);(i.width!==w||i.height!==L)&&o.setSize(w,L,!1);const T=M.az*Math.PI/180,P=M.east.clone().multiplyScalar(Math.cos(T)).addScaledVector(M.north,-Math.sin(T)),N=M.east.clone().multiplyScalar(Math.sin(T)).addScaledVector(M.north,Math.cos(T));function I(B,G,H){a[B].value.set(G.dot(P),G.dot(M.up),G.dot(N)).multiplyScalar(H)}I("forward",x,1),I("right",b,2*v/m),I("vertical",E,2*v/p),o.render(t,n);const R=!d;return d=S,R&&g(),r}}function Vu(i){return .54+.19*Math.sin(i*.83+.9*Math.sin(i*.38))+.15*Math.sin(i*.31)+.09*Math.sin(i*1.72)}function Jb(){const i=new AudioContext,e=i.createGain();e.gain.value=0,e.connect(i.destination);const t=i.createBuffer(2,i.sampleRate*9,i.sampleRate);for(let u=0;u<2;u++){const d=t.getChannelData(u);for(let h=0;h<d.length;h++)d[h]=Math.random()*2-1}const n=i.createBufferSource();n.buffer=t,n.loop=!0;function r(u,d,h,f){const g=i.createBiquadFilter();g.type=u,g.frequency.value=d,g.Q.value=h;const S=i.createGain();return S.gain.value=f,n.connect(g).connect(S).connect(e),{filter:g,volume:S}}r("lowpass",220,.1,1.08);const s=r("bandpass",540,.73,.35),a=r("bandpass",2300,1.3,.09),o=r("highpass",5100,.4,0);n.start();let l,c;return async(u,d)=>{if(clearTimeout(c),clearInterval(l),!u){e.gain.setTargetAtTime(0,i.currentTime,.12),c=setTimeout(()=>i.suspend(),820);return}await i.resume();function h(){const f=performance.now()/1e3,g=Vu(f),S=i.currentTime;o.volume.gain.setTargetAtTime(.017*g**3*(1+.4*Math.sin(f*7.3)),S,.08),e.gain.setTargetAtTime(.14+g*.32,S,.28),s.filter.frequency.setTargetAtTime((d===wt["North Pole"]?250:340)+g*430,S,.4),s.volume.gain.setTargetAtTime(.19+.3*g,S,.3),a.volume.gain.setTargetAtTime(.018+.11*g**2,S,.25)}h(),l=setInterval(h,180)}}function Yb(){const i=document.createElement("canvas"),e=i.width=384,t=i.height=96,n=i.getContext("2d"),r=n.createImageData(e,t),s=new Ws,a=(o,l)=>s.noise(o,l);for(let o=0;o<t;o++)for(let l=0;l<e;l++){const c=l/e*2-1,u=o/t*2-1,d=u+.15*a(c*1.6,u*.5)+.07*a(c*4,u),h=.6+.24*a(c*2,d*3)+.14*a(c*5,d*9)+.09*a(c*13,d*21)+.05*a(c*35,d*47),f=(o*e+l)*4;r.data[f]=192,r.data[f+1]=226,r.data[f+2]=255,r.data[f+3]=255*h*Math.max(0,1-c*c-d*d)**2}return n.putImageData(r,0,0),i}function Zb(i,e,t){const n=i.getContext("2d"),r=matchMedia("(prefers-reduced-motion: reduce)"),s=Yb(),a=Array.from({length:2600},(v,x)=>({x:Math.random()*34-17,z:Math.random()*34-17,y:Math.random()**3*2.7+.13,seed:Math.random()*20,size:.6+Math.random()*.75,plume:x<240}));let o,l,c,u=0,d,h=!1,f=!1;function g(){const v=h&&!f&&o!==wt.Moon&&!document.hidden;e.hidden=o===wt.Moon,e.innerHTML=t(h?"sound":"mute"),e.title=h?"Mute wind":"Turn on wind",e.setAttribute("aria-pressed",String(h)),v&&!d&&(d=Jb()),d==null||d(v,o)}e.onclick=()=>{h=!h,g()};function S(v){c=0,!(!l||r.matches||document.hidden)&&(c=requestAnimationFrame(S),v-u>=30&&m(v))}function m(v){const x=Ht((v-u)/1e3,0,.08);u=v;const b=v/1e3,E=Vu(b),{width:M,height:_,focal:w,forward:L,right:T,vertical:P}=l;n.clearRect(0,0,M,_);const{east:N,north:I,up:R}=l.site,B=k=>[k.dot(N),k.dot(R),-k.dot(I)],G=B(L),H=B(T),Q=B(P),z=(l.site===wt["North Pole"]?1:-1)*(2.4+E*5);n.strokeStyle="#e2f5ff",n.lineWidth=1.05;for(const k of a){const Y=z*(.64+k.size*.28)*(k.plume?.6:1);k.x+=x*Y,k.x>17&&(k.x-=34),k.x<-17&&(k.x+=34);const le=k.x,Ee=k.z+.16*Math.sin(b+k.seed),q=(k.plume?k.y*.35:k.y)+.13*Math.sin(k.seed+2*b)+.2*E-1.51,ie=le*G[0]+q*G[1]+Ee*G[2];if(ie<.3)continue;const ge=(le*H[0]+q*H[1]+Ee*H[2])/ie,Re=(le*Q[0]+q*Q[1]+Ee*Q[2])/ie,ne=M/2+ge*w,Me=_/2-Re*w,Xe=Math.sqrt(le*le+q*q+Ee*Ee),Pe=Ht((Xe-1)/2,0,1)*Ht((15-Xe)/6,0,1);if(!Pe)continue;const Be=H[0]-ge*G[0],ze=Re*G[0]-Q[0];if(k.plume){const j=Math.hypot(Be,ze),se=Math.min(M*.82,5.5*k.size*w/ie),ae=se*(.067+.028*Math.sin(b*.8+k.seed)),xe=Math.min(M,Math.hypot(2*ae,se*j));if(ne<-xe||Me<-xe||ne>M+xe||Me>_+xe)continue;n.save(),n.translate(ne,Me),n.rotate(Math.atan2(ze,Be)),n.globalAlpha=Pe*(.11+E*.27)*(.6+.4*Math.sin(b+k.seed)),n.drawImage(s,-xe*.5,-ae,xe,2*ae),n.restore()}else if(ne>=0&&ne<M&&Me>=0&&Me<_){const j=Math.min(16,Math.abs(Y)*w/ie*.009);n.lineWidth=Ht(k.size*5/ie,.55,2.4),n.globalAlpha=Pe*(.13+E*.39)*k.size,n.beginPath(),n.moveTo(ne,Me),n.lineTo(ne+Be*j,Me+ze*j-.32),n.stroke()}}}function p(){cancelAnimationFrame(c),c=0,n.clearRect(0,0,i.width,i.height),l&&!document.hidden&&!r.matches&&(c=requestAnimationFrame(S))}return document.addEventListener("visibilitychange",()=>{g(),p()}),r.addEventListener("change",p),{quiet(v){v!==f&&(f=v,g())},setSite(v){o=v,g()},render(v,x){l=v,i.hidden=!l,l&&(i.width!==l.width||i.height!==l.height)&&(i.width=l.width,i.height=l.height),(!l||!c)&&p(),l&&c&&m(x)}}}const Ce=i=>document.querySelector(i),Kb={eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0",mute:"M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5",sound:"M3 9h4l5-4v14l-5-4H3zM16 9a5 5 0 0 1 0 6M19 5a10 10 0 0 1 0 14",back:"M20 12H4m7-7-7 7 7 7",down:"M5 9l7 7 7-7",search:"M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5",expand:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",shrink:"M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 16v-5m0-3v-.2",lines:"M5.5 15 8 8m2 0 4 3m2-1 2-4m-2 8 1.5 4M6 17a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 1 1 3.6 0M10 6a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 1 1 3.6 0M17 12a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 1 1 3.6 0M21 4a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 1 1 3.6 0M20 20a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 1 1 3.6 0",reset:"M4 10a8 8 0 1 1 1 7M4 5v5h5",minus:"M5 12h14",plus:"M5 12h14M12 5v14",close:"M6 6l12 12M6 18 18 6",external:"M5 19 19 5M6 5h13v13",check:"M4 12l5 5L20 6",aim:"M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M12 2v5m0 10v5M2 12h5m10 0h5"};function Ar(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+Kb[i]+'"/></svg>'}document.querySelectorAll("[data-icon]").forEach(i=>{i.innerHTML=Ar(i.dataset.icon)});const yr={hubble:"Hubble",webb:"JWST",roman:"Roman"},Wu=rh.map(i=>({...i,p:hn(i.ra,i.dec)})),_e={enabled:new Set(Object.keys(yr)),lines:!0,aurora:!0,immersive:!1},Gt=Ce("#view"),Sn=Ce("#panel"),jn=Ce("#content"),Xu={};let bs,Ss,wc,Mc,Ac,xn,Eo;const $b=Hb(Ce("#land")),Ns=kb(Ce("#lunar")),Qb=qb(Ce("#aurora")),Jo=Zb(Ce("#drift"),Ce("#sound"),Ar),rn=Rb(jb);let rt,pn=!1,ei=!1,xs="",To="",yc;function jb(i){const{site:e,az:t,alt:n,zoom:r}=_e,s=Ce("#field"),a=i1(i);rt={restore:{site:e,az:t,alt:n,zoom:r},axes:a,scale:1},matchMedia("(prefers-reduced-motion: reduce)").matches||(rt.start=performance.now()),Object.assign(_e,Ps(i.p,e)),xn=null,s.src=qo(i).src,s.alt=i.title;const o=Ce("#inspection a");o.href=i.url,o.textContent=yr[i.mission]+" · "+i.name+" · "+i.field[0]+"′ × "+i.field[1]+"′ ↗",Ce("#inspection .credit").textContent=i.credit,Ce("#inspection").hidden=s.hidden=!1,Ce("main").classList.add("inspecting"),Ce("#hint").style.opacity=0,Ce("#return").focus({preventScroll:!0}),Yt()}function pi(){rt&&(Object.assign(_e,rt.restore),Ce("#inspection").hidden=Ce("#field").hidden=!0,Ce("main").classList.remove("inspecting"),rt=null,Yt())}Ce("#return").onclick=pi;function eS(i,e){const{axes:t,start:n}=rt,r=Vs(_e,i,e),s=t.x.dot(r.right),a=-t.x.dot(r.vertical),o=Math.abs(s)*t.width+Math.abs(a)*t.height,l=Math.abs(a)*t.width+Math.abs(s)*t.height,c=Math.min(i*.86/o,e*.58/l),u=Math.max(e*.85,i*.39);if(rt.min=.8*u/c,n!==void 0){const h=Ht((performance.now()-n)/1050,0,1);rt.scale=(rt.restore.zoom*u/c)**(1-h*h*(3-2*h)),h<1?Yt():delete rt.start}const d=rt.scale*c;_e.zoom=d/u,Object.assign(Ce("#field").style,{width:d*t.width+"px",height:d*t.height+"px",transform:"translate(-50%,-50%) rotate("+Math.atan2(a,s)+"rad)"})}function ci(i,e=3500){clearTimeout(Ac),Ce("#hint").textContent=i,Ce("#hint").style.opacity=1,Ac=setTimeout(()=>{Ce("#hint").style.opacity=0},e)}function Yo(i=!1,e=performance.now(),t){if(!t&&(!Ss||pn&&!ei))return;rt&&eS(Gt.clientWidth,Gt.clientHeight);const n=Vs(_e,Gt.clientWidth,Gt.clientHeight),r=Math.min(devicePixelRatio,t?1.25:2),s=[_e.az,_e.alt,_e.zoom,n.width,n.height,r].join("/"),a=!t||s!==To;t&&Object.assign(n,t),Ce("#sky").style.opacity=rt?String(Ht(16/_e.zoom,.32,1)):"1",Ns(_e.site===wt.Moon&&!rt?n:null,r);const o=_e.site!==wt.Moon&&!rt;if(a&&(bs==null||bs(n,r,i||!!(rt!=null&&rt.start)),yc=Qb(o&&_e.aurora?n:null),Jo.render(o?n:null,e)),$b(o?n:null,r,yc),!Ss||!a)return;To=s;const l=Ss(n,r,_e);t||(Yu(rt||_e.immersive?[]:l),Ce("#az").value=Mr(Math.round(_e.az))+"°",Ce("#alt").value=Math.round(_e.alt)+"°",Ce(".compass div").style.transform="rotate("+_e.az+"deg)",Ce("#level").value=Number(_e.zoom.toFixed(rt?0:1))+"×",Ce("#minus").disabled=rt?rt.scale<=rt.min:_e.zoom<=.8,Ce("#plus").disabled=rt?rt.scale>=1.45:_e.zoom>=12)}function Yt(i=!1){cancelAnimationFrame(wc),clearTimeout(Mc),wc=requestAnimationFrame(e=>Yo(i,e)),i&&(Mc=setTimeout(()=>Yt(),140))}function fn(i,e,t=_e.zoom){if(rn.hide(),rt){delete rt.start,rt.scale=Ht(rt.scale*t/_e.zoom,rt.min??.001,1.45),Yt();return}_e.az=Mr(i),_e.alt=Ht(e,_e.site===wt.Moon&&!Ns.supported?0:-80,90),_e.zoom=Ht(t,.8,12),xn=null,Ce("#hint").style.opacity=0,Yt(!0)}function Er(i){pi(),_e.site=wt[i],Ce("#place").textContent=i,Ce("#site .planet").classList.toggle("earth",i!=="Moon"),Jo.setSite(_e.site);const e=i==="Moon"?-22:i==="North Pole"?17:0;fn(_e.site.az+(Gt.clientWidth<600?e:0),_e.site.alt,1)}function Xs(i){rn.hide(),pi(),jn.replaceChildren(),Ce("#title").textContent=i,Sn.showModal()}Ce("#close").onclick=()=>Sn.close();Sn.onclick=i=>{const e=Sn.getBoundingClientRect();i.target===Sn&&(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&Sn.close()};Ce("#site").onclick=()=>{Xs("View from");const i=["Lunar highlands","Arctic sea ice","Antarctic ice sheet"];Object.keys(wt).forEach((n,r)=>{const s=document.createElement("button");s.className="destination",s.setAttribute("aria-current",String(_e.site===wt[n])),s.innerHTML="<span>"+n+"<small>"+i[r]+"</small></span>"+(_e.site===wt[n]?Ar("check"):""),s.onclick=()=>{Er(n),Sn.close()},jn.append(s)});const e=document.createElement("label");e.className="row auroras",e.innerHTML='<span>Polar lights<small>Show auroras at both poles</small></span><input type="checkbox" role="switch">',e.hidden=!In;const t=e.querySelector("input");t.checked=_e.aurora,t.onchange=()=>{_e.aurora=t.checked,Yt()},jn.append(e)};Ce("#info").onclick=()=>{Xs("The Night Sky"),jn.innerHTML=`
    <p>Drag to look around. Scroll or pinch to zoom. You can also use the arrow keys, +, − and Home.</p>
    <p>Hover, focus or tap a ring for a preview. Use the arrows to compare nearby images. Original opens the source in a new tab. On sky centers a Hubble or Webb image and zooms to its approximate angular size and orientation. Roman previews are shown separately.</p>
    <p>Use the eye or press H to hide labels and controls. Tap the sky to bring them back. At either pole, the speaker turns on simulated wind. Switch off the aurora in the location menu.</p>
    <p>The map includes 88 Hubble and 132 James Webb releases from ESA, plus <a href="https://science.nasa.gov/mission/roman-space-telescope/first-images/">Nancy Grace Roman’s seven first images</a>. Rings mark image centers in J2000 coordinates. This is a selection of public releases, with marker sizes enlarged for visibility.</p>
    <p>The skies have fixed orientations and enhanced color and brightness. The landscapes, auroras and Earth’s position are illustrative. Polar azimuth uses a fixed reference meridian. Surface textures come from Poly Haven’s <a href="https://polyhaven.com/a/moon_01">Moon 01</a> and <a href="https://polyhaven.com/a/snow_02">Snow 02</a>. Earth imagery is from <a href="https://www.nasa.gov/image-article/nasa-captures-epic-earth-image/">NASA’s EPIC camera</a>. The simplified view uses a NASA Apollo 17 panorama via <a href="https://github.com/Stellarium/stellarium/tree/master/landscapes/moon">Stellarium</a>.</p>
    <p>Previews are resized from <a href="https://esahubble.org/copyright/">ESA/Hubble</a> and <a href="https://esawebb.org/copyright/">ESA/Webb</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>) and NASA Roman. Individual credits accompany each preview.</p>
    <p>Milky Way and Moon imagery from <a href="https://svs.gsfc.nasa.gov/4851/">NASA’s Scientific Visualization Studio</a>. Stars and constellation figures from <a href="https://github.com/ofrohn/d3-celestial">D3 Celestial</a> by Olaf Frohn (<a href="${new URL(""+new URL("catalog-license-BDreg1kZ.txt",import.meta.url).href,import.meta.url)}">license</a>).</p>`,jn.querySelectorAll("a").forEach(i=>{i.target="_blank",i.rel="noopener"})};function qu(i,e){i.href=e.url,i.target="_blank",i.rel="noopener noreferrer"}function tS(i){Sn.close();let e=Ps(i.p,_e.site);const t=_e.site===wt.Moon?Eo(e.az):0;e.alt<t+1&&(Er(i.dec>=0?"North Pole":"South Pole"),e=Ps(i.p,_e.site),ci("Switched to the "+Ce("#place").textContent+" to show this target")),_e.enabled.add(i.mission),Ce('nav [data-mission="'+i.mission+'"]').setAttribute("aria-pressed","true"),_e.az=e.az,_e.alt=e.alt,_e.zoom=2,xn=i,Yt()}function Ju(i,e=!1){var n;const t=document.createElement("div");t.className="results";for(const r of i){const s=document.createElement(e?"button":"a");s.className="row",s.dataset.mission=r.mission,s.innerHTML='<span class="mission"></span><span></span>'+Ar(e?"aim":"external"),s.children[1].textContent=r.name;const a=document.createElement("small");if(a.textContent=yr[r.mission]+(r.name===r.title?"":" · "+r.title),s.children[1].append(a),!e){const o=document.createElement("small");o.textContent=r.credit,s.children[1].append(o),s.firstChild.replaceWith(qo(r))}e?s.onclick=()=>tS(r):qu(s,r),t.append(s)}i.length||(t.textContent="No matching images"),(n=jn.querySelector(".results"))==null||n.remove(),jn.append(t)}Ce("#search").onclick=()=>{Xs("Find an image");const i=document.createElement("input");i.type="search",i.placeholder="Object or telescope",i.setAttribute("aria-label",i.placeholder),jn.append(i);const e=[...Wu].sort((t,n)=>t.name.localeCompare(n.name));i.oninput=()=>{if(!pn&&i.value.trim().toLowerCase()==="sarah"){Sn.close(),Zu();return}const t=i.value.toLowerCase().trim().split(/\s+/);Ju(e.filter(n=>t.every(r=>[n.name,n.title,n.mission,yr[n.mission]].join(" ").toLowerCase().includes(r))),!0)},i.oninput(),i.focus()};const us=new Map;function Yu(i){const e=[],t=new Set;i.sort((n,r)=>(r.item===xn)-(n.item===xn));for(const n of i){const r=e.find(s=>Math.hypot(s.x-n.x,s.y-n.y)<30);r?r.items.push(n.item):e.push({...n,items:[n.item]})}for(const{x:n,y:r,items:s,item:a}of e){const o=s.map(u=>u.url).join(",");t.add(o);let l=us.get(o);if(!l){l=document.createElement(s.length===1?"a":"button"),s.length===1?qu(l,a):l.onclick=()=>{Xs("Images in this area"),Ju(s)};const u=[...new Set(s.map(f=>Xu[f.mission]))],d=u.length===1?u[0]:"conic-gradient("+u.map((f,g)=>f+" "+g*360/u.length+"deg "+(g+1)*360/u.length+"deg").join(",")+")";l.style.setProperty("--ring",d),l.style.setProperty("--shade",u[0]+"96"),l.innerHTML="<i></i><span></span>";const h=a.name+(s.length>1?" · "+s.length+" images":" ↗");l.lastChild.textContent=h,l.setAttribute("aria-label",s.length>1?h:yr[a.mission]+" · "+a.name+" (new tab)"),rn.bind(l,s,()=>Mn.size>0),Ce("#markers").append(l),us.set(o,l)}l.style.transform="translate("+n+"px,"+r+"px)",l.classList.toggle("selected",a===xn),a===xn&&!rn.anchor&&rn.show(l,s,!0);const c=Ht(n,115,Math.max(115,Gt.clientWidth-115))-n;l.lastChild.style.transform="translate("+c+"px,"+(r<98?62:0)+"px)"}for(const[n,r]of us)t.has(n)||(r===rn.anchor&&rn.hide(),r.remove(),us.delete(n))}document.querySelectorAll("nav [data-mission]").forEach(i=>{const e=i.dataset.mission;Xu[e]=getComputedStyle(i).getPropertyValue("--color").trim(),i.onclick=()=>{rn.hide(),_e.enabled.has(e)?_e.enabled.delete(e):_e.enabled.add(e),i.setAttribute("aria-pressed",String(_e.enabled.has(e))),xn=null,Yt()}});Ce("#lines").onclick=()=>{_e.lines=!_e.lines,Ce("#lines").setAttribute("aria-pressed",String(_e.lines)),Yt()};function _r(i){rt||(rn.hide(),_e.immersive=i,Ce("main").classList.toggle("immersive",i),i?(Gt.focus({preventScroll:!0}),ci("Tap the sky or press H to show controls",2600)):(Ce("#hint").style.opacity=0,Ce("#immerse").focus({preventScroll:!0})),Yt())}Ce("#immerse").onclick=()=>_r(!0);Ce("#reset").onclick=()=>rt?pi():Er(Ce("#place").textContent);Ce("#plus").onclick=()=>fn(_e.az,_e.alt,_e.zoom*1.35);Ce("#minus").onclick=()=>fn(_e.az,_e.alt,_e.zoom/1.35);document.fullscreenEnabled||(Ce("#expand").hidden=!0);Ce("#expand").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()};document.onfullscreenchange=()=>{const i=Ce("#expand");i.innerHTML=Ar(document.fullscreenElement?"shrink":"expand"),i.title=document.fullscreenElement?"Exit full screen":"Full screen",i.setAttribute("aria-label",i.title)};const Mn=new Map;let Is=!1;Gt.onpointerdown=i=>{pn&&!ei||i.button===0&&(i.target.id==="markers"&&rn.hide(),Mn.size||(Is=!1),Mn.set(i.pointerId,i))};function Ec(){const[i,e]=Mn.values();return Math.max(1,Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY))}Gt.onpointermove=i=>{const e=Mn.get(i.pointerId);if(!e)return;const t=i.clientX-e.clientX,n=i.clientY-e.clientY;if(!Is&&Math.hypot(t,n)<4)return;Is=!0,Gt.setPointerCapture(i.pointerId);const r=Mn.size===2,s=r?Ec():1;Mn.set(i.pointerId,i);const a=1/(Vs(_e,Gt.clientWidth,Gt.clientHeight).focal*xt);r?fn(_e.az,_e.alt,_e.zoom*Ec()/s):rt||fn(_e.az-t*a/Math.max(.35,Math.cos(_e.alt*xt)),_e.alt+n*a)};window.addEventListener("pointerup",i=>Mn.delete(i.pointerId));window.addEventListener("pointercancel",i=>Mn.delete(i.pointerId));Gt.addEventListener("click",i=>{pn&&!ei||(Is&&i.detail?(i.preventDefault(),i.stopPropagation()):_e.immersive?_r(!1):i.target.id==="markers"&&(xn=null,Yt()))},!0);Gt.addEventListener("wheel",i=>{pn&&!ei||(i.preventDefault(),fn(_e.az,_e.alt,_e.zoom*Math.exp(-Ht(i.deltaY*(i.deltaMode?16:1),-150,150)*.0018)))},{passive:!1});async function Zu(){if(pn)return;if(xs="",!In){ci("This view needs WebGL 2");return}rt&&pi();const i=Ce("#place").textContent,e=_e.immersive,t=Ce("main"),n=Ce("header a"),r=()=>{ei=!1,rn.hide(),Mn.clear(),_e.immersive=!0,t.classList.add("immersive","walking"),Gt.focus({preventScroll:!0}),Yu([]),To=""};function s(){pn=!1,_e.immersive=e,t.classList.remove("walking"),t.classList.toggle("immersive",e),Ce("#hint").style.opacity=0,Yt()}function a(o){ei=!0,_e.immersive=!1,t.classList.remove("immersive","walking");const l=n.getAttribute("aria-label"),c=n.title;n.title="Back to cabin",n.setAttribute("aria-label",n.title),n.onclick=u=>{u==null||u.preventDefault(),pi(),n.onclick=null,n.title=c,n.setAttribute("aria-label",l),Er(i),r(),o()},fn(_e.az,45,2),ci("Back or Esc to return to the telescope")}pn=!0,r();try{const{startGame:o}=await ih(async()=>{const{startGame:l}=await import("./game-Ci3J-XzN.js");return{startGame:l}},__vite__mapDeps([0,1]),import.meta.url);o({site:i,view:Gt,state:_e,leave:s,observe:a,hint:ci,wind:Jo.quiet,render:(l,c)=>Yo(!0,performance.now(),{position:l,visit:c})})}catch(o){console.error(o),s(),ci("Couldn’t load the game. Try again.")}}window.addEventListener("keydown",i=>{if(pn&&!ei||Sn.open||i.ctrlKey||i.metaKey||i.altKey)return;if(ei&&i.key==="Escape"&&!_e.immersive&&!rt){i.preventDefault(),Ce("header a").onclick();return}if(!pn&&!i.repeat&&i.key.length===1&&(xs=(xs+i.key.toLowerCase()).slice(-5),xs==="sarah")){i.preventDefault(),Zu();return}const e=5/_e.zoom;switch(i.key){case"Escape":_e.immersive?_r(!1):pi();break;case"h":case"H":i.repeat||_r(!_e.immersive);break;case"ArrowUp":fn(_e.az,_e.alt+e);break;case"ArrowDown":fn(_e.az,_e.alt-e);break;case"ArrowLeft":fn(_e.az-e,_e.alt);break;case"ArrowRight":fn(_e.az+e,_e.alt);break;case"+":case"=":Ce("#plus").click();break;case"-":Ce("#minus").click();break;case"Home":Ce("#reset").click();break;default:return}i.preventDefault()});window.addEventListener("resize",()=>{rn.hide(),xn=null,Yt()});function hs(i){const e=new Image;return e.src=i,e.decode().then(()=>e)}const Ro=new URLSearchParams(location.search),In=Ce("#sky").getContext("webgl2",{alpha:!1,antialias:!1});Er(Ro.get("site")==="north"?"North Pole":Ro.get("site")==="south"?"South Pole":"Moon");Ce("#hint").style.opacity=1;Ce("#search").disabled=!0;Promise.all([hs(new URL(""+new URL("galaxy-BaoFHxUM.webp",import.meta.url).href,import.meta.url)),!In&&hs(new URL(""+new URL("apollo17-CEhLtPcr.png",import.meta.url).href,import.meta.url)),fetch(new URL(""+new URL("stars-DLJ3IJMn.bin",import.meta.url).href,import.meta.url)).then(i=>i.arrayBuffer()),In&&hs(new URL(""+new URL("earth-549VXnJe.webp",import.meta.url).href,import.meta.url)),In&&hs(innerWidth<950||In.getParameter(In.MAX_TEXTURE_SIZE)<8192?new URL(""+new URL("faint-CbOs9wbj.webp",import.meta.url).href,import.meta.url):new URL(""+new URL("stardust--GHUYlYb.webp",import.meta.url).href,import.meta.url)),document.fonts.ready]).then(([i,e,t,n,r])=>{const s=e?s1(e):()=>0;Eo=a=>Ns.supported?Ns.horizon(a):s(a),bs=a1(Ce("#sky"),In,i,e,n,r),Ss=f1(Ce("#overlay"),t,Eo,Wu,!!In),Ce("#search").disabled=!1,Yo(),!pn&&(Ro.get("immersive")==="1"?_r(!0):ci(matchMedia("(pointer:coarse)").matches?"Drag to look around · Tap a ring to preview":"Drag to look around · Scroll to zoom · Hover a ring",4500))}).catch(i=>{console.error(i),Ce("#hint").textContent="Couldn’t load the sky. Reload to try again."});export{La as A,br as B,et as C,un as D,rS as E,at as F,Nr as G,fd as L,ud as M,Su as O,xr as P,zn as S,wu as T,D as V,iS as a,Mt as b,xu as c,md as d,nn as e,uu as f,sS as g,lu as h,ko as i,nS as j,cd as k,en as l,aS as m,cu as n,Cd as o,bu as p,Ht as q,xt as r,Mr as w};
