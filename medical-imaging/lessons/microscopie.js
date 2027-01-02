window.lesson = [
  {panel:3,fr:[
    "Que révèle une cellule lumineuse ?",
    "Pour lire une image au microscope, on commence par identifier le marquage. Sur une fine coupe de tissu, un colorant peut souligner les noyaux. Pour repérer une protéine, on peut lui associer un marqueur fluorescent qui émet de la lumière quand on l’éclaire.",
    "Ici, on voit la répartition des marqueurs dans une préparation simulée. Suivons le contour des cellules, puis cherchons les structures lumineuses à l’intérieur. Les deux points en haut à gauche servent de test. L’objectif permettra-t-il encore de les distinguer sur l’image de la caméra ?",
    "",
    "La barre blanche vaut un micromètre, soit un millième de millimètre. Les deux points témoins sont initialement distants de 0,44 µm, un peu moins d’une demi-barre.",
    "Ramenons la ligne orange à gauche, puis déplaçons-la vers la droite pour éclairer les deux cellules à tour de rôle."
  ],en:[
    "What makes a cell light up?",
    "To read a microscope image, first identify the label. In a thin tissue section, a stain can highlight cell nuclei. To locate a particular protein, researchers can tag it with a fluorescent marker that emits light when illuminated.",
    "Here you can see how the markers are distributed in a simulated specimen. Trace the outline of each cell, then look for bright structures inside. The two dots at the upper left serve as a test of what the objective lens can resolve.",
    "",
    "The white bar represents one micrometre, a thousandth of a millimetre. The two test dots start 0.44 µm apart, just under half a scale bar.",
    "Move the orange line to the left edge, then drag right to illuminate each cell in turn."
  ]},
  {panel:2,fr:[
    "Pourquoi deux points semblent-ils fusionner ?",
    "L’objectif recueille la lumière d’un point dans un cône de directions limité. Au centre de l’image de ce point, les ondes arrivent en phase et se renforcent. Plus loin, elles se décalent et se compensent progressivement. La diffraction étale ainsi chaque point en une tache.",
    "Les deux émetteurs fluorescents oscillent indépendamment. Leurs intensités moyennes I₁ et I₂, en pointillé, s’additionnent pour donner le profil plein. Quand les taches se recouvrent trop, la lumière de chaque point comble le creux qui permettrait de distinguer les deux sommets.",
    "I = I₁ + I₂",
    "Pour un écart de 0,44 µm et une ouverture numérique de 1,10, chaque point isolé atteint une intensité maximale de 1. Au milieu, les deux contributions de 0,093 donnent une intensité totale de 0,186. Le creux est donc bien visible.",
    "Rapprochons les repères orange. À quel moment le creux de la courbe pleine disparaît-il ?"
  ],en:[
    "Why do two points appear to merge?",
    "The objective collects light from a point within a limited cone of directions. At the centre of that point’s image, the waves arrive in phase and reinforce each other. Farther out, they fall out of step and partly cancel. Diffraction thus spreads each point into a spot.",
    "The two fluorescent sources emit independently. Their average intensities I₁ and I₂, shown as dashed curves, add up to the solid profile. When the spots overlap too much, light from each source fills in the dip that would distinguish the two peaks.",
    "I = I₁ + I₂",
    "For a spacing of 0.44 µm and a numerical aperture of 1.10, each isolated point has a peak intensity of 1. Halfway between them, the two contributions of 0.093 add up to 0.186, leaving a clear dip.",
    "Drag the orange markers closer and watch the dip in the solid curve disappear."
  ]},
  {panel:4,fr:[
    "Que compte chaque pixel de la caméra ?",
    "Lorsqu’un marqueur fluorescent absorbe un photon, il perd généralement un peu d’énergie avant de réémettre de la lumière. Le photon émis a alors une longueur d’onde plus grande. Un filtre laisse passer cette émission et bloque l’essentiel de la lumière d’excitation.",
    "Chaque pixel convertit une partie des photons reçus en électrons. Après soustraction du fond, leur nombre moyen N dépend du flux de photons Φ, de la durée d’exposition t et du rendement de conversion η. Ici, même sans éclairage, on voit un léger grain. Il représente le bruit de lecture de la caméra.",
    "N = η Φ t",
    "À 10 000 photons par seconde, une exposition de 20 ms apporte 200 photons au pixel. Avec un rendement de 70 %, il recueille en moyenne 140 électrons.",
    "Faisons varier la part éclairée de 0 à 100 %. Comparons les contours lumineux au grain du fond."
  ],en:[
    "What does each camera pixel count?",
    "When a fluorescent marker absorbs a photon, it typically loses some energy before emitting light. The emitted photon then has a longer wavelength. A filter passes this emission while blocking most of the excitation light.",
    "Each pixel converts a fraction of the incoming photons into electrons. After background subtraction, the mean electron count N depends on the photon arrival rate Φ, exposure time t and conversion efficiency η. The faint grain visible here even without illumination represents camera read noise.",
    "N = η Φ t",
    "At 10,000 photons per second, a 20 ms exposure delivers 200 photons to the pixel. With 70% conversion efficiency, the pixel collects an average of 140 electrons.",
    "Change the illuminated fraction from 0% to 100%. Compare the bright outlines with the grain in the background."
  ]},
  {panel:5,fr:[
    "Comment limiter le bruit en déconvolution ?",
    "Une bille fluorescente minuscule permet de mesurer la tache que forme un point. Si cette tache reste identique dans tout le champ, l’image moyenne résulte de la superposition de ces taches pondérées par la fluorescence locale. Cette opération, appelée convolution, décrit le flou de l’objectif.",
    "La transformée de Fourier décompose l’image en motifs de différentes fréquences spatiales. Pour chaque motif, la fonction de transfert H donne ici la fraction de contraste transmise par l’objectif idéal. La déconvolution multiplie le signal mesuré par un gain G. Une pénalité α positive limite ce gain quand H devient faible.",
    "G = H / (H² + α)",
    "Avec H = 0,01, la division directe multiplie le bruit par 100. Pour α = 0,01, le gain tombe à 0,99. Si H est nul, le motif reste inaccessible.",
    "Éclairons tout le champ. En bas de l’image, déplaçons le curseur α vers la gauche. Comment évoluent les détails et le grain ?"
  ],en:[
    "How can we sharpen a noisy image?",
    "A tiny fluorescent bead lets us measure the spot produced by a single point. If that spot stays the same across the field, we can predict the average image by adding copies weighted by local fluorescence. This operation, called convolution, describes the blur introduced by the objective.",
    "A Fourier transform breaks the image down into patterns of different spatial frequencies. For each pattern, the transfer function H here gives the fraction of contrast transmitted by the ideal objective. Deconvolution multiplies the measured signal by a gain G. A positive penalty α limits the gain when H is small.",
    "G = H / (H² + α)",
    "With H = 0.01, direct division amplifies noise by a factor of 100. Setting α = 0.01 brings the gain down to 0.99. Where H is zero, the pattern remains unrecoverable.",
    "Illuminate the entire field. Move the α slider below the image to the left. What happens to fine detail and noise?"
  ]},
  {panel:1,fr:[
    "Quel écart permet de distinguer deux points ?",
    "Avec un objectif idéal dont la pupille circulaire est éclairée uniformément, un point forme une tache centrale entourée d’anneaux. C’est la figure d’Airy. Plus l’objectif recueille la lumière sous un grand angle, plus la tache est étroite. On définit l’ouverture numérique NA comme le produit de l’indice du milieu par le sinus du demi-angle du cône recueilli.",
    "À une distance r > 0 du centre, l’amplitude s’annule aux zéros de la fonction de Bessel J₁ d’argument 2π NA r/λ₀, où λ₀ est la longueur d’onde dans le vide. Son premier zéro positif, 3,832, fixe le rayon du premier anneau sombre. En divisant 3,832 par 2π, on obtient le facteur 0,61.",
    "r ≈ 0,61 λ₀ / NA",
    "Au seuil de Rayleigh, le sommet d’une tache tombe sur le premier anneau sombre de l’autre. À 550 nm et NA = 1,10, cela correspond à un écart de 0,305 µm. Ce critère laisse encore un creux entre les deux sommets.",
    "En déplaçant un repère orange, réglons l’écart à environ 0,31 µm. Comparons cette distance au rayon de Rayleigh affiché."
  ],en:[
    "How far apart must two points be?",
    "For an ideal objective with a uniformly illuminated circular pupil, adding the waves over concentric rings gives a central spot surrounded by rings. This is the Airy pattern. Its width depends on numerical aperture NA, the medium’s refractive index times the sine of the collection cone’s half-angle.",
    "At a distance r > 0 from the centre, the amplitude vanishes at the zeros of the Bessel function J₁ with argument 2π NA r/λ₀, where λ₀ is the vacuum wavelength. Its first positive zero, 3.832, sets the radius of the first dark ring. Dividing 3.832 by 2π gives the factor 0.61.",
    "r ≈ 0.61 λ₀ / NA",
    "At the Rayleigh threshold the peak of one spot falls on the first dark ring of the other. At 550 nm and NA = 1.10, the corresponding separation is 0.305 µm. There is still a dip between the peaks at this spacing.",
    "Drag an orange marker to set the spacing to about 0.31 µm. Compare it with the displayed Rayleigh radius."
  ]}
];
