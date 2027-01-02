window.lesson = [
 {panel:5,fr:[
 "Que révèle une zone lumineuse en TEP ?",
 "La tomographie par émission de positons (TEP) montre où s’accumule un traceur radioactif. On choisit ce traceur selon le phénomène à observer. Par exemple, le fluorodésoxyglucose (FDG) ressemble au glucose. Il permet de repérer les tissus qui captent beaucoup de ce sucre.",
 "Un anneau de détecteurs entoure le corps et enregistre des photons par paires. Chaque paire renseigne sur une ligne qui traverse le corps. En combinant de nombreuses lignes, on estime l’activité du traceur dans chaque petit volume. Ici, plus une zone est claire, plus son activité estimée est élevée.",
 "",
 "Dans cette coupe simulée du thorax, le petit disque lumineux en haut à gauche se confond d’abord avec les taches dues au hasard. Quand on recueille davantage de paires, il se détache du fond.",
 "Ramenons le curseur « Paires » près du minimum, puis avançons-le. Comment évolue le contour du petit disque ?"
 ],en:[
 "What does a bright spot on PET reveal?",
 "Positron emission tomography (PET) shows where a radioactive tracer collects. The tracer determines which process we can observe. For example, fluorodeoxyglucose (FDG) is a glucose analogue that tends to accumulate in tissues with high glucose uptake.",
 "A ring of detectors around the body records photons in pairs. Each pair identifies a line through the body. Combining many lines gives an estimate of the tracer activity in each small volume. Here, brighter areas indicate higher estimated activity.",
 "",
 "In this simulated chest slice, the small bright disc in the upper left initially blends in with random bright spots. As more pairs accumulate, the disc stands out from the background.",
 "Move the Pairs slider near its minimum, then advance it. Follow the outline of the small disc."
 ]},
 {panel:0,fr:[
 "Pourquoi deux photons partent-ils en sens opposés ?",
 "Lors d’une désintégration β⁺, un proton du noyau se transforme en neutron et émet un neutrino et un positon. Ce dernier a la masse d’un électron et une charge opposée. Il ralentit dans les tissus, puis rencontre un électron. Les deux particules s’annihilent.",
 "Imaginons ces deux particules au repos. Leur quantité de mouvement totale est nulle. Si l’annihilation produit deux photons, ceux-ci doivent donc partir en sens opposés avec la même énergie. Chacun emporte l’énergie de repos d’un électron de masse mₑ. La lettre c désigne la vitesse de la lumière, soit environ 0,30 mm par picoseconde (ps).",
 "Eγ = mₑ c² ≈ 511 keV",
 "Le cercle orange entre A et B marque le lieu de l’annihilation. Il est légèrement décalé par rapport au noyau d’origine, car le positon s’est déplacé avant de rencontrer l’électron. Les photons partent au même instant. Celui qui parcourt le trajet le plus court arrive le premier.",
 "Faisons glisser le doigt ou la souris le long de l’anneau. Lequel des détecteurs A et B s’allume en premier ?"
 ],en:[
 "Why do the photons travel in opposite directions?",
 "In the tracer nucleus, a proton turns into a neutron and releases a neutrino and a positron. The positron has the same mass as an electron and the opposite charge. It slows down in tissue, encounters an electron and annihilates with it.",
 "If the pair is at rest and produces two photons, conservation of momentum requires them to travel in opposite directions with equal energies. Each photon receives the rest energy of one electron of mass mₑ. The letter c stands for the speed of light, about 0.30 mm per picosecond (ps).",
 "Eγ = mₑ c² ≈ 511 keV",
 "The photons start at the annihilation site. It lies a short distance from the original nucleus because the positron travelled before meeting the electron. Both photons leave at the same instant, so the one with the shorter path reaches its detector first.",
 "Drag along the detector ring. Which detector lights up first, A or B?"
 ]},
 {panel:3,fr:[
 "Comment reconnaître une paire de photons ?",
 "Dans chaque cristal touché, un éclair permet de dater l’impact et d’estimer l’énergie déposée. Si deux impacts ont chacun une énergie proche de 511 keV et que leurs instants tₐ et tᵦ diffèrent de moins d’un seuil τ, on enregistre une coïncidence. La droite qui relie les détecteurs s’appelle la ligne de réponse.",
 "On classe chaque ligne dans une case du sinogramme. Sur l’axe horizontal, on lit sa distance au centre, avec un signe pour distinguer les deux côtés. Sur l’axe vertical, on lit l’angle que fait la perpendiculaire à la ligne avec l’horizontale. Les cases les plus claires ont reçu le plus de paires.",
 "|tₐ − tᵦ| < τ",
 "Avec un seuil de 2 nanosecondes, deux impacts espacés de 100 picosecondes (0,1 ns) passent le test. En pratique, deux photons d’origines différentes peuvent aussi le passer par hasard. On exclut ces coïncidences fortuites de la simulation.",
 "Ramenons le curseur « Paires » près du minimum, puis avançons-le pour voir apparaître les bandes du sinogramme."
 ],en:[
 "How do you recognise a pair?",
 "Each hit in a crystal produces a flash that gives the arrival time and an estimate of deposited energy. Two hits near 511 keV form a coincidence if their times tₐ and tᵦ differ by less than a threshold τ. The line joining the detectors is the line of response.",
 "Each line goes into one bin of the sinogram. The horizontal axis gives its distance from the centre, with a sign indicating which side it lies on. The vertical axis gives the angle between the normal to the line and the horizontal. The brightest bins have collected the most pairs.",
 "|tₐ − tᵦ| < τ",
 "With a threshold of 2 nanoseconds, hits separated by 100 picoseconds (0.1 ns) pass the test. In practice, two unrelated photons can also pass by chance. The simulation excludes such random coincidences.",
 "Move the Pairs slider near its minimum, then advance it to reveal the bands in the sinogram."
 ]},
 {panel:1,fr:[
 "Où l’annihilation a-t-elle eu lieu sur la ligne ?",
 "Prenons pour origine le milieu O entre les détecteurs A et B. Si l’annihilation se produit à une distance x vers B, le trajet vers B raccourcit de x et celui vers A s’allonge de x. La différence de trajet vaut donc 2x. On la calcule en multipliant l’écart entre les temps d’arrivée par la vitesse de la lumière c.",
 "Le chronométrage est imparfait. Le sommet de la courbe orange indique la position estimée et sa largeur traduit l’incertitude de localisation. Pour reconstruire l’image, on répartit la contribution de chaque paire le long de sa ligne en tenant compte de cette courbe et de l’activité déjà estimée.",
 "x = c (tₐ − tᵦ) / 2",
 "Si A reçoit son photon 100 ps après B, le sommet se situe à 15 mm de O vers B. Une largeur à mi-hauteur de 200 ps correspond à 30 mm. À 400 ps, elle atteint 60 mm. On localise donc moins précisément l’annihilation.",
 "Déplaçons une poignée de la courbe orange. Comparons sa largeur à mi-hauteur pour 200 puis 400 ps."
 ],en:[
 "Where along the line did the annihilation occur?",
 "Start at the midpoint O between detectors A and B. If annihilation occurs a distance x towards B, the path to B shortens by x and the path to A lengthens by x. The path difference is therefore 2x. Multiply the arrival time difference by the speed of light c to obtain this distance.",
 "Timing is imperfect. The peak of the orange curve marks the estimated position and its width reflects the uncertainty in localisation. Reconstruction distributes the contribution of each pair along its line according to this curve and the current estimate of activity.",
 "x = c (tₐ − tᵦ) / 2",
 "If A records its photon 100 ps after B, the curve peaks 15 mm from O towards B. A full width at half maximum of 200 ps corresponds to 30 mm. At 400 ps this grows to 60 mm, making the location less certain.",
 "Drag the handles on the orange curve apart. Compare its width at half maximum at 200 and 400 ps."
 ]},
 {panel:2,fr:[
 "Pourquoi le produit des transmissions reste-t-il constant ?",
 "Pour que la paire arrive sans déviation, les deux photons doivent parcourir leurs trajets sans interaction. La courbe verte donne la probabilité d’y parvenir vers A, la courbe orange vers B. Quand on rapproche l’annihilation de B, on raccourcit un trajet et on allonge l’autre.",
 "Sur chaque trajet, on additionne les contributions μ ds, où μ est le coefficient d’atténuation du tissu à 511 keV et ds une petite longueur. La transmission est l’exponentielle de l’opposé de cette somme. En multipliant les deux transmissions, on additionne les deux intégrales. Ensemble, elles couvrent toute la ligne AB, quel que soit le point de départ. On peut donc calculer une seule correction par ligne.",
 "T = exp(−∫[AB] μ ds)",
 "Dans un tissu uniforme où μ vaut 0,10 cm⁻¹, des trajets de 5 cm et 15 cm donnent respectivement 61 % et 22 % de transmission. Environ 14 % des paires franchissent les deux trajets sans interaction.",
 "Déplaçons le point orange sur le profil des tissus. Observons les deux courbes et la ligne horizontale en pointillés."
 ],en:[
 "Why does the product of the transmissions stay constant?",
 "For an unscattered pair to reach the detectors, both photons must complete their paths without interacting. The green curve shows the probability of reaching A and the orange curve the probability of reaching B. Moving the annihilation point towards B shortens one path and lengthens the other.",
 "Along each path we add the contributions μ ds, where μ is the tissue attenuation coefficient at 511 keV and ds is a small length. Transmission is the exponential of the negative of that sum. Multiplying the two transmissions adds the integrals. Together they span AB wherever the photons start. One correction therefore applies to the whole line.",
 "T = exp(−∫[AB] μ ds)",
 "In uniform tissue with μ of 0.10 cm⁻¹, paths of 5 cm and 15 cm give 61% and 22% transmission. About 14% of pairs cross the combined 20 cm without interacting.",
 "Move the orange marker along the tissue profile. Watch the two curves and the dashed horizontal line."
 ]}
];
