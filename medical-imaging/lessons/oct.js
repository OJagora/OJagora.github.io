window.lesson = [
  {panel:5,fr:[
    "Comment lire une coupe de rétine ?",
    "En tomographie par cohérence optique (OCT), un faisceau lumineux balaie la rétine. À chaque position, l’appareil localise les couches qui renvoient de la lumière. On reporte les échos lumineux sur une colonne, chacun à sa profondeur. En juxtaposant ces colonnes, on obtient une coupe du tissu.",
    "On lit la coupe de gauche à droite pour suivre le faisceau et de haut en bas pour entrer dans le tissu. Les bandes claires indiquent un retour intense. L’axe vertical indique la profondeur optique en micromètres, notée D/2. On suit les bords d’une couche pour voir son épaisseur varier. La conversion en distance réelle dépend de la vitesse de la lumière dans le tissu.",
    "",
    "Ici, 301 colonnes couvrent 3 mm. Les 300 intervalles mesurent donc chacun 10 µm. C’est le pas du balayage horizontal.",
    "Repartons de x = 0 mm. En déplaçant le curseur vers la droite, on peut suivre le creux de la première bande claire."
  ],en:[
    "How do you read a retinal cross section?",
    "In optical coherence tomography (OCT), a light beam scans the retina. At each position, the instrument locates the layers that send light back. It draws a column of dots, then places successive columns side by side to build a cross section.",
    "Read from left to right to follow the beam and from top to bottom to look deeper into the tissue. Bright bands indicate strong returns. The vertical axis shows optical depth D/2 in micrometres. To convert this to distance in the tissue, we must account for the speed of light there. To judge how a layer changes in thickness, trace both edges and watch the gap between them.",
    "",
    "Here, 301 columns span 3 mm. Each of the 300 gaps measures 10 µm, the horizontal step between successive beam positions.",
    "Start at x = 0 mm and drag to the right. Follow the dip in the first bright band."
  ]},
  {panel:2,fr:[
    "Pourquoi deux ondes lumineuses peuvent-elles s’annuler ?",
    "Un séparateur envoie une partie de la lumière vers un miroir de référence et l’autre vers la rétine. Au retour, les champs électriques des deux ondes s’additionnent. Pour un même écart de trajet, une longueur d’onde plus courte correspond à davantage de cycles d’écart entre les deux ondes. Leur décalage, exprimé ici en degrés, s’appelle le déphasage Δφ.",
    "Le détecteur mesure une intensité I proportionnelle à la moyenne du carré du champ total. Quand les crêtes coïncident, les champs se renforcent. Avec les deux amplitudes égales du dessin, un décalage d’un demi-cycle suffit à annuler la somme à chaque instant.",
    "I / Iₘₐₓ = (1 + cos Δφ) / 2",
    "À 0°, l’intensité atteint son maximum. À 90°, elle en vaut la moitié. À 180°, chaque crête rencontre un creux et l’intensité tombe à zéro.",
    "Faisons varier la longueur d’onde par un glissement horizontal. Quand obtient-on une somme presque plate ?"
  ],en:[
    "How can two light waves cancel each other out?",
    "A beam splitter sends some light to a reference mirror and the rest to the retina. On the way back, the electric fields of the two waves add together. For a fixed path difference, a shorter wavelength fits more cycles into the extra distance. The resulting offset between the waves, shown here in degrees, is the phase difference Δφ.",
    "The detector measures an intensity I proportional to the time average of the squared total field. When the crests line up, the fields reinforce each other. For the equal amplitudes shown here, a half-cycle shift makes the fields cancel at every instant.",
    "I / Iₘₐₓ = (1 + cos Δφ) / 2",
    "At 0°, the intensity reaches its maximum. At 90°, it drops to half that value. At 180°, each crest meets a trough and the intensity falls to zero.",
    "Drag horizontally to change wavelength and find a nearly flat sum."
  ]},
  {panel:3,fr:[
    "Que mesure l’écart entre deux franges ?",
    "En OCT spectrale, un spectromètre sépare les longueurs d’onde après recombinaison. À chaque position du faisceau, la caméra enregistre donc toute une série d’intensités. On les trace en fonction du nombre d’onde k, égal à 2π divisé par la longueur d’onde dans le vide.",
    "La courbe orange isole le retour d’une interface. Ses oscillations forment des franges. On note D la différence entre les trajets optiques aller-retour vers cette interface et vers le miroir. Le déphasage kD augmente de 2π radians d’un maximum au suivant. Plus D est grand, plus les franges sont serrées.",
    "D = 2π / période en k",
    "Pour la première interface à x = 1,5 mm, on lit une période de 0,038 rad/µm. On obtient D ≈ 165 µm. Sur l’axe vertical de la coupe, cette interface apparaît à la profondeur optique D/2 ≈ 83 µm.",
    "Déplaçons le curseur « Position x » de 0 à 1,5 mm. Suivons la période indiquée en haut à droite. Les franges orange se rapprochent-elles quand la période diminue ?"
  ],en:[
    "What does fringe spacing tell you?",
    "In spectral-domain OCT, a spectrometer separates the wavelengths after the beams recombine. The camera records a whole set of intensities at each beam position. We plot them against the wavenumber k, which equals 2π divided by the wavelength in vacuum.",
    "The orange curve isolates one interface. Its oscillations are called fringes. Let D be the round-trip optical path difference between that interface and the mirror. The phase difference kD increases by 2π radians between peaks. A larger D therefore produces more closely spaced fringes.",
    "D = 2π / fringe period in k",
    "At x = 1.5 mm the first interface gives a fringe period of 0.038 rad/µm, so D ≈ 165 µm. On the vertical axis of the cross section, this interface appears at an optical depth of D/2 ≈ 83 µm.",
    "Move the Position x slider from 0 to 1.5 mm. Watch the period in the top right. Do the orange fringes get closer together as the period decreases?"
  ]},
  {panel:4,fr:[
    "Comment séparer les retours des couches ?",
    "Avec un faisceau de référence dominant, les franges des différentes interfaces s’additionnent approximativement. On soustrait le fond et on répartit les mesures à intervalles réguliers en k. La transformée de Fourier teste alors de nombreuses valeurs de D sur le même spectre.",
    "Pour chaque essai, le calcul compense le déphasage kD avant d’additionner les contributions. Celles qui s’alignent forment un pic. Les autres se compensent en partie. L’écart optique ΔD/2 entre deux pics donne l’épaisseur physique e après division par l’indice de groupe n du tissu, qui décrit le retard de la lumière.",
    "e = ΔD / (2 n)",
    "À x = 1,5 mm, avec une bande de 50 nm, les deux pics principaux se trouvent vers 83 et 146 µm sur l’axe D/2. Pour un indice uniforme de 1,38, l’épaisseur vaut 63/1,38 ≈ 46 µm.",
    "Plaçons le curseur « Position x » à 1,5 mm, puis cliquons sur les deux grands pics. Lisons leurs profondeurs en bas à gauche."
  ],en:[
    "How can we separate the layers’ returns?",
    "With a strong reference beam, the fringe patterns from individual interfaces approximately add together. We subtract the background and resample the measurements at equal intervals in k. A Fourier transform then tests many values of D against the same spectrum.",
    "For each trial, the calculation removes the phase shift kD before summing the contributions. Those that line up form a peak. Others partly cancel. Divide the optical gap ΔD/2 between peaks by the tissue’s group index n, which describes the light’s delay, to obtain physical thickness e.",
    "e = ΔD / (2 n)",
    "At x = 1.5 mm with a 50 nm bandwidth, the two strongest peaks lie near 83 and 146 µm on the D/2 axis. A uniform group index of 1.38 gives a thickness of 63/1.38 ≈ 46 µm.",
    "Set the Position x slider to 1.5 mm, then click the two largest peaks. Compare their depths at the bottom left."
  ]},
  {panel:0,fr:[
    "Pourquoi élargir le spectre de la source ?",
    "Deux interfaces voisines produisent des franges de périodes presque identiques. Pour que ces franges se décalent suffisamment l’une par rapport à l’autre, il faut les observer sur une large plage de nombres d’onde. La source et le spectromètre limitent tous deux cette plage.",
    "On note B la largeur du spectre à mi-hauteur sur l’axe k. Pour une source gaussienne, la transformée de Fourier donne un pic d’amplitude gaussien. Sa largeur à mi-hauteur sur l’axe D vaut 8 ln(2)/B. On divise par 2 pour l’aller-retour, puis par l’indice de groupe n pour obtenir la résolution axiale δz dans le tissu. La finesse latérale dépend de la focalisation.",
    "δz = 4 ln(2) / (n B)",
    "Autour de 840 nm, une bande Δλ de 50 nm correspond à B ≈ 0,445 rad/µm. Le pic mesure environ 6,2 µm en profondeur optique et 4,5 µm dans un tissu d’indice 1,38.",
    "Élargissons la bande Δλ de 10 à 50 nm. Observons le spectromètre, puis revenons au niveau 4 pour voir les pics s’affiner."
  ],en:[
    "Why use a broader light spectrum?",
    "Two nearby interfaces produce fringes with almost identical periods. We need to observe them over a wide range of wavenumbers for the patterns to drift appreciably apart. Both the source and the spectrometer limit the range available for this comparison.",
    "Let B be the full width of the spectrum at half maximum along the k axis. A Gaussian spectrum produces a Gaussian amplitude peak after Fourier transformation. Its full width at half maximum along D is 8 ln(2)/B. Divide by 2 for the round trip and by the group index n to get the axial resolution δz in tissue. Lateral resolution depends on beam focusing.",
    "δz = 4 ln(2) / (n B)",
    "Near 840 nm, a bandwidth Δλ of 50 nm gives B ≈ 0.445 rad/µm. The peak spans about 6.2 µm in optical depth and 4.5 µm in tissue with a group index of 1.38.",
    "Increase the bandwidth Δλ from 10 to 50 nm. Watch the spectrometer, then revisit level 4 to inspect the narrower peaks."
  ]}
];
