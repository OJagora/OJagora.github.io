window.lesson = [
 {panel:3,fr:[
 "Où le traceur s’accumule-t-il ?",
 "On administre un traceur, une substance dont on peut suivre le trajet grâce aux atomes radioactifs qu’elle contient. Une caméra enregistre les photons gamma émis dans le corps. Sur l’image obtenue, appelée scintigraphie planaire, chaque pixel indique le nombre de photons retenus à cet endroit pendant l’examen.",
 "La caméra ne mesure pas à quelle profondeur chaque photon a été émis. Deux régions peuvent donc se superposer sur l’image. Quand la caméra tourne, leurs positions sur le détecteur changent. La tomographie d’émission monophotonique (TEMP) combine ces vues pour retrouver la répartition du traceur en trois dimensions.",
 "",
 "De face, les deux reins apparaissent côte à côte. De profil, ils se masquent en partie et leurs comptages s’ajoutent dans les pixels communs. Seul l’angle de vue a changé.",
 "Avec le curseur « Rotation », passons de 0° à 90°. On voit les reins se superposer."
 ],en:[
 "Where does the tracer collect?",
 "A tracer is a substance we can track because it contains radioactive atoms. A camera records gamma photons emitted inside the body. Each pixel in the resulting image, called a planar scan, shows how many photons the camera accepted at that position during the exposure.",
 "The camera cannot measure the depth at which each photon was emitted, so two regions may overlap in the image. As the camera turns, their positions on the detector change. Single-photon emission computed tomography (SPECT) combines these views to recover the tracer distribution in three dimensions.",
 "",
 "From the front, the kidneys appear side by side. From the side, their images partly overlap and the counts add up in the shared pixels. Only the viewing angle has changed.",
 "Move the Rotation slider from 0° to 90° and watch the kidneys overlap."
 ]},
 {panel:1,fr:[
 "Pourquoi bloquer une partie des photons ?",
 "Un noyau de technétium 99m peut perdre son excès d’énergie en émettant un photon gamma. Les émissions se font dans toutes les directions. Deux photons issus de reins différents peuvent donc atteindre le même point du détecteur. Comment savoir d’où ils viennent ?",
 "Devant le détecteur, on place un collimateur, une plaque de plomb percée de canaux parallèles. Leurs parois arrêtent les photons trop obliques. Des canaux plus larges laissent passer davantage de photons, mais l’image devient plus floue. Ici, à longueur de canal fixe, on suppose que la fraction détectée S, appelée sensibilité, varie comme le carré du diamètre d.",
 "S / S₀ = (d / d₀)²",
 "La sensibilité de référence S₀ correspond au diamètre d₀ de 1,6 mm. Passer à 2,4 mm multiplie le diamètre par 1,5 et la sensibilité par 1,5², soit 2,25.",
 "Réglons le diamètre à 1,6 mm, puis à 2,4 mm. Comparons les sensibilités affichées."
 ],en:[
 "Why block some of the photons?",
 "An excited technetium-99m nucleus can release excess energy by emitting a gamma photon. Emissions go in all directions, so photons from different kidneys can hit the same point on the detector. How can we tell where they came from?",
 "A lead plate with parallel holes, called a collimator, sits in front of the detector. Its walls block photons arriving at steep angles. Wider holes let more photons through but blur the image. For a fixed hole length, this model assumes that the fraction detected, called the sensitivity S, scales with the square of the hole diameter d.",
 "S / S₀ = (d / d₀)²",
 "The reference sensitivity S₀ corresponds to a channel diameter d₀ of 1.6 mm. Increasing the diameter to 2.4 mm multiplies it by 1.5 and the sensitivity by 1.5², or 2.25.",
 "Set the diameter to 1.6 mm, then to 2.4 mm. Compare the displayed sensitivities."
 ]},
 {panel:2,fr:[
 "Quels éclairs faut-il compter ?",
 "Dans le cristal, un photon gamma dépose de l’énergie et produit un bref éclair de lumière, la scintillation. La répartition de cette lumière entre les capteurs indique la position de l’impact. En additionnant leurs signaux, on estime l’énergie déposée E en kiloélectronvolts (keV).",
 "Un photon dévié dans le corps par diffusion Compton cède une partie de son énergie à un électron. S’il passe ensuite dans un canal, on risque de lui attribuer une origine erronée. Pour limiter ces erreurs, on retient les impacts dont l’énergie mesurée s’écarte d’au plus ΔE du pic de 140 keV.",
 "|E − 140 keV| ≤ ΔE",
 "Avec ΔE = 14 keV, on garde les impacts de 126 à 154 keV, soit 78 % des détections simulées. À 132 keV, un photon diffusé passe encore. En resserrant la fenêtre de 136 à 144 keV, on l’écarte, mais on perd aussi une partie du pic vert. Il reste 42 % des détections.",
 "Rapprochons du pic une des deux poignées orange. Que perd-on en resserrant la fenêtre ?"
 ],en:[
 "Which flashes should count?",
 "A gamma photon deposits energy in the crystal and produces a brief flash of light called a scintillation. The distribution of light among the sensors reveals the location of the interaction. The sum of their signals gives an estimate of the deposited energy E in kiloelectronvolts (keV).",
 "A photon deflected by Compton scattering in the body transfers energy to an electron. It may still pass through a channel and suggest a false origin. The camera reduces these errors by accepting events within a window of half-width ΔE around the 140 keV peak.",
 "|E − 140 keV| ≤ ΔE",
 "With ΔE = 14 keV, the window spans 126 to 154 keV and accepts 78% of simulated events. A scattered photon at 132 keV still gets through. Narrowing the window to 136–144 keV excludes it but also cuts off part of the green peak. Only 42% of events remain.",
 "Drag one of the orange handles towards the peak. What do we lose by narrowing the window?"
 ]},
 {panel:4,fr:[
 "Comment retrouver la profondeur perdue ?",
 "Prenons la même rangée de pixels à hauteur des reins sur chaque image. En empilant ces rangées par angle de prise de vue, on obtient un sinogramme. Les pointillés indiquent où se projette un même point de la coupe à chaque angle. Une source placée à cet endroit contribuerait à plusieurs cases autour de cette courbe.",
 "Pour retrouver les sources, on découpe la région observée en petits volumes, les voxels. L’activité xⱼ du voxel j s’exprime en becquerels (Bq), soit des désintégrations par seconde. Pour chaque case i du sinogramme, on multiplie le temps de pose par la probabilité qu’une désintégration en j y soit détectée. Ce facteur Aᵢⱼ permet de prévoir le nombre moyen de détections λᵢ en additionnant les contributions des voxels et le fond bᵢ.",
 "λᵢ = Σⱼ Aᵢⱼ xⱼ + bᵢ",
 "En 10 s, un voxel de 500 Bq produit en moyenne 5 000 désintégrations. Si 1 % donnent une détection dans la case étudiée, ce voxel y contribue pour 50 coups en moyenne.",
 "Avançons le curseur « Rotation » et suivons le point orange le long de la sinusoïde."
 ],en:[
 "How can we recover depth?",
 "Take the same row of pixels at kidney level from each image. Stack these rows in order of camera angle to make a sinogram. The dashed curve shows where a single point in the slice projects at each angle. A source at that point would contribute counts to several bins around this curve.",
 "To locate the sources, divide the region into small volumes called voxels. Activity xⱼ in voxel j is measured in becquerels (Bq), or decays per second. For each sinogram bin i, multiply exposure time by the probability that a decay in voxel j produces a count in that bin. This gives Aᵢⱼ. Add up the contributions from all voxels and the background bᵢ to predict the mean count λᵢ.",
 "λᵢ = Σⱼ Aᵢⱼ xⱼ + bᵢ",
 "Over 10 seconds, a 500 Bq voxel undergoes 5,000 decays on average. If 1% yield a detection in the selected bin, this voxel contributes 50 counts on average.",
 "Move the Rotation slider forwards and follow the orange dot along the sine wave."
 ]},
 {panel:5,fr:[
 "Pourquoi l’image devient-elle plus granuleuse ?",
 "Même à activité constante, le nombre de photons détectés varie d’une mesure à l’autre. Pour des désintégrations indépendantes et une caméra disponible à chaque arrivée, ce nombre suit approximativement une loi de Poisson de moyenne et de variance λᵢ. La méthode du maximum de vraisemblance cherche la répartition d’activité qui rend les comptages observés yᵢ les plus probables.",
 "La méthode ML-EM part ici d’une activité uniforme. À chaque étape, on répartit les yᵢ détections de chaque case entre les voxels et le fond, selon leur part dans le total prévu λᵢ. Pour le voxel j, on additionne les détections qu’on lui attribue et on divise par sa sensibilité totale Σᵢ Aᵢⱼ. On obtient sa nouvelle activité x′ⱼ.",
 "x′ⱼ = xⱼ Σᵢ(Aᵢⱼ yᵢ/λᵢ) / Σᵢ Aᵢⱼ",
 "Si un voxel explique 12 des 40 détections prévues et qu’on en observe 50, on lui en attribue 30 %, soit 15. Au fil des itérations, les contours se précisent, mais le calcul reproduit aussi davantage les fluctuations aléatoires des comptages.",
 "Plaçons le curseur « Rotation » tout à droite pour obtenir les 72 vues. Comparons le grain après 4 puis 24 itérations."
 ],en:[
 "Why does the image get grainier?",
 "Even at constant activity, the number of detected photons varies between measurements. With independent decays and a camera ready for each arrival, the count approximately follows a Poisson distribution with mean and variance λᵢ. Maximum likelihood reconstruction seeks the activity distribution that makes the observed counts yᵢ most probable.",
 "Here the ML-EM algorithm starts from uniform activity. At each step, the observed counts yᵢ in each bin are shared among the voxels and background according to their contributions to the predicted total λᵢ. For voxel j, add up the counts assigned to it and divide by its total sensitivity Σᵢ Aᵢⱼ to get its updated activity x′ⱼ.",
 "x′ⱼ = xⱼ Σᵢ(Aᵢⱼ yᵢ/λᵢ) / Σᵢ Aᵢⱼ",
 "If a voxel accounts for 12 of the 40 predicted counts and the camera records 50, it receives 30% of 50, or 15 counts. As iterations proceed, edges sharpen but the reconstruction also reproduces more of the random fluctuations in the counts.",
 "Move the Rotation slider all the way right for all 72 views. Compare the grain after 4 and 24 iterations."
 ]}
];
