/* =========================================================
   CATALOGUE DU SITE — le seul fichier à modifier pour ajouter du contenu.

   Pour ajouter une page :
   1. Dépose son dossier dans  pages/<nom-du-dossier>/index.html
   2. Ajoute une ligne dans le bon chapitre ci-dessous :
        { id: "nom-du-dossier", type: "jeu", titre: "…", resume: "…", ajout: "2026-10-12" }

   Types possibles :
     "lecon"   → Leçon
     "exos"    → Exercices corrigés en classe (séances, cahier d'exercices)
     "classe"  → Activité projetée en classe
     "jeu"     → Mini-jeu
     "plus"    → Exercices supplémentaires corrigés (pour s'entraîner encore)

   CHAPITRE PAS ENCORE FAIT EN CLASSE : ajoute  prive: true  dans le chapitre. Les élèves voient une carte
   « Réservé » avec un champ mot de passe, et rien d'autre (le contenu n'est ni listé ni cherchable).
   Le mot de passe se règle plus bas (CODE). Pour ouvrir un chapitre à tous, supprime « prive: true ».
   Ce n'est pas une sécurité forte : quelqu'un qui connaît l'adresse d'une page peut l'ouvrir.

   ÉVALUATION RÉSERVÉE : ne jamais déposer le PDF ici (le dépôt est public, son historique garde tout). Le ranger dans le Google Drive
   de M. Lorenzini, dossier « Évaluations réservées », et mettre son lien Drive à la place du PDF, avec « prive: true ».
   Pour l'ouvrir à tous (« publie l'éval ») : déposer le PDF dans evaluations/, remettre son chemin ici et ôter « prive: true ».

   Un chapitre avec  bientot: true  s'affiche grisé « Bientôt en ligne ».
   Un niveau sans chapitre (ex. 3e) : mets  bientot: true  sur le niveau ; il affiche « Bientôt » et une page vide propre.
   Escape games : voir la liste  escapes  tout en bas du catalogue (bloc « Escape games » de l'accueil).

   Dans un chapitre avec séances, la leçon et les mini-jeux sont affichés en onglets tout en haut ;
   chaque séance ne montre que ses exercices corrigés (types "exos" et "classe") puis son bilan.

   Pour décrire les séances d'un chapitre (affiché au-dessus des ressources), ajoute
   dans le chapitre une liste  seances  :
        seances: [
          { titre: "…", duree: "50 min",
            contenu: ["ce qu'on fait, étape par étape", "…"],
            ressources: ["id-d-une-ressource-du-chapitre"],
            retenir: ["les 3 règles à apprendre (**gras** possible)"],
            exemple: "un exemple calculé, en une ligne",
            savoir: "ce que l'élève doit savoir faire (complète « Je sais… »)" }
        ]

   Leçon commune d'un niveau (ex. 6e, leçon faite par une collègue et hébergée ailleurs) :
   dans le niveau, ajoute  leconCommune: { titre, texte, lien, qr }  → un onglet « Leçon » (bouton + QR code)
   apparaît dans la classe, à côté de Chapitres / Ascension / Évaluations.
   Tests d'ascension (onglet « Ascension » d'une classe) :
   un chapitre a son test dès qu'il a un bloc dans assets/questions.js (ASC.inscrire("<id du chapitre>", …)).
   Le test d'un chapitre est cumulatif : il reprend aussi les questions des chapitres précédents du même niveau.
   Rien à ajouter ici. Les réglages (gain par test, plafond de la semaine, date du sommet, seuil de
   réussite) sont tout en haut de assets/ascension.js. Les mini-jeux ne font pas monter la montgolfière.
   Soutien (onglet « Soutien » d'une classe, affiché seulement si la liste n'est pas vide) :
   1. Dépose la séance dans  pages/<nom-du-dossier>/index.html  (elle charge ../../assets/barre.js comme les autres pages).
   2. Dans le niveau (à côté de « chapitres »), ajoute une ligne à la liste  soutien  :
        soutien: [
          { id: "soutien-1-tresor", etiquette: "Chapitres 1 à 4", titre: "Séance 1 — …", resume: "…", ajout: "2026-11-04" }
        ]
      Une séance n'apparaît qu'une fois ajoutée ici : ajoute-la quand tu la fais en classe.
   Projet de l'année (onglet « Projet » d'une classe, affiché seulement si la liste n'est pas vide) :
   1. Dépose chaque séance dans  pages/<nom-du-dossier>/index.html  (elle charge ../../assets/barre.js) et sa feuille dans fiches/<niveau>/.
   2. Dans le niveau, ajoute une liste  projets  ; une séance pas encore prête garde  bientot: true  (sans id) :
        projets: [
          { titre: "…", etiquette: "Projet de l'année · AP", resume: "…",
            seances: [
              { id: "4e-projet-arbre-s1", titre: "…", notion: "…", resume: "…", duree: "50 min", fiche: "fiches/4e/….pdf", ajout: "2026-11-25" },
              { titre: "…", notion: "…", bientot: true }
            ],
            blocs: [ { titre: "…", items: ["…", "…"] } ] }      ← encadrés sous le tableau (facultatif)
        ]
   Page « Exercices » d'une classe (tous les chapitres, ceintures blanche → noire) :
   dans le niveau, ajoute  exercices: "4e-exercices"  → la carte « Mon avatar », sous le chapitre en cours.
   Les exercices d'un chapitre sont dans  assets/exercices/<id du chapitre>.js  (mode d'emploi dans assets/exercices.js)
   et le chapitre est listé dans la page (pages/4e-exercices/index.html, liste CHAPITRES).
   Ajoute aussi  exos: true  au chapitre ici : le bouton « Exercices : gagne des points » apparaît sur sa page.
   Un chapitre réservé (prive: true) n'apparaît pas dans la page tant que le mot de passe n'a pas été saisi.
   Évaluations (onglet « Évaluations » d'une classe) :
   1. Dépose les PDF dans  evaluations/<niveau>/  (ex. evaluations/4e/4e-ch1-A.pdf, 4e-ch1-A-corrige.pdf).
   2. Dans le niveau (à côté de « chapitres »), ajoute une liste  evaluations  :
        evaluations: [
          { chapitre: "4e-ch1", etiquette: "Chapitres 1 et 2", titre: "Évaluation — …", resume: "…", ajout: "2026-10-14",
            versions: [
              { nom: "A", sujet: "evaluations/4e/4e-ch1-A.pdf", corrige: "evaluations/4e/4e-ch1-A-corrige.pdf" },
              { nom: "B", sujet: "evaluations/4e/4e-ch1-B.pdf", corrige: "evaluations/4e/4e-ch1-B-corrige.pdf" }
            ] }
        ]
      « chapitre », « etiquette » (texte au-dessus du titre, par défaut « Chapitre N »), « resume » et « ajout » sont facultatifs.
      Un fichier peut contenir A et B : mets alors une seule version, nom: "A et B". Avec nom: "", le mot « Version » n'est pas affiché.
      Un niveau sans liste affiche « Les évaluations arrivent bientôt ».
   ========================================================= */
