/* =========================================================
   GLOSSAIRE — mots-clés des séances.

   Dans une page de séance, un mot-clé s'écrit :
        <span class="gl" data-t="rayon">rayon</span>
   (le texte affiché est libre : « rayons », « Rayon »…). Au clic (ordinateur) ou au toucher
   (téléphone, tablette) — jamais au survol —, une petite carte affiche la définition courte, avec un lien « En savoir plus »
   vers la page du glossaire (pages/glossaire/).

   Pour ajouter un mot : ajoute une entrée dans TERMES ci-dessous (court = la carte, long = la page glossaire),
   puis balise-le dans les séances. La page glossaire se remplit toute seule.
   Pour qu'une page de séance l'utilise : <script src="../../assets/glossaire.js"></script> en bas de page.
   ========================================================= */
(function () {
  var TERMES = [
    /* ---------- 6e · Numération entière et décimale ---------- */
    { id: "chiffre", nom: "chiffre", chap: "6e · Numération", court: "Un des 10 symboles pour écrire les nombres : 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.",
      long: ["Un nombre s'écrit avec un ou plusieurs chiffres. 4 725 est un nombre à 4 chiffres : 4, 7, 2 et 5.", "Ne pas confondre : un chiffre est une « lettre » des nombres, un nombre est un « mot »."] },
    { id: "rang", nom: "rang d'un chiffre", chap: "6e · Numération", court: "La place d'un chiffre dans l'écriture d'un nombre : unités, dizaines, centaines, dixièmes…",
      long: ["Dans 4 725,306, le chiffre 7 est au rang des centaines et le 3 au rang des dixièmes.", "Le même chiffre ne vaut pas pareil selon son rang : le 7 de 70 vaut 10 fois plus que le 7 de 7."] },
    { id: "partie-entiere", nom: "partie entière", chap: "6e · Numération", court: "La partie d'un nombre décimal qui est à gauche de la virgule.",
      long: ["Dans 12,57, la partie entière est 12."] },
    { id: "partie-decimale", nom: "partie décimale", chap: "6e · Numération", court: "La partie d'un nombre décimal qui est à droite de la virgule.",
      long: ["Dans 12,57, la partie décimale est 57 (cinquante-sept centièmes)."] },
    { id: "zero-inutile", nom: "zéro inutile", chap: "6e · Numération", court: "Un zéro qu'on peut enlever sans changer la valeur du nombre : 3,50 = 3,5 et 03,5 = 3,5.",
      long: ["Un zéro est inutile à la fin de la partie décimale ou au début de la partie entière.", "Attention : 3,05 n'est pas égal à 3,5. Ici le zéro est utile : il garde la place des dixièmes."] },
    { id: "ordre-croissant", nom: "ordre croissant", chap: "6e · Numération", court: "Ranger dans l'ordre croissant, c'est ranger du plus petit au plus grand, avec le signe < : 4,054 < 4,405 < 4,45.",
      long: ["« Croissant » vient de « croître » : grandir. Les nombres grandissent de gauche à droite."] },
    { id: "ordre-decroissant", nom: "ordre décroissant", chap: "6e · Numération", court: "Ranger dans l'ordre décroissant, c'est ranger du plus grand au plus petit, avec le signe > : 5 > 4,51 > 4,5.",
      long: ["« Décroissant » : les nombres diminuent de gauche à droite."] },
    { id: "intercaler", nom: "intercaler", chap: "6e · Numération", court: "Intercaler un nombre, c'est trouver un nombre compris entre deux autres : 4,55 est intercalé entre 4,5 et 4,6.",
      long: ["Astuce : on ajoute des zéros inutiles. 4,5 = 4,50 et 4,6 = 4,60, donc 4,51, 4,52… 4,59 sont entre les deux.", "Entre deux nombres décimaux différents, on peut toujours en intercaler un autre."] },
    { id: "million", nom: "million", chap: "6e · Numération", court: "Un million, c'est 1 000 000 : mille milliers.",
      long: ["1 000 000 s'écrit avec 6 zéros."] },
    { id: "milliard", nom: "milliard", chap: "6e · Numération", court: "Un milliard, c'est 1 000 000 000 : mille millions.",
      long: ["1 000 000 000 s'écrit avec 9 zéros."] },

    /* ---------- 6e · Points, droites et distances ---------- */
    { id: "droite", nom: "droite", chap: "6e · Points, droites, distances", court: "Ligne droite qui n'a ni début ni fin. On ne peut tracer qu'une partie de ce qui est une droite.",
      long: ["Par deux points différents, il passe une seule droite."] },
    { id: "demi-droite", nom: "demi-droite", chap: "6e · Points, droites, distances", court: "Partie d'une droite qui commence en un point (son origine) et continue sans fin d'un seul côté.",
      long: ["Un point d'une droite la coupe en deux demi-droites."] },
    { id: "segment", nom: "segment", chap: "6e · Points, droites, distances", court: "Partie d'une droite limitée par deux points, ses extrémités. On peut mesurer sa longueur.",
      long: ["Le segment [AB] a pour extrémités A et B. Sa longueur se note AB."] },
    { id: "alignes", nom: "points alignés", chap: "6e · Points, droites, distances", court: "Des points sont alignés s'ils sont sur une même droite.",
      long: ["Pour vérifier avec la règle : on trace une droite qui passe par deux des points, et on regarde si les autres sont dessus."] },
    { id: "distance", nom: "distance", chap: "6e · Points, droites, distances", court: "La distance entre deux points, c'est la longueur du segment qui les relie.",
      long: ["Elle se mesure avec une règle graduée. C'est le chemin le plus court entre les deux points."] },
    { id: "milieu", nom: "milieu d'un segment", chap: "6e · Points, droites, distances", court: "Le point du segment situé à égale distance de ses deux extrémités.",
      long: ["Si M est le milieu de [AB], alors AM = MB, et M est sur le segment [AB]."] },

    /* ---------- 6e · Vocabulaire des angles ---------- */
    { id: "cote-angle", nom: "côté d'un angle", chap: "6e · Vocabulaire des angles", court: "Chacune des deux demi-droites qui forment un angle. Elles partent toutes les deux du sommet.",
      long: ["L'angle de sommet O formé par [Ox) et [Oy) a pour côtés [Ox) et [Oy).", "La longueur des côtés ne change pas la taille de l'angle : ce sont des demi-droites, on peut les prolonger."] },
    { id: "angle-aigu", nom: "angle aigu", chap: "6e · Vocabulaire des angles", court: "Angle plus petit qu'un angle droit : il est moins ouvert que le coin de l'équerre.",
      long: ["Ex : les aiguilles d'une horloge à 1 h forment un angle aigu."] },
    { id: "angle-obtus", nom: "angle obtus", chap: "6e · Vocabulaire des angles", court: "Angle plus grand qu'un angle droit, mais plus petit qu'un angle plat.",
      long: ["Ex : les aiguilles d'une horloge à 4 h forment un angle obtus."] },
    { id: "angle-plat", nom: "angle plat", chap: "6e · Vocabulaire des angles", court: "Angle dont les deux côtés sont dans le prolongement l'un de l'autre : ils forment une droite.",
      long: ["Un angle plat vaut deux angles droits. Ex : les aiguilles d'une horloge à 6 h."] },

    /* ---------- 6e · Cercle et disque ---------- */
    { id: "cercle", nom: "cercle", chap: "6e · Cercle et disque", court: "Ensemble des points situés à la même distance du centre. C'est la ligne, pas l'intérieur.",
      long: ["Tous les points du cercle sont à la même distance du centre. Cette distance, c'est le rayon.", "Pour le tracer au compas : on pique la pointe en O et on règle l'écartement sur le rayon."], schema: "cercle" },
    { id: "centre", nom: "centre", chap: "6e · Cercle et disque", court: "Le point à égale distance de tous les points du cercle.",
      long: ["Le centre n'est pas sur le cercle : il est à l'intérieur. On le nomme souvent O."], schema: "centre" },
    { id: "rayon", nom: "rayon", chap: "6e · Cercle et disque", court: "Segment qui relie le centre à un point du cercle. Tous les rayons d'un cercle ont la même longueur.",
      long: ["Un cercle a une infinité de rayons, tous de même longueur.", "Le mot « rayon » désigne aussi cette longueur : un cercle de rayon 3 cm."], schema: "rayon" },
    { id: "diametre", nom: "diamètre", chap: "6e · Cercle et disque", court: "Segment qui passe par le centre et relie deux points du cercle. Il mesure deux fois le rayon.",
      long: ["Le diamètre est la plus longue corde du cercle.", "Diamètre = 2 × rayon. Et rayon = diamètre ÷ 2."], schema: "diametre" },
    { id: "corde", nom: "corde", chap: "6e · Cercle et disque", court: "Segment qui relie deux points du cercle.",
      long: ["Une corde ne passe pas forcément par le centre.", "Quand elle passe par le centre, c'est un diamètre."], schema: "corde" },
    { id: "arc", nom: "arc de cercle", chap: "6e · Cercle et disque", court: "Portion de cercle comprise entre deux points du cercle.",
      long: ["Deux points d'un cercle délimitent toujours deux arcs."], schema: "arc" },
    { id: "demi-cercle", nom: "demi-cercle", chap: "6e · Cercle et disque", court: "Arc égal à la moitié du cercle. Ses extrémités sont celles d'un diamètre.",
      long: ["Un diamètre coupe le cercle en deux demi-cercles de même longueur."], schema: "demi" },
    { id: "disque", nom: "disque", chap: "6e · Cercle et disque", court: "Surface à l'intérieur du cercle, cercle compris.",
      long: ["Ne pas confondre : le cercle est une ligne, le disque est une surface."], schema: "disque" },
    { id: "perimetre", nom: "périmètre", chap: "6e · Cercle et disque", court: "Longueur du tour d'une figure.",
      long: ["Pour un cercle, le périmètre est un peu plus de 3 fois son diamètre : P ≈ 3,14 × d."], schema: "cercle" },
    { id: "pi", nom: "π (pi)", chap: "6e · Cercle et disque", court: "Nombre un peu plus grand que 3 : le tour d'un cercle divisé par son diamètre. On prend 3,14.",
      long: ["Quel que soit le cercle, périmètre ÷ diamètre donne toujours π.", "3,14 est une valeur approchée de π (le nombre a une infinité de décimales)."], schema: "cercle" },

    /* ---------- 6e · Décimaux ---------- */
    { id: "nombre-decimal", nom: "nombre décimal", chap: "6e · Fractions décimales et décimaux", court: "Nombre qui s'écrit avec une partie entière, une virgule et quelques chiffres après la virgule.",
      long: ["Ex : 3,5 ; 0,07 ; 12,125. On peut aussi l'écrire comme une fraction sur 10, 100, 1 000…"] },

    /* ---------- 4e · Pourcentages ---------- */
    { id: "proportionnalite", nom: "proportionnalité", chap: "6e · Proportionnalité", court: "Deux grandeurs sont proportionnelles quand on passe des valeurs de l'une à celles de l'autre en multipliant toujours par le même nombre.",
      long: ["Ex : 3 baguettes coûtent 4,50 €, donc 6 baguettes coûtent 9 € : si on double l'une, on double l'autre.", "On range souvent les valeurs dans un tableau de proportionnalité."] },
    { id: "retour-unite", nom: "retour à l'unité", chap: "6e · Proportionnalité", court: "Dans une situation de proportionnalité, on cherche d'abord la valeur pour 1 (en divisant), puis on multiplie pour trouver la valeur demandée.",
      long: ["Ex : 5 kg coûtent 7 €. 1 kg coûte 7 ÷ 5 = 1,40 €, donc 13 kg coûtent 1,40 × 13 = 18,20 €.", "On dit aussi « passage à l'unité ». La valeur pour 1, c'est le coefficient de proportionnalité."] },
    { id: "coefficient", nom: "coefficient de proportionnalité", chap: "4e · Pourcentages", court: "Le nombre par lequel on multiplie une grandeur pour obtenir l'autre, dans un tableau de proportionnalité.",
      long: ["Ex : si 4 kg coûtent 10 €, le coefficient est 10 ÷ 4 = 2,5 (€ par kg)."] },
    { id: "produit-en-croix", nom: "produit en croix", chap: "4e · Pourcentages", court: "Méthode pour trouver la quatrième valeur d'un tableau de proportionnalité : on multiplie les deux nombres en diagonale, puis on divise par le troisième.",
      long: ["Ex : 4 kg → 10 € et 6 kg → ? € . On calcule 6 × 10 ÷ 4 = 15 €."] },
    { id: "linearite", nom: "linéarité", chap: "4e · Pourcentages", court: "Si on multiplie ou on additionne des valeurs d'une grandeur, les valeurs de l'autre sont multipliées ou additionnées de la même façon.",
      long: ["Ex : le prix de 5 objets + le prix de 3 objets = le prix de 8 objets."] },
    { id: "pourcentage", nom: "pourcentage", chap: "4e · Pourcentages", court: "Une fraction de dénominateur 100. t % de A, c'est t ÷ 100 × A.",
      long: ["Ex : 25 % de 80 = 25 ÷ 100 × 80 = 20.", "« 25 % » veut dire « 25 pour 100 »."] },
    { id: "coefficient-multiplicateur", nom: "coefficient multiplicateur", chap: "4e · Pourcentages", court: "Le nombre par lequel on multiplie une valeur pour l'augmenter ou la baisser de t % : 1 + t/100 pour une hausse, 1 − t/100 pour une baisse.",
      long: ["Ex : hausse de 5 % → 1,05. Baisse de 30 % → 0,70. Il est plus grand que 1 pour une hausse, plus petit que 1 pour une baisse.", "Pour deux évolutions successives, on multiplie les deux coefficients : 0,70 × 1,30 = 0,91, soit une baisse de 9 %."] },
    { id: "pourcentage-reciproque", nom: "pourcentage réciproque", chap: "4e · Pourcentages", court: "Le pourcentage à appliquer après une augmentation ou une baisse pour retrouver la valeur de départ.",
      long: ["Ce n'est pas le même pourcentage dans l'autre sens : après +50 %, il faut une baisse d'environ 33 % pour revenir au départ, pas de 50 %."] },

    /* ---------- 4e · Grandeurs quotients et produits ---------- */
    { id: "grandeur-composee", nom: "grandeur composée", chap: "4e · Grandeurs quotients et produits", court: "Grandeur obtenue en combinant deux autres grandeurs, par un quotient ou par un produit.",
      long: ["Quotient : vitesse = distance ÷ durée.", "Produit : énergie = puissance × durée."] },
    { id: "grandeur-quotient", nom: "grandeur quotient", chap: "4e · Grandeurs quotients et produits", court: "Grandeur obtenue en divisant deux grandeurs. Ex : la vitesse (distance ÷ durée) en km/h.",
      long: ["Son unité s'écrit avec une barre : km/h, L/min, g/cm³."] },
    { id: "grandeur-produit", nom: "grandeur produit", chap: "4e · Grandeurs quotients et produits", court: "Grandeur obtenue en multipliant deux grandeurs. Ex : l'énergie en kWh (puissance en kW × durée en h).",
      long: ["L'aire d'un rectangle est aussi un produit : longueur × largeur, en m²."] },
    { id: "vitesse", nom: "vitesse", chap: "4e · Grandeurs quotients et produits", court: "Distance parcourue par unité de temps : v = d ÷ t. Ex : 90 km en 1 h, c'est 90 km/h.",
      long: ["La vitesse moyenne, c'est la vitesse constante qui donnerait la même durée de trajet.", "À retenir aussi : d = v × t et t = d ÷ v."] },
    { id: "debit", nom: "débit", chap: "4e · Grandeurs quotients et produits", court: "Quantité de liquide qui s'écoule par unité de temps : volume ÷ durée. Ex : 30 L/min.",
      long: ["Un robinet qui débite 30 L/min remplit 60 L en 2 minutes."] },
    { id: "masse-volumique", nom: "masse volumique", chap: "4e · Grandeurs quotients et produits", court: "Masse d'une unité de volume d'une matière : masse ÷ volume. Ex : 1 g/cm³ pour l'eau.",
      long: ["Plus la masse volumique est grande, plus 1 cm³ de la matière est lourd."] },
    { id: "densite", nom: "densité", chap: "4e · Grandeurs quotients et produits", court: "Dans ce chapitre, c'est la masse d'une unité de volume : masse ÷ volume (comme la masse volumique). Plus elle est grande, plus la matière est « serrée ».",
      long: ["Une matière moins dense que l'eau flotte dessus ; une matière plus dense coule."] },
    { id: "allure", nom: "allure", chap: "4e · Grandeurs quotients et produits", court: "Durée mise pour parcourir 1 km (en min/km). Plus l'allure est petite, plus on va vite.",
      long: ["Ex : une allure de 5 min/km correspond à une vitesse de 12 km/h."] },
    { id: "kwh", nom: "kilowattheure (kWh)", chap: "4e · Grandeurs quotients et produits", court: "Unité d'énergie : celle consommée par un appareil de 1 kW qui fonctionne pendant 1 heure.",
      long: ["Ex : un appareil de 2 kW allumé 3 h consomme 6 kWh."] },

    /* ---------- 4e · Divisibilité et nombres premiers ---------- */
    { id: "multiple", nom: "multiple", chap: "4e · Divisibilité et nombres premiers", court: "Un multiple de 6 est un nombre de la table de 6 : 6, 12, 18… Ex : 18 = 6 × 3.",
      long: ["Un nombre a une infinité de multiples."] },
    { id: "diviseur", nom: "diviseur", chap: "4e · Divisibilité et nombres premiers", court: "a est un diviseur de b si la division de b par a tombe juste (reste 0). Ex : 4 est un diviseur de 12.",
      long: ["Les diviseurs de 12 : 1, 2, 3, 4, 6 et 12."] },
    { id: "divisible", nom: "divisible", chap: "4e · Divisibilité et nombres premiers", court: "12 est divisible par 4 si 12 ÷ 4 tombe juste. Cela veut dire que 4 est un diviseur de 12.",
      long: ["« 12 est divisible par 4 », « 4 est un diviseur de 12 » et « 12 est un multiple de 4 » disent la même chose."] },
    { id: "nombre-premier", nom: "nombre premier", chap: "4e · Divisibilité et nombres premiers", court: "Nombre entier qui a exactement deux diviseurs : 1 et lui-même. Ex : 2, 3, 5, 7, 11, 13.",
      long: ["1 n'est pas premier (il n'a qu'un seul diviseur). 2 est le seul nombre premier pair."] },
    { id: "crible", nom: "crible d'Ératosthène", chap: "4e · Divisibilité et nombres premiers", court: "Méthode pour trouver les nombres premiers : on barre les multiples de 2, de 3, de 5…, et ce qui reste est premier.",
      long: ["Elle porte le nom d'un savant grec qui vivait il y a plus de 2 000 ans."] },
    { id: "facteur-premier", nom: "facteur premier", chap: "4e · Divisibilité et nombres premiers", court: "Nombre premier qui apparaît dans la décomposition d'un nombre. Ex : 12 = 2 × 2 × 3, ses facteurs premiers sont 2 et 3.",
      long: ["Un facteur est un nombre que l'on multiplie."] },
    { id: "decomposition", nom: "décomposition en facteurs premiers", chap: "4e · Divisibilité et nombres premiers", court: "Écrire un nombre comme un produit de nombres premiers. Ex : 60 = 2² × 3 × 5.",
      long: ["Cette écriture est unique, à l'ordre des facteurs près."] },
    { id: "carre-parfait", nom: "carré parfait", chap: "4e · Divisibilité et nombres premiers", court: "Nombre entier qui est le carré d'un autre nombre entier. Ex : 36 = 6², 100 = 10², 225 = 15².",
      long: ["Dans sa décomposition en facteurs premiers, chaque nombre premier apparaît un nombre pair de fois."] },
    { id: "simplifier", nom: "simplifier une fraction", chap: "4e · Divisibilité et nombres premiers", court: "Diviser le numérateur et le dénominateur par un même nombre pour obtenir une fraction égale, plus simple.",
      long: ["Ex : 12/18 = 6/9 = 2/3 (on a divisé par 2, puis par 3)."] },
    { id: "irreductible", nom: "fraction irréductible", chap: "4e · Divisibilité et nombres premiers", court: "Fraction qu'on ne peut plus simplifier : numérateur et dénominateur n'ont aucun diviseur commun autre que 1. Ex : 15/28.",
      long: ["Pour l'obtenir, on simplifie tant qu'on peut."] },

    /* ---------- 4e · Théorème de Pythagore ---------- */
    { id: "angle-droit", nom: "angle droit", chap: "4e · Théorème de Pythagore", court: "Angle de 90°, comme le coin d'une feuille. On le code avec un petit carré sur la figure.",
      long: ["On le vérifie avec une équerre."] },
    { id: "triangle-rectangle", nom: "triangle rectangle", chap: "4e · Théorème de Pythagore", court: "Triangle qui a un angle droit.",
      long: ["Ex : ABC est rectangle en A signifie que l'angle en A est droit."] },
    { id: "theoreme-thales", nom: "théorème de Thalès", chap: "4e · Thalès", court: "Les points A, M, B et A, N, C sont alignés dans le même ordre. Si (MN) et (BC) sont parallèles, alors AM/AB = AN/AC = MN/BC.",
      long: ["En haut, les côtés du petit triangle AMN. En bas, les côtés du grand triangle ABC.", "Ex : si AM = 4, AB = 12 et AN = 6, on multiplie par 3 : AC = 18."] },
    { id: "hypotenuse", nom: "hypoténuse", chap: "4e · Théorème de Pythagore", court: "Dans un triangle rectangle, le côté opposé à l'angle droit. C'est toujours le plus long côté.",
      long: ["Si ABC est rectangle en A, l'hypoténuse est [BC]."] },
    { id: "pythagore", nom: "théorème de Pythagore", chap: "4e · Théorème de Pythagore", court: "Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.",
      long: ["Si ABC est rectangle en A : BC² = AB² + AC².", "Il permet de calculer un côté quand on connaît les deux autres."] },
    { id: "racine-carree", nom: "racine carrée", chap: "4e · Théorème de Pythagore", court: "La racine carrée de a, notée √a, est le nombre positif dont le carré est a. Ex : √25 = 5 car 5² = 25.",
      long: ["Ex : √49 = 7 et √2 ≈ 1,41."] },
    { id: "valeur-exacte", nom: "valeur exacte", chap: "4e · Théorème de Pythagore", court: "Écriture d'un nombre sans arrondi. Ex : √2 est la valeur exacte ; 1,41 est une valeur approchée.",
      long: ["On donne la valeur exacte quand on garde √ dans le résultat."] },
    { id: "valeur-approchee", nom: "valeur approchée", chap: "4e · Théorème de Pythagore", court: "Nombre proche de la valeur exacte, obtenu en arrondissant. Ex : √2 ≈ 1,41.",
      long: ["Au centième, √2 ≈ 1,41 ; au millième, √2 ≈ 1,414."] },

    /* ---------- 4e · Nombres relatifs ---------- */
    { id: "relatif", nom: "nombre relatif", chap: "4e · Nombres relatifs", court: "Nombre positif ou négatif. Ex : 7, −3 et −2,5 sont des nombres relatifs.",
      long: ["Un nombre négatif s'écrit avec le signe − devant : −3 est plus petit que 0.", "0 est à la fois positif et négatif."] },
    { id: "negatif", nom: "négatif", chap: "4e · Nombres relatifs", court: "Un nombre négatif est plus petit que 0 (ou égal à 0). Il s'écrit avec le signe −. Ex : −4.",
      long: ["Sur une droite graduée, les nombres négatifs sont à gauche de 0."] },
    { id: "oppose-nombre", nom: "opposé d'un nombre", chap: "4e · Nombres relatifs", court: "Deux nombres opposés ont la même distance à zéro mais des signes contraires. Ex : 5 et −5. Leur somme est nulle.",
      long: ["L'opposé de 5 est −5 ; l'opposé de −5 est 5.", "Soustraire un nombre, c'est ajouter son opposé : 3 − (−5) = 3 + 5."] },
    { id: "distance-zero", nom: "distance à zéro", chap: "4e · Nombres relatifs", court: "Le nombre sans son signe : la distance entre ce nombre et 0 sur la droite graduée. Ex : la distance à zéro de −7 est 7.",
      long: ["Deux nombres opposés ont la même distance à zéro."] },
    { id: "regle-signes", nom: "règle des signes", chap: "4e · Nombres relatifs", court: "Le signe d'un produit dépend du nombre de facteurs négatifs : pair, il est positif ; impair, il est négatif.",
      long: ["Avec deux facteurs : même signe, produit positif ; signes contraires, produit négatif.", "Ex : (−2) × (−5) × (−3) = −30, car il y a 3 facteurs négatifs.", "Elle vaut aussi pour les quotients, car diviser c'est défaire une multiplication : −12 ÷ (−3) = 4."] },
    { id: "ecriture-fractionnaire", nom: "écriture fractionnaire", chap: "4e · Nombres relatifs", court: "Écrire une division avec une barre : a/b veut dire a ÷ b. Ex : −12/4 = −12 ÷ 4 = −3.",
      long: ["Le signe − peut être en haut, en bas ou devant la barre : −12/4 = 12/(−4) = −(12/4).", "Le dénominateur n'est jamais 0 : diviser par 0 est impossible."] },
    { id: "priorites", nom: "priorités opératoires", chap: "4e · Nombres relatifs", court: "L'ordre des calculs : 1. parenthèses, 2. carrés, 3. × et ÷, 4. + et −. À priorité égale, de gauche à droite.",
      long: ["Exemple : 5 − 2 × (−3) = 5 − (−6) = 11. La multiplication passe avant la soustraction.", "La barre de fraction agit comme des parenthèses invisibles autour du haut et du bas."] },
    { id: "expression-litterale", nom: "expression littérale", chap: "4e · Nombres relatifs", court: "Un calcul qui contient une ou plusieurs lettres. Ex : 3x + 5. Entre un nombre et une lettre, il y a un × caché.",
      long: ["Pour calculer 3x + 5 quand x = −2, on remplace x par (−2), avec ses parenthèses : 3 × (−2) + 5 = −1.", "La même lettre a la même valeur partout dans l'expression : pour x = −3, x² − x = (−3)² − (−3) = 12."] },
    { id: "reduire", nom: "réduire", chap: "4e · Nombres relatifs", court: "Réduire une expression, c'est l'écrire plus courte sans changer sa valeur. Ex : 3x + 2x = 5x ; 3x × 2x = 6x².",
      long: ["On regroupe ce qui est de la même sorte : des x avec des x, des nombres avec des nombres.", "3 + x et 3x + 2x² ne se réduisent pas. Et x × x = x², pas 2x."] },
    { id: "developper", nom: "développer", chap: "4e · Expressions littérales", court: "Développer, c'est enlever la parenthèse : le facteur multiplie chaque terme. Ex : 3(x + 2) = 3x + 6.",
      long: ["Avec un signe − : 4(x − 2) = 4x − 8.", "Le facteur peut être une lettre : x(x + 3) = x² + 3x."] },
    { id: "factoriser", nom: "factoriser", chap: "4e · Expressions littérales", court: "Factoriser, c'est transformer une somme en produit, grâce à un facteur commun. Ex : 4x + 12 = 4(x + 3).",
      long: ["On cherche ce qui est commun à chaque terme : x² + 5x = x × x + x × 5 = x(x + 5).", "Pour vérifier, on développe. Piège : 5x + 5 = 5(x + 1), on n'oublie pas le 1."] },
    { id: "programme-calcul", nom: "programme de calcul", chap: "4e · Nombres relatifs", court: "Une suite d'étapes à appliquer à un nombre choisi. Ex : choisis un nombre, multiplie-le par −3, ajoute 4.",
      long: ["En appelant x le nombre choisi, on le traduit par une expression : −3x + 4.", "Des parenthèses gardent l'ordre des étapes : « ajoute 3, puis multiplie par −2 » donne (x + 3) × (−2)."] },
    /* ---------- 4e · Équations ---------- */
    { id: "equation", nom: "équation", chap: "4e · Équations", court: "Égalité avec un nombre inconnu, noté par une lettre. Ex : 5x + 3 = 38.",
      long: ["Elle a deux membres : un à gauche du signe =, un à droite."] },
    { id: "inconnue", nom: "inconnue", chap: "4e · Équations", court: "La lettre qui remplace le nombre qu'on cherche dans une équation.",
      long: ["On la note souvent x, mais une autre lettre convient aussi."] },
    { id: "solution-equation", nom: "solution d'une équation", chap: "4e · Équations", court: "Valeur de l'inconnue qui rend l'égalité vraie. Ex : 7 est la solution de 5x + 3 = 38, car 5 × 7 + 3 = 38.",
      long: ["Pour vérifier une solution, on remplace l'inconnue par ce nombre dans l'équation de départ."] },
    { id: "resoudre", nom: "résoudre une équation", chap: "4e · Équations", court: "Trouver toutes les solutions de l'équation.",
      long: ["On fait le même geste des deux côtés du signe =, jusqu'à obtenir x tout seul."] },
    { id: "operation-inverse", nom: "opération inverse", chap: "4e · Équations", court: "Opération qui en annule une autre : + et − sont inverses, × et ÷ aussi.",
      long: ["Ex : pour défaire « − 7 », on ajoute 7."] },
    { id: "parentheses", nom: "parenthèses", chap: "Tous niveaux · Calcul et nombres", court: "Dans un calcul, on effectue d'abord ce qui est entre parenthèses. Ex : (5 − 2) × (−3) = 3 × (−3) = −9.",
      long: ["Les parenthèses changent l'ordre des calculs : 5 − 2 × (−3) = 11, mais (5 − 2) × (−3) = −9.", "Avec un carré : (−3)² = 9, mais −3² = −9."] },
    { id: "nul", nom: "nul", chap: "Tous niveaux · Calcul et nombres", court: "Égal à 0. Un produit est nul dès qu'un de ses facteurs est nul.",
      long: ["Ex : (−8) × 0 × (−9) = 0, quels que soient les signes des autres facteurs."] },

    /* ---------- Vocabulaire commun à tous les niveaux ---------- */
    { id: "somme", nom: "somme", chap: "Tous niveaux · Calcul et nombres", court: "Résultat d'une addition. Ex : la somme de 3 et 5 est 8.",
      long: ["Pour calculer une somme, on additionne."] },
    { id: "difference", nom: "différence", chap: "Tous niveaux · Calcul et nombres", court: "Résultat d'une soustraction. Ex : la différence de 8 et 5 est 3.",
      long: ["Elle dit aussi de combien deux nombres diffèrent."] },
    { id: "produit", nom: "produit", chap: "Tous niveaux · Calcul et nombres", court: "Résultat d'une multiplication. Ex : le produit de 3 et 5 est 15.",
      long: ["Les nombres que l'on multiplie s'appellent des facteurs."] },
    { id: "facteur", nom: "facteur", chap: "Tous niveaux · Calcul et nombres", court: "Chacun des nombres que l'on multiplie. Ex : dans 4 × (−3), les facteurs sont 4 et −3.",
      long: ["Le résultat de la multiplication s'appelle le produit.", "On peut changer l'ordre des facteurs : 4 × (−3) = (−3) × 4."] },
    { id: "distributivite", nom: "distributivité", chap: "Tous niveaux · Calcul et nombres", court: "Multiplier une somme, c'est multiplier chacun de ses termes : k × (a + b) = k × a + k × b.",
      long: ["Ex : 7 × (100 − 2) = 7 × 100 − 7 × 2 = 700 − 14 = 686.", "Elle permet de calculer de tête et de démontrer la règle des signes."] },
    { id: "quotient", nom: "quotient", chap: "Tous niveaux · Calcul et nombres", court: "Résultat d'une division. Ex : le quotient de 12 par 4 est 3.",
      long: ["On l'écrit aussi comme une fraction : 12 ÷ 4 = 12/4."] },
    { id: "addition", nom: "addition", chap: "Tous niveaux · Calcul et nombres", court: "Opération qui réunit deux quantités. Son résultat est la somme.",
      long: ["Ex : 3 + 5 = 8."] },
    { id: "soustraction", nom: "soustraction", chap: "Tous niveaux · Calcul et nombres", court: "Opération qui enlève une quantité à une autre, ou qui cherche l'écart entre deux nombres. Son résultat est la différence.",
      long: ["Ex : 8 − 5 = 3."] },
    { id: "multiplication", nom: "multiplication", chap: "Tous niveaux · Calcul et nombres", court: "Opération qui répète une addition : 3 × 5 = 5 + 5 + 5. Son résultat est le produit.",
      long: ["Multiplier par 10, c'est décaler les chiffres d'un rang vers la gauche."] },
    { id: "division", nom: "division", chap: "Tous niveaux · Calcul et nombres", court: "Opération qui partage une quantité en parts égales, ou qui cherche combien de fois un nombre est contenu dans un autre. Son résultat est le quotient.",
      long: ["Ex : 12 ÷ 4 = 3."] },
    { id: "double", nom: "double", chap: "Tous niveaux · Calcul et nombres", court: "Le double d'un nombre, c'est ce nombre multiplié par 2.",
      long: ["Ex : le double de 7 est 14. Le diamètre est le double du rayon."] },
    { id: "moitie", nom: "moitié", chap: "Tous niveaux · Calcul et nombres", court: "La moitié d'un nombre, c'est ce nombre divisé par 2.",
      long: ["Ex : la moitié de 18 est 9."] },
    { id: "tiers", nom: "tiers", chap: "Tous niveaux · Calcul et nombres", court: "Le tiers d'un nombre, c'est ce nombre divisé par 3.",
      long: ["Ex : le tiers de 18 est 6."] },
    { id: "quart", nom: "quart", chap: "Tous niveaux · Calcul et nombres", court: "Le quart d'un nombre, c'est ce nombre divisé par 4. C'est la moitié de la moitié.",
      long: ["Ex : le quart de 20 est 5."] },
    { id: "entier", nom: "nombre entier", chap: "Tous niveaux · Calcul et nombres", court: "Nombre sans virgule, comme 7, 120 ou 0.",
      long: ["En 4e, on connaît aussi les entiers négatifs : −3, −10…"] },
    { id: "pair", nom: "nombre pair", chap: "Tous niveaux · Calcul et nombres", court: "Nombre entier multiple de 2. Il se termine par 0, 2, 4, 6 ou 8.",
      long: ["Ex : 14 et 250 sont pairs."] },
    { id: "impair", nom: "nombre impair", chap: "Tous niveaux · Calcul et nombres", court: "Nombre entier qui n'est pas pair. Il se termine par 1, 3, 5, 7 ou 9.",
      long: ["Ex : 17 et 245 sont impairs."] },
    { id: "positif", nom: "positif", chap: "Tous niveaux · Calcul et nombres", court: "Un nombre positif est plus grand que 0 (ou égal à 0).",
      long: ["Ex : 5 ; 0,2 et 100 sont positifs. −3 est négatif."] },
    { id: "fraction", nom: "fraction", chap: "Tous niveaux · Calcul et nombres", court: "Écriture a/b : l'unité est partagée en b parts égales et on en prend a.",
      long: ["Ex : 3/4 veut dire 3 parts sur 4 parts égales.", "Une fraction est aussi un quotient : 3/4 = 3 ÷ 4 = 0,75."] },
    { id: "numerateur", nom: "numérateur", chap: "Tous niveaux · Calcul et nombres", court: "Le nombre du haut d'une fraction : combien de parts on prend.",
      long: ["Dans 3/4, le numérateur est 3."] },
    { id: "denominateur", nom: "dénominateur", chap: "Tous niveaux · Calcul et nombres", court: "Le nombre du bas d'une fraction : en combien de parts égales l'unité est partagée.",
      long: ["Dans 3/4, le dénominateur est 4. Il ne peut jamais être 0."] },
    { id: "unite", nom: "unité", chap: "Tous niveaux · Calcul et nombres", court: "Dans un nombre : le rang des « un », juste avant la virgule. Pour une mesure : ce qu'on a compté ou mesuré (cm, kg, €, h…).",
      long: ["Dans 47,5, le chiffre 7 est le chiffre des unités.", "Un résultat de mesure s'écrit toujours avec son unité."] },
    { id: "dizaine", nom: "dizaine", chap: "Tous niveaux · Calcul et nombres", court: "10 unités. Dans 47, le chiffre 4 est le chiffre des dizaines : 4 dizaines = 40.",
      long: ["Il y a 10 dizaines dans une centaine."] },
    { id: "centaine", nom: "centaine", chap: "Tous niveaux · Calcul et nombres", court: "100 unités. Dans 358, le chiffre 3 est le chiffre des centaines : 3 centaines = 300.",
      long: ["Il y a 10 centaines dans un millier."] },
    { id: "millier", nom: "millier", chap: "Tous niveaux · Calcul et nombres", court: "1 000 unités, soit 10 centaines. Dans 4 725, il y a 4 milliers.",
      long: ["Mille milliers font un million."] },
    { id: "dixieme", nom: "dixième", chap: "Tous niveaux · Calcul et nombres", court: "La dixième partie de 1 : 0,1 = 1/10.",
      long: ["Dans 3,52, le chiffre 5 est au rang des dixièmes."] },
    { id: "centieme", nom: "centième", chap: "Tous niveaux · Calcul et nombres", court: "La centième partie de 1 : 0,01 = 1/100.",
      long: ["Dans 3,52, le chiffre 2 est au rang des centièmes. Arrondir « au centième », c'est garder 2 chiffres après la virgule."] },
    { id: "millieme", nom: "millième", chap: "Tous niveaux · Calcul et nombres", court: "La millième partie de 1 : 0,001 = 1/1 000.",
      long: ["Dans 3,524, le chiffre 4 est au rang des millièmes."] },
    { id: "classe-nombre", nom: "classe d'un nombre", chap: "Tous niveaux · Calcul et nombres", court: "Groupe de trois chiffres dans un grand nombre : unités, milliers, millions, milliards.",
      long: ["Pour lire 3 040 007, on lit « 3 millions » puis « 40 mille » puis « 7 »."] },
    { id: "arrondi", nom: "arrondi", chap: "Tous niveaux · Calcul et nombres", court: "Remplacer un nombre par un nombre proche, plus simple. Ex : 3,14159 arrondi au centième donne 3,14.",
      long: ["Si le chiffre suivant est 0, 1, 2, 3 ou 4, on garde ; si c'est 5, 6, 7, 8 ou 9, on augmente de 1."] },
    { id: "encadrer", nom: "encadrer", chap: "Tous niveaux · Calcul et nombres", court: "Encadrer un nombre, c'est trouver deux nombres entre lesquels il se trouve. Ex : 6 < √41 < 7.",
      long: ["On peut encadrer à l'unité, au dixième, au centième…"] },
    { id: "carre", nom: "carré", chap: "Tous niveaux · Calcul et nombres", court: "Le carré d'un nombre a est a × a, noté a². Ex : 5² = 25. Un carré est aussi une figure à 4 côtés égaux et 4 angles droits.",
      long: ["L'aire d'un carré de côté c est c × c = c²."] },
    { id: "puissance", nom: "puissance", chap: "Tous niveaux · Calcul et nombres", court: "a³ = a × a × a. Le petit nombre en haut s'appelle l'exposant : il dit combien de fois on multiplie a par lui-même.",
      long: ["Ex : 2⁴ = 2 × 2 × 2 × 2 = 16."] },
    { id: "exposant", nom: "exposant", chap: "Tous niveaux · Calcul et nombres", court: "Le petit nombre écrit en haut à droite : il dit combien de fois on multiplie le nombre par lui-même.",
      long: ["Dans 3⁴, l'exposant est 4."] },
    { id: "consecutifs", nom: "consécutifs", chap: "Tous niveaux · Calcul et nombres", court: "Qui se suivent, sans trou. Ex : 7, 8 et 9 sont trois entiers consécutifs.",
      long: [] },
    { id: "inferieur", nom: "inférieur", chap: "Tous niveaux · Calcul et nombres", court: "A est inférieur à B si A est plus petit que B. On écrit A < B.",
      long: ["Ex : 3,5 < 4."] },
    { id: "superieur", nom: "supérieur", chap: "Tous niveaux · Calcul et nombres", court: "A est supérieur à B si A est plus grand que B. On écrit A > B.",
      long: ["Ex : 4 > 3,5."] },
    { id: "maximum", nom: "maximum", chap: "Tous niveaux · Calcul et nombres", court: "La plus grande valeur possible.",
      long: ["Le contraire est le minimum."] },
    { id: "moyenne", nom: "moyenne", chap: "Tous niveaux · Calcul et nombres", court: "On additionne toutes les valeurs, puis on divise par leur nombre. Ex : moyenne de 8, 10 et 12 : 30 ÷ 3 = 10.",
      long: [] },
    { id: "tableau-proportionnalite", nom: "tableau de proportionnalité", chap: "Tous niveaux · Calcul et nombres", court: "Tableau où la deuxième ligne s'obtient en multipliant la première par un même nombre (le coefficient).",
      long: ["Ex : 2 → 5 et 4 → 10 : on multiplie par 2,5."] },
    { id: "critere-div", nom: "critères de divisibilité", chap: "Tous niveaux · Calcul et nombres", court: "Règles pour savoir si un nombre est divisible par 2, 3, 5, 9 ou 10, sans faire la division.",
      long: ["Par 2 : il finit par 0, 2, 4, 6 ou 8. Par 5 : il finit par 0 ou 5. Par 10 : il finit par 0.", "Par 3 (ou 9) : la somme de ses chiffres est dans la table de 3 (ou 9)."] },
    { id: "diviseur-commun", nom: "diviseur commun", chap: "Tous niveaux · Calcul et nombres", court: "Nombre qui est diviseur de deux nombres à la fois. Ex : 6 est un diviseur commun de 12 et 18.",
      long: [] },
    { id: "augmentation", nom: "augmentation", chap: "Tous niveaux · Calcul et nombres", court: "Quand une quantité devient plus grande. Une augmentation de t % ajoute t % de la valeur de départ.",
      long: ["Ex : 80 € augmenté de 25 % → 80 + 20 = 100 €."] },
    { id: "diminution", nom: "diminution", chap: "Tous niveaux · Calcul et nombres", court: "Quand une quantité devient plus petite. Une baisse de t % enlève t % de la valeur de départ.",
      long: ["Ex : 80 € baissé de 25 % → 80 − 20 = 60 €."] },
    { id: "reduction", nom: "réduction", chap: "Tous niveaux · Calcul et nombres", court: "Baisse de prix. Ex : une réduction de 20 % sur 50 € fait économiser 10 €.",
      long: [] },
    { id: "taux", nom: "taux", chap: "Tous niveaux · Calcul et nombres", court: "Nombre qui exprime une évolution ou une part, souvent en pourcentage. Ex : un taux d'augmentation de 20 %.",
      long: [] },
    { id: "evolution", nom: "évolution", chap: "Tous niveaux · Calcul et nombres", court: "Changement d'une quantité entre un début et une fin, en hausse ou en baisse.",
      long: ["On la mesure en valeur (+5 €) ou en pourcentage (+20 %)."] },
    { id: "point", nom: "point", chap: "Tous niveaux · Géométrie", court: "Position précise dans le plan, marquée par une croix et nommée par une lettre majuscule : A, B, O…",
      long: [] },
    { id: "angle", nom: "angle", chap: "Tous niveaux · Géométrie", court: "Figure formée par deux demi-droites de même origine. On le mesure en degrés (°).",
      long: ["Un angle droit mesure 90°."] },
    { id: "triangle", nom: "triangle", chap: "Tous niveaux · Géométrie", court: "Polygone à 3 côtés et 3 sommets.",
      long: ["La somme des trois angles d'un triangle fait 180°."] },
    { id: "isocele", nom: "triangle isocèle", chap: "Tous niveaux · Géométrie", court: "Triangle qui a deux côtés de même longueur.",
      long: ["Dans le triangle isocèle ABC de sommet principal A, on a AB = AC.", "Le segment qui part de A et tombe à angle droit sur [BC] coupe la base [BC] en son milieu."] },
    { id: "losange", nom: "losange", chap: "Tous niveaux · Géométrie", court: "Quadrilatère qui a ses quatre côtés de même longueur. Ses diagonales se coupent en leur milieu, à angle droit.",
      long: ["Un losange est un parallélogramme particulier.", "Ses deux diagonales sont perpendiculaires et ont le même milieu : elles le coupent en quatre triangles rectangles."] },
    { id: "trapeze", nom: "trapèze", chap: "Tous niveaux · Géométrie", court: "Quadrilatère qui a deux côtés parallèles, appelés les bases.",
      long: ["Un trapèze rectangle a deux angles droits : le côté perpendiculaire aux deux bases est aussi sa hauteur."] },
    { id: "pave-droit", nom: "pavé droit", chap: "Tous niveaux · Géométrie", court: "Solide à 6 faces rectangles : une boîte. Il a 3 dimensions : longueur, largeur, hauteur.",
      long: ["Les 12 arêtes se rangent en 3 groupes de 4 arêtes de même longueur.", "Un pavé droit a 4 diagonales qui relient deux sommets opposés : elles ont toutes la même longueur."] },
    { id: "rectangle", nom: "rectangle", chap: "Tous niveaux · Géométrie", court: "Quadrilatère qui a 4 angles droits. Ses côtés opposés ont la même longueur.",
      long: ["Aire = longueur × largeur. Périmètre = 2 × (longueur + largeur)."] },
    { id: "polygone", nom: "polygone", chap: "Tous niveaux · Géométrie", court: "Figure fermée dont tous les côtés sont des segments.",
      long: ["Ex : triangle (3 côtés), carré (4), hexagone (6)."] },
    { id: "diagonale", nom: "diagonale", chap: "Tous niveaux · Géométrie", court: "Segment qui relie deux sommets non voisins d'un polygone.",
      long: [] },
    { id: "sommet", nom: "sommet", chap: "Tous niveaux · Géométrie", court: "Un « coin » d'une figure : le point où deux côtés se rencontrent.",
      long: ["Un triangle a 3 sommets."] },
    { id: "cote", nom: "côté", chap: "Tous niveaux · Géométrie", court: "Un des segments qui bordent un polygone. Dans un triangle rectangle : l'hypoténuse et les deux côtés de l'angle droit.",
      long: [] },
    { id: "figure", nom: "figure", chap: "Tous niveaux · Géométrie", court: "Dessin de points, droites, segments, cercles… obtenu avec les instruments de géométrie.",
      long: [] },
    { id: "aire", nom: "aire", chap: "Tous niveaux · Géométrie", court: "Mesure de la surface d'une figure, en cm², m²…",
      long: ["Rectangle : longueur × largeur. Carré : côté × côté. Disque : π × rayon × rayon."] },
    { id: "volume", nom: "volume", chap: "Tous niveaux · Géométrie", court: "Mesure de la place que prend un objet dans l'espace, en cm³, m³ ou en litres.",
      long: ["1 L = 1 dm³ = 1 000 cm³."] },
    { id: "longueur", nom: "longueur", chap: "Tous niveaux · Géométrie", court: "Mesure d'une distance ou d'un segment, en cm, m, km… C'est aussi la grande dimension d'un rectangle.",
      long: [] },
    { id: "largeur", nom: "largeur", chap: "Tous niveaux · Géométrie", court: "La petite dimension d'un rectangle.",
      long: [] },
    { id: "extremite", nom: "extrémité", chap: "Tous niveaux · Géométrie", court: "Les extrémités d'un segment sont ses deux bouts : les points de départ et d'arrivée.",
      long: ["Le segment [AB] a pour extrémités A et B."] },
    { id: "oppose", nom: "opposé", chap: "Tous niveaux · Géométrie", court: "Le côté opposé à un angle est celui qui est en face de lui, sans le toucher.",
      long: ["Dans un triangle rectangle, l'hypoténuse est opposée à l'angle droit."] },
    { id: "graduee", nom: "graduée", chap: "Tous niveaux · Géométrie", court: "Une droite graduée est partagée en parts égales par des traits régulièrement espacés, avec des nombres écrits.",
      long: ["Chaque graduation correspond à un nombre."] },
    { id: "coordonnees", nom: "coordonnées", chap: "Tous niveaux · Géométrie", court: "Nombres qui donnent la position d'un point dans un repère : on lit d'abord l'abscisse (horizontal), puis l'ordonnée (vertical).",
      long: ["Ex : A(3 ; 2)."] },
    { id: "echelle", nom: "échelle", chap: "Tous niveaux · Géométrie", court: "Rapport entre une longueur dessinée et la longueur réelle. Ex : à l'échelle 1/100, 1 cm sur le dessin représente 100 cm dans la réalité.",
      long: [] },
    { id: "compas", nom: "compas", chap: "Tous niveaux · Géométrie", court: "Instrument qui sert à tracer des cercles et à reporter des longueurs.",
      long: ["On pique la pointe sur le centre et on règle l'écartement sur le rayon."] },
    { id: "equerre", nom: "équerre", chap: "Tous niveaux · Géométrie", court: "Instrument en forme de triangle rectangle : il sert à tracer ou à vérifier un angle droit.",
      long: [] },
    { id: "appartient", nom: "appartenir", chap: "Tous niveaux · Géométrie", court: "Un point appartient à une droite (ou à un cercle) s'il est sur cette droite (ou sur ce cercle).",
      long: ["On dit « A appartient à (d) »."] },
    { id: "notation", nom: "notation", chap: "Tous niveaux · Géométrie", court: "Manière d'écrire en mathématiques : [AB] pour un segment, (d) pour une droite, AB pour une longueur.",
      long: [] },
    { id: "demi-disque", nom: "demi-disque", chap: "Tous niveaux · Géométrie", court: "Moitié d'un disque : il est limité par un demi-cercle et son diamètre.",
      long: [] },
    { id: "quart-de-cercle", nom: "quart de cercle", chap: "Tous niveaux · Géométrie", court: "Arc égal au quart du cercle. Il correspond à un angle droit au centre.",
      long: [] },
    { id: "quart-de-disque", nom: "quart de disque", chap: "Tous niveaux · Géométrie", court: "Quart d'un disque : il est limité par un quart de cercle et deux rayons.",
      long: [] },
    { id: "ensemble", nom: "ensemble", chap: "Tous niveaux · Géométrie", court: "Collection d'objets mathématiques. Ex : le cercle est l'ensemble des points situés à la même distance du centre.",
      long: [] },
    { id: "propriete", nom: "propriété", chap: "Tous niveaux · Raisonnement", court: "Phrase mathématique vraie qu'on peut utiliser pour calculer ou pour prouver.",
      long: [] },
    { id: "theoreme", nom: "théorème", chap: "Tous niveaux · Raisonnement", court: "Propriété mathématique qui a été démontrée (prouvée).",
      long: ["Ex : le théorème de Pythagore."] },
    { id: "demonstration", nom: "démonstration", chap: "Tous niveaux · Raisonnement", court: "Raisonnement qui prouve, étape par étape, qu'une affirmation est vraie.",
      long: [] },
    { id: "reciproque", nom: "réciproque", chap: "Tous niveaux · Raisonnement", court: "La réciproque de « si A alors B » est « si B alors A ». Elle n'est pas toujours vraie.",
      long: ["Ex : « si un nombre est multiple de 4, alors il est pair » est vrai ; sa réciproque est fausse (6 est pair, pas multiple de 4)."] },
    { id: "contraposee", nom: "contraposée", chap: "Tous niveaux · Raisonnement", court: "La contraposée de « si A alors B » est « si non B alors non A ». Elle est toujours vraie quand la phrase de départ l'est.",
      long: ["Ex : « s'il pleut, la cour est mouillée » devient « si la cour n'est pas mouillée, il ne pleut pas »."] },
    { id: "egalite", nom: "égalité", chap: "Tous niveaux · Raisonnement", court: "Écriture avec un signe = : les deux membres ont la même valeur.",
      long: ["Ex : BC² = AB² + AC²."] },
    { id: "formule", nom: "formule", chap: "Tous niveaux · Raisonnement", court: "Écriture avec des lettres qui donne le calcul à faire. Ex : P ≈ 3,14 × d.",
      long: [] },
    { id: "affirmation", nom: "affirmation", chap: "Tous niveaux · Raisonnement", court: "Phrase qui dit que quelque chose est vrai. On doit la justifier, ou la réfuter avec un contre-exemple.",
      long: [] },
    { id: "conjecture", nom: "conjecture", chap: "Tous niveaux · Raisonnement", court: "Une affirmation qui semble vraie d'après des exemples, mais qui n'est pas encore prouvée.",
      long: ["Une conjecture devient une propriété quand on la démontre.", "Ex : avec la table de −3 prolongée, on conjecture que le produit de deux nombres négatifs est positif."] },
    { id: "contre-exemple", nom: "contre-exemple", chap: "Tous niveaux · Raisonnement", court: "Un exemple qui montre qu'une affirmation est fausse. Un seul contre-exemple suffit.",
      long: ["Ex : « tout nombre premier est impair » est faux : 2 est premier et pair."] },
    { id: "definition", nom: "définition", chap: "Tous niveaux · Raisonnement", court: "Phrase qui dit précisément ce que veut dire un mot de mathématiques.",
      long: [] },
    { id: "grandeur", nom: "grandeur", chap: "Tous niveaux · Mesures et grandeurs", court: "Ce qu'on peut mesurer ou compter : une longueur, une durée, une masse, un prix, un nombre d'objets…",
      long: ["Une grandeur s'écrit avec une unité."] },
    { id: "duree", nom: "durée", chap: "Tous niveaux · Mesures et grandeurs", court: "Temps écoulé entre un début et une fin.",
      long: ["Elle se mesure en heures, minutes, secondes."] },
    { id: "masse", nom: "masse", chap: "Tous niveaux · Mesures et grandeurs", court: "Mesure de la quantité de matière d'un objet, en g ou en kg. Dans la vie courante, on dit « poids ».",
      long: [] },
    { id: "energie", nom: "énergie", chap: "Tous niveaux · Mesures et grandeurs", court: "Ce qu'un appareil consomme pendant une durée : énergie = puissance × durée, en kWh.",
      long: [] },
    { id: "puissance-elec", nom: "puissance électrique", chap: "Tous niveaux · Mesures et grandeurs", court: "Ce que consomme un appareil à chaque instant, en watts (W) ou en kilowatts (kW). 1 kW = 1 000 W.",
      long: ["Plus la puissance est grande, plus l'appareil consomme vite."] },
    { id: "conversion", nom: "conversion", chap: "Tous niveaux · Mesures et grandeurs", court: "Écrire une mesure dans une autre unité. Ex : 2 h = 120 min ; 1,5 L = 1 500 mL.",
      long: [] }
  ];
  window.GLOSSAIRE = { termes: TERMES };

  function trouver(id) {
    for (var i = 0; i < TERMES.length; i++) if (TERMES[i].id === id) return TERMES[i];
    return null;
  }

  /* adresse de la page glossaire, déduite de l'adresse de ce script */
  var base = "";
  try {
    var cs = document.currentScript;
    if (cs && cs.src) base = cs.src.replace(/assets\/glossaire\.js(\?.*)?$/, "pages/glossaire/index.html");
  } catch (e) {}

  var gls = document.querySelectorAll(".gl[data-t]");
  /* page qui ajoute ses mots plus tard (ex. page « Exercices ») : <body data-gl-dynamique> puis GLOSSAIRE.lier(bloc) */
  var dyn = document.body && document.body.hasAttribute("data-gl-dynamique");
  if (!gls.length && !dyn) return;

  var css =
    ".gl{cursor:pointer;border-radius:3px}" +
    ".gl-aide{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 16px 14px;padding:6px 10px;box-sizing:border-box;" +
    "background:#fff;color:var(--muted,#56608a);border:1px solid var(--line,#c3d1ec);border-radius:8px;" +
    "font:400 13px/1.4 var(--f-text,system-ui,-apple-system,'Segoe UI',sans-serif)}" +
    ".gl-aide a{color:var(--ink,#1b2a5e);font-weight:600}" +
    ".gl-aide button{margin-left:auto;font:600 13px var(--f-text,system-ui,sans-serif);color:var(--ink,#1b2a5e);background:none;" +
    "border:1px solid var(--line,#c3d1ec);border-radius:6px;padding:4px 12px;min-height:30px;cursor:pointer}" +
    ".gl.gl-on{background:var(--fill-2,#fff4b8)}" +
    ".gl-carte{position:absolute;z-index:2147482000;width:min(290px,calc(100vw - 24px));box-sizing:border-box;" +
    "background:#fff;color:var(--ink,#1b2a5e);border:2px solid var(--ink,#1b2a5e);border-radius:8px;" +
    "padding:10px 12px;font:400 15px/1.45 var(--f-text,system-ui,-apple-system,'Segoe UI',sans-serif);text-align:left}" +
    ".gl-carte b{display:block;font-weight:600;margin-bottom:2px}" +
    ".gl-carte a{display:inline-block;margin-top:8px;font:600 14px var(--f-text,system-ui,sans-serif);" +
    "color:#fff;background:var(--ink,#1b2a5e);border-radius:6px;padding:7px 12px;text-decoration:none;min-height:34px;box-sizing:border-box}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* petite phrase d'aide, une seule fois : elle disparaît pour de bon quand l'élève la ferme */
  try {
    var deja = false;
    try { deja = !!localStorage.getItem("mathsLorenzini.glAide"); } catch (e) {}
    if (!deja) {
      var aide = document.createElement("div");
      aide.className = "gl-aide";
      var txt = document.createElement("span");
      txt.textContent = "Touche un mot de maths pour voir sa définition. ";
      aide.appendChild(txt);
      if (base) {
        var lien = document.createElement("a");
        lien.href = base;
        lien.textContent = "Tous les mots";
        aide.appendChild(lien);
      }
      var ok = document.createElement("button");
      ok.type = "button";
      ok.textContent = "OK";
      ok.setAttribute("aria-label", "Fermer l'aide");
      ok.addEventListener("click", function () {
        try { localStorage.setItem("mathsLorenzini.glAide", "1"); } catch (e) {}
        aide.remove();
      });
      aide.appendChild(ok);
      document.body.insertBefore(aide, document.body.firstChild);
    }
  } catch (e) {}

  var carte = document.createElement("div");
  carte.className = "gl-carte";
  carte.setAttribute("role", "dialog");
  carte.hidden = true;
  document.body.appendChild(carte);
  var actif = null;

  function fermer() {
    carte.hidden = true;
    if (actif) actif.classList.remove("gl-on");
    actif = null;
  }

  function ouvrir(el) {
    var t = trouver(el.getAttribute("data-t"));
    if (!t) return;
    if (actif) actif.classList.remove("gl-on");
    actif = el;
    el.classList.add("gl-on");
    carte.innerHTML = "";
    var b = document.createElement("b");
    b.textContent = t.nom;
    var p = document.createElement("span");
    p.textContent = t.court;
    carte.appendChild(b);
    carte.appendChild(p);
    if (base) {
      carte.appendChild(document.createElement("br"));
      var a = document.createElement("a");
      a.href = base + "#" + t.id;
      a.textContent = "En savoir plus";
      carte.appendChild(a);
    }
    carte.hidden = false;
    var r = el.getBoundingClientRect();
    var sx = window.pageXOffset, sy = window.pageYOffset;
    var w = carte.offsetWidth, h = carte.offsetHeight;
    var gauche = r.left + sx;
    var maxG = sx + document.documentElement.clientWidth - w - 12;
    if (gauche > maxG) gauche = maxG;
    if (gauche < sx + 12) gauche = sx + 12;
    var haut = r.bottom + sy + 6;
    if (r.bottom + h + 12 > window.innerHeight && r.top - h - 6 > 0) haut = r.top + sy - h - 6;
    carte.style.left = gauche + "px";
    carte.style.top = haut + "px";
  }

  function lier(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll(".gl[data-t]"), function (el) {
      if (el.getAttribute("data-gl-lie")) return;
      el.setAttribute("data-gl-lie", "1");
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      el.addEventListener("click", function () {
        if (actif === el && !carte.hidden) fermer(); else ouvrir(el);
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ouvrir(el); }
      });
    });
  }
  lier(document);
  window.GLOSSAIRE.lier = lier;
  window.GLOSSAIRE.fermer = fermer;

  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest(".gl, .gl-carte")) return;
    fermer();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fermer(); });
})();
