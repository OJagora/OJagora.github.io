window.lesson = [
  {panel:5, fr:[
    "Pourquoi les os apparaissent-ils en clair ?",
    "Un tube envoie des rayons X à travers l’avant-bras vers une plaque. Sur le cliché, les deux os dessinent des bandes claires. Derrière eux, la plaque a reçu moins de rayons directs que derrière les muscles voisins.",
    "Imaginons une droite qui relie le tube à un point de la plaque. La peau, le muscle et l’os rencontrés sur cette droite contribuent tous au même pixel. On appelle projection cette façon de représenter toute une profondeur sur une surface. La valeur p indique l’atténuation cumulée sur ce trajet. Plus elle est grande, plus le pixel est clair.",
    "",
    "Sur une radio du thorax, on peut suivre une côte devant un poumon. Dans leur zone de superposition, le gris dépend des deux.",
    "Cliquons entre les deux os, puis sur une bande claire à la même hauteur. Comparons les valeurs de p."
  ], en:[
    "Why do bones look bright on an X-ray?",
    "An X-ray tube sends a beam through the forearm towards a detector plate. The two bones appear as pale bands on the image. Fewer direct X-rays reached the plate behind the bones than behind the surrounding muscle.",
    "Imagine a straight line from the tube to a single point on the plate. Skin, muscle and bone along that line all contribute to the same pixel. Mapping depth onto a surface this way is called projection. The value p measures the total attenuation along the path. Higher p means a brighter pixel here.",
    "",
    "On a chest X-ray you can trace a rib across a lung. Where they overlap, both structures contribute to the shade of grey.",
    "Click between the bones, then on a bright band at the same height. Compare the two values of p."
  ]},
  {panel:0, fr:[
    "Pourquoi l’os arrête-t-il plus de rayons X ?",
    "Dans le tube, des électrons accélérés frappent une cible métallique. Leur freinage produit des photons X, des paquets d’énergie électromagnétique. En traversant le bras, chaque photon peut continuer tout droit, être absorbé ou changer de direction. La diminution du faisceau direct s’appelle l’atténuation.",
    "Lors d’une absorption photoélectrique, un atome capte le photon et éjecte un électron. Aux énergies usuelles, le calcium de l’os favorise ce processus. L’os est aussi plus dense que le muscle. À épaisseur égale, davantage de photons quittent donc le faisceau direct dans l’os.",
    "",
    "Lors d’une diffusion Compton, le photon cède une partie de son énergie à un électron. Dévié, il peut atteindre un autre pixel et réduire le contraste.",
    "Choisissons un rayon qui frôle un os. Faisons glisser l’os sur son trajet et observons le rayon à la sortie du bras."
  ], en:[
    "Why does bone stop more X-rays?",
    "Inside the tube, accelerated electrons strike a metal target. As they slow down, they emit X-ray photons, packets of electromagnetic energy. Each photon entering the arm can travel straight through, be absorbed or change direction. The resulting loss from the direct beam is called attenuation.",
    "In photoelectric absorption, an atom absorbs the photon and ejects an electron. At typical X-ray energies, the calcium in bone favours this process. Bone is also denser than muscle. More photons therefore leave the direct beam in bone than in an equal thickness of muscle.",
    "",
    "In Compton scattering, a photon gives some of its energy to an electron. It can then reach a different pixel, reducing contrast.",
    "Select a ray just beside a bone. Drag the bone into its path and watch the ray as it leaves the arm."
  ]},
  {panel:2, fr:[
    "Pourquoi faut-il deux mesures de référence ?",
    "Dans la plaque, une couche appelée scintillateur transforme une partie de l’énergie déposée par les rayons X en lumière. Une photodiode convertit cette lumière en charge électrique, mesurée en coulombs. L’électronique traduit la charge accumulée en une valeur numérique. Plus un photon dépose d’énergie, plus il contribue au signal.",
    "Chaque pixel a sa propre sensibilité et produit un signal de fond D même quand le tube est éteint. On mesure aussi la réponse Y₀ du pixel avec le tube allumé, sans le bras. On soustrait D de cette référence et de la mesure Y obtenue avec le bras. Si la réponse est linéaire et la source stable, le rapport des signaux corrigés donne la fraction transmise T.",
    "T = (Y − D) / (Y₀ − D)",
    "Avec un fond de 40, une référence de 4 040 et une lecture de 840, il reste 800 sur 4 000, soit 20 %.",
    "En déplaçant le curseur « Ligne », on peut comparer les variations de Y et de Y₀."
  ], en:[
    "Why do we need two reference readings?",
    "Inside the plate, a layer called a scintillator turns some of the energy deposited by X-rays into visible light. A photodiode converts the light into electric charge, measured in coulombs. Electronics digitise the accumulated charge. A photon that deposits more energy contributes more to the reading.",
    "Each pixel has its own sensitivity and registers a background D even with the tube off. We also record the response Y₀ with the tube on and the arm absent. Subtract D from this reference and from the reading Y through the arm. With a linear detector and a stable source, the ratio of corrected readings gives the transmitted fraction T.",
    "T = (Y − D) / (Y₀ − D)",
    "With a background of 40, a reference of 4,040 and a reading of 840, the corrected fraction is 800 out of 4,000, or 20%.",
    "Move the row slider and compare how Y and Y₀ change."
  ]},
  {panel:4, fr:[
    "Comment passer de la transmission à l’atténuation ?",
    "Supposons que tous les photons aient la même énergie et que seuls les photons directs atteignent la plaque. Chaque couche transmet une fraction de ce qui lui arrive. Les transmissions se multiplient. Le logarithme naturel transforme ce produit en somme et le signe moins rend cette somme positive.",
    "Chaque tissu a un coefficient d’atténuation μ, en cm⁻¹, qui indique à quelle vitesse le faisceau direct s’affaiblit. Pour une épaisseur L en centimètres, sa contribution vaut μL. En additionnant ces contributions, on retrouve l’atténuation cumulée p. Un creux de transmission T devient ainsi un pic de p, affiché en clair.",
    "p = −ln T = Σ μL",
    "Si deux couches transmettent 80 % puis 50 %, il reste 40 %. Leurs contributions à p valent environ 0,223 et 0,693, soit 0,916 au total.",
    "Plaçons le point orange au fond d’un creux de T. On repère le pic de p juste en dessous."
  ], en:[
    "How do we convert transmission into attenuation?",
    "Suppose all photons have the same energy and only direct photons reach the plate. Each layer transmits a fraction of what reaches it. The transmissions multiply. Taking the natural logarithm turns that product into a sum, and the minus sign makes the result positive.",
    "Each tissue has an attenuation coefficient μ in cm⁻¹ that describes how quickly the direct beam weakens. A thickness L in centimetres contributes μL to the total attenuation p. A dip in transmission T therefore becomes a peak in p, shown as a bright pixel.",
    "p = −ln T = Σ μL",
    "If successive layers transmit 80% and 50%, the pair transmits 40%. Their contributions to p are about 0.223 and 0.693, giving a total of 0.916.",
    "Place the orange dot at the bottom of a dip in T and find the peak in p directly below."
  ]},
  {panel:1, fr:[
    "D’où vient la décroissance exponentielle ?",
    "À énergie fixée, la section efficace σ d’un atome est une aire qui caractérise sa capacité à interagir avec un photon. Pour n atomes identiques par unité de volume, μ vaut nσ. Dans un mélange, on additionne les contributions de chaque espèce. Sur une distance infinitésimale dℓ, la fraction perdue du faisceau direct vaut μ dℓ au premier ordre.",
    "L’intensité directe I vérifie donc dI/I = −μ dℓ. En intégrant de l’entrée à la sortie, on obtient la transmission T de Beer-Lambert. Un tube réel émet plusieurs énergies. Les photons les moins énergétiques disparaissent souvent plus vite, ce qui rend le faisceau restant plus pénétrant.",
    "T = exp(−∫ μ dℓ)",
    "Dans l’os simulé, μ vaut 0,49 cm⁻¹. Un premier centimètre laisse passer 61 % du faisceau initial, le suivant 61 % du reste, soit environ 38 % du départ.",
    "Déplaçons le curseur « Ligne ». Quand le rayon traverse l’os, comment la pente de la courbe change-t-elle ?"
  ], en:[
    "Where does the exponential decay come from?",
    "At a fixed energy, an atom’s cross section σ is an effective area that describes how readily it interacts with a photon. With n identical atoms per unit volume, μ equals nσ. In a mixture, we add the contributions of all species. Over an infinitesimal distance dℓ, the direct beam loses a fraction μ dℓ to first order.",
    "The direct intensity I therefore obeys dI/I = −μ dℓ. Integrating from entry to exit gives the Beer–Lambert transmission T. A real tube emits photons of many energies. Lower energy photons tend to disappear faster, leaving a more penetrating beam as the thickness increases.",
    "T = exp(−∫ μ dℓ)",
    "In the simulated bone, μ is 0.49 cm⁻¹. One centimetre transmits 61% of the incident beam. Another transmits 61% of what remains, leaving about 38% overall.",
    "Move the row slider. How does the slope change as the ray enters bone?"
  ]}
];