window.SITE = {
  titre: "Les maths de M. Lorenzini",
  sousTitre: "Leçons, exercices corrigés et mini-jeux, au même endroit.",
  niveaux: [
    {
      id: "6e", nom: "6e", couleur: "vert",
      accroche: "Fractions, nombres décimaux, géométrie",
      projets: [
        { titre: "La course aux nombres", etiquette: "Projet des 6e", prefixe: "", photos: "can",
          resume: "Toutes les classes de 6e du collège fabriquent des courses aux nombres pour les autres classes : 30 questions, 9 minutes, tout de tête.",
          seances: [
            { id: "6e-projet-can-s1", titre: "Devenir concepteurs", duree: "50 min", ajout: "2026-12-06",
              resume: "Faire une vraie course, trouver ce qui fait une bonne question, puis fabriquer la course de l'équipe.",
              notion: "Calcul mental · les 5 règles d'or", fiche: "fiches/6e/6e-projet-can-s1-fiche-equipe.pdf" }
          ],
          blocs: [
            { titre: "Les 5 règles d'or", items: [
              "**De tête** : on répond en moins de 20 secondes",
              "**Une seule** réponse juste",
              "Une consigne **courte et claire**",
              "Une notion **vue en 6e**",
              "Une réponse **vérifiée** par un autre" ] }
          ] }
      ],
      leconCommune: {
        titre: "Le cahier de leçons de 6e",
        texte: "La leçon est commune à toutes les classes de 6e. Pour mettre ton cahier à jour, ouvre le lien ou scanne le QR code. Il est inutile de se connecter !",
        lien: "https://www.pearltrees.com/private/id107692875?access=47ecdee83de.66b434b.dac4513f64c7f6901573f8ed973fad40",
        qr: "assets/qr-lecon-6e.png"
      },
      soutien: [
        { id: "soutien-1-tresor", etiquette: "Chapitres 1 à 4", titre: "Séance 1 — Le trésor des 4 îles",
          resume: "Les bases des chapitres 1 à 4, en jouant : réussis chaque île pour gagner un morceau de la carte au trésor.", ajout: "2026-11-04" },
        { id: "soutien-2-enquete", etiquette: "Fractions, cercle, décimaux", titre: "Séance 2 — Mission Agence Pi-6",
          resume: "Mène l'enquête : lis des fractions, repère un point par rapport à un cercle, compare des nombres décimaux et trouve qui a volé le diamant.", ajout: "2026-11-18" },
        { id: "soutien-3-labo", etiquette: "Nombres décimaux", titre: "Séance 3 — Le labo du Pr Virgule",
          resume: "Aide le Pr Virgule à fabriquer sa potion : lis des nombres à virgule, utilise la loupe, dose au millième près et range des fioles pour faire réapparaître Milli le chat.", ajout: "2026-11-25" },
        { id: "soutien-4-pizzeria", etiquette: "Fractions et nombres décimaux", titre: "Séance 4 — La pizzeria du Chef Gino",
          resume: "Sers les 4 tables de la pizzeria : coupe des pizzas en parts égales, lis des fractions, compose des prix avec des pièces, passe des fractions aux nombres à virgule et compare des prix.", ajout: "2026-12-02" },
        { id: "soutien-5-portugal", etiquette: "Nombres décimaux et droite graduée", titre: "Séance 5 — Voyage au Portugal",
          resume: "Traverse le Portugal de Porto à Lagos : colorie des azulejos, ouvre un cadenas au millième près, place le tram 28 sur une droite graduée et départage un concours de saut.", ajout: "2026-12-02" }
      ],
      evaluations: [
        { etiquette: "Chapitres 1 et 2", titre: "Évaluation — Numération & Géométrie",
          resume: "Rang des chiffres, nombres décimaux, vocabulaire et notations, distances. 50 min, sur 20.", ajout: "2026-10-14",
          versions: [ { nom: "", sujet: "evaluations/6e/6e-ch1-2-sujet.pdf", corrige: "evaluations/6e/6e-ch1-2-corrige.pdf" } ] }
        ,{ chapitre: "6e-ch4", etiquette: "Chapitre 4 · Petit test", titre: "Petit test — Les fleurs des décimaux",
          resume: "Compléter les pétales : écriture décimale, en mots, fraction décimale, nombre mixte, somme de fractions.", ajout: "2026-10-14",
          versions: [ { nom: "A et B", sujet: "evaluations/6e/6e-fleurs-decimaux-sujets-A-et-B.pdf", corrige: "evaluations/6e/6e-fleurs-decimaux-corrige-A-et-B.pdf" } ] }
        ,{ chapitre: "6e-ch5", etiquette: "Chapitre 5 · Petit test", titre: "Petit test — Le tour d'un cercle",
          resume: "Deux périmètres de cercle, l'un avec le rayon, l'autre avec le diamètre. Touche π, arrondi au centième. 8 min, sur 4.", ajout: "2026-11-10",
          versions: [ { nom: "A et B", sujet: "evaluations/6e/6e-ch5-petit-test-cercle-sujets-A-et-B.pdf", corrige: "evaluations/6e/6e-ch5-petit-test-cercle-corrige-A-et-B.pdf" } ] }
        ,{ chapitre: "6e-ch8", etiquette: "Chapitre 8 · Petit test", titre: "Petit test — Vocabulaire des angles", prive: true,
          resume: "Nommer quatre angles sur une figure, tracer en couleur des angles donnés par leur nom, tracer un angle aigu, un droit et un obtus à partir d'une même demi-droite, puis classer cinq angles (équerre, puis famille). Des points sont accessibles sans le vocabulaire des familles. 15 min, avec équerre et crayons de couleur, sur 8 (note sur 20 = note × 2,5 : un clin d'œil à la proportionnalité).", ajout: "2026-12-01",
          versions: [ { nom: "A et B", sujet: "https://drive.google.com/file/d/14hoGtxPbeWw46siuaqpOvQxb6wrcMrsB/view", corrige: "https://drive.google.com/file/d/1VLplYvt_64LlgPqS3DH8cvLWA424Ffc6/view" } ] }
        ,{ chapitre: "6e-ch7", etiquette: "Chapitre 7 · Petit test", titre: "Petit test — Proportionnalité", prive: true,
          resume: "Proportionnel ou pas ?, le nombre magique, les flèches et le retour à l'unité : un exercice par compétence. 10 min, sans calculatrice, sur 4.", ajout: "2026-11-30",
          versions: [ { nom: "A et B", sujet: "https://drive.google.com/file/d/19_8Cx8d281xlTT6_jgv7ssa9_fCYNR9R/view", corrige: "https://drive.google.com/file/d/1_TZnFCcdUuT9xLs79xuPiCAipqVdFPgz/view" } ] }
        ,{ etiquette: "Chapitres 5 et 6", titre: "Évaluation — Cercle et disque & Quotients",
          resume: "Recto sans calculatrice (quotients), verso avec calculatrice (division, cercle, périmètres). 50 min, sur 20.", ajout: "2026-11-30",
          versions: [ { nom: "", sujet: "evaluations/6e/6e-ch5-6-sujet.pdf", corrige: "evaluations/6e/6e-ch5-6-corrige.pdf" } ] }
      ],
      chapitres: [
        {
          id: "6e-ch1", num: 1, titre: "Numération entière et décimale",
          resume: "Lire les grands nombres, rang des chiffres, « chiffre des » et « nombre de », zéros inutiles.",
          seances: [
            {
              titre: "Lire et écrire les grands nombres", duree: "50 min",
              contenu: [
                "Automatisme, puis on apprend à couper un grand nombre en classes de trois chiffres (unités, milliers, millions, milliards) pour le lire et l'écrire en chiffres et en lettres.",
                "On compare et on range des nombres entiers."
              ],
              ressources: ["6e-ch1-s1"],
              retenir: [
                "On lit un grand nombre par **groupes de trois chiffres**, en partant de la droite : milliards, millions, milliers, unités.",
                "Un groupe qui n'est pas dit s'écrit **000**, et un groupe incomplet se complète par des zéros à gauche.",
                "Pour comparer, on compte d'abord les chiffres : le nombre qui en a le plus est le plus grand."
              ],
              exemple: "47 305 210 se lit « quarante-sept millions trois cent cinq mille deux cent dix ».",
              savoir: "lire et écrire un grand nombre entier, et comparer deux nombres entiers."
            },
            {
              titre: "Le rang des chiffres : « chiffre des » et « nombre de »", duree: "50 min",
              contenu: [
                "On place des nombres dans le tableau de numération (partie entière et partie décimale) et on nomme les rangs : unités, dizaines, centaines… dixièmes, centièmes, millièmes.",
                "On apprend à ne pas confondre « le chiffre des centaines » et « le nombre de centaines », puis on donne la valeur d'un chiffre."
              ],
              ressources: ["6e-ch1-s2", "6e-ch1-entrainement"],
              retenir: [
                "Le **chiffre des centaines** est un seul chiffre, celui qui est écrit au rang des centaines.",
                "Le **nombre de centaines** compte toutes les centaines du nombre : on garde tous les chiffres jusqu'à ce rang.",
                "La **valeur** d'un chiffre dépend de son rang : dans 3 408,46, le premier 4 vaut 400 et le second vaut 0,4."
              ],
              exemple: "Dans 4 725,306 : chiffre des centaines = 7 ; nombre de centaines = 47 ; nombre de centièmes = 472 530.",
              savoir: "donner le chiffre des… et le nombre de… d'un nombre décimal, et la valeur d'un chiffre."
            },
            {
              titre: "Les nombres décimaux : zéros inutiles et décompositions", duree: "50 min",
              contenu: [
                "On repère les zéros inutiles (à gauche de la partie entière, à droite de la partie décimale) et on les supprime sans changer la valeur du nombre.",
                "On décompose un nombre décimal selon la valeur de ses chiffres, et on retrouve l'écriture décimale à partir d'une décomposition."
              ],
              ressources: ["6e-ch1-s3"],
              retenir: [
                "Un zéro est **inutile** si on peut le supprimer sans changer le rang des autres chiffres.",
                "Un zéro placé **entre deux chiffres** est toujours utile : 3,05 ≠ 3,5.",
                "On peut décomposer : 36,25 = 3 × 10 + 6 × 1 + 2 × 0,1 + 5 × 0,01."
              ],
              exemple: "00 209,700 = 209,7 ; mais 209,07 ≠ 209,7.",
              savoir: "supprimer les zéros inutiles et décomposer un nombre décimal."
            }
          ],
          ressources: [
            { id: "6e-ch1-lecon", type: "lecon", titre: "Leçon — Numération entière et décimale", resume: "Un tableau de numération, la lecture des nombres et « chiffre des / nombre de » à tester avec tes propres nombres.", ajout: "2026-10-14" },
            { id: "6e-ch1-s1", type: "exos", titre: "Séance 1 — Lire et écrire les grands nombres", resume: "Classes, lettres et chiffres, rangement de nombres.", ajout: "2026-10-14" },
            { id: "6e-ch1-s2", type: "exos", titre: "Séance 2 — Le rang des chiffres", resume: "« Chiffre des » ou « nombre de » ? Valeur d'un chiffre.", ajout: "2026-10-14" },
            { id: "6e-ch1-s3", type: "exos", titre: "Séance 3 — Zéros inutiles et décompositions", resume: "Supprimer les zéros inutiles, décomposer un décimal.", ajout: "2026-10-14" },
            { id: "6e-ch1-entrainement", type: "jeu", titre: "Entraînement — Numération", resume: "Des séries de 8 questions, avec de nouveaux nombres à chaque fois.", ajout: "2026-10-14" }
          ]
        },
        {
          id: "6e-ch2", num: 2, titre: "Points, droites et distances",
          resume: "Vocabulaire, notations, distance entre deux points et milieu d'un segment.",
          seances: [
            {
              titre: "Le vocabulaire de la géométrie", duree: "≈ 45 min",
              contenu: [
                "On cherche dans la salle des objets qui ressemblent à un point, une droite ou un segment.",
                "On découvre le vocabulaire et les notations avec des cartes à retourner.",
                "On joue au Mémory pour associer chaque notation à sa définition."
              ],
              ressources: ["points-droites-distances", "6e-ch2-cahier-exercices"],
              retenir: [
                "Un **point** se note A ; une **droite** (AB) ; un **segment** [AB] ; une **demi-droite** [AB).",
                "A ∈ (d) se lit « A appartient à (d) » ; C ∉ (d) se lit « C n'appartient pas à (d) ». Des points d'une même droite sont **alignés**.",
                "**[AB]** est le segment (un objet) ; **AB** est sa longueur (un nombre, sans crochets)."
              ],
              exemple: "[EF] est un segment. S'il mesure 3 cm, on écrit EF = 3 cm.",
              savoir: "nommer et noter un point, une droite, un segment et une demi-droite, et dire si un point appartient à une droite."
            },
            {
              titre: "Reporter des longueurs et trouver la distance", duree: "≈ 42 min",
              contenu: [
                "On reporte une longueur au compas pour construire deux segments de même longueur, puis on les code avec le même nombre de petits traits.",
                "Vrai ou faux éclair : chaque équipe vote sans parler.",
                "Au tableau : trois trajets différents entre A et B. Lequel est le plus court ?"
              ],
              ressources: ["points-droites-distances", "6e-ch2-cahier-exercices"],
              retenir: [
                "La **distance AB** est la longueur du plus court chemin de A à B : c'est la longueur du segment [AB].",
                "Si C ∉ [AB], alors **AC + CB > AB**. Si D ∈ [AB], alors **AD + DB = AB**.",
                "Deux segments codés avec les mêmes petits traits ont la même longueur : on les reporte au compas."
              ],
              exemple: "AD = 2,5 cm et DB = 3,5 cm : AD + DB = 6 cm = AB, donc D ∈ [AB].",
              savoir: "reporter une longueur au compas et utiliser AD + DB = AB pour savoir si un point est sur un segment."
            },
            {
              titre: "Réinvestir et faire le point", duree: "≈ 46 min",
              contenu: [
                "Chasse au trésor par équipes : 8 questions sur le vocabulaire, les notations et les distances.",
                "Entraînement dans le manuel, page 91.",
                "Ticket de sortie : on répond seul, sans aide, puis on vérifie."
              ],
              ressources: ["points-droites-distances", "6e-ch2-cahier-exercices"],
              retenir: [
                "Codage : **mêmes petits traits = mêmes longueurs** ; petit carré = angle droit.",
                "Le **milieu** M de [AB] est le point de [AB] à égale distance de A et de B.",
                "AB est la longueur du plus court chemin entre A et B."
              ],
              exemple: "(AB) est une droite ; [AB] est un segment ; AB = 4,5 cm est une longueur.",
              savoir: "lire une figure codée et écrire correctement chaque notation."
            }
          ],
          ressources: [
            { id: "points-droites-distances", type: "classe", titre: "Points, droites & distances", resume: "Le support projeté pendant les séances, avec les jeux faits en classe.", ajout: "2026-09-11" },
            { id: "6e-ch2-cahier-exercices", type: "exos", titre: "Cahier d'exercices — Chapitre 2", resume: "Tous les exercices du chapitre, avec leur correction.", ajout: "2026-09-11" },
            { id: "cahier-geometrie", type: "jeu", titre: "Mon cahier de géométrie", resume: "Six mini-jeux pour réviser à la maison, à ton rythme.", ajout: "2026-09-11" }
          ]
        },
        {
          id: "6e-ch3", num: 3, titre: "Les fractions",
          resume: "Partager en parts égales, placer une fraction sur une demi-droite graduée.",
          seances: [
            {
              titre: "Partager en parts égales", duree: "50 min",
              contenu: [
                "On partage une forme (rectangle, grille, disque) en parts égales et on colorie la fraction demandée.",
                "Défi de la tablette : colorier une grille avec 4 couleurs pour obtenir 4 parts égales. Il existe plusieurs façons de le faire."
              ],
              ressources: ["6e-ch3-s1", "atelier-partages"],
              retenir: [
                "Dans la fraction **a/b**, le **dénominateur b** est le nombre de parts égales de l'unité, le **numérateur a** est le nombre de parts prises.",
                "Des parts égales ont la même taille, pas forcément la même forme.",
                "Si on prend plus d'une unité, la fraction est supérieure à 1."
              ],
              exemple: "3/5 : on partage l'unité en 5 parts égales et on en colorie 3.",
              savoir: "colorier une fraction donnée et dire ce que représentent le numérateur et le dénominateur."
            },
            {
              titre: "Placer une fraction sur une demi-droite graduée", duree: "50 min",
              contenu: [
                "On lit et on place des fractions sur une demi-droite graduée, seul puis en équipes.",
                "Piège à repérer : l'origine n'est pas toujours 0."
              ],
              ressources: ["6e-ch3-s2", "course-fractions"],
              retenir: [
                "L'**unité** est le segment de 0 à 1 : on le partage en autant de parts que le dénominateur.",
                "Pour placer a/b, on compte **a graduations** depuis l'origine ; chaque graduation vaut 1/b. Le nombre qui repère un point est son **abscisse**.",
                "Si la droite ne commence pas à 0, on compte à partir de l'origine réelle."
              ],
              exemple: "Unité partagée en 5 : le point 3/5 est à la 3e graduation après 0.",
              savoir: "placer une fraction sur une demi-droite graduée et lire l'abscisse d'un point."
            },
            {
              titre: "Graduer un segment", duree: "50 min",
              contenu: [
                "On tire une consigne (par exemple « un segment de 8 cm en 4 parts égales »), on la construit à la règle, puis on vérifie avec le chronomètre.",
                "On s'entraîne ensuite avec le simulateur interactif."
              ],
              ressources: ["6e-ch3-s3", "chantier-graduations"],
              retenir: [
                "Pour partager un segment en **N parts égales**, on calcule l'écart entre deux graduations : **longueur ÷ N**.",
                "On reporte ensuite cet écart de proche en proche, à partir d'une extrémité."
              ],
              exemple: "Segment de 8 cm en 4 parts égales : 8 ÷ 4 = 2 cm entre deux graduations.",
              savoir: "graduer un segment en N parts égales avec la règle."
            },
            {
              titre: "Le milieu d'un segment et synthèse", duree: "50 min",
              contenu: [
                "On cherche le milieu d'un segment sur une droite graduée.",
                "Escape game final : 5 épreuves, un chiffre de code à gagner à chaque épreuve (placer une fraction, graduer, trouver un milieu…).",
                "Exercices du TD, **page 52**."
              ],
              ressources: ["6e-ch3-s4", "course-fractions", "enigme-segment"],
              retenir: [
                "Le **milieu** de [AB] est le point à égale distance de A et de B : il partage le segment en deux parts égales.",
                "Sur une droite graduée, on compte les graduations entre A et B, puis on **divise par 2**.",
                "Fraction, graduation et milieu servent tous à partager en parts égales."
              ],
              exemple: "Il y a 12 graduations entre A et B : le milieu est à 6 graduations de A.",
              savoir: "trouver le milieu d'un segment gradué."
            }
          ],
          ressources: [
            { id: "6e-ch3-s1", type: "exos", titre: "Séance 1 — Partager en parts égales", resume: "Colorie et lis la fraction, le piège des parts inégales, plus d'une unité et le défi de la tablette. Avec corrections.", ajout: "2026-11-24" },
            { id: "6e-ch3-s2", type: "exos", titre: "Séance 2 — Placer une fraction sur une demi-droite", resume: "Les sauts de puce : l'unité, partager, compter les sauts. Lire une abscisse, retrouver un point, la droite qui commence à 1. Avec corrections.", ajout: "2026-11-24" },
            { id: "6e-ch3-s3", type: "exos", titre: "Séance 3 — Graduer un segment", resume: "Le chantier : calculer l'écart, reporter à la règle, vérifier. L'erreur de Nathan et deux fractions sur la même droite. Avec corrections.", ajout: "2026-11-24" },
            { id: "6e-ch3-s4", type: "exos", titre: "Séance 4 — Le milieu d'un segment et synthèse", resume: "Les deux fourmis, le milieu sur une droite graduée et avec des longueurs, un exercice sur tout le chapitre et la fourmi perdue. Avec corrections.", ajout: "2026-11-24" },
            { id: "atelier-partages", type: "jeu", titre: "L'Atelier des Partages", resume: "Partage une forme, colorie, et regarde la fraction s'écrire.", ajout: "2026-09-22" },
            { id: "course-fractions", type: "jeu", titre: "La Course aux Fractions", resume: "Place le point au bon endroit sur la demi-droite graduée.", ajout: "2026-09-22" },
            { id: "chantier-graduations", type: "jeu", titre: "Le Chantier des Graduations", resume: "Des défis de construction à la règle, chronométrés.", ajout: "2026-09-22" },
            { id: "enigme-segment", type: "jeu", titre: "L'Énigme du Segment", resume: "Cinq épreuves pour trouver le code du coffre.", ajout: "2026-09-22" }
          ]
        },
        {
          id: "6e-ch4", num: 4, titre: "Fractions décimales et nombres décimaux",
          resume: "Dixièmes, centièmes, millièmes : un même nombre, plusieurs écritures.",
          seances: [
            {
              titre: "L'histoire de la virgule (1/2) : les dixièmes", duree: "50 min",
              contenu: [
                "On lit l'histoire du berger et de la ficelle : pour mesurer plus précisément, il partage son bâton en 10 parties égales.",
                "On écrit des quantités en dixièmes avec des fractions, puis on passe de 13/10 à 1 + 3/10 et inversement."
              ],
              ressources: ["histoire-virgule", "carre-10x10"],
              retenir: [
                "Pour être plus précis, on partage l'unité en 10 parties égales : chaque part est un **dixième** et l'unité fait **10 dixièmes**.",
                "Un nombre de dixièmes s'écrit avec une fraction de dénominateur 10 : 24 dixièmes = **24/10**.",
                "Dès qu'il y a 10 dixièmes, on a une unité entière : 13/10 = 1 + 3/10."
              ],
              exemple: "35/10 = 3 + 5/10, et 7 + 9/10 = 79/10.",
              savoir: "écrire une quantité en dixièmes sous forme de fraction, et passer de 13/10 à 1 + 3/10 (et inversement)."
            },
            {
              titre: "L'histoire de la virgule (2/2) : les centièmes et la virgule", duree: "50 min",
              contenu: [
                "Même idée : on partage chaque dixième en 10 parties égales. On obtient les centièmes.",
                "On écrit des nombres en dixièmes et centièmes, puis on découvre la virgule."
              ],
              ressources: ["histoire-virgule", "carre-10x10"],
              retenir: [
                "On partage chaque dixième en 10 : un **centième** est une part sur 100 (1/100). L'unité fait **100 centièmes**.",
                "10 centièmes font 1 dixième : 20/100 = 2/10.",
                "La **virgule** permet d'écrire le nombre « d'un seul morceau » : 2 unités, 5 dixièmes, 7 centièmes s'écrivent **2,57**. Et 3/10 = 0,3."
              ],
              exemple: "257/100 = 2 + 5/10 + 7/100 = 2,57.",
              savoir: "écrire avec une virgule un nombre donné en dixièmes et en centièmes."
            },
            {
              titre: "Les différentes écritures d'un nombre décimal (les fleurs)", duree: "50 min",
              contenu: [
                "Chaque fleur a 5 pétales, et chaque pétale montre une écriture du même nombre. On en connaît une, on complète les autres.",
                "Exercices : dixièmes et centièmes, millièmes et zéros cachés, pourcentages, fleur intruse et fleur mystère."
              ],
              ressources: ["fleurs-decimaux"],
              retenir: [
                "Un même nombre décimal s'écrit de plusieurs façons : **écriture décimale** (6,25), **fraction décimale** (625/100), **somme de fractions** (6 + 2/10 + 5/100), **nombre mixte** et **en mots**.",
                "Dans un tableau de numération, une case vide s'écrit **0**.",
                "Ajouter des zéros à droite de la partie décimale ne change pas le nombre : 0,5 = 0,50."
              ],
              exemple: "6,25 = 625/100 = 6 + 2/10 + 5/100.",
              savoir: "passer d'une écriture d'un nombre décimal à une autre."
            },
            {
              titre: "Les pourcentages", duree: "50 min",
              contenu: [
                "Exercices du TD, page 52.",
                "On lit un pourcentage sur une jauge, puis sur une grille de 100.",
                "On passe d'un pourcentage à une fraction et à un nombre décimal."
              ],
              ressources: ["6e-ch4-s4", "jauge-pourcentages"],
              retenir: [
                "**p %** veut dire **p sur 100**.",
                "20 % = 20/100 = 0,2 : on passe d'un pourcentage à une fraction, puis à un nombre décimal.",
                "**100 %** correspond à l'unité entière ; au-delà de 100 %, on dépasse l'unité."
              ],
              exemple: "20 % = 20/100 = 0,2.",
              savoir: "écrire un pourcentage sous forme de fraction et de nombre décimal."
            },
            {
              titre: "Lire et placer un nombre décimal sur une droite graduée", duree: "50 min",
              contenu: [
                "On lit l'abscisse d'un point et on place un nombre sur une droite graduée en dixièmes.",
                "Avec la loupe, on découpe un dixième en 10 pour atteindre les centièmes (mini-jeu La Loupe à Décimaux)."
              ],
              ressources: ["6e-ch4-s5", "loupe-decimaux"],
              retenir: [
                "Sur une droite graduée en dixièmes, chaque graduation vaut **0,1** ; dans la loupe, chaque graduation vaut **0,01**.",
                "Pour placer un décimal, on repère d'abord le bon dixième, puis on agrandit avec la loupe.",
                "Si la droite ne commence pas à 0, on compte à partir de l'origine réelle."
              ],
              exemple: "Dans la loupe entre 1,3 et 1,4, le point à la 7e graduation est 1,37.",
              savoir: "lire et placer un nombre décimal sur une droite graduée."
            },
            {
              titre: "Calculer avec des décimaux : prix et durées", duree: "50 min",
              contenu: [
                "Le jeu de la caisse : on calcule le total d'un ticket de caisse, puis la monnaie à rendre (mini-jeu La Caisse Enregistreuse).",
                "Chrono Fou : on convertit des durées et on calcule des horaires de trains (mini-jeu Le Chrono Fou)."
              ],
              ressources: ["caisse-enregistreuse", "chrono-fou"],
              retenir: [
                "Pour additionner ou soustraire des décimaux, on pose l'opération en mettant **la virgule sous la virgule**, et on complète avec des zéros.",
                "La monnaie à rendre est une soustraction : somme donnée − total à payer.",
                "Les durées ne se comptent pas par 10 : **1 h = 60 min** et **1 min = 60 s**. On convertit avant de calculer."
              ],
              exemple: "12,5 + 3,75 : on écrit 12,50 + 3,75 = 16,25. Et 2 h 15 min = 2 × 60 + 15 = 135 min.",
              savoir: "poser une opération avec des décimaux, rendre la monnaie et convertir une durée."
            }
          ],
          ressources: [
            { id: "histoire-virgule", type: "classe", titre: "L'histoire de la virgule", resume: "L'activité de découverte : du bâton partagé en 10 jusqu'à la virgule. À lire ou à télécharger en PDF.", ajout: "2026-10-12" },
            { id: "carre-10x10", type: "jeu", titre: "Le Carré 10×10", resume: "Colorie des dixièmes, puis des centièmes.", ajout: "2026-10-10" },
            { id: "fleurs-decimaux", type: "exos", titre: "Les Fleurs des Décimaux", resume: "Chaque pétale montre une écriture du même nombre. Avec correction.", ajout: "2026-10-10" },
            { id: "familles-decimales", type: "jeu", titre: "Le Jeu des Familles décimales", resume: "Quatre écritures pour un même nombre : complète chaque famille.", ajout: "2026-10-10" },
            { id: "memory-fractions-decimales", type: "jeu", titre: "Le Mémory des Fractions décimales", resume: "Retrouve les trois cartes qui montrent le même nombre.", ajout: "2026-10-10" },
            { id: "flash-decimaux", type: "jeu", titre: "Le Flash des Décimaux", resume: "Les automatismes de la leçon, en questions flash.", ajout: "2026-10-10" },
            { id: "loupe-decimaux", type: "jeu", titre: "La Loupe à Décimaux", resume: "Lis ou place un nombre décimal sur une droite graduée.", ajout: "2026-10-06" },
            { id: "coffre-decimal", type: "jeu", titre: "L'Énigme du Coffre décimal", resume: "Chaque cadenas résolu donne un chiffre du code.", ajout: "2026-10-06" },
            { id: "6e-ch4-s4", type: "exos", titre: "Séance 4 — Les pourcentages", resume: "La grille de 100 : un pourcentage, une fraction, un nombre décimal. Grilles, jauges, qui a raison ?, et un défi à plus de 100 %. Avec corrections.", ajout: "2026-11-24" },
            { id: "6e-ch4-s5", type: "exos", titre: "Séance 5 — Lire et placer un nombre décimal", resume: "La loupe pas à pas : unités, dixièmes, centièmes. Lire des abscisses, retrouver un point, la droite qui ne commence pas à 0 et un défi. Avec corrections.", ajout: "2026-11-24" },
            { id: "jauge-pourcentages", type: "jeu", titre: "La Jauge à Pourcentages", resume: "20 % = 20/100 = 0,2 : lis et remplis la jauge.", ajout: "2026-10-06" }
          ]
        },
        {
          id: "6e-ch5", num: 5, titre: "Cercle et disque",
          resume: "Vocabulaire du cercle, cercle et disque comme ensembles de points, périmètre d'un cercle et problèmes de longueurs.",
          seances: [
            {
              titre: "Le cercle et son vocabulaire", duree: "50 min",
              contenu: [
                "Activité : on place des points à 4 cm d'un point O et on découvre qu'ils dessinent un cercle.",
                "Atelier : on clique sur des points du cercle pour trouver un rayon, une corde, un diamètre et un arc, avec leur longueur.",
                "Exercices au cahier avec correction, puis mini-jeu par équipes."
              ],
              ressources: ["6e-ch5-s1", "cercle-et-ses-noms"],
              retenir: [
                "Le **cercle** de centre O et de rayon r est l'ensemble des points situés à la distance r de O.",
                "Un **rayon**, une **corde** et un **diamètre** sont des **segments** : un **rayon** relie le centre à un point du cercle ; une **corde** relie deux points du cercle ; un **diamètre** est une corde qui passe par le centre.",
                "Le **diamètre** est le double du rayon. Un **arc de cercle** est une **portion de cercle** : deux points d'un cercle en délimitent **deux**."
              ],
              exemple: "Un cercle de rayon 4,5 cm a un diamètre de 2 × 4,5 = 9 cm.",
              savoir: "nommer rayon, diamètre, corde et arc, et passer du rayon au diamètre."
            },
            {
              titre: "Le disque : dedans, dessus, dehors", duree: "50 min",
              contenu: [
                "Activité : une chèvre est attachée à un piquet par une corde de 4 cm. On prévoit les objets qu'elle peut atteindre, puis on trace le cercle : ils sont dans un disque.",
                "Fiche à imprimer (1 page, taille réelle) : exercice 1, deux antennes de portées différentes ; exercice 2, la chèvre attachée au coin d'un bâtiment (corde de 6 cm) : on cherche la zone où elle peut aller.",
                "Mini-jeu par équipes en bonus."
              ],
              ressources: ["6e-ch5-s2", "dedans-dessus-dehors"],
              retenir: [
                "Le **disque** de centre O et de rayon r est l'ensemble des points M tels que **OM ≤ r**. Le cercle est son bord : **OM = r**.",
                "Pour situer un point, on **compare sa distance à O avec le rayon** : plus petite (dans le disque), égale (sur le cercle) ou plus grande (hors du disque).",
                "On compare dans la **même unité**."
              ],
              exemple: "Rayon 3 cm : un point à 2,95 cm de O est dans le disque, un point à 3,05 cm est hors du disque.",
              savoir: "dire si un point est dans le disque, sur le cercle ou hors du disque."
            },
            {
              titre: "Le tour d'un cercle", duree: "50 min",
              contenu: [
                "Je prévois (8 min) : une roue fait un tour sur le sol. La prévision se fait à l'oral (combien de diamètres dans le tour ?), puis on déroule : 3 diamètres et un petit reste, pour trois tailles de roue.",
                "Je mesure (18 min, cahier) : chaque équipe trace un cercle (rayon 3, 4 ou 5 cm) et mesure son tour avec des pas de compas de 1 cm. Aucune fiche : les élèves tracent eux-mêmes leur cercle.",
                "Je retiens (12 min, au tableau) : on saisit les mesures de la classe, la calculatrice affiche P ÷ d à chaque ligne : presque le même nombre. Puis on divise les pas par 2 (6, 12, 24… 1 536 pas) dans un cercle de diamètre 10 cm : on calcule à chaque fois périmètre du polygone ÷ diamètre, et les chiffres 3 ; 3,1 ; 3,141 ; 3,1415… apparaissent un à un. Le polygone est plus court que le cercle (corde < arc) ; que ces nombres se rapprochent de π est admis en 6e. On nomme alors π.",
                "Je calcule (8 min, cahier) : un exemple puis trois calculs avec 3,14 × d. Je repère l'erreur (4 min, cahier) : rayon ou diamètre ? Mini-jeu par équipes en bonus."
              ],
              ressources: ["6e-ch5-s3", "tour-du-cercle"],
              retenir: [
                "Le tour d'un cercle s'appelle son **périmètre**.",
                "Le périmètre d'un cercle est **un peu plus de 3 fois son diamètre**. Le quotient **périmètre ÷ diamètre** est le même pour tous les cercles : c'est le nombre **π** (lu « pi »), et **π ≈ 3,14**.",
                "Pour calculer un tour : **périmètre ≈ 3,14 × diamètre**. On multiplie le diamètre, pas le rayon."
              ],
              exemple: "Une canette de diamètre 6,6 cm a un tour d'environ 3,14 × 6,6 ≈ 20,7 cm.",
              savoir: "dire que le périmètre d'un cercle est un peu plus de 3 fois son diamètre, connaître π ≈ 3,14 et calculer un tour à partir du diamètre."
            },
            {
              titre: "Les formules du tour", duree: "50 min",
              contenu: [
                "Je relie (7 min, projeté) : la machine à tours. Du rayon au diamètre (× 2), puis du diamètre au tour (× π). Si on connaît le diamètre, il n'y a qu'une étape.",
                "Je construis (10 min, projeté puis cahier) : le chemin de la machine s'écrit avec des lettres, P = π × d puis P = 2 × π × r. Deux choix rapides pour s'entraîner à prendre la bonne ligne.",
                "Je compare (10 min, projeté) : la touche π ou 3,14 ? Pour un CD, une roue de vélo, un trampoline et un rond-point, l'écart grandit avec la taille du cercle. Valeur exacte, valeur approchée, arrondi au centième.",
                "Je calcule (15 min, cahier) : un exemple, trois calculs avec la touche π (rayon ou diamètre donné, une longueur en mètres) et un défi sans calculatrice. Je repère l'erreur (5 min, cahier) : quatre élèves, une erreur chacun (rayon non doublé, 3,14, unité oubliée) ou rien à corriger."
              ],
              ressources: ["6e-ch5-s4"],
              retenir: [
                "Pour un cercle de diamètre **d** et de rayon **r** : **P = π × d** et **P = 2 × π × r** (car d = 2 × r).",
                "**π × d** est la valeur **exacte** du tour. **3,14** n'est qu'une valeur approchée de π : on utilise la **touche π** de la calculatrice.",
                "On arrondit **à la fin** du calcul, ici **au centième**, et on écrit l'**unité**."
              ],
              exemple: "Un jeton de rayon 1,5 cm : P = 2 × π × 1,5 ≈ 9,42 cm.",
              savoir: "calculer le périmètre d'un cercle à partir de son rayon ou de son diamètre avec la touche π, et arrondir au centième."
            },
            {
              titre: "Le tour d'une piste", duree: "50 min",
              contenu: [
                "Test flash (12 min avec la correction, cahier) : deux périmètres de cercle, l'un avec le rayon, l'autre avec le diamètre. Versions A et B projetées côte à côte, avec chronomètre ; la correction affiche aussi l'erreur la plus fréquente.",
                "Je décompose (12 min, projeté) : on trouve un à un les morceaux du tour d'une figure (demi-disque, quart de disque, porte arrondie), arcs et segments, puis on les additionne. Un trait à l'intérieur ne compte pas. Les quatre étapes de la méthode sont recopiées.",
                "Je m'entraîne (26 min, cahier) : six figures, de la plus facile à la plus difficile : miroir en demi-disque, part de tarte, vitrail, plaque au coin arrondi, piste d'athlétisme de 400 m, puis le défi des couloirs. Chaque exercice a son objectif et ses étapes ; un champ « Vérifier » explique les erreurs classiques."
              ],
              ressources: ["6e-ch5-s6"],
              retenir: [
                "Pour calculer le **tour d'une figure**, on repère les **morceaux de son contour** (segments et arcs de cercle) et on **additionne** leurs longueurs.",
                "Un **demi-cercle** vaut la **moitié** du tour du cercle entier, un **quart de cercle** en vaut le **quart** : on calcule le tour du cercle, puis on **divise par 2 ou par 4**.",
                "Un trait situé **à l'intérieur** de la figure ne fait **pas** partie du tour. On arrondit **à la fin**, au centième, et on écrit l'**unité**."
              ],
              exemple: "Un demi-disque de diamètre 10 cm : P = π × 10 ÷ 2 + 10 ≈ 25,71 cm.",
              savoir: "calculer le périmètre d'une figure composée de segments et de portions de cercle (demi-cercle, quart de cercle)."
            }
          ],
          ressources: [
            { id: "6e-ch5-s1", type: "exos", titre: "Séance 1 — Le cercle et son vocabulaire", resume: "Des points à 4 cm de O, rayon, diamètre, corde, arc. Avec correction.", ajout: "2026-10-29" },
            { id: "cercle-et-ses-noms", type: "jeu", titre: "Le Cercle et ses noms", resume: "Rayon, diamètre, corde ou arc ? Course par équipes ou solo.", ajout: "2026-10-29" },
            { id: "6e-ch5-s2", type: "exos", titre: "Séance 2 — Le disque : dedans, dessus, dehors", resume: "La chèvre au piquet, deux antennes, la chèvre et le bâtiment. Fiche à imprimer et corrections.", ajout: "2026-10-29" },
            { id: "dedans-dessus-dehors", type: "jeu", titre: "Dedans, dessus, dehors", resume: "Compare OM au rayon : dans le disque, sur le cercle ou hors du disque ?", ajout: "2026-10-29" },
            { id: "6e-ch5-s3", type: "exos", titre: "Séance 3 — Le tour d'un cercle", resume: "Je prévois avec une roue, je mesure un cercle au compas dans le cahier, je découvre π ≈ 3,14, je calcule un tour. Avec corrections.", ajout: "2026-10-29" },
            { id: "tour-du-cercle", type: "jeu", titre: "Le Tour du cercle", resume: "Une ficelle peut-elle faire le tour ? Quel est le périmètre ? Estime avec π ≈ 3,14.", ajout: "2026-10-29" },
            { id: "6e-ch5-s4", type: "exos", titre: "Séance 4 — Les formules du tour", resume: "La machine à tours, P = π × d et P = 2 × π × r, la touche π ou 3,14, des calculs au centième et la chasse à l'erreur. Avec corrections.", ajout: "2026-11-01" },
            { id: "6e-ch5-s6", type: "exos", titre: "Séance 6 — Le tour d'une piste", resume: "Test flash A/B chronométré, décomposer le tour d'une figure, six exercices jusqu'à la piste de 400 m. Avec corrections.", ajout: "2026-11-09" }
          ]
        },
        {
          id: "6e-ch6", num: 6, titre: "Quotients",
          resume: "Le quotient de deux nombres, son écriture en fraction, puis les quotients entiers, décimaux ou ni l'un ni l'autre.",
          seances: [
            {
              titre: "Le quotient, un nombre à trouver", duree: "50 min",
              contenu: [
                "Des barres à partager (15 min, projeté) : 15 barres pour 3 amis, 1 barre pour 4 amis, 3 barres pour 4 amis. Ce que reçoit un ami est le quotient ; on le vérifie en multipliant par le nombre d'amis (5 × 3 = 15, 3/4 × 4 = 3).",
                "Les exercices (30 min, cahier) : cinq divisions (trois sans table), trois dessins de partage à lire, un tableau phrase / division / fraction, qui a raison ? et un défi : pourquoi pas de partage entre 0 ami."
              ],
              ressources: ["6e-ch6-s1"],
              retenir: [
                "Le **quotient** de a par b (b différent de 0) est le nombre qui, multiplié par b, donne a.",
                "On l'écrit a ÷ b ou avec une **fraction** : a ÷ b = a/b. Le **numérateur** a est le nombre qu'on partage, le **dénominateur** b est le nombre de parts.",
                "On retrouve a en multipliant le quotient par b : a/b × b = a."
              ],
              exemple: "Le quotient de 3 par 4 est 3/4, car 3/4 × 4 = 3.",
              savoir: "expliquer ce qu'est le quotient de a par b, l'écrire sous forme de fraction a/b et le vérifier avec a/b × b = a."
            },
            {
              titre: "Les égalités à trous", duree: "50 min",
              contenu: [
                "Les deux machines (12 min, projeté) : un nombre passe dans une machine ÷ puis dans une machine × et revient tel quel. Trois départs (12, 3, 7) ; à la fin, on voit que a/b × b = a, et que le chemin retour donne le nombre caché de ? × 5 = 6.",
                "Les exercices (38 min, cahier) : compléter a/b × b = ?, trouver le nombre caché de ? × b = a, repérer où est le trou, vérifier les réponses de trois élèves en multipliant. Pour les élèves rapides (≈ 15 min en plus) : des partages de barres, des devinettes (multiplié, divisé, « que deviens-je ? »), justes ou fausses ?, puis deux défis (? × 8 = 8, et « deux fois plus »)."
              ],
              ressources: ["6e-ch6-s2", "6e-ch6-minijeux"],
              retenir: [
                "Multiplier par b **défait** la division par b : **a/b × b = a**.",
                "Pour trouver le nombre caché de **? × b = a**, on calcule le **quotient** : ? = a ÷ b = a/b.",
                "Pour **vérifier** une réponse, on la multiplie par b : on doit retrouver a."
              ],
              exemple: "? × 5 = 6 : le nombre caché est 6 ÷ 5 = 6/5, car 6/5 × 5 = 6.",
              savoir: "compléter une égalité à trous du type a/b × b = a et trouver le nombre caché."
            },
            {
              titre: "Un même nombre, plusieurs écritures", duree: "50 min",
              contenu: [
                "Partager des barres (20 min, projeté, animation pas à pas) : six partages (1 barre pour 4 amis, 9 pour 5, 13 pour 4, 17 pour 5, 54 barres pour 4 amis, d’abord rangées en 5 paquets de 10, 1 barre pour 8 amis). Les morceaux glissent vers l'assiette de chaque ami ; ce qui reste est défait en 10 sous les yeux des élèves (paquets de 10 défaits en barres, barres en dixièmes, dixièmes en centièmes, et centièmes en millièmes sous une loupe qui grossit 6 fois), et la division posée avance au même rythme. À chaque partage, la table de multiplication utilisée est affichée (4 × 7 = 28, et 4 × 8 = 32 dépasse 30). Chaque cas se termine par la preuve par la multiplication. Aucune égalité de fractions n'est utilisée.",
                "Les exercices (30 min, cahier) : les trois premiers sont à faire en classe (un seul zéro : 7/2, 9/5, 17/5, 23/5 ; deux zéros : 9/4, 13/4, 19/4, 21/4 ; s'arrêter ou continuer d'après le reste, sur des divisions déjà posées avec de plus grands nombres : 75 ÷ 4, 93 ÷ 6, 123 ÷ 8 et 63 ÷ 12), les suivants servent à ceux qui vont vite ou de travail à la maison : la preuve par la multiplication, des problèmes de partage (jus, ruban, barres), les erreurs de Léa, et un défi : 1 ÷ 8 pour la part d'un ami entre 8 amis."
              ],
              ressources: ["6e-ch6-s3"],
              retenir: [
                "Un quotient peut s'écrire de plusieurs façons : 1/4 = 0,25. 1/4 est une **fraction**, 0,25 est une **écriture décimale**.",
                "Pour trouver l'écriture décimale du quotient de a par b, on **pose la division** de a par b : on met une virgule au quotient et on **descend un zéro** (1 unité = 10 dixièmes, 1 dixième = 10 centièmes).",
                "La division s'arrête quand le reste est 0. On vérifie en multipliant le quotient par b : 0,25 × 4 = 1."
              ],
              exemple: "1 ÷ 4 = 0,25, donc 1/4 = 0,25, car 0,25 × 4 = 1.",
              savoir: "trouver l'écriture décimale d'un quotient simple (1/2, 1/4, 3/5, 9/4…) en posant la division, et la vérifier avec une multiplication."
            },
            {
              titre: "Ça s'arrête ou ça boucle ?", duree: "50 min",
              contenu: [
                "Le détecteur de restes (15 min, projeté, pas à pas) : six divisions posées (12 ÷ 5, 5 ÷ 3, 1 ÷ 3, 4 ÷ 11, 7 ÷ 6, 1 ÷ 7). Chaque reste s'affiche en couleur, dans la division et dans une bande ; la table utilisée est rappelée. 12 ÷ 5 s'arrête sur un reste 0 ; dans les autres, un reste déjà vu revient (« déjà vu ! »), on continue quand même trois étapes et les mêmes chiffres reviennent : 5/3 = 1,666… Avec 1 ÷ 7, les six restes possibles sortent tous avant que le 1 revienne : 1/7 = 0,142857…",
                "Le nombre le plus proche (5 min, projeté) : 5/3 placé sur une droite graduée en dixièmes, puis agrandie entre 1,6 et 1,7. Valeur exacte 5/3, valeurs approchées 1,7 et 1,67, le signe ≈, et la règle du chiffre suivant.",
                "Les exercices (30 min, cahier) : les trois premiers en classe (fini ou boucle ? sur des divisions déjà posées, puis écrire l'égalité avec = ou ≈ : 10/3 ≈ 3,33, 7/4 = 1,75, 11/6 ≈ 1,83 ; poser 2/3, 4/3, 1/6, 56/11 et 60/7 jusqu'à ce qu'un reste revienne ; le nombre le plus proche, sur une droite graduée puis avec le chiffre suivant), les suivants pour ceux qui vont vite ou à la maison : les erreurs de Tom (= ou ≈, vérifier en multipliant), des partages (10 € entre 3, une corde de 20 m en 8, 2 L dans 3 verres), et un défi : les restes possibles dans une division par 9."
              ],
              ressources: ["6e-ch6-s4"],
              retenir: [
                "Quand on pose une division, si le **reste devient 0**, la division s'arrête : 12/5 = 2,4.",
                "Si un **reste revient**, on refait les mêmes calculs : la division **ne s'arrête jamais**. 5/3 = 1,666… (les points veulent dire « et ainsi de suite »). On ne peut pas écrire 5/3 exactement avec une virgule.",
                "5/3 est la **valeur exacte**. On peut donner une **valeur approchée**, le nombre le plus proche : 5/3 ≈ 1,7 au dixième, 5/3 ≈ 1,67 au centième. Le signe ≈ se lit « environ égal à »."
              ],
              exemple: "1 ÷ 3 : le reste 1 revient sans cesse, donc 1/3 = 0,333… et 1/3 ≈ 0,33 au centième.",
              savoir: "reconnaître, en posant la division, si un quotient s'écrit exactement avec une virgule, et donner une valeur approchée au dixième ou au centième."
            },
            {
              titre: "Carte d'identité d'un quotient", duree: "50 min",
              contenu: [
                "La carte d'identité d'un quotient (10 min, projeté, pas à pas) : 7 ÷ 4, 7 ÷ 3 et 12 ÷ 4 passent par le nombre caché, la division posée et la vérification. Chacun finit dans sa famille : entier, décimal, ou ni l'un ni l'autre.",
                "Un grand diviseur (8 min, projeté) : 87 ÷ 12, 50 ÷ 12, 31 ÷ 25, puis 970 562 ÷ 137, chiffre par chiffre : avec la table du diviseur, la méthode marche même avec de très grands nombres.",
                "Les exercices (30 min, cahier) : compléter la carte de 9 ÷ 4 ; faire la carte courte de divisions de plus en plus grandes (7 ÷ 2, 5 ÷ 8, 26 ÷ 3, 96 ÷ 12) ; la division cachée (retrouver une division et son résultat à partir d'un indice) ; un défi (six fractions avec 3, 4 et 6, rangées en trois familles). Les questions « Pour aller plus loin » sont pour les élèves à l'aise."
              ],
              ressources: ["6e-ch6-s5"],
              retenir: [
                "Un quotient a plusieurs écritures : 7/4 = 7 ÷ 4 = 1,75. On vérifie en multipliant : 1,75 × 4 = 7.",
                "On pose la division et on regarde les restes. Le reste 0 arrive **avant la virgule** : le quotient est un **entier** (12/4 = 3). Il arrive **après la virgule** : c'est un **décimal** (7/4 = 1,75). Un reste **revient** : **ni l'un ni l'autre** (7 ÷ 3 donne 2,333…, donc 7/3 ≈ 2,33).",
                "Avec un grand diviseur, on écrit d'abord sa **table** et on y cherche, à chaque étape, le plus grand nombre qui ne dépasse pas."
              ],
              exemple: "50 ÷ 12 : 12 × 4 = 48, reste 2 ; 20 : 12 × 1 = 12, reste 8 ; 80 : 12 × 6 = 72, reste 8, qui revient. 50/12 ≈ 4,17 n'est ni un entier, ni un décimal.",
              savoir: "passer d'une écriture d'un quotient à une autre, poser une division par un grand nombre avec sa table, vérifier en multipliant, et dire si un quotient est entier, décimal ou ni l'un ni l'autre."
            },
            {
              titre: "Le bon quotient pour le bon problème", duree: "50 min",
              contenu: [
                "Une division, quatre histoires (15 min, projeté, pas à pas) : 50 ÷ 8 pour des minibus de 8 places, 50 cartes en paquets de 8, 50 € partagés entre 8 amis et 50 tartes partagées exactement entre 8 tables (les 2 tartes qui restent sont coupées en 8). Chaque histoire passe par la division, le calcul (la division posée, partie utile surlignée) et la réponse, avec un dessin ; les mots de la question qui décident sont surlignés. Les quatre réponses (7 minibus, 6 paquets et il reste 2, 6,25 €, 50/8 de tarte) s'affichent côte à côte.",
                "Les exercices (35 min, cahier) : la bonne réponse (quatre histoires avec 20 ÷ 3, le calcul est donné) ; des problèmes en trois temps (division, calcul, phrase : pots de peinture, jus dans des verres, prix d'un yaourt au centime, feuilles qui restent au professeur) ; ça a du sens ? (les réponses de Noé : un jour oublié, le reste pris pour la réponse, un reste trop grand…) ; un défi : inventer des histoires pour 7 ÷ 3 dont la réponse est 3, puis environ 2,33."
              ],
              ressources: ["6e-ch6-s6"],
              retenir: [
                "Dans un problème, on reconnaît une **division** quand on partage en parts égales ou qu'on fait des groupes de même taille.",
                "Le calcul est le même, **la réponse dépend de la question** : un nombre de minibus s'**arrondit au-dessus** ; des objets qu'on ne coupe pas donnent un **entier** et un **reste** ; des euros partagés jusqu'au bout donnent un **décimal** (6,25 €) ; des tartes coupées en parts donnent une **fraction** (50/8 de tarte = 6 tartes et 2/8) ; quand on mesure ou qu'on demande « environ », on donne une **valeur approchée**.",
                "On résout en trois temps : la division, le calcul, puis **une phrase** avec l'unité. On vérifie que la réponse a du sens (pas de « 4,17 minibus » !)."
              ],
              exemple: "50 élèves, des minibus de 8 places : 50 = 8 × 6 + 2. Il faut 7 minibus.",
              savoir: "reconnaître une division dans un problème et choisir la forme de la réponse : entier, décimal, fraction, valeur approchée ou arrondi au-dessus."
            },
            {
              titre: "Un problème, plusieurs étapes", duree: "50 min",
              contenu: [
                "Questions flash (8 min, projeté, une question à la fois avec un minuteur de 30, 45 ou 60 s) : huit égalités à trou sans calculatrice, de ? × 7 = 56 à 100 ÷ ? = 4 et ? ÷ 6 = 12, pour finir par 5 × ? = 3 et ? × 3 = 2, dont la réponse est une fraction (3/5, 2/3). Bouton « Réponse » à chaque question et récapitulatif pour corriger ; les élèves notent le numéro et leur réponse au cahier.",
                "L'escalier du problème (12 min, projeté, pas à pas) : des gourdes pour les 102 élèves de 6e, vendues par cartons de 12 à 30 €. Six marches, et à chacune une question posée à la classe avant la réponse : repérer les deux questions, trier les informations (75 cL et 3 jours ne servent à rien), trouver l'ordre des étapes (+, puis ÷, puis ×), calculer (102 = 12 × 8 + 6, donc 9 cartons, décidé avant de multiplier : 270 € et pas 240 €), répondre par une phrase, vérifier.",
                "Les exercices (30 min, cahier) : l'info en trop (chorales sur des gradins, ça tombe juste ; bulbes de tulipes, un entier et un reste) ; le ticket de caisse effacé (prix d'un classeur, total, monnaie rendue) ; le meilleur prix (piles 1,50 € ou 1,40 €, feutres ≈ 0,67 € ou 0,625 €) ; trois marches (aquarium : arrondi au-dessus après une soustraction ; pizzas : 5/7 de pizza). Défi ★ : les tables puis les lots de nappes, deux arrondis au-dessus de suite."
              ],
              ressources: ["6e-ch6-s7"],
              retenir: [
                "Pour un problème à étapes, je monte les marches : je repère **la question**, je **trie** les informations (certaines ne servent à rien), je cherche **les étapes** dans le bon ordre, je **calcule**, je **réponds par une phrase** avec l'unité, et je **vérifie** que la réponse a du sens.",
                "La division n'est **pas toujours la première étape** : il faut parfois d'abord additionner, soustraire ou multiplier.",
                "Je choisis la forme de la réponse **au moment de la division** (arrondir au-dessus, garder le reste, décimal, fraction), **avant** de continuer les calculs.",
                "Pour **comparer deux offres**, je calcule le prix d'**un** objet dans chacune."
              ],
              exemple: "102 élèves, des cartons de 12 gourdes à 30 € : 102 = 12 × 8 + 6, donc 9 cartons ; 9 × 30 = 270 €.",
              savoir: "résoudre un problème à plusieurs étapes : trier les informations, ordonner les calculs, choisir la forme de la réponse au bon moment et comparer deux offres."
            }
          ],
          ressources: [
            { id: "6e-ch6-s1", type: "exos", titre: "Séance 1 — Le quotient, un nombre à trouver", resume: "Des barres de chocolat à partager entre amis, le quotient, a ÷ b = a/b, des dessins à lire et pourquoi pas de division par 0. Avec corrections.", ajout: "2026-11-11" },
            { id: "6e-ch6-s2", type: "exos", titre: "Séance 2 — Les égalités à trous", resume: "Deux machines ÷ et ×, a/b × b = a, trouver le nombre caché, où est le trou ?, qui a raison ?, partages, devinettes et défis. Avec corrections.", ajout: "2026-11-17" },
            { id: "6e-ch6-s3", type: "exos", titre: "Séance 3 — Un même nombre, plusieurs écritures", resume: "Partager des barres entre des amis : poser la division, descendre un zéro, suivre les dixièmes et les centièmes jusqu'à un reste 0, vérifier en multipliant. Six exercices et un défi. Avec corrections.", ajout: "2026-11-17" },
            { id: "6e-ch6-s4", type: "exos", titre: "Séance 4 — Ça s'arrête ou ça boucle ?", resume: "Le détecteur de restes : la division s'arrête sur un reste 0, ou boucle quand un reste revient (5/3 = 1,666…). Valeur exacte, valeur approchée au dixième et au centième, le signe ≈. Cinq exercices et un défi. Avec corrections.", ajout: "2026-11-23" },
            { id: "6e-ch6-s5", type: "exos", titre: "Séance 5 — Carte d'identité d'un quotient", resume: "La carte d'identité d'un quotient : nombre caché, division posée, vérification, puis entier, décimal ou ni l'un ni l'autre. Diviser par 12, 25 et même 137 avec la table. Trois exercices de cartes et un défi, avec des questions pour aller plus loin. Avec corrections.", ajout: "2026-11-24" },
            { id: "6e-ch6-s6", type: "exos", titre: "Séance 6 — Le bon quotient pour le bon problème", resume: "Une même division, 50 ÷ 8, dans quatre histoires : minibus, cartes, euros et tartes à la cantine. La réponse dépend de la question : arrondi au-dessus, entier et reste, décimal, fraction, et valeur approchée dans les exercices. Problèmes en trois temps, réponses absurdes et un défi. Avec corrections.", ajout: "2026-11-24" },
            { id: "6e-ch6-s7", type: "exos", titre: "Séance 7 — Un problème, plusieurs étapes", resume: "Questions flash chronométrées, puis l'escalier du problème : des gourdes pour 102 élèves, en six marches (question, tri, étapes, calcul, phrase, vérification). L'info en trop, un ticket de caisse effacé, le meilleur prix, des problèmes à trois marches et un défi. Avec corrections.", ajout: "2026-11-26" },
            { id: "6e-ch6-minijeux", type: "jeu", titre: "Mini-jeux — Le jardin des taupes", resume: "Multiplications et divisions à trou : tape la taupe qui porte le nombre caché, bouche les trous, mémory piégé (seul ou à deux) et mode tableau pour la classe.", ajout: "2026-11-25" }
          ]
        },
        {
          id: "6e-ch7", num: 7, titre: "Proportionnalité",
          resume: "Reconnaître une situation de proportionnalité, compléter un tableau, la linéarité, le passage à l'unité et les échelles.",
          seances: [
            {
              titre: "Proportionnel… ou pas ?", duree: "50 min",
              contenu: [
                "C'est quoi une grandeur ? (5 min, projeté) : huit cartes du marché de Léo à trier ensemble (2 kg, 4 €, 10 min, 1,40 m, 10 stylos, mais pas une couleur, un prénom ou la joie). Une grandeur se mesure ou se compte, avec un nombre et une unité.",
                "Deux grandeurs liées (15 min, projeté, pas à pas) : dans chaque situation, on nomme d'abord les deux grandeurs, puis on cherche si on multiplie toujours par le même nombre (bas ÷ haut dans chaque colonne), sans encore dire « proportionnel ». Des pommes à 2 € le kilo (toujours × 2), un stylo à 2,10 € et le paquet de 10 en promotion à 20 € (× 2,1 puis × 2), Inès qui mesurerait 7,50 m à 10 ans si on multipliait toujours son âge par 75 (× 75 puis × 14).",
                "Le mot des mathématiciens (3 min) : seules les pommes donnent toujours le même nombre ; on dit que la masse et le prix sont proportionnels.",
                "Les exercices (25 min, cahier, calculatrice) : la chasse aux grandeurs (trouver les deux grandeurs et leur unité dans six phrases, avec des mots pièges), oui ou non ? (six situations de la vie courante), le test de la division sur quatre tableaux (croissants, parking, cahiers justes sauf la dernière colonne, essence), le carré qui grandit (périmètre proportionnel au côté, nombre de carreaux non). Pour les élèves rapides ou la maison : qui a raison ? (« les deux augmentent », « j'ajoute 3 ») et un défi : le papa géant."
              ],
              ressources: ["6e-ch7-s1"],
              retenir: [
                "Une **grandeur** est ce qu'on peut **mesurer** ou **compter** : une masse, un prix, une durée, une longueur, un nombre d'objets… Elle s'écrit avec un nombre et une unité (2 kg, 4 €).",
                "Deux **grandeurs** sont **proportionnelles** si on passe des valeurs de l'une à celles de l'autre en **multipliant toujours par le même nombre**.",
                "Pour vérifier avec un tableau, je **divise** chaque nombre du bas par celui du haut : si je trouve **toujours le même nombre**, dans **toutes** les colonnes, c'est proportionnel ; une seule colonne différente suffit pour que ça ne le soit pas.",
                "Attention : « quand l'une augmente, l'autre augmente » ne suffit pas (l'âge et la taille), et **ajouter** toujours le même nombre, ce n'est pas multiplier."
              ],
              exemple: "Pommes à 2 € le kilo : 1 kg → 2 €, 3 kg → 6 €, 5 kg → 10 €. On multiplie toujours par 2 : le prix est proportionnel à la masse.",
              savoir: "dire si deux grandeurs sont proportionnelles et le justifier par un calcul."
            },
            {
              titre: "Le nombre magique", duree: "50 min",
              contenu: [
                "La machine à œufs (8 min, projeté, pas à pas) : le cuisinier achète ses œufs par boîtes de 6. D'abord les deux grandeurs, puis 2, 3 et 5 boîtes : la machine « × 6 » fait toutes les colonnes. Dans l'autre sens, 48 œufs : la machine à l'envers divise, 48 ÷ 6 = 8 boîtes. Le mot des mathématiciens : le coefficient de proportionnalité.",
                "Exercice 1 (7 min, cahier, sans calculatrice) : trois tableaux (tricycles, paquets de gâteaux, semaines) ; trouver le nombre magique avec la colonne complète, puis compléter, dont une case vers le haut.",
                "Le nombre magique caché (8 min, projeté, pas à pas) : 4 kg de clémentines coûtent 10 €. 4 × 2 est trop petit, 4 × 3 trop grand : on divise, 10 ÷ 4 = 2,5. Puis le prix de 2, 6 et 3 kg, et ce que Léo achète avec 20 € (20 ÷ 2,5 = 8 kg).",
                "Les exercices (15 min, cahier, calculatrice) : un nombre magique à virgule (cerises × 4,5, tickets de bus × 1,5, pas de 0,6 m), la machine à l'envers (œufs, manège, imprimante, essence). Pour les rapides : l'erreur d'Emma (haut ÷ bas au lieu de bas ÷ haut) et le défi des deux machines à la suite.",
                "Mini-jeu à deux « La machine cachée » (10 min, brouillon) : A choisit en secret une carte machine (× 3, × 2,5, + 5…), B annonce deux nombres, divise les résultats et démasque la machine : « Machine × … » ou « Machine truquée ! »."
              ],
              ressources: ["6e-ch7-s2"],
              retenir: [
                "Quand deux grandeurs sont proportionnelles, le nombre par lequel on multiplie toujours s'appelle le **coefficient de proportionnalité**.",
                "Pour le trouver, je prends une colonne complète et je divise **bas ÷ haut**.",
                "**Du haut vers le bas**, je multiplie par le coefficient ; **du bas vers le haut**, je divise par le coefficient.",
                "Le coefficient peut être un **nombre à virgule** (2,5), et même plus petit que 1 (0,6)."
              ],
              exemple: "4 kg de clémentines coûtent 10 € : le coefficient est 10 ÷ 4 = 2,5. 6 kg coûtent 6 × 2,5 = 15 € ; avec 20 €, on achète 20 ÷ 2,5 = 8 kg.",
              savoir: "trouver le coefficient de proportionnalité et l'utiliser pour compléter un tableau, dans les deux sens."
            },
            {
              titre: "Quand le coefficient ne marche pas", duree: "50 min",
              contenu: [
                "Les cookies de Lou (10 min, projeté, pas à pas) : une recette pour 6 personnes avec 250 g de sucre. D'abord les deux grandeurs, puis le nombre magique 250 ÷ 6 = 41,666… qui ne tombe pas juste. On passe alors d'une colonne à l'autre : 12 = 6 × 2 donc 500 g, 18 = 6 × 3 donc 750 g, 3 = 6 ÷ 2 donc 125 g. La même flèche en haut et en bas : la notation fléchée, la linéarité.",
                "Exercice 1 (8 min, cahier, sans calculatrice) : trois tableaux au coefficient peu pratique (crêpes, tours de piste, riz) ; trouver chaque flèche × ou ÷ depuis la colonne jaune, dont une en partant du bas, puis compléter.",
                "Additionner deux colonnes (8 min, projeté, pas à pas) : 9 personnes viennent. L'erreur d'Hugo (3 personnes de plus, donc 3 g de sucre de plus) ; 9 = 6 + 3 donc 250 + 125 = 375 g ; 15 = 12 + 3 donc 625 g, ou 18 − 3.",
                "Les exercices (20 min, cahier) : trouver le chemin sans flèches (places de cinéma, distance de marche), puis trois problèmes (pâte à crêpes pour 6 personnes, prix de 9 stylos, essence pour 250 km). Pour les rapides : qui a raison ? (Lina ajoute 10 €, Malo multiplie par 2) et un défi où l'on peut aussi soustraire."
              ],
              ressources: ["6e-ch7-s3"],
              retenir: [
                "Quand deux grandeurs sont proportionnelles, je peux passer d'une colonne à une autre **sans le coefficient**.",
                "Si je **multiplie** ou je **divise** le nombre du haut par un nombre, je fais **la même chose** au nombre du bas.",
                "Si j'**additionne** deux colonnes en haut, j'additionne **les mêmes colonnes** en bas.",
                "On l'écrit avec des **flèches** au-dessus et au-dessous du tableau. C'est très pratique quand le coefficient ne tombe pas juste (250 ÷ 6 = 41,666…)."
              ],
              exemple: "Cookies pour 6 personnes : 250 g de sucre. Pour 12 personnes (6 × 2) : 250 × 2 = 500 g. Pour 3 personnes (6 ÷ 2) : 250 ÷ 2 = 125 g. Pour 9 personnes (6 + 3) : 250 + 125 = 375 g.",
              savoir: "compléter un tableau de proportionnalité en multipliant, en divisant ou en additionnant des colonnes, et l'écrire avec des flèches."
            },
            {
              titre: "Le retour à l'unité", duree: "50 min",
              contenu: [
                "13 kg de pommes de terre (12 min, projeté, pas à pas) : un sac de 5 kg coûte 7 €. D'abord les deux grandeurs, puis les flèches de la séance 3 (10 kg, 15 kg) ne mènent pas à 13. On passe par 1 kg : 7 ÷ 5 = 1,40 €, puis 1,40 × 13 = 18,20 €. Puis on remarque que 1,40, le prix pour 1 kg, c'est le nombre magique (bas ÷ haut) : toutes les colonnes ont la même machine « × 1,40 ». Le mot des mathématiciens et le lien à retenir : la valeur pour 1 est le coefficient, faire le retour à l'unité, c'est calculer le coefficient.",
                "Exercice 1 (8 min, cahier, calculatrice) : trois tableaux avec une colonne « 1 » (cahiers, distance en voiture, places) ; trouver les flèches ÷ puis ×, puis se servir de la valeur pour 1 pour deux colonnes de plus, sans flèche donnée.",
                "Trois chemins, une réponse (6 min, projeté, pas à pas) : 8 croissants coûtent 6 €, combien pour 12 ? Les flèches (÷ 2 puis +), le coefficient (6 ÷ 8 = 0,75) et le retour à l'unité donnent tous 9 € ; le prix d'un croissant, c'est le nombre magique. On choisit le chemin le plus simple.",
                "Exercice 2 (12 min, cahier, calculatrice) : choisis ton chemin, cinq problèmes (crêpes, baguettes, imprimante, places de concert, robinet), où chaque chemin a sa place, puis un problème défi (le plus de cahiers possible avec 22 € et l'argent qui reste).",
                "Mini-jeu seul « Le meilleur prix » (10 min, cahier, calculatrice) : huit manches au supermarché, deux lots du même produit ; chacun calcule le prix pour 1 et écrit A, B ou « même prix », puis on vérifie (1 point par bonne réponse). Pièges : le gros lot pas toujours moins cher, deux lots au même prix, 500 g contre 1 kg. Pour les rapides : qui a raison ? (Sam, Nora et Léo) et un défi où l'unité est 1 €."
              ],
              ressources: ["6e-ch7-s4"],
              retenir: [
                "Le **retour à l'unité** : je cherche d'abord la valeur pour **1** en **divisant**, puis je **multiplie** pour trouver la valeur demandée.",
                "C'est utile quand aucune flèche simple ne marche (13, 7, 11…).",
                "**La valeur pour 1 est toujours le coefficient de proportionnalité** : faire le retour à l'unité, c'est calculer le coefficient (5 kg → 7 €, 1 kg → 7 ÷ 5 = 1,40 €, coefficient 1,40).",
                "Pour compléter un tableau de proportionnalité, il y a **plusieurs chemins** (les flèches, le coefficient, le retour à l'unité) : ils donnent tous **la même réponse**, je choisis le plus simple.",
                "Pour comparer deux lots, je compare le **prix pour 1**."
              ],
              exemple: "5 kg de pommes de terre coûtent 7 €. 1 kg coûte 7 ÷ 5 = 1,40 €, donc 13 kg coûtent 1,40 × 13 = 18,20 €.",
              savoir: "utiliser le retour à l'unité et choisir le chemin le plus simple pour compléter un tableau de proportionnalité."
            },
            {
              titre: "Plans et échelles", duree: "50 min",
              contenu: [
                "La chambre de Lou (10 min, projeté, pas à pas) : le plan de sa nouvelle chambre, à l'échelle 1/100. D'abord les deux grandeurs (longueur sur le plan, longueur en vrai), puis le lit mesuré à la règle : 2 cm sur le plan, 200 cm en vrai, la machine « × 100 ». La chambre (4,5 cm sur 3 cm → 4,5 m sur 3 m), puis l'armoire de 1,20 m avec la machine à l'envers (120 ÷ 100 = 1,2 cm). Le mot des mathématiciens : l'échelle.",
                "Exercice 1 (6 min, cahier, sans calculatrice) : deux plans, deux échelles ; un appartement à 1/100, du plan vers le vrai (puis en m), et une cuisine à 1/50, du vrai vers le plan (÷ 50).",
                "Le plan d'évacuation du collège (7 min, projeté, pas à pas) : à l'échelle 1/200, 1 cm représente 200 cm, soit 2 m. La cantine mesure 9 cm sur le plan : 9 × 200 = 1 800 cm = 18 m. Puis la chambre de Lou à 1/100 et à 1/200 : 1,5 cm au lieu de 3 cm, le dessin est deux fois plus petit.",
                "Exercice 2 (12 min, demi-fiche à coller, règle et calculatrice) : la maison de Lou à l'échelle 1/200 ; mesurer cinq longueurs (9 ; 6 ; 4 ; 3,5 et 3 cm), les calculer en vrai en cm puis en m, puis un trampoline de 4 m à dessiner au compas (2 cm sur le plan).",
                "Exercice 3 (13 min, cahier, calculatrice) : la carte de France à l'échelle 1/10 000 000 ; 1 cm représente 10 000 000 cm = 100 000 m = 100 km. Des distances à vol d'oiseau dans les deux sens (Paris → Metz 2,8 cm → 280 km, Metz → Nancy, Paris → Marseille ; Paris → Bordeaux 500 km → 5 cm, Brest → Strasbourg 900 km → 9 cm), puis Metz → Marseille : 650 km à vol d'oiseau, mais presque 800 km par la route. Pour les rapides : qui a raison ? (le terrain de foot à 1/500 : 10 500 m ou 105 m ? 21 + 500 ?) et un défi en six questions de plus en plus dures, la voiture miniature dessinée avec sa boîte de collection : retrouver son échelle (430 cm pour 10 cm → 1/43), la vraie roue, la barrière du parking (1,90 m), le rétroviseur en mm, un camion comparé à un bus de 12 m, puis une miniature à 1/20, plus grande."
              ],
              ressources: ["6e-ch7-s5"],
              retenir: [
                "Sur un plan à l'**échelle 1/200**, **1 cm** sur le plan représente **200 cm** en vrai. Le nombre magique, c'est le **nombre du bas** : à 1/50, c'est 50 ; à 1/500, c'est 500.",
                "Les longueurs sur le plan et les longueurs en vrai sont **proportionnelles**. Du plan vers le vrai, je **multiplie** ; du vrai vers le plan, je **divise**.",
                "Je calcule en **cm**, comme sur le plan, puis je convertis : 1 800 cm = 18 m.",
                "Plus le nombre du bas est grand, plus le dessin est **petit** : à 1/200, un dessin est deux fois plus petit qu'à 1/100.",
                "Une **carte de France** à l'échelle **1/10 000 000** : 1 cm représente 10 000 000 cm, c'est-à-dire **100 km**."
              ],
              exemple: "Plan à l'échelle 1/200 : la cantine mesure 9 cm sur le plan, donc 9 × 200 = 1 800 cm = 18 m en vrai. Un trampoline de 4 m = 400 cm mesure 400 ÷ 200 = 2 cm sur le plan.",
              savoir: "utiliser l'échelle d'un plan pour calculer une longueur réelle ou une longueur sur le plan."
            },
            {
              titre: "Le grand marché de Noël", duree: "50 min",
              contenu: [
                "Petit test A/B (10 min, seul, sans calculatrice) : quatre exercices sur les séances 1 à 4, un par compétence (proportionnel ou pas ?, le nombre magique, les flèches, le retour à l'unité), sur 4. Sujets et corrigé dans l'onglet Évaluations ; correction projetée sur la page.",
                "Le grand marché de Noël (35 min, par équipes, ardoises) : huit chalets (marrons chauds, pain d'épices, chocolat chaud, photo avec le Père Noël, guirlandes, plan du marché à 1/200, boules de Noël, petit train). À chaque chalet, chaque équipe écrit sa réponse et son calcul ; pas de course : on montre les ardoises ensemble à la fin du chrono (2 à 4 min). +1 point pour une réponse juste, +1 pour une 2e méthode juste. L'élève tiré au sort explique la méthode de son équipe.",
                "Bilan (5 min) : pour chaque chalet, les méthodes ont été comparées ; on retient qu'on choisit son chemin et qu'une 2e méthode permet de vérifier."
              ],
              ressources: ["6e-ch7-s6"],
              retenir: [
                "Face à un problème, je commence par les **deux grandeurs**, puis je vérifie que la situation est **proportionnelle**.",
                "Je choisis mon chemin : les **flèches**, le **coefficient** ou le **retour à l'unité**. Ils donnent tous la même réponse.",
                "Une **2e méthode** me permet de **vérifier** ma réponse."
              ],
              exemple: "4 chocolats chauds coûtent 7 €. Pour 10 : 2 chocolats coûtent 7 ÷ 2 = 3,50 €, et 10 = 4 + 4 + 2, donc 7 + 7 + 3,50 = 17,50 €. Vérification : 1 chocolat coûte 7 ÷ 4 = 1,75 €, et 1,75 × 10 = 17,50 €.",
              savoir: "résoudre un problème de proportionnalité de deux façons différentes."
            }
          ],
          ressources: [
            { id: "6e-ch7-s1", type: "exos", titre: "Séance 1 — Proportionnel… ou pas ?", resume: "C'est quoi une grandeur ? Puis des pommes au kilo, un paquet de stylos en promotion et Inès qui mesurerait 7,50 m : on multiplie toujours par le même nombre, ou pas ? La chasse aux grandeurs, six situations, le test de la division sur quatre tableaux, le carré qui grandit, qui a raison ? et un défi. Avec corrections.", ajout: "2026-11-30" },
            { id: "6e-ch7-s2", type: "exos", titre: "Séance 2 — Le nombre magique", resume: "La machine à œufs « × 6 » et la machine à l'envers, puis 4 kg de clémentines à 10 € : le nombre magique caché, 10 ÷ 4 = 2,5. Le coefficient de proportionnalité, des tableaux à compléter dans les deux sens, l'erreur d'Emma, un défi et le mini-jeu à deux « La machine cachée ». Avec corrections.", ajout: "2026-11-30" },
            { id: "6e-ch7-s3", type: "exos", titre: "Séance 3 — Quand le coefficient ne marche pas", resume: "Une recette de cookies pour 6 personnes avec 250 g de sucre : le nombre magique 250 ÷ 6 = 41,666… ne tombe pas juste. On passe d'une colonne à l'autre avec des flèches (× 2, × 3, ÷ 2) et en additionnant deux colonnes. L'erreur d'Hugo, des tableaux à compléter, trois problèmes, qui a raison ? et un défi. Avec corrections.", ajout: "2026-11-30" },
            { id: "6e-ch7-s4", type: "exos", titre: "Séance 4 — Le retour à l'unité", resume: "Un sac de 5 kg de pommes de terre à 7 € : combien pour 13 kg ? Aucune flèche ne marche, on passe par 1 kg. Puis 8 croissants à 6 € : trois chemins (flèches, coefficient, retour à l'unité) pour la même réponse. Tableaux, problèmes où choisir son chemin, le mini-jeu seul « Le meilleur prix », qui a raison ? et un défi. Avec corrections.", ajout: "2026-11-30" },
            { id: "6e-ch7-s5", type: "exos", titre: "Séance 5 — Plans et échelles", resume: "Le plan de la chambre de Lou à l'échelle 1/100 : 1 cm sur le plan représente 100 cm en vrai. Puis le plan d'évacuation du collège à 1/200 (la cantine, 9 cm → 18 m). Des tableaux à 1/100 et 1/50, la maison de Lou à mesurer sur une demi-fiche, la carte de France à 1/10 000 000 (1 cm = 100 km), qui a raison ? (un stade à 1/500) et un défi. Avec corrections.", ajout: "2026-11-30" },
            { id: "6e-ch7-s6", type: "jeu", titre: "Séance 6 — Le grand marché de Noël", resume: "Un petit test A/B de 10 minutes sur les séances 1 à 4, puis le jeu par équipes : huit chalets du marché de Noël (marrons, chocolat chaud, photo avec le Père Noël, plan à 1/200…). Réponses écrites sur l'ardoise, sans course de vitesse, +1 point pour une 2e méthode juste. Avec corrections.", ajout: "2026-11-30" },
            { id: "6e-ch7-minijeux", type: "jeu", titre: "Mini-jeux — La fabrique de bonbons", resume: "Proportionnalité : range les tableaux dans la bonne caisse (proportionnel ou pas ?), retrouve la case effacée des recettes (nombre magique, flèches, retour à l'unité), seul ou à deux, mesure sur la carte de l'île à l'échelle 1/200 000 ou 1/50 000, et douze problèmes à projeter pour toute la classe.", ajout: "2026-12-09" }
          ]
        },
        {
          id: "6e-ch8", num: 8, titre: "Vocabulaire des angles",
          resume: "Reconnaître un angle, son sommet et ses côtés, le nommer, et distinguer les angles aigus, droits, obtus et plats.",
          seances: [
            {
              titre: "C'est quoi, un angle ?", duree: "50 min",
              contenu: [
                "La porte qui s'ouvre (10 min, projeté, pas à pas) : une porte vue de dessus tourne autour de ses gonds ; plus elle s'ouvre, plus l'angle est grand. Puis les ciseaux (la vis) et l'horloge à 2 h (le centre) : à chaque fois un point et deux traits droits qui en partent. Le dessin du mathématicien : le sommet O, les côtés [Ox) et [Oy), le petit arc. Le mot des mathématiciens : angle, sommet, côtés.",
                "Exercice 1 (8 min, cahier) : angle ou pas ? Six figures ; écrire « angle » ou « pas un angle », et le sommet. Pièges : deux demi-droites qui ne partent pas du même point, un trait courbe, des côtés tout petits.",
                "Lequel est le plus grand ? (8 min, projeté, pas à pas) : un angle bleu aux longs côtés et un angle rose plus ouvert aux côtés courts. Nino choisit le bleu ; le papier calque montre que le rose est plus ouvert, et on prolonge ses côtés. La taille d'un angle, c'est son ouverture.",
                "Exercice 2 (8 min, cahier) : quatre angles E, F, G, H à ranger du plus petit au plus grand, le plus long ayant la plus petite ouverture ; correction avec les quatre angles posés au même sommet.",
                "Exercice 3 (12 min, cahier) : les angles autour de nous ; pour l'ordinateur portable, le compas, la part de pizza et le bras plié, écrire le sommet et ce qui forme les côtés (correction repassée en rouge).",
                "Exercice 4 (10 min, cahier) : la chasse aux angles ; sans se lever, trouver dans la classe un angle qui s'ouvre et se ferme, un angle qui ne bouge jamais et l'angle le moins ouvert possible ; pour chacun, l'objet, le sommet, les côtés et un dessin avec le petit arc. Piège : les traits courbes (tour de l'horloge, coin arrondi).",
                "Exercice 5 (8 min, cahier) : les angles cachés dans les lettres V, L, Z, N, M et C ; recopier, marquer chaque angle par un petit arc et compter (1, 1, 2, 2, 3 et 0). Pour les rapides : le défi « combien d'angles ? » avec trois demi-droites de même origine (il y en a 3)."
              ],
              ressources: ["6e-ch8-s1"],
              retenir: [
                "Un **angle** est formé par **deux demi-droites qui partent du même point**.",
                "Ce point est le **sommet** de l'angle ; les deux demi-droites sont les **côtés** de l'angle. On marque l'angle par un petit arc.",
                "La taille d'un angle, c'est son **ouverture**. Elle **ne dépend pas de la longueur des côtés**.",
                "Pour comparer deux angles, je les **superpose** (papier calque) : même sommet, un côté sur l'autre."
              ],
              exemple: "Les ciseaux ouverts : la vis est le sommet, les deux lames sont les côtés. Plus on écarte les lames, plus l'angle est grand, même avec de tout petits ciseaux.",
              savoir: "reconnaître un angle, donner son sommet et ses côtés, et comparer deux angles par leur ouverture."
            },
            {
              titre: "Nommer un angle", duree: "50 min",
              contenu: [
                "L'angle qui s'allume (10 min, projeté, pas à pas) : trois demi-droites partent de A, donc « l'angle A » ne suffit pas (il y en a trois). On lit trois lettres, B, A, C, et l'angle s'allume ; on met un chapeau. Lu à l'envers, C, A, B, c'est le même angle. Les élèves nomment l'angle rose puis le grand angle vert (le point C, à l'intérieur, ne sert pas). Avec des demi-droites [Ox) et [Oy) : l'angle xOy.",
                "La chasse aux angles (25 min, par équipes, ardoises) : dix manches sur trois figures projetées (un triangle avec sa hauteur, un cerf-volant et sa diagonale, quatre demi-droites de même origine). « Nomme-le » : toutes les équipes écrivent le nom de l'angle colorié, +1 par équipe juste. « Colorie-le » : chacun son tour, l'élève tiré au sort clique au tableau sur les deux côtés de l'angle demandé ; s'il se trompe, la page affiche le nom de l'angle qu'il a colorié et l'équipe suivante tente sa chance. Pièges : la lettre du milieu, plusieurs angles au même sommet, un point sur le côté (manche finale).",
                "Exercices (15 min, cahier) : la maison (nommer quatre angles coloriés, dont un angle droit et le grand angle de sommet D), je lis, je trace (tracer l'angle RST puis l'angle SRT), qui a raison ? (Léa, Tom et Nino : la lettre du milieu), la toile d'angles (quatre droites qui s'entremêlent, douze points : nommer trois angles coloriés, puis retrouver le numéro de trois angles nommés). Pour les rapides : le défi des six angles cachés (quatre demi-droites de même origine)."
              ],
              ressources: ["6e-ch8-s2"],
              retenir: [
                "Pour nommer un angle, j'écris **trois lettres** sous un **chapeau**.",
                "La lettre du milieu est **toujours le sommet**. Les deux autres : un point sur chaque côté.",
                "Je peux lire dans les deux sens : l'angle BAC et l'angle CAB, c'est le **même angle**.",
                "Si les côtés sont les demi-droites [Ox) et [Oy), l'angle s'écrit **xOy**."
              ],
              exemple: "Trois demi-droites partent de A et passent par B, C et D : il y a trois angles de sommet A, BAC, CAD et le grand BAD. Le nom « l'angle A » ne suffit pas.",
              savoir: "nommer un angle avec trois lettres, et repérer plusieurs angles qui ont le même sommet."
            },
            {
              titre: "Aigu, droit, obtus, plat", duree: "50 min",
              contenu: [
                "Le coin de l'équerre (12 min, projeté, pas à pas) : le coin de l'équerre est un angle droit, il sert d'étalon. Pour chaque angle, les élèves disent s'il est moins ouvert, pareil ou plus ouvert que le coin, puis on pose l'équerre : le côté reste dedans (aigu), suit le bord (droit), dépasse (obtus), ou les deux côtés forment une droite (plat, deux coins d'équerre). Chaque angle se range dans sa famille. Puis quatre angles « à toi » sur l'ardoise, avec des pièges : 82° qui a l'air droit, un angle droit penché, 100°, 160° presque plat.",
                "Exercice 1 (12 min, demi-fiche à coller, équerre) : huit angles à classer à l'équerre et à coder ; pièges : deux angles à 84° et 97° qui ont l'air droits, un angle droit penché à 45°, un angle obtus presque plat.",
                "Exercice 2 (10 min, cahier, équerre) : je trace, je nomme ; un angle droit xOy codé, un angle aigu ABC, un angle obtus DEF, un angle plat RST (la lettre du milieu est le sommet).",
                "Exercice 3 (8 min, cahier) : vrai ou faux ? (obtus plus ouvert que droit ; allonger les côtés ne change pas l'angle ; un angle droit peut être penché ; deux angles droits côte à côte font un angle plat). Pour les rapides : le défi du quadrilatère ABCD (nommer ses quatre angles et donner leur famille)."
              ],
              ressources: ["6e-ch8-s3"],
              retenir: [
                "Pour comparer un angle à un angle droit, je pose le **coin de mon équerre** sur le sommet, un bord le long d'un côté.",
                "Un angle **aigu** est moins ouvert qu'un angle droit.",
                "Un angle **droit** a l'ouverture du coin de l'équerre. Je le code par un **petit carré**.",
                "Un angle **obtus** est plus ouvert qu'un angle droit, mais moins qu'un angle plat.",
                "Un angle **plat** a ses deux côtés qui forment une droite : il vaut deux angles droits."
              ],
              exemple: "Un angle peut avoir l'air droit sans l'être : avec l'équerre, si le côté laisse un petit espace, il est aigu ; s'il dépasse, il est obtus. Et un angle droit penché reste droit.",
              savoir: "reconnaître et tracer un angle aigu, droit, obtus ou plat avec l'équerre, et coder un angle droit."
            },
            {
              titre: "Les détectives des angles", duree: "50 min",
              contenu: [
                "Les angles collés (10 min, projeté, pas à pas, la classe parie) : deux angles collés ont le même sommet et un côté en commun, sans se chevaucher. Trois paris sur la famille du grand angle, puis l'équerre et un curseur pour voir si la règle tient toujours : un droit et un aigu collés forment toujours un angle obtus ; deux aigus collés, ça dépend (aigu, droit ou obtus) ; un angle plat coupé en deux, si un morceau est aigu, l'autre est obtus (deux droits si l'un est droit).",
                "Exercice 1 (8 min, cahier) : toujours, parfois ou jamais ? Quatre phrases à prouver par un dessin à main levée (droit + aigu = obtus : toujours ; deux aigus = aigu : parfois, deux dessins ; obtus + aigu = aigu : jamais ; deux obtus = plat : jamais).",
                "Jeu (17 min, projeté, cahier, règle et équerre) : les missions des détectives. Neuf missions de construction, dont trois impossibles ; chacun trace dans son cahier ou écrit IMPOSSIBLE et pourquoi, le voisin vérifie à l'équerre, puis on révèle (+1 par mission réussie, +2 pour une mission impossible repérée avec la bonne raison). Pièges : [Oz) placé à l'intérieur de l'angle droit, deux aigus collés pour remplir un angle plat. Mission experte : un droit et deux aigus sur une droite. Pour les rapides : l'horloge sans équerre (2 h, 5 h, 10 h).",
                "Petit test (15 min, A et B, équerre et crayons de couleur, sur 8) : nommer quatre angles sur une figure, tracer en couleur quatre angles donnés par leur nom, tracer un angle aigu, un droit et un obtus à partir d'une même demi-droite, puis classer cinq angles (équerre, puis famille). Le barème donne des points sans le vocabulaire des familles, et la note sur 20 se calcule par proportionnalité. Voir l'évaluation du chapitre."
              ],
              ressources: ["6e-ch8-s4"],
              retenir: [
                "Deux angles **collés** ont le même sommet et un côté en commun, sans se chevaucher.",
                "Un angle droit et un angle aigu collés forment toujours un angle **obtus**.",
                "Deux angles aigus collés : **ça dépend**. Seule l'équerre peut décider.",
                "Un angle plat coupé en deux : si un morceau est aigu, l'autre est **obtus**. Si un morceau est droit, l'autre aussi.",
                "Un angle qui tient **à l'intérieur** d'un angle droit est aigu."
              ],
              exemple: "On colle l'angle droit AOB et l'angle aigu BOC : sans équerre, je sais que le grand angle AOC est obtus. Il dépasse l'angle droit, et il n'arrive pas à l'angle plat.",
              savoir: "trouver la famille d'un angle formé par deux angles collés, et tracer des angles collés qui respectent une consigne."
            },
            {
              titre: "La fabrique de flocons", duree: "50 min",
              contenu: [
                "Le secret des flocons (10 min, projeté, pas à pas) : un vrai flocon a 6 branches. On plie un disque de papier en deux le long d'un diamètre [AB] : l'angle AOB est plat. Les pointillés le partagent en trois angles égaux ; l'équerre montre qu'ils sont aigus (un tiers d'angle plat est plus petit qu'un angle droit). On plie en trois, puis encore en deux : la part ★ a 12 épaisseurs. Une seule encoche découpée apparaît 12 fois quand on déplie.",
                "Exercice 1 (10 min, gabarit et équerre, cahier) : les huit encoches de la part ★ ; sans rien découper, poser le coin de l'équerre sur le sommet de chaque encoche et écrire sa famille (quatre aiguës, deux obtuses, deux droites). Pièges : l'encoche ⑤ a l'air droite mais elle est obtuse, l'encoche ③ est penchée mais droite.",
                "Exercice 2 (20 min, gabarit photocopié, ciseaux) : le flocon de la classe ; la commande : découper les encoches à angle aigu et à angle obtus, pas les droites. Découper le disque, le plier en deux, en trois puis encore en deux (la part ★ devant), découper ①, ②, ④, ⑤, ⑦ et ⑧, déplier et comparer avec le flocon modèle (6 branches pointues avec des bras, une dentelle de trous, une étoile percée au centre). La correction montre aussi les flocons ratés (③ ou ⑥ découpé, ⑤ ou ② oublié) pour retrouver son erreur.",
                "Pour les rapides : mon flocon à moi (page 2 du gabarit) ; dessiner sur la part ★ une encoche aiguë, une droite et une obtuse, vérifier à l'équerre, faire retrouver les familles par le voisin, puis découper et déplier.",
                "L'atelier à flocons (fin de séance, projeté ou sur tablette) : on découpe soi-même la part ★ au doigt ou à la souris et le flocon déplié se met à jour en direct ; un bouton recharge le flocon de la classe."
              ],
              ressources: ["6e-ch8-s5"],
              retenir: [
                "Un angle plat vaut **deux angles droits**. Partagé en **trois angles égaux**, il donne trois angles **aigus**.",
                "Pour trouver la famille d'un angle, même **petit** ou **penché**, je pose le **coin de l'équerre** sur son sommet.",
                "Un angle peut **avoir l'air droit** sans l'être : seule l'équerre permet de décider."
              ],
              exemple: "Un disque plié en deux, en trois, puis encore en deux donne une part de 12 épaisseurs : une seule encoche découpée se retrouve 12 fois dans le flocon déplié.",
              savoir: "reconnaître la famille d'un angle à l'équerre, même petit ou penché."
            }
          ],
          ressources: [
            { id: "6e-ch8-s1", type: "exos", titre: "Séance 1 — C'est quoi, un angle ?", resume: "Une porte qui s'ouvre vue de dessus, des ciseaux et une horloge : un point et deux traits droits. Le sommet, les côtés et le petit arc. Angle ou pas ? (six figures), Nino et le papier calque (la taille d'un angle, c'est son ouverture), quatre angles à ranger, les angles autour de nous (ordinateur, compas, pizza, bras plié) et un défi. Avec corrections.", ajout: "2026-12-01" },
            { id: "6e-ch8-s2", type: "exos", titre: "Séance 2 — Nommer un angle", resume: "Trois angles au même sommet A : « l'angle A » ne suffit pas. On lit trois lettres et l'angle s'allume ; la lettre du milieu est le sommet, et BAC = CAB. Le jeu par équipes « La chasse aux angles » (nomme-le sur l'ardoise, colorie-le au tableau en cliquant sur ses deux côtés), puis la maison, je lis je trace, qui a raison ?, la toile d'angles (quatre droites entremêlées) et le défi des six angles. Avec corrections.", ajout: "2026-12-01" },
            { id: "6e-ch8-s3", type: "exos", titre: "Séance 3 — Aigu, droit, obtus, plat", resume: "Le coin de l'équerre comme étalon : on pose l'équerre et chaque angle se range dans sa famille, aigu, droit, obtus ou plat, avec des pièges (un angle qui a l'air droit, un angle droit penché). Huit angles à classer sur une demi-fiche, je trace et je nomme, vrai ou faux ? et le défi du quadrilatère. Avec corrections.", ajout: "2026-12-01" },
            { id: "6e-ch8-s4", type: "exos", titre: "Séance 4 — Les détectives des angles", resume: "Les angles collés : on parie sur la famille du grand angle, puis l'équerre et un curseur tranchent (droit + aigu, toujours obtus ; deux aigus, ça dépend ; un plat coupé en deux). Toujours, parfois ou jamais ? avec des dessins à main levée, puis le jeu des missions des détectives : neuf constructions à l'équerre, dont trois missions impossibles à repérer. Défi : l'horloge sans équerre. Avec corrections.", ajout: "2026-12-01" },
            { id: "6e-ch8-s5", type: "exos", titre: "Séance 5 — La fabrique de flocons", resume: "La séance de l'hiver : on plie un disque en deux (angle plat), en trois (trois angles aigus) puis encore en deux, et une seule encoche se retrouve 12 fois. Huit encoches à classer à l'équerre (aiguë, droite ou obtuse, avec des pièges), puis le flocon de la classe : on découpe les angles aigus et obtus, pas les droits, et on compare au modèle. Gabarit à photocopier, flocons ratés pour retrouver son erreur, et un flocon à inventer pour les rapides.", ajout: "2026-12-18" },
            { id: "6e-ch8-minijeux", type: "jeu", titre: "Mini-jeux — Le grand parc des angles", resume: "Ouvre la bouche du Croqueur avec le bon angle (équerre à l'appui), bataille d'ouvertures seul ou à deux avec le calque, nomme les angles des constellations, trouve le sommet des lasers et compte les angles de chaque salle, le Qui-est-ce des angles à projeter pour toute la classe, et range les pièces de l'atelier par famille.", ajout: "2026-12-15" }
          ]
        },
        {
          id: "6e-ch9", num: 9, titre: "Nombres décimaux : comparaison et arrondi", prive: true,
          resume: "Comparer, ranger, encadrer et intercaler des nombres décimaux, puis donner une valeur arrondie.",
          seances: [
            {
              titre: "Comparer des nombres décimaux", duree: "50 min",
              contenu: [
                "Les Jeux du collège (15 min, projeté, pas à pas) : le tableau des résultats du saut en longueur affiche Inès 4,5 m et Tom 4,15 m ; on vote à main levée, Nino dit que c'est Tom (« 15 > 5 »). On rejoue le concours en animation : Inès et Tom courent, sautent et plantent leur drapeau. On zoome entre 4 m et 5 m (graduations d'un dixième), puis deux barres découpées en dixièmes et en centièmes (50 petites cases contre 15), enfin le tableau des rangs : on lit de gauche à droite et on s'arrête au premier chiffre différent.",
                "Exercice 1 (10 min, cahier) : plus grand, plus petit ou égal ? Huit comparaisons avec <, > ou =. Pour les rapides ★ : cinq comparaisons où les nombres sont écrits avec des fractions décimales ou des additions (5 + 3/10 et 5,25 ; 3 + 5/100 et 3,5 ; 10/100 et 0,1).",
                "Exercice 2 (8 min, cahier) : qui a raison ? Quatre élèves donnent leur avis (plus de chiffres, 7 contre 12, zéro à la fin, parties entières). ★ Yanis a la bonne réponse avec une mauvaise méthode, Ina ajoute un zéro entre la virgule et le 5.",
                "Exercice 3 (8 min, cahier) : le chiffre caché ; écrire tous les chiffres qui rendent la ligne vraie. ★ Un cas sans solution (◻,5 > 9,5), un cas à trois nombres (5,◻◻ < 5,03) et un cas à deux cases identiques (6,◻3 > 6,◻2).",
                "Exercice 4 (8 min, cahier) : le gagnant ; quatre épreuves sportives où le plus petit temps ou la plus grande mesure gagne, avec une égalité. ★ Un relais à trois élèves (8,7 s ; 8,07 s ; 8,70 s) et un saut en longueur en mètres et centimètres (4,5 m ; 4 m 8 cm ; 4 m 50 cm).",
                "Défi (pour les rapides) : avec les cartes 3, 5, 8 et la virgule, écrire le plus grand nombre (85,3), le plus petit (3,58), puis tous les nombres possibles (il y en a 12)."
              ],
              ressources: ["6e-ch9-s1"],
              retenir: [
                "Pour **comparer** deux nombres décimaux, je compare d'abord les **parties entières**. Si elles sont égales, je compare les **dixièmes**, puis les **centièmes**… et je m'arrête au premier chiffre différent.",
                "Je peux ajouter des **zéros inutiles** pour avoir autant de chiffres après la virgule : 4,5 = 4,50.",
                "Avoir **plus de chiffres** après la virgule ne rend pas un nombre plus grand : 4,5 > 4,15.",
                "À ne pas confondre : le zéro à la **fin** est inutile (3,5 = 3,50), mais le zéro **entre la virgule et un chiffre** est utile (3,05 est plus petit que 3,5)."
              ],
              exemple: "Au saut en longueur, Inès a sauté 4,5 m et Tom 4,15 m. 4,5 = 4,50 : 50 centièmes contre 15 centièmes, donc Inès a sauté plus loin.",
              savoir: "comparer deux nombres décimaux, même quand ils n'ont pas le même nombre de chiffres après la virgule."
            },
            {
              titre: "Ranger et intercaler des nombres décimaux", duree: "50 min",
              contenu: [
                "Panique au CDI (15 min, projeté, pas à pas) : Pixel, le chat du CDI, saute sur l'étagère et fait tomber six livres (cotes 4,45 ; 5 ; 4,054 ; 4,5 ; 4,405 ; 4,51). On vote pour le premier et le dernier livre, on fait des tas selon la partie entière, on écrit les cotes du tas des 4 avec trois chiffres après la virgule, puis on remet les livres en rayon : c'est l'ordre croissant (4,054 est le plus petit, même s'il a le plus de chiffres). Trois nouveaux livres doivent aller entre 4,5 et 4,51, Léa dit que c'est impossible ; on vote, on zoome (4,500 … 4,510), les livres 4,502 ; 4,505 ; 4,508 prennent leur place, puis on zoome encore entre 4,505 et 4,506.",
                "Exercice 1 (10 min, cahier) : remets les livres en rayon ; ranger dans l'ordre croissant ou décroissant, avec un nombre entier, des longueurs différentes et des nombres égaux, puis des longueurs en m, cm et mm. Pour les rapides ★ : des masses en kg et g, et des contenances en L, cL et mL.",
                "Exercice 2 (8 min, cahier) : les étiquettes tombées ; une cote possible pour chaque livre sans étiquette, entre des nombres très proches (2,9 et 3 ; 3 et 3,01 ; 3,1 et 3,11). ★ Trois cotes entre 0,7 et 0,71, et une cote entre 6 et 6,001.",
                "Exercice 3 (9 min, cahier) : le rayon du club de maths, rappel du chapitre 6 ; des cotes écrites avec des quotients (1/4, 7/4, 9/5, 12 ÷ 4, 31/10…) : on pose les divisions puis on range dans l'ordre croissant. ★ 7/3 = 2,333… entre 2,333 et 2,34, un rangement décroissant avec 5/8 et 2/3, et un décimal à intercaler entre 3/4 et 4/5.",
                "Exercice 4 (8 min, cahier) : la foire aux livres ; ranger des prix du plus cher au moins cher, choisir ceux qu'on peut payer avec 6,42 €, puis tous les prix entre 6,4 € et 6,45 €. ★ Combien de prix entre 5,9 € et 6,1 € (19), et la différence entre les prix et les nombres entre 6,4 et 6,41.",
                "Défi (pour les rapides) : le plus petit nombre plus grand que 4,5, avec deux puis trois chiffres après la virgule (4,51 ; 4,501), puis : existe-t-il un plus petit nombre décimal plus grand que 4,5 ? (non, on peut toujours intercaler)."
              ],
              ressources: ["6e-ch9-s2"],
              retenir: [
                "Ranger dans l'**ordre croissant**, c'est du plus petit au plus grand, avec le signe < : 4,054 < 4,405 < 4,45. Dans l'**ordre décroissant**, c'est du plus grand au plus petit, avec le signe >.",
                "Pour ranger beaucoup de nombres, je fais d'abord des tas selon la **partie entière**, puis j'écris les nombres d'un même tas avec **autant de chiffres après la virgule** pour les comparer.",
                "**Intercaler** un nombre, c'est trouver un nombre entre deux autres. J'ajoute des **zéros inutiles** : 4,5 = 4,500 et 4,51 = 4,510, donc 4,505 est entre les deux.",
                "Entre deux nombres décimaux différents, je peux **toujours** en intercaler un autre."
              ],
              exemple: "Au CDI : 4,054 < 4,405 < 4,45 < 4,5 < 4,51 < 5. Les nouveaux livres s'intercalent entre 4,5 et 4,51 : 4,5 < 4,502 < 4,505 < 4,508 < 4,51.",
              savoir: "ranger des nombres décimaux dans l'ordre croissant ou décroissant, et intercaler un nombre entre deux nombres décimaux."
            },
            {
              titre: "Encadrer un nombre décimal", duree: "50 min",
              contenu: [
                "La chasse au trésor (15 min, projeté, pas à pas) : la capitaine Maëlle et son perroquet Coco ouvrent une carte, le coffre est à 3,472 m du palmier. On vote entre quels piquets creuser ; Coco dit « entre 4 et 7 » (il lit les chiffres). Maëlle plante deux drapeaux en 3 et 4 (à l'unité), puis on zoome en dixièmes (3,4 et 3,5) et en centièmes (3,47 et 3,48) : le trou à creuser passe de 1 m à 10 cm puis à 1 cm, et le coffre sort du sable. Deuxième carte : 2,96 m, Coco écrit 2,9 < 2,96 < 2,10 ; on vote, puis 2,9 < 2,96 < 3.",
                "Exercice 1 (10 min, cahier) : les coffres de l'île ; encadrer six nombres à l'unité, au dixième et au centième (5,836 ; 12,409 ; 0,275 ; 7,093 ; 9,968 ; 29,996), avec des passages à l'unité suivante.",
                "Exercice 2 (9 min, cahier) : les cartes au trésor ; encadrer un drapeau entre deux graduations sur des droites graduées de pas 0,1 ; 0,2 ; 0,01 et 0,25, et placer 6,85 ; 6,08 et 0,75.",
                "Exercice 3 (8 min, cahier) : Coco s'emmêle les plumes ; dix encadrements, juste ou faux, à corriger (entiers non consécutifs, rangs mélangés, 9,9 < 9,97 < 9,10, conversions m/cm, kg/g, L/mL, h/min).",
                "Exercice 4 (9 min, cahier) : le partage du butin, rappel du chapitre 6 ; encadrer 10/3, partager 100 € entre trois pirates (il reste 1 centime), encadrer 22/7 au millimètre près et π au millième, puis 22/7 est-il égal à π ?",
                "Défi (pour les rapides) : le code du coffre ; quatre indices d'encadrement pour trouver 6,254, compter les codes possibles (9), puis repérer des indices qui se contredisent."
              ],
              ressources: ["6e-ch9-s3"],
              retenir: [
                "**Encadrer** un nombre, c'est l'écrire entre un nombre plus petit et un nombre plus grand : 3 < 3,472 < 4.",
                "**À l'unité** : entre deux nombres entiers **consécutifs** (3 et 4). **Au dixième** : entre deux nombres à **un** chiffre après la virgule qui se suivent (3,4 et 3,5). **Au centième** : **deux** chiffres après la virgule (3,47 et 3,48).",
                "Méthode : je garde les chiffres jusqu'au rang demandé, c'est le nombre de gauche ; j'ajoute 1 à ce rang, c'est le nombre de droite.",
                "À ne pas confondre : après 2,9, le dixième suivant est **3** (2,9 + 0,1 = 3), pas 2,10. Sur une droite graduée, le nombre est entre deux graduations qui se suivent."
              ],
              exemple: "Le coffre est à 3,472 m : 3 < 3,472 < 4 (à l'unité) ; 3,4 < 3,472 < 3,5 (au dixième) ; 3,47 < 3,472 < 3,48 (au centième).",
              savoir: "encadrer un nombre décimal à l'unité, au dixième ou au centième, et le repérer entre deux graduations d'une droite graduée."
            },
            {
              titre: "Arrondir un nombre décimal", duree: "50 min",
              contenu: [
                "Saute, Gribouille ! (15 min, projeté, pas à pas) : Gribouille la grenouille est sur une feuille morte à 3,7 m du bord, la feuille coule et elle doit sauter sur le nénuphar le plus proche. Bob le crapaud dit « sur le 3, j'efface la virgule et la suite ». On vote, on zoome et on compte les dixièmes (7 contre 3) : 3,7 ≈ 4. Puis 3,5 pile au milieu (on arrondit au-dessus), 3,47 ≈ 3,5 au dixième (on regarde le chiffre juste après), 3,449 que Bob arrondit en plusieurs étapes (le milieu 3,45 montre que 3,449 ≈ 3,4), et 9,96 ≈ 10 au dixième.",
                "Exercice 1 (10 min, cahier) : les feuilles de la mare ; arrondir six nombres à l'unité, au dixième et au centième (7,384 ; 12,651 ; 0,449 ; 5,095 ; 19,973 ; 2,999).",
                "Exercice 2 (9 min, cahier) : les chiffres effacés ; retrouver des nombres à partir de leur arrondi (4,◻ ; 2,8◻ ; 3,◻7), le plus petit et le plus grand nombre dont l'arrondi au dixième est 8,0, les nombres qui ont deux arrondis donnés.",
                "Exercice 3 (8 min, cahier) : Bob le crapaud ; dix arrondis, juste ou faux, à corriger (couper n'est pas arrondir, le milieu, le double arrondi, 9,97 ≈ 9,10, conversions m/cm, kg/g, h/min).",
                "Exercice 4 (9 min, cahier) : la calculatrice de la mare, rappel du chapitre 6 ; arrondir 7/4, 10/3, 2/3, 5/8 et π, puis comparer 22/7 et π (même arrondi au centième, pas au millième).",
                "Défi (pour les rapides) : le nombre de Gribouille (4,99), les dix nombres à deux chiffres après la virgule dont l'arrondi au dixième est 5,0, et l'arrondi en plusieurs étapes de 4,4445 (4, pas 5)."
              ],
              ressources: ["6e-ch9-s4"],
              retenir: [
                "**Arrondir** un nombre, c'est le remplacer par le nombre **le plus proche** à l'unité, au dixième ou au centième. On écrit ≈ (« environ égal ») : 3,7 ≈ 4.",
                "Je regarde **le chiffre juste après** le rang demandé : 0, 1, 2, 3 ou 4 → je garde le plus petit nombre de l'encadrement ; 5, 6, 7, 8 ou 9 → je prends le plus grand. 3,47 ≈ 3,5 et 3,449 ≈ 3,4 (au dixième).",
                "**Pile au milieu**, on arrondit au-dessus : 3,5 ≈ 4.",
                "À ne pas confondre : arrondir n'est pas couper (3,7 ≈ 4, pas 3), et on n'arrondit pas en plusieurs étapes (3,449 ≈ 3,4, pas 3,5)."
              ],
              exemple: "La feuille de Gribouille est à 3,7 m : 3 < 3,7 < 4, et 3,7 est à 3 dixièmes de 4 mais à 7 dixièmes de 3. Donc 3,7 ≈ 4.",
              savoir: "arrondir un nombre décimal à l'unité, au dixième ou au centième."
            },
            {
              titre: "Résoudre des problèmes avec des arrondis", duree: "50 min",
              contenu: [
                "Petit test A/B (12 min, seul, sans calculatrice) sur les séances 1 à 4 : comparer, une course à classer (gagnant, rangement, temps à intercaler, arrondi), puis encadrer et arrondir un nombre, sur 10.",
                "Les pizzas de Nova (5 min, projeté, pas à pas) : 3 pizzas coûtent 20 €. Bip le robot calcule 20 ÷ 3 et imprime 6,666666… sans s'arrêter. Quel prix écrire sur l'étiquette ? On vote entre 6 €, 6,66 € et 6,67 €, puis on arrondit au centime.",
                "Problèmes à étapes (30 min, cahier, calculatrice) : une seule question par problème, à l'élève de trouver les étapes ; une scène animée à lancer avant de chercher, un bouton « Un indice ? » pour ceux qui bloquent. Problème 1 (2 étapes), la station-service : 12 L à 1,789 € le litre, la monnaie sur 30 €.",
                "Problème 2 (3 étapes), le cadeau de la classe : un livre et un bouquet, 8 € déjà dans la boîte, le reste partagé entre 27 élèves.",
                "Problème 3 (3 étapes et une conversion), la roue du vélo, rappel du chapitre 5 : 500 tours à l'aller, autant au retour, en kilomètres.",
                "Problème 4 (3 étapes), la planche : 2,50 m, un morceau de 30 cm en moins, le reste en 6 morceaux égaux.",
                "Problème 5 (3 étapes), le grand huit : Zoé mesurait 1,348 m et grandit de 4 mm par mois ; peut-elle monter à 1,40 m ? On compare avec le vrai nombre, pas avec son arrondi.",
                "Défi (pour les rapides), rappel du chapitre 7 : 7 stylos coûtent 9 €, combien coûtent 100 stylos ? Tom arrondit trop tôt, Lina à la fin.",
                "Bilan (3 min) : affiché à la fin seulement."
              ],
              ressources: ["6e-ch9-s5"],
              retenir: [
                "Je cherche les **étapes** : que dois-je calculer en premier ? J'écris les longueurs dans la **même unité**.",
                "J'**arrondis à la fin**, au rang demandé. Un **prix** s'arrondit au centime : au **centième**.",
                "J'écris une **phrase** avec l'unité.",
                "À ne pas confondre : pour **comparer** à une limite, je garde le **vrai nombre**. 1,396 m est plus petit que 1,40 m."
              ],
              exemple: "3 pizzas coûtent 20 €. 20 ÷ 3 = 6,666… donc une pizza coûte environ 6,67 €.",
              savoir: "résoudre un problème à plusieurs étapes et arrondir le résultat au bon rang."
            }
          ],
          ressources: [
            { id: "6e-ch9-s1", type: "exos", titre: "Séance 1 — Comparer des nombres décimaux", resume: "Les Jeux du collège : Inès et Tom au saut en longueur, un vote, une animation, un zoom en dixièmes puis en centièmes pour comprendre pourquoi 4,5 > 4,15. Plus grand, plus petit ou égal ?, qui a raison ?, le chiffre caché, le gagnant, avec des questions ★ plus difficiles et un défi. Avec corrections.", ajout: "2026-12-18" },
            { id: "6e-ch9-s2", type: "exos", titre: "Séance 2 — Ranger et intercaler des nombres décimaux", resume: "Pixel, le chat du CDI, fait tomber les livres : on les range par leur cote, en tas selon la partie entière puis avec autant de chiffres après la virgule. Trois livres doivent aller entre 4,5 et 4,51 : impossible ? On zoome pour intercaler. Remets les livres en rayon (avec des conversions), les étiquettes tombées, les cotes en quotients, la foire aux livres, avec des questions ★ plus difficiles et un défi. Avec corrections.", ajout: "2026-12-18" },
            { id: "6e-ch9-s3", type: "exos", titre: "Séance 3 — Encadrer un nombre décimal", resume: "La capitaine Maëlle et son perroquet Coco cherchent un coffre enterré à 3,472 m du palmier : on plante deux drapeaux à l'unité, puis on zoome au dixième et au centième, et le trou à creuser rétrécit. Les coffres de l'île, les cartes au trésor (droites graduées), Coco s'emmêle les plumes (juste ou faux, avec des conversions), le partage du butin (quotients et π) et le défi du code du coffre. Avec corrections.", ajout: "2026-12-22" },
            { id: "6e-ch9-s4", type: "exos", titre: "Séance 4 — Arrondir un nombre décimal", resume: "Gribouille la grenouille saute sur le nénuphar le plus proche : on arrondit à l'unité, au dixième, au centième, avec le cas du milieu, le double arrondi de Bob le crapaud et 9,96 ≈ 10. Les feuilles de la mare, les chiffres effacés, Bob le crapaud (juste ou faux, avec des conversions), la calculatrice de la mare (quotients et π) et le défi du nombre de Gribouille. Avec corrections.", ajout: "2026-12-22" },
            { id: "6e-ch9-s5", type: "exos", titre: "Séance 5 — Résoudre des problèmes avec des arrondis", resume: "3 pizzas coûtent 20 € : Bip le robot calcule le prix d'une pizza et imprime 6,666666… sans s'arrêter ! Puis cinq problèmes à plusieurs étapes, avec une scène animée et un indice : la station-service, le cadeau de la classe, la roue du vélo, la planche, le grand huit, et un défi. Avec un petit test A/B et les corrections.", ajout: "2026-12-22" }
          ]
        },
        {
          id: "6e-defis", num: null, titre: "Défis calcul",
          resume: "Calculer avec les prix et les durées, en solo ou en équipes.",
          ressources: [
            { id: "caisse-enregistreuse", type: "jeu", titre: "La Caisse Enregistreuse", resume: "Calcule le total du ticket et la monnaie à rendre.", ajout: "2026-10-06" },
            { id: "chrono-fou", type: "jeu", titre: "Le Chrono Fou", resume: "Convertis des durées et calcule des horaires de trains.", ajout: "2026-10-06" }
          ]
        }
      ]
    },
    {
      id: "5e", nom: "5e", couleur: "orange",
      accroche: "Automatismes et calcul mental",
      evaluations: [
        { etiquette: "Automatismes", titre: "Évaluation d'automatismes",
          resume: "17 exercices chronométrés, sans calculatrice, ≈ 25 min, sur 40 (note sur 20 = total ÷ 2). Feuille recto-verso à imprimer, chronomètre à projeter au tableau.", ajout: "2026-11-18",
          versions: [ { nom: "", sujet: "evaluations/5e/5e-automatismes-eval-feuille-eleve.pdf", corrige: "evaluations/5e/5e-automatismes-eval-corrige-fiche-prof.pdf", page: "pages/eval-automatismes-5e/index.html", pageTxt: "Chronomètre à projeter" } ] }
      ],
      chapitres: [
        {
          id: "5e-auto", liste: true, num: null, titre: "Automatismes",
          resume: "Pour se remettre en jambes et garder les réflexes de calcul.",
          ressources: [
            { id: "sprint-automatismes-5e", type: "jeu", titre: "Sprint des automatismes", resume: "Cinq épreuves chronométrées sur les automatismes de 6e.", ajout: "2026-09-16" },
            { id: "heure-automatismes-5e", type: "jeu", titre: "Heure d'automatismes", resume: "Neuf stations, de nouvelles valeurs à chaque tirage.", ajout: "2026-10-07" },
            { id: "heure-automatismes-5e-2", type: "jeu", titre: "Heure d'automatismes 2", resume: "Six stations pour 50 min, sans calculatrice : rafale, intrus, proportionnalité, pyramide, droite graduée, ticket de sortie.", ajout: "2026-11-04" },
            { id: "heure-automatismes-5e-3", type: "jeu", titre: "Heure d'automatismes 3", resume: "Sept stations pour 50 min, sans calculatrice : mise en route, programme de calcul, cherche l'erreur, angles, soldes, défi de 10 questions, à retenir.", ajout: "2026-12-02" },
            { id: "heure-automatismes-5e-4", type: "jeu", titre: "Heure d'automatismes 4", resume: "Sept stations pour 50 min, sans calculatrice : mise en route, nombre mystère, balance, aires en carreaux, le bon calcul, défi de 10 questions, à retenir.", ajout: "2026-12-15" },
            { id: "eval-automatismes-5e", type: "jeu", titre: "Évaluation d'automatismes : chronomètre", resume: "17 exercices qui s'enchaînent tout seuls (≈ 25 min), puis correction projetée.", ajout: "2026-11-18" }
          ]
        }
      ]
    },
    {
      id: "4e", nom: "4e", couleur: "violet",
      accroche: "Pourcentages, grandeurs, nombres premiers, géométrie",
      exercices: "4e-exercices",   // page « Exercices » de la classe (ceintures) : pages/4e-exercices/ ; exercices dans assets/exercices/4e-chN.js
      projets: [
        { titre: "L'arbre de Pythagore en 3D", etiquette: "Projet de l'année · AP",
          resume: "Toute l'année, on construit pour la classe une maquette de l'arbre de Pythagore : des cubes et des prismes, calculés avec Pythagore, les puissances et les patrons.",
          seances: [
            { id: "4e-projet-arbre-s1", titre: "Fais pousser l'arbre", duree: "50 min", ajout: "2026-11-25",
              resume: "Construire l'arbre sur quadrillage et découvrir ce qui ne change jamais d'un niveau à l'autre.",
              notion: "Pythagore · les aires", fiche: "fiches/4e/4e-projet-arbre-s1-feuille.pdf" },
            { id: "4e-projet-arbre-s2", titre: "Calculer les longueurs", duree: "50 min", ajout: "2026-12-06",
              resume: "Calculer avec Pythagore le côté des cubes de chaque étage, jusqu'au niveau 5, pour préparer la fabrication.",
              notion: "Pythagore · racine carrée", fiche: "fiches/4e/4e-projet-arbre-s2-fiche.pdf" },
            { titre: "Les patrons et la fabrication", notion: "Patrons · prismes droits", bientot: true },
            { titre: "Compter les pièces", notion: "Les puissances", bientot: true },
            { titre: "Le montage de la maquette", notion: "Cosinus · précision", bientot: true },
            { titre: "L'exposition", notion: "Agrandissement et réduction", bientot: true }
          ],
          blocs: [
            { titre: "Les maths du projet", items: [
              "**Pythagore** : la longueur des arêtes à chaque niveau",
              "**Puissances** : 2, 4, 8, 16… pièces par niveau",
              "**Patrons** : le cube et le prisme droit" ] },
            { titre: "La maquette", items: [
              "5 niveaux, tronc de 16 cm : **63 cubes** et **31 prismes**",
              "Chaque élève fabrique ses pièces en bristol",
              "Trois classes, trois arbres : plat, tourné à chaque étage, tourné un étage sur deux" ] }
          ] }
      ],
      evaluations: [
        { chapitre: "4e-ch1", etiquette: "Chapitre 1 · Petit test", titre: "Petit test — Les évolutions en pourcentage",
          resume: "Une hausse puis une baisse du même pourcentage : retrouve-t-on le nombre de départ ?", ajout: "2026-10-14",
          versions: [ { nom: "A et B", sujet: "evaluations/4e/4e-ch1-petit-test-evolutions-sujets-A-et-B.pdf", corrige: "evaluations/4e/4e-ch1-petit-test-evolutions-corrige-A-et-B.pdf" } ] },
        { etiquette: "Chapitres 1 et 2", titre: "Évaluation — Pourcentages et grandeurs",
          resume: "Pourcentages, vitesse, débit, volume, problème. 50 min, sur 20. Les versions A et B sont dans le même fichier.", ajout: "2026-10-14",
          versions: [ { nom: "A et B", sujet: "evaluations/4e/4e-ch1-2-sujets-A-et-B.pdf", corrige: "evaluations/4e/4e-ch1-2-corrige-A-et-B.pdf" } ] },
        { etiquette: "Chapitres 5 et 6", titre: "Évaluation — Nombres relatifs et réciproque de Pythagore", prive: true,
          resume: "Règle des signes, priorités, tester une égalité, correction de copies, problème avec des relatifs, réciproque et contraposée. 50 min, sur 20 (partie 1 sans calculatrice, partie 2 avec). Les versions A et B sont dans le même fichier.", ajout: "2026-12-02",
          versions: [ { nom: "A et B", sujet: "https://drive.google.com/file/d/1ktEHnQpiE_qWEkxaqEIF3-2AmNAGX0dY/view", corrige: "https://drive.google.com/file/d/1JaiIJAwcdMvIlbVR41sfPXX6u1Os1HJD/view" } ] },
        { etiquette: "Chapitres 3 et 4", titre: "Évaluation — Divisibilité et théorème de Pythagore", prive: true,
          resume: "Nombres premiers, décomposition, égalité de Pythagore, problème concret. 50 min, sur 20. Les versions A et B sont dans le même fichier.", ajout: "2026-11-20",
          versions: [ { nom: "A et B", sujet: "https://drive.google.com/file/d/1Xvf3V35diEywTSOebxcIEkfSjIdizmw7/view", corrige: "https://drive.google.com/file/d/1jW-T6epHk7-D-A2XyH0N3H1F5XwYRn80/view" } ] },
        { chapitre: "4e-ch3", etiquette: "Chapitre 3 · Petit test", titre: "Petit test — Décomposition et problèmes de répartition",
          resume: "Nombres premiers, décomposition en facteurs premiers, fraction irréductible et plus grand nombre de lots. 15 min, sur 20. Les versions A et B sont dans le même fichier.", ajout: "2026-11-03",
          versions: [ { nom: "A et B", sujet: "evaluations/4e/4e-ch3-petit-test-repartition-sujets-A-et-B.pdf", corrige: "evaluations/4e/4e-ch3-petit-test-repartition-corrige-A-et-B.pdf" } ] },
        { chapitre: "4e-ch6", etiquette: "Chapitre 6 · Petit test", titre: "Petit test — Rectangle ou pas ?",
          resume: "Prouver qu'un triangle est rectangle ou non, réciproque et contraposée d'une phrase. 15 min, avec calculatrice, sur 20. Les versions A et B sont dans le même fichier.", ajout: "2026-12-18",
          versions: [ { nom: "A et B", sujet: "evaluations/4e/4e-ch6-petit-test-rectangle-sujets-A-et-B.pdf", corrige: "evaluations/4e/4e-ch6-petit-test-rectangle-corrige-A-et-B.pdf" } ] }
      ],
      chapitres: [
        {
          id: "4e-ch1", num: 1, exos: true, titre: "Les pourcentages",
          resume: "Proportionnalité, appliquer un pourcentage, évolutions successives et valeur de départ.",
          seances: [
            {
              titre: "La proportionnalité", duree: "50 min",
              contenu: [
                "L'éclair et le tonnerre : à quelle distance est l'orage ? On compare ensuite avec la distance de freinage d'une voiture, avec les quotients et un graphique.",
                "On calcule une quatrième proportionnelle avec trois méthodes : le coefficient, la linéarité et le produit en croix. Puis on teste des tableaux, on lit deux tarifs sur un graphique et on compare des mélanges."
              ],
              ressources: ["4e-ch1-s1"],
              retenir: [
                "Deux grandeurs sont **proportionnelles** si on passe de l'une à l'autre en multipliant toujours par le même nombre : le **coefficient**.",
                "Dans un tableau de proportionnalité, **tous les quotients sont égaux**. Sur un graphique, les points sont **alignés avec l'origine**.",
                "Valeur manquante : le coefficient, le **produit en croix** (a/b = c/x donc x = b × c ÷ a) ou la **linéarité**."
              ],
              exemple: "Gâteaux : 1, 2, 4 ; œufs : 3, 6, 12. Les quotients valent tous 3 : c'est proportionnel, de coefficient 3.",
              savoir: "justifier qu'un tableau est de proportionnalité et calculer une valeur manquante."
            },
            {
              titre: "Trouver un pourcentage", duree: "50 min",
              contenu: [
                "Qui est la plus adroite ? On compare 17 lancers réussis sur 20 et 20 sur 25 en ramenant les deux séries à 100.",
                "On calcule le pourcentage que représente une partie, même quand le total ne divise pas 100. On choisit le bon total pour une réduction, puis on arrondit."
              ],
              ressources: ["4e-ch1-s2"],
              retenir: [
                "Un **pourcentage** est une proportion ramenée à 100 : **t %** veut dire **t/100**.",
                "Pourcentage que représente une partie : **partie ÷ total × 100**. La partie et le total sont dans la **même unité**.",
                "Pour une **réduction**, le total est le **prix de départ** : réduction ÷ prix de départ × 100."
              ],
              exemple: "9 buts marqués sur 12 tirs : 9 ÷ 12 × 100 = 75, donc 75 % des tirs sont marqués.",
              savoir: "calculer le pourcentage que représente une partie d'un total."
            },
            {
              titre: "Calculer un pourcentage d'une quantité", duree: "50 min",
              contenu: [
                "Deux téléchargements affichent le même pourcentage : a-t-on téléchargé la même quantité ? On utilise 10 %, 25 % et 50 %, puis on cherche une méthode qui marche avec tous les pourcentages.",
                "On calcule un prix soldé et un prix TTC en deux étapes : le montant, puis la soustraction ou l'addition."
              ],
              ressources: ["4e-ch1-s3-quantite"],
              retenir: [
                "Pour calculer t % d'une quantité, on la **multiplie par t/100**.",
                "**Réduction** de t % : on calcule t % du prix de départ, puis on le **soustrait**.",
                "**TVA** : on calcule son montant à partir du prix HT, puis on l'**ajoute**. Prix TTC = prix HT + montant de la TVA."
              ],
              exemple: "Un livre à 50 € soldé à −20 % : réduction = 50 × 0,20 = 10 € ; prix soldé = 50 − 10 = 40 €.",
              savoir: "calculer un pourcentage d'une quantité, un prix soldé et un prix TTC."
            },
            {
              titre: "Les évolutions en pourcentage", duree: "50 min",
              contenu: [
                "On calcule un prix soldé en deux opérations, puis on décortique ces opérations pour n'en garder qu'une : une multiplication par 1 − t/100.",
                "On apprend à trouver vite le coefficient multiplicateur d'une évolution, et à reconnaître l'évolution à partir du coefficient."
              ],
              ressources: ["4e-ch1-s3"],
              retenir: [
                "Une **hausse de t %** : on multiplie par **1 + t/100**. Une **baisse de t %** : on multiplie par **1 − t/100**. Ce nombre est le **coefficient multiplicateur**.",
                "**De tête** : on part de 100, on ajoute ou on retire t, puis on divise par 100. Baisse de 30 % : 70 sur 100, donc 0,70. Hausse de 5 % : 105 sur 100, donc 1,05.",
                "**Pour reconnaître** : un coefficient plus grand que 1 correspond à une hausse, un coefficient plus petit que 1 à une baisse."
              ],
              exemple: "40 000 abonnés, puis une baisse de 15 % : 40 000 × 0,85 = 34 000 abonnés.",
              savoir: "associer une évolution à son coefficient multiplicateur et calculer une hausse ou une baisse en un seul calcul."
            },
            {
              titre: "Les évolutions successives", duree: "50 min",
              contenu: [
                "Après −30 %, puis +30 %, un salaire revient-il au départ ? On remplace les deux calculs par un seul, avec le coefficient total.",
                "Une carte de collection prend 10 % par an : double-t-elle en 10 ans ? On construit ses valeurs année après année, puis on compare des réductions dans des ordres différents."
              ],
              ressources: ["4e-ch1-s4"],
              retenir: [
                "**Évolutions successives** : on multiplie les coefficients multiplicateurs. On obtient le **coefficient total**.",
                "On n'additionne **pas** les pourcentages : chaque évolution se calcule sur la valeur précédente.",
                "L'**ordre** des évolutions ne change pas la valeur d'arrivée."
              ],
              exemple: "−30 %, puis +30 % : 0,70 × 1,30 = 0,91, soit une baisse de 9 %.",
              savoir: "trouver l'évolution totale après plusieurs évolutions."
            },
            {
              titre: "Retrouver la valeur de départ", duree: "50 min",
              contenu: [
                "Des baskets coûtent 56 € après −30 %, et l'ancien prix est effacé. Suffit-il d'ajouter 30 % ? On écrit départ × 0,70 = 56, puis on divise pour revenir au départ.",
                "On retrouve un total à partir d'une partie : une barre montre la différence entre « 250 de plus » et « 250 en tout ». Pour aller plus loin, on remonte deux évolutions."
              ],
              ressources: ["4e-ch1-s6"],
              retenir: [
                "**Valeur de départ** : départ × coefficient = arrivée, donc **départ = arrivée ÷ coefficient**.",
                "Une hausse de 30 % n'annule **pas** une baisse de 30 % : les deux pourcentages ne portent pas sur la même valeur.",
                "**Total** : si une partie représente t % du total, alors **total = partie ÷ (t/100)**."
              ],
              exemple: "56 € après −30 % : 56 ÷ 0,70 = 80 €. Vérification : 80 × 0,70 = 56.",
              savoir: "retrouver une valeur avant une évolution, et un total à partir d'une partie."
            }
          ],
          ressources: [
            { id: "4e-ch1-lecon", type: "lecon", titre: "Leçon — Les pourcentages", resume: "La fiche leçon, avec des calculatrices pour tester tes propres nombres.", ajout: "2026-09-21" },
            { id: "4e-ch1-s1", type: "exos", titre: "Séance 1 — La proportionnalité", resume: "Reconnaître une situation de proportionnalité, 4e proportionnelle.", ajout: "2026-09-21" },
            { id: "4e-ch1-s2", type: "exos", titre: "Séance 2 — Trouver un pourcentage", resume: "Quelle part du total ? Comparer, choisir le bon total, arrondir.", ajout: "2026-09-21" },
            { id: "4e-ch1-s3-quantite", type: "exos", titre: "Séance 3 — Calculer un pourcentage d'une quantité", resume: "Une méthode pour tous les pourcentages, prix soldés et TVA.", ajout: "2026-12-26" },
            { id: "4e-ch1-s3", type: "exos", titre: "Séance 4 — Les évolutions en pourcentage", resume: "Hausses et baisses en un seul calcul, avec le coefficient multiplicateur.", ajout: "2026-09-21" },
            { id: "4e-ch1-s4", type: "exos", titre: "Séance 5 — Les évolutions successives", resume: "Enchaîner plusieurs hausses et baisses avec le coefficient total.", ajout: "2026-12-28" },
            { id: "4e-ch1-s6", type: "exos", titre: "Séance 6 — Retrouver la valeur de départ", resume: "Revenir au prix d'avant une évolution, ou au total à partir d'une partie.", ajout: "2026-12-28" }
          ]
        },
        {
          id: "4e-ch2", num: 2, exos: true, titre: "Grandeurs quotients et produits",
          resume: "Vitesse, débit, densité, aire, volume et énergie.",
          seances: [
            {
              titre: "Reconnaître une grandeur quotient et calculer une vitesse", duree: "50 min",
              contenu: [
                "Quel sachet de pommes a le meilleur prix ? On fabrique le prix au kilo, une grandeur quotient, puis l'aire, une grandeur produit. On classe ensuite des unités : km/h, m³, L/min, kWh.",
                "On découpe un trajet en tranches d'une heure pour trouver les trois calculs avec la vitesse, puis un triangle aide à les retenir. Exercices et problèmes sur la vitesse, avec des heures entières."
              ],
              ressources: ["4e-ch2-s1"],
              retenir: [
                "Une **grandeur quotient** s'obtient en **divisant** deux grandeurs. Exemples : un prix au kilo (€/kg), une vitesse (km/h).",
                "Une **grandeur produit** s'obtient en **multipliant** deux grandeurs. Exemple : une aire (m²).",
                "**v = d ÷ t**, **d = v × t** et **t = d ÷ v**. Avec d en km et t en heures, v est en km/h."
              ],
              exemple: "300 km en 4 h : v = 300 ÷ 4 = 75 km/h.",
              savoir: "reconnaître une grandeur quotient ou produit, et calculer une vitesse, une distance ou une durée."
            },
            {
              titre: "Le débit et la densité", duree: "50 min",
              contenu: [
                "Automatisme, puis des exercices avec des robinets, des pompes, des blocs de métal et des glaçons.",
                "On calcule des débits et des masses volumiques, et on convertit leurs unités."
              ],
              ressources: ["4e-ch2-s2"],
              retenir: [
                "**Débit = volume ÷ temps** (L/min, m³/h…). **Masse volumique = masse ÷ volume** (g/cm³…).",
                "C'est le même type de calcul qu'une vitesse. De L/min à L/h, on multiplie par 60.",
                "Un objet flotte si sa masse volumique est plus petite que celle de l'eau (1 g/cm³)."
              ],
              exemple: "120 L en 4 min : débit = 120 ÷ 4 = 30 L/min.",
              savoir: "calculer et utiliser un débit ou une masse volumique."
            },
            {
              titre: "Aire, volume et énergie", duree: "50 min",
              contenu: [
                "Automatisme, puis on rappelle que l'aire et le volume sont des grandeurs produits.",
                "On calcule des énergies électriques en kWh et leur coût."
              ],
              ressources: ["4e-ch2-s3"],
              retenir: [
                "Une **grandeur produit** s'obtient en multipliant : aire = longueur × largeur ; volume = longueur × largeur × hauteur.",
                "**Énergie E = P × t** : avec P en kW et t en h, E est en **kWh**.",
                "1 000 W = 1 kW. Coût = énergie × prix du kWh."
              ],
              exemple: "Radiateur de 2 kW pendant 3 h : E = 2 × 3 = 6 kWh.",
              savoir: "calculer une aire, un volume et une énergie en kWh."
            },
            {
              titre: "Bilan du chapitre", duree: "50 min",
              contenu: [
                "Automatisme, puis des problèmes complets, comme au brevet : trajet en voiture, peinture d'une chambre, défi entre deux amis.",
                "On cherche l'erreur d'un élève sur une durée convertie à tort."
              ],
              ressources: ["4e-ch2-s4"],
              retenir: [
                "Dans un problème : on repère la grandeur cherchée, on choisit la formule, on **convertit avant de calculer**, puis on enchaîne.",
                "Les minutes ne sont pas des centièmes d'heure : **1 h 45 min = 1,75 h**.",
                "Pour acheter des pots de peinture, on arrondit toujours à l'entier supérieur."
              ],
              exemple: "Radiateur de 2 kW pendant 1 h 45 min : E = 2 × 1,75 = 3,5 kWh (et non 2 × 1,45).",
              savoir: "résoudre un problème complet en enchaînant plusieurs grandeurs."
            }
          ],
          ressources: [
            { id: "4e-ch2-lecon", type: "lecon", titre: "Leçon — Grandeurs quotients et produits", resume: "Les formules, avec un convertisseur km/h ↔ m/s.", ajout: "2026-09-21" },
            { id: "4e-ch2-s1", type: "exos", titre: "Séance 1 — Reconnaître une grandeur quotient et calculer une vitesse", resume: "Deux sachets de pommes à comparer, un trajet découpé en tranches d'une heure pour trouver les trois calculs, puis le triangle pour les retenir. Exercices corrigés sur la vitesse et deux problèmes de route, avec un défi à chaque fois.", ajout: "2026-12-29" },
            { id: "4e-ch2-s2", type: "exos", titre: "Séance 2 — Le débit et la densité", resume: "Baignoires, pompes et glaçons.", ajout: "2026-09-22" },
            { id: "4e-ch2-s3", type: "exos", titre: "Séance 3 — Aire, volume et énergie", resume: "Calculer une énergie en kWh et son coût.", ajout: "2026-09-23" },
            { id: "4e-ch2-s4", type: "exos", titre: "Séance 4 — Bilan du chapitre", resume: "Des problèmes complets, comme au brevet.", ajout: "2026-09-24" },
            { id: "4e-ch2-minijeux", type: "jeu", titre: "Mini-jeux — Grandeurs", resume: "Entraînement libre, à volonté, avec des valeurs au hasard.", ajout: "2026-10-06" }
          ]
        },
        {
          id: "4e-ch3", num: 3, exos: true, titre: "Divisibilité et nombres premiers",
          resume: "Nombres premiers, décomposition, fractions irréductibles et répartitions.",
          seances: [
            {
              titre: "Découverte des nombres premiers", duree: "50 min",
              contenu: [
                "Le secret des cigales : pourquoi sortent-elles de terre tous les 13 ou 17 ans ? On compare 12 et 13, puis on fait passer le crible d'Ératosthène sur une grille de 1 à 100.",
                "On compte des diviseurs, on teste des nombres impairs et on range les chaises d'un concert."
              ],
              ressources: ["4e-ch3-s1"],
              retenir: [
                "Un **nombre premier** a exactement **deux diviseurs** : 1 et lui-même (2, 3, 5, 7, 11, 13…).",
                "**1 n'est pas premier** ; **2 est le seul nombre premier pair**.",
                "Pour tester un nombre entre 10 et 100 : est-il divisible par 2, 3, 5 ou 7 ? Si non, il est premier."
              ],
              exemple: "17 a deux diviseurs (1 et 17) : il est premier. 12 en a six : il ne l'est pas.",
              savoir: "dire si un nombre inférieur à 100 est premier et le justifier."
            },
            {
              titre: "Décomposition en facteurs premiers", duree: "50 min",
              contenu: [
                "On décompose 12, puis 60 de plusieurs façons, jusqu'à n'avoir que des nombres premiers. Puis on apprend une méthode sûre : les divisions successives.",
                "On corrige des copies, on repère des diviseurs et des carrés parfaits."
              ],
              ressources: ["4e-ch3-s2"],
              retenir: [
                "Tout entier strictement supérieur à 1 est **premier** ou s'écrit comme un **produit de nombres premiers**. Cette écriture est **unique**, à l'ordre près.",
                "Méthode : on divise par le plus petit nombre premier possible, jusqu'à obtenir 1.",
                "On écrit le résultat avec des puissances : 60 = 2 × 2 × 3 × 5 = **2² × 3 × 5**."
              ],
              exemple: "60 ÷ 2 = 30 ; 30 ÷ 2 = 15 ; 15 ÷ 3 = 5 ; 5 ÷ 5 = 1, donc 60 = 2² × 3 × 5.",
              savoir: "décomposer un nombre en produit de facteurs premiers."
            },
            {
              titre: "Simplifier une fraction", duree: "50 min",
              contenu: [
                "On regroupe les cases d'un rectangle : 60/84 devient 5/7. Puis on y arrive en une seule fois, grâce aux facteurs premiers communs.",
                "On rédige la méthode, on corrige des copies et on calcule le remplissage d'une salle de concert."
              ],
              ressources: ["4e-ch3-s3"],
              retenir: [
                "Une fraction est **irréductible** quand son numérateur et son dénominateur n'ont **aucun facteur premier commun**. Leur seul diviseur commun est alors 1. Exemple : 35/48.",
                "Méthode : on décompose le numérateur et le dénominateur, puis on les **divise tous les deux** par le **produit de leurs facteurs premiers communs**.",
                "La méthode est la même pour une fraction supérieure à 1 : 126/84 = 3/2."
              ],
              exemple: "60 = 2² × 3 × 5 et 84 = 2² × 3 × 7. On divise par 2² × 3 = 12 : 60/84 = 5/7.",
              savoir: "rendre une fraction irréductible avec la décomposition."
            },
            {
              titre: "Problèmes de répartition et bilan", duree: "50 min",
              contenu: [
                "On répartit 12 roses et 18 tulipes en bouquets identiques. Puis on fabrique tous les diviseurs communs à 60 et 84 avec leurs facteurs premiers communs, pour trouver le plus grand.",
                "On rédige un problème de répartition, on carrelle un mur, on forme des groupes et on fait le bilan du chapitre."
              ],
              ressources: ["4e-ch3-s4"],
              retenir: [
                "Quand on répartit deux quantités en lots identiques, sans reste, le nombre de lots est un **diviseur commun** à ces deux quantités.",
                "Le nombre **maximal** de lots est leur **plus grand diviseur commun** : le **produit de leurs facteurs premiers communs**. Un facteur répété compte autant de fois qu'il est commun.",
                "S'il n'y a **aucun** facteur premier commun, on ne peut faire qu'**un seul lot**.",
                "Pour trouver le contenu d'un lot, on divise chaque quantité par le nombre de lots."
              ],
              exemple: "60 bouteilles et 84 barres : 60 = 2² × 3 × 5 et 84 = 2² × 3 × 7. On peut faire 2² × 3 = 12 lots au maximum, chacun avec 5 bouteilles et 7 barres.",
              savoir: "résoudre un problème de répartition en lots identiques."
            },
            {
              titre: "Problèmes de répartition en groupe (AP)", duree: "50 min",
              contenu: [
                "Automatisme, puis quatre problèmes en groupe de 3 ou 4 sur une seule fiche : deux quantités, trois quantités, un partage à vérifier et un problème à l'envers.",
                "Les 15 dernières minutes sont réservées à un petit test (sujet et corrigé dans l'onglet Évaluations)."
              ],
              ressources: ["4e-ch3-s5"],
              retenir: [
                "Le plus grand nombre de lots est le **produit des facteurs premiers communs** aux quantités, avec leur plus petit exposant.",
                "Avec **trois quantités**, on ne garde que les facteurs présents dans les trois décompositions.",
                "Un partage **possible** n'est pas forcément **maximal** : pour le prouver, on compare avec le maximum trouvé par la décomposition."
              ],
              exemple: "126 rubis et 84 saphirs : 126 = 2 × 3² × 7 et 84 = 2² × 3 × 7. On peut faire 2 × 3 × 7 = 42 sacs au maximum, chacun avec 3 rubis et 2 saphirs.",
              savoir: "résoudre un problème de répartition, vérifier un partage et prouver qu'il est maximal."
            }
          ],
          ressources: [
            { id: "4e-ch3-lecon", type: "lecon", titre: "Leçon — Divisibilité et nombres premiers", resume: "Teste si un nombre est premier, décompose, simplifie.", ajout: "2026-09-21" },
            { id: "4e-ch3-s1", type: "exos", titre: "Séance 1 — Découverte des nombres premiers", resume: "Le crible d'Ératosthène.", ajout: "2026-10-06" },
            { id: "4e-ch3-s2", type: "exos", titre: "Séance 2 — Décomposition en facteurs premiers", resume: "Écrire un nombre comme un produit de nombres premiers.", ajout: "2026-10-06" },
            { id: "4e-ch3-s3", type: "exos", titre: "Séance 3 — Simplifier une fraction", resume: "Rendre une fraction irréductible avec la décomposition.", ajout: "2026-10-06" },
            { id: "4e-ch3-s4", type: "exos", titre: "Séance 4 — Problèmes de répartition et bilan", resume: "Le plus grand nombre de lots identiques, grâce au plus grand diviseur commun.", ajout: "2026-10-06" },
            { id: "4e-ch3-s5", type: "exos", titre: "Séance 5 (AP) — Problèmes de répartition en groupe", resume: "Le butin, les trois piles, qui dit vrai et le marchand : la fiche du groupe, avec astuces et solutions.", ajout: "2026-11-03" },
            { id: "4e-ch3-minijeux", type: "jeu", titre: "Mini-jeux — Nombres premiers", resume: "Crible, décompositions et défis, à volonté.", ajout: "2026-10-06" }
          ]
        },
        {
          id: "4e-ch4", num: 4, exos: true, titre: "Le théorème de Pythagore",
          resume: "Découvrir le théorème, puis calculer une longueur dans un triangle rectangle.",
          seances: [
            {
              titre: "Découvrir le théorème de Pythagore", duree: "50 min",
              contenu: [
                "Pas d'automatisme : toute la séance est consacrée à la découverte.",
                "Séance sur écran, sans solution (seulement des astuces) : chaque activité doit être validée pour débloquer la suivante.",
                "Activité 1 : le puzzle des aires, à réussir pour trois triangles rectangles différents. Activité 2 : tester des triangles de tailles différentes (curseurs a et b), puis écrire l'égalité des aires avec des blocs à placer. Activité 3 : un triangle qui n'est pas rectangle, pour quel angle l'égalité est-elle vraie ?",
                "Exercices : aire manquante d'un carré sur une figure, puis calcul des aires à partir des côtés ; un dernier exercice sans figure pour aller plus loin."
              ],
              ressources: ["4e-ch4-s1-classe", "4e-ch4-s1"],
              retenir: [
                "Dans un triangle rectangle, l'**hypoténuse** est le côté opposé à l'angle droit : c'est le plus long côté.",
                "**Théorème de Pythagore** : dans un triangle rectangle, l'aire du carré construit sur l'hypoténuse est égale à la somme des aires des carrés construits sur les deux autres côtés.",
                "Si le triangle ABC est **rectangle en A**, alors **BC² = AB² + AC²**. Le théorème ne s'applique qu'aux triangles rectangles."
              ],
              exemple: "Côtés de l'angle droit : 3 cm et 4 cm. 3² + 4² = 9 + 16 = 25 : le carré de l'hypoténuse a une aire de 25 cm².",
              savoir: "reconnaître l'hypoténuse et calculer l'aire du carré construit sur l'hypoténuse."
            },
            {
              titre: "Racine carrée", duree: "50 min",
              contenu: [
                "Automatisme sur les carrés de 1 à 15, avec une question flash sur l'hypoténuse.",
                "Animations projetées : de l'aire au côté, on découvre la racine carrée, d'abord pour les carrés parfaits.",
                "On reprend les carrés penchés de la séance 1 : certaines aires donnent un côté entier (25, 169), d'autres non (13, 65). Deux carrés connus encadrent le côté. Une calculatrice projetée montre la touche √ et la touche FORMAT : on trouve le côté de carrés d'aire donnée.",
                "Chaque activité est suivie de ses exercices (projetés au tableau, faits sur le cahier) : racines de carrés parfaits sans calculatrice, encadrement, puis exercices avec la calculatrice ; le mini-jeu est là pour s'entraîner à part."
              ],
              ressources: ["4e-ch4-s2"],
              retenir: [
                "La **racine carrée** d'un nombre positif est le nombre positif dont le carré est ce nombre : √49 = 7 car 7² = 49.",
                "Un carré d'aire A a un côté de longueur **√A**. Attention : √36 = 6, et non 18.",
                "Si le nombre n'est pas un carré parfait, on **encadre** la racine entre deux entiers consécutifs (√13 est entre 3 et 4), puis on donne une valeur approchée avec la calculatrice (√13 ≈ 3,61)."
              ],
              exemple: "Un carré d'aire 169 cm² a un côté de √169 = 13 cm. Un carré d'aire 13 cm² a un côté d'environ 3,61 cm, car 3² = 9 < 13 < 16 = 4².",
              savoir: "calculer la racine carrée d'un carré parfait, encadrer une racine carrée et en donner une valeur approchée avec la calculatrice."
            },
            {
              titre: "Écrire l'égalité de Pythagore", duree: "50 min",
              contenu: [
                "Automatisme sur les carrés et les racines, avec une question flash sur l'hypoténuse.",
                "Animations projetées : sur quatre triangles rectangles tournés dans tous les sens, on repère l'angle droit, l'hypoténuse et les carrés construits sur les côtés, puis on écrit l'égalité de Pythagore avec les lettres du triangle.",
                "Exercices projetés au tableau et faits sur le cahier : angle droit et hypoténuse, égalité sur des triangles tournés, puis aires des carrés et longueurs des côtés (retour à la racine carrée), et un premier calcul d'hypoténuse présenté comme un prolongement."
              ],
              ressources: ["4e-ch4-s3"],
              retenir: [
                "Pour écrire l'égalité de Pythagore : on repère l'**angle droit**, on trouve l'**hypoténuse** (le côté en face), puis on écrit hypoténuse² = un côté² + l'autre côté².",
                "Si le triangle ABC est **rectangle en A**, alors **BC² = AB² + AC²**.",
                "L'hypoténuse est toujours **seule d'un côté du signe =**, et chaque longueur est **au carré** : BC² se lit « BC au carré »."
              ],
              exemple: "Le triangle ABC est rectangle en A : l'hypoténuse est [BC], donc BC² = AB² + AC².",
              savoir: "repérer l'hypoténuse d'un triangle rectangle, même tourné, écrire l'égalité de Pythagore et passer de l'aire d'un carré à la longueur de son côté."
            },
            {
              titre: "Rédiger le calcul de l'hypoténuse", duree: "50 min",
              contenu: [
                "Automatisme : sommes de carrés, racines carrées, et le piège de 6² + 8² qui n'est pas 14².",
                "Animation projetée : la rédaction se construit en cinq étapes (triangle et angle droit, théorème, remplacement par les nombres, calcul, conclusion), d'abord sur un triangle dont l'hypoténuse est entière, puis sur un triangle qui donne une valeur approchée.",
                "Cinq exercices projetés, faits sur le cahier, où le guide diminue peu à peu : rédaction à compléter, début des phrases, étapes seules, énoncé seul avec un conseil, puis un problème sans aucune aide."
              ],
              ressources: ["4e-ch4-s4"],
              retenir: [
                "Pour calculer l'**hypoténuse** : « On a **ABC** un triangle rectangle en **A**. D'après le théorème de Pythagore, on a : **AB² + AC² = BC²** », puis on remplace par les longueurs, on calcule, et on conclut par **BC = √… cm**.",
                "Si le résultat n'est pas un nombre entier, on écrit la **valeur exacte** avec √, puis une **valeur approchée** : BC = √41 ≈ 6,4 cm.",
                "On met **chaque longueur au carré avant d'additionner** (6² + 8² = 100, et non (6 + 8)² = 196). On vérifie que l'hypoténuse est le **plus long côté** et on écrit l'**unité**."
              ],
              exemple: "AB = 6 cm et AC = 8 cm : AB² + AC² = BC², puis 6² + 8² = BC², 36 + 64 = BC², 100 = BC², donc BC = √100 = 10 cm.",
              savoir: "rédiger complètement le calcul de l'hypoténuse d'un triangle rectangle avec le théorème de Pythagore."
            },
            {
              titre: "Calculer un côté de l'angle droit", duree: "50 min",
              contenu: [
                "Les 15 premières minutes sont réservées à un petit test sur le calcul de l'hypoténuse (sujet et corrigé dans l'onglet Évaluations).",
                "Automatisme : différence de carrés, complément à 169, l'hypoténuse est le plus long côté, encadrement de √50 et un retour sur les pourcentages.",
                "Animation projetée : « le carré qui manque ». On connaît l'hypoténuse et un côté de l'angle droit ; la rédaction se construit en six étapes, avec une étape nouvelle (le grand carré moins le petit), d'abord sur un triangle dont le côté est entier, puis sur un triangle qui donne une valeur approchée.",
                "Quatre exercices projetés, faits sur le cahier : choisir entre additionner et soustraire, calculer le côté qui manque (guide qui diminue), corriger la rédaction de Karim, puis un problème sans aucune aide."
              ],
              ressources: ["4e-ch4-s5"],
              retenir: [
                "Pour calculer **un côté de l'angle droit** : **AB² + AC² = BC²**, puis on remplace (6² + AC² = 10²), on isole **AC² = 10² − 6²**, on calcule (AC² = 64) et on conclut **AC = √64 = 8 cm**.",
                "Hypoténuse cherchée : on **additionne** les carrés. Côté de l'angle droit cherché : on **soustrait**, le carré de l'hypoténuse moins l'autre carré.",
                "On vérifie : un côté de l'angle droit est **toujours plus court** que l'hypoténuse. Sinon, on a additionné par erreur."
              ],
              exemple: "BC = 10 cm et AB = 6 cm : AB² + AC² = BC², puis 6² + AC² = 10², AC² = 10² − 6², AC² = 100 − 36 = 64, donc AC = √64 = 8 cm.",
              savoir: "calculer la longueur d'un côté de l'angle droit d'un triangle rectangle avec le théorème de Pythagore, en choisissant entre additionner et soustraire."
            },
            {
              titre: "Problèmes et bilan du chapitre", duree: "50 min",
              contenu: [
                "Automatisme : racine d'une différence de carrés, conversions m et cm, encadrement de √90, aire et périmètre d'un carré, fraction à simplifier.",
                "Animation projetée « de la scène au triangle » (environ 8 min) : une échelle contre un mur. En cinq étapes, on cherche l'angle droit, on dessine le triangle, on repère l'hypoténuse, on calcule, puis on répond par une phrase avec l'unité.",
                "Les exercices sont rangés par ceintures, de la blanche à la noire (4 exercices par ceinture) : chaque élève avance en autonomie sur son téléphone, tape ses résultats et reçoit une aide ciblée sur ses erreurs. Il fait sa rédaction dans le cahier. Une ceinture est validée quand les 4 exercices sont réussis.",
                "Blanche : repérer l'hypoténuse, écrire l'égalité, passer des aires aux longueurs, savoir quand utiliser le théorème. Orange : calculer une hypoténuse (feuille A4, téléviseur, toboggan). Verte : calculer un côté de l'angle droit (téléphérique, cadre). Marron : trouver le triangle caché (raccourci, rampe de camion, tente, cerf-volant). Noire : problèmes à plusieurs étapes (haubans, trapèze, écluse, carton en 3D).",
                "Le bilan du chapitre clôt la séance : chacun vérifie ce qu'il sait faire avant le contrôle."
              ],
              ressources: ["4e-ch4-s6"],
              retenir: [
                "Pour un problème : je fais un **schéma**, je cherche l'**angle droit** (sol et mur, nord et est…) et je nomme le **triangle rectangle**.",
                "Hypoténuse cherchée : j'**additionne** les carrés. Hypoténuse donnée : je **soustrais** pour trouver un côté de l'angle droit.",
                "Je réponds par une **phrase** avec l'**unité**, et je vérifie que le résultat est possible : l'hypoténuse est le plus long côté."
              ],
              exemple: "Une échelle de 4,1 m touche un mur, son pied est à 0,9 m du mur : 0,9² + BC² = 4,1², BC² = 16,81 − 0,81 = 16, BC = 4 m. L'échelle touche le mur à 4 m de hauteur.",
              savoir: "résoudre un problème concret avec le théorème de Pythagore, à son niveau de ceinture : trouver le triangle rectangle dans la situation, choisir entre additionner et soustraire, calculer et répondre par une phrase."
            }
          ],
          ressources: [
            { id: "4e-ch4-lecon", type: "lecon", titre: "Leçon — Le théorème de Pythagore", resume: "Trouve l'hypoténuse, vois le théorème en aires, puis calcule un côté pas à pas avec tes propres nombres.", ajout: "2026-11-10" },
            { id: "4e-ch4-s1-classe", type: "classe", lieu: "classe", titre: "Séance 1 en classe — activités et exercices", resume: "Trois activités à valider l'une après l'autre, puis les exercices, avec des astuces mais sans solution.", ajout: "2026-11-08" },
            { id: "4e-ch4-s1", type: "exos", lieu: "maison", titre: "Séance 1 à réviser chez soi — activités et exercices corrigés", resume: "Les activités en libre accès et les exercices avec astuces et solutions.", ajout: "2026-10-20" },
            { id: "4e-ch4-s2", type: "exos", titre: "Séance 2 — Racine carrée", resume: "Animations sur l'aire et le côté, encadrement entre deux carrés, calculatrice projetée (touche √), exercices corrigés.", ajout: "2026-10-24" },
            { id: "4e-ch4-s3", type: "exos", titre: "Séance 3 — Écrire l'égalité de Pythagore", resume: "Quatre triangles tournés à lire pas à pas, puis des exercices corrigés : égalité de Pythagore, aires des carrés et longueurs des côtés, premier calcul d'hypoténuse.", ajout: "2026-11-03" },
            { id: "4e-ch4-s4", type: "exos", titre: "Séance 4 — Rédiger le calcul de l'hypoténuse", resume: "Une rédaction construite en cinq étapes, puis cinq exercices corrigés où le guide diminue peu à peu, jusqu'à l'autonomie.", ajout: "2026-11-07" },
            { id: "4e-ch4-s5", type: "exos", titre: "Séance 5 — Calculer un côté de l'angle droit", resume: "Le carré qui manque, construit pas à pas sur deux triangles, puis quatre exercices corrigés : additionner ou soustraire, la rédaction de Karim à corriger, un problème de drone.", ajout: "2026-11-08" },
            { id: "4e-ch4-s6", type: "exos", titre: "Séance 6 — Problèmes et bilan du chapitre", resume: "Une échelle contre un mur pour passer de la scène au triangle, puis vingt exercices en autonomie rangés par ceintures (blanche, orange, verte, marron, noire) : tu tapes tes résultats, tu trouves ta ceinture.", ajout: "2026-11-16" },
            { id: "4e-ch4-minijeux", type: "jeu", titre: "Mini-jeux — Trouve l'hypoténuse", resume: "Figures tournées, phrases « rectangle en… » et défi de 60 secondes pour que l'identification devienne un réflexe.", ajout: "2026-10-20" },
            { id: "4e-ch4-minijeux-racine", type: "jeu", titre: "Mini-jeux — Racine carrée", resume: "Carrés de 1 à 15, racines de carrés parfaits, encadrements et défi de 60 secondes.", ajout: "2026-10-24" }
          ]
        }
        ,{
          id: "4e-ch5", num: 5, exos: true, titre: "Nombres relatifs : multiplication et division",
          resume: "Comprendre la règle des signes, puis multiplier, diviser et enchaîner les calculs avec des relatifs.",
          seances: [
            {
              titre: "Ajouter et soustraire des relatifs", duree: "50 min",
              contenu: [
                "Pas d'automatisme : la séance remet en mouvement l'addition et la soustraction vues en 5e.",
                "Le marcheur : sur la droite graduée, le signe de l'opération donne le sens du regard (+ à droite, − demi-tour), le signe du nombre dit s'il avance (positif) ou recule (négatif).",
                "Activité 1 : quatre additions animées étape par étape ; on note l'arrivée sur le cahier avant que le marcheur ne bouge. Activité 2 : quatre soustractions, puis on compare avec l'addition de l'opposé : même arrivée.",
                "Exercices projetés, faits sur le cahier : additions, soustractions, températures de janvier, calculs en chaîne, le sous-marin, et un « pour aller plus loin » qui annonce la multiplication."
              ],
              ressources: ["4e-ch5-s1"],
              retenir: [
                "Ajouter un nombre **positif** : on va vers la droite. Ajouter un nombre **négatif** : on va vers la gauche.",
                "**Soustraire un nombre, c'est ajouter son opposé** : 5 − (−2) = 5 + 2 = 7.",
                "Deux nombres **opposés** ont une somme nulle : −6 + 6 = 0."
              ],
              exemple: "−4 − (−7) = −4 + 7 = 3.",
              savoir: "ajouter et soustraire deux nombres relatifs, et enchaîner plusieurs additions et soustractions."
            },
            {
              titre: "Un seul facteur négatif", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : deux calculs de la séance 1, puis (−3) + (−3) + (−3).",
                "Activité 1 : le marcheur de la séance 1 part de 0 et répète le même pas : 4 × (−3), c'est quatre pas de −3. Activité 2 : un congélateur part de 0 °C et perd 3 °C par heure ; au bout de combien d'heures atteint-il −18 °C ?",
                "Activité 3 : on prolonge la table de 4 sous zéro, ligne par ligne (on enlève 4 à chaque fois), jusqu'à 4 × (−3) = −12, puis on change l'ordre des facteurs. Activité 4 : la méthode en deux questions (le signe, puis la distance à zéro), avec des décimaux.",
                "Exercices projetés, faits sur le cahier sans calculatrice : écrire un produit, calculer, des décimaux, des baisses qui se répètent, les erreurs de Tom, et un « pour aller plus loin » en station de ski."
              ],
              ressources: ["4e-ch5-s2"],
              retenir: [
                "Multiplier par 4, c'est répéter 4 fois : 4 × (−3) = (−3) + (−3) + (−3) + (−3) = −12.",
                "Quand **un seul** des deux facteurs est **négatif**, le produit est **négatif**.",
                "Sa **distance à zéro** est le produit des distances à zéro : 2,5 × (−4) = −10, car 2,5 × 4 = 10. On peut changer l'ordre des facteurs : (−3) × 4 = 4 × (−3)."
              ],
              exemple: "(−0,5) × 8 = −4.",
              savoir: "calculer le produit d'un nombre positif par un nombre négatif, entiers ou décimaux, et expliquer pourquoi il est négatif."
            },
            {
              titre: "Deux facteurs négatifs", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : 7 × 98 de tête (la distributivité, qui servira à la preuve), un rappel de la séance 2 et une somme de deux opposés.",
                "Activité 1 : la nuit, la température baisse de 3 °C par heure et il fait 0 °C à minuit. Dans 2 h, il fera −6 °C ; et il y a 4 h ? On remonte le temps : il faisait 12 °C, soit (−4) × (−3) = 12 ?",
                "Activité 2 : on prolonge la table de −3 sous zéro, ligne par ligne (le produit augmente de 3 à chaque fois), jusqu'à (−3) × (−4) = 12 : on formule une conjecture.",
                "Activité 3 : la preuve. (−3) × [4 + (−4)] vaut 0 ; en distribuant, on obtient −12 + (−3) × (−4) = 0, donc (−3) × (−4) = 12. Activité 4 : la règle des signes avec les quatre messieurs (+ + et − − sont contents, + − et − + ne le sont pas).",
                "Exercices projetés, faits sur le cahier sans calculatrice : calculer, une table à compléter, des décimaux, remonter le temps, les nombres manquants, et un « pour aller plus loin » avec une preuve à refaire."
              ],
              ressources: ["4e-ch5-s3", "4e-ch5-arcade"],
              retenir: [
                "Le produit de **deux** nombres **négatifs** est **positif** : (−3) × (−4) = 12.",
                "**Règle des signes** : deux facteurs de même signe donnent un produit positif ; deux facteurs de signes contraires, un produit négatif.",
                "La **distance à zéro** du produit est le produit des distances à zéro : (−2,5) × (−4) = 10.",
                "Pourquoi ? (−3) × [4 + (−4)] = 0 et, avec la **distributivité**, −12 + (−3) × (−4) = 0, donc (−3) × (−4) = 12."
              ],
              exemple: "(−0,5) × (−8) = 4.",
              savoir: "calculer le produit de deux nombres relatifs quelconques, entiers ou décimaux, et expliquer pourquoi le produit de deux négatifs est positif."
            },
            {
              titre: "Plusieurs facteurs", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : un rappel de la séance 3, 25 × 13 × 4 de tête (on regroupe 25 et 4) et (−1) × 4,7.",
                "Activité 1 : la machine × (−2). On part de 1 et on remet chaque résultat dans la machine : 1, −2, 4, −8, 16, −32. Le signe bascule à chaque facteur négatif ; après 10 passages, le résultat est positif.",
                "Activité 2 : les négatifs vont par deux. Avec des jetons (jaunes positifs, bleus négatifs), on met de côté les positifs, on regroupe les négatifs par paires et on regarde s'il en reste un tout seul ; puis le cas d'un facteur nul.",
                "Activité 3 : calculer de tête, d'abord le signe, puis la distance à zéro en regroupant les couples amis : (−25) × 7 × (−4) = 700.",
                "Exercices projetés, faits sur le cahier sans calculatrice : seulement le signe, calculer, les couples amis, les erreurs de Mattéo, remonter le temps avec trois facteurs, le jeu des cartes, et un « pour aller plus loin » avec 2 027 facteurs."
              ],
              ressources: ["4e-ch5-s4", "4e-ch5-arcade"],
              retenir: [
                "Pour trouver le **signe** d'un produit, on compte les facteurs **négatifs**.",
                "Nombre **pair** de facteurs négatifs : produit **positif**. Nombre **impair** : produit **négatif**.",
                "Si un des facteurs est **0**, le produit est **nul**.",
                "Pour la **distance à zéro**, on multiplie sans les signes, dans l'ordre qu'on veut, en regroupant les couples amis."
              ],
              exemple: "(−25) × 7 × (−4) = 700 (deux négatifs, et 25 × 4 = 100).",
              savoir: "trouver le signe d'un produit de plusieurs nombres relatifs et le calculer de tête en regroupant les facteurs."
            },
            {
              titre: "Petit test et quotients", duree: "50 min",
              contenu: [
                "Petit test A/B de 10 minutes sans calculatrice, à la place du flash : huit questions sur les séances 1 à 4, deux par compétence, sur une fiche imprimée (quatre par A4). Les résultats forment les groupes de l'AP.",
                "Activité 1 : la division défait la multiplication. Avec la famille de (−3) × 4 = −12, on trouve −12 ÷ 4 = −3 et −12 ÷ (−3) = 4 : les quotients suivent la règle des signes. Puis le zéro : 0 ÷ (−5) = 0, mais diviser par 0 est impossible.",
                "Exercices 1 et 2, tout de suite après : seulement le signe, puis calculer avec ÷, entiers et décimaux.",
                "Activité 2 : l'écriture fractionnaire. Le signe − peut être en haut, en bas ou devant la barre ; deux signes − vont par deux et donnent un quotient positif.",
                "Exercices 3 à 7, faits sur le cahier sans calculatrice : la barre de fraction, les familles à trous, le grand froid en Laponie, les erreurs d'Inès, une chaîne aller et retour, et un « pour aller plus loin »."
              ],
              ressources: ["4e-ch5-s5", "4e-ch5-arcade"],
              retenir: [
                "Diviser, c'est **défaire** une multiplication : −12 ÷ 4 = −3 car (−3) × 4 = −12.",
                "Un quotient suit la **règle des signes** : mêmes signes, quotient **positif** ; signes contraires, quotient **négatif**.",
                "Le signe − peut se placer en haut, en bas ou devant la barre : −12/4 = 12/(−4) = −(12/4).",
                "0 divisé par un nombre donne **0**. Diviser **par 0** est **impossible**."
              ],
              exemple: "(−7,5) ÷ 3 = −2,5 (signes contraires, et 7,5 ÷ 3 = 2,5).",
              savoir: "calculer le quotient de deux nombres relatifs, entiers ou décimaux, en écriture ÷ ou fractionnaire, et expliquer sa règle des signes par la multiplication."
            },
            {
              titre: "Priorités opératoires", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : (−4) × (−5) et 7 − (−3), les briques des calculs de la séance, puis 9² et un calcul d'hypoténuse de tête (6 cm et 8 cm) pour ne pas oublier Pythagore.",
                "Activité 1 : qui passe en premier ? Léa et Tom ne trouvent pas le même résultat pour 2 + 3 × 4. On encadre les blocs × et ÷, calculés en premier, puis le piège 5 − 2 × (−3) = 11 et les opérations de même priorité, de gauche à droite.",
                "Exercices 1 et 2, tout de suite après : un bloc à encadrer, puis deux blocs ou des opérations de même priorité.",
                "Activité 2 : les parenthèses commandent. (5 − 2) × (−3) = −9, la barre de fraction comme parenthèse invisible, puis (−3)² = 9 mais −3² = −9, et l'ordre complet.",
                "Exercices 3 à 7, faits sur le cahier sans calculatrice : avec ou sans parenthèses, le carré et son signe, la barre de fraction, les erreurs de Noah, le quiz de la classe, et un « pour aller plus loin » avec le jeu des cartes."
              ],
              ressources: ["4e-ch5-s6", "4e-ch5-arcade"],
              retenir: [
                "On calcule dans cet ordre : **parenthèses**, **carrés**, **× et ÷**, puis **+ et −**.",
                "Entre des opérations de même priorité, on calcule **de gauche à droite**.",
                "Le − devant un bloc est une **soustraction** : 5 − 2 × (−3) = 5 − (−6) = 11.",
                "La barre de fraction est une **parenthèse invisible**. (−3)² = 9, mais −3² = −9."
              ],
              exemple: "−7 + 3 × (−4) = −7 + (−12) = −19.",
              savoir: "calculer une expression avec des nombres relatifs en respectant les priorités opératoires, les parenthèses, la barre de fraction et le carré."
            },
            {
              titre: "Remplacer la lettre", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : (−6) × 5, −8 − (−2) et (−4)², les briques de la séance, puis 25 % de 80 pour ne pas oublier les pourcentages.",
                "Activité 1 : la valeur prend la place de la lettre. Le × caché de 3x réapparaît, une valeur négative entre avec ses parenthèses (3 × (−2) + 5 = −1), puis le piège 5 − 2x pour x = −3.",
                "Exercices 1 et 2, tout de suite après : remplacer et calculer pour x = −2, puis un tableau de valeurs.",
                "Activité 2 : le carré et l'opposé. Pour x = −5, x² = 25 et −x = 5 (sur la droite graduée), puis x² − x et 2x², où le carré passe avant le ×.",
                "Exercices 3 et 4 : carrés et opposés pour x = −3, puis les affirmations de Jade, vraies ou fausses, avec un contre-exemple.",
                "Activité 3 : tester une égalité. On calcule chaque côté séparément, la balance s'équilibre ou penche : vraie pour une valeur, fausse pour une autre (vers les équations). Activité 4 : traduire un programme de calcul avec des négatifs, et les parenthèses qui gardent l'ordre.",
                "Exercices 5 et 6 (égalités, deux programmes), puis des problèmes concrets : une nuit d'hiver, la plongée, le dé des relatifs, et un « pour aller plus loin » avec deux programmes qui donnent toujours le même résultat."
              ],
              ressources: ["4e-ch5-s7", "4e-ch5-arcade"],
              retenir: [
                "On remplace la lettre en remettant le **× caché**, et une valeur **négative** entre **avec ses parenthèses** : pour x = −3, 2x = 2 × (−3) = −6.",
                "Pour x négatif, **x²** est **positif** et **−x** (l'opposé de x) est **positif** : pour x = −3, x² = 9 et −x = 3.",
                "Pour **tester une égalité**, on calcule chaque côté **séparément** avec la même valeur, puis on compare.",
                "Pour traduire un **programme de calcul**, on écrit chaque étape sur x, avec des **parenthèses** si l'ordre l'exige : (x + 3) × (−2)."
              ],
              exemple: "Pour x = −2 : 5 − 3x = 5 − 3 × (−2) = 5 − (−6) = 11.",
              savoir: "calculer une expression littérale pour une valeur relative, tester une égalité et traduire un programme de calcul par une expression."
            }
          ],
          ressources: [
            { id: "4e-ch5-lecon", type: "lecon", titre: "Leçon — Multiplier et diviser des relatifs", resume: "Le marcheur, la règle des signes et pourquoi elle marche, multiplier, diviser, les priorités et remplacer une lettre : change les nombres pour t'entraîner.", ajout: "2026-12-02" },
            { id: "4e-ch5-s1", type: "exos", titre: "Séance 1 — Le marcheur : ajouter et soustraire", resume: "Additions et soustractions animées sur la droite graduée, un marcheur à piloter soi-même, puis les exercices avec astuces et solutions.", ajout: "2026-11-23" },
            { id: "4e-ch5-s2", type: "exos", titre: "Séance 2 — Un seul facteur négatif", resume: "Le marcheur qui répète le même pas, le congélateur qui perd 3 °C par heure, la table de 4 prolongée sous zéro, puis la méthode et les exercices avec astuces et solutions.", ajout: "2026-11-24" },
            { id: "4e-ch5-s3", type: "exos", titre: "Séance 3 — Deux facteurs négatifs", resume: "Remonter le temps avec la température de la nuit, la table de −3 prolongée sous zéro, puis la preuve par la distributivité et les exercices avec astuces et solutions.", ajout: "2026-11-24" },
            { id: "4e-ch5-s4", type: "exos", titre: "Séance 4 — Plusieurs facteurs", resume: "La machine × (−2) qui fait basculer le signe, les négatifs qui vont par deux, les couples amis pour calculer de tête, puis les exercices avec astuces et solutions.", ajout: "2026-11-24" },
            { id: "4e-ch5-s5", type: "exos", titre: "Séance 5 — Petit test et quotients", resume: "Un petit test A/B à imprimer pour former les groupes de l'AP, puis la division qui défait la multiplication et le zéro, la barre de fraction, avec les exercices et leurs solutions entre les deux activités.", ajout: "2026-11-24" },
            { id: "4e-ch5-s6", type: "exos", titre: "Séance 6 — Priorités opératoires", resume: "Les blocs × et ÷ qu'on encadre et qui passent en premier, le piège du signe −, les parenthèses et la barre de fraction, le carré de −3, avec les exercices et leurs solutions entre les deux activités.", ajout: "2026-11-24" },
            { id: "4e-ch5-s7", type: "exos", titre: "Séance 7 — Remplacer la lettre", resume: "Le × caché et les parenthèses quand la valeur est négative, x² et −x pour x négatif, la balance pour tester une égalité, les programmes de calcul, puis des problèmes de températures, de plongée et de scores.", ajout: "2026-11-24" },
            { id: "4e-ch5-minijeux", type: "jeu", titre: "Mini-jeu — Sprint des relatifs", resume: "Calcul mental tiré au hasard : ajouter, soustraire, puis multiplier et diviser au fil du chapitre. Seul en 60 s ou au tableau.", ajout: "2026-11-23" },
            { id: "4e-ch5-arcade", type: "jeu", titre: "Mini-jeux — L'arcade des relatifs", resume: "Cinq jeux pour tout le chapitre : la banquise (tape le bon pingouin), le signe perdu, le train des signes, Fusionne ! pour les priorités et un bras de fer à deux.", ajout: "2026-12-08" }
          ]
        }
        ,{
          id: "4e-ch6", num: 6, exos: true, titre: "Égalité de Pythagore : reconnaître un triangle rectangle",
          resume: "Prouver qu'un triangle est rectangle, ou qu'il ne l'est pas, à partir des longueurs de ses côtés.",
          seances: [
            {
              titre: "Rectangle ou pas ?", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : 13², 6² + 8², (−4)² + 3, puis l'égalité de Pythagore à écrire sur un triangle tourné.",
                "Activité 1 : la corde de Nefer. Une corde fermée de 12 intervalles égaux, tendue en 3 – 4 – 5 : l'angle est droit, et 3² + 4² = 25 = 5². En 4 – 4 – 4 et en 2 – 5 – 5, pas d'angle droit et pas d'égalité.",
                "Exercices 1 et 2, tout de suite après : le tri de cinq triangles (dont un « presque égal »), puis des cordes de 24 et de 30 intervalles.",
                "Activité 2 : le piège du plus grand côté. La copie de Léo, avec les côtés dans le désordre, puis la méthode : repérer le plus grand côté, faire deux calculs séparés, comparer.",
                "Exercices 3 à 5, faits sur le cahier sans calculatrice : trouver le plus grand côté, les erreurs d'Inès et de Malo, le côté qui manque, et un « pour aller plus loin » sur la famille 3 – 4 – 5."
              ],
              ressources: ["4e-ch6-s1"],
              retenir: [
                "Pour savoir si un triangle est rectangle, on repère son **plus grand côté**.",
                "On calcule **séparément** le carré du plus grand côté et la somme des carrés des deux autres.",
                "**Égaux** : le triangle est rectangle. **Différents** : il ne l'est pas. « Presque égal » ne suffit pas."
              ],
              exemple: "5 ; 12 ; 13 : 13² = 169 et 5² + 12² = 25 + 144 = 169, le triangle est rectangle.",
              savoir: "dire si un triangle est rectangle à partir des longueurs de ses trois côtés, en isolant le plus grand côté."
            },
            {
              titre: "Prouver qu'il est rectangle", duree: "50 min",
              contenu: [
                "Flash : (−4) × (−6) − 30, −12 + 20 − 3, une fréquence en %, puis l'égalité de Pythagore à écrire sur un triangle RST.",
                "Activité 1 : le si et le alors échangent leur place. Le théorème de Pythagore découpé en deux étiquettes qu'on échange : c'est la réciproque. Le contre-exemple du chat montre qu'une réciproque n'est pas toujours vraie ; celle de Pythagore a été démontrée.",
                "Activité 2 : la rédaction de l'inspecteur, pas à pas. Sur deux triangles (8 ; 15 ; 17 puis des décimaux), le cahier se construit en cinq étapes : plus grand côté, d'une part, d'autre part, « on constate que », conclusion avec la réciproque.",
                "Exercices 1 à 3, sans calculatrice : la rédaction de l'inspecteur Équerre, avec un guide qui s'efface (rédaction à trous, début des phrases, aucune aide), puis la copie refusée de Sami.",
                "Activité 3 : où se cache l'angle droit ? Le triangle 3 – 4 – 5 tourne et se retourne : l'angle droit reste en face du plus grand côté. L'astuce de la lettre qui manque.",
                "Exercices 4 à 7, calculatrice autorisée : des longueurs décimales, l'étagère de Yanis, la voile d'Inaya (unités à convertir), le côté caché par le périmètre, et le mètre du menuisier."
              ],
              ressources: ["4e-ch6-s2"],
              retenir: [
                "Échanger le **si** et le **alors** d'une phrase, c'est écrire sa **réciproque**. Une réciproque n'est pas toujours vraie.",
                "**Réciproque du théorème de Pythagore** : si, dans un triangle ABC, BC² = AB² + AC², alors ce triangle est rectangle en A.",
                "L'angle droit est **en face du plus grand côté**."
              ],
              exemple: "Dans le triangle ABC, le plus grand côté est [BC]. D'une part, BC² = 10² = 100. D'autre part, AB² + AC² = 36 + 64 = 100. On constate que BC² = AB² + AC². D'après la réciproque du théorème de Pythagore, ABC est rectangle en A.",
              savoir: "rédiger la preuve qu'un triangle est rectangle avec la réciproque du théorème de Pythagore, et trouver le sommet de l'angle droit."
            },
            {
              titre: "L'œil ment", duree: "50 min",
              contenu: [
                "Accroche : un triangle 7 ; 24 ; 25,1 dessiné à l'échelle a l'air rectangle, et ne l'est pas (630,01 ≠ 625). Dans l'autre sens, un dessin de travers 15 ; 36 ; 39 est bien rectangle : seul le calcul décide.",
                "Activité 1 : la rédaction du « non », pas à pas. Sur deux triangles (7 ; 24 ; 25,1 puis des décimaux), le cahier se construit en six étapes : plus grand côté, d'une part, d'autre part, le signe ≠, puis deux conclusions : la version courte (attendue en 4e et en 3e) et la version contraposée (bonne habitude pour plus tard).",
                "Exercices 1 et 2, calculatrice autorisée : le pignon de la cabane (rédaction à trous, avec les deux conclusions d'un « non »), puis les deux fanions de Maya (début des phrases, un « oui » et un « non »).",
                "Activité 2 : pourquoi a-t-on le droit ? Réciproque et contraposée en cinq étapes, avec le sceptique qui cherche un contre-exemple, sur trois phrases (Wi-Fi et vidéo, le carré, Pythagore) : la réciproque n'est pas toujours vraie, la contraposée d'une phrase vraie l'est toujours.",
                "Exercice 3 et pour aller plus loin, sans aide : le vieux mur du verger (unités à convertir, les deux conclusions), puis la copie de Noa (le mauvais plus grand côté) et la longueur qui rend EFG rectangle."
              ],
              ressources: ["4e-ch6-s3"],
              retenir: [
                "Le dessin ne prouve rien : **seul le calcul décide**.",
                "Carré du plus grand côté **égal** à la somme des deux autres carrés : le triangle est rectangle. **Différent** : il ne l'est pas.",
                "Pour conclure « non », deux versions : **courte** (attendue en 4e et en 3e) ou **contraposée** (bonne habitude pour plus tard).",
                "La **contraposée** d'une phrase : on échange le si et le alors **et** on met un « non » partout. Elle est toujours vraie si la phrase l'est ; la réciproque, non."
              ],
              exemple: "Dans le triangle ABC, le plus grand côté est [BC]. D'une part, BC² = 2,6² = 6,76. D'autre part, AB² + AC² = 2,25 + 4 = 6,25. On constate que BC² ≠ AB² + AC². Version courte : l'égalité de Pythagore n'est pas vérifiée, donc ABC n'est pas rectangle. Version contraposée : d'après la contraposée du théorème de Pythagore, ABC n'est pas rectangle.",
              savoir: "rédiger la preuve qu'un triangle n'est pas rectangle, et distinguer la réciproque de la contraposée d'une phrase."
            },
            {
              titre: "Quel outil ?", duree: "50 min",
              contenu: [
                "Petit test A/B (12 min, calculatrice autorisée, quart de feuille imprimé) sur les séances 1 à 3 : écrire l'égalité de Pythagore et décider si un triangle est rectangle, sur 10.",
                "Activité : le même mât, deux histoires. Avant de calculer, l'aiguilleur se demande : que sait-on ? que cherche-t-on ? Avec un mât vertical, le cahier se construit en voie 1 (l'angle droit est annoncé, le câble mesure 3,7 m). Avec un câble mesuré à 3,8 m, il se construit en voie 2 (l'angle droit est la question, le mât penche), avec les deux conclusions.",
                "Échauffement, sans calculatrice : quatre problèmes à envoyer sur la bonne voie, dont un feu rouge où aucune voie ne marche. Pour aller plus loin : écrire deux énoncés pour un même triangle.",
                "Exercice 2 : le jardin du collège, trois questions qui alternent voie 1, voie 2 et voie 1, avec un guide qui s'efface."
              ],
              ressources: ["4e-ch6-s4"],
              retenir: [
                "L'aiguilleur se demande : **que sait-on ? que cherche-t-on ?**",
                "**Voie 1** : l'angle droit est annoncé, on cherche une longueur. On **calcule** avec le théorème de Pythagore.",
                "**Voie 2** : on connaît les trois longueurs, l'angle droit est la question. On **vérifie** : égalité vraie, réciproque ; égalité fausse, contraposée.",
                "Un angle qui « a l'air » droit n'est pas annoncé : **seul le calcul décide**."
              ],
              exemple: "Mât de 3,5 m, câble au sol à 1,2 m. Mât vertical : BC = 3,7 m (voie 1). Câble mesuré à 3,8 m : 3,8² ≠ 3,5² + 1,2², le mât n'est pas vertical (voie 2).",
              savoir: "choisir entre calculer une longueur et prouver ou réfuter qu'un triangle est rectangle, puis rédiger."
            },
            {
              titre: "Au chantier !", duree: "50 min",
              contenu: [
                "Flash de tête et boîte à outils : calculer un côté, prouver l'angle droit, le refuser, conclure par une phrase qui répond à la question.",
                "Cinq ceintures de cinq exercices, en autonomie sur téléphone : blanche et orange classiques, verte, marron et noire en situations de la vie courante (étagère, raccourci par le parc, module de skate, cerf-volant, échelle et gouttière…).",
                "Un exercice interactif par ceinture : la rédaction à remettre dans l'ordre, le détecteur d'équerre, la corde des arpenteurs, la bibliothèque à redresser, l'échelle à placer.",
                "La ceinture noire mélange le théorème et sa réciproque dans un même problème, type brevet."
              ],
              ressources: ["4e-ch6-s5"],
              retenir: [
                "Je repère le triangle à tester et son **plus grand côté**.",
                "Il manque une longueur ? Je la **calcule d'abord** avec le théorème de Pythagore.",
                "Deux calculs séparés, puis je compare : **=** rectangle (réciproque), **≠** pas rectangle.",
                "Je termine par une **phrase** qui répond à la question posée."
              ],
              exemple: "Échelle de 6,5 m, pied à 2,5 m, haut à 6 m : 6,5² = 42,25 = 2,5² + 6², le mur est vertical (réciproque). Pour atteindre 5,6 m : d² = 6,5² − 5,6² = 10,89, donc d = 3,3 m (théorème).",
              savoir: "résoudre un problème de la vie courante qui mélange le théorème de Pythagore et sa réciproque."
            }
          ],
          ressources: [
            { id: "4e-ch6-s1", type: "exos", titre: "Séance 1 — Rectangle ou pas ?", resume: "La corde à 12 nœuds de Nefer tendue en 3 – 4 – 5, 4 – 4 – 4 et 2 – 5 – 5, le piège du plus grand côté, puis des exercices corrigés : trier des triangles, les erreurs d'Inès et de Malo, le côté qui manque.", ajout: "2026-12-01" },
            { id: "4e-ch6-s2", type: "exos", titre: "Séance 2 — Prouver qu'il est rectangle", resume: "Le si et le alors qui échangent leur place : la réciproque du théorème de Pythagore. La rédaction de l'inspecteur Équerre avec un guide qui s'efface, l'angle droit en face du plus grand côté, puis des enquêtes à la calculatrice : étagère, voile, côté caché, mètre du menuisier.", ajout: "2026-12-01" },
            { id: "4e-ch6-s3", type: "exos", titre: "Séance 3 — L'œil ment", resume: "Un triangle qui a l'air rectangle et ne l'est pas, le sceptique à la loupe, la contraposée du théorème de Pythagore et deux façons de conclure « pas rectangle ». Réciproque ou contraposée sur des phrases de la vie courante, puis le vieux mur du verger et la copie de Noa.", ajout: "2026-12-01" },
            { id: "4e-ch6-lecon", type: "lecon", titre: "Leçon — Réciproque et contraposée de Pythagore", resume: "Les deux énoncés encadrés, les rédactions « il est rectangle » et « il n'est pas rectangle » pas à pas avec des triangles à changer, et le choix du bon outil.", ajout: "2026-12-02" },
            { id: "4e-ch6-s4", type: "exos", titre: "Séance 4 — Quel outil ?", resume: "Un petit test A/B, puis l'aiguilleur : calculer une longueur (voie 1) ou vérifier un angle droit (voie 2). Le même mât en deux histoires, quatre problèmes à aiguiller dont un feu rouge, puis le jardin du collège en trois questions. Avec corrections.", ajout: "2026-12-02" },
            { id: "4e-ch6-s5", type: "exos", titre: "Séance 5 — Au chantier !", resume: "Cinq ceintures, de la blanche à la noire, avec la charpentière : exercices classiques, puis problèmes de la vie courante illustrés et exercices interactifs (détecteur d'équerre, corde à 12 nœuds, bibliothèque et échelle à placer). La ceinture noire mélange théorème et réciproque. Avec corrections.", ajout: "2026-12-02" },
            { id: "4e-ch6-entrainement", type: "plus", titre: "Bilan Pythagore", resume: "50 exercices corrigés pour s'entraîner à la maison, du ★ au ★★★ : calculs, rédactions, problèmes de la vie courante et exercices interactifs (balance de Pythagore, géoplan, point qui glisse). Filtres par niveau, type et thème, nouvelles valeurs à chaque 🎲, progression et badges.", ajout: "2026-12-06" }
          ]
        }
        ,{
          id: "4e-ch7", num: 7, exos: true, prive: true, titre: "Expressions littérales",
          resume: "Écrire avec une lettre, réduire, développer, factoriser et démontrer avec des expressions simples.",
          seances: [
            {
              titre: "Écrire avec une lettre", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : (−6) × (−4), −9 + 15, 5x et x² pour une valeur négative, 25 % de 60 et l'hypoténuse d'un triangle 6 – 8.",
                "Activité 1 : la machine à nombres. Trois presses (+ 3, × 2, − 6) tapent le jeton qui passe sous elles. Avec 4, 10 et −2 on trouve 8, 20 et −4, puis la lettre n passe dans la machine et donne une seule ligne : (n + 3) × 2 − 6. La machine et le nombre de départ se règlent.",
                "Exercices 1 et 2 : du programme à la ligne avec n (l'ordre des étapes impose des parenthèses), puis la machine de Lina sur 2, 5, 0, −4 et 0,5.",
                "Activité 2 : le dictionnaire de la lettre. Double, triple, moitié, successeur, prédécesseur et carré de n, avec le × qui se cache et un nombre n qu'on change pour voir tout bouger. Piège classique : 3 + n n'est pas 3n.",
                "Exercices 3 à 5 : des mots à la lettre, la copie d'Inès (le double du successeur ou le successeur du double), les vignettes de la cour. Un défi ★★★ à la fin de chaque exercice, puis « Pour aller plus loin » : le terrain de Léo."
              ],
              ressources: ["4e-ch7-s1"],
              retenir: [
                "Une **lettre** représente un nombre quelconque : un programme de calcul s'écrit en **une seule ligne**.",
                "Entre un nombre et une lettre, le **× se cache** : 2 × n = 2n. Devant une parenthèse aussi : 2(n + 1).",
                "Le double : 2n. Le triple : 3n. La moitié : n ÷ 2. Le successeur : n + 1. Le prédécesseur : n − 1. Le carré : n².",
                "**3 + n n'est pas 3n.** L'ordre des étapes compte : on le marque avec des parenthèses."
              ],
              exemple: "Le successeur du double de n s'écrit 2n + 1. Pour n = 5, c'est 11, alors que le double du successeur, 2(n + 1), vaut 12.",
              savoir: "traduire des mots ou un programme de calcul en une expression avec une lettre."
            },
            {
              titre: "Réduire", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : (−7) × 3, −5 − 8, 4 − 3 × 2, 2x + 1 pour x = −3, 3 + n et 3n pour n = 4, et le côté d'un triangle rectangle d'hypoténuse 10.",
                "Activité 1 : les boîtes de Boxy. Des boîtes de longueur x qu'on range bout à bout : x + x = 2x, 3x + 2x = 5x, 5x − 2x = 3x. Trois cubes et une boîte ne se rangent pas ensemble : 3 + x ne se réduit pas. On ouvre les boîtes (x = 3 ou 5) pour vérifier.",
                "Exercices 1 et 2 : range les boîtes, puis le food-truck (des sandwichs à x € et des boissons à 2 €).",
                "Activité 2 : les carrés de Boxy. x × x est l'aire d'un carré : x², et non 2x. Le rectangle de 3x sur 2x se découpe en 6 carrés : 3x × 2x = 6x². Des boîtes et des carrés : 3x + 2x² ne se réduit pas.",
                "Exercices 3 à 5 : des produits à réduire, la copie de Malo (six réductions à corriger), la cour pavée. Un défi ★★★ à la fin de chaque exercice, puis « Pour aller plus loin » : le cadre photo."
              ],
              ressources: ["4e-ch7-s2"],
              retenir: [
                "**Réduire** une expression, c'est l'écrire plus courte sans changer sa valeur.",
                "Une somme : on regroupe ce qui est de la même sorte. x + x = 2x ; 3x + 2x = 5x ; 7x − 2x = 5x.",
                "Un produit : on multiplie les nombres, puis les x. x × x = x² ; 3x × 2x = 6x².",
                "**Ne se réduisent pas** : 3 + x et 3x + 2x². Et **x × x n'est pas 2x**."
              ],
              exemple: "3x + 7 + 2x = 5x + 7. Pour x = 2 : 6 + 7 + 4 = 17 et 10 + 7 = 17.",
              savoir: "réduire une somme ou un produit simple qui contient une lettre."
            },
            {
              titre: "Développer", duree: "50 min",
              contenu: [
                "Petit test sur la réduction (12 min, sans calculatrice).",
                "Activité 1 : la tournée de Basile. Trois maisons attendent chacune x cartes et 2 colis. L'apprenti facteur part avec 3x + 2 objets : deux maisons n'ont pas leurs colis. Firmin en prend 3x + 6. Donc 3(x + 2) = 3x + 6, avec deux flèches qui partent du facteur.",
                "Exercices 1 et 2 : fais la tournée, puis les tenues du club de hand.",
                "Activité 2 : coupe-colis. Un rectangle découpé en deux montre que x(x + 3) = x² + 3x. Une bande retirée montre que 4(x − 2) = 4x − 8.",
                "Exercices 3 et 4 : tournée de nuit (signe − et x²), puis calcul éclair (6 × 99, 36 × 11). Un défi ★★★ à la fin de chaque exercice, puis « Pour aller plus loin » : les deux jardins."
              ],
              ressources: ["4e-ch7-s3"],
              retenir: [
                "**Développer**, c'est enlever la parenthèse : le facteur multiplie **chaque** terme.",
                "k(a + b) = ka + kb et k(a − b) = ka − kb.",
                "Le facteur peut être une lettre : x(x + 3) = x² + 3x.",
                "**3(x + 2) n'est pas 3x + 2** : on n'oublie personne."
              ],
              exemple: "3(x + 2) = 3x + 6. Pour x = 5 : 3 × 7 = 21 et 15 + 6 = 21.",
              savoir: "développer une expression comme 3(x + 2), 4(x − 2) ou x(x + 3)."
            },
            {
              titre: "Factoriser", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : (−8) × 5, −12 + 7, développer 5(x + 2) et x(x − 4), le plus grand diviseur commun à 12 et 18, un triangle de côtés 3, 4 et 6 est-il rectangle ?",
                "Activité 1 : le carnet sous la neige. Les dimensions des papiers cadeaux sont effacées, on recolle les morceaux. Deux rectangles de hauteur 4 : 4x + 4y = 4(x + y). Puis deux rectangles de hauteur x : xy + 5x = x(y + 5).",
                "Exercices 1 et 2 : repère le facteur, puis calcul éclair (24 × 98 + 24 × 2).",
                "Activité 2 : le facteur se cache. On teste les hauteurs 2, 3 et 4 pour 4x + 12 = 4(x + 3). Puis x² + 5x = x(x + 5). Et le 1 à ne pas oublier : 5x + 5 = 5(x + 1).",
                "Exercices 3 et 4 : démasque le facteur, puis la soirée bowling. Un défi ★★★ à la fin de chaque exercice, puis « Pour aller plus loin » : la bordure du bassin."
              ],
              ressources: ["4e-ch7-s4"],
              retenir: [
                "**Factoriser**, c'est transformer une somme en **produit**. C'est l'inverse de développer.",
                "On cherche le **facteur commun** : ka + kb = k(a + b) et ka − kb = k(a − b).",
                "Le facteur commun peut être une lettre : x² + 5x = x(x + 5).",
                "**5x + 5 = 5(x + 1)** : on n'oublie pas le 1."
              ],
              exemple: "4x + 12 = 4 × x + 4 × 3 = 4(x + 3). On vérifie en développant.",
              savoir: "factoriser une expression comme 4x + 4y, 4x + 12 ou x² + 5x."
            },
            {
              titre: "Démontrer avec des lettres", duree: "50 min",
              contenu: [
                "Flash sans calculatrice : (−6) × (−7), −9 − 4, factoriser 6x + 18, réduire n + n + 1, les entiers qui suivent n, une baisse de 25 % sur 40 €.",
                "Activité 1 : le tour de Zélie. Toute la classe choisit un nombre, suit les étapes et trouve 3. Dans les coulisses, une enveloppe x et des jetons : x + 5, 2x + 10, 2x + 6, x + 3, puis 3. Avec une lettre, on prouve pour tous les nombres d'un coup.",
                "Exercices 1 et 2 : démonte le tour, puis le tour de Sami (il donne toujours le double).",
                "Activité 2 : l'escalier de Zélie. Trois entiers qui se suivent, trois colonnes de cubes. On déplace un cube : n + (n + 1) + (n + 2) = 3(n + 1). La preuve se rédige en quatre temps.",
                "Exercices 3 et 4 : cinq entiers à la suite, puis pair ou impair. Un défi ★★★ à la fin de chaque exercice, puis « Pour aller plus loin » : la magie du calendrier."
              ],
              ressources: ["4e-ch7-s5"],
              retenir: [
                "Des exemples **ne prouvent pas** qu'une règle est toujours vraie. Une **lettre** représente tous les nombres.",
                "Pour démontrer : je nomme, je calcule, je transforme, je conclus.",
                "Des entiers qui se suivent : n, n + 1, n + 2. Un nombre pair : 2n. Un nombre impair : 2n + 1.",
                "Un multiple de 3 s'écrit **3 × (un entier)** : on factorise."
              ],
              exemple: "n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1) : la somme de trois entiers qui se suivent est un multiple de 3.",
              savoir: "prouver avec une lettre qu'une règle est vraie pour tous les nombres."
            }
          ],
          ressources: [
            { id: "4e-ch7-s1", type: "exos", titre: "Séance 1 — Écrire avec une lettre", resume: "Une machine à presses qui tape le nombre qui passe, réglable, puis la lettre n qui décrit tout le programme en une ligne. Le dictionnaire de la lettre (double, triple, successeur, carré), le piège 3 + n et 3n, des exercices corrigés avec un défi à la fin de chacun.", ajout: "2026-12-18" },
            { id: "4e-ch7-s2", type: "exos", titre: "Séance 2 — Réduire", resume: "Les boîtes de Boxy, de longueur x inconnue, qu'on range bout à bout (3x + 2x = 5x), puis ses carrés x² : un rectangle de 3x sur 2x découpé en 6 carrés (3x × 2x = 6x²). Les pièges 3 + x, x × x et 3x + 2x², des exercices corrigés avec un défi à la fin de chacun.", ajout: "2026-12-18" },
            { id: "4e-ch7-s3", type: "exos", titre: "Séance 3 — Développer", resume: "La tournée du facteur : Basile oublie des colis (3x + 2), Firmin sert tout le monde, 3(x + 2) = 3x + 6. Puis un rectangle découpé pour x(x + 3) et 4(x − 2), du calcul éclair, des exercices corrigés avec un défi à la fin de chacun.", ajout: "2026-12-22" },
            { id: "4e-ch7-s4", type: "exos", titre: "Séance 4 — Factoriser", resume: "Le carnet du facteur est sous la neige : pour retrouver les dimensions, on recolle deux rectangles. 4x + 4y = 4(x + y) et xy + 5x = x(y + 5). Puis le facteur se cache dans 4x + 12, x² + 5x et 5x + 5, du calcul éclair, des exercices corrigés avec un défi à la fin de chacun.", ajout: "2026-12-22" },
            { id: "4e-ch7-s5", type: "exos", titre: "Séance 5 — Démontrer avec des lettres", resume: "Un tour de magie où tout le monde trouve 3, puis ses coulisses avec une enveloppe x et des jetons. L'escalier de cubes pour prouver que la somme de trois entiers qui se suivent est un multiple de 3, pair ou impair, la magie du calendrier. Avec corrections et un défi à la fin de chaque exercice.", ajout: "2026-12-22" },
            { id: "4e-ch7-lecon", type: "lecon", titre: "Leçon — Calculer avec des lettres", resume: "Le dictionnaire de la lettre, réduire, développer et factoriser : les règles encadrées, des boîtes et des rectangles qui bougent, et des valeurs à changer pour s'entraîner.", ajout: "2026-12-22" }
          ]
        }
        ,{
          id: "4e-ch8", num: 8, exos: true, prive: true, titre: "Thalès",
          resume: "Un petit triangle dans un grand, des droites parallèles et des longueurs proportionnelles.",
          seances: [
            {
              titre: "L'ombre de la pyramide", duree: "50 min",
              contenu: [
                "Pas d'automatisme : toute la séance est consacrée à la découverte, en salle informatique. Chaque activité validée ouvre la suivante.",
                "Activité 1 : le défi du pharaon. Thalès plante un bâton pour que les deux ombres finissent au même endroit : un petit triangle est caché dans un grand, avec deux côtés parallèles. Chacun parie sur la hauteur de la pyramide.",
                "Activité 2 : j'explore. Trois quotients à calculer (0,4 partout), puis un triangle à déformer et trois cas à relever. Activité 3 : je cherche la faille. L'égalité ne casse que si (MN) n'est plus parallèle à (BC).",
                "Activité 4 : je prouve. Le triangle est posé sur les lignes d'un cahier et recouvert de petits triangles identiques : 3/4 trois fois, puis 2/5 trois fois. On écrit l'égalité avec des blocs, dont deux pièges.",
                "Activité 5 : la hauteur de la pyramide en six petites questions, environ 150 m. Puis les exercices, avec l'égalité des quotients à trous : du petit au grand, l'arbre du collège et, pour aller plus loin, cacher la tour Eiffel avec un crayon. Un défi ★★★ à la fin de chacun."
              ],
              ressources: ["4e-ch8-s1-classe", "4e-ch8-s1"],
              retenir: [
                "**Théorème de Thalès :** Les points A, M, B et A, N, C sont alignés dans le même ordre. Si **(MN) et (BC) sont parallèles**, alors AM/AB = AN/AC = MN/BC.",
                "En haut : les côtés du petit triangle AMN. En bas : les côtés du grand triangle ABC.",
                "On passe du petit au grand en **multipliant** les trois côtés par le même nombre. On n'ajoute pas !",
                "Si (MN) et (BC) ne sont **pas** parallèles, l'égalité est fausse."
              ],
              exemple: "AM = 4, AN = 6, MN = 5 et AB = 12. On multiplie par 3, donc AC = 18 et BC = 15.",
              savoir: "expliquer pourquoi les trois quotients sont égaux, et dire à quelle condition."
            },
            {
              titre: "Écrire l'égalité des quotients", duree: "50 min",
              contenu: [
                "Flash : relatifs, réduire, tester une égalité, une fraction à compléter et la condition du théorème de Thalès.",
                "Activité 1 : Acro, le triangle danseur, se met sur la tête, et son égalité ne change pas. Puis la méthode en trois gestes sur d'autres lettres : le sommet commun, le petit puis le grand triangle, les trois quotients.",
                "Exercice 1, avec les couleurs : des trous à compléter, puis un cadre vide, puis une figure à retrouver à partir de l'égalité.",
                "Activité 2 : juste ou piège ? Cinq quotients veulent entrer dans l'égalité, on vote et on vérifie avec les longueurs.",
                "Exercice 2, sans les couleurs : écrire l'égalité tout seul, corriger l'erreur de Tom, trouver les trois égalités quand il y a trois parallèles. Pour aller plus loin : l'escabeau, sans figure. Un défi ★★★ à la fin de chacun."
              ],
              ressources: ["4e-ch8-s2"],
              retenir: [
                "**Geste 1 :** je repère le **sommet commun** aux deux triangles.",
                "**Geste 2 :** je repasse le **petit** triangle, puis le **grand** triangle.",
                "**Geste 3 :** j'écris les trois quotients, **petit côté sur grand côté**.",
                "**Piège :** le morceau entre les deux parallèles n'entre pas. Ce n'est un côté d'aucun des deux triangles."
              ],
              exemple: "Les points R, E, S et R, F, T sont alignés dans le même ordre, (EF) et (ST) sont parallèles : RE/RS = RF/RT = EF/ST.",
              savoir: "écrire seul l'égalité des quotients, quelles que soient les lettres et la position de la figure."
            },
            {
              titre: "Calculer une longueur", duree: "50 min",
              contenu: [
                "Petit test sur la séance 2 : l'égalité des quotients (12 min).",
                "Activité 1 : la rédaction, pas à pas. Le cahier se remplit ligne par ligne à côté de la figure : les points, les parallèles, l'égalité, les longueurs, le calcul, la vérification. Trois triangles au choix.",
                "Exercice 1 : une rédaction à trous, puis seulement les débuts de phrases.",
                "Activité 2 : le tremplin de Gaston, le bouledogue en skate. La planche plie : à quelle hauteur couper le poteau qui la soutient ?",
                "Exercice 2, sans aide : la mezzanine de la cabane et l'erreur de Lina. Pour aller plus loin : le théâtre d'ombres, sans figure. Un défi ★★★ à la fin de chacun."
              ],
              ressources: ["4e-ch8-s3"],
              retenir: [
                "Je rédige : les points, les parallèles, puis l'**égalité des trois quotients**.",
                "Je **remplace** par les longueurs connues et je **garde deux quotients** : celui que je cherche, et celui où je connais tout.",
                "Je multiplie les deux nombres **en diagonale**, je divise par **le troisième**.",
                "Je **vérifie** : un côté du petit triangle est plus court que celui du grand."
              ],
              exemple: "RE = 4 cm, RS = 10 cm, ST = 15 cm : 4/10 = EF/15, donc EF = 4 × 15 ÷ 10 = 6 cm.",
              savoir: "calculer une longueur avec le théorème de Thalès, en rédigeant tout seul."
            },
            {
              titre: "Le piège du petit bout", duree: "50 min",
              contenu: [
                "Flash : relatifs, réduire, développer, et deux longueurs à recoller ou à enlever sur un segment.",
                "Activité 1 : où est le piège ? AM et MB sont donnés, et le réflexe mène à un résultat impossible. On sort le petit triangle : [MB] n'est un côté d'aucun des deux. On recolle AB = AM + MB, puis on calcule. Ensuite, le cas où c'est MB que l'on cherche.",
                "Exercice 1 : une rédaction à trous, puis seulement les débuts de phrases.",
                "Activité 2 : la soirée ciné du collège. On recule l'écran : quelle hauteur d'écran commander ? Et de combien reculer pour remplir un écran prêté ?",
                "Exercice 2, sans aide : le télésiège et l'erreur de Tom. Pour aller plus loin : la largeur d'une rivière, sans figure. Un défi ★★★ à la fin de chacun."
              ],
              ressources: ["4e-ch8-s4"],
              retenir: [
                "J'écris l'égalité avec les **lettres** d'abord, avant de regarder les nombres.",
                "**Piège :** le petit bout MB n'est pas dans l'égalité.",
                "On me **donne** MB : je recolle, **AB = AM + MB**.",
                "On me **demande** MB : je calcule AB, puis j'enlève, **MB = AB − AM**."
              ],
              exemple: "AM = 3 cm, MB = 6 cm, BC = 12 cm : AB = 9 cm, puis 3/9 = MN/12, donc MN = 4 cm.",
              savoir: "repérer le petit bout, et trouver la longueur dont l'égalité a besoin."
            },
            {
              titre: "Les ceintures de Thalès", duree: "50 min",
              contenu: [
                "Flash : relatifs, développer et réduire, des carrés, des quotients égaux.",
                "Activité : le toit du dojo. Une poutre et un poteau à changer : Pythagore ou Thalès ? On enchaîne les deux théorèmes.",
                "Vingt exercices en autonomie, rangés en cinq ceintures. Chacun choisit son niveau, rédige dans son cahier et tape ses résultats.",
                "Blanche : je repère. Orange : je calcule. Verte : j'évite le petit bout. Marron : j'analyse un problème. Noire : j'enchaîne Thalès et Pythagore."
              ],
              ressources: ["4e-ch8-s5"],
              retenir: [
                "**Pythagore :** un triangle rectangle, je connais deux côtés.",
                "**Thalès :** deux triangles emboîtés, avec deux droites parallèles.",
                "Il manque une longueur pour utiliser l'un ? L'autre peut la donner.",
                "Deux droites verticales sont parallèles."
              ],
              exemple: "ABC est rectangle en C, AC = 4 m et BC = 3 m : AB = 5 m avec Pythagore. Si AM = 2 m, alors 2/5 = MN/3, donc MN = 1,2 m avec Thalès.",
              savoir: "choisir entre Pythagore et Thalès, et résoudre un problème en plusieurs étapes."
            }
          ],
          ressources: [
            // lieu : « classe » ou « maison » → deux cartes bien distinctes dans la séance (voir lien() dans index.html)
            { id: "4e-ch8-s1-classe", type: "classe", lieu: "classe", titre: "Séance 1 en classe — L'ombre de la pyramide", resume: "Cinq activités à valider l'une après l'autre, puis les exercices, avec des astuces mais sans solution.", ajout: "2026-12-23" },
            { id: "4e-ch8-s1", type: "exos", lieu: "maison", titre: "Séance 1 à la maison — L'ombre de la pyramide", resume: "Toute la séance à refaire à son rythme, avec les solutions de toutes les activités et des exercices.", ajout: "2026-12-23" },
            { id: "4e-ch8-s2", type: "exos", titre: "Séance 2 — Écrire l'égalité des quotients", resume: "Acro, le triangle danseur, se met sur la tête : son égalité ne change pas. La méthode en trois gestes, le jeu « juste ou piège ? », puis des figures tournées avec de moins en moins d'aide. Avec corrections et un défi à la fin de chaque exercice.", ajout: "2026-12-23" },
            { id: "4e-ch8-s3", type: "exos", titre: "Séance 3 — Calculer une longueur", resume: "La rédaction complète, ligne par ligne, puis le tremplin de Gaston, le bouledogue en skate. Ensuite des exercices avec de moins en moins d'aide. Avec corrections et un défi à la fin de chaque exercice.", ajout: "2026-12-24" },
            { id: "4e-ch8-s4", type: "exos", titre: "Séance 4 — Le piège du petit bout", resume: "Une longueur de l'énoncé n'entre pas dans l'égalité : apprends à la repérer. Puis la soirée ciné du collège avec Pop, le télésiège et la rivière. Avec corrections et un défi à la fin de chaque exercice.", ajout: "2026-12-24" },
            { id: "4e-ch8-s5", type: "exos", titre: "Séance 5 — Les ceintures de Thalès", resume: "Répare le toit du dojo avec Miso, le chat judoka. Puis vingt exercices en autonomie, de la ceinture blanche à la ceinture noire, où Thalès et Pythagore se mélangent.", ajout: "2026-12-24" },
            { id: "4e-ch8-lecon", type: "lecon", titre: "Leçon — Le théorème de Thalès", resume: "L'énoncé encadré, l'égalité des trois quotients en trois gestes, la rédaction complète ligne par ligne, le piège du petit bout, et Pythagore ou Thalès ? Des figures à bouger et des valeurs à changer pour s'entraîner.", ajout: "2026-12-24" }
          ]
        }
        ,{
          id: "4e-ch9", num: 9, prive: true, titre: "Équations",
          resume: "Trouver un nombre inconnu : on fait le même geste des deux côtés du signe égal.",
          seances: [
            {
              titre: "Résoudre une équation", duree: "50 min",
              contenu: [
                "Flash : relatifs, remplacer une lettre, décimaux, tester une égalité et un petit Pythagore.",
                "Activité 1 : le ticket du snack. Un prix est effacé, on le trouve de tête, puis on traduit le ticket : x + 3 = 9. On teste des valeurs sur la balance, on voit pourquoi ça ne suffit pas toujours, puis la règle : le même geste des deux côtés.",
                "Activité 2 : les places de ciné, 5x = 35. On partage en cinq parts égales : on divise des deux côtés.",
                "Exercices 1 et 2 : compléter puis tracer les flèches, corriger les copies de Tom et de Léa.",
                "Activité 3 : la soirée laser game, 5x + 3 = 38. Deux gestes, deux paires de flèches. Puis les exercices 3 et 4 et, pour aller plus loin, les casiers. Un défi ★★★ à la fin de chacun."
              ],
              ressources: ["4e-ch9-s1"],
              retenir: [
                "Une **équation** est une égalité avec un nombre inconnu. La lettre s'appelle l'**inconnue**.",
                "Une **solution** est une valeur de l'inconnue qui rend l'égalité vraie. **Résoudre**, c'est trouver toutes les solutions.",
                "On fait le **même geste des deux côtés**. On l'écrit sur deux flèches, une de chaque côté.",
                "Le plus simple : d'abord on retire le nombre seul, ensuite on divise.",
                "**Piège :** 5x, c'est 5 × x. On divise par 5, on ne retire pas 5."
              ],
              exemple: "5x + 3 = 38. On retire 3 : 5x = 35. On divise par 5 : x = 7. On vérifie : 5 × 7 + 3 = 38.",
              savoir: "résoudre x + 3 = 9, 5x = 35 et 5x + 3 = 38, avec les flèches, puis vérifier."
            },
            {
              titre: "Rédiger une résolution", duree: "50 min",
              contenu: [
                "Flash : relatifs, réduire, une équation de la séance 1 et un petit Pythagore. À la place : le téléphone de Sami, s'il n'a pas été fait.",
                "Activité 1 : le matatu, 5x + 40 = 240. La rédaction complète en quatre parties : ce que représente x, la résolution avec les flèches, la vérification, la phrase de réponse. Puis l'exercice 1.",
                "Activité 2 : l'eau du safari, 5x − 7 = 3. On remet 7 litres des deux côtés : c'est l'opération inverse. Puis les exercices 2 et 3 (la copie de Tom).",
                "Activité 3 : la nuit au mont Kenya, 4x + 2 = 0. La solution est un nombre négatif. Puis l'exercice 4 et, pour aller plus loin, Celsius ou Fahrenheit. Un défi ★★★ à la fin de chacun."
              ],
              ressources: ["4e-ch9-s2"],
              retenir: [
                "Je dis ce que représente x, je résous, je vérifie, je réponds par une phrase.",
                "Une équation a deux **membres** : un à gauche du signe =, un à droite.",
                "Pour défaire une opération, je fais l'**opération inverse** des deux côtés.",
                "**Piège :** pour défaire − 7, j'ajoute 7.",
                "La solution peut être un nombre négatif."
              ],
              exemple: "5x − 7 = 3. On ajoute 7 : 5x = 10. On divise par 5 : x = 2. On vérifie : 5 × 2 − 7 = 3.",
              savoir: "résoudre 5x + 40 = 240, 5x − 7 = 3 et 4x + 2 = 0, avec une rédaction complète."
            },
            {
              titre: "Résoudre avec x des deux côtés", duree: "50 min",
              contenu: [
                "Petit test sur la séance 2.",
                "Activité 1 : quel vélo louer ? Deux boutiques, deux tarifs : 5x = 4x + 3. L'inconnue est des deux côtés : on retire 4x de chaque côté. Puis l'exercice 1.",
                "Activité 2 : les bougies du canal, 10x + 3 = 5x + 38. On garde les x d'un seul côté, puis on retrouve une équation de la séance 1.",
                "Exercices 2 et 3 : des x partout, puis deux bougies qui brûlent. Pour aller plus loin : quand les °C et les °F affichent le même nombre. Un défi ★★★ à la fin de chacun."
              ],
              ressources: ["4e-ch9-s3"],
              retenir: [
                "x peut être dans les **deux membres**. Je retire le même nombre de x des deux côtés.",
                "L'ordre : les x d'un seul côté, puis je retire le nombre seul, puis je divise.",
                "Je vérifie en calculant **chaque membre séparément**.",
                "**Piège :** 3x − 2x = x, et pas 1."
              ],
              exemple: "10x + 3 = 5x + 38. On retire 5x : 5x + 3 = 38. On retire 3 : 5x = 35. On divise par 5 : x = 7. On vérifie : 10 × 7 + 3 = 73 et 5 × 7 + 38 = 73.",
              savoir: "résoudre 5x = 4x + 3 et 10x + 3 = 5x + 38, avec les flèches, puis vérifier chaque membre."
            },
            {
              titre: "S'entraîner à résoudre", duree: "50 min",
              contenu: [
                "Flash : relatifs, une équation à solution négative, réduire, développer et un petit Pythagore.",
                "Activité 1 : retrouver x en entier. Une part de x vaut 3 : x ÷ 4 = 3. Sur la balance, on multiplie par 4 à gauche pour refaire x, donc aussi à droite. Puis deux gestes : x ÷ 3 + 2 = 7.",
                "La montée du temple : 25 équations sur 5 niveaux, du plus simple au plus difficile. On en résout un maximum dans le temps restant. Un défi ★ à la fin de chaque niveau, trois défis au sommet."
              ],
              ressources: ["4e-ch9-s4"],
              retenir: [
                "x ÷ 4, c'est **un quart de x**. On l'écrit aussi avec une fraction : x au-dessus, 4 en dessous.",
                "Pour défaire une division par 4, je **multiplie par 4** des deux côtés.",
                "S'il y a un nombre seul, je le retire d'abord.",
                "L'ordre : je développe, je mets les x d'un seul côté, je retire le nombre seul, je divise ou je multiplie, je vérifie."
              ],
              exemple: "x ÷ 5 + 6 = 10. On retire 6 : x ÷ 5 = 4. On multiplie par 5 : x = 20. On vérifie : 20 ÷ 5 + 6 = 10.",
              savoir: "résoudre x ÷ 4 = 3 et x ÷ 3 + 2 = 7, et choisir les bons gestes pour toutes sortes d'équations."
            },
            {
              titre: "Mettre en équation", duree: "50 min",
              contenu: [
                "Flash : relatifs, x ÷ 5 = −3, et traduire avec x (le double de x, 5 de moins que x, le périmètre d'un carré).",
                "Activité 1 : les assiettes de sushis. 11 assiettes en tout, 3 dorées de plus que de rouges. On choisit x, on écrit l'autre quantité avec x, puis l'équation. On vérifie dans l'énoncé.",
                "Exercices 1 et 2 : quatre histoires à associer à leur équation, puis le tatami et la randonnée.",
                "Au brevet : deux exercices d'après de vrais sujets, le smartphone (Asie 2026) et les deux figures (Centres étrangers 2019). Pour aller plus loin : les biscuits des cerfs, avec une correction animée. Un défi ★★★ à la fin de chaque exercice."
              ],
              ressources: ["4e-ch9-s5"],
              retenir: [
                "Je **choisis x** et j'écris ce qu'il représente.",
                "J'écris les autres quantités **avec x**.",
                "Je traduis l'énoncé par une **équation**, puis je la résous.",
                "Je vérifie **dans l'énoncé** et je réponds par une phrase.",
                "**Piège :** « 3 de moins que x », c'est x − 3, et pas 3 − x."
              ],
              exemple: "11 assiettes, 3 dorées de plus que de rouges. x : le nombre de rouges. x + x + 3 = 11, donc 2x + 3 = 11, 2x = 8 et x = 4. Il y a 4 rouges et 7 dorées. On vérifie : 4 + 7 = 11.",
              savoir: "traduire un problème par une équation, la résoudre et répondre par une phrase."
            }
          ],
          ressources: [
            { id: "4e-ch9-s1", type: "exos", titre: "Séance 1 — Résoudre une équation", resume: "Trois tickets de caisse avec un prix effacé, une balance, des boîtes et des pièces : on construit l'équation, puis on la résout avec une flèche de chaque côté. Avec corrections et un défi à la fin de chaque exercice.", ajout: "2026-12-27" },
            { id: "4e-ch9-s2", type: "exos", titre: "Séance 2 — Rédiger une résolution", resume: "Le road trip de M. Lorenzini passe par le Kenya : des trajets en matatu, l'eau du safari et une nuit au mont Kenya. On rédige une résolution complète, puis on apprend à défaire une soustraction et à trouver une solution négative. Avec corrections et un défi à la fin de chaque exercice.", ajout: "2026-12-27" },
            { id: "4e-ch9-s3", type: "exos", titre: "Séance 3 — Résoudre avec x des deux côtés", resume: "M. Lorenzini loue un vélo, puis éclaire le canal avec des bougies. L'inconnue est maintenant des deux côtés du signe égal : on la garde d'un seul côté, avec les flèches. Avec corrections et un défi à la fin de chaque exercice.", ajout: "2026-12-28" },
            { id: "4e-ch9-s4", type: "exos", titre: "Séance 4 — S'entraîner à résoudre", resume: "On connaît un quart de x : comment retrouver x en entier ? Sur la balance, on multiplie des deux côtés. Puis la montée du temple : 25 équations de plus en plus difficiles, à résoudre au maximum dans le temps donné. Avec la correction rédigée de chaque équation et des défis.", ajout: "2026-12-28" },
            { id: "4e-ch9-s5", type: "exos", titre: "Séance 5 — Mettre en équation", resume: "Au Japon, M. Lorenzini compte ses assiettes de sushis : on choisit x, on écrit l'autre quantité avec x, puis l'équation. Quatre histoires, un tatami, une randonnée, puis deux exercices d'après de vrais sujets de brevet. Pour aller plus loin : les biscuits des cerfs. Avec corrections et un défi à la fin de chaque exercice.", ajout: "2026-12-28" },
            { id: "4e-ch9-lecon", type: "lecon", titre: "Leçon — Les équations", resume: "Les définitions, la propriété et la méthode en cinq étapes, avec un exemple rédigé pour chaque cas. Une balance à tester et des valeurs à changer pour s'entraîner.", ajout: "2026-12-31" }
          ]
        }
      ]
    }
    ,{
      id: "3e", nom: "3e", couleur: "bleu",
      accroche: "Thalès, fonctions, probabilités, trigonométrie",
      bientot: true,
      chapitres: []
    }
  ],

  /* ESCAPE GAMES — le bloc « Escape games » de l'accueil (page #escape), triés par niveau.
     Pour en ajouter un :
     1. Dépose sa page dans  pages/<id>/index.html
     2. Ajoute une ligne ici :
          { id: "nom-du-dossier", niveau: "6e", titre: "…", resume: "…", duree: "50 min", ajout: "2026-11-16" }
        « niveau » : "6e", "5e", "4e" ou "3e". « duree » et « ajout » sont facultatifs.
     Escape game pas encore fait en classe : ajoute  prive: true  (même mot de passe que les chapitres réservés ; la page du jeu est aussi protégée).
     Un niveau sans escape game affiche « Bientôt ». */
  escapes: [
    { id: "dernier-signal", niveau: "6e", titre: "Dernier Signal", resume: "Cinq équipages réparent leur vaisseau salle par salle pour rallumer le réacteur.", duree: "50 min", ajout: "2026-11-16" },
    { id: "gardiens-du-temps", niveau: "6e", titre: "Les Gardiens du temps", resume: "Équipe Soleil contre équipe Lune… ou plutôt avec : six ateliers chacune, des dates d'un côté, des chiffres de l'autre, une seule frise de l'histoire des maths à réparer ensemble.", duree: "50 min", ajout: "2026-11-25" },
    { id: "dernier-signal-pythagore", niveau: "4e", titre: "Dernier Signal · Opération Pythagore", resume: "Cinq équipages, un téléphone par groupe : réparer le vaisseau salle par salle avec les pourcentages, les grandeurs, la divisibilité et Pythagore.", duree: "50 min", ajout: "2026-11-16" }
  ]
};
/* ---- Chapitres réservés (prive: true) : masqués tant que le mot de passe n'a pas été saisi ---- */
(function () {
  var CODE = "159951", ouvert = false;
  try { ouvert = localStorage.getItem("prof") === "1"; } catch (e) {}
  window.SITE_PROF = ouvert;
  window.SITE_ouvrir = function (mdp) {
    if (String(mdp || "").trim().toLowerCase() !== CODE) return false;
    try { localStorage.setItem("prof", "1"); } catch (e) {}
    return true;
  };
  window.SITE_verrouiller = function () { try { localStorage.removeItem("prof"); } catch (e) {} };
  /* Escape games réservés (prive: true) : même mot de passe ; masqués de la liste tant qu'il n'a pas été saisi. */
  (function (S) {
    var E = S.escapes || [];
    S.escapesVerrous = [];
    if (ouvert) { E.forEach(function (e) { if (e.prive) e.titre += " (réservé)"; }); return; }
    S.escapesVerrous = E.filter(function (e) { return e.prive; });
    S.escapes = E.filter(function (e) { return !e.prive; });
  })(window.SITE);
  window.SITE.niveaux.forEach(function (n) {
    if (n.evaluations && !ouvert) n.evaluations = n.evaluations.filter(function (e) { return !e.prive; });
    n.verrous = [];
    if (ouvert) { n.chapitres.forEach(function (c) { if (c.prive) c.titre += " (réservé)"; }); return; }
    var garde = [], prec = null;
    n.chapitres.forEach(function (c) {
      if (c.prive) n.verrous.push({ id: c.id, num: c.num, titre: c.titre, apres: prec });
      else { garde.push(c); prec = c.id; }
    });
    n.chapitres = garde;
  });
})();
