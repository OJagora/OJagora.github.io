window.lesson = [
 {panel:3,fr:[
 "Pourquoi le sang paraît-il sombre ?",
 "La sonde se trouve en haut de la coupe. Suivons le trajet du son vers le bas. Après chaque brève impulsion d’ultrasons, la sonde écoute les échos. Leur délai indique la profondeur. En mode B, on traduit l’amplitude des échos en niveaux de gris. Plus un écho est fort, plus le point est clair.",
 "On distingue deux lignes brillantes qui bordent le vaisseau. Les globules rouges renvoient des échos beaucoup plus faibles que les parois. Pourtant, en comparant ces échos d’une impulsion à la suivante, le Doppler couleur révèle si le sang se rapproche de la sonde ou s’en éloigne.",
 "",
 "Vers 20 mm de profondeur, le centre du vaisseau reste sombre même quand le sang circule. Le niveau de gris seul ne donne donc pas la vitesse.",
 "Réglons la profondeur à 15 mm, puis à 30 mm. Entre quelles graduations apparaissent les deux parois du vaisseau ?"
 ],en:[
 "Why does blood look dark?",
 "Start at the probe at the top of the image and follow the sound down into the tissue. After each short burst of ultrasound, the probe listens for echoes. Their arrival times indicate depth. In B-mode imaging, a strong echo makes a bright spot.",
 "Find the two bright lines outlining the vessel. Red blood cells return much weaker echoes than the vessel walls. By comparing these faint echoes from one pulse to the next, colour Doppler shows whether the blood moves towards or away from the probe.",
 "",
 "Around 20 mm deep, the centre of the vessel stays dark even when blood flows through it. The shade of grey alone tells you little about speed.",
 "Set the depth to 15 mm, then to 30 mm. Find both walls of the vessel."
 ]},
 {panel:0,fr:[
 "Qu’est-ce qui renvoie le son ?",
 "L’onde sonore comprime puis détend le tissu. Les particules du tissu oscillent sur place tandis que l’onde avance. Pour une onde plane progressive, on appelle impédance acoustique Z le rapport entre la variation de pression et la vitesse des particules. Z est le produit de la masse volumique et de la vitesse du son.",
 "Quand l’onde arrive perpendiculairement à la limite entre deux tissus, la pression et la vitesse des particules doivent coïncider de part et d’autre. Si les impédances diffèrent, il faut une onde réfléchie pour satisfaire ces deux conditions. Le coefficient r est le rapport signé entre la pression réfléchie et la pression incidente.",
 "r = (Z₂ − Z₁) / (Z₂ + Z₁)",
 "Si Z₂ vaut deux fois Z₁, un tiers de l’amplitude revient. L’énergie réfléchie vaut alors un neuvième de l’énergie incidente, car elle varie comme le carré de l’amplitude.",
 "Sur la sonde, sélectionnons le récepteur central, puis celui du bord. Le point orange diffuse le son dans plusieurs directions. Quel trajet est le plus long ?"
 ],en:[
 "What sends the sound back?",
 "As the wave travels through tissue, the particles oscillate about their resting positions. In a travelling plane wave, the ratio of the pressure change to the local particle velocity is the acoustic impedance Z. It equals the tissue density times the speed of sound.",
 "When sound hits a boundary head on, pressure and particle velocity must match on both sides. If the impedances differ, a reflected wave is needed to satisfy both conditions. The reflection coefficient r is the signed ratio of reflected to incident pressure amplitudes.",
 "r = (Z₂ − Z₁) / (Z₂ + Z₁)",
 "If Z₂ is twice Z₁, one third of the pressure amplitude returns. Reflected energy scales with the square of this ratio, so one ninth of the energy returns.",
 "Select the central receiver, then one at the edge. The orange point scatters sound in many directions. Which return path is longer?"
 ]},
 {panel:1,fr:[
 "Que mesure chaque élément de la sonde ?",
 "Sous une tension électrique, chaque élément piézoélectrique de la sonde se déforme et lance une impulsion. Au retour, la pression de l’écho le déforme à son tour et produit une tension en volts. Chaque ligne représente un récepteur. La couleur code sa tension, le temps s’écoule de gauche à droite. En bas, la courbe orange reprend le signal de la ligne choisie.",
 "Ici, tous les éléments émettent ensemble une onde plane. Pour l’élément situé juste au-dessus du point qui renvoie l’écho, le délai t couvre deux fois la profondeur z à la vitesse du son c. Les autres éléments reçoivent le même écho plus tard.",
 "z = c t / 2",
 "Dans ce modèle, le son parcourt 1,54 mm par microseconde. Au centre, un délai de 39 µs donne un trajet de 60 mm, donc une profondeur de 30 mm.",
 "À 30 mm de profondeur, sélectionnons la ligne centrale, puis la dernière ligne. De combien de microsecondes le même écho est-il retardé ?"
 ],en:[
 "What does each probe element measure?",
 "A voltage makes each piezoelectric element in the probe change shape and launch a pulse. When the echo returns, pressure deforms the element again and generates a voltage. Each row represents one receiver. Colour encodes voltage and time runs from left to right. The orange curve below shows the selected row’s signal.",
 "Here all elements transmit together, launching a plane wave. For the element directly above the scatterer, the echo delay t covers twice the depth z at the speed of sound c. The other elements receive the very same echo a little later.",
 "z = c t / 2",
 "In this model sound travels 1.54 mm per microsecond. A delay of 39 µs at the centre gives a total path of 60 mm and a depth of 30 mm.",
 "At a depth of 30 mm, select the middle row, then the last row. How much later does the same echo arrive?"
 ]},
 {panel:2,fr:[
 "Pourquoi décaler les signaux avant de les additionner ?",
 "Considérons un point à la profondeur z. L’onde plane descend verticalement, puis l’écho remonte en biais vers un récepteur décalé de d. Le théorème de Pythagore donne la longueur du retour. Si la vitesse du son c est uniforme, le trajet complet divisé par c donne l’instant t où lire la tension du récepteur.",
 "Pour chaque point de l’image, on aligne les signaux selon ces temps de trajet. La courbe du bas montre leur somme divisée par le nombre de récepteurs. Les oscillations issues du point visé se renforcent. Celles des points voisins se compensent en partie. On extrait ensuite l’amplitude locale, appelée enveloppe, puis on comprime les écarts d’amplitude pour afficher les gris.",
 "t = (z + √(z² + d²)) / c",
 "À 30 mm de profondeur, un décalage latéral de 15 mm allonge le retour de 3,54 mm. Il faut donc lire ce récepteur 2,30 µs après celui du centre.",
 "Au-dessus du graphique, réglons « Retards » à 0 %, puis à 100 %. Comparons la hauteur du pic en bas du graphique."
 ],en:[
 "Why shift the signals before adding them?",
 "Pick a point at depth z. The plane wave travels straight down, then the echo travels diagonally to a receiver offset sideways by d. Pythagoras gives the return distance. If the speed of sound c is uniform, dividing the full path length by c gives the time t to sample the receiver voltage.",
 "At each image point the system shifts the signals by the calculated delays. The lower curve shows their sum divided by the number of receivers. Oscillations from the target reinforce one another. Those from nearby points partly cancel. The system then extracts the local amplitude, called the envelope, and compresses its range for display in greyscale.",
 "t = (z + √(z² + d²)) / c",
 "At a depth of 30 mm, a 15 mm sideways offset adds 3.54 mm to the return path. Sample that receiver 2.30 µs after the central one.",
 "Set delay compensation to 0%, then to 100%. Compare the peak heights in the lower graph."
 ]},
 {panel:4,fr:[
 "Pourquoi le Doppler peut-il manquer un flux ?",
 "On note θ l’angle entre la vitesse du sang et la direction qui pointe vers la sonde. Pour un globule rouge de vitesse v, la composante le long du faisceau vaut v cos θ. Quand le globule se rapproche de 1 mm, le son parcourt 1 mm de moins à l’aller et autant au retour. D’où le facteur 2 dans le décalage Doppler fᴅ, exprimé en hertz.",
 "Ici, la fréquence émise f₀ vaut 3 MHz et la vitesse du son c vaut 1 540 m/s. Entre deux impulsions espacées de T secondes, le déphasage de l’écho vaut fᴅ T cycles. On ne peut pas compter les cycles entiers. Au-delà d’un demi-cycle, le sens apparent du mouvement peut donc s’inverser. C’est le repliement spectral.",
 "fᴅ = 2 f₀ v cos θ / c",
 "À 36 cm/s et 60°, la vitesse vers la sonde vaut 18 cm/s, soit environ +701 Hz de décalage. À 90°, le décalage tombe à zéro. À 120°, le sang s’éloigne et le décalage vaut environ −701 Hz.",
 "Réglons la vitesse à 36 cm/s. Faisons passer l’angle de 60° à 120° en marquant une pause à 90°. Que devient la flèche de vitesse axiale ?"
 ],en:[
 "How can Doppler miss flowing blood?",
 "A red blood cell moves at speed v at an angle θ to the direction towards the probe. Its speed towards the probe is v cos θ, so the round trip shortens at twice that rate. Divide this rate by the wavelength c/f₀, where f₀ is the transmitted frequency, to get the Doppler shift fᴅ in hertz.",
 "Here f₀ is 3 MHz and the speed of sound c is 1,540 m/s. Over a pulse interval of T seconds, the echo phase advances by fᴅ T cycles. The measurement loses whole cycles, so a shift beyond half a cycle can reverse the apparent direction. This ambiguity is called aliasing.",
 "fᴅ = 2 f₀ v cos θ / c",
 "At 36 cm/s and 60°, blood moves towards the probe at 18 cm/s, giving a shift of about +701 Hz. At 90°, the shift falls to zero. At 120°, blood moves away and the shift is about −701 Hz.",
 "Set the speed to 36 cm/s. Change the angle from 60° to 120°, pausing at 90°. What happens to the axial velocity arrow?"
 ]}
];
