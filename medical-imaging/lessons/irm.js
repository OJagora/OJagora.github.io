window.lesson = [
  {panel:5, fr:[
    "Combien de lignes faut-il pour distinguer le disque ?",
    "En imagerie par résonance magnétique, ou IRM, un aimant puissant entoure la région étudiée. Une brève impulsion radio fait réagir les noyaux d’hydrogène de l’eau et de la graisse. Une antenne capte leur réponse. L’appareil combine de nombreuses mesures pour reconstruire une coupe.",
    "Une zone claire correspond à un signal intense. Sa luminosité dépend notamment de la quantité d’hydrogène et du temps qu’on laisse aux tissus pour retrouver leur état initial après l’impulsion. Ici, on garde ce contraste fixe et on fait varier le nombre de lignes de mesures. Chaque ligne apporte des informations sur l’ensemble de la coupe.",
    "",
    "On commence ici par les lignes qui décrivent les grandes formes. À 10 lignes, le contour du disque est encore flou. En ajoutant les lignes qui décrivent les détails fins, on obtient un contour de plus en plus net.",
    "Passons de 10 à 128 lignes. À quel moment distingue-t-on le contour du disque clair ?"
  ], en:[
    "How many lines does it take to see the disc?",
    "In magnetic resonance imaging, or MRI, a powerful magnet surrounds the region being scanned. A brief radio pulse excites hydrogen nuclei in water and fat. A receiver coil picks up their response. The scanner combines many measurements to reconstruct a slice.",
    "A bright area corresponds to a strong signal. Its brightness depends in part on hydrogen content and how much time the tissues have to recover after the pulse. Here we keep the contrast fixed and vary the number of measurement lines. Each line contains information about the entire slice.",
    "",
    "The first lines in this simulation describe the broad shapes. After 10 lines the disc still has a blurry outline. Adding lines that describe fine details brings the edge into focus.",
    "Move from 10 to 128 lines. When can you make out the outline of the bright disc?"
  ]},
  {panel:0, fr:[
    "Qu’est-ce qui tourne dans l’aimant ?",
    "Le noyau d’hydrogène le plus courant est un proton. Imaginons une petite flèche pour représenter son moment magnétique. Dans le champ principal B₀, les contributions des protons se compensent presque. Il reste un faible excédent dans le sens du champ. La somme des flèches par unité de volume donne l’aimantation M du tissu.",
    "Une impulsion radio à la fréquence de résonance incline M d’un angle α. La flèche orange représente cette aimantation collective qui tourne autour de B₀. Ce mouvement, la précession, fait varier le flux magnétique dans l’antenne et induit une tension. La composante M⊥ perpendiculaire au champ détermine l’amplitude initiale du signal.",
    "M⊥ = M sin α",
    "À 3 teslas, la précession atteint environ 127,7 millions de tours par seconde. Une bascule de 30° donne la moitié du signal initial obtenu à 90°.",
    "Faisons glisser le repère sur l’arc de 30° à 90°. On voit grandir le cercle de précession."
  ], en:[
    "What spins inside the magnet?",
    "The most common hydrogen nucleus is a proton. Picture its magnetic moment as a tiny arrow. In the main magnetic field B₀, the protons’ contributions almost cancel, leaving a small excess along the field. The sum of the arrows per unit volume gives the tissue magnetisation M.",
    "A radio pulse at the resonant frequency tips M through an angle α. The orange arrow represents this collective magnetisation as it circles B₀. This motion, called precession, changes the magnetic flux through the coil and induces a voltage. The component M⊥ perpendicular to the field determines the initial signal amplitude.",
    "M⊥ = M sin α",
    "At 3 teslas, precession reaches about 127.7 million turns per second. A 30° flip produces half the initial signal of a 90° flip.",
    "Drag along the arc from 30° to 90° and watch the precession circle grow."
  ]},
  {panel:2, fr:[
    "Pourquoi enregistrer deux courbes à la fois ?",
    "La tension mesurée par l’antenne résulte de la somme des signaux émis par toute la coupe. Deux oscillations peuvent se renforcer ou s’annuler selon leur phase, c’est-à-dire leur position dans un cycle. Pour retrouver à la fois l’amplitude et la phase du signal reçu, on le compare à deux oscillations de référence décalées d’un quart de période.",
    "À chaque instant, les valeurs I et Q donnent les coordonnées d’une flèche. Sa longueur donne l’amplitude du signal S et son angle donne la phase. Les deux courbes partagent la même échelle, ajustée pour chaque ligne. Pendant la lecture, chaque instant correspond à une fréquence spatiale kₓ différente.",
    "|S| = √(I² + Q²)",
    "Si I vaut 3 microvolts et Q en vaut 4, l’amplitude vaut 5 microvolts. Si on inverse les deux signes, on conserve la même amplitude et on décale la phase d’un demi-tour.",
    "Déplaçons le trait orange pour chercher une mesure où I est proche de zéro tandis que Q reste visible."
  ], en:[
    "Why record two curves at once?",
    "The voltage across the receiver coil combines signals from the entire slice. Two oscillations can reinforce or cancel each other depending on their phase, or position within a cycle. To recover both the amplitude and phase of the signal, the receiver compares it with two reference oscillations a quarter of a cycle apart.",
    "At each instant, the two readings I and Q are the coordinates of an arrow. Its length gives the amplitude of signal S and its angle gives the phase. Both curves share a scale adjusted for each line. Each successive instant during readout corresponds to a different spatial frequency kₓ.",
    "|S| = √(I² + Q²)",
    "If I is 3 microvolts and Q is 4, the amplitude is 5 microvolts. Reversing both signs keeps that amplitude and shifts the phase by half a turn.",
    "Move the orange line to find a sample where I is close to zero while Q is still visible."
  ]},
  {panel:4, fr:[
    "Comment les bandes se combinent-elles pour former l’image ?",
    "On fait varier le champ magnétique d’un point à l’autre de la coupe. Pendant la lecture, ce gradient modifie la fréquence de précession des protons selon leur position x. Un premier gradient a déjà décalé leurs phases selon la position y. En répétant la lecture avec différents décalages, on obtient des informations dans les deux directions.",
    "Les gradients déterminent le déphasage φ de chaque point (x, y). Les fréquences spatiales kₓ et kᵧ comptent les cycles de phase par mètre selon chaque axe. Chaque mesure fixe l’amplitude A et la phase d’un motif de bandes. On en ajuste le contraste pour le rendre visible. La transformée de Fourier inverse additionne tous les motifs avec leurs amplitudes d’origine pour reconstruire l’image.",
    "φ = −2π(kₓ x + kᵧ y)",
    "À 50 cycles par mètre selon x, deux points de même hauteur distants de 1 cm ont des phases opposées. Si leurs signaux ont la même amplitude initiale et partent en phase, ils s’annulent dans cette mesure.",
    "Partons du centre et glissons vers la droite. Les bandes se resserrent. Glissons ensuite vers le haut pour les incliner."
  ], en:[
    "How do stripes combine to form the image?",
    "The scanner varies the magnetic field across the slice. During readout this variation, called a gradient, makes the precession frequency depend on position x. An earlier gradient has already shifted the phases according to position y. Repeating the readout with different phase shifts gives information in both directions.",
    "The gradients determine the phase shift φ at each point (x, y). The spatial frequencies kₓ and kᵧ count phase cycles per metre along the two axes. Each measurement sets the amplitude A and phase of a stripe pattern. The display scales each pattern for visibility. The inverse Fourier transform adds the patterns at their true amplitudes to reconstruct the image.",
    "φ = −2π(kₓ x + kᵧ y)",
    "At 50 cycles per metre along x, two points 1 cm apart at the same height acquire opposite phases. If their signals start in phase with equal amplitudes, they cancel in this measurement.",
    "Drag from the centre to the right to bring the stripes closer together. Then drag upwards to tilt them."
  ]},
  {panel:3, fr:[
    "Pourquoi deux positions peuvent-elles donner le même signal ?",
    "On range les mesures dans une grille appelée espace k. Ses deux axes indiquent les fréquences spatiales en cycles par mètre. Les mesures proches du centre décrivent les variations lentes de l’image, celles des bords les détails fins. Le graphique montre l’amplitude sur une échelle logarithmique pour révéler les valeurs faibles. Le calcul conserve aussi la phase.",
    "Sur une grille de pas Δk, les fréquences selon x valent nΔk, où n est un entier. Si on décale un point de 1/Δk vers la droite, sa phase varie d’un nombre entier de tours à chaque mesure. Avec une antenne uniforme, les deux positions donnent donc les mêmes signaux. Cette distance fixe la largeur du champ de vue.",
    "Δφ = −2π nΔk × (1/Δk) = −2πn",
    "Ici, Δk vaut environ 3,91 cycles/m. Deux points distants de 25,6 cm sur le même axe se superposent donc dans l’image. C’est le repliement. Avec 128 pixels sur cette largeur, on obtient un pas de 2 mm.",
    "Réglons le nombre de lignes sur 1, puis avançons lentement. Les lignes s’ajoutent alternativement au-dessus et au-dessous du centre."
  ], en:[
    "Why can two positions produce the same signal?",
    "The scanner stores measurements in a grid called k-space. Its axes give the spatial frequencies in cycles per metre. The centre describes slow variations across the image and the edges capture fine detail. The plot displays amplitude on a logarithmic scale to reveal faint values. Reconstruction also uses phase.",
    "On a grid with spacing Δk, the frequencies along x are nΔk, where n is an integer. Moving a point to the right by 1/Δk changes its phase by a whole number of turns at every measurement. With a uniform receiver coil, the two positions give identical signals. This distance sets the width of the field of view.",
    "Δφ = −2π nΔk × (1/Δk) = −2πn",
    "Here Δk is about 3.91 cycles/m. Two points 25.6 cm apart along the same axis coincide in the image. This is called aliasing. With 128 pixels across that width, the pixel spacing is 2 mm.",
    "Set the slider to one line, then advance slowly. Watch the lines appear alternately above and below the centre."
  ]}
];
