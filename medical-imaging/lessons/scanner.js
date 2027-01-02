window.lesson = [
  {panel:0, fr:[
    "Pourquoi le scanner tourne-t-il ?",
    "Sur une radiographie, deux objets alignés se superposent. Le scanner à rayons X permet de les situer dans une coupe, une fine tranche du corps. En parcourant les tranches voisines, on peut suivre la forme d’un organe et ses rapports avec les autres.",
    "Dans l’anneau, un tube à rayons X tourne autour du corps, face à une rangée de détecteurs. Chaque détecteur mesure l’intensité du faisceau qui lui parvient. Deux objets alignés sous un angle peuvent se retrouver devant deux détecteurs différents quand le tube tourne.",
    "",
    "Ici, les rayons sont parallèles pour faciliter la lecture. Dans un scanner clinique, ils partent d’un foyer commun et divergent en éventail ou en cône.",
    "Lançons la rotation et suivons les formes que traverse le rayon orange."
  ], en:[
    "Why does a CT scanner rotate?",
    "On an X-ray, two objects in line with each other overlap. Computed tomography, or CT, locates them within a thin slice of the body. Scrolling through neighbouring slices lets you follow the shape of an organ and see how it fits among other structures.",
    "Inside the ring, an X-ray tube rotates around the body with a row of detectors opposite it. Each detector measures the intensity of the beam it receives. Two objects that initially line up can fall on different detectors as the tube rotates.",
    "",
    "The rays run parallel here to make the geometry easier to follow. In clinical scanners they spread from a common source into a fan or cone.",
    "Start the rotation and follow the orange ray through successive shapes."
  ]},
  {panel:1, fr:[
    "Que mesure la hauteur du profil ?",
    "Sur son trajet, un photon X peut être absorbé ou dévié. Le faisceau qui poursuit sa route en ligne droite s’affaiblit. On appelle atténuation cette perte. Dans un tissu uniforme, le coefficient μ, en cm⁻¹, indique à quelle vitesse le faisceau diminue avec la distance.",
    "Pour un rayon donné, on compare l’intensité reçue à celle que l’on mesurerait sans le corps. Leur rapport est la transmission T. À énergie fixée, chaque épaisseur L de tissu ajoute μL à l’atténuation cumulée p. En traçant p pour tous les rayons à un même angle, on obtient un profil appelé projection.",
    "p = Σ μL = −ln T",
    "Sur 10 cm de tissu uniforme à 0,17 cm⁻¹, p vaut 1,70. Il reste environ 18 % du faisceau. Sur 5 cm à 0,34 cm⁻¹, on obtient exactement la même transmission.",
    "Faisons varier l’angle. Quand la valeur de p augmente, que devient la transmission T ?"
  ], en:[
    "What does the height of the profile mean?",
    "An X-ray photon can be absorbed or deflected on its way through tissue. This weakens the beam that continues straight ahead. The loss is called attenuation. In uniform tissue the coefficient μ, in cm⁻¹, describes how quickly the beam weakens with distance.",
    "For each ray, we divide the intensity reaching the detector by the intensity measured without the body. This ratio is the transmission T. At a fixed energy, each thickness L of tissue adds μL to the total attenuation p. Plotting p for every ray at one angle gives a profile called a projection.",
    "p = Σ μL = −ln T",
    "For 10 cm of tissue at 0.17 cm⁻¹, p is 1.70. About 18% gets through. A 5 cm path at 0.34 cm⁻¹ gives exactly the same transmission.",
    "Change the angle. As p rises, what happens to the transmission T?"
  ]},
  {panel:2, fr:[
    "Pourquoi ces bandes sont-elles courbes ?",
    "Dans le détecteur, un matériau appelé scintillateur convertit une partie de l’énergie des rayons X en lumière. Une photodiode transforme cette lumière en charge électrique. On soustrait le signal de fond et on compare la mesure à celle obtenue à vide pour calculer T, puis p = −ln T.",
    "Imaginons qu’on regarde les profils de dessus et qu’on traduise leur hauteur en luminosité. On obtient le sinogramme. Chaque colonne contient la projection à un angle θ. Chaque ligne correspond à une position s sur la rangée de détecteurs, comptée à partir du milieu. En tournant, on voit la projection d’un point (x, y) changer de position selon une sinusoïde.",
    "s = x cos θ + y sin θ",
    "Avec les formes de départ, le centre du petit disque est à 1,6 cm à droite et 1,7 cm au-dessus du centre de la coupe. La bande claire qui lui correspond passe par +1,6 cm à 0°, +1,7 cm à 90° et −1,6 cm à 180°.",
    "Faisons varier l’angle de 0° à 180° et suivons la courbure de la bande claire."
  ], en:[
    "Why do the bands curve?",
    "In the detector, a material called a scintillator converts some of the X-ray energy into light. A photodiode turns this light into electric charge. We subtract the background signal and compare the reading with a corrected open-beam reference to calculate T, then p = −ln T.",
    "Imagine looking down on the profiles and converting height to brightness. The result is a sinogram. Each column holds the projection at one angle θ. Each row represents a position s along the detector array, measured from its centre. As the array rotates, the projection of a point (x, y) traces a sinusoidal curve.",
    "s = x cos θ + y sin θ",
    "The small disc initially lies 1.6 cm to the right and 1.7 cm above the centre of the slice. Its bright band passes through +1.6 cm at 0°, +1.7 cm at 90° and −1.6 cm at 180°.",
    "Move the angle slider from 0° to 180° and trace the bright curved band."
  ]},
  {panel:5, fr:[
    "Comment retrouver le disque à partir des projections ?",
    "Une mesure ne dit pas où le rayon a été atténué. On attribue donc la même valeur à tous les pixels traversés. Chaque projection devient une série de bandes parallèles. En les superposant sous tous les angles, on fait apparaître le disque, entouré d’un halo. C’est la rétroprojection simple.",
    "Avant d’étaler chaque projection, le filtre rampe multiplie chaque mesure par un coefficient positif et retranche une somme pondérée des mesures voisines. Les valeurs négatives, en violet, compensent une partie du halo. Pour estimer μ en un pixel, on additionne les valeurs filtrées q des rayons qui le traversent sur N vues régulièrement espacées entre 0° et 180°, sans compter deux fois le même trajet.",
    "μ ≈ (π/N) Σ q",
    "Le facteur π/N est l’écart angulaire entre deux vues, en radians. Si un pixel se projette à mi-chemin entre deux détecteurs donnant 0,04 et 0,06 cm⁻¹ après filtrage, on retient leur moyenne de 0,05 cm⁻¹.",
    "Revenons à 45°, puis avançons jusqu’à 180°. Qu’advient-il des stries autour du petit disque ?"
  ], en:[
    "How do projections reveal the disc?",
    "A single view cannot tell us where along the ray the tissue that weakened it lies. We give each pixel on the ray the same value. Each projection becomes a set of parallel stripes. Adding the stripes from all angles reveals the disc surrounded by a halo. This is simple backprojection.",
    "To reduce the halo, we filter each projection before spreading it out. At each position, the ramp filter scales the reading by a positive factor and subtracts a weighted sum of nearby readings. Negative values, shown in violet, cancel part of the halo. To estimate μ at one pixel, add the filtered values q of the rays through it at N equally spaced angles over 180°. The 180° view repeats the 0° view in reverse, so we count it only once.",
    "μ ≈ (π/N) Σ q",
    "The factor π/N is the angle between views in radians. If a pixel projects halfway between two detectors with filtered values of 0.04 and 0.06 cm⁻¹, use their average of 0.05 cm⁻¹ for this view.",
    "Go back to 45°, then advance to 180°. Watch the streaks around the small disc."
  ]},
  {panel:4, fr:[
    "Pourquoi le filtre a-t-il la forme d’une rampe ?",
    "La transformée de Fourier décompose une projection en une somme d’ondes. La fréquence spatiale ν compte les répétitions d’un motif par centimètre. À chaque angle du scanner, on mesure ainsi les variations de l’image dans une direction. Si on place toutes ces mesures dans un plan où les axes représentent les fréquences horizontales et verticales, chaque projection fournit une droite passant par le centre.",
    "Les droites se resserrent au centre et s’écartent vers les bords. Plus on s’éloigne du centre, plus chaque mesure représente une grande surface. Pour un petit angle dθ et un intervalle de fréquence dν, cette surface est proportionnelle à |ν|. Le filtre rampe en tient compte en multipliant chaque onde par |ν| avant de refaire la somme.",
    "dA = |ν| dν dθ",
    "Les détecteurs sont espacés de 0,1 cm dans le modèle. La fréquence limite est donc de 5 cycles/cm, soit deux mesures par période. Réduire le gain des hautes fréquences atténue le bruit dans une image réelle, mais adoucit aussi les contours.",
    "Faisons glisser le quatrième curseur vers la gauche et observons les pics du profil filtré en bas à droite."
  ], en:[
    "Why does the filter gain rise in a straight line?",
    "The Fourier transform breaks a projection into a sum of waves. Spatial frequency ν counts how often a pattern repeats per centimetre. Each scanner angle reveals variations in one direction. Plot these measurements on a plane whose axes represent horizontal and vertical spatial frequencies. Each projection supplies one line through the centre.",
    "The lines crowd together near the centre and spread out at the edges. Farther from the centre, each measurement represents a larger area. For a small angle dθ and a frequency interval dν, this area grows in proportion to |ν|. The ramp filter accounts for this by multiplying each wave by |ν| before summing the waves again.",
    "dA = |ν| dν dθ",
    "In the model, detector spacing is 0.1 cm. This sets a frequency limit of 5 cycles/cm, or two samples per cycle. Reducing high-frequency gain suppresses noise in a real image but also softens edges.",
    "Drag the fourth slider to the left and watch the peaks in the filtered profile on the right."
  ]}
];
