'use strict';
// Page numbers refer to the fourth edition of Du signal au pixel.
// Each entry belongs to a level in the interactive guide.
const plates={
 radiographie:{
  4:[[6,'De la transmission à l’atténuation','From transmission to attenuation',
   'À gauche, chaque centimètre de tissu retire une fraction des photons restants. À droite, on trace −ln T. Chaque centimètre ajoute désormais la même quantité, et la pente de la droite donne le coefficient μ.',
   'On the left, each centimetre of tissue removes a fraction of the remaining photons. Plotting −ln T on the right makes each centimetre add the same amount. The slope gives the coefficient μ.']],
  5:[[8,'La diffusion Compton','Compton scattering',
   'Un photon de 80 keV dévié de 90° repart avec 69,2 keV. L’électron emporte les 10,8 keV restants sous forme d’énergie cinétique. Si le photon dévié atteint la plaque, on risque de l’attribuer au mauvais trajet.',
   'An 80 keV photon scattered through 90° retains 69.2 keV. The electron carries away the other 10.8 keV as kinetic energy. A scattered photon reaching the detector may be assigned to the wrong path.']]
 },
 scanner:{
  1:[[12,'Deux objets, deux vues identiques','Two objects, two identical views',
   'Pour chaque ligne et chaque colonne, on compte un disque dans les deux cas. En suivant la diagonale orange, on en compte deux à gauche et aucun à droite.',
   'Every row and column contains one disc in both arrangements. The orange diagonal crosses two discs on the left and none on the right.']],
  2:[[10,'Un même détecteur sous trois angles','One detector at three angles',
   'Le rayon orange garde le même décalage s par rapport au centre O. Quand l’ensemble tourne, la direction de l’axe s change et le rayon traverse une autre partie de la coupe.',
   'The orange ray stays at the same offset s from the centre O. As the scanner rotates, the s axis turns with it and the ray crosses a different part of the slice.']],
  3:[[11,'Une mesure, trois représentations','One measurement, three views',
   'À 0°, les trois points orange représentent la même mesure. À gauche, on lit la transmission T. Au centre, on trace p = −ln T. À droite, la luminosité de la case indique la valeur de p.',
   'At 0°, the three orange dots represent the same measurement. The left graph shows the transmission T. The middle graph plots p = −ln T. The brightness of the cell on the right encodes p.'],
   [1,'Le sinogramme sur un tour complet','A full rotation in the sinogram',
   'Pourquoi la simulation s’arrête-t-elle à 180° ? Suivons les points orange. À 0°, on repère un rayon à s = +2 cm. À 180°, un rayon parcourt le même trajet en sens inverse, à s = −2 cm. Si l’objet reste immobile et les rayons parallèles, la partie droite du sinogramme reproduit donc la partie gauche en inversant le haut et le bas.',
   'Why does the simulation stop at 180°? Compare the orange dots. At 0°, the ray passes 2 cm to the right of centre. At 180°, the detector at s = −2 cm measures the same path in reverse. For parallel rays and a stationary object, the columns from 180° to 360° repeat the first half with the rows flipped vertically.']],
  4:[[14,'Les corrections autour des bords','Corrections near edges',
   'Là où le profil varie brusquement, le filtre rampe fait apparaître des pics et des creux. Une fois les vues superposées, les valeurs négatives en violet réduisent le halo autour des contours.',
   'Where the profile changes sharply, the ramp filter creates peaks and dips. When the views are added together, the negative values in violet reduce the halo around edges.'],
   [13,'Le halo et les stries','Blur and streaks',
   'Comparons les trois reconstructions à l’objet de droite. Le filtre réduit le halo de la somme brute. Avec seulement douze vues filtrées, on distingue encore les directions des rayons.',
   'Compare the three reconstructions with the object on the right. Filtering reduces the blur of the raw sum. With only twelve filtered views, the ray directions are still visible.']],
  5:[[17,'Pourquoi le filtre amplifie les hautes fréquences','Why higher frequencies carry more weight',
   'À pas angulaire constant, les rayons du plan de Fourier s’écartent à mesure qu’on s’éloigne du centre. Le gain de la rampe croît avec cette distance. À −3 et +3 cycles/cm, il prend la même valeur.',
   'For a fixed angular step, the lines in the Fourier plane spread out with distance from the centre. The ramp gain grows with this distance and has the same value at −3 and +3 cycles/cm.']]
 },
 irm:{
  2:[[20,'La bascule de l’aimantation','Tipping the magnetisation',
   'Dans le repère qui tourne avec le champ radio, on suit la flèche M de 0° à 90°. À la fin de cette impulsion, toute l’aimantation est dans le plan transversal.',
   'In the frame rotating with the radiofrequency field, the arrow M tips from 0° to 90°. By the end of this pulse, the entire magnetisation lies in the transverse plane.']],
  4:[[23,'Le centre et la périphérie de l’espace k','The centre and edges of k-space',
   'En gardant seulement le carré central de l’espace k, on retrouve les grandes formes de l’objet. Si on enlève ce carré et qu’on conserve le reste, les contours dominent.',
   'Keeping only the central square of k-space recovers the broad shapes of the object. Removing that square and keeping the rest emphasises edges.']],
  5:[[25,'Quand les signaux de l’eau et de la graisse s’annulent','When water and fat signals cancel',
   'À 3 T, deux contributions de même amplitude, en phase au départ, s’opposent après environ 1,12 ms. On retrouve un maximum vers 2,24 ms dans ce modèle sans relaxation.',
   'At 3 T, two equal signals that start in phase point in opposite directions after about 1.12 ms. Their sum peaks again around 2.24 ms in this model without relaxation.'],
   [26,'Deux temps de relaxation','Two relaxation times',
   'À gauche, on suit le retour de l’aimantation longitudinale vers l’équilibre. À droite, on suit la perte d’aimantation transversale. Pour un même tissu, ces deux évolutions se produisent en même temps, à des rythmes différents.',
   'The left graph shows the recovery of longitudinal magnetisation. The right shows the decay of transverse magnetisation. Both occur simultaneously in the same tissue, at different rates.']]
 },
 echographie:{
  2:[[31,'Ce qui se passe à la frontière de deux tissus','At the boundary between two tissues',
   'La pression réfléchie vaut ici un tiers de la pression incidente. Comme l’énergie réfléchie dépend du carré de ce rapport, un neuvième de l’énergie revient vers la sonde. À droite, le signe négatif traduit le sens de la vitesse des particules pour l’onde réfléchie.',
   'The reflected pressure is one third of the incident pressure. Squaring this ratio gives the reflected energy fraction, one ninth. On the right, the minus sign indicates the direction of particle velocity for the reflected wave.']],
  3:[[29,'Un écho, plusieurs instants d’arrivée','One echo, several arrival times',
   'Pour une cible à 30 mm, on reçoit l’écho au centre après 39,0 µs. À 15 mm du centre, le trajet de retour est oblique et l’écho arrive environ 2,3 µs plus tard.',
   'For a target 30 mm deep, the echo reaches the centre after 39.0 µs. At a receiver 15 mm from the centre, the oblique return path adds about 2.3 µs.']],
  4:[[28,'Aligner les échos avant de les additionner','Aligning echoes before summation',
   'Ici, chaque colonne correspond à un récepteur. Dans la simulation, les axes sont inversés et chaque récepteur occupe une ligne. En corrigeant les retards, on aligne les crêtes du même écho. Elles se renforcent alors quand on les additionne.',
   'Here each column represents one receiver. The simulation swaps the axes and places each receiver on a separate row. Correcting the delays aligns the peaks of the same echo so they reinforce one another when summed.']],
  5:[[64,'Quand deux fréquences deviennent indiscernables','When two frequencies look identical',
   'On mesure le signal 20 fois par seconde. Entre deux mesures, l’onde de 23 Hz effectue exactement un cycle de plus que celle de 3 Hz. Les deux courbes passent donc par les mêmes points noirs. En Doppler aussi, un cycle entier de décalage entre deux impulsions passe inaperçu.',
   'We sample the signal 20 times a second. Between samples the 23 Hz wave completes exactly one more cycle than the 3 Hz wave. Both curves therefore pass through the same black dots. Doppler phase measurements also miss any extra whole cycle between pulses.']]
 },
 temp:{
  1:[[33,'Le rôle du collimateur','How the collimator works',
   'Le photon qui suit le canal atteint le détecteur. L’autre heurte une cloison de plomb. En ne gardant qu’un petit éventail de directions, on peut relier chaque détection à une zone du corps.',
   'One photon travels down a channel to the detector. The other strikes a lead wall. Accepting a narrow range of directions helps link each detection to a region of the body.']],
  2:[[34,'L’effet de la distance','The effect of distance',
   'Quand on éloigne une source ponctuelle de la caméra, sa tache s’élargit. Pour comparer les largeurs, on ramène les deux pics à la même hauteur. La simulation simplifie cet effet en gardant la résolution constante avec la profondeur.',
   'Moving a point source away from the camera broadens its spot. Both peaks are scaled to the same height to compare widths. The simulation simplifies this effect by keeping resolution constant with depth.']],
  5:[[35,'Deux sources de même activité, deux comptages','Equal activity, different counts',
   'Dans ce milieu uniforme, 61 % des photons dirigés vers la caméra traversent 5 cm sans interaction, contre 22 % pour 15 cm. Pour estimer l’activité, on peut intégrer cette atténuation au calcul. La simulation présentée ici la néglige.',
   'In this uniform medium, 61% of photons travelling towards the camera cross 5 cm without interacting, compared with 22% over 15 cm. Activity estimates can account for attenuation. The current simulation omits it.']]
 },
 tep:{
  2:[[37,'Deux coïncidences, un point commun','Two coincidences, one intersection',
   'Avec la paire A–B, on situe l’événement quelque part sur une droite. Si une seconde annihilation se produit au même endroit et donne la paire C–D, les deux droites se croisent en ce point dans ce modèle idéal.',
   'The A–B pair places the event somewhere along a line. If another annihilation at the same location produces the C–D pair, the two lines cross at that point in this ideal model.']],
  4:[[39,'Du décalage temporel à la position','From timing to position',
   'Plaçons le point P à 15 mm du milieu, vers B. Le trajet vers A s’allonge de 15 mm et celui vers B raccourcit de 15 mm. On obtient 30 mm d’écart, soit environ 100 ps entre les arrivées.',
   'Place P 15 mm from the midpoint towards B. The path to A lengthens by 15 mm and the path to B shortens by 15 mm. The 30 mm path difference corresponds to about 100 ps between arrivals.']]
 },
 oct:{
  2:[[45,'Addition de deux champs lumineux','Adding two light fields',
   'Additionnons les deux premières courbes à chaque instant. À gauche, les crêtes coïncident et l’amplitude double. À droite, les deux ondes de même amplitude sont décalées d’une demi-période et leur somme s’annule.',
   'Add the top two curves at each instant. On the left the peaks coincide and the amplitude doubles. On the right the two equal waves are half a cycle apart and cancel.']],
  3:[[46,'De l’interféromètre aux franges','From the interferometer to fringes',
   'L’écart entre deux maxima consécutifs donne la période des franges, Δk = 0,05 rad/µm. On en déduit que les trajets optiques aller-retour vers le tissu et vers le miroir diffèrent de 2π/Δk, soit environ 126 µm.',
   'The spacing between adjacent peaks gives the fringe period, Δk = 0.05 rad/µm. The round-trip optical paths to the tissue and to the mirror therefore differ by 2π/Δk, about 126 µm.']],
  4:[[47,'Deux interfaces dans un même signal','Two interfaces in one signal',
   'Dans cet autre exemple, deux oscillations se superposent à gauche. En les séparant par la transformée de Fourier, on retrouve deux pics à environ 62 et 151 µm de profondeur optique.',
   'In this second example, two oscillations overlap on the left. The Fourier transform separates them into peaks at optical depths of about 62 and 151 µm.']]
 },
 microscopie:{
  2:[[49,'Deux points séparés de 0,44 µm','Two points 0.44 µm apart',
   'Les pointillés indiquent la contribution de chaque point. Avec une ouverture numérique de 0,45, leur somme forme un seul sommet. Avec une ouverture de 1,1, on distingue deux maxima séparés par un creux.',
   'The dashed curves show each point’s contribution. At a numerical aperture of 0.45, their sum has one peak. At 1.1, two peaks appear with a dip between them.']],
  5:[[52,'De l’ouverture à la tache de diffraction','From aperture to diffraction spot',
   'En augmentant l’ouverture numérique, on réduit la largeur de la tache centrale. Le premier zéro de chaque courbe donne le rayon utilisé dans le critère de Rayleigh.',
   'Collecting light over a wider cone narrows the central spot. The first zero on either side of each peak gives the radius used in the Rayleigh criterion.']]
 }
};
