/* =========================================================
   AVATAR, POINTS, TITRES ET VESTIAIRE (pages « Exercices »)
   Styles : assets/avatar.css — Utilisé par assets/exercices.js

   LES POINTS
     Un exercice vérifié, réussi sans avoir ouvert la correction, rapporte une seule fois :
       blanche 5 · jaune 10 · verte 15 · bleue 20 · noire 25 (24/12/2026 : ×5, sinon presque rien n'était achetable)
     Chaque ceinture gagnée ajoute un bonus : 25 · 50 · 75 · 100 · 125 (fonction bonus).
     Le défi de la semaine ajoute 10 points par marche, + 25 si les cinq sont réussies (pointsDefi, dans ascension.js).
     Objectif d'Antho : un élève sérieux toute l'année finit « full légendaire » (une légendaire dans chacun des
     18 rayons qui en ont : 7 170 points au moins). Repère : 4 ceintures et tous leurs exercices = 650 points par chapitre,
     soit 7 800 en 12 chapitres. Si le nombre de chapitres est très différent, ajuster VAL, pas les prix.
     Recalculés à partir de la progression (maths-ceintures). Une ceinture gagnée vaut au moins
     ses 5 exercices (codes d'avant le 24/12/2026 : ils ne gardaient que les ceintures).
     Total gagné → TITRES (jamais perdus). Solde = total gagné − prix des objets achetés.

   L'AVATAR (en pied, fille ou garçon — repères communs : voir « LE CORPS »)
     Gratuit : fille/garçon, peau, coupe, couleur des cheveux, couleur des yeux.
     Le reste s'achète au vestiaire, en 4 raretés : commun, rare, épique, légendaire.
     Certains objets sont en édition limitée (achetables seulement pendant une période).
     Trois tenues enregistrées (o.looks) ; collections (COLLECS) : titre et socle, déduits des objets possédés.
     Vitrine de la semaine : 6 objets à −20 % (o.promo = objets payés à ce prix) ; coloris des habits de mode (o.col).
     Sauvegarde : localStorage « maths-avatar » ; les objets achetés partent dans le code de
     sauvegarde (assets/ascension.js lit « own »). Aucune donnée nominative.

   ⚠ Le numéro « n » d'un objet est écrit dans les codes de sauvegarde :
     ne jamais le changer ni le réutiliser. Nouvel objet : prendre le numéro suivant (le plus grand + 1).
   ========================================================= */
(function () {
  "use strict";

  var BASE6 = (function () { var c = typeof document !== "undefined" && document.currentScript && document.currentScript.src; return c ? c.replace(/[^\/]*$/, "") + "avatar/" : "assets/avatar/"; })();

  var VAL = [5, 10, 15, 20, 25];
  var PREF = { B: 0, J: 1, V: 2, C: 3, N: 4 };

  var TITRES = [
    { p: 0, t: "Novice" }, { p: 75, t: "Curieux du calcul" }, { p: 250, t: "Pro du calcul" },
    { p: 600, t: "As des nombres" }, { p: 1200, t: "Stratège" }, { p: 2000, t: "Tête chercheuse" },
    { p: 3200, t: "Virtuose" }, { p: 4800, t: "Génie en herbe" }, { p: 6500, t: "Légende du collège" },
    { p: 8500, t: "Mythe vivant" }
  ];

  /* ---------------- gratuit ---------------- */
  var PEAUX = ["#fde4d3", "#f4cba9", "#e2aa84", "#c78a62", "#96623f", "#603c28"];
  var COUPES = ["Courts", "Raie de côté", "Rasés", "Afro", "Bouclés", "Carré", "Longs", "Queue de cheval", "Chignon", "Tresses"];
  var CHEVEUX = [{ c: "#221914", t: "Noirs" }, { c: "#4b301f", t: "Bruns" }, { c: "#7d5131", t: "Châtains" }, { c: "#b4562b", t: "Roux" }, { c: "#dcb66b", t: "Blonds" }];
  var YEUX = [{ c: "#5a3a20", t: "Marron" }, { c: "#8b5d2c", t: "Noisette" }, { c: "#4d8a4b", t: "Verts" }, { c: "#3d7ec9", t: "Bleus" }, { c: "#7a8796", t: "Gris" }];

  /* ---------------- raretés ---------------- */
  var RARETES = {
    c: { nom: "Commun", ordre: 0 },
    r: { nom: "Rare", ordre: 1 },
    e: { nom: "Épique", ordre: 2 },
    l: { nom: "Légendaire", ordre: 3 }
  };

  /* z : zone agrandie dans les vignettes du rayon (voir ZONES) */
  var RAYONS = [
    { id: "coiffure", nom: "Coupes", ico: "💇", z: "tete" },
    { id: "haut", nom: "Hauts", ico: "👕", z: "buste" },
    { id: "bas", nom: "Bas", ico: "👖", z: "jambes" },
    { id: "chaussures", nom: "Chaussures", ico: "👟", z: "pieds" },
    { id: "tete", nom: "Tête", ico: "🧢", z: "tete" },
    { id: "lunettes", nom: "Lunettes", ico: "🕶️", z: "visage" },
    { id: "collier", nom: "Cou", ico: "📿", z: "cou" },
    { id: "boucles", nom: "Oreilles", ico: "💎", z: "visage" },
    { id: "montre", nom: "Montres", ico: "⌚", z: "poignetG" },
    { id: "bracelet", nom: "Bracelets", ico: "🔗", z: "poignetD" },
    { id: "bague", nom: "Bagues", ico: "💍", z: "main" },
    { id: "sac", nom: "Sacs", ico: "👜", z: "buste" },
    { id: "breloque", nom: "Breloques", ico: "🧸", z: "hanche" },
    { id: "main", nom: "Dans la main", ico: "📱", z: "mainG" },
    { id: "ami", nom: "Compagnons", ico: "🐾", z: "tout" },
    { id: "fond", nom: "Fonds", ico: "🖼️", z: "tout" },
    { id: "effet", nom: "Effets", ico: "✨", z: "tout" },
    { id: "cadre", nom: "Cadres", ico: "🔲", z: "tout" },
    { id: "teinture", nom: "Teintures", ico: "🎨", z: "tete" }
  ];
  var RAYON = {};
  RAYONS.forEach(function (r) { RAYON[r.id] = r; });

  /* lim : édition limitée, achetable du jour « du » au jour « au » (MMJJ, peut passer le 1er janvier) */
  var NOEL = { du: 1201, au: 106, txt: "décembre" };
  var OBJETS = [
    /* hauts */
    { id: "h-tshirt", r: "haut", t: "T-shirt blanc", q: "c", p: 0 },
    { n: 1, id: "h-bleu", r: "haut", t: "T-shirt bleu", q: "c", p: 10 },
    { n: 2, id: "h-rouge", r: "haut", t: "T-shirt rouge", q: "c", p: 10 },
    { n: 3, id: "h-mariniere", r: "haut", t: "Marinière", q: "c", p: 20 },
    { n: 4, id: "h-sweat", r: "haut", t: "Sweat à capuche", q: "c", p: 25 },
    { n: 5, id: "h-carreaux", r: "haut", t: "Chemise à carreaux", q: "c", p: 30 },
    { n: 6, id: "h-jean", r: "haut", t: "Veste en jean", q: "r", p: 50 },
    { n: 7, id: "h-cravate", r: "haut", t: "Chemise et cravate", q: "r", p: 55 },
    { n: 8, id: "h-maillot", r: "haut", t: "Maillot π", q: "r", p: 60 },
    { n: 9, id: "h-doudoune", r: "haut", t: "Doudoune", q: "r", p: 80 },
    { n: 10, id: "h-noel", r: "haut", t: "Pull de Noël", q: "e", p: 120, lim: NOEL },
    { n: 11, id: "h-aviateur", r: "haut", t: "Blouson d'aviateur", q: "e", p: 140 },
    { n: 12, id: "h-fractale", r: "haut", t: "Sweat fractale", q: "e", p: 160 },
    { n: 13, id: "h-astronaute", r: "haut", t: "Combinaison spatiale", q: "e", p: 200 },
    { n: 14, id: "h-mage", r: "haut", t: "Cape du mage", q: "l", p: 400 },
    { n: 15, id: "h-armure", r: "haut", t: "Armure de chevalier", q: "l", p: 450 },
    { n: 16, id: "h-lumiere", r: "haut", t: "Veste de lumière", q: "l", p: 550 },
    /* bas */
    { id: "b-jean", r: "bas", t: "Jean bleu", q: "c", p: 0 },
    { n: 17, id: "b-jogging", r: "bas", t: "Jogging", q: "c", p: 15 },
    { n: 18, id: "b-short", r: "bas", t: "Short", q: "c", p: 15 },
    { n: 19, id: "b-jupe", r: "bas", t: "Jupe plissée", q: "c", p: 20 },
    { n: 20, id: "b-cargo", r: "bas", t: "Pantalon cargo", q: "c", p: 30 },
    { n: 21, id: "b-noir", r: "bas", t: "Jean noir déchiré", q: "r", p: 45 },
    { n: 22, id: "b-ecossais", r: "bas", t: "Pantalon écossais", q: "r", p: 60 },
    { n: 23, id: "b-paillettes", r: "bas", t: "Jupe à paillettes", q: "e", p: 150 },
    { n: 24, id: "b-spatial", r: "bas", t: "Pantalon spatial", q: "e", p: 170 },
    { n: 25, id: "b-or", r: "bas", t: "Pantalon d'or", q: "l", p: 380 },
    /* chaussures */
    { id: "s-blanches", r: "chaussures", t: "Baskets blanches", q: "c", p: 0 },
    { n: 26, id: "s-rouges", r: "chaussures", t: "Baskets rouges", q: "c", p: 15 },
    { n: 27, id: "s-toile", r: "chaussures", t: "Toiles montantes", q: "c", p: 20 },
    { n: 28, id: "s-bottines", r: "chaussures", t: "Bottines", q: "c", p: 25 },
    { n: 29, id: "s-pluie", r: "chaussures", t: "Bottes de pluie", q: "r", p: 45 },
    { n: 30, id: "s-montantes", r: "chaussures", t: "Baskets montantes", q: "r", p: 70 },
    { n: 31, id: "s-led", r: "chaussures", t: "Baskets lumineuses", q: "e", p: 160 },
    { n: 32, id: "s-chevalier", r: "chaussures", t: "Solerets de chevalier", q: "e", p: 180 },
    { n: 33, id: "s-ailees", r: "chaussures", t: "Sandales ailées", q: "l", p: 450 },
    /* tête */
    { n: 34, id: "t-bandeau", r: "tete", t: "Bandeau de sport", q: "c", p: 10 },
    { n: 35, id: "t-bonnet", r: "tete", t: "Bonnet", q: "c", p: 15 },
    { n: 36, id: "t-casquette", r: "tete", t: "Casquette", q: "c", p: 15 },
    { n: 37, id: "t-envers", r: "tete", t: "Casquette à l'envers", q: "c", p: 20 },
    { n: 38, id: "t-bob", r: "tete", t: "Bob", q: "c", p: 20 },
    { n: 39, id: "t-noel", r: "tete", t: "Bonnet de Noël", q: "r", p: 40, lim: NOEL },
    { n: 40, id: "t-beret", r: "tete", t: "Béret", q: "r", p: 45 },
    { n: 41, id: "t-fleur", r: "tete", t: "Serre-tête fleur", q: "r", p: 50 },
    { n: 42, id: "t-chat", r: "tete", t: "Oreilles de chat", q: "r", p: 60 },
    { n: 43, id: "t-cowboy", r: "tete", t: "Chapeau de cow-boy", q: "e", p: 130 },
    { n: 44, id: "t-laurier", r: "tete", t: "Laurier d'or", q: "e", p: 150 },
    { n: 45, id: "t-magicien", r: "tete", t: "Chapeau de magicien", q: "e", p: 170 },
    { n: 46, id: "t-couronne", r: "tete", t: "Couronne royale", q: "l", p: 400 },
    { n: 47, id: "t-aureole", r: "tete", t: "Auréole de lumière", q: "l", p: 500 },
    /* lunettes */
    { n: 48, id: "l-rondes", r: "lunettes", t: "Lunettes rondes", q: "c", p: 10 },
    { n: 49, id: "l-carrees", r: "lunettes", t: "Lunettes carrées", q: "c", p: 15 },
    { n: 50, id: "l-soleil", r: "lunettes", t: "Lunettes de soleil", q: "r", p: 45 },
    { n: 51, id: "l-3d", r: "lunettes", t: "Lunettes 3D", q: "r", p: 50 },
    { n: 52, id: "l-etoiles", r: "lunettes", t: "Lunettes étoiles", q: "r", p: 55 },
    { n: 53, id: "l-aviateur", r: "lunettes", t: "Aviateur dorées", q: "e", p: 150 },
    { n: 54, id: "l-neon", r: "lunettes", t: "Visière néon", q: "l", p: 380 },
    /* cou */
    { n: 55, id: "c-echarpe", r: "collier", t: "Écharpe", q: "c", p: 15 },
    { n: 56, id: "c-pendentif", r: "collier", t: "Pendentif", q: "c", p: 20 },
    { n: 57, id: "c-noeud", r: "collier", t: "Nœud papillon", q: "r", p: 40 },
    { n: 58, id: "c-casque", r: "collier", t: "Casque audio", q: "r", p: 70 },
    { n: 59, id: "c-chaine", r: "collier", t: "Chaîne en or", q: "e", p: 130 },
    { n: 60, id: "c-medaille", r: "collier", t: "Médaille d'or", q: "e", p: 180 },
    { n: 61, id: "c-diamant", r: "collier", t: "Collier π en diamant", q: "l", p: 350 },
    /* boucles d'oreilles */
    { n: 62, id: "o-puces", r: "boucles", t: "Puces argentées", q: "c", p: 10 },
    { n: 63, id: "o-creoles", r: "boucles", t: "Créoles dorées", q: "r", p: 40 },
    { n: 64, id: "o-etoiles", r: "boucles", t: "Pendantes étoiles", q: "r", p: 55 },
    { n: 65, id: "o-perles", r: "boucles", t: "Perles", q: "e", p: 130 },
    { n: 66, id: "o-diamants", r: "boucles", t: "Diamants", q: "l", p: 350 },
    /* montres (poignet gauche) */
    { n: 67, id: "m-noire", r: "montre", t: "Montre noire", q: "c", p: 20 },
    { n: 68, id: "m-sport", r: "montre", t: "Montre de sport", q: "c", p: 30 },
    { n: 69, id: "m-connectee", r: "montre", t: "Montre connectée", q: "r", p: 70 },
    { n: 70, id: "m-or", r: "montre", t: "Montre en or", q: "e", p: 160 },
    { n: 71, id: "m-diamants", r: "montre", t: "Montre à diamants", q: "l", p: 400 },
    /* bracelets (poignet droit) */
    { n: 72, id: "r-bresilien", r: "bracelet", t: "Bracelet brésilien", q: "c", p: 10 },
    { n: 73, id: "r-perles", r: "bracelet", t: "Bracelet de perles", q: "c", p: 15 },
    { n: 74, id: "r-argent", r: "bracelet", t: "Jonc d'argent", q: "r", p: 50 },
    { n: 75, id: "r-gourmette", r: "bracelet", t: "Gourmette en or", q: "e", p: 140 },
    { n: 76, id: "r-arcenciel", r: "bracelet", t: "Bracelet arc-en-ciel", q: "l", p: 350 },
    /* bagues (main droite) */
    { n: 77, id: "g-argent", r: "bague", t: "Anneau d'argent", q: "c", p: 15 },
    { n: 78, id: "g-or", r: "bague", t: "Anneau d'or", q: "r", p: 45 },
    { n: 79, id: "g-saphir", r: "bague", t: "Bague saphir", q: "r", p: 60 },
    { n: 80, id: "g-chevaliere", r: "bague", t: "Chevalière π", q: "e", p: 150 },
    { n: 81, id: "g-diamant", r: "bague", t: "Bague diamant", q: "l", p: 380 },
    /* compagnons */
    { n: 82, id: "a-poussin", r: "ami", t: "Poussin", q: "r", p: 60 },
    { n: 83, id: "a-chat", r: "ami", t: "Chat", q: "r", p: 90 },
    { n: 84, id: "a-hibou", r: "ami", t: "Hibou", q: "e", p: 150 },
    { n: 85, id: "a-perroquet", r: "ami", t: "Perroquet", q: "e", p: 180 },
    { n: 86, id: "a-robot", r: "ami", t: "Petit robot", q: "e", p: 200 },
    { n: 87, id: "a-dragon", r: "ami", t: "Dragon", q: "l", p: 500 },
    { n: 88, id: "a-phenix", r: "ami", t: "Phénix", q: "l", p: 600 },
    /* fonds */
    { id: "f-uni", r: "fond", t: "Bleu doux", q: "c", p: 0 },
    { n: 89, id: "f-menthe", r: "fond", t: "Menthe", q: "c", p: 10 },
    { n: 90, id: "f-peche", r: "fond", t: "Pêche", q: "c", p: 10 },
    { n: 91, id: "f-lavande", r: "fond", t: "Lavande", q: "c", p: 10 },
    { n: 92, id: "f-carreaux", r: "fond", t: "Cahier à carreaux", q: "c", p: 20 },
    { n: 93, id: "f-montgolfiere", r: "fond", t: "Montgolfière", q: "r", p: 60 },
    { n: 94, id: "f-plage", r: "fond", t: "Plage", q: "r", p: 70 },
    { n: 95, id: "f-coucher", r: "fond", t: "Coucher de soleil", q: "r", p: 70 },
    { n: 96, id: "f-nuit", r: "fond", t: "Nuit étoilée", q: "r", p: 80 },
    { n: 97, id: "f-sierpinski", r: "fond", t: "Triangle de Sierpinski", q: "e", p: 150 },
    { n: 98, id: "f-aurore", r: "fond", t: "Aurore boréale", q: "e", p: 160 },
    { n: 99, id: "f-espace", r: "fond", t: "Espace", q: "e", p: 180 },
    { n: 100, id: "f-filantes", r: "fond", t: "Pluie d'étoiles filantes", q: "l", p: 400 },
    { n: 101, id: "f-mandelbrot", r: "fond", t: "Ensemble de Mandelbrot", q: "l", p: 500 },
    /* effets */
    { n: 102, id: "e-etincelles", r: "effet", t: "Étincelles", q: "e", p: 200 },
    { n: 103, id: "e-aura", r: "effet", t: "Aura dorée", q: "l", p: 400 },
    { n: 104, id: "e-orbite", r: "effet", t: "Orbite des maths", q: "l", p: 600 },
    /* cadres */
    { n: 105, id: "k-bois", r: "cadre", t: "Cadre en bois", q: "c", p: 20 },
    { n: 106, id: "k-argent", r: "cadre", t: "Cadre d'argent", q: "r", p: 60 },
    { n: 107, id: "k-or", r: "cadre", t: "Cadre d'or", q: "e", p: 180 },
    { n: 108, id: "k-arcenciel", r: "cadre", t: "Cadre arc-en-ciel", q: "l", p: 450 },
    /* teintures */
    { n: 109, id: "d-rose", r: "teinture", t: "Cheveux roses", q: "r", p: 50 },
    { n: 110, id: "d-bleu", r: "teinture", t: "Cheveux bleus", q: "r", p: 50 },
    { n: 111, id: "d-vert", r: "teinture", t: "Cheveux verts", q: "r", p: 50 },
    { n: 112, id: "d-violet", r: "teinture", t: "Cheveux violets", q: "r", p: 50 },
    { n: 113, id: "d-argent", r: "teinture", t: "Cheveux argentés", q: "e", p: 150 },
    { n: 114, id: "d-arcenciel", r: "teinture", t: "Cheveux arc-en-ciel", q: "l", p: 400 },
    /* --- ajouts : tendances ados (déc. 2026) --- */
    /* coupes payantes */
    { n: 115, id: "p-rideau", r: "coiffure", t: "Frange rideau", q: "c", p: 30 },
    { n: 116, id: "p-couettes", r: "coiffure", t: "Couettes", q: "c", p: 30 },
    { n: 117, id: "p-fade", r: "coiffure", t: "Dégradé, dessus texturé", q: "r", p: 60 },
    { n: 118, id: "p-demi", r: "coiffure", t: "Demi-attache avec nœud", q: "r", p: 60 },
    { n: 119, id: "p-boxer", r: "coiffure", t: "Tresses plaquées", q: "r", p: 70 },
    { n: 120, id: "p-ondules", r: "coiffure", t: "Mi-longs ondulés", q: "e", p: 130 },
    { n: 121, id: "p-wolf", r: "coiffure", t: "Wolf cut", q: "e", p: 150 },
    { n: 122, id: "p-lorenzini", r: "coiffure", t: "Coupe M. Lorenzini", q: "l", p: 350 },
    /* vêtements */
    { n: 123, id: "h-oversize", r: "haut", t: "Hoodie oversize lilas", q: "c", p: 30 },
    { n: 124, id: "h-denim", r: "haut", t: "Chemise en jean", q: "r", p: 60 },
    { n: 125, id: "h-moumoute", r: "haut", t: "Veste moumoute", q: "r", p: 75 },
    { n: 126, id: "h-strass", r: "haut", t: "T-shirt à strass", q: "e", p: 140 },
    { n: 127, id: "b-baggy", r: "bas", t: "Jean baggy", q: "c", p: 25 },
    { n: 128, id: "b-midi", r: "bas", t: "Jupe midi en jean", q: "r", p: 50 },
    { n: 129, id: "b-parachute", r: "bas", t: "Pantalon parachute", q: "r", p: 60 },
    { n: 130, id: "s-retro", r: "chaussures", t: "Baskets rétro en daim", q: "r", p: 60 },
    { n: 131, id: "s-strass", r: "chaussures", t: "Baskets à strass", q: "e", p: 170 },
    /* tête, lunettes, bijoux */
    { n: 132, id: "t-pince", r: "tete", t: "Pince à cheveux", q: "c", p: 15 },
    { n: 133, id: "t-cagoule", r: "tete", t: "Cagoule en tricot", q: "c", p: 30 },
    { n: 134, id: "t-trucker", r: "tete", t: "Casquette trucker", q: "r", p: 45 },
    { n: 135, id: "l-ovales", r: "lunettes", t: "Petites lunettes ovales", q: "r", p: 45 },
    { n: 136, id: "l-strass", r: "lunettes", t: "Lunettes papillon à strass", q: "e", p: 160 },
    { n: 137, id: "c-broche", r: "collier", t: "Broche fleur", q: "c", p: 20 },
    { n: 138, id: "c-xxl", r: "collier", t: "Chaîne XXL", q: "e", p: 170 },
    { n: 139, id: "o-filaires", r: "boucles", t: "Écouteurs filaires", q: "r", p: 50 },
    { n: 140, id: "r-chouchou", r: "bracelet", t: "Chouchou au poignet", q: "c", p: 10 },
    { n: 141, id: "r-stack", r: "bracelet", t: "Stack de perles dorées", q: "r", p: 60 },
    { n: 142, id: "g-empilees", r: "bague", t: "Bagues empilées", q: "r", p: 55 },
    /* sacs, breloques, objets dans la main */
    { n: 143, id: "sa-banane", r: "sac", t: "Sac banane", q: "c", p: 25 },
    { n: 144, id: "sa-mini", r: "sac", t: "Mini sac bandoulière", q: "r", p: 55 },
    { n: 145, id: "sa-dos", r: "sac", t: "Sac à dos menthe", q: "r", p: 70 },
    { n: 146, id: "q-pi", r: "breloque", t: "Porte-clés π", q: "c", p: 15 },
    { n: 147, id: "q-nuage", r: "breloque", t: "Nuage en peluche", q: "r", p: 50 },
    { n: 148, id: "q-monstre", r: "breloque", t: "Petit monstre poilu", q: "r", p: 70 },
    { n: 149, id: "q-etoile", r: "breloque", t: "Étoile dorée", q: "e", p: 150 },
    { n: 150, id: "q-monstreor", r: "breloque", t: "Petit monstre en or", q: "l", p: 400 },
    { n: 151, id: "m-gourde", r: "main", t: "Gourde XXL", q: "c", p: 25 },
    { n: 152, id: "m-clapet", r: "main", t: "Smartphone pliant", q: "c", p: 30 },
    { n: 153, id: "m-jetable", r: "main", t: "Appareil photo jetable", q: "r", p: 50 },
    { n: 154, id: "m-phone", r: "main", t: "Smartphone et coque à breloques", q: "r", p: 60 },
    { n: 155, id: "m-console", r: "main", t: "Console portable", q: "e", p: 140 },
    { n: 156, id: "e-aurafarming", r: "effet", t: "Aura farming", q: "e", p: 220 },
    /* --- ajouts : ambiance jeux vidéo et contes (déc. 2026) --- */
    /* pixels et cubes */
    { n: 157, id: "h-pixel", r: "haut", t: "T-shirt cœur pixel", q: "c", p: 25 },
    { n: 158, id: "l-pixel", r: "lunettes", t: "Lunettes pixel", q: "r", p: 55 },
    { n: 159, id: "t-pixel", r: "tete", t: "Casquette 8 bits", q: "r", p: 50 },
    { n: 160, id: "a-gelee", r: "ami", t: "Cube de gelée", q: "r", p: 80 },
    { n: 161, id: "f-cubes", r: "fond", t: "Monde en cubes", q: "r", p: 80 },
    { n: 162, id: "e-coeurs", r: "effet", t: "Cœurs de vie", q: "e", p: 200 },
    /* style battle royale */
    { n: 163, id: "h-camo", r: "haut", t: "Veste camouflage", q: "r", p: 70 },
    { n: 164, id: "t-masque", r: "tete", t: "Masque de ski néon", q: "r", p: 60 },
    { n: 165, id: "m-talkie", r: "main", t: "Talkie-walkie", q: "c", p: 30 },
    { n: 166, id: "q-top1", r: "breloque", t: "Badge Top 1", q: "e", p: 150 },
    { n: 167, id: "f-zone", r: "fond", t: "La zone se resserre", q: "e", p: 170 },
    { n: 168, id: "e-parachute", r: "effet", t: "Parachute arc-en-ciel", q: "l", p: 450 },
    /* style conte de fées */
    { n: 169, id: "t-fleurs", r: "tete", t: "Couronne de fleurs", q: "r", p: 60 },
    { n: 170, id: "t-diademe", r: "tete", t: "Diadème de conte", q: "e", p: 160 },
    { n: 171, id: "m-baguette", r: "main", t: "Baguette étoilée", q: "r", p: 70 },
    { n: 172, id: "f-chateau", r: "fond", t: "Château enchanté", q: "e", p: 180 },
    { n: 173, id: "e-fee", r: "effet", t: "Poussière de fée", q: "e", p: 220 },
    { n: 174, id: "s-verre", r: "chaussures", t: "Souliers de verre", q: "l", p: 400 },
    { n: 175, id: "a-licorne", r: "ami", t: "Licorne", q: "l", p: 500 },
    /* --- ajouts : tendances et références actuelles (déc. 2026) --- */
    { n: 176, id: "h-67", r: "haut", t: "T-shirt 6-7", q: "c", p: 30 },
    { n: 177, id: "h-survet", r: "haut", t: "Veste de survêt' zippée", q: "r", p: 65 },
    { n: 178, id: "h-foot", r: "haut", t: "Maillot de foot n°10", q: "r", p: 60 },
    { n: 179, id: "h-sansmanches", r: "haut", t: "Doudoune sans manches", q: "r", p: 75 },
    { n: 180, id: "h-varsity", r: "haut", t: "Veste universitaire", q: "e", p: 150 },
    { n: 181, id: "h-polo", r: "haut", t: "Polo rayé vintage", q: "c", p: 30 },
    { n: 182, id: "b-jorts", r: "bas", t: "Jorts (short en jean long)", q: "c", p: 25 },
    { n: 183, id: "b-survet", r: "bas", t: "Bas de survêt' assorti", q: "c", p: 25 },
    { n: 184, id: "b-cuir", r: "bas", t: "Pantalon effet cuir", q: "r", p: 70 },
    { n: 185, id: "s-sabots", r: "chaussures", t: "Sabots à breloques", q: "r", p: 60 },
    { n: 186, id: "s-chunky", r: "chaussures", t: "Baskets chunky", q: "r", p: 70 },
    { n: 187, id: "s-claquettes", r: "chaussures", t: "Claquettes-chaussettes", q: "c", p: 20 },
    { n: 188, id: "t-gaming", r: "tete", t: "Casque gaming RGB", q: "e", p: 150 },
    { n: 189, id: "t-pecheur", r: "tete", t: "Bonnet de pêcheur", q: "c", p: 20 },
    { n: 190, id: "t-bandana", r: "tete", t: "Bandana", q: "c", p: 15 },
    { n: 191, id: "l-rect", r: "lunettes", t: "Lunettes fines rectangulaires", q: "r", p: 55 },
    { n: 192, id: "o-sansfil", r: "boucles", t: "Écouteurs sans fil", q: "c", p: 25 },
    { n: 193, id: "c-perles", r: "collier", t: "Collier de perles", q: "r", p: 55 },
    { n: 194, id: "m-gobelet", r: "main", t: "Gobelet XXL à paille", q: "r", p: 55 },
    { n: 195, id: "m-matcha", r: "main", t: "Matcha glacé", q: "c", p: 25 },
    { n: 196, id: "m-dubai", r: "main", t: "Chocolat de Dubaï", q: "r", p: 60 },
    { n: 197, id: "m-manette", r: "main", t: "Manette de jeu", q: "r", p: 70 },
    { n: 198, id: "m-ballon", r: "main", t: "Ballon de foot", q: "c", p: 25 },
    { n: 199, id: "sa-sacoche", r: "sac", t: "Sacoche", q: "c", p: 30 },
    { n: 200, id: "e-plusaura", r: "effet", t: "+1000 aura", q: "e", p: 200 },
    { n: 201, id: "f-setup", r: "fond", t: "Setup gaming", q: "r", p: 80 },
    { n: 202, id: "f-stade", r: "fond", t: "Stade un soir de finale", q: "e", p: 170 },
    { n: 203, id: "f-concert", r: "fond", t: "Concert", q: "e", p: 180 },
    { n: 204, id: "a-capybara", r: "ami", t: "Capybara", q: "r", p: 90 },
    /* --- ajouts : lot mode (déc. 2026) — vestiaire garçon et fille, et nouvelles légendes --- */
    { n: 205, id: "h-colroule", r: "haut", t: "Pull col roulé torsadé", q: "c", p: 35 },
    { n: 206, id: "h-lin", r: "haut", t: "Chemise en lin ouverte", q: "c", p: 35 },
    { n: 207, id: "h-cardigan", r: "haut", t: "Cardigan aux cerises", q: "c", p: 35 },
    { n: 208, id: "h-claudine", r: "haut", t: "Blouse col Claudine", q: "c", p: 30 },
    { n: 209, id: "h-blazer", r: "haut", t: "Blazer ajusté", q: "r", p: 75 },
    { n: 210, id: "h-trench", r: "haut", t: "Trench", q: "r", p: 85 },
    { n: 211, id: "h-tweed", r: "haut", t: "Veste en tweed", q: "e", p: 150 },
    { n: 212, id: "h-bomber", r: "haut", t: "Bomber en satin brodé", q: "e", p: 150 },
    { n: 213, id: "h-galaxie", r: "haut", t: "Veste galaxie", q: "l", p: 480 },
    { n: 214, id: "h-dragon", r: "haut", t: "Kimono du dragon d'or", q: "l", p: 520 },
    { n: 215, id: "h-bal", r: "haut", t: "Robe de bal aurore", q: "l", p: 550 },
    { n: 216, id: "h-hermine", r: "haut", t: "Manteau royal d'hermine", q: "l", p: 600 },
    { n: 217, id: "b-costume", r: "bas", t: "Pantalon de costume", q: "c", p: 30 },
    { n: 218, id: "b-chino", r: "bas", t: "Chino à revers", q: "c", p: 25 },
    { n: 219, id: "b-tennis", r: "bas", t: "Jupe de tennis plissée", q: "c", p: 25 },
    { n: 220, id: "b-large", r: "bas", t: "Pantalon large à pinces", q: "r", p: 60 },
    { n: 221, id: "b-fleurie", r: "bas", t: "Jupe longue fleurie", q: "r", p: 65 },
    { n: 222, id: "b-nebuleuse", r: "bas", t: "Pantalon nébuleuse", q: "l", p: 420 },
    { n: 223, id: "b-cristal", r: "bas", t: "Jupe de cristal", q: "l", p: 450 },
    { n: 224, id: "s-ballerines", r: "chaussures", t: "Ballerines à nœud", q: "c", p: 20 },
    { n: 225, id: "s-mocassins", r: "chaussures", t: "Mocassins en cuir", q: "r", p: 55 },
    { n: 226, id: "s-maryjane", r: "chaussures", t: "Babies vernies", q: "r", p: 55 },
    { n: 227, id: "s-chelsea", r: "chaussures", t: "Chelsea boots", q: "r", p: 70 },
    { n: 228, id: "s-cavalieres", r: "chaussures", t: "Bottes cavalières", q: "e", p: 150 },
    { n: 229, id: "s-etoile", r: "chaussures", t: "Baskets d'étoile filante", q: "l", p: 450 },
    /* --- ajouts v13 (15 déc. 2026) : épiques et légendaires travaillés --- */
    { n: 230, id: "h-metal", r: "haut", t: "Doudoune métallisée", q: "e", p: 160 },
    { n: 231, id: "b-techwear", r: "bas", t: "Cargo techwear à sangles", q: "e", p: 150 },
    { n: 232, id: "m-skate", r: "main", t: "Skateboard décoré", q: "e", p: 170 },
    { n: 233, id: "h-hoodie-dragon", r: "haut", t: "Hoodie dragon", q: "e", p: 180 },
    { n: 234, id: "a-axolotl", r: "ami", t: "Axolotl", q: "e", p: 190 },
    { n: 235, id: "h-samourai", r: "haut", t: "Armure de samouraï", q: "l", p: 520 },
    { n: 236, id: "e-ailes", r: "effet", t: "Ailes de lumière", q: "l", p: 600 },
    { n: 237, id: "m-sabre", r: "main", t: "Sabre lumineux", q: "l", p: 480 },
    { n: 238, id: "a-kitsune", r: "ami", t: "Kitsune à neuf queues", q: "l", p: 650 },
    /* lot 5c : décor — 20 fonds, 8 effets, 4 cadres */
    { n: 239, id: "f-millimetre", r: "fond", t: "Papier millimétré", q: "c", p: 20 },
    { n: 240, id: "f-tableau", r: "fond", t: "Tableau noir", q: "c", p: 25 },
    { n: 241, id: "f-pois", r: "fond", t: "Pois pastel", q: "c", p: 15 },
    { n: 242, id: "f-rayures", r: "fond", t: "Rayures bonbon", q: "c", p: 15 },
    { n: 243, id: "f-foret", r: "fond", t: "Forêt de sapins", q: "r", p: 70 },
    { n: 244, id: "f-ville", r: "fond", t: "Ville la nuit", q: "r", p: 80 },
    { n: 245, id: "f-cerisiers", r: "fond", t: "Cerisiers en fleurs", q: "r", p: 80 },
    { n: 246, id: "f-marin", r: "fond", t: "Fond marin", q: "r", p: 80 },
    { n: 247, id: "f-chalet", r: "fond", t: "Chalet sous la neige", q: "r", p: 80 },
    { n: 248, id: "f-skatepark", r: "fond", t: "Skatepark", q: "r", p: 70 },
    { n: 249, id: "f-escher", r: "fond", t: "Cubes en trompe-l'œil", q: "e", p: 150 },
    { n: 250, id: "f-volcan", r: "fond", t: "Volcan en éruption", q: "e", p: 170 },
    { n: 251, id: "f-synthwave", r: "fond", t: "Rétro néon", q: "e", p: 180 },
    { n: 252, id: "f-torii", r: "fond", t: "Torii au crépuscule", q: "e", p: 170 },
    { n: 253, id: "f-jungle", r: "fond", t: "Temple dans la jungle", q: "e", p: 170 },
    { n: 254, id: "f-pyramides", r: "fond", t: "Désert et pyramides", q: "e", p: 160 },
    { n: 255, id: "f-nombre-or", r: "fond", t: "Spirale d'or", q: "l", p: 450 },
    { n: 256, id: "f-trounoir", r: "fond", t: "Trou noir", q: "l", p: 500 },
    { n: 257, id: "f-iles", r: "fond", t: "Îles flottantes", q: "l", p: 450 },
    { n: 258, id: "f-koch", r: "fond", t: "Flocons de Koch", q: "l", p: 420 },
    { n: 259, id: "e-bulles", r: "effet", t: "Bulles de savon", q: "r", p: 90 },
    { n: 260, id: "e-notes", r: "effet", t: "Notes de musique", q: "r", p: 90 },
    { n: 261, id: "e-flocons", r: "effet", t: "Flocons de neige", q: "r", p: 100 },
    { n: 262, id: "e-petales", r: "effet", t: "Pluie de pétales", q: "e", p: 200 },
    { n: 263, id: "e-eclairs", r: "effet", t: "Aura électrique", q: "e", p: 220 },
    { n: 264, id: "e-chiffres", r: "effet", t: "Pluie de chiffres", q: "e", p: 220 },
    { n: 265, id: "e-flammes", r: "effet", t: "Aura de flammes", q: "l", p: 550 },
    { n: 266, id: "e-galaxie", r: "effet", t: "Galaxie tournante", q: "l", p: 600 },
    { n: 267, id: "k-photo", r: "cadre", t: "Photo scotchée", q: "c", p: 25 },
    { n: 268, id: "k-pixel", r: "cadre", t: "Cadre pixel", q: "r", p: 60 },
    { n: 269, id: "k-givre", r: "cadre", t: "Cadre de givre", q: "e", p: 170 },
    { n: 270, id: "k-celeste", r: "cadre", t: "Cadre céleste", q: "l", p: 450 }
  ];
  var PAR_ID = {}, PAR_N = {};
  OBJETS.forEach(function (o) { PAR_ID[o.id] = o; if (o.n) PAR_N[o.n] = o; });
  /* =========================================================
     COLORIS DES HABITS DE MODE (v35)
     Un habit acheté se porte dans tous ses coloris : choix gratuit, aucun numéro d'objet utilisé.
     COLORIS[id] = [{ t: nom, v: [couleurs du dessin, dans l'ordre lu par le « case » de l'habit] }], le 1er = l'habit d'origine.
     o.col = { id: rang } (rang 0 absent) ; cfg.col de même. Gardé sur l'appareil, comme la position et l'expression.
     ⚠ Ne jamais changer l'ORDRE des coloris (code de la galerie) : ajouter à la fin, 10 au plus.
     ========================================================= */
  var COLORIS = {
    /* maille, contour, force des reflets */
    "h-colroule": [{ t: "Écru", v: ["#efe6d4", "#9a8a6a", 1] }, { t: "Bordeaux", v: ["#8a2b3c", "#3d0e17", .3] }, { t: "Sapin", v: ["#35654f", "#14291f", .3] }, { t: "Noir", v: ["#34353d", "#0d0d10", .22] }],
    "h-lin": [{ t: "Sauge", v: ["#b7c8a2", "#5c6e45"] }, { t: "Ciel", v: ["#a9c8e6", "#456a90"] }, { t: "Terracotta", v: ["#dc9470", "#8a4a2c"] }, { t: "Sable", v: ["#dfcba2", "#85704a"] }],
    "h-cardigan": [{ t: "Rose", v: ["#f3b6c6", "#a65d78"] }, { t: "Lilas", v: ["#cbbaee", "#6d5a9c"] }, { t: "Vanille", v: ["#f6e6bd", "#9a7f45"] }, { t: "Menthe", v: ["#b3dec8", "#4a8468"] }],
    /* blouse, contour, fronces, poignets, nœud, bord du nœud, centre du nœud, reflet des nervures */
    "h-claudine": [{ t: "Blanc", v: ["#fdfcf8", "#a9a49a", "#e7e3d8", "#f0ece2", "#2f3c6e", "#1a2450", "#3d4c86", 1] }, { t: "Ciel", v: ["#c3d9f0", "#6f8cae", "#a5c1de", "#f7f9fc", "#2f3c6e", "#1a2450", "#3d4c86", 1] },
      { t: "Rose", v: ["#f7cfd9", "#b07a8a", "#e6b2c0", "#fff5f7", "#8a1f3a", "#4a0a1c", "#b23a58", 1] }, { t: "Noir", v: ["#2b2b33", "#0c0c10", "#15151b", "#f6f5f1", "#17171c", "#000000", "#3a3a44", .3] }],
    /* tissu, contour, boutons, bord des boutons, pochette, bord de la pochette */
    "h-blazer": [{ t: "Marine", v: ["#25305a", "#0d1330", "#1a1f3a", "#4a5478", "#e8c0c8", "#9a5a68"] }, { t: "Noir", v: ["#2a2a31", "#08080b", "#15151a", "#5a5a66", "#f4f4f1", "#9a9aa2"] },
      { t: "Bordeaux", v: ["#74233a", "#320a16", "#d9b45a", "#7a5a14", "#f3e3c4", "#a08650"] }, { t: "Camel", v: ["#bf9160", "#63431f", "#5a3a1e", "#8e6a42", "#33508a", "#16264c"] }],
    /* tissu, contour, boutons, bord des boutons, boucles */
    "h-trench": [{ t: "Beige", v: ["#cdb28a", "#7a6240", "#4a3622", "#2a1e12", "#3a2a18"] }, { t: "Noir", v: ["#36373f", "#0b0b0e", "#15151a", "#000000", "#d4b46a"] },
      { t: "Kaki", v: ["#858a60", "#3c3f26", "#3e2c1a", "#1e140a", "#2e2010"] }, { t: "Marine", v: ["#34456c", "#121a30", "#d4b46a", "#7a5a14", "#d4b46a"] }],
    /* fond, contour, fil clair, fil foncé, 2 points, galon, tresse du galon */
    "h-tweed": [{ t: "Rose", v: ["#e2b9c4", "#8a4f62", "#fff4f6", "#9a3e64", "#6a4fb0", "#ffd1dc", "#fbf3e6", "#2a1e2a"] }, { t: "Bleu", v: ["#b4c9e8", "#46608e", "#f4f9ff", "#3a5c9c", "#2a8a8a", "#dbe9ff", "#fbf9f2", "#1b2850"] },
      { t: "Noir", v: ["#3c3c44", "#0c0c10", "#f2f2f2", "#0e0e12", "#8a8a94", "#c9c9d0", "#f8f6f0", "#101014"] }, { t: "Crème", v: ["#efe4ce", "#8e7a55", "#ffffff", "#c09a58", "#a86a4a", "#fffaf0", "#2a2420", "#d9b45a"] }],
    /* satin, contour, rayures */
    "h-bomber": [{ t: "Émeraude", v: ["#1f5a43", "#0b2219", "#f08a2a"] }, { t: "Noir", v: ["#292a33", "#08080b", "#e0b23a"] }, { t: "Bordeaux", v: ["#7d2038", "#2e0812", "#f3c14b"] }, { t: "Rose", v: ["#e08fb0", "#7e3a58", "#8e2f58"] }],
    "b-costume": [{ t: "Gris", v: ["#6d7482", "#2c313b"] }, { t: "Noir", v: ["#303139", "#0a0a0d"] }, { t: "Marine", v: ["#2f3e68", "#10182e"] }, { t: "Camel", v: ["#b89062", "#5c4224"] }],
    "b-chino": [{ t: "Beige", v: ["#d6bf94", "#8a7650"] }, { t: "Kaki", v: ["#858a60", "#3f4228"] }, { t: "Marine", v: ["#33426a", "#121a30"] }, { t: "Brique", v: ["#b0563c", "#5c2415"] }],
    /* pli foncé, pli clair, trait, liserés, tissu, contour, ceinture */
    "b-tennis": [{ t: "Blanc", v: ["#eceef3", "#fdfdfd", "#c3c8d4", "#24305a", "#fbfbfb", "#a9b0bf", "#d5d9e2"] }, { t: "Marine", v: ["#263358", "#33426c", "#161f3c", "#f6f6f2", "#2e3c64", "#10172e", "#1d2848"] },
      { t: "Rose", v: ["#efafc1", "#f8c6d3", "#d288a0", "#ffffff", "#f5bccb", "#a85c76", "#e39db2"] }, { t: "Noir", v: ["#26262c", "#35353d", "#101014", "#f6f6f2", "#2e2e35", "#08080a", "#1a1a1f"] }],
    /* tissu, contour, boutons, reflet du pli */
    "b-large": [{ t: "Crème", v: ["#ece2cd", "#9a8a6a", "#c9b48a", .45] }, { t: "Noir", v: ["#34353d", "#0b0b0e", "#8a8a94", .16] }, { t: "Chocolat", v: ["#6b4a38", "#2c1a10", "#c9a878", .2] }, { t: "Sauge", v: ["#aab894", "#56603f", "#e6e0c8", .35] }],
    /* fond, contour, fleurs, fleurs, cœurs, feuilles */
    "b-fleurie": [{ t: "Marine", v: ["#273464", "#121a3a", "#fbd6e2", "#fff3c4", "#ffb02e", "#7fb06a"] }, { t: "Crème", v: ["#f8eedb", "#9a845a", "#e0526a", "#5b86cc", "#ffc53a", "#5f9a52"] },
      { t: "Bordeaux", v: ["#74203a", "#350a18", "#ffd9c4", "#f7a8bd", "#ffc53a", "#93b478"] }, { t: "Lilas", v: ["#c3b1e6", "#6a5798", "#ffffff", "#fff0a8", "#f59a3a", "#5e9a68"] }],
    /* cuir, contour, nœud, cœur du nœud */
    "s-ballerines": [{ t: "Rose", v: ["#f2a7b8", "#a8506a", "#e07a94", "#c45a78"] }, { t: "Noir", v: ["#2d2d34", "#000000", "#45454f", "#5c5c68"] }, { t: "Rouge", v: ["#d4283c", "#6e0c1a", "#b01a2e", "#8e1022"] }, { t: "Argent", v: ["#ccd3de", "#6e7888", "#aab4c4", "#8b96a8"] }],
    /* cuir, contour, surpiqûre, fente et semelle */
    "s-mocassins": [{ t: "Marron", v: ["#7a4424", "#3a1e0e", "#c08a5a", "#2a1408"] }, { t: "Noir", v: ["#2b2a2d", "#000000", "#77757c", "#0c0c0e"] }, { t: "Bordeaux", v: ["#6e1c2c", "#2e0710", "#c4707e", "#240409"] }, { t: "Marine", v: ["#2a3a64", "#0e152c", "#8296c8", "#0a0f20"] }],
    /* cuir, contour, élastique, côtes, tirette, couture, semelle, contour de la semelle, trépointe */
    "s-chelsea": [{ t: "Noir", v: ["#25211f", "#000", "#4a4850", "#6a6872", "#3a342e", "#4a4646", "#6a4a2e", "#2a1a0e", "#8a6a4a"] }, { t: "Marron", v: ["#7c4a2a", "#341a0a", "#3a2a20", "#6a5444", "#4a2c18", "#a8754c", "#4a2f1c", "#1e1006", "#7a583a"] },
      { t: "Sable", v: ["#cdaa7a", "#7a5c36", "#5a4630", "#8a7454", "#8e6e46", "#ecd2a8", "#efe4d0", "#8a7a5e", "#c9b896"] }, { t: "Bordeaux", v: ["#6e1f2e", "#2a060e", "#2e2428", "#5a4a50", "#3e0e18", "#a85868", "#2a1c1a", "#0e0606", "#5c4440"] }],
    /* verni, contour, semelle, boucle */
    "s-maryjane": [{ t: "Noir", v: ["#141318", "#000", "#2a2a30", "#d5dbe6"] }, { t: "Rouge", v: ["#c01c32", "#5e0814", "#3a1418", "#f2d68a"] }, { t: "Blanc", v: ["#f3f1ec", "#8f8b82", "#cfc9bc", "#c9a24b"] }, { t: "Rose", v: ["#ee93b0", "#984862", "#b8667f", "#fff6d8"] }],
    /* cuir, contour, surpiqûre, sangle, semelle */
    "s-cavalieres": [{ t: "Chocolat", v: ["#4a2a18", "#1e0e06", "#c08a5a", "#2e1a0e", "#2a160a"] }, { t: "Noir", v: ["#28272a", "#000000", "#77757c", "#141416", "#0c0c0e"] }, { t: "Camel", v: ["#b27a46", "#5a3616", "#f0cf9c", "#6e4420", "#4a2c12"] }, { t: "Bordeaux", v: ["#641c2a", "#24060c", "#c4707e", "#35090f", "#240409"] }]
  };
  var COUL = {};                                              /* coloris de l'avatar en cours de dessin */
  function ton(id) { var l = COLORIS[id]; return (l[COUL[id] | 0] || l[0]).v; }
  function rangCol(c, id) { var k = c && c[id] | 0; return COLORIS[id] && COLORIS[id][k] ? k : 0; }
  function colNet(c) { var r = {}, id; if (c && typeof c === "object") for (id in COLORIS) if (rangCol(c, id)) r[id] = rangCol(c, id); return r; }
  function colPlus(a, b) { var r = {}, id; for (id in a) r[id] = a[id]; for (id in b) r[id] = b[id]; return r; }
  var COL_R = ["haut", "bas", "chaussures"];
  /* coloris des trois pièces d'une apparence : { id: rang }, rang 0 compris */
  function colTenue(c) { var r = {}; COL_R.forEach(function (q) { if (COLORIS[c[q]]) r[c[q]] = rangCol(c.col, c[q]); }); return r; }
  function pointsCol(id) { return COLORIS[id] ? '<span class="v-nuances" role="img" aria-label="' + COLORIS[id].length + ' coloris">' + COLORIS[id].map(function (q) { return '<i style="background:' + q.v[0] + '"></i>'; }).join("") + "</span>" : ""; }
  /* le nuancier, sous le grand avatar : un toucher = l'habit change de couleur */
  function nuancier(A, x) {
    if (!x || !COLORIS[x.id]) return;
    var o = V.o, a = possede(o, x.id), k = rangCol(colPlus(o.col, V.coul), x.id), l = COLORIS[x.id];
    var n = el('<div class="v-nuancier" role="group" aria-label="Coloris"><p>' + esc(l[k].t) + "</p><div>" + l.map(function (q, i) {
      return '<button type="button" class="v-past' + (i === k ? " on" : "") + '" style="background:' + q.v[0] + '" data-col-k="' + i + '" aria-label="' + esc(q.t) + '" aria-pressed="' + (i === k) + '"></button>';
    }).join("") + "</div></div>");
    A.insertBefore(n, A.firstChild);
    Array.prototype.forEach.call(n.querySelectorAll("[data-col-k]"), function (b) { b.addEventListener("click", function () {
      var i = +b.getAttribute("data-col-k"); if (i === k) return;
      if (a) { garderCol(o, x.id, i); ecrire(o); } else V.coul[x.id] = i;
      rendreVest();
      var f = V.node.querySelector('[data-col-k="' + i + '"]'); if (f) f.focus({ preventScroll: true });
    }); });
  }
  function garderCol(o, id, k) { if (!COLORIS[id]) return; if (k) o.col[id] = k; else delete o.col[id]; }

  var DEFAUT = { coiffure: "", sac: "", breloque: "", main: "", haut: "h-tshirt", bas: "b-jean", chaussures: "s-blanches", tete: "", lunettes: "", collier: "", boucles: "", montre: "", bracelet: "", bague: "", ami: "", fond: "f-uni", effet: "", cadre: "", teinture: "" };
  var NB_COLLECTION = OBJETS.length;

  /* plusieurs objets portés à la fois dans certains rayons, un par emplacement (jamais l'un sur l'autre) :
     o.eq[r] contient alors les id séparés par des espaces (une ancienne sauvegarde avec un seul id reste valable) */
  var EMPL = {
    ami: { sol: "au sol", epaule: "sur l'épaule", vol: "en vol" },
    sac: { dos: "dans le dos", bandouliere: "en bandoulière" }
  };
  var EMPL_ORDRE = { ami: ["sol", "epaule", "vol"], sac: ["dos", "bandouliere"] };
  function emplDe(id) { var x = PAR_ID[id]; if (!x) return ""; if (x.r === "ami") return AMI_POSE[id] || "sol"; if (x.r === "sac") return id === "sa-dos" ? "dos" : "bandouliere"; return ""; }
  function ids(v) { return String(v || "").split(/[\s,]+/).filter(Boolean); }
  /* liste rangée dans l'ordre des emplacements (ordre de dessin : du fond vers l'avant) */
  function ranger(r, l) { var o = EMPL_ORDRE[r] || []; return l.slice().sort(function (a, b) { return o.indexOf(emplDe(a)) - o.indexOf(emplDe(b)); }); }
  function avec(r, v, id) { if (!id) return ""; if (!EMPL[r]) return id; var e = emplDe(id); return ranger(r, ids(v).filter(function (k) { return k !== id && emplDe(k) !== e; }).concat(id)).join(" "); }
  function sans(v, id) { return ids(v).filter(function (k) { return k !== id; }).join(" "); }
  function porteDans(o, r, id) { return EMPL[r] ? ids(o.eq[r]).indexOf(id) >= 0 : o.eq[r] === id; }


  /* =========================================================
     ÉTAT
     ========================================================= */
  var CLE = "maths-avatar";
  function borne(v, n, d) { return v === (v | 0) && v >= 0 && v < n ? v : d; }
  function lire() {
    var o = null;
    try { o = JSON.parse(localStorage.getItem(CLE) || "null"); } catch (e) {}
    if (!o || typeof o !== "object" || o.v !== 1) o = { v: 1 };
    if (!Array.isArray(o.own)) o.own = [];
    o.own = o.own.filter(function (n) { return PAR_N[n]; });
    if (!o.eq || typeof o.eq !== "object") o.eq = {};
    if (!o.perso || typeof o.perso !== "object") o.perso = {};
    /* avatar retrouvé avec un code (ascension.js) : rangs de l'allure et n° des objets portés */
    if (o.aPorter && Array.isArray(o.aPorter.cp)) {
      var z = o.aPorter, c = z.cp, q0 = function (T, i) { return T[i] ? T[i].id : ""; };
      o.perso = { genre: ["", "f", "g"][c[0]] || "", peau: c[1], coupe: c[2], cheveux: c[3], yeux: c[4], pose: q0(POSES, c[5]), expr: q0(EXPRS, c[6]), danse: q0(DANSES, c[7]) };
      o.eq = {}; (z.n || []).forEach(function (n) { var x = PAR_N[n]; if (x) o.eq[x.r] = (EMPL[x.r] && o.eq[x.r] ? o.eq[x.r] + " " : "") + x.id; });
      delete o.aPorter; var repris = 1;
    }
    var p = o.perso;
    p.genre = p.genre === "f" ? "f" : (p.genre === "g" ? "g" : "");
    p.peau = borne(p.peau, PEAUX.length, 1);
    p.coupe = borne(p.coupe, COUPES.length, 0);
    p.cheveux = borne(p.cheveux, CHEVEUX.length, 1);
    p.yeux = borne(p.yeux, YEUX.length, 0);
    if (typeof p.pose !== "string" || !ARTIC[p.pose]) p.pose = "";
    if (typeof p.expr !== "string" || !EXPRS.some(function (q) { return q.id === p.expr; })) p.expr = "";
    if (!DANSES.some(function (q) { return q.id === p.danse; })) p.danse = DANSES[0].id;
    for (var r in DEFAUT) {
      if (EMPL[r]) { var vu = {}, l = []; ids(o.eq[r]).forEach(function (k) { var x = PAR_ID[k]; if (x && x.r === r && possede(o, k) && !vu[emplDe(k)]) { vu[emplDe(k)] = 1; l.push(k); } }); o.eq[r] = ranger(r, l).join(" "); continue; }
      var id = o.eq[r];
      if (typeof id !== "string" || (id && (!PAR_ID[id] || PAR_ID[id].r !== r || !possede(o, id)))) id = "";
      o.eq[r] = id || DEFAUT[r];
    }
    if (typeof p.socle !== "string" || !collecDe(p.socle)) p.socle = "";
    if (typeof o.titre !== "number") o.titre = -1;
    if (typeof o.titreC !== "string" || !collecDe(o.titreC)) o.titreC = "";   /* titre de collection affiché (passe devant o.titre) */
    o.col = colNet(o.col);
    if (!Array.isArray(o.promo)) o.promo = [];
    o.promo = o.promo.filter(function (n) { return o.own.indexOf(n) >= 0; });
    if (!Array.isArray(o.looks)) o.looks = [];
    for (var kl = 0; kl < NB_LOOKS; kl++) { var lk = o.looks[kl]; o.looks[kl] = lk && typeof lk === "object" && lk.eq && typeof lk.eq === "object" && lk.p && typeof lk.p === "object" ? lk : null; }
    o.looks.length = NB_LOOKS;
    /* revente : points perdus (moitié non remboursée après une erreur) et nombre de reventes (fixe la question) */
    if (typeof o.perte !== "number" || !(o.perte >= 0)) o.perte = 0;
    if (typeof o.nv !== "number" || !(o.nv >= 0)) o.nv = 0;
    if (repris) ecrire(o);
    return o;
  }
  function rang(T, id) { for (var i = 0; i < T.length; i++) if (T[i].id === id) return i; return 0; }
  function ecrire(o) {
    /* pour le code de sauvegarde : allure (rangs) et n° des objets portés */
    var p = o.perso; o.po = [];
    o.cp = [p.genre === "f" ? 1 : p.genre === "g" ? 2 : 0, p.peau, p.coupe, p.cheveux, p.yeux, rang(POSES, p.pose), rang(EXPRS, p.expr), rang(DANSES, p.danse)];
    for (var r in o.eq) ids(o.eq[r]).forEach(function (k) { var x = PAR_ID[k]; if (x && x.p) o.po.push(x.n); });
    try { localStorage.setItem(CLE, JSON.stringify(o)); } catch (e) {}
  }
  function possede(o, id) { var x = PAR_ID[id]; return !!x && (!x.p || o.own.indexOf(x.n) >= 0); }
  function nbPossedes(o) { return OBJETS.filter(function (x) { return possede(o, x.id); }).length; }

  /* édition limitée : en vente aujourd'hui ? */
  function enVente(x, d) {
    if (!x.lim) return true;
    d = d || new Date();
    var j = (d.getMonth() + 1) * 100 + d.getDate(), a = x.lim.du, b = x.lim.au;
    return a <= b ? (j >= a && j <= b) : (j >= a || j <= b);
  }

  /* ---------------- points ---------------- */
  function progression() {
    var A = window.ASC, o = null;
    if (A && A.lireCeintures) o = A.lireCeintures();
    else try { o = JSON.parse(localStorage.getItem("maths-ceintures") || "null"); } catch (e) {}
    return o && typeof o === "object" ? o : { cein: {}, ok: {} };
  }
  function bonus(k) { return 5 * VAL[k]; }        /* ceinture gagnée : ses 5 exercices comptent double */
  function gagnes() {
    var o = progression(), ok = o.ok || {}, cein = o.cein || {}, tot = 0, chaps = {}, id;
    for (id in ok) chaps[id] = 1;
    for (id in cein) chaps[id] = 1;
    for (var ch in chaps) {
      var n = [0, 0, 0, 0, 0], m = (ok[ch] && typeof ok[ch] === "object") ? ok[ch] : {};
      for (var ex in m) { if (!m[ex]) continue; var k = PREF[String(ex).charAt(0)]; if (k != null) n[k]++; }
      for (var b = 0; b < 5; b++) {
        if ((cein[ch] | 0) & (1 << b)) { n[b] = Math.max(n[b], 5); tot += bonus(b); }
        tot += n[b] * VAL[b];
      }
    }
    return tot + (window.ASC && window.ASC.pointsDefi ? window.ASC.pointsDefi() : 0);
  }
  /* =========================================================
     VITRINE DE LA SEMAINE (v35) : 6 objets à −20 %, les mêmes pour tous les élèves, renouvelés chaque lundi
     2 communs, 2 rares, 1 épique, 1 légendaire, tous de rayons différents ; jamais d'édition limitée.
     Tirage sans hasard : une file d'attente par rareté ; un objet montré repart au bout de la file (tous passent avant de revenir).
     o.promo = numéros des objets payés au prix vitrine (part dans le code de sauvegarde, version 3).
     Tous les prix sont des multiples de 5 : −20 % tombe toujours juste. À garder pour les prochains objets.
     ========================================================= */
  var VIT_N = { c: 2, r: 2, e: 1, l: 1 }, VIT_0 = Date.UTC(2026, 11, 21) / 864e5, VIT_MEMO = {};
  function jourVit(d) { d = d || new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 - VIT_0; }
  function semaineVit(d) { return Math.min(2000, Math.max(0, Math.floor(jourVit(d) / 7))); }
  function resteVit(d) { return 7 - ((jourVit(d) % 7) + 7) % 7; }          /* 7 le lundi, 1 le dimanche */
  function vitrine(d) {
    var s = semaineVit(d); if (VIT_MEMO[s]) return VIT_MEMO[s];
    var F = {}, q, k, j, l, pris;
    for (q in VIT_N) F[q] = OBJETS.filter(function (x) { return x.q === q && x.p && !x.lim; }).map(function (x) { return [hasard(x.n * 2654435 + 97)(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (a) { return a[1]; });
    for (k = 0; k <= s; k++) {
      l = []; pris = {};
      ["l", "e", "r", "c"].forEach(function (q) {
        for (var i = 0; i < VIT_N[q]; i++) { for (j = 0; j < F[q].length - 1 && pris[F[q][j].r]; j++); var x = F[q].splice(j, 1)[0]; pris[x.r] = 1; F[q].push(x); l.push(x); }
      });
    }
    return (VIT_MEMO[s] = l.reverse());
  }
  function enVitrine(x) { return !!x.p && vitrine().indexOf(x) >= 0; }
  function reduit(p) { return Math.round(p * .8); }
  function prix(x) { return enVitrine(x) ? reduit(x.p) : x.p; }                                    /* prix d'achat aujourd'hui */
  function paye(o, x) { return o.promo.indexOf(x.n) >= 0 ? reduit(x.p) : x.p; }                     /* prix payé par l'élève */
  function reprise(o, x) { return Math.min(paye(o, x), prix(x)); }                                 /* revente : jamais plus que le prix du jour (sinon : revendre puis racheter en vitrine ferait gagner des points) */
  function prixHtml(x) { return enVitrine(x) ? "<s>" + x.p + "</s> " + prix(x) + " pts" : x.p + " pts"; }
  function teteVit() {
    var j = resteVit();
    return '<div class="v-vit"><h3>Vitrine de la semaine</h3><p><b class="v-pc">−20 %</b> ' + (j === 1 ? "Dernier jour !" : "Encore " + j + " jours") + "</p></div>";
  }

  function depenses(o) { o = o || lire(); return o.own.reduce(function (s, n) { return s + (PAR_N[n] ? paye(o, PAR_N[n]) : 0); }, 0); }
  function solde(o) { o = o || lire(); return Math.max(0, gagnes() - depenses(o) - (o.perte || 0)); }
  function rangTitre(pts) { var r = 0; TITRES.forEach(function (x, i) { if (pts >= x.p) r = i; }); return r; }
  function titreAffiche(o, pts) {
    var max = rangTitre(pts == null ? gagnes() : pts);
    var C = collecDe(o.titreC); if (complete(o, C)) return C.titre;
    return TITRES[o.titre >= 0 && o.titre <= max ? o.titre : max].t;
  }

  /* =========================================================
     DESSIN — portrait 200 × 200
     ========================================================= */
  var UID = 0, U_EN_COURS = "";
  function hex(c) { c = c.replace("#", ""); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function rgb(a) { return "#" + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
  /* t < 0 : plus sombre ; t > 0 : plus clair */
  function teinte(c, t) { var a = hex(c); return rgb(a.map(function (v) { return t < 0 ? v * (1 + t) : v + (255 - v) * t; })); }
  function melange(c1, c2, t) { var a = hex(c1), b = hex(c2); return rgb(a.map(function (v, i) { return v + (b[i] - v) * t; })); }
  function P(d, fill, stroke, w, extra) {
    /* v18 : une forme pleine n'est plus cernée comme en BD ; trait aminci et fondu (les détails fins, < 0,8, ne changent pas) */
    if (fill && fill !== "none" && stroke && (w || 1.5) >= .8) { w = +((w || 1.5) * .5).toFixed(2); extra = ' stroke-opacity=".6"' + (extra || ""); }
    return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (extra || "") + "/>";
  }
  function C(x, y, r, fill, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function E(x, y, rx, ry, fill, extra) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function etoile(x, y, r, fill, extra) {
    var d = "";
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? "L" : "M") + (x + rr * Math.cos(a)).toFixed(1) + " " + (y + rr * Math.sin(a)).toFixed(1); }
    return P(d + "Z", fill, null, 0, extra);
  }
  function scint(x, y, r, fill, extra) { return P("M" + x + " " + (y - r) + "Q" + x + " " + y + " " + (x + r) + " " + y + "Q" + x + " " + y + " " + x + " " + (y + r) + "Q" + x + " " + y + " " + (x - r) + " " + y + "Q" + x + " " + y + " " + x + " " + (y - r) + "Z", fill, null, 0, extra); }

  /* le buste (épaules) commun à tous les hauts */

  /* =========================================================
     LE CORPS — avatar en pied, viewBox 240 × 480
     Tous les objets se placent à partir des mêmes repères, calculés
     selon la morphologie (fille / garçon) : épaules, taille, hanches,
     poignets, mains, chevilles. Ainsi chaque objet va à chaque avatar.
     ========================================================= */
  function morpho(g) { return g === "f" ? { sh: 43, wa: 25, hi: 33 } : { sh: 48, wa: 29, hi: 31 }; }
  function X(s, k) { return +(120 + s * k).toFixed(2); }
  function pt(s, p) { return X(s, p[0]) + " " + p[1]; }
  /* tracé lissé à travers des points [k, y] du côté s */
  function trace(s, pts, mv) {
    var r = mv === "suite" ? "" : (mv ? "M" : "L") + pt(s, pts[0]);
    for (var i = 1; i < pts.length - 1; i++) {
      var m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
      r += "Q" + pt(s, pts[i]) + " " + pt(s, m);
    }
    return r + "L" + pt(s, pts[pts.length - 1]);
  }
  function rev(a) { return a.slice().reverse(); }
  /* coupe une liste de points (y croissants) entre y0 et y1, avec interpolation */
  function entre(pts, y0, y1) {
    var r = [], i;
    function at(y) { for (var j = 0; j < pts.length - 1; j++) { var a = pts[j], b = pts[j + 1]; if (y >= a[1] && y <= b[1]) { var t = (y - a[1]) / (b[1] - a[1] || 1); return [a[0] + (b[0] - a[0]) * t, y]; } } return null; }
    var p0 = at(y0); if (p0) r.push(p0);
    for (i = 0; i < pts.length; i++) if (pts[i][1] > y0 && pts[i][1] < y1) r.push(pts[i]);
    var p1 = at(y1); if (p1) r.push(p1);
    return r;
  }
  function decale(pts, d) { return pts.map(function (p) { return [p[0] + d, p[1]]; }); }

  function geo(B) {
    return {
      brasExt: [[B.sh - 7, 126], [B.sh + 0.6, 143], [B.sh + 4.4, 192], [B.sh + 8.4, 212], [B.sh + 11, 254]],
      brasInt: [[B.sh - 12, 163], [B.sh - 6.6, 200], [B.sh - 4.6, 218], [B.sh + 1, 256]],
      jambeExt: [[B.hi, 250], [B.hi - 1, 300], [26.5, 345], [27, 390], [21.5, 436]],
      jambeInt: [[1.5, 268], [4.5, 300], [7.5, 345], [8.5, 390], [10, 436]],
      poignet: B.sh + 6, cheville: 16
    };
  }

  /* --- peau --- */
  /* le pouce seul, redessiné par-dessus un objet tenu */

  /* --- vêtements : formes de base --- */
  function formeHaut(G, B, ourlet) {
    var cote = [[12, 120], [B.sh - 7, 125.5], [B.sh + 0.5, 140], [B.sh - 11, 163], [B.wa + 2.5, 218], [B.hi + 1.5, ourlet]];
    return trace(-1, rev(cote), true) + "Q120 133 " + pt(1, [12, 120]) + trace(1, cote, "suite") + "Z";
  }
  function B_SH(G) { return G.brasExt[0][0] + 7; }
  /* dernière manche dessinée : longueur et ampleur (posture : peau inutile dessous, découpe du bras), et haut porté */
  var FIN_M = 0, LARGE_M = 0, SVG_M = "", PEAU_BRAS = "", PEAU_C = "", HAUT_EN_COURS = "";
  function formeManche(s, G, fin, large) {
    FIN_M = Math.max(FIN_M, fin); LARGE_M = Math.max(LARGE_M, large || 0);
    var e = decale(entre(G.brasExt, 126, fin), 1.6 + (large || 0)), i = decale(entre(G.brasInt, 163, fin), -1.6 - (large || 0));
    e = [[12, 120.6], [B_SH(G) - 7, 126.2], [B_SH(G) + 1 + (large || 0) * .5, 141], [B_SH(G) + 2.2 + (large || 0), 153]].concat(e.slice(2));
    /* manche gauche tracée dans l'autre sens : sinon son recouvrement avec le buste fait un trou dans les textures découpées */
    if (s < 0) return trace(s, i, true) + "L" + pt(s, e[e.length - 1]) + trace(s, rev(e), "suite") + "Z";
    return trace(s, e, true) + "L" + pt(s, i[i.length - 1]) + trace(s, rev(i), "suite") + "Z";
  }
  function ampleur(y) { return y <= 250 ? .2 : Math.min(1, .2 + .8 * Math.sin(Math.min(1, (y - 250) / 60) * Math.PI / 2)); }
  function formeBas(G, B, fin, type, large) {
    large = large || 0;
    if (type === "jupe") {
      var c = [[B.wa + 1.5, 216], [B.hi + 2, 250], [B.hi + 9 + large, fin]];
      return trace(-1, rev(c), true) + trace(1, c, false) + "Q120 " + (fin + 7) + " " + pt(-1, c[2]) + "Z";
    }
    var ext = [[B.wa + 1.5, 216]].concat(entre(large ? G.jambeExt.slice(0, 1).concat([[B.hi - .4, 270], [B.hi - .8, 288]], G.jambeExt.slice(1)) : G.jambeExt, 250, Math.min(fin, 436)).map(function (p) { return [p[0] + 1.8 + large * ampleur(p[1]), p[1]]; })),
      int = entre(G.jambeInt, 268, Math.min(fin, 436)).map(function (p) { return [Math.max(.3, p[0] - 1.2 - large * .6), p[1]]; });
    if (fin > 436) { ext.push([ext[ext.length - 1][0] + large * 0.3, fin]); int.push([int[int.length - 1][0] - large * 0.2, fin]); }
    return "M" + pt(-1, ext[0]) + "L" + pt(1, ext[0]) + trace(1, ext, "suite") + trace(1, rev(int), false) +
      "L120 " + (int[0][1] - 4) + trace(-1, int, false) + trace(-1, rev(ext), false) + "Z";
  }

  /* un vêtement complet : tronc + manches, ombré ; renvoie aussi son tracé pour les découpes */
  function tissu(G, B, u, col, manche, ourlet, ligne, large, nc) {
    var lg = ligne || teinte(col.charAt(0) === "#" ? col : "#888888", -0.45);
    var t = formeHaut(G, B, ourlet || 258), m = "";
    if (manche) m = formeManche(-1, G, manche, large) + formeManche(1, G, manche, large);
    if (m) SVG_M = P(m, col, lg, 1.2) + P(m, "url(#" + u + "S)");
    var mt = MATIERE; MATIERE = "";
    if (mt && m) SVG_M = P(m, col, lg, 1.2) + matManches(m, G, B, mt.m, mt.c || col, manche, large, mt.o);
    var o = "";
    if (manche && manche < 230 && col.charAt(0) === "#") o = poignets(G, B, teinte(col, -0.12), manche - 2);
    var pl = col.charAt(0) === "#" ? P("M" + X(-1, B.sh - 13) + " 168Q" + X(-1, B.wa - 2) + " 200 " + X(-1, B.wa - 1) + " 236M" + X(1, B.sh - 14) + " 176Q" + X(1, B.wa - 4) + " 206 " + X(1, B.wa - 2) + " 240", null, teinte(col, -0.1), 1.2, ' opacity=".7"') : "";
    if (mt) return { d: t + m, svg: (m ? SVG_M : "") + P(t, col, lg, 1.2) + matBuste(t, G, B, mt.m, mt.c || col, ourlet || 258, mt.o) + (col.charAt(0) === "#" ? coutures(G, B, u, col, manche, ourlet || 258, t + m) : "") };
    return { d: t + m, svg: (m ? P(m, col, lg, 1.2) + P(m, "url(#" + u + "S)") : "") + P(t, col, lg, 1.2) + P(t, "url(#" + u + "S)") + pl + o + (col.charAt(0) === "#" && !nc ? coutures(G, B, u, col, manche, ourlet || 258, t + m) : "") };
  }
  /* détails de confection, découpés dans le vêtement : coutures, surpiqûres, plis de mouvement */
  var NCOUT = 0;
  function coutures(G, B, u, col, manche, ourlet, d) {
    var fo = teinte(col, -0.2), cl = teinte(col, 0.16), id = u + "ct" + (++NCOUT), r = "";
    [-1, 1].forEach(function (s) {
      /* emmanchure : là où la manche est cousue au corps */
      if (manche) r += P("M" + pt(s, [B.sh - 7.6, 126]) + "Q" + pt(s, [B.sh - 4, 146]) + " " + pt(s, [B.sh - 11.6, 162]), null, fo, .8, ' opacity=".9"');
      /* couture de côté */
      r += P("M" + pt(s, [B.sh - 13, 166]) + "Q" + pt(s, [B.wa + 0.6, 214]) + " " + pt(s, [B.hi - 0.8, ourlet - 1]), null, fo, .7, ' opacity=".55"');
      /* plis qui partent de l'aisselle */
      r += P("M" + pt(s, [B.sh - 13, 163]) + "Q" + pt(s, [B.sh - 18, 158]) + " " + pt(s, [B.sh - 24, 154]) + "M" + pt(s, [B.sh - 13.4, 168]) + "Q" + pt(s, [B.sh - 18.6, 166]) + " " + pt(s, [B.sh - 23, 165]), null, fo, .8, ' opacity=".22" stroke-linecap="round"');
      r += P("M" + pt(s, [B.sh - 18, 157.4]) + "Q" + pt(s, [B.sh - 21, 155.6]) + " " + pt(s, [B.sh - 24, 154.6]), null, cl, .8, ' opacity=".5" transform="translate(0 1.4)"');
      /* fronces légères à la taille */
      r += P("M" + pt(s, [B.wa + 1, 226]) + "Q" + pt(s, [B.wa - 4, 230]) + " " + pt(s, [B.wa - 9, 229]), null, fo, .7, ' opacity=".4"');
      if (manche && manche > 230) {
        /* manche longue : plis au creux du coude */
        r += P("M" + pt(s, [B.sh - 5.4, 198]) + "q3.4 1.6 6.2 .4M" + pt(s, [B.sh - 4.6, 203]) + "q3 1.2 5.6 0", null, fo, .8, ' opacity=".6" stroke-linecap="round"');
        r += P("M" + pt(s, [B.sh + 4.6, 186]) + "q-1.4 4 -.4 8", null, cl, .9, ' opacity=".45" stroke-linecap="round"');
      } else if (manche) {
        /* surpiqûre de l'ourlet de manche */
        var a = entre(G.brasExt, manche - 5, manche - 4)[1], b = entre(G.brasInt, manche - 5, manche - 4)[1];
        if (a && b) r += P("M" + pt(s, [a[0] + 1, manche - 4.4]) + "L" + pt(s, [b[0] - 1, manche - 4.4]), null, fo, .6, ' stroke-dasharray="1.6 1.2" opacity=".8"');
      }
    });
    /* double surpiqûre de l'ourlet du bas */
    r += P("M" + pt(-1, [B.hi + 2, ourlet - 3.6]) + "Q120 " + (ourlet - 1.2) + " " + pt(1, [B.hi + 2, ourlet - 3.6]), null, fo, .6, ' stroke-dasharray="1.8 1.2" opacity=".75"');
    r += P("M" + pt(-1, [B.hi + 2, ourlet - 5.6]) + "Q120 " + (ourlet - 3.2) + " " + pt(1, [B.hi + 2, ourlet - 5.6]), null, fo, .5, ' stroke-dasharray="1.8 1.2" opacity=".5"');
    /* lumière douce sur la poitrine */
    return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + r + "</g>";
  }
  function decoupe(u, id, d) { return '<clipPath id="' + u + id + '"><path d="' + d + '"/></clipPath>'; }
  function colRond(c) { return P("M108 120Q120 133 132 120", null, teinte(c, -0.2), 3.4); }
  function poignets(G, B, c, y) { return [-1, 1].map(function (s) { var a = entre(G.brasExt, y - 1, y)[1], b = entre(G.brasInt, y - 1, y)[1]; return P("M" + pt(s, [a[0] + 1.6, y]) + "L" + pt(s, [b[0] - 1.6, y]), null, c, 3.5); }).join(""); }

  /* ---------------- hauts : { arr: derrière le corps, av: devant } ---------------- */
  function haut(id, u, B, G) {
    var T, s = "", i, cx = 120;
    /* ---- kit de confection (repère du corps) ---- */
    function kCote(y, ourlet) { /* demi-largeur du buste à la hauteur y */
      var p = [[B.sh - 11, 163], [B.wa + 2.5, 218], [B.hi + 1.5, ourlet || 258]];
      if (y <= 163) return B.sh - 11; for (var j = 0; j < 2; j++) if (y <= p[j + 1][1]) return p[j][0] + (p[j + 1][0] - p[j][0]) * (y - p[j][1]) / (p[j + 1][1] - p[j][1]); return p[2][0];
    }
    function colCote(c, lg) {
      var r = P("M105.6 118Q120 134 134.4 118L131.6 122.4Q120 131 108.4 122.4Z", c, lg, .9);
      for (var j = 0; j <= 10; j++) { var t = j / 10, x1 = 105.6 + 28.8 * t, y1 = 118 + 16 * t * (1 - t) * 2 * .99, x2 = 108.4 + 23.2 * t, y2 = 122.4 + 8.6 * 4 * t * (1 - t); r += P("M" + x1.toFixed(1) + " " + y1.toFixed(1) + "L" + x2.toFixed(1) + " " + y2.toFixed(1), null, teinte(c, -0.22), .5, ' opacity=".7"'); }
      return r;
    }
    function manchette(c, lg, y, h) {
      return [-1, 1].map(function (s2) {
        var a0 = entre(G.brasExt, y - h - 1, y - h)[1], a1 = entre(G.brasExt, y - 1, y)[1], b0 = entre(G.brasInt, y - h - 1, y - h)[1], b1 = entre(G.brasInt, y - 1, y)[1];
        var q = "M" + pt(s2, [a0[0] + 1.8, y - h]) + "L" + pt(s2, [a1[0] + 1.8, y]) + "L" + pt(s2, [b1[0] - 1.8, y]) + "L" + pt(s2, [b0[0] - 1.8, y - h]) + "Z", r = P(q, c, lg, .9);
        for (var j = 1; j < 6; j++) { var t = j / 6; r += P("M" + pt(s2, [a0[0] + 1.8 + (b0[0] - a0[0] - 3.6) * t, y - h + .4]) + "L" + pt(s2, [a1[0] + 1.8 + (b1[0] - a1[0] - 3.6) * t, y - .4]), null, teinte(c, -0.22), .5, ' opacity=".7"'); }
        return r;
      }).join("");
    }
    function bande(c, lg, ourlet, h) {
      var k0 = kCote(ourlet - h, ourlet), k1 = B.hi + 1.5, r = P("M" + pt(-1, [k0, ourlet - h]) + "Q120 " + (ourlet - h + 2.6) + " " + pt(1, [k0, ourlet - h]) + "L" + pt(1, [k1, ourlet]) + "Q120 " + (ourlet + 2.6) + " " + pt(-1, [k1, ourlet]) + "Z", c, lg, 1);
      for (var x = X(-1, k1) + 3; x < X(1, k1) - 2; x += 3) r += P("M" + x.toFixed(1) + " " + (ourlet - h + 1.6) + "v" + (h - 1), null, teinte(c, -0.2), .5, ' opacity=".6"');
      return r;
    }
    function zip(y0, y1, tape, metal) {
      var r = P("M120 " + y0 + "V" + y1, null, tape || "#2b2d34", 3.2) + P("M120 " + y0 + "V" + y1, null, metal || "#c9cfd8", 1.6, ' stroke-dasharray=".8 .8"');
      return r + '<rect x="117.8" y="' + (y0 + 1) + '" width="4.4" height="6.6" rx="1.2" fill="' + (metal || "#c9cfd8") + '" stroke="#5a6070" stroke-width=".5"/>' + '<rect x="118.9" y="' + (y0 + 6.6) + '" width="2.2" height="5" rx="1.1" fill="none" stroke="' + (metal || "#c9cfd8") + '" stroke-width=".9"/>';
    }
    function boutons(x, ys, c, lg) { return ys.map(function (y) { return C(x, y, 1.75, c, ' stroke="' + (lg || "#7d889c") + '" stroke-width=".5"') + C(x - .45, y - .3, .35, "#000", ' opacity=".35"') + C(x + .45, y + .3, .35, "#000", ' opacity=".35"'); }).join(""); }
    function poche(x, y, w, h, c, lg, opt) {
      opt = opt || {}; var r = P("M" + (x - w / 2) + " " + y + "h" + w + "v" + (h - 2) + "q0 2 -2 2h" + (4 - w) + "q-2 0 -2 -2z", c, lg, .9);
      if (opt.surp) r += P("M" + (x - w / 2 + 1.3) + " " + (y + (opt.rabat ? 4.6 : 1.3)) + "v" + (h - (opt.rabat ? 5.8 : 2.6)) + "h" + (w - 2.6) + "v" + (-(h - (opt.rabat ? 5.8 : 2.6))), null, opt.surp, .6, ' stroke-dasharray="1.4 1"');
      if (opt.rabat) r += P("M" + (x - w / 2 - .6) + " " + (y - .6) + "h" + (w + 1.2) + "v4.2l" + (-(w + 1.2) / 2) + " 2.4l" + (-(w + 1.2) / 2) + " -2.4z", teinte(c, -0.06), lg, .9) + (opt.surp ? P("M" + (x - w / 2 + .8) + " " + (y + 2.6) + "l" + (w / 2 - .8) + " 1.8l" + (w / 2 - .8) + " -1.8", null, opt.surp, .5, ' stroke-dasharray="1.2 .9"') : "");
      if (opt.bouton) r += C(x, y + 4.4, 1.3, opt.bouton, ' stroke="#5a4a2a" stroke-width=".4"');
      return r;
    }
    function colChemise(c, lg, ouvert) {
      return P("M107 117.4L113.6 137.6L120 131.6L117 122Z", c, lg, 1) + P("M133 117.4L126.4 137.6L120 131.6L123 122Z", c, lg, 1) +
        P("M108.6 120L113.8 134.6M131.4 120L126.2 134.6", null, teinte(c, -0.12), .5, ' stroke-dasharray="1.2 .9"') + (ouvert ? "" : P("M117 122Q120 125 123 122", null, lg, .8));
    }
    function capuche(c, lg) {
      return P("M98.4 125Q99 110 120 113.6Q141 110 141.6 125Q137 141 120 143Q103 141 98.4 125Z", teinte(c, -0.1), lg, 1.1) + P("M103 126Q105 117 120 119Q135 117 137 126Q132 137.6 120 138.6Q108 137.6 103 126Z", teinte(c, -0.3), null, 0, ' opacity=".55"') +
        P("M107 121.4Q120 132 133 121.4", null, lg, 1.3) + P("M99.4 126Q103 138 114 142M140.6 126Q137 138 126 142", null, teinte(c, 0.12), 1, ' opacity=".6"');
    }
    function cordons(c, l) { l = l || 26; return P("M114.6 138Q113.6 " + (138 + l / 2) + " 113.4 " + (138 + l) + "M125.4 138Q126.4 " + (138 + l / 2) + " 126.6 " + (138 + l), null, c, 1.7, ' stroke-linecap="round"') + '<rect x="112.2" y="' + (137 + l) + '" width="2.4" height="4.2" rx=".8" fill="#c9cfd8"/><rect x="125.4" y="' + (137 + l) + '" width="2.4" height="4.2" rx=".8" fill="#c9cfd8"/>' + C(114.6, 138.4, 1.2, "#c9cfd8") + C(125.4, 138.4, 1.2, "#c9cfd8"); }
    /* revers crantés d'une veste (col, cran, pointe, bas du revers) + surpiqûre */
    function lapels(c, lg, col, peak, bas, surp) {
      return [-1, 1].map(function (s2) {
        var xi = 12 * (1 - (130 - 118.6) / (bas - 118.6));
        var d = "M" + pt(s2, [12, 118.6]) + "L" + pt(s2, [col, 130]) + "L" + pt(s2, [col - 3.6, 136.4]) + "L" + pt(s2, [peak, 145]) + "Q" + pt(s2, [peak - 10, 174]) + " " + pt(s2, [0, bas]) + "L" + pt(s2, [xi, 130]) + "Z";
        return P("M" + pt(s2, [peak + .6, 146]) + "Q" + pt(s2, [peak - 9, 176]) + " " + pt(s2, [.6, bas + 2]), null, "#000", 2.4, ' opacity=".22"') + P(d, c, lg, 1) + P(d, "url(#" + u + "S)") +
          P("M" + pt(s2, [col - 3.6, 136.4]) + "L" + pt(s2, [13.6, 127]), null, lg, .7, ' opacity=".8"') +
          P("M" + pt(s2, [peak - 2, 146.8]) + "Q" + pt(s2, [peak - 11.4, 174]) + " " + pt(s2, [1.6, bas - 4]), null, surp || lg, .5, ' stroke-dasharray="1.2 1"') +
          P("M" + pt(s2, [12.4, 120.4]) + "L" + pt(s2, [col - 1.6, 130.2]), null, "#fff", .7, ' opacity=".25"');
      }).join("");
    }
    /* manche retroussée : un revers de tissu, son pli et sa lumière */
    function revRoule(c, lg, y, h) {
      return [-1, 1].map(function (s2) {
        var a0 = entre(G.brasExt, y - h - 1, y - h)[1], a1 = entre(G.brasExt, y - 1, y)[1], b0 = entre(G.brasInt, y - h - 1, y - h)[1], b1 = entre(G.brasInt, y - 1, y)[1];
        var q = "M" + pt(s2, [a0[0] + 2.4, y - h]) + "L" + pt(s2, [a1[0] + 2.2, y]) + "L" + pt(s2, [b1[0] - 2.2, y]) + "L" + pt(s2, [b0[0] - 2.4, y - h]) + "Z";
        return P(q, c, lg, .9) + P("M" + pt(s2, [a0[0] + 2.4, y - h / 2]) + "L" + pt(s2, [b0[0] - 2.4, y - h / 2]), null, lg, .6, ' opacity=".6"') + P("M" + pt(s2, [a0[0] + 2.4, y - h + 1]) + "L" + pt(s2, [b0[0] - 2.4, y - h + 1]), null, "#fff", .8, ' opacity=".45"');
      }).join("");
    }
    function poignetsT(c, y) { return poignets(G, B, c, y); }
    function clip(k, d, inner) { return '<clipPath id="' + u + k + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + u + k + ')">' + inner + "</g>"; }
    switch (id) {
      /* ================= v13 (déc. 2026) : nouveaux épiques et légendaires ================= */
      case "h-metal": { /* doudoune métallisée : nylon argent irisé, boudins matelassés à reflet, col montant matelassé, gros zip, poignets et bas élastiqués */
        var mlg = "#4e566b", mf = "url(#" + u + "hmg)";
        var mdef = '<defs><linearGradient id="' + u + 'hmg" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#eef1f7"/><stop offset=".2" stop-color="#b9c1d2"/><stop offset=".38" stop-color="#fbfcff"/><stop offset=".58" stop-color="#a3acc1"/><stop offset=".78" stop-color="#e3e8f2"/><stop offset="1" stop-color="#8791a8"/></linearGradient>' +
          '<linearGradient id="' + u + 'hmi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9fe0" stop-opacity=".34"/><stop offset=".42" stop-color="#9fe8ff" stop-opacity=".04"/><stop offset=".68" stop-color="#9fe8ff" stop-opacity=".26"/><stop offset="1" stop-color="#b59fff" stop-opacity=".38"/></linearGradient>' +
          '<linearGradient id="' + u + 'hmb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2030" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity=".85"/><stop offset=".52" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1c2030" stop-opacity=".34"/></linearGradient></defs>';
        T = tissu(G, B, u, mf, 249, 264, mlg, 2);
        var mb = "", ms = "";
        for (var my = 126; my < 268; my += 13.4) { mb += '<rect x="0" y="' + my.toFixed(1) + '" width="240" height="13.4" fill="url(#' + u + 'hmb)"/>'; ms += "M0 " + (my + 13.4).toFixed(1) + "H240"; }
        /* plis du coude sur les manches */
        var mc = [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.sh - 6, 204]) + "q" + (s2 * 5) + " 3 " + (s2 * 10) + " 0M" + pt(s2, [B.sh - 5, 210]) + "q" + (s2 * 4.6) + " 2.4 " + (s2 * 9) + " 0", null, "#59627a", .8, ' opacity=".6"'); }).join("");
        var col = "M104.2 100.6Q120 95.6 135.8 100.6L137.6 125Q120 132.6 102.4 125Z";
        return { av: mdef + T.svg + clip("hm", T.d, mb + '<rect y="100" width="240" height="180" fill="url(#' + u + 'hmi)"/>' + P(ms, null, "#58617a", 1) + P(ms, null, "#fff", .7, ' opacity=".75" transform="translate(0 1.1)"') +
            P(ms, null, "#7d879e", .4, ' stroke-dasharray="1.2 1" transform="translate(0 -1.7)"') + mc + '<rect class="av-reflet" x="-96" y="96" width="20" height="190" fill="#fff" opacity=".5"/><rect class="av-reflet" x="-70" y="96" width="6" height="190" fill="#fff" opacity=".35"/>') +
          /* poches zippées en biais */
          [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.wa - 9, 212]) + "l" + (s2 * 7.4) + " 15", null, "#23262e", 2.2) + P("M" + pt(s2, [B.wa - 9, 212]) + "l" + (s2 * 7.4) + " 15", null, "#d8dde6", .7, ' stroke-dasharray=".7 .7"') + '<rect x="' + (X(s2, B.wa - 9) - 1.2) + '" y="209.6" width="2.4" height="4" rx=".7" fill="#ff5ab0"/>'; }).join("") +
          bande("#2a2d36", "#0e0f13", 264, 8) + manchette("#2a2d36", "#0e0f13", 249, 7) +
          /* col montant matelassé, intérieur sombre */
          P(col, mf, mlg, 1.1) + clip("hmc", col, '<rect x="100" y="100" width="40" height="12" fill="url(#' + u + 'hmb)"/><rect x="100" y="112" width="40" height="14" fill="url(#' + u + 'hmb)"/><rect x="100" y="100" width="40" height="30" fill="url(#' + u + 'hmi)"/>' + P("M100 112H140", null, "#58617a", .9) + P("M100 113H140", null, "#fff", .6, ' opacity=".7"')) +
          E(120, 101.2, 15.4, 3.4, "#353b4c") + P("M105 101.6Q120 104.6 135 101.6", null, "#6d7690", .6) +
          zip(102, 264, "#23262e", "#eef1f6") + '<rect x="116.4" y="104" width="7.2" height="10.4" rx="2.4" fill="#23262e" stroke="#000" stroke-width=".5"/>' + C(120, 106.6, 1.4, "none", ' stroke="#ff5ab0" stroke-width=".8"') + P("M117.6 109.6h4.8", null, "#5a6070", .5) +
          /* écusson caoutchouc sur la poitrine */
          '<rect x="' + (X(1, 18) - 5.4) + '" y="146" width="10.8" height="7.4" rx="2.2" fill="#23262e" stroke="#000" stroke-width=".4"/>' + P("M" + (X(1, 18) - 3) + " 151.6l3 -4.4 3 4.4zM" + (X(1, 18) - 1.5) + " 151.6l1.5 -2.2 1.5 2.2z", "none", "#fff", .5) +
          scint(X(-1, 22), 140, 3, "#fff", ' class="av-scint"') + scint(X(1, 30), 196, 2.4, "#e6f6ff", ' class="av-scint" style="animation-delay:.9s"') };
      }
      case "h-hoodie-dragon": { /* hoodie dragon : écailles, piques le long des épaules et des bras, ventre en plaques dorées, queue qui dépasse, poignets côtelés */
        var dv = "#2f8a5e", dvl = "#103a26", dvf = "#1d6844", dvc = "#78d6a2", dor = "#e3c27a", dorl = "#8a6420";
        T = tissu(G, B, u, dv, 248, 264, dvl, 1);
        var sc = '<defs><pattern id="' + u + 'hds" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M0 6Q3.5 -.4 7 6M-3.5 3Q0 -3.4 3.5 3M3.5 3Q7 -3.4 10.5 3" fill="none" stroke="' + dvf + '" stroke-width=".8"/><path d="M1.8 4.6Q3.5 2 5.2 4.6M-1.7 1.6Q0 -1 1.7 1.6M5.3 1.6Q7 -1 8.7 1.6" fill="none" stroke="' + dvc + '" stroke-width=".45" opacity=".75"/></pattern>' +
          '<linearGradient id="' + u + 'hdp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset=".55" stop-color="#ff8a3a"/><stop offset="1" stop-color="#d0461c"/></linearGradient></defs>';
        /* une pique : base posée sur le bord, pointe vers l'extérieur (normale nx, ny) */
        function pique(x, y, nx, ny, h, w) { var tx = -ny, ty = nx; return P("M" + (x - tx * w).toFixed(1) + " " + (y - ty * w).toFixed(1) + "Q" + (x + nx * h * .45 - tx * w * .2).toFixed(1) + " " + (y + ny * h * .45 - ty * w * .2).toFixed(1) + " " + (x + nx * h).toFixed(1) + " " + (y + ny * h).toFixed(1) + "Q" + (x + nx * h * .3 + tx * w * .5).toFixed(1) + " " + (y + ny * h * .3 + ty * w * .5).toFixed(1) + " " + (x + tx * w).toFixed(1) + " " + (y + ty * w).toFixed(1) + "Z", "url(#" + u + 'hdp)', "#8a3410", .6); }
        var pq = "";
        [-1, 1].forEach(function (s2) {
          /* sur l'épaule puis le long du bras (bord extérieur de la manche) */
          [[22, 122.6, 0, -1], [31, 124.4, .15, -1]].forEach(function (q) { pq += pique(X(s2, q[0]), q[1], s2 * q[2], q[3], 5.4, 2.6); });
          [132, 145, 158, 172, 186].forEach(function (y, j) { var e = entre(G.brasExt, y - 1, y)[1]; pq += pique(X(s2, e[0] + 2.2), y, s2 * .96, -.28, 6.2 - j * .6, 2.6 - j * .15); });
        });
        var ventre = "M110.6 140Q120 137 129.4 140Q132.6 200 129 256Q120 262 111 256Q107.4 200 110.6 140Z", pl = "";
        for (var vy = 149; vy < 258; vy += 8.6) pl += P("M104 " + vy.toFixed(1) + "Q120 " + (vy + 3.4).toFixed(1) + " 136 " + vy.toFixed(1), null, dorl, .9) + P("M104 " + (vy + 1.2).toFixed(1) + "Q120 " + (vy + 4.6).toFixed(1) + " 136 " + (vy + 1.2).toFixed(1), null, "#fff4c4", .7, ' opacity=".8"');
        /* la queue, derrière les jambes, qui sort à droite */
        var qx = X(1, B.hi - 4), qd = "M" + qx + " 246C" + (qx + 16) + " 262 " + (qx + 30) + " 284 " + (qx + 26) + " 318C" + (qx + 24) + " 330 " + (qx + 30) + " 338 " + (qx + 36) + " 340C" + (qx + 26) + " 344 " + (qx + 18) + " 332 " + (qx + 18) + " 318C" + (qx + 20) + " 292 " + (qx + 8) + " 272 " + (qx - 6) + " 260Z";
        var qp = [[qx + 12, 260, .8, -.6], [qx + 21, 276, .92, -.38], [qx + 26, 294, 1, -.05], [qx + 26.6, 312, 1, .12]].map(function (q, j) { return pique(q[0], q[1], q[2], q[3], 5.6 - j * .6, 2.4); }).join("");
        var bout = P("M" + (qx + 34) + " 338l10 -1 -4 8 -9 -2z", "url(#" + u + 'hdp)', "#8a3410", .6);
        return {
          arr: sc + '<g class="av-queue" style="transform-origin:' + qx + 'px 250px">' + qp + P(qd, dv, dvl, 1.1) + P(qd, "url(#" + u + 'hds)') + P(qd, "url(#" + u + "S)") + bout + "</g>",
          av: T.svg + clip("hd", T.d, '<rect y="110" width="240" height="160" fill="url(#' + u + 'hds)" opacity=".9"/>') +
            P(ventre, dor, dorl, 1) + clip("hdv", ventre, pl + P("M120 140V262", null, dorl, .5, ' opacity=".3"')) + P(ventre, "url(#" + u + "S)") +
            bande(dvf, dvl, 264, 7) + manchette(dvf, dvl, 248, 7) + pq +
            capuche(dv, dvl) + clip("hdc", "M98.4 125Q99 110 120 113.6Q141 110 141.6 125Q137 141 120 143Q103 141 98.4 125Z", '<rect x="96" y="108" width="48" height="40" fill="url(#' + u + 'hds)" opacity=".8"/>') +
            pique(100, 118, -.86, -.5, 5, 2.2) + pique(140, 118, .86, -.5, 5, 2.2) + pique(98.8, 126, -1, -.1, 4.4, 2) + pique(141.2, 126, 1, -.1, 4.4, 2) +
            cordons(dor, 24) + C(X(-1, 16), 158, 1.6, "#ffd23f", ' stroke="#8a5a00" stroke-width=".5"') + C(X(-1, 16), 158, .6, "#1c1d22")
        };
      }
      case "h-samourai": { /* armure de samouraï : cuirasse laquée à lames, laçage de soie rouge, garde-épaules, jupe de lames, manches armurées, emblème d'or, bannière au dos */
        var la = "#1b1b22", lal = "#000", or2 = "#e8b923", orl = "#8a6400", rouge = "#d42a2a", rgl = "#7a0f0f";
        var sd = '<defs><linearGradient id="' + u + 'hsl" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#4a4a58"/><stop offset=".3" stop-color="#22222b"/><stop offset=".62" stop-color="#121218"/><stop offset="1" stop-color="#2a2a34"/></linearGradient>' +
          '<linearGradient id="' + u + 'hsb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>' +
          '<pattern id="' + u + 'hsk" width="3.6" height="3.2" patternUnits="userSpaceOnUse"><rect width="3.6" height="3.2" fill="#1f2a4a"/><circle cx=".9" cy=".9" r=".85" fill="none" stroke="#9aa3b8" stroke-width=".4"/><circle cx="2.7" cy="2.5" r=".85" fill="none" stroke="#9aa3b8" stroke-width=".4"/></pattern>' +
          '<linearGradient id="' + u + 'hso" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#e8b923"/><stop offset="1" stop-color="#a87a00"/></linearGradient></defs>';
        T = tissu(G, B, u, "#1f2a4a", 247, 258, "#0a1124", 1.4);
        var lame = function (d, y0, y1, xg, xd, n, pas) { /* lames laquées (lumière en haut, ombre en bas) laçées de soie rouge par paires espacées (sugake) */
          var r = "", h = (y1 - y0) / n, k, j, w = xd - xg, np = Math.max(1, Math.round(w / (pas || 9))), dx = w / np;
          for (k = 0; k < n; k++) { var a = y0 + k * h; r += '<rect x="' + xg + '" y="' + a.toFixed(1) + '" width="' + w + '" height="' + h.toFixed(1) + '" fill="url(#' + u + 'hsb)"/>' + P("M" + xg + " " + (a + h).toFixed(1) + "H" + xd, null, "#000", 1) + P("M" + xg + " " + (a + .9).toFixed(1) + "H" + xd, null, "#8a8a9c", .45, ' opacity=".45"'); }
          for (j = 0; j < np; j++) { var cx2 = xg + dx * (j + .5);
            for (k = 0; k < n; k++) { var b = y0 + k * h;
              r += P("M" + (cx2 - 1.1).toFixed(1) + " " + (b + 1.2).toFixed(1) + "V" + (b + h - .8).toFixed(1) + "M" + (cx2 + 1.1).toFixed(1) + " " + (b + 1.2).toFixed(1) + "V" + (b + h - .8).toFixed(1), null, rouge, 1.3) +
                P("M" + (cx2 - 1.4).toFixed(1) + " " + (b + 1.4).toFixed(1) + "V" + (b + h * .45).toFixed(1), null, "#ff9a9a", .35, ' opacity=".8"');
            }
            r += P("M" + (cx2 - 2.2).toFixed(1) + " " + (y0 + .4).toFixed(1) + "l4.4 3M" + (cx2 + 2.2).toFixed(1) + " " + (y0 + .4).toFixed(1) + "l-4.4 3", null, rouge, 1.1);
          }
          return clip("hsl" + (++NSAM), d, r);
        };
        var NSAM = 0;
        /* cuirasse (dō) : plaque de poitrine puis lames */
        var dk = function (y) { return [-1, 1].map(function () { return 0; }); };
        var doD = "M" + pt(-1, [B.sh - 12.5, 132]) + "Q120 126 " + pt(1, [B.sh - 12.5, 132]) + "L" + pt(1, [B.wa + 3.6, 222]) + "Q120 226 " + pt(-1, [B.wa + 3.6, 222]) + "Z";
        var mune = "M" + pt(-1, [B.sh - 12.5, 132]) + "Q120 126 " + pt(1, [B.sh - 12.5, 132]) + "L" + pt(1, [B.sh - 14, 168]) + "Q120 172 " + pt(-1, [B.sh - 14, 168]) + "Z";
        /* mitsu-tomoe : trois virgules qui tournent, en or */
        var tomoe = "";
        for (var ti = 0; ti < 3; ti++) tomoe += '<g transform="rotate(' + (ti * 120) + ' 120 150)">' + P("M120 145.6a2.3 2.3 0 1 1 -.1 0Q124.8 146.6 124.6 151.4Q123.4 147.4 120 147.9Z", "url(#" + u + 'hso)', orl, .35) + "</g>";
        /* jupe de lames (kusazuri) : 5 panneaux */
        var ks = "", kp = [[-30, -18], [-17.4, -5.6], [-6, 6], [5.6, 17.4], [18, 30]];
        kp.forEach(function (q, j) {
          var e = j === 0 || j === 4 ? 4 : (j === 2 ? 0 : 2), x0 = 120 + q[0] - (j < 2 ? e : 0), x1 = 120 + q[1] + (j > 2 ? e : 0);
          var d = "M" + (120 + q[0]) + " 222L" + (120 + q[1]) + " 222L" + x1 + " 298L" + x0 + " 298Z";
          ks += P(d, "url(#" + u + 'hsl)', lal, .9) + lame(d, 222, 298, Math.min(x0, 120 + q[0]) - 1, Math.max(x1, 120 + q[1]) + 1, 4, 30) + P("M" + x0 + " 296.4L" + x1 + " 296.4", null, "url(#" + u + 'hso)', 2.4) + P("M" + x0 + " 295.4L" + x1 + " 295.4", null, "#fff6c8", .4, ' opacity=".7"');
        });
        /* garde-épaules (sode) : grandes plaques laçées sur le haut des bras */
        var so = "";
        [-1, 1].forEach(function (s2) {
          var d = "M" + pt(s2, [B.sh - 13, 125]) + "Q" + pt(s2, [B.sh, 119]) + " " + pt(s2, [B.sh + 10, 126]) + "L" + pt(s2, [B.sh + 13, 176]) + "Q" + pt(s2, [B.sh, 181]) + " " + pt(s2, [B.sh - 10, 176]) + "Z";
          var xa = Math.min(X(s2, B.sh - 14), X(s2, B.sh + 14)), xb = Math.max(X(s2, B.sh - 14), X(s2, B.sh + 14));
          so += P(d, "url(#" + u + 'hsl)', lal, 1) + lame(d, 130, 180, xa, xb, 5, 14) + P("M" + pt(s2, [B.sh - 13, 125]) + "Q" + pt(s2, [B.sh, 119]) + " " + pt(s2, [B.sh + 10, 126]) + "L" + pt(s2, [B.sh + 10.4, 131]) + "Q" + pt(s2, [B.sh, 124.6]) + " " + pt(s2, [B.sh - 12.6, 130.4]) + "Z", "url(#" + u + 'hso)', orl, .6) +
            P("M" + pt(s2, [B.sh - 10, 176]) + "Q" + pt(s2, [B.sh, 181]) + " " + pt(s2, [B.sh + 13, 176]), null, "url(#" + u + 'hso)', 1.8) +
            /* nœud de soie rouge (agemaki) sur l'épaule */
            '<g transform="translate(' + X(s2, B.sh - 9) + ' 122)">' + P("M0 0Q-5 -4 -6 1Q-5 4 0 1Q5 4 6 1Q5 -4 0 0Z", rouge, rgl, .6) + P("M-1 1L-3 8M1 1L3 8", null, rouge, 1.2) + C(0, .4, 1.2, "#ff5a5a", ' stroke="' + rgl + '" stroke-width=".4"') + "</g>";
        });
        /* manches armurées (kote) : cotte de mailles et petites plaques hexagonales */
        var ko = clip("hskc", formeManche(-1, G, 247, 1.4) + formeManche(1, G, 247, 1.4), '<rect y="190" width="240" height="60" fill="url(#' + u + 'hsk)"/>' +
          [-1, 1].map(function (s2) { var r = ""; [200, 212, 224, 236].forEach(function (y) { var e = entre(G.brasExt, y - 1, y)[1], i2 = entre(G.brasInt, y - 1, y)[1], xm = X(s2, (e[0] + i2[0]) / 2); r += P("M" + (xm - 3.6) + " " + y + "l1.8 -3h3.6l1.8 3l-1.8 3h-3.6z", "url(#" + u + 'hsl)', "url(#" + u + 'hso)', .7) + P("M" + (xm - 1.8) + " " + (y - 2.4) + "h3.6", null, "#fff", .5, ' opacity=".5"') + C(xm, y, .7, "url(#" + u + 'hso)'); }); return r; }).join(""));
        /* bannière (sashimono) dans le dos, qui ondule */
        var bx = X(-1, 26), ban = '<g class="av-ondule">' + P("M" + bx + " 118V4", null, "#2a1a10", 2) + P("M" + (bx - 1) + " 6H" + (bx - 24) + "V84Q" + (bx - 16) + " 80 " + (bx - 1) + " 86Z", "#b8141f", "#5a0a0f", 1) +
          P("M" + (bx - 3) + " 10H" + (bx - 22) + "V80", null, "#ff5a5a", .6, ' opacity=".5"') + '<g transform="translate(' + (bx - 12.5) + ' 44) scale(1.25) translate(-120 -150)">' + tomoe.replace(/url\(#[^)]*hso\)/g, "#ffd23f") + "</g>" + C(bx - 12.5, 44, 9.6, "none", ' stroke="#ffd23f" stroke-width="1"') + C(bx, 3, 2, "url(#" + u + 'hso)') + "</g>";
        return {
          arr: sd + ban,
          av: T.svg + ko + manchette("#151a2c", "#000", 247, 6) +
            /* cuirasse */
            P(doD, "url(#" + u + 'hsl)', lal, 1.2) + lame(doD, 168, 222, 60, 180, 6, 12) + P(mune, "url(#" + u + 'hsl)', lal, 1) + P(mune, "url(#" + u + 'hsb)') +
            P("M" + pt(-1, [B.sh - 12.5, 132]) + "Q120 126 " + pt(1, [B.sh - 12.5, 132]), null, "url(#" + u + 'hso)', 2.6) + P("M" + pt(-1, [B.sh - 14, 168]) + "Q120 172 " + pt(1, [B.sh - 14, 168]), null, "url(#" + u + 'hso)', 1.6) +
            P("M" + pt(-1, [B.sh - 14, 140]) + "Q120 132 " + pt(1, [B.sh - 14, 140]), null, "#fff", 1.4, ' opacity=".18"') +
            C(120, 150, 8.6, "#121218", ' stroke="url(#' + u + 'hso)" stroke-width="1.4"') + tomoe + C(120, 150, 1.2, "url(#" + u + 'hso)') +
            /* ceinture de soie (obi) */
            P("M" + pt(-1, [B.wa + 3.6, 217]) + "Q120 221 " + pt(1, [B.wa + 3.6, 217]) + "L" + pt(1, [B.wa + 3.8, 225]) + "Q120 229 " + pt(-1, [B.wa + 3.8, 225]) + "Z", "#e9e2cf", "#8a7a5a", .8) +
            P("M" + pt(-1, [B.wa + 3.6, 221]) + "Q120 225 " + pt(1, [B.wa + 3.6, 221]), null, rouge, 1.2) +
            ks + so +
            /* col (nodowa) */
            P("M106 116Q120 124 134 116L136 126Q120 136 104 126Z", "#1b1b22", lal, 1) + P("M106 116Q120 124 134 116", null, "url(#" + u + 'hso)', 1.4) + lame("M106 116Q120 124 134 116L136 126Q120 136 104 126Z", 118, 132, 100, 140, 2) +
            scint(X(-1, B.sh - 2), 120, 3.2, "#fff6b0", ' class="av-scint"') + scint(126, 146, 2.6, "#fff6b0", ' class="av-scint" style="animation-delay:.6s"') + scint(X(1, 20), 296, 2.4, "#fff6b0", ' class="av-scint" style="animation-delay:1.1s"')
        };
      }
      /* ================= MODE (déc. 2026, lot mode) ================= */
      case "h-colroule": { /* pull col roulé : maille côtelée, torsade centrale, col replié */
        var cq = ton(id), cr = cq[0], crl = cq[1], crf = teinte(cr, -0.14);
        T = tissu(G, B, u, cr, 248, 258, crl);
        var cotes = ""; for (var cx1 = 70; cx1 <= 170; cx1 += 3.2) cotes += "M" + cx1.toFixed(1) + " 124V262";
        var tors = ""; for (var ty = 132; ty < 250; ty += 9) tors += P("M115.6 " + ty + "C115.6 " + (ty + 4) + " 124.4 " + (ty + 5) + " 124.4 " + (ty + 9), null, crf, 1.8, ' stroke-linecap="round"') + P("M124.4 " + ty + "C124.4 " + (ty + 3) + " 121 " + (ty + 3.6) + " 120.6 " + (ty + 4.2), null, teinte(cr, -0.08), 1.8, ' stroke-linecap="round"') + P("M119.4 " + (ty + 5) + "C118.6 " + (ty + 5.8) + " 115.6 " + (ty + 6.4) + " 115.6 " + (ty + 9), null, teinte(cr, -0.08), 1.8, ' stroke-linecap="round"');
        var colR = P("M106.6 100Q120 94.6 133.4 100L135 121.6Q120 128.6 105 121.6Z", cr, crl, 1.1);
        var colC = ""; for (var cx2 = 107.6; cx2 < 133; cx2 += 2.2) colC += "M" + cx2.toFixed(1) + " 99V125";
        return { av: T.svg + clip("crc", T.d, P(cotes, null, crf, .8, ' opacity=".5"') + P(cotes, null, "#fff", .6, ' opacity="' + String(+(.45 * cq[2]).toFixed(2)).replace("0.", ".") + '" transform="translate(1.3 0)"')) +
          P("M112.4 128V254M127.6 128V254", null, crf, 1, ' opacity=".7"') + tors +
          bande(cr, crl, 258, 9) + manchette(cr, crl, 248, 10) +
          colR + clip("crk", "M106.6 100Q120 94.6 133.4 100L135 121.6Q120 128.6 105 121.6Z", P(colC, null, crf, .7, ' opacity=".65"')) +
          P("M105.6 110.6Q120 117.6 134.4 110.6", null, crl, 1) + P("M105.8 109Q120 116 134.2 109", null, "#fff", 1, ' opacity="' + String(+(.55 * cq[2]).toFixed(2)).replace("0.", ".") + '"') + P("M106 120.4Q120 127 134 120.4", null, crf, 1.4, ' opacity=".6"') };
      }
      case "h-lin": { /* chemise en lin ouverte sur un t-shirt, manches retroussées */
        var cq = ton(id), li = cq[0], lil = cq[1], te = "#fbfbf8";
        T = tissu(G, B, u, li, 206, 258, lil);
        var ouv = "M110.8 120.6L117.6 127.6L120 128.8L122.4 127.6L129.2 120.6L" + X(1, 11) + " 258H" + X(-1, 11) + "Z";
        var slub = ""; for (var sy = 128; sy < 262; sy += 3.1) { var o1 = (sy * 7) % 13; slub += "M" + (62 + o1) + " " + sy.toFixed(1) + "h" + (6 + (sy * 3) % 9) + "m" + (12 + (sy * 5) % 13) + " 0h" + (5 + (sy * 11) % 7) + "m" + (16 + (sy * 2) % 9) + " 0h" + (8 + (sy * 13) % 8) + "m" + (11 + (sy * 7) % 10) + " 0h" + (6 + (sy * 5) % 6) + "m13 0h7m9 0h5"; }
        var bord = [-1, 1].map(function (s2) { return P("M" + pt(s2, [8.8, 124]) + "L" + pt(s2, [11, 258]), null, lil, 1.1) + P("M" + pt(s2, [11.8, 127]) + "L" + pt(s2, [14, 256]), null, teinte(li, -0.2), .6, ' stroke-dasharray="1.4 1"'); }).join("");
        var plis = P("M" + X(-1, 9.6) + " 150Q" + X(-1, 15) + " 166 " + X(-1, 11.6) + " 184M" + X(1, 10.4) + " 196Q" + X(1, 16) + " 212 " + X(1, 12) + " 232", null, teinte(li, -0.16), 1, ' opacity=".7" stroke-linecap="round"');
        return { av: T.svg + clip("lnS", T.d, P(slub, null, "#fff", .7, ' opacity=".35" stroke-linecap="round"') + P(slub, null, lil, .5, ' opacity=".18" transform="translate(3 1.6)"')) +
          P(ouv, te, "#a9b0bf", .9) + P(ouv, "url(#" + u + "S)") + P("M110.4 121Q120 131.6 129.6 121", null, "#dcdfe6", 2.4) + P("M114 158Q120 162 126 158M115 196Q120 199 125 196", null, "#dcdfe6", .8, ' opacity=".8"') +
          bord + plis + boutons(X(1, 13.6), [146, 170, 194, 218, 242], "#f6f1e4", "#8a8270") +
          [146, 170, 194, 218, 242].map(function (y) { return P("M" + (X(-1, 13.4) - 1.6) + " " + y + "h3.2", null, lil, .8); }).join("") +
          poche(X(-1, 25), 148, 13, 15, li, lil, { surp: teinte(li, -0.24) }) +
          colChemise(li, lil, true) + revRoule(teinte(li, 0.06), lil, 206, 10) };
      }
      case "h-blazer": { /* blazer ajusté sur chemise blanche : revers crantés, pochette, poches à rabat */
        var cq = ton(id), bz = cq[0], bzl = cq[1], bzc = teinte(bz, 0.1);
        T = tissu(G, B, u, bz, 248, 262, bzl);
        var serge = ""; for (var sg = -140; sg < 240; sg += 3) serge += "M" + sg + " 120l140 150";
        var chem = "M" + X(-1, 12) + " 118.6L120 198L" + X(1, 12) + " 118.6Q120 127.4 " + X(-1, 12) + " 118.6Z";
        return { av: T.svg + clip("bzS", T.d, P(serge, null, "#fff", .5, ' opacity=".07"')) +
          P(chem, "#fbfbf8", "#a9b0bf", .9) + P("M120 130V196", null, "#d9dce4", 1) + boutons(121.4, [146, 166, 186], "#fff", "#a9b0bf") + colChemise("#fbfbf8", "#a9b0bf", true) +
          lapels(bzc, bzl, 22.6, 25.4, 198, teinte(bz, -0.2)) +
          P("M120 198V240Q120.6 254 " + X(1, 9) + " 262", null, bzl, 1.1) + boutons(120, [206, 232], cq[2], cq[3]) +
          [-1, 1].map(function (s2) { var x0 = X(s2, 24); return P("M" + (x0 - 10) + " 228h20v5.6q0 1.2 -1.2 1.2h-17.6q-1.2 0 -1.2 -1.2z", teinte(bz, 0.04), bzl, .9) + P("M" + (x0 - 9) + " 232.8h18", null, teinte(bz, -0.25), .5, ' stroke-dasharray="1.2 .9"'); }).join("") +
          P("M" + (X(1, 24) - 7) + " 152h14", null, bzl, 1.2) + P("M" + (X(1, 24) - 5.4) + " 152L" + (X(1, 24) - 3) + " 146.4L" + (X(1, 24) - .4) + " 151.2L" + (X(1, 24) + 2.4) + " 145.6L" + (X(1, 24) + 5) + " 152Z", cq[4], cq[5], .7) + P("M" + (X(1, 24) - 3) + " 147.4L" + (X(1, 24) - 1.6) + " 151.4", null, "#fff", .6, ' opacity=".8"') +
          [-1, 1].map(function (s2) { return [240, 243.4, 246.8].map(function (y) { var a = entre(G.brasExt, y - 1, y)[1]; return C(X(s2, a[0] - 1.4), y, .9, cq[2], ' stroke="' + cq[3] + '" stroke-width=".35"'); }).join(""); }).join("") };
      }
      case "h-trench": { /* trench beige : croisé, ceinture à boucle, pattes d'épaule, rabat tempête */
        var cq = ton(id), tr = cq[0], trl = cq[1], trf = teinte(tr, -0.16);
        T = tissu(G, B, u, tr, 248, 318, trl);
        var gab = ""; for (var gb = -160; gb < 240; gb += 2.6) gab += "M" + gb + " 118l160 210";
        var bk = function (x, y) { return C(x, y, 2, cq[2], ' stroke="' + cq[3] + '" stroke-width=".5"') + C(x - .6, y - .5, .4, "#c9b08a") + C(x + .6, y + .5, .4, "#c9b08a") + C(x + .6, y - .5, .4, "#c9b08a") + C(x - .6, y + .5, .4, "#c9b08a"); };
        var ceint = P("M" + X(-1, kCote(211, 318) + .6) + " 210.6Q120 213.6 " + X(1, kCote(211, 318) + .6) + " 210.6L" + X(1, kCote(220, 318) + .6) + " 219.6Q120 222.6 " + X(-1, kCote(220, 318) + .6) + " 219.6Z", tr, trl, 1) +
          P("M" + X(-1, B.wa + 2) + " 212.6Q120 215.6 " + X(1, B.wa + 2) + " 212.6M" + X(-1, B.wa + 2) + " 217.8Q120 220.8 " + X(1, B.wa + 2) + " 217.8", null, trf, .6, ' stroke-dasharray="1.4 1"');
        return { av: T.svg + clip("trS", T.d, P(gab, null, "#fff", .45, ' opacity=".12"')) +
          P("M" + X(-1, 16) + " 122L" + X(-1, 31) + " 130L" + X(-1, 31) + " 172Q" + X(-1, 22) + " 178 " + X(-1, 14) + " 174Z", teinte(tr, 0.04), trl, 1) + P("M" + X(-1, 29) + " 133V169", null, trf, .6, ' stroke-dasharray="1.4 1"') +
          P("M" + X(1, 6) + " 200L" + X(1, 12) + " 318", null, trl, 1.1) + P("M" + X(1, 8.6) + " 224L" + X(1, 14.4) + " 316", null, trf, .6, ' stroke-dasharray="1.4 1"') +
          lapels(teinte(tr, 0.03), trl, 26, 28, 182, trf) +
          [176, 196, 236].map(function (y) { return bk(X(-1, 9), y) + bk(X(1, 9), y); }).join("") +
          ceint + '<rect x="' + (X(-1, 13) - 5) + '" y="209.4" width="10" height="11.4" rx="1.6" fill="none" stroke="' + cq[4] + '" stroke-width="1.6"/>' + P("M" + X(-1, 13) + " 210V220", null, cq[4], 1.2) +
          P("M" + (X(-1, 13) + 4) + " 216Q" + X(-1, 6) + " 222 " + X(-1, 9) + " 246L" + X(-1, 4) + " 245Q" + X(-1, 2) + " 224 " + (X(-1, 13) + 4) + " 219Z", tr, trl, .9) +
          [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.sh - 15, 124]) + "L" + pt(s2, [B.sh - 3, 127.6]) + "L" + pt(s2, [B.sh - 3.6, 132]) + "L" + pt(s2, [B.sh - 15.4, 129]) + "Z", teinte(tr, 0.05), trl, .8) + C(X(s2, B.sh - 12.6), 127, 1, cq[2]) +
            P("M" + pt(s2, [B.wa - 4, 244]) + "L" + pt(s2, [B.wa + 1, 262]), null, trl, 1.1); }).join("") +
          P("M" + X(-1, B.hi + 1) + " 312.6Q120 315 " + X(1, B.hi + 1) + " 312.6", null, trf, .6, ' stroke-dasharray="1.6 1.1"') +
          [-1, 1].map(function (s2) { var a = entre(G.brasExt, 233, 234)[1], b = entre(G.brasInt, 233, 234)[1]; return P("M" + pt(s2, [a[0] + 1.6, 230]) + "L" + pt(s2, [b[0] - 1.6, 230]) + "L" + pt(s2, [b[0] - 1.6, 236]) + "L" + pt(s2, [a[0] + 1.6, 236]) + "Z", tr, trl, .8) + '<rect x="' + (X(s2, (a[0] + b[0]) / 2) - 2.2) + '" y="231" width="4.4" height="4" rx=".6" fill="none" stroke="' + cq[4] + '" stroke-width="1"/>'; }).join("") };
      }
      case "h-cardigan": { /* cardigan court à boutons nacrés sur t-shirt blanc, maille à petits V, cerises brodées */
        var cq = ton(id), cd = cq[0], cdl = cq[1], cdf = teinte(cd, -0.13);
        var dessous = tissu(G, B, u, "#fbfbf8", 0, 258, "#a9b0bf", 0, true);
        T = tissu(G, B, u, cd, 248, 242, cdl);
        var mailleV = '<pattern id="' + u + 'kn" width="3.4" height="3.2" patternUnits="userSpaceOnUse"><path d="M.2 .4L1.7 2.6L3.2 .4" fill="none" stroke="' + cdf + '" stroke-width=".55"/></pattern>';
        var vcol = "M" + X(-1, 12) + " 118.6L120 160L" + X(1, 12) + " 118.6Q120 127.4 " + X(-1, 12) + " 118.6Z";
        var bandeV = [-1, 1].map(function (s2) { return P("M" + pt(s2, [12, 118.6]) + "L" + pt(s2, [0, 160]) + "L" + pt(s2, [0, 242]) + "L" + pt(s2, [4.6, 242]) + "L" + pt(s2, [4.6, 162]) + "L" + pt(s2, [16.2, 120.6]) + "Z", cd, cdl, .9); }).join("");
        var nacre = function (y) { return C(122.3, y, 1.9, "#fbf6ef", ' stroke="#b8a89a" stroke-width=".5"') + C(121.7, y - .6, .7, "#fff") + C(121.8, y + .3, .32, "#9a8a7a") + C(122.8, y + .3, .32, "#9a8a7a"); };
        var cerise = function (x, y) { return P("M" + x + " " + (y - 8) + "Q" + (x - 3) + " " + (y - 4) + " " + (x - 3.4) + " " + y + "M" + x + " " + (y - 8) + "Q" + (x + 2) + " " + (y - 4) + " " + (x + 3) + " " + (y + .6), null, "#3e7a3a", .8) + P("M" + x + " " + (y - 8) + "q2.6 -2.4 4.6 -.6q-2.4 1.6 -4.6 .6z", "#5aa64e", "#2e5a2a", .4) + C(x - 3.4, y + 1.6, 2.3, "#d8243a", ' stroke="#7a0d1c" stroke-width=".5"') + C(x + 3, y + 2.2, 2.3, "#e02e44", ' stroke="#7a0d1c" stroke-width=".5"') + C(x - 4.2, y + .8, .6, "#fff", ' opacity=".8"') + C(x + 2.2, y + 1.4, .6, "#fff", ' opacity=".8"'); };
        return { av: dessous.svg + "<defs>" + mailleV + "</defs>" + T.svg + clip("cdk", T.d, '<rect x="40" y="118" width="160" height="140" fill="url(#' + u + 'kn)" opacity=".8"/>') +
          P(vcol, "#fbfbf8", "#a9b0bf", .9) + P("M110.6 121Q120 131 129.4 121", null, "#dcdfe6", 2.2) + bandeV +
          [166, 184, 202, 220, 236].map(nacre).join("") + [166, 184, 202, 220, 236].map(function (y) { return P("M" + (X(-1, 2.6)) + " " + (y - 1.4) + "v2.8", null, cdl, .7); }).join("") +
          bande(cd, cdl, 242, 7) + manchette(cd, cdl, 248, 8) + cerise(X(1, 22), 156) };
      }
      case "h-claudine": { /* blouse à col Claudine festonné, manches ballon froncées, nervures */
        var cq = ton(id), bl = cq[0], bll = cq[1], blf = cq[2];
        T = tissu(G, B, u, bl, 172, 258, bll, 3.2);
        var colL = "M120 125.6C113 126.4 106 124.4 103.4 118.2C100.6 125.4 103 135.4 111 138.2C115.6 139.2 119 134 120 125.6Z";
        var fronce = [-1, 1].map(function (s2) { var r2 = ""; for (var fq = 0; fq < 5; fq++) { var a = entre(G.brasExt, 160, 161)[1][0] + 3.2, b = entre(G.brasInt, 166, 167)[1][0] - 3.2, k = a + (b - a) * (fq + .5) / 5; r2 += "M" + pt(s2, [k, 158]) + "L" + pt(s2, [k + (fq - 2) * .3, 168]); }
          return P(r2, null, blf, .8); }).join("");
        return { av: T.svg + fronce + poignetsT(cq[3], 170) +
          P("M120 130V256", null, blf, 1) + boutons(120, [146, 166, 186, 206, 226, 246], "#fff", "#c9c2b2") +
          [-1, 1].map(function (s2) { return P("M" + pt(s2, [5.6, 136]) + "V200M" + pt(s2, [8.2, 136]) + "V200M" + pt(s2, [10.8, 136]) + "V200", null, blf, .9) + P("M" + pt(s2, [6, 136]) + "V200M" + pt(s2, [8.6, 136]) + "V200", null, "#fff", .6, ' opacity="' + cq[7] + '" transform="translate(' + (s2 * .7) + ' 0)"'); }).join("") +
          '<g>' + P(colL, "#fff", bll, .9) + P("M120 125.6C113 126.4 106 124.4 103.4 118.2C100.6 125.4 103 135.4 111 138.2C115.6 139.2 119 134 120 125.6", null, "#fff", 2.4, ' stroke-dasharray=".1 2.3" stroke-linecap="round"') + P("M103.4 118.2C100.6 125.4 103 135.4 111 138.2C115.6 139.2 119 134 120 125.6", null, cq[4], .6, ' transform="translate(22.2 25.6) scale(.8)"') + "</g>" +
          '<g transform="matrix(-1 0 0 1 240 0)">' + P(colL, "#fff", bll, .9) + P("M120 125.6C113 126.4 106 124.4 103.4 118.2C100.6 125.4 103 135.4 111 138.2C115.6 139.2 119 134 120 125.6", null, "#fff", 2.4, ' stroke-dasharray=".1 2.3" stroke-linecap="round"') + P("M103.4 118.2C100.6 125.4 103 135.4 111 138.2C115.6 139.2 119 134 120 125.6", null, cq[4], .6, ' transform="translate(22.2 25.6) scale(.8)"') + "</g>" +
          P("M120 128.6L113.6 125L114 132.6Z", cq[4], cq[5], .6) + P("M120 128.6L126.4 125L126 132.6Z", cq[4], cq[5], .6) + P("M119 129L117 136.6M121 129L123 136.6", null, cq[4], 1.2, ' stroke-linecap="round"') + C(120, 128.8, 1.6, cq[6], ' stroke="' + cq[5] + '" stroke-width=".5"') };
      }
      case "h-tweed": { /* veste en tweed bouclé rose : galon tressé, boutons dorés, chaînette */
        var cq = ton(id), tw = cq[0], twl = cq[1];
        var boucle = '<pattern id="' + u + 'twd" width="7" height="6" patternUnits="userSpaceOnUse"><rect width="7" height="6" fill="' + tw + '"/>' +
          '<path d="M.4 1.2h1.6M3.6 .8h2M1.6 3.4h2.2M4.8 3.8h1.8M.6 5.2h1.4M3.2 5.4h1.6" stroke="' + cq[2] + '" stroke-width=".9" stroke-linecap="round"/>' +
          '<path d="M2.4 2.2h1.2M5.6 2.2h1M.2 4.2h.9M4 4.6h.8" stroke="' + cq[3] + '" stroke-width=".8" stroke-linecap="round"/>' + '<circle cx="6.2" cy="5" r=".5" fill="' + cq[4] + '"/><circle cx="1.2" cy="2.6" r=".45" fill="' + cq[5] + '"/></pattern>';
        T = tissu(G, B, u, "url(#" + u + "twd)", 248, 248, twl);
        var galon = function (d) { return P(d, null, cq[6], 3) + P(d, null, cq[7], 1.1, ' stroke-dasharray="1.3 1.3"') + P(d, null, cq[7], .4, ' opacity=".6"'); };
        var bouton = function (x, y) { return C(x, y, 2.4, "#e0b23a", ' stroke="#8a6400" stroke-width=".6"') + C(x, y, 1.4, "none", ' stroke="#fff3b0" stroke-width=".5"') + C(x - .7, y - .7, .6, "#fff8d6"); };
        return { av: "<defs>" + boucle + "</defs>" + T.svg + P(T.d, "url(#" + u + "S)") +
          galon("M" + X(-1, 12.6) + " 119.4Q120 133 " + X(1, 12.6) + " 119.4") + galon("M120 131V247") + galon("M" + X(-1, B.hi + 1) + " 245.4Q120 248.4 " + X(1, B.hi + 1) + " 245.4") +
          [-1, 1].map(function (s2) { var px = X(s2, 22); return P("M" + (px - 7) + " 154h14v12q0 2 -2 2h-10q-2 0 -2 -2z", "url(#" + u + "twd)", twl, .8) + galon("M" + (px - 7) + " 154.6h14") + bouton(px, 158.6) +
            P("M" + (X(s2, 24) - 9) + " 206h18v18q0 2.4 -2.4 2.4h-13.2q-2.4 0 -2.4 -2.4z", "url(#" + u + "twd)", twl, .8) + galon("M" + (X(s2, 24) - 9) + " 206.6h18") + bouton(X(s2, 24), 211.4); }).join("") +
          [146, 170, 194, 218].map(function (y) { return bouton(X(1, 5.4), y); }).join("") +
          P("M" + X(-1, B.hi - 2) + " 243Q120 245.6 " + X(1, B.hi - 2) + " 243", null, "#e0b23a", 1.1, ' stroke-dasharray="1.6 .7" opacity=".9"') +
          [-1, 1].map(function (s2) { var a = entre(G.brasExt, 242, 243)[1], b = entre(G.brasInt, 242, 243)[1]; return galon("M" + pt(s2, [a[0] + 1.6, 242]) + "L" + pt(s2, [b[0] - 1.6, 242])) + bouton(X(s2, a[0] - 2.4), 237); }).join("") };
      }
      case "h-bomber": { /* bomber en satin émeraude : reflets, bords côtes rayés, fleur brodée, poche zippée sur la manche */
        var cq = ton(id), bm = cq[0], bml = cq[1], or2 = cq[2];
        MATIERE = { m: "satin" }; T = tissu(G, B, u, bm, 248, 250, bml, 1.2);
        var rayure = function (y, h) { return P("M" + X(-1, kCote(y - h * .4, 250) - 1) + " " + (y - h * .4) + "Q120 " + (y - h * .4 + 2.6) + " " + X(1, kCote(y - h * .4, 250) - 1) + " " + (y - h * .4), null, or2, 1.1) + P("M" + X(-1, kCote(y - h * .65, 250) - 1) + " " + (y - h * .65) + "Q120 " + (y - h * .65 + 2.6) + " " + X(1, kCote(y - h * .65, 250) - 1) + " " + (y - h * .65), null, "#fff", .8); };
        var fleur = function (x, y) { var f2 = ""; for (var pf = 0; pf < 5; pf++) { var ag = pf * 72 - 90; f2 += '<g transform="translate(' + x + " " + y + ") rotate(" + ag + ')">' + P("M0 0C2.6 -2 5.6 -1.6 6.6 0C5.6 1.6 2.6 2 0 0Z", "#ffc3d4", "#b0476a", .4) + P("M1 0H5.4M2 -.8L5 -.4M2 .8L5 .4", null, "#ff8fb0", .35) + "</g>"; } return f2 + C(x, y, 1.3, "#ffd23f", ' stroke="#a87a00" stroke-width=".3"'); };
        return { av: T.svg + zip(127, 250, bml, "#d4b46a") +
          colCote(bm, bml) + P("M107 121Q120 133.6 133 121", null, or2, 1) + P("M108 123.2Q120 135.4 132 123.2", null, "#fff", .7) +
          bande(bm, bml, 250, 9) + rayure(250, 9) + manchette(bm, bml, 248, 9) +
          [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.wa - 6, 214]) + "L" + pt(s2, [B.wa - 2, 236]), null, "#3a1e12", 2.2, ' stroke-linecap="round"') + P("M" + pt(s2, [B.wa - 6, 214]) + "L" + pt(s2, [B.wa - 2, 236]), null, "#7a4a2a", .7); }).join("") +
          '<rect x="' + (X(-1, B.sh + 1.4) - 5) + '" y="160" width="10" height="13" rx="1.2" fill="' + teinte(bm, 0.05) + '" stroke="' + bml + '" stroke-width=".7" transform="rotate(4 ' + X(-1, B.sh + 1.4) + ' 166)"/>' + P("M" + (X(-1, B.sh + 1.4) - 3.6) + " 162.6h7.2", null, "#c9cfd8", 1, ' stroke-dasharray=".6 .5"') + '<rect x="' + (X(-1, B.sh + 1.4) + 2.4) + '" y="161.6" width="1.6" height="4" rx=".5" fill="#d4b46a"/>' +
          fleur(X(1, 22), 152) + P("M" + (X(1, 22) - 2) + " 157Q" + (X(1, 22) - 6) + " 164 " + (X(1, 22) - 12) + " 166", null, "#5aa64e", .9) + P("M" + (X(1, 22) - 8) + " 163.6q-2 -2.6 -4.6 -1.6q1.8 2.6 4.6 1.6z", "#5aa64e", "#2e5a2a", .3) };
      }
      /* ================= LÉGENDAIRES (lot mode) ================= */
      case "h-galaxie": { /* veste galaxie : nébuleuses, étoiles, galaxie spirale, passepoils néon pulsés */
        var gx = '<linearGradient id="' + u + 'gx" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#0d0a33"/><stop offset=".45" stop-color="#2b1470"/><stop offset=".8" stop-color="#16307a"/><stop offset="1" stop-color="#0a1340"/></linearGradient>' +
          '<radialGradient id="' + u + 'gn1"><stop offset="0" stop-color="#ff5ec8" stop-opacity=".75"/><stop offset="1" stop-color="#ff5ec8" stop-opacity="0"/></radialGradient>' +
          '<radialGradient id="' + u + 'gn2"><stop offset="0" stop-color="#36e2ff" stop-opacity=".6"/><stop offset="1" stop-color="#36e2ff" stop-opacity="0"/></radialGradient>' +
          '<radialGradient id="' + u + 'gc"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#ffe8a8"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>';
        T = tissu(G, B, u, "url(#" + u + "gx)", 248, 256, "#05041a");
        var et = ""; for (var ge = 0; ge < 70; ge++) { var gx1 = 58 + (ge * 53) % 126, gy1 = 126 + (ge * 37) % 132; et += C(gx1, gy1, ge % 7 ? .45 : .9, "#fff", ge % 5 ? ' opacity=".8"' : ""); }
        var neon = function (d) { return P(d, null, "#6ff3ff", 3.4, ' opacity=".28" class="av-pulse"') + P(d, null, "#bffaff", 1); };
        var gal = '<g transform="translate(' + X(-1, 20) + ' 190) rotate(-24)">' + E(0, 0, 13, 5.4, "url(#" + u + "gc)") + P("M-12 0C-10 -6 4 -7 9 -2C12 1 6 5 0 4", null, "#cfc4ff", 1.1, ' opacity=".8"') + P("M12 0C10 6 -4 7 -9 2C-12 -1 -6 -5 0 -4", null, "#ffb0e4", 1.1, ' opacity=".8"') + C(0, 0, 2, "#fff") + "</g>";
        return { av: "<defs>" + gx + "</defs>" + T.svg + clip("gxN", T.d, E(X(1, 20), 160, 28, 22, "url(#" + u + "gn1)") + E(X(-1, 14), 232, 30, 20, "url(#" + u + "gn2)") + E(X(-1, B.sh + 2), 170, 12, 30, "url(#" + u + "gn1)") + E(X(1, B.sh + 4), 214, 12, 26, "url(#" + u + "gn2)") + et + gal +
            '<g class="av-filante"><rect x="70" y="138" width="40" height="1.6" rx=".8" fill="#fff" opacity=".9" transform="rotate(28 70 138)"/></g>' +
            [[X(1, 30), 140, 3.4, 0], [X(-1, 30), 230, 3, .7], [X(1, 12), 236, 2.6, 1.3], [X(-1, B.sh + 3), 210, 2.6, .4], [X(1, B.sh + 2), 170, 2.8, 1]].map(function (q) { return scint(q[0], q[1], q[2], "#fff", ' class="av-scint" style="animation-delay:' + q[3] + 's"'); }).join("")) +
          P("M105.4 118Q120 134 134.6 118L131.6 123.6Q120 133.4 108.4 123.6Z", "#0d0a33", "#05041a", .9) + neon("M106.6 120.4Q120 133.4 133.4 120.4") +
          neon("M120 128V255") + neon("M" + X(-1, B.hi) + " 251.6Q120 254.4 " + X(1, B.hi) + " 251.6") +
          [-1, 1].map(function (s2) { var a = entre(G.brasExt, 241, 242)[1], b = entre(G.brasInt, 241, 242)[1]; return neon("M" + pt(s2, [a[0] + 1.6, 241]) + "L" + pt(s2, [b[0] - 1.6, 241])) + neon("M" + pt(s2, [B.sh - 7.6, 126]) + "Q" + pt(s2, [B.sh - 4, 146]) + " " + pt(s2, [B.sh - 11.6, 162])); }).join("") +
          '<rect x="117.6" y="129" width="4.8" height="7.6" rx="1.4" fill="#bffaff" stroke="#36e2ff" stroke-width=".6"/>' + etoile(120, 134.6, 2.6, "#ffe680") };
      }
      case "h-dragon": { /* kimono du dragon : soie noire, col croisé doré, obi rouge, dragon d'or brodé */
        var kg = '<linearGradient id="' + u + 'kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2533"/><stop offset=".5" stop-color="#141119"/><stop offset="1" stop-color="#0a090d"/></linearGradient>' +
          '<linearGradient id="' + u + 'ko" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe27a"/><stop offset=".5" stop-color="#e0a400"/><stop offset="1" stop-color="#ffd23f"/></linearGradient>';
        MATIERE = { m: "satin", c: "#2b2438", o: { brillant: .5 } }; T = tissu(G, B, u, "url(#" + u + "kg)", 236, 262, "#000", 7);
        /* le dragon : 4 arcs de Bézier échantillonnés, pour poser écailles, crête et pattes le long du corps */
        var segD = [[[X(1, B.sh + 9), 232], [X(1, B.sh), 200], [X(1, 30), 248], [X(1, 10), 245]], [[X(1, 10), 245], [X(-1, 10), 242], [X(-1, 30), 238], [X(-1, 26), 206]],
          [[X(-1, 26), 206], [X(-1, 22), 182], [X(-1, 2), 188], [X(-1, 7), 168]], [[X(-1, 7), 168], [X(-1, 11), 156], [X(-1, 27), 162], [X(-1, 24), 147]]];
        var ptsD = [];
        segD.forEach(function (q) { for (var t1 = 0; t1 < 1; t1 += 1 / 14) { var m = 1 - t1;
          ptsD.push({ x: m * m * m * q[0][0] + 3 * m * m * t1 * q[1][0] + 3 * m * t1 * t1 * q[2][0] + t1 * t1 * t1 * q[3][0], y: m * m * m * q[0][1] + 3 * m * m * t1 * q[1][1] + 3 * m * t1 * t1 * q[2][1] + t1 * t1 * t1 * q[3][1],
            tx: 3 * m * m * (q[1][0] - q[0][0]) + 6 * m * t1 * (q[2][0] - q[1][0]) + 3 * t1 * t1 * (q[3][0] - q[2][0]), ty: 3 * m * m * (q[1][1] - q[0][1]) + 6 * m * t1 * (q[2][1] - q[1][1]) + 3 * t1 * t1 * (q[3][1] - q[2][1]) }); } });
        ptsD.forEach(function (q) { var n = Math.sqrt(q.tx * q.tx + q.ty * q.ty) || 1; q.tx /= n; q.ty /= n; });
        var corps = segD.map(function (q, j) { return (j ? "" : "M" + q[0][0].toFixed(1) + " " + q[0][1]) + "C" + q.slice(1).map(function (v) { return v[0].toFixed(1) + " " + v[1]; }).join(" "); }).join("");
        var f2 = function (v) { return v.toFixed(1); }, crete = "", ecailles = "", pattes = "";
        ptsD.forEach(function (q, j) {
          var k = 1 - j / ptsD.length * .35, w = 3.2 * k;
          if (j % 2 === 0 && j > 1 && j < ptsD.length - 3) crete += "M" + f2(q.x - q.tx * 1.8 - q.ty * w) + " " + f2(q.y - q.ty * 1.8 + q.tx * w) + "L" + f2(q.x - q.ty * (w + 4.2 * k) + q.tx * 1.4) + " " + f2(q.y + q.tx * (w + 4.2 * k) + q.ty * 1.4) + "L" + f2(q.x + q.tx * 1.8 - q.ty * w) + " " + f2(q.y + q.ty * 1.8 + q.tx * w) + "Z";
          if (j > 0) ecailles += "M" + f2(q.x - q.ty * w * .8) + " " + f2(q.y + q.tx * w * .8) + "Q" + f2(q.x + q.tx * 2.2) + " " + f2(q.y + q.ty * 2.2) + " " + f2(q.x + q.ty * w * .8) + " " + f2(q.y - q.tx * w * .8);
          if (j === 12 || j === 34) { var bx = q.x + q.ty * (w + 1), by = q.y - q.tx * (w + 1); pattes += "M" + f2(q.x) + " " + f2(q.y) + "L" + f2(bx + q.ty * 3) + " " + f2(by - q.tx * 3) + "M" + f2(bx + q.ty * 3) + " " + f2(by - q.tx * 3) + "l" + f2(q.tx * 2.6 + q.ty * 1.6) + " " + f2(q.ty * 2.6 - q.tx * 1.6) + "M" + f2(bx + q.ty * 3) + " " + f2(by - q.tx * 3) + "l" + f2(q.ty * 3) + " " + f2(-q.tx * 3) + "M" + f2(bx + q.ty * 3) + " " + f2(by - q.tx * 3) + "l" + f2(-q.tx * 2.6 + q.ty * 1.6) + " " + f2(-q.ty * 2.6 - q.tx * 1.6); }
        });
        var fin = ptsD[ptsD.length - 1], angT = Math.atan2(fin.ty, fin.tx) * 180 / Math.PI;
        var tete = '<g transform="translate(' + f2(fin.x) + " " + f2(fin.y) + ") rotate(" + angT.toFixed(0) + ') scale(1.25)">' +
          P("M-1 -3.6Q-8 -9 -11 -3Q-14 1 -10 4Q-8 8 -2 4Z", "#c4302f", "#5a0008", .5) + P("M-2 -2.6Q-6 -5 -8 -2M-2 2.6Q-6 5 -8 2", null, "#ff6a4a", .5) +
          P("M-2 -4C4 -6.4 9 -4.6 12.6 -1.8L16.4 -1.6L16.4 1.4L12.4 2.2C8.4 5.4 2.4 5.2 -2 4Z", "url(#" + u + "ko)", "#5a3a00", .6) + P("M6 2.6L13 2.2M8 -3.4Q10 -2.6 12 -1.2", null, "#7a5200", .45) +
          C(5, -1.4, 1.2, "#ff3b3b", ' stroke="#3a0000" stroke-width=".3"') + C(4.7, -1.7, .35, "#fff") + P("M0 -4L-5 -10.6M2 -4.6L-1.6 -11.6", null, "#fff1b8", .9, ' stroke-linecap="round"') +
          P("M15.6 -1.2Q20 -5 18 -8.6M15.6 1.2Q21 3 20.4 7", null, "#ffd23f", .5, ' stroke-linecap="round"') + C(15.4, -.6, .35, "#3a2200") + "</g>";
        var dragon = P(corps, null, "#4a2e00", 8.2, ' stroke-linecap="round"') + P(crete, "#c4302f", "#5a0008", .4) + P(corps, null, "url(#" + u + "ko)", 6.4, ' stroke-linecap="round"') +
          P(ecailles, null, "#8a5a00", .5, ' opacity=".8"') + P(corps, null, "#fff6c4", .9, ' opacity=".6" transform="translate(-.6 -1.4)"') + P(pattes, null, "#ffd23f", 1.1, ' stroke-linecap="round"');
        var nuage = function (x, y, k) { return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')">' + P("M-6 0a3 3 0 0 1 6 -1a3.4 3.4 0 0 1 6 1M-6 0H6M-2 0a2 2 0 0 1 4 0", null, "#c4302f", .9, ' stroke-linecap="round"') + "</g>"; };
        var eriG = "M" + X(1, 12) + " 118L" + X(-1, B.wa - 2) + " 206L" + X(-1, B.wa - 10) + " 206L" + X(1, 4) + " 118Z", eriD = "M" + X(-1, 12) + " 118L" + X(-1, 2) + " 156L" + X(-1, 9) + " 146L" + X(-1, 4) + " 118Z";
        return { av: "<defs>" + kg + "</defs>" + T.svg + clip("kgD", T.d, dragon + tete +
            nuage(X(1, 26), 176, 1.2) + nuage(X(1, 30), 238, 1) + nuage(X(-1, B.sh + 5), 190, .9) + '<rect class="av-reflet" x="0" y="110" width="16" height="160" fill="#fff" opacity=".18" transform="skewX(-20)"/>') +
          P(eriD, "#8e1a24", "#3a0008", .8) + P(eriG, "url(#" + u + "ko)", "#7a5200", .9) + P("M" + X(1, 8) + " 118L" + X(-1, B.wa - 6) + " 206", null, "#b3202a", 1.2) +
          P("M" + X(-1, kCote(204, 262)) + " 203Q120 206 " + X(1, kCote(204, 262)) + " 203L" + X(1, kCote(228, 262)) + " 227Q120 230 " + X(-1, kCote(228, 262)) + " 227Z", "#b3202a", "#4a0008", 1) +
          P("M" + X(-1, kCote(208, 262) - 1) + " 207.6Q120 210.6 " + X(1, kCote(208, 262) - 1) + " 207.6M" + X(-1, kCote(223, 262) - 1) + " 222.4Q120 225.4 " + X(1, kCote(223, 262) - 1) + " 222.4", null, "#e0a400", .8, ' stroke-dasharray="2 1.2"') +
          P("M" + X(-1, B.wa + 1) + " 215.4Q120 218.4 " + X(1, B.wa + 1) + " 215.4", null, "#f3e6cc", 1.8) + P("M115 216.6l5 -4l5 4l-5 4z", "#f3e6cc", "#8a7a5a", .6) + P("M117 220Q114 232 116 244M123 220Q126 232 124 242", null, "#f3e6cc", 1.2, ' stroke-linecap="round"') +
          [-1, 1].map(function (s2) { var a = entre(G.brasExt, 235, 236)[1], b = entre(G.brasInt, 235, 236)[1]; return P("M" + pt(s2, [a[0] + 8.6, 234]) + "L" + pt(s2, [b[0] - 8.6, 234]), null, "url(#" + u + "ko)", 2.4); }).join("") +
          scint(X(1, 28), 158, 3, "#fff6c4", ' class="av-scint"') + scint(X(-1, 16), 244, 2.6, "#fff6c4", ' class="av-scint" style="animation-delay:.8s"') };
      }
      case "h-hermine": { /* manteau royal : velours rouge, cape, hermine mouchetée, médaillon π */
        var vg = '<linearGradient id="' + u + 'vr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8263c"/><stop offset=".5" stop-color="#8e1022"/><stop offset="1" stop-color="#560814"/></linearGradient>' +
          '<radialGradient id="' + u + 'vl" cx=".3" cy=".3"><stop offset="0" stop-color="#ff8a9a" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a9a" stop-opacity="0"/></radialGradient>';
        T = tissu(G, B, u, "url(#" + u + "vr)", 248, 300, "#3a0008");
        var queues = function (pts) { return pts.map(function (q) { return P("M" + q[0] + " " + (q[1] + .4) + "c-1.6 1.8 -1.8 4.2 0 6c1.8 -1.8 1.6 -4.2 0 -6z", "#15131a") + C(q[0], q[1] - 1.2, .55, "#15131a") + C(q[0] - 1.5, q[1] - .4, .5, "#15131a") + C(q[0] + 1.5, q[1] - .4, .5, "#15131a"); }).join(""); };
        var fourrure = function (d, pts) { return P(d, "#fbfaf6", "#b9b4a8", 1) + P(d, null, "#fff", 1.4, ' stroke-dasharray=".1 2.6" stroke-linecap="round" opacity=".9"') + queues(pts); };
        var cape = P("M" + X(-1, B.sh - 2) + " 124C" + X(-1, B.sh + 18) + " 200 " + X(-1, B.sh + 30) + " 340 " + X(-1, B.sh + 34) + " 446Q120 458 " + X(1, B.sh + 34) + " 446C" + X(1, B.sh + 30) + " 340 " + X(1, B.sh + 18) + " 200 " + X(1, B.sh - 2) + " 124Z", "url(#" + u + "vr)", "#3a0008", 1.2) +
          P("M" + X(-1, B.sh + 32) + " 438Q120 452 " + X(1, B.sh + 32) + " 438L" + X(1, B.sh + 34) + " 446Q120 458 " + X(-1, B.sh + 34) + " 446Z", "#fbfaf6", "#b9b4a8", .9) + queues([[X(-1, B.sh + 24), 441], [X(-1, B.sh + 6), 444], [X(1, B.sh + 12), 444], [X(1, B.sh + 28), 440]]) +
          P("M" + X(-1, B.sh + 18) + " 260Q" + X(-1, B.sh + 24) + " 350 " + X(-1, B.sh + 28) + " 430M" + X(1, B.sh + 18) + " 260Q" + X(1, B.sh + 24) + " 350 " + X(1, B.sh + 28) + " 430", null, "#560814", 1.6, ' opacity=".8"');
        var col = "M" + X(-1, B.sh - 6) + " 125C" + X(-1, B.sh - 4) + " 140 " + X(-1, 30) + " 156 " + X(-1, 10) + " 158L" + X(-1, 8) + " 126Q120 132 " + X(1, 8) + " 126L" + X(1, 10) + " 158C" + X(1, 30) + " 156 " + X(1, B.sh - 4) + " 140 " + X(1, B.sh - 6) + " 125C" + X(1, 20) + " 114 " + X(-1, 20) + " 114 " + X(-1, B.sh - 6) + " 125Z";
        return { arr: "<defs>" + vg + "</defs>" + cape,
          av: T.svg + clip("vrL", T.d, E(X(-1, 20), 190, 22, 40, "url(#" + u + "vl)") + E(X(1, B.sh + 2), 196, 8, 36, "url(#" + u + "vl)") + P("M" + X(-1, 6) + " 160L" + X(-1, 8) + " 300M" + X(1, 6) + " 160L" + X(1, 8) + " 300", null, "#2a0006", 1.4, ' opacity=".5"')) +
            fourrure("M" + X(-1, 9.4) + " 150L" + X(-1, 1) + " 150L" + X(-1, 1.6) + " 300L" + X(-1, 11.4) + " 300Z", [[X(-1, 5), 172], [X(-1, 6), 206], [X(-1, 5), 242], [X(-1, 6), 278]]) +
            fourrure("M" + X(1, 9.4) + " 150L" + X(1, 1) + " 150L" + X(1, 1.6) + " 300L" + X(1, 11.4) + " 300Z", [[X(1, 5), 188], [X(1, 6), 224], [X(1, 5), 260]]) +
            fourrure("M" + X(-1, B.hi + 1.4) + " 290Q120 293 " + X(1, B.hi + 1.4) + " 290L" + X(1, B.hi + 1.6) + " 300Q120 303 " + X(-1, B.hi + 1.6) + " 300Z", [[X(-1, 24), 293], [X(-1, 14), 294], [X(1, 18), 294], [X(1, 28), 293]]) +
            fourrure(col, [[X(-1, 36), 138], [X(-1, 22), 148], [X(1, 26), 146], [X(1, 38), 136], [X(-1, 14), 128], [X(1, 16), 128]]) +
            [-1, 1].map(function (s2) { var a = entre(G.brasExt, 239, 240)[1], b = entre(G.brasInt, 239, 240)[1]; return fourrure("M" + pt(s2, [a[0] + 2.2, 236]) + "L" + pt(s2, [b[0] - 2.2, 236]) + "L" + pt(s2, [b[0] - 2.2, 247]) + "L" + pt(s2, [a[0] + 2.2, 247]) + "Z", [[X(s2, (a[0] + b[0]) / 2), 239]]); }).join("") +
            P("M" + X(-1, 9) + " 162Q120 172 " + X(1, 9) + " 162", null, "#ffd23f", 1.4, ' stroke-dasharray="2.4 1"') + P("M" + X(-1, 9) + " 162Q120 172 " + X(1, 9) + " 162", null, "#8a6400", .4) +
            C(120, 168, 6.4, "#ffcf3a", ' stroke="#8a6400" stroke-width="1"') + C(120, 168, 4.6, "none", ' stroke="#fff3b0" stroke-width=".6"') + '<text x="120" y="168.6" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-weight="700" font-size="8" fill="#8a5a00">π</text>' + scint(124, 163, 2.6, "#fff", ' class="av-scint"') +
            etoile(X(-1, 22), 270, 2.6, "#ffcf3a", ' opacity=".9"') + etoile(X(1, 22), 250, 2.6, "#ffcf3a", ' opacity=".9"') + etoile(X(-1, 26), 214, 2.2, "#ffcf3a", ' opacity=".9"') + etoile(X(1, 26), 196, 2.2, "#ffcf3a", ' opacity=".9"') };
      }
      case "h-bal": { /* robe de bal aurore : bustier brodé, manches ballon, jupe en tulle dégradé, nœud de satin */
        var rg = '<linearGradient id="' + u + 'ra" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#ffb3dd"/><stop offset=".4" stop-color="#b89aff"/><stop offset=".75" stop-color="#7fd8f0"/><stop offset="1" stop-color="#7ef2c6"/></linearGradient>' +
          '<linearGradient id="' + u + 'rt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient>';
        MATIERE = { m: "satin", c: "#ee93c6", o: { ajuste: 1 } }; T = tissu(G, B, u, "#f3a8d2", 168, 222, "#8a3a6e", 3.4);
        var jupe = "M" + X(-1, B.wa + 1) + " 217C" + X(-1, B.wa + 18) + " 262 " + X(-1, 62) + " 360 " + X(-1, 72) + " 432Q" + X(-1, 50) + " 442 120 440Q" + X(1, 50) + " 442 " + X(1, 72) + " 432C" + X(1, 62) + " 360 " + X(1, B.wa + 18) + " 262 " + X(1, B.wa + 1) + " 217Q120 221 " + X(-1, B.wa + 1) + " 217Z";
        var tulle = "M" + X(-1, B.wa + 2) + " 222C" + X(-1, B.wa + 14) + " 258 " + X(-1, 52) + " 340 " + X(-1, 60) + " 404";
        for (var tq = 0; tq < 8; tq++) { var xa = -60 + tq * 15; tulle += "Q" + (120 + xa + 7.5) + " " + (416 - (tq % 2) * 3) + " " + (120 + xa + 15) + " 404"; }
        tulle += "C" + X(1, 52) + " 340 " + X(1, B.wa + 14) + " 258 " + X(1, B.wa + 2) + " 222Z";
        var plisJ = ""; for (var pj = -5; pj <= 5; pj++) plisJ += "M" + (120 + pj * 5) + " 224Q" + (120 + pj * 11) + " 330 " + (120 + pj * 13.4) + " 436";
        var paill = ""; for (var pp = 0; pp < 30; pp++) { var ang = pp * 2.4, rr = 30 + (pp * 17) % 160; var px2 = 120 + Math.sin(ang) * (12 + rr * .3), py2 = 236 + rr; paill += C(px2.toFixed(1), py2, pp % 4 ? .8 : 1.3, "#fff", pp % 3 ? ' opacity=".85"' : ' class="av-scint" style="animation-delay:' + ((pp % 5) * .35).toFixed(2) + 's"'); }
        var noeud = '<g transform="translate(' + X(1, B.wa - 2) + ' 220)">' + P("M0 0C-4 -8 -14 -8 -14 -2C-14 4 -6 4 0 0Z", "#fff1f8", "#b0477a", .9) + P("M0 0C4 -8 14 -8 14 -2C14 4 6 4 0 0Z", "#fff1f8", "#b0477a", .9) + P("M-1 1L-6 20L-2 19L0 22L1 1ZM1 1L7 18L3 18L2 21L0 1Z", "#ffe0ee", "#b0477a", .7) + E(0, 0, 3, 2.6, "#ffd1e6", ' stroke="#b0477a" stroke-width=".8"') + P("M-11 -3Q-6 -4 -2 -1M11 -3Q6 -4 2 -1", null, "#fff", .9) + "</g>";
        return { av: "<defs>" + rg + "</defs>" + P(jupe, "url(#" + u + "ra)", "#6a4aa8", 1.2) + clip("raJ", jupe, P(plisJ, null, "#fff", 1.2, ' opacity=".35"') + P(plisJ, null, "#6a4aa8", .7, ' opacity=".25" transform="translate(2.4 0)"') + '<rect class="av-reflet" x="0" y="210" width="20" height="240" fill="#fff" opacity=".35" transform="skewX(-20)"/>') +
          P(tulle, "url(#" + u + "rt)", "#fff", .7, ' opacity=".9"') + paill +
          T.svg + P("M" + X(-1, 12) + " 121Q120 134 " + X(1, 12) + " 121", null, "#fff", 1.6, ' stroke-dasharray=".1 2.4" stroke-linecap="round"') +
          [0, 1, 2, 3, 4, 5].map(function (k) { var yb = 150 + k * 12, w = kCote(yb, 222) - 4; return P("M" + X(-1, w) + " " + yb + "Q120 " + (yb + 8) + " " + X(1, w) + " " + yb, null, "#fff", .5, ' opacity=".5"'); }).join("") +
          P("M" + X(-1, B.wa + 2) + " 214Q120 220 " + X(1, B.wa + 2) + " 214L" + X(1, B.wa + 2) + " 221Q120 227 " + X(-1, B.wa + 2) + " 221Z", "#fff1f8", "#b0477a", .9) + noeud +
          [-1, 1].map(function (s2) { var r3 = ""; for (var fq = 0; fq < 5; fq++) { var a = entre(G.brasExt, 150, 151)[1][0] + 5, b = entre(G.brasInt, 163, 164)[1][0] - 5, k = a + (b - a) * (fq + .5) / 5; r3 += "M" + pt(s2, [k, 152]) + "L" + pt(s2, [k, 158]); } return P(r3, null, "#c46a9e", .7); }).join("") +
          etoile(120, 136, 3, "#fff", ' class="av-scint"') + scint(X(-1, 18), 170, 2.6, "#fff", ' class="av-scint" style="animation-delay:.5s"') };
      }
      /* ---------------- t-shirts ---------------- */
      case "h-tshirt": case "h-bleu": case "h-rouge": {
        var tc = id === "h-bleu" ? "#3d7be0" : id === "h-rouge" ? "#e2533f" : "#f4f6fa", tl = id === "h-tshirt" ? "#9aa3b8" : null;
        T = tissu(G, B, u, tc, 182, 258, tl);
        return { av: T.svg + colCote(teinte(tc, -0.04), tl || teinte(tc, -0.45)) + clip("et", T.d, '<rect x="' + (X(-1, 3)) + '" y="226" width="3" height="5" rx=".6" fill="' + teinte(tc, -0.25) + '" opacity=".0"/>') };
      }
      case "h-67": {
        T = tissu(G, B, u, "#1d1d24", 182, 258, "#000");
        var craq = P("M104 182l3 2M130 196l-2 3M112 203l2-2M138 180l-3 1", null, "#1d1d24", 1);
        return { av: T.svg + colCote("#26262e", "#000") +
          '<text x="120" y="190" text-anchor="middle" dominant-baseline="central" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="31" fill="#b88a00" letter-spacing="1" transform="translate(1.4 1.6)">6-7</text>' +
          '<text x="120" y="190" text-anchor="middle" dominant-baseline="central" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="31" fill="#ffe14a" letter-spacing="1">6-7</text>' + craq +
          P("M101 211Q120 207 139 211", null, "#ff5ab4", 3, ' stroke-linecap="round"') + P("M104 217Q120 214 136 217", null, "#2be0ff", 2, ' stroke-linecap="round"') };
      }
      case "h-pixel": {
        T = tissu(G, B, u, "#f4f4f2", 182, 258, "#9aa3b8");
        var cp = ["..XX.XX..", ".XWXXXXX.", ".XXXXXXX.", "..XXXXX..", "...XXX...", "....X...."], px = "";
        cp.forEach(function (l, y) { for (var x = 0; x < l.length; x++) if (l[x] !== ".") px += '<rect x="' + (102 + x * 4) + '" y="' + (168 + y * 4) + '" width="4.1" height="4.1" fill="' + (l[x] === "W" ? "#ffd1d1" : y > 3 ? "#b51c2c" : "#e4283a") + '"/>'; });
        var ombre = "";
        cp.forEach(function (l, y) { for (var x = 0; x < l.length; x++) if (l[x] !== ".") ombre += '<rect x="' + (104 + x * 4) + '" y="' + (170 + y * 4) + '" width="4.1" height="4.1" fill="#1c1c22" opacity=".18"/>'; });
        return { av: T.svg + colCote("#ececea", "#9aa3b8") + ombre + px + '<text x="120" y="205" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="6.4" fill="#1c1c22" letter-spacing=".6">1UP</text>' };
      }
      case "h-strass": {
        T = tissu(G, B, u, "#1d1d24", 182, 258, "#000");
        var pts = [], st = "";
        for (var k2 = 0; k2 < 10; k2++) { var a1 = -Math.PI / 2 + k2 * Math.PI / 5, r1 = k2 % 2 ? 11 : 26; pts.push([120 + r1 * Math.cos(a1), 186 + r1 * Math.sin(a1)]); }
        for (var k3 = 0; k3 < 10; k3++) { var A1 = pts[k3], B1 = pts[(k3 + 1) % 10]; for (var t2 = 0; t2 < 1; t2 += 0.2) { var sx = A1[0] + (B1[0] - A1[0]) * t2, sy = A1[1] + (B1[1] - A1[1]) * t2; st += C(sx.toFixed(1), sy.toFixed(1), 1.25, "#dfe4f2", ' stroke="#8a94a8" stroke-width=".35"') + C((sx - .4).toFixed(1), (sy - .4).toFixed(1), .45, "#fff"); } }
        return { av: T.svg + colCote("#26262e", "#000") + st + scint(120, 160, 4, "#fff", ' class="av-scint"') + scint(144, 194, 3.4, "#fff", ' class="av-scint" style="animation-delay:.6s"') + scint(98, 204, 3, "#fff", ' class="av-scint" style="animation-delay:1.1s"') };
      }
      case "h-mariniere": {
        T = tissu(G, B, u, "#fbfbf7", 248, 258, "#7d8496", 0, 1);
        for (i = 140; i < 262; i += 9.4) s += '<rect x="0" y="' + i.toFixed(1) + '" width="240" height="4.2" fill="#1f3a7a"/>';
        var mb = ""; for (i = 152; i < 246; i += 9.4) mb += '<rect x="0" y="' + i.toFixed(1) + '" width="240" height="4.2" fill="#1f3a7a"/>';
        return { av: T.svg + clip("mt", formeHaut(G, B, 258), s) + clip("mm", formeManche(-1, G, 248) + formeManche(1, G, 248), mb) + coutures(G, B, u, "#fbfbf7", 248, 258, T.d) +
          P("M104.4 118Q120 128 135.6 118L133.4 123Q120 131 106.6 123Z", "#fbfbf7", "#7d8496", .9) + manchette("#fbfbf7", "#7d8496", 248, 4) };
      }
      case "h-foot": {
        T = tissu(G, B, u, "#1f4fb8", 182, 258, "#0e2a6a");
        var mesh = ""; for (var mx = 60; mx < 182; mx += 3.2) for (var my = 128; my < 262; my += 3.2) if (((mx + my) / 3.2) % 2 < 1) mesh += "M" + mx.toFixed(1) + " " + my.toFixed(1) + "h.6";
        return { av: T.svg + clip("fo", T.d, P("M0 150H240", null, "#2f62d0", 10, ' opacity=".55"') + P("M0 236H240", null, "#2f62d0", 10, ' opacity=".55"') + P(mesh, null, "#0e2a6a", .6, ' opacity=".5"') +
            [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.sh - 9, 128]) + "L" + pt(s2, [B.sh - 12, 160]) + "L" + pt(s2, [B.wa + 1.5, 218]) + "L" + pt(s2, [B.hi, 260]), null, "#fff", 2.4, ' opacity=".9"'); }).join("")) +
          P("M106.6 118.6L120 137L133.4 118.6", null, "#fff", 3.6) + P("M106.6 118.6L120 137L133.4 118.6", null, "#e4283a", 1.1) + poignetsT("#fff", 180) + poignetsT("#e4283a", 177.6) +
          '<text x="' + X(1, 15) + '" y="159" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#fff" stroke="#0e2a6a" stroke-width=".4">10</text>' +
          P("M" + (X(-1, 15) - 6) + " 150h12v9q0 5-6 7q-6-2-6-7z", "#fff", "#0e2a6a", .8) + etoile(X(-1, 15), 156, 3.4, "#ffd23f", ' stroke="#a87a00" stroke-width=".4"') };
      }
      case "h-maillot": {
        T = tissu(G, B, u, "#1f9d55", 182, 258, "#0f5a30");
        return { av: T.svg + clip("ma", T.d, [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.sh - 8, 127]) + "L" + pt(s2, [B.sh - 12, 160]) + "L" + pt(s2, [B.wa + 1.5, 218]) + "L" + pt(s2, [B.hi, 260]), null, "#fff", 3, ' opacity=".9"'); }).join("")) +
          poignetsT("#fff", 180) + P("M106.6 118.6L120 137L133.4 118.6", null, "#fff", 3.4) +
          '<text x="121.4" y="193" text-anchor="middle" font-family="Georgia,serif" font-size="38" font-weight="700" fill="#0f5a30" opacity=".5">π</text><text x="120" y="191.6" text-anchor="middle" font-family="Georgia,serif" font-size="38" font-weight="700" fill="#fff">π</text>' };
      }
      case "h-polo": {
        T = tissu(G, B, u, "#efe4cc", 182, 258, "#8a7a5a", 0, 1);
        var rr = "";
        for (var yr = 146; yr < 262; yr += 18) rr += '<rect x="0" y="' + yr + '" width="240" height="7" fill="#7a5232"/><rect x="0" y="' + (yr + 8.4) + '" width="240" height="1.8" fill="#2f6a5a"/>';
        var maille = ""; for (var yk = 128; yk < 262; yk += 2.6) maille += "M0 " + yk.toFixed(1) + "H240";
        return { av: T.svg + clip("po", T.d, rr + P(maille, null, "#000", .3, ' opacity=".12"')) + coutures(G, B, u, "#efe4cc", 182, 258, T.d) +
          P("M117 126H123V156H117Z", "#e6d9bc", "#8a7a5a", .8) + boutons(120, [134, 145], "#f8f2e4", "#8a7a5a") +
          P("M106 116.6L118.4 128.6L113 140.4L101.6 122.4Z", "#efe4cc", "#8a7a5a", 1) + P("M134 116.6L121.6 128.6L127 140.4L138.4 122.4Z", "#efe4cc", "#8a7a5a", 1) +
          P("M104.6 121L112.4 137.6M135.4 121L127.6 137.6", null, "#7a5232", 1.2) + poignetsT("#7a5232", 181) };
      }
      /* ---------------- sweats et pulls ---------------- */
      case "h-sweat": case "h-oversize": {
        var ov = id === "h-oversize", g = ov ? "#b9a6e8" : "#8f99ae", lgS = teinte(g, -0.42);
        T = ov ? tissu(G, B, u, g, 250, 272, null, 3) : tissu(G, B, u, g, 246, 262);
        var o2 = ov ? 272 : 262, pk = "M" + X(-1, B.wa - 3) + " " + (o2 - 36) + "Q120 " + (o2 - 41) + " " + X(1, B.wa - 3) + " " + (o2 - 36) + "L" + X(1, B.wa + 1) + " " + (o2 - 9) + "H" + X(-1, B.wa + 1) + "Z";
        var fl = ""; for (var fx = 60; fx < 180; fx += 2.2) fl += "M" + fx.toFixed(1) + " 126v140";
        return { av: T.svg + clip("sw", T.d, P(fl, null, "#fff", .35, ' opacity=".09"')) + bande(teinte(g, -0.08), lgS, o2, 7) + manchette(teinte(g, -0.08), lgS, ov ? 250 : 246, 7) +
          P(pk, teinte(g, -0.06), lgS, 1) + P(pk, "url(#" + u + "S)") + P("M" + (X(-1, B.wa - 3) + 1.4) + " " + (o2 - 35) + "Q120 " + (o2 - 39.6) + " " + (X(1, B.wa - 3) - 1.4) + " " + (o2 - 35), null, lgS, .5, ' stroke-dasharray="1.4 1"') +
          P("M" + (X(-1, B.wa - 3) + 1) + " " + (o2 - 34) + "L" + (X(-1, B.wa + 1) + 1) + " " + (o2 - 10) + "M" + (X(1, B.wa - 3) - 1) + " " + (o2 - 34) + "L" + (X(1, B.wa + 1) - 1) + " " + (o2 - 10), null, teinte(g, -0.3), 1.6, ' opacity=".7"') +
          capuche(g, lgS) + cordons(ov ? "#fff" : "#f4f4f4", ov ? 30 : 26) };
      }
      case "h-noel": {
        var rg = "#c8323a", z = "", z2 = "", fl2 = "";
        T = tissu(G, B, u, rg, 248, 258);
        for (i = 0; i < 17; i++) { z += "M" + (i * 15) + " 176l7.5-7 7.5 7"; z2 += "M" + (i * 15 + 7.5) + " 171.6v2.8"; }
        for (var yk2 = 128; yk2 < 262; yk2 += 3) fl2 += "M0 " + yk2 + "q2 1.4 4 0t4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0";
        var flocon = function (x, y, r) { return '<g transform="translate(' + x + " " + y + ')">' + P("M0 " + (-r) + "V" + r + "M" + (-r * .87) + " " + (-r / 2) + "L" + (r * .87) + " " + (r / 2) + "M" + (-r * .87) + " " + (r / 2) + "L" + (r * .87) + " " + (-r / 2), null, "#fff", 1.2, ' stroke-linecap="round"') + P("M-1.4 " + (-r + 1.6) + "L0 " + (-r + 3) + "L1.4 " + (-r + 1.6) + "M-1.4 " + (r - 1.6) + "L0 " + (r - 3) + "L1.4 " + (r - 1.6), null, "#fff", .8) + C(0, 0, 1.1, "#fff") + "</g>"; };
        return { av: T.svg + clip("hn", T.d, P(fl2, null, "#000", .4, ' opacity=".12"') + '<rect y="164" width="240" height="16" fill="#1f7a46"/>' + P(z, null, "#fff", 2) + P(z2, null, "#ffd23f", 1.4) +
            flocon(X(-1, 18), 148, 5.4) + flocon(X(1, 18), 148, 5.4) + flocon(120, 212, 7) + flocon(X(-1, 18), 228, 4) + flocon(X(1, 18), 228, 4) +
            '<rect y="238" width="240" height="5" fill="#1f7a46"/>' + P("M0 240.6h240", null, "#fff", .8, ' stroke-dasharray="2 2"')) +
          bande("#1f7a46", "#0f4a2a", 258, 6) + manchette("#1f7a46", "#0f4a2a", 248, 6) + P("M105.6 118Q120 134 134.4 118L131.6 122.4Q120 131 108.4 122.4Z", "#1f7a46", "#0f4a2a", .9) };
      }
      case "h-fractale": {
        var t = "";
        (function tri(x, y, c, k) {
          if (k === 0) { t += "M" + x.toFixed(1) + " " + y.toFixed(1) + "l" + (c / 2).toFixed(1) + " " + (-c * 0.866).toFixed(1) + "l" + (c / 2).toFixed(1) + " " + (c * 0.866).toFixed(1) + "z"; return; }
          tri(x, y, c / 2, k - 1); tri(x + c / 2, y, c / 2, k - 1); tri(x + c / 4, y - c * 0.433, c / 2, k - 1);
        })(98, 212, 44, 3);
        T = tissu(G, B, u, "#272b52", 248, 262);
        return { av: '<defs><linearGradient id="' + u + 'hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff6fb5"/></linearGradient></defs>' + T.svg +
          P(t, "#0f1230", null, 0, ' transform="translate(1.2 1.2)" opacity=".5"') + P(t, "url(#" + u + 'hg)') + P("M98 212l22 -38.1 22 38.1z", null, "#ffd23f", .6, ' opacity=".6"') +
          bande("#30355f", "#141633", 262, 6) + manchette("#30355f", "#141633", 248, 6) + colCote("#30355f", "#141633") };
      }
      /* ---------------- chemises ---------------- */
      case "h-carreaux": {
        var r = "#c8423a";
        T = tissu(G, B, u, "url(#" + u + "hp)", 248, 260, "#5e1a17");
        return { av: '<defs><pattern id="' + u + 'hp" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="' + r + '"/><rect width="5" height="14" x="4.5" fill="#8e2a26" opacity=".55"/><rect height="5" width="14" y="4.5" fill="#8e2a26" opacity=".55"/><path d="M0 7H14M7 0V14" stroke="#f2d3b0" stroke-width=".7" opacity=".6"/><path d="M0 2H14M0 12H14M2 0V14M12 0V14" stroke="#1e0a08" stroke-width=".4" opacity=".35"/></pattern></defs>' +
          T.svg + coutures(G, B, u, "#c8423a", 248, 260, T.d) + P("M117 128H123V260H117Z", r, "#5e1a17", .8) + P("M117 128H123V260H117Z", "url(#" + u + "hp)", null, 0, ' opacity=".85"') + boutons(120, [146, 168, 190, 212, 234], "#f2e2c8", "#5e1a17") +
          poche(X(-1, 17), 150, 14, 15, "#c8423a", "#5e1a17", { rabat: 1, bouton: "#f2e2c8", surp: "#f2d3b0" }) + poche(X(1, 17), 150, 14, 15, "#c8423a", "#5e1a17", { rabat: 1, bouton: "#f2e2c8", surp: "#f2d3b0" }) +
          colChemise(r, "#5e1a17") + manchette("#8e2a26", "#5e1a17", 248, 6) + boutons(X(-1, B.sh + 6), [244], "#f2e2c8", "#5e1a17") };
      }
      case "h-cravate": {
        T = tissu(G, B, u, "#f7f8fb", 248, 258, "#9aa3b8");
        return { av: T.svg + P("M119 128V258", null, "#c9ccd4", .8) + boutons(121.6, [210, 228, 246], "#fff", "#9aa3b8") + colChemise("#ffffff", "#9aa3b8") +
          P("M116.6 130H123.4L125 135.6L121.6 139H118.4L115 135.6Z", "#c8323a", "#7a1b20", .9) + P("M118.4 139L114.6 198L120 205.4L125.4 198L121.6 139Z", "#c8323a", "#7a1b20", .9) +
          clip("cr", "M118.4 139L114.6 198L120 205.4L125.4 198L121.6 139Z", P("M110 156l20-12M110 168l20-12M110 180l20-12M110 192l20-12M110 204l20-12", null, "#ffd23f", 1.6, ' opacity=".85"') + P("M110 159l20-12M110 171l20-12M110 183l20-12M110 195l20-12", null, "#1f3a7a", .9, ' opacity=".7"')) +
          P("M117.6 132q2.4 1.4 4.8 0", null, "#e2545c", .8) + '<rect x="114" y="176" width="12" height="2.2" rx=".6" fill="#d9dde6" stroke="#8a94a8" stroke-width=".4"/>' +
          manchette("#f7f8fb", "#9aa3b8", 248, 6) + boutons(X(-1, B.sh + 5.6), [244.6], "#fff", "#9aa3b8") + boutons(X(1, B.sh + 5.6), [244.6], "#fff", "#9aa3b8") };
      }
      /* ---------------- vestes ---------------- */
      case "h-jean": case "h-denim": {
        var dn = id === "h-jean" ? "#4c78bd" : "#8fb3dc", dl = id === "h-jean" ? "#1f2a44" : "#3f6aa0", or = "#e2b65a";
        MATIERE = { m: "jean", o: { arete: .2 } }; T = tissu(G, B, u, dn, 248, 258, dl);
        var ouv = id === "h-jean";
        return { av: T.svg + clip("dj", T.d,
            [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.sh - 6, 136]) + "Q" + pt(s2, [20, 144]) + " " + pt(s2, [3.6, 142]), null, or, .7, ' stroke-dasharray="1.6 1.2"') + P("M" + pt(s2, [12, 176]) + "V258M" + pt(s2, [24, 176]) + "V258", null, or, .6, ' stroke-dasharray="1.6 1.2" opacity=".8"'); }).join("")) +
          (ouv ? P("M110 121Q120 132 130 121L" + X(1, 11) + " 258H" + X(-1, 11) + "Z", "#f6f6f2", "#c9ccd4", 1) + colCote("#ededea", "#c9ccd4") : P("M120 132V258", null, dl, 1.1) + boutons(121.8, [150, 172, 194, 216, 238], "#d8dde6", "#7d889c")) +
          poche(X(-1, 16), 152, 14, 14, dn, dl, { rabat: 1, bouton: "#d8dde6", surp: or }) + poche(X(1, 16), 152, 14, 14, dn, dl, { rabat: 1, bouton: "#d8dde6", surp: or }) +
          P("M106 118L116 150L110.6 153.6L98.6 126Z", teinte(dn, -0.12), dl, 1) + P("M134 118L124 150L129.4 153.6L141.4 126Z", teinte(dn, -0.12), dl, 1) + P("M104.6 122L112.6 146M135.4 122L127.4 146", null, or, .6, ' stroke-dasharray="1.4 1"') +
          (ouv ? P("M" + X(-1, 11) + " 140V258M" + X(1, 11) + " 140V258", null, dl, 1) + P("M" + (X(-1, 11) - 2) + " 142V256M" + (X(1, 11) + 2) + " 142V256", null, or, .6, ' stroke-dasharray="1.6 1.2"') : "") +
          bande(teinte(dn, -0.06), dl, 258, 7) + manchette(teinte(dn, -0.06), dl, 248, 6) + boutons(X(-1, B.sh + 6), [244], "#d8dde6") + boutons(X(1, B.sh + 6), [244], "#d8dde6") };
      }
      case "h-doudoune": case "h-sansmanches": {
        var vest = id === "h-sansmanches", dd = vest ? "#1c1d22" : "#f08a24", ddl = vest ? "#000" : teinte(dd, -0.45);
        T = vest ? tissu(G, B, u, "#9aa3b8", 248, 262, "#5a6070") : tissu(G, B, u, dd, 248, 262);
        var corps = formeHaut(G, B, vest ? 256 : 262), boud = "", lum = "";
        for (i = 136; i < 266; i += 14) { boud += "M0 " + i + "Q120 " + (i - 5) + " 240 " + i; lum += '<path d="M0 ' + (i - 7) + "Q120 " + (i - 12) + " 240 " + (i - 7) + '" stroke="#fff" stroke-width="2.2" fill="none" opacity="' + (vest ? ".08" : ".13") + '"/>'; }
        var mb2 = ""; if (!vest) for (i = 140; i < 250; i += 13) mb2 += "M0 " + i + "L240 " + (i + 6);
        var r2 = vest ? T.svg + capuche("#9aa3b8", "#5a6070") + cordons("#e6ebf3", 18) + P(corps, dd, ddl, 1.2) + P(corps, "url(#" + u + "S)") : T.svg;
        return { av: r2 + clip("dd", vest ? corps : T.d, P(boud, null, teinte(dd, vest ? 0.25 : -0.28), 1.3) + lum + (vest ? "" : P(mb2, null, teinte(dd, -0.28), 1.2, ' opacity=".0"'))) +
          (vest ? "" : clip("dm", formeManche(-1, G, 248) + formeManche(1, G, 248), [150, 166, 182, 198, 214, 230].map(function (y) { return P("M0 " + y + "H240", null, teinte(dd, -0.28), 1.2) + P("M0 " + (y - 7) + "H240", null, "#fff", 2.2, ' opacity=".12"'); }).join(""))) +
          zip(vest ? 118 : 116, vest ? 256 : 262, vest ? "#000" : "#5a3a20", "#d8dce6") +
          (vest ? P("M104.6 113Q120 121 135.4 113L136.6 125Q120 134 103.4 125Z", dd, ddl, 1) : P("M105 110Q120 118 135 110L137 126Q120 136 103 126Z", teinte(dd, 0.08), ddl, 1) + P("M106 116Q120 124 134 116", null, ddl, .6, ' opacity=".5"')) +
          [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.wa - 8, 214]) + "l" + (s2 * 7) + " 10", null, teinte(dd, -0.4), 1.4); }).join("") +
          (vest ? "" : manchette(teinte(dd, -0.1), ddl, 248, 5)) + '<rect x="' + (X(-1, 19) - 3.5) + '" y="141" width="7" height="3.4" rx=".8" fill="' + (vest ? "#3a3c46" : teinte(dd, -0.2)) + '"/>' };
      }
      case "h-survet": {
        T = tissu(G, B, u, "#24262e", 248, 258, "#0c0d10");
        var lis = [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.sh - 6, 127]) + "Q" + pt(s2, [B.sh + 1.6, 150]) + " " + pt(s2, [B.sh + 6.6, 240]), null, "#d8dce6", 1.6) + P("M" + pt(s2, [B.sh - 4.4, 127]) + "Q" + pt(s2, [B.sh + 3.2, 150]) + " " + pt(s2, [B.sh + 8.2, 240]), null, "#0c0d10", .5); }).join("");
        var emp = [-1, 1].map(function (s2) { return P("M" + pt(s2, [12, 121]) + "L" + pt(s2, [B.sh - 7, 126]) + "Q" + pt(s2, [B.sh - 3, 140]) + " " + pt(s2, [B.sh - 11, 160]) + "Q" + pt(s2, [20, 158]) + " " + pt(s2, [2, 154]) + "Z", "#3a3d48", null, 0, ' opacity=".9"'); }).join("");
        return { av: T.svg + clip("sv", T.d, emp + P("M" + X(-1, 2) + " 154Q" + X(-1, 20) + " 158 " + X(-1, B.sh - 11) + " 160M" + X(1, 2) + " 154Q" + X(1, 20) + " 158 " + X(1, B.sh - 11) + " 160", null, "#9aa3b8", .7)) + lis +
          zip(122, 258, "#0c0d10", "#c9cfd8") + P("M107.6 116Q120 112 132.4 116L131.4 127Q120 123 108.6 127Z", "#2b2d36", "#0c0d10", 1) + P("M110 120Q120 117 130 120", null, "#5a5d68", .5) +
          [-1, 1].map(function (s2) { return P("M" + pt(s2, [12, 206]) + "L" + pt(s2, [20, 228]), null, "#0c0d10", 1.4) + P("M" + pt(s2, [12.6, 207]) + "L" + pt(s2, [20.6, 229]), null, "#5a5d68", .5); }).join("") +
          bande("#2b2d36", "#0c0d10", 258, 6) + manchette("#2b2d36", "#0c0d10", 248, 6) };
      }
      case "h-varsity": {
        var man = formeManche(-1, G, 248) + formeManche(1, G, 248), tr = formeHaut(G, B, 258), bx = "#7a1f2b", cr = "#f1e6cc";
        var laine = ""; for (var ly = 128; ly < 262; ly += 2.2) laine += "M0 " + ly.toFixed(1) + "H240";
        return { av: (SVG_M = P(man, cr, "#8a7a5a", 1.2) + matManches(man, G, B, "cuir", "#e6d8b8", 248, 0, { brillant: .7 })) +
          P(tr, bx, "#3e0d14", 1.2) + P(tr, "url(#" + u + "S)") + clip("vt", tr, P(laine, null, "#000", .35, ' opacity=".12"')) + coutures(G, B, u, bx, 0, 258, tr) +
          [-1, 1].map(function (s2) { return P("M" + pt(s2, [B.sh - 6.6, 131]) + "Q" + pt(s2, [B.sh - 4, 147]) + " " + pt(s2, [B.sh - 11.6, 162]), null, "#8a7a5a", 1); }).join("") +
          P("M105 117Q120 131 135 117L132 123.4Q120 134 108 123.4Z", bx, "#3e0d14", .9) + P("M106.4 119.4Q120 132 133.6 119.4", null, cr, 1.6) + P("M107.4 121.4Q120 133.4 132.6 121.4", null, bx, .9) +
          P("M120 128V256", null, "#3e0d14", 1.2) + boutons(122.6, [140, 164, 188, 212, 236], cr, "#8a7a5a") + [140, 164, 188, 212, 236].map(function (y) { return P("M121.4 " + (y - .4) + "h2.4", null, "#8a7a5a", .4); }).join("") +
          '<text x="' + X(-1, 16) + '" y="169" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-weight="700" font-size="25" fill="#e0a400">M</text>' +
          '<text x="' + X(-1, 16) + '" y="168" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-weight="700" font-size="23" fill="' + cr + '" stroke="#e0a400" stroke-width="1" paint-order="stroke">M</text>' +
          poche(X(1, 20), 214, 12, 18, teinte(bx, -0.05), "#3e0d14") + P("M" + (X(1, 20) - 6) + " 214h12", null, cr, 1.4) +
          bande(bx, "#3e0d14", 258, 8) + P("M" + X(-1, B.hi) + " 253.4Q120 255.6 " + X(1, B.hi) + " 253.4", null, cr, 1.6) +
          manchette(bx, "#3e0d14", 248, 8) };
      }
      case "h-camo": {
        T = tissu(G, B, u, "#7a8a4a", 248, 258, "#3e4826", 0, 1);
        var taches = [[100, 150, 9, 5, "#4e5a2c"], [138, 162, 10, 6, "#a39a6a"], [112, 196, 12, 6, "#3e4826"], [140, 214, 8, 5, "#4e5a2c"], [96, 232, 10, 5, "#a39a6a"], [128, 244, 9, 4, "#3e4826"], [80, 176, 7, 10, "#a39a6a"], [160, 190, 6, 10, "#3e4826"], [74, 222, 6, 9, "#4e5a2c"], [166, 236, 6, 8, "#a39a6a"], [120, 138, 8, 4, "#a39a6a"], [84, 140, 6, 8, "#3e4826"], [156, 140, 6, 8, "#4e5a2c"], [70, 196, 5, 9, "#3e4826"], [170, 210, 5, 8, "#a39a6a"]], tc2 = "";
        taches.forEach(function (q, j) { tc2 += P("M" + (q[0] - q[2]) + " " + q[1] + "q" + (q[2] * .4) + " " + (-q[3] * 1.2) + " " + q[2] + " " + (-q[3] * .8) + "t" + q[2] + " " + (q[3] * .5) + "q" + (-q[2] * .2) + " " + (q[3] * 1.4) + " " + (-q[2]) + " " + (q[3] * 1.1) + "t" + (-q[2]) + " " + (-q[3] * .8) + "z", q[4], null, 0, ' transform="rotate(' + (j * 37 % 90 - 45) + " " + q[0] + " " + q[1] + ')"'); });
        return { av: T.svg + clip("cm", T.d, tc2) + coutures(G, B, u, "#7a8a4a", 248, 258, T.d) + zip(128, 258, "#2b3218", "#a8a07a") + P("M106 116L120 129L134 116L135.4 126L120 137L104.6 126Z", "#6a7a3e", "#2b3218", 1) +
          poche(X(-1, 26) + 7.5, 196, 15, 15, "#5e6a36", "#2b3218", { rabat: 1, surp: "#a8a07a" }) + poche(X(1, 26) - 7.5, 196, 15, 15, "#5e6a36", "#2b3218", { rabat: 1, surp: "#a8a07a" }) +
          poche(X(-1, 16), 146, 12, 12, "#5e6a36", "#2b3218", { rabat: 1, surp: "#a8a07a" }) +
          '<rect x="' + (X(1, 22) - 16) + '" y="146" width="14" height="8" rx="1.5" fill="#ff7a1a" stroke="#8a3a00" stroke-width=".8"/>' + P("M" + (X(1, 22) - 14) + " 150h10", null, "#ffd0a8", .8, ' stroke-dasharray="1.2 1"') +
          manchette("#5e6a36", "#2b3218", 248, 6) + bande("#5e6a36", "#2b3218", 258, 6) };
      }
      case "h-aviateur": {
        var b = "#7a4a2a", la = "#f3e6cc";
        MATIERE = { m: "cuir", o: { brillant: .62 } }; T = tissu(G, B, u, b, 248, 258, "#3e2414");
        var mouton = function (d) { var r = P(d, la, "#b9a47c", 1.1), bo = ""; for (var j = 0; j < 22; j++) bo += C((96 + (j * 7) % 48).toFixed(1), (118 + (j * 11) % 36).toFixed(1), 1.6, "#fff8e8", ' opacity=".7"'); return r + clip("mo" + (d.length % 97), d, bo + P("M90 120h60M90 128h60M90 136h60M90 144h60", null, "#d8c7a2", 1.4, ' stroke-dasharray="1.6 2.2" stroke-linecap="round"')); };
        return { av: T.svg + zip(132, 258, "#2a160a", "#d4b46a") +
          mouton("M107 116C98 124 96 138 101 152C106 145 112 139 118 136L110 120Z") + mouton("M133 116C142 124 144 138 139 152C134 145 128 139 122 136L130 120Z") +
          [-1, 1].map(function (s2) { return P("M" + pt(s2, [16, 192]) + "L" + pt(s2, [26, 214]), null, "#2a160a", 1.6) + P("M" + pt(s2, [16.6, 193]) + "L" + pt(s2, [26.6, 215]), null, "#a0703e", .6) + '<rect x="' + (X(s2, B.sh - 6) - 4) + '" y="128" width="8" height="3.4" rx="1" fill="#5e3820" stroke="#2a160a" stroke-width=".6"/>' + C(X(s2, B.sh - 6) - s2 * 2.4, 129.7, .8, "#d4b46a"); }).join("") +
          bande(la, "#b9a47c", 258, 7) + manchette(la, "#b9a47c", 248, 6) };
      }
      case "h-moumoute": {
        var mm = "#efe4d0", tx = "";
        T = tissu(G, B, u, mm, 248, 262, "#a8987a");
        for (var yy = 128; yy < 264; yy += 5.6) for (var xx = 30 + (Math.round(yy / 5.6) % 2 ? 2.8 : 0); xx < 212; xx += 5.6) tx += "M" + xx.toFixed(1) + " " + yy.toFixed(1) + "q1.4-2.6 2.8 0q1.4 2.6 2.8 0";
        return { av: T.svg + clip("hm", T.d, P(tx, null, "#d4c5a8", 1.2) + P(tx, null, "#fff", .6, ' transform="translate(-.6 -.8)" opacity=".7"')) +
          P("M104 117Q120 134 136 117L141 128Q120 148 99 128Z", "#7a5a3e", "#4a3420", 1.1) + P("M106 120Q120 135 134 120", null, "#9a7a5a", .8) +
          zip(140, 262, "#4a3420", "#c9a440") + poche(X(-1, 18), 208, 14, 16, "#7a5a3e", "#4a3420") + poche(X(1, 18), 208, 14, 16, "#7a5a3e", "#4a3420") +
          manchette("#7a5a3e", "#4a3420", 248, 6) + bande("#7a5a3e", "#4a3420", 262, 6) };
      }
      /* ---------------- costumes ---------------- */
      case "h-astronaute": {
        T = tissu(G, B, u, "#f2f4f8", 248, 262, "#7d8496");
        return { av: T.svg + clip("as", T.d, P("M0 186H240M0 226H240", null, "#c4cbd9", 1.4) + P("M0 188H240M0 228H240", null, "#fff", .8)) + zip(140, 262, "#9aa3b8", "#e6ebf3") +
          '<rect x="103" y="168" width="34" height="22" rx="3.4" fill="#c4cbd9" stroke="#1f2a44" stroke-width="1"/><rect x="106" y="171" width="28" height="7" rx="1.4" fill="#1f2a44"/>' +
          C(110, 174.6, 1.6, "#e4553f", ' class="av-pulse"') + C(116, 174.6, 1.6, "#ffd23f") + C(122, 174.6, 1.6, "#2fa35b") + '<rect x="126" y="173" width="6" height="3" rx=".6" fill="#2be0ff" class="av-pulse"/>' +
          '<rect x="107" y="182" width="26" height="3.4" rx="1.7" fill="#3b7be0"/>' + C(129, 183.7, 1.8, "#fff", ' stroke="#1f2a44" stroke-width=".5"') +
          P("M103 118Q120 138 137 118", null, "#9aa3b8", 7) + P("M103 118Q120 138 137 118", null, "#1f2a44", 1.1) + P("M104 121.6Q120 141 136 121.6", null, "#e6ebf3", 1) +
          C(X(1, B.sh - 17), 150, 6, "#3b7be0", ' stroke="#1f2a44" stroke-width="1"') + P("M" + (X(1, B.sh - 17) - 3) + " 150l3-3 3 3-3 3z", "#fff") + C(X(-1, 20), 150, 6.4, "#1f2a44", ' stroke="#ffd23f" stroke-width="1"') + C(X(-1, 20) + 1, 151, 2.6, "#ff9f43") + E(X(-1, 20) + 1, 151, 4.6, 1.2, "none", ' stroke="#e6ebf3" stroke-width=".6" transform="rotate(-20 ' + (X(-1, 20) + 1) + ' 151)"') + C(X(-1, 20) - 3, 147.4, .6, "#fff") + C(X(-1, 20) + 3.4, 147, .5, "#fff") +
          manchette("#9aa3b8", "#1f2a44", 248, 8) + bande("#c4cbd9", "#7d8496", 262, 6) };
      }
      case "h-mage":
        T = tissu(G, B, u, "#2a1e7a", 248, 260, "#120c3a");
        return {
          arr: '<defs><linearGradient id="' + u + 'hc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a9a"/><stop offset="1" stop-color="#140f40"/></linearGradient></defs>' +
            P("M" + X(-1, B.sh - 4) + " 124C" + X(-1, B.sh + 16) + " 200 " + X(-1, B.sh + 30) + " 340 " + X(-1, B.sh + 36) + " 446Q120 458 " + X(1, B.sh + 36) + " 446C" + X(1, B.sh + 30) + " 340 " + X(1, B.sh + 16) + " 200 " + X(1, B.sh - 4) + " 124Z", "url(#" + u + 'hc)', "#120c3a", 1.2) +
            P("M" + X(-1, B.sh + 34) + " 440Q120 452 " + X(1, B.sh + 34) + " 440", null, "#ffd23f", 2.4) + P("M" + X(-1, B.sh + 20) + " 300Q" + X(-1, B.sh + 24) + " 380 " + X(-1, B.sh + 28) + " 430M" + X(1, B.sh + 20) + " 300Q" + X(1, B.sh + 24) + " 380 " + X(1, B.sh + 28) + " 430", null, "#4a3aaa", 1.4, ' opacity=".7"') +
            etoile(X(-1, B.sh + 22), 330, 5, "#ffd23f", ' class="av-scint"') + etoile(X(1, B.sh + 26), 390, 4, "#ffd23f", ' class="av-scint" style="animation-delay:.7s"') + etoile(X(1, B.sh + 14), 260, 3, "#fff6b0", ' class="av-scint" style="animation-delay:1.2s"') + C(X(-1, B.sh + 28), 400, 1.6, "#fff6b0", ' class="av-scint" style="animation-delay:.3s"'),
          av: T.svg + clip("mg", T.d, P("M120 124V260", null, "#ffd23f", 3) + P("M117 124V260M123 124V260", null, "#a87a00", .6) + [150, 180, 210, 240].map(function (y) { return etoile(120, y, 3, "#fff6b0"); }).join("")) +
            P("M104 120Q120 140 136 120", null, "#ffd23f", 3) + P("M104 120Q120 140 136 120", null, "#a87a00", .6, ' transform="translate(0 2)"') + etoile(X(-1, 16), 190, 4, "#ffd23f", ' class="av-scint" style="animation-delay:.4s"') + etoile(X(1, 18), 224, 3.5, "#fff6b0", ' class="av-scint"') +
            C(120, 137, 5.4, "#ffd23f", ' stroke="#a87a00" stroke-width="1"') + C(120, 137, 3, "#4ad6ff", ' class="av-pulse"') + C(119, 136, 1, "#fff") + manchette("#ffd23f", "#a87a00", 248, 5) + bande("#3a2a9a", "#120c3a", 260, 5)
        };
      case "h-armure": {
        T = tissu(G, B, u, "#8a93a6", 248, 262, "#3a4256");
        var gr = '<linearGradient id="' + u + 'hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2f5fa"/><stop offset=".5" stop-color="#a9b4c8"/><stop offset="1" stop-color="#6c7890"/></linearGradient>';
        var plast = "M" + X(-1, B.sh - 12) + " 128Q120 138 " + X(1, B.sh - 12) + " 128L" + X(1, B.wa + 3) + " 222Q120 236 " + X(-1, B.wa + 3) + " 222Z";
        var maillons = ""; for (var my2 = 132; my2 < 266; my2 += 4) for (var mx2 = 40 + (my2 % 8 ? 2.5 : 0); mx2 < 200; mx2 += 5) maillons += "M" + (mx2 - 2) + " " + my2 + "a2 1.6 0 1 0 4 0a2 1.6 0 1 0 -4 0";
        return { av: "<defs>" + gr + decoupe(u, "ha", plast) + "</defs>" + T.svg + clip("hM", T.d, P(maillons, null, "#4a5468", .55, ' opacity=".7"')) +
          P(plast, "url(#" + u + 'hg)', "#3a4256", 1.2) + clip("hp2", plast, P("M0 190Q120 202 240 190", null, "#3a4256", 1) + P("M0 192Q120 204 240 192", null, "#fff", .8, ' opacity=".6"')) +
          [[X(-1, B.sh - 16), 134], [X(1, B.sh - 16), 134], [X(-1, B.wa), 214], [X(1, B.wa), 214]].map(function (q) { return C(q[0], q[1], 1.4, "#e6ebf3", ' stroke="#3a4256" stroke-width=".5"'); }).join("") +
          P("M120 134V228", null, "#e0a400", 2) + P("M120 160l7 11-7 11-7-11z", "#e0a400", "#8a6400", .9) + P("M120 164l4 7-4 7-4-7z", "#ffd84a") +
          '<g clip-path="url(#' + u + 'ha)"><rect class="av-reflet" x="40" y="120" width="18" height="120" fill="#fff" opacity=".4" transform="skewX(-20)"/></g>' +
          [-1, 1].map(function (s2) { return P("M" + X(s2, B.sh - 16) + " 122Q" + X(s2, B.sh + 8) + " 120 " + X(s2, B.sh + 7) + " 150Q" + X(s2, B.sh - 4) + " 156 " + X(s2, B.sh - 16) + " 146Z", "url(#" + u + 'hg)', "#3a4256", 1.2) + P("M" + X(s2, B.sh - 12) + " 141Q" + X(s2, B.sh) + " 146 " + X(s2, B.sh + 6) + " 140", null, "#3a4256", .9) + C(X(s2, B.sh - 2), 136, 1.8, "#e0a400"); }).join("") +
          manchette("#a9b4c8", "#3a4256", 248, 9) };
      }
      case "h-lumiere":
        T = tissu(G, B, u, "url(#" + u + "hg)", 248, 258, "#8a5a00");
        return { av: '<defs><linearGradient id="' + u + 'hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffcf3a"/><stop offset="1" stop-color="#d08a00"/></linearGradient></defs>' +
          T.svg + coutures(G, B, u, "#ffcf3a", 248, 258, T.d) + P("M110 121Q120 132 130 121L" + X(1, 12) + " 258H" + X(-1, 12) + "Z", "#1b1b2a") + P("M110 121Q120 132 130 121", null, "#fff", .8, ' opacity=".4"') +
          P("M106 118L116 150L111 153L99 126Z", "#ffe27a", "#8a5a00", 1) + P("M134 118L124 150L129 153L141 126Z", "#ffe27a", "#8a5a00", 1) + P("M104.6 122L112.6 146M135.4 122L127.4 146", null, "#fff8d6", .7) +
          boutons(X(-1, 14), [176, 196, 216], "#fff3b0", "#8a5a00") + P("M" + (X(-1, 22) - 2) + " 150h12", null, "#8a5a00", 1.4) + P("M" + (X(-1, 22) + 2) + " 146l3 4", null, "#fff", 1.4) +
          clip("hL", T.d, '<rect class="av-reflet" x="0" y="110" width="22" height="160" fill="#fff" opacity=".5" transform="skewX(-20)"/>') +
          manchette("#ffe27a", "#8a5a00", 248, 6) + scint(X(-1, B.wa - 4), 190, 4, "#fff", ' class="av-scint"') + scint(X(1, B.wa - 6), 228, 3.5, "#fff", ' class="av-scint" style="animation-delay:.7s"') };
      default: T = tissu(G, B, u, "#f4f6fa", 182, 258, "#9aa3b8"); return { av: T.svg + colCote("#eef0f5", "#9aa3b8") };
    }
  }

  /* ---------------- bas ---------------- */
  var FORME_BAS = { d: "", long: true, fin: 438 };
  /* hauts brillants ou en armure : ils ont déjà leur propre lumière */
  var VOL_HAUT = { "h-jean": 1, "h-denim": 1, "h-aviateur": 1, "h-bomber": 1, "h-dragon": 1, "h-bal": 1, "h-metal": 1, "h-samourai": 1, "h-armure": 1 };
  function bas(id, u, B, G, peau) {
    var d, c, s = "", fin = 438, type = "long", large = 0;
    if (id === "b-short") { fin = 318; } else if (id === "b-jupe" || id === "b-paillettes") { fin = 318; type = "jupe"; }
    else if (id === "b-midi") { fin = 386; type = "jupe"; large = 6; }
    else if (id === "b-baggy" || id === "b-parachute") { fin = 444; large = 5; }
    else if (id === "b-jorts") { fin = 350; large = 6; }
    else if (id === "b-survet") { large = 1.5; }
    else if (id === "b-tennis") { fin = 300; type = "jupe"; large = 4; }
    else if (id === "b-large") { fin = 444; large = 8; }
    else if (id === "b-fleurie") { fin = 414; type = "jupe"; large = 12; }
    else if (id === "b-cristal") { fin = 324; type = "jupe"; large = 5; }
    else if (id === "b-nebuleuse") { large = 1; }
    else if (id === "b-techwear") { large = 2.5; }
    d = formeBas(G, B, fin, type, large);
    FORME_BAS = { d: d, long: type === "long", fin: fin };
    function base(col, lg) {
      var r = P(d, col, lg || teinte(col.charAt(0) === "#" ? col : "#888888", -0.45), 1.2) + P(d, "url(#" + u + "S)");
      if (MATIERE) { var mt = MATIERE; MATIERE = ""; FORME_BAS.mat = 1; return P(d, col, lg, 1.2) + matBas(d, B, mt.m, col, fin, type, large, jx, mt.o); }
      if (type === "long" && fin > 400 && col.charAt(0) === "#") r += [-1, 1].map(function (s2) { var k = X(s2, 17); return P("M" + (k - 5) + " 342Q" + k + " 346 " + (k + 5) + " 341M" + (k - 3) + " 350Q" + k + " 352 " + (k + 4) + " 349", null, teinte(col, -0.18), 1, ' opacity=".7"'); }).join("");
      return r;
    }
    /* kit des bas : découpe dans le vêtement, ceinture, revers de cheville, boutons */
    var NCB = 0;
    function clipB(k, inner) { var id2 = u + k + (++NCB); return '<clipPath id="' + id2 + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id2 + ')">' + inner + "</g>"; }
    function taille(c, lg) { return P("M" + X(-1, B.wa + 1.5) + " 215Q120 217.6 " + X(1, B.wa + 1.5) + " 215L" + X(1, B.wa + 1.8) + " 223Q120 225.6 " + X(-1, B.wa + 1.8) + " 223Z", teinte(c, -0.04), lg, .9) + [-1, 1].map(function (s2) { return '<rect x="' + (X(s2, B.wa - 4) - 1) + '" y="214" width="2" height="10" rx=".6" fill="' + c + '" stroke="' + lg + '" stroke-width=".5"/>'; }).join(""); }
    function bandeJambe(c, lg, y0, y1) { return [-1, 1].map(function (s2) { var a0 = entre(G.jambeExt, y0 - 1, y0)[1], a1 = entre(G.jambeExt, y1 - 1, y1)[1], b0 = entre(G.jambeInt, y0 - 1, y0)[1], b1 = entre(G.jambeInt, y1 - 1, y1)[1]; return P("M" + pt(s2, [a0[0] + 2.6, y0]) + "L" + pt(s2, [a1[0] + 2.6, y1]) + "L" + pt(s2, [b1[0] - 2, y1]) + "L" + pt(s2, [b0[0] - 2, y0]) + "Z", c, lg, .9) + P("M" + pt(s2, [a0[0] + 2.4, (y0 + y1) / 2]) + "L" + pt(s2, [b0[0] - 1.8, (y0 + y1) / 2]), null, lg, .6, ' opacity=".6"') + P("M" + pt(s2, [a0[0] + 2.2, y0 + 1]) + "L" + pt(s2, [b0[0] - 1.6, y0 + 1]), null, "#fff", .8, ' opacity=".4"'); }).join(""); }
    function boutonsB(l, c) { return l.map(function (q) { return C(q[0], q[1], 1.5, c, ' stroke="#5a4a2a" stroke-width=".5"') + C(q[0] - .4, q[1] - .4, .4, "#fff", ' opacity=".7"'); }).join(""); }
    function couture(col) { return P("M" + X(-1, B.wa + 1.5) + " 222H" + X(1, B.wa + 1.5), null, col, 1.2) + P("M120 222V262", null, col, 1, ' stroke-dasharray="2.5 2"'); }
    function revers(col, y) { return [-1, 1].map(function (s2) { var a = entre(G.jambeExt, y - 1, y)[1], b = entre(G.jambeInt, y - 1, y)[1]; return P("M" + pt(s2, [a[0] + 1.8, y]) + "L" + pt(s2, [b[0] - 1.2, y]), null, col, 3); }).join(""); }
    /* ================= LOT 2 : kit commun des anciens bas ================= */
    var DS = ' stroke-dasharray="1.6 1.1"';
    function lx(pts, y) { for (var j = 0; j < pts.length - 1; j++) { var a = pts[j], b = pts[j + 1]; if (y >= a[1] && y <= b[1]) return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return pts[y < pts[0][1] ? 0 : pts.length - 1][0]; }
    /* demi-largeurs du vêtement à la hauteur y : [bord extérieur, bord intérieur] (repère d'un côté) */
    function jx(y) { var e = y <= 250 ? B.wa + 1.5 + (B.hi + 1.8 + large * .2 - B.wa - 1.5) * Math.max(0, y - 216) / 34 : lx(G.jambeExt, Math.min(y, 436)) + 1.8 + large * ampleur(y); return [e, Math.max(0, lx(G.jambeInt, Math.min(y, 436)) - 1.2 - large * .6)]; }
    function milieu(y) { var h = jx(y); return (h[0] + h[1]) / 2; }
    /* ligne qui suit la couture de côté, à « dx » vers l'intérieur */
    function cote(s2, y0, y1, dx) { var dd = ""; for (var y = y0; y <= y1; y += 5) dd += (dd ? "L" : "M") + pt(s2, [jx(y)[0] - dx, y]); return dd; }
    /* trait horizontal d'une jambe à la hauteur y (ourlet, piqûre) */
    function travers(s2, y, m) { var h = jx(y); m = m || .8; return "M" + pt(s2, [h[0] - m, y]) + "L" + pt(s2, [h[1] + m, y]); }
    function ceinture(c, lg, fil, pas) {
      var r = P("M" + X(-1, B.wa + 1.5) + " 214.4Q120 217 " + X(1, B.wa + 1.5) + " 214.4L" + X(1, B.wa + 1.8) + " 223Q120 225.6 " + X(-1, B.wa + 1.8) + " 223Z", c, lg, .9) +
        P("M" + X(-1, B.wa + 1.4) + " 215.4Q120 218 " + X(1, B.wa + 1.4) + " 215.4", null, "#fff", .6, ' opacity=".3"');
      if (fil) r += P("M" + X(-1, B.wa + 1.2) + " 216.4Q120 219 " + X(1, B.wa + 1.2) + " 216.4M" + X(-1, B.wa + 1.4) + " 221.6Q120 224.2 " + X(1, B.wa + 1.4) + " 221.6", null, fil, .5, DS);
      (pas || [B.wa - 4]).forEach(function (q) { [-1, 1].forEach(function (s2) { var x = X(s2, q);
        r += '<rect x="' + (x - 1.1) + '" y="213.6" width="2.2" height="10.6" rx=".6" fill="' + teinte(c, .05) + '" stroke="' + lg + '" stroke-width=".5"/>' + (fil ? P("M" + x + " 214.6V223.2", null, fil, .4, ' stroke-dasharray="1 .8"') : ""); }); });
      return r;
    }
    function bouton(x, y, c, r) { r = r || 2.1; return C(x, y, r, c, ' stroke="' + teinte(c, -0.45) + '" stroke-width=".5"') + C(x, y, r * .6, "none", ' stroke="' + teinte(c, -0.3) + '" stroke-width=".4"') + C(x - r * .3, y - r * .3, r * .24, "#fff", ' opacity=".85"'); }
    function braguette(lg, fil, bas2) { bas2 = bas2 || 251; return P("M120 223.6V" + bas2 + "Q119.6 " + (bas2 + 5.6) + " 114.4 " + (bas2 + 7.6), null, lg, .9) + (fil ? P("M117 224V" + (bas2 - 1.4) + "Q116.8 " + (bas2 + 2.4) + " 113.8 " + (bas2 + 3.8), null, fil, .55, DS) : ""); }
    function pocheBiais(s2, lg, fil) {
      var ye = 246, xe = jx(ye)[0] - .2;
      return P("M" + pt(s2, [B.wa - 5.6, 223.6]) + "L" + pt(s2, [xe, ye]), null, lg, .9) + P("M" + pt(s2, [B.wa - 4.6, 224.2]) + "L" + pt(s2, [xe - .4, ye - 1.8]), null, "#fff", .6, ' opacity=".3"') +
        (fil ? P("M" + pt(s2, [B.wa - 7, 224]) + "L" + pt(s2, [xe - .2, ye + 2]), null, fil, .5, DS) : "");
    }
    function texture(id, w, h, inner, tr) { return '<pattern id="' + u + id + '" width="' + w + '" height="' + h + '" patternUnits="userSpaceOnUse"' + (tr ? ' patternTransform="' + tr + '"' : "") + ">" + inner + "</pattern>"; }
    function remplir(id) { return '<rect x="30" y="200" width="180" height="262" fill="url(#' + u + id + ')"/>'; }
    /* côtes verticales sur une bande (taille élastique, chevilles) */
    function cotes(y0, y1, col, pas, op) { var dd = ""; for (var x = 60; x < 181; x += (pas || 1.5)) dd += "M" + x.toFixed(1) + " " + y0 + "V" + y1; return P(dd, null, col, .5, ' opacity="' + (op || ".45") + '"'); }
    /* plis de jupe couchés : n plis, ombre sur le repli, reflet sur l'arête */
    function plisJupe(n, cA, cB, lgp, hk, y0) {
      var w0 = 2 * (B.wa + 1.5) / n, w1 = 2 * (hk + 2) / n, r = "";
      for (var q = 0; q < n; q++) { var xa = 120 - (B.wa + 1.5) + q * w0, xb = 120 - (hk + 2) + q * w1;
        r += P("M" + xa.toFixed(2) + " " + y0 + "L" + (xa + w0).toFixed(2) + " " + y0 + "L" + (xb + w1).toFixed(2) + " " + (fin + 9) + "L" + xb.toFixed(2) + " " + (fin + 9) + "Z", q % 2 ? cB : cA) +
          P("M" + (xa + w0 * .72).toFixed(2) + " " + y0 + "L" + (xb + w1 * .7).toFixed(2) + " " + (fin + 9) + "L" + (xb + w1).toFixed(2) + " " + (fin + 9) + "L" + (xa + w0).toFixed(2) + " " + y0 + "Z", "#000", null, 0, ' opacity=".13"') +
          P("M" + (xa + w0).toFixed(2) + " " + y0 + "L" + (xb + w1).toFixed(2) + " " + (fin + 9), null, lgp, .7) +
          P("M" + (xa + .5).toFixed(2) + " " + (y0 + 8) + "L" + (xb + .7).toFixed(2) + " " + (fin + 6), null, "#fff", .5, ' opacity=".22"'); }
      return r;
    }
    /* le jean : sergé, délavage, moustaches, poches arrondies rivetées, gousset, braguette en J, surpiqûres */
    function denim(o) {
      var c = o.c, lg = o.lg, fil = o.fil, yb = Math.min(fin, 436);
      var det = "";
      MATIERE = { m: "jean", o: { fade: o.fade == null ? .48 : o.fade * 1.5 } };
      [-1, 1].forEach(function (s2) {
        var ye = 243.6, xe = jx(ye)[0] - .2;
        det += P("M" + pt(s2, [B.wa - 4.2, 223.4]) + "Q" + pt(s2, [B.wa - 3.6, 239]) + " " + pt(s2, [xe, ye]), null, lg, 1) +
          P("M" + pt(s2, [B.wa - 3.4, 224]) + "Q" + pt(s2, [B.wa - 2.6, 237.6]) + " " + pt(s2, [xe - .4, ye - 1.3]), null, "#fff", .7, ' opacity=".35"') +
          P("M" + pt(s2, [B.wa - 5.6, 223.6]) + "Q" + pt(s2, [B.wa - 4.8, 240.8]) + " " + pt(s2, [xe, ye + 1.7]), null, fil, .55, DS) +
          C(X(s2, B.wa - 4.4), 224.8, .95, o.bt, ' stroke="' + teinte(o.bt, -0.45) + '" stroke-width=".35"') + C(X(s2, xe - 1.1), ye + .5, .95, o.bt, ' stroke="' + teinte(o.bt, -0.45) + '" stroke-width=".35"') +
          P(cote(s2, 246, yb - 3, 1.5), null, fil, .55, DS);
        if (!o.brut) det += P(travers(s2, yb - 3.4), null, fil, .55, DS) + P(travers(s2, yb - 2.1), null, fil, .55, DS) + P(travers(s2, yb - .6, 0), null, teinte(c, -0.25), 1.4);
      });
      var gx = X(1, B.wa - 6.6);
      det += P("M" + (gx - 3.2) + " 225.4H" + (gx + 3.2) + "L" + (gx + 3) + " 232.6H" + (gx - 3) + "Z", null, lg, .5, ' opacity=".7"') + P("M" + (gx - 2.6) + " 226.4H" + (gx + 2.6), null, fil, .5, DS);
      return base(c, lg) + clipB("dn", braguette(lg, fil) + det + (o.plus || "")) +
        ceinture(teinte(c, -0.03), lg, fil, [B.wa - 4, B.wa - 13]) + bouton(120, 219.2, o.bt) + (o.dessus || "");
    }
    /* déchirures : peau visible, fils blancs tendus, bords effilochés */
    var GN = '<radialGradient id="' + u + 'gn"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>';
    function rnd(k) { var x = Math.sin(k * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); }
    function accroc(x, y, w, h, s2, k0) {
      var trou = "", n = 12, fils = "", eff = "", i, a, r;
      for (i = 0; i < n; i++) { a = i / n * 2 * Math.PI; r = .78 + rnd(k0 + i) * .32; trou += (i ? "L" : "M") + (x + Math.cos(a) * w * r).toFixed(2) + " " + (y + Math.sin(a) * h * r * (Math.sin(a) > 0 ? .9 : 1)).toFixed(2); }
      trou += "Z";
      for (var t = -h + 1.2; t < h - .6; t += 1.6) { var dy = (rnd(k0 + t * 3) - .5) * .8; fils += "M" + (x - w - .6).toFixed(1) + " " + (y + t).toFixed(1) + "Q" + (x + (rnd(k0 + t) - .5) * w * .6).toFixed(1) + " " + (y + t + dy + s2 * .5).toFixed(1) + " " + (x + w + .6).toFixed(1) + " " + (y + t - .3).toFixed(1); }
      for (i = 0; i < 2 * w / .9; i++) { if (rnd(k0 + 40 + i) < .3) continue; var ex = x - w * .9 + i * .9, l = .6 + rnd(k0 + 70 + i) * 1.6, an = (rnd(k0 + 90 + i) - .5) * 1.2;
        eff += "M" + ex.toFixed(1) + " " + (y - h * .82).toFixed(1) + "l" + an.toFixed(2) + " " + (-l).toFixed(2) + "M" + (ex + .4).toFixed(1) + " " + (y + h * .78).toFixed(1) + "l" + (-an).toFixed(2) + " " + l.toFixed(2); }
      return P(trou, peau, "#d9d6ce", .6) + P(trou, "#000", null, 0, ' opacity=".14"') + P(fils, null, "#f3f1ea", .7, ' stroke-linecap="round"') + P(eff, null, "#e4e2dc", .45, ' stroke-linecap="round" opacity=".9"');
    }
    switch (id) {
      /* ================= MODE (lot mode) ================= */
      case "b-costume": { /* pantalon de costume gris : rayure tennis, pli marqué, poches en biais, léger cassé */
        var cq = ton(id), gc = cq[0], gl = cq[1], raye = "";
        for (var rx = 60; rx < 182; rx += 4.6) raye += "M" + rx.toFixed(1) + " 212V446";
        return base(gc, gl) + clipB("cs", P(raye, null, "#fff", .45, ' opacity=".16"')) + taille(gc, gl) +
          [-1, 1].map(function (s2) { return P("M" + X(s2, 18.4) + " 262L" + X(s2, 16) + " 434", null, "#fff", 1.1, ' opacity=".32"') + P("M" + X(s2, 19.4) + " 262L" + X(s2, 17) + " 434", null, gl, .6, ' opacity=".45"') +
            P("M" + pt(s2, [B.wa - 3, 224]) + "Q" + pt(s2, [B.wa - 1, 236]) + " " + pt(s2, [B.hi - .6, 246]), null, gl, .8) +
            P("M" + X(s2, 11) + " 428Q" + X(s2, 16.4) + " 423.6 " + X(s2, 22) + " 428", null, gl, .8, ' opacity=".6"') + P("M" + X(s2, 12) + " 431Q" + X(s2, 16.4) + " 427.6 " + X(s2, 21) + " 431", null, "#fff", .6, ' opacity=".3"'); }).join("") +
          P("M120 224V250Q119.6 256 114.6 258", null, gl, .8) + P("M117.6 226V249", null, teinte(gc, -0.22), .5, ' stroke-dasharray="1.2 1"');
      }
      case "b-chino": { /* chino beige : revers roulés, plis d'aisance au genou et à la cheville */
        var cq = ton(id), ch = cq[0], chl = cq[1];
        return base(ch, chl) + taille(ch, chl) + bandeJambe(teinte(ch, 0.05), chl, 422, 435) +
          [-1, 1].map(function (s2) { var k = X(s2, 17); return P("M" + (k - 6) + " 404Q" + k + " 400 " + (k + 6) + " 405M" + (k - 5) + " 412Q" + k + " 409 " + (k + 5) + " 413", null, teinte(ch, -0.16), .9, ' opacity=".7"') +
            P("M" + pt(s2, [B.wa - 3, 224]) + "Q" + pt(s2, [B.wa - 1, 236]) + " " + pt(s2, [B.hi - .6, 246]), null, chl, .8) + P("M" + X(s2, 18) + " 300Q" + X(s2, 19) + " 330 " + X(s2, 17.6) + " 360", null, "#fff", 1, ' opacity=".25"'); }).join("") +
          P("M120 224V250Q119.6 256 114.6 258", null, chl, .8);
      }
      case "b-tennis": { /* jupe de tennis plissée : 12 plis couchés ombrés, deux liserés marine */
        var cq = ton(id), hk = B.hi + 9 + large, w0 = 2 * (B.wa + 1.5) / 12, w1 = 2 * (hk + 2) / 12, pl = "";
        for (var pq = 0; pq < 12; pq++) { var xa = 120 - (B.wa + 1.5) + pq * w0, xb = 120 - (hk + 2) + pq * w1;
          pl += P("M" + xa.toFixed(1) + " 214L" + (xa + w0).toFixed(1) + " 214L" + (xb + w1).toFixed(1) + " " + (fin + 8) + "L" + xb.toFixed(1) + " " + (fin + 8) + "Z", pq % 2 ? cq[0] : cq[1]) +
            P("M" + (xa + w0).toFixed(1) + " 214L" + (xb + w1).toFixed(1) + " " + (fin + 8), null, cq[2], .7); }
        var liser = function (dy, w) { return P("M" + pt(-1, [hk - .4, fin - dy]) + "Q120 " + (fin + 7 - dy) + " " + pt(1, [hk - .4, fin - dy]), null, cq[3], w); };
        return base(cq[4], cq[5]) + clipB("tn", pl + liser(5, 1.6) + liser(8.4, 1) + P("M0 214H240V300", null, null, 0)) + P("M" + X(-1, B.wa + 1.5) + " 216H" + X(1, B.wa + 1.5), null, cq[6], 3);
      }
      case "b-large": { /* pantalon large à pinces, taille haute, tombé fluide */
        var cq = ton(id), lc = cq[0], ll = cq[1];
        return base(lc, ll) + taille(lc, ll) + boutonsB([[115.6, 219], [124.4, 219]], cq[2]) +
          [-1, 1].map(function (s2) { return P("M" + X(s2, 10) + " 224L" + X(s2, 11) + " 252M" + X(s2, 15) + " 224L" + X(s2, 16.4) + " 248", null, ll, .8, ' opacity=".75"') +
            P("M" + X(s2, 17) + " 262Q" + X(s2, 17.6) + " 350 " + X(s2, 17) + " 440", null, "#fff", 1.4, ' opacity="' + cq[3] + '"') + P("M" + X(s2, 18.2) + " 262Q" + X(s2, 18.8) + " 350 " + X(s2, 18.4) + " 440", null, ll, .6, ' opacity=".4"') +
            P("M" + X(s2, 25) + " 380Q" + X(s2, 29) + " 410 " + X(s2, 28) + " 440M" + X(s2, 7) + " 390Q" + X(s2, 5) + " 418 " + X(s2, 6) + " 440", null, teinte(lc, -0.14), 1, ' opacity=".7"'); }).join("");
      }
      case "b-fleurie": { /* jupe longue fleurie : imprimé de petites fleurs, volant froncé en bas */
        var cq = ton(id), fc = cq[0], fl = cq[1], hw = B.hi + 9 + large;
        var motif = '<pattern id="' + u + 'fl" width="16" height="15" patternUnits="userSpaceOnUse"><rect width="16" height="15" fill="' + fc + '"/>' +
          [[4, 4, cq[2]], [12, 11, cq[3]]].map(function (q) { return [0, 72, 144, 216, 288].map(function (a) { var r = a * Math.PI / 180; return '<circle cx="' + (q[0] + 1.6 * Math.cos(r)).toFixed(2) + '" cy="' + (q[1] + 1.6 * Math.sin(r)).toFixed(2) + '" r="1.15" fill="' + q[2] + '"/>'; }).join("") + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r=".75" fill="' + cq[4] + '"/>'; }).join("") +
          '<path d="M8 8q1.6 -1.4 3 -.4M1 12q1.4 1 2.8 0" stroke="' + cq[5] + '" stroke-width=".6" fill="none"/></pattern>';
        var vol = "M" + X(-1, hw - 2) + " " + (fin - 14) + "Q120 " + (fin - 8) + " " + X(1, hw - 2) + " " + (fin - 14) + "L" + X(1, hw + 3) + " " + (fin + 4);
        for (var vq = 0; vq < 14; vq++) { var xx = X(1, hw + 3) - (vq + 1) * (2 * (hw + 3) / 14); vol += "Q" + (xx + (hw + 3) / 14).toFixed(1) + " " + (fin + 10) + " " + xx.toFixed(1) + " " + (fin + 4); }
        vol += "Z";
        var fr = ""; for (var vr = 0; vr < 22; vr++) { var xv = X(-1, hw) + vr * (2 * hw / 21); fr += "M" + xv.toFixed(1) + " " + (fin - 10) + "L" + (xv + (vr - 11) * .25).toFixed(1) + " " + (fin + 6); }
        return "<defs>" + motif + "</defs>" + base("url(#" + u + "fl)", fl) + clipB("fp", P("M" + X(-1, 20) + " 230Q" + X(-1, 26) + " 330 " + X(-1, 34) + " 400M" + X(1, 6) + " 236Q" + X(1, 10) + " 330 " + X(1, 14) + " 400", null, "#000", 2.4, ' opacity=".2"') + P("M" + X(-1, 8) + " 236Q" + X(-1, 10) + " 330 " + X(-1, 12) + " 400M" + X(1, 22) + " 230Q" + X(1, 28) + " 330 " + X(1, 36) + " 400", null, "#fff", 2.2, ' opacity=".14"')) +
          P(vol, "url(#" + u + "fl)", fl, 1) + P(vol, "url(#" + u + "S)") + P(fr, null, "#000", .7, ' opacity=".28"') + P("M" + X(-1, hw - 2) + " " + (fin - 14) + "Q120 " + (fin - 8) + " " + X(1, hw - 2) + " " + (fin - 14), null, "#fff", .7, ' stroke-dasharray="1.6 1.2" opacity=".6"');
      }
      /* ================= LÉGENDAIRES (lot mode) ================= */
      case "b-nebuleuse": { /* pantalon nébuleuse : ciel profond, nébuleuses, étoiles, bande néon pulsée */
        var nb = '<linearGradient id="' + u + 'nb" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#170d4a"/><stop offset=".55" stop-color="#2b1470"/><stop offset="1" stop-color="#0b1846"/></linearGradient>' +
          '<radialGradient id="' + u + 'n1"><stop offset="0" stop-color="#ff5ec8" stop-opacity=".7"/><stop offset="1" stop-color="#ff5ec8" stop-opacity="0"/></radialGradient><radialGradient id="' + u + 'n2"><stop offset="0" stop-color="#36e2ff" stop-opacity=".55"/><stop offset="1" stop-color="#36e2ff" stop-opacity="0"/></radialGradient>';
        var ets = ""; for (var ne = 0; ne < 60; ne++) ets += C(84 + (ne * 41) % 74, 222 + (ne * 29) % 214, ne % 6 ? .45 : .85, "#fff", ne % 4 ? ' opacity=".8"' : "");
        return "<defs>" + nb + "</defs>" + base("url(#" + u + "nb)", "#05041a") + clipB("nbN", E(X(-1, 16), 300, 14, 40, "url(#" + u + "n1)") + E(X(1, 18), 380, 14, 44, "url(#" + u + "n2)") + E(X(1, 14), 262, 12, 24, "url(#" + u + "n1)") + ets +
            [[X(-1, 18), 340, 3, 0], [X(1, 16), 300, 2.6, .6], [X(-1, 15), 410, 2.6, 1.1], [X(1, 20), 420, 2.2, .3]].map(function (q) { return scint(q[0], q[1], q[2], "#fff", ' class="av-scint" style="animation-delay:' + q[3] + 's"'); }).join("")) +
          [-1, 1].map(function (s2) { var e = decale(entre(G.jambeExt, 250, 434), .2); var dd = "M" + pt(s2, [B.wa + 1.2, 222]) + trace(s2, e, false); return P(dd, null, "#6ff3ff", 3.6, ' opacity=".3" class="av-pulse"') + P(dd, null, "#bffaff", 1); }).join("") +
          P("M" + X(-1, B.wa + 1.5) + " 220H" + X(1, B.wa + 1.5), null, "#6ff3ff", 1, ' opacity=".8"');
      }
      case "b-cristal": { /* jupe de cristal : facettes taillées, reflets, pampilles qui scintillent */
        var hc = B.hi + 9 + large, fac = "", pal = ["#e8fbff", "#bfefff", "#d6e4ff", "#f2e6ff", "#a8e6ff", "#ffffff"], nf = 0;
        for (var fy = 210; fy < fin + 10; fy += 11) for (var fx = 60 + ((fy / 11) % 2) * 5; fx < 182; fx += 10) {
          fac += P("M" + fx + " " + fy + "L" + (fx + 10) + " " + fy + "L" + (fx + 5) + " " + (fy + 11) + "Z", pal[nf % 6], "#fff", .4) + P("M" + (fx + 5) + " " + (fy + 11) + "L" + (fx + 10) + " " + fy + "L" + (fx + 15) + " " + (fy + 11) + "Z", pal[(nf + 3) % 6], "#fff", .4); nf++; }
        var pamp = ""; for (var pa = 0; pa < 11; pa++) { var xp = X(-1, hc - 1) + pa * (2 * (hc - 1) / 10), yp = fin + 4 + Math.round(4 * Math.sin(pa * 1.3) + 4); pamp += P("M" + xp.toFixed(1) + " " + (fin + 2) + "V" + yp, null, "#c9d6e6", .5) + P("M" + xp.toFixed(1) + " " + yp + "l2 3l-2 4l-2 -4z", "#e8fbff", "#7fb6d6", .5) + (pa % 3 === 1 ? scint(+xp.toFixed(1), yp + 3, 2.4, "#fff", ' class="av-scint" style="animation-delay:' + (pa * .2).toFixed(1) + 's"') : ""); }
        return base("#d6efff", "#5a8ab0") + clipB("cx", fac + '<rect class="av-reflet" x="0" y="210" width="20" height="140" fill="#fff" opacity=".6" transform="skewX(-20)"/>') + P(d, "url(#" + u + "S)") +
          P("M" + X(-1, B.wa + 1.5) + " 217H" + X(1, B.wa + 1.5), null, "#e6ebf3", 3) + P("M" + X(-1, B.wa + 1.5) + " 217H" + X(1, B.wa + 1.5), null, "#9aa3b8", .6, ' stroke-dasharray="1 1.4"') + pamp +
          scint(X(-1, 18), 260, 3, "#fff", ' class="av-scint"') + scint(X(1, 22), 290, 2.6, "#fff", ' class="av-scint" style="animation-delay:.6s"');
      }
      /* ================= LOT 2 : anciens bas, redessinés ================= */
      case "b-jorts": /* short en jean long : sergé clair, moustaches, ourlet brut effiloché */
        return denim({ c: "#7d9fd0", lg: "#3f6aa0", fil: "#e2a64a", bt: "#b9bfca", brut: 1, fade: .32,
          plus: [-1, 1].map(function (s2) { var h = jx(fin - 2), fr = "", i = 0;
            for (var x = h[1] + .5; x < h[0] - .3; x += .75) { i++; if (rnd(i * 3 + s2) < .25) continue; var l = 1 + rnd(i + s2 * 9) * 2.6; fr += "M" + X(s2, x).toFixed(1) + " " + (fin - 1.4) + "l" + ((rnd(i * 7) - .5) * 1.1).toFixed(2) + " " + l.toFixed(2); }
            return P(travers(s2, fin - 4.2, 0), null, "#a9c1e6", 2.2) + P(travers(s2, fin - 5.6, 0), null, "#4d77ae", .5, ' opacity=".7"') + P(travers(s2, fin - 2.6, 0), null, "#c9d9f0", 1, ' opacity=".8"') + P(fr, null, "#e2ebf8", .45, ' stroke-linecap="round"') + P(fr, null, "#7d9fd0", .2); }).join("") });
      case "b-survet": { /* bas de survêt' noir : double bande blanche, taille côtelée à cordon, poche zippée, zip de cheville, logo π brodé */
        var sv = "#24262e", svl = "#0c0d10", det = "";
        [-1, 1].forEach(function (s2) {
          det += P(cote(s2, 226, 436, 1.3), null, "#eef0f5", 1.5) + P(cote(s2, 226, 436, 3.6), null, "#eef0f5", 1.5) + P(cote(s2, 226, 436, 2.45), null, "#4a4e5a", .4);
          var ye = 250, xe = jx(ye)[0] - 5.2;
          det += P("M" + pt(s2, [B.wa - 6, 226]) + "L" + pt(s2, [xe, ye]), null, "#000", 1.6) + P("M" + pt(s2, [B.wa - 6, 226]) + "L" + pt(s2, [xe, ye]), null, "#6a6e7a", .6, ' stroke-dasharray=".5 .5"') +
            P("M" + pt(s2, [B.wa - 6.2, 225.4]) + "l" + (s2 * -.8) + " 2.6", null, "#c9ccd4", 1, ' stroke-linecap="round"');
          var h = jx(424); det += P("M" + pt(s2, [h[0] - 5.6, 424]) + "L" + pt(s2, [h[0] - 5.2, 436]), null, "#000", 1.4) + P("M" + pt(s2, [h[0] - 5.6, 424]) + "L" + pt(s2, [h[0] - 5.2, 436]), null, "#8a8e9a", .5, ' stroke-dasharray=".5 .5"') +
            '<rect x="' + (X(s2, h[0] - 5.6) - .9) + '" y="422.6" width="1.8" height="3" rx=".5" fill="#c9ccd4"/>';
          det += P(travers(s2, 428, 0), null, "#000", .6, ' opacity=".5"');
          for (var k = 0; k < 2; k++) { var y = 412 + k * 6; det += P("M" + pt(s2, [jx(y)[1] + 1, y]) + "Q" + pt(s2, [milieu(y), y - 2.2]) + " " + pt(s2, [jx(y)[0] - 1, y + .5]), null, "#000", .7, ' opacity=".45"'); }
        });
        var pi = X(-1, 14);
        det += P("M" + (pi - 2.6) + " 262.4H" + (pi + 2.6) + "M" + (pi - 1.3) + " 262.4V267M" + (pi + 1.2) + " 262.4V266.4Q" + (pi + 1.3) + " 267 " + (pi + 2.2) + " 266.8", null, "#eef0f5", .8, ' stroke-linecap="round"');
        return "<defs>" + GN + "</defs>" + base(sv, svl) + clipB("sv", det + cotes(428, 440, "#000", 1.2, ".5")) + P("M" + X(-1, B.wa + 1.5) + " 214.4Q120 217 " + X(1, B.wa + 1.5) + " 214.4L" + X(1, B.wa + 1.8) + " 224Q120 226.6 " + X(-1, B.wa + 1.8) + " 224Z", "#2e3039", svl, .9) +
          clipB("sv", cotes(214, 226, "#000", 1.2, ".55")) + C(116.6, 221.4, .8, "#000") + C(123.4, 221.4, .8, "#000") +
          P("M116.6 221.4Q115.4 229 116.8 236M123.4 221.4Q124.8 228 123.2 234.6", null, "#eef0f5", 1, ' stroke-linecap="round"') + '<rect x="116" y="235.6" width="1.6" height="3" rx=".5" fill="#9aa0ac"/><rect x="122.4" y="234.2" width="1.6" height="3" rx=".5" fill="#9aa0ac"/>';
      }
      case "b-cuir": { /* pantalon effet cuir : reflets brillants, genoux surpiqués, plis de cheville, zip argent */
        var cu = "#1c1b21", cul = "#000", det = "";
        [-1, 1].forEach(function (s2) {
          det += P(travers(s2, 333, 1.2), null, "#55535e", .5, DS) + P(travers(s2, 352.4, 1.2), null, "#55535e", .5, DS);
          det += P(cote(s2, 246, 432, 1.4), null, "#3a3942", .5, DS) + pocheBiais(s2, "#000", "#3a3942");
        });
        MATIERE = { m: "cuir" };
        return base(cu, cul) + clipB("cu", det + P("M120 224V252Q119.6 257 114.6 259", null, "#000", 1) + P("M118.4 226V250", null, "#9aa0ac", .9, ' stroke-dasharray=".6 .5"')) +
          ceinture("#222128", cul, "#3a3942") + bouton(120, 219.2, "#c9ccd4", 2) + '<rect x="117.6" y="224.4" width="1.8" height="3.4" rx=".5" fill="#d5d9e2" stroke="#6a6e7a" stroke-width=".3"/>';
      }
      case "b-jogging": { /* jogging molleton chiné : taille côtelée, cordon à embouts, bande latérale passepoilée, chevilles resserrées */
        var jg = "#8a93a4", jl = "#4e5666", det = "";
        var chine = texture("ch", 7, 6.2, '<path d="M.4 .8h1.2M3.6 2.2h.9M5.2 4.6h1.3M1.6 3.8h.8M2.8 5.6h1M4.4 .6h.7" stroke="#fff" stroke-width=".35" opacity=".28"/><path d="M2.2 1.4h1M5.6 2.8h.8M.6 5h1M3.8 4.2h.7M6 .4h.6" stroke="#2a3040" stroke-width=".35" opacity=".22"/>');
        [-1, 1].forEach(function (s2) {
          det += pocheBiais(s2, jl);
          for (var k = 0; k < 3; k++) { var y = 408 + k * 5.4; det += P("M" + pt(s2, [jx(y)[1] + 1, y]) + "Q" + pt(s2, [milieu(y), y - 2.8]) + " " + pt(s2, [jx(y)[0] - 1, y + .6]), null, jl, .75, ' opacity=".6"') + P("M" + pt(s2, [jx(y)[1] + 1.4, y + 1]) + "Q" + pt(s2, [milieu(y), y - 1.6]) + " " + pt(s2, [jx(y)[0] - 1.6, y + 1.4]), null, "#fff", .5, ' opacity=".2"'); }
          det += E(X(s2, milieu(350)), 348, 7, 14, "url(#" + u + "gn)");
          var dd = cote(s2, 224, 428, 1.7); det += P(dd, null, "#2c3240", 3.4) + P(dd, null, "#f4f6fa", 2.4) + P(dd, null, "#c8ced9", .45, ' stroke-dasharray="1.4 1"');
        });
        return "<defs>" + chine + GN + "</defs>" + base(jg, jl) + clipB("jg", remplir("ch") + det) + bandeJambe(teinte(jg, -0.12), jl, 426, 436) + clipB("jgc", cotes(426.6, 435.6, jl, 1.3, ".55")) +
          P("M" + X(-1, B.wa + 1.5) + " 214.4Q120 217 " + X(1, B.wa + 1.5) + " 214.4L" + X(1, B.wa + 1.8) + " 225Q120 227.6 " + X(-1, B.wa + 1.8) + " 225Z", teinte(jg, -0.08), jl, .9) + clipB("jgt", cotes(214, 226, jl, 1.3, ".5")) +
          C(116.6, 222, .85, "#3a4050") + C(123.4, 222, .85, "#3a4050") + P("M116.6 222Q114.6 230 116.4 238.4M123.4 222Q125.4 229.6 123.6 237", null, "#fbfbfb", 1.1, ' stroke-linecap="round"') +
          P("M116.6 222Q120 224.6 123.4 222", null, "#fbfbfb", 1.1) + '<rect x="115.6" y="238" width="1.7" height="3.2" rx=".6" fill="#2c3240"/><rect x="122.8" y="236.6" width="1.7" height="3.2" rx=".6" fill="#2c3240"/>';
      }
      case "b-short": { /* short chino : poches en biais, revers roulés surpiqués, pli marqué, étiquette tissée */
        var sh = "#cdb88d", shl = "#8a7650", det = "";
        [-1, 1].forEach(function (s2) { det += pocheBiais(s2, shl, teinte(sh, -0.28)) + P(cote(s2, 248, 302, 1.4), null, teinte(sh, -0.28), .5, DS) +
          P("M" + pt(s2, [milieu(262) + .6, 262]) + "L" + pt(s2, [milieu(304), 304]), null, "#fff", 1, ' opacity=".3"') + P("M" + pt(s2, [milieu(262) + 1.6, 262]) + "L" + pt(s2, [milieu(304) + 1, 304]), null, shl, .5, ' opacity=".4"') +
          P("M" + pt(s2, [jx(296)[1] + 1, 293]) + "Q" + pt(s2, [milieu(296), 290]) + " " + pt(s2, [jx(296)[0] - 1.4, 295]), null, shl, .7, ' opacity=".5"'); });
        var lab = X(1, B.wa - 2.6);
        return base(sh, shl) + clipB("sh", det + braguette(shl, teinte(sh, -0.28), 244)) + bandeJambe(teinte(sh, 0.06), shl, 304, 316) +
          [-1, 1].map(function (s2) { return P(travers(s2, 306.6, 2), null, teinte(sh, -0.28), .5, DS) + P(travers(s2, 313.6, 2), null, teinte(sh, -0.28), .5, DS); }).join("") +
          ceinture(teinte(sh, -0.02), shl, teinte(sh, -0.28), [B.wa - 4, B.wa - 12]) + bouton(120, 219.2, "#5a4a30", 1.9) +
          '<rect x="' + (lab - 1.6) + '" y="223.2" width="3.2" height="4.4" rx=".4" fill="#2f4a7a" stroke="#1a2a4a" stroke-width=".3"/>' + P("M" + (lab - .8) + " 225.4h1.6", null, "#e2b65a", .5);
      }
      case "b-jupe": { /* jupe plissée marine : 14 plis couchés ombrés, ceinture boutonnée, ourlet surpiqué */
        var hk = B.hi + 9 + large;
        return base("#2e3f7a", "#141d42") + clipB("jp", plisJupe(14, "#34478a", "#2a3a74", "#141d42", hk, 214) +
            P("M" + pt(-1, [hk - .5, fin - 3]) + "Q120 " + (fin + 4) + " " + pt(1, [hk - .5, fin - 3]), null, "#8a9ad0", .5, DS) + P("M" + pt(-1, [hk, fin + .4]) + "Q120 " + (fin + 7.4) + " " + pt(1, [hk, fin + .4]), null, "#0c1230", 1.6, ' opacity=".5"')) +
          ceinture("#26356a", "#141d42", "#6a7ab8", []) + bouton(X(1, B.wa - 2.4), 219, "#c9ccd4", 1.6) + P("M" + X(1, B.wa - 5) + " 214.8V223.6", null, "#141d42", .6, ' opacity=".6"');
      }
      case "b-techwear": { /* cargo techwear à sangles : toile ripstop noire, genoux articulés, poches zippées, sangles pendantes à boucles clipsables, bande réfléchissante, chevilles à scratch */
        var tk = "#22242b", tl = "#07080a", tf = "#4a4e59", acc = "#ff6a2b", met = "#c3c9d4", dt = "";
        var rip = texture("tr", 4.4, 4.4, '<path d="M0 .3H4.4M.3 0V4.4" stroke="' + teinte(tk, .16) + '" stroke-width=".4" opacity=".75"/>');
        var boucle = function (x, y, rot) { /* boucle clipsable (attache rapide) */
          return '<g transform="translate(' + x + " " + y + ") rotate(" + (rot || 0) + ')"><rect x="-4.4" y="-2.7" width="8.8" height="5.4" rx="1.4" fill="#2c2f37" stroke="#000" stroke-width=".5"/>' + P("M-4.4 -1.3H-1.6V1.3H-4.4Z", "#3c4049") + P("M-1 -2.7L.9 0L-1 2.7", null, "#5a5f6b", .6) +
            '<rect x="1.4" y="-1.4" width="2.1" height="2.8" rx=".5" fill="#14161b"/>' + P("M-3.8 -2.1Q0 -2.7 3.8 -2.1", null, "#fff", .5, ' opacity=".35"') + "</g>";
        };
        [-1, 1].forEach(function (s2) {
          dt += pocheBiais(s2, tl, tf) + P(cote(s2, 250, 430, 1.2), null, tf, .5, DS);
          /* bande réfléchissante le long de la couture de côté */
          dt += P(cote(s2, 262, 416, 2.6), null, "#cfd5df", 1.3, ' opacity=".5"') + P(cote(s2, 262, 416, 2.6), null, "#fff", .45, ' opacity=".85" stroke-dasharray="3 5"');
          /* poche zippée sur la cuisse, tirette orange */
          var y0 = 286, y1 = 322, e0 = jx(y0)[0] - 1.4, e1 = jx(y1)[0] - 1.4, w = 12;
          var pk = "M" + pt(s2, [e0, y0]) + "L" + pt(s2, [e0 - w, y0 + 1]) + "L" + pt(s2, [e1 - w, y1]) + "Q" + pt(s2, [e1 - w / 2, y1 + 1.4]) + " " + pt(s2, [e1, y1]) + "Z";
          dt += P(pk, teinte(tk, .06), tl, .8) + P(pk, "url(#" + u + "S)") + P("M" + pt(s2, [e0 - 2, y0 + 4]) + "L" + pt(s2, [e1 - w + 2.4, y1 - 4]), null, "#0b0c0f", 1.9) + P("M" + pt(s2, [e0 - 2, y0 + 4]) + "L" + pt(s2, [e1 - w + 2.4, y1 - 4]), null, "#7a808c", .6, ' stroke-dasharray=".7 .7"') +
            '<rect x="' + (X(s2, e0 - 2.4) - 1.2) + '" y="' + (y0 + 3) + '" width="2.4" height="4.4" rx=".7" fill="' + acc + '"/>' +
            P("M" + pt(s2, [e0 - w + 1.4, y0 + 3]) + "L" + pt(s2, [e1 - w + 1.6, y1 - 1.4]) + "Q" + pt(s2, [e1 - w / 2, y1 - .2]) + " " + pt(s2, [e1 - 1.6, y1 - 1.4]), null, tf, .5, DS);
          /* genou articulé : panneau, deux pinces, double piqûre */
          var kn = "M" + pt(s2, [jx(334)[0] - .8, 334]) + "Q" + pt(s2, [milieu(330), 328]) + " " + pt(s2, [jx(334)[1] + .8, 334]) + "L" + pt(s2, [jx(356)[1] + .8, 356]) + "Q" + pt(s2, [milieu(360), 360]) + " " + pt(s2, [jx(356)[0] - .8, 356]) + "Z";
          dt += P(kn, teinte(tk, .08), tl, .7) + P(kn, null, tf, .45, DS + ' transform="translate(0 1.4)"') + P("M" + pt(s2, [milieu(334) - 3, 333]) + "l" + (s2 * .8) + " 7M" + pt(s2, [milieu(334) + 3, 333]) + "l" + (-s2 * .8) + " 7", null, tl, .6) +
            P("M" + pt(s2, [milieu(372) - 2, 366]) + "q" + (s2 * 2) + " 4 " + (s2 * 4) + " 0", null, tl, .6, ' opacity=".7"');
          /* cheville : patte à scratch */
          var mx = X(s2, milieu(427));
          dt += P(travers(s2, 423, 0), null, tl, .9) + P(travers(s2, 431, 0), null, tl, 1.1) + '<rect x="' + (mx - 5.4) + '" y="424.2" width="10.8" height="5.6" rx="1.2" fill="#2c2f37" stroke="#000" stroke-width=".4"/>' +
            P("M" + (mx - 4.4) + " 425.4h8.8M" + (mx - 4.4) + " 428.6h8.8", null, "#5a5f6b", .35, ' stroke-dasharray=".5 .5"') + '<rect x="' + (mx + s2 * 5.4 - 1) + '" y="425.4" width="2" height="3.4" rx=".6" fill="' + acc + '"/>';
        });
        /* sangles : une pend du passant et fait une boucle sur chaque cuisse ; une sangle barre la cuisse droite */
        var sg2 = "";
        [-1, 1].forEach(function (s2) {
          var a = [B.wa - 4, 223.4], b = [jx(298)[0] + 2.6, 300], m = [jx(268)[0] - 7, 292];
          var dd = "M" + pt(s2, a) + "Q" + pt(s2, m) + " " + pt(s2, b);
          sg2 += P(dd, null, "#000", 3.8, ' opacity=".3" transform="translate(' + (s2 * .8) + ' 1.3)"') + P(dd, null, "#30333c", 3.1) + P(dd, null, "#5a5f6b", .45, ' stroke-dasharray="1 .8"') +
            P("M" + pt(s2, [b[0], b[1] + 3]) + "q" + (s2 * 1.6) + " 9 " + (s2 * .4) + " 16", null, "#30333c", 2.7) + P("M" + pt(s2, [b[0], b[1] + 3]) + "q" + (s2 * 1.6) + " 9 " + (s2 * .4) + " 16", null, "#5a5f6b", .4, ' stroke-dasharray="1 .8"') +
            '<rect x="' + (X(s2, b[0] + .4) - 1.4) + '" y="' + (b[1] + 18) + '" width="2.8" height="4.4" rx=".9" fill="' + acc + '"/>' + boucle(X(s2, b[0]), b[1] + 1, s2 * -68);
        });
        var yb = 318, hb = jx(yb);
        sg2 += P(travers(1, yb, -1.4), null, "#000", 3.8, ' opacity=".3" transform="translate(0 1.2)"') + P(travers(1, yb, -1.4), null, "#30333c", 3.3) + P(travers(1, yb - 1.1, -1.4), null, "#5a5f6b", .4, ' stroke-dasharray="1 .8"') + boucle(X(1, (hb[0] + hb[1]) / 2), yb, 0);
        return "<defs>" + rip + "</defs>" + base(tk, tl) + clipB("tw", remplir("tr") + dt + braguette(tl, tf)) + ceinture("#15161a", tl, tf, [B.wa - 4, B.wa - 13]) +
          '<rect x="113.6" y="215" width="12.8" height="8" rx="1.6" fill="' + met + '" stroke="#5a6070" stroke-width=".6"/><rect x="116.2" y="217.2" width="7.6" height="3.6" rx=".8" fill="#2c2f37"/>' + P("M114.4 216Q120 215 125.6 216", null, "#fff", .6, ' opacity=".7"') +
          [-1, 1].map(function (s2) { return C(X(s2, B.wa - 9), 222.4, 2.1, "none", ' stroke="' + met + '" stroke-width="1.1"'); }).join("") + sg2;
      }
      case "b-cargo": { /* pantalon cargo kaki : sergé, poches à soufflet et rabats pressionnés, genoux articulés, chevilles à cordon */
        var ck = "#77845a", cl = "#4a5434", cf = "#5c6842", det = "";
        var sg = texture("sg", 2.2, 2.2, '<path d="M0 .6H2.2" stroke="' + teinte(ck, .2) + '" stroke-width=".45" opacity=".5"/>', "rotate(-40)");
        [-1, 1].forEach(function (s2) {
          det += pocheBiais(s2, cl, cf) + P(cote(s2, 248, 430, 1.4), null, cf, .5, DS);
          /* poche à soufflet sur l'extérieur de la cuisse */
          var y0 = 292, y1 = 326, e0 = jx(y0)[0] - .6, e1 = jx(y1)[0] - .6, w = 11.4;
          var poche = "M" + pt(s2, [e0, y0]) + "L" + pt(s2, [e0 - w, y0 + .6]) + "L" + pt(s2, [e1 - w + .4, y1]) + "Q" + pt(s2, [e1 - w / 2, y1 + 1.6]) + " " + pt(s2, [e1, y1]) + "Z";
          det += P(poche, teinte(ck, 0.04), cl, .8) + P(poche, "url(#" + u + "S)") + P("M" + pt(s2, [e0 - 1.4, y0 + 1]) + "L" + pt(s2, [e1 - 1.2, y1 - .6]), null, "#000", 1.2, ' opacity=".18"') +
            P("M" + pt(s2, [e0 - w + 1.2, y0 + 3]) + "L" + pt(s2, [e1 - w + 1.6, y1 - 1.4]) + "Q" + pt(s2, [e1 - w / 2, y1 - .2]) + " " + pt(s2, [e1 - 1.6, y1 - 1.4]), null, cf, .5, DS);
          var rab = "M" + pt(s2, [e0 + .4, y0 - 2.4]) + "L" + pt(s2, [e0 - w - .6, y0 - 1.8]) + "L" + pt(s2, [e0 - w - .2, y0 + 5.6]) + "Q" + pt(s2, [e0 - w / 2, y0 + 7.4]) + " " + pt(s2, [e0 + .2, y0 + 5]) + "Z";
          det += P(rab, teinte(ck, 0.07), cl, .8) + P("M" + pt(s2, [e0 - w + .6, y0 + 4.2]) + "Q" + pt(s2, [e0 - w / 2, y0 + 5.8]) + " " + pt(s2, [e0 - .6, y0 + 3.8]), null, cf, .45, DS) +
            P("M" + pt(s2, [e0 - .2, y0 + 5.6]) + "Q" + pt(s2, [e0 - w / 2, y0 + 8]) + " " + pt(s2, [e0 - w - .2, y0 + 6.2]), null, "#000", 1, ' opacity=".2"') + bouton(X(s2, e0 - w / 2), y0 + 3.4, "#3a4228", 1.1);
          /* genou articulé : découpe + deux pinces */
          det += P(travers(s2, 342, 1), null, cl, .7) + P(travers(s2, 343.4, 1), null, cf, .45, DS) + P("M" + pt(s2, [milieu(342) - 2.4, 342]) + "l" + (s2 * .6) + " 6M" + pt(s2, [milieu(342) + 2.4, 342]) + "l" + (s2 * -.6) + " 6", null, cl, .6, ' opacity=".7"');
          /* cheville resserrée par un cordon */
          for (var k = 0; k < 3; k++) { var y = 418 + k * 4.6; det += P("M" + pt(s2, [jx(y)[1] + 1, y]) + "Q" + pt(s2, [milieu(y), y - 2.4]) + " " + pt(s2, [jx(y)[0] - 1, y + .4]), null, cl, .7, ' opacity=".55"'); }
          det += P(travers(s2, 432, 0), null, cl, 1.2) + P(travers(s2, 433.4, 0), null, teinte(ck, -0.1), 2);
        });
        return "<defs>" + sg + "</defs>" + base(ck, cl) + clipB("cg", remplir("sg") + det + braguette(cl, cf)) + ceinture(teinte(ck, -0.04), cl, cf, [B.wa - 4, B.wa - 12]) + bouton(120, 219.2, "#3a4228", 2) +
          [-1, 1].map(function (s2) { var x = X(s2, jx(433)[0] - 2.4); return P("M" + x + " 433.4q" + (s2 * 1.4) + " 3 " + (s2 * .4) + " 6", null, "#2a2a24", .7) + '<rect x="' + (x - 1.2 + s2 * .4) + '" y="437.4" width="2.4" height="3" rx=".8" fill="#2a2a24"/>'; }).join("");
      }
      case "b-noir": { /* jean noir déchiré : sergé anthracite, délavage gris, accrocs aux genoux et à la cuisse */
        return denim({ c: "#2b2d33", lg: "#0f1014", fil: "#6a6d76", bt: "#c9ccd4", fade: .2,
          dessus: clipB("nr", [-1, 1].map(function (s2) { var xm = X(s2, milieu(346)); return accroc(xm, 345, 5.8, 4.4, s2, s2 > 0 ? 1 : 7) + accroc(X(s2, milieu(302) + .6 * s2), 302, 3, 1.7, s2, s2 > 0 ? 3 : 11) + (s2 < 0 ? accroc(X(s2, milieu(384)), 384, 2.2, 1.2, s2, 17) : ""); }).join("")) });
      }
      case "b-ecossais": { /* pantalon écossais : vrai tartan (bandes, filets, sergé), ceinture noire, chaîne argentée */
        var tar = texture("be", 24, 24, '<rect width="24" height="24" fill="#b8282e"/><rect x="8" width="8" height="24" fill="#1f3a2a" opacity=".55"/><rect y="8" width="24" height="8" fill="#1f3a2a" opacity=".55"/>' +
          '<path d="M3 0V24M0 3H24" stroke="#1b2340" stroke-width="1.6" opacity=".6"/><path d="M20 0V24M0 20H24" stroke="#ffd23f" stroke-width=".7"/><path d="M12 0V24M0 12H24" stroke="#fff" stroke-width=".45" opacity=".6"/>') +
          texture("bs", 1.6, 1.6, '<path d="M0 0L1.6 1.6" stroke="#000" stroke-width=".35" opacity=".18"/>');
        var det = "", ch = "";
        [-1, 1].forEach(function (s2) { det += pocheBiais(s2, "#4a0e12", "#2a0a0c") + P(cote(s2, 248, 430, 1.4), null, "#2a0a0c", .5, DS) + P(travers(s2, 432.6, 0), null, "#2a0a0c", 1.6, ' opacity=".6"') +
          P("M" + pt(s2, [milieu(262) + .6, 262]) + "L" + pt(s2, [milieu(430) + .3, 430]), null, "#fff", .9, ' opacity=".18"'); });
        var c0 = [X(-1, B.wa - 4), 223], c1 = [X(-1, B.wa + 2), 334], c2 = [X(-1, B.hi + 1.4), 252], nl = 0;
        for (var t = 0; t <= 1.0001; t += 1 / 22) { var x = (1 - t) * (1 - t) * c0[0] + 2 * (1 - t) * t * c1[0] + t * t * c2[0], y = (1 - t) * (1 - t) * c0[1] + 2 * (1 - t) * t * c1[1] + t * t * c2[1];
          var an = Math.atan2(2 * (1 - t) * (c1[1] - c0[1]) + 2 * t * (c2[1] - c1[1]), 2 * (1 - t) * (c1[0] - c0[0]) + 2 * t * (c2[0] - c1[0])) * 180 / Math.PI, fl = nl++ % 2;
          ch += E(x.toFixed(1), y.toFixed(1), 1.8, fl ? .5 : 1.05, "none", ' stroke="' + (fl ? "#9aa0ac" : "#e6e9ef") + '" stroke-width=".55" transform="rotate(' + an.toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')"'); }
        return "<defs>" + tar + "</defs>" + base("url(#" + u + "be)", "#5e1418") + clipB("ec", remplir("bs") + det + braguette("#4a0e12") + P("M118.2 225V249", null, "#9aa0ac", .8, ' stroke-dasharray=".6 .5"')) +
          ceinture("#18171c", "#000", "#3a3942", [B.wa - 4, B.wa - 12]) + bouton(120, 219.2, "#c9ccd4", 1.9) + ch +
          C(X(-1, B.hi + 1.4), 252, 1.5, "none", ' stroke="#d5d9e2" stroke-width=".8"') + C(X(-1, B.hi + 1.4), 252, 1.5, "none", ' stroke="#6a6e7a" stroke-width=".25"');
      }
      case "b-paillettes": { /* jupe à paillettes : écailles qui se chevauchent, reflets, ourlet festonné, ceinture satinée à nœud */
        var hk = B.hi + 9 + large;
        var pj = '<linearGradient id="' + u + 'bj" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#c58cff"/><stop offset=".55" stop-color="#8a45e6"/><stop offset="1" stop-color="#ff6fc8"/></linearGradient>' +
          texture("pq", 4, 3.4, '<circle cx="0" cy="0" r="1.95" fill="#fff" opacity=".18" stroke="#3a1680" stroke-width=".3"/><circle cx="4" cy="0" r="1.95" fill="#fff" opacity=".18" stroke="#3a1680" stroke-width=".3"/>' +
            '<circle cx="2" cy="1.7" r="1.95" fill="#000" opacity=".1" stroke="#3a1680" stroke-width=".3"/><circle cx="0" cy="3.4" r="1.95" fill="#fff" opacity=".18" stroke="#3a1680" stroke-width=".3"/><circle cx="4" cy="3.4" r="1.95" fill="#fff" opacity=".18" stroke="#3a1680" stroke-width=".3"/>' +
            '<circle cx="1.4" cy="2.6" r=".45" fill="#fff" opacity=".7"/><circle cx="3.4" cy=".9" r=".35" fill="#fff" opacity=".5"/>');
        var fest = "M" + pt(-1, [hk + 1.4, fin - 2]);
        for (var q = 0; q < 16; q++) { var xa = X(-1, hk + 1.4) + q * (2 * (hk + 1.4) / 16), xb = xa + 2 * (hk + 1.4) / 16, yy = fin - 2 + 6 * Math.sin(Math.PI * (q + .5) / 16); fest += "Q" + ((xa + xb) / 2).toFixed(1) + " " + (yy + 4).toFixed(1) + " " + xb.toFixed(1) + " " + (fin - 2 + 6 * Math.sin(Math.PI * (q + 1) / 16)).toFixed(1); }
        for (var k = 0; k < 26; k++) { var px = 120 + ((k * 37) % 60 - 30) * ((B.hi + 6) / 30), py = 230 + (k * 23) % 84; s += scint(+px.toFixed(1), py, k % 3 ? 1.6 : 2.4, "#fff", ' class="av-scint" style="animation-delay:' + ((k % 7) * .27).toFixed(2) + 's"'); }
        return "<defs>" + pj + "</defs>" + base("url(#" + u + "bj)", "#3a1680") + clipB("pa", remplir("pq") + '<rect class="av-reflet" x="0" y="210" width="18" height="140" fill="#fff" opacity=".35" transform="skewX(-20)"/>') +
          P(fest, null, "#ffd6f2", 1.1, ' opacity=".8"') + s + ceinture("#f2e6ff", "#6a2fd0", null, []) + P("M" + X(-1, B.wa + 1.3) + " 216Q120 218.6 " + X(1, B.wa + 1.3) + " 216", null, "#fff", .9, ' opacity=".7"') +
          P("M" + X(1, B.wa - 6) + " 219C" + X(1, B.wa - 10) + " 214 " + X(1, B.wa - 12.6) + " 218 " + X(1, B.wa - 11) + " 221.6C" + X(1, B.wa - 9.6) + " 223.6 " + X(1, B.wa - 7.4) + " 221 " + X(1, B.wa - 6) + " 219Z", "#e8d4ff", "#6a2fd0", .5) +
          P("M" + X(1, B.wa - 6) + " 219C" + X(1, B.wa - 2) + " 214 " + X(1, B.wa + .6) + " 218 " + X(1, B.wa - 1) + " 221.6C" + X(1, B.wa - 2.4) + " 223.6 " + X(1, B.wa - 4.6) + " 221 " + X(1, B.wa - 6) + " 219Z", "#e8d4ff", "#6a2fd0", .5) +
          C(X(1, B.wa - 6), 219.2, 1.3, "#c58cff", ' stroke="#6a2fd0" stroke-width=".4"') + P("M" + X(1, B.wa - 6.6) + " 220L" + X(1, B.wa - 8.6) + " 228M" + X(1, B.wa - 5.4) + " 220L" + X(1, B.wa - 3.4) + " 227", null, "#e8d4ff", 1.2, ' stroke-linecap="round"');
      }
      case "b-spatial": { /* pantalon spatial : tissu matelassé, genouillères, ceinture utilitaire, écusson π, raccords et anneaux de cheville */
        var sp = "#eef1f6", spl = "#7d8496", det = "";
        [-1, 1].forEach(function (s2) {
          for (var y = 262; y < 420; y += 24) if (y < 326 || y > 362) det += P(travers(s2, y, 0), null, "#c3c9d6", .7) + P(travers(s2, y + .9, 0), null, "#fff", .7) + P(travers(s2, y - 4, 0), null, "#000", 4, ' opacity=".035"');
          det += P("M" + pt(s2, [milieu(262) + 2, 262]) + "L" + pt(s2, [milieu(420) + 1, 420]), null, "#c3c9d6", .6, DS);
          var xm = X(s2, milieu(346));
          det += '<rect x="' + (xm - 8.6) + '" y="334" width="17.2" height="22" rx="6" fill="#3b7be0" stroke="#1f2a44" stroke-width=".9"/>' + P("M" + (xm - 6.6) + " 340H" + (xm + 6.6) + "M" + (xm - 7) + " 345H" + (xm + 7) + "M" + (xm - 6.6) + " 350H" + (xm + 6.6), null, "#1f4fa8", 1.2) +
            P("M" + (xm - 6) + " 336.4Q" + xm + " 335 " + (xm + 6) + " 336.4", null, "#9cc4ff", .8) + C(xm - 7.4, 337, .6, "#c9ccd4") + C(xm + 7.4, 337, .6, "#c9ccd4");
          det += P(cote(s2, 228, 430, 1.4), null, "#ff8a2a", 1.6) + P(cote(s2, 228, 430, 1.4), null, "#ffc08a", .5, ' stroke-dasharray="1 1"');
          det += P(travers(s2, 424, 0), null, "#9aa3b8", 5) + P(travers(s2, 422.2, 0), null, "#e6ebf3", 1) + P(travers(s2, 426.2, 0), null, "#5a6274", .6);
        });
        var ec = X(-1, 15);
        det += '<rect x="' + (ec - 6.6) + '" y="270" width="13.2" height="14" rx="1.6" fill="#d5dbe6" stroke="#7d8496" stroke-width=".6"/>' + P("M" + (ec - 5.6) + " 271H" + (ec + 5.6), null, "#9aa3b8", 1.4) +
          '<rect x="' + (ec - 4.6) + '" y="274" width="9.2" height="7.6" rx="1" fill="#1f3a8a"/>' + P("M" + (ec - 3) + " 275.8H" + (ec + 3) + "M" + (ec - 1.6) + " 275.8V280.2M" + (ec + 1.4) + " 275.8V279.6Q" + (ec + 1.5) + " 280.3 " + (ec + 2.6) + " 280", null, "#fff", .8, ' stroke-linecap="round"');
        var cx = X(1, B.wa - 1);
        return base(sp, spl) + clipB("sp", det) +
          P("M" + X(-1, B.wa + 1.6) + " 214Q120 216.6 " + X(1, B.wa + 1.6) + " 214L" + X(1, B.wa + 2) + " 225Q120 227.6 " + X(-1, B.wa + 2) + " 225Z", "#8a93a6", "#4a5266", .9) + P("M" + X(-1, B.wa + 1.4) + " 216Q120 218.6 " + X(1, B.wa + 1.4) + " 216", null, "#c9d0dc", .8) +
          '<rect x="114.6" y="215.4" width="10.8" height="8.6" rx="1.6" fill="#d5dbe6" stroke="#4a5266" stroke-width=".7"/><rect x="117" y="217.6" width="6" height="4.2" rx=".8" fill="#ff8a2a"/>' + C(118.4, 219.7, .6, "#fff") +
          [-1, 1].map(function (s2) { var x = X(s2, B.wa - 8); return '<rect x="' + (x - 3) + '" y="223" width="6" height="7" rx="1" fill="#6a7386" stroke="#4a5266" stroke-width=".5"/>' + P("M" + (x - 2.4) + " 225H" + (x + 2.4), null, "#9aa3b8", .7); }).join("") +
          '<rect x="' + (cx - 3.4) + '" y="234" width="6.8" height="6" rx="1.6" fill="#c9ccd4" stroke="#4a5266" stroke-width=".6"/>' + C(cx, 237, 1.6, "#3b7be0", ' stroke="#1f2a44" stroke-width=".4"') + P("M" + cx + " 240Q" + (cx + 4) + " 250 " + (cx + 1.6) + " 260", null, "#9aa3b8", 1.6, ' stroke-linecap="round" stroke-dasharray="1.4 .6"');
      }
      case "b-or": { /* pantalon d'or : lamé doré, brocart en arabesques, galon de côté serti de rubis, boucle-joyau */
        var go = '<linearGradient id="' + u + 'bo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffcf3a"/><stop offset="1" stop-color="#c88200"/></linearGradient>' +
          texture("br", 12, 12, '<path d="M6 1C8.6 3 8.6 5 6 6C3.4 5 3.4 3 6 1ZM6 11C3.4 9 3.4 7 6 6C8.6 7 8.6 9 6 11ZM0 6C1.4 4.4 2.6 4.4 3.4 6C2.6 7.6 1.4 7.6 0 6ZM12 6C10.6 4.4 9.4 4.4 8.6 6C9.4 7.6 10.6 7.6 12 6Z" fill="none" stroke="#a86a00" stroke-width=".45" opacity=".55"/><circle cx="6" cy="6" r=".7" fill="#fff6c8" opacity=".9"/><circle cx="0" cy="0" r=".5" fill="#a86a00" opacity=".5"/><circle cx="12" cy="12" r=".5" fill="#a86a00" opacity=".5"/>');
        var det = "";
        [-1, 1].forEach(function (s2) {
          var g = cote(s2, 228, 430, 2.6); det += P(g, null, "#7a4a00", 4.6) + P(g, null, "#ffe680", 3.6) + P(g, null, "#c88a00", .5, ' stroke-dasharray="1.2 1"');
          for (var y = 240; y < 428; y += 16) { var x = X(s2, jx(y)[0] - 2.6); det += P("M" + x + " " + (y - 1.6) + "l1.3 1.6l-1.3 1.6l-1.3 -1.6z", "#e0203a", "#7a0010", .35) + C(x - .4, y - .5, .35, "#fff", ' opacity=".9"'); }
          det += P(travers(s2, 431, 0), null, "#7a4a00", 1.2) + P(travers(s2, 429.6, 0), null, "#fff3b0", .6);
        });
        return "<defs>" + go + "</defs>" + base("url(#" + u + "bo)", "#8a5a00") + clipB("or", remplir("br") + det + braguette("#8a5a00", "#a86a00") + '<rect class="av-reflet" x="0" y="210" width="24" height="240" fill="#fff" opacity=".5" transform="skewX(-20)"/>') +
          ceinture("#ffdf6a", "#8a5a00", "#a86a00", []) + P("M113.6 215.4H126.4L125.6 223.6H114.4Z", "#fff3b0", "#8a5a00", .7) + P("M120 216.4l2.4 3l-2.4 3l-2.4 -3z", "#36b8e8", "#0a5a88", .5) + C(119.2, 218.6, .5, "#fff") +
          scint(X(-1, 18), 300, 2.6, "#fff", ' class="av-scint"') + scint(X(1, 17), 380, 2.4, "#fff", ' class="av-scint" style="animation-delay:.7s"') + scint(125.8, 216, 2, "#fff", ' class="av-scint" style="animation-delay:1.2s"');
      }
      case "b-baggy": { /* jean baggy délavé : coupe ample, gros délavage, ourlet qui s'empile sur la chaussure */
        return denim({ c: "#8fb0d8", lg: "#4a6c98", fil: "#e2a64a", bt: "#b9bfca", fade: .38,
          plus: [-1, 1].map(function (s2) { var r = ""; for (var k = 0; k < 4; k++) { var y = 408 + k * 8; r += P("M" + pt(s2, [jx(y)[1] - 1, y + 2]) + "Q" + pt(s2, [milieu(y), y - 3.4]) + " " + pt(s2, [jx(y)[0] + 1, y + 2.6]), null, "#4a6c98", .9, ' opacity=".55"') + P("M" + pt(s2, [jx(y)[1] - .6, y + 3.4]) + "Q" + pt(s2, [milieu(y), y - 1.8]) + " " + pt(s2, [jx(y)[0] + .6, y + 4]), null, "#fff", .7, ' opacity=".35"'); }
            return r + P("M" + pt(s2, [milieu(300) + 2, 262]) + "Q" + pt(s2, [milieu(340) + 3, 340]) + " " + pt(s2, [milieu(400) + 2, 400]), null, "#fff", 1.4, ' opacity=".18"'); }).join("") });
      }
      case "b-midi": { /* jupe midi en jean : boutonnage devant, poches plaquées, dernière boutonnière ouverte, sergé */
        var mc = "#6f93c4", ml = "#3f6aa0", fil = "#e2a64a", hk = B.hi + 9 + large, det = "";
        [-1, 1].forEach(function (s2) {
          var pq = "M" + pt(s2, [7, 248]) + "H" + X(s2, 19) + "L" + X(s2, 19.6) + " 266Q" + X(s2, 13.4) + " 270 " + X(s2, 7.6) + " 266Z";
          det += P(pq, teinte(mc, .03), ml, .7) + P("M" + pt(s2, [8, 249.6]) + "H" + X(s2, 18) + "M" + pt(s2, [8.6, 251]) + "H" + X(s2, 18), null, fil, .5, DS) + P("M" + pt(s2, [8.6, 252]) + "L" + pt(s2, [9, 265]) + "Q" + pt(s2, [13.4, 268.2]) + " " + pt(s2, [18.4, 265]) + "L" + pt(s2, [18, 252]), null, fil, .5, DS) +
            P("M" + pt(s2, [B.wa - 4.2, 223.4]) + "Q" + pt(s2, [B.wa - 3.4, 236]) + " " + pt(s2, [jx(240)[0] - .4, 240]), null, ml, .9) + P(cote(s2, 244, fin - 6, 1.6), null, fil, .5, DS);
          det += P("M" + pt(s2, [hk - 1, fin - 3.6]) + "Q" + pt(s2, [hk / 2, fin + 1.6]) + " " + pt(s2, [2.4, fin + 2.6]), null, fil, .5, DS);
        });
        det += P("M117 224V" + (fin - 12) + "M123 224V" + (fin - 12), null, fil, .5, DS) + P("M120 224V" + (fin - 12), null, ml, .5, ' opacity=".6"');
        det += P("M120 " + (fin - 12) + "L116.6 " + (fin + 8) + "L123.4 " + (fin + 8) + "Z", "#1e3a66") + P("M120 " + (fin - 12) + "L116.6 " + (fin + 8), null, ml, .8) + P("M120 " + (fin - 12) + "L123.4 " + (fin + 8), null, teinte(mc, .2), .8);
        var bt = ""; for (var y = 234; y < fin - 14; y += 23) bt += bouton(120, y, "#c98a3a", 1.5);
        MATIERE = { m: "jean", o: { fade: .4 } };
        return base(mc, ml) + clipB("md", det + bt) + ceinture(teinte(mc, -0.03), ml, fil, [B.wa - 4, B.wa - 12]) + bouton(120, 219.2, "#c98a3a");
      }
      case "b-parachute": { /* pantalon parachute : nylon brillant froissé, poches zippées, réflecteurs, cordons de cheville à stoppeurs */
        var pc = "#2e3340", pcl = "#0f1116", det = "";
        [-1, 1].forEach(function (s2) {
          for (var k = 0; k < 8; k++) { var y = 266 + k * 21 + rnd(k * 5 + s2) * 8, h = jx(y), sl = (k % 2 ? 1 : -1) * (3 + rnd(k + s2 * 3) * 3), a = h[1] + 1 + rnd(k * 2) * 3, b = h[0] - 1 - rnd(k * 3 + 1) * 4, mid = a + (b - a) * (.35 + rnd(k * 7) * .3);
            det += P("M" + pt(s2, [a, y + sl * .5]) + "Q" + pt(s2, [mid, y - 3.4]) + " " + pt(s2, [b, y - sl * .5]), null, "#000", 1.2, ' opacity=".42" stroke-linecap="round"') + P("M" + pt(s2, [a + .6, y + sl * .5 + 1.4]) + "Q" + pt(s2, [mid, y - 1.6]) + " " + pt(s2, [b - .6, y - sl * .5 + 1.4]), null, "#b4bccb", .8, ' opacity=".4" stroke-linecap="round"');
            if (k % 3 === 1) det += P("M" + pt(s2, [mid, y - 2]) + "l" + (s2 * (rnd(k) * 3 - 1.5)).toFixed(1) + " -5", null, "#000", .7, ' opacity=".35"'); }
          var y0 = 290, e = jx(y0)[0] - 1.6, w = 10.4;
          det += P("M" + pt(s2, [e, y0]) + "L" + pt(s2, [e - w, y0 + 2]) + "L" + pt(s2, [e - w + .8, y0 + 24]) + "L" + pt(s2, [jx(y0 + 24)[0] - 1.2, y0 + 23]) + "Z", "#353b4a", pcl, .7) +
            P("M" + pt(s2, [e - 1, y0 + 4]) + "L" + pt(s2, [e - w + 1, y0 + 5.6]), null, "#000", 1.4) + P("M" + pt(s2, [e - 1, y0 + 4]) + "L" + pt(s2, [e - w + 1, y0 + 5.6]), null, "#7a8292", .5, ' stroke-dasharray=".5 .5"') +
            '<rect x="' + (X(s2, e - 1.6) - .9) + '" y="' + (y0 + 3.4) + '" width="1.8" height="3.4" rx=".5" fill="#c9ccd4"/>' + P("M" + pt(s2, [e - 2, y0 + 16]) + "L" + pt(s2, [e - w + 1.6, y0 + 17]), null, "#d5f0ff", 1.6, ' opacity=".7"');
          det += P(cote(s2, 228, 438, 4.6), null, "#3e4454", 3.2, ' opacity=".55"') + P(cote(s2, 228, 438, 5.8), null, "#9aa3b8", .6, ' opacity=".4"');
        });
        return base(pc, pcl) + clipB("pr", det + braguette(pcl, "#5a6070")) + ceinture("#383e4c", pcl, "#5a6070", []) + C(116.6, 220.6, .7, "#000") + C(123.4, 220.6, .7, "#000") + P("M116.6 220.6Q115 228 116.4 234M123.4 220.6Q125 227 123.6 233", null, "#e6ebf3", .9) +
          [-1, 1].map(function (s2) { var h = jx(436), x = X(s2, milieu(436)); return P(travers(s2, 440, -.4), null, "#5a6070", 2.4) + P("M" + (x - s2 * 2) + " 441Q" + (x + s2 * 1) + " 447 " + (x + s2 * 3.4) + " 450", null, "#e6ebf3", .8) + '<rect x="' + (x + s2 * 3.4 - 1.6) + '" y="449" width="3.2" height="4.2" rx="1.2" fill="#ff6a2a" stroke="#a83a10" stroke-width=".4"/>' + P("M" + (x + s2 * 3.4 - .8) + " 450.4h1.6M" + (x + s2 * 3.4 - .8) + " 451.8h1.6", null, "#a83a10", .4); }).join("");
      }
      default: /* jean bleu brut */
        return denim({ c: "#3e6aa8", lg: "#1f3a66", fil: "#e2a64a", bt: "#c98a3a" });
    }
  }

  /* ---------------- chaussures (dessinées pour le pied droit, en miroir à gauche) ---------------- */
  var SH_HAUTES = { "s-chelsea": 1, "s-cavalieres": 1, "s-toile": 1, "s-bottines": 1, "s-pluie": 1, "s-montantes": 1, "s-chevalier": 1 };
  function chaussure(id, u, peau) {
    function lgn(c) { return c.charAt(0) === "#" ? teinte(c, -0.45) : "#3a4256"; }
    /* ================= LOT 2 : kit des anciennes chaussures (vue de face, pied droit) ================= */
    var PQ = ' stroke-dasharray="1 .8"';
    var TIGE = "M-11 452L-10 437Q-9 429 0 429Q9 429 10 437L12 452Z";
    function semelle(c, l, bande, crampon) {
      return P("M-12 450H13Q14.5 455.6 12.2 458.4H-11.2Q-13.6 455.6 -12 450Z", c, l, .9) + P("M-11.6 451.2H12.8", null, "#fff", .6, ' opacity=".6"') +
        (bande ? P("M-12.4 453.4H13.6", null, bande, 1) : P("M-12.4 453.4H13.6", null, l, .45, ' opacity=".6"')) +
        P("M-12 457H13.2", null, crampon || teinte(c.charAt(0) === "#" ? c : "#999999", -0.25), 1.1) + P("M-8 458.2V457.2M-3 458.2V457.2M2 458.2V457.2M7 458.2V457.2", null, teinte(c.charAt(0) === "#" ? c : "#999999", -0.45), .4, ' opacity=".7"');
    }
    /* lacets croisés entre œillets, en partant du bas ; ys : hauteurs des rangs */
    function lacage(ys, lac, oeil, ex) {
      var l = "", oe = "", w = ex || 5;
      ys.forEach(function (y, i) { oe += C(-w, y, .8, oeil, ' stroke="' + teinte(oeil, -0.4) + '" stroke-width=".3"') + C(w, y, .8, oeil, ' stroke="' + teinte(oeil, -0.4) + '" stroke-width=".3"') + C(-w, y, .3, "#000", ' opacity=".5"') + C(w, y, .3, "#000", ' opacity=".5"');
        if (i < ys.length - 1) l += "M" + (-w) + " " + y + "L" + w + " " + ys[i + 1] + "M" + w + " " + y + "L" + (-w) + " " + ys[i + 1]; });
      var y0 = ys[0];
      return oe + P(l, null, teinte(lac, -0.35), 1.6, ' stroke-linecap="round"') + P(l, null, lac, 1.05, ' stroke-linecap="round"') + P("M" + (-w) + " " + y0 + "H" + w, null, teinte(lac, -0.35), 1.6, ' stroke-linecap="round"') + P("M" + (-w) + " " + y0 + "H" + w, null, lac, 1.05, ' stroke-linecap="round"') +
        P("M-.8 " + y0 + "C-2.6 " + (y0 - 2.4) + " -4.4 " + (y0 - .8) + " -1.6 " + (y0 + .3) + "M.8 " + y0 + "C2.6 " + (y0 - 2.4) + " 4.4 " + (y0 - .8) + " 1.6 " + (y0 + .3), null, teinte(lac, -0.35), 1.3, ' stroke-linecap="round"') +
        P("M-.8 " + y0 + "C-2.6 " + (y0 - 2.4) + " -4.4 " + (y0 - .8) + " -1.6 " + (y0 + .3) + "M.8 " + y0 + "C2.6 " + (y0 - 2.4) + " 4.4 " + (y0 - .8) + " 1.6 " + (y0 + .3), null, lac, .8, ' stroke-linecap="round"') +
        P("M-.6 " + (y0 + .4) + "Q-1.8 " + (y0 + 2.6) + " -2.6 " + (y0 + 4.4) + "M.6 " + (y0 + .4) + "Q1.6 " + (y0 + 2.4) + " 2.2 " + (y0 + 4.6), null, lac, .7, ' stroke-linecap="round"') + C(0, y0 + .1, .7, lac, ' stroke="' + teinte(lac, -0.35) + '" stroke-width=".3"');
    }
    /* basket basse complète : tige, col rembourré, bout surpiqué, languette, laçage, semelle */
    function basket2(o) {
      var lg = o.lg || lgn(o.c), r = P(TIGE, o.c, lg, 1.1) + (o.motif || "");
      r += P("M-4.4 446V431.4Q-4.4 427.8 0 427.8Q4.4 427.8 4.4 431.4V445Z", o.lang || teinte(o.c, .05), lg, .6) + P("M-3.2 430.6Q0 429 3.2 430.6", null, "#fff", .6, ' opacity=".5"') + (o.etiq ? '<rect x="-1.6" y="428.8" width="3.2" height="2.2" rx=".4" fill="' + o.etiq + '"/>' : "");
      r += P("M-11.2 452L-10.8 446.4Q0 440.6 11 446.4L12 452Z", o.bout || teinte(o.c, -0.03), lg, .7) + P("M-10.2 447.8Q0 442.4 10.6 447.8", null, o.fil || teinte(o.c, -0.3), .45, PQ);
      if (o.perf) for (var k = -3; k <= 3; k++) r += C(k * 2.3, 449 - Math.abs(k) * .3, .32, teinte(o.c, -0.4)) + (k < 3 ? C(k * 2.3 + 1.15, 450.4 - Math.abs(k + .5) * .3, .3, teinte(o.c, -0.4)) : "");
      if (o.acc) { var ac = "M-9.6 448.6Q-10.2 443 -8.8 438.6M10.2 448.6Q10.8 443 9.4 438.6"; r += P(ac, null, teinte(o.acc, -0.3), 2.1, ' stroke-linecap="round"') + P(ac, null, o.acc, 1.3, ' stroke-linecap="round"'); }
      r += P("M-8.8 431.8Q0 427.6 8.8 431.8Q0 430.2 -8.8 431.8Z", o.dbl || teinte(o.c, -0.3), lg, .5);

      r += lacage([432.4, 436.6, 440.8], o.lacet || "#fbfbf8", o.oeil || teinte(o.c, -0.35));
      r += P(TIGE, "url(#" + u + "S)") + P("M7 436.4Q8.8 441 9 446.6", null, "#fff", 1, ' opacity=".45" stroke-linecap="round"') + (o.dessus || "");
      return r + (o.sem === null ? "" : semelle(o.sem || "#fdfdfb", o.semL || "#8a8f9c", o.bande, o.cr));
    }
    /* tige montante (bottines, baskets montantes) : h = haut de la tige */
    function tigeHaute(h) { return "M-10.5 452L-10 " + h + "Q-10 " + (h - 4) + " -6 " + (h - 4) + "H6Q10 " + (h - 4) + " 10 " + h + "L12 452Z"; }
    switch (id) {
      /* ================= MODE (lot mode) ================= */
      case "s-mocassins": { /* mocassins en cuir : plateau surpiqué, patte à fente, semelle fine */
        var cq = ton(id), mc = cq[0], ml = cq[1];
        return P("M-11 452L-10.6 442Q-9.4 433.6 0 433.2Q9.4 433.6 10.6 442L12 452Z", mc, ml, 1.1) + matBotte("M-11 452L-10.6 442Q-9.4 433.6 0 433.2Q9.4 433.6 10.6 442L12 452Z", mc, 432) +
          P("M-6.4 446Q-6.6 437.6 0 437Q6.6 437.6 6.4 446", null, ml, .9) + P("M-5.4 445Q-5.6 438.6 0 438.2Q5.6 438.6 5.4 445", null, cq[2], .5, ' stroke-dasharray="1 .8"') +
          P("M-7.4 442.6H7.4V446H-7.4Z", teinte(mc, -0.08), ml, .7) + P("M-2.6 443.6Q0 442.4 2.6 443.6Q0 445 -2.6 443.6Z", cq[3]) +
          P("M-4 435.6Q0 434.4 4 435.6", null, "#fff", 1, ' opacity=".45" stroke-linecap="round"') + P("M-12.4 451H13.4Q14.2 454.6 12.4 456H-11Q-13 454.6 -12.4 451Z", cq[3], "#000", .8);
      }
      case "s-chelsea": { /* chelsea boots : cuir noir, élastique sur le côté, tirette, talon empilé */
        var cq = ton(id), bc = cq[0], bl = cq[1];
        return P("M-10.5 452L-10 420Q-10 415.6 -6 415.6H6Q10 415.6 10 420L12 452Z", bc, bl, 1.1) + matBotte("M-10.5 452L-10 420Q-10 415.6 -6 415.6H6Q10 415.6 10 420L12 452Z", bc, 415) +
          P("M-10 419L-5.6 431L-10.2 441Z", cq[2], bl, .6) + P("M-9.4 422L-8.4 437M-8.6 424L-7.2 434", null, cq[3], .5) +
          P("M-2 415.8Q0 409.6 2 415.8", null, cq[4], 1.6, ' stroke-linecap="round"') + P("M-6 418H6", null, cq[5], .6, ' stroke-dasharray="1 .8"') +
          
          P("M-12 450H13Q14.4 454.6 12.4 457H-11Q-13.4 454.6 -12 450Z", cq[6], cq[7], .9) + P("M-11.6 453.6H13.6", null, cq[8], .6);
      }
      case "s-ballerines": { /* ballerines roses : passepoil, petit nœud, cou-de-pied visible */
        var cq = ton(id), bp = cq[0], bpl = cq[1];
        return P("M-9 452Q-11 440 -6 431Q0 427 6 431Q11 440 10 452Z", peau, teinte(peau, -0.42), 1) +
          P("M-11 452Q-12.4 444 -8.4 440Q0 444.6 8.4 440Q12.4 444 12 452Z", bp, bpl, 1) + P("M-11 452Q-12.4 444 -8.4 440Q0 444.6 8.4 440Q12.4 444 12 452Z", "url(#" + u + "S)") +
          P("M-8.4 440.6Q0 445.2 8.4 440.6", null, "#fff", .7, ' opacity=".6"') + P("M0 443.6C-3 441 -5.4 442 -4.6 444C-4 446 -1.6 445.4 0 444ZM0 443.6C3 441 5.4 442 4.6 444C4 446 1.6 445.4 0 444Z", cq[2], bpl, .5) + C(0, 443.8, 1, cq[3]) +
          P("M5 446Q8 446 9.4 449", null, "#fff", 1, ' opacity=".45" stroke-linecap="round"') + P("M-12 451.4H12.6Q13.4 454 12 455.4H-11Q-12.8 454 -12 451.4Z", "#c9b4a0", "#7a6a5a", .6);
      }
      case "s-maryjane": { /* babies vernies noires sur socquettes blanches à volant */
        var cq = ton(id); return P("M-9 452Q-11 438 -6.4 430.4Q0 427 6.4 430.4Q11 438 10 452Z", "#fbfbf8", "#a9b0bf", .9) + P("M-7 433H7M-7.4 436H7.4", null, "#d9dce4", .7) + P("M-7.4 431Q-5.6 428.6 -3.6 431Q-1.8 428.6 0 431Q1.8 428.6 3.6 431Q5.6 428.6 7.4 431", null, "#fff", 1.2) +
          P("M-11 452Q-12.4 443 -7.4 439.6Q0 443.4 7.4 439.6Q12.4 443 12 452Z", cq[0], cq[1], 1) +
          P("M-8.6 438.6Q0 441.4 8.6 438.6L8.4 441.4Q0 444 -8.4 441.4Z", cq[0], cq[1], .7) + '<rect x="6.2" y="438.4" width="3.4" height="3.2" rx=".6" fill="none" stroke="' + cq[3] + '" stroke-width=".8"/>' +
          P("M-6 446Q-2 443.6 4 445", null, "#fff", 1.4, ' opacity=".55" stroke-linecap="round"') + P("M7 448L8.6 450", null, "#fff", .9, ' opacity=".5" stroke-linecap="round"') +
          P("M-12 451.4H12.6Q13.4 454 12 455.6H-11Q-12.8 454 -12 451.4Z", cq[2], cq[1], .6);
      }
      case "s-cavalieres": { /* bottes cavalières : tige haute, revers à la pointure, sangle à boucle */
        var cq = ton(id), cv = cq[0], cvl = cq[1];
        var tige = "M-9.6 452L-9.4 375Q0 371 9.4 375L10.4 438L12 452Z";
        return P(tige, cv, cvl, 1.1) + matBotte(tige, cv, 371) + P("M-9.4 375Q0 371 9.4 375L9.4 380Q0 376 -9.4 380Z", teinte(cv, 0.08), cvl, .7) + P("M-9 381Q0 377 9 381", null, cq[2], .5, ' stroke-dasharray="1 .8"') +
          
          P("M-9.6 429H10.2V433.4H-9.6Z", cq[3], cvl, .6) + '<rect x="3" y="428.4" width="4" height="5.6" rx=".8" fill="none" stroke="#d4b46a" stroke-width="1"/>' + P("M5 429V433.4", null, "#d4b46a", .8) +
          P("M-4 444Q0 441.6 6 444", null, "#fff", 1.4, ' opacity=".35" stroke-linecap="round"') + P("M-12 450H13Q14.4 455 12.4 457.4H-11Q-13.4 455 -12 450Z", cq[4], "#000", .9);
      }
      /* ================= LÉGENDAIRE (lot mode) ================= */
      case "s-etoile": { /* baskets d'étoile filante : dégradé cosmique, étoile sur le côté, semelle lumineuse, traînée */
        var sg = '<linearGradient id="' + u + 'se" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a1a9a"/><stop offset=".6" stop-color="#8e3ad6"/><stop offset="1" stop-color="#ff5ec8"/></linearGradient>';
        return "<defs>" + sg + "</defs>" + P("M-11 450L-10 436Q-9 428 0 428Q9 428 10 436L12 450Z", "url(#" + u + "se)", "#1a0a4a", 1.1) + P("M-11 450L-10 436Q-9 428 0 428Q9 428 10 436L12 450Z", "url(#" + u + "S)") +
          P("M-5 432.6h10M-5.6 436.4h11.2M-6 440.2h12", null, "#e6ebf3", 1.1, ' stroke-linecap="round"') + etoile(6.6, 443, 3.4, "#ffe14a", ' stroke="#a87a00" stroke-width=".5"') +
          C(-6, 444, .7, "#fff") + C(-3, 446, .5, "#fff") + C(2, 432, .5, "#fff", ' opacity=".8"') +
          P("M-12.6 449H13.6Q15 454 12.6 456.6H-11.4Q-14 454 -12.6 449Z", "#bffaff", "#36e2ff", .9) + P("M-12.4 452.6H14", null, "#36e2ff", 2.4, ' opacity=".5" class="av-pulse"') +
          scint(15, 440, 2.4, "#fff6b0", ' class="av-scint"') + scint(17, 448, 1.8, "#ffd1f0", ' class="av-scint" style="animation-delay:.6s"');
      }
      /* ================= LOT 2 : anciennes chaussures, redessinées ================= */
      case "s-sabots": { /* sabots en mousse : trous d'aération en relief, bride arrière, breloques étoile, cœur et π, semelle crantée */
        var sb = "#c9b6f2", sbl = "#6a4fb0", cl = "M-12 452Q-13.6 438 -5.4 432.2Q6.4 428 11.4 437Q14.4 446 13.2 452Z", tr = "";
        [[-7, 438.6], [-2.4, 435.4], [2.6, 435.4], [7, 438.6], [-9.4, 444], [-4.8, 441.2], [0, 440.2], [4.8, 441.2], [9.4, 444], [-6.6, 447.4], [-2, 446], [2.6, 446], [7.2, 447.4]].forEach(function (q) {
          tr += C(q[0], q[1] + .35, 1.1, "#fff", ' opacity=".5"') + C(q[0], q[1], 1, "#8a6ad0") + C(q[0] + .2, q[1] + .25, .62, "#5a3ca8"); });
        return P("M12.6 437.4L11.4 431.4", null, sbl, 2.6, ' stroke-linecap="round"') + P("M12.6 437.4L11.4 431.4", null, "#b39ce8", 1.6, ' stroke-linecap="round"') +
          P(cl, sb, sbl, 1.1) + P(cl, "url(#" + u + "S)") + tr + C(12.4, 438.2, 1.3, "#b39ce8", ' stroke="' + sbl + '" stroke-width=".5"') + C(12.4, 438.2, .45, sbl) + P("M-8 434.4Q-2 430.6 6 432.6", null, "#fff", 1.6, ' opacity=".45" stroke-linecap="round"') +
          etoile(-5.6, 444.2, 2.8, "#ffd23f", ' stroke="#a87a00" stroke-width=".45"') + C(-6.2, 443.4, .5, "#fff", ' opacity=".8"') +
          P("M3.4 445.6C1.4 443.2 3 441.4 4.4 443C5.8 441.4 7.4 443.2 5.4 445.6L4.4 446.8Z", "#ff6fa5", "#c43c76", .45) + C(3.6, 443.6, .45, "#fff", ' opacity=".8"') +
          C(-.2, 448.4, 2, "#3b7be0", ' stroke="#1f4fa8" stroke-width=".45"') + P("M-1.4 447.6H1M-.8 447.6V449.4M.4 447.6V449.2Q.5 449.6 1 449.5", null, "#fff", .5, ' stroke-linecap="round"') +
          P("M-12.8 450.4H13.8Q14.8 455 12.8 457.6H-11.4Q-14 455 -12.8 450.4Z", "#b39ce8", sbl, 1) + P("M-12.6 454.2H14.2", null, "#9a82d8", 1.1) + P("M-9 457.4V455.6M-5 457.4V455.6M-1 457.4V455.6M3 457.4V455.6M7 457.4V455.6M11 457.4V455.6", null, sbl, .5);
      }
      case "s-chunky": /* baskets chunky : empiècements superposés (cuir, daim, mesh), semelle épaisse ondulée bicolore */
        return basket2({ c: "#eceae4", lg: "#8a8f9c", bout: "#dcd8cf", lacet: "#fbfbf8", oeil: "#9aa3b8", dbl: "#2f4a7a", etiq: "#2f4a7a", sem: null,
          motif: P("M-11 449Q-9.6 440 -3 437.8L-2 442Q-7 444 -8.4 450Z", "#c8b9a0", "#8a7a5a", .6) + P("M12 449Q10.8 440 3.4 437.8L2.4 442Q7.6 444 9 450Z", "#c8b9a0", "#8a7a5a", .6) +
            P("M-10.6 445.6Q-8 441.4 -4.4 440.6M11 445.6Q8.6 441.4 5 440.6", null, "#2f4a7a", 1.1) + P("M-10 439Q-7 434 -4 433.6", null, "#c8b9a0", 1.4, ' opacity=".8"'),
          dessus: P("M-13 447H14Q15.8 451.4 14.6 454.6H-12.6Q-14.8 451.4 -13 447Z", "#fdfdfb", "#8a8f9c", .9) + P("M-13.2 450.6Q-9 448.6 -5 450.6Q-1 452.6 3 450.6Q7 448.6 11 450.6Q13 451.6 14.8 450.8", null, "#c8b9a0", 1.6) +
            P("M-12.6 454.6H14.6Q15.2 458.6 13.2 460.4H-11Q-13.2 458.6 -12.6 454.6Z", "#9aa3b8", "#6a7080", .8) + P("M-9 460V458.2M-5 460V458.2M-1 460V458.2M3 460V458.2M7 460V458.2M11 460V458.2", null, "#6a7080", .5) });
      case "s-claquettes": { /* claquettes-chaussettes : chaussette côtelée à rayures, bride rembourrée surpiquée, semelle galbée */
        var ch = "M-9 452L-9.6 421Q0 417 9.6 421L10 452Z", co = "";
        for (var x = -8.4; x < 9; x += 1.2) co += "M" + x.toFixed(1) + " 421V438";
        return P(ch, "#fbfbf8", "#b8bfcc", 1) + P(co, null, "#d5dbe6", .45) + P("M-9.4 424.6Q0 420.6 9.4 424.6M-9.4 428Q0 424 9.4 428", null, "#2f4a7a", 1.4) + P("M-9.6 421.6Q0 417.6 9.6 421.6", null, "#fff", .8) +
          P(ch, "url(#" + u + "S)") + P("M-6 440Q0 437.6 6 440M-6.6 444Q0 441.6 6.6 444", null, "#d5dbe6", .7) +
          P("M-12.6 442.4Q0 435.6 13.4 442.4L13.6 449.4Q0 446.4 -12.6 449.4Z", "#1c1d22", "#000", 1) + P("M-11.6 443.4Q0 437.4 12.4 443.4", null, "#4a4e5a", .5, PQ) + P("M-11.8 448.2Q0 445.4 12.6 448.2", null, "#4a4e5a", .5, PQ) +
          P("M-5.4 442.6Q0 440.8 5.4 442.6M-4.4 445.2Q0 443.6 4.4 445.2", null, "#e6ebf3", .9, ' stroke-linecap="round"') + P("M-9 441Q-2 437.6 6 438.6", null, "#fff", 1, ' opacity=".25" stroke-linecap="round"') +
          P("M-12.8 449.4H13.8Q15 453.6 13 456.6H-11.6Q-14 453.6 -12.8 449.4Z", "#2b2d34", "#000", 1) + P("M-12.6 451.8H14", null, "#4a4e5a", .7) + P("M-11 455.6H12.4", null, "#000", .9, ' opacity=".5"');
      }
      case "s-verre": { /* souliers de verre : cristal taillé translucide, facettes, talon fin, boucle en cristal */
        var gv = '<linearGradient id="' + u + 'svv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".92"/><stop offset=".5" stop-color="#bfefff" stop-opacity=".5"/><stop offset="1" stop-color="#7fd0f0" stop-opacity=".8"/></linearGradient>';
        var cv = "M-11 452Q-12.2 441 -7.4 435.6Q0 439.6 7.4 435.6Q12.2 441 12 452Z";
        return "<defs>" + gv + "</defs>" + P("M-9 452Q-11 440 -6 431Q0 427 6 431Q11 440 10 452Z", peau, teinte(peau, -0.42), 1) + P("M-4 438Q0 436.4 4 438", null, teinte(peau, -0.2), .6) +
          P(cv, "url(#" + u + "svv)", "#5aa8cc", .9) +
          P("M-7.4 435.6L-4 452M0 439.4L0 452M7.4 435.6L4 452M-10.4 444L-2 452M10.4 444L2 452M-9 440Q0 445 9 440", null, "#fff", .5, ' opacity=".7"') + P("M-7.4 435.6Q0 439.6 7.4 435.6", null, "#e8fbff", 1.2) +
          P("M-12 452H13Q14 456 12 458H-11Q-13 456 -12 452Z", "url(#" + u + "svv)", "#5aa8cc", .9) + P("M-11 454.4H12", null, "#fff", .6, ' opacity=".8"') +
          P("M0 438.6l1.8 1.8l-1.8 1.8l-1.8 -1.8z", "#e8fbff", "#7fb6d6", .5) + C(-.5, 439.8, .4, "#fff") + P("M-7.2 441Q-4 437.4 -1.4 439.6", null, "#fff", 1.3, ' stroke-linecap="round"') +
          scint(8.4, 438, 2.8, "#fff", ' class="av-scint"') + scint(-9, 447, 2, "#fff", ' class="av-scint" style="animation-delay:.7s"');
      }
      case "s-rouges": /* baskets rouges : cuir rouge, virgule blanche, lacets blancs, semelle à liseré rouge */
        return basket2({ c: "#e2443a", lg: "#7a1a14", bout: "#d43a31", acc: "#ffffff", lacet: "#fbfbf8", oeil: "#fbfbf8", dbl: "#5a120e", etiq: "#fff", perf: 1, bande: "#e2443a" });
      case "s-toile": { /* toiles montantes marine : toile tramée, bout caoutchouc strié, œillets métal, pastille de cheville */
        var tl = "#22305e", tll = "#0e1530", tt = tigeHaute(414);
        var tr2 = '<pattern id="' + u + 'tl" width="1.4" height="1.4" patternUnits="userSpaceOnUse"><path d="M0 .35H1.4M.35 0V1.4" stroke="#fff" stroke-width=".22" opacity=".18"/></pattern>';
        return "<defs>" + tr2 + "</defs>" + P(tt, tl, tll, 1.1) + P(tt, "url(#" + u + "tl)") + P("M-10 418Q0 415 10 418", null, "#fff", .5, PQ + ' opacity=".5"') +
          C(8.6, 423, 2.6, "#f6f4ee", ' stroke="#9aa3b8" stroke-width=".6"') + C(8.6, 423, 1.7, "none", ' stroke="' + tl + '" stroke-width=".5"') + P("M7.3 422.2H9.9M8 422.2V424.4M9.2 422.2V424Q9.3 424.5 9.9 424.4", null, tl, .55, ' stroke-linecap="round"') +
          P("M-4.2 446V414Q-4.2 410.6 0 410.6Q4.2 410.6 4.2 414V446Z", teinte(tl, .06), tll, .6) +
          lacage([417.4, 422.2, 427, 431.8, 436.6, 441.4], "#fbfbf8", "#d5dbe6", 4.6) + P(tt, "url(#" + u + "S)") + P("M7 418Q8.6 430 8.8 444", null, "#fff", 1, ' opacity=".3" stroke-linecap="round"') +
          P("M-11.6 452L-11.2 446.2Q0 440.6 11.6 446.2L12.4 452Z", "#f6f4ee", "#9aa3b8", .8) + P("M-10.8 447.6Q0 442.6 11 447.6M-11 449.4Q0 444.6 11.4 449.4", null, "#c3c8d4", .5) +
          semelle("#f6f4ee", "#9aa3b8", tl, "#c3c8d4");
      }
      case "s-bottines": { /* bottines en cuir : laçage œillets + crochets laiton, col rembourré, tirette, trépointe cousue, talon empilé */
        var bo = "#7a4a2a", bol = "#2e180a", bt = tigeHaute(412);
        var cuir = '<linearGradient id="' + u + 'bt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e5a34"/><stop offset=".55" stop-color="#7a4a2a"/><stop offset="1" stop-color="#5a3218"/></linearGradient>';
        return "<defs>" + cuir + "</defs>" + P("M-1.6 408.4Q0 402.8 1.6 408.4", null, "#4a2a14", 1.4, ' stroke-linecap="round"') + P(bt, "url(#" + u + "bt)", bol, 1.1) + matBotte(bt, bo, 408) +
          P("M-10.2 412.4Q-10 408.6 -6 408.6H6Q10 408.6 10 412.4V415Q0 411.6 -10.2 415Z", "#5a3218", bol, .6) + P("M-9.4 416Q0 413 9.4 416", null, "#c08a5a", .5, PQ) +
          P("M-4 446V412.4Q-4 409.6 0 409.6Q4 409.6 4 412.4V446Z", "#6a3e22", bol, .6) +
          P("M-6.4 444V417M6.4 444V417", null, "#c08a5a", .45, PQ) + lacage([422, 426.6, 431.2, 435.8, 440.4], "#3a2010", "#d4b46a", 5) +
          [-1, 1].map(function (sd) { return P("M" + (sd * 5) + " 414.4h" + (sd * .4) + "a1 1 0 0 0 " + (-sd * 1.2) + " 0", null, "#d4b46a", .9) + P("M" + (sd * 5) + " 418h" + (sd * .4) + "a1 1 0 0 0 " + (-sd * 1.2) + " 0", null, "#d4b46a", .9); }).join("") +
          P("M-4.4 413.6L4.6 418M4.4 413.6L-4.6 418", null, "#3a2010", 1, ' stroke-linecap="round"') +
          P("M-11 452L-10.6 445.4Q0 439.6 11 445.4L12 452Z", "#6a3e22", bol, .7) + P("M-10 447Q0 441.6 10.4 447", null, "#c08a5a", .45, PQ) +
          P(bt, "url(#" + u + "S)") + P("M6.4 418Q8.4 432 8.6 446", null, "#fff", 1.2, ' opacity=".28" stroke-linecap="round"') + P("M-4 443Q0 441.4 5 443", null, "#fff", 1.2, ' opacity=".3" stroke-linecap="round"') +
          P("M-12.2 450H13.2Q14.4 454.4 12.6 456.8H-11.2Q-13.6 454.4 -12.2 450Z", "#3a2210", "#120800", .9) + P("M-11.6 451.6H13", null, "#c08a5a", .45, PQ) + P("M-11.8 454.4H13.4", null, "#5a3a20", .7) + P("M-11 456.2H12.4", null, "#000", .8, ' opacity=".5"');
      }
      case "s-pluie": { /* bottes de pluie jaunes : caoutchouc brillant, bord côtelé, patte à boucle, gouttes, semelle crantée */
        var pl = "#ffcf2a", pll = "#a87a00", bp = tigeHaute(398);
        return P(bp, pl, pll, 1.1) + P(bp, "url(#" + u + "S)") + P("M-10.2 398.6Q-10 394 -6 394H6Q10 394 10 398.6V404Q0 401 -10.2 404Z", "#f0b800", pll, .7) + P("M-9.6 399.6H9.6M-9.8 402H9.8", null, pll, .5, ' opacity=".6"') +
          P("M10.2 406H5.2V411H10.4Z", "#f0b800", pll, .6) + '<rect x="5.6" y="406.4" width="2.6" height="4.2" rx=".4" fill="none" stroke="#7a8292" stroke-width=".7"/>' +
          P("M-6.6 405Q-7.4 426 -6.4 446", null, "#fff", 2.4, ' opacity=".55" stroke-linecap="round"') + P("M-4.4 408Q-4.8 418 -4.4 426", null, "#fff", 1, ' opacity=".6" stroke-linecap="round"') + P("M6 414Q7.6 430 7.6 446", null, "#a87a00", 1.2, ' opacity=".3" stroke-linecap="round"') +
          P("M2.2 420q1.3 2.2 0 3.2q-1.3 -1 0 -3.2z", "#e8f7ff", "#7fb6d6", .3, ' opacity=".9"') + P("M-1.6 433q1.1 1.8 0 2.6q-1.1 -.8 0 -2.6z", "#e8f7ff", "#7fb6d6", .3, ' opacity=".9"') + C(1.9, 422.4, .3, "#fff") +
          P("M-11.2 452L-10.8 446Q0 441 11 446L12 452Z", "#f0b800", pll, .6) +
          P("M-12.4 449.6H13.4Q14.8 455 12.8 458.4H-11.6Q-14 455 -12.4 449.6Z", "#3a3226", "#141008", .9) + P("M-9 458L-7 455.6L-5 458M-3 458L-1 455.6L1 458M3 458L5 455.6L7 458M9 458L11 455.6", null, "#141008", .7) + P("M-12.2 452H13.6", null, "#6a5a40", .6);
      }
      case "s-montantes": { /* baskets montantes de basket : col matelassé, sangle à scratch, empiècements rouges perforés */
        var mt = tigeHaute(412);
        return P(mt, "#1c1c22", "#000", 1.1) + P("M-10.4 416Q-9 412 -4 412.4L-4 446H-10.4Z", "#e4283a", "#7a1018", .6) + P("M10.4 416Q9 412 4 412.4L4 446H10.6Z", "#e4283a", "#7a1018", .6) +
          [[-7.4, 420], [-7.4, 424], [-7.4, 428], [7.4, 420], [7.4, 424], [7.4, 428]].map(function (q) { return C(q[0], q[1], .4, "#7a1018"); }).join("") +
          P("M-10.2 412.6Q-10 407.4 -6 407.4H6Q10 407.4 10 412.6V414.6Q0 411 -10.2 414.6Z", "#2a2a32", "#000", .6) + P("M-9.6 410.6Q0 407.2 9.6 410.6", null, "#5a5a66", .6) +
          P("M-4 446V411.4Q-4 408.4 0 408.4Q4 408.4 4 411.4V446Z", "#2a2a32", "#000", .6) + '<rect x="-2" y="409.6" width="4" height="2.6" rx=".5" fill="#e4283a"/>' +
          lacage([429, 433.2, 437.4, 441.6], "#fbfbf8", "#c3c8d4", 4.8) +
          P("M-10.8 418.6L11 416.4L11.2 424L-10.8 426Z", "#24242c", "#000", .7) + P("M-10 419.8L10.4 417.8M-10 424.8L10.4 422.8", null, "#6a6a76", .4, PQ) + P("M5 417.4L11 416.8L11.2 423.4L5 424Z", "#33333c") + P("M5.6 418.6L10.6 418.2M5.6 420.2L10.6 419.8M5.6 421.8L10.6 421.4", null, "#4a4a56", .4) +
          P("M-10.8 446Q0 439.6 11.4 446L12 452H-11Z", "#e4283a", "#7a1018", .6) + [-2, -1, 0, 1, 2].map(function (k) { return C(k * 2.6, 448.6, .35, "#7a1018"); }).join("") +
          P(mt, "url(#" + u + "S)") + P("M6.6 428Q8.4 438 8.6 444", null, "#fff", .9, ' opacity=".3" stroke-linecap="round"') + semelle("#fdfdfb", "#8a8f9c", "#e4283a");
      }
      case "s-led": /* baskets lumineuses : tige blanche, semelle translucide à LED qui change de couleur, bouton sur la languette */
        return basket2({ c: "#f4f6fa", lg: "#8a92a6", bout: "#e8ecf3", lacet: "#2b2f3a", oeil: "#9aa3b8", dbl: "#2b2f3a", acc: "#2b2f3a", sem: null,
          dessus: C(0, 429.8, .9, "#3cf0ff", ' class="av-teinte"') + C(0, 429.8, 1.8, "#3cf0ff", ' opacity=".35" class="av-pulse"') +
            P("M-12 450H13Q14.5 455.6 12.2 458.4H-11.2Q-13.6 455.6 -12 450Z", "#dff6ff", "#8a92a6", .9) + P("M-11.6 451.6H12.8", null, "#fff", .7) +
            P("M-12 453.4H13.6", null, "#3cf0ff", 2.4, ' class="av-teinte"') + P("M-12.4 453.4H14", null, "#3cf0ff", 5, ' opacity=".35" class="av-pulse av-teinte"') +
            [-9, -5, -1, 3, 7, 11].map(function (x) { return C(x, 453.4, .55, "#fff"); }).join("") + P("M-11 457.6H12.4", null, "#8a92a6", .9) });
      case "s-chevalier": { /* solerets de chevalier : lames articulées rivetées, cotte de mailles, liseré doré, poulaine */
        var ac = '<linearGradient id="' + u + 'K" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2f5fa"/><stop offset=".5" stop-color="#b8c0ce"/><stop offset="1" stop-color="#6c7890"/></linearGradient>' +
          '<pattern id="' + u + 'ml" width="2" height="1.8" patternUnits="userSpaceOnUse"><circle cx="1" cy=".9" r=".75" fill="none" stroke="#8a93a6" stroke-width=".4"/><circle cx="0" cy="0" r=".75" fill="none" stroke="#8a93a6" stroke-width=".4"/><circle cx="2" cy="0" r=".75" fill="none" stroke="#8a93a6" stroke-width=".4"/></pattern>';
        var r = "<defs>" + ac + "</defs>" + P(tigeHaute(412), "#4a5468", "#2a3040", 1) + P(tigeHaute(412), "url(#" + u + "ml)");
        [[412, 422], [419, 429], [426, 436], [433, 443]].forEach(function (q, i) {
          var w0 = 10.4 + i * .2, d = "M" + (-w0) + " " + (q[0] + 2) + "Q0 " + (q[0] - 2) + " " + w0 + " " + (q[0] + 2) + "L" + (w0 + .4) + " " + (q[1] + 1) + "Q0 " + (q[1] - 2.6) + " " + (-w0 - .2) + " " + (q[1] + 1) + "Z";
          r += P(d, "url(#" + u + "K)", "#3a4256", .8) + P("M" + (-w0 + .6) + " " + (q[1] - .2) + "Q0 " + (q[1] - 3.4) + " " + (w0 - .4) + " " + (q[1] - .2), null, "#e0a400", .9) + P("M" + (-w0 + 1) + " " + (q[0] + 2.2) + "Q0 " + (q[0] - 1.2) + " " + (w0 - 1) + " " + (q[0] + 2.2), null, "#fff", .6, ' opacity=".7"') +
            C(-w0 + 1.8, (q[0] + q[1]) / 2 + 1, .6, "#e6ebf3", ' stroke="#3a4256" stroke-width=".3"') + C(w0 - 1.6, (q[0] + q[1]) / 2 + 1, .6, "#e6ebf3", ' stroke="#3a4256" stroke-width=".3"');
        });
        return r + P("M-11 452L-10.6 443Q0 438 11 443L12 452Z", "url(#" + u + "K)", "#3a4256", .8) + P("M-6 450Q0 438 6 450", null, "#3a4256", .6) + P("M0 440.6V451", null, "#fff", .8, ' opacity=".6"') + P("M-10.4 444.4Q0 439.6 10.6 444.4", null, "#e0a400", .9) +
          P("M-12 450H13Q14.4 454.6 12.4 457H-11Q-13.4 454.6 -12 450Z", "#3a2a1a", "#120800", .9) + C(0, 416, 1.6, "#e0a400", ' stroke="#8a6400" stroke-width=".5"') + etoile(0, 416, 1, "#fff3b0") +
          P("M-7 416Q-8 430 -7.4 446", null, "#fff", 1.2, ' opacity=".4" stroke-linecap="round"');
      }
      case "s-ailees": { /* sandales ailées : semelle dorée, brides croisées, lien de cheville à pierre, ailes de plumes qui battent */
        var or = "#ffcf3a", orl = "#8a6400", br = "M-8.6 446L9.4 439.4M-9 438.6L8.6 446.4M-6.2 432.4H6.4";
        var aile = P("M9 432Q15 422 24.4 424.4Q22 427 23.6 428.6Q19.6 429 20.4 431.6Q16.4 431.4 16.6 434.4Q13 433.6 9.6 437Z", "#fff", "#c9a440", .8) +
          P("M10.6 432.6Q16 426.4 23.4 425.2M11.4 434Q15.6 430.2 20 429.6M12.4 435.4Q14.6 433.4 16.8 433", null, "#e6d6a6", .6) + P("M10 431Q13 425.6 18 423.8", null, "#ffcf3a", .9);
        return P("M-9 452Q-11 440 -6 431Q0 427 6 431Q11 440 10 452Z", peau, teinte(peau, -0.42), 1) + [-4.6, -1.6, 1.4, 4.4, 7].map(function (x, i) { return E(x, 450.2 - (i === 0 ? .4 : 0), i ? 1.1 : 1.4, .8, teinte(peau, 0.18), ' stroke="' + teinte(peau, -0.22) + '" stroke-width=".35"'); }).join("") +
          P(br, null, orl, 3.2, ' stroke-linecap="round"') + P(br, null, or, 2.2, ' stroke-linecap="round"') + P(br, null, "#fff3b0", .6, ' stroke-linecap="round" opacity=".8"') +
          C(0, 442.6, 1.4, or, ' stroke="' + orl + '" stroke-width=".5"') + P("M0 431.2l1.4 1.6l-1.4 1.6l-1.4 -1.6z", "#36b8e8", "#0a5a88", .4) + C(-.4, 432.2, .3, "#fff") +
          P("M-12 452H13Q14 456 12 458H-11Q-13 456 -12 452Z", or, orl, 1) + P("M-11 454.4H12", null, "#fff3b0", .7) + P("M-10.6 456.6H11.6", null, orl, .5, PQ) +
          '<g class="av-aile-pied">' + aile + "</g>" + scint(-7.6, 444, 1.8, "#fff", ' class="av-scint"');
      }
      case "s-retro": /* baskets rétro en daim : nylon crème, daim fauve (bout, œillets, bande), lacets ivoire, semelle gomme */
        return basket2({ c: "#ece7dc", lg: "#8a8070", bout: "#c9a27a", fil: "#7a5a3a", lacet: "#f6f1e6", oeil: "#8a6a4a", dbl: "#c9a27a", acc: "#2f5590", sem: "#c58a4a", semL: "#7a5220", cr: "#a8703a",
          motif: P("M-6.6 445V433.6M6.6 445V433.6", null, "#c9a27a", 2.8, ' stroke-linecap="round"') + P("M-6.6 445V433.6M6.6 445V433.6", null, "#a8835e", .4, ' stroke-dasharray=".4 .6"'),
          dessus: P("M-9.6 448.4l.4 -.8M-7 446.6l.4 -.8M-4 445.6l.4 -.8M-1 445.2l.4 -.8M2 445.4l.4 -.8M5 446l.4 -.8M8 447.4l.4 -.8M-5 449.4l.4 -.8M0 448.8l.4 -.8M5 449.2l.4 -.8", null, "#e0c29e", .4, ' opacity=".8"') });
      case "s-strass": /* baskets à strass : tige pavée de cristaux taillés, lacets argentés, reflets */
        return basket2({ c: "#dfe4ee", lg: "#7a8296", bout: "#d5dbe6", lacet: "#e6e9ef", oeil: "#c9ccd4", dbl: "#9aa3b8", perf: 0,
          motif: [[-8.4, 440], [-7, 436.4], [-8.8, 444.6], [-6, 447.4], [-2.6, 448.8], [1, 449], [4.6, 448.6], [7.8, 447], [9.8, 443.8], [8.8, 439.6], [7.6, 436], [-10, 448.8], [10.8, 448.4], [-4.2, 444.6], [5.2, 444.4], [0, 445.6]].map(function (q, i) {
            return P("M" + q[0] + " " + (q[1] - 1.1) + "l1.1 1.1l-1.1 1.1l-1.1 -1.1z", i % 3 ? "#f4f8ff" : "#e6f4ff", "#8a93a6", .3) + P("M" + (q[0] - 1.1) + " " + q[1] + "H" + (q[0] + 1.1), null, "#b8c0ce", .2) + C(q[0] - .35, q[1] - .4, .28, "#fff"); }).join(""),
          dessus: scint(4, 437, 3, "#fff", ' class="av-scint"') + scint(-8, 446, 2.2, "#fff", ' class="av-scint" style="animation-delay:.6s"') + scint(9, 444, 1.8, "#fff", ' class="av-scint" style="animation-delay:1.1s"') });
      default: /* baskets blanches : cuir blanc, bout perforé, lacets plats, talon gris, semelle crantée */
        return basket2({ c: "#f7f7f4", lg: "#8a8f9c", bout: "#f1f1ed", lacet: "#ffffff", oeil: "#d5dbe6", dbl: "#cfd5df", etiq: "#9aa3b8", perf: 1, fil: "#b8bfcc" });
    }
  }

  /* ---------------- kit des bijoux ---------------- */
  /* point et tangente d'une courbe quadratique */
  function qpt(a, b, c, t) { return [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]]; }
  function qan(a, b, c, t) { return Math.atan2(2 * (1 - t) * (b[1] - a[1]) + 2 * t * (c[1] - b[1]), 2 * (1 - t) * (b[0] - a[0]) + 2 * t * (c[0] - b[0])) * 180 / Math.PI; }
  /* chaîne à maillons alternés (forçat) le long d'une courbe */
  /* n+1 points régulièrement espacés le long de la courbe (abscisse curviligne) avec leur angle */
  function long(a, b, c, n) {
    var pts = [], cum = [0], k, N = 120;
    for (k = 0; k <= N; k++) pts.push(qpt(a, b, c, k / N));
    for (k = 1; k <= N; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    var r = [], j = 0;
    for (k = 0; k <= n; k++) { var d = cum[N] * k / n; while (j < N - 1 && cum[j + 1] < d) j++; var t = (j + (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1)) / N; r.push({ p: qpt(a, b, c, t), an: qan(a, b, c, t), t: t }); }
    return r;
  }
  function maillons(a, b, c, n, rx, ry, clair, fonce, ep) {
    return long(a, b, c, n).map(function (m, k) { var p = m.p, pl = k % 2, tr = ' transform="rotate(' + m.an.toFixed(0) + " " + p[0].toFixed(2) + " " + p[1].toFixed(2) + ')"';
      return E(p[0].toFixed(2), p[1].toFixed(2), rx, pl ? ry * .4 : ry, "none", ' stroke="' + fonce + '" stroke-width="' + (ep + .35) + '"' + tr) + E(p[0].toFixed(2), p[1].toFixed(2), rx, pl ? ry * .4 : ry, "none", ' stroke="' + clair + '" stroke-width="' + ep + '"' + tr); }).join("");
  }
  /* pierre taillée en losange avec facettes et éclat */
  function gemme(x, y, r, c) {
    return P("M" + x + " " + (y - r) + "L" + (x + r * .9) + " " + y + "L" + x + " " + (y + r) + "L" + (x - r * .9) + " " + y + "Z", c, teinte(c, -0.45), r * .12) +
      P("M" + (x - r * .45) + " " + y + "L" + x + " " + (y - r * .5) + "L" + (x + r * .45) + " " + y + "L" + x + " " + (y + r * .5) + "Z", teinte(c, .35), null, 0, ' opacity=".75"') +
      P("M" + x + " " + (y - r) + "V" + (y + r) + "M" + (x - r * .9) + " " + y + "H" + (x + r * .9), null, teinte(c, .5), r * .06, ' opacity=".7"') + C(x - r * .3, y - r * .35, r * .16, "#fff");
  }
  /* brillant rond vu de face : table, couronne de facettes, griffes */
  function brillant(x, y, r, c, griffes) {
    var f = "";
    for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; f += "M" + x + " " + y + "L" + (x + Math.cos(a) * r).toFixed(2) + " " + (y + Math.sin(a) * r).toFixed(2); }
    var g = "";
    if (griffes) for (var j = 0; j < 4; j++) { var b = Math.PI / 4 + j * Math.PI / 2; g += C((x + Math.cos(b) * r * .95).toFixed(2), (y + Math.sin(b) * r * .95).toFixed(2), r * .2, griffes, ' stroke="' + teinte(griffes, -0.4) + '" stroke-width="' + (r * .05) + '"'); }
    return C(x, y, r, c, ' stroke="' + teinte(c, -0.4) + '" stroke-width="' + (r * .1) + '"') + P(f, null, "#fff", r * .07, ' opacity=".7"') + P("M" + (x - r * .45) + " " + y + "L" + x + " " + (y - r * .45) + "L" + (x + r * .45) + " " + y + "L" + x + " " + (y + r * .45) + "Z", "#fff", null, 0, ' opacity=".45"') + g + C(x - r * .35, y - r * .35, r * .18, "#fff");
  }
  function perle(x, y, r) { return C(x, y, r, "#f4eee2", ' stroke="#bcb19a" stroke-width="' + (r * .2) + '"') + C(x + r * .25, y + r * .3, r * .55, "#e2d8c2", ' opacity=".6"') + C(x - r * .3, y - r * .3, r * .3, "#fff") + C(x + r * .4, y - r * .45, r * .12, "#ffe6f0", ' opacity=".8"'); }

  /* ---------------- accessoires du cou ---------------- */
  function collier(id, u) {
    var OR = ["#ffe27a", "#a87a00"];
    switch (id) {
      case "c-perles": { /* collier de perles : perles nacrées dégradées en taille, nœuds de soie, fermoir doré */
        var pl = "", A = [109, 115], Bq = [120, 142], Cq = [131, 115], n = 13;
        long(A, Bq, Cq, n).forEach(function (m, k) { var r = 1.45 + Math.sin(k / n * Math.PI) * .45; pl += perle(+m.p[0].toFixed(2), +m.p[1].toFixed(2), r); });
        return '<g transform="translate(.4 .8)" opacity=".18">' + maillons(A, Bq, Cq, 14, .1, .1, "#000", "#000", 2.6) + "</g>" + pl + '<rect x="129.4" y="113.4" width="2.6" height="2" rx=".5" fill="#ffd76a" stroke="#a87a00" stroke-width=".3"/>';
      }
      case "c-echarpe": { /* écharpe en maille : jersey, rayures jaunes, côtes, franges torsadées */
        var bl = "#3b7be0", fo = "#24519e", ra = "#ffd23f";
        var mail = '<pattern id="' + u + 'em" width="2.6" height="2.4" patternUnits="userSpaceOnUse"><path d="M.2 .1L1.3 2L2.4 .1" fill="none" stroke="' + fo + '" stroke-width=".4" opacity=".55"/></pattern>';
        var tour = "M100 105Q120 121 140 105L142 120Q120 139 98 120Z", pan1 = "M112 124Q122 126 129 123L131 158Q123 161 114 159Z", pan2 = "M103 121Q110 126 117 125L118 166Q110 169 101 166Z";
        function pan(d, c, k) {
          return P(d, c, fo, 1.1) + '<clipPath id="' + u + "ecp" + k + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + u + "ecp" + k + ')">' + '<rect x="90" y="100" width="60" height="80" fill="url(#' + u + 'em)"/>' +
            P("M96 " + (k ? 138 : 132) + "H136M96 " + (k ? 145 : 139) + "H136M96 " + (k ? 156 : 151) + "H136", null, ra, 2.6) + P("M96 " + (k ? 136.8 : 130.8) + "H136M96 " + (k ? 143.8 : 137.8) + "H136", null, "#fff3b0", .5, ' opacity=".7"') +
            P("M" + (k ? 116 : 128) + " 120V170", null, "#000", 2, ' opacity=".12"') + "</g>";
        }
        function franges(x0, x1, y, c) { var f = ""; for (var x = x0; x <= x1; x += 2.7) f += "M" + x.toFixed(1) + " " + y + "q.5 2 0 3.4q-.5 1.4 .1 2.6"; return P(f, null, teinte(c, -0.25), 1.4, ' stroke-linecap="round"') + P(f, null, c, .8, ' stroke-linecap="round"'); }
        return "<defs>" + mail + "</defs>" + pan(pan1, teinte(bl, -0.1), 0) + franges(115, 128, 159.4, teinte(bl, -0.1)) + pan(pan2, bl, 1) + franges(102.4, 117, 166.6, bl) +
          P(tour, bl, fo, 1.2) + '<clipPath id="' + u + 'ect"><path d="' + tour + '"/></clipPath><g clip-path="url(#' + u + 'ect)"><rect x="90" y="100" width="60" height="40" fill="url(#' + u + 'em)"/>' + P("M99 113Q120 130 141 113", null, ra, 2.4) + "</g>" +
          P("M102 110Q120 125 138 110M101 116.6Q120 132.6 139 116.6", null, fo, 1, ' opacity=".5"') + P("M100.6 106.6Q120 122 139.4 106.6", null, "#8ab4ff", .7, ' opacity=".7"');
      }
      case "c-pendentif": { /* pendentif : chaîne fine, bélière, pierre bleue taillée en goutte sertie de griffes */
        return maillons([111, 116], [115, 132], [119.2, 135.6], 14, .55, .4, "#ffe27a", "#a87a00", .3) + maillons([120.8, 135.6], [125, 132], [129, 116], 14, .55, .4, "#ffe27a", "#a87a00", .3) +
          C(120, 136.2, 1.1, "none", ' stroke="#a87a00" stroke-width=".9"') + C(120, 136.2, 1.1, "none", ' stroke="#ffe27a" stroke-width=".5"') +
          P("M120 137.4C123.4 140 123.6 143.6 120 145.4C116.4 143.6 116.6 140 120 137.4Z", "#3aa6e0", "#1a5a88", .6) + P("M120 137.8V145M117.6 142L120 139.6L122.4 142L120 145", null, "#bfeaff", .4, ' opacity=".8"') + C(118.9, 140.4, .6, "#fff") +
          [[117.6, 140.2], [122.4, 140.2], [118.4, 144.2], [121.6, 144.2]].map(function (q) { return C(q[0], q[1], .5, "#ffd76a", ' stroke="#a87a00" stroke-width=".2"'); }).join("");
      }
      case "c-noeud": { /* nœud papillon en satin : plis froncés au centre, reflets, nœud central ridé */
        var sat = '<linearGradient id="' + u + 'np" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2434c"/><stop offset=".5" stop-color="#c8323a"/><stop offset="1" stop-color="#8a1c24"/></linearGradient>';
        return "<defs>" + sat + "</defs>" + P("M120 126C116 122 112 119 108.6 119.4C107.4 123 107.4 129 108.6 132.6C112 133 116 130 120 126Z", "url(#" + u + "np)", "#6a1218", .9) + P("M120 126C124 122 128 119 131.4 119.4C132.6 123 132.6 129 131.4 132.6C128 133 124 130 120 126Z", "url(#" + u + "np)", "#6a1218", .9) +
          P("M110 122Q114 124 118 125M110 130Q114 128 118 127M130 122Q126 124 122 125M130 130Q126 128 122 127", null, "#6a1218", .6, ' opacity=".6"') + P("M109.6 121.6Q112 121 115 122.6M130.4 121.6Q128 121 125 122.6", null, "#ff9aa2", .8, ' opacity=".7" stroke-linecap="round"') +
          '<rect x="117" y="123" width="6" height="6" rx="1.6" fill="#a02028" stroke="#6a1218" stroke-width=".6"/>' + P("M118 124.4Q120 125 122 124.4M118 127.6Q120 127 122 127.6", null, "#6a1218", .5) + P("M118.2 123.8h3", null, "#ff9aa2", .5, ' opacity=".7"');
      }
      case "c-casque": { /* casque audio au cou : arceau métal et mousse, coulisses graduées, coussinets surpiqués, câble */
        return P("M104 122Q104 106 120 106Q136 106 136 122", null, "#111318", 4) + P("M104 122Q104 106 120 106Q136 106 136 122", null, "#2b2f3a", 2.8) + P("M106 116Q108 108.6 120 108.2Q132 108.6 134 116", null, "#5a6070", .6, ' stroke-dasharray="1 1"') +
          P("M103.4 112.6v3.4M136.6 112.6v3.4", null, "#c9ccd4", 1.6) + P("M102.7 113.4h1.4M102.7 114.8h1.4M135.9 113.4h1.4M135.9 114.8h1.4", null, "#6a6e7a", .3) +
          [98, 131].map(function (x) { return '<rect x="' + x + '" y="116" width="11" height="15" rx="5" fill="#2b2f3a" stroke="#111318" stroke-width=".7"/><rect x="' + (x + 2.5) + '" y="118.5" width="6" height="10" rx="3" fill="#ff5a7a" stroke="#c43c5a" stroke-width=".4"/>' +
            '<rect x="' + (x + 3.3) + '" y="119.5" width="4.4" height="8" rx="2.2" fill="none" stroke="#ffb3c2" stroke-width=".3" stroke-dasharray=".6 .5"/>' + P("M" + (x + 1.6) + " 118Q" + (x + 5.5) + " 116.6 " + (x + 9.4) + " 118", null, "#6a6e7a", .5); }).join("") +
          P("M103.5 131Q103 140 108 146Q112 150 110 160", null, "#111318", 1.2) + P("M103.5 131Q103 140 108 146Q112 150 110 160", null, "#4a4e5a", .5);
      }
      case "c-chaine": { /* chaîne en or : maillons forçat en relief, fermoir, reflet qui scintille */
        return '<g opacity=".15" transform="translate(.4 .8)">' + P("M110 115Q120 177 130 115", null, "#000", 2.4) + "</g>" + maillons([110, 115], [120, 177], [130, 115], 34, 1.25, .8, "#ffd23f", "#8a5a00", .55) +
          P("M112 124Q115 136 118 142", null, "#fff6c8", .6, ' opacity=".7" stroke-dasharray=".8 1.6"') + scint(124, 140, 2.6, "#fff", ' class="av-scint"');
      }
      case "c-medaille": { /* médaille d'or : ruban tricolore tissé, anneau, médaille ciselée avec étoile et lauriers */
        var mo = '<radialGradient id="' + u + 'md" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffcf3a"/><stop offset="1" stop-color="#c88200"/></radialGradient>';
        var lau = ""; for (var k2 = 0; k2 < 5; k2++) { var a2 = (200 + k2 * 22) * Math.PI / 180, a3 = (340 - k2 * 22) * Math.PI / 180; lau += E((120 + Math.cos(a2) * 6.6).toFixed(1), (155 + Math.sin(-a2) * 6.6).toFixed(1), 1.2, .55, "#e0a400", ' transform="rotate(' + (k2 * 22 - 40) + " " + (120 + Math.cos(a2) * 6.6).toFixed(1) + " " + (155 + Math.sin(-a2) * 6.6).toFixed(1) + ')"') + E((120 + Math.cos(a3) * 6.6).toFixed(1), (155 + Math.sin(-a3) * 6.6).toFixed(1), 1.2, .55, "#e0a400", ' transform="rotate(' + (40 - k2 * 22) + " " + (120 + Math.cos(a3) * 6.6).toFixed(1) + " " + (155 + Math.sin(-a3) * 6.6).toFixed(1) + ')"'); }
        return "<defs>" + mo + "</defs>" + P("M104 118L117 148H123L136 118H128L120 136L112 118Z", "#2f6fd0", "#1f2a44", 1) + P("M112 118L120 136L128 118", null, "#e4553f", 2.6) + P("M110 118L120 140.6L130 118", null, "#fff", .8) +
          P("M106 120L117.6 146M108 120L118.4 144M134 120L122.4 146M132 120L121.6 144", null, "#1f4fa8", .3, ' opacity=".6"') +
          C(120, 146.8, 1.6, "none", ' stroke="#a87a00" stroke-width="1"') + C(120, 155, 9, "url(#" + u + "md)", ' stroke="#a87a00" stroke-width="1.2"') + C(120, 155, 7.6, "none", ' stroke="#fff3b0" stroke-width=".4" stroke-dasharray=".6 .6"') +
          C(120, 155, 6, "none", ' stroke="#c88a00" stroke-width=".8"') + lau + etoile(120, 154.4, 3.8, "#fff3b0", ' stroke="#c88a00" stroke-width=".4"') + P("M113.4 150Q116 147 120 146.8", null, "#fff", .9, ' opacity=".7" stroke-linecap="round"') + scint(127, 148, 2.6, "#fff", ' class="av-scint"');
      }
      case "c-broche": { /* broche fleur : pétales d'or ciselés, cœur de perle, petites pierres */
        var pe = "";
        [0, 72, 144, 216, 288].forEach(function (a) { var r = a * Math.PI / 180, x = 4.6 * Math.cos(r), y = 4.6 * Math.sin(r);
          pe += E(x.toFixed(1), y.toFixed(1), 4, 3.2, "#ffcf3a", ' stroke="#a87a00" stroke-width=".7" transform="rotate(' + a + " " + x.toFixed(1) + " " + y.toFixed(1) + ')"') + P("M" + (x * .45).toFixed(1) + " " + (y * .45).toFixed(1) + "L" + (x * 1.5).toFixed(1) + " " + (y * 1.5).toFixed(1), null, "#a87a00", .5, ' opacity=".7"') + C((x * 1.3).toFixed(1), (y * 1.3).toFixed(1), .6, "#fff6c8"); });
        return '<g transform="translate(107 142) scale(.9)">' + pe + perle(0, 0, 3) + [36, 108, 180, 252, 324].map(function (a) { var r = a * Math.PI / 180; return C((5.6 * Math.cos(r)).toFixed(1), (5.6 * Math.sin(r)).toFixed(1), .8, "#e4283a", ' stroke="#7a1018" stroke-width=".2"'); }).join("") + "</g>";
      }
      case "c-xxl": { /* chaîne XXL : grosses mailles gourmette en or massif, ombres et reflets, scintillement */
        var ch = "", A2 = [108, 116], B2 = [120, 172], C2 = [132, 116];
        long(A2, B2, C2, 12).forEach(function (m) { var p3 = m.p, tr = ' transform="rotate(' + m.an.toFixed(0) + " " + p3[0].toFixed(1) + " " + p3[1].toFixed(1) + ')"';
          ch += E(p3[0].toFixed(1), (p3[1] + .8).toFixed(1), 3.8, 2.4, "none", ' stroke="#000" stroke-width="2.4" opacity=".15"' + tr) + E(p3[0].toFixed(1), p3[1].toFixed(1), 3.8, 2.4, "none", ' stroke="#8a5a00" stroke-width="2.8"' + tr) + E(p3[0].toFixed(1), p3[1].toFixed(1), 3.8, 2.4, "none", ' stroke="#ffcf3a" stroke-width="2"' + tr) +
            E(p3[0].toFixed(1), p3[1].toFixed(1), 3.8, 2.4, "none", ' stroke="#fff6c8" stroke-width=".6" stroke-dasharray="2 12"' + tr); });
        return ch + scint(126, 132, 3, "#fff", ' class="av-scint"') + scint(113, 140, 2.2, "#fff", ' class="av-scint" style="animation-delay:.7s"');
      }
      case "c-diamant": { /* collier π en diamant : chaîne de brillants, π pavé de pierres, halo */
        var pav = "";
        [[112, 143], [115.6, 143], [119.2, 143], [122.8, 143], [126.4, 143], [113, 146.6], [113, 150.2], [113, 153.8], [113, 157.4], [127, 146.6], [127, 150.2], [127, 153.8], [127, 157.4], [128.6, 161.4]].forEach(function (q) { pav += brillant(q[0], q[1], 1.6, "#bff3ff"); });
        return maillons([109, 115], [114, 136], [120, 140], 14, .55, .45, "#f4f8ff", "#7d889c", .35) + maillons([120, 140], [126, 136], [131, 115], 14, .55, .45, "#f4f8ff", "#7d889c", .35) + C(120, 152, 13, "#7fe3ff", ' opacity=".22" class="av-pulse"') +
          '<path d="M110 143H130M113 143V159M127 143V161Q127 164 130 163" fill="none" stroke="#7d889c" stroke-width="4.4" stroke-linecap="round"/>' + pav +
          scint(108, 140, 3, "#fff", ' class="av-scint"') + scint(133, 156, 2.6, "#fff", ' class="av-scint" style="animation-delay:.8s"') + scint(120, 143, 2, "#fff", ' class="av-scint" style="animation-delay:1.4s"');
      }
    }
    return "";
  }

  /* ---------------- boucles d'oreilles (repère de la tête : lobes en 66,97 et 134,97) ---------------- */
  function boucles(id, u) {
    return [66, 134].map(function (x) {
      var g = x < 100 ? -1 : 1;
      switch (id) {
        case "o-sansfil": /* écouteurs sans fil : coque blanche, grille noire, tige avec capteur */
          return E(x - g, 90, 3.4, 3.8, "#fdfdfd", ' stroke="#b8bfcc" stroke-width=".8"') + E(x - g * 1.4, 89.4, 1.6, 1.8, "#2b2f3a") + E(x - g * 1.4, 89.4, 1.6, 1.8, "none", ' stroke="#5a6070" stroke-width=".3" stroke-dasharray=".3 .3"') +
            '<rect x="' + (x - 1.4 - g) + '" y="92" width="2.8" height="9" rx="1.4" fill="#fdfdfd" stroke="#b8bfcc" stroke-width=".7"/>' + P("M" + (x - g - .6) + " 93.4V99.6", null, "#fff", .5) + '<rect x="' + (x - .7 - g) + '" y="99.6" width="1.4" height="1" rx=".4" fill="#9aa3b8"/>' + C(x - g + .6, 91.4, .35, "#2b2f3a");
        case "o-puces": /* puces argentées : brillant serti sur clou */
          return brillant(x, 97, 2.6, "#e6ebf3", "#b8bfcc");
        case "o-creoles": /* créoles dorées : anneau épais tubulaire, reflet, ombre sur le cou */
          return C(x + .6, 104.8, 6.5, "none", ' stroke="#000" stroke-width="2" opacity=".12"') + C(x, 104, 6.5, "none", ' stroke="#a87a00" stroke-width="2.8"') + C(x, 104, 6.5, "none", ' stroke="#ffcf3a" stroke-width="2"') +
            C(x, 104, 6.5, "none", ' stroke="#fff3b0" stroke-width=".7" stroke-dasharray="7 34" stroke-dashoffset="' + (g > 0 ? 18 : 6) + '"');
        case "o-etoiles": /* pendantes étoiles : chaînette, anneau, étoile à facettes */
          return maillons([x, 97.4], [x, 100], [x, 102.6], 4, .5, .35, "#ffe27a", "#a87a00", .3) + C(x, 98, .9, "#ffd76a", ' stroke="#a87a00" stroke-width=".3"') +
            etoile(x, 108, 5.5, "#ffd23f", ' stroke="#a87a00" stroke-width=".8"') + etoile(x, 108, 2.6, "#fff3b0", ' opacity=".7"') + P("M" + x + " 102.6V108M" + (x - 5.2) + " 106.3L" + x + " 108M" + (x + 5.2) + " 106.3L" + x + " 108", null, "#c88a00", .4, ' opacity=".7"') + C(x - 1.4, 106, .6, "#fff");
        case "o-perles": /* perles : clou doré, coupelle, perle nacrée */
          return C(x, 98, 1.6, "#ffd76a", ' stroke="#a87a00" stroke-width=".4"') + P("M" + (x - .4) + " 99.6V101", null, "#a87a00", .7) + P("M" + (x - 2) + " 101.2Q" + x + " 99.6 " + (x + 2) + " 101.2Z", "#ffd76a", "#a87a00", .3) + perle(x, 104.6, 4.2);
        case "o-filaires": /* écouteurs filaires : coque, embout, câble avec ombre, télécommande et jonction en Y */
          return E(x, 92, 3.4, 4.2, "#fdfdfd", ' stroke="#b8bfcc" stroke-width=".8"') + E(x - g * .6, 91.4, 1.6, 2, "#d5dbe6") +
            P("M" + x + " 96C" + (x - g * 4) + " 140 " + (x < 100 ? 94 : 106) + " 170 100 214", null, "#b8bfcc", 2.2) + P("M" + x + " 96C" + (x - g * 4) + " 140 " + (x < 100 ? 94 : 106) + " 170 100 214", null, "#fdfdfd", 1.4) +
            (g > 0 ? P("M100 214V250", null, "#b8bfcc", 2.2) + P("M100 214V250", null, "#fdfdfd", 1.4) + '<rect x="98.4" y="211" width="3.2" height="4.6" rx="1" fill="#fdfdfd" stroke="#b8bfcc" stroke-width=".5"/>' : "") +
            (g < 0 ? '<rect x="' + (x + 1.2) + '" y="132" width="3" height="9" rx="1.4" fill="#fdfdfd" stroke="#b8bfcc" stroke-width=".5" transform="rotate(-6 ' + (x + 2.7) + ' 136.5)"/>' + P("M" + (x + 2.7) + " 134.4v1M" + (x + 2.7) + " 138.4v1", null, "#9aa3b8", .6) : "");
        case "o-diamants": /* diamants : brillant serti de 4 griffes, halo, scintillement */
          return C(x, 98, 5.4, "#bff3ff", ' opacity=".25" class="av-pulse"') + brillant(x, 98, 4, "#d9f8ff", "#e6ebf3") + scint(x + 3, 95, 3.6, "#fff", ' class="av-scint" style="animation-delay:' + (x > 100 ? ".6" : "0") + 's"');
      }
      return "";
    }).join("");
  }

  /* ---------------- poignets et main (repères calculés depuis la morphologie) ---------------- */
  var ANGLE_BRAS = 6.3;
  function surPoignet(s, B, contenu) { return '<g transform="translate(' + X(s, B.sh + 6) + ' 253) rotate(' + (-s * ANGLE_BRAS) + ')">' + contenu + "</g>"; }
  /* bracelet de montre bombé (le poignet mesure 10,3 de large à cet endroit) */
  function sangle(c, lg, h) { h = h || 2.8; return P("M-5.5 " + (-h) + "Q0 " + (-h + 1.1) + " 5.5 " + (-h) + "L5.5 " + h + "Q0 " + (h + 1.1) + " -5.5 " + h + "Z", c, lg, .6) + P("M-5.5 " + (-h) + "Q0 " + (-h + 1.1) + " 5.5 " + (-h) + "L5.5 " + h + "Q0 " + (h + 1.1) + " -5.5 " + h + "Z", "url(#" + U_EN_COURS + "S)") + P("M-5 " + (-h + .5) + "Q0 " + (-h + 1.5) + " 5 " + (-h + .5), null, "#fff", .4, ' opacity=".45"'); }
  /* cadran à aiguilles (10 h 10) : lunette, index, aiguilles, trotteuse, couronne, reflet du verre */
  function cadran(r, lun, lunL, fond, idx, aig, opt) {
    opt = opt || {};
    var t = "";
    for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6, l = k % 3 ? .55 : 1; t += "M" + (Math.sin(a) * (r - 1.5)).toFixed(2) + " " + (-Math.cos(a) * (r - 1.5)).toFixed(2) + "L" + (Math.sin(a) * (r - 1.5 - l)).toFixed(2) + " " + (-Math.cos(a) * (r - 1.5 - l)).toFixed(2); }
    return '<rect x="' + (r - .2) + '" y="-.8" width="1.2" height="1.6" rx=".4" fill="' + lun + '" stroke="' + lunL + '" stroke-width=".3"/>' +
      C(0, 0, r, lun, ' stroke="' + lunL + '" stroke-width=".7"') + (opt.lunDeco || "") + C(0, 0, r - 1, fond, ' stroke="' + teinte(lunL, .2) + '" stroke-width=".25"') + (opt.fondDeco || "") +
      P(t, null, idx, .45, ' stroke-linecap="round"') + P("M0 0L" + (-(r - 1) * .42).toFixed(2) + " " + (-(r - 1) * .25).toFixed(2), null, aig, .7, ' stroke-linecap="round"') + P("M0 0L" + ((r - 1) * .6).toFixed(2) + " " + (-(r - 1) * .4).toFixed(2), null, aig, .5, ' stroke-linecap="round"') +
      P("M0 .8L0 " + (-(r - 1.4)).toFixed(2), null, opt.trot || "#e4283a", .22) + C(0, 0, .45, aig) + P("M" + (-(r - 1.2) * .7).toFixed(2) + " " + (-(r - 1.2) * .5).toFixed(2) + "A" + (r - 1.2) + " " + (r - 1.2) + " 0 0 1 " + ((r - 1.2) * .2).toFixed(2) + " " + (-(r - 1.2) * .95).toFixed(2), null, "#fff", .5, ' opacity=".6" stroke-linecap="round"');
  }
  function montre(id, u, B) {
    var c = ""; U_EN_COURS = u;
    switch (id) {
      case "m-noire": /* montre noire : bracelet cuir surpiqué, boîtier acier, cadran blanc à index */
        c = sangle("#1c1c22", "#000") + P("M-5.4 -2Q0 -1 5.4 -2M-5.4 2Q0 3 5.4 2", null, "#4a4a56", .25, ' stroke-dasharray=".5 .4"') + cadran(4.6, "#c9ccd4", "#5a6070", "#f4f4f2", "#1c1c22", "#1c1c22"); break;
      case "m-sport": /* montre de sport : bracelet caoutchouc ajouré, boîtier orange, écran à segments, boutons */
        c = sangle("#ff6a2a", "#a83a10") + [-4.4, -3.2, 3.2, 4.4].map(function (x) { return E(x, .3, .35, .5, "#a83a10"); }).join("") +
          '<rect x="-5.6" y="-2.6" width="1" height="1.4" rx=".3" fill="#c9ccd4"/><rect x="4.6" y="-2.6" width="1" height="1.4" rx=".3" fill="#c9ccd4"/><rect x="4.6" y="1.2" width="1" height="1.4" rx=".3" fill="#c9ccd4"/>' +
          C(0, 0, 4.8, "#1c1c22", ' stroke="#ff6a2a" stroke-width="1.2"') + C(0, 0, 4.8, "none", ' stroke="#ffb08a" stroke-width=".3" stroke-dasharray=".4 1.1"') + '<rect x="-3.2" y="-1.6" width="6.4" height="3.2" rx=".6" fill="#0d2a1a"/>' +
          '<text x="0" y=".3" text-anchor="middle" dominant-baseline="central" font-size="2.6" font-family="monospace" font-weight="700" fill="#3cf08a">12:30</text>' + P("M-2.4 -2.6h4.8", null, "#3cf08a", .3, ' opacity=".6"') + P("M-3 -3Q0 -4.4 3 -3", null, "#fff", .4, ' opacity=".5"'); break;
      case "m-connectee": /* montre connectée : bracelet tressé, boîtier arrondi, anneaux d'activité, couronne, bouton */
        c = sangle("#6a7bff", "#3a44a8") + P("M-5.4 -2.2L-4.4 2.4M-3.6 -2L-2.6 2.6M3.6 -2L4.6 2.6M4.4 -2.2L5.4 2.4", null, "#8a98ff", .3) +
          '<rect x="4.5" y="-2.2" width="1.1" height="1.8" rx=".5" fill="#c4cbd9"/><rect x="4.6" y=".8" width=".8" height="2" rx=".3" fill="#c4cbd9"/>' +
          '<rect x="-4.6" y="-5" width="9.2" height="10" rx="2.6" fill="#16182a" stroke="#c4cbd9" stroke-width=".9"/>' + '<rect x="-3.8" y="-4.2" width="7.6" height="8.4" rx="2" fill="#05060c"/>' +
          C(0, -.4, 2.6, "none", ' stroke="#ff4f6a" stroke-width=".6" stroke-dasharray="12 4.4" transform="rotate(-90 0 -.4)"') + C(0, -.4, 1.8, "none", ' stroke="#3cf08a" stroke-width=".6" stroke-dasharray="8 3.4" transform="rotate(-90 0 -.4)"') + C(0, -.4, 1, "none", ' stroke="#38c8ff" stroke-width=".6" stroke-dasharray="4 2.3" transform="rotate(-90 0 -.4)"') +
          '<text x="0" y="3.2" text-anchor="middle" dominant-baseline="central" font-size="1.4" font-family="sans-serif" fill="#fff">10:10</text>' + P("M-3.4 -3.8Q-1 -4.6 1.6 -4", null, "#fff", .4, ' opacity=".6"'); break;
      case "m-or": /* montre en or : bracelet à maillons, lunette cannelée, cadran champagne à chiffres romains */
        var mo = ""; for (var y = -2.4; y <= 2.6; y += 1.6) mo += '<rect x="-5.4" y="' + (y - .7) + '" width="2.2" height="1.4" rx=".3" fill="#ffcf3a" stroke="#a87a00" stroke-width=".25"/><rect x="3.2" y="' + (y - .7) + '" width="2.2" height="1.4" rx=".3" fill="#ffcf3a" stroke="#a87a00" stroke-width=".25"/>';
        c = sangle("#e0a400", "#8a6000") + mo + cadran(4.8, "#ffcf3a", "#a87a00", "#fff3d6", "#7a5200", "#5a3a00", { lunDeco: C(0, 0, 4.4, "none", ' stroke="#a87a00" stroke-width=".5" stroke-dasharray=".3 .5"'), fondDeco: '<text x="0" y="-2.3" text-anchor="middle" dominant-baseline="central" font-size="1.4" font-family="Georgia,serif" fill="#7a5200">XII</text>', trot: "#a87a00" }) + scint(4, -4, 2, "#fff", ' class="av-scint"'); break;
      case "m-diamants": /* montre à diamants : lunette sertie, cadran nacre bleu nuit, bracelet acier poli */
        var sx = ""; for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; sx += brillant(+(4.3 * Math.cos(a)).toFixed(2), +(4.3 * Math.sin(a)).toFixed(2), .75, "#e8fbff"); }
        c = sangle("#dfe6f2", "#7d889c") + P("M-4.4 -2.4V2.8M4.4 -2.4V2.8", null, "#9aa3b8", .4) + cadran(5.2, "#f4f8ff", "#8a94a8", "#1b2a5e", "#e6ebf3", "#f4f8ff", { lunDeco: sx, fondDeco: C(-1, -1, 2.4, "#5a7ad8", ' opacity=".35"'), trot: "#bff3ff" }) + scint(-4, -4, 2.6, "#fff", ' class="av-scint"') + scint(5, 3, 2, "#fff", ' class="av-scint" style="animation-delay:.6s"'); break;
    }
    return c ? surPoignet(-1, B, c) : "";
  }
  function bracelet(id, u, B) {
    var c = ""; U_EN_COURS = u;
    switch (id) {
      case "r-bresilien": { /* bracelet brésilien : fils tressés en chevrons, nœud et brins qui pendent */
        var cols = ["#e4553f", "#ffd23f", "#2fa35b", "#3b7be0"], ch = "";
        for (var x = -5.2; x < 5.4; x += 1.3) for (var r = 0; r < 4; r++) { var y = -2 + r * 1.3; ch += P("M" + x.toFixed(1) + " " + (y + .2 + .25 * (1 - Math.abs(x) / 5.4)).toFixed(2) + "l.65 .5l.65 -.5", null, cols[(r + Math.round((x + 5.2) / 1.3)) % 4], .7, ' stroke-linecap="round"'); }
        c = P("M-5.5 -2.4Q0 -1.3 5.5 -2.4L5.5 2.6Q0 3.7 -5.5 2.6Z", "#5a4a3a") + ch + P("M-5.5 -2.4Q0 -1.3 5.5 -2.4L5.5 2.6Q0 3.7 -5.5 2.6Z", "url(#" + u + "S)") + C(4.6, 2.4, 1, "#e4553f", ' stroke="#a83a20" stroke-width=".3"') + P("M4.6 3l1 4.4M4.2 3.2l.2 4.6M5 3l1.8 3.8", null, "#e4553f", .5, ' stroke-linecap="round"') + P("M4.4 3.2l.6 4", null, "#ffd23f", .4); break;
      }
      case "r-perles": /* bracelet de perles de verre : couleurs pastel, reflets, élastique */
        var pc = ["#ffb3c6", "#b8e6ff", "#fff3b0", "#c7f0c2", "#e0c8ff"], k2 = 0;
        for (var i = -4.6; i <= 4.7; i += 2.3) { var py = (.25 * (4.6 - Math.abs(i)) / 4.6 * 2), co = pc[k2++ % 5]; c += C(i.toFixed(1), py.toFixed(2), 1.35, co, ' stroke="' + teinte(co, -0.35) + '" stroke-width=".35"') + C((i + .3).toFixed(1), (py + .4).toFixed(2), .7, teinte(co, -0.1), ' opacity=".6"') + C((i - .45).toFixed(1), (py - .5).toFixed(2), .38, "#fff"); }
        break;
      case "r-argent": /* jonc d'argent : métal poli, gravure en vague, reflet net */
        c = sangle("#d5dbe6", "#7d889c", 1.6) + P("M-4.6 .3q.8 -.9 1.6 0t1.6 0 1.6 0 1.6 0 1.6 0", null, "#8a94a8", .35) + P("M-4 -.9Q0 -.3 3 -.9", null, "#fff", .8) + P("M-5.2 1.4Q0 2.4 5.2 1.4", null, "#5a6274", .3, ' opacity=".6"'); break;
      case "r-gourmette": /* gourmette en or : mailles plates, plaque gravée π, reflet */
        var gm = ""; for (var j = -5.2; j <= 5.3; j += .95) gm += E(j.toFixed(2), (.3 * (1 - Math.abs(j) / 5)).toFixed(2), .7, 1.25, "#ffcf3a", ' stroke="#8a5a00" stroke-width=".3" transform="rotate(35 ' + j.toFixed(2) + ' 0)"');
        c = gm + '<rect x="-2.6" y="-1.6" width="5.2" height="3.4" rx=".8" fill="#ffd76a" stroke="#8a5a00" stroke-width=".35"/>' + P("M-.9 -.4H.9M-.5 -.4V1M.5 -.4V.8Q.55 1.05 .9 1", null, "#8a5a00", .3, ' stroke-linecap="round"') + P("M-2 -1Q0 -1.5 2 -1", null, "#fff6c8", .4) + scint(5, -3.5, 2, "#fff", ' class="av-scint"'); break;
      case "r-chouchou": /* chouchou en velours : fronces ombrées, reflets doux */
        var fr = ""; for (var q = -5.6; q <= 5.6; q += 1.4) fr += "M" + q.toFixed(1) + " -1.6q.4 1.6 0 3.4";
        c = P("M-6.3 0q1.05-3.2 2.1 0t2.1 0 2.1 0 2.1 0 2.1 0 2.1 0", null, "#b84478", 5.6) + P("M-6.3 0q1.05-3.2 2.1 0t2.1 0 2.1 0 2.1 0 2.1 0 2.1 0", null, "#ff9fc6", 4.2) + P(fr, null, "#c8508a", .4, ' opacity=".3"') + P("M-6.3 -.6q1.05-3.2 2.1 0t2.1 0 2.1 0 2.1 0 2.1 0 2.1 0", null, "#ffd1e4", .9, ' opacity=".8"'); break;
      case "r-stack": /* stack de perles dorées : trois rangs (or, nacre, or) et une breloque π */
        [-2.4, 0, 2.4].forEach(function (y) { for (var i2 = -4.8; i2 <= 4.9; i2 += 1.6) { var yy = (y + .5 * (1 - Math.abs(i2) / 4.8)); c += y ? C(i2.toFixed(1), yy.toFixed(2), .85, "#ffcf3a", ' stroke="#a87a00" stroke-width=".25"') + C((i2 - .3).toFixed(1), (yy - .3).toFixed(2), .25, "#fff6c8") : perle(+i2.toFixed(1), +yy.toFixed(2), .85); } });
        c += P("M2 3.2v1", null, "#a87a00", .3) + C(2, 5, 1.2, "#ffd76a", ' stroke="#a87a00" stroke-width=".3"') + P("M1.3 4.6h1.4M1.6 4.6v1.2M2.4 4.6v1.1", null, "#8a5a00", .25); break;
      case "r-arcenciel": /* bracelet arc-en-ciel : perles de verre multicolores qui changent de teinte, halo pulsé */
        var rc = ["#ff4f6a", "#ffb02e", "#ffd23f", "#3cd67a", "#38a8ff", "#a05aff"], bb = "";
        for (var n2 = 0; n2 < 6; n2++) { var x2 = -4.6 + n2 * 1.84, y2 = .3 * (1 - Math.abs(x2) / 4.6); bb += C(x2.toFixed(2), y2.toFixed(2), 1.15, rc[n2], ' stroke="' + teinte(rc[n2], -0.4) + '" stroke-width=".3"') + C((x2 - .35).toFixed(2), (y2 - .4).toFixed(2), .35, "#fff"); }
        c = '<g class="av-teinte">' + sangle("#ffe6f0", "#c47aa0", 2.2) + bb + "</g>" + P("M-5.5 -2.2Q0 -1.1 5.5 -2.2L5.5 2.2Q0 3.3 -5.5 2.2Z", "none", null, 0, ' stroke="#fff" stroke-width="2.4" opacity=".25" class="av-pulse"') + scint(5.4, -3, 1.8, "#fff", ' class="av-scint"'); break;
    }
    return c ? surPoignet(1, B, c) : "";
  }
  /* anneau sur un doigt (annulaire : x de 0,6 à 3,6 dans le repère de la main) ; dx décale d'un doigt */
  function anneau(c, lg, y, h, dx) { y = y || 28; h = h || 1.5; dx = dx || 0; var a = .5 + dx, b = 3.7 + dx; return P("M" + a + " " + y + "Q" + ((a + b) / 2) + " " + (y + .8) + " " + b + " " + y + "L" + b + " " + (y + h) + "Q" + ((a + b) / 2) + " " + (y + h + .8) + " " + a + " " + (y + h) + "Z", c, lg, .35) + P("M" + (a + .5) + " " + (y + .35) + "H" + (b - 1), null, "#fff", .35, ' opacity=".8"') + P("M" + (a + .3) + " " + (y + h - .15) + "Q" + ((a + b) / 2) + " " + (y + h + .5) + " " + (b - .3) + " " + (y + h - .15), null, lg, .25, ' opacity=".7"'); }
  /* bague : annulaire de la main droite (repère local de la main) */
  function bague(id, u, B) {
    var c = "";
    switch (id) {
      case "g-argent": c = anneau("#dfe4ee", "#7d889c"); break;
      case "g-or": c = anneau("#ffcf3a", "#a87a00") + P("M1.2 28.9H3", null, "#fff6c8", .25, ' opacity=".8"'); break;
      case "g-saphir": c = anneau("#e6ebf3", "#7d889c") + [[.8, 26.9], [3.4, 26.9], [.8, 29.1], [3.4, 29.1]].map(function (q) { return C(q[0], q[1], .3, "#e6ebf3", ' stroke="#7d889c" stroke-width=".1"'); }).join("") + gemme(2.1, 28, 1.6, "#2f5bd8"); break;
      case "g-chevaliere": c = anneau("#ffcf3a", "#a87a00") + '<rect x=".2" y="26.4" width="3.8" height="3.4" rx=".9" fill="#ffcf3a" stroke="#a87a00" stroke-width=".4"/><rect x=".6" y="26.8" width="3" height="2.6" rx=".6" fill="#f2b800"/>' +
        P("M1.2 27.4H3M1.6 27.4V29M2.5 27.4V28.8Q2.55 29.05 2.9 29", null, "#7a5200", .3, ' stroke-linecap="round"') + P("M.6 26.7H3.2", null, "#fff6c8", .3); break;
      case "g-empilees": c = anneau("#ffcf3a", "#a87a00", 27.9, .9) + anneau("#dfe4ee", "#7d889c", 29, .9) + anneau("#ffcf3a", "#a87a00", 27.5, .9, -2.6) + anneau("#ffcf3a", "#a87a00", 29.5, .8, 3) + C(2.1, 28.3, .35, "#fff", ' stroke="#9aa3b8" stroke-width=".1"') + C(-.5, 27.9, .3, "#e4283a"); break;
      case "g-diamant": c = anneau("#e6ebf3", "#7d889c") + P("M1.2 27.6L1.5 25.9M3 27.6L2.7 25.9", null, "#c9ccd4", .35) + brillant(2.1, 26.4, 1.6, "#d9f8ff", "#e6ebf3") + scint(4.2, 24, 2.6, "#fff", ' class="av-scint"'); break;
    }
    return c ? '<g transform="translate(' + X(1, B.sh + 6.5) + ' 252) scale(1.08)">' + c + "</g>" : "";
  }

  /* ---------------- cheveux ---------------- */

  /* ---------------- visage ---------------- */

  /* ---------------- tête ---------------- */
  function tete(id, u, ch) {
    /* kit des couvre-chefs (repère de la tête) */
    var PQ = ' stroke-dasharray="1.4 1"';
    function motif(k, w, h, inner, tr) { return '<pattern id="' + u + k + '" width="' + w + '" height="' + h + '" patternUnits="userSpaceOnUse"' + (tr ? ' patternTransform="' + tr + '"' : "") + ">" + inner + "</pattern>"; }
    function dans(k, d, inner) { return '<clipPath id="' + u + k + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + u + k + ')">' + inner + "</g>"; }
    function plein(k) { return '<rect x="20" y="-20" width="160" height="160" fill="url(#' + u + k + ')"/>'; }
    /* maille jersey : petits V superposés */
    function maille(k, c) { return motif(k, 3.6, 3.2, '<path d="M.3 .2L1.8 2.8L3.3 .2" fill="none" stroke="' + teinte(c, -0.28) + '" stroke-width=".55"/><path d="M.6 .1L1.8 2.2" stroke="#fff" stroke-width=".4" opacity=".25"/>'); }
    /* côtes verticales serrées */
    function cotes(x0, x1, y0, y1, c, pas) { var a = "", b = ""; for (var x = x0; x <= x1; x += (pas || 2.4)) { a += "M" + x.toFixed(1) + " " + y0 + "V" + y1; b += "M" + (x + .9).toFixed(1) + " " + y0 + "V" + y1; } return P(a, null, teinte(c, -0.3), .9, ' opacity=".75"') + P(b, null, "#fff", .5, ' opacity=".22"'); }
    /* pompon duveteux : fils qui rayonnent */
    function rd(k) { var x = Math.sin(k * 12.9898 + 7.3) * 43758.5453; return x - Math.floor(x); }
    /* pompon duveteux : contour bosselé, mèches courtes au hasard, ombre en bas */
    function pompon(x, y, r, c) {
      var bo = "", f = "", g = "", k;
      for (k = 0; k < 16; k++) { var a = k * Math.PI / 8, rr = r * (.92 + rd(k) * .16); bo += (k ? "L" : "M") + (x + Math.cos(a) * rr).toFixed(1) + " " + (y + Math.sin(a) * rr).toFixed(1); }
      for (k = 0; k < 26; k++) { var a2 = rd(k + 30) * 6.283, r0 = r * (.3 + rd(k + 60) * .5), l = 1.4 + rd(k + 90) * 2.2, x0 = x + Math.cos(a2) * r0, y0 = y + Math.sin(a2) * r0;
        (k % 3 ? f : (g += "")) ; var seg = "M" + x0.toFixed(1) + " " + y0.toFixed(1) + "q" + (Math.cos(a2 + 1) * 1.2).toFixed(1) + " " + (Math.sin(a2 + 1) * 1.2).toFixed(1) + " " + (Math.cos(a2) * l).toFixed(1) + " " + (Math.sin(a2) * l).toFixed(1);
        if (k % 3) f += seg; else g += seg; }
      return P(bo + "Z", c, teinte(c, -0.22), .8, ' stroke-linejoin="round"') + C(x + r * .15, y + r * .25, r * .8, "#000", ' opacity=".06"') + P(f, null, teinte(c, -0.12), .7, ' stroke-linecap="round" opacity=".8"') + P(g, null, "#fff", .8, ' stroke-linecap="round" opacity=".9"') + C(x - r * .3, y - r * .35, r * .3, "#fff", ' opacity=".4"');
    }
    /* fourrure blanche : bord bosselé + bouclettes au hasard */
    function fourrure(d, y0, y1, x0, x1) {
      var b = "", m = "", n = 0;
      for (var x = x0; x <= x1; x += 3.2) { var t = (x - x0) / (x1 - x0), cb = Math.pow(Math.abs(t - .5) * 2, 2) * 3; n++;
        b += C(x.toFixed(1), (y0 + cb - 1.4 + rd(n) * 1.2).toFixed(1), 2.3 + rd(n + 9) * .8, "#f8f6f2") + C(x.toFixed(1), (y1 + cb + .4 + rd(n + 4)).toFixed(1), 2.3 + rd(n + 19) * .8, "#f8f6f2");
        if (rd(n + 40) < .35) m += "M" + (x + rd(n) * 2).toFixed(1) + " " + (y0 + 3 + rd(n + 50) * 9).toFixed(1) + "a1.3 1.3 0 1 1 1.6 1.2"; }
      return P(d, "#f8f6f2", "#cfc8be", 1.1) + b + P(m, null, "#e2dcd2", .5, ' stroke-linecap="round"');
    }
    function couture(d, c, w) { return P(d, null, c, w || .6, PQ); }
    /* œillet d'aération brodé */
    function oeillet(x, y, c) { return C(x, y, 1.5, teinte(c, -0.15), ' stroke="' + teinte(c, -0.45) + '" stroke-width=".7"') + C(x, y, .6, "#000", ' opacity=".55"'); }
    /* casquette : 6 pans surpiqués, œillets, bouton */
    function calotte(c, l, d) {
      return P(d, c, l, 1.3) + P("M100 27v34M82 31q-8 14-10 34M118 31q8 14 10 34", null, teinte(c, -0.22), 1.3) +
        couture("M101.8 29v31M98.2 29v31M84 32q-7.6 14 -9.4 33M120 32q7.6 14 9.4 33M80.4 31.4q-8 13.6 -10.2 33M116 31.4q8 13.6 10.2 33", teinte(c, -0.3), .5) +
        oeillet(87, 38, c) + oeillet(113, 38, c) + P("M70 50Q76 34 92 29", null, "#fff", 2.2, ' opacity=".22" stroke-linecap="round"');
    }
    function feuille(x, y, l, w, an, c, lg) {
      var d = "M" + (-l) + " 0Q" + (-l * .2) + " " + (-w) + " " + l + " 0Q" + (-l * .2) + " " + w + " " + (-l) + " 0Z";
      return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + an.toFixed(0) + ')">' + P(d, c, lg, .7) + P("M" + (-l * .85) + " 0Q0 -.6 " + (l * .85) + " 0", null, lg, .5) + P("M" + (-l * .3) + " -.3l" + (l * .25) + " " + (-w * .55) + "M" + (l * .2) + " -.2l" + (l * .22) + " " + (-w * .45) + "M" + (-l * .3) + " .3l" + (l * .25) + " " + (w * .55) + "M" + (l * .2) + " .2l" + (l * .22) + " " + (w * .45), null, lg, .3, ' opacity=".7"') + "</g>";
    }
    function fleur(x, y, r, c, coeur, n) {
      var s = "", i, a;
      n = n || 5;
      for (i = 0; i < n; i++) { a = i * 2 * Math.PI / n - Math.PI / 2;
        var px = x + Math.cos(a) * r * .62, py = y + Math.sin(a) * r * .62;
        s += E(px.toFixed(1), py.toFixed(1), (r * .5).toFixed(2), (r * .36).toFixed(2), c, ' stroke="' + teinte(c === "#ffffff" ? "#dcdcdc" : c, -0.3) + '" stroke-width=".5" transform="rotate(' + (a * 180 / Math.PI).toFixed(0) + " " + px.toFixed(1) + " " + py.toFixed(1) + ')"') +
          P("M" + (x + Math.cos(a) * r * .3).toFixed(1) + " " + (y + Math.sin(a) * r * .3).toFixed(1) + "L" + (x + Math.cos(a) * r * .85).toFixed(1) + " " + (y + Math.sin(a) * r * .85).toFixed(1), null, teinte(c === "#ffffff" ? "#dcdcdc" : c, -0.22), .4, ' opacity=".7"'); }
      s += C(x, y, r * .3, coeur, ' stroke="' + teinte(coeur, -0.3) + '" stroke-width=".4"');
      for (i = 0; i < 5; i++) { a = i * 1.26; s += C((x + Math.cos(a) * r * .15).toFixed(2), (y + Math.sin(a) * r * .15).toFixed(2), .35, teinte(coeur, -0.4)); }
      return s + C(x - r * .1, y - r * .12, r * .1, "#fff", ' opacity=".7"');
    }
    switch (id) {
      case "t-gaming": { /* casque gaming : arceau matelassé surpiqué, coussinets en mesh, anneaux RGB, micro articulé à bonnette */
        var me = motif("gm", 1.6, 1.6, '<circle cx=".8" cy=".8" r=".45" fill="#000" opacity=".5"/>');
        return "<defs>" + me + "</defs>" + P("M63 82C58 34 142 34 137 82", null, "#0c0d10", 8.4) + P("M63 82C58 34 142 34 137 82", null, "#26282f", 6.6) + P("M66 76C63 40 137 40 134 76", null, "#ff3cac", 1.8, ' class="av-teinte"') +
          P("M72 52C84 36 116 36 128 52", null, "#3a3d48", 4.4, ' stroke-linecap="round"') + P("M72 52C84 36 116 36 128 52", null, "#5a5e6c", .5, PQ) + P("M80 44l1.4 2M90 39.6l.8 2.2M100 38.4v2.4M110 39.6l-.8 2.2M120 44l-1.4 2", null, "#15161a", .8) +
          [54, 131].map(function (x) { return '<rect x="' + x + '" y="74" width="15" height="28" rx="6" fill="#2b2d34" stroke="#0c0d10" stroke-width="1.2"/>' + '<rect x="' + (x + 2.4) + '" y="77" width="10.2" height="22" rx="4.4" fill="url(#' + u + 'gm)"/>' + P("M" + (x + 2) + " 77.6Q" + (x + 7.5) + " 75.4 " + (x + 13) + " 77.6", null, "#5a5e6c", .7); }).join("") +
          '<g class="av-teinte">' + E(61.5, 88, 3.4, 9, "none", ' stroke="#2be0ff" stroke-width="1.6"') + E(138.5, 88, 3.4, 9, "none", ' stroke="#2be0ff" stroke-width="1.6"') + E(61.5, 88, 5, 11, "none", ' stroke="#2be0ff" stroke-width="3" opacity=".25"') + "</g>" +
          P("M138.6 85.4H140.4M139.5 85.4V90.4M141.6 85.4V89.8Q141.7 90.4 142.4 90.3", null, "#e6ebf3", .7, ' stroke-linecap="round"') +
          P("M61 100Q64 114 84 112", null, "#0c0d10", 3) + P("M61 100Q64 114 84 112", null, "#3a3d48", 1.8) + C(63.4, 106, 1.3, "#2b2d34", ' stroke="#0c0d10" stroke-width=".5"') +
          E(87, 111.6, 3.6, 2.6, "#2b2d34", ' stroke="#0c0d10" stroke-width=".6"') + [[85.4, 110.6], [87, 110.4], [88.6, 110.6], [86.2, 112.2], [87.8, 112.2]].map(function (q) { return C(q[0], q[1], .35, "#5a5e6c"); }).join("") + C(84.4, 111.6, .5, "#ff3cac", ' class="av-teinte"');
      }
      case "t-pecheur": { /* bonnet de pêcheur : côtes 2x2, revers épais, couronne courte, étiquette tissée */
        var pc = "#e05a2a", pl = "#7a2a10", dome = "M67 58C66 36 82 27 100 27C118 27 134 36 133 58Z", rev = "M64 50Q100 42 136 50L136 62Q100 54 64 62Z";
        return P(dome, pc, pl, 1.3) + dans("pd", dome, cotes(66, 134, 24, 60, pc, 2.6) + P("M70 40Q100 22 130 40", null, "#fff", 3, ' opacity=".12"')) + P("M76 34Q100 25 124 34", null, teinte(pc, -0.2), .8, ' opacity=".7"') +
          P(rev, teinte(pc, -0.08), pl, 1.3) + dans("pr", rev, cotes(64, 136, 42, 64, pc, 2.6)) + P("M64.4 50.8Q100 42.8 135.6 50.8", null, "#fff", .9, ' opacity=".35"') + P("M64 62Q100 54 136 62", null, "#000", 2, ' opacity=".18"') +
          '<rect x="118.4" y="51.4" width="8" height="5.6" rx=".6" fill="#f4efe4" stroke="#9a8a6a" stroke-width=".4" transform="rotate(10 122.4 54.2)"/>' + P("M119.8 53.6h5.2M120.2 55.2h4", null, "#2f4a7a", .5, ' transform="rotate(10 122.4 54.2)"');
      }
      case "t-bandana": { /* bandana : motif cachemire, frise de bord, nœud et pans plissés */
        var bc = "#c8283a", bl = "#6e1018", dB = "M64 64C63 36 82 26 100 26C118 26 137 36 136 64Q100 54 64 64Z", pz = "";
        function cachemire(x, y, s, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ") scale(" + s + ')">' + P("M0 4C-4 4 -5 -1 -2 -3C1 -5 5 -3 4 1C3.4 3 2 4 0 4ZM-1 -3.2Q-3 -6 -.6 -7.4", null, "#fff", .9) + C(.4, 0, 1.2, "#fff") + C(-1.8, 2.8, .45, "#fff") + C(2.6, 2.6, .45, "#fff") + "</g>"; }
        [[78, 42, 1, -20], [96, 34, 1.1, 15], [116, 37, .95, 40], [86, 54, .9, 70], [106, 48, 1, -30], [126, 52, .9, 10], [72, 58, .7, 30], [112, 30, .6, 0], [130, 42, .6, 60]].forEach(function (q) { pz += cachemire(q[0], q[1], q[2], q[3]); });
        for (var dt = 0; dt < 18; dt++) pz += C(70 + (dt * 23) % 62, 30 + (dt * 17) % 28, .6, "#fff", ' opacity=".8"');
        return P("M134 58Q146 54 151 66Q142 67 136 62Z", bc, bl, 1.1) + P("M135 60Q145 70 142 82Q136 75 134 64Z", "#b02030", bl, 1.1) + P("M137 63Q141 70 140 77M140 60Q145 62 148 65", null, bl, .5, ' opacity=".6"') +
          P(dB, bc, bl, 1.3) + dans("bd", dB, '<g opacity=".88">' + pz + "</g>" + P("M62 61Q100 51 138 61", null, "#fff", 2.6, ' opacity=".9"') + P("M62 61Q100 51 138 61", null, bc, 1, ' stroke-dasharray="1.2 1.2"') + P("M74 40Q86 50 84 60M116 34Q112 46 118 58", null, "#000", 1.8, ' opacity=".14"')) +
          P("M64 62Q100 52 136 62", null, bl, 1.6) + E(136, 61, 3.4, 3, "#b02030", ' stroke="' + bl + '" stroke-width="1"') + P("M134.4 60Q136 58.6 137.8 60", null, "#fff", .6, ' opacity=".5"');
      }
      case "t-pixel": { /* casquette 8 bits : damier, ombres et reflets en pixels, visière en escalier */
        var cr = "M64 68C64 37 82 26 100 26C118 26 136 37 136 68Q100 60 64 68Z", px = "";
        for (var py = 0; py < 6; py++) for (var pxx = 0; pxx < 9; pxx++) {
          var x = 64 + pxx * 8, y = 26 + py * 8;
          if ((pxx + py) % 2) px += '<rect x="' + x + '" y="' + y + '" width="8" height="8" fill="#ff5ab4" opacity=".55"/>';
          if (pxx > 5) px += '<rect x="' + x + '" y="' + y + '" width="8" height="8" fill="#000" opacity=".16"/>';
          if (pxx < 3 && py < 3) px += '<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="2" height="2" fill="#fff" opacity=".55"/>';
        }
        return P(cr, "#7a3cff", "#2e1470", 1.3) + dans("pc", cr, px) + '<rect x="94" y="38" width="12" height="12" fill="#fff"/><rect x="97" y="41" width="6" height="6" fill="#7a3cff"/><rect x="94" y="38" width="3" height="3" fill="#2be0ff"/>' +
          P("M62 67H138V72H134V76H66V72H62Z", "#2be0ff", "#0a5a6a", 1.2) + '<rect x="66" y="72" width="68" height="4" fill="#0a8aa6" opacity=".7"/><rect x="62" y="67" width="76" height="1.8" fill="#bff6ff" opacity=".8"/>' +
          '<rect x="98" y="22" width="4" height="4" fill="#2e1470"/><rect x="98" y="22" width="2" height="2" fill="#a882ff"/>';
      }
      case "t-masque": { /* masque de ski : sangle à motifs, mousse à aérations, écran iridescent avec reflet de montagnes */
        var mq = '<linearGradient id="' + u + 'mq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5ab4"/><stop offset=".5" stop-color="#ffb02e"/><stop offset="1" stop-color="#2be0ff"/></linearGradient>';
        var ecran = "M75 48Q100 42 125 48Q128 53 125 57Q117 61 109 57Q100 53 91 57Q83 61 75 57Q72 53 75 48Z";
        return "<defs>" + mq + "</defs>" + P("M62 59Q100 49 138 59", null, "#1c1f27", 5.6) + P("M62 59Q100 49 138 59", null, "#ff5ab4", 1, ' stroke-dasharray="3 2.4" stroke-dashoffset="1"') + P("M62 59Q100 49 138 59", null, "#2be0ff", 1, ' stroke-dasharray="2.4 3"') +
          '<rect x="64" y="53.6" width="5" height="6" rx="1" fill="#9aa3b8" stroke="#1c1f27" stroke-width=".5" transform="rotate(-14 66.5 56.6)"/><rect x="131" y="53.6" width="5" height="6" rx="1" fill="#9aa3b8" stroke="#1c1f27" stroke-width=".5" transform="rotate(14 133.5 56.6)"/>' +
          P("M72 46Q100 38 128 46Q133 52 129 60Q118 66 108 60Q100 56 92 60Q82 66 71 60Q67 52 72 46Z", "#2b2f3a", "#111216", 1.2) + P("M79 46.2h4M87 45.0h4M95 44.4h4M103 44.5h4M111 45.3h4M119 46.6h4", null, "#111216", 1.1, ' stroke-linecap="round"') +
          P(ecran, "url(#" + u + 'mq)') + dans("mq2", ecran, P("M72 60L82 52L88 56L96 48L104 55L110 51L120 58L128 52V64H72Z", "#fff", null, 0, ' opacity=".28"') + P("M94 50l2 -2l2 2", null, "#fff", .7, ' opacity=".7"')) +
          P(ecran, null, "#fff", .5, ' opacity=".5"') + P("M80 48Q92 45 100 46", null, "#fff", 1.6, ' opacity=".75" stroke-linecap="round"') + P("M84 51l3 -1.2", null, "#fff", 1, ' opacity=".6" stroke-linecap="round"');
      }
      case "t-fleurs": { /* couronne de fleurs : liane tressée, fleurs à pétales nervurés, feuilles, gypsophile */
        var fls = "", fe = "", gy = "", cols = ["#ff8fc0", "#ffd23f", "#ffffff", "#c7a6ff", "#ff8fc0", "#ffd23f", "#ffffff"];
        for (var q = 0; q < 7; q++) {
          var tt = q / 6, ang2 = Math.PI * (1.05 + .9 * tt), fx = 100 + 37 * Math.cos(ang2), fy = 64 + 30 * Math.sin(ang2);
          fe += feuille(fx - 6, fy + 2.4, 4.6, 2.2, -30 + q * 12, "#5fae5a", "#2f6a2a") + feuille(fx + 5.6, fy + 3, 4, 1.9, 30 + q * 8, "#4f9a4a", "#2f6a2a");
          fls += fleur(fx, fy, q % 2 ? 6.4 : 7.4, cols[q], q % 2 ? "#ff9f1a" : "#ffd84a");
          if (q < 6) { var gx = 100 + 37 * Math.cos(ang2 + .25), gyy = 64 + 30 * Math.sin(ang2 + .25); gy += C(gx.toFixed(1), (gyy - 3).toFixed(1), 1, "#fff", ' stroke="#d9d4cc" stroke-width=".3"') + C((gx + 1.8).toFixed(1), (gyy - 1.4).toFixed(1), .8, "#fff", ' stroke="#d9d4cc" stroke-width=".3"'); }
        }
        return P("M63 66C66 40 134 40 137 66", null, "#3e7a2e", 2.6) + P("M63 66C66 40 134 40 137 66", null, "#7ab85a", 1, ' stroke-dasharray="2 1.6"') + fe + gy + fls;
      }
      case "t-diademe": { /* diadème de conte : filigrane d'or, perles, pierre bleue taillée, roses */
        var dd = '<linearGradient id="' + u + 'ddt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#d9b44a"/></linearGradient>', pr = "";
        for (var k = 0; k < 13; k++) { var t = k / 12, x = 72 + t * 56, y = 58 - Math.sin(t * Math.PI) * 8.6; pr += C(x.toFixed(1), y.toFixed(1), 1.1, "#fbf7ee", ' stroke="#c9bfa9" stroke-width=".35"') + C((x - .35).toFixed(1), (y - .35).toFixed(1), .35, "#fff"); }
        return "<defs>" + dd + "</defs>" + P("M70 56Q100 44 130 56L128 60Q100 49 72 60Z", "url(#" + u + 'ddt)', "#a88a2a", .9) + pr +
          P("M84 50L88 40L93 47L100 30L107 47L112 40L116 50Q100 45 84 50Z", "url(#" + u + 'ddt)', "#a88a2a", 1) +
          P("M90 47.6Q88.6 43.6 90.8 42.4Q92.4 44 91.4 46M110 47.6Q111.4 43.6 109.2 42.4Q107.6 44 108.6 46M96 44Q94 38 97.6 36M104 44Q106 38 102.4 36", null, "#a88a2a", .6) +
          P("M100 35.4l3.6 6.2-3.6 5.2-3.6-5.2z", "#5fc8f0", "#2a6a90", .7) + P("M100 35.4L100 46.8M96.4 41.6H103.6M100 35.4L98 41.6L100 46.8L102 41.6Z", null, "#d9f6ff", .4, ' opacity=".8"') + C(98.8, 39.4, .6, "#fff") +
          C(88, 44, 1.9, "#ffb3d0", ' stroke="#c43c76" stroke-width=".5"') + C(112, 44, 1.9, "#ffb3d0", ' stroke="#c43c76" stroke-width=".5"') + P("M87.2 43.6q.8 -.8 1.6 0M111.2 43.6q.8 -.8 1.6 0", null, "#c43c76", .4) +
          C(100, 30, 1.7, "#fbf7ee", ' stroke="#c9bfa9" stroke-width=".4"') + C(88, 40, 1, "#fbf7ee") + C(112, 40, 1, "#fbf7ee") +
          scint(106, 34, 3, "#fff", ' class="av-scint"') + scint(84, 48, 2.2, "#fff", ' class="av-scint" style="animation-delay:.8s"') + scint(122, 52, 1.8, "#fff", ' class="av-scint" style="animation-delay:1.3s"');
      }
      case "t-bandeau": { /* bandeau éponge : bouclette, deux rayures, π brodé, surpiqûres */
        var bdD = "M65 64Q100 50 135 64L135 74Q100 60 65 74Z";
        var ep = motif("ep", 1.8, 1.8, '<circle cx=".9" cy=".9" r=".55" fill="none" stroke="#c9cfdb" stroke-width=".35"/>');
        return "<defs>" + ep + "</defs>" + P(bdD, "#fbfbfb", "#1f2a44", 1.3) + dans("bdc", bdD, plein("ep") + P("M66 67.5Q100 54 134 67.5", null, "#e4553f", 2.2) + P("M66 71Q100 57.5 134 71", null, "#3b7be0", 2.2) + P("M66 61Q100 48 134 61", null, "#000", 2.6, ' opacity=".08"')) +
          couture("M66 65.6Q100 52 134 65.6M66 72.8Q100 59.2 134 72.8", "#9aa3b8", .45) + P("M96.6 61.2H101.6M97.8 61.2V64.6M100.2 61.2V64Q100.3 64.6 101.2 64.4", null, "#1f2a44", .8, ' stroke-linecap="round"');
      }
      case "t-bonnet": { /* bonnet : jersey en V, torsades, revers côtelé, écusson cuir, pompon duveteux */
        var bc2 = "#e05a4a", bl2 = "#7a241c", dome2 = "M62 72C60 36 80 20 100 20C120 20 140 36 138 72Z", rv = "M59 66Q100 57 141 66L142 80Q100 71 58 80Z";
        return "<defs>" + maille("bn", bc2) + "</defs>" + P(dome2, bc2, bl2, 1.3) + dans("bnc", dome2, plein("bn") + P("M80 26l-4 40M120 26l4 40", null, teinte(bc2, -0.25), 3.4) + P("M80 26l-4 40M120 26l4 40", null, teinte(bc2, 0.1), 1.4, ' stroke-dasharray="2.4 2"') +
            P("M100 21v44", null, teinte(bc2, -0.25), 4) + P("M98.6 22q3 3 0 6q-3 3 0 6q3 3 0 6q-3 3 0 6q3 3 0 6q-3 3 0 6q3 3 0 6", null, teinte(bc2, 0.15), 1.2) + P("M101.4 22q-3 3 0 6q3 3 0 6q-3 3 0 6q3 3 0 6q-3 3 0 6q3 3 0 6q-3 3 0 6", null, teinte(bc2, -0.1), 1.2) +
            P("M68 56Q72 34 92 24", null, "#fff", 3, ' opacity=".14" stroke-linecap="round"') + P("M132 56Q130 40 118 28", null, "#000", 3, ' opacity=".12" stroke-linecap="round"')) +
          P(rv, "#c4463a", bl2, 1.3) + dans("bnr", rv, cotes(58, 142, 54, 82, "#c4463a", 2.5)) + P("M59.4 66.8Q100 57.8 140.6 66.8", null, "#fff", 1, ' opacity=".4"') + P("M58 80Q100 71 142 80", null, "#000", 2, ' opacity=".15"') +
          '<rect x="122" y="66" width="10" height="7" rx="1.6" fill="#a8703e" stroke="#5a3a1e" stroke-width=".6" transform="rotate(8 127 69.5)"/>' + couture("M123.4 67.6h7.2v4h-7.2z", "#f0d6b0", .4).replace("/>", ' transform="rotate(8 127 69.5)"/>') +
          pompon(100, 18, 10, "#f6efe6");
      }
      case "t-casquette": { /* casquette : pans surpiqués, œillets, bouton, π brodé, visière à 5 piqûres */
        var cc = "#2f6fd0", cl = "#16336a", vis = "M62 67Q100 57 138 67Q133 80 100 78Q67 80 62 67Z";
        return calotte(cc, cl, "M64 68C64 37 82 26 100 26C118 26 136 37 136 68Q100 60 64 68Z") +
          P("M93.6 44.4H106.4M96.4 44.4V53.4M103.4 44.4V52Q103.6 53.6 105.6 53.2", null, "#fff", 1.6, ' stroke-linecap="round"') + P("M93.6 44.4H106.4M96.4 44.4V53.4M103.4 44.4V52Q103.6 53.6 105.6 53.2", null, cl, .4, ' stroke-linecap="round" opacity=".4"') +
          P(vis, "#1f4c9a", cl, 1.3) + couture("M66 68.8Q100 60.4 134 68.8M70 71.6Q100 64.2 130 71.6M74 74.2Q100 68 126 74.2", "#5a8ae0", .5) +
          P("M64 67.4Q100 58.4 136 67.4", null, "#fff", .8, ' opacity=".35"') + P("M66 74Q100 81 134 74", null, "#000", 1.6, ' opacity=".2"') + C(100, 27, 3.5, "#1f4c9a", ' stroke="' + cl + '" stroke-width=".6"') + C(99, 26, 1, "#fff", ' opacity=".4"');
      }
      case "t-envers": { /* casquette à l'envers : pans, œillets, ouverture arrière, patte réglable à pressions */
        var ec = "#2b2f3a", el = "#0e1016";
        return calotte(ec, el, "M64 70C64 37 82 26 100 26C118 26 136 37 136 70Q100 63 64 70Z") +
          P("M88 68Q88 54 100 54Q112 54 112 68Z", ch || "#3a2a22", el, 1.1) + P("M88 68Q88 54 100 54Q112 54 112 68", null, "#000", 2.2, ' opacity=".3"') + couture("M86.4 68Q86.4 52.4 100 52.4Q113.6 52.4 113.6 68", "#5a6070", .5) +
          '<rect x="86" y="62" width="28" height="4" rx="1.6" fill="#1c1f27" stroke="#000" stroke-width=".4"/>' + [91, 96, 101, 106].map(function (x) { return C(x, 64, 1, "#3a3f4c") + C(x, 64, .5, "#000"); }).join("") +
          '<rect x="108.6" y="61.6" width="5.4" height="4.8" rx="1.2" fill="#3a3f4c"/>' + C(111.3, 64, 1.2, "#6a7080") + C(111, 63.6, .4, "#fff", ' opacity=".6"') +
          P("M64 70Q100 63 136 70", null, el, 2.6) + C(100, 27, 3.5, "#151821", ' stroke="#000" stroke-width=".5"');
      }
      case "t-bob": { /* bob en toile : bord piqué de cercles, ruban bleu, œillets, couture de calotte, étiquette */
        var bb = "#e8d27a", bbl = "#9a8434", cal = "M70 60C70 35 84 28 100 28C116 28 130 35 130 60Z", br = "M54 64Q100 50 146 64Q142 76 100 72Q58 76 54 64Z";
        var toile = motif("tb", 1.6, 1.6, '<path d="M0 .4H1.6M.4 0V1.6" stroke="' + bbl + '" stroke-width=".25" opacity=".3"/>');
        return "<defs>" + toile + "</defs>" + P(cal, bb, bbl, 1.3) + dans("bbc", cal, plein("tb") + P("M76 40Q100 30 124 40", null, teinte(bb, -0.15), .8) + couture("M76 42Q100 32 124 42", bbl, .45) + P("M74 52Q78 36 92 31", null, "#fff", 2.4, ' opacity=".3" stroke-linecap="round"')) +
          oeillet(80, 46, bb) + oeillet(120, 46, bb) +
          P(br, "#dcc463", bbl, 1.3) + dans("bbb", br, plein("tb")) + couture("M57 64.6Q100 51.4 143 64.6Q139 73.4 100 69.6Q61 73.4 57 64.6Z", bbl, .45) + couture("M60 65Q100 53.4 140 65Q136.4 71 100 67.6Q63.6 71 60 65Z", bbl, .45) +
          P("M70 56Q100 50 130 56", null, "#2f6fd0", 4.4) + P("M70 54.4Q100 48.4 130 54.4", null, "#7aa6ee", .7) + P("M70 58Q100 52 130 58", null, "#173c80", .6) +
          '<rect x="121" y="52" width="5" height="4" rx=".5" fill="#fff" stroke="#9aa3b8" stroke-width=".3"/>' + P("M122 54h3", null, "#e4553f", .6) + P("M56 66Q100 75 144 66", null, "#000", 1.4, ' opacity=".14"');
      }
      case "t-noel": { /* bonnet de Noël : velours ombré, pli de la pointe, fourrure bouclée, pompon en duvet, grelot */
        var vel = '<radialGradient id="' + u + 'nv" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ee4656"/><stop offset=".6" stop-color="#d4283a"/><stop offset="1" stop-color="#9a1424"/></radialGradient>';
        var corps = "M62 70C62 36 84 22 104 24C130 26 150 48 164 78L150 84C140 64 130 52 122 48C130 56 136 64 138 70Z";
        return '<g transform="translate(0 -6)">' + "<defs>" + vel + "</defs>" + P(corps, "url(#" + u + "nv)", "#7a1b20", 1.3) + P("M122 48C112 40 100 36 86 38", null, "#7a1b20", 1, ' opacity=".55"') + P("M124 50C132 56 136 62 138 68", null, "#000", 3, ' opacity=".15"') +
          P("M104 28C126 32 144 52 156 76", null, "#ff8a96", 1.4, ' opacity=".5" stroke-linecap="round"') + P("M74 50Q80 34 96 28", null, "#ff8a96", 2, ' opacity=".35" stroke-linecap="round"') +
          fourrure("M58 64Q100 54 142 64L143 80Q100 70 57 80Z", 61, 76, 59, 141) + pompon(158, 86, 10, "#f8f6f2") +
          C(148, 92, 3, "#ffcf3a", ' stroke="#a87a00" stroke-width=".6"') + P("M145.6 92.6h4.8", null, "#a87a00", .5) + C(147.2, 91, .8, "#fff",  ' opacity=".7"') + "</g>";
      }
      case "t-beret": { /* béret en feutre : moucheture, queue, liseré de cuir, pin's π émaillé */
        var be = "M58 60C56 40 84 27 110 29C136 31 150 44 142 60Q100 68 58 60Z";
        var fe2 = motif("fe", 3, 3, '<circle cx=".6" cy=".8" r=".3" fill="#fff" opacity=".18"/><circle cx="2.2" cy="2" r=".3" fill="#000" opacity=".14"/>');
        return "<defs>" + fe2 + '<radialGradient id="' + u + 'bg" cx=".4" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' +
          P(be, "#c0392b", "#6e1d15", 1.3) + dans("bec", be, plein("fe") + E(100, 40, 40, 16, "url(#" + u + "bg)") + P("M66 60Q100 52 140 58", null, "#000", 4, ' opacity=".14"')) +
          P("M58.6 59.6Q100 67.6 141.4 59.6", null, "#3a1610", 2) + P("M59 58.6Q100 66.6 141 58.6", null, "#7a2a1e", .5) + P("M104.6 29.4l3-6.4", null, "#6e1d15", 3.2, ' stroke-linecap="round"') + P("M105 28.4l2.6-5", null, "#e0574a", .8, ' stroke-linecap="round"') +
          P("M70 50Q100 40 132 48", null, "#e0574a", 1.6, ' opacity=".5"') +
          C(128, 49, 4.2, "#fbf7ee", ' stroke="#a87a00" stroke-width="1"') + C(128, 49, 3.2, "#2f6fd0") + P("M125.8 47.6H130.2M126.8 47.6V51M129 47.6V50.4Q129.1 51 129.9 50.9", null, "#fff", .7, ' stroke-linecap="round"') + C(126.6, 47.2, .6, "#fff", ' opacity=".8"');
      }
      case "t-fleur": { /* serre-tête fleur : satin, fleur à double corolle nervurée, feuilles */
        return P("M66 66C70 38 130 38 134 66", null, "#a8406e", 5) + P("M66 66C70 38 130 38 134 66", null, "#e86aa0", 3.6) + P("M68 60C73 42 127 42 132 60", null, "#ffc6dd", .9, ' opacity=".8"') +
          feuille(114, 50, 6, 2.8, 150, "#5fae5a", "#2f6a2a") + feuille(132, 50, 6, 2.8, 30, "#4f9a4a", "#2f6a2a") +
          fleur(124, 44, 12, "#ff8fc0", "#ffd23f", 5) + '<g transform="rotate(36 124 44)">' + fleur(124, 44, 7.4, "#ffb3d4", "#ffd23f", 5) + "</g>" + C(124, 44, 2.6, "#ffd23f", ' stroke="#c99a10" stroke-width=".5"') + C(123, 43, .8, "#fff", ' opacity=".7"');
      }
      case "t-chat": { /* oreilles de chat : velours, intérieur rose duveteux, touffes, petit nœud */
        var or1 = "M68 52L72 26L90 42Z", or2 = "M132 52L128 26L110 42Z";
        return P("M66 64C70 40 130 40 134 64", null, "#111318", 4.4) + P("M67 60C72 43 128 43 133 60", null, "#4a4e5a", .7) +
          P(or1, "#2b2f3a", "#111318", .8) + P(or2, "#2b2f3a", "#111318", .8) + P("M73 46L75 33L84 41Z", "#ff9fc0") + P("M127 46L125 33L116 41Z", "#ff9fc0") +
          P("M75 44l1 -4M77 43l1.6 -3.6M79 43.4l1.4 -2.6M125 44l-1 -4M123 43l-1.6 -3.6M121 43.4l-1.4 -2.6", null, "#fff", .6, ' stroke-linecap="round" opacity=".85"') +
          P("M72 28L73 34M128 28L127 34", null, "#6a6e7a", .8, ' opacity=".7"') + P("M70.6 40Q71.4 33 72.2 28M129.4 40Q128.6 33 127.8 28", null, "#fff", .7, ' opacity=".3"') +
          P("M112 46C108 41 105 43 106.4 46C105 49 108 50 112 46ZM112 46C116 41 119 43 117.6 46C119 49 116 50 112 46Z", "#ff6fa5", "#c43c76", .5) + C(112, 46, 1.2, "#e24a86");
      }
      case "t-cowboy": { /* chapeau de cow-boy : feutre, creux pincés, ruban tressé à concho, bord gansé */
        var cw = "#9a6a3c", cwl = "#5a3a1e", cour = "M72 56C70 30 82 20 92 25Q100 30 108 25C118 20 130 30 128 56Z", bord = "M36 50Q48 64 100 64Q152 64 164 50Q160 74 100 74Q40 74 36 50Z";
        var ft = motif("ft", 2.6, 2.6, '<circle cx=".7" cy=".7" r=".3" fill="#fff" opacity=".14"/><circle cx="2" cy="1.9" r=".3" fill="#000" opacity=".12"/>');
        var tresse = ""; for (var x = 73; x < 128; x += 2.4) tresse += "M" + x + " 51.4l2 4.4";
        return '<g transform="translate(100 64) scale(1.06 1) translate(-100 -72)">' + "<defs>" + ft + "</defs>" + /* arrière du bord, derrière la calotte */ P("M36 50Q60 43 100 43Q140 43 164 50Q150 62 100 62Q50 62 36 50Z", "#6e4624", "#5a3a1e", 1.1) + P("M44 49Q70 45 100 45Q130 45 156 49", null, "#c08a5a", .6, ' opacity=".5"') + P(cour, cw, cwl, 1.3) + dans("cwc", cour, plein("ft") + P("M80 30Q86 42 82 54M120 30Q114 42 118 54", null, "#000", 3.4, ' opacity=".16"') + P("M84 30Q90 42 86 52M116 30Q110 42 114 52", null, "#fff", 1.2, ' opacity=".22"')) +
          P("M92 25Q100 34 108 25", null, cwl, 1.3) + P("M93 27Q100 33 107 27", null, "#fff", .6, ' opacity=".3"') +
          P("M72 50Q100 56 128 50L128 57Q100 62 72 57Z", "#3a2010") + P(tresse, null, "#6a4224", .8) + C(84, 54.4, 3, "#d5d9e2", ' stroke="#6a6e7a" stroke-width=".6"') + etoile(84, 54.4, 1.8, "#9aa0ac") + C(83.2, 53.6, .6, "#fff") +
          P(bord, "#8a5c30", cwl, 1.3) + dans("cwb", bord, plein("ft") + P("M40 54Q60 66 100 66Q140 66 160 54", null, "#000", 2.4, ' opacity=".18"')) +
          P("M37 51Q48 65.6 100 65.6Q152 65.6 163 51", null, "#c08a5a", .7) + couture("M42 56Q56 68 100 68.4Q144 68 158 56", "#3a2010", .45) + P("M38 54Q42 70 100 72Q158 70 162 54", null, "#fff", .7, ' opacity=".2"') + "</g>";
      }
      case "t-laurier": { /* laurier d'or : feuilles nervurées en deux tons, baies, tige ciselée */
        var lf = "", ba = "";
        for (var j = 0; j < 9; j++) {
          var t2 = j / 8, ax = 68 + t2 * 26, ay = 80 - t2 * 36, ang = -70 + t2 * 50;
          var sd = j % 2 ? 1 : -1, cf = j % 2 ? "#e5b52a" : "#f2cc4a";
          lf += feuille(ax + sd * 2.6, ay + sd * 1.4, 7.2, 3, ang + sd * 24, cf, "#9a7300") + feuille(200 - ax - sd * 2.6, ay + sd * 1.4, 7.2, 3, -ang - sd * 24, cf, "#9a7300");
          if (j % 3 === 1) ba += C(ax + 4.6, ay + 3, 1.3, "#fff3b0", ' stroke="#a87a00" stroke-width=".4"') + C(200 - ax - 4.6, ay + 3, 1.3, "#fff3b0", ' stroke="#a87a00" stroke-width=".4"');
        }
        return P("M66 84Q70 54 96 42M134 84Q130 54 104 42", null, "#9a7300", 2.2) + P("M66 84Q70 54 96 42M134 84Q130 54 104 42", null, "#ffe680", .7) + lf + ba +
          scint(100, 40, 4, "#fff6b0", ' class="av-scint"') + scint(70, 62, 2.4, "#fff", ' class="av-scint" style="animation-delay:.9s"');
      }
      case "t-magicien": { /* chapeau de magicien : velours, plis du cône, lune et étoiles brodées d'or, ruban à boucle */
        var mg = '<linearGradient id="' + u + 'mgc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a4ad6"/><stop offset=".5" stop-color="#4b2fb0"/><stop offset="1" stop-color="#2a1872"/></linearGradient>';
        var cone = "M64 58C80 42 96 12 120 2C114 22 124 40 136 58Z";
        return "<defs>" + mg + "</defs>" + E(100, 60, 50, 9, "#3b2490", ' stroke="#24166a" stroke-width="1.3"') + E(100, 61.4, 46, 6.4, "#1e1250", ' opacity=".6"') + P("M52 58Q100 52 148 58", null, "#8a72e6", .8, ' opacity=".6"') +
          P(cone, "url(#" + u + "mgc)", "#24166a", 1.3) + dans("mgc", cone, P("M104 12Q100 30 108 56M114 18Q112 36 124 56", null, "#000", 2.6, ' opacity=".2"') + P("M108 10Q102 30 110 56", null, "#a890ff", 1, ' opacity=".4"')) +
          P("M84 30a6 6 0 1 0 8 6a5 5 0 1 1-8-6z", "#ffd23f", "#a87a00", .5) + etoile(108, 28, 4.5, "#ffd23f", ' stroke="#a87a00" stroke-width=".4"') + etoile(118, 46, 3, "#fff6b0", ' stroke="#a87a00" stroke-width=".3"') + etoile(96, 48, 2.2, "#ffd23f") + C(112, 14, .9, "#fff6b0") + C(90, 42, .8, "#fff6b0") +
          P("M66 54Q100 62 134 54", null, "#a87a00", 4.4) + P("M66 54Q100 62 134 54", null, "#ffd23f", 3) + P("M66 53Q100 61 134 53", null, "#fff6b0", .6) +
          '<rect x="94.6" y="54.4" width="10.8" height="6" rx="1" fill="none" stroke="#a87a00" stroke-width="1.6"/><rect x="94.6" y="54.4" width="10.8" height="6" rx="1" fill="none" stroke="#ffd23f" stroke-width=".9"/>' +
          scint(126, 20, 2.6, "#fff", ' class="av-scint"') + scint(80, 50, 2, "#fff", ' class="av-scint" style="animation-delay:.7s"');
      }
      case "t-couronne": { /* couronne royale : or ciselé, velours, perles aux pointes, pierres taillées, bandeau perlé */
        var gd = '<linearGradient id="' + u + 'cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffcf3a"/><stop offset="1" stop-color="#c88200"/></linearGradient>';
        function pierre(x, y, r, c) { return P("M" + x + " " + (y - r) + "L" + (x + r) + " " + y + "L" + x + " " + (y + r) + "L" + (x - r) + " " + y + "Z", c, teinte(c, -0.45), .6) + P("M" + (x - r * .5) + " " + y + "L" + x + " " + (y - r * .5) + "L" + (x + r * .5) + " " + y + "L" + x + " " + (y + r * .5) + "Z", teinte(c, 0.3), null, 0, ' opacity=".7"') + C(x - r * .3, y - r * .35, r * .18, "#fff"); }
        var perles = ""; for (var k2 = 0; k2 < 11; k2++) { var x2 = 70 + k2 * 6; perles += C(x2, 59.4 + Math.sin(k2 / 10 * Math.PI) * 3, 1.2, "#fbf7ee", ' stroke="#c9bfa9" stroke-width=".3"'); }
        return "<defs>" + gd + "</defs>" + P("M71 50C72 28 128 28 129 50Z", "#a01c2c") + P("M80 44Q100 30 120 44", null, "#d4485a", 2, ' opacity=".5"') +
          P("M68 52L70 20L84 36L100 12L116 36L130 20L132 52Z", "url(#" + u + "cg)", "#9a6c00", 1.4) + P("M72 48L73 26L84 39M128 48L127 26L116 39M86 48L100 20L114 48", null, "#a87a00", .6, ' opacity=".7"') + P("M71 50L72 24", null, "#fff", .8, ' opacity=".6"') +
          P("M68 52Q100 58 132 52L132 62Q100 68 68 62Z", "url(#" + u + "cg)", "#9a6c00", 1.2) + perles +
          pierre(100, 41, 5, "#e4283a") + pierre(82, 46, 3.6, "#2f8fff") + pierre(118, 46, 3.6, "#2fbf6b") + C(70, 20, 3, "#fbf7ee", ' stroke="#c9bfa9" stroke-width=".5"') + C(100, 12, 3, "#fbf7ee", ' stroke="#c9bfa9" stroke-width=".5"') + C(130, 20, 3, "#fbf7ee", ' stroke="#c9bfa9" stroke-width=".5"') +
          C(69, 19, .9, "#fff") + C(99, 11, .9, "#fff") + C(129, 19, .9, "#fff") + pierre(86, 56.6, 1.8, "#e4283a") + pierre(114, 56.6, 1.8, "#e4283a") + pierre(100, 58, 2, "#2f8fff") +
          scint(90, 26, 4, "#fff", ' class="av-scint"') + scint(124, 36, 3, "#fff", ' class="av-scint" style="animation-delay:.9s"');
      }
      case "t-pince": { /* pince crabe écaille de tortue : marbrures, dents ombrées, charnière à ressort */
        var ec2 = motif("ec", 9, 8, '<rect width="9" height="8" fill="#c98a4a"/><ellipse cx="2" cy="2" rx="2.2" ry="1.4" fill="#5a2e10" opacity=".75"/><ellipse cx="6.6" cy="5.6" rx="1.8" ry="1.2" fill="#7a4220" opacity=".7"/><ellipse cx="7" cy="1.4" rx="1" ry=".7" fill="#e8b878" opacity=".8"/><ellipse cx="2.4" cy="6" rx="1.2" ry=".8" fill="#e8b878" opacity=".6"/>', "rotate(20)");
        return "<defs>" + ec2 + '</defs><g transform="rotate(-24 128 38)">' + P("M116 42v6.4M121 42v7.2M126 42v7.4M131 42v7.2M136 42v6.4", null, "#5a2e10", 2.6, ' stroke-linecap="round"') + P("M116 42v6.4M121 42v7.2M126 42v7.4M131 42v7.2M136 42v6.4", null, "#c98a4a", 1.4, ' stroke-linecap="round"') +
          '<rect x="112" y="31" width="30" height="11" rx="5.5" fill="url(#' + u + 'ec)" stroke="#6a4220" stroke-width="1.1"/>' + P("M115 33.4Q127 31.4 139 33.4", null, "#fff", 1, ' opacity=".5" stroke-linecap="round"') +
          '<rect x="124" y="39.6" width="6" height="3.6" rx="1" fill="#c9ccd4" stroke="#6a6e7a" stroke-width=".4"/>' + P("M125 41.4h4", null, "#6a6e7a", .5, ' stroke-dasharray=".5 .4"') + "</g>";
      }
      case "t-cagoule": { /* cagoule en tricot : jersey, côtes verticales, bord d'ouverture côtelé épais */
        var cg = "#c8323a", rb = "";
        for (var x2c = 64; x2c <= 136; x2c += 6) rb += "M" + x2c + " 20V134";
        var ouv = "M100 50C84 50 74 64 74 85C74 104 85 119 100 119C115 119 126 104 126 85C126 64 116 50 100 50Z", ext = "M58 100C54 40 78 20 100 20C122 20 146 40 142 100C144 114 140 126 134 134H66C60 126 56 114 58 100Z";
        return "<defs>" + maille("cgm", cg) + "</defs>" + '<path fill-rule="evenodd" d="' + ext + " " + ouv + '" fill="' + cg + '" stroke="#7a1b20" stroke-width="1.3"/>' +
          '<clipPath id="' + u + 'cg"><path clip-rule="evenodd" fill-rule="evenodd" d="' + ext + " " + ouv + '"/></clipPath><g clip-path="url(#' + u + 'cg)">' + plein("cgm") + P(rb, null, "#8a1e26", 1.4, ' opacity=".55"') + P(rb.replace(/M(\d+)/g, function (m, a) { return "M" + (+a + 1.2); }), null, "#fff", .6, ' opacity=".18"') +
          P("M64 60Q72 32 96 24", null, "#fff", 4, ' opacity=".12" stroke-linecap="round"') + P("M136 110Q142 70 128 40", null, "#000", 4, ' opacity=".14" stroke-linecap="round"') + "</g>" +
          P(ouv, null, "#7a1b20", 4.4) + P(ouv, null, "#d8484f", 3) + P(ouv, null, "#8a1e26", 3, ' stroke-dasharray=".8 1.4"') + P(ouv, null, "#ff8a8f", .6, ' opacity=".6"');
      }
      case "t-trucker": { /* casquette trucker : filet arrière, façade mousse à écusson π, cordon tressé, visière surpiquée */
        var tm = motif("tm", 4, 4, '<rect width="4" height="4" fill="#2b2f3a"/><circle cx="2" cy="2" r="1" fill="#14161c"/><circle cx="1.8" cy="1.8" r=".4" fill="#5a6070"/>');
        return "<defs>" + tm + "</defs>" + P("M64 68C64 34 82 22 100 22C118 22 136 34 136 68Q100 60 64 68Z", "url(#" + u + 'tm)', "#0e1016", 1.3) +
          P("M76 63C76 36 88 24 100 24C112 24 124 36 124 63Q100 59 76 63Z", "#f4f4f2", "#9aa3b8", 1) + couture("M78 61C78 38 89 26.4 100 26.4C111 26.4 122 38 122 61", "#c3c8d4", .45) + P("M80 50Q84 34 96 28", null, "#fff", 2, ' opacity=".6" stroke-linecap="round"') +
          '<rect x="88" y="37" width="24" height="18" rx="3" fill="#fbf7ee" stroke="#e4553f" stroke-width="1.2"/>' + couture("M90 39h20v14h-20z", "#e4553f", .4) +
          '<text x="100" y="46.4" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-weight="700" font-size="13" fill="#e4553f">π</text>' +
          P("M62 67Q100 57 138 67Q133 80 100 78Q67 80 62 67Z", "#2b2f3a", "#0e1016", 1.3) + couture("M66 69Q100 61 134 69M69 71.6Q100 64.4 131 71.6", "#6a7080", .45) +
          P("M68 66Q100 58.4 132 66", null, "#f4f4f2", 1.6) + P("M68 66Q100 58.4 132 66", null, "#e4553f", 1.6, ' stroke-dasharray="1.6 1.6"') + C(100, 23, 3, "#2b2f3a", ' stroke="#0e1016" stroke-width=".5"');
      }
      case "t-aureole": { /* auréole de lumière : halo en couches, rayons doux, étincelles en orbite */
        var ry = ""; for (var r2 = 0; r2 < 12; r2++) { var a2 = r2 * Math.PI / 6; ry += "M" + (100 + Math.cos(a2) * 36).toFixed(1) + " " + (20 + Math.sin(a2) * 10).toFixed(1) + "L" + (100 + Math.cos(a2) * 44).toFixed(1) + " " + (20 + Math.sin(a2) * 14).toFixed(1); }
        return '<g class="av-flotte">' + P(ry, null, "#fff3b0", 1, ' opacity=".6" stroke-linecap="round" class="av-pulse"') + E(100, 20, 32, 7.5, "none", ' stroke="#ffe680" stroke-width="10" opacity=".28"') + E(100, 20, 32, 7.5, "none", ' stroke="#ffd23f" stroke-width="4.4"') +
          E(100, 20, 32, 7.5, "none", ' stroke="#fffbe0" stroke-width="1.6"') + E(100, 18.6, 30, 6, "none", ' stroke="#fff" stroke-width=".7" stroke-dasharray="6 10" opacity=".9"') +
          scint(70, 18, 2.6, "#fff", ' class="av-scint"') + scint(128, 24, 2.2, "#fff", ' class="av-scint" style="animation-delay:.5s"') + scint(108, 12, 1.8, "#fff", ' class="av-scint" style="animation-delay:1s"') + "</g>";
      }
    }
    return "";
  }

  /* ---------------- lunettes ---------------- */
  function lunettes(id, u) {
    /* kit : verre teinté + reflet en biais découpé dans le verre, charnières, plaquettes */
    var NV = 0;
    function verre(d, fill, refl) {
      var k = u + "lv" + (++NV);
      return P(d, fill) + '<clipPath id="' + k + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + k + ')">' + P("M60 96L84 70M65 98L89 72", null, "#fff", refl || 2.2, ' opacity=".26"') + P("M92 96L116 70M97 98L121 72", null, "#fff", refl || 2.2, ' opacity=".26"') + "</g>";
    }
    function plaquettes(c) { return E(97.2, 89.4, .9, 1.5, "rgba(255,255,255,.3)", ' stroke="' + (c || "#b8bfcc") + '" stroke-width=".3" opacity=".8"') + E(102.8, 89.4, .9, 1.5, "rgba(255,255,255,.3)", ' stroke="' + (c || "#b8bfcc") + '" stroke-width=".3" opacity=".8"'); }
    function rivets(x1, x2, y, c) { return C(x1, y, .7, c || "#d5d9e2", ' stroke="#6a6e7a" stroke-width=".25"') + C(x2, y, .7, c || "#d5d9e2", ' stroke="#6a6e7a" stroke-width=".25"'); }
    switch (id) {
      case "l-rect": { /* fines rectangulaires : acétate noir mince, verres légèrement fumés, charnières métal */
        var g = "M72 80h25v9.6h-25zM103 80h25v9.6h-25z";
        return verre(g, "rgba(70,60,90,.3)", 1.6) + '<rect x="72" y="80" width="25" height="9.6" rx="1.8" fill="none" stroke="#16141c" stroke-width="2"/><rect x="103" y="80" width="25" height="9.6" rx="1.8" fill="none" stroke="#16141c" stroke-width="2"/>' +
          P("M73 80.4h23M104 80.4h23", null, "#6a6474", .5) + P("M97 84h6M72 82L66 80M128 82L134 80", null, "#16141c", 2) + plaquettes() + rivets(73.4, 126.6, 81.6);
      }
      case "l-pixel": { /* lunettes pixel : verres noirs pixelisés, reflets blancs, ombre portée */
        var lp = "", gl = ["XXXXXXX.XXXXXXX", "XWWXXXX.XWWXXXX", "XWXXXXX.XWXXXXX", ".XXXXX...XXXXX.", "..XXX.....XXX.."];
        gl.forEach(function (l, y) { for (var x = 0; x < l.length; x++) if (l[x] !== ".") lp += '<rect x="' + (70 + x * 4) + '" y="' + (77 + y * 3.4) + '" width="4.05" height="3.45" fill="' + (l[x] === "W" ? "#fff" : (y === 0 ? "#2b2d34" : "#111216")) + '"/>'; });
        return '<g opacity=".18" transform="translate(1 2)">' + lp.replace(/fill="#[0-9a-f]+"/g, 'fill="#000"') + "</g>" + lp + '<rect x="98" y="77" width="4" height="3.4" fill="#111216"/>' + P("M70 79L66 78M130 79L134 78", null, "#111216", 2.4);
      }
      case "l-rondes": { /* rondes en métal fin : cercles fins, pont en arche, plaquettes, branches à embouts */
        var rg = "M97 85a11 11 0 1 0 -22 0a11 11 0 1 0 22 0ZM125 85a11 11 0 1 0 -22 0a11 11 0 1 0 22 0Z";
        return verre(rg, "rgba(220,235,255,.16)", 1.8) + C(86, 85, 11, "none", ' stroke="#2b2b2b" stroke-width="1.9"') + C(114, 85, 11, "none", ' stroke="#2b2b2b" stroke-width="1.9"') + C(86, 85, 11, "none", ' stroke="#9aa0ac" stroke-width=".5" stroke-dasharray="6 30" stroke-dashoffset="-38"') + C(114, 85, 11, "none", ' stroke="#9aa0ac" stroke-width=".5" stroke-dasharray="6 30" stroke-dashoffset="-38"') +
          P("M97 84Q100 80.6 103 84", null, "#2b2b2b", 1.8) + P("M75 84L67 82M125 84L133 82", null, "#2b2b2b", 1.6) + C(75.4, 84, .9, "#2b2b2b") + C(124.6, 84, .9, "#2b2b2b") + plaquettes("#9aa0ac");
      }
      case "l-carrees": { /* carrées en acétate bleu : épaisseur visible, reflet sur la monture, rivets */
        var cq = "M73 77h25v16h-25zM102 77h25v16h-25z";
        return verre(cq, "rgba(255,255,255,.14)") + '<rect x="73" y="77" width="25" height="16" rx="3.5" fill="none" stroke="#14306a" stroke-width="3.4"/><rect x="102" y="77" width="25" height="16" rx="3.5" fill="none" stroke="#14306a" stroke-width="3.4"/>' +
          '<rect x="73" y="77" width="25" height="16" rx="3.5" fill="none" stroke="#2f5fc0" stroke-width="2.2"/><rect x="102" y="77" width="25" height="16" rx="3.5" fill="none" stroke="#2f5fc0" stroke-width="2.2"/>' +
          P("M75 76.4h20M104 76.4h20", null, "#8ab0ff", .8, ' opacity=".8"') + P("M98 83h4M73 81L67 80M127 81L133 80", null, "#1f3f8a", 2.6) + rivets(74.6, 125.4, 78.8) + plaquettes();
      }
      case "l-soleil": { /* lunettes de soleil : verres dégradés reflétant le ciel, monture laquée, rivets argent */
        var so = '<linearGradient id="' + u + 'so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0d12"/><stop offset=".6" stop-color="#23242c"/><stop offset="1" stop-color="#3e4250"/></linearGradient>';
        var vs = "M71 78H98Q99 80 98 84Q96 94 85 94Q74 94 72 84Q71 80 71 78ZM102 78H129Q129 80 128 84Q126 94 115 94Q104 94 102 84Q101 80 102 78Z";
        return "<defs>" + so + "</defs>" + verre(vs, "url(#" + u + "so)", 2.6) + P(vs, null, "#000", 1.6) + P("M71 78.4H98M102 78.4H129", null, "#5a5e6c", .7) +
          P("M75 88Q85 90 95 86M105 86Q115 90 125 88", null, "#7aa6ee", .8, ' opacity=".45"') + P("M98 80h4M71 80L66 79M129 80L134 79", null, "#000", 2.6) + rivets(72.6, 127.4, 79.6);
      }
      case "l-3d": { /* lunettes 3D : carton blanc plié, verres rouge et cyan, reflets */
        return verre("M74.4 79h21.2v11.6h-21.2z", "rgba(228,40,58,.72)", 1.6) + verre("M104.4 79h21.2v11.6h-21.2z", "rgba(24,200,230,.72)", 1.6) +
          '<path fill-rule="evenodd" d="M71 76H129V94H71Z M74.4 79h21.2v11.6h-21.2z M104.4 79h21.2v11.6h-21.2z" fill="#fbfbf8" stroke="#c3c8d4" stroke-width=".6"/>' +
          P("M100 76V94", null, "#d5dbe6", .7) + P("M98.4 94Q100 90.6 101.6 94", "#eef0f5", "#c3c8d4", .5) + P("M71 80L66 79M129 80L134 79", null, "#fbfbf8", 2.4) + P("M71 80L66 79M129 80L134 79", null, "#c3c8d4", .4) +
          P("M72 77.4H128", null, "#1f2a44", 1, ' opacity=".35"') + P("M80 92.4h4M84.6 92.4h3M110 92.4h5", null, "#9aa3b8", .6);
      }
      case "l-etoiles": { /* lunettes étoiles : monture pailletée, verres rosés dégradés, strass aux pointes */
        var et = '<radialGradient id="' + u + 'et"><stop offset="0" stop-color="#ffd6e8" stop-opacity=".5"/><stop offset="1" stop-color="#ff7eb6" stop-opacity=".75"/></radialGradient>', pt3 = "";
        [86, 114].forEach(function (cx) { for (var k = 0; k < 5; k++) { var a = -Math.PI / 2 + k * 2 * Math.PI / 5; pt3 += C((cx + Math.cos(a) * 14).toFixed(1), (85 + Math.sin(a) * 14).toFixed(1), 1, "#fff", ' stroke="#d6337a" stroke-width=".3"'); } });
        return "<defs>" + et + "</defs>" + etoile(86, 85, 14, "url(#" + u + "et)", ' stroke="#a81e5a" stroke-width="3"') + etoile(114, 85, 14, "url(#" + u + "et)", ' stroke="#a81e5a" stroke-width="3"') +
          etoile(86, 85, 14, "none", ' stroke="#ff7eb6" stroke-width="1.6"') + etoile(114, 85, 14, "none", ' stroke="#ff7eb6" stroke-width="1.6"') + etoile(86, 85, 14, "none", ' stroke="#ffd6ea" stroke-width=".8" stroke-dasharray=".3 2.2" stroke-linecap="round"') + etoile(114, 85, 14, "none", ' stroke="#ffd6ea" stroke-width=".8" stroke-dasharray=".3 2.2" stroke-linecap="round"') +
          P("M80 80l4 -2M108 80l4 -2", null, "#fff", 1.4, ' opacity=".7" stroke-linecap="round"') + P("M98 82h4", null, "#d6337a", 2) + pt3 + scint(122, 74, 2.6, "#fff", ' class="av-scint"');
      }
      case "l-aviateur": { /* aviateur dorées : double pont, fil d'or, plaquettes, verres dégradés ambrés */
        var av = '<linearGradient id="' + u + 'v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#7a3d10"/></linearGradient>';
        var va = "M72 78Q86 75 97 79Q98 92 86 95Q72 94 72 78ZM128 78Q114 75 103 79Q102 92 114 95Q128 94 128 78Z";
        return "<defs>" + av + "</defs>" + verre(va, "url(#" + u + 'v)', 2.4) + P(va, null, "#a87a00", 2) + P(va, null, "#ffd76a", 1) +
          P("M97 79Q100 77 103 79M95 76Q100 73 105 76", null, "#a87a00", 1.8) + P("M97 79Q100 77 103 79M95 76Q100 73 105 76", null, "#ffd76a", .9) + P("M72 79L66 78M128 79L134 78", null, "#d4a72c", 1.6) + plaquettes("#d4a72c") +
          P("M76 86Q86 89 94 86", null, "#ffe6b0", .7, ' opacity=".5"');
      }
      case "l-ovales": { /* petites ovales : verres sombres, fil doré fin, pont en arche, reflets */
        var ov = "M95.5 85a9.5 6.2 0 1 0 -19 0a9.5 6.2 0 1 0 19 0ZM123.5 85a9.5 6.2 0 1 0 -19 0a9.5 6.2 0 1 0 19 0Z";
        return verre(ov, "#2a1f1a", 1.4) + E(86, 85, 9.5, 6.2, "none", ' stroke="#a87a00" stroke-width="1.6"') + E(114, 85, 9.5, 6.2, "none", ' stroke="#a87a00" stroke-width="1.6"') + E(86, 85, 9.5, 6.2, "none", ' stroke="#ffd76a" stroke-width=".7"') + E(114, 85, 9.5, 6.2, "none", ' stroke="#ffd76a" stroke-width=".7"') +
          P("M95.5 84Q100 81.6 104.5 84M76.5 84L67 82M123.5 84L133 82", null, "#d4a72c", 1.3) + P("M80 82.4q3 -1.4 6 -.6", null, "#fff", .9, ' opacity=".5" stroke-linecap="round"');
      }
      case "l-strass": { /* papillon à strass : monture rose relevée, cristaux taillés, verres dégradés */
        var ps = '<linearGradient id="' + u + 'ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb3d4" stop-opacity=".75"/><stop offset="1" stop-color="#ffe6f0" stop-opacity=".35"/></linearGradient>';
        var vp = "M72 80Q86 75 98 80Q97 93 86 94Q75 93 72 80ZM128 80Q114 75 102 80Q103 93 114 94Q125 93 128 80Z";
        return "<defs>" + ps + "</defs>" + verre(vp, "url(#" + u + "ps)") + P(vp, null, "#a83a6a", 3) + P(vp, null, "#e86aa0", 1.8) + P("M72 80L66 74M128 80L134 74", null, "#e86aa0", 2.4) + P("M98 81h4", null, "#e86aa0", 2) +
          [[74, 79], [79, 77.5], [85, 76.8], [91, 77.2], [126, 79], [121, 77.5], [115, 76.8], [109, 77.2], [67, 75], [133, 75]].map(function (q) { return P("M" + q[0] + " " + (q[1] - 1.3) + "l1.3 1.3l-1.3 1.3l-1.3 -1.3z", "#fff", "#c9bfd6", .3) + P("M" + (q[0] - 1.3) + " " + q[1] + "H" + (q[0] + 1.3), null, "#dcd6e6", .2) + C(q[0] - .4, q[1] - .4, .3, "#fff"); }).join("") +
          scint(131, 72, 3.4, "#fff", ' class="av-scint"') + scint(70, 76, 2, "#fff", ' class="av-scint" style="animation-delay:.8s"');
      }
      case "l-neon": { /* visière néon : écran sombre, contour dégradé pulsé, lignes d'affichage, balayage */
        var vn = '<linearGradient id="' + u + 'v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#18e0ff"/><stop offset="1" stop-color="#ff3fd8"/></linearGradient>';
        return "<defs>" + vn + "</defs>" + '<rect x="64" y="75" width="72" height="20" rx="10" fill="#0b0b22" stroke="url(#' + u + 'v)" stroke-width="3"/>' + '<rect x="64" y="75" width="72" height="20" rx="10" fill="none" stroke="url(#' + u + 'v)" stroke-width="7" opacity=".3" class="av-pulse"/>' +
          P("M72 80H90M72 90H84M110 90H128M118 80H128", null, "#18e0ff", .6, ' opacity=".55"') + C(124, 82.6, 1.2, "none", ' stroke="#ff3fd8" stroke-width=".6"') + P("M74 85h3l1.4 -2.4l2 4.4l1.4 -2h3", null, "#18e0ff", .6, ' opacity=".8"') +
          P("M68 78Q100 74 132 78", null, "#fff", .8, ' opacity=".35"') + '<rect class="av-scan" x="68" y="84" width="16" height="3" rx="1.5" fill="url(#' + u + 'v)"/>';
      }
    }
    return "";
  }

  /* plume de feu en forme de feuille (de la racine x0,y0 à la pointe x1,y1, demi-largeur w) avec sa nervure */
  function plumeF(x0, y0, x1, y1, w, fill, st, sw) { var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = y1 - y0, dy = x0 - x1, n = Math.sqrt(dx * dx + dy * dy) || 1; dx = dx / n * w; dy = dy / n * w; return P("M" + x0 + " " + y0 + "Q" + (mx + dx).toFixed(1) + " " + (my + dy).toFixed(1) + " " + x1 + " " + y1 + "Q" + (mx - dx * .45).toFixed(1) + " " + (my - dy * .45).toFixed(1) + " " + x0 + " " + y0 + "Z", fill, st, sw || .6) + P("M" + x0 + " " + y0 + "Q" + (mx + dx * .25).toFixed(1) + " " + (my + dy * .25).toFixed(1) + " " + x1 + " " + y1, null, "#fff3b0", .45, ' opacity=".6"'); }
  /* aile d'oiseau réaliste, de l'épaule S au poignet W puis à la pointe T.
     o.aS, o.aW, o.aT : direction des plumes (degrés) à l'épaule, au poignet, à la pointe ; o.lS, o.lP : longueur des secondaires et des rémiges ; o.xmax borne les pointes ; o.sombre : aile lointaine */
  function aileOiseau(u, nom, S, W, T, o) {
    var g = u + "mw" + nom, k1 = o.sombre ? .72 : 1, kw = o.w || 1, sens = o.sens || 1;
    function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
    function teint(c) { return o.sombre ? teinte(c, -0.22) : c; }
    function plume(p, a, L, w, fill, st) {
      var r = a * Math.PI / 180, cx = Math.cos(r), cy = Math.sin(r);
      if (o.xmax != null && cx > 0 && p[0] + cx * L > o.xmax) L = (o.xmax - p[0]) / cx;
      var q = [+(p[0] + cx * L).toFixed(1), +(p[1] + cy * L).toFixed(1)], x0 = +p[0].toFixed(1), y0 = +p[1].toFixed(1);
      var mx = (x0 + q[0]) / 2, my = (y0 + q[1]) / 2, nx = -cy * w, ny = cx * w;
      /* plume : base étroite, vexille large, pointe arrondie */
      var d = "M" + x0 + " " + y0 + "Q" + (x0 + nx * .9 + cx * L * .2).toFixed(1) + " " + (y0 + ny * .9 + cy * L * .2).toFixed(1) + " " + (mx + nx).toFixed(1) + " " + (my + ny).toFixed(1) +
        "Q" + (q[0] + nx * .9).toFixed(1) + " " + (q[1] + ny * .9).toFixed(1) + " " + q[0] + " " + q[1] + "Q" + (q[0] - nx * .5).toFixed(1) + " " + (q[1] - ny * .5).toFixed(1) + " " + (mx - nx * .55).toFixed(1) + " " + (my - ny * .55).toFixed(1) + "Q" + (x0 - nx * .4).toFixed(1) + " " + (y0 - ny * .4).toFixed(1) + " " + x0 + " " + y0 + "Z";
      return { d: P(d, fill, st, .45) + P("M" + x0 + " " + y0 + "L" + (q[0] - cx * 1.2).toFixed(1) + " " + (q[1] - cy * 1.2).toFixed(1), null, teint("#7a1206"), .3, ' opacity=".45"'), q: q };
    }
    var defs = '<defs><linearGradient id="' + g + 'p" gradientUnits="userSpaceOnUse" x1="' + S[0] + '" y1="' + S[1] + '" x2="' + (T[0] + 22 * sens) + '" y2="' + (T[1] - 24) + '"><stop offset="0" stop-color="' + teint("#ffd23f") + '"/><stop offset=".45" stop-color="' + teint("#ff6a1f") + '"/><stop offset="1" stop-color="' + teint("#a8140a") + '"/></linearGradient>' +
      '<linearGradient id="' + g + 's" gradientUnits="userSpaceOnUse" x1="' + S[0] + '" y1="' + S[1] + '" x2="' + (W[0] + 22 * sens) + '" y2="' + (W[1] + 4) + '"><stop offset="0" stop-color="' + teint("#ffe08a") + '"/><stop offset=".6" stop-color="' + teint("#ff8a1f") + '"/><stop offset="1" stop-color="' + teint("#d8300c") + '"/></linearGradient></defs>';
    var prim = "", sec = "", gc = "", lc = "", flam = "", i, t, p, a, f;
    /* rémiges (10), de la pointe vers le poignet : les plus longues vers le bout */
    for (i = 9; i >= 0; i--) { t = i / 9; p = lerp(W, T, t); a = o.aW + (o.aT - o.aW) * t; f = plume(p, a, o.lP * (.62 + .38 * Math.sin(Math.min(1, t * 1.2) * Math.PI / 2)) * (i === 9 ? .9 : 1), 3.4 * kw, "url(#" + g + "p)", teint("#7a1206")); prim += f.d;
      flam += C(f.q[0], f.q[1], 1.8, "#ffd27a", ' opacity=".35"'); }
    /* secondaires (8) le long de l'avant-bras */
    for (i = 9; i >= 0; i--) { t = .08 + .92 * i / 9; p = lerp(S, W, t); a = o.aS + (o.aW - o.aS) * t; sec += plume(p, a, o.lS * (.85 + .15 * t), 4.2 * kw, "url(#" + g + "s)", teint("#c8401a")).d; }
    /* grandes couvertures sur tout l'os */
    for (i = 13; i >= 0; i--) { t = i / 13; p = t < .5 ? lerp(S, W, t * 2) : lerp(W, T, (t - .5) * 2); a = t < .5 ? o.aS + (o.aW - o.aS) * t * 2 : o.aW + (o.aT - o.aW) * (t - .5) * 2; gc += plume(p, a, (t < .5 ? o.lS : o.lP) * .42, 3 * kw, teint(t < .5 ? "#ffb02e" : "#ff8a1f"), teint("#b8320a")).d; }
    /* petites couvertures en écailles près du bord d'attaque */
    for (i = 0; i < 12; i++) { t = i / 11; p = lerp(S, W, t); lc += P("M" + (p[0] - 1.6 * kw).toFixed(1) + " " + p[1].toFixed(1) + "q" + (1.8 * kw).toFixed(1) + " " + (2.6 * kw).toFixed(1) + " " + (3.6 * kw).toFixed(1) + " 0", teint("#ffc23a"), teint("#b8320a"), .4); }
    /* bord d'attaque : bourrelet effilé de l'épaule à la pointe, du côté avant (gauche) de l'os */
    var pts = [S, W, T], bord = "", dos = "";
    [[S, W, 3.2, 2.2], [W, T, 2.2, .6]].forEach(function (sg, j) {
      var A = sg[0], Bp = sg[1], dx = Bp[0] - A[0], dy = Bp[1] - A[1], n = Math.sqrt(dx * dx + dy * dy), nx = dy / n, ny = -dx / n;
      if (o.haut ? ny > 0 : nx > 0) { nx = -nx; ny = -ny; }
      sg[2] *= kw; sg[3] *= kw;
      bord += (j ? "L" : "M") + (A[0] + nx * sg[2]).toFixed(1) + " " + (A[1] + ny * sg[2]).toFixed(1) + "L" + (Bp[0] + nx * sg[3]).toFixed(1) + " " + (Bp[1] + ny * sg[3]).toFixed(1);
      dos = "L" + (Bp[0] - nx * sg[3] * .6).toFixed(1) + " " + (Bp[1] - ny * sg[3] * .6).toFixed(1) + "L" + (A[0] - nx * sg[2] * .6).toFixed(1) + " " + (A[1] - ny * sg[2] * .6).toFixed(1) + dos;
    });
    return defs + prim + '<g class="av-flamme">' + flam + "</g>" + sec + gc + lc + P(bord + dos + "Z", teint("#ffb02e"), teint("#8a1408"), .6) + P(bord.replace(/^M/, "M"), null, "#fff3b0", .6, ' opacity="' + (.6 * k1) + '"');
  }
  /* ---------------- compagnons (lot 5b, déc. 2026 : redessinés en détail) ----------------
     Repères conservés : au sol, le sol est en y = 0 dans un groupe translate(160 152) ;
     perroquet : translate(160 124), pattes en y ≈ 22 ; robot : translate(162 118) ; dragon : translate(158 122) ; phénix : translate(158 120).
     Tous regardent vers la gauche (vers l'avatar). */
  function ami(id, u) {
    var L = "#1f2a44";
    function F(n) { return "url(#" + u + "m" + n + ")"; }
    function RG(n, a, b, c, cx, cy, r) { return '<radialGradient id="' + u + "m" + n + '" cx="' + (cx || .35) + '" cy="' + (cy || .3) + '" r="' + (r || .85) + '"><stop offset="0" stop-color="' + a + '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></radialGradient>'; }
    function LG(n, a, b, c, x2, y2) { return '<linearGradient id="' + u + "m" + n + '" x1="0" y1="0" x2="' + (x2 === undefined ? 0 : x2) + '" y2="' + (y2 === undefined ? 1 : y2) + '"><stop offset="0" stop-color="' + a + '"/>' + (c ? '<stop offset=".5" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/>' : '<stop offset="1" stop-color="' + b + '"/>') + "</linearGradient>"; }
    function D(s) { return "<defs>" + s + "</defs>"; }
    function ombre(x, rx) { return E(x, 0, rx, rx * .2, "#000", ' opacity=".14"') + E(x, 0, rx * .55, rx * .11, "#000", ' opacity=".14"'); }
    /* œil brillant de dessin animé : iris facultatif, deux reflets, clignement */
    function oeil(x, y, r, iris, ry) { ry = ry || r; return '<g class="av-cligne">' + E(x, y, r, ry, "#1b1320") + (iris ? E(x, y + ry * .08, r * .74, ry * .74, iris) + E(x, y + ry * .1, r * .4, ry * .42, "#120c16") : "") + C(x - r * .34, y - ry * .36, r * .34, "#fff") + C(x + r * .36, y + ry * .34, r * .15, "#fff", ' opacity=".85"') + "</g>"; }
    function joue(x, y, rx) { return E(x, y, rx, rx * .58, "#ff7a8a", ' opacity=".42"'); }
    var s = "";
    switch (id) {

      case "a-poussin": /* poussin tout juste éclos : coquille sur la tête, duvet, ailerons plumés, demi-coquille posée à côté */
        return '<g transform="translate(160 152)">' + D(RG("pc", "#fffbe9", "#f3e6c8", "#cdb78e") + RG("pb", "#fff6b8", "#ffd84a", "#e2a114") + RG("ph", "#fff6b8", "#ffd84a", "#e2a114") + LG("pw", "#ffe27a", "#e9a516")) + ombre(2, 15) +
          /* demi-coquille au sol, derrière */
          P("M13.6 0Q13 -6.6 15 -8L16.6 -5.8L18.2 -8.8L19.9 -6L21.7 -8.6L23.1 -6.2Q24.8 -3.6 24.4 0Z", F("pc"), "#b8a27c", .7) + P("M15.4 -1.4Q19 -.4 22.8 -1.4", null, "#b8a27c", .4, ' opacity=".6"') + P("M15.6 -5.4q.4 2.4 .2 4", null, "#fff", .7, ' opacity=".8"') + C(21.4, -3.4, .4, "#c9b28a") + C(17.6, -2.6, .3, "#c9b28a") +
          /* pattes à trois doigts */
          P("M-5 -1.6V-6M4 -1.6V-6", null, "#d9710e", 1.5) + P("M-5 -1.4l-3.2 1.3M-5 -1.4v1.6M-5 -1.4l2.7 1.3M4 -1.4l-3.2 1.3M4 -1.4v1.6M4 -1.4l2.7 1.3", null, "#f08a1a", 1.15) +
          /* silhouette unifiée : contour dessous, remplissage dessus */
          E(1, -12, 13, 11.5, "#c9930f", ' stroke="#c9930f" stroke-width="2.2"') + C(-4, -25, 9.4, "#c9930f", ' stroke="#c9930f" stroke-width="2.2"') + E(1, -12, 13, 11.5, F("pb")) + C(-4, -25, 9.4, F("ph")) +
          E(-1.4, -8, 7.6, 6.2, "#fff4b8", ' opacity=".65"') +
          /* duvet qui dépasse */
          P("M13.9 -15.2l1.6-1M14.5 -10.6l1.8.1M13.4 -5.8l1.4 1.1M-11.8 -10.2l-1.5.5M-11 -5.6l-1.4 1M5.2 -31.6l1.4-1.6", null, "#c9930f", 1.1) + P("M13.4 -15l1.4-.8M14 -10.6l1.5.1M-11.4 -10.2l-1.2.4M5 -31l1.2-1.3", null, "#ffd84a", .8) +
          P("M-8 -16.6q2 1 4 .2M-6 -14.6q2.4 1 5 0", null, "#e9b22a", .6, ' opacity=".7"') +
          /* aileron plumé */
          P("M3.4 -16.4Q13 -18.6 14.6 -8.6Q10.6 -3.4 5 -6.6Q1.6 -10.6 3.4 -16.4Z", F("pw"), "#c9930f", .9) + P("M6 -8.8q4.4 .2 7-3.2M5 -11.8q4.4 .2 7.6-3.4M5.6 -14.8q3 -.2 5.4-2", null, "#cf9512", .6) + P("M5 -15.4q3-1.6 6-1", null, "#fff6c4", .7, ' opacity=".7"') +
          /* bec en deux parties */
          P("M-12.6 -26.6L-19.8 -24.2L-12.8 -22.4Z", "#ff9a2a", "#c4600a", .7) + P("M-12.8 -22.6L-17.4 -22.6L-13.2 -20.6Z", "#e2701a", "#c4600a", .5) + P("M-13.8 -25.6l-3.6 1.2", null, "#ffd09a", .55) +
          oeil(-7.8, -27.4, 2.15) + joue(-9.4, -21.8, 2.3) + E(-5, -31, 3, 1.5, "#fff", ' opacity=".35"') +
          /* calotte de coquille, légèrement de travers */
          '<g transform="rotate(-14 -3 -33)">' + P("M-12.4 -31.4Q-11 -42 -2.6 -42.2Q6 -41.8 6.4 -31.8L3.6 -34.2L.6 -31.2L-2.6 -34.6L-5.8 -31.4L-8.8 -34.2Z", F("pc"), "#b8a27c", .75) +
          P("M-9.6 -35q.6-4 3.6-5.4", null, "#fff", 1, ' opacity=".85" stroke-linecap="round"') + C(1.6, -38.4, .45, "#c9b28a") + C(-1.8, -40.2, .35, "#c9b28a") + C(3.6, -35.6, .35, "#c9b28a") + "</g></g>";

      case "a-chat": /* chat tigré assis : rayures, plastron et chaussettes blancs, yeux verts à pupille fente, moustaches, collier à grelot, queue qui balance */
        return '<g transform="translate(160 152)">' + D(RG("cb", "#ffc777", "#f2a541", "#c46e1c") + RG("ch", "#ffd08a", "#f2a541", "#cf7620", .4, .35) + RG("co", "#fff3b0", "#ffd23f", "#b8860b")) + ombre(3, 17) +
          '<g class="av-queue" style="transform-origin:0% 88%">' + P("M11 -2.6Q26 -2 25.4 -14Q24.6 -22.4 18.4 -24.6", null, "#9a5414", 6.2) + P("M11 -2.6Q26 -2 25.4 -14Q24.6 -22.4 18.4 -24.6", null, "#f2a541", 4.4) + P("M11 -2.6Q26 -2 25.4 -14Q24.6 -22.4 18.4 -24.6", null, "#c46e1c", 4.4, ' stroke-dasharray="1.8 3.2" stroke-linecap="butt"') + C(18.6, -24.4, 2.1, "#fff6ea") + "</g>" +
          P("M-10.4 0Q-13.4 -10 -9.4 -19.6Q-4.4 -27.6 4 -26.2Q14 -24.4 15.2 -12Q16 -3 12 0Z", F("cb"), "#9a5414", 1.2) +
          P("M10.6 -20.4q-3 3-2 6.2M13.6 -16.4q-3.2 2-2.2 5.2M14.6 -10.8q-3 1.6-2.6 4.2M5 -24.4q-1 2.6 .6 4.6", null, "#c46e1c", 1.4) +
          E(8, -6, 7.2, 6.2, F("cb"), ' stroke="#9a5414" stroke-width="1"') + P("M3 -9.6q4-4.4 9.4-2", null, "#ffd08a", .8, ' opacity=".8"') + P("M9 -10.6q-2 2-1.4 4.6M12.4 -8.6q-1.8 1.6-1.2 3.8", null, "#c46e1c", 1.1) +
          E(4.6, -.9, 5, 2, "#fff6ea", ' stroke="#9a5414" stroke-width=".8"') + P("M2.4 -1.8v1.4M4.4 -2v1.6M6.4 -1.8v1.4", null, "#c9a88a", .5) +
          /* plastron blanc à poils */
          P("M-10 -1Q-12.2 -9.4 -8 -17.6Q-4 -12.4 -2.8 -6.4Q-3.6 -2.2 -5.6 0Z", "#fff6ea") + P("M-8.6 -15.6l-1.2 1.4M-5.6 -12.6l1.2 .8M-4.2 -8.4l1.2 .4M-10.6 -9.6l-1 .6", null, "#e8d6c0", .6) +
          /* pattes avant */
          '<rect x="-1.6" y="-14" width="5" height="13.6" rx="2.4" fill="#e28e30" stroke="#9a5414" stroke-width=".9"/><rect x="-8.6" y="-14.4" width="5.2" height="14" rx="2.5" fill="#f2a541" stroke="#9a5414" stroke-width="1"/>' +
          P("M-8 -10h4M-8 -6.6h4", null, "#c46e1c", .9) + E(-6, -1.1, 3.3, 1.7, "#fff6ea", ' stroke="#9a5414" stroke-width=".8"') + P("M-7.2 -2v1.3M-5.6 -2.1v1.4M-4.1 -2v1.3", null, "#c9a88a", .5) + E(.9, -1, 3, 1.5, "#f6ecde", ' stroke="#9a5414" stroke-width=".7"') +
          /* collier à grelot */
          P("M-16 -22.4Q-8 -18.2 .4 -22.2", null, "#1e4fa8", 2.6) + P("M-16 -22.4Q-8 -18.2 .4 -22.2", null, "#3b7be0", 1.6) + P("M-15 -22.8Q-8 -19.4 -.6 -22.6", null, "#fff", .4, ' opacity=".45" stroke-dasharray="1 1"') +
          C(-8, -18.6, 2, F("co"), ' stroke="#8a5a00" stroke-width=".5"') + P("M-9.8 -18.6h3.6M-8 -18.4v1.9", null, "#8a5a00", .45) + C(-8.6, -19.4, .55, "#fff") +
          /* tête */
          P("M-17.4 -35.4L-17.6 -47.6L-9.4 -40.6Z", "#f2a541", "#9a5414", 1.1) + P("M-16.2 -38.4L-16.4 -45L-11.6 -40.6Z", "#ffb3b8") + P("M-15.4 -40l-1-1.6M-14 -40.6l-1-1.8", null, "#fff", .4) +
          P("M-5 -40.6L1.4 -47.6L2.6 -35.4Z", "#e89838", "#9a5414", 1.1) + P("M-3.4 -39.8L.8 -44.6L1.6 -37.6Z", "#f7a2aa") +
          E(-8, -31, 11.2, 9.8, F("ch"), ' stroke="#9a5414" stroke-width="1.2"') +
          P("M-19.2 -29.4l-2 1.2 2 .8M-19 -26.2l-1.6 1.4 2 .2M3.2 -29.4l2 1.2-2 .8M3 -26.2l1.6 1.4-2 .2", "#f2a541", "#9a5414", .6) +
          P("M-9 -40.4v4.2M-12.4 -39.6l1 3.4M-5.6 -39.6l-1 3.4", null, "#c46e1c", 1.3) + P("M1.4 -33q2 .6 2.6 2.4M1 -29.6q2 .2 2.8 1.6", null, "#c46e1c", 1) +
          E(-10.6, -27.2, 5, 3.4, "#fff6ea") + E(-9.6, -36.6, 4.4, 2, "#fff", ' opacity=".25"') +
          '<g class="av-cligne">' + E(-14, -31.8, 2.3, 2.6, "#9be05a", ' stroke="#3a2a10" stroke-width=".6"') + E(-5.8, -32.2, 2.6, 2.8, "#9be05a", ' stroke="#3a2a10" stroke-width=".6"') + E(-14, -31.6, .7, 2.1, "#120c16") + E(-5.8, -32, .8, 2.3, "#120c16") + C(-14.8, -32.8, .6, "#fff") + C(-6.6, -33.2, .7, "#fff") + "</g>" +
          P("M-12.4 -29h2.6l-1.3 1.4Z", "#ff8a9a", "#b84a5a", .4) + P("M-11.1 -27.6v.9M-11.1 -26.7q-1.4 1-2.6 0M-11.1 -26.7q1.4 1 2.6 0", null, "#7a3a20", .55) +
          P("M-15 -27.6l-7.4-1.6M-15 -26.6l-7.4 .4M-14.8 -25.6l-6.4 2.2M-7.2 -27.6l6.6-1.6M-7.2 -26.6l6.6 .4", null, "#7a4a20", .4, ' opacity=".8"') + joue(-15.6, -27.6, 1.6) + "</g>";

      case "a-hibou": /* hibou savant : toque de diplômé à pompon, disque facial, plumage en chevrons, perché sur un livre */
        return '<g transform="translate(160 152) scale(.94)">' + D(RG("hb", "#cf9c6c", "#9c6b3e", "#62401f") + RG("hv", "#fbecd0", "#ecd0a2", "#d4ae78", .45, .3) + RG("hi", "#ffe680", "#f2a900", "#c46a00", .5, .45, .6) + LG("hw", "#a87648", "#6a4424") + LG("hl", "#3b78dc", "#234f9e")) + ombre(0, 18) +
          /* livre posé à plat */
          '<rect x="-16.4" y="-7" width="32" height="7" rx="1.2" fill="url(#' + u + 'mhl)" stroke="#16336e" stroke-width=".8"/><rect x="-15.4" y="-5.6" width="28.6" height="4.2" fill="#fbf6e6"/>' +
          P("M-15 -4.6h28M-15 -3.5h28M-15 -2.4h28", null, "#d8cfb4", .3) + P("M13.4 -7v7", null, "#16336e", .6) + P("M14.4 -6v5M15.4 -6v5", null, "#ffd23f", .45) + P("M-15.6 -6.4h28", null, "#fff", .4, ' opacity=".4"') +
          /* aile lointaine, corps, ventre */
          P("M12.6 -33Q19.6 -22 14.4 -10.6Q10 -14 9.4 -24Z", "url(#" + u + 'mhw)', "#4a2e16", .8) +
          E(0, -24, 14, 17.4, F("hb"), ' stroke="#4a2e16" stroke-width="1.2"') + E(0, -18.4, 9.2, 11.4, F("hv")) +
          (function () { var v = ""; for (var y = -26; y < -9; y += 3.2) for (var x = -7 + ((y + 26) / 3.2 % 2) * 1.6; x < 6.6; x += 3.2) { var dx = Math.abs(x) + Math.abs(y + 18) * .55; if (dx < 9.4) v += "M" + x.toFixed(1) + " " + y.toFixed(1) + "l1.1 1.2 1.1-1.2"; } return P(v, null, "#a77a4a", .55); })() +
          /* aile proche */
          P("M-12.6 -33Q-19.6 -22 -14.4 -10.6Q-10 -14 -9.4 -24Z", "url(#" + u + 'mhw)', "#4a2e16", .9) + P("M-13.4 -16.6l2.4-2M-14.4 -20.6l2.8-2M-14.6 -24.8l3-2", null, "#4a2e16", .55) + C(-13, -27, .6, "#e8c896") + C(-14, -22.4, .6, "#e8c896") + C(-12.8, -18.4, .55, "#e8c896") +
          /* serres sur le bord du livre */
          [-5, 5].map(function (x) { return P("M" + (x - 2.4) + " -6.6q0-1.8 1.2-2.4M" + x + " -6.2v-2.8M" + (x + 2.4) + " -6.6q0-1.8-1.2-2.4", null, "#d98f1a", 1.3) + P("M" + (x - 2.4) + " -6.4l-.2 1M" + x + " -6l0 1M" + (x + 2.4) + " -6.4l.2 1", null, "#3a2410", .8); }).join("") +
          /* aigrettes et disque facial */
          P("M-10.6 -37.4L-15.2 -47.6L-5.6 -40.6Z", "#8c5e34", "#4a2e16", .8) + P("M10.6 -37.4L15.2 -47.6L5.6 -40.6Z", "#8c5e34", "#4a2e16", .8) + P("M-12 -40.4l-1.4-3.4M12 -40.4l1.4-3.4", null, "#c89668", .6) +
          P("M0 -33Q-6 -42.4 -12.2 -37.4Q-16.4 -31 -11.2 -25.8Q-5 -22.8 0 -27Q5 -22.8 11.2 -25.8Q16.4 -31 12.2 -37.4Q6 -42.4 0 -33Z", F("hv"), "#8a5e34", .8) +
          (function () { var v = ""; for (var k = 0; k < 14; k++) { var a = k / 14 * Math.PI * 2; [-6, 6].forEach(function (cx) { v += "M" + (cx + Math.cos(a) * 5.8).toFixed(1) + " " + (-33 + Math.sin(a) * 5.8).toFixed(1) + "l" + (Math.cos(a) * 1.6).toFixed(1) + " " + (Math.sin(a) * 1.6).toFixed(1); }); } return P(v, null, "#c9a070", .45); })() +
          P("M-10.6 -39.6l4.4 2.2M10.6 -39.6l-4.4 2.2", null, "#f6e6c6", 1.1) +
          '<g class="av-cligne">' + [-6, 6].map(function (x) { return C(x, -33, 4.8, "#fff8e8", ' stroke="#6a4424" stroke-width=".7"') + C(x - .4, -32.8, 3.6, F("hi")) + C(x - .4, -32.8, 1.9, "#120c16") + C(x - 1.6, -34.2, 1, "#fff") + C(x + .6, -31.8, .45, "#fff", ' opacity=".8"'); }).join("") + "</g>" +
          P("M-1.7 -29.8L0 -25.2L1.7 -29.8Q0 -30.8 -1.7 -29.8Z", "#e8a62a", "#8a5a00", .5) + P("M-.6 -29.4l.5 2", null, "#ffe6a0", .4) +
          /* toque de diplômé */
          '<g transform="rotate(-9 0 -42)">' + P("M-7.4 -42V-38.6Q0 -36 7.4 -38.6V-42", "#262a3a", "#0c0e16", .6) + P("M-12.4 -43L0 -47.6L12.4 -43L0 -38.4Z", "#1c2030", "#000", .6) + P("M-10 -43.4L0 -47L5 -45.2", null, "#4a5068", .6) + C(0, -43, 1, "#ffd23f") +
          '<g class="av-balance" style="transform-origin:0% 0%">' + P("M0 -43L9.4 -42.2L10.2 -36.8", null, "#ffd23f", .7) + P("M9 -37.2l-1.1 4.6h2.8l-.5-4.6z", "#ffd23f", "#a87a00", .3) + P("M8.8 -35v2.4M9.6 -35v2.4", null, "#a87a00", .25) + "</g></g></g>";

      case "a-perroquet": /* ara rouge sur l'épaule : joue nue striée, bec crochu bicolore, aile rouge-jaune-bleu en plumes étagées, longue queue, pattes zygodactyles */
        return '<g transform="translate(160 124)">' + D(RG("pr", "#ff6a6a", "#e4343a", "#9e1c22") + LG("pq", "#e4343a", "#b8232a") + LG("pb", "#4a8cf0", "#1f4fae") + '<clipPath id="' + u + 'mpa"><path d="M1 -2.6Q13.6 1 12.6 18Q10.6 26.4 6.4 31Q2 20 0 8Z"/></clipPath>') +
          /* queue */
          P("M7 14.6L20.6 42.6L16.4 44.6L3.6 17.6Z", F("pb"), "#173c80", .7) + P("M4 15.6L14.6 46.4L9.4 47.2L.6 18.4Z", F("pq"), "#8a1b20", .8) + P("M3 17.2L10.8 46.4M6 16L18.4 43.4", null, "#fff", .35, ' opacity=".45"') + P("M9.8 45.6l1.6-.6M17.6 43l1.2-.8", null, "#173c80", .7) +
          /* corps */
          P("M-9.4 -2Q-12.6 10 -4.4 20.4Q4 24.6 9.4 16Q12.4 6 6.4 -4.4Z", F("pr"), "#8a1b20", 1.1) +
          P("M-8 4q2 1.6 4 0M-7.4 8.4q2 1.6 4 0M-6.2 12.8q2 1.6 4 0M-3.4 2q2 1.6 4 0M-3 6.6q2 1.6 4 0", null, "#b8232a", .55) +
          /* aile étagée */
          '<g clip-path="url(#' + u + 'mpa)">' + P("M1 -2.6Q13.6 1 12.6 18Q10.6 26.4 6.4 31Q2 20 0 8Z", "#e4343a") + P("M0 5Q8 8.4 13 5V12Q7 15 0 12Z", "#ffd23f") + P("M0 6.4Q6.4 9 13 6.4M.6 9.2Q7 11.6 13 9", null, "#d9a500", .55) + P("M0 12Q7 15 13 12V34H0Z", F("pb")) + P("M2.4 13.4L6.4 31M5.4 13.8L8.4 29M8.4 13.6L10 26M11 12.8L11.4 22", null, "#173c80", .6) + P("M3 14l3.4 15", null, "#7fb0ff", .5, ' opacity=".7"') + P("M1.6 .4q3.6 1.4 6.6 0M1 3q4 1.6 8 0", null, "#b8232a", .55) + "</g>" +
          P("M1 -2.6Q13.6 1 12.6 18Q10.6 26.4 6.4 31Q2 20 0 8Z", null, "#8a1b20", .9) +
          /* pattes qui agrippent l'épaule */
          P("M-3.4 18.4v3M1.6 18.6v3", null, "#6d6d76", 1.6) + P("M-6.4 22.2h3.4l2 .4M-1.4 22.2h3.4l2 .4", null, "#8a8a94", 1.3) + P("M-6.8 22.4l-.6 .8M3.8 22.6l.6 .8M-1.8 22.4l-.6 .8", null, "#2b2b2b", .6) +
          /* tête */
          C(-3, -10, 9.6, F("pr"), ' stroke="#8a1b20" stroke-width="1.1"') + P("M-8 -16.2q3-3 6.4-2M-5.4 -18q3-2 6 0M-.4 -14.6q2.6-.6 4.6 1", null, "#b8232a", .6) + E(-3.4, -15.4, 3.4, 1.6, "#fff", ' opacity=".2"') +
          P("M-11.2 -12.2Q-8.4 -17.4 -4 -14.6Q-2.6 -9.4 -5.8 -5.8Q-10 -5.8 -11.2 -12.2Z", "#fbf4ec", "#e9d8cc", .4) + P("M-9.6 -9.4h1.6M-9 -7.8h2M-7.6 -6.6h1.4M-5.4 -9.4h1M-5 -8h1", null, "#d9475a", .4) +
          '<g class="av-cligne">' + C(-6.8, -11.6, 2, "#f6e7a6", ' stroke="#6a6458" stroke-width=".4"') + C(-6.8, -11.6, 1.05, "#120c16") + C(-7.4, -12.2, .45, "#fff") + "</g>" +
          P("M-11 -13.2Q-17.4 -14.4 -18.8 -8Q-18.8 -4.6 -16.8 -3.4Q-17.2 -7 -14.6 -8Q-12.6 -8.4 -10.6 -7.6Z", "#f2ead8", "#6a6458", .7) + P("M-10.8 -7.6Q-14 -7.4 -15.4 -4.8Q-13 -3.2 -10.4 -5Z", "#2b2b2b", "#111", .4) +
          P("M-12.6 -12.8Q-16.4 -12.6 -17.4 -9", null, "#fff", .6, ' opacity=".8"') + C(-12.2, -11.4, .45, "#6a6458") + "</g>";

      case "a-robot": /* petit robot volant : écran-visage aux yeux lumineux, antenne à ressort et LED, oreilles à boulons, écran π, propulseur */
        return '<g transform="translate(162 118)"><g class="av-flotte">' + D(LG("rm", "#f6f8fc", "#c9d1e0", "#97a3bb") + LG("rc", "#e4e9f2", "#aab6cc", "#7d889c") + RG("rs", "#24345e", "#16203d", "#0b1128", .5, .4) + LG("rf", "#bff4ff", "#38e1ff", "#38e1ff") + RG("rg", "#38e1ff", "#38e1ff", "#38e1ff", .5, .5, .5)) +
          /* propulseur */
          E(0, 31, 10, 2.6, "#38e1ff", ' opacity=".35" class="av-pulse"') + '<g class="av-flamme">' + P("M-4 25.4Q0 37 4 25.4Z", F("rf"), null, 0, ' opacity=".9"') + P("M-2 25.4Q0 31 2 25.4Z", "#fff") + "</g>" +
          P("M-6 22.4h12l-2 3.4h-8Z", "#7d889c", L, .8) + P("M-4.4 24h8.8", null, "#c9d1e0", .5) +
          /* bras : la gauche fait coucou, la droite pendante */
          P("M-11.4 11Q-18 8.6 -19.4 2.4", null, L, 3) + P("M-11.4 11Q-18 8.6 -19.4 2.4", null, "#aab6cc", 1.8) + C(-19.6, 1.4, 2.4, "url(#" + u + 'mrc)', ' stroke="' + L + '" stroke-width=".9"') + P("M-21.4 -.4l-1-1.6M-19.6 -1l0-1.8M-17.8 -.4l1-1.6", null, L, .9) +
          P("M11.4 12Q17.6 14 18.4 20", null, L, 3) + P("M11.4 12Q17.6 14 18.4 20", null, "#aab6cc", 1.8) + C(18.6, 21, 2.4, "url(#" + u + 'mrc)', ' stroke="' + L + '" stroke-width=".9"') +
          /* corps */
          '<rect x="-12" y="6.4" width="24" height="16.4" rx="6" fill="url(#' + u + 'mrc)" stroke="' + L + '" stroke-width="1.2"/>' + P("M-9.6 8.6h19.2", null, "#fff", .7, ' opacity=".6"') +
          '<rect x="-6.6" y="10" width="13.2" height="8" rx="2" fill="#16203d" stroke="#5a6478" stroke-width=".5"/><text x="0" y="14.6" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#ffd23f" class="av-pulse-lent">π</text>' +
          C(-9.6, 9, .6, "#7d889c") + C(9.6, 9, .6, "#7d889c") + C(-9.6, 20.2, .6, "#7d889c") + C(9.6, 20.2, .6, "#7d889c") +
          /* cou */
          '<rect x="-4" y="3.6" width="8" height="3.4" rx="1" fill="#5a6478"/>' + P("M-4 5.3h8", null, "#9aa3b8", .5) +
          /* antenne à ressort */
          P("M0 -16.6l-1.6-1 3.2-1.2-3.2-1.2 3.2-1.2-1.6-1V-24", null, L, .9) + C(0, -25, 4.6, "#ff4f6a", ' opacity=".25" class="av-pulse"') + C(0, -25, 2.6, "#ff4f6a", ' stroke="#9a1f34" stroke-width=".6" class="av-pulse"') + C(-.8, -25.8, .8, "#fff", ' opacity=".9"') +
          /* tête */
          C(-15.4, -6.4, 3.2, "url(#" + u + 'mrc)', ' stroke="' + L + '" stroke-width="1"') + C(-15.4, -6.4, 1, "#5a6478") + C(15.4, -6.4, 3.2, "url(#" + u + 'mrc)', ' stroke="' + L + '" stroke-width="1"') + C(15.4, -6.4, 1, "#5a6478") +
          '<rect x="-14.4" y="-16.6" width="28.8" height="20.6" rx="7.4" fill="url(#' + u + 'mrm)" stroke="' + L + '" stroke-width="1.2"/>' + P("M-10 -15.2h12", null, "#fff", 1, ' opacity=".8"') +
          '<rect x="-10.8" y="-13.2" width="21.6" height="12.8" rx="4.4" fill="url(#' + u + 'mrs)" stroke="#0b1128" stroke-width=".6"/>' +
          '<g class="av-cligne">' + '<rect x="-8.6" y="-11.2" width="5.6" height="7" rx="2.8" fill="#38e1ff" opacity=".3"/><rect x="3" y="-11.2" width="5.6" height="7" rx="2.8" fill="#38e1ff" opacity=".3"/>' +
          '<rect x="-7.8" y="-10.4" width="4" height="5.4" rx="2" fill="#38e1ff"/><rect x="3.8" y="-10.4" width="4" height="5.4" rx="2" fill="#38e1ff"/><rect x="-7" y="-9.6" width="1.4" height="1.8" rx=".7" fill="#fff"/><rect x="4.6" y="-9.6" width="1.4" height="1.8" rx=".7" fill="#fff"/></g>' +
          P("M-2.6 -3.6q2.6 1.8 5.2 0", null, "#38e1ff", .9) + '<rect x="-9.4" y="-4.4" width="2.4" height="1.2" rx=".4" fill="#ff7aa0" opacity=".8"/><rect x="7" y="-4.4" width="2.4" height="1.2" rx=".4" fill="#ff7aa0" opacity=".8"/>' +
          P("M-9.6 -12.4L-4 -12.4L-8.6 -1.4Z", "#fff", null, 0, ' opacity=".08"') + "</g></g>";

      case "a-dragon": /* bébé dragon : aile membraneuse à doigts, écailles, plaques ventrales, cornes annelées, crête dorsale, queue en pique, petite flamme */
        return '<g transform="translate(158 122)">' + D(RG("dg", "#6fe0a4", "#2fae6a", "#17663f") + LG("dw", "#b8f5d6", "#5fd496", "#2fae6a", 1, 1) + LG("dh", "#fff3b0", "#ffd23f", "#b8860b") + LG("df", "#fff6b0", "#ffb02e", "#ff5a1f", 1, 0) + '<clipPath id="' + u + 'mdc"><ellipse cx="2" cy="12" rx="12" ry="13"/></clipPath>') +
          /* aile lointaine */
          P("M2 -2L14 -19L13.4 -7L21 -10.4L16 2Z", "#3f9e72", "#1d6b45", .9) + P("M2 -1L14 -19M4 0L21 -10.4", null, "#1d6b45", .8) +
          /* queue en pique avec crête */
          P("M8 19.6Q20.6 25 22 34.4Q20.6 38.4 15 37.4Q16.4 30 6 26Z", F("dg"), "#1d6b45", 1.1) + P("M18.6 32.6L28.6 34.6L22 41.6Z", "#ffd23f", "#9a7300", .8) + P("M20.8 35.6l3.4.6", null, "#fff6b0", .6) +
          P("M14 22.4l2.6-2.4.4 3.4M18.4 26.4l2.8-1.6-.2 3.2", "#ffd23f", "#9a7300", .5) +
          /* crête dorsale */
          P("M7 -2.4l4.4-1.6-.8 4.2M11 2.6l4.6-.6-2 3.8M13 8.4l4.2.6-2.8 3.2", "#ffd23f", "#9a7300", .6) +
          /* corps, écailles, ventre */
          E(2, 12, 12, 13, F("dg"), ' stroke="#1d6b45" stroke-width="1.2"') +
          '<g clip-path="url(#' + u + 'mdc)">' + (function () { var v = ""; for (var y = 0; y < 26; y += 3.4) for (var x = 4 + (y / 3.4 % 2) * 1.7; x < 15; x += 3.4) v += "M" + x.toFixed(1) + " " + y.toFixed(1) + "q1.7 1.8 3.4 0"; return P(v, null, "#1d7a4a", .5, ' opacity=".7"'); })() + "</g>" +
          E(-.6, 16, 6.4, 8.6, "#d8f6e2", ' stroke="#9fd8b6" stroke-width=".5"') + P("M-5.6 10.4q5 1.6 10 0M-6.6 13.6q6 1.8 12 0M-6.6 17q6 1.8 12 0M-5.8 20.4q5.2 1.6 10.4 0M-4 23.2q4 1 8 0", null, "#9fd8b6", .6) +
          /* pattes */
          E(9.6, 20.6, 4.6, 5.6, F("dg"), ' stroke="#1d6b45" stroke-width=".9"') + P("M6.6 25.6l-.6 1.6M9 26.2v1.8M11.4 25.8l.6 1.6", null, "#fff", .7) +
          P("M-4.4 17.6Q-8.6 19.6 -9.4 24", null, "#1d6b45", 3.6) + P("M-4.4 17.6Q-8.6 19.6 -9.4 24", null, "#3fc47e", 2.2) + P("M-11 24.6l.2 1.4M-9.4 25v1.6M-7.8 24.6l.4 1.4", null, "#fff", .7) +
          /* tête */
          P("M5 -12.6L11.4 -16.8L9.6 -10.6L13.4 -8.4L5 -6.4Z", "#7ee0b0", "#1d6b45", .8) + P("M6.4 -11l3.4-3M6.6 -8.6l4.4-.4", null, "#1d6b45", .5) +
          P("M-1 -17Q1 -26 7.4 -28.4Q3.4 -24 3.4 -16.6Z", "url(#" + u + 'mdh)', "#9a7300", .7) + P("M.6 -21.6l2.6.4M1.8 -24.2l2.2.6", null, "#9a7300", .45) +
          P("M-7.6 -17.4Q-7.6 -26.4 -2 -29.4Q-4.4 -24 -3.4 -17Z", "url(#" + u + 'mdh)', "#9a7300", .7) + P("M-6.6 -21.4l2.6.2M-5.6 -24.4l2.4.4", null, "#9a7300", .45) +
          P("M-2 -18.6Q8.4 -16.8 6.4 -6.2Q4.2 2 -4 2L-14 .2Q-20.6 -.8 -21.4 -5Q-21.6 -9.6 -16.4 -10.4Q-12.4 -18.6 -2 -18.6Z", F("dg"), "#1d6b45", 1.2) +
          P("M-14.6 -1.4Q-8 1.2 -1.6 0.4", null, "#a8ecc6", 1.4, ' opacity=".6"') + E(-5, -14.6, 5, 2, "#fff", ' opacity=".22"') +
          P("M-20.6 -2.6Q-14.4 -.6 -8 -3.4", null, "#1d6b45", .8) + P("M-15.4 -1.8l.9 1.8.9-1.8Z", "#fff", "#9fd8b6", .3) + C(-19.4, -6.6, .7, "#1d6b45") + joue(-10.6, -4.6, 2) +
          P("M-13.4 -13.8q4-2.6 8.4-.4", null, "#1d6b45", 1.1) + oeil(-9, -9.8, 3, "#ffcf3a") + E(-9, -9.6, .55, 1.7, "#120c16") + C(-10, -11, .7, "#fff") +
          /* fumée et flamme */
          P("M-21 -8.6q-2-1.4-1-3.2q1-1.6-.4-3", null, "#c9d6cf", .7, ' opacity=".7"') +
          '<g class="av-flamme">' + P("M-21 -3.2Q-26 -8 -31 -3.6Q-27.4 -2.4 -31.4 1Q-26 1.4 -21 -1Z", "url(#" + u + 'mdf)', "#e0501a", .5) + P("M-21.2 -2.4Q-24 -4.4 -26.6 -2.6Q-24 -1.2 -21.2 -1.4Z", "#fff6b0") + "</g>" +
          /* aile proche, animée */
          '<g class="av-aile">' + P("M4 -2L24 -24Q21 -15 30.6 -13Q24.6 -7.4 31.6 1.6Q24 2 19 7.4Q12 6 4 4Z", "url(#" + u + 'mdw)', "#1d6b45", 1.1) +
          P("M4.4 0L24 -24M10 2L30.6 -13M14 4L31.6 1.6", null, "#1d6b45", 1.1) + P("M8 -1L20.6 -16.6M14 .4L27 -9.4M17 3L28 1.4", null, "#e6fff2", .5, ' opacity=".7"') + P("M24 -24l1.6-2.2", null, "#fff", .9) + "</g></g>";

      case "a-phenix": /* phénix (v6, style « oiseau de feu » demandé) : de face, ailes déployées en V faites de langues de flamme
         (rouge à la racine → orange → jaune à la pointe, liseré clair entre chaque langue), flamme sur le poitrail, tête de profil tournée vers l'avatar,
         huppe et queue de flammes ondulantes ; battement d'ailes et corps qui se soulève ; repère centré sur le corps (voir poserAmi) */
        /* une langue de flamme : base en (0,0), pointe en (L, cu) ; épaisseur w ; cu = recourbement de la pointe */
        var lang = function (L, w, cu, fill, st) {
          return P("M0 " + (-w / 2) + "C" + (L * .34) + " " + (-w * 1.05) + " " + (L * .74) + " " + (-w * .55 + cu * .8) + " " + L + " " + cu +
            "C" + (L * .72) + " " + (w * .25 + cu * .45) + " " + (L * .36) + " " + (w * .8) + " 0 " + (w / 2) + "Z", fill, st === 0 ? null : "#fff4e0", st || 1);
        };
        /* langue en trois couches : flamme rouge-orange, cœur orange-jaune, âme jaune pâle (pas de traits : des aplats, comme un logo) */
        var langue = function (x, y, an, L, w, cu) {
          return '<g transform="translate(' + x + " " + y + ") rotate(" + an + ')">' + lang(L, w, cu, F("xf"), 1.1) +
            '<g transform="translate(' + (L * .16) + ' 0)">' + lang(L * .8, w * .52, cu * .82, F("xi"), 0) + "</g>" +
            '<g transform="translate(' + (L * .34) + ' 0)">' + lang(L * .52, w * .2, cu * .6, "#fff3b8", 0) + "</g></g>";
        };
        /* aile droite (vers l'extérieur) ; la gauche est son miroir. Plumes du bas d'abord, bord d'attaque par-dessus */
        var PL = [[12, 22, 9, 6], [-3, 30, 11, 5], [-18, 37, 12, 5], [-32, 43, 13, 7], [-46, 48, 13.5, 9], [-60, 51, 13.5, 10]];
        var aile = function () {
          return PL.map(function (q, j) { return langue(4 + j * .3, -4 - j * 1.1, q[0], q[1], q[2], q[3]); }).join("");
        };
        var bat = function (sd) { var h = -9 * sd, b2 = 9 * sd; return '<animateTransform attributeName="transform" type="rotate" values="' + h + " " + (4 * sd) + " -6;" + b2 + " " + (4 * sd) + " -6;" + h + " " + (4 * sd) + ' -6" keyTimes="0;.4;1" dur="1.15s" repeatCount="indefinite" calcMode="spline" keySplines=".5 0 .7 1;.3 0 .5 1"/>'; };
        /* queue : 5 flammes qui pendent et ondulent */
        var QU = [[110, 28, 8, 9], [99, 40, 9.5, -9], [90, 48, 10, 6], [81, 40, 9.5, 9], [70, 28, 8, -9]];
        var queue = QU.map(function (q, j) { return '<g><animateTransform attributeName="transform" type="rotate" values="0 0 14;' + (j % 2 ? 4 : -4) + ' 0 14;0 0 14" dur="' + (1.6 + j * .22) + 's" repeatCount="indefinite"/>' + langue(0, 14, q[0], q[1], q[2], q[3]) + "</g>"; }).join("");
        /* huppe : 4 mèches de flamme vers l'arrière */
        var huppe = [[-124, 10, 4.2, -3], [-104, 14, 4.8, -4], [-82, 13, 4.6, -4], [-62, 10, 4, -3]].map(function (q, j) { return langue(-1 + j * 1.4, -26, q[0], q[1], q[2], q[3]); }).join("");
        return D('<radialGradient id="' + u + 'mxg"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset=".5" stop-color="#ff8a2a" stop-opacity=".18"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>' +
          LG("xf", "#a8140c", "#e43c14", "#ff9a22", 1, 0) + LG("xi", "#f26a1a", "#ffa62a", "#ffd23f", 1, 0) + LG("xc", "#c81e12", "#f2661c", null, 1, 0) +
          RG("xb", "#ffcf4a", "#f0581a", "#b81a0e", .5, .35, .8) + RG("xh", "#ff9a2a", "#e8401a", "#b81a0e", .4, .35, .8) + LG("xp", "#fff2a8", "#ffbf2a", "#f2661c")) +
          C(0, 2, 52, F("xg"), ' class="av-pulse-lent"') +
          '<g><animateTransform attributeName="transform" type="translate" values="0 2;0 -2.6;0 2" keyTimes="0;.4;1" dur="1.15s" repeatCount="indefinite" calcMode="spline" keySplines=".5 0 .7 1;.3 0 .5 1"/>' +
          queue +
          "<g>" + bat(1) + aile() + "</g>" +
          '<g transform="scale(-1 1)"><g>' + bat(1) + aile() + "</g></g>" +
          /* corps en goutte */
          P("M0 -18C8 -16 11 -6 10 4C9 13 5 19 0 22C-5 19 -9 13 -10 4C-11 -6 -8 -16 0 -18Z", F("xb"), "#fff4e0", .9) +
          /* flamme du poitrail */
          P("M0 18C-6 13 -7 5 -4 -2C-3 2 -1 3 0 1C-1 -4 1 -9 4 -11C3 -6 6 -2 6 4C6 10 4 15 0 18Z", F("xp"), null, 0, ' class="av-flamme"') +
          P("M0 14C-3 10 -3 5 -1 1C0 4 2 5 2 8C2 11 1 13 0 14Z", "#fff6c4", null, 0, ' opacity=".9"') +
          huppe +
          /* tête de profil, tournée vers l'avatar */
          P("M-7 -20C-7 -26 -2 -29 3 -27C6 -26 7 -22 6 -18C5 -15 2 -13 -1 -13C-5 -14 -7 -16 -7 -20Z", F("xh"), "#fff4e0", .8) +
          P("M-4 -26Q0 -28 4 -25", null, "#ffcf3a", 1, ' opacity=".8"') +
          /* bec crochu */
          P("M-6.6 -22.4C-10 -22.6 -13 -20.6 -13.6 -16.6C-12.2 -18 -10.6 -18.6 -9.2 -18.6L-6 -18.4Z", "#ffcf3a", "#8a3a08", .5) +
          P("M-13 -17.4L-13.6 -16.6L-12.4 -17Z", "#5a2408") + P("M-6.2 -18.6L-9.6 -18.4Q-8 -16.8 -5.6 -17.2Z", "#e89a1a", "#8a3a08", .35) +
          /* œil perçant, sourcil de flamme */
          '<g class="av-cligne">' + E(-3.2, -21.6, 1.6, 1.3, "#fff6c4") + C(-3.4, -21.6, .9, "#2a0a06") + C(-3.8, -22, .32, "#fff") + "</g>" +
          P("M-5.8 -23.6Q-3 -25.2 -.4 -23.4", null, "#7a1006", .8) +
          "</g>" +
          /* braises */
          [[-16, 30, 0], [16, 24, .7], [30, -30, 1.4], [-28, -14, .35], [6, -44, 1.05], [-8, 52, .5]].map(function (q) { return C(q[0], q[1], .9, "#ffe680", ' class="av-braise" style="animation-delay:' + q[2] + 's"'); }).join("");

      case "a-gelee": /* cube de gelée en relief : trois faces translucides, noyau, bulles, texture pixel, flaque ; il tremblote */
        s = "";
        [[-12, -19, .22], [-4, -6, .18], [2, -14, .2], [-9, -10, .14], [4, -5, .16], [-1, -21, .2]].forEach(function (q) { s += '<rect x="' + q[0] + '" y="' + q[1] + '" width="2.2" height="2.2" fill="#e8ffe6" opacity="' + q[2] + '"/>'; });
        return '<g transform="translate(160 152)">' + D(LG("gf", "#8af08a", "#4fc24a", null, 0, 1) + LG("gt", "#d4ffd0", "#9aea94", null, 0, 1) + LG("gr", "#4fb84a", "#2f8a2a", null, 0, 1)) +
          E(0, .6, 19, 3.2, "#2f8a2a", ' opacity=".2"') + E(-2, .2, 15, 1.8, "#6fdc6a", ' opacity=".5"') +
          '<g class="av-gelee">' +
          /* noyau vu à travers */
          P("M7 -22H14V-6L7 0Z", "url(#" + u + 'mgr)', null, 0, ' opacity=".85"') + P("M-14 -22L-8 -28H14L8 -22Z", "url(#" + u + 'mgt)', null, 0, ' opacity=".85"') +
          '<rect x="-8" y="-15" width="11" height="11" fill="#2a8a24" opacity=".5"/>' + P("M3 -15l3-3v11l-3 3Z", "#1f6e1a", null, 0, ' opacity=".45"') + P("M-8 -15l3-3h11l-3 3Z", "#5fc45a", null, 0, ' opacity=".45"') +
          '<rect x="-14" y="-22" width="22" height="22" fill="url(#' + u + 'mgf)" opacity=".72"/>' + s +
          P("M8 -22L14 -28V-6L8 0Z", "url(#" + u + 'mgr)', null, 0, ' opacity=".55"') +
          P("M-14 -22L-8 -28H14L8 -22ZM8 -22L14 -28V-6L8 0ZM-14 -22H8V0H-14Z", null, "#2f8a2a", 1.1) + P("M-13 -21.6L-8 -26.8H12.6", null, "#f0fff0", .7, ' opacity=".7"') +
          C(4.6, -18.4, 1.2, "none", ' stroke="#e8ffe6" stroke-width=".5" opacity=".9"') + C(-11.4, -5, .9, "none", ' stroke="#e8ffe6" stroke-width=".45" opacity=".8"') + C(11.2, -12, .8, "none", ' stroke="#e8ffe6" stroke-width=".4" opacity=".8"') + C(5.6, -4.4, .6, "#e8ffe6", ' opacity=".6"') +
          '<g class="av-cligne"><rect x="-11.4" y="-17" width="5" height="5" fill="#1c2a18"/><rect x="-1.4" y="-17" width="5" height="5" fill="#1c2a18"/><rect x="-10.4" y="-16" width="2" height="2" fill="#fff"/><rect x="-.4" y="-16" width="2" height="2" fill="#fff"/></g>' +
          '<rect x="-7" y="-9" width="6.4" height="2.4" fill="#1c2a18"/><rect x="-5.6" y="-6.6" width="3.6" height="1.4" fill="#d24a6a"/>' + '<rect x="-13" y="-11" width="2.6" height="1.6" fill="#ff8a9a" opacity=".55"/><rect x="2" y="-11" width="2.6" height="1.6" fill="#ff8a9a" opacity=".55"/>' +
          P("M-11.6 -19.6h6", null, "#f4fff2", 1.8, ' opacity=".85"') + P("M-11.6 -16.6v3", null, "#f4fff2", 1.4, ' opacity=".55"') + P("M9.4 -21v5", null, "#e8ffe6", .9, ' opacity=".5"') +
          P("M8 -1.6q.8 2.6 2.2 2.4q1.2-.4 .4-2.6", "#6fdc6a", "#2f8a2a", .5, ' opacity=".85"') + "</g></g>";

      case "a-licorne": /* licorne (refaite) : proportions de poney, tête ronde et museau, crinière et queue pastel en mèches bouclées, corne torsadée dorée, sabots dorés, cils, étincelles */
        s = "";
        [[.18, 1.4], [.34, 1.2], [.5, 1], [.65, .8], [.79, .6]].forEach(function (q) { var t = q[0], a = [-15.6 + (-17.6 + 15.6) * t, -51.2 + (-66 + 51.2) * t], b = [-11.4 + (-17.6 + 11.4) * t, -52 + (-66 + 52) * t]; s += "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + "L" + b[0].toFixed(1) + " " + (b[1] + q[1]).toFixed(1); });
        var CL = "#9a8cc4", ext = ' stroke="' + CL + '" stroke-width="2.4" stroke-linejoin="round"';
        var corps = "M-6 -29Q-9 -19 -2 -15.4Q8 -12.6 17 -14Q24.4 -15.6 24 -23Q23.4 -31.4 13 -32Q1 -32.6 -6 -29Z", cou = "M-3.8 -27Q-9.4 -34 -8.2 -42L.8 -41.4Q-.4 -34 4.6 -29.6Z";
        var jambe = function (d, f) { return P(d, f, CL, 1); }, sabot = function (x, f) { return P("M" + (x - .2) + " -3.6H" + (x + 5.2) + "Q" + (x + 5.8) + " 0 " + (x + 5.2) + " 0H" + (x - .2) + "Q" + (x - .8) + " 0 " + (x - .2) + " -3.6Z", f, "#a87a00", .6) + P("M" + (x + .6) + " -2.6h1.6", null, "#fff", .6, ' opacity=".9"') + P("M" + (x + .2) + " -3.8q1.2-1.4 2.5-.2q1.2-1.2 2.5.2", "#fff", "#d6c9f0", .4); };
        return '<g transform="translate(158 152)">' + D(RG("lb", "#ffffff", "#f7f2ff", "#d9cdf2", .4, .3) + RG("lt", "#ffffff", "#f7f2ff", "#ddd2f4", .4, .3) + LG("lh", "#fff6c4", "#ffd23f", "#c99a10", 1, 1) + LG("lm", "#ffb3dc", "#d4b6ff", null, 0, 1) + LG("ln", "#c7a6ff", "#9fd2ff", null, 0, 1) + LG("lq", "#ffb3dc", "#c7a6ff", "#9fd2ff")) + ombre(8, 19) +
          /* queue en mèches bouclées */
          '<g class="av-queue" style="transform-origin:0% 10%">' + P("M21.6 -27Q31 -30 31.4 -20Q31.6 -12 27 -6Q30.6 -6.4 32 -9Q31.6 -3 26 -2.4Q22 -4 24.4 -10Q26.4 -16 21.6 -21Z", F("lq"), "#a87ac4", .7) +
          P("M22 -25Q28.6 -25 28 -17Q27.6 -11 24.4 -7Q22.6 -12 24.2 -16Q24.6 -20 21.4 -22Z", F("ln"), "#8a7ac4", .6) + P("M23.4 -27Q30 -27 29.6 -18Q29.2 -11 26.4 -6.4", null, "#fff", .7, ' opacity=".75"') + P("M23.4 -22.6Q26.4 -19 25 -12", null, "#a0e8c8", 1.1) + "</g>" +
          /* pattes lointaines */
          jambe("M-.2 -19Q-.8 -10 0 -3.4H4.6Q5.2 -10 5.8 -19Z", "#e6def6") + sabot(-.2, "#e0b232") + jambe("M15.6 -20Q23.6 -22 22.8 -14L22.2 -3.4H17.8Q17.6 -10 15.6 -14Z", "#e6def6") + sabot(17.6, "#e0b232") +
          /* pattes proches */
          jambe("M-4.6 -19Q-5.2 -10 -4.4 -3.4H.2Q.8 -10 1.4 -19Z", F("lt")) + sabot(-4.6, F("lh")) + jambe("M11.6 -20Q19.6 -22 18.8 -14L18.2 -3.4H13.8Q13.6 -10 11.6 -14Z", F("lt")) + sabot(13.4, F("lh")) +
          P("M-4.4 -9.6h3.6M13.8 -9.6h3.6", null, "#d6c9f0", .6) +
          /* corps, encolure et tête d'un seul trait */
          P(corps, CL, null, 0, ext) + P(cou, CL, null, 0, ext) + C(-11, -44.4, 8.6, CL, ext) + E(-19.2, -40.4, 5.8, 4.6, CL, ext + ' transform="rotate(-18 -19.2 -40.4)"') +
          P(corps, F("lb")) + P(cou, F("lb")) + C(-11, -44.4, 8.6, F("lb")) + E(-19.2, -40.4, 5.8, 4.6, "#fbeef6", ' transform="rotate(-18 -19.2 -40.4)"') +
          P("M-2 -27.6Q8 -31.4 18 -29.4", null, "#fff", 1.3, ' opacity=".9"') + P("M-1 -16.6Q8 -14 17 -15.2", null, "#cfc2ec", .8) + P("M-14 -50.6Q-9 -53.4 -5 -50", null, "#fff", 1, ' opacity=".8"') +
          /* crinière en mèches */
          P("M-9 -53Q2 -54 3.6 -45Q4.8 -37 9 -31Q2 -31.6 -.6 -38Q-3 -44 -6 -47Z", F("lm"), "#c07ab0", .7) +
          P("M-11 -53.4Q-1.6 -56 .4 -47Q1.4 -40 5 -35.4Q-1 -36 -2.4 -42Q-4 -47 -8 -49Z", F("ln"), "#8a7ac4", .7) +
          P("M-12 -52Q-5 -55 -3.4 -49Q-2.4 -44 -.4 -40.6Q-5 -42 -5.6 -46Q-7 -50 -10 -50Z", "#ffc6e2", "#c07ab0", .6) +
          P("M-7 -53.6Q1.4 -52.6 2 -44.6Q2.6 -38.4 6.6 -33.4", null, "#fff", .7, ' opacity=".8"') + P("M-8.6 -51.6Q-3.6 -50 -2.6 -44.6", null, "#a0e8c8", 1.1) +
          /* oreille */
          P("M-8.8 -50.4Q-8.4 -58 -4.6 -59.4Q-3.6 -54 -5 -49.6Z", F("lb"), CL, .9) + P("M-7.8 -51Q-7.4 -56 -5.2 -57.4Q-4.8 -54 -5.8 -50.6Z", "#ffc2dc") +
          /* corne torsadée */
          C(-17.6, -66, 3, "#fff6c4", ' opacity=".5" class="av-pulse-lent"') + P("M-15.6 -51.2L-17.6 -66L-11.4 -52Z", F("lh"), "#a87a00", .7) + P(s, null, "#a87a00", .5) + P("M-14.6 -52.6L-17 -63.6", null, "#fff", .55, ' opacity=".85"') +
          /* mèche sur le front */
          P("M-13.6 -51.6Q-19 -52.4 -21.4 -47.4Q-17.6 -49.6 -15 -48.4Q-16.6 -46.4 -16.4 -44.4Q-13.6 -48 -11.4 -49Z", F("lm"), "#c07ab0", .6) + P("M-14.4 -50.8Q-18 -50.6 -19.6 -48.4", null, "#fff", .5, ' opacity=".8"') +
          /* visage */
          '<g class="av-cligne">' + E(-12.6, -44.4, 2.7, 3.3, "#2a1d33") + E(-12.6, -44, 2.1, 2.6, "#8a62d6") + E(-12.6, -43.6, 1.1, 1.4, "#1a0f26") + C(-13.5, -45.5, .85, "#fff") + C(-11.8, -42.8, .4, "#fff") + "</g>" +
          P("M-14.8 -46.8l-1.6-1.2M-13.8 -47.6l-1-1.8M-12.4 -47.8l-.2-1.8", null, "#2a1d33", .55) +
          E(-23.4, -41.8, .8, .55, "#c99ab8") + P("M-22.6 -38.2Q-20.6 -36.6 -18.4 -38", null, "#b07a9e", .6) + joue(-16.4, -39.6, 2.1) +
          scint(-26, -58, 2.6, "#fff6b0", ' class="av-scint"') + scint(32, -30, 2.2, "#ffc2dc", ' class="av-scint" style="animation-delay:.6s"') + scint(-24, -24, 1.8, "#c7e6ff", ' class="av-scint" style="animation-delay:1.2s"') + scint(8, -40, 1.6, "#fff", ' class="av-scint" style="animation-delay:1.7s"') + "</g>";

      case "a-axolotl": /* axolotl : peau rose nacrée, branchies plumeuses qui ondulent, sourire, taches, nageoire translucide, bulles */
        var br = function (x, y, a, L) { var r = a * Math.PI / 180, cx = Math.cos(r), cy = Math.sin(r), q = [x + cx * L, y + cy * L], f = "";
          for (var k = 1; k < 6; k++) { var t = k / 6, px = x + cx * L * t, py = y + cy * L * t; f += "M" + px.toFixed(1) + " " + py.toFixed(1) + "l" + (-cy * 2.6 + cx * .8).toFixed(1) + " " + (cx * 2.6 + cy * .8).toFixed(1) + "M" + px.toFixed(1) + " " + py.toFixed(1) + "l" + (cy * 2.6 + cx * .8).toFixed(1) + " " + (-cx * 2.6 + cy * .8).toFixed(1); }
          return P(f, null, "#ff8fc0", .9, ' stroke-linecap="round"') + P("M" + x + " " + y + "Q" + (x + cx * L * .5 - cy * 1.4).toFixed(1) + " " + (y + cy * L * .5 + cx * 1.4).toFixed(1) + " " + q[0].toFixed(1) + " " + q[1].toFixed(1), null, "#e8337a", 1.5, ' stroke-linecap="round"'); };
        return '<g transform="translate(160 152)">' + D(RG("xb", "#ffe0ec", "#ffb3cf", "#e9779f", .4, .25) + RG("xh", "#ffe6f0", "#ffbcd6", "#ea80a6", .35, .3)) + ombre(4, 22) +
          '<g class="av-queue" style="transform-origin:14px -9px">' + P("M12 -15Q26 -22 37 -15Q33 -9 24 -7Q17 -6 12 -8Z", "#ffd6e6", "#e98fb3", .7, ' opacity=".9"') + P("M12 -14Q24 -16 35 -15Q27 -10 12 -9Z", "url(#" + u + 'mxb)', "#c8577f", .8) + P("M16 -13.6Q24 -14.4 31 -14.6", null, "#fff", .6, ' opacity=".6"') + P("M18 -19l1 3M23 -20l.6 3.4M28 -19.6l0 3", null, "#e98fb3", .5) + "</g>" +
          /* pattes arrière puis corps */
          P("M10 -6Q11 0 9 0.4L13 .4Q14 -3 13 -6Z", "#f49dbd", "#c8577f", .6) + P("M8.6 .2l-1 -1M10.6 .4l-.6 -1.3M12.6 .4l.2 -1.3", null, "#c8577f", .4) +
          P("M-10 -9Q-4 -19 6 -18Q16 -17 17 -10Q17 -3 8 -3Q-2 -2 -8 -4Z", "url(#" + u + 'mxb)', "#c8577f", 1) + P("M-4 -17Q6 -20 14 -15", null, "#ffc6da", 2, ' opacity=".7"') + P("M-2 -18.4Q4 -21.6 12 -19", null, "#ffd6e6", 1.4, ' opacity=".85"') +
          C(2, -12, .7, "#e9779f") + C(7, -9, .6, "#e9779f") + C(11, -13, .6, "#e9779f") + C(-2, -8, .5, "#e9779f") + P("M-4 -5Q4 -3 12 -5", null, "#fff", 1, ' opacity=".45"') +
          P("M-4 -5Q-4 0 -6 .4L-2 .4Q-1 -2 -1 -5Z", "#f49dbd", "#c8577f", .6) + P("M-6.4 .3l-.8 -1M-4.6 .4l-.4 -1.3M-2.6 .4l.1 -1.3", null, "#c8577f", .4) +
          /* tête et branchies */
          '<g class="av-queue" style="transform-origin:-8px -20px;animation-duration:1.8s">' + br(-6, -23, -110, 9) + br(-3.4, -20.6, -70, 10) + br(-1.6, -17, -30, 9) + "</g>" +
          E(-15, -16, 12.4, 9.4, "url(#" + u + 'mxh)', ' stroke="#c8577f" stroke-width="1"') + P("M-24 -21Q-17 -26 -8 -23", null, "#fff", 1.4, ' opacity=".6"') +
          '<g class="av-queue" style="transform-origin:-24px -20px;animation-duration:2s;animation-delay:.4s">' + br(-23, -22, -100, 8) + br(-25.6, -19.6, -140, 8.4) + br(-26.6, -16, -175, 7.4) + "</g>" +
          C(-21, -17.4, 1.8, "#1b1320") + C(-21.6, -18, .6, "#fff") + C(-11.4, -18.2, 1.9, "#1b1320") + C(-12, -18.8, .65, "#fff") +
          P("M-25 -11.6Q-19 -7.4 -11 -10.8", null, "#8a2a4a", 1, ' stroke-linecap="round"') + E(-25.4, -12.4, 2.2, 1.2, "#ff6f9f", ' opacity=".35"') + E(-8, -12.4, 2.4, 1.3, "#ff6f9f", ' opacity=".35"') +
          '<g class="av-flotte">' + C(-30, -32, 1.6, "none", ' stroke="#8fd8ff" stroke-width=".7"') + C(-27, -40, 1.1, "none", ' stroke="#8fd8ff" stroke-width=".6"') + C(-32.6, -46, .8, "none", ' stroke="#8fd8ff" stroke-width=".5"') + C(-30.6, -32.6, .45, "#fff") + "</g></g>";
      case "a-kitsune": /* kitsune : renarde blanche aux neuf queues à flammes bleues, marques rouges, cordon à clochette, feux follets bleus */
        var qs = "", fl = "";
        for (var qi = 0; qi < 9; qi++) {
          var ang = (-150 + qi * 12.5) * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang), Lq = 27 + (qi % 2) * 3, bx = 7, by = -12;
          var tx = bx + ca * Lq, ty = by + sa * Lq, nx = -sa, ny = ca, w = 4.6;
          qs += P("M" + bx + " " + by + "Q" + (bx + ca * Lq * .5 + nx * w * 1.4).toFixed(1) + " " + (by + sa * Lq * .5 + ny * w * 1.4).toFixed(1) + " " + tx.toFixed(1) + " " + ty.toFixed(1) + "Q" + (bx + ca * Lq * .55 - nx * w * 1.1).toFixed(1) + " " + (by + sa * Lq * .55 - ny * w * 1.1).toFixed(1) + " " + bx + " " + by + "Z", "url(#" + u + 'mkq)', "#9a8aa8", .7) +
            P("M" + (bx + ca * 6).toFixed(1) + " " + (by + sa * 6).toFixed(1) + "Q" + (bx + ca * Lq * .5 + nx * 2).toFixed(1) + " " + (by + sa * Lq * .5 + ny * 2).toFixed(1) + " " + (tx - ca * 3).toFixed(1) + " " + (ty - sa * 3).toFixed(1), null, "#fff", .8, ' opacity=".8"');
          fl += '<g class="av-flamme" style="animation-delay:' + (qi * .07).toFixed(2) + 's">' + P("M" + (tx - nx * 3).toFixed(1) + " " + (ty - ny * 3).toFixed(1) + "Q" + (tx + ca * 7 - nx * 2).toFixed(1) + " " + (ty + sa * 7 - ny * 2).toFixed(1) + " " + (tx + ca * 10).toFixed(1) + " " + (ty + sa * 10).toFixed(1) + "Q" + (tx + ca * 6 + nx * 3).toFixed(1) + " " + (ty + sa * 6 + ny * 3).toFixed(1) + " " + (tx + nx * 3).toFixed(1) + " " + (ty + ny * 3).toFixed(1) + "Z", "url(#" + u + 'mkf)', null, 0) +
            C((tx + ca * 2.4).toFixed(1), (ty + sa * 2.4).toFixed(1), 1.6, "#eafcff") + "</g>";
        }
        var feu = function (x, y, r, d) { return '<g class="av-flotte" style="animation-delay:' + d + 's"><g class="av-flamme">' + P("M" + x + " " + (y + r) + "Q" + (x - r) + " " + (y + r * .2) + " " + x + " " + (y - r * 1.6) + "Q" + (x + r) + " " + (y + r * .2) + " " + x + " " + (y + r) + "Z", "url(#" + u + 'mkf)') + C(x, y + r * .25, r * .4, "#eafcff") + "</g></g>"; };
        return '<g transform="translate(160 152) scale(.94)">' + D(RG("kq", "#ffffff", "#f3ecf8", "#cfc2dc", .3, .3) + LG("kf", "#eafcff", "#4ad6ff", "#2a5cff") + RG("kc", "#ffffff", "#f6f0fa", "#d6c9e2", .35, .25) + '<radialGradient id="' + u + 'mkr"><stop offset="0" stop-color="#9ff0ff" stop-opacity=".55"/><stop offset=".6" stop-color="#4ad6ff" stop-opacity=".18"/><stop offset="1" stop-color="#4ad6ff" stop-opacity="0"/></radialGradient>') +
          '<circle cx="4" cy="-34" r="38" fill="url(#' + u + 'mkr)" class="av-pulse-lent"/>' + ombre(2, 20) +
          '<g class="av-queue" style="transform-origin:7px -12px;animation-duration:3.4s">' + qs + fl + "</g>" +
          /* corps assis */
          P("M-8 -20Q-12 -6 -9 0H13Q16 -8 12 -16Q8 -24 -2 -26Z", "url(#" + u + 'mkc)', "#9a8aa8", 1) + P("M5 -14Q12 -12 12 -2", null, "#d6c9e2", 1.2) +
          P("M-6 -10V0M-1 -10V0", null, "#9a8aa8", .8) + E(-6.6, -.4, 2.6, 1.2, "#fff", ' stroke="#9a8aa8" stroke-width=".6"') + E(-.8, -.4, 2.6, 1.2, "#fff", ' stroke="#9a8aa8" stroke-width=".6"') +
          /* poitrail en collerette */
          P("M-10 -24Q-14 -16 -8 -12Q-6 -16 -4 -12Q-2 -16 0 -12Q2 -18 -2 -24Z", "#fff", "#cfc2dc", .6) +
          /* cordon rouge et clochette */
          P("M-11 -25Q-4 -20 2 -25", null, "#d42a2a", 1.8) + C(-5, -20.6, 2.2, "#ffd23f", ' stroke="#8a5a00" stroke-width=".5"') + P("M-6.6 -20.2h3.2", null, "#8a5a00", .4) + C(-5, -19.4, .5, "#5a3a00") +
          /* tête */
          P("M-2 -27Q-2 -40 -12 -40Q-20 -40 -26 -32Q-21 -30 -18 -26Q-12 -22 -4 -23Z", "url(#" + u + 'mkc)', "#9a8aa8", 1) +
          P("M-26 -32Q-28 -31.4 -27.4 -30Q-24 -29.6 -21 -29", "#fff", "#9a8aa8", .6) + C(-27, -31.2, 1, "#2a1d2a") +
          /* oreilles */
          P("M-6 -38L-3 -52L-12 -41Z", "#fff", "#9a8aa8", .9) + P("M-6.4 -39.4L-4.2 -49L-10 -41.4Z", "#ff9fc0") + P("M-12 -40L-15 -53L-18 -40Z", "#f6f0fa", "#9a8aa8", .9) + P("M-12.6 -41L-15 -50L-16.8 -41Z", "#ff9fc0", null, 0, ' opacity=".8"') +
          /* marques rouges, œil bleu, flamme frontale */
          P("M-19 -33Q-15 -36.4 -11 -34.6Q-15 -33.6 -19 -33Z", "#1b1320") + P("M-19.4 -33.4Q-15 -35 -10.6 -34.4", null, "#d42a2a", .8) + E(-15, -34.2, 1.8, 1.1, "#4ad6ff") + C(-15.2, -34.4, .5, "#fff") +
          P("M-9 -30Q-6 -28 -4 -30", null, "#d42a2a", 1.2, ' stroke-linecap="round"') + P("M-21 -28.4Q-18 -27.4 -16 -28.6", null, "#d42a2a", .9, ' stroke-linecap="round"') +
          P("M-10 -38Q-11.6 -41 -10 -43.6Q-8.4 -41 -10 -38Z", "url(#" + u + 'mkf)', null, 0, ' class="av-pulse"') +
          feu(-30, -46, 3, 0) + feu(24, -56, 2.6, .8) + feu(-14, -62, 2.2, 1.6) + "</g>";
      case "a-capybara": /* capybara zen : pelage texturé, gros museau, paupière mi-close, mandarine à feuille posée sur la tête */
        s = "";
        for (var k = 0; k < 22; k++) { var fx = -8 + (k * 7.3) % 30, fy = -21 + (k * 4.1) % 15; s += "M" + fx.toFixed(1) + " " + fy.toFixed(1) + "l" + (.8 + (k % 3) * .3).toFixed(1) + " 1.6"; }
        return '<g transform="translate(162 152)">' + D(RG("kb", "#c99460", "#a06a3a", "#6e4220", .4, .3) + RG("kh", "#c99460", "#a06a3a", "#74461f", .35, .3) + RG("km", "#ffd08a", "#ff9f1a", "#d86c00", .35, .3)) + ombre(2, 22) +
          /* pattes */
          '<rect x="12" y="-8" width="5" height="8" rx="2" fill="#7a4a24"/><rect x="-4" y="-8" width="5" height="8" rx="2" fill="#7a4a24"/>' +
          P("M-14 -14Q-14 -25 2 -25.4Q19 -26 22.4 -16Q25 -8 19 -4Q6 -1 -6 -3Q-14 -5 -14 -14Z", F("kb"), "#5a3a1e", 1.2) + P(s, null, "#7a4a24", .5, ' opacity=".7"') + P("M-2 -23.4q9-2.6 18 0", null, "#d8a878", 1, ' opacity=".6"') +
          '<rect x="15.6" y="-7.6" width="5" height="7.6" rx="2" fill="#956036" stroke="#5a3a1e" stroke-width=".8"/><rect x="-.6" y="-7.4" width="5" height="7.4" rx="2" fill="#956036" stroke="#5a3a1e" stroke-width=".8"/>' + P("M16.6 -.6v-1.2M18.4 -.6v-1.2M.4 -.6v-1.2M2.2 -.6v-1.2", null, "#4a2e16", .5) +
          /* tête */
          P("M-8.6 -28.4Q-14 -32.6 -21.6 -30.6Q-27.4 -28.6 -27 -21Q-26.6 -13.6 -21 -12.6Q-13 -11.4 -8.4 -14.4Q-4.6 -20 -8.6 -28.4Z", F("kh"), "#5a3a1e", 1.2) +
          P("M-20 -29.4q4-1 8 0M-19 -14.6q4 1 8-.4", null, "#c99460", .8, ' opacity=".6"') +
          E(-23.6, -21.4, 3.2, 4, "#6a4424") + P("M-25.4 -23.2q1-1 1.6.2M-25.4 -20q1 1 1.6-.2", null, "#2a1a0e", .6) + P("M-26 -16.4q3 1.2 6-.4", null, "#3a2410", .6) + P("M-22.6 -15.6v1.4", null, "#3a2410", .45) +
          C(-15.6, -24.8, 1.55, "#1b1320") + C(-16, -25.2, .45, "#fff") + P("M-17.6 -25.4Q-15.6 -27.4 -13.6 -25.4Z", "#94603a") + P("M-17.6 -25.4Q-15.6 -26.2 -13.6 -25.4", null, "#3a2410", .55) +
          E(-9.6, -28.8, 2.6, 2, "#7a4a24", ' stroke="#5a3a1e" stroke-width=".6"') + E(-9.4, -28.6, 1.2, .9, "#b0784a") +
          /* mandarine */
          C(-15, -34.4, 5.6, F("km"), ' stroke="#c46a00" stroke-width=".8"') + C(-17, -36.6, .35, "#d86c00") + C(-13.2, -35.6, .35, "#d86c00") + C(-15.6, -32.4, .35, "#d86c00") + C(-12.6, -32.8, .35, "#d86c00") + C(-17.6, -33.2, .35, "#d86c00") +
          E(-17, -36.6, 1.6, 1, "#fff", ' opacity=".55" transform="rotate(-30 -17 -36.6)"') + P("M-15 -39.8l1.4-2", null, "#4a6a2a", 1.1) + P("M-13.8 -41.4Q-10.4 -44.4 -8 -42Q-10.6 -39.6 -13.8 -41.4Z", "#5aae5a", "#2f7a2f", .5) + P("M-13.4 -41.4l4.6-.6", null, "#2f7a2f", .35) + "</g>";
    }
    return "";
  }

  /* ---------------- fonds (240 × 480, sol vers y = 462) ---------------- */
  var MANDEL = null;
  function imageMandelbrot() {
    if (MANDEL !== null) return MANDEL;
    MANDEL = "";
    try {
      var W = 240, H = 480, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      var g = cv.getContext("2d"), im = g.createImageData(W, H), d = im.data;
      var X0 = -0.7452, Y0 = 0.1150, L = 0.014, M = 300;
      for (var py = 0; py < H; py++) for (var px = 0; px < W; px++) {
        var cx = X0 + (px / W - 0.5) * L, cy = Y0 + (py / H - 0.5) * L * 2, x = 0, y = 0, i = 0;
        while (x * x + y * y < 64 && i < M) { var t = x * x - y * y + cx; y = 2 * x * y + cy; x = t; i++; }
        var k = (py * W + px) * 4;
        if (i === M) { d[k] = 18; d[k + 1] = 10; d[k + 2] = 48; }
        else { var v = i + 1 - Math.log(Math.log(Math.sqrt(x * x + y * y))) / Math.LN2, a = v * 0.06; d[k] = 128 + 127 * Math.sin(a + 0.3); d[k + 1] = 110 + 100 * Math.sin(a + 2.2); d[k + 2] = 150 + 105 * Math.sin(a + 4.1); }
        d[k + 3] = 255;
      }
      g.putImageData(im, 0, 0); MANDEL = cv.toDataURL("image/png");
    } catch (e) {}
    return MANDEL;
  }
  /* ==========================================================================
     LOT 7 — DÉCORS EN VRAIES SCÈNES 3D (v23)
     Une image calculée hors ligne (scène 3D, outils : _travail/avatar/outils-apercu.zip → decors/) :
     nom.jpg (720 × 1440) pour l'avatar en grand, nom-p.jpg (240 × 480) pour les vignettes ;
     par-dessus, quelques éléments SVG légers, animés seulement sur le grand avatar du vestiaire.
     c = couleurs d'attente pendant le chargement ; o = force de l'ombre au sol, s = sa couleur.
     ========================================================================== */
  var SCENES = {
    "f-ville": { i: "ville", c: ["#2a2350", "#6b4a78", "#2a1c30"], o: .55 },
    "f-espace": { i: "espace", c: ["#12224a", "#4a2a5a", "#7a5a80"], o: .6 },
    "f-volcan": { i: "volcan", c: ["#4a2436", "#9a3a14", "#5a2a18"], o: .7, s: "#4a1002" },
    "f-torii": { i: "torii", c: ["#4a2a78", "#d8708a", "#6a4a5e"], o: .6 },
    "f-stade": { i: "stade", c: ["#141c48", "#3a4a8a", "#1f7a24"], o: .6, s: "#021404" },
    "f-concert": { i: "concert", c: ["#2a1a48", "#a03aa0", "#4a3a60"], o: .6 },
    "f-chateau": { i: "chateau", c: ["#8fb0ea", "#e6cfe4", "#7fae3a"], o: .55, s: "#0c2404" },
    /* v27 : anciens décors plats n° 94, 95, 98, 243 et 245 */
    "f-plage": { i: "plage", c: ["#2f8fd8", "#9fe0ea", "#efe2c8"], o: .5, s: "#4a3418" },
    "f-coucher": { i: "coucher", c: ["#a05a86", "#f2b45a", "#6a3a2c"], o: .6, s: "#1c0806" },
    "f-aurore": { i: "aurore", c: ["#2a2a78", "#2fae9a", "#8fa4cc"], o: .5, s: "#0c1638" },
    "f-foret": { i: "foret", c: ["#f2ecc4", "#a8b088", "#4a5a2c"], o: .6, s: "#120d04" },
    "f-cerisiers": { i: "cerisiers", c: ["#e8a0b8", "#e08aa8", "#d8c4c8"], o: .5, s: "#3a1a2a" },
    /* v28 : anciens décors plats n° 93, 96, 100, 246 et 247 */
    "f-montgolfiere": { i: "montgolfiere", c: ["#a8b8e0", "#e8d2c4", "#7a8a2c"], o: .55, s: "#1a2004" },
    "f-nuit": { i: "nuit", c: ["#28386e", "#5a6a98", "#2a2c12"], o: .6, s: "#040600" },
    "f-filantes": { i: "filantes", c: ["#28289a", "#c060d0", "#6a3aa8"], o: .5, s: "#1a0838" },
    "f-marin": { i: "marin", c: ["#1ab4d0", "#1496b8", "#b8bca0"], o: .5, s: "#1c2a24" },
    "f-chalet": { i: "chalet", c: ["#3a50b0", "#c0a0c4", "#a8b4e8"], o: .5, s: "#1c2450" },
    /* v29 : anciens décors plats n° 167, 201, 248, 251, 253, 254 et 257 */
    "f-skatepark": { i: "skatepark", c: ["#2a86cc", "#58b0a8", "#b8b2ac"], o: .5, s: "#1c1a22" },
    "f-setup": { i: "setup", c: ["#7a2ab0", "#3a1a70", "#2a1450"], o: .6, s: "#06030f" },
    "f-synthwave": { i: "synthwave", c: ["#2a0c5a", "#e06a9a", "#6a3a5a"], o: .6, s: "#0a0318" },
    "f-jungle": { i: "jungle", c: ["#3a7a3a", "#5a7a58", "#4a7a2a"], o: .6, s: "#0a1204" },
    "f-pyramides": { i: "pyramides", c: ["#3a86c8", "#d8ac68", "#c89044"], o: .55, s: "#3a1c06" },
    "f-zone": { i: "zone", c: ["#5aa8e0", "#8a3ac8", "#6a9a2a"], o: .55, s: "#141c04" },
    "f-iles": { i: "iles", c: ["#3a7ad0", "#b8cce8", "#6a9a3a"], o: .5, s: "#14200a" }
  };
  function lueur7(u, k, x, y, r, c, o, cls, d) {
    return "<defs>" + rg5(u + "w" + k, [[0, c, o], [.45, c, o * .35], [1, c, 0]]) + "</defs>" + C(x, y, r, "url(#" + u + "w" + k + ")", ' class="' + cls + '" style="animation-delay:-' + d + 's"');
  }
  /* v27 : éclats et poussières animés par petits groupes (moins d'éléments en mouvement = boutique fluide) */
  function eclats7(l, n) { var g = "", k; for (k = 0; k < n; k++) g += '<g class="av-pulse" style="animation-duration:' + f5(1.4 + k * .5) + "s;animation-delay:-" + f5(k * .7) + 's">' + l.filter(function (q, j) { return j % n === k; }).map(function (q) { return scint(q[0], q[1], q[2], "#fff"); }).join("") + "</g>"; return g; }
  function nuee7(gr, n, m, c, y, h, t) { var g = "", k, j; for (k = 0; k < n; k++) { var x0 = k * 240 / n; g += "<g" + anim5("av-bulle", y + k % 2 * 40, y + k % 2 * 40 - h - h5(gr + k) * 60, 10 + h5(gr + k + 5) * 16, 0, t + h5(gr + k + 9) * 5, (k + .5) / n) + ">"; for (j = 0; j < m; j++) g += C(f5(x0 + h5(gr + k * 7 + j) * 240 / n), f5(h5(gr + k * 5 + j + 40) * 60), f5(.6 + h5(gr + k + j * 3 + 20) * .8), c); g += "</g>"; } return g; }
  /* v28 : étoiles filantes [x, y, dx, dy, départ, durée] : la traînée est tracée dans le sens de sa course */
  function pluie7(u, l) { return "<defs>" + lg5(u + "wf", [[0, "#9fe8ff", 0], [.7, "#c8f4ff", .7], [1, "#fff"]], 1, 0) + "</defs>" + l.map(function (q) { var L = Math.sqrt(q[2] * q[2] + q[3] * q[3]); return '<g transform="translate(' + q[0] + " " + q[1] + ") rotate(" + f5(Math.atan2(q[3], q[2]) * 180 / Math.PI) + ')"><g class="av-filante7" style="animation-delay:-' + q[4] + "s;animation-duration:" + q[5] + 's"><rect width="' + f5(L * .6) + '" height="1.5" rx=".75" fill="url(#' + u + 'wf)"/>' + C(f5(L * .6), .75, 1.5, "#fff") + "</g></g>"; }).join(""); }
  /* v29 : vol d'oiseaux qui traverse le ciel (hauteurs de départ et d'arrivée, couleur, durée, départ, nombre) */
  function vol7(y0, y1, c, t, d, n) { return "<g" + anim5("av-tombe", y0, y1, 310, 0, t, d) + ">" + [[-10, 0, 1], [-19, 5, .9], [-18, -6, .85], [-28, 10, .8], [-27, -11, .75]].slice(0, n).map(function (q) { return '<path d="M' + (q[0] - 4) + " " + q[1] + 'q2-2.8 4 0q2-2.8 4 0" fill="none" stroke="' + c + '" stroke-width="' + f5(q[2]) + '" stroke-linecap="round"/>'; }).join("") + "</g>"; }
  function vie7(id, u) {
    var s = "", i, x, y;
    switch (id) {
      case "f-ville":
        /* néons qui respirent, une enseigne qui grésille, pluie fine */
        s += lueur7(u, 1, 14, 128, 46, "#ff3a6a", .34, "av-pulse-lent", .4) + lueur7(u, 2, 226, 108, 50, "#4fd8ff", .34, "av-pulse-lent", 1.9) + lueur7(u, 3, 74, 160, 40, "#ff4ae0", .3, "av-pulse-lent", 2.6) + lueur7(u, 4, 74, 372, 34, "#ff4ae0", .22, "av-pulse-lent", 2.6);
        s += '<rect x="27" y="25" width="47" height="39" rx="5" fill="#0d0a1e" class="av-gresille"/>';
        for (i = 0; i < 14; i++) { x = h5(i + 210) * 250 - 4; y = 9 + h5(i + 61) * 11; s += '<path d="M' + f5(x) + ' 0l-.6 ' + f5(y) + '" stroke="#cfd6ff" stroke-width=".55" stroke-linecap="round" opacity="' + f5(.2 + h5(i + 5) * .3) + '"' + anim5("av-tombe", -24, 486, -8, 0, .75 + h5(i + 7) * .5, h5(i + 33)) + "/>"; }
        return s;
      case "f-espace":
        [[16, 146, 2.6], [58, 14, 3], [226, 226, 3], [34, 196, 2.4], [218, 262, 2.4], [206, 14, 2.6], [8, 34, 2.2], [62, 236, 2.4]].forEach(function (q, k) { s += scint(q[0], q[1], q[2], k % 3 ? "#fff" : "#bfe4ff", ' class="av-scint" style="animation-delay:-' + f5(k * .47) + 's"'); });
        s += "<defs>" + lg5(u + "wf", [[0, "#fff", 0], [1, "#fff"]], 1, 0) + "</defs>";
        return s + [[-6, 60, 0], [150, 236, 2.3]].map(function (q) { return '<g class="av-filante" style="animation-duration:6s;animation-delay:' + q[2] + 's"><rect x="' + q[0] + '" y="' + q[1] + '" width="46" height="1.5" rx=".7" fill="url(#' + u + 'wf)" transform="rotate(28 ' + q[0] + " " + q[1] + ')"/></g>'; }).join("");
      case "f-volcan":
        /* cratère et fissures qui palpitent, orage dans le panache, braises qui montent */
        s += lueur7(u, 1, 190, 158, 44, "#ffb03a", .6, "av-pulse", .3) + lueur7(u, 2, 66, 380, 34, "#ff7a1a", .5, "av-pulse-lent", 1) + lueur7(u, 3, 152, 452, 34, "#ff7a1a", .5, "av-pulse-lent", 2.1);
        s += "<g><g class=\"av-zap\" style=\"animation-duration:5.2s\">" + "<defs>" + rg5(u + "wz", [[0, "#cdbcff", .85], [.4, "#9a7aff", .3], [1, "#7a5aff", 0]]) + "</defs>" + E(24, 60, 64, 84, "url(#" + u + "wz)") + "</g></g>";
        for (i = 0; i < 14; i++) { x = h5(i + 310) * 240; y = 300 + h5(i + 71) * 160; s += C(f5(x), 0, f5(.7 + h5(i + 12) * 1.1), i % 3 ? "#ffb347" : "#ff7a2a", anim5("av-bulle", y, y - 230 - h5(i + 9) * 120, (h5(i + 21) - .5) * 44, 0, 5 + h5(i + 8) * 5, h5(i + 15))); }
        return s;
      case "f-torii":
        /* lanternes qui vacillent, pétales qui tombent */
        s += lueur7(u, 1, 9, 278, 30, "#ffc46a", .55, "av-pulse-lent", .5) + lueur7(u, 2, 231, 278, 30, "#ffc46a", .55, "av-pulse-lent", 2);
        for (i = 0; i < 13; i++) { x = h5(i + 410) * 230 + 10; s += '<path d="M' + f5(x) + ' 0q2.6-3.4 5.2 0q-.8 3.4-2.6 4.2q-1.8-.8-2.6-4.2z" fill="' + (i % 3 ? "#ff9fbe" : "#ffd0dd") + '"' + anim5("av-tombe", -14, 486, -20 - h5(i) * 50, 240 + h5(i + 9) * 300, 9 + h5(i + 2) * 7, h5(i + 4)) + "/>"; }
        return s;
      case "f-stade":
        /* flashs dans les tribunes, confettis */
        [[18, 200, 3], [214, 206, 3.4], [44, 262, 3], [196, 266, 2.8], [222, 270, 3], [28, 274, 2.6], [66, 196, 2.6], [180, 194, 3]].forEach(function (q, k) { s += scint(q[0], q[1], q[2], "#fff", ' class="av-scint" style="animation-duration:' + f5(1.1 + h5(k) * 1.4) + "s;animation-delay:-" + f5(k * .37) + 's"'); });
        for (i = 0; i < 14; i++) { x = h5(i + 510) * 240; s += '<rect x="' + f5(x) + '" y="0" width="' + f5(2.6 + h5(i) * 2) + '" height="' + f5(1.4 + h5(i + 3)) + '" fill="' + ["#ffcf3a", "#ffffff", "#3a8cff", "#ff4a5e"][i % 4] + '"' + anim5("av-tombe", -10, 486, (h5(i + 5) - .5) * 60, 400 + h5(i + 9) * 700, 5 + h5(i + 2) * 5, h5(i + 14)) + "/>"; }
        return s;
      case "f-concert":
        /* projecteurs qui battent, faisceaux qui s'allument tour à tour */
        [["#ffc84a", 13], ["#a85aff", 55], ["#ff4aa8", 98], ["#4ae4ff", 141], ["#ffc84a", 184], ["#a85aff", 227]].forEach(function (q, k) {
          s += "<defs>" + lg5(u + "wb" + k, [[0, q[0], .42], [.75, q[0], .06], [1, q[0], 0]]) + '</defs><g class="' + (k % 2 ? "" : "av-pulse") + '" style="animation-duration:' + f5(1.2 + (k % 3) * .5) + "s;animation-delay:-" + f5(k * .31) + 's">' + P("M" + (q[1] - 2.5) + " 53h5l" + ((k < 3 ? 1 : -1) * (k % 2 ? 60 : -8) + 26) + " 300h-52z", "url(#" + u + "wb" + k + ")") + "</g>" + lueur7(u, k, q[1], 52, 15, q[0], .7, "", 0);
        });
        return s;
      case "f-chateau":
        /* poussière de fée autour des tours, graines qui volent dans la prairie */
        [[34, 60, 3.4], [206, 72, 3.4], [16, 126, 3], [222, 148, 3.2], [66, 40, 2.8], [184, 34, 3], [46, 188, 2.6], [196, 214, 2.8]].forEach(function (q, k) { s += scint(q[0], q[1], q[2], k % 2 ? "#fff" : "#fff3b0", ' class="av-scint" style="animation-duration:' + f5(1.8 + h5(k) * 1.6) + "s;animation-delay:-" + f5(k * .43) + 's"'); });
        for (i = 0; i < 9; i++) { x = h5(i + 610) * 240; y = 380 + h5(i + 71) * 90; s += C(f5(x), 0, f5(.9 + h5(i + 12) * .8), "#fffbe8", anim5("av-bulle", y, y - 130 - h5(i + 9) * 90, 14 + h5(i + 21) * 30, 0, 8 + h5(i + 8) * 6, h5(i + 15))); }
        return s;
      case "f-plage":
        /* éclats de soleil sur le lagon, mouettes qui planent */
        s += eclats7([[84, 306, 2.4], [150, 312, 2.8], [172, 322, 2.4], [70, 330, 2.8], [28, 318, 2.4], [184, 340, 2.6], [58, 346, 2.4], [160, 350, 2.2], [12, 338, 2.6], [186, 302, 2]], 3);
        s += "<g" + anim5("av-tombe", 150, 126, 300, 0, 28, .12) + ">" + [[0, 0, 1], [-34, 16, .7]].map(function (q) { return '<path d="M-20 0q4-5 8-.6q4-4.4 8 .6q-4-2-8 1q-4-3-8-1z" transform="translate(' + q[0] + " " + q[1] + ") scale(" + q[2] + ')" fill="#fff" stroke="#7a94b0" stroke-width=".3"/>'; }).join("") + "</g>";
        return s;
      case "f-coucher":
        /* soleil qui rayonne, vol d'oiseaux, poussière dorée */
        s += lueur7(u, 1, 195, 242, 62, "#ffd27a", .55, "av-pulse-lent", .4);
        s += "<g" + anim5("av-tombe", 176, 120, 300, 0, 34, .55) + ">" + [[-10, 0, 1], [-19, 5, .9], [-18, -6, .85], [-28, 10, .8], [-27, -11, .75], [-37, 15, .7]].map(function (q) { return '<path d="M' + (q[0] - 4) + " " + q[1] + 'q2-2.8 4 0q2-2.8 4 0" fill="none" stroke="#4a1c2c" stroke-width="' + f5(q[2]) + '" stroke-linecap="round"/>'; }).join("") + "</g>";
        s += nuee7(710, 4, 3, "#ffdf9a", 400, 110, 9);
        return s;
      case "f-aurore":
        /* voiles qui respirent, étoiles, fenêtres et lanterne qui vacillent, neige fine */
        s += lueur7(u, 1, 150, 128, 84, "#3cffb8", .3, "av-pulse-lent", .2) + lueur7(u, 2, 48, 150, 62, "#4affc0", .28, "av-pulse-lent", 1.4) + lueur7(u, 3, 132, 40, 74, "#b06aff", .3, "av-pulse-lent", 2.2);
        s += lueur7(u, 4, 209, 398, 40, "#ffc46a", .42, "av-pulse-lent", .9) + lueur7(u, 5, 32, 306, 36, "#ffb84a", .36, "av-pulse-lent", 2.4);
        s += eclats7([[14, 74, 2.2], [40, 28, 2.6], [206, 18, 2.6], [226, 96, 2.2], [98, 210, 2], [186, 206, 2.4], [170, 224, 1.8], [22, 12, 2]], 3);
        for (i = 0; i < 11; i++) { x = h5(i + 810) * 240; s += C(f5(x), 0, f5(.6 + h5(i + 12) * .9), "#fff", ' opacity="' + f5(.5 + h5(i + 5) * .4) + '"' + anim5("av-tombe", -8, 486, (h5(i + 6) - .5) * 60, 0, 11 + h5(i + 7) * 9, h5(i + 33))); }
        return s;
      case "f-foret":
        /* rayons qui respirent, poussière de lumière, lucioles au ras des fougères */
        s += lueur7(u, 1, 150, 70, 120, "#fff0b0", .3, "av-pulse-lent", .6);
        s += nuee7(910, 4, 3, "#fff6cc", 330, 120, 11);
        [[24, 366, .3], [206, 352, .9], [44, 424, 2.6]].forEach(function (q, k) { s += lueur7(u, k + 2, q[0], q[1], 6, "#eaff7a", .9, k % 2 ? "av-pulse" : "av-pulse-lent", q[2]); });
        return s;
      case "f-cerisiers":
        /* pétales qui tombent, reflets sur le ruisseau */
        s += eclats7([[214, 352, 2], [226, 362, 2.4], [234, 344, 1.8]], 1);
        for (i = 0; i < 11; i++) { x = h5(i + 1010) * 250 - 4; s += '<path d="M' + f5(x) + ' 0q2.4-3.2 4.8 0q-.8 3.2-2.4 4q-1.6-.8-2.4-4z" fill="' + ["#ffb3ca", "#ffd3df", "#f58fb0"][i % 3] + '"' + anim5("av-tombe", -14, 486, 16 + h5(i) * 60, 240 + h5(i + 9) * 340, 8 + h5(i + 2) * 7, h5(i + 4)) + "/>"; }
        return s;
      case "f-nuit":
        /* étoiles qui scintillent, feu et tipi qui vacillent, étincelles, lucioles, une étoile filante de temps en temps */
        s += eclats7([[54, 101, 3], [84, 122, 3], [26, 146, 2.6], [72, 17, 2.4], [213, 155, 2.6], [212, 188, 2.6], [26, 214, 2.6], [170, 178, 2.2], [14, 42, 2.2]], 3);
        s += lueur7(u, 1, 214, 392, 46, "#ff9a3a", .5, "av-pulse", .3) + lueur7(u, 2, 40, 366, 48, "#ffb45a", .3, "av-pulse-lent", 1.1);
        for (i = 0; i < 9; i++) { x = 206 + h5(i + 1110) * 18; s += C(f5(x), 0, f5(.5 + h5(i + 12) * .7), i % 3 ? "#ffb84a" : "#ff7a2a", anim5("av-bulle", 372, 290 - h5(i + 9) * 90, (h5(i + 21) - .4) * 26, 0, 3 + h5(i + 8) * 3, h5(i + 15))); }
        [[66, 408, .4], [18, 432, 1.3], [178, 424, 2.2], [232, 330, .8]].forEach(function (q, k) { s += lueur7(u, k + 3, q[0], q[1], 5.5, "#eaff7a", .9, k % 2 ? "av-pulse" : "av-pulse-lent", q[2]); });
        return s + pluie7(u, [[40, 26, 40, 24, 3.4, 9]]);
      case "f-filantes":
        /* pluie de météores, cristaux qui pulsent, scintillements dans le miroir de sel */
        s += lueur7(u, 1, 28, 366, 56, "#4affff", .4, "av-pulse-lent", .3) + lueur7(u, 2, 214, 370, 50, "#ff6ae0", .4, "av-pulse-lent", 1.7) + lueur7(u, 3, 208, 153, 30, "#bff4ff", .55, "av-pulse", .5);
        s += eclats7([[108, 154, 2.6], [166, 130, 2.6], [22, 84, 2.4], [150, 244, 2.2], [74, 126, 2.4], [140, 362, 2.4], [80, 392, 2.6], [128, 440, 2.6], [170, 398, 2.2]], 3);
        return s + pluie7(u, [[28, 8, 62, 66, 0, 4.2], [120, 34, 66, 56, 1.1, 5], [2, 96, 48, 70, 2.3, 4.6], [150, 4, 56, 49, 3.2, 5.6], [70, 180, 40, 63, 1.8, 6.2]]);
      case "f-marin":
        /* rayons qui respirent, bulles, petits poissons qui traversent, or qui brille */
        s += lueur7(u, 1, 96, 40, 110, "#b8fff4", .26, "av-pulse-lent", .4) + lueur7(u, 2, 190, 90, 80, "#b8fff4", .2, "av-pulse-lent", 1.9);
        [[14, 392, 8], [226, 330, 10], [70, 300, 12], [168, 372, 9]].forEach(function (q, k) { s += "<g" + anim5("av-bulle", q[1], q[1] - 270, 7 + k * 3, 0, q[2], h5(k + 1210)) + ">" + [[0, 0, 2.6], [5, 12, 1.6], [-3, 21, 1.1], [3, 31, 2]].map(function (b) { return C(q[0] + b[0], b[1], b[2], "#d8fbff", ' fill-opacity=".22" stroke="#f0ffff" stroke-width=".5"') + C(f5(q[0] + b[0] - b[2] * .35), f5(b[1] - b[2] * .35), f5(b[2] * .25), "#fff"); }).join("") + "</g>"; });
        s += "<g" + anim5("av-tombe", 226, 206, 300, 0, 26, .3) + ">" + [[-20, 0, 1], [-32, 7, .85], [-34, -6, .8], [-46, 2, .75]].map(function (q) { return '<path d="M5 0q-4-3.4-9 0l-3.4-2.4q1 2.4 0 4.8l3.4-2.4q5 3.4 9 0z" transform="translate(' + q[0] + " " + q[1] + ") scale(" + q[2] + ')" fill="#ffc23a" stroke="#c4761a" stroke-width=".3"/>'; }).join("") + "</g>";
        s += eclats7([[196, 398, 3.2], [218, 400, 2.8], [184, 428, 2.6], [206, 436, 2.4]], 2);
        return s;
      case "f-montgolfiere":
        /* brûleurs qui s'allument, vol d'oiseaux, pollen doré */
        s += lueur7(u, 1, 199, 192, 20, "#ffd27a", .85, "av-pulse", .2) + lueur7(u, 2, 199, 160, 46, "#ffc45a", .28, "av-pulse", .2) + lueur7(u, 3, 137, 48, 12, "#ffd27a", .8, "av-pulse-lent", 1.2) + lueur7(u, 4, 214, 264, 12, "#ffd27a", .7, "av-pulse-lent", 2);
        s += "<g" + anim5("av-tombe", 214, 168, 310, 0, 36, .4) + ">" + [[-10, 0, 1], [-19, 5, .9], [-18, -6, .85], [-28, 10, .8], [-27, -11, .75]].map(function (q) { return '<path d="M' + (q[0] - 4) + " " + q[1] + 'q2-2.8 4 0q2-2.8 4 0" fill="none" stroke="#5a4650" stroke-width="' + f5(q[2]) + '" stroke-linecap="round"/>'; }).join("") + "</g>";
        s += nuee7(1310, 4, 3, "#fff2c0", 390, 120, 10);
        return s;
      case "f-chalet":
        /* guirlandes qui clignotent, fenêtres, étoile du sapin, neige qui tombe */
        s += lueur7(u, 1, 38, 250, 40, "#ffc46a", .34, "av-pulse-lent", .4) + lueur7(u, 2, 84, 312, 32, "#ffc46a", .34, "av-pulse-lent", 1.8) + lueur7(u, 3, 229, 172, 26, "#ffe08a", .7, "av-pulse", .6);
        [["#ff5a4a", [[214, 226], [212, 341], [229, 308], [237, 246]]], ["#ffd24a", [[195, 291], [225, 279], [178, 357], [215, 354]]], ["#5aff8a", [[232, 193], [196, 303], [236, 263]]], ["#6ab4ff", [[221, 286], [203, 272], [238, 226]]]].forEach(function (g, k) { s += '<g class="av-pulse" style="animation-duration:' + f5(1.1 + k * .4) + "s;animation-delay:-" + f5(k * .5) + 's">' + g[1].map(function (q) { return C(q[0], q[1], 4, g[0], ' opacity=".3"') + C(q[0], q[1], 1.5, g[0]); }).join("") + "</g>"; });
        for (i = 0; i < 6; i++) { s += "<g" + anim5("av-tombe", -90, 486, (h5(i + 1406) - .5) * 50, 0, 12 + h5(i + 7) * 8, (i + .5) / 6) + ">"; for (var j = 0; j < 4; j++) s += C(f5((i % 3) * 80 + h5(i * 4 + j + 1410) * 80), f5(h5(i * 5 + j + 1440) * 90), f5(.7 + h5(i * 3 + j) * 1), "#fff", ' opacity=".85"'); s += "</g>"; }
        return s;
      case "f-skatepark":
        /* notes qui sortent de l'enceinte, chromes qui brillent, mouettes au-dessus des palmiers */
        s += eclats7([[29, 362, 2.8], [196, 346, 2.4], [222, 420, 2.2], [20, 205, 2.6], [178, 205, 2.2], [52, 378, 2.2]], 3);
        [["M0 0v-9l5-1.4v8.4", 34, 5.2], ["M0 0v-9l1 0q3 2 2.4 5", 48, 6.4], ["M0 0v-8l5-1.4v8.4", 24, 7.3]].forEach(function (q, k) { s += "<g" + anim5("av-bulle", 352, 214 - k * 18, 10 - k * 9, 0, q[2], k * .34) + '><g transform="translate(' + q[1] + ' 0)">' + P(q[0], null, "#16184a", 1.3, ' stroke-linecap="round" stroke-linejoin="round"') + E(-1.6, .2, 2, 1.5, ["#ff3ab0", "#ffd23a", "#2ee6d0"][k], ' stroke="#16184a" stroke-width=".6"') + (k === 1 ? "" : E(3.4, -1.2, 2, 1.5, ["#ff3ab0", "", "#2ee6d0"][k], ' stroke="#16184a" stroke-width=".6"')) + "</g></g>"; });
        return s + vol7(92, 60, "#5a7290", 30, .3, 3);
      case "f-setup":
        /* panneaux et néon qui respirent, ventilateurs de la tour */
        s += lueur7(u, 1, 38, 62, 52, "#ff5ad8", .34, "av-pulse-lent", .4) + lueur7(u, 2, 204, 80, 46, "#5ad8ff", .34, "av-pulse-lent", 1.9);
        [[180, 334, "#ff5ab8"], [180, 362, "#9a6aff"], [180, 389, "#4ae4ff"], [213, 341, "#4ae4ff"]].forEach(function (q, k) { s += lueur7(u, k + 3, q[0], q[1], 19, q[2], .62, "av-pulse", k * .4); });
        return s + eclats7([[56, 131, 2.4], [233, 262, 2], [199, 378, 2]], 1);
      case "f-synthwave":
        /* soleil qui rayonne, étoiles, reflets sur la route, bolide et borne qui pulsent, étoile filante */
        s += lueur7(u, 1, 124, 200, 118, "#ffb03a", .26, "av-pulse-lent", .4) + lueur7(u, 2, 214, 343, 40, "#ff3a5a", .5, "av-pulse-lent", 1.6) + lueur7(u, 3, 30, 262, 46, "#b06aff", .4, "av-pulse", .7);
        s += eclats7([[15, 22, 2.6], [92, 23, 2.6], [186, 12, 2.4], [228, 40, 2.8], [44, 58, 2.2], [146, 46, 2.2], [206, 84, 2.4], [66, 8, 2]], 3);
        for (i = 0; i < 4; i++) s += "<g" + anim5("av-tombe", 306, 470, 0, 0, 3.6, i / 4) + '><rect x="' + [78, 86, 150, 158][i] + '" width="' + [14, 18, 14, 18][i] + '" height="1.1" rx=".5" fill="' + (i % 2 ? "#ffd27a" : "#ff8ae0") + '" opacity=".5"/></g>';
        return s + pluie7(u, [[132, 16, 54, 34, 2.2, 7]]);
      case "f-jungle":
        /* torche, porte et idole qui luisent, étincelles, papillons, poussière dans les rayons */
        s += lueur7(u, 1, 33, 256, 42, "#ffb04a", .55, "av-pulse", .3) + lueur7(u, 2, 170, 131, 36, "#7affea", .55, "av-pulse-lent", .8) + lueur7(u, 3, 206, 317, 13, "#7affea", .75, "av-pulse-lent", 1.7) + lueur7(u, 4, 232, 317, 13, "#7affea", .75, "av-pulse-lent", 1.7);
        for (i = 0; i < 4; i++) s += C(f5(30 + h5(i + 1510) * 7), 0, f5(.5 + h5(i + 12) * .6), i % 3 ? "#ffc85a" : "#ff8a3a", anim5("av-bulle", 246, 176 - h5(i + 9) * 60, (h5(i + 21) - .4) * 20, 0, 2.6 + h5(i + 8) * 2.6, h5(i + 15)));
        [[58, 296, .9, "#3ab4ff", "#0a3a8a", 0], [212, 232, .7, "#ffa83a", "#8a3a08", 1.1]].forEach(function (q) { s += '<g class="av-flotte" style="animation-delay:-' + q[5] + 's"><g transform="translate(' + q[0] + " " + q[1] + ") rotate(-14) scale(" + q[2] + ')"><g class="av-papillon">' + P("M0 0Q-7 -11 -12 -7Q-13 -1 -5 1Q-10 3 -7 7Q-3 8 0 1Q3 8 7 7Q10 3 5 1Q13 -1 12 -7Q7 -11 0 0Z", q[3], q[4], .8) + P("M-9 -5.4L-3 -.6M9 -5.4L3 -.6", null, "#fff", .7, ' opacity=".7"') + "</g>" + P("M0 -3.4V4.4", null, "#1a120a", 1.2, ' stroke-linecap="round"') + "</g></g>"; });
        [[66, 402, .3], [176, 372, 1.1]].forEach(function (q, k) { s += lueur7(u, k + 5, q[0], q[1], 5.5, "#eaff7a", .9, k % 2 ? "av-pulse" : "av-pulse-lent", q[2]); });
        return s + nuee7(1530, 2, 4, "#f6ffc0", 340, 130, 11);
      case "f-pyramides":
        /* or qui brille, vent de sable, oiseaux au-dessus des pyramides */
        s += eclats7([[17, 183, 3.4], [194, 440, 3], [208, 444, 2.6], [201, 436, 2.4], [64, 99, 3], [186, 446, 2.2]], 3);
        for (i = 0; i < 2; i++) { s += "<g" + anim5("av-tombe", 396 + i * 30, 376 + i * 32, 330, 0, 7 + i * 1.7, h5(i + 1610)) + ">"; for (var g7 = 0; g7 < 5; g7++) s += '<rect x="' + f5(-60 + h5(i * 7 + g7) * 58) + '" y="' + f5(h5(i * 5 + g7 + 40) * 34) + '" width="' + f5(5 + h5(i + g7 * 3) * 11) + '" height=".7" rx=".35" fill="#ffe6b0" opacity="' + f5(.35 + h5(g7 + i) * .4) + '"/>'; s += "</g>"; }
        return s + vol7(74, 40, "#5a3a22", 38, .35, 5);
      case "f-zone":
        /* éclairs, mur qui respire, coffre qui rayonne, balise du largage */
        [[204, 190, 66, 112, 4.6, 0], [30, 176, 48, 74, 6.2, 2.1]].forEach(function (q, k) { s += "<defs>" + rg5(u + "wz" + k, [[0, "#f2e4ff", .8], [.35, "#b08aff", .34], [1, "#7a3aff", 0]]) + '</defs><g class="av-zap" style="animation-duration:' + q[4] + "s;animation-delay:-" + q[5] + 's">' + E(q[0], q[1], q[2], q[3], "url(#" + u + "wz" + k + ")") + "</g>"; });
        s += lueur7(u, 1, 124, 290, 96, "#b45aff", .32, "av-pulse-lent", .6) + lueur7(u, 2, 213, 376, 42, "#ffd24a", .55, "av-pulse-lent", 1.2) + lueur7(u, 3, 203, 132, 8, "#ff4a4a", .95, "av-pulse", .3);
        s += eclats7([[198, 386, 3], [216, 384, 3], [230, 388, 2.6], [215, 405, 2.4], [206, 346, 2.4]], 2);
        for (i = 0; i < 7; i++) s += C(f5(192 + h5(i + 1710) * 44), 0, f5(.6 + h5(i + 12) * .8), i % 3 ? "#ffe27a" : "#fff6cc", anim5("av-bulle", 384, 300 - h5(i + 9) * 50, (h5(i + 21) - .5) * 18, 0, 3 + h5(i + 8) * 3, h5(i + 15)));
        return s + nuee7(1730, 2, 3, "#d8a8ff", 330, 150, 9);
      case "f-iles":
        /* cascades qui scintillent, cristaux qui pulsent, lanternes, oiseaux, pollen */
        s += lueur7(u, 1, 33, 356, 40, "#6affff", .5, "av-pulse-lent", .4) + lueur7(u, 2, 151, 317, 15, "#ffd27a", .8, "av-pulse", .8) + lueur7(u, 3, 201, 317, 15, "#ffd27a", .8, "av-pulse", 1.5);
        s += eclats7([[46, 222, 2.6], [50, 262, 2.6], [44, 296, 2.4], [185, 112, 2.2], [176, 240, 2.4], [34, 324, 3], [216, 278, 2.6], [24, 268, 2.4], [198, 288, 2.4]], 3);
        return s + vol7(108, 66, "#4a5a86", 32, .2, 5) + nuee7(1810, 3, 3, "#fff8d8", 420, 140, 10);
    }
    return s;
  }
  function fond7(id, u, anime, petit) {
    var q = SCENES[id]; if (!q) return "";
    return ciel5(u, [[0, q.c[0]], [.55, q.c[1]], [1, q.c[2]]]) +
      '<image href="' + img6(q.i + (petit ? "-p" : "") + ".jpg") + '" width="240" height="480" preserveAspectRatio="none"/>' +
      (anime && !(window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches) ? vie7(id, u) : "") +
      /* ombre douce, en dégradé (sol() empile des ellipses, visibles sur une image) */
      "<defs>" + rg5(u + "wo", [[0, q.s || "#07040c", q.o], [.45, q.s || "#07040c", q.o * .5], [1, q.s || "#07040c", 0]]) + "</defs>" +
      E(120, 466, 84, 12, "url(#" + u + "wo)") + E(103, 467, 24, 5, "url(#" + u + "wo)") + E(137, 467, 24, 5, "url(#" + u + "wo)");
  }
  function fond(id, u, anime, petit) {
    var x7 = fond7(id, u, anime, petit); if (x7) return x7;
    var x5 = fond5c(id, u, anime); if (x5) return x5;
    var s = "", i;
    function deg(a, b, c) { return '<defs><linearGradient id="' + u + 'c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/>' + (c ? '<stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/>' : '<stop offset="1" stop-color="' + b + '"/>') + '</linearGradient></defs><rect width="240" height="480" fill="url(#' + u + 'c)"/>'; }
    switch (id) {
      case "f-cubes": {
        var cu = '<rect width="240" height="480" fill="#8fd3ff"/>' + '<rect x="176" y="40" width="34" height="34" fill="#ffe066"/><rect x="182" y="46" width="22" height="22" fill="#fff3a8"/>';
        [[30, 70], [100, 40], [150, 110]].forEach(function (q) { cu += '<rect x="' + q[0] + '" y="' + q[1] + '" width="36" height="10" fill="#fff"/><rect x="' + (q[0] + 8) + '" y="' + (q[1] - 8) + '" width="18" height="8" fill="#fff"/>'; });
        var hauteurs = [330, 330, 314, 314, 298, 298, 314, 330, 346, 346, 330, 314, 314, 298, 298, 314, 330, 330, 346, 346];
        hauteurs.forEach(function (h, j) { var x0 = j * 12; cu += '<rect x="' + x0 + '" y="' + h + '" width="12" height="' + (480 - h) + '" fill="#8a5a32"/><rect x="' + x0 + '" y="' + h + '" width="12" height="6" fill="#5fbf3a"/><rect x="' + x0 + '" y="' + (h + 6) + '" width="6" height="3" fill="#4a9a2e"/>'; if (j % 3 === 1) cu += '<rect x="' + (x0 + 3) + '" y="' + (h + 22) + '" width="4" height="4" fill="#6e4424"/>'; });
        return cu + '<rect x="18" y="250" width="10" height="48" fill="#7a4e2a"/><rect x="4" y="222" width="38" height="34" fill="#3fa23a"/><rect x="10" y="228" width="10" height="10" fill="#5fc05a"/>' + sol("#000", ".2");
      }
      case "f-menthe": return deg("#e4f8ef", "#bfe8d6") + sol("#2f8f6a");
      case "f-peche": return deg("#fff0e4", "#ffd0b4") + sol("#c46a3a");
      case "f-lavande": return deg("#f2ecff", "#d7c8f8") + sol("#6a4fb0");
      case "f-carreaux":
        for (i = 12; i < 480; i += 12) s += "M0 " + i + "H240";
        for (i = 12; i < 240; i += 12) s += "M" + i + " 0V480";
        return '<rect width="240" height="480" fill="#fffef8"/>' + P(s, null, "#d3def3", 1) + P("M28 0V480", null, "#ef8a7a", 1.6) + sol("#1b2a5e", ".15");
      case "f-sierpinski": {
        var t = "";
        (function tri(x, y, c, k) {
          if (k === 0) { t += "M" + x.toFixed(1) + " " + y.toFixed(1) + "l" + (c / 2).toFixed(1) + " " + (-c * 0.866).toFixed(1) + "l" + (c / 2).toFixed(1) + " " + (c * 0.866).toFixed(1) + "z"; return; }
          tri(x, y, c / 2, k - 1); tri(x + c / 2, y, c / 2, k - 1); tri(x + c / 4, y - c * 0.433, c / 2, k - 1);
        })(-40, 470, 320, 5);
        return '<defs><linearGradient id="' + u + 'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b5cf0"/><stop offset="1" stop-color="#e05ab8"/></linearGradient></defs><rect width="240" height="480" fill="#efeaff"/>' + P(t, "url(#" + u + 'c)', null, 0, ' opacity=".5"') + sol("#3a2080");
      }
      case "f-mandelbrot": {
        var img = imageMandelbrot();
        return '<rect width="240" height="480" fill="#140f3c"/>' + (img ? '<image href="' + img + '" width="240" height="480" class="av-teinte" preserveAspectRatio="none"/>' : "") + sol("#000", ".35");
      }
      default: return deg("#eef3fb", "#d3e0f5") + sol("#1b2a5e", ".15");
    }
  }

  /* =========================================================
     LOT 5c — DÉCOR : 20 fonds (n 239-258), 8 effets (n 259-266), 4 cadres (n 267-270)
     Scène 240 × 480, sol vers y = 462 ; l'avatar occupe le centre (x ≈ 60-180) :
     le détail est placé sur les côtés et en haut, le centre reste lisible.
     Animations : classes av-* (assets/avatar.css) ; variables CSS par élément
     --a / --b (départ / arrivée en y), --dx (dérive), --r (rotation).
     ========================================================= */
  function h5(k) { var x = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  function f5(v) { return +(+v).toFixed(1); }
  function st5(l) { return l.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] !== undefined ? ' stop-opacity="' + s[2] + '"' : "") + "/>"; }).join(""); }
  function lg5(id, l, x2, y2) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 === undefined ? 0 : x2) + '" y2="' + (y2 === undefined ? 1 : y2) + '">' + st5(l) + "</linearGradient>"; }
  function rg5(id, l, cx, cy, r) { return '<radialGradient id="' + id + '" cx="' + (cx === undefined ? .5 : cx) + '" cy="' + (cy === undefined ? .5 : cy) + '" r="' + (r === undefined ? .5 : r) + '">' + st5(l) + "</radialGradient>"; }
  function ciel5(u, l) { return "<defs>" + lg5(u + "zc", l) + '</defs><rect width="240" height="480" fill="url(#' + u + 'zc)"/>'; }
  /* animation d'un élément qui traverse la scène : de y0 + a à y0 + b (durée t, phase ph entre 0 et 1) */
  function anim5(cls, a, b, dx, r, t, ph) { return ' class="' + cls + '" style="--a:' + f5(a) + "px;--b:" + f5(b) + "px;--dx:" + f5(dx) + "px;--r:" + f5(r) + "deg;animation-duration:" + f5(t) + "s;animation-delay:-" + f5(t * ph) + 's"'; }
  function etoiles5(n, y1, seed, c) { var s = ""; for (var i = 0; i < n; i++) { var x = h5(seed + i) * 240, y = h5(seed + i + 500) * y1, r = h5(seed + i + 900) < .15 ? 1.5 : .5 + h5(seed + i + 700) * .7; s += C(f5(x), f5(y), f5(r), c || "#fff", ' opacity="' + f5(.4 + h5(seed + i + 300) * .6) + '"' + (r > 1.2 ? ' class="av-scint" style="animation-delay:' + f5(h5(i) * 2) + 's"' : "")); } return s; }
  function sapin5(x, y, h, c, neige) {
    var w = h * .42, s = "", k, n = 4;
    s += '<rect x="' + f5(x - h * .03) + '" y="' + f5(y - h * .12) + '" width="' + f5(h * .06) + '" height="' + f5(h * .12) + '" fill="' + teinte(c, -0.35) + '"/>';
    for (k = 0; k < n; k++) {
      var yb = y - h * .1 - k * h * .2, ww = w * (1 - k * .2), yt = yb - h * .36;
      s += P("M" + f5(x - ww) + " " + f5(yb) + "Q" + f5(x - ww * .35) + " " + f5(yb - h * .05) + " " + f5(x) + " " + f5(yt) + "Q" + f5(x + ww * .35) + " " + f5(yb - h * .05) + " " + f5(x + ww) + " " + f5(yb) + "Q" + f5(x) + " " + f5(yb - h * .04) + " " + f5(x - ww) + " " + f5(yb) + "Z", c);
      if (neige) s += P("M" + f5(x - ww * .7) + " " + f5(yb - h * .08) + "Q" + f5(x - ww * .3) + " " + f5(yb - h * .17) + " " + f5(x) + " " + f5(yt + h * .03) + "Q" + f5(x + ww * .2) + " " + f5(yb - h * .18) + " " + f5(x + ww * .55) + " " + f5(yb - h * .1) + "Q" + f5(x) + " " + f5(yb - h * .12) + " " + f5(x - ww * .7) + " " + f5(yb - h * .08) + "Z", "#f4f8ff", null, 0, ' opacity=".92"');
    }
    return s;
  }
  /* flocon de Koch (itération n) inscrit dans un cercle de rayon r, en chemin relatif au centre */
  var KOCH5 = {};
  function koch5(n) {
    if (KOCH5[n]) return KOCH5[n];
    var p = [[0, -1], [Math.sqrt(3) / 2, .5], [-Math.sqrt(3) / 2, .5]], k, i;
    p.push(p[0]);
    for (k = 0; k < n; k++) {
      var q = [];
      for (i = 0; i < p.length - 1; i++) {
        var a = p[i], b = p[i + 1], dx = (b[0] - a[0]) / 3, dy = (b[1] - a[1]) / 3, m1 = [a[0] + dx, a[1] + dy], m2 = [a[0] + 2 * dx, a[1] + 2 * dy];
        var pk = [m1[0] + dx * .5 + dy * Math.sqrt(3) / 2, m1[1] + dy * .5 - dx * Math.sqrt(3) / 2];
        q.push(a, m1, pk, m2);
      }
      q.push(p[p.length - 1]); p = q;
    }
    KOCH5[n] = p; return p;
  }
  function kochD5(n, x, y, r) { return koch5(n).map(function (q, i) { return (i ? "L" : "M") + f5(x + q[0] * r) + " " + f5(y + q[1] * r); }).join("") + "Z"; }

  /* texture du disque d'accrétion (stries de gaz chaud), calculée une fois dans un canvas, raccordable à gauche et à droite */
  var DISQUE5 = null;
  function texDisque5() {
    if (DISQUE5 !== null) return DISQUE5;
    DISQUE5 = "";
    try {
      var W = 480, H = 48, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      var g = cv.getContext("2d"), im = g.createImageData(W, H), d = im.data, y, x;
      for (y = 0; y < H; y++) {
        var p1 = h5(y * 3 + 1), p2 = h5(y * 5 + 2), p3 = h5(y * 7 + 3), a1 = .5 + h5(y + 40) * .5, fy = Math.sin(Math.PI * (y + .5) / H);
        for (x = 0; x < W; x++) {
          var t = x / W, v = .5 + .5 * (.5 * a1 * Math.sin(2 * Math.PI * (3 * t + p1)) + .3 * Math.sin(2 * Math.PI * (8 * t + p2)) + .2 * Math.sin(2 * Math.PI * (19 * t + p3)));
          var k = (y * W + x) * 4; d[k] = 255; d[k + 1] = 236 + 19 * v; d[k + 2] = 190 + 50 * v; d[k + 3] = Math.round(255 * Math.pow(v, 2.6) * fy);
        }
      }
      g.putImageData(im, 0, 0); DISQUE5 = cv.toDataURL("image/png");
    } catch (e) {}
    return DISQUE5;
  }
  /* contour de l'avatar (pour l'aura de flammes) : couronne autour de la tête, puis les deux flancs jusqu'aux pieds ; [x, y, normale x] */
  var CONTOUR5 = null;
  function contour5() {
    if (CONTOUR5) return CONTOUR5;
    var l = [], k, SIL = [[118, 66], [150, 54], [176, 50], [236, 48], [290, 54], [336, 72], [400, 78], [452, 82]];
    for (k = 0; k <= 16; k++) { var an = (-96 + k * 12) * Math.PI / 180; l.push([120 + Math.sin(an) * 47, 76 - Math.cos(an) * 53, Math.sin(an)]); }
    for (var yy = 126; yy <= 456; yy += 12) {
      for (k = 0; k < SIL.length - 1 && SIL[k + 1][0] < yy; k++);
      var t2 = Math.min(1, Math.max(0, (yy - SIL[k][0]) / (SIL[k + 1][0] - SIL[k][0]))), xx = SIL[k][1] + (SIL[k + 1][1] - SIL[k][1]) * t2;
      l.push([xx, yy, -1], [240 - xx, yy, 1]);
    }
    CONTOUR5 = l; return l;
  }
  /* une langue de feu : une goutte lumineuse qui monte, s'étire et s'éteint ; le filtre de turbulence la déchire en flamme */
  function langue5(x, y, rx, ry, fill, n, monte, ecart, duree) {
    return E(f5(x), f5(y), f5(rx), f5(ry), fill, ' class="av-feu" style="--b:' + f5(-monte) + "px;--dx:" + f5(ecart) + "px;animation-duration:" + f5(duree) + "s;animation-delay:-" + f5(duree * h5(n + 211)) + 's"');
  }
  /* ---------- trou noir réaliste (n° 256) ----------
     Images calculées une fois par lancer de rayons (relativité générale : trajectoire exacte des photons autour d'un trou noir
     de Schwarzschild ; disque d'accrétion avec effet Doppler et décalage gravitationnel ; ciel étoilé déformé par la lentille
     gravitationnelle). Outil : _travail/avatar (tn.c, anim.py).
     - statique : image complète (vignettes de la boutique, appareils qui demandent moins d'animations, et première image
       affichée le temps que la carte se charge) ;
     - fond + carte : le disque tourne pour de vrai (rotation de Kepler, plus rapide près du trou noir), sur le grand avatar
       du vestiaire et dans la célébration d'achat ;
       la carte donne pour chaque point du disque visible son émission, son rayon et son angle ; le disque animé est posé
       sur le fond en mode « screen », ce qui revient exactement à additionner sa lumière avant la mise à l'échelle des couleurs. */
  /* images des décors : adresse déduite de celle d'avatar.js (la page vit dans pages/4e-exercices/, pas à la racine).
     window.AVA_IMAGES = { "ville.jpg": "data:…" } remplace les fichiers dans les aperçus autonomes. */
  function img6(nom) { return (window.AVA_IMAGES && window.AVA_IMAGES[nom]) || BASE6 + nom; }
  var TN5 = { statique: img6("trou-noir.jpg"), fond: img6("trou-noir-fond.jpg"), carte: img6("trou-noir-carte.png"), y0: 66, y1: 582, Dmax: 4.0396, K: 2, RIN: 3.4, ROUT: 22 };
  function vnTN(x, s) { var i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return h5(i + s) * (1 - u) + h5(i + 1 + s) * u; }
  function texTN(r, ph) { var a = .5 + .5 * (.45 * Math.sin(3 * ph + 6 * vnTN(r * 4, 1)) + .3 * Math.sin(7 * ph + 6 * vnTN(r * 4, 40)) + .25 * Math.sin(17 * ph + 6 * vnTN(r * 4, 90))); return (.35 + 1.3 * a * a) * (.8 + .2 * Math.sin(r * 9 + 3 * vnTN(r * 2, 7))); }
  /* L'animation : un « fil de travail » (Web Worker + OffscreenCanvas) calcule chaque image du disque et la compresse en JPEG
     hors du fil principal ; le fil principal ne fait que poser l'image reçue (≈ 0,1 ms). Ainsi la boutique reste fluide.
     Sans Worker/OffscreenCanvas (vieux navigateurs), même calcul sur le fil principal, à 15 images par seconde. */
  var TNA = { etat: 0 };
  /* tables : texture du gaz (128 anneaux × 1024 angles), vitesse de rotation de chaque anneau, liste des points visibles du disque */
  function tnPrepare(px, w, h, C) {
    var w2 = w / 2, NR = 128, NP = 1024, T = new Float32Array(NR * NP), om = new Float32Array(NR), l = [], i, x, y;
    for (i = 0; i < NR; i++) { var r = C.RIN + (i + .5) * (C.ROUT - C.RIN) / NR; om[i] = 6.56 * Math.pow(r, -1.5) * NP / (2 * Math.PI); for (var j = 0; j < NP; j++) T[i * NP + j] = texTN(r, j * 2 * Math.PI / NP); }
    for (y = 0; y < h; y++) for (x = 0; x < w2; x++) {
      var k = (y * w + x) * 4, q = (y * w + x + w2) * 4;
      if (!px[q]) continue;
      var rr = C.RIN + (px[q] - 1) / 254 * (C.ROUT - C.RIN), ri = Math.min(NR - 1, Math.max(0, Math.floor((rr - C.RIN) / (C.ROUT - C.RIN) * NR))), e = 256 * C.K * C.Dmax;
      l.push(y * w2 + x, ri, ((px[q + 1] << 8) | px[q + 2]) >> 6, e * Math.pow(px[k] / 255, 2), e * Math.pow(px[k + 1] / 255, 2), e * Math.pow(px[k + 2] / 255, 2));
    }
    var E8 = new Uint8ClampedArray(4096); for (i = 0; i < 4096; i++) E8[i] = 255 * (1 - Math.exp(-i / 256));
    return { l: Float32Array.from(l), T: T, om: om, E8: E8, w: w2, h: h };
  }
  /* une image du disque à l'instant t (secondes) : chaque anneau a tourné de om × t (rotation de Kepler) */
  function tnCalcule(S, t, D) {
    var l = S.l, T = S.T, om = S.om, E8 = S.E8, i, off = new Int32Array(128);
    for (i = 0; i < 128; i++) off[i] = Math.floor(om[i] * t);
    for (i = 0; i < l.length; i += 6) {
      var v = T[l[i + 1] * 1024 + ((l[i + 2] - off[l[i + 1]]) & 1023)], p = l[i] * 4;
      D[p] = E8[Math.min(4095, l[i + 3] * v | 0)]; D[p + 1] = E8[Math.min(4095, l[i + 4] * v | 0)]; D[p + 2] = E8[Math.min(4095, l[i + 5] * v | 0)];
    }
  }
  /* code du fil de travail (transformé en texte, avec h5, vnTN, texTN, tnPrepare, tnCalcule) */
  function tnTravail() {
    var S, cv, g, img;
    onmessage = function (e) {
      var m = e.data;
      try {
        if (m.px) {
          S = tnPrepare(new Uint8ClampedArray(m.px), m.w, m.h, m.C);
          cv = new OffscreenCanvas(S.w, S.h); g = cv.getContext("2d"); img = g.createImageData(S.w, S.h);
          for (var i = 3; i < img.data.length; i += 4) img.data[i] = 255;
          if (!g || !cv.convertToBlob) throw 0;
          postMessage({ pret: 1 }); return;
        }
        tnCalcule(S, m.t, img.data); g.putImageData(img, 0, 0);
        cv.convertToBlob({ type: "image/jpeg", quality: .86 }).then(function (b) { postMessage({ b: b }); }, function () { postMessage({ err: 1 }); });
      } catch (x) { postMessage({ err: 1 }); }
    };
  }
  function tnPose(u) {
    TNA.u = u;
    var el = document.getElementsByClassName("av-tn-disque"), i;
    for (i = 0; i < el.length; i++) { el[i].setAttribute("href", u); el[i].style.opacity = 1; var b = el[i].previousElementSibling; if (b && b.getAttribute("href") !== TN5.fond) b.setAttribute("href", TN5.fond); }
  }
  /* sans fil de travail : calcul ici même */
  function tnSurPlace() {
    try {
      var S = TNA.S0, c2 = document.createElement("canvas"); c2.width = S.w; c2.height = S.h;
      var g2 = c2.getContext("2d"), img = g2.createImageData(S.w, S.h);
      for (var i = 3; i < img.data.length; i += 4) img.data[i] = 255;
      if (TNA.w) try { TNA.w.terminate(); } catch (e) {}
      TNA = { etat: 2, S: S, cv: c2, g: g2, img: img, t0: TNA.t0, der: 0, pas: 66, u: TNA.u };
      requestAnimationFrame(tnImage);
    } catch (e) { TNA.etat = 3; }
  }
  function tnDemarre() {
    if (TNA.etat) return; TNA.etat = 1;
    var im = new Image();
    im.onload = function () {
      try {
        var w = im.width, h = im.height, cv = document.createElement("canvas"); cv.width = w; cv.height = h;
        var g = cv.getContext("2d"); g.drawImage(im, 0, 0); var px = g.getImageData(0, 0, w, h).data;
        var C = { RIN: TN5.RIN, ROUT: TN5.ROUT, K: TN5.K, Dmax: TN5.Dmax }, wk = null;
        try {
          if (window.Worker && window.OffscreenCanvas && window.Blob && window.URL && URL.createObjectURL) {
            var src = [h5, vnTN, texTN, tnPrepare, tnCalcule].join("\n") + "\n(" + tnTravail + ")();";
            var su = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
            wk = new Worker(su); URL.revokeObjectURL(su);
          }
        } catch (e) { wk = null; }
        if (!wk) { TNA.S0 = tnPrepare(px, w, h, C); tnSurPlace(); return; }
        TNA = { etat: 1, w: wk, pret: false, attend: false, der: 0, t0: 0, pas: 45, urls: [] };
        var secours = function () { if (TNA.w !== wk) return; TNA.S0 = tnPrepare(px, w, h, C); tnSurPlace(); };
        wk.onerror = secours;
        wk.onmessage = function (e) {
          var m = e.data;
          if (m.err) { secours(); return; }
          if (m.pret) { TNA.etat = 2; TNA.pret = true; requestAnimationFrame(tnImage); return; }
          TNA.attend = false;
          if (!m.b) return;
          var u = URL.createObjectURL(m.b); tnPose(u);
          TNA.urls.push(u); if (TNA.urls.length > 2) URL.revokeObjectURL(TNA.urls.shift());
        };
        var copie = new Uint8ClampedArray(px);
        wk.postMessage({ px: copie.buffer, w: w, h: h, C: C }, [copie.buffer]);
      } catch (e) { TNA.etat = 3; }
    };
    im.src = TN5.carte;
  }
  function tnImage(ts) {
    if (!TNA.liste) TNA.liste = document.getElementsByClassName("av-tn-disque");   /* liste vivante : vérification quasi gratuite */
    if (!TNA.liste.length) { TNA.etat = 4; return; }  /* plus aucun trou noir affiché : on s'arrête ; dessiner() relancera */
    requestAnimationFrame(tnImage);
    if (document.hidden || TNA.attend || ts - TNA.der < TNA.pas) return;           /* ≈ 20 images par seconde (15 sans fil de travail) */
    TNA.der = ts; if (!TNA.t0) TNA.t0 = ts;
    var t = (ts - TNA.t0) / 1000;
    if (TNA.w) { TNA.attend = true; TNA.w.postMessage({ t: t }); return; }
    tnCalcule(TNA.S, t, TNA.img.data); TNA.g.putImageData(TNA.img, 0, 0);
    tnPose(TNA.cv.toDataURL("image/jpeg", .86));
  }
  function trouNoir5(u, anime) {
    if (anime) try { if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) anime = false; } catch (e) {}
    /* le vestiaire est redessiné à chaque essai : si l'animation tourne déjà, on repart directement de sa dernière image (pas de saut) */
    var deja = anime && TNA.u;
    var s = '<image href="' + (deja ? TN5.fond : TN5.statique) + '" x="0" y="0" width="240" height="480" preserveAspectRatio="none"/>';
    if (anime) {
      s += '<image class="av-tn-disque"' + (deja ? ' href="' + TNA.u + '"' : "") + ' x="0" y="' + TN5.y0 / 2 + '" width="240" height="' + (TN5.y1 - TN5.y0) / 2 + '" preserveAspectRatio="none" style="mix-blend-mode:screen;opacity:' + (deja ? 1 : 0) + '"/>';
      if (TNA.etat === 4) { TNA.etat = 2; setTimeout(function () { requestAnimationFrame(tnImage); }, 0); }
      else if (!TNA.etat && typeof document !== "undefined") setTimeout(tnDemarre, 0);
    } else s += "<defs>" + rg5(u + "zgl", [[0, "#ffcf8a", .22], [1, "#ffcf8a", 0]]) + "</defs>" + E(120, 170, 130, 60, "url(#" + u + 'zgl)', ' class="av-pulse-lent"');
    s += scint(22, 430, 3.4, "#fff", ' class="av-scint"') + scint(214, 24, 3, "#fff", ' class="av-scint" style="animation-delay:.8s"') + scint(206, 400, 2.6, "#ffe6c0", ' class="av-scint" style="animation-delay:1.5s"');
    return s + sol("#000", ".35");
  }
  function fond5c(id, u, anime) {
    var s = "", i, j, k, x, y;
    switch (id) {

      /* ---------- communs ---------- */
      case "f-millimetre": { /* papier millimétré : repère, parabole (P) et droite (d) au stylo */
        var mn = "", md = "", mj = "";
        for (i = 4; i < 480; i += 4) (i % 40 === 0 ? (mj += "M0 " + i + "H240") : i % 20 === 0 ? (md += "M0 " + i + "H240") : (mn += "M0 " + i + "H240"));
        for (i = 4; i < 240; i += 4) (i % 40 === 0 ? (mj += "M" + i + " 0V480") : i % 20 === 0 ? (md += "M" + i + " 0V480") : (mn += "M" + i + " 0V480"));
        var par = "";
        for (x = 8; x <= 236; x += 4) par += (x === 8 ? "M" : "L") + x + " " + f5(400 - (x - 120) * (x - 120) / 40);
        return '<rect width="240" height="480" fill="#fffdf6"/>' + P(mn, null, "#f3b98c", .35, ' opacity=".7"') + P(md, null, "#ec9a62", .6, ' opacity=".75"') + P(mj, null, "#e07f3e", .9, ' opacity=".8"') +
          /* repère */
          P("M8 440H232M226 436l6 4-6 4M40 470V12M36 18l4-6 4 6", null, "#2b3550", 1.3) + P("M80 437v6M120 437v6M160 437v6M200 437v6M37 400h6M37 360h6M37 320h6", null, "#2b3550", 1) +
          '<g font-family="Segoe Print,Bradley Hand,Comic Sans MS,cursive" font-size="9" fill="#2b3550"><text x="30" y="452">O</text><text x="77" y="453">1</text><text x="228" y="452">x</text><text x="46" y="18">y</text></g>' +
          /* parabole et droite */
          P(par, null, "#2a5bd7", 1.8) + P("M8 316L232 92", null, "#d7362a", 1.5) +
          '<g font-family="Segoe Print,Bradley Hand,Comic Sans MS,cursive" font-size="11" font-style="italic"><text x="206" y="58" fill="#2a5bd7">(P)</text><text x="196" y="118" fill="#d7362a">(d)</text></g>' +
          P("M196 136l6 6M202 136l-6 6", null, "#d7362a", 1.2) + '<text x="204" y="150" font-family="Segoe Print,Comic Sans MS,cursive" font-size="9" fill="#d7362a">A</text>' +
          sol("#7a4a1a", ".14");
      }
      case "f-tableau": { /* tableau noir : formules à la craie sur les côtés, rebord, brosse, mur et parquet */
        var ch = ' fill="none" stroke="#f3f1e6" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity=".85"';
        var parq = "";
        for (i = 0; i < 6; i++) parq += '<rect x="' + (i * 48 - (i % 2) * 20) + '" y="' + (408 + (i % 3) * 24) + '" width="1" height="24" fill="#8a5a32" opacity=".5"/>';
        return "<defs>" + rg5(u + "zt", [[0, "#2f5a4a"], [1, "#1a3a2f"]], .5, .4, .8) + "</defs>" +
          '<rect width="240" height="342" fill="url(#' + u + 'zt)"/>' +
          /* poussière de craie effacée */
          E(36, 300, 40, 14, "#fff", ' opacity=".05"') + E(200, 30, 34, 10, "#fff", ' opacity=".06"') + P("M150 290q30-14 60-4q-30 6-58 16", "#fff", null, 0, ' opacity=".05"') +
          '<g font-family="Chalkboard SE,Segoe Print,Comic Sans MS,cursive" fill="#f3f1e6" opacity=".9">' +
          '<text x="9" y="44" font-size="12">a²+b²=c²</text><text x="10" y="132" font-size="12">π ≈ 3,14</text>' +
          '<text x="8" y="214" font-size="10.5">3x + 5 = 20</text><text x="14" y="236" font-size="10.5">3x = 15</text><text x="16" y="258" font-size="11">x = 5</text>' +
          '<text x="178" y="150" font-size="11.5">√49 = 7</text><text x="176" y="272" font-size="11">A = πr²</text>' +
          '<text x="186" y="86" font-size="8">a</text><text x="210" y="112" font-size="8">b</text><text x="210" y="78" font-size="8">c</text></g>' +
          P("M12 264h36M12 268h36", null, "#ffe680", 1, ' opacity=".8"') +
          '<path d="M182 100V44L230 100Z"' + ch + '/><path d="M182 92h8v8"' + ch + '/>' +
          '<circle cx="204" cy="214" r="20"' + ch + '/><path d="M204 214h20"' + ch + '/>' + C(204, 214, 1.4, "#f3f1e6") + '<text x="210" y="210" font-family="Chalkboard SE,Comic Sans MS,cursive" font-size="8" fill="#f3f1e6">r</text>' +
          P("M196 296l4 4 8-10", null, "#9fe0a8", 1.6, ' opacity=".85"') +
          /* cadre en bois */
          '<rect width="240" height="8" fill="#9a6a3c"/><rect width="240" height="2" fill="#c99560"/><rect width="7" height="342" fill="#8a5a32"/><rect x="233" width="7" height="342" fill="#8a5a32"/>' +
          '<rect y="330" width="240" height="14" fill="#a8743f"/><rect y="330" width="240" height="3" fill="#d6a46a"/><rect y="342" width="240" height="2" fill="#5a3a1e" opacity=".5"/>' +
          '<rect x="22" y="325" width="16" height="5" rx="2.5" fill="#f6f4ec"/><rect x="44" y="326" width="10" height="4" rx="2" fill="#ffe680"/>' +
          '<rect x="180" y="320" width="32" height="10" rx="2" fill="#c08a52"/><rect x="180" y="326" width="32" height="5" rx="1" fill="#3a3d48"/>' +
          /* mur et parquet */
          '<rect y="344" width="240" height="62" fill="#efe4cc"/><rect y="400" width="240" height="8" fill="#d8c8a8"/><rect y="408" width="240" height="72" fill="#c99862"/>' +
          P("M0 432H240M0 456H240", null, "#a8743f", 1, ' opacity=".6"') + parq + sol("#3a2410", ".2");
      }
      case "f-pois": {
        var pc = ["#ffffff", "#fff4b8", "#c9f0dd", "#dcd0ff"];
        for (j = 0; j < 21; j++) for (i = 0; i < 11; i++) s += C(i * 24 + (j % 2) * 12, j * 24 + 6, 5, pc[(i + j * 2) % 4], ' opacity=".95"');
        return ciel5(u, [[0, "#ffe6ef"], [1, "#ffd2e2"]]) + s + sol("#b04a74", ".16");
      }
      case "f-rayures": {
        var rc = ["#ffd6e4", "#fff4d6", "#d4f3e6", "#e4dbff"];
        for (i = 0; i < 40; i++) s += '<rect x="' + (-300 + i * 20) + '" y="-300" width="20" height="1100" fill="' + rc[i % 4] + '"/><rect x="' + (-300 + i * 20) + '" y="-300" width="2" height="1100" fill="#fff" opacity=".6"/>';
        return '<g transform="rotate(-28 120 240)">' + s + "</g>" + sol("#6a4fb0", ".14");
      }

      /* ---------- rares ---------- */
      /* ---------- épiques ---------- */
      case "f-escher": { /* pavage de cubes en perspective isométrique : on voit des cubes… ou des escaliers */
        var cs = 20, cw = cs * Math.sqrt(3);
        for (j = -1; j < 18; j++) for (i = -1; i < 9; i++) {
          var cx = i * cw + (j % 2 ? cw / 2 : 0), cy = j * cs * 1.5, hue = Math.round(262 - cy * .14 + Math.sin(i * .9) * 6);
          s += P("M" + f5(cx) + " " + f5(cy - cs) + "L" + f5(cx + cw / 2) + " " + f5(cy - cs / 2) + "L" + f5(cx) + " " + f5(cy) + "L" + f5(cx - cw / 2) + " " + f5(cy - cs / 2) + "Z", "hsl(" + hue + ",70%,80%)") +
            P("M" + f5(cx - cw / 2) + " " + f5(cy - cs / 2) + "L" + f5(cx) + " " + f5(cy) + "L" + f5(cx) + " " + f5(cy + cs) + "L" + f5(cx - cw / 2) + " " + f5(cy + cs / 2) + "Z", "hsl(" + hue + ",55%,58%)") +
            P("M" + f5(cx + cw / 2) + " " + f5(cy - cs / 2) + "L" + f5(cx) + " " + f5(cy) + "L" + f5(cx) + " " + f5(cy + cs) + "L" + f5(cx + cw / 2) + " " + f5(cy + cs / 2) + "Z", "hsl(" + hue + ",60%,36%)");
          if (h5(i * 31 + j * 7) < .05) s += P("M" + f5(cx) + " " + f5(cy - cs) + "L" + f5(cx + cw / 2) + " " + f5(cy - cs / 2) + "L" + f5(cx) + " " + f5(cy) + "L" + f5(cx - cw / 2) + " " + f5(cy - cs / 2) + "Z", "#fff6c8", null, 0, ' opacity=".3" class="av-pulse" style="animation-delay:' + f5(h5(i + j) * 1.6) + 's"');
        }
        return s + P(Array.apply(null, Array(9)).map(function (_, n) { return "M" + f5(n * cw) + " 0V480M" + f5(n * cw + cw / 2) + " 0V480"; }).join(""), null, "#fff", .4, ' opacity=".12"') +
          "<defs>" + rg5(u + "zv", [[0, "#000", 0], [.7, "#000", 0], [1, "#120a30", .55]], .5, .5, .75) + "</defs>" + '<rect width="240" height="480" fill="url(#' + u + 'zv)"/>' +
          scint(28, 40, 5, "#fff6c8", ' class="av-scint"') + scint(214, 120, 4, "#fff6c8", ' class="av-scint" style="animation-delay:.8s"') + scint(22, 330, 4, "#fff6c8", ' class="av-scint" style="animation-delay:1.3s"') + sol("#120a30", ".35");
      }
      /* ---------- légendaires ---------- */
      case "f-nombre-or": { /* rectangle d'or : carrés de Fibonacci 21, 13, 8, 5, 3, 2, 1, 1, spirale d'or, tournesol (angle d'or) */
        var un = 10.6, X0 = 8.7, Y0 = 52, R = [0, 0, 21, 34], car = "", spi = "", lab = "", dir = 0, deb = null;
        while (R[2] > 0 && R[3] > 0) {
          var c5 = Math.min(R[2], R[3]), q;
          if (dir === 0) { q = [R[0], R[1]]; R = [R[0], R[1] + c5, R[2], R[3] - c5]; }
          else if (dir === 1) { q = [R[0] + R[2] - c5, R[1]]; R = [R[0], R[1], R[2] - c5, R[3]]; }
          else if (dir === 2) { q = [R[0], R[1] + R[3] - c5]; R = [R[0], R[1], R[2], R[3] - c5]; }
          else { q = [R[0], R[1]]; R = [R[0] + c5, R[1], R[2] - c5, R[3]]; }
          var qx = X0 + q[0] * un, qy = Y0 + q[1] * un, cc = c5 * un;
          var dA = [[qx, qy], [qx + cc, qy], [qx + cc, qy + cc], [qx, qy + cc]], a0 = dA[[0, 1, 2, 3][dir]], a1 = dA[[2, 3, 0, 1][dir]];
          if (!deb) { deb = a0; spi = "M" + f5(a0[0]) + " " + f5(a0[1]); }
          spi += "A" + f5(cc) + " " + f5(cc) + " 0 0 1 " + f5(a1[0]) + " " + f5(a1[1]);
          car += '<rect x="' + f5(qx) + '" y="' + f5(qy) + '" width="' + f5(cc) + '" height="' + f5(cc) + '"/>';
          lab += '<text x="' + f5(qx + cc / 2) + '" y="' + f5(qy + cc / 2) + '" font-size="' + f5(Math.max(5, Math.min(30, cc * .3))) + '">' + c5 + "</text>";
          dir = (dir + 1) % 4;
        }
        var tour = "";
        for (k = 1; k < 140; k++) { var ra = Math.sqrt(k) * 1.9, an = k * 2.39996; tour += C(f5(206 + ra * Math.cos(an)), f5(446 + ra * Math.sin(an)), f5(.5 + k / 140), k % 13 ? "#ffcf3a" : "#fff3b0"); }
        return "<defs>" + rg5(u + "zb", [[0, "#2a1f6a"], [1, "#0a0820"]], .5, .45, .75) + '<filter id="' + u + 'zf" x="-.2" y="-.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="3"/></filter>' + lg5(u + "zo", [[0, "#fff3b0"], [.5, "#ffcf3a"], [1, "#e09a1a"]], 1, 1) + "</defs>" +
          '<rect width="240" height="480" fill="url(#' + u + 'zb)"/>' + etoiles5(30, 480, 91, "#fff3d0") +
          '<g fill="#ffcf3a" fill-opacity=".05" stroke="#ffcf3a" stroke-opacity=".5" stroke-width="1">' + car + "</g>" +
          '<g font-family="Georgia,serif" fill="#ffe8a0" fill-opacity=".55" text-anchor="middle" dominant-baseline="central" font-style="italic">' + lab + "</g>" +
          P(spi, null, "#ffcf3a", 6, ' filter="url(#' + u + 'zf)" opacity=".7"') + P(spi, null, "url(#" + u + 'zo)', 2.4) +
          '<path d="' + spi + '" fill="none" stroke="#fffbe6" stroke-width="3.4" stroke-linecap="round" pathLength="100" stroke-dasharray="4 96" class="av-comete"/>' +
          '<text x="12" y="32" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#ffe08a">φ ≈ 1,618</text>' +
          '<text x="228" y="22" text-anchor="end" font-family="Georgia,serif" font-size="8" fill="#ffe08a" opacity=".8">1, 1, 2, 3, 5, 8, 13, 21…</text>' +
          C(206, 446, 30, "#3a2a10", ' opacity=".5"') + tour + sol("#000", ".35");
      }
      case "f-trounoir": return trouNoir5(u, anime);
      case "f-koch": {
        var flo = [[42, 84, 34, 3, 26], [204, 64, 24, 3, 34], [28, 262, 18, 2, 30], [210, 310, 38, 3, 40], [56, 384, 13, 2, 22], [188, 418, 12, 2, 28], [214, 186, 10, 1, 20], [22, 170, 9, 1, 24]];
        return ciel5(u, [[0, "#0d2556"], [.55, "#2a6ab0"], [1, "#bfe6ff"]]) + etoiles5(30, 260, 151) +
          "<defs>" + rg5(u + "zk", [[0, "#ffffff", .95], [.7, "#d4f0ff", .8], [1, "#8fd0ff", .6]]) + '<filter id="' + u + 'zf" x="-.3" y="-.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation="3"/></filter>' + lg5(u + "za", [[0, "#7bffcf", 0], [.5, "#7bffcf", .35], [1, "#7bffcf", 0]]) + "</defs>" +
          '<g class="av-ondule">' + P("M-10 150Q60 90 130 130T250 100L250 170Q180 140 120 200T-10 210Z", "url(#" + u + 'za)') + "</g>" +
          flo.map(function (f, n) {
            var d = kochD5(f[3], f[0], f[1], f[2]);
            return '<g class="av-rayons" style="animation-duration:' + f[4] + "s" + (n % 2 ? ";animation-direction:reverse" : "") + '">' + C(f[0], f[1], f5(f[2] * 1.06), "none") +
              '<path d="' + d + '" fill="#bfe8ff" filter="url(#' + u + 'zf)" opacity=".55"/><path d="' + d + '" fill="url(#' + u + 'zk)" stroke="#fff" stroke-width=".9"/>' +
              (n === 3 ? '<path d="' + kochD5(0, f[0], f[1], f[2]) + '" fill="none" stroke="#2a6ab0" stroke-width=".9" stroke-dasharray="3 2" opacity=".7"/><path d="' + kochD5(1, f[0], f[1], f[2]) + '" fill="none" stroke="#4a8ad0" stroke-width=".7" opacity=".6"/>' : "") + "</g>";
          }).join("") +
          P("M0 430Q60 420 120 428T240 424V480H0Z", "#e8f6ff") + P("M0 446Q80 438 160 446T240 444V480H0Z", "#d4ecfc") +
          [[30, 436], [76, 430], [170, 432], [214, 434]].map(function (q) { return P("M" + q[0] + " " + q[1] + "l3-9 3 9M" + (q[0] + 6) + " " + q[1] + "l2-6 2 6", "#bfe6ff", "#fff", .6); }).join("") +
          scint(120, 24, 4, "#fff", ' class="av-scint"') + scint(150, 230, 3, "#fff", ' class="av-scint" style="animation-delay:.9s"') + sol("#2a6ab0", ".2");
      }
    }
    return "";
  }

  /* ---------------- effets du lot 5c ---------------- */
  /* silhouette approximative de l'avatar (pour les auras) : [x, y, angle, taille] */
  var HALO5 = [[70, 72, -34, 30], [78, 46, -18, 28], [97, 32, -6, 31], [120, 26, 0, 35], [143, 32, 6, 31], [162, 46, 18, 28], [170, 72, 34, 30],
    [60, 128, -38, 26], [180, 128, 38, 26], [52, 180, -22, 24], [188, 180, 22, 24], [50, 236, -16, 23], [190, 236, 16, 23], [54, 290, -12, 21], [186, 290, 12, 21],
    [76, 340, -10, 20], [164, 340, 10, 20], [78, 398, -8, 18], [162, 398, 8, 18], [80, 450, -5, 15], [160, 450, 5, 15]];
  function flamme5(x, y, a, h, u, d) {
    var w = h * .42;
    return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')"><g class="av-flamme" style="animation-delay:-' + f5(d) + 's">' +
      P("M0 4Q" + f5(-w) + " " + f5(-h * .25) + " " + f5(-w * .25) + " " + f5(-h * .7) + "Q" + f5(-w * .05) + " " + f5(-h * .6) + " 0 " + (-h) + "Q" + f5(w * .2) + " " + f5(-h * .55) + " " + f5(w * .45) + " " + f5(-h * .62) + "Q" + f5(w * 1.05) + " " + f5(-h * .2) + " 0 4Z", "url(#" + u + 'zfl)') +
      P("M0 2Q" + f5(-w * .5) + " " + f5(-h * .2) + " " + f5(-w * .05) + " " + f5(-h * .55) + "Q" + f5(w * .3) + " " + f5(-h * .3) + " " + f5(w * .45) + " " + f5(-h * .2) + "Q" + f5(w * .5) + " 0 0 2Z", "#fff3a0", null, 0, ' opacity=".85"') + "</g></g>";
  }
  function bulle5(x, y, r, n, u) {
    return '<g' + anim5("av-bulle", 480 + r - y, -20 - y, (h5(n + 3) - .5) * 30, 0, 7 + h5(n + 8) * 5, h5(n + 15)) + ">" +
      C(x, y, r, "url(#" + u + 'zbu)', ' stroke="url(#' + u + 'zbi)" stroke-width="1.4"') + E(f5(x - r * .35), f5(y - r * .4), f5(r * .32), f5(r * .18), "#fff", ' opacity=".9" transform="rotate(-35 ' + f5(x - r * .35) + " " + f5(y - r * .4) + ')"') + C(f5(x + r * .45), f5(y + r * .35), f5(r * .1), "#fff", ' opacity=".7"') + "</g>";
  }
  function note5(t, c) {
    if (t === 0) return E(0, 0, 4.2, 3, c, ' transform="rotate(-22)"') + P("M3.6 -1V-18Q7 -14 10 -12", null, c, 1.6);
    if (t === 1) return E(0, 0, 4.2, 3, c, ' transform="rotate(-22)"') + E(12, -3, 4.2, 3, c, ' transform="rotate(-22 12 -3)"') + P("M3.6 -1V-18L15.6 -21V-4", null, c, 1.6) + P("M3.6 -18L15.6 -21V-17.6L3.6 -14.6Z", c);
    return E(0, 0, 4.4, 3.2, c, ' transform="rotate(-22)"') + E(0, 0, 2.4, 1.2, "#fff", ' transform="rotate(-22)" opacity=".7"') + P("M3.8 -1V-18", null, c, 1.6);
  }
  function cristal5(x, y, r, c, w) {
    var p = "";
    for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3, cx = Math.cos(a), sy = Math.sin(a); p += "M" + f5(x) + " " + f5(y) + "L" + f5(x + cx * r) + " " + f5(y + sy * r);
      var bx = x + cx * r * .55, by = y + sy * r * .55; p += "M" + f5(bx) + " " + f5(by) + "L" + f5(bx + Math.cos(a + .7) * r * .3) + " " + f5(by + Math.sin(a + .7) * r * .3) + "M" + f5(bx) + " " + f5(by) + "L" + f5(bx + Math.cos(a - .7) * r * .3) + " " + f5(by + Math.sin(a - .7) * r * .3); }
    return P(p, null, c, w);
  }
  function eclair5(x, y, L, a, n) {
    var p = "M0 0", xx = 0;
    for (var k = 1; k <= 5; k++) { xx = (k % 2 ? 1 : -1) * (3 + h5(n * 7 + k) * 5); p += "L" + f5(xx) + " " + f5(L * k / 5); }
    p += "M" + f5(xx * .4) + " " + f5(L * .6) + "l" + f5(8 * (n % 2 ? 1 : -1)) + " 7";
    return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')"><g class="av-zap" style="animation-delay:-' + f5(h5(n + 40) * 2.4) + 's;animation-duration:' + f5(2 + h5(n) * 1.4) + 's">' + P(p, null, "#5ac8ff", 6, ' opacity=".35"') + P(p, null, "#bff4ff", 2.2) + P(p, null, "#fff", .8) + "</g></g>";
  }

  function effetArr5c(id, u) {
    var s = "", i, k;
    if (id === "e-chiffres") {
      var sy = "0123456789+−×÷=π";
      for (i = 0; i < 14; i++) {
        var x = 8 + i * 17 + h5(i) * 5, col = "", L = 9 + Math.floor(h5(i + 5) * 8);
        for (k = 0; k < L; k++) col += '<text x="' + f5(x) + '" y="' + (k * 13) + '" fill="' + (k === L - 1 ? "#0a7a3a" : "#14b85a") + '" opacity="' + f5(k === L - 1 ? 1 : .2 + .75 * k / L) + '">' + sy.charAt(Math.floor(h5(i * 31 + k) * sy.length)) + "</text>";
        s += "<g" + anim5("av-tombe", -L * 13 - 20, 500, 0, 0, 4 + h5(i + 9) * 4, h5(i + 21)) + ">" + col + "</g>";
      }
      return '<g font-family="Consolas,Menlo,monospace" font-size="12" font-weight="700" text-anchor="middle" opacity=".9">' + s + "</g>";
    }
    if (id === "e-eclairs") return "<defs>" + rg5(u + "zel", [[0, "#7fd8ff", .55], [.6, "#3a8cff", .2], [1, "#3a8cff", 0]]) + "</defs>" + '<g class="av-pulse">' + E(120, 250, 112, 236, "url(#" + u + 'zel)') + "</g>" +
      eclair5(30, 60, 60, -10, 1) + eclair5(212, 40, 70, 12, 2) + eclair5(20, 250, 50, 6, 3) + eclair5(222, 270, 56, -8, 4);
    if (id === "e-flammes") { /* aura de flammes réaliste : des centaines de gouttes de feu montent le long du contour, déchirées par un filtre de turbulence */
      var cont = contour5(), ext = "", ins = "";
      cont.forEach(function (q, n) {
        var hy = q[1] < 130 ? 1.15 : 1;
        ext += langue5(q[0] + q[2] * 6, q[1] + 6, 13 + h5(n) * 6, (24 + h5(n + 50) * 12) * hy, "url(#" + u + 'zf1)', n, 46 + h5(n + 9) * 30, q[2] * 6 + (h5(n + 3) - .5) * 8, .9 + h5(n + 7) * .5);
        ins += langue5(q[0] + q[2] * 2, q[1] + 6, 8 + h5(n + 20) * 4, 15 + h5(n + 70) * 7, "url(#" + u + 'zf2)', n + 900, 26 + h5(n + 19) * 16, q[2] * 3, .7 + h5(n + 17) * .35);
      });
      for (i = 0; i < 16; i++) ext += '<g class="av-braise" style="animation-delay:' + f5(h5(i + 4) * 2.6) + 's;animation-duration:' + f5(1.8 + h5(i) * 1.6) + 's">' + C(f5(36 + h5(i + 1) * 168), f5(30 + h5(i + 60) * 400), f5(.8 + h5(i) * 1), i % 3 ? "#ffb03a" : "#fff3a0") + "</g>";
      var gch = cont.slice(17).filter(function (q) { return q[2] < 0; }).reverse(), drt = cont.slice(17).filter(function (q) { return q[2] > 0; });
      var cp = gch.concat(cont.slice(0, 17), drt).map(function (q, n) { return (n ? "L" : "M") + f5(q[0]) + " " + f5(q[1]); }).join("");
      return "<defs>" +
        '<filter id="' + u + 'zff" filterUnits="userSpaceOnUse" x="-30" y="-60" width="300" height="560"><feTurbulence type="fractalNoise" baseFrequency=".032 .065" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="13" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="1.1"/></filter>' +
        '<filter id="' + u + 'zfb" filterUnits="userSpaceOnUse" x="-30" y="-60" width="300" height="560"><feGaussianBlur stdDeviation="9"/></filter>' +
        rg5(u + "zf1", [[0, "#fff3b0", 1], [.3, "#ffc23a", .95], [.62, "#ff6a12", .75], [1, "#c81e06", 0]], .5, .62, .55) +
        rg5(u + "zf2", [[0, "#ffffff", 1], [.4, "#fff2a0", .95], [1, "#ffb22a", 0]], .5, .62, .55) +
        "</defs>" +
        '<g class="av-pulse-lent"><path d="' + cp + '" fill="none" stroke="#ff7a1a" stroke-width="26" stroke-linejoin="round" opacity=".55" filter="url(#' + u + 'zfb)"/></g>' +
        '<g filter="url(#' + u + 'zff)"><path d="' + cp + '" fill="none" stroke="#ff9a2a" stroke-width="12" stroke-linejoin="round" opacity=".7"/><path d="' + cp + '" fill="none" stroke="#ffe27a" stroke-width="5" stroke-linejoin="round" opacity=".8"/>' + ext + ins + "</g>";
    }
    if (id === "e-galaxie") {
      var bras = "", lueur = "";
      for (var b = 0; b < 2; b++) {
        var pl = "";
        for (i = 0; i < 150; i++) {
          var th = i / 150 * 9.4, r = 7 * Math.exp(.297 * th), j = (h5(b * 400 + i) - .5) * r * .32, a = th + b * Math.PI + (h5(b * 900 + i) - .5) * .3;
          var x2 = 120 + (r + j) * Math.cos(a), y2 = 240 + (r + j) * Math.sin(a);
          bras += C(f5(x2), f5(y2), f5(.8 + h5(i + b * 77) * (i % 17 ? 1.2 : 2.4)), i % 23 === 0 ? "#ff8ad8" : i % 5 === 0 ? "#fff3c0" : "#d4e6ff", ' opacity="' + f5(.5 + h5(i + 7) * .5) + '"');
          if (i % 6 === 0) pl += (pl ? "L" : "M") + f5(120 + r * Math.cos(th + b * Math.PI)) + " " + f5(240 + r * Math.sin(th + b * Math.PI));
        }
        lueur += P(pl, null, "#9a7aff", 22, ' opacity=".45" filter="url(#' + u + 'zgf)"') + P(pl, null, "#d8c4ff", 6, ' opacity=".35"');
      }
      for (i = 0; i < 60; i++) { var ra = h5(i + 3) * 30, aa = h5(i + 9) * 6.3; bras += C(f5(120 + ra * Math.cos(aa)), f5(240 + ra * Math.sin(aa)), f5(.6 + h5(i) * .8), "#fff3c0", ' opacity=".8"'); }
      return "<defs>" + rg5(u + "zgc", [[0, "#fff6d0", .95], [.18, "#ffb46a", .75], [.4, "#3a2470", .75], [.8, "#160c40", .55], [1, "#160c40", 0]]) + '<filter id="' + u + 'zgf" x="-.2" y="-.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="6"/></filter></defs>' +
        '<g transform="translate(120 240) scale(1 .82) translate(-120 -240)"><g class="av-rayons" style="animation-duration:70s">' + C(120, 240, 124, "none") + C(120, 240, 120, "url(#" + u + 'zgc)') + lueur + bras + "</g></g>" +
        [[26, 40, 4], [214, 30, 3.4], [16, 420, 3], [222, 440, 3.6]].map(function (q, n) { return scint(q[0], q[1], q[2], "#fff", ' class="av-scint" style="animation-delay:' + (n * .5) + 's"'); }).join("");
    }
    return "";
  }

  function effetAv5c(id, u) {
    var s = "", i;
    if (id === "e-bulles") {
      s = "<defs>" + rg5(u + "zbu", [[0, "#fff", 0], [.6, "#bfe6ff", .12], [.88, "#ffc6ea", .45], [1, "#8fd0ff", .7]]) + lg5(u + "zbi", [[0, "#ff9ad8"], [.35, "#ffe68a"], [.65, "#8ae8ff"], [1, "#b88aff"]], 1, 1) + "</defs>";
      [[24, 14], [46, 9], [18, 20], [58, 7], [200, 16], [222, 10], [186, 8], [214, 19], [36, 7], [230, 8], [66, 11], [176, 12]].forEach(function (q, n) { s += bulle5(q[0], 300 - n * 20, q[1], n, u); });
      return s;
    }
    if (id === "e-notes") {
      var nc = ["#8a4fe0", "#ff3c8e", "#1fa8e0", "#ff9a1a", "#2fbf74"];
      [[34, 120, 0], [204, 96, 1], [22, 210, 2], [216, 200, 0], [46, 60, 1], [190, 290, 2], [30, 320, 1], [212, 30, 2]].forEach(function (q, n) {
        s += '<g class="av-note" style="animation-delay:-' + f5(n * .55) + 's;animation-duration:' + f5(3.6 + h5(n) * 1.4) + 's"><g transform="translate(' + q[0] + " " + q[1] + ') scale(1.15)">' + '<g stroke="#fff" stroke-width="2.4" fill="#fff" opacity=".9">' + note5(q[2], "#fff") + "</g>" + note5(q[2], nc[n % 5]) + "</g></g>";
      });
      return s;
    }
    if (id === "e-flocons") {
      for (i = 0; i < 26; i++) { var x = h5(i + 2) * 240, y = h5(i + 52) * 470, r = 3.4 + h5(i + 7) * 5;
        s += "<g" + anim5("av-tombe", -y - 12, 490 - y, 18 + h5(i) * 26, 180 * (i % 2 ? 1 : -1), 7 + h5(i + 6) * 6, h5(i + 9)) + ">" + (i % 3 ? cristal5(f5(x), f5(y), f5(r), "#6aaee8", f5(1.8 + r * .12)) + cristal5(f5(x), f5(y), f5(r), "#fff", f5(.8 + r * .12)) : C(f5(x), f5(y), f5(r * .45), "#fff", ' stroke="#6aaee8" stroke-width=".8"')) + "</g>"; }
      return '<g opacity=".95">' + s + "</g>";
    }
    if (id === "e-petales") {
      for (i = 0; i < 22; i++) { var px = h5(i + 12) * 240, py = h5(i + 62) * 470;
        s += "<g" + anim5("av-tombe", -py - 12, 490 - py, 40 + h5(i) * 50, 300 + h5(i + 3) * 360, 6 + h5(i + 6) * 5, h5(i + 19)) + '><path class="av-vire" style="animation-delay:-' + f5(h5(i) * 1.6) + 's" d="M' + f5(px) + " " + f5(py) + 'q6-9 12-1.5q-3 1.5-1.5 4.5q-3 6-10.5 3q-3-3 0-6z" fill="' + ["#ffb7cf", "#ffd3e2", "#ff9fc0", "#fff0f5"][i % 4] + '" stroke="#ff8ab0" stroke-width=".4"/></g>'; }
      return s;
    }
    if (id === "e-eclairs") return eclair5(64, 150, 44, 24, 5) + eclair5(178, 160, 44, -24, 6) + eclair5(70, 360, 38, 14, 7) + eclair5(170, 350, 40, -14, 8) +
      [[48, 120], [192, 110], [40, 300], [200, 320], [120, 16]].map(function (q, n) { return C(q[0], q[1], 1.8, "#e8fbff", ' class="av-zap" style="animation-delay:-' + (n * .4) + 's"'); }).join("");
    if (id === "e-flammes") { /* quelques flammes basses devant, autour des pieds */
      var pd = "";
      [[66, 462, -1], [78, 466, -1], [90, 468, -.4], [150, 468, .4], [162, 466, 1], [174, 462, 1]].forEach(function (q, n) { pd += langue5(q[0], q[1], 7, 12, "url(#" + u + 'zf1)', n + 600, 30, q[2] * 5, .9 + h5(n) * .4) + langue5(q[0], q[1] + 2, 4, 7, "url(#" + u + 'zf2)', n + 700, 18, q[2] * 2, .7); });
      return '<g filter="url(#' + u + 'zff)" opacity=".95">' + pd + "</g>";
    }
    return "";
  }

  /* ---------------- cadres du lot 5c ---------------- */
  function cadre5c(id, u) {
    var s = "", i, x, y;
    switch (id) {
      case "k-photo":
        return '<path d="M0 0H240V480H0ZM11 11V469H229V11Z" fill="#fbfaf6" fill-rule="evenodd"/>' + '<rect x="11" y="11" width="218" height="458" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="1.2"/>' + '<rect x=".5" y=".5" width="239" height="479" fill="none" stroke="#d8d4c8"/>' +
          '<g transform="rotate(-38 20 18)"><rect x="-2" y="9" width="46" height="16" fill="#ffd86a" opacity=".75"/>' + P("M-2 9l2 2-2 2 2 2-2 2 2 2-2 2 2 2M44 9l-2 2 2 2-2 2 2 2-2 2 2 2-2 2", null, "#fbfaf6", 1.4) + "</g>" +
          '<g transform="rotate(36 220 18)"><rect x="196" y="9" width="46" height="16" fill="#8fd8ff" opacity=".7"/>' + P("M196 9l2 2-2 2 2 2-2 2 2 2-2 2 2 2M242 9l-2 2 2 2-2 2 2 2-2 2 2 2-2 2", null, "#fbfaf6", 1.4) + "</g>" +
          P("M222 470.5c-1.6-2.4-5-1-3.6 1.6l3.6 3.4 3.6-3.4c1.4-2.6-2-4-3.6-1.6z", "#ff6a8a");
      case "k-pixel": {
        var pix = function (x0, y0, m, c) { var r = ""; m.forEach(function (l, yy) { for (var xx = 0; xx < l.length; xx++) if (l[xx] !== ".") r += '<rect x="' + (x0 + xx * 2) + '" y="' + (y0 + yy * 2) + '" width="2.05" height="2.05" fill="' + c[l[xx]] + '"/>'; }); return r; };
        for (i = 0; i < 30; i++) { s += '<rect x="' + (i * 8) + '" y="0" width="8" height="8" fill="' + (i % 2 ? "#3a3f63" : "#4a5280") + '"/><rect x="' + (i * 8) + '" y="472" width="8" height="8" fill="' + (i % 2 ? "#3a3f63" : "#4a5280") + '"/>'; }
        for (i = 1; i < 59; i++) { s += '<rect x="0" y="' + (i * 8) + '" width="8" height="8" fill="' + (i % 2 ? "#3a3f63" : "#4a5280") + '"/><rect x="232" y="' + (i * 8) + '" width="8" height="8" fill="' + (i % 2 ? "#3a3f63" : "#4a5280") + '"/>'; }
        s += '<rect x="8" y="8" width="224" height="2" fill="#9aa4e8"/><rect x="8" y="8" width="2" height="464" fill="#9aa4e8"/><rect x="8" y="470" width="224" height="2" fill="#1d2038"/><rect x="230" y="8" width="2" height="464" fill="#1d2038"/>';
        var coeur = [".rr.rr.", "rwrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."], piece = ["..yyy..", ".yyYyy.", "yyYyyyy", "yyYyyyy", "yyYyyyy", ".yyyyy.", "..yyy.."];
        var cc = { r: "#ff3a5a", w: "#ffd0d8", y: "#ffcf3a", Y: "#fff3a0" };
        s += pix(1, 1, coeur, cc) + pix(225, 1, coeur, cc) + '<g class="av-scint">' + pix(1, 465, piece, cc) + '</g><g class="av-scint" style="animation-delay:.9s">' + pix(225, 465, piece, cc) + "</g>";
        return s;
      }
      case "k-givre": {
        var branche = function (x0, y0, a, L, n) { if (n === 0 || L < 3) return ""; var x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L, r = "M" + f5(x0) + " " + f5(y0) + "L" + f5(x1) + " " + f5(y1); for (var k = 1; k <= 3; k++) { var t = k / 4, bx = x0 + (x1 - x0) * t, by = y0 + (y1 - y0) * t; r += branche(bx, by, a + .9, L * (.45 - t * .08), n - 1) + branche(bx, by, a - .9, L * (.45 - t * .08), n - 1); } return r; };
        var coins = [[4, 4, .78], [236, 4, 2.36], [4, 476, -.78], [236, 476, -2.36]];
        coins.forEach(function (c) { var g = branche(c[0], c[1], c[2], 52, 3) + branche(c[0], c[1], c[2] + .55, 34, 2) + branche(c[0], c[1], c[2] - .55, 34, 2); s += P(g, null, "#5aa8e0", 2.2, ' opacity=".55"') + P(g, null, "#fff", 1); });
        for (x = 12; x < 230; x += 9) { var L2 = 4 + h5(x) * 12; s += P("M" + (x - 2.4) + " 8L" + f5(x + (h5(x + 1) - .5) * 2) + " " + f5(8 + L2) + "L" + (x + 2.4) + " 8Z", "url(#" + u + 'zic)'); }
        return "<defs>" + lg5(u + "zgv", [[0, "#ffffff"], [.5, "#a8dcff"], [1, "#e4f6ff"]], 1, 1) + lg5(u + "zic", [[0, "#e4f6ff"], [1, "#7fc8ff", .3]]) + '<filter id="' + u + 'zgb" x="-.1" y="-.1" width="1.2" height="1.2"><feGaussianBlur stdDeviation="3"/></filter></defs>' +
          '<rect x="4" y="4" width="232" height="472" rx="14" fill="none" stroke="#bfe8ff" stroke-width="12" filter="url(#' + u + 'zgb)" opacity=".8"/>' +
          '<rect x="4" y="4" width="232" height="472" rx="14" fill="none" stroke="url(#' + u + 'zgv)" stroke-width="8"/>' + '<rect x="8.5" y="8.5" width="223" height="463" rx="10" fill="none" stroke="#fff" stroke-width=".8" opacity=".8"/>' + s +
          [[30, 20], [214, 60], [16, 240], [226, 300], [40, 462], [200, 464]].map(function (q, n) { return scint(q[0], q[1], 4, "#fff", ' class="av-scint" style="animation-delay:' + f5(n * .35) + 's"'); }).join("");
      }
      case "k-celeste": {
        var etl = "";
        for (i = 0; i < 46; i++) { var t = i / 46, per = 2 * (232 + 472); var d = t * per; if (d < 232) { x = 4 + d; y = 4; } else if (d < 232 + 472) { x = 236; y = 4 + d - 232; } else if (d < 464 + 472) { x = 236 - (d - 704); y = 476; } else { x = 4; y = 476 - (d - 936); }
          etl += C(f5(x + (h5(i) - .5) * 4), f5(y + (h5(i + 9) - .5) * 4), f5(.5 + h5(i + 3) * .8), "#fff6d0", i % 5 ? ' opacity=".8"' : ' class="av-scint" style="animation-delay:' + f5(h5(i) * 1.8) + 's"'); }
        var vol = function (x0, y0, sx, sy) { return '<g transform="translate(' + x0 + " " + y0 + ") scale(" + sx + " " + sy + ')">' + P("M4 26Q4 4 26 4M10 30Q8 10 30 10M26 4Q36 4 36 12Q36 18 30 18Q25 18 26 13M4 26Q4 36 12 36Q18 36 18 30Q18 25 13 26", null, "url(#" + u + 'zcg)', 1.6) + C(14, 14, 2.6, "#fff3b0") + "</g>"; };
        return "<defs>" + lg5(u + "zcg", [[0, "#fff3b0"], [.5, "#e0a400"], [1, "#ffd23f"]], 1, 1) + lg5(u + "zcb", [[0, "#1a2366"], [1, "#0b1040"]], 1, 1) + "</defs>" +
          '<rect x="4" y="4" width="232" height="472" rx="14" fill="none" stroke="url(#' + u + 'zcb)" stroke-width="12"/>' +
          '<rect x="-1" y="-1" width="242" height="482" rx="18" fill="none" stroke="url(#' + u + 'zcg)" stroke-width="1.8"/><rect x="9.5" y="9.5" width="221" height="461" rx="9" fill="none" stroke="url(#' + u + 'zcg)" stroke-width="1.6"/>' + etl +
          '<rect x="4" y="4" width="232" height="472" rx="14" fill="none" stroke="#fff6c8" stroke-width="4" pathLength="100" stroke-dasharray="5 95" class="av-defile" style="animation-duration:7s;filter:drop-shadow(0 0 3px #ffd23f)"/>' +
          vol(0, 0, 1, 1) + vol(240, 0, -1, 1) + vol(0, 480, 1, -1) + vol(240, 480, -1, -1) +
          '<g transform="translate(120 9)">' + C(0, 0, 12, "url(#" + u + 'zcb)', ' stroke="url(#' + u + 'zcg)" stroke-width="1.8"') + P("M3 -7a7.6 7.6 0 1 0 0 14a5.8 5.8 0 1 1 0-14z", "url(#" + u + 'zcg)') + scint(6, -2, 2.4, "#fff6d0", ' class="av-scint"') + "</g>";
      }
    }
    return "";
  }

  /* ---------------- compagnons ---------------- */
  /* dessins d'origine autour de (160, 140) ; on les pose au sol, sur l'épaule ou en vol à droite */
  var AMI_POSE = { "a-poussin": "sol", "a-chat": "sol", "a-hibou": "sol", "a-perroquet": "epaule", "a-robot": "vol", "a-dragon": "vol", "a-phenix": "vol", "a-gelee": "sol", "a-licorne": "sol", "a-capybara": "sol", "a-axolotl": "sol", "a-kitsune": "sol" };
  function amis(v, u, B, part) { var l = ranger("ami", ids(v)), ep = l.some(function (k) { return AMI_POSE[k] === "epaule"; }); return l.map(function (id) { var g = poserAmi(id, u, B, ep); return part ? '<g data-ami="' + AMI_POSE[id] + '">' + g + "</g>" : g; }).join(""); }
  function poserAmi(id, u, B, voisin) {
    var a = ami(id, u);
    if (!a) return "";
    var p = AMI_POSE[id], tr;
    /* un compagnon déjà sur l'épaule : celui qui vole s'écarte un peu (plus bas, plus à droite, un peu plus petit) pour ne jamais le chevaucher */
    /* le phénix vole de face, à hauteur de tête, à droite de l'avatar ; plus bas et plus petit si l'épaule est prise */
    if (id === "a-phenix") return '<g transform="' + (voisin ? "translate(206 206) scale(.6)" : "translate(196 96) scale(.8)") + '">' + a + "</g>";
    if (p === "vol" && voisin) return '<g transform="translate(204 222) scale(1.18) translate(-160 -140)">' + a + "</g>";
    if (p === "sol") tr = "translate(194 466) scale(1.45) translate(-160 -152)";
    else if (p === "epaule") tr = "translate(" + X(1, B.sh - 1) + " 128) scale(1.05) translate(-160 -146)";
    else tr = "translate(196 196) scale(1.35) translate(-160 -140)";
    return '<g transform="' + tr + '">' + a + "</g>";
  }

  /* ---------------- effets ---------------- */
  function effetArriere(id, u) {
    var a5 = effetArr5c(id, u); if (a5) return a5;
    if (id === "e-ailes") { /* ailes de lumière : trois rangs de plumes translucides, halo doré, battement, poussière de lumière */
      var aile = function (s) {
        var S = [120 + s * 16, 166], W = [120 + s * 68, 104], Tp = [120 + s * 108, 36], r = "", i, t;
        function lp(a, b, t2) { return [a[0] + (b[0] - a[0]) * t2, a[1] + (b[1] - a[1]) * t2]; }
        function plume(p, ang, L, w, fill, op) { var a = ang * Math.PI / 180, cx = Math.cos(a) * s, cy = Math.sin(a), q = [p[0] + cx * L, p[1] + cy * L], nx = -cy, ny = cx;
          return P("M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + "Q" + (p[0] + cx * L * .45 + nx * w).toFixed(1) + " " + (p[1] + cy * L * .45 + ny * w).toFixed(1) + " " + q[0].toFixed(1) + " " + q[1].toFixed(1) + "Q" + (p[0] + cx * L * .5 - nx * w * .8).toFixed(1) + " " + (p[1] + cy * L * .5 - ny * w * .8).toFixed(1) + " " + p[0].toFixed(1) + " " + p[1].toFixed(1) + "Z", fill, "#e8b923", .55, ' opacity="' + op + '"') +
            P("M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + "L" + (q[0] - cx * 2).toFixed(1) + " " + (q[1] - cy * 2).toFixed(1), null, "#fff", .5, ' opacity=".7"'); }
        /* rémiges : de la pointe vers le poignet */
        for (i = 9; i >= 0; i--) { t = i / 9; r += plume(lp(W, Tp, t), 78 - 46 * t, 62 - 10 * t, 5.6, "url(#" + u + "alp)", ".95"); }
        /* secondaires, le long du bras de l'aile */
        for (i = 8; i >= 0; i--) { t = .1 + .9 * i / 8; r += plume(lp(S, W, t), 96 - 18 * t, 50, 5.8, "url(#" + u + "als)", ".9"); }
        /* couvertures en écailles */
        for (i = 12; i >= 0; i--) { t = i / 12; r += plume(t < .6 ? lp(S, W, t / .6) : lp(W, Tp, (t - .6) / .4), 84 - 34 * t, 22, 4.6, "url(#" + u + "alc)", "1"); }
        r += P("M" + S[0] + " " + S[1] + "Q" + (W[0] - s * 4) + " " + (W[1] - 6) + " " + W[0] + " " + W[1] + "T" + Tp[0] + " " + Tp[1], null, "#fffbe6", 2.4, ' opacity=".95" stroke-linecap="round"');
        return '<g class="' + (s > 0 ? "av-bat-d" : "av-bat-g") + '" style="transform-origin:' + S[0] + "px " + S[1] + 'px">' + '<g filter="url(#' + u + 'alf)" opacity=".75">' + r.replace(/url\(#[^)]*al[psc]\)/g, "#ffc93a") + "</g>" + r + "</g>";
      };
      return '<defs><linearGradient id="' + u + 'alp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#ffe9a0"/><stop offset="1" stop-color="#7fd8ff"/></linearGradient>' +
        '<linearGradient id="' + u + 'als" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffc94a"/></linearGradient>' +
        '<radialGradient id="' + u + 'alc"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffe7a0"/></radialGradient>' +
        '<filter id="' + u + 'alf" x="-.3" y="-.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation="5"/></filter></defs>' +
        aile(-1) + aile(1) +
        [[44, 120, 3.4], [200, 96, 3], [30, 200, 2.6], [214, 186, 3.2], [70, 60, 2.4], [170, 44, 2.6]].map(function (q, i) { return '<g class="av-braise" style="animation-delay:' + (i * .42).toFixed(2) + 's">' + scint(q[0], q[1], q[2], "#fff6b0") + "</g>"; }).join("");
    }
    if (id === "e-parachute") {
      var vv = ["#ff4f6a", "#ffb02e", "#ffe14a", "#3cd67a", "#38a8ff", "#a05aff"], pa = "";
      for (var j = 0; j < 6; j++) { var x0 = 30 + j * 30, x1 = x0 + 30; pa += P("M" + x0 + " 64Q" + (x0 + 15) + " " + (j === 0 || j === 5 ? 44 : 30) + " " + x1 + " 64Q" + (x0 + 15) + " 58 " + x0 + " 64Z", vv[j], teinte(vv[j], -0.35), 1); }
      return '<g class="av-flotte">' + P("M30 64Q120 -10 210 64", vv[0], null, 0, ' opacity="0"') + pa + P("M30 64Q120 4 210 64", null, "#fff", 2, ' opacity=".35"') +
        P("M32 66L92 158M70 62L100 156M120 60V150M170 62L140 156M208 66L148 158", null, "#5a6070", .8, ' opacity=".8"') + "</g>";
    }
    if (id === "e-aurafarming") return '<defs><radialGradient id="' + u + 'af"><stop offset="0" stop-color="#b98cff" stop-opacity=".85"/><stop offset=".7" stop-color="#7b5cff" stop-opacity=".25"/><stop offset="1" stop-color="#7b5cff" stop-opacity="0"/></radialGradient></defs>' +
      '<g class="av-pulse-lent">' + E(120, 250, 110, 225, "url(#" + u + 'af)') + "</g>" +
      [0, 1, 2, 3].map(function (i) { var y = 80 + i * 90; return '<g class="av-vent" style="animation-delay:' + (i * 0.45) + 's">' + P("M200 " + y + "q-30 -6 -60 0t-60 0", null, "#fff", 2, ' opacity=".7"') + "</g>"; }).join("");
    if (id === "e-aura") return '<defs><radialGradient id="' + u + 'au"><stop offset="0" stop-color="#ffe680" stop-opacity=".95"/><stop offset=".6" stop-color="#ffcf3a" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf3a" stop-opacity="0"/></radialGradient></defs>' +
      '<g class="av-pulse-lent">' + E(120, 250, 120, 230, "url(#" + u + 'au)') + "</g>" +
      '<g class="av-tourne" opacity=".3">' + [0, 30, 60, 90, 120, 150].map(function (a) { return '<rect x="117" y="-120" width="6" height="740" fill="#fff3b0" transform="rotate(' + a + ' 120 250)"/>'; }).join("") + "</g>";
    return "";
  }
  function effetAvant(id, u) {
    var v5 = effetAv5c(id, u); if (v5) return v5;
    if (id === "e-plusaura")
      return '<defs><linearGradient id="' + u + 'pa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e44ec"/><stop offset=".5" stop-color="#ff3cac"/><stop offset="1" stop-color="#1fa8e0"/></linearGradient></defs>' +
        '<g class="av-flotte"><text x="120" y="22" text-anchor="middle" dominant-baseline="central" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="23" fill="url(#' + u + 'pa)" stroke="#fff" stroke-width="3" paint-order="stroke">+1000 AURA</text></g>' +
        scint(36, 14, 4, "#d9b8ff", ' class="av-scint"') + scint(206, 30, 3.4, "#bff3ff", ' class="av-scint" style="animation-delay:.5s"') + scint(196, 8, 2.6, "#fff", ' class="av-scint" style="animation-delay:1s"');
    if (id === "e-coeurs") {
      var coeur = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."];
      return [0, 1, 2].map(function (k) {
        var r = "", x0 = 78 + k * 30;
        coeur.forEach(function (l, y) { for (var x = 0; x < 7; x++) if (l[x] === "X") r += '<rect x="' + (x0 + x * 3) + '" y="' + (10 + y * 3) + '" width="3.05" height="3.05" fill="' + (y === 1 && x === 1 ? "#ffd1d1" : "#e4283a") + '"/>'; });
        return '<g class="av-flotte" style="animation-delay:' + (k * 0.3) + 's">' + '<rect x="' + (x0 - 1) + '" y="9" width="23" height="20" fill="#000" opacity=".0"/>' + r + "</g>";
      }).join("");
    }
    if (id === "e-fee") {
      var r2 = "";
      for (var i = 0; i < 26; i++) { var t = i / 25, a = t * Math.PI * 3.4, x = 120 + (70 - 30 * t) * Math.cos(a), y = 440 - t * 400 + 10 * Math.sin(a * 2);
        r2 += i % 4 === 0 ? scint(+x.toFixed(1), +y.toFixed(1), 4.5 + (i % 3), i % 8 ? "#ffd23f" : "#ff8fc0", ' class="av-scint" style="animation-delay:' + (i * 0.12).toFixed(2) + 's"') : C(x.toFixed(1), y.toFixed(1), (1.6 + (i % 3) * .6).toFixed(1), i % 2 ? "#ffcf3a" : "#ffb3d6", ' stroke="#fff" stroke-width=".6" class="av-pulse" style="animation-delay:' + (i * 0.09).toFixed(2) + 's"'); }
      return '<g opacity=".95">' + r2 + "</g>";
    }
    if (id === "e-etincelles")
      return [[40, 80, 7], [200, 60, 6], [30, 220, 5], [214, 200, 7], [60, 40, 4], [190, 330, 5], [36, 380, 6], [210, 420, 4]].map(function (q, i) { return scint(q[0], q[1], q[2], i % 2 ? "#fff6b0" : "#ffffff", ' class="av-scint" style="animation-delay:' + (i * 0.3).toFixed(2) + 's"'); }).join("");
    if (id === "e-orbite") {
      var sy = ["π", "√", "∞", "Σ", "÷", "%"];
      return '<g class="av-tourne-lent">' + sy.map(function (t, i) {
        var a = i * Math.PI / 3, x = (120 + 62 * Math.cos(a)).toFixed(1), y = (72 + 62 * Math.sin(a)).toFixed(1);
        return C(x, y, 11, "#2b1f6e", ' stroke="#ffd23f" stroke-width="1.6"') + '<text x="' + x + '" y="' + y + '" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#ffe680">' + t + "</text>";
      }).join("") + "</g>";
    }
    return "";
  }

  /* ---------------- cadres ---------------- */
  function cadre(id, u) {
    var k5 = cadre5c(id, u); if (k5) return k5;
    var r = '<rect x="4" y="4" width="232" height="472" rx="14" fill="none" ';
    switch (id) {
      case "k-bois": return r + 'stroke="#9a6a3c" stroke-width="8"/>' + r + 'stroke="#c99560" stroke-width="2" stroke-dasharray="16 7"/>';
      case "k-argent": return '<defs><linearGradient id="' + u + 'k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#a9b4c8"/><stop offset="1" stop-color="#e6ebf3"/></linearGradient></defs>' + r + 'stroke="url(#' + u + 'k)" stroke-width="8"/>';
      case "k-or": return '<defs><linearGradient id="' + u + 'k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#e0a400"/><stop offset="1" stop-color="#ffd23f"/></linearGradient></defs>' + r + 'stroke="url(#' + u + 'k)" stroke-width="9"/>' +
        [[8, 8], [232, 8], [8, 472], [232, 472]].map(function (q) { return scint(q[0], q[1], 8, "#fff6b0"); }).join("");
      case "k-arcenciel": return '<defs><linearGradient id="' + u + 'k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4f6a"/><stop offset=".25" stop-color="#ffd23f"/><stop offset=".5" stop-color="#3cd67a"/><stop offset=".75" stop-color="#38a8ff"/><stop offset="1" stop-color="#a05aff"/></linearGradient></defs><g class="av-teinte">' + r + 'stroke="url(#' + u + 'k)" stroke-width="9"/></g>';
    }
    return "";
  }

  var TEINTES = { "d-rose": "#ff7eb6", "d-bleu": "#3a9cff", "d-vert": "#33bf74", "d-violet": "#9b5de5", "d-argent": "#d5dbe6" };

  /* =========================================================
     COLLECTIONS (v34) : des ensembles d'objets du vestiaire, à réunir
     Collection complète → un titre à elle et un SOCLE lumineux sous les pieds de l'avatar.
     Rien de plus à enregistrer : « complète » se déduit des objets possédés, qui voyagent déjà dans le code de sauvegarde.
     Aucun n° d'objet utilisé. Objet revendu → bonus perdu tant que la collection n'est plus complète.
     Un objet par rayon au plus (l'ensemble doit pouvoir se porter d'un coup). Jamais d'édition limitée.
     ⚠ L'ORDRE de la table ne change jamais (code de la galerie) : ajouter à la fin.
     ========================================================= */
  var COLLECS = [
    { id: "classe", t: "Matériel de maths", titre: "Tête de classe", socle: "Le rapporteur", q: "c", o: ["l-rondes", "q-pi", "f-carreaux", "k-photo"] },
    { id: "zen", t: "Bain de capybara", titre: "Zen absolu", socle: "L'eau calme", q: "c", o: ["f-lavande", "t-pecheur", "m-matcha", "a-capybara"] },
    { id: "pixel", t: "Mode pixel", titre: "Boss final", socle: "Le niveau 1", q: "r", o: ["h-pixel", "t-pixel", "l-pixel", "k-pixel"] },
    { id: "finale", t: "Soir de finale", titre: "Légende du stade", socle: "Le rond central", q: "r", o: ["b-short", "m-ballon", "h-foot", "f-stade"] },
    { id: "neige", t: "Grand froid", titre: "Flocon rare", socle: "Le flocon de Koch", q: "r", o: ["t-bonnet", "c-echarpe", "h-doudoune", "f-chalet", "e-flocons"] },
    { id: "scene", t: "En concert", titre: "Tête d'affiche", socle: "La scène", q: "e", o: ["l-etoiles", "c-casque", "e-notes", "f-concert"] },
    { id: "conte", t: "Conte de fées", titre: "Magie pure", socle: "Le cercle magique", q: "e", o: ["m-baguette", "t-diademe", "f-chateau", "e-fee"] },
    { id: "espace", t: "Mission spatiale", titre: "Tête dans les étoiles", socle: "Le système solaire", q: "l", o: ["b-spatial", "f-espace", "h-astronaute", "a-robot"] },
    { id: "samourai", t: "La voie du samouraï", titre: "Esprit du samouraï", socle: "Le cercle de feu", q: "l", o: ["b-noir", "f-torii", "e-petales", "h-samourai"] }
  ];
  function collecDe(id) { return COLLECS.filter(function (c) { return c.id === id; })[0] || null; }
  function nbColl(o, C) { return C.o.filter(function (id) { return possede(o, id); }).length; }
  function complete(o, C) { return !!C && nbColl(o, C) === C.o.length; }
  function collecsDe(id) { return COLLECS.filter(function (C) { return C.o.indexOf(id) >= 0; }); }
  /* une apparence + tous les objets de la collection + son socle */
  function cfgColl(c, C) { C.o.forEach(function (id) { var r = PAR_ID[id].r; c[r] = EMPL[r] ? avec(r, c[r], id) : id; }); c.socle = C.id; return c; }

  /* ---------- les socles ----------
     sol7 : on dessine un disque vu de dessus (rayon ≈ 84, centre 0,0), couché au sol sous les pieds. bord7 : un point du bord, dans le repère de l'image.
     Les objets debout (cristaux, barres, planètes) restent hors de sol7, pour ne pas être écrasés. */
  var SOL_Y = 462.5, SOL_K = .145;
  function sol7(s) { return '<g transform="translate(120 ' + SOL_Y + ") scale(1 " + SOL_K + ')">' + s + "</g>"; }
  function bord7(a, r) { return [120 + r * Math.cos(a), SOL_Y + SOL_K * r * Math.sin(a)]; }
  function cer7(r, st, w, x) { return '<circle r="' + r + '" fill="none" stroke="' + st + '" stroke-width="' + w + '"' + (x || "") + "/>"; }
  function tour7(s, t, inv) { return '<g class="av-socle" style="animation-duration:' + t + "s" + (inv ? ";animation-direction:reverse" : "") + '">' + s + "</g>"; }
  /* halo au sol et faisceaux qui montent du bord */
  function halo34(u, c, c2, n, h) {
    var r = "<defs>" + rg5(u + "sk0", [[0, c, .85], [.62, c, .5], [1, c, 0]]) + lg5(u + "sk1", [[0, c2, 0], [.55, c2, .16], [1, c2, .75]]) + "</defs>" + E(120, SOL_Y, 116, 19, "url(#" + u + "sk0)"), i;
    for (i = 0; i < n; i++) { var a = Math.PI * (1 + (i + .5) / n), q = bord7(a, 84), k = .62 + .38 * Math.abs(Math.sin(i * 2.4)); r += '<rect class="av-pulse-lent" style="animation-delay:-' + f5(i * .37) + 's" x="' + f5(q[0] - 4) + '" y="' + f5(q[1] - h * k) + '" width="8" height="' + f5(h * k) + '" rx="4" fill="url(#' + u + 'sk1)"/>'; }
    return r;
  }
  /* petites choses qui montent du socle : f(i) dessine autour de (0, 0) */
  function monte7(n, h, f) {
    var r = "", i;
    for (i = 0; i < n; i++) { var a = i * 2.399, q = bord7(a, 60 + (i * 37 % 26)); r += "<g" + anim5("av-bulle", q[1] - 4, q[1] - h * (.7 + (i * 53 % 30) / 100), (i % 2 ? 1 : -1) * (3 + i % 4), 0, 4.2 + i % 4 * .7, (i * .618) % 1) + '><g transform="translate(' + f5(q[0]) + ' 0)">' + f(i) + "</g></g>"; }
    return r;
  }
  function etoile7(n, R, r0) { var d = "", i; for (i = 0; i < 2 * n; i++) { var a = i * Math.PI / n, k = i % 2 ? r0 : R; d += (i ? "L" : "M") + f5(k * Math.cos(a)) + " " + f5(k * Math.sin(a)); } return d + "Z"; }
  function koch7(R, n) {
    var l = [0, 1, 2].map(function (i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 3; return [R * Math.cos(a), R * Math.sin(a)]; }), k;
    for (k = 0; k < n; k++) { var m = []; l.forEach(function (p, i) { var q = l[(i + 1) % l.length], dx = (q[0] - p[0]) / 3, dy = (q[1] - p[1]) / 3, c = .5, s = -Math.sqrt(3) / 2; m.push(p, [p[0] + dx, p[1] + dy], [p[0] + dx + dx * c - dy * s, p[1] + dy + dx * s + dy * c], [p[0] + 2 * dx, p[1] + 2 * dy]); }); l = m; }
    return "M" + l.map(function (p) { return f5(p[0]) + " " + f5(p[1]); }).join("L") + "Z";
  }
  function socle(id, u, petit) {
    var s = "", i, a, q, d;
    switch (id) {
      case "classe": /* un rapporteur géant : graduations tous les 5°, signes qui s'envolent */
        s = halo34(u, "#5b8cff", "#7fb0ff", 12, 66);
        d = ""; var dl = "";
        for (i = 0; i < 72; i++) { a = i * Math.PI / 36; var k = i % 6 ? (i % 2 ? 78 : 74) : 66; if (i % 6) d += "M" + f5(84 * Math.cos(a)) + " " + f5(84 * Math.sin(a)) + "L" + f5(k * Math.cos(a)) + " " + f5(k * Math.sin(a)); else dl += "M" + f5(84 * Math.cos(a)) + " " + f5(84 * Math.sin(a)) + "L" + f5(k * Math.cos(a)) + " " + f5(k * Math.sin(a)); }
        s += sol7('<circle r="90" fill="#eaf2ff" fill-opacity=".93"/>' + cer7(90, "#1b2a5e", 3) + cer7(56, "#2f6fe0", 2.4) + cer7(40, "#ffd23f", 8) + tour7(P(d, null, "#1b2a5e", 1.6) + P(dl, null, "#e4553f", 3.4) + P("M-56 0H56M0 -56V56", null, "#2f6fe0", 1.8), 40));
        if (!petit) s += monte7(9, 110, function (i) { return '<text text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="' + (11 + i % 3 * 2) + '" fill="' + ["#2f6fe0", "#e4553f", "#ffb300", "#1c9a55"][i % 4] + '" stroke="#fff" stroke-width="2.4" paint-order="stroke">' + ["+", "×", "π", "÷", "=", "√", "²", "%", "−"][i] + "</text>"; });
        return s;
      case "zen": { /* une eau calme : ronds dans l'eau, yuzus qui flottent, vapeur */
        s = halo34(u, "#59d3c8", "#d9fff8", 0, 0) + "<defs>" + rg5(u + "skea", [[0, "#c9fff4"], [.55, "#5cc9c4"], [1, "#1f8f9b"]]) + "</defs>";
        s += sol7('<circle r="92" fill="url(#' + u + 'skea)"/>' + cer7(92, "#e9fffb", 3.4) + [0, 1, 2].map(function (i) { return '<circle class="av-onde" style="animation-delay:-' + f5(i * 1.5) + 's" r="' + (38 + i * 20) + '" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".8"/>'; }).join(""));
        [[-2.75, 80, 5.4], [-2.45, 86, 4], [-.52, 82, 5], [-.2, 88, 5.8], [2.9, 86, 4.6], [.35, 74, 4.4]].forEach(function (z, i) { q = bord7(z[0], z[1]); var R = z[2];
          s += '<g class="av-flotte" style="animation-delay:-' + f5(i * .7) + 's">' + E(f5(q[0]), f5(q[1] + R * .55), f5(R * 1.35), 1.5, "#0e6470", ' opacity=".35"') + C(f5(q[0]), f5(q[1] - R * .35), R, "#f7a31c") + E(f5(q[0] + R * .22), f5(q[1] - R * .12), f5(R * .72), f5(R * .7), "#d97a08", ' opacity=".4"') + E(f5(q[0] - R * .34), f5(q[1] - R * .75), f5(R * .36), f5(R * .24), "#fff3c4", ' opacity=".95"') + P("M" + f5(q[0]) + " " + f5(q[1] - R * 1.25) + "q3 -4 6 -1.6q-2.4 3 -6 1.6Z", "#3f9b45", "#1f6b2b", .7) + "</g>"; });
        if (!petit) s += "<defs>" + rg5(u + "skvp", [[0, "#fff", .6], [1, "#fff", 0]]) + "</defs>" + monte7(8, 130, function (i) { return E(0, 0, 13 + i % 3 * 4, 9 + i % 2 * 4, "url(#" + u + "skvp)"); });
        return s;
      }
      case "pixel": { /* un sol en gros pixels, des blocs qui s'envolent */
        s = halo34(u, "#ff4fa0", "#ff9ad0", 0, 0); var col = ["#ff3d7f", "#ffd23f", "#33d17a", "#2f9bff"], T = 4, x, y;
        for (y = 450; y < 478; y += T) for (x = 24; x < 216; x += T) { var nx = (x + 2 - 120) / 92, ny = (y + 2 - SOL_Y) / 13.2, e = Math.sqrt(nx * nx + ny * ny); if (e > 1) continue; var k2 = (x + y) / T;
          s += '<rect x="' + x + '" y="' + y + '" width="4.1" height="4.1" fill="' + (e > .8 ? col[Math.floor((x - 24) / 16) % 4] : (k2 % 2 ? "#2b1f57" : "#3a2a78")) + '"' + (e > .8 && Math.floor((x - 24) / 16) % 2 ? ' class="av-pulse" style="animation-delay:-' + f5(x % 7 * .2) + 's"' : "") + "/>"; }
        for (i = 0; i < 9; i++) { a = Math.PI * (1.02 + i * .12); q = bord7(a, 88); var hb = [3, 5, 2, 1, 1, 1, 2, 4, 3][i], bx = Math.round((q[0] - 4) / 4) * 4, by = Math.round(q[1] / 4) * 4 + 2; for (y = 0; y < hb; y++) s += '<rect x="' + bx + '" y="' + (by - 8 * (y + 1)) + '" width="8" height="8" fill="' + col[(i + y) % 4] + '"/><rect x="' + bx + '" y="' + (by - 8 * (y + 1)) + '" width="8" height="2" fill="#fff" opacity=".55"/><rect x="' + (bx + 6) + '" y="' + (by - 8 * (y + 1)) + '" width="2" height="8" fill="#1a1140" opacity=".35"/>'; }
        if (!petit) s += monte7(9, 130, function (i) { var z = 4 + i % 3 * 2; return '<rect x="' + (-z / 2) + '" y="' + (-z / 2) + '" width="' + z + '" height="' + z + '" fill="' + col[i % 4] + '" stroke="#fff" stroke-width=".9"/>'; });
        return s;
      }
      case "finale": { /* le rond central, la pelouse rayée, des paillettes d'or */
        s = halo34(u, "#ffe98a", "#fff3b0", 12, 96) + "<defs>" + '<clipPath id="' + u + 'skpe"><circle r="92"/></clipPath>' + "</defs>"; d = "";
        for (i = -5; i < 5; i++) d += '<rect x="' + i * 19 + '" y="-95" width="19.4" height="190" fill="' + (i % 2 ? "#3fae49" : "#2f9440") + '"/>';
        s += sol7('<g clip-path="url(#' + u + 'skpe)">' + d + P("M0 -95V95", null, "#fff", 4) + "</g>" + cer7(78, "#fff", 5) + cer7(93, "#ffd23f", 5) + '<circle r="6" fill="#fff"/>'); d = "";
        for (i = 0; i < 74; i++) { a = i * Math.PI * 2 / 74; q = bord7(a, 91); d += "M" + f5(q[0]) + " " + f5(q[1] + 1) + "l" + f5((i * 7 % 5 - 2) * .7) + " " + f5(-3.6 - i * 3 % 4); }
        s += P(d, null, "#57c95c", 1.5);
        if (!petit) s += monte7(11, 150, function (i) { return i % 3 ? '<rect x="-2" y="-3" width="4.4" height="6" rx=".8" transform="rotate(' + i * 40 + ')" fill="' + ["#ffd23f", "#fff", "#ffb300"][i % 3] + '"/>' : scint(0, 0, 6, "#fff3a8"); });
        return s;
      }
      case "neige": { /* flocon de Koch gravé dans la glace, cristaux dressés */
        s = halo34(u, "#a9e4ff", "#e6f8ff", 9, 60) + "<defs>" + rg5(u + "skgl", [[0, "#f4fcff"], [.6, "#b7e4fb"], [1, "#5fb0e6"]]) + lg5(u + "skcr", [[0, "#ffffff"], [.5, "#bfeaff"], [1, "#4a9fe0"]]) + "</defs>";
        s += sol7('<circle r="92" fill="url(#' + u + 'skgl)"/>' + cer7(92, "#fff", 4) + tour7(P(koch7(80, 3), null, "#1f6fc0", 3.4) + P(koch7(44, 2), null, "#fff", 4), 46));
        [[3.02, 88, 20, 5, -14], [3.32, 90, 33, 6.4, -9], [3.62, 88, 23, 5, -5], [3.9, 90, 13, 4, 0], [5.52, 90, 14, 4, 3], [5.8, 88, 26, 5.4, 6], [6.1, 90, 36, 6.6, 10], [6.4, 88, 19, 5, 14]].forEach(function (z) { q = bord7(z[0], z[1]); var h = z[2], w = z[3];
          s += '<g transform="translate(' + f5(q[0]) + " " + f5(q[1] + 1.5) + ") rotate(" + z[4] + ')">' + P("M" + -w + " 0L" + f5(-w * .9) + " " + f5(-h * .72) + "L0 " + -h + "L" + f5(w * .9) + " " + f5(-h * .66) + "L" + w + " 0Z", "url(#" + u + "skcr)", "#2f7fc4", .7) + P("M" + -w + " 0L" + f5(-w * .9) + " " + f5(-h * .72) + "L0 " + -h + "L" + f5(-w * .15) + " " + f5(-h * .6) + "V0Z", "#fff", null, 0, ' opacity=".6"') + P("M" + f5(w * .9) + " " + f5(-h * .66) + "L" + w + " 0H" + f5(w * .3) + "V" + f5(-h * .56) + "Z", "#2f86cc", null, 0, ' opacity=".4"') + "</g>"; });
        if (!petit) s += monte7(8, 120, function (i) { return scint(0, 0, 3 + i % 3 * 1.6, "#fff"); });
        return s;
      }
      case "scene": { /* une scène ronde, l'égaliseur tout autour, des projecteurs */
        s = halo34(u, "#ff3cac", "#8be9ff", 0, 0) + "<defs>" + lg5(u + "skeg", [[0, "#fff07a"], [.3, "#ff3cac"], [1, "#3b6bff"]]) + lg5(u + "skpj", [[0, "#7ae7ff", 0], [1, "#7ae7ff", .5]]) + lg5(u + "skpk", [[0, "#ff6ad5", 0], [1, "#ff6ad5", .5]]) + "</defs>";
        s += '<g class="av-pulse-lent">' + P("M48 462L-6 250H34L62 461Z", "url(#" + u + "skpj)") + P("M192 462L246 250H206L178 461Z", "url(#" + u + "skpk)") + "</g>";
        for (i = 0; i < 25; i++) { a = Math.PI * (.97 + i * 1.06 / 24); q = bord7(a, 90); var hh = 12 + 30 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .45 + .3)) + (i < 5 || i > 19 ? 9 : 0);
          s += '<rect class="av-barre" style="animation-duration:' + f5(.7 + i * 5 % 4 * .17) + "s;animation-delay:-" + f5(i * .23) + 's" x="' + f5(q[0] - 2.4) + '" y="' + f5(q[1] - hh) + '" width="4.8" height="' + f5(hh) + '" rx="1.2" fill="url(#' + u + 'skeg)"/>'; }
        s += sol7('<circle r="92" fill="#17123a"/>' + cer7(90, "#ff3cac", 4) + cer7(74, "#3b6bff", 2.4) + cer7(58, "#7ae7ff", 2) + tour7(cer7(82, "#fff07a", 5, ' stroke-dasharray="3 14.18"'), 9));
        if (!petit) s += monte7(7, 130, function (i) { return C(0, 0, 1.8 + i % 3 * .7, i % 2 ? "#ff8fe0" : "#8be9ff", ' stroke="#fff" stroke-width=".6"'); });
        return s;
      }
      case "conte": /* cercle magique : deux étoiles qui tournent en sens contraire */
        s = halo34(u, "#ff9be0", "#ffe9a8", 14, 104);
        d = ""; for (i = 0; i < 24; i++) { a = i * Math.PI / 12; d += "M" + f5(84 * Math.cos(a)) + " " + f5(84 * Math.sin(a)) + "L" + f5(91 * Math.cos(a)) + " " + f5(91 * Math.sin(a)); }
        s += sol7('<circle r="93" fill="#5a2a9c" fill-opacity=".62"/>' + cer7(92, "#ffe27a", 4.4) + cer7(83, "#ffe27a", 2.2) + tour7(P(d, null, "#fff6cf", 3) + P(etoile7(6, 82, 47), null, "#ffe27a", 4), 30) + tour7(P(etoile7(8, 58, 40), "#ff9be0", null, 0, ' fill-opacity=".45"') + P(etoile7(8, 58, 40), null, "#fff", 3.2), 22, true) + cer7(32, "#ffe27a", 3));
        for (i = 0; i < 7; i++) { q = bord7(Math.PI * (1 + i / 6), 91); s += scint(f5(q[0]), f5(q[1] - 6 - i % 2 * 4), 6 - i % 2 * 1.5, i % 2 ? "#fff" : "#ffe27a", ' class="av-scint" style="animation-delay:-' + f5(i * .4) + 's"'); }
        if (!petit) s += monte7(11, 170, function (i) { return i % 2 ? scint(0, 0, 4 + i % 3 * 1.4, i % 4 === 1 ? "#ffe27a" : "#fff") : C(0, 0, 1.6 + i % 3 * .5, "#ffb3ec", ' stroke="#fff" stroke-width=".5"'); });
        return s;
      case "espace": { /* le système solaire : les planètes tournent autour des pieds, et restent rondes */
        s = halo34(u, "#8f7bff", "#b9c6ff", 12, 84) + "<defs>" + rg5(u + "skvi", [[0, "#5a3fd0", .95], [.7, "#1b1450", .92], [1, "#0b0a2a", .85]]) + "</defs>"; d = "";
        for (i = 0; i < 46; i++) { a = i * 2.399; var ry = 10 + i * 1.75; d += '<circle cx="' + f5(ry * Math.cos(a)) + '" cy="' + f5(ry * Math.sin(a)) + '" r="' + (1 + i % 3 * .6) + '" fill="#fff" opacity="' + (.4 + i % 4 * .15) + '"/>'; }
        s += sol7('<circle r="94" fill="url(#' + u + 'skvi)"/>' + tour7(d, 60) + cer7(94, "#d9d2ff", 4.5) + cer7(84, "#a99bff", 2.4) + cer7(68, "#c3cdff", 2, ' stroke-dasharray="7 5"') + cer7(50, "#c3cdff", 1.8));
        [[84, .5, 11, "#e8a13c", "#a75c12", 9, 1], [84, 3.5, 9.6, "#3d8bff", "#123f9c", 9, 0], [68, 5.6, 7.4, "#ff6b4a", "#9c2412", 6.5, 0], [50, 2.6, 6, "#7fe0b0", "#1c7a55", 5, 0]].forEach(function (z, i) {
          var g = "skp" + i, R = z[2] * .62, t = z[5] * 1.6;
          var pl = "<defs>" + rg5(u + g, [[0, "#fff"], [.25, z[3]], [1, z[4]]], .34, .3, .8) + "</defs>" + (z[6] ? E(0, 0, f5(R * 1.9), f5(R * .5), "none", ' stroke="#ffe2a8" stroke-width="1.5" transform="rotate(-16)"') : "") + C(0, 0, f5(R), "url(#" + u + g + ")") + (z[6] ? '<g transform="rotate(-16)">' + P("M" + f5(-R * 1.9) + " 0A" + f5(R * 1.9) + " " + f5(R * .5) + " 0 0 0 " + f5(R * 1.9) + " 0", null, "#ffe2a8", 1.5) + "</g>" : "");
          /* au repos (vignettes, animations réduites) : l'angle de départ est dans l'attribut transform ; en mouvement, l'animation part de là */
          var ang = f5(z[1] * 57.3);
          s += sol7('<g transform="rotate(' + ang + ')"><g class="av-orb" style="animation-duration:' + f5(t) + 's"><g transform="translate(' + z[0] + ' 0)"><g class="av-orb inv" style="animation-duration:' + f5(t) + 's"><g transform="rotate(' + -ang + ') scale(1 ' + f5(1 / SOL_K * 10) / 10 + ')">' + pl + "</g></g></g></g></g>"); });
        if (!petit) s += monte7(7, 120, function (i) { return scint(0, 0, 3 + i % 3, i % 2 ? "#c9d4ff" : "#fff"); });
        return s;
      }
      case "samourai": { /* un cercle peint d'un seul coup de pinceau (ensō), rouge et or, et des braises */
        s = halo34(u, "#ff4a26", "#ffb45a", 12, 92); d = ""; var N = 60, ext = [], inn = [], dr = "";
        for (i = 0; i <= N; i++) { a = -.4 + i / N * 5.75; var ep = 13 * Math.pow(Math.sin(Math.PI * Math.min(1, .12 + i / N * .93)), .55) + 1.5 * Math.sin(i * 1.9), rr = 80 + 2.5 * Math.sin(i * .35); ext.push([(rr + ep * .6) * Math.cos(a), (rr + ep * .6) * Math.sin(a)]); inn.push([(rr - ep * .7) * Math.cos(a), (rr - ep * .7) * Math.sin(a)]); }
        d = "M" + ext.concat(inn.reverse()).map(function (p) { return f5(p[0]) + " " + f5(p[1]); }).join("L") + "Z";
        [74, 79, 84].forEach(function (R, k) { var a0 = 2.6 + k * .5, a1 = 5.2 - k * .1; dr += "M" + f5(R * Math.cos(a0)) + " " + f5(R * Math.sin(a0)) + "A" + R + " " + R + " 0 0 1 " + f5(R * Math.cos(a1)) + " " + f5(R * Math.sin(a1)); });
        s += sol7('<circle r="96" fill="#14080c" fill-opacity=".72"/>' + cer7(95, "#ffb93f", 2.4) + tour7(P(d, "#e4281c") + P(dr, null, "#ffc27a", 1.8, ' opacity=".85"'), 26) + tour7(P(etoile7(12, 56, 46), null, "#ffb93f", 2.6), 34, true) + '<circle r="38" fill="#e4281c" fill-opacity=".55"/>');
        if (!petit) s += monte7(13, 160, function (i) { return i % 4 === 3 ? P("M0 -4Q4 -1 0 4Q-4 -1 0 -4Z", "#ffb7cc", "#d9567f", .6, ' transform="rotate(' + i * 50 + ')"') : C(0, 0, 1.2 + i % 3 * .6, ["#ffd23f", "#ff7a2a", "#ff4a26"][i % 3]); });
        return s;
      }
    }
    return "";
  }

  /* zones agrandies (vignettes, loupe) */
  function zone(z, B) {
    var b = zone0(z, B);
    if (z === "tout") return b;
    var k = 0.95; return [+(120 + (b[0] - 120) * k).toFixed(1), +(468 + (b[1] - 468) * k).toFixed(1), +(b[2] * k).toFixed(1), +(b[3] * k).toFixed(1)];
  }
  function zone0(z, B) {
    switch (z) {
      case "tete": return [56, -6, 128, 128];
      case "visage": return [76, 34, 88, 88];
      case "cou": return [78, 92, 84, 84];
      case "buste": return [34, 90, 172, 172];
      case "jambes": return [36, 206, 168, 264];
      case "pieds": return [72, 382, 96, 96];
      case "poignetG": return [X(-1, B.sh + 6) - 26, 234, 52, 52];
      case "poignetD": return [X(1, B.sh + 6) - 26, 234, 52, 52];
      case "main": return [X(1, B.sh + 6.5) - 20, 248, 40, 40];
      case "portrait": return [36, 4, 168, 168];
      case "hanche": return [X(1, B.hi - 3) - 30, 246, 60, 60];
      case "mainG": return [X(-1, B.sh + 6.5) - 30, 226, 60, 82];
      default: return [0, 0, 240, 480];
    }
  }

  /* repère de la tête : on reprend le dessin du visage (autour de 100, 82), réduit et placé en (120, 74) */
  /* chapeaux qui couvrent le haut du crâne : [bord sur les côtés, bord au milieu] (repère de la tête) */
  var CHAPEAUX = { "t-bonnet": [70, 62], "t-casquette": [68, 61], "t-envers": [70, 63], "t-trucker": [68, 61], "t-bob": [63, 56], "t-noel": [62, 53], "t-beret": [58, 62], "t-cowboy": [44, 47], "t-magicien": [60, 60], "t-cagoule": [-999, -999], "t-pixel": [68, 61], "t-pecheur": [60, 54], "t-bandana": [63, 56] };
  var TETE = ' transform="translate(120 73.2) scale(.835) translate(-100 -82)"';

  function dessiner(cfg, o) {
    o = o || {};
    var u = "av" + (++UID), B = morpho(cfg.genre), G = geo(B);
    COUL = cfg.col || {};
    var peau = PEAUX[cfg.peau] || PEAUX[1], skD = teinte(peau, -0.15), lg = teinte(peau, -0.42), defs = "", s = "";
    var chev, hl, ligne;
    if (cfg.teinture === "d-arcenciel") {
      defs += '<linearGradient id="' + u + 'h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4f6a"/><stop offset=".3" stop-color="#ffb02e"/><stop offset=".55" stop-color="#3cd67a"/><stop offset=".8" stop-color="#38a8ff"/><stop offset="1" stop-color="#a05aff"/></linearGradient>';
      chev = "url(#" + u + "h)"; hl = "#ffffff"; ligne = "#4a3a6a";
    } else {
      var base = TEINTES[cfg.teinture] || (CHEVEUX[cfg.cheveux] || CHEVEUX[1]).c;
      chev = base; hl = teinte(base, 0.38); ligne = teinte(base, -0.45);
    }
    /* ombre de volume, commune à tout le corps et aux vêtements */
    defs += '<linearGradient id="' + u + 'S" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0c1026" stop-opacity=".12"/><stop offset=".12" stop-color="#fff" stop-opacity=".04"/><stop offset=".3" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".88" stop-color="#0c1026" stop-opacity=".22"/><stop offset="1" stop-color="#0c1026" stop-opacity=".16"/></linearGradient>';
    var vb = o.vb || [0, 0, 240, 480];
    var cls = (o.cls || "ava") + (cfg.teinture === "d-arcenciel" ? " ava-arc" : "");
    s += '<svg class="' + cls + '" viewBox="' + vb.join(" ") + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (o.alt || "Mon avatar") + '"><defs>' + defs + "</defs>";
    /* fonds animés par calcul (trou noir) : seulement sur le grand avatar du vestiaire et la célébration d'achat ;
       les vignettes de la boutique (qui reprennent le fond porté) restent en image fixe, pour ne pas faire ramer la grille */
    /* couche "devant" : seulement ce qui passe devant l'avatar (compagnons, effet, cadre) ; "fond" : seulement ce qui est derrière */
    if (o.couche === "devant") return s + amis(cfg.ami, u, B, true).replace('data-ami="epaule"', o.epaule ? 'transform="' + o.epaule + '"' : 'data-ami="epaule"') + effetAvant(cfg.effet, u) + cadre(cfg.cadre, u) + "</svg>";
    if (!o.sansFond && !o.pantin) s += fond(cfg.fond, u, !!o.anime || /\bvivant\b/.test(cls), !!o.petit) + effetArriere(cfg.effet, u) + (vb[1] + vb[3] > 440 ? socle(cfg.socle, u, !!o.petit) : "");
    if (o.couche === "fond") return s + "</svg>";
    FIN_M = LARGE_M = 0; SVG_M = ""; HAUT_EN_COURS = cfg.haut;
    var H = haut(cfg.haut, u, B, G), LONGUES = FIN_M > 230, SA = sacs(cfg.sac, u, B), TN = tenu(cfg.main, u, B);
    s += '<g class="av-corps"><g transform="translate(120 468) scale(.95) translate(-120 -468)">';
    var DEB0 = o.neutre ? null : debout(cfg.genre);
    if (SA.arr) s += DEB0 ? "<g" + DEB0.haut + ">" + SA.arr + "</g>" : SA.arr;
    if (H.arr) s += DEB0 ? DEB0.long(u + "ca", H.arr) : H.arr;
    /* un chapeau aplatit les cheveux : on coupe ce qui dépasse au-dessus de son bord */
    var cc = CHAPEAUX[cfg.tete], clipC = "";
    /* au-delà du bord, la limite plonge en courbe : une coupe volumineuse ressort SOUS le chapeau au lieu d'être tranchée en biais (« ailes » plates) */
    if (cc) { s += '<clipPath id="' + u + 'cc"><path d="M-80 ' + (cc[0] + 150) + "L22 " + (cc[0] + 40) + "Q40 " + cc[0] + " 60 " + cc[0] + "Q100 " + (2 * cc[1] - cc[0]) + " 140 " + cc[0] + "Q160 " + cc[0] + " 178 " + (cc[0] + 40) + "L280 " + (cc[0] + 150) + 'V600H-80Z"/></clipPath>'; clipC = ' clip-path="url(#' + u + 'cc)"'; }
    /* cagoule : les cheveux ne se voient que dans l'ouverture */
    if (cfg.tete === "t-cagoule") { s += '<clipPath id="' + u + 'cagv"><path d="M71 58H129V130H71Z"/></clipPath>'; clipC = ' clip-path="url(#' + u + 'cagv)"'; }
    var CLIPS = (s.match(/<clipPath id="[^"]*cc"?[^>]*>.*?<\/clipPath>/g) || []).concat(s.match(/<clipPath id="[^"]*cagv">.*?<\/clipPath>/g) || []).join("");
    var PT = !o.neutre && ARTIC[cfg.pose] && ARTIC[cfg.pose].tete;
    var T0 = DEB0 ? "<g" + DEB0.tete + ">" : PT ? '<g transform="rotate(' + PT + ' 120 122)">' : "<g>";
    s += T0 + '<g class="av-souffle"><g class="av-tete"><g' + TETE + '><g class="av-cheveux"' + clipC + ">" + cheveux(cfg.coiffure || cfg.coupe, chev, hl, ligne, "arriere") + "</g></g></g></g></g>";
    /* corps */
    var DEB = o.neutre ? null : debout(cfg.genre), JB = jambe(-1, G, peau, lg, u) + jambe(1, G, peau, lg, u);
    var haute = SH_HAUTES[cfg.chaussures];
    var pieds = [-1, 1].map(function (sd) { return (DEB ? "<g" + DEB.pied(sd) + ">" : "<g>") + '<g transform="translate(' + X(sd, 17.5) + ' 452) scale(' + (1.3 * sd) + ' 1.3) translate(0 -452)">' + chaussure(cfg.chaussures, u, peau) + "</g></g>"; }).join("");
    var VB = bas(cfg.bas, u, B, G, peau);
    VB += volumeBas(FORME_BAS.d, G, B, u, FORME_BAS.long && !FORME_BAS.mat, FORME_BAS.fin);
    if (FORME_BAS.long && FORME_BAS.fin > 420) JB = "";   /* jambes entièrement couvertes : inutiles */
    if (DEB && HAUTS_LONGS[cfg.haut] === 2) VB = '<clipPath id="' + u + 'rb"><rect x="0" y="330" width="240" height="150"/></clipPath><g clip-path="url(#' + u + 'rb)">' + VB + "</g>";   /* caché par la robe */
    if (!DEB) s += JB + (haute ? "" : pieds) + VB + (haute ? pieds : "");
    else if (FORME_BAS.long) s += DEB.jambes(u + "jb", JB + (haute ? "" : pieds) + VB + (haute ? pieds : ""));
    else s += DEB.jambes(u + "jb", JB + (haute ? "" : pieds)) + '<clipPath id="' + u + 'hj"><path d="' + DEB.hanches(-80, 520) + '"/></clipPath><g' + DEB.jupe(FORME_BAS.fin) + ' clip-path="url(#' + u + 'hj)">' + VB + "</g>" + (haute ? DEB.jambes(u + "jh", pieds) : "");
    var NECK = cou(peau, u);
    var BR = bras(-1, G, peau, lg) + bras(1, G, peau, lg);
    if (LONGUES) BR = '<clipPath id="' + u + 'bl"><rect x="0" y="228" width="240" height="40"/></clipPath><g clip-path="url(#' + u + 'bl)">' + BR + "</g>";
    PEAU_BRAS = BR; PEAU_C = peau;
    var BASE = '<g id="' + u + 'nus">' + BR + '</g><g id="' + u + 'reste">' + NECK + H.av + (VOL_HAUT[cfg.haut] ? "" : volumeHaut(G, B, u)) + "</g>";
    /* main gauche et objet tenu ; dans une position, l'objet garde son orientation (un gobelet reste droit) et suit la main : contre-rotation de rt autour de la prise */
    var MAIN = {
      "-1": function (rt, fer) { if (fer && !TN.devant && !TN.derriere) return poing(-1, B, peau); var q = function (t) { return !t ? "" : rt ? '<g transform="rotate(' + (+(-rt).toFixed(2)) + " " + X(-1, B.sh + 6.5) + ' 270)">' + t + "</g>" : t; };
        return q(TN.derriere) + main(-1, B, peau, lg, u) + q(TN.devant) + (TN.devant || TN.derriere ? pouce(-1, B, peau, lg) : ""); },
      "1": function (rt, fer) { return fer ? poing(1, B, peau) + '<g transform="translate(0 -4)">' + bague(cfg.bague, u, B) + "</g>" : main(1, B, peau, lg, u) + bague(cfg.bague, u, B); }
    };
    MAIN.objet = cfg.main;
    var POIGNET = { "-1": montre(cfg.montre, u, B), "1": bracelet(cfg.bracelet, u, B) };
    var COL = '<g transform="translate(0 3)">' + collier(cfg.collier, u) + "</g>";
    var A = o.neutre ? null : ARTIC[cfg.pose];
    if (DEBOUT && !o.neutre && (!A || !A[-1])) A = { 1: A ? A[1] : DEBOUT.b[1], "-1": DEBOUT.b[-1], ordre: [-1, 1] };
    if (o.pantin) return piecesDanse({ u: u, B: B, defs: defs, arr: (SA.arr || "") + (H.arr || ""), BASE: BASE, MAIN: MAIN, POIGNET: POIGNET, poing: 1, paume: function (s) { return paumeOuverte(s, peau); }, milieu: breloque(cfg.breloque, u, B) + (SA.av || "") + COL,
      nuque: "<g" + TETE + '><g class="av-cheveux"' + clipC + ">" + cheveux(cfg.coiffure || cfg.coupe, chev, hl, ligne, "arriere") + "</g></g>",
      jambes: JB + (haute ? "" : pieds) + (FORME_BAS.long ? VB : "") + (haute ? pieds : ""), jupe: FORME_BAS.long ? "" : VB,
      tete: CLIPS + "<g" + TETE + ">" + visage(cfg, peau, chev, u) + '<g class="av-cheveux"' + clipC + ">" + cheveux(cfg.coiffure || cfg.coupe, chev, hl, ligne, "avant") + "</g>" + boucles(cfg.boucles, u) + lunettes(cfg.lunettes, u) + tete(cfg.tete, u, chev) + "</g>" });
    /* le haut du corps respire (seulement sur le grand avatar animé : voir .vivant dans avatar.css) */
    s += '<g class="av-souffle">' + (DEB ? "<g" + DEB.haut + ">" : "<g>");
    if (!A) {
      s += BASE + breloque(cfg.breloque, u, B) + (SA.av || "");
      s += (TN.derriere || "") + main(-1, B, peau, lg, u) + main(1, B, peau, lg, u) + (TN.devant || "") + (TN.devant || TN.derriere ? pouce(-1, B, peau, lg) : "");
      s += POIGNET["-1"] + POIGNET["1"] + bague(cfg.bague, u, B) + COL;
    } else s += poser(A, B, u, BASE, MAIN, POIGNET, breloque(cfg.breloque, u, B) + (SA.av || "") + COL, DEB && HAUTS_LONGS[cfg.haut] ? DEB : null);
    /* tête */
    s += "</g>" + T0 + '<g class="av-tete">';
    s += "<g" + TETE + ">" + visage(cfg, peau, chev, u);
    s += '<g class="av-cheveux"' + clipC + ">" + cheveux(cfg.coiffure || cfg.coupe, chev, hl, ligne, "avant") + "</g>";
    s += boucles(cfg.boucles, u) + lunettes(cfg.lunettes, u) + tete(cfg.tete, u, chev) + "</g></g></g></g>";
    /* grand avatar : ce qui est devant lui est dans un groupe à part, caché pendant une danse (la danse le redessine par-dessus) */
    s += "</g></g>" + (/\bgeant\b/.test(cls) ? '<g class="av-dev"><g>' : DEB ? '<g transform="translate(0 -2)">' : "<g>") + amis(cfg.ami, u, B) + "</g>";
    s += /\bgeant\b/.test(cls) ? effetAvant(cfg.effet, u) + cadre(cfg.cadre, u) + "</g>" : effetAvant(cfg.effet, u) + cadre(cfg.cadre, u);
    return s + "</svg>";
  }

  /* =========================================================
     POSITIONS DE L'AVATAR
     Le bras est découpé en trois pièces articulées : bras (épaule), avant-bras (coude), main (poignet).
     Chaque pièce emporte tout ce qui est dessiné dessus : peau, manche, montre, bracelet, bague, objet tenu.
     Angles en degrés pour chaque bras s (−1 : à gauche de l'écran, 1 : à droite) : [épaule, coude, poignet],
     positifs vers le ventre, négatifs vers l'extérieur. « ordre » : le bras dessiné en dernier passe devant.
     ========================================================= */
  var POSES = [
    { id: "", t: "Naturelle", ico: "🧍" },
    { id: "hanche", t: "Main sur la hanche", ico: "💁" },
    { id: "croises", t: "Bras croisés", ico: "😎" },
    { id: "victoire", t: "Victoire !", ico: "🙌", pts: 120 }
  ];
  var ARTIC = {
    /* deux nombres : bras souple le long du corps, écart du coude puis de la main (sans rotation, donc sans raccord) */
    /* leve : de combien l'épaule monte avec le bras, par côté ; dec : décalage du bras ; poing : mains fermées (jamais celle qui tient un objet) ; objets : inclinaison d'un objet long, pour dégager le visage ;
       dessus : côté dont la main passe par-dessus l'autre bras ; tete : inclinaison de la tête en degrés */
    hanche: { 1: [-41, 94, -8], ordre: [1], dec: { 1: [-3, -2] }, poing: { 1: 1 }, tete: 2.5 },
    croises: { 1: [2, 108, 6], "-1": [2, 95, 9], ordre: [1, -1], dessus: 1, tete: -2, objets: { "m-sabre": 48 } },
    victoire: { 1: [-150, -16, -4], "-1": [-30, 194, 4], ordre: [-1, 1], leve: { 1: 19 }, dec: { "-1": [1, -3] }, poing: { 1: 1, "-1": 1 }, tete: 3 }
  };
  /* la victoire est une récompense : débloquée avec les points gagnés (jamais perdue) */
  function poseOuverte(id, pts) { var x = POSES.filter(function (q) { return q.id === id; })[0]; return !!x && (!x.pts || (pts == null ? gagnes() : pts) >= x.pts); }
  function poly(s, l) { return "M" + l.map(function (q) { return pt(s, q); }).join("L") + "Z"; }
  function rondPath(c, r) { return "M" + (c[0] - r) + " " + c[1] + "a" + r + " " + r + " 0 1 0 " + (2 * r) + " 0a" + r + " " + r + " 0 1 0 " + (-2 * r) + " 0Z"; }
  /* ---------- POSTURE (v30) : le poids sur une jambe ----------
     Le bassin glisse et penche vers la jambe d'appui, les épaules penchent dans l'autre sens, la tête se redresse, l'autre genou se plie.
     Le bas du corps est découpé en 5 morceaux (bassin, cuisses, mollets) : chacun est incliné autour de la ligne qu'il partage
     avec le précédent, donc rien ne se décolle. Tout est dessiné droit, puis incliné : les objets n'ont rien à savoir de la posture.
     hx : glissement du bassin ; g / d : décalage [genou, pied] de la jambe d'appui et de l'autre ; tb / th : pente du bassin et des épaules ;
     ph : le buste revient au-dessus des pieds ; t : inclinaison de la tête en degrés. */
  /* POSTURE : "droite" (validée), les autres sont des essais ; b = bras souples [coude, main] de chaque côté */
  var POSTURE = "droite", POSTURES = {
    droite: null,
    ancree: { f: { hx: 0, g: [-1.5, -3.5], d: [1.5, 3.5], tb: 0, th: 0, ph: 0, t: 0 }, g: { hx: 0, g: [-3, -6], d: [3, 6], tb: 0, th: 0, ph: 0, t: 0 }, b: { 1: [6, 5], "-1": [6, 5] } },
    legere: { f: { hx: -2.2, g: [-1.4, 0], d: [1.2, 3], tb: .014, th: .013, ph: .019, t: 0 }, g: { hx: -2, g: [-1.6, -1], d: [1.2, 4], tb: .012, th: .012, ph: .017, t: 0 }, b: { 1: [4, 2.5], "-1": [3.5, 1.5] } },
    v30: Object.assign({ f: { hx: -6.5, g: [-4, 2.5], d: [3.5, 7.5], tb: .045, th: .045, ph: .056, t: 3 }, g: { hx: -5.5, g: [-4, -.5], d: [3, 8.5], tb: .035, th: .04, ph: .05, t: 2.5 } }, { b: { 1: [6.5, 3.5], "-1": [5, 1.5] } })
  }, DEBOUT = POSTURES[POSTURE];
  var HAUTS_LONGS = { "h-trench": 1, "h-bal": 2, "h-hermine": 1, "h-samourai": 1 };
  /* épaulières rigides : elles suivent le bras d'un seul bloc */
  var EPAULIERES = { "h-armure": 1, "h-samourai": 1 };
  function mat(a) { return ' transform="matrix(' + a.map(function (v) { return +v.toFixed(4); }).join(" ") + ')"'; }
  function debout(genre) {
    if (!DEBOUT) return null;
    var D = DEBOUT[genre] || DEBOUT.g, HB = 264, GN = 342, PI2 = 452, YT = 236;
    /* jambe : x glisse de c + a·(y − y0), puis le bassin penche ; k rend au pied sa hauteur au sol */
    function jb(c, a, y0, xp) { var k = -D.tb * (xp - 120) / (468 - HB), C0 = c - a * y0; return mat([1, D.tb, a, 1 + k + D.tb * a, C0 + D.hx, -k * HB + D.tb * (C0 - 120)]); }
    function tr(id, x0, x1, y0, y1, m) { return { d: '<clipPath id="' + id + '"><rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '"/></clipPath>', m: m, id: id }; }
    /* sous l'ourlet du haut, le bas ne dépasse pas sur les côtés */
    function hanches(y0, y1) { var h = morpho(genre).hi; return "M" + X(-1, h - .6) + " " + y0 + "H" + X(1, h - .6) + "V254L" + X(1, h + 5) + " 261L320 " + 263 + "V" + y1 + "H-80V263L" + X(-1, h + 5) + " 261L" + X(-1, h - .6) + " 254Z"; }
    function hautM(y) { return [1, -D.th, -D.ph, 1, D.hx + D.ph * YT, D.th * 120]; }
    return {
      haut: mat(hautM()), hanches: hanches,
      /* la tête suit le cou (120, 120), penchée à son tour */
      tete: ' transform="translate(' + (D.hx + D.ph * (YT - 120)).toFixed(2) + ' 0) rotate(' + D.t + ' 120 122)"',
      /* la chaussure reste à plat au sol : on défait dedans la pente du bassin */
      pied: function (s) {
        var q = s < 0 ? D.g : D.d, xp = 120 + s * 17.5 + q[1], a2 = (q[1] - q[0]) / (PI2 - GN), k = -D.tb * (xp - 120) / (468 - HB);
        /* dans la jambe : x1 = x + c, y1 = y(1 + k) − k·HB + tb·(x1 + a2·y…) ; on cherche y tel que le résultat soit l'ancien y */
        var c = q[0] - a2 * GN, dy = 1 + k + D.tb * a2;
        return mat([1, -D.tb / dy, 0, 1 / dy, 0, (k * HB - D.tb * (c - 120)) / dy]);
      },
      jupe: function (fin) { var bas2 = (D.g[0] + D.d[0]) / 2 + ((D.g[1] + D.d[1]) - (D.g[0] + D.d[0])) / 2 * Math.max(0, fin - GN) / (PI2 - GN), a = (bas2 - D.hx) / Math.max(60, fin - 240); return mat([1, D.tb, a, 1 + D.tb * a, D.hx - a * 240, D.tb * (-a * 240 - 120)]); },
      jambes: function (id, inner) {
        var l = [{ id: id + 0, d: '<clipPath id="' + id + '0"><path d="' + hanches(-80, HB + .5) + '"/></clipPath>', m: jb(0, 0, 0, 120) }];
        [-1, 1].forEach(function (s) {
          var q = s < 0 ? D.g : D.d, xp = 120 + s * 17.5 + q[1], a1 = (q[0] - D.hx) / (GN - HB), a2 = (q[1] - q[0]) / (PI2 - GN), xa = s < 0 ? -80 : 120, xb = s < 0 ? 120 : 320;
          l.push(tr(id + (s < 0 ? "g" : "d") + 1, xa, xb, HB - .4, GN + .5, jb(0, a1, HB, xp)), tr(id + (s < 0 ? "g" : "d") + 2, xa, xb, GN - .4, 560, jb(q[0] - D.hx, a2, GN, xp)));
        });
        return "<defs>" + l.map(function (q) { return q.d; }).join("") + '<g id="' + id + '">' + inner + "</g></defs>" +
          l.map(function (q, i) { return "<g" + q.m + ' clip-path="url(#' + q.id + ')"><use href="#' + id + '"/></g>'; }).join("");
      },
      /* vêtement long (robe, manteau, cape) : sous les hanches, le bas du vêtement revient au-dessus des pieds */
      bas: function () { var h = hautM(), a = ((D.g[1] + D.d[1]) / 2 - (D.hx - D.ph * (440 - YT))) / 190; return mat([1, -D.th, h[2] + a, 1 - D.th * a, h[4] - a * 250, h[5] + D.th * a * 250]); },
      coupe: function (id, inner) { /* même découpe, à l'intérieur du buste déjà incliné */
        var a = ((D.g[1] + D.d[1]) / 2 - (D.hx - D.ph * (440 - YT))) / 190;
        return "<defs>" + tr(id + 1, -200, 440, -200, 250.5).d + tr(id + 2, -200, 440, 249.6, 700).d + "</defs>" + '<g clip-path="url(#' + id + '1)">' + inner + "</g><g" + mat([1, 0, a, 1, -a * 250, 0]) + ' clip-path="url(#' + id + '2)">' + inner + "</g>";
      },
      long: function (id, inner) {
        return "<defs>" + tr(id + 1, -200, 440, -200, 250.5).d + tr(id + 2, -200, 440, 249.6, 700).d + '<g id="' + id + '">' + inner + "</g></defs>" +
          "<g" + this.haut + ' clip-path="url(#' + id + '1)"><use href="#' + id + '"/></g><g' + this.bas() + ' clip-path="url(#' + id + '2)"><use href="#' + id + '"/></g>';
      }
    };
  }

  function poser(A, B, u, BASE, MAIN, POIGNET, milieu, DEB) {
    var J = { S: [B.sh - 5, 136], E: [B.sh - 0.5, 200], W: [B.sh + 6.2, 251] };
    /* bras nus et manches seules, une fois pour les deux côtés ; identifiants renommés : la manche figure déjà dans BASE */
    var man = SVG_M; (man.match(/id="[^"]+"/g) || []).forEach(function (q) { var k = q.slice(4, -1); man = man.split('"' + k + '"').join('"' + k + 'z"').split('#' + k + ')').join('#' + k + 'z)').split('"#' + k + '"').join('"#' + k + 'z"'); });
    var d = '<defs><g id="' + u + 'base">' + BASE + '</g><g id="' + u + 'man">' + man + "</g>", r = "", fin = "", fixe = "", dos = "", flanc = {};
    [-1, 1].forEach(function (s) {
      if (A[s] && A[s].length === 2) {
        /* bras souple : dessiné derrière le tronc, qui garde sa vraie silhouette ; il s'écarte à partir de l'épaule */
        d += '<clipPath id="' + u + "su" + s + '"><path d="' + poly(s, [[B.sh - 22, 135], [B.sh - 16 - LARGE_M, 162], [B.sh - 10 - LARGE_M, 200.6], [B.sh + 70, 200.6], [B.sh + 70, 135]]) + '"/></clipPath><clipPath id="' + u + "sf" + s + '"><path d="' + poly(s, [[B.sh - 10.2 - LARGE_M, 199.6], [B.sh - 8 - LARGE_M, 218], [B.sh - 2.6 - LARGE_M, 256], [B.sh - 2.6, 262], [B.sh + 70, 262], [B.sh + 70, 199.6]]) + '"/></clipPath>';
        flanc[s] = 1;
        /* on retire du bras ce qui appartient au torse ; dessous, la manche seule, entière */
        d += '<clipPath id="' + u + "sn" + s + '"><path d="' + poly(s, [[B.sh + 90, 100], [B.sh + 2, 136], [B.sh + 1.8, 141], [B.sh - 1.6, 151], [B.sh - 9.4, 163.6], [B.wa + 4, 218], [B.hi + 3, 262], [B.sh + 90, 262]]) + '"/></clipPath>';
      } else if (A[s]) {
        flanc[s] = 1;
        /* le bras seul (peau, manche, puis les détails sans ce qui appartient au torse), réutilisé par chaque pièce */
        var L = LARGE_M;
        d += '<clipPath id="' + u + "sn" + s + '"><path d="' + poly(s, (EPAULIERES[HAUT_EN_COURS] ? [[B.sh + 90, 60], [B.sh - 12, 60], [B.sh - 12, 158]] : [[B.sh + 90, 100], [B.sh + 3.4, 136], [B.sh + 3.1, 141], [B.sh - .2, 151]]).concat([[B.sh - 8, 163.6], [B.wa + 5.4, 218], [B.hi + 4.4, 262], [B.sh + 90, 262]])) + '"/></clipPath>' +
          '<g id="' + u + "br" + s + '"><use href="#' + u + 'nus"/><use href="#' + u + 'man"/><g clip-path="url(#' + u + "sn" + s + ')"><use href="#' + u + 'base"/></g></g>' +
          '<clipPath id="' + u + "pu" + s + '"><path d="' + poly(s, [[B.sh - 7 - L, 126], [B.sh - 15.3 - L, (A.leve || {})[s] ? 144 : 131], [B.sh - 14.4 - L, 163], [B.sh - 9 - L, 200.4], [B.sh + 70, 200.4], [B.sh + 70, 120], [B.sh - 8, 120]]) + '"/></clipPath>' +
          '<clipPath id="' + u + "pf" + s + '"><path d="' + poly(s, [[B.sh - 10.4 - L, 199.6], [B.sh - 8 - L, 220], [B.sh - 3.4 - L, 256], [B.sh - 3.4 - L, FIN_M > 238 ? 268 : 249], [B.sh + 70, FIN_M > 238 ? 268 : 249], [B.sh + 70, 199.6]]) + '"/></clipPath>';
      } else fixe += MAIN[s](0) + POIGNET[s];
    });
    /* silhouette du tronc du côté des bras souples : torse, puis tout ce qui descend sous les hanches */
    var bord = function (s) {
      if (!flanc[s]) return [[200, -200], [200, 700]];
      var l = [[200, -200], [200, 136], [B.sh + 2, 136], [B.sh + 1.6, 141], [B.sh - 2, 151], [B.sh - 10, 163.6], [(B.sh + B.wa - 8.5) / 2 + (FIN_M < 197 ? -.4 : .7), 190.5], HAUTS_LONGS[HAUT_EN_COURS] === 2 && s > 0 ? [200, 206] : [B.wa + 3.3, 218]];
      return l.concat(HAUTS_LONGS[HAUT_EN_COURS] === 2 ? (s > 0 ? [[200, 219], [200, 700]] : [[B.wa + 3.4, 222.6], [200, 222.8], [200, 700]]) : HAUTS_LONGS[HAUT_EN_COURS] ? [[B.sh - 6, 256], [200, 262], [200, 700]] : [[B.hi + 2.6, 262], [B.hi + 2.6, 290]]);
    };
    d += '<clipPath id="' + u + 'pb"><path d="M' + bord(-1).map(function (q) { return pt(-1, q); }).join("L") + "L" + rev(bord(1)).map(function (q) { return pt(1, q); }).join("L") + 'Z"/></clipPath>';
    function rot(a, c, inner) { return '<g transform="rotate(' + (+a.toFixed(2)) + " " + c[0] + " " + c[1] + ')">' + inner + "</g>"; }
    (A.ordre || [-1, 1]).forEach(function (s) {
      var a = A[s]; if (!a) return;
      if (a.length === 2) {
        var a1 = s * a[0] / 64, a2 = s * (a[1] - a[0]) / 57, M1 = mat([1, 0, a1, 1, -a1 * 136, 0]), M2 = mat([1, 0, a2, 1, s * a[0] - a2 * 200, 0]);
        var bs = function (k) { if (k === "sf" && HAUTS_LONGS[HAUT_EN_COURS] === 2) return '<g clip-path="url(#' + u + k + s + ')">' + PEAU_BRAS + "</g>"; return '<g clip-path="url(#' + u + k + s + ')">' + SVG_M + '<g clip-path="url(#' + u + "sn" + s + ')"><use href="#' + u + 'base"/></g></g>'; };
        dos += "<g" + M1 + ">" + bs("su") + "</g><g" + M2 + ">" + bs("sf") + "</g>";
        r += "<g" + M2 + ">" + MAIN[s](-Math.atan(a2) * 180 / Math.PI) + POIGNET[s] + "</g>";
        return;
      }
      /* bras articulé : le haut du bras passe DERRIÈRE le torse (l'emmanchure recouvre sa racine, comme une vraie couture) ;
         coude et poignet : une rondelle de la bonne largeur, cernée par-dessous, donc jamais de coin ni de frange */
      var S = [X(s, J.S[0]), J.S[1]], E = [X(s, J.E[0]), J.E[1]], W = [X(s, J.W[0]), J.W[1]];
      var r1 = s * a[0], r2 = s * a[1], r3 = s * a[2], nu = FIN_M < 197, rE = nu ? 6.35 : 7.95 + LARGE_M, mc = /stroke="([^"]+)"/.exec(SVG_M);
      var tE = nu || !mc ? chair(PEAU_C, .5) : mc[1], robe = HAUTS_LONGS[HAUT_EN_COURS] === 2, piece = function (k) { return '<use href="#' + u + (robe && k !== "pu" ? "nus" : "br" + s) + '" clip-path="url(#' + u + k + s + ')"/>'; };
      /* petit écart : le bras glisse de côté sous l'épaule (aucune cassure) ; grand écart : il tourne, l'épaule l'accompagne */
      var pt0 = 132, tg = Math.tan(r1 * Math.PI / 180), petit = Math.abs(r1) < 25, dc = (A.dec || {})[s] || [0, -((A.leve || {})[s] || 0)];
      var monte = function (t, haut) { return petit ? (haut ? "<g" + mat([1, 0, -tg, 1, tg * pt0, 0]) + ">" + t + "</g>" : '<g transform="translate(' + (-tg * (200 - pt0)).toFixed(2) + ' 0)">' + rot(r1, E, t) + "</g>") : '<g transform="translate(' + s * dc[0] + " " + dc[1] + ')">' + rot(r1, S, t) + "</g>"; };
      d += '<clipPath id="' + u + "pe" + s + '"><path d="' + rondPath(E, rE) + '"/></clipPath><clipPath id="' + u + "pw" + s + '"><path d="' + rondPath([W[0] - s * .6, 245], 5.95) + '"/></clipPath>';
      /* bord de la manche sous l'aisselle, que le torse cachait */
      var ourl = nu && !mc ? "" : P("M" + pt(s, [B.sh - 14.5 - LARGE_M, (A.leve || {})[s] ? 145 : 134]) + "L" + pt(s, [B.sh - 13.5 - LARGE_M, 163.6]), null, mc ? mc[1] : tE, .8);
      dos += monte(C(E[0], E[1], rE + .35, tE)) + monte(piece("pu") + ourl, 1);
      var poig = FIN_M > 238 ? "" : '<g transform="translate(' + (s * .6) + ' 6)"><use href="#' + u + "br" + s + '" clip-path="url(#' + u + "pw" + s + ')"/></g>';
      var mn = rot(r3, W, MAIN[s](r1 + r2 + r3 - ((A.objets || {})[MAIN.objet] || 0), (A.poing || {})[s]));
      r += monte(rot(r2 / 2, E, piece("pe")) + rot(r2, E, (poig ? C(W[0], W[1], 6.15, chair(PEAU_C, .5)) : "") + piece("pf") + (A.dessus === s ? "" : poig + mn) + POIGNET[s]));
      if (A.dessus === s) fin = monte(rot(r2, E, poig + mn));
    });
    /* le corps sans les bras qui bougent, puis ce qui se porte devant le buste, puis les bras */
    var tronc = '<g clip-path="url(#' + u + 'pb)"><use href="#' + u + (flanc[1] && flanc[-1] ? "reste" : "base") + '"/></g>';
    if (A.leve) {
      /* épaules levées : de chaque côté, le tissu monte d'un seul tenant (3 morceaux qui partagent leurs bords : aucun trou) */
      var tr = u + "tr", y1 = 150, y2 = 206, q = "", mo, k0 = B.sh - 5, U = [k0 - 29, k0 - 19, k0 - 9, 200], P1 = [.22, .7, 1], z;
      q = '<clipPath id="' + tr + '0"><path d="M' + X(-1, U[0] + .8) + " -200H" + X(1, U[0] + .8) + "V" + (y2 - .3) + "H440V700H-200V" + (y2 - .3) + "H" + X(-1, U[0] + .8) + 'Z"/></clipPath>';
      mo = '<use href="#' + tr + '" clip-path="url(#' + tr + '0)"/>';
      [-1, 1].forEach(function (s) {
        var ech = (A.leve[s] || 0) / (10 * P1[0] + 10 * P1[1] + 9 * P1[2]), P2 = [], H = [0], z;
        for (z = 0; z < 3; z++) { P2[z] = P1[z] * ech; H.push(H[z] + P2[z] * (U[z + 1] - U[z])); }
        for (z = 0; z < 3; z++) {
          var a = U[z], b = z < 2 ? U[z + 1] : B.sh + 8, m = P2[z], ha = H[z], hb = ha + m * (b - a), D = y2 - y1, e = .8;
          [ /* bande du haut : cisaillée ; dessous, deux triangles qui rendent la hauteur */
            [[[a, -200], [z < 2 ? b + e : 200, -200], [z < 2 ? b + e : 200, y1 + e], [a, y1 + e]], -m, 1, m * a - ha],
            [[[a, y1], [b + e, y1], [b + e, y1 + e], [a, y2 + e]], -m, 1 + ha / D, m * a - ha * y2 / D],
            [[[b + e, y1 - e], [b + e, y2], [a, y2], [a, y2 - e]], 0, 1 + hb / D, -hb * y2 / D]
          ].forEach(function (w, k) {
            var id = tr + z + k + (s < 0 ? "g" : "d"), c = w[1] * s, f = w[2];
            /* opacité .999 : le morceau est peint à part puis découpé d'un bloc, sinon un liseré de la manche transparaît au bord */
            /* y' = c·(x − 120) + f·y + w[3] */
            q += '<clipPath id="' + id + '"><path d="' + poly(s, w[0]) + '"/></clipPath>';
            mo += "<g" + mat([1, c, 0, f, 0, w[3] - c * 120]) + '><g clip-path="url(#' + id + ')"><use href="#' + tr + '" opacity=".999"/></g></g>';
          });
        }
      });
      tronc = "<defs>" + q + '<g id="' + tr + '">' + tronc + "</g></defs>" + mo;
    }
    return d + "</defs>" + dos + (DEB ? DEB.coupe(u + "tl", tronc) : tronc) + fixe + milieu + r + fin;
  }

  /* =========================================================
     DANSES (v36)
     L'avatar porté est découpé en pièces (tronc, bras, jambes, jupe, tête, cheveux, cape), dessinées une seule fois dans une image
     (l'atlas), puis pliées par la carte graphique : un maillage par pièce, qui suit un squelette (peauPantin). Aucun habit à redessiner.
     Une danse = une fonction du temps (en temps musicaux) qui rend une pose ; rien à acheter, pas de n° d'objet : débloquée par les points gagnés.
     Pose : hx hy = glissement du bassin (hy > 0 : plus bas), hr sa pente ; cs = glissement du buste, cr sa pente ; tr = pente de la tête ; j = saut ;
     bras g / d (gauche, droite de l'écran) : [épaule, coude, poignet, longueur de l'avant-bras], degrés positifs vers le ventre, comme ARTIC ;
     jambes jg / jd : [genou vers l'extérieur, pied vers l'extérieur, pied levé, pente du pied] ; ag / ad = 1 : avant-bras derrière le corps.
     o.perso.danse : gardée sur l'appareil, comme la position (pas dans le code de sauvegarde). Ne jamais changer l'ORDRE des danses.
     ========================================================= */
  function poseD(p) { var q = { hx: 0, hy: 0, hr: 0, cs: 0, cr: 0, tr: 0, j: 0, ag: 0, ad: 0, mo: 0, nb: [0, 0, 0, 0], g: [-6, 8, 0, 1], d: [-6, 8, 0, 1], jg: [2, 4, 0, 0], jd: [2, 4, 0, 0] }; for (var k in p) q[k] = p[k]; return q; }
  function miroirD(p) { p = poseD(p); return { hx: -p.hx, hy: p.hy, hr: -p.hr, cs: -p.cs, cr: -p.cr, tr: -p.tr, j: p.j, ag: p.ad, ad: p.ag, mo: p.mo, nb: [p.nb[1], p.nb[0], p.nb[3], p.nb[2]], g: p.d, d: p.g, jg: p.jd, jd: p.jg }; }
  function melD(a, b, t) { var q = {}, k; for (k in a) q[k] = a[k].length ? a[k].map(function (v, i) { return i === 3 && v === undefined ? 1 : v + ((b[k][i] === undefined ? (i === 3 ? 1 : 0) : b[k][i]) - v) * t; }) : a[k] + (b[k] - a[k]) * t; return q; }
  function douxD(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  /* poses clés [temps, pose] sur une boucle de n temps ; part = part du trajet passée à bouger (le reste : on tient la pose) ; elan = petit dépassement */
  function clesD(n, l, part, elan) {
    l = l.map(function (q) { return [q[0], poseD(q[1])]; }); part = part || 1; elan = elan || 0;
    return function (t) {
      t = ((t % n) + n) % n; var i = l.length - 1; while (i > 0 && l[i][0] > t) i--;
      var a = l[i], b = l[(i + 1) % l.length], du = (i + 1 < l.length ? b[0] : n + l[0][0]) - a[0], x = Math.max(0, ((t - a[0]) / du - (1 - part)) / part);
      var e = douxD(x) + elan * Math.sin(Math.PI * x) * Math.sin(Math.PI * x) * (x - .35);
      return melD(a[1], b[1], e);
    };
  }
  function rebondD(t, a) { return a * (.5 + .5 * Math.cos(2 * Math.PI * t)); }     /* le corps descend sur chaque temps */
  function enchaineD(l) { var n = l.reduce(function (s, q) { return s + q[0]; }, 0); return function (t) {
    t = ((t % n) + n) % n; var i = 0; while (t >= l[i][0]) { t -= l[i][0]; i++; }
    var p = l[i][1](t), f = .6; if (t < f) { var q = l[(i + l.length - 1) % l.length]; p = melD(q[1](q[0] + t), p, douxD(t / f)); }
    return p; }; }

  /* mouvement de machine : [temps de départ, pose, durée] ; vitesse constante, arrêt net, petite vibration à l'arrivée */
  function clesM(n, l) {
    l = l.map(function (q) { return [q[0], poseD(q[1]), q[2] || .3]; });
    return function (t) {
      t = ((t % n) + n) % n; var i = l.length - 1; while (i > 0 && l[i][0] > t) i--;
      var a = l[(i + l.length - 1) % l.length][1], b = l[i], x = (t - b[0]) / b[2];
      return melD(a, b[1], x < 1 ? x : 1 + .045 * Math.sin((x - 1) * b[2] * 34) * Math.exp(-(x - 1) * b[2] * 9));
    };
  }

  var DANSES = [
    { id: "rebond", t: "Le rebond", ico: "🎵", bpm: 112, n: 4, vg: 1, f: (function () {
      var a = { hx: -5, hr: -2, cs: -2, cr: 3, tr: -5, g: [-24, 146, 0, .9], d: [-30, 62, 0, .95], jg: [6, 7, 0, 0], jd: [3, 7, 0, 0] }, k = clesD(2, [[0, a], [1, miroirD(a)]], .8);
      return function (t) { var p = k(t), y = rebondD(t, 9), v = Math.sin(2 * Math.PI * t); p.hy = 1 + y; p.jg[0] += y * .5; p.jd[0] += y * .5; p.g[1] += 14 * v; p.d[1] -= 14 * v; p.tr += 2.4 * v; return p; };
    })() },
    /* une vraie sinusoïde qui voyage d'une main à l'autre : chaque segment prend la pente de la courbe */
    { id: "sinus", t: "La sinusoïde", ico: "〰️", bpm: 96, n: 4, vg: 1.35, pts: 15, f: function (t) {
      var A = 36, c = ((t % 4) + 4) % 4, sens = c < 2 ? 1 : -1, ph = (c % 2) / 2 * 380 - 190, L = 38;
      function y(x) { var z = (x * sens - ph) / L; return A * Math.exp(-z * z * .75) * Math.cos(z * 1.15); }
      function pente(a, b) { return Math.atan2(y(b) - y(a), Math.abs(b - a)) * 180 / Math.PI; }
      function br(s) { var e = pente(s * 45, s * 88), a = pente(s * 88, s * 122), m = pente(s * 122, s * 150); return [-84 - e, -(a - e), -(m - a) * .9, 1]; }
      var m = y(0) / A; return poseD({ g: br(-1), d: br(1), cs: sens * 5 * Math.sin(ph / 95), cr: sens * -3.5 * Math.cos(ph / 80) * Math.exp(-ph * ph / 9000), hx: sens * -4 * Math.sin(ph / 95), hy: 7 - 7 * m, tr: sens * 7 * Math.sin(Math.max(-1.57, Math.min(1.57, ph / 70))), jg: [5 - 4 * m, 7, 0, 0], jd: [5 - 4 * m, 7, 0, 0] });
    } },
    /* une vraie machine : un membre à la fois, vitesse constante, arrêts nets ; avant-bras qui pendouille ; panne de batterie ; redémarrage */
    { id: "robot", t: "Le robot", ico: "🤖", bpm: 108, n: 16, vg: 4.9, pts: 30, f: (function () {
      var U = [-86, -90, 0, 1], O = [-86, -2, 0, 1], D9 = [-86, 84, 0, 1], Z = [-5, 6, 0, 1], C1 = [-10, 72, 0, .8], C2 = [-10, 122, 0, .8], JD = [0, 5, 0, 0];
      function q(g, d, o) { var r = { g: g, d: d, jg: JD, jd: JD, hy: 2 }; for (var a in o) r[a] = o[a]; return r; }
      var T1 = { tr: 9, cr: 0 }, T2 = { tr: -9, cr: 0 }, G9 = { cs: -7, hx: 4, cr: -4, tr: 5, jd: [5, 5, 0, 0] }, G8 = { cs: 7, hx: -4, cr: 4, tr: -5, jg: [5, 5, 0, 0] };
      var k = clesM(16, [
        [0, q(D9, Z)], [.5, q(D9, Z, T1)], [1, q(D9, D9, T1)], [1.5, q(D9, D9, T2)],            /* un bras, la tête, l'autre bras, la tête */
        [2, q(O, D9, T2)], [2.5, q(U, D9, T2)], [3.5, q(O, O)], [4, q(D9, U, T1)],              /* les avant-bras tournent par crans */
        [5, q(O, O)], [5.5, q(U, D9, T2)],
        [6, q(C1, C2, G9)], [6.5, q(C2, C1, G9)], [7, q(C1, C2, G8)], [7.5, q(C2, C1, G8)], [8, q(C1, C2, G9)], [8.5, q(C2, C1, G8)],   /* la chaîne de montage */
        [9, q(D9, D9)],                                                                          /* 9 à 12 : avant-bras qui pendouillent */
        [12, q([-52, 46, 0, 1], [-86, 84, 0, 1], { cr: -3, tr: -6, hy: 5 }), .2], [12.5, q([-22, 18, 0, 1], [-50, 46, 0, 1], { cr: 3, tr: 6, hy: 10, jg: [7, 5, 0, 0], jd: [7, 5, 0, 0] }), .2],
        [13, q([4, 6, 0, 1], [2, 6, 0, 1], { cr: 6, cs: 3, tr: 17, hy: 17, jg: [10, 5, 0, 0], jd: [10, 5, 0, 0] }), .35],                 /* plus de batterie */
        [14.5, q([4, 6, 0, 1], [2, 6, 0, 1], { cr: 3, tr: 0, hy: 11, jg: [7, 5, 0, 0], jd: [7, 5, 0, 0] }), .15], [15, q(Z, Z, { hy: 2 }), .2], [15.5, q(Z, Z, { hy: 2, tr: -9 }), .2]]);
      return function (t) {
        var p = k(t), c = ((t % 16) + 16) % 16, w, a;
        if (c > 9.3 && c < 12) { w = c - 9.3; a = 46 * Math.exp(-w * .85) * Math.sin(w * 5.2) * Math.min(1, w * 4) * Math.min(1, (12 - c) * 4); p.g[1] += a; p.d[1] += a * .9; p.tr += a * .12; }
        if (c > 13.35 && c < 14.5) { w = c - 13.35; a = 13 * Math.exp(-w * 1.6) * Math.sin(w * 6); p.g[0] += a; p.d[0] -= a; }     /* bras ballants */
        if (c > 14 && c < 14.5) { p.tr += 2.5 * Math.sin(c * 90); p.cr += 1.2 * Math.sin(c * 77); }                                 /* il grésille */
        return p;
      };
    })() },
    { id: "pendule", t: "Le pendule", ico: "🕰️", bpm: 118, n: 8, vg: .02, pts: 40, f: (function () {
      /* les bras balancent d'un côté, le bassin de l'autre ; un bras devant, un bras derrière */
      return function (t) {
        var c = ((t % 8) + 8) % 8, vit = c < 4 ? 1 : 2, x = Math.cos(Math.PI * c * vit), s = x < 0 ? -1 : 1, b = s * Math.pow(Math.abs(x), .85), tr = Math.floor(c * vit + .5) % 4, dev = tr < 2;
        return poseD({ hx: -13 * b, hr: 4 * b, cs: 9 * b, cr: -2.5 * b, tr: 5 * b, hy: 3 + 4 * Math.abs(x), g: [b > 0 ? 34 * b : 42 * b, 6, 0, 1], d: [b > 0 ? -42 * b : -34 * b, 6, 0, 1], ag: b > 0 && !dev ? 1 : 0, ad: b < 0 && dev ? 1 : 0, jg: [2 + 5 * Math.max(0, -b) + 2, 8, 0, 0], jd: [2 + 5 * Math.max(0, b) + 2, 8, 0, 0] });
      };
    })() },
    { id: "diagonale", t: "La diagonale", ico: "🕺", bpm: 116, n: 16, vg: 0, pts: 55, f: (function () {
      var H = { hx: -9, hr: -4, cs: 6, cr: 7, tr: 9, hy: 3, g: [-42, 100, 14, .92], d: [-139, -4, 0, 1], jg: [2, 8, 0, 0], jd: [9, 15, 0, 6] }, Bz = { hx: 9, hr: 4, cs: -5, cr: -6, tr: -8, hy: 8, g: [-42, 100, 14, .92], d: [30, 40, 0, .95], jg: [9, 8, 0, 0], jd: [3, 15, 0, 0] };
      var R1 = { hy: 10, cr: -3, hx: -6, g: [-32, 118, 0, .85], d: [-32, 118, 0, .85], jg: [9, 6, 0, 0], jd: [5, 6, 0, 0] }, l = [], i;
      for (i = 0; i < 3; i++) l.push([2 * i, H], [2 * i + 1, Bz]); l.push([6, R1], [7, miroirD(R1)]);
      for (i = 0; i < 8; i++) l.push([8 + i, miroirD(l[i][1])]);
      return clesD(16, l, .8, .5);
    })() },
    /* le geste « six seven » : coudes au corps, avant-bras vers nous, paumes vers le ciel ; les mains montent et descendent à tour de rôle */
    { id: "sixseven", t: "Le six seven", ico: "🤷", bpm: 126, n: 16, vg: 1, pts: 67, f: (function () {
      /* h = hauteur de la main, de -1 (en bas) à 1 (en haut) ; l'avant-bras pointe vers nous, donc très raccourci à l'image */
      function bras9(h) { var a = -9 - 3 * h, v = 8 - 43 * h, r = -9, o = Math.atan2(-r, v) * 180 / Math.PI; return [a, -o - a, 0, Math.max(.12, (Math.sqrt(v * v + r * r) - 9) / 46)]; }
      function phase(c) { return c < 8 ? c : c < 12 ? 8 + (c - 8) * 2 : c + 4; }   /* au milieu, deux fois plus vite */
      function haut9(c) { var x = Math.cos(Math.PI * phase(c)); return (x < 0 ? -1 : 1) * Math.pow(Math.abs(x), .8); }
      return function (t) {
        var c = ((t % 16) + 16) % 16, h = haut9(c), d = (haut9(c + .02) - haut9(c - .02)) / .04, y = Math.abs(h);
        return poseD({ mo: 1, nb: [douxD((h + .25) / .8), douxD((.25 - h) / .8), Math.max(0, Math.min(9, -d * 2.2)), Math.max(0, Math.min(9, d * 2.2))], g: bras9(h), d: bras9(-h), cr: 4.5 * h, cs: 3 * h, hx: -5 * h, hr: -1.5 * h, tr: 6 * h, hy: 3 + 5 * (1 - y), jg: [4 + 3 * h, 5, 0, 0], jd: [4 - 3 * h, 5, 0, 0] });
      };
    })() },
    { id: "compas", t: "Le compas", ico: "👟", bpm: 126, n: 8, vg: 1, pts: 80, f: (function () {
      /* jeu de jambes : pointes vers l'intérieur, vers l'extérieur, puis coup de pied */
      var I = { hy: 11, jg: [-7, 5, 0, 16], jd: [-7, 5, 0, 16], g: [-52, 30, -10, 1], d: [-52, 30, -10, 1], tr: 0 }, O = { hy: 5, jg: [15, 9, 0, -14], jd: [15, 9, 0, -14], g: [-18, 112, 0, .85], d: [-18, 112, 0, .85] };
      var K = { hx: 9, hr: 5, cs: 2, cr: 5, tr: -4, hy: 2, jg: [3, 38, 20, -22], jd: [6, 2, 0, 0], g: [-22, 60, 0, .95], d: [-70, 40, 0, 1] }, G1 = { hx: 3, hy: 8, jg: [14, -2, 26, 10], jd: [7, 4, 0, 0], g: [-40, 96, 0, .9], d: [-28, 60, 0, 1] };
      var k = clesD(8, [[0, I], [.5, O], [1, I], [1.5, O], [2, G1], [3, K], [4, I], [4.5, O], [5, I], [5.5, O], [6, miroirD(G1)], [7, miroirD(K)]], .85);
      return k;
    })() },
    { id: "artifice", t: "Le feu d'artifice", ico: "🎆", bpm: 120, n: 16, vg: 2.35, pts: 100, f: (function () {
      var bas = { hy: 26, cr: 0, tr: 0, g: [-22, 142, 0, .85], d: [-22, 142, 0, .85], jg: [17, 7, 0, 0], jd: [17, 7, 0, 0] }, haut = { hy: -2, j: 0, g: [-150, -8, 0, 1], d: [-150, -8, 0, 1], jg: [2, 8, 0, 0], jd: [2, 8, 0, 0] };
      function saut(t) { /* on s'accroupit, on s'envole en étoile, on retombe */
        var p, B1 = poseD(bas), E1 = poseD({ g: [-128, -4, -8, 1], d: [-128, -4, -8, 1], jg: [4, 30, 0, -16], jd: [4, 30, 0, -16] }), D0 = poseD({ hy: 4, g: [-30, 60, 0, 1], d: [-30, 60, 0, 1] });
        if (t < 1.5) return melD(D0, B1, douxD(t / 1.3)); if (t < 1.85) return melD(B1, poseD(haut), douxD((t - 1.5) / .35));
        var R0 = poseD({ hy: 8, g: [-84, 14, 0, 1], d: [-84, 14, 0, 1], jg: [6, 10, 0, 0], jd: [6, 10, 0, 0] }), R2 = poseD({ hy: 20, g: [-60, 30, 0, 1], d: [-60, 30, 0, 1], jg: [14, 8, 0, 0], jd: [14, 8, 0, 0] });
        if (t < 3.15) { var x = (t - 1.85) / 1.3; p = melD(melD(poseD(haut), E1, douxD(x * 2.6)), R0, douxD((x - .6) / .4)); p.j = 62 * 4 * x * (1 - x); return p; }
        return t < 3.4 ? melD(R0, R2, Math.sin((t - 3.15) / .25 * Math.PI / 2)) : melD(R2, D0, douxD((t - 3.4) / .6));
      }
      var M = { hx: -8, hr: -3, cs: 5, cr: 6, tr: 7, hy: 7, g: [-32, 122, 0, .88], d: [-146, -14, 0, 1], jg: [8, 8, 0, 0], jd: [4, 14, 0, 0] }, moulin = clesD(4, [[0, M], [.5, { hy: 12, g: [-80, 60, 0, 1], d: [-80, 60, 0, 1], jg: [8, 8, 0, 0], jd: [8, 8, 0, 0] }], [1, miroirD(M)], [2, M], [2.5, { hy: 12, g: [-80, 60, 0, 1], d: [-80, 60, 0, 1], jg: [8, 8, 0, 0], jd: [8, 8, 0, 0] }], [3, miroirD(M)]], .8, .4);
      var F1 = { hx: 6, hr: 3, cs: -4, cr: -7, tr: -9, hy: 13, g: [-150, -10, 0, 1], d: [-46, 104, 12, .9], jg: [4, 24, 0, -6], jd: [15, 7, 0, 0] }, pose = clesD(4, [[0, F1], [2.6, F1], [3.4, { hy: 6 }]], 1);
      return enchaineD([[4, saut], [4, function (t) { return DANSES[1].f(t + 0); }], [4, moulin], [4, function (t) { var p = pose(t); p.hy += t < 2.6 ? 2.4 * Math.sin(t * 12) * Math.exp(-t * 2.2) : 0; return p; }]]);
    })() }
  ];

  function danseDe(id) { return DANSES.filter(function (q) { return q.id === id; })[0] || DANSES[0]; }
  function danseOuverte(id, pts) { var x = danseDe(id); return x.id === id && (!x.pts || (pts == null ? gagnes() : pts) >= x.pts); }

  /* ---------- l'atlas : [x, y, largeur, hauteur] dans le repère de l'avatar, puis place dans l'image ---------- */
  var PIECES = { tronc: [20, 84, 200, 376, 0, 0], arr: [10, -20, 220, 492, 202, 0], jupe: [26, 205, 188, 252, 424, 0], jambes: [58, 205, 124, 268, 614, 0], nuque: [50, -10, 140, 262, 424, 270], tete: [40, -34, 160, 236, 0, 380], tete2: [40, -34, 160, 236, 202, 494], brasg: [0, 100, 60, 194, 566, 270], brasd: [0, 100, 60, 194, 628, 270], brasgo: [0, 100, 60, 194, 566, 466], brasdo: [0, 100, 60, 194, 628, 466], paumeg: [-24, -16, 48, 42, 690, 272], paumed: [-24, -16, 48, 42, 690, 318] };
  var AT_L = 740, AT_H = 732;
  function piecesDanse(q) {
    var B = q.B, u = q.u, L = LARGE_M, d, s, P9 = { nuque: q.nuque, arr: q.arr, jambes: q.jambes, jupe: q.jupe, tete: q.tete, tete2: q.tete.replace(/class="av-paupiere" opacity="0"/g, "") };
    var man = SVG_M; (man.match(/id="[^"]+"/g) || []).forEach(function (m) { var k = m.slice(4, -1); man = man.split('"' + k + '"').join('"' + k + 'z"').split("#" + k + ")").join("#" + k + "z)").split('"#' + k + '"').join('"#' + k + 'z"'); });
    d = '<g id="' + u + 'base">' + q.BASE + '</g><g id="' + u + 'man">' + man + "</g>";
    var robe = HAUTS_LONGS[HAUT_EN_COURS] === 2, bord = [[200, -200], [200, 136], [B.sh + 2, 136], [B.sh + 1.6, 141], [B.sh - 2, 151], [B.sh - 10, 163.6], [(B.sh + B.wa - 8.5) / 2 + (FIN_M < 197 ? -.4 : .7), 190.5], [B.wa + 3.3, 218]]
      .concat(robe ? [[B.wa + 3.4, 222.6], [200, 222.8], [200, 700]] : HAUTS_LONGS[HAUT_EN_COURS] ? [[B.sh - 6, 256], [200, 262], [200, 700]] : [[B.hi + 2.6, 262], [B.hi + 2.6, 290]]);
    d += '<clipPath id="' + u + 'pb"><path d="M' + bord.map(function (z) { return pt(-1, z); }).join("L") + "L" + rev(bord).map(function (z) { return pt(1, z); }).join("L") + 'Z"/></clipPath>';
    P9.tronc = '<g clip-path="url(#' + u + 'pb)"><use href="#' + u + 'reste"/></g>' + q.milieu;
    [-1, 1].forEach(function (s) {
      d += '<clipPath id="' + u + "sn" + s + '"><path d="' + poly(s, (EPAULIERES[HAUT_EN_COURS] ? [[B.sh + 90, 60], [B.sh - 12, 60], [B.sh - 12, 158]] : [[B.sh + 90, 100], [B.sh + 3.4, 136], [B.sh + 3.1, 141], [B.sh - .2, 151]]).concat([[B.sh - 8, 163.6], [B.wa + 5.4, 218], [B.hi + 4.4, 262], [B.sh + 90, 262]])) + '"/></clipPath>' +
        '<clipPath id="' + u + "bz" + s + '"><path d="' + poly(s, [[B.sh - 8, 120], [B.sh - 7 - L, 126], [B.sh - 15.3 - L, 131], [B.sh - 14.4 - L, 163], [B.sh - 10.2 - L, 200], [B.sh - 8 - L, 220], [B.sh - 3.4 - L, 256], [B.sh - 3.4 - L, 268], [B.sh + 70, 268], [B.sh + 70, 100], [B.sh - 8, 100]]) + '"/></clipPath>' +
        '<clipPath id="' + u + "bh" + s + '"><rect x="-40" y="60" width="320" height="140.4"/></clipPath><clipPath id="' + u + "bb" + s + '"><rect x="-40" y="200" width="320" height="140"/></clipPath>';
      var nu = '<use href="#' + u + 'nus"/>', tout = nu + '<use href="#' + u + 'man"/><g clip-path="url(#' + u + "sn" + s + ')"><use href="#' + u + 'base"/></g>';
      var bz9 = '<g clip-path="url(#' + u + "bz" + s + ')">' + (robe ? '<g clip-path="url(#' + u + "bh" + s + ')">' + tout + '</g><g clip-path="url(#' + u + "bb" + s + ')">' + nu + "</g>" : tout) + "</g>";
      P9[s < 0 ? "brasg" : "brasd"] = bz9 + q.MAIN[s](0, q.poing) + q.POIGNET[s]; P9[s < 0 ? "brasgo" : "brasdo"] = bz9 + q.POIGNET[s]; P9[s < 0 ? "paumeg" : "paumed"] = q.paume(s);
    });
    var h = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + AT_L + " " + AT_H + '"><defs>' + q.defs + d + "</defs>", k;
    for (k in PIECES) { var z = PIECES[k], x0 = /^brasg/.test(k) ? X(-1, B.sh + 30) : /^brasd/.test(k) ? X(1, B.sh - 30) : z[0];
      h += '<svg x="' + z[4] + '" y="' + z[5] + '" width="' + z[2] + '" height="' + z[3] + '" viewBox="' + [x0, z[1], z[2], z[3]].join(" ") + '" overflow="hidden">' + (P9[k] || "") + "</svg>"; }
    return { svg: h + "</svg>", B: B, jupe: !!q.jupe, robe: robe, vide: !q.arr };
  }

  /* ---------- dessin SVG → image (canvas) ---------- */
  function versImage(svg, l, h) {
    return new Promise(function (ok, non) {
      /* le dessin est du HTML souple : relu puis réécrit en XML strict, sinon l'image est refusée */
      var bac = document.createElement("div"); bac.innerHTML = svg; var e = bac.firstElementChild; e.setAttribute("width", l); e.setAttribute("height", h);
      /* adresse « data: » et non « blob: » : l'application Claude et certains sites interdisent les images blob: (danses muettes, v36 du 23/12) */
      var x9 = new XMLSerializer().serializeToString(e), a = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(x9), im = new Image(), sec = 0;
      function range9() { if (sec) URL.revokeObjectURL(a); }
      im.onerror = function () { if (sec) { range9(); non(new Error("image")); return; } sec = 1; a = URL.createObjectURL(new Blob([x9], { type: "image/svg+xml" })); im.src = a; };
      im.onload = function () {
        function trace9() { var v = document.createElement("canvas"); v.width = l; v.height = h; v.getContext("2d").drawImage(im, 0, 0, l, h); return v; }
        /* Safari (iPhone) : les textures contenues dans le dessin (jean, cuir, décor) ne sont prêtes qu'après un premier passage */
        if (/<image/.test(svg)) { try { trace9(); } catch (z) {} setTimeout(function () { var v = trace9(); range9(); ok(v); }, /AppleWebKit/.test(navigator.userAgent) && !/Chrome\//.test(navigator.userAgent) ? 260 : 0); }
        else { var v = trace9(); range9(); ok(v); }
      };
      im.src = a;
    });
  }

  /* ---------- maillages ---------- */
  function mailles(at) {
    var B = at.B, V9 = [], UV = [], M = {}, k;
    function piece(nom, x0, x1, nx, py, y0, y1, os, s) {
      var z = PIECES[nom], ox = /^brasg/.test(nom) ? X(-1, B.sh + 30) : /^brasd/.test(nom) ? X(1, B.sh - 30) : z[0], ny = Math.max(1, Math.ceil((y1 - y0) / py)), n0 = V9.length, I = [], i, j;
      for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) { var x = x0 + (x1 - x0) * i / nx, y = y0 + (y1 - y0) * j / ny; V9.push([x, y, os, s]); UV.push((x - ox + z[4]) / AT_L, (y - z[1] + z[5]) / AT_H); }
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var a = n0 + j * (nx + 1) + i, b = a + nx + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
      return I;
    }
    function tout(nom, nx, py, os) { var z = PIECES[nom]; return piece(nom, z[0], z[0] + z[2], nx, py, z[1], z[1] + z[3], os, 0); }
    M.arr = tout("arr", 8, 14, "arr"); M.nuque = tout("nuque", 4, 12, "tete");
    [-1, 1].forEach(function (s) {
      var n = s < 0 ? "brasg" : "brasd", x = X(s, B.sh) - 30, g = s < 0 ? "g" : "d";
      M["h" + g] = piece(n, x, x + 60, 4, 4, 100, 200, "bras", s); M["b" + g] = piece(n, x, x + 60, 4, 3, 200, 292, "bras", s); M["o" + g] = piece(n + "o", x, x + 60, 4, 3, 200, 292, "bras", s); M["p" + g] = piece(s < 0 ? "paumeg" : "paumed", -24, 24, 1, 42, -16, 26, "paume", s);
      M["j" + g] = s < 0 ? piece("jambes", 58, 120, 3, 6, 205, 473, "jambe", -1) : piece("jambes", 120, 182, 3, 6, 205, 473, "jambe", 1);
    });
    if (at.jupe) M.jupe = tout("jupe", 12, 10, "tronc");
    M.tronc = tout("tronc", 16, 8, "tronc"); M.tete = tout("tete", 4, 12, "tete"); M.tete2 = tout("tete2", 4, 12, "tete");
    var ordre = {}, I = []; for (k in M) { ordre[k] = [I.length, M[k].length]; I = I.concat(M[k]); }
    if (at.vide) V9.forEach(function (v) { if (v[2] === "arr") v[4] = 1; });   /* pas de cape ni de sac à dos */
    return { V: V9, UV: new Float32Array(UV), I: new Uint16Array(I), o: ordre, XY: new Float32Array(V9.length * 2) };
  }

  /* ---------- squelette → place de chaque point ---------- */
  function ptRot(p, c, a, n) { var co = Math.cos(a), si = Math.sin(a), x = p[0] - c[0], y = p[1] - c[1]; return [n[0] + co * x - si * y, n[1] + si * x + co * y]; }
  function peauPantin(m, B, p, ret) {
    var R = Math.PI / 180, hc = [120, 258], Hn = [120 + p.hx, 258 + p.hy], hr = p.hr * R, cr = p.cr * R, tr = p.tr * R, tc = [120, 222];
    function bassin(q) { return ptRot(q, hc, hr, Hn); }
    var Cn = bassin(tc); Cn = [Cn[0] + p.cs, Cn[1]];
    function buste(q) { return ptRot(q, tc, cr, Cn); }
    /* jambes : bassin → genou → pied, genou arrondi */
    var J = {}; [-1, 1].forEach(function (s) {
      var q = s < 0 ? p.jg : p.jd, h0 = [X(s, 17), 262], a = bassin(h0), f = [X(s, 17.5) + s * q[1], 452 - q[2]], t = .42, k = [a[0] + (f[0] - a[0]) * t + s * q[0] * (q[0] > 0 ? .45 : 1), a[1] + (f[1] - a[1]) * t];
      J[s] = function (y) { /* centre et pente de la jambe à la hauteur y du dessin droit */
        var v = (y - 262) / 190, e = .09, P0, d;
        function l1(w) { return [a[0] + (k[0] - a[0]) * w / t, a[1] + (k[1] - a[1]) * w / t]; } function l2(w) { w = (w - t) / (1 - t); return [k[0] + (f[0] - k[0]) * w, k[1] + (f[1] - k[1]) * w]; }
        if (v <= t - e) { P0 = l1(v); d = [k[0] - a[0], k[1] - a[1]]; } else if (v >= t + e) { P0 = l2(v); d = [f[0] - k[0], f[1] - k[1]]; }
        else { var w = (v - t + e) / (2 * e), A9 = l1(t - e), C9 = l2(t + e); P0 = [0, 1].map(function (i) { return (1 - w) * (1 - w) * A9[i] + 2 * w * (1 - w) * k[i] + w * w * C9[i]; }); d = [0, 1].map(function (i) { return (1 - w) * (k[i] - A9[i]) + w * (C9[i] - k[i]); }); }
        var n = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1; return { c: P0, nx: d[1] / n, ny: -d[0] / n, f: f, r: s * q[3] * R };
      };
    });
    /* bras : on déroule l'axe du bras en tournant peu à peu à l'épaule, au coude et au poignet */
    var Br = {}, LV = {}, Mn = {}; [-1, 1].forEach(function (s) {
      var a = s < 0 ? p.g : p.d, lv = LV[s] = 19 * douxD((-a[0] - 55) / 95), S0 = [X(s, B.sh - 5), 136], S = buste(S0), k = a[3] == null ? 1 : a[3], ku = 1, l, y, c, m9 = Math.max(0, Math.min(1, (a[0] + 50) / 50)), essai9, bout;
      function axe(y) { return y < 200 ? X(s, B.sh - 5 + 4.5 * (y - 136) / 64) : X(s, B.sh - .5 + 6.7 * Math.min(1.15, (y - 200) / 51)); }
      function ang(y) { return cr + s * R * (a[0] * (1 - m9 + m9 * douxD((y - 130) / 34)) + a[1] * douxD((y - 188) / 24) + a[2] * douxD((y - 245) / 12)); }
      /* bras tendu sur le côté : il vient un peu vers nous (plus court à l'image), pour que la main reste dans le cadre */
      for (essai9 = 0; essai9 < 4; essai9++) {
        l = []; c = [S[0], S[1] - lv * .92];
        for (y = 136; y <= 294; y++) { l[y] = [c[0], c[1], ang(y)]; var an = ang(y + .5), dx = axe(y + 1) - axe(y), dy = y > 204 && y < 250 ? k * ku : y > 148 && y < 251 ? ku : 1, co = Math.cos(an), si = Math.sin(an); c = [c[0] + co * dx - si * dy, c[1] + si * dx + co * dy]; }
        bout = Math.abs(l[280][0] - 120) * RECUL; if (bout < 112) break; ku = Math.max(.35, ku - (bout - 111) / 95);
      }
      Mn[s] = [120 + (l[251][0] - 120) * RECUL, 466 + (l[251][1] - 466 - p.j) * RECUL]; Mn["r" + s] = l[251];
      Br[s] = function (x, y) {
        if (y < 136) return ptRot([x, y], S0, ang(100), [l[136][0], l[136][1]]);
        var i = Math.min(293, Math.floor(y)), f = y - i, q = l[i], z = l[i + 1], w = x - axe(y), an = q[2] + (z[2] - q[2]) * f; return [q[0] + (z[0] - q[0]) * f + Math.cos(an) * w, q[1] + (z[1] - q[1]) * f + Math.sin(an) * w];
      };
    });
    var cou9 = buste([120, 122]), V9 = m.V, O = m.XY, i, v, q, w, e, x, y;
    /* sous les hanches (jupe, robe, manteau, cape) : entre les deux jambes, avec un peu de retard */
    function pan(x, y, mou) {
      var h = bassin([x, y]), a = J[-1](Math.min(y, 440)), b = J[1](Math.min(y, 440)), t = douxD((x - 96) / 48), da = a.c[0] - X(-1, 17.2), db = b.c[0] - X(1, 17.2), pr = douxD((y - 256) / 60), bas9 = (y - 250) / 190;
      /* le bas du vêtement suit surtout les jambes ; il ne touche jamais le sol */
      var dx = da * (1 - t) + db * t; return [h[0] * (1 - pr) + (x + dx * .92) * pr - ret.x * bas9 * 16 * mou, h[1] + (y > 330 ? -Math.max(0, p.hy) * douxD((y - 330) / 110) * .8 : 0) - Math.abs(ret.x) * bas9 * 3 * mou - ret.y * bas9 * 10 * mou];
    }
    for (i = 0; i < V9.length; i++) {
      v = V9[i]; if (v[4]) continue; x = v[0]; y = v[1];
      if (v[2] === "paume") { q = Mn["r" + v[3]]; w = 1.24; q = [q[0] + x * w, q[1] + y * w]; }
      else if (v[2] === "bras") q = Br[v[3]](x, y);
      else if (v[2] === "jambe") {
        var s = v[3], b = bassin([x, y]); w = douxD((y - 250) / 34);
        if (w) { var g = J[s](y), dd = x - X(s, 17.2), n = [g.c[0] + g.nx * dd, g.c[1] + g.ny * dd]; if (y > 430) { var ft = ptRot([x, y], [X(s, 17.5), 452], g.r, g.f), z = douxD((y - 430) / 16); n = [n[0] + (ft[0] - n[0]) * z, n[1] + (ft[1] - n[1]) * z]; } q = [b[0] + (n[0] - b[0]) * w, b[1] + (n[1] - b[1]) * w]; } else q = b;
      } else if (v[2] === "tete") {
        q = ptRot([x, y], [120, 122], tr, cou9);
        if (y > 112) { w = (y - 112) / 90; q[0] -= (ret.x * 13 + (p.tr - p.cr * .6) * .35) * w * Math.min(1.3, w + .3); q[1] -= ret.y * 9 * w; }   /* cheveux longs : ils suivent avec du retard */
      } else {
        w = douxD((250 - y) / 74);
        if (y >= 250) q = pan(x, y, v[2] === "arr" ? 1.7 : 1);
        else { var c0 = bassin([x, y]), c1 = buste([x, y]); q = [c0[0] + (c1[0] - c0[0]) * w, c0[1] + (c1[1] - c0[1]) * w]; }
        if (y < 206) { e = Math.abs(x - 120); q[1] -= LV[x < 120 ? -1 : 1] * douxD((e - B.sh + 32) / 30) * douxD((206 - y) / 56); }
      }
      /* sol en y = 468 ; j = saut ; l'avatar recule un peu pour avoir la place de danser */
      O[2 * i] = 120 + (q[0] - 120) * RECUL; O[2 * i + 1] = 466 + (q[1] - 466 - p.j) * RECUL;
    }
    return { mains: Mn, epaule: [120 + (buste([X(1, B.sh - 1), 128])[0] - 120) * RECUL, 466 + (buste([X(1, B.sh - 1), 128])[1] - LV[1] * .6 - 466 - p.j) * RECUL] };
  }
  var RECUL = .8;

  /* ---------- carte graphique : un seul canvas caché, recopié où il faut ---------- */
  var GLD = null;
  function glD() {
    if (GLD) return GLD.perdu ? null : GLD;
    var c = document.createElement("canvas"), op = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false }, g = c.getContext("webgl2", op) || c.getContext("webgl", op);
    if (!g) { GLD = { perdu: 1 }; return null; }
    function sh(t, s) { var q = g.createShader(t); g.shaderSource(q, s); g.compileShader(q); return q; }
    var p = g.createProgram();
    g.attachShader(p, sh(g.VERTEX_SHADER, "attribute vec2 p,t;varying vec2 v;void main(){v=t;gl_Position=vec4(p.x/120.-1.,1.-p.y/240.,0.,1.);}"));
    g.attachShader(p, sh(g.FRAGMENT_SHADER, "precision mediump float;varying vec2 v;uniform sampler2D s;void main(){gl_FragColor=texture2D(s,v);}"));
    g.bindAttribLocation(p, 0, "p"); g.bindAttribLocation(p, 1, "t"); g.linkProgram(p); g.useProgram(p);
    GLD = { c: c, g: g, xy: g.createBuffer(), uv: g.createBuffer(), ix: g.createBuffer(), at: null, v2: !!window.WebGL2RenderingContext && g instanceof WebGL2RenderingContext };
    g.enableVertexAttribArray(0); g.enableVertexAttribArray(1); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    c.addEventListener("webglcontextlost", function (e) { e.preventDefault(); GLD = null; });
    return GLD;
  }
  function poseTexture(G9, at) {
    if (G9.at === at) return; var g = G9.g; G9.at = at;
    if (!G9.t) { G9.t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, G9.t); }
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, at.img);
    [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach(function (w) { g.texParameteri(g.TEXTURE_2D, w, g.CLAMP_TO_EDGE); });
    if (G9.v2) g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, G9.v2 ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.bindBuffer(g.ARRAY_BUFFER, G9.uv); g.bufferData(g.ARRAY_BUFFER, at.m.UV, g.STATIC_DRAW); g.vertexAttribPointer(1, 2, g.FLOAT, false, 0, 0);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, G9.ix); g.bufferData(g.ELEMENT_ARRAY_BUFFER, at.m.I, g.STATIC_DRAW);
  }
  function ordreD(at, p, cligne) {
    var o = at.m.o;
    /* haut du bras derrière le tronc (l'emmanchure recouvre sa racine), sauf quand le bras passe devant le corps */
    var l = at.vide ? ["nuque"] : ["arr", "nuque"], dg = p.ag > .5, dd = p.ad > .5, fg = !dg && p.g[0] > 3, fd = !dd && p.d[0] > 3; if (dg) l.push("bg"); if (dd) l.push("bd"); if (!fg) l.push("hg"); if (!fd) l.push("hd"); l.push("jg", "jd"); if (o.jupe) l.push("jupe"); l.push("tronc");
    if (fg) l.push("hg"); if (!dg) l.push("bg"); if (fd) l.push("hd"); if (!dd) l.push("bd"); l.push(cligne ? "tete2" : "tete");
    /* mains ouvertes : avant-bras et paumes passent devant tout, cheveux compris */
    return p.mo > .5 ? l.filter(function (k) { return k !== "bg" && k !== "bd"; }).concat(["og", "od", "pg", "pd"]) : l;
  }
  /* sans carte graphique (vieux PC, WebGL bloqué) : le même maillage, triangle par triangle ; les triangles vides sont sautés */
  function pantin2D(at, p, v, ret, cligne) {
    var m = at.m, r = peauPantin(m, at.B, p, ret || { x: 0, y: 0 }), x = v.getContext("2d"), sx = v.width / 240, sy = v.height / 480, W9 = at.img.width, H9 = at.img.height, U = m.UV, P9 = m.XY, I = m.I;
    if (!m.plein) { m.plein = new Uint8Array(I.length / 3).fill(1); try {
      var pc = document.createElement("canvas"); pc.width = AT_L; pc.height = AT_H; var px = pc.getContext("2d"); px.drawImage(at.img, 0, 0, AT_L, AT_H); var D = px.getImageData(0, 0, AT_L, AT_H).data;
      for (var n = 0; n < I.length; n += 3) { var xs = [0, 1, 2].map(function (i) { return U[2 * I[n + i]] * AT_L; }), ys = [0, 1, 2].map(function (i) { return U[2 * I[n + i] + 1] * AT_H; }), t = 0;
        for (var b = Math.max(0, Math.floor(Math.min.apply(0, ys)) - 1); b <= Math.min(AT_H - 1, Math.max.apply(0, ys) + 1) && !t; b++) for (var a = Math.max(0, Math.floor(Math.min.apply(0, xs)) - 1); a <= Math.min(AT_L - 1, Math.max.apply(0, xs) + 1); a++) if (D[4 * (b * AT_L + a) + 3]) { t = 1; break; }
        m.plein[n / 3] = t; }
    } catch (z) {} }
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, v.width, v.height);
    ordreD(at, p, cligne).forEach(function (k) {
      for (var n = m.o[k][0], fin = n + m.o[k][1]; n < fin; n += 3) {
        if (!m.plein[n / 3]) continue; var i = 2 * I[n], j = 2 * I[n + 1], l = 2 * I[n + 2];
        var u0 = U[i] * W9, v0 = U[i + 1] * H9, u1 = U[j] * W9 - u0, v1 = U[j + 1] * H9 - v0, u2 = U[l] * W9 - u0, v2 = U[l + 1] * H9 - v0, x0 = P9[i] * sx, y0 = P9[i + 1] * sy, x1 = P9[j] * sx - x0, y1 = P9[j + 1] * sy - y0, x2 = P9[l] * sx - x0, y2 = P9[l + 1] * sy - y0, d = u1 * v2 - u2 * v1; if (!d) continue;
        var A = (x1 * v2 - x2 * v1) / d, B = (y1 * v2 - y2 * v1) / d, C = (x2 * u1 - x1 * u2) / d, E = (y2 * u1 - y1 * u2) / d;
        /* triangle à peine agrandi : pas de couture visible entre voisins */
        var cx = x0 + (x1 + x2) / 3, cy = y0 + (y1 + y2) / 3; function pl(X9, Y9, f) { var dx = X9 - cx, dy = Y9 - cy, g = 1 + .7 / (Math.sqrt(dx * dx + dy * dy) || 1); x[f](cx + dx * g, cy + dy * g); }
        x.save(); x.beginPath(); pl(x0, y0, "moveTo"); pl(x0 + x1, y0 + y1, "lineTo"); pl(x0 + x2, y0 + y2, "lineTo"); x.closePath(); x.clip();
        x.setTransform(A, B, C, E, x0 - A * u0 - C * v0, y0 - B * u0 - E * v0);
        var sa = Math.max(0, Math.floor(Math.min(u0, u0 + u1, u0 + u2)) - 2), sb = Math.max(0, Math.floor(Math.min(v0, v0 + v1, v0 + v2)) - 2), sl = Math.min(W9 - sa, Math.ceil(Math.abs(u1) > Math.abs(u2) ? Math.abs(u1) : Math.abs(u2)) + Math.ceil(Math.abs(u1 - u2)) + 5), sh = Math.min(H9 - sb, Math.ceil(Math.max(Math.abs(v1), Math.abs(v2))) + Math.ceil(Math.abs(v1 - v2)) + 5);
        x.drawImage(at.img, sa, sb, sl, sh, sa, sb, sl, sh); x.restore();
      }
    });
    return r;
  }
  /* dessine une pose dans le canvas 2D v (240 × 480) */
  function pantin(at, p, v, ret, cligne) {
    var G9 = glD(), r = null; if (G9) { try { r = pantinGL(G9, at, p, v, ret, cligne); if (G9.g.isContextLost()) r = null; } catch (z) { r = null; GLD = { perdu: 1 }; } }
    if (!r) r = pantin2D(at, p, v, ret, cligne);
    chiffresD(p, v, r); return r;
  }
  /* « six seven » : le 6 et le 7 sont posés sur les paumes (nb = [taille du 6, taille du 7, saut du 6, saut du 7], 0 = caché) */
  function chiffresD(p, v, r) {
    var x = v.getContext("2d"), k = v.width / 240;
    [0, 1].forEach(function (i) {
      var z = p.nb[i]; if (z < .06) return; var m = r.mains[i ? 1 : -1], c = i ? "7" : "6"; x.save(); x.setTransform(k * z, 0, 0, k * z, (m[0] + (i ? 7 : -7)) * k, (m[1] - 21 - p.nb[i + 2]) * k); x.rotate((i ? 1 : -1) * (.1 + p.nb[i + 2] * .012));
      x.font = '800 46px "Big Shoulders Display","Arial Black",Impact,sans-serif'; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
      x.lineWidth = 9; x.strokeStyle = "#1b2a5e"; x.strokeText(c, 0, 0); x.lineWidth = 4; x.strokeStyle = "#fff"; x.strokeText(c, 0, 0); x.fillStyle = i ? "#ff5a4f" : "#ffc400"; x.fillText(c, 0, 0); x.restore();
    });
  }
  /* main ouverte, paume vers le ciel, doigts vers nous (dessinée de face, à part du bras : elle reste droite) ; pouce vers l'extérieur */
  function paumeOuverte(s, peau) {
    var id = "mo" + (++NCOUT) + "_" + UID, li = chair(peau, .5), g = "url(#" + id + ")", T = TONS(peau);
    var r = '<defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="-6" x2="0" y2="17">' + T.map(function (z) { return '<stop offset="' + z[0] + '" stop-color="' + z[1] + '"/>'; }).join("") + '</linearGradient><radialGradient id="' + id + 'c"><stop offset="0" stop-color="' + chair(peau, .34) + '" stop-opacity=".5"/><stop offset="1" stop-color="' + chair(peau, .34) + '" stop-opacity="0"/></radialGradient></defs>';
    function doigt(d, w) { return '<path d="' + d + '" fill="none" stroke="' + li + '" stroke-width="' + (w + 1) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + g + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
    r += doigt("M7.4 2C12 2.2 15.4 -.6 17.6 -5.4", 5);
    r += P("M-10.2 -3C-12 1.6 -11.8 6.6 -9.6 9.4C-4 12.4 5 12.4 9.6 9C12 6 12 1.4 10.2 -3C6 -6.6 -6 -6.6 -10.2 -3Z", g, li, .5);
    r += doigt("M-8 8.4L-9.8 13.6", 4.9) + doigt("M7.8 8L9.4 13.4", 5) + doigt("M-2.8 9.4L-3.5 16.4", 5.3) + doigt("M2.7 9.4L3.1 16.2", 5.3);
    r += P("M-9.8 1C-10.8 5 -10 8.4 -8.4 9.6C-3.6 11.6 4.4 11.6 8.6 9.2C10.6 7 10.8 4 9.8 1Z", g);   /* la paume recouvre la base des doigts */
    r += E(0, 3, 7.6, 4.2, "url(#" + id + 'c)') + P("M7.8 -1.6C4 .6 2.6 4 3.4 8.4M-8.6 5.2C-4.6 3.4 -1 3.8 1.6 5.6M-8.2 8.4C-3.6 6.8 3 6.8 8 8", null, chair(peau, .3), .6, ' opacity=".6"');
    r += [[-9.5, 13.2], [-3.4, 16], [3, 15.8], [9.1, 13]].map(function (q) { return E(q[0] - .3, q[1], 1.5, 1.3, clairP(peau, .5), ' opacity=".5"'); }).join("");
    return '<g transform="scale(' + s + ' 1)">' + r + "</g>";
  }
  function pantinGL(G9, at, p, v, ret, cligne) {
    var g = G9.g, w = v.width, h = v.height, x = v.getContext("2d");
    if (G9.c.width < w || G9.c.height < h) { G9.c.width = Math.max(w, G9.c.width); G9.c.height = Math.max(h, G9.c.height); }
    poseTexture(G9, at);
    var r = peauPantin(at.m, at.B, p, ret || { x: 0, y: 0 }), o = at.m.o;
    g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
    g.bindBuffer(g.ARRAY_BUFFER, G9.xy); g.bufferData(g.ARRAY_BUFFER, at.m.XY, g.DYNAMIC_DRAW); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    ordreD(at, p, cligne).forEach(function (k) { g.drawElements(g.TRIANGLES, o[k][1], g.UNSIGNED_SHORT, o[k][0] * 2); });
    x.clearRect(0, 0, w, h); x.drawImage(G9.c, 0, G9.c.height - h, w, h, 0, 0, w, h);
    return r;
  }

  /* l'atlas de la tenue portée ; gardé tant que la tenue ne change pas */
  var ATLAS = {};
  function atlasDe(c, K) {
    var q = {}, k; for (k in c) if (!/^(fond|effet|cadre|ami|socle|pose|main|danse|garderPose)$/.test(k)) q[k] = c[k]; k = K + JSON.stringify(q);
    if (ATLAS.k === k) return ATLAS.p;
    ATLAS = { k: k, p: Promise.resolve().then(function () {
      q.main = q.pose = q.fond = q.effet = q.cadre = q.ami = q.socle = "";
      var a = dessiner(q, { pantin: true });
      return versImage(a.svg, Math.round(AT_L * K), Math.round(AT_H * K)).then(function (v) { a.img = v; a.svg = ""; a.m = mailles(a); return a; });
    }) };
    ATLAS.p.catch(function () { ATLAS = {}; });
    return ATLAS.p;
  }
  function calme() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches); }

  function decalEpaule(z, B) { return "translate(" + (z[0] - 120 - (B.sh - 1) * .95).toFixed(1) + " " + (z[1] - 145).toFixed(1) + ")"; }
  /* fait danser le grand avatar de n (boîte qui contient le svg .geant) ; tours = nombre de boucles (0 : sans fin) */
  var DANSE_N = 0;
  function danser(n, c, id, tours) {
    /* « Réduire les animations » : l'élève a demandé la danse, elle joue donc, mais deux fois au plus (jamais en boucle sans fin) */
    if (calme()) tours = Math.min(tours || 2, 2);
    function rate(z) { if (moi !== DANSE_N || !sv.isConnected) return; sv.classList.remove("en-danse"); toast("La danse n'a pas pu démarrer sur cet appareil."); AVA.erreur = String(z && (z.name + " : " + z.message)); }
    var D = danseDe(id), sv = n.querySelector("svg.ava"), moi = ++DANSE_N; if (!sv) return;
    atlasDe(c, 2).then(function (at) {
      if (moi !== DANSE_N || !sv.isConnected) return;
      var r = sv.getBoundingClientRect(), bo = parseFloat(getComputedStyle(sv).borderTopWidth) || 0, rn = n.getBoundingClientRect(), old = n.querySelector(".av-scene"); if (old) old.remove();
      var e = el('<div class="av-scene" aria-hidden="true" style="left:' + (r.left - rn.left + bo + n.scrollLeft) + "px;top:" + (r.top - rn.top + bo) + "px;width:" + (r.width - 2 * bo) + "px;height:" + (r.height - 2 * bo) + 'px"><canvas></canvas>' + dessiner(c, { cls: "ava vivant", couche: "devant" }) + "</div>");
      var v = e.querySelector("canvas"), px = Math.min(3, window.devicePixelRatio || 1); v.width = Math.round((r.width - 2 * bo) * px); v.height = v.width * 2;
      n.appendChild(e); sv.classList.add("en-danse");
      var t0 = 0, av = null, vx = 0, vy = 0, ret = { x: 0, y: 0 }, repos = poseD({ jg: [0, 0, 0, 0], jd: [0, 0, 0, 0], g: [0, 0, 0, 1], d: [0, 0, 0, 1] }), fin = tours ? tours * D.n : 1e9;
      var ep = e.querySelector("[data-ami=epaule]"), sl = [].slice.call(e.querySelectorAll("[data-ami=sol]")), der = 0;
      function finir() { e.remove(); sv.classList.remove("en-danse"); }
      function image(ts) {
        if (moi !== DANSE_N || !e.isConnected || !sv.isConnected) { if (e.isConnected) finir(); return; }
        if (!t0) t0 = der = ts; var t = (ts - t0) / 60000 * D.bpm, dt = Math.min(.05, (ts - der) / 1000); der = ts;
        if (t >= fin + .5) { finir(); return; }
        var p = D.f(t); { if (t < .5) p = melD(repos, p, douxD(t / .5)); if (t > fin) p = melD(p, repos, douxD((t - fin) / .5)); }
        /* retard des cheveux, des jupes et des capes : un ressort amorti */
        var bx = (p.hx + p.cs + p.cr * .9) / 14, by = (p.hy - p.j) / 14; if (av && dt) { vx += ((bx - av.x) * 90 - vx * 11) * dt; vy += ((by - av.y) * 90 - vy * 11) * dt; av.x += vx * dt; av.y += vy * dt; } else av = av || { x: bx, y: by };
        ret.x = Math.max(-1, Math.min(1, vx * .11)); ret.y = Math.max(-1, Math.min(1, vy * .11));
        var z = pantin(at, p, v, ret, (ts % 3700) < 110); if (!z) { finir(); return; }
        if (ep) ep.setAttribute("transform", decalEpaule(z.epaule, at.B));
        sl.forEach(function (a) { a.setAttribute("transform", "translate(0 " + (-9 * Math.abs(Math.sin(Math.PI * t))).toFixed(1) + ")"); });
        requestAnimationFrame(image);
      }
      requestAnimationFrame(image);
    }).catch(rate);
  }

  function cfgDe(o) {
    var c = { genre: o.perso.genre || "g", peau: o.perso.peau, coupe: o.perso.coupe, cheveux: o.perso.cheveux, yeux: o.perso.yeux, pose: poseOuverte(o.perso.pose) ? o.perso.pose : "", expr: exprOuverte(o.perso.expr) ? o.perso.expr : "", socle: complete(o, collecDe(o.perso.socle)) ? o.perso.socle : "" };
    for (var r in DEFAUT) c[r] = o.eq[r];
    c.col = colPlus(o.col, {});
    return c;
  }

  /* ---------------- code d'apparence (galerie) ----------------
     A1 + genre + peau + coupe + cheveux + yeux + position + 2 signes (base 36) par objet porté.
     Seulement l'apparence : ni points, ni objets possédés, ni titre. Un objet inconnu est ignoré à la lecture. */
  function coder(o) {
    var p = o.perso, pose = 0, s;
    POSES.forEach(function (x, i) { if (x.id === cfgDe(o).pose) pose = i; });
    /* A2 = A1 + un signe pour l'expression (seulement si elle n'est pas celle de départ : les anciens codes restent valables) */
    var ex = 0; EXPRS.forEach(function (x, i) { if (x.id === cfgDe(o).expr) ex = i; });
    /* A3 = A1 + un signe pour l'expression + un signe pour le socle (seulement si un socle est porté) */
    var so = 0; COLLECS.forEach(function (x, i) { if (x.id === cfgDe(o).socle) so = i + 1; });
    /* A4 = A3 + 3 chiffres : coloris du haut, du bas et des chaussures (seulement si l'un d'eux n'est pas celui d'origine) */
    var cl = COL_R.map(function (q) { return rangCol(o.col, o.eq[q]); }).join("");
    if (cl !== "000") s = "A4" + (p.genre || "g") + p.peau + p.coupe + p.cheveux + p.yeux + pose + ex.toString(36) + so.toString(36) + cl;
    else s = (so ? "A3" : ex ? "A2" : "A1") + (p.genre || "g") + p.peau + p.coupe + p.cheveux + p.yeux + pose + (ex || so ? ex.toString(36) : "") + (so ? so.toString(36) : "");
    for (var r in DEFAUT) ids(o.eq[r]).forEach(function (id) { var x = PAR_ID[id]; if (x && x.n) s += (x.n < 36 ? "0" : "") + x.n.toString(36); });
    return s;
  }
  function decoder(t) {
    t = String(t || ""); var ex = 0, so = 0, cl = "000";
    if (/^A4[fg]\d{5}[0-9a-z]{2}\d{3}/.test(t)) { cl = t.substr(10, 3); t = "A3" + t.slice(2, 10) + t.slice(13); }
    if (/^A3[fg]\d{5}[0-9a-z]{2}/.test(t)) { so = parseInt(t.charAt(9), 36); t = "A2" + t.slice(2, 9) + t.slice(10); }
    if (/^A2[fg]\d{5}[0-9a-z]/.test(t)) { ex = parseInt(t.charAt(8), 36); t = "A1" + t.slice(2, 8) + t.slice(9); }
    var m = /^A1([fg])(\d)(\d)(\d)(\d)(\d)((?:[0-9a-z]{2})*)$/.exec(t); if (!m) return null;
    var c = { genre: m[1], peau: borne(+m[2], PEAUX.length, 1), coupe: borne(+m[3], COUPES.length, 0), cheveux: borne(+m[4], CHEVEUX.length, 1), yeux: borne(+m[5], YEUX.length, 0), pose: (POSES[+m[6]] || POSES[0]).id, expr: (EXPRS[ex] || EXPRS[0]).id, socle: (COLLECS[so - 1] || { id: "" }).id };
    for (var r in DEFAUT) c[r] = DEFAUT[r];
    (m[7].match(/../g) || []).forEach(function (k) { var x = PAR_N[parseInt(k, 36)]; if (x) c[x.r] = EMPL[x.r] ? avec(x.r, c[x.r], x.id) : x.id; });
    c.col = {}; COL_R.forEach(function (q, i) { var k = +cl.charAt(i); if (k && COLORIS[c[q]] && COLORIS[c[q]][k]) c.col[c[q]] = k; });
    return c;
  }

  /* =========================================================
     AJOUTS (déc. 2026) : coupes payantes, objets tendance
     ========================================================= */
  /* coupes payantes, dessinées dans le repère de la tête (comme cheveux()) */
  function coupePlus(id, c, hl, ligne, A) {
    var u = "av" + UID, hex = c.charAt(0) === "#";
    var fonce = hex ? teinte(c, -0.22) : c, clair = hex ? teinte(c, 0.18) : c;
    function f(d) { return poils(d, c, hl, ligne, { yb: 176, py: 24, g: NPOIL * 7 }); }
    function fo(d) { return poils(d, fonce, hl, ligne, { yb: 176, py: 24, g: NPOIL * 7 }); }
    function reflet(d, w) { return ""; }
    function meches(d, op) { return P(d, null, ligne, .9, ' opacity="' + (op || ".42") + '" stroke-linecap="round"'); }
    function miroir(x) { return '<g transform="matrix(-1 0 0 1 200 0)">' + x + "</g>"; }
    var s = "", i, k;
    switch (id) {
      case "p-lorenzini": { /* façon RnBoi : raie au milieu, gros volume sur le dessus, mèches rideau, côtés courts au-dessus des oreilles */
        if (A) return f("M61 76C54 46 72 15 100 14C128 15 146 46 139 76C139.6 84 138.6 90 136.4 96L132.6 93.4L130.6 98.6L127 94H73L69.4 98.6L67.4 93.4L63.6 96C61.4 90 60.4 84 61 76Z") +
          meches("M64 80C63.4 86 64 91 65.4 95M136 80C136.6 86 136 91 134.6 95", ".45");
        /* masse : dôme très gonflé, ouverture en V à la raie, pattes courtes qui découvrent le bas de l'oreille */
        var masse = "M100 31.4C96.4 42 89.6 49.6 81.6 55.4C76.4 59.4 72.2 64.4 70.2 71L68.8 68.8L67.8 77.6C67.4 83.6 67.8 89.4 68.8 94.6L66.4 95.2C66 88.6 65.4 82.6 63.4 77" +
          "C57 64 55.6 48 62.4 36.4C66 30 70.4 25.4 75.6 22Q80.4 16.2 88 16.4Q93.6 12.4 100 13.6Q106.4 12.4 112 16.4Q119.6 16.2 124.4 22C129.6 25.4 134 30 137.6 36.4C144.4 48 143 64 136.6 77C134.6 82.6 134 88.6 133.6 95.2L131.2 94.6C132.2 89.4 132.6 83.6 132.2 77.6L131.2 68.8L129.8 71" +
          "C127.8 64.4 123.6 59.4 118.4 55.4C110.4 49.6 103.6 42 100 31.4Z";
        /* sous-couche plus foncée le long des mèches rideau : donne l'épaisseur */
        var ombreL = fo("M99.4 33.6C95.4 43.6 88.4 51 80.6 56.6C76.2 60 73.6 64.6 72.4 70.6L74.6 66.4C77.4 61.6 81.4 58.6 85.4 55.8C91.6 51.4 96.8 44.6 99.4 37.4Z");
        /* mèches : du sommet vers les tempes, en éventail */
        var traitsL = meches("M98.4 19.6C88 21.6 76 29.6 69.6 42.4M98.8 24.6C89.6 27.4 80.4 34.4 74.8 46.6M99.2 29C92 33.6 84.4 40.6 79.6 50.6M97.6 35.8C93.2 43 86.4 49.6 78.8 55.4M66.2 46.6C63.4 56 63.2 66 65 75.4M71.4 51.6C68.6 59 67.8 66.6 68.6 74", ".5") +
          P("M94.2 17.6C84 19.8 74 26.4 67.4 37.4", null, hl, 2.6, ' opacity=".5" stroke-linecap="round"') + reflet("M90.4 27.4Q82 31.6 76.6 40.4", 1.5) + reflet("M64.6 52Q63.4 60 64.4 68", 1.2) +
          P("M66.4 95.2L67.4 99.4L68.8 94.6Z", c, ligne, .7);
        return f(masse) + ombreL + miroir(ombreL) + traitsL + miroir(traitsL) +
          /* petites pointes qui débordent du volume : texture « décoiffée » maîtrisée */
          meches("M80.6 19.4Q84.4 18 88 18.6M92.6 15.6Q96.6 14.6 100 15.4M112 18.6Q115.6 18 119.4 19.4", ".35") +
          P("M100 15.6V31", null, teinte(hex ? c : "#555555", -0.45), 1.8, ' stroke-linecap="round"') + P("M100.8 17V29.6", null, hl, .6, ' opacity=".5"') +
          reflet("M106.6 18.6Q117 21 125.4 29.6", 1.6) + reflet("M108.6 26.4Q116 29.4 121 36", 1.1);
      }
      case "p-rideau": { /* longs + frange rideau qui encadre le visage */
        if (A) return cheveux(6, c, hl, ligne, "arriere");
        var fr = fo("M100 38C90 40 80 46 74 58C70 66 69 76 71 84C74 74 79 66 86 62C93 57 98 50 100 42Z") +
          f("M100 37C91 38 81 44 75 55C71 63 70 74 72.5 86C75 77 79 68 85.5 63.5C92 59 97.5 51 100 41Z") +
          meches("M98 41C91 45 84 52 79 62M95 39C87 42 80 48 76 58M97 46C92 52 86 57 81 64") + reflet("M90 41Q82 46 78 54");
        return cheveux(6, c, hl, ligne, "avant") + fr + miroir(fr) + P("M100 30V40", null, ligne, 1.1, ' opacity=".6"');
      }
      case "p-couettes": { /* deux couettes hautes, raie au milieu */
        if (A) return "";
        s = f("M66 84C62 52 79 33 100 33C121 33 138 52 134 84C131 68 124 58 116 53C110 50 105 49 100 48C95 49 90 50 84 53C76 58 69 68 66 84Z") +
          P("M100 33V48", null, ligne, 1.2) + meches("M96 36Q84 40 74 56M104 36Q116 40 126 56M92 42Q82 48 76 60M108 42Q118 48 124 60") + reflet("M88 38Q80 42 75 50");
        var couette = fo("M64 58C50 62 44 80 47 98C49 112 53 124 58 134C59 124 60 114 63 104C66 92 66 74 66 62Z") +
          f("M65 57C54 62 49 78 51.5 96C53 108 56 118 61 126C61 116 62 106 64 98C67 86 68 72 68 62Z") +
          meches("M62 64C56 74 54 88 56 102M65 66C61 80 60 94 61 110M59 70C53 84 52 96 55 112") + reflet("M58 70Q54 80 55 92") +
          E(66, 59, 4.4, 5.6, "#ff6fa5", ' stroke="#c43c76" stroke-width="1"') + P("M63 56q3 3 0 6M68 55q-2 4 1 7", null, "#ffb3d0", .9);
        return couette + miroir(couette) + s;
      }
      case "p-fade": { /* dégradé à blanc sur les côtés, dessus texturé (crop) */
        if (A) return "";
        var deg = '<linearGradient id="' + u + 'fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c + '" stop-opacity=".9"/><stop offset=".5" stop-color="' + c + '" stop-opacity=".45"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></linearGradient>';
        var flancF = P("M68.2 88C67.2 78 67 66 69.4 57L76 55C73 64 72 76 72.4 86Z", hex ? "url(#" + u + "fd)" : c, null, 0, hex ? "" : ' opacity=".5"'), cotes = flancF + miroir(flancF);
        var dessus = "M67 64C64 42 80 24 101 24C122 24 137 40 133 64C131 60 128 58 125 59Q123 55 121 54Q119 58 116 60Q115 55 112 53Q110 58 106 60Q105 55 102 54Q99 58 95 60Q94 55 91 54Q88 58 84 59Q84 55 81 54Q78 57 75 58Q73 56 71 56Z";
        return "<defs>" + deg + "</defs>" + cotes + f(dessus) +
          meches("M80 30L84 48M89 27L92 46M99 25L100 45M109 26L108 46M118 29L115 47M126 36L121 52M74 40L78 54") +
          P("M84 59Q86 54 88 50M95 60Q97 54 98 49M106 60Q107 54 107 49M116 60Q116 54 115 50", null, fonce, 1, ' opacity=".55"') + reflet("M84 30Q98 25 114 29") + P("M92 37l3 6M104 35l1 6M114 38l-2 6", null, hl, 1.1, ' opacity=".45" stroke-linecap="round"');
      }
      case "p-demi": { /* demi-attache : longs, le dessus tiré en arrière, gros nœud derrière */
        if (A) {
          var noeud = '<g transform="translate(137 27) rotate(24) scale(.78)">' + P("M0 0C-6 -12 -20 -14 -21 -5C-22 3 -10 5 0 2Z", "#fbf3e6", "#b9a78c", 1.6) + P("M0 0C6 -12 20 -14 21 -5C22 3 10 5 0 2Z", "#fbf3e6", "#b9a78c", 1.6) +
            P("M-2 2L-9 16L-5 15L-3 18L1 3ZM2 2L8 15L4 14.6L3 18L-1 3Z", "#f3e6d0", "#b9a78c", 1.2) + P("M-17 -6Q-10 -6 -3 -1M17 -6Q10 -6 3 -1", null, "#fff", 1.6) + E(0, 1, 3.6, 3.4, "#efdcbc", ' stroke="#b9a78c" stroke-width="1.2"') + "</g>";
          return cheveux(6, c, hl, ligne, "arriere") + noeud;
        }
        return cheveux(6, c, hl, ligne, "avant") + f("M65.5 84C62 52 79 31 100 31C121 31 138 52 134.5 84C131 66 123 52 112 46C108 44 104 43 100 43C96 43 92 44 88 46C77 52 69 66 65.5 84Z") +
          meches("M100 33C94 38 86 44 78 54M100 33C106 38 114 44 122 54M94 34C86 40 78 50 72 64M106 34C114 40 122 50 128 64") + reflet("M86 36Q78 42 73 52") + reflet("M112 35Q120 39 125 46", 1.6);
      }
      case "p-boxer": { /* tresses plaquées vers l'arrière + deux longues tresses */
        if (A) return natte(72, -1, c, hl, ligne, "#d9a520") + natte(128, 1, c, hl, ligne, "#d9a520");
        s = f("M66 82C62 52 79 33 100 33C121 33 138 52 134 82C133 70 129 60 123 54C116 49 108 47 100 47C92 47 84 49 77 54C71 60 67 70 66 82Z");
        /* rangs de tresses : du front vers le haut du crâne */
        [[71, 66, 82, 40], [78, 54, 89, 36], [89, 48.4, 95, 34], [100, 47, 100, 33.5], [111, 48.4, 105, 34], [122, 54, 111, 36], [129, 66, 118, 40]].forEach(function (q) {
          var r = "", n = 6;
          for (k = 0; k < n; k++) { var t = k / (n - 1), x = q[0] + (q[2] - q[0]) * t, y = q[1] + (q[3] - q[1]) * t, ang = Math.atan2(q[3] - q[1], q[2] - q[0]) * 180 / Math.PI + 90;
            r += '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + ang.toFixed(0) + ')">' + P("M-3 -1.4Q0 2.2 3 -1.4", null, ligne, 1.4, ' opacity=".55"') + P("M-2.6 -2Q0 1 2.6 -2", null, hl, 1, ' opacity=".55"') + "</g>"; }
          s += r;
        });
        return s + P("M75 60Q74 50 79 42M84 52Q84 44 88 38M95 48Q96 40 98 35M105 48Q104 40 102 35M116 52Q116 44 112 38M125 60Q126 50 121 42", null, ligne, .8, ' opacity=".45"');
      }
      case "p-ondules": { /* mi-longs ondulés, raie sur le côté */
        if (A) return f("M60 84C54 42 78 26 102 26C126 26 147 42 140 84C144 92 139 98 143 106C147 114 141 122 144 130C134 136 124 134 118 130L82 130C76 134 66 136 56 130C59 122 53 114 57 106C61 98 56 92 60 84Z");
        var vague = fo("M66 80C60 94 66 104 61 116C58 124 62 132 68 134C66 124 72 118 70 108C68 98 73 92 71 82Z") +
          f("M67 76C61 90 67 100 62.5 112C60 120 63 128 69 131C68 122 73 115 71.5 106C70 97 75 90 72.5 80Z") + meches("M68 84Q64 96 67 104Q70 112 66 122") + reflet("M66 92Q64 98 66 104", 1.6);
        return vague + miroir(vague) +
          f("M64 90C57 56 76 30 104 30C130 31 145 54 136 92C134 82 131 74 126 68C128 62 126 56 121 52C114 56 104 56 96 50C88 54 80 60 75 66C71 72 68 80 66 90Z") +
          f("M107 31C94 33 81 41 74 56C72 60 71 64 71.5 68C76 60 84 54 93 51C100 48 104 42 107 34Z") +
          meches("M106 33C112 40 118 46 128 50M104 38Q90 42 78 56M100 44Q90 48 80 58M114 34Q126 38 132 50") + reflet("M96 36Q86 40 80 48") + reflet("M116 36Q126 40 130 48", 1.6) +
          P("M106 30.5L104 40", null, ligne, 1, ' opacity=".6"');
      }
      case "p-wolf": { /* wolf cut : volume dessus, frange effilée, pointes déstructurées jusqu'à la nuque */
        if (A) return f("M60 82C54 42 79 25 100 25C121 25 146 42 140 82L145 104L138 100L141 118L132 110L132 128L124 116L120 130L114 118L100 124L86 118L80 130L76 116L68 128L68 110L59 118L62 100L55 104Z");
        var mech = fo("M68 70C64 84 64 96 60 108L66 104L66 116L71 106C72 96 73 84 74 74Z") + f("M69 66C65 80 66 92 63 104L68 100L69 112L73 100C74 90 75 80 76 70Z") + meches("M71 72L67 100M73 76L70 104");
        return mech + miroir(mech) +
          f("M63 86C56 52 76 25 100 25C124 25 144 52 137 86L133 78L132 88C130 74 126 64 119 58Q121 64 121 70Q116 65 113 59Q113 66 110 73Q107 66 104 60Q103 66 100 70Q97 66 96 60Q93 66 90 72Q87 66 87 59Q84 65 79 69Q81 63 81 58C74 64 70 74 68 88L67 78Z") +
          meches("M80 36L84 56M90 31L92 52M100 29L100 50M110 31L108 52M120 36L116 56M74 46L78 62M126 46L122 62") +
          reflet("M84 33Q100 27 116 32") + P("M90 40l2 8M110 40l-2 8", null, hl, 1.1, ' opacity=".45" stroke-linecap="round"');
      }
    }
    return "";
  }

  /* sacs : { arr, av } dans le repère du corps */
  function sac0(id, u, B) {
    var epD = pt(1, [B.sh - 9, 127]), hanG = pt(-1, [B.wa + 1, 230]);
    switch (id) {
      case "sa-sacoche": {
        var sx = X(-1, 20) - 10;
        return { av: P("M" + pt(1, [B.sh - 10, 126]) + "L" + pt(-1, [B.sh - 18, 166]), null, "#1c1d22", 3.4) + P("M" + pt(1, [B.sh - 10, 126]) + "L" + pt(-1, [B.sh - 18, 166]), null, "#3a3d48", 1, ' stroke-dasharray="2 2"') +
          '<rect x="' + sx + '" y="158" width="22" height="17" rx="3" fill="#24262e" stroke="#0c0d10" stroke-width="1.1"/>' + P("M" + (sx + 2) + " 163H" + (sx + 20), null, "#5a5d68", 1.2) + '<rect x="' + (sx + 16) + '" y="161.6" width="3" height="3" rx=".8" fill="#c9cfd8"/>' + '<rect x="' + (sx + 4) + '" y="167" width="9" height="5" rx="1" fill="#3a3d48" stroke="#5a5d68" stroke-width=".5"/>' };
      }
      case "sa-banane":
        return { av: P("M" + epD + "L" + pt(-1, [B.wa - 2, 214]), null, "#2b2f3a", 4) + P("M" + epD + "L" + pt(-1, [B.wa - 2, 214]), null, "#555b6a", 1.2, ' stroke-dasharray="3 3"') +
          '<rect x="' + (X(-1, 22) - 4) + '" y="160" width="40" height="18" rx="9" fill="#22252d" stroke="#0e1014" stroke-width="1.1"/>' + P("M" + (X(-1, 22)) + " 165H" + (X(-1, 22) + 32), null, "#9aa3b8", 1) + C(X(-1, 22) + 32, 165, 1.4, "#c9cfd8") + '<rect x="' + (X(-1, 22) + 10) + '" y="170" width="12" height="4" rx="1" fill="#3cf08a"/>' };
      case "sa-mini":
        return { av: P("M" + epD + "L" + hanG, null, "#e0a400", 1.6, ' stroke-dasharray="2.4 1.2"') + P("M" + (X(-1, B.wa + 12)) + " 232h26a4 4 0 0 1 4 4v16a6 6 0 0 1-6 6h-22a6 6 0 0 1-6-6v-16a4 4 0 0 1 4-4z", "#c9b6f2", "#6a4fb0", 1.1) +
          P("M" + (X(-1, B.wa + 12)) + " 240h26", null, "#6a4fb0", 1) + C(X(-1, B.wa + 12) + 13, 244, 2.4, "#e0a400") };
      case "sa-dos":
        return {
          arr: '<rect x="' + X(-1, B.sh - 8) + '" y="128" width="' + (2 * B.sh - 16) + '" height="110" rx="18" fill="#5fd0a4" stroke="#2e7a5e" stroke-width="1.2"/>' + P("M108 134Q120 112 132 134", null, "#2e7a5e", 4),
          av: [-1, 1].map(function (o) { return P("M" + pt(o, [16, 124]) + "Q" + pt(o, [B.sh - 6, 130]) + " " + pt(o, [B.sh - 12, 176]), null, "#2e7a5e", 6) + P("M" + pt(o, [16, 124]) + "Q" + pt(o, [B.sh - 6, 130]) + " " + pt(o, [B.sh - 12, 176]), null, "#5fd0a4", 3.4) + '<rect x="' + (X(o, B.sh - 12) - 3) + '" y="160" width="6" height="5" rx="1" fill="#e0a400"/>'; }).join("") +
            P("M" + X(-1, B.sh - 16) + " 150H" + X(1, B.sh - 16), null, "#2e7a5e", 2.6)
        };
    }
    return {};
  }

  /* breloques, accrochées sous l'ourlet du haut, sur la hanche droite */
  function breloque0(id, u, B) {
    var x = X(1, B.hi - 3), y = 262, c = "";
    switch (id) {
      case "q-top1": c = '<g class="av-balance">' + P("M0 8L8.6 12V22Q8.6 29 0 32Q-8.6 29 -8.6 22V12Z", "#ffcf3a", "#a87a00", 1) + P("M0 10.6L6.4 13.6V21.6Q6.4 26.8 0 29.2Q-6.4 26.8 -6.4 21.6V13.6Z", "#ffe680") +
        '<text x="0" y="20.4" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="900" font-size="9" fill="#8a5a00">#1</text></g>' + scint(8, 10, 2.6, "#fff", ' class="av-scint"'); break;
      case "q-pi": c = '<text x="0" y="16" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-size="17" font-weight="700" fill="#ff6fb5" stroke="#9a2a66" stroke-width=".8" fill-opacity=".85">π</text>'; break;
      case "q-nuage": c = P("M-8 22a6 6 0 0 1 3-10a7 7 0 0 1 12-1a6 6 0 0 1 3 11z", "#fff", "#9aa3b8", 1) + C(-3, 17, .9, "#1b2a5e") + C(3, 17, .9, "#1b2a5e") + P("M-1.5 19.5q1.5 1.2 3 0", null, "#1b2a5e", .7) + E(-5.5, 19.5, 1.6, 1, "#ff9fc0"); break;
      case "q-monstre": c = '<g class="av-balance">' + C(0, 18, 9, "#7a5a3c") + [0, 40, 80, 120, 160, 200, 240, 280, 320].map(function (a) { var r = a * Math.PI / 180; return P("M" + (8 * Math.cos(r)).toFixed(1) + " " + (18 + 8 * Math.sin(r)).toFixed(1) + "l" + (3 * Math.cos(r)).toFixed(1) + " " + (3 * Math.sin(r)).toFixed(1), null, "#7a5a3c", 2); }).join("") +
        C(0, 16, 4, "#fff") + C(.6, 16.4, 2, "#1b2a5e") + P("M-4 22q4 2.6 8 0", null, "#fff", 1.4) + P("M-4 10l-2-5 4 3zM4 10l2-5-4 3z", "#7a5a3c") + "</g>"; break;
      case "q-etoile": c = etoile(0, 18, 9, "#ffcf3a", ' stroke="#a87a00" stroke-width="1"') + scint(6, 10, 3, "#fff", ' class="av-scint"'); break;
      case "q-monstreor": c = '<g class="av-balance">' + C(0, 18, 9, "#ffcf3a", ' stroke="#a87a00" stroke-width="1"') + C(0, 16, 4, "#fff") + C(.6, 16.4, 2, "#1b2a5e") + P("M-4 22q4 2.6 8 0", null, "#8a5a00", 1.4) + P("M-4 10l-2-5 4 3zM4 10l2-5-4 3z", "#ffcf3a", "#a87a00", .6) + "</g>" + scint(-8, 10, 3.4, "#fff", ' class="av-scint"') + scint(9, 24, 2.6, "#fff", ' class="av-scint" style="animation-delay:.7s"'); break;
    }
    if (!c) return "";
    return '<g transform="translate(' + x + " " + y + ')">' + C(0, 0, 2.6, "none", ' stroke="#c9cfd8" stroke-width="1.4"') + P("M0 2.6V8", null, "#c9cfd8", 1.2) + c + "</g>";
  }

  /* objets tenus dans la main gauche : { derriere (sous la main), devant } */
  function tenu0(id, u, B) {
    var x = X(-1, B.sh + 6.5);
    switch (id) {
      case "m-skate": { /* skateboard décoré, vu de dessous : dégradé, éclair, étoiles, damier, π ; trucks, roues et roulements */
        var dk = "M-8.2 -45Q-8.2 -55 0 -55Q8.2 -55 8.2 -45V43Q8.2 53 0 53Q-8.2 53 -8.2 43Z";
        var sq = ""; for (var sy = 0; sy < 3; sy++) for (var sx = 0; sx < 8; sx++) if ((sx + sy) % 2) sq += '<rect x="' + (-8.2 + sx * 2.05).toFixed(2) + '" y="' + (-41 + sy * 2.05).toFixed(2) + '" width="2.05" height="2.05" fill="#111"/>';
        var truck = function (y) {
          return '<rect x="-15" y="' + (y - 4.4) + '" width="6" height="8.8" rx="2.2" fill="#7fe3c8" stroke="#2f8a72" stroke-width=".6"/><rect x="9" y="' + (y - 4.4) + '" width="6" height="8.8" rx="2.2" fill="#7fe3c8" stroke="#2f8a72" stroke-width=".6"/>' +
            C(-12, y, 1.4, "#d8dde6", ' stroke="#5a6070" stroke-width=".4"') + C(12, y, 1.4, "#d8dde6", ' stroke="#5a6070" stroke-width=".4"') + P("M-14 " + (y - 3) + "v6M10 " + (y - 3) + "v6", null, "#fff", .6, ' opacity=".55"') +
            '<rect x="-10" y="' + (y - 1.6) + '" width="20" height="3.2" rx="1.4" fill="#c9cfd8" stroke="#5a6070" stroke-width=".5"/>' + P("M-9 " + (y - .8) + "h18", null, "#fff", .6, ' opacity=".7"') +
            '<rect x="-4.6" y="' + (y - 4.6) + '" width="9.2" height="9.2" rx="1.6" fill="#a9b2c2" stroke="#5a6070" stroke-width=".5"/>' + C(0, y, 1.8, "#e4553f", ' stroke="#7a1b10" stroke-width=".4"') + C(-3, y - 3, .6, "#5a6070") + C(3, y - 3, .6, "#5a6070") + C(-3, y + 3, .6, "#5a6070") + C(3, y + 3, .6, "#5a6070");
        };
        return { derriere: '<g transform="translate(' + (x - 8) + ' 268)"><defs><linearGradient id="' + u + 'skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4f8b"/><stop offset=".5" stop-color="#8e44ec"/><stop offset="1" stop-color="#2b6cff"/></linearGradient><clipPath id="' + u + 'skc"><path d="' + dk + '"/></clipPath></defs>' +
          P(dk, "#e8c890", "#7a5a2a", .8, ' transform="translate(1.1 .6)"') + P(dk, "url(#" + u + 'skg)', "#1c1430", 1) +
          '<g clip-path="url(#' + u + 'skc)">' + sq + P("M-8.2 -38.6H8.2", null, "#fff", .6) +
          P("M2 -32L-5.4 -16H.2L-3.4 -2L6 -20H.4L4 -32Z", "#ffe14a", "#8a5a00", .7) + P("M2.6 -30.6L-3.6 -17", null, "#fff", .7, ' opacity=".7"') +
          etoile(-4.4, -27, 2.4, "#fff") + etoile(5, -8, 1.8, "#ffe14a") + etoile(-5, 6, 1.6, "#fff") +
          C(0, 22, 6, "#1c1430", ' stroke="#fff" stroke-width="1"') + '<text x="0" y="22.4" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-size="9" font-weight="700" fill="#ffe14a">π</text>' +
          P("M-8.2 34H8.2M-8.2 36.6H8.2", null, "#ffe14a", 1) + P("M-6 -50Q-6 -53 0 -53", null, "#fff", .8, ' opacity=".55"') + P("M-6.6 -44V40", null, "#fff", 1, ' opacity=".18"') + "</g>" +
          truck(-36) + truck(34) + "</g>" };
      }
      case "m-sabre": { /* sabre lumineux : poignée usinée (bagues, évents, gemme), lame d'énergie qui pulse, étincelles */
        var bl = '<defs><linearGradient id="' + u + 'sbg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a6070"/><stop offset=".35" stop-color="#eef1f6"/><stop offset=".6" stop-color="#a9b2c2"/><stop offset="1" stop-color="#3a3f4c"/></linearGradient>' +
          '<filter id="' + u + 'sbf" x="-2" y="-.2" width="5" height="1.4"><feGaussianBlur stdDeviation="3.2"/></filter></defs>';
        var lame = '<g class="av-sabre">' + '<rect x="-6.4" y="-124" width="12.8" height="110" rx="6.4" fill="#7b5cff" opacity=".55" filter="url(#' + u + 'sbf)"/>' +
          '<rect x="-4.2" y="-121" width="8.4" height="106" rx="4.2" fill="#38d4ff" opacity=".75" filter="url(#' + u + 'sbf)"/></g>' +
          '<rect x="-2.9" y="-119" width="5.8" height="103" rx="2.9" fill="#7fe8ff"/><rect x="-1.5" y="-117.6" width="3" height="100.4" rx="1.5" fill="#fff"/>' +
          P("M-.6 -110V-24", null, "#e8fbff", .6, ' class="av-pulse"');
        var poignee = '<rect x="-3.8" y="-17" width="7.6" height="5" rx="1" fill="url(#' + u + 'sbg)" stroke="#2b2f3a" stroke-width=".5"/>' + P("M-3.8 -14.6h7.6", null, "#2b2f3a", .5) +
          '<rect x="-3" y="-12" width="6" height="30" rx="1.2" fill="url(#' + u + 'sbg)" stroke="#2b2f3a" stroke-width=".5"/>' +
          [-7, -3, 1, 5, 9].map(function (y) { return '<rect x="-3.4" y="' + y + '" width="6.8" height="2.2" rx=".6" fill="#1c1d22"/>'; }).join("") +
          P("M-1.6 -11v4M0 -11v4M1.6 -11v4", null, "#2b2f3a", .5) + '<rect x="-3.6" y="17" width="7.2" height="4" rx="1.4" fill="url(#' + u + 'sbg)" stroke="#2b2f3a" stroke-width=".5"/>' + C(0, 19, 1.2, "#7b5cff", ' class="av-pulse"');
        var etin = [[-7, -60, 2.2], [6, -86, 1.8], [-5, -104, 1.6], [7, -40, 1.4]].map(function (q, i) { return scint(q[0], q[1], q[2], "#e8fbff", ' class="av-scint" style="animation-delay:' + (i * .35).toFixed(2) + 's"'); }).join("");
        return { derriere: '<g transform="translate(' + x + ' 268) rotate(-28)">' + bl + lame + etin + poignee + "</g>" };
      }
      case "m-gobelet": return { derriere: '<g transform="translate(' + x + ' 262)"><path d="M-9 -12H9L7 30Q7 34 3 34H-3Q-7 34 -7 30Z" fill="#a8e0d4" stroke="#3a8a7a" stroke-width="1.1"/>' + P("M9 -6Q17 -6 17 6Q17 16 8 16", null, "#3a8a7a", 2.6) +
        '<rect x="-10" y="-17" width="20" height="6" rx="2" fill="#e6ebf3" stroke="#7d889c" stroke-width="1"/>' + P("M3 -17L7 -34", null, "#ff8fbd", 2.2) + P("M-5 -8V30", null, "#fff", 2, ' opacity=".4"') + "</g>" };
      case "m-matcha": return { devant: '<g transform="translate(' + x + ' 268) rotate(-3)"><path d="M-8 -12H8L6 16H-6Z" fill="#eaf6ea" fill-opacity=".6" stroke="#7d889c" stroke-width=".9"/><path d="M-7.6 -4H7.6L6.7 8H-6.7Z" fill="#a8d080"/><path d="M-6.7 8H6.7L6 16H-6Z" fill="#fbf7ee"/>' +
        P("M-8 -12Q0 -21 8 -12Z", "#f4f6fa", "#9aa3b8", .8) + P("M2 -16L4 -30", null, "#5aa05a", 2) + '<rect x="-5" y="-2" width="3" height="3" rx=".6" fill="#fff" opacity=".7"/><rect x="1" y="1" width="3" height="3" rx=".6" fill="#fff" opacity=".7"/></g>' };
      case "m-dubai": return { devant: '<g transform="translate(' + x + ' 272) rotate(-10)"><rect x="-11" y="-6" width="22" height="13" rx="1.6" fill="#5a3218" stroke="#2e1608" stroke-width="1"/>' + P("M-11 -6H11V7H3L1 3-1 7H-11Z", "#6e3e1e") +
        P("M-3.6 -6V7M3.6 -6V7M-11 .5H11", null, "#3e2010", .8) + P("M11 -6L15 -3L13 3L15 8L11 7Z", "#5a3218", "#2e1608", .8) + P("M11 -5.4L13.6 -2.6L12 2.6L13.8 7L11 6.4Z", "#7cb342") + C(12.4, -1, .7, "#c5e1a5") + C(12.2, 4, .6, "#c5e1a5") + P("M-9 -4h6", null, "#a0602a", 1, ' opacity=".7"') + "</g>" };
      case "m-manette": return { devant: '<g transform="translate(' + x + ' 273)"><path d="M-14 -6Q-8 -9 0 -8Q8 -9 14 -6Q19 4 16 9Q12 12 8 6H-8Q-12 12 -16 9Q-19 4 -14 -6Z" fill="#2b2d34" stroke="#0c0d10" stroke-width="1"/>' +
        P("M-12 -1h5M-9.5 -3.5v5", null, "#c9ccd4", 1.4) + C(7, -3, 1.3, "#3cd67a") + C(10, -.5, 1.3, "#e4553f") + C(4, -.5, 1.3, "#38a8ff") + C(7, 2, 1.3, "#ffe14a") + C(-4, 3, 2.2, "#3a3d48", ' stroke="#0c0d10" stroke-width=".5"') + C(2, 3, 2.2, "#3a3d48", ' stroke="#0c0d10" stroke-width=".5"') + '<rect x="-2" y="-6" width="4" height="1.4" rx=".7" fill="#ff3cac" class="av-teinte"/></g>' };
      case "m-ballon": return { derriere: '<g transform="translate(' + x + ' 284)">' + C(0, 0, 15, "#fdfdfb", ' stroke="#2b2f3a" stroke-width="1.1"') + P("M0 -5l4.8 3.5-1.8 5.6h-6l-1.8-5.6z", "#1c1d22") +
        P("M0 -5V-14.5M4.8 -1.5L13.6 -4.6M3 4.1L8.6 12M-3 4.1L-8.6 12M-4.8 -1.5L-13.6 -4.6", null, "#2b2f3a", 1) + P("M-5 -15l-3 2 1 3 4-1zM12 -9l3 3-1 3-3-2zM-13 2l-1 4 3 2 1-4z", "#1c1d22") + C(-5, -6, 4, "#fff", ' opacity=".35"') + "</g>" };
      case "m-talkie": return { devant: '<g transform="translate(' + x + ' 268) rotate(4)"><rect x="-6" y="-16" width="12" height="28" rx="2.4" fill="#ffb02e" stroke="#8a5600" stroke-width="1"/><rect x="2.4" y="-27" width="2.6" height="12" rx="1.2" fill="#2b2f3a"/><rect x="-4" y="-12" width="8" height="7" rx="1" fill="#2b3a2a"/>' + P("M-3.4 -3h6.8M-3.4 0h6.8M-3.4 3h6.8", null, "#8a5600", 1) + C(-3, -14, .9, "#3cf08a") + "</g>" };
      case "m-baguette": return { devant: '<g transform="translate(' + x + ' 270) rotate(-28)"><rect x="-1.3" y="-30" width="2.6" height="36" rx="1.3" fill="#fbf3e6" stroke="#b9a78c" stroke-width=".6"/>' + P("M-1.3 -12h2.6M-1.3 -6h2.6", null, "#e0a400", 1) + etoile(0, -33, 7, "#ffd23f", ' stroke="#a87a00" stroke-width=".8"') + C(0, -33, 2, "#fff6c4") + "</g>" +
        scint(x + 22, 238, 3.4, "#fff6b0", ' class="av-scint"') + scint(x + 10, 228, 2.4, "#ffffff", ' class="av-scint" style="animation-delay:.6s"') + scint(x + 26, 252, 2, "#ffd1e4", ' class="av-scint" style="animation-delay:1.1s"') };
      case "m-gourde": return { derriere: '<rect x="' + (x - 7.5) + '" y="236" width="15" height="62" rx="5" fill="#c9b6f2" stroke="#6a4fb0" stroke-width="1.1"/><rect x="' + (x - 6.5) + '" y="230" width="13" height="8" rx="3" fill="#2b2f3a"/>' + P("M" + (x + 2) + " 230q8-6 4 6", null, "#2b2f3a", 1.6) + P("M" + (x - 4) + " 242v50", null, "#fff", 1.6, ' opacity=".4"') };
      case "m-clapet": return { devant: '<g transform="translate(' + x + ' 270) rotate(6)"><rect x="-7" y="-13" width="14" height="26" rx="4" fill="#cfc4ef" stroke="#5a4a8a" stroke-width="1"/>' + P("M-7 0H7", null, "#5a4a8a", 1) +
        '<rect x="-5" y="-11" width="10" height="9.4" rx="2" fill="#16182a"/>' + C(-2.4, -8.6, 1.6, "#2b2f3a", ' stroke="#8a94a8" stroke-width=".5"') + C(1.4, -8.6, 1.6, "#2b2f3a", ' stroke="#8a94a8" stroke-width=".5"') + '<rect x="-3.4" y="-5.6" width="6.8" height="2.2" rx="1.1" fill="#3cf08a" opacity=".85"/>' + P("M-5 3.4h10", null, "#fff", 1.2, ' opacity=".5"') + "</g>" };
      case "m-phone": return { devant: '<g transform="translate(' + x + ' 268) rotate(6)"><rect x="-8" y="-17" width="16" height="33" rx="3.6" fill="#ffb8d2" stroke="#c43c76" stroke-width="1"/>' +
        '<rect x="-6" y="-15" width="9.6" height="10" rx="2.6" fill="#f2a0c0" stroke="#c43c76" stroke-width=".6"/>' + C(-3.4, -12.4, 1.9, "#1c1c22", ' stroke="#b8bfcc" stroke-width=".6"') + C(-3.4, -7.6, 1.9, "#1c1c22", ' stroke="#b8bfcc" stroke-width=".6"') + C(.8, -10, 1.9, "#1c1c22", ' stroke="#b8bfcc" stroke-width=".6"') + C(1.2, -14, .7, "#fff8d6") +
        P("M-4 8l1.6-1.6 1.6 1.6-1.6 1.6z", "#fff") + C(3, 6, 1.4, "#fff") + "</g>" + P("M" + (x + 7) + " 282q4 8 1 16", null, "#c9cfd8", 1) + etoile(x + 8, 300, 3, "#ffd23f", ' stroke="#a87a00" stroke-width=".5"') + C(x + 8.6, 293.6, 1.8, "#6fd0ff") + C(x + 7.6, 289, 1.5, "#ff6fb5") };
      case "m-jetable": return { devant: '<g transform="translate(' + x + ' 272) rotate(-6)"><rect x="-10" y="-8" width="20" height="15" rx="2" fill="#ffd23f" stroke="#a87a00" stroke-width="1"/><rect x="-10" y="-8" width="20" height="5" fill="#2fa35b"/>' + C(2, 1, 4, "#1c1c22", ' stroke="#9aa3b8" stroke-width="1"') + C(2.8, .2, 1.2, "#6a7a9a") + '<rect x="-8" y="-6.5" width="4" height="2" fill="#fff"/></g>' };
      case "m-console": return { devant: '<g transform="translate(' + x + ' 272) rotate(-4)"><rect x="-19" y="-8" width="38" height="17" rx="7" fill="#2b2f3a" stroke="#111216" stroke-width="1"/><rect x="-10.5" y="-6" width="21" height="12" rx="1.5" fill="#0e1016"/>' +
        '<rect x="-9.5" y="-5" width="19" height="10" rx="1" fill="#3a7ad8"/>' + P("M-9.5 2l5-4 4 3 5-5 5 4V5h-19z", "#3cd67a", null, 0, ' opacity=".9"') + C(5, -2.4, 1.4, "#ffe14a") +
        P("M-16 -1h4M-14 -3v4", null, "#c9ccd4", 1.3) + C(14, -2.4, 1.3, "#e4553f") + C(16, .4, 1.3, "#3cd67a") + C(12, .4, 1.3, "#38a8ff") + C(-14, 4.6, 1.8, "#4a5060") + C(14, 4.6, 1.8, "#4a5060") + "</g>" };
    }
    return {};
  }
  /* =========================================================
     LOT 5 (objets) : finitions posées par-dessus les dessins de base
     (sacs, breloques, objets tenus) — mêmes repères que les fonctions d'origine
     ========================================================= */
  var PQF = ' stroke-dasharray="1.2 .9"';
  function sac(id, u, B) {
    var r = sac0(id, u, B), epD = pt(1, [B.sh - 9, 127]), hanG = pt(-1, [B.wa + 1, 230]), f = "";
    switch (id) {
      case "sa-banane": { /* zip à dents, tirette, poche avant surpiquée, boucle de sangle, reflet nylon */
        var x0 = X(-1, 22) - 4, bx = (X(1, B.sh - 9) + X(-1, B.wa - 2)) / 2, by = (127 + 214) / 2;
        f = P("M" + (x0 + 4) + " 165H" + (x0 + 32), null, "#0e1014", 1.8) + P("M" + (x0 + 4) + " 165H" + (x0 + 32), null, "#9aa3b8", .9, ' stroke-dasharray=".5 .5"') +
          '<rect x="' + (x0 + 31.4) + '" y="165.6" width="2.4" height="5" rx="1" fill="#c9cfd8" stroke="#5a6070" stroke-width=".4"/>' + P("M" + (x0 + 3) + " 168.4Q" + (x0 + 20) + " 170.6 " + (x0 + 37) + " 168.4", null, "#555b6a", .5, PQF) +
          P("M" + (x0 + 5) + " 161.6Q" + (x0 + 20) + " 160.2 " + (x0 + 35) + " 161.6", null, "#fff", .9, ' opacity=".3" stroke-linecap="round"') +
          '<rect x="' + (bx - 3.4) + '" y="' + (by - 2.4) + '" width="6.8" height="4.8" rx="1" fill="#1c1d22" stroke="#000" stroke-width=".5" transform="rotate(-62 ' + bx + " " + by + ')"/>' + P("M" + (bx - 1.6) + " " + by + "h3.2", null, "#5a6070", .6, ' transform="rotate(-62 ' + bx + " " + by + ')"');
        break;
      }
      case "sa-mini": { /* sac matelassé : losanges piqués, chaîne dorée, fermoir tournant, rabat surpiqué */
        var mx = X(-1, B.wa + 12), dd = "M" + mx + " 232h26a4 4 0 0 1 4 4v16a6 6 0 0 1-6 6h-22a6 6 0 0 1-6-6v-16a4 4 0 0 1 4-4z", q = "";
        for (var k = -6; k < 10; k++) q += "M" + (mx - 6 + k * 5) + " 230l14 30M" + (mx + 8 + k * 5) + " 230l-14 30";
        var p0 = epD.split(" ").map(Number), p1 = hanG.split(" ").map(Number);
        f = '<clipPath id="' + u + 'smq"><path d="' + dd + '"/></clipPath><g clip-path="url(#' + u + 'smq)">' + P(q, null, "#6a4fb0", .5, ' opacity=".55"') + P(q.replace(/M(-?[\d.]+)/g, function (m, a) { return "M" + (+a + .6); }), null, "#fff", .4, ' opacity=".35"') + "</g>" +
          P("M" + (mx + 1) + " 240.8h24", null, "#ece4ff", .4, PQF) + maillons(p0, [(p0[0] + p1[0]) / 2 + 2, (p0[1] + p1[1]) / 2 + 4], p1, 40, .8, .55, "#ffd76a", "#8a5a00", .4) +
          C(mx + 13, 244, 2.6, "#ffd76a", ' stroke="#8a5a00" stroke-width=".5"') + '<rect x="' + (mx + 12.2) + '" y="242.2" width="1.6" height="3.6" rx=".5" fill="#c99a10"/>' + C(mx + 12.4, 243, .5, "#fff");
        break;
      }
      case "sa-dos": { /* sac à dos : bretelles surpiquées, boucles de réglage, sangle de poitrine à clip */
        f = [-1, 1].map(function (o) { var dd2 = "M" + pt(o, [16, 124]) + "Q" + pt(o, [B.sh - 6, 130]) + " " + pt(o, [B.sh - 12, 176]); return P(dd2, null, "#e8fff6", .45, PQF + ' opacity=".9"') +
            '<rect x="' + (X(o, B.sh - 12) - 3.4) + '" y="172" width="6.8" height="3.6" rx="1" fill="#1c1d22"/>' + P("M" + (X(o, B.sh - 12) - 2) + " 173.8h4", null, "#5a6070", .6); }).join("") +
          '<rect x="114" y="147.4" width="12" height="5.2" rx="1.6" fill="#1c1d22" stroke="#000" stroke-width=".4"/>' + P("M116 150h8M120 147.4v5.2", null, "#5a6070", .5) + C(120, 150, .8, "#5fd0a4");
        break;
      }
      case "sa-sacoche": { /* sacoche : poche zippée, tirette, surpiqûres, écusson caoutchouc, sangle à boucle */
        var sx = X(-1, 20) - 10;
        f = P("M" + (sx + 1.6) + " 160H" + (sx + 20.4) + "V173.4H" + (sx + 1.6) + "Z", null, "#4a4e5a", .45, PQF) + P("M" + (sx + 2) + " 163H" + (sx + 20), null, "#0c0d10", 1.6) + P("M" + (sx + 2) + " 163H" + (sx + 20), null, "#8a8e9a", .6, ' stroke-dasharray=".5 .5"') +
          '<rect x="' + (sx + 4) + '" y="163.4" width="1.8" height="4" rx=".6" fill="#c9cfd8"/>' + P("M" + (sx + 2) + " 159.4H" + (sx + 20), null, "#fff", .7, ' opacity=".25"') +
          '<rect x="' + (sx + 13) + '" y="168" width="6" height="4" rx="1" fill="#3a3d48"/>' + P("M" + (sx + 14.4) + " 169.4h3.2M" + (sx + 15.2) + " 169.4v2M" + (sx + 16.8) + " 169.4v1.8", null, "#c9cfd8", .4);
        break;
      }
    }
    if (f) r.av = (r.av || "") + f;
    return r;
  }
  /* plusieurs sacs : sac à dos d'abord, sac en bandoulière par-dessus */
  function sacs(v, u, B) {
    var t = { arr: "", av: "" };
    ranger("sac", ids(v)).forEach(function (id) { var r = sac(id, u, B); t.arr += r.arr || ""; t.av += r.av || ""; });
    return t;
  }
  function breloque(id, u, B) {
    var r = breloque0(id, u, B);
    if (!r) return r;
    var x = X(1, B.hi - 3), y = 262, f = "";
    /* anneau brisé double + maillons jusqu'à la breloque */
    f += C(0, 0, 2.6, "none", ' stroke="#7d889c" stroke-width=".4"') + C(-.4, -.3, 2.2, "none", ' stroke="#eef1f6" stroke-width=".4"') + maillons([0, 2.6], [0, 5.3], [0, 8], 3, .7, .5, "#eef1f6", "#7d889c", .4);
    switch (id) {
      case "q-pi": f += '<text x="0" y="16" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-size="17" font-weight="700" fill="none" stroke="#ffd1e8" stroke-width=".5" opacity=".8" transform="translate(-.5 -.5)">π</text>'; break;
      case "q-nuage": f += P("M-7 20.6Q0 22.4 8 20.6", null, "#c3c8d4", .45, PQF) + P("M-6 12.6q2 -2 4 -1M1 10.6q3 -1.4 5 .6", null, "#fff", 1, ' opacity=".9" stroke-linecap="round"') + E(5.5, 19.5, 1.6, 1, "#ff9fc0"); break;
      case "q-monstre": { var poils = ""; for (var k = 0; k < 18; k++) { var a = k * .35, rr = 5 + (k % 3) * 1.2; poils += "M" + (Math.cos(a) * rr).toFixed(1) + " " + (18 + Math.sin(a) * rr).toFixed(1) + "l" + (Math.cos(a + .5) * 1.4).toFixed(1) + " " + (Math.sin(a + .5) * 1.4).toFixed(1); }
        f += '<g class="av-balance">' + P(poils, null, "#a07a54", .6, ' stroke-linecap="round"') + C(1.2, 15.6, .6, "#fff") + "</g>"; break; }
      case "q-etoile": f += etoile(0, 18, 9, "none", ' stroke="#fff3b0" stroke-width=".5" transform="translate(-.4 -.4)"') + P("M0 18L0 9M0 18L8.6 15.2M0 18L5.3 25.3M0 18L-5.3 25.3M0 18L-8.6 15.2", null, "#c88a00", .4, ' opacity=".7"') + C(-2, 14, .8, "#fff"); break;
      case "q-monstreor": f += '<g class="av-balance">' + C(0, 18, 7.8, "none", ' stroke="#fff3b0" stroke-width=".5" stroke-dasharray="4 8"') + C(1.2, 15.6, .6, "#fff") + "</g>"; break;
      case "q-top1": f += '<g class="av-balance">' + P("M0 9.4L7.6 13V21.8Q7.6 28 0 30.8Q-7.6 28 -7.6 21.8V13Z", null, "#a87a00", .4, PQF) + P("M-5 13.4L-1 11.8", null, "#fff", .9, ' stroke-linecap="round" opacity=".8"') + "</g>"; break;
    }
    return r.replace(/<\/g>$/, f + "</g>");
  }
  function tenu(id, u, B) {
    var r = tenu0(id, u, B), x = X(-1, B.sh + 6.5), f = "", place = "devant";
    function g(ty, rot, inner) { return '<g transform="translate(' + x + " " + ty + ")" + (rot ? " rotate(" + rot + ")" : "") + '">' + inner + "</g>"; }
    function gouttes(l) { return l.map(function (q) { return P("M" + q[0] + " " + q[1] + "q.7 1.2 0 1.8q-.7 -.6 0 -1.8z", "#fff", null, 0, ' opacity=".8"'); }).join(""); }
    switch (id) {
      case "m-gobelet": place = "derriere"; /* gobelet XXL : glaçons, buée, graduations, couvercle cranté, paille rayée */
        f = g(262, 0, P("M-8 -4h3M-8 4h3M-8 12h3M-8 20h3", null, "#3a8a7a", .6, ' opacity=".7"') + '<rect x="-4" y="-8" width="6" height="5" rx="1.2" fill="#fff" opacity=".45" stroke="#7ac4b4" stroke-width=".3"/><rect x="1" y="-2" width="5" height="5" rx="1.2" fill="#fff" opacity=".4" stroke="#7ac4b4" stroke-width=".3"/>' +
          gouttes([[4, 6], [-2, 14], [5, 20], [-4, 24]]) + P("M-9.6 -14h19.2", null, "#9aa3b8", .5, ' stroke-dasharray=".6 .6"') + P("M3 -17L7 -34", null, "#fff", 2.2, ' stroke-dasharray="1.6 1.6" opacity=".7"') + P("M10 -4Q15 -3.6 15 4", null, "#7ac4b4", .8, ' opacity=".7"')); break;
      case "m-matcha": /* matcha glacé : dégradé lait/thé ondulé, glaçons, buée, dôme brillant */
        f = g(268, -3, P("M-7.4 -4.2Q-3.6 -2.6 0 -4.2T7.4 -4.2", null, "#7aa860", .8) + P("M-6.6 8.2Q-3 6.8 0 8.4T6.6 8.2", null, "#d6e8c0", .9) + '<rect x="-4.6" y="4" width="3.6" height="3.4" rx=".8" fill="#fff" opacity=".55" stroke="#c9d6c0" stroke-width=".3"/>' +
          gouttes([[-5, 10], [4.6, 12], [3, -1]]) + P("M-6 -14.6Q0 -19 6 -14.6", null, "#fff", .8, ' opacity=".8"') + P("M3.5 -16.6L4.7 -26", null, "#8ac88a", .6, ' opacity=".8"')); break;
      case "m-dubai": /* chocolat de Dubaï : carrés en relief, éclats de pistache, filaments de kadayif, papier doré plié */
        f = g(272, -10, P("M-10.4 -5.4H-4.2V0H-10.4ZM-3 -5.4H3V0H-3Z", null, "#8a5a32", .6, ' opacity=".8"') + P("M11 -5.6L13.4 -2.6M11 6.6L13.6 6.8", null, "#3e2010", .4) +
          P("M11.4 -3.6l1.6 .4M11.6 -1.6l1.4 .6M11.4 1l1.8 0M11.6 3.4l1.4 .8M11.4 5.4l1.4 .4", null, "#e0c070", .5) + C(-7, 4, .5, "#9ccc65") + C(-3, 5, .4, "#9ccc65") + C(6, 3.6, .5, "#9ccc65") +
          P("M-11 7L-13 9.6L-1 9.4L-1 7", "#e0b040", "#8a6400", .5) + P("M-12 8.8L-2 8.6", null, "#fff6c8", .4)); break;
      case "m-manette": /* manette : gâchettes, sticks à picots, barre lumineuse, reflet de la coque */
        f = g(273, 0, P("M-14 -7.4Q-10 -9.6 -6 -8.4M14 -7.4Q10 -9.6 6 -8.4", null, "#4a4e5a", 1.6, ' stroke-linecap="round"') + C(-4, 3, 1.3, "none", ' stroke="#5a5e6c" stroke-width=".4"') + C(2, 3, 1.3, "none", ' stroke="#5a5e6c" stroke-width=".4"') +
          P("M-3 -7.2h6", null, "#38c8ff", 1, ' class="av-teinte"') + P("M-13 -4Q-8 -7 -2 -6.6", null, "#fff", .8, ' opacity=".25" stroke-linecap="round"')); break;
      case "m-ballon": place = "derriere"; /* ballon : coutures piquées, ombre de volume, reflet */
        f = g(284, 0, P("M0 -5V-14.5M4.8 -1.5L13.6 -4.6M3 4.1L8.6 12M-3 4.1L-8.6 12M-4.8 -1.5L-13.6 -4.6", null, "#9aa3b8", .4, ' stroke-dasharray=".8 .7" transform="translate(.7 .5)"') +
          '<circle r="15" fill="url(#' + u + 'S)"/>' + P("M6 10Q12 4 13 -3", null, "#000", 2, ' opacity=".08" stroke-linecap="round"')); break;
      case "m-talkie": /* talkie : grille du haut-parleur, bouton PTT, molette, anneaux d'antenne, LED */
        var gr = ""; for (var ky = 0; ky < 3; ky++) for (var kx = 0; kx < 4; kx++) gr += C(-3 + kx * 2, 1 + ky * 2, .45, "#5a3a00");
        f = g(268, 4, gr + '<rect x="-7.4" y="-10" width="1.6" height="6" rx=".6" fill="#2b2f3a"/>' + P("M2.4 -24h2.6M2.4 -21h2.6", null, "#5a6070", .6) + '<rect x="-4.6" y="-21" width="2.6" height="5" rx="1" fill="#2b2f3a"/>' + P("M-4.2 -19.6h1.8M-4.2 -18h1.8", null, "#5a6070", .4) +
          C(-2.6, -14, .6, "#3cf08a", ' class="av-pulse"') + P("M-3.4 -11.2h6.8", null, "#3cf08a", .5, ' opacity=".7"') + P("M-5 -14.6V10", null, "#fff", .8, ' opacity=".3"')); break;
      case "m-baguette": /* baguette : ruban en spirale, facettes de l'étoile, embout doré */
        f = g(270, -28, P("M-1.3 -28l2.6 3M-1.3 -24l2.6 3M-1.3 -20l2.6 3M-1.3 -2l2.6 3M-1.3 2l2.6 3", null, "#ff9fd0", .8) + P("M0 -33L0 -40M0 -33L6.6 -35M0 -33L4.1 -27.3M0 -33L-4.1 -27.3M0 -33L-6.6 -35", null, "#c88a00", .4, ' opacity=".7"') +
          '<rect x="-1.6" y="4" width="3.2" height="2.6" rx=".6" fill="#ffd76a" stroke="#a87a00" stroke-width=".3"/>' + C(-1.6, -36, .7, "#fff")); break;
      case "m-gourde": place = "derriere"; /* gourde XXL : graduations, niveau d'eau, autocollants, anse de bouchon */
        f = P("M" + (x - 7) + " 252h4M" + (x - 7) + " 264h4M" + (x - 7) + " 276h4M" + (x - 7) + " 288h4", null, "#6a4fb0", .6) + '<rect x="' + (x - 7) + '" y="258" width="14" height="39" rx="4" fill="#8a6ad8" opacity=".22"/>' + P("M" + (x - 7) + " 258q3.5 -1.2 7 0t7 0", null, "#fff", .6, ' opacity=".7"') +
          etoile(x + 3, 248, 2.4, "#ffd23f", ' stroke="#a87a00" stroke-width=".3"') + C(x - 2, 290, 2.4, "#ff6fa5", ' stroke="#fff" stroke-width=".6"') + P("M" + (x - 3.2) + " 289.2h2.4M" + (x - 2.8) + " 289.2v2M" + (x - 1.6) + " 289.2v1.8", null, "#fff", .4) +
          P("M" + (x - 6.5) + " 233h13M" + (x - 6.5) + " 235h13", null, "#4a4e5a", .4); break;
      case "m-clapet": /* smartphone pliant : charnière, double capteur photo cerclé, petit écran d'heure */
        f = g(270, 6, '<rect x="-7.4" y="-1" width="14.8" height="2" rx="1" fill="#b8acdf" stroke="#5a4a8a" stroke-width=".4"/>' + P("M-5 0h10", null, "#5a4a8a", .3, ' stroke-dasharray=".6 .6"') +
          C(-2.4, -8.6, .8, "#3a4a6a") + C(1.4, -8.6, .8, "#3a4a6a") + C(-2.7, -8.9, .3, "#fff") + C(1.1, -8.9, .3, "#fff") + P("M-4.6 -12.2Q0 -13 4.6 -12.2", null, "#fff", .5, ' opacity=".4"') + P("M-7 3V12", null, "#fff", .7, ' opacity=".3"')); break;
      case "m-phone": /* smartphone à coque : objectifs à reflets, flash, bord brillant, autocollant cœur */
        f = g(268, 6, C(-3.8, -12.8, .6, "#fff", ' opacity=".7"') + C(-3.8, -8, .6, "#fff", ' opacity=".7"') + C(.4, -10.4, .6, "#fff", ' opacity=".7"') + C(1.6, -13.4, .7, "#fff6c8") +
          P("M-1.6 -1.4C-3.2 -3.4 -5.6 -1.6 -3.4 .6L-1.6 2.2L.2 .6C2.4 -1.6 0 -3.4 -1.6 -1.4Z", "#fff", "#c43c76", .3) + P("M-7.4 -14V13", null, "#fff", .7, ' opacity=".4"')); break;
      case "m-jetable": /* appareil jetable : molette crantée, viseur, flash, déclencheur, compteur */
        f = g(272, -6, '<rect x="-9" y="-6.6" width="5" height="3.2" rx=".4" fill="#e8f7ff" stroke="#1a3a2a" stroke-width=".3"/><rect x="4.6" y="-6.6" width="3.6" height="2.6" rx=".4" fill="#1c1c22"/>' + P("M-8 -9.4h5", null, "#1c1c22", 1.6) +
          P("M-7.6 -9.4v-.6M-6.6 -9.4v-.6M-5.6 -9.4v-.6M-4.6 -9.4v-.6", null, "#5a6070", .3) + '<rect x="6" y="-9.6" width="3" height="1.6" rx=".5" fill="#e4553f"/>' + P("M-8.6 3.6h5M-8.6 5.2h3.6", null, "#7a5a00", .5) + C(1.2, .2, 1.1, "#3a4a6a") + C(.8, -.2, .4, "#fff")); break;
      case "m-console": /* console : reflet d'écran, grilles de haut-parleurs, gâchettes, LED */
        f = g(272, -4, P("M-9 -4.6L-4 -4.6L-8 4", "#fff", null, 0, ' opacity=".18"') + [-17.4, -16.2, -15].map(function (q) { return C(q, 5.2 - (q + 17.4) * .2, .3, "#111216"); }).join("") + C(17, 5, .3, "#111216") + C(15.8, 5.6, .3, "#111216") +
          P("M-16 -8.6Q-12 -9.6 -8 -8.6M16 -8.6Q12 -9.6 8 -8.6", null, "#4a5060", 1.4, ' stroke-linecap="round"') + C(-12, -6.2, .45, "#3cf08a", ' class="av-pulse"')); break;
    }
    if (f) r[place] = (r[place] || "") + f;
    return r;
  }

  /* =========================================================
     LA CARTE « MON AVATAR » (en haut de la page Exercices)
     ========================================================= */
  var BARRE = null, AVANT = null;
  /* =========================================================
     MATIÈRES (v30) — jean, cuir, satin
     Le tissu est calculé point par point, comme un petit relief : volume du membre + plis (genou, entrejambe, coude,
     cheville, taille), puis éclairé par la même lumière que le reste (en haut à gauche). La matière décide de la réponse :
       jean  : mat, usé sur les arêtes et les cuisses, grain de sergé, coutures qui froncent ;
       cuir  : sombre, reflets nets sur les plis, grain fin ;
       satin : plis larges et souples, grands reflets qui coulent.
     Une image JPEG par vêtement, calculée une seule fois puis gardée (MAT_CACHE). Aucun filtre SVG.
     ========================================================= */
  var MAT_CACHE = {}, MATIERE = "", K_MAT = 2;
  var LUM_M = (function () { var a = [-.52, -.5, .69], h = [a[0], a[1], a[2] + 1], n = Math.sqrt(h[0] * h[0] + h[1] * h[1] + h[2] * h[2]); return { l: a, h: [h[0] / n, h[1] / n, h[2] / n] }; })();
  /* un pli : de a à b, creusé de « f » sur le côté, largeur w, hauteur h ; le versant du bas est plus raide */
  function pliM(H, R, a, b, f, w, h) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, m = Math.abs(f) + 2.4 * w;
    var x0 = Math.max(0, Math.floor((Math.min(a[0], b[0]) - m - R.x) * K_MAT)), x1 = Math.min(R.W - 1, Math.ceil((Math.max(a[0], b[0]) + m - R.x) * K_MAT));
    var y0 = Math.max(0, Math.floor((Math.min(a[1], b[1]) - m - R.y) * K_MAT)), y1 = Math.min(R.H - 1, Math.ceil((Math.max(a[1], b[1]) + m - R.y) * K_MAT));
    for (var j = y0; j <= y1; j++) for (var i = x0; i <= x1; i++) {
      var px = R.x + i / K_MAT - a[0], py = R.y + j / K_MAT - a[1], t = (px * ux + py * uy) / L;
      if (t <= 0 || t >= 1) continue;
      var e = 4 * t * (1 - t), v = (py * ux - px * uy) * (ux < 0 ? -1 : 1) - f * e, q = v / (v > 0 ? w * .62 : w);
      if (q > 2.4 || q < -2.4) continue;
      H[j * R.W + i] += h * Math.sqrt(e) * e * Math.exp(-q * q);
    }
  }
  /* bruit doux : table de hasard tirée une seule fois (toujours la même), lue avec interpolation */
  var TAB_M = null;
  function bruitM(x, y, g) {
    if (!TAB_M) { var h = hasardM(2027); TAB_M = new Float32Array(16384); for (var z = 0; z < 16384; z++) TAB_M[z] = h(); }
    x += g * 37.3; y += g * 11.7; var i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = (j & 127) << 7, b = ((j + 1) & 127) << 7, c = i & 127, d = (i + 1) & 127; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    var t = TAB_M[a + c] * (1 - u) + TAB_M[a + d] * u; return t + (TAB_M[b + c] * (1 - u) + TAB_M[b + d] * u - t) * v;
  }
  /* mat : jean | cuir | satin ; R : { x, y, l, h } en unités ; larg(x, y) → [−1..1 en travers du membre] ; plis : fonction qui pose les plis ; o : couleur, délavage… */
  function matiere(d, cle, mat, R, col, travers, plis, o) {
    cle = mat + col + cle; if (MAT_CACHE[cle] !== undefined) return MAT_CACHE[cle];
    o = o || {}; var v = document.createElement("canvas"), W = R.W = Math.round(R.l * K_MAT), Ht = R.H = Math.round(R.h * K_MAT), g = v.getContext && v.getContext("2d", { willReadFrequently: true });
    if (!g) return (MAT_CACHE[cle] = "");
    v.width = W; v.height = Ht;
    /* on ne calcule que les points couverts par le vêtement */
    g.fillStyle = g.strokeStyle = col; g.setTransform(K_MAT, 0, 0, K_MAT, -R.x * K_MAT, -R.y * K_MAT);
    var ch = new Path2D(d); g.clearRect(R.x, R.y, R.l, R.h); g.lineWidth = 2.5; g.fill(ch); g.stroke(ch); g.setTransform(1, 0, 0, 1, 0, 0);
    var im = g.getImageData(0, 0, W, Ht), D = im.data, H = new Float32Array(W * Ht), n, i, j, c = hex(col), jean = mat === "jean", cuir = mat === "cuir", lum = (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255;
    plis(function (a, b, f, w, h) { pliM(H, R, a, b, f, w, h); });
    /* ondulations de fond : fines pour le jean, longues pour le satin */
    var fx = jean ? .16 : cuir ? .12 : .085, fy = jean ? .1 : cuir ? .075 : .032, fa = jean ? 1.1 : cuir ? 1.5 : 2.2;
    for (j = 0, n = 0; j < Ht; j++) for (i = 0; i < W; i++, n++) if (D[(n << 2) + 3] || D[(n << 2) + 7] || (n > W && D[((n - W) << 2) + 3])) H[n] += fa * bruitM((R.x + i / K_MAT) * fx + (R.y + j / K_MAT) * .02, (R.y + j / K_MAT) * fy, 3);
    var L = LUM_M.l, Hh = LUM_M.h, us = jean ? melange(col, lum < .3 ? "#8d95a3" : "#dfeaf8", .62) : col, cu = hex(us);
    var te = cuir ? hex(melange(col, lum < .2 ? "#dfe6f5" : "#ffe9cf", .86)) : hex(melange(col, "#ffffff", .74)), mi = hex(teinte(melange(col, rgb(c.map(function (q) { return q + (q - lum * 255) * .5; })), .8), .3)), pr = hex(teinte(col, -.62));
    for (j = 0, n = 0; j < Ht; j++) {
      var y = R.y + j / K_MAT;
      for (i = 0; i < W; i++, n++) {
        if (!D[(n << 2) + 3]) { D[n << 2] = c[0]; D[(n << 2) + 1] = c[1]; D[(n << 2) + 2] = c[2]; D[(n << 2) + 3] = 255; continue; }
        var x = R.x + i / K_MAT, u = travers(x, y); u = u < -1 ? -1 : u > 1 ? 1 : u;
        var hx = (H[n + (i < W - 1 ? 1 : 0)] - H[n - (i ? 1 : 0)]) * K_MAT * .5, hy = (H[n + (j < Ht - 1 ? W : 0)] - H[n - (j ? W : 0)]) * K_MAT * .5;
        var nx = u * .86 - hx, ny = -hy - .04, nz = Math.sqrt(1 - .74 * u * u), k = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz); nx *= k; ny *= k; nz *= k;
        var df = nx * L[0] + ny * L[1] + nz * L[2], sp = nx * Hh[0] + ny * Hh[1] + nz * Hh[2], r, q, s, a, b;
        if (df < 0) df = 0; if (sp < 0) sp = 0;
        var p = n << 2;
        if (jean) {
          /* usure : cuisses, genoux et arêtes des plis */
          a = (o.use ? o.use(x, y, u) : 0) + Math.max(0, H[n] - fa * .5) * (o.arete || .16) ; a *= .75 + .5 * bruitM(x * .55, y * .22, 9); a = a > .85 ? .85 : a;
          /* sergé en biais, fils irréguliers, couture de côté qui fronce */
          b = ((x * .8 + y * .62) * .82) % 1; b = (b < .5 ? 1 : -1) * .045 + (bruitM(x * 2.1, y * .5, 5) - .5) * .13 + (bruitM(x * K_MAT, y * K_MAT, 7) - .5) * .11;
          s = Math.abs(u); if (s > .78) b += Math.sin(y * 1.55 + 3 * bruitM(1, y * .2, 2)) * .1 * Math.min(1, (s - .78) / .12);
          r = (.5 + .66 * df) * (1 + b);
          for (q = 0; q < 3; q++) D[p + q] = Math.min(255, (c[q] + (cu[q] - c[q]) * a) * r);
        } else if (cuir) {
          var gr = 1 + (bruitM(x * 1.7, y * 1.7, 11) - .5) * .5;
          s = Math.pow(sp, 34) * .95 * gr + Math.pow(sp, 7) * .17; b = nx * .78 + ny * .1 + nz * .28; b = b > 0 ? Math.pow(b, 9) * .3 * gr : 0;
          r = .34 + .74 * df; s = Math.min(1, s * (o.brillant || 1)); 
          for (q = 0; q < 3; q++) { a = c[q] * r; D[p + q] = Math.min(255, a + (te[q] - a) * s + (te[q] - a) * b * (1 - s)); }
        } else {
          /* satin : passe du profond au vif, puis au presque blanc ; second reflet doux côté ombre */
          s = Math.pow(sp, 5.5); b = nx * .74 - ny * .12 + nz * .42; b = b > 0 ? Math.pow(b, 7) * .5 : 0; r = Math.min(1, .16 + .9 * df);
          for (q = 0; q < 3; q++) { a = pr[q] + (c[q] * 1.06 - pr[q]) * r; a += (mi[q] - a) * Math.min(1, b + s * .55); D[p + q] = Math.min(255, a + (te[q] - a) * s * s * s * (o.brillant || .62)); }
        }
        D[p + 3] = 255;
      }
    }
    g.putImageData(im, 0, 0);
    return (MAT_CACHE[cle] = v.toDataURL("image/jpeg", .88));
  }
  function imageM(d, R, src) {
    if (!src) return ""; var id = "mt" + (++NCOUT) + "_" + UID;
    return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')"><image x="' + R.x + '" y="' + R.y + '" width="' + R.l + '" height="' + R.h + '" preserveAspectRatio="none" href="' + src + '"/></g>';
  }
  function hasardM(g) { return function () { g = (g * 16807) % 2147483647; return g / 2147483647; }; }

  /* ---- buste et manches ---- */
  function matBuste(d, G, B, mat, col, ourlet, o) {
    var R = { x: 66, y: 114, l: 108, h: ourlet - 110 }, c = [[B.sh - 9, 163], [B.wa + 2.5, 218], [B.hi + 1.5, ourlet]], sat = mat === "satin", cu = mat === "cuir";
    function dl(y) { if (y <= 163) return B.sh - 7; for (var j = 0; j < 2; j++) if (y <= c[j + 1][1]) return c[j][0] + (c[j + 1][0] - c[j][0]) * (y - c[j][1]) / (c[j + 1][1] - c[j][1]); return c[2][0]; }
    return imageM(d, R, matiere(d, "bu" + B.sh + ourlet, mat, R, col, function (x, y) { var u = (x - 120) / dl(y); var t = Math.max(0, Math.min(1, (y - 122) / 44)); return u * (.74 + .26 * t * t * (3 - 2 * t)); }, function (p) {
      var r = hasardM(77), a = cu ? 2.5 : 1.9, q, y;
      /* jamais de plis symétriques sur la poitrine : ils dessineraient des muscles. Le tissu tombe des épaules, en biais. */
      if (o && o.ajuste) { [-22, -11, 11, 22].forEach(function (z) { p([120 + z, 132], [120 + z * .8, ourlet + 6], z * .1, 1.3, 1.1); }); return; }
      if (sat) {
        p([X(-1, B.sh - 12), 128], [X(-1, 10), ourlet + 30], 5, 5.5, 5); p([X(-1, 22), 124], [X(1, 6), ourlet + 24], 4, 5, 3.6); p([X(1, 14), 126], [X(1, B.hi - 6), ourlet + 26], -5, 6, 5); p([X(1, B.sh - 12), 134], [X(1, B.hi - 1), ourlet + 20], 3, 4, 3.4);
        [[-1, 226, 13], [1, 219, 9], [1, 234, 15], [-1, 238, 10]].forEach(function (z) { p([X(z[0], B.wa + 5), z[1]], [X(z[0], z[2]), z[1] + 7], 3, 3.4, 2.6); });
        return;
      }
      p([X(-1, B.sh - 9), 165], [X(1, 2), 196], 5, 3, a); p([X(-1, B.sh - 10), 177], [X(-1, 9), 204], 4, 2.6, a * .8); p([X(1, B.sh - 9), 163], [X(1, 17), 184], 3, 2.6, a * .8); p([X(1, B.sh - 11), 179], [X(1, 5), 216], 4, 3, a * .9);
      [-1, 1].forEach(function (s) { for (q = 0; q < 4; q++) { y = 207 + q * 11 + r() * 5 + (s > 0 ? 5 : 0); p([X(s, B.wa + 4), y], [X(s, 4 + r() * 14), y + 6 - r() * 9], 3 + r() * 2, 2 + r() * 1.4, a * (.6 + r() * .45)); } });
      if (ourlet > 240) p([X(-1, B.hi), ourlet - 12], [X(1, B.hi), ourlet - 11], 3, 3, a * .8);
    }, o));
  }
  function matManches(d, G, B, mat, col, fin, large, o) {
    var R = { x: 47, y: 118, l: 146, h: fin - 112 }, sat = mat === "satin", cu = mat === "cuir", L = large || 0;
    var y8 = -1, e8, i8;
    function bord(l, y) { for (var j = 0; j < l.length - 1; j++) if (y <= l[j + 1][1] || j === l.length - 2) { var t = (y - l[j][1]) / (l[j + 1][1] - l[j][1]); return l[j][0] + (l[j + 1][0] - l[j][0]) * Math.max(0, t); } }
    return imageM(d, R, matiere(d, "ma" + B.sh + fin + "_" + L, mat, R, col, function (x, y) {
      var s = x < 120 ? -1 : 1, k = Math.abs(x - 120), e, i; if (y !== y8) { y8 = y; e8 = bord(G.brasExt, y) + 1.6 + L; i8 = (y < 163 ? B.sh - 13 : bord(G.brasInt, y)) - 1.6 - L; } e = e8; i = i8; return s * ((k - i) / (e - i) * 2 - 1);
    }, function (p) {
      var r = hasardM(41), a = sat ? 1.9 : cu ? 2.4 : 1.7, k = sat ? 1.7 : 1;
      [-1, 1].forEach(function (s) {
        if (sat) { /* satin : trois ou quatre longs plis souples, jamais de fripures */
          p([X(s, B.sh - 9), 142], [X(s, B.sh + 3), 206], s * 2, 3.4, 3); p([X(s, B.sh - 11 - L * .5), 176], [X(s, B.sh + 7 + L * .7), 192], 4, 3, 2.2); p([X(s, B.sh - 9 - L * .5), 204], [X(s, B.sh + 8 + L * .7), 196], -3, 2.6, 1.9); p([X(s, B.sh - 2), 200], [X(s, B.sh + 6), fin + 8], -s * 2, 3, 2.8); p([X(s, B.sh - 6 - L * .5), fin - 20], [X(s, B.sh + 10 + L), fin - 26], 3, 2.6, 1.8);
          return; }
        function e(y) { return bord(G.brasExt, y) + 1.6 + L; } function n(y) { return bord(G.brasInt, y) - 1.6 - L; }
        /* coude (y ≈ 200) et bas de manche : plis serrés qui se croisent */
        [[150, .5], [164, .7], [186, .9], [193, 1.1], [200, 1.25], [207, 1.1], [215, .8], [fin - 24, .7], [fin - 17, .95], [fin - 11, 1]].forEach(function (q, z) { if (q[0] > fin - 9 || q[0] < 140) return; var y = q[0] + r() * 2, w = z % 2 ? -1 : 1;
          p([X(s, n(y) - 1), y + w * 2.4], [X(s, e(y) + 1), y - w * 3.4], (r() - .5) * 3, (1.5 + r() * .8) * k, a * q[1]); });
      });
    }, o));
  }
  /* ---- pantalon, short, jupe : jx(y) → [bord extérieur, bord intérieur] ---- */
  function matBas(d, B, mat, col, fin, type, large, jx, o) {
    var R = { x: 62, y: 212, l: 116, h: fin - 202 }, sat = mat === "satin", cu = mat === "cuir", jupe = type === "jupe", hk = B.hi + 9 + large, y9 = -1, h9, f9; o = o || {};
    /* mesures d'une ligne : calculées une fois par ligne */
    function lig(y) { if (y !== y9) { y9 = y; h9 = jx(y); f9 = jupe ? Math.exp(-Math.pow((y - 300) / 62, 2)) : Math.exp(-Math.pow((y - 296) / 30, 2)) + .75 * Math.exp(-Math.pow((y - 350) / 13, 2)) + .3 * Math.exp(-Math.pow((y - 395) / 26, 2)); } return h9; }
    var fd = o.fade || 0;
    o.use = function (x, y) {
      if (jupe) { var m = (x - 120) / 26; return fd * (lig(y), f9) * Math.exp(-m * m); }
      var s = x < 120 ? -1 : 1, h = lig(y), k = (Math.abs(x - 120) - (h[0] + h[1]) / 2 + 1.5 * -s) / (h[0] - h[1] + 1) * 2.5;
      return f9 < .02 ? 0 : fd * f9 * Math.exp(-k * k);
    };
    return imageM(d, R, matiere(d, (jupe ? "ju" : "pa") + B.hi + fin + "_" + large + "_" + fd, mat, R, col, function (x, y) {
      if (jupe) return (x - 120) / (B.hi + 2 + (hk - B.hi - 2) * Math.max(0, y - 250) / (fin - 250)) * .92;
      var s = x < 120 ? -1 : 1, h = lig(y), k = Math.abs(x - 120), v = s * ((k - h[1]) / (h[0] - h[1]) * 2 - 1), w = (x - 120) / h[0];
      var t = Math.max(0, Math.min(1, (y - 238) / 40)); return w * (1 - t) + v * t;
    }, function (p) {
      var r = hasardM(23), a = cu ? 2.5 : 2, z;
      if (jupe) { /* godets qui s'ouvrent vers le bas */
        [-26, -13, 3, 17, 29].forEach(function (q, i) { p([120 + q * .72, 236 + (i % 2) * 12], [120 + q * 1.42, fin + 26], (i - 2) * 1.2, 5, 4.2); }); 
        [-1, 1].forEach(function (s) { p([X(s, B.hi), 246], [X(s, 8), 252], 3, 2.4, 1.6); }); return; }
      [-1, 1].forEach(function (s) {
        function f(y, u) { var h = jx(y); return X(s, h[1] + (h[0] - h[1]) * u); }
        /* moustaches : de l'entrejambe vers la hanche, puis vers la cuisse */
        p([X(s, 1), 263], [X(s, B.hi - 3), 247], 2.4, 2, a * .9); p([X(s, 2), 268], [X(s, B.hi - 5), 257], 2.4, 2, a); p([X(s, 3), 274], [X(s, B.hi - 6), 269], 2.4, 2, a * .8); p([X(s, 3), 281], [X(s, B.hi - 9), 287], 2, 2, a * .6);
        /* genou : plis au-dessus, éventail derrière, creux en dessous */
        if (fin > 356) [[329, .5, 1], [336, .9, -1], [343, .75, 1], [351, 1, -1], [357, .8, 1], [364, .5, -1]].forEach(function (q) { var y = q[0] + (s > 0 ? 2 : 0) + r() * 2, g = q[2] * s; p([f(y, g > 0 ? -.05 : .1), y + 2.5], [f(y, g > 0 ? .9 : 1.05), y - 2.5], (r() - .3) * 4, 1.7 + r() * .7 + large * .1, a * q[1] * (cu ? 1.15 : .85)); });
        /* mollet : grands plis obliques */
        if (fin > 400) { p([f(300, .85), 300], [f(334, .2), 334], 3, 2.6 + large * .2, a * .55); p([f(368, .95), 372], [f(398, .1), 398], 3, 2.4 + large * .2, a * .6); }
        /* le bas se tasse sur la chaussure */
        if (fin > 420) for (z = 0; z < 5; z++) { var y2 = 403 + z * 6.6 + r() * 2, w = (z + (s > 0 ? 1 : 0)) % 2 ? 1 : -1; p([f(y2, -.08), y2 + w * 2.2], [f(y2, 1.08), y2 - w * 2.6], 1 + r() * 2, 1.7 + large * .12, a * (.6 + z * .13)); }
        else if (fin < 356) p([f(fin - 16, 0), fin - 14], [f(fin - 16, 1), fin - 20], 3, 2.2, a * .7);
      });
    }, o));
  }
  /* ---- chaussures de cuir : tige verticale puis dessus du pied bombé (repère de la chaussure) ---- */
  function matBotte(d, col, y0, o) {
    var R = { x: -14, y: y0 - 2, l: 29, h: 460 - y0 };
    return imageM(d, R, matiere(d, "bo" + y0, "cuir", R, col, function (x, y) { return (x - .6) / (y > 440 ? 11.6 : 10.4); }, function (p) {
      var a = 1.7; if (y0 < 425) [[419, .8], [426, 1.1], [432, 1.2], [437.5, .9]].forEach(function (q, i) { if (q[0] < y0 + 6) return; p([-11, q[0] + (i % 2 ? 2 : -1)], [11, q[0] + (i % 2 ? -1.4 : 2)], 1.6, 1.4, a * q[1]); });
      if (y0 < 400) { p([-9, 392], [7, 404], 2, 2, a * .7); p([9, 402], [-6, 414], 2, 2, a * .7); }
      /* bout de la chaussure : bosse arrondie, puis creux de la pliure */
      p([-12, 449], [13, 449], -4, 4.6, 3.4); p([-8, 440], [8.6, 440.4], -1.6, 1.2, a);
    }, o));
  }

  /* =========================================================
     LOT 6 — RENDU RÉALISTE (v18)
     Redéfinit les briques communes (la dernière déclaration l'emporte) : peau, mains, visage, cheveux de base, sol.
     Lumière unique : en haut à gauche. Aucun filtre SVG (trop lent sur téléphone) : seulement des dégradés.
     Repères inchangés (poignets, yeux, cou, chevilles) : tous les objets existants restent en place.
     ========================================================= */
  function chair(sk, t) { return melange(sk, "#4a130c", t); }            /* ombre de peau : chaude, jamais grise */
  function clairP(sk, t) { return melange(sk, "#fff1dc", t); }
  function lgU(id, x1, y1, x2, y2, l) { return '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + st5(l) + "</linearGradient>"; }
  function rgU(id, cx, cy, r, l, tr) { return '<radialGradient id="' + id + '" gradientUnits="userSpaceOnUse" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (tr ? ' gradientTransform="' + tr + '"' : "") + ">" + st5(l) + "</radialGradient>"; }
  /* tache douce : ellipse en dégradé radial (boîte de l'objet) */
  function defDoux(id, c, op) { return '<radialGradient id="' + id + '">' + st5([[0, c, op], [.45, c, op * .55], [1, c, 0]]) + "</radialGradient>"; }

  function sol(c, l) {
    var o = +(l || ".25"), r = "";
    [[88, 9, .22], [70, 7.4, .3], [52, 6, .42], [38, 4.6, .6]].forEach(function (q) { r += E(120, 465, q[0], q[1], c, ' opacity="' + (o * q[2]).toFixed(3) + '"'); });
    return r + E(103, 467, 17, 3, c, ' opacity="' + (o * .8).toFixed(3) + '"') + E(137, 467, 17, 3, c, ' opacity="' + (o * .8).toFixed(3) + '"');
  }

  /* ---------- peau des membres : dégradé en travers (volume du bras), ligne d'ombre chaude ---------- */
  function TONS(peau) { return [[0, chair(peau, .16)], [.16, peau], [.4, clairP(peau, .28)], [.68, chair(peau, .07)], [.93, chair(peau, .3)], [1, chair(peau, .22)]]; }
  function peauMembre(id, xa, xb, peau, ya, yb) {
    return "<defs>" + lgU(id, xa, ya || 0, xb, yb || 0, TONS(peau)) + "</defs>";
  }
  function bras(s, G, peau, lg) {
    var d = trace(s, [[G.brasExt[0][0] - 5, 134], [G.brasExt[0][0] + 4, 132], [G.brasExt[1][0], 148]].concat(G.brasExt.slice(2)), true) + trace(s, rev(G.brasInt), false) + "Z", id = "bm" + (++NCOUT) + "_" + UID;
    /* dégradé perpendiculaire à l'axe du bras, calé sur le poignet : la main continue le bras sans marche */
    var w = X(s, G.poignet), e = +(s * .083 * 6.4).toFixed(2);
    return peauMembre(id, w - 6.4, w + 6.4, peau, 254 + e, 254 - e) + P(d, "url(#" + id + ")", chair(peau, .5), .5) +
      P("M" + pt(s, [G.brasInt[1][0] + 1.6, 200]) + "q" + (s * 3) + " 1.8 " + (s * 6) + " .4", null, chair(peau, .3), .7, ' opacity=".28"') +
      P("M" + pt(s, [G.brasInt[1][0] + 5, 214]) + "Q" + pt(s, [G.brasInt[1][0] + 7.6, 232]) + " " + pt(s, [G.brasInt[1][0] + 9.6, 246]), null, chair(peau, .22), 1.3, ' opacity=".3"');
  }
  var MAINS = {
    paume: "M-4.9 -1.5C-5.8 4 -7.4 9 -7 15.5C-6.8 18.6 -6 20.4 -5 21.6L5.8 21C6.9 15 6.4 8 5.6 3L4.9 -1.5Z",
    doigts: ["M3.1 17C5 17 6.4 18 6.4 20.4C6.5 24 6.1 27 5.1 29.2C4.5 30.4 3 30.2 2.8 28.8C2.5 25.6 2.2 21 3.1 17Z",
      "M-.1 17.6C2 17.4 3.7 18.6 3.8 21C3.9 25.4 3.5 29 2.5 32C2 33.3 .3 33.3 0 31.8C-.5 28 -.8 22 -.1 17.6Z",
      "M-3.2 17.6C-1.2 17.2 .8 18.4 .9 21C1 25.6 .5 30 -.5 33.2C-1 34.6 -2.7 34.5 -3 33C-3.6 29 -3.9 22 -3.2 17.6Z",
      "M-6.4 16.4C-4.4 16.4 -2.4 17.8 -2.3 20.4C-2.2 25 -2.7 28.6 -3.6 31.4C-4.1 32.6 -5.6 32.5 -5.9 31.1C-6.7 27 -7.2 21 -6.4 16.4Z"],
    pouce: "M-4.9 4.6C-7.6 6.6 -9.8 10.4 -10.4 14.6C-10.9 17.8 -10.7 20.8 -9.9 22.4C-9.1 23.6 -7.7 23.2 -7.3 21.8C-6.8 19 -6.1 16.4 -4.4 13.6Z"
  };
  function ombreMain(peau) { return ["#fff1dc", chair(peau, .5), chair(peau, .34)]; }
  function main(s, B, peau, lg, u) {
    var id = "mn" + (++NCOUT) + "_" + UID, li = chair(peau, .46), r = "";
    /* la main est dessinée en miroir pour s = −1 : le dégradé l'est aussi, la lumière reste à gauche */
    var g = TONS(peau);
    r += "<defs>" + lgU(id, s < 0 ? 6.4 : -6.4, 0, s < 0 ? -6.4 : 6.4, 0, g) + "</defs>";
    r += P(MAINS.paume, "url(#" + id + ")", li, .45);
    MAINS.doigts.forEach(function (d) { r += P(d, "url(#" + id + ")", li, .42); });
    /* on efface la limite paume / doigts, puis articulations et ongles */
    r += P("M-4.6 -2.4L4.6 -2.4L5.1 3.4L-5 3.4Z", "url(#" + id + ")");
    r += P("M-6 13.5C-3 12 3 12 5.6 13.5L5.7 20.4Q0 18.6 -5.8 20Z", "url(#" + id + ")");
    r += P("M-4.4 24.6q1 .7 1.7 .1M-1.6 25.6q1 .7 1.8 .1M1.4 25q.9 .6 1.7 .1M3.9 23.6q.8 .5 1.5 .1", null, chair(peau, .36), .4, ' opacity=".7"');
    r += P("M-4.9 17.4q.8 -1 1.7 -.2M-1.9 17.6q.9 -1 1.8 -.1M1.2 17.4q.8 -.9 1.6 -.1", null, chair(peau, .3), .5, ' opacity=".5"');
    r += P(MAINS.pouce, "url(#" + id + ")", li, .45) + P("M-5.6 5.4Q-4.6 9 -4.7 13.4", "none", null) + P("M-5.8 5.8C-4.6 8 -3.9 11 -4.6 13.6C-5.6 13.6 -6.6 9 -5.8 5.8Z", "url(#" + id + ")");
    r += P("M-10 19.4Q-9.9 22 -9 22.2Q-8.3 21.6 -8.4 19.6Q-9.2 18.8 -10 19.4Z", clairP(peau, .4), chair(peau, .3), .25);
    return '<g transform="translate(' + X(s, B.sh + 6.5) + ' 252) scale(' + (1.02 * s) + ' 1.02)">' + r + "</g>";
  }
  /* main fermée, vue de dos : pouce rentré, quatre phalanges au bout */
  function poing(s, B, peau) {
    var id = "mp" + (++NCOUT) + "_" + UID, li = chair(peau, .46), r = "<defs>" + lgU(id, s < 0 ? 7 : -7, 0, s < 0 ? -7 : 7, 0, TONS(peau)) + "</defs>";
    r += P("M-4.6 5C-7.4 6 -9.6 9.4 -9.2 13C-8.9 15.2 -6.8 15.6 -5.8 13.8Z", "url(#" + id + ")", li, .45);
    r += P("M-4.9 -1.5C-5.4 2.6 -7 5.6 -7.3 9.6C-7.5 13 -7.3 15.4 -6.6 16.8C-5.8 18.5 -3.7 18.6 -3.1 17.4C-2.5 19.3 -.2 19.3 .3 17.7C.9 19.1 3.1 18.8 3.5 17.1C4.3 18 6.1 17.3 6.5 15.4C7.1 11.6 6.2 5 4.9 -1.5Z", "url(#" + id + ")", li, .5);
    r += P("M-4.9 -2.4L4.9 -2.4L5.5 1.6L-5.3 1.6Z", "url(#" + id + ")");
    r += P("M-3.1 17.4Q-2.8 15 -3.3 13.2M.3 17.7Q.6 15.2 .2 13.2M3.5 17.1Q3.8 15 3.3 13", null, li, .5, ' opacity=".85"');
    r += [-5, -1.5, 1.9, 4.9].map(function (x, i) { var y = i === 3 ? 12.6 : 13.2; return E(x, y, 1.5, 1.2, clairP(peau, .5), ' opacity=".55"') + P("M" + (x - 1.3) + " " + (y - 1.5) + "q1.3 -.9 2.6 0", null, chair(peau, .3), .45, ' opacity=".7"'); }).join("");
    r += P("M-1.6 4.6L-1.4 9.6M1.4 4.6L1.7 9.6", null, chair(peau, .2), .7, ' opacity=".35"');
    return '<g transform="translate(' + X(s, B.sh + 6.5) + ' 252) scale(' + (1.12 * s) + ' 1.12)">' + r + "</g>";
  }
  function pouce(s, B, peau, lg) {
    return '<g transform="translate(' + X(s, B.sh + 6.5) + ' 252) scale(' + (1.02 * s) + ' 1.02)">' + P("M-4.6 6.6C-7.6 8.6 -9.9 12.4 -10.3 16.4C-10.4 19.6 -9.6 22.2 -7.6 22C-5.8 21.4 -4.9 17.6 -4 13.6Z", peau, chair(peau, .46), .5) + P("M-8.8 13Q-7.4 14.4 -6.6 14.2", null, chair(peau, .34), .5) + "</g>";
  }
  function jambe(s, G, peau, lg, u) {
    var d = trace(s, G.jambeExt, true) + trace(s, G.jambeInt.slice().reverse(), false) + "Z", id = "jm" + (++NCOUT) + "_" + UID;
    var a = X(s, 6), b = X(s, 28), k = X(s, 17);
    return peauMembre(id, Math.min(a, b), Math.max(a, b), peau) + P(d, "url(#" + id + ")", chair(peau, .5), .5) +
      P("M" + (k - 5.4) + " 338Q" + (k - 6.6) + " 344 " + (k - 3.4) + " 349M" + (k + 5) + " 339Q" + (k + 6.6) + " 344 " + (k + 3) + " 349.4", null, chair(peau, .3), .9, ' opacity=".55"') +
      E(k - .8, 341, 3.6, 4.6, clairP(peau, .5), ' opacity=".28"') + P("M" + (k - 1) + " 356Q" + (k - 2.4) + " 384 " + (k - 1) + " 414", null, clairP(peau, .5), 2.6, ' opacity=".2"');
  }
  function cou(peau, u) {
    var id = u + "nk";
    return "<defs>" + lgU(id, 109, 0, 131, 0, [[0, chair(peau, .18)], [.3, clairP(peau, .12)], [.62, chair(peau, .08)], [1, chair(peau, .34)]]) + lgU(id + "o", 0, 106, 0, 126, [[0, chair(peau, .62), .75], [.5, chair(peau, .5), .4], [1, chair(peau, .4), 0]]) + "</defs>" +
      P("M109.4 96C109.8 108 109.4 115 104 120.4Q120 134 136 120.4C130.6 115 130.2 108 130.6 96Z", "url(#" + id + ")", chair(peau, .5), .4) +
      P("M109.4 104C113 112 127 113 130.6 104L130.4 113C130.8 116 132 118 134 119.6Q120 131 106 119.6C108 118 109.2 116 109.6 113Z", "url(#" + id + "o)") +
      P("M112.6 112Q115.4 119.4 118.6 122.6M127.6 112Q124.8 119.4 121.6 122.6", null, chair(peau, .36), .8, ' opacity=".4"');
  }

  /* ---------- volume des vêtements : ombres de contact posées dans la silhouette ---------- */
  function volumeHaut(G, B, u, manche) {
    var c = u + "vh", r = '<clipPath id="' + c + '"><path d="' + formeHaut(G, B, 256) + '"/></clipPath><defs>' + defDoux(c + "n", "#0c1026", .42) +
      lgU(c + "t", 120 - B.sh + 9, 0, 120 + B.sh - 9, 0, [[0, "#0c1026", 0], [.05, "#0c1026", .12], [.18, "#0c1026", .02], [.32, "#fff", .1], [.5, "#fff", .02], [.75, "#0c1026", .04], [.95, "#0c1026", .16], [1, "#0c1026", 0]]) + "</defs>";
    r += '<g clip-path="url(#' + c + ')"><rect x="60" y="116" width="120" height="146" fill="url(#' + c + 't)"/>' + E(121, 121, 24, 13, "url(#" + c + "n)");
    /* plis : creux larges et doux, arête éclairée juste au-dessus */
    var pl = [[1, "M" + pt(1, [B.sh - 11, 164]) + "C" + pt(1, [B.sh - 20, 172]) + " " + pt(1, [B.sh - 30, 176]) + " " + pt(1, [6, 176])],
      [-1, "M" + pt(-1, [B.sh - 11, 166]) + "C" + pt(-1, [B.sh - 18, 176]) + " " + pt(-1, [B.sh - 28, 184]) + " " + pt(-1, [8, 187])],
      [1, "M" + pt(1, [B.wa + 1, 214]) + "C" + pt(1, [B.wa - 8, 221]) + " " + pt(1, [B.wa - 16, 223]) + " " + pt(1, [2, 220])],
      [-1, "M" + pt(-1, [B.wa + 1, 219]) + "C" + pt(-1, [B.wa - 6, 228]) + " " + pt(-1, [B.wa - 15, 233]) + " " + pt(-1, [4, 233])],
      [1, "M" + pt(1, [B.hi, 240]) + "C" + pt(1, [B.hi - 8, 245]) + " " + pt(1, [B.hi - 16, 247]) + " " + pt(1, [8, 246])]];
    r += "<defs>" + [1, -1].map(function (g) { return lgU(c + "p" + g, X(g, B.sh - 12), 0, X(g, 8), 0, [[0, "#0c1026", 1], [.45, "#0c1026", .7], [1, "#0c1026", 0]]); }).join("") + "</defs>";
    pl.forEach(function (q) {
      [[6, .03], [3.6, .035], [1.8, .045]].forEach(function (z) { r += P(q[1], null, "url(#" + c + "p" + q[0] + ")", z[0], ' opacity="' + z[1] + '"'); });
      r += P(q[1], null, "#fff", 2.6, ' opacity=".07" transform="translate(0 -4)"');
    });
    return r + "</g>";
  }
  function volumeBas(d, G, B, u, long, fin) {
    var c = u + "vb", r = '<clipPath id="' + c + '"><path d="' + d + '"/></clipPath><defs>' + lgU(c + "h", 0, 252, 0, 274, [[0, "#060a1c", .5], [.4, "#060a1c", .2], [1, "#060a1c", 0]]);
    if (long) [-1, 1].forEach(function (s) { var a = X(s, 3), b = X(s, B.hi + 2); r += lgU(c + (s < 0 ? "g" : "d"), Math.min(a, b), 0, Math.max(a, b), 0, [[0, "#060a1c", s < 0 ? .22 : .3], [.2, "#060a1c", .04], [.36, "#fff", .1], [.55, "#fff", 0], [.8, "#060a1c", .14], [1, "#060a1c", .36]]); });
    r += '</defs><g clip-path="url(#' + c + ')">';
    if (long) {
      r += '<rect x="66" y="262" width="54" height="190" fill="url(#' + c + 'g)"/><rect x="120" y="262" width="54" height="190" fill="url(#' + c + 'd)"/>';
      [-1, 1].forEach(function (s) {
        /* genou, creux derrière le genou, tassement à la cheville */
        [["M" + pt(s, [26, 334]) + "Q" + pt(s, [19, 341]) + " " + pt(s, [10, 339]), 1], ["M" + pt(s, [9, 350]) + "Q" + pt(s, [15, 356]) + " " + pt(s, [23, 353]), 1], ["M" + pt(s, [4, 276]) + "Q" + pt(s, [13, 283]) + " " + pt(s, [25, 280]), .8]].concat(fin > 420 ? [["M" + pt(s, [23, 416]) + "Q" + pt(s, [16, 421]) + " " + pt(s, [10, 418]), 1.1], ["M" + pt(s, [10, 427]) + "Q" + pt(s, [16, 431]) + " " + pt(s, [22, 427]), 1.1]] : []).forEach(function (q) {
          r += P(q[0], null, "#060a1c", 4, ' opacity="' + (.05 * q[1]).toFixed(3) + '"') + P(q[0], null, "#060a1c", 1.8, ' opacity="' + (.1 * q[1]).toFixed(3) + '"') + P(q[0], null, "#fff", 1.4, ' opacity=".1" transform="translate(0 -2.4)"');
        });
      });
    }
    return r + '<rect x="60" y="250" width="120" height="26" fill="url(#' + c + 'h)"/></g>';
  }

  /* ---------- cheveux : une matière faite de mèches fines, au lieu d'un aplat cerné ---------- */
  var NPOIL = 0;
  /* une mèche du champ : part de la raie (px, py), suit le crâne, puis tombe ; a de −1,3 à 1,3 ; k = grain */
  function meche6(a, k, px, py, yb) {
    var g = a < 0 ? -1 : 1, m = Math.abs(a), j = (h5(k + 7) - .5) * 3;
    var xs = 100 + a * 37 + j * .5, y2 = 52 + (1 - Math.min(1, m)) * -6;
    return "M" + f5(px + a * 3 + j * .3) + " " + f5(py + m * 1.5) + "C" + f5(px + a * 20) + " " + f5(py - 3 + m * 3) + " " + f5(xs) + " " + f5(y2 - 8) + " " + f5(xs + g * .6) + " " + f5(y2 + 26) +
      (yb > 100 ? "S" + f5(xs + g * (4 + m * 3) + j) + " " + f5(yb - 30) + " " + f5(xs + g * (7 + m * 6) + j * 1.6) + " " + f5(yb) : "");
  }
  function poils(d, c, hl, ligne, o) {
    o = o || {};
    var id = "pl" + (++NPOIL) + "_" + UID, px = o.px === undefined ? 100 : o.px, py = o.py === undefined ? 30 : o.py, yb = o.yb || 96, n = Math.round((o.n || 46) * .42), a, k;
    var so = "", cl = "", re = "", champ = o.champ || function (a, k) { return meche6(a, k, px, py, yb); };
    for (k = 0; k < n; k++) { a = -1.3 + 2.6 * (k + h5(k + (o.g || 0))) / n; var t = champ(a, k + (o.g || 0)); if (k % 2) so += t; else cl += t; if (k % 3 === 0) re += champ(a + .012, k + 31 + (o.g || 0)); }
    return "<defs>" + '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>' +
      lgU(id + "s", 60, 0, 142, 0, [[0, "#000", .3], [.2, "#000", 0], [.45, "#fff", .04], [.72, "#000", .1], [1, "#000", .42]]) +
      lgU(id + "r", 0, 26, 0, Math.max(100, yb), [[0, hl, .15], [yb > 100 ? .1 : .2, hl, .85], [yb > 100 ? .2 : .42, hl, .12], [.55, hl, .1], [.68, hl, .42], [.85, hl, .06], [1, hl, .2]]) + "</defs>" +
      P(d, c, ligne, .55) + '<g clip-path="url(#' + id + ')">' + P(d, "url(#" + id + "s)") +
      P(so, null, ligne, 2.8, ' opacity=".13"') + P(so, null, ligne, 1, ' opacity=".2"') + P(cl, null, hl, 2.6, ' opacity=".13"') + P(re, null, "url(#" + id + "r)", 2.4, o.ec ? ' opacity="' + o.ec + '"' : ' opacity=".5"') + (o.dans || "") + "</g>";
  }
  /* cheveux frisés / bouclés : nuage de petites boucles autour du crâne, r = taille d'une boucle */
  function frises(pts, c, hl, ligne, r, g) {
    var so = "", cl = "", re = "", fond = "", k = 0;
    pts.forEach(function (p, i) {
      fond += C(p[0], p[1], p[2], c);
      var n = Math.round(p[2] * p[2] / (r * r) * 1.15);
      for (var j = 0; j < n; j++) {
        k++; var an = j * 2.39996 + i, d = p[2] * Math.sqrt((j + .5) / n) * (r < 4 ? .95 : .84), x = p[0] + Math.cos(an) * d, y = p[1] + Math.sin(an) * d, q = r * (.75 + h5(k + g) * .5), t = h5(k + g + 50) * 6.28;
        var arc = function (dx, m) { return "M" + f5(x + Math.cos(t) * q + dx) + " " + f5(y + Math.sin(t) * q + dx) + "A" + f5(q) + " " + f5(q * .86) + " 0 " + (m ? 1 : 0) + " 1 " + f5(x + Math.cos(t + (m ? 4.2 : 2)) * q + dx) + " " + f5(y + Math.sin(t + (m ? 4.2 : 2)) * q + dx); };
        so += arc(.5, true); if (k % 2) cl += arc(0, true);
        if ((x - 100) * .5 + (y - 34) < 6 + h5(k) * 16 && k % 3 === 0) re += arc(-.3, false);
      }
    });
    return fond + P(so, null, c, r * .95) + P(so, null, ligne, r * .42, ' opacity=".42"') + P(cl, null, hl, r * .34, ' opacity=".16"') + P(re, null, hl, r * .34, ' opacity=".3"');
  }
  /* une natte à trois brins, élastique compris */
  function natte(x0, sg, c, hl, ligne, el) {
    var r = "", i, y, x, st6 = "", sc = "";
    for (i = 0; i < 9; i++) {
      y = 100 + i * 7.6; x = x0 + sg * i * 1.1; var w = 6.4 - i * .28, g2 = i % 2 ? 1 : -1;
      r += P("M" + f5(x - g2 * w) + " " + f5(y - 3) + "C" + f5(x - g2 * w * .7) + " " + f5(y + 4) + " " + f5(x + g2 * w * .2) + " " + f5(y + 9.4) + " " + f5(x + g2 * w * .8) + " " + f5(y + 7.6) + "C" + f5(x + g2 * w * 1.25) + " " + f5(y + 2) + " " + f5(x + g2 * w * .5) + " " + f5(y - 4.6) + " " + f5(x - g2 * w) + " " + f5(y - 3) + "Z", c, ligne, .7);
      for (var q = 0; q < 4; q++) { var z = q * 1.5; sc += "M" + f5(x - g2 * (w * .7 - z)) + " " + f5(y - 1.6 + z * .1) + "Q" + f5(x + g2 * z) + " " + f5(y + 2.2) + " " + f5(x + g2 * w * .72) + " " + f5(y + 6.6 - z * .8); }
    }
    r += P(sc, null, hl, .5, ' opacity=".42"');
    var yb = 100 + 9 * 7.6, xb = x0 + sg * 9.9;
    return r + P("M" + (xb - 2.6) + " " + (yb + 3) + "C" + (xb - 5) + " " + (yb + 9) + " " + (xb - 1.6) + " " + (yb + 13) + " " + xb + " " + (yb + 16) + "C" + (xb + 2) + " " + (yb + 12) + " " + (xb + 5) + " " + (yb + 9) + " " + (xb + 2.6) + " " + (yb + 3) + "Z", c, ligne, .5) + '<rect x="' + (xb - 3.4) + '" y="' + (yb - .4) + '" width="6.8" height="4" rx="1.8" fill="' + (el || "#c24a78") + '"/>' + P("M" + (xb - 2.4) + " " + (yb + .8) + "h4", null, "#f6a9c6", .8);
  }
  /* cheveux tirés en arrière (attachés) : les mèches convergent vers l'attache */
  function tires(ax, ay) { return function (a, k) { var x = 100 + a * 34, y = 84 - (1 - Math.min(1, a * a)) * 36; return "M" + f5(x) + " " + f5(y) + "Q" + f5(100 + a * 34) + " " + f5(y - 24) + " " + f5(ax + a * 4) + " " + f5(ay); }; }
  function cheveuxNus(coupe, c, hl, ligne, couche) {
    var A = couche === "arriere", s = "";
    var c20 = coupe21(coupe, c, hl, ligne, A);
    if (c20 === null) c20 = coupe20(coupe, c, hl, ligne, A);
    if (c20 !== null) return c20;
    if (typeof coupe === "string") return coupePlus(coupe, c, hl, ligne, A);
    function p(d, o) { return poils(d, c, hl, ligne, o); }
    /* l'arrière est à l'ombre du cou et du visage */
    function ar(d, o) { var id = "ar" + (++NPOIL) + "_" + UID; return p(d, o) + "<defs>" + lgU(id, 0, 60, 0, 170, [[0, "#2a1208", .5], [.45, "#2a1208", .42], [1, "#2a1208", .16]]) + "</defs>" + P(d, "url(#" + id + ")"); }
    var fl = function () { return ""; };
    switch (coupe) {
      case 0: /* courts, dessus texturé */
        if (A) return "";
        return p("M65.6 88C61 68 63.4 47 76 37C82 31.6 90 28.8 97 28.6C104 26.8 118 29 126 35.6C139 45 139.6 68 134.4 88L132.9 80C132.6 71 130.6 64.4 127 59.4C126 60.8 124.8 61.6 123.4 62C123.2 60 122.4 58.2 121 56.6C119 59 116.4 60.4 113.4 61C113.6 59 113 57 111.8 55.4C108.4 58.6 104 60.6 99 61.2C99.6 59.6 99.6 58 99 56.6C95.4 60 91 62 86 62.6C86.6 61.4 86.8 60.2 86.6 59C82.6 60.6 79 63 76 66.4C75.8 65.2 75.2 64.2 74.4 63.4C70 67.6 67.6 73 67.1 80Z", { px: 104, py: 26, n: 64,
          champ: function (a, k) { var x = 100 + a * 34, j = (h5(k) - .5) * 9; return "M" + f5(104 + a * 13) + " " + f5(28 + Math.abs(a) * 5) + "Q" + f5(x + 5) + " " + f5(34 + Math.abs(a) * 8) + " " + f5(x - 4 + j) + " " + f5(Math.abs(a) > .8 ? 90 : 64); } }) +
          fl("M76 37q-3 -1 -4.6 .8M90 29.4q-1.4 -2.4 -3.8 -2.6M108 27.6q2 -2 4.6 -1.4M124 34q3 -1 4.4 1M132 44q2.4 0 3.4 1.8");
      case 1: /* raie de côté */
        if (A) return "";
        return p("M65.4 90C58.6 60 73 29.6 103 28.6C130 28.6 143 54 134.6 90L132.9 82C131.6 68 124.6 57 112.6 49.4C106 58.6 95 64.6 84 66C78 66.6 72.6 65.4 70 63.4C68 70 67.4 76 67.1 82Z", { n: 60,
          champ: function (a, k) { var j = (h5(k) - .5) * 4; if (a < .35) { var t = (a + 1.3) / 1.65 * 1.4 - .4; return "M" + f5(113 - t * 2) + " " + f5(49 - t * 15) + "C" + f5(100 - t * 8) + " " + f5(50 - t * 22 + j) + " " + f5(78 - t * 6) + " " + f5(56 - t * 22 + j) + " " + f5(66 - t * 1) + " " + f5(70 + t * 8); } var q = (a - .35) / .95; return "M" + f5(113 + q * 2) + " " + f5(49 - q * 14) + "Q" + f5(126 + q * 8) + " " + f5(52 - q * 12 + j) + " " + f5(133 + q * 5) + " 90"; } }) +
          P("M112.6 49.4Q111.6 41 113.6 34", null, "#000", 1.1, ' opacity=".4"') + fl("M84 34q-3 -2 -5 -.6M120 32q2.6 -1.6 4.8 0");
      case 2: { /* rasés : implantation en points */
        if (A) return "";
        var pts = "", pc = "", i; for (i = 0; i < 1100; i++) { var x = 66.4 + h5(i) * 67.2, y = 36 + h5(i + 900) * 44, dx = (x - 100) / 33.6, bas6 = 51 + dx * dx * 19, ht = 37.4 + dx * dx * 30; if (y < ht || y > bas6 + 1.5) continue; if (i % 3) pts += "M" + f5(x) + " " + f5(y) + "l.3 .8"; else pc += "M" + f5(x) + " " + f5(y) + "l.2 .6"; }
        return P("M66.8 79C65.6 52 82 36.6 100 36.6C118 36.6 134.4 52 133.2 79C131.4 63.6 119 53.6 100 53C81 53.6 68.6 63.6 66.8 79Z", c, null, 0, ' opacity=".62"') + P("M66.8 82C65.6 52 82 36.6 100 36.6C118 36.6 134.4 52 133.2 82C131.6 66 120 55.4 100 54.8C80 55.4 68.4 66 66.8 82Z", c, null, 0, ' opacity=".3"') + P(pts, null, ligne, .42, ' opacity=".7"') + P(pc, null, hl, .34, ' opacity=".45"');
      }
      case 3: { /* afro */
        if (A) return frises([[100, 24, 27], [73, 32, 23], [127, 32, 23], [59, 54, 19], [141, 54, 19], [58, 76, 14], [142, 76, 14]], c, hl, ligne, 3.6, 3);
        return P(CALOTTE, c) + frises([[82, 40, 10], [100, 36, 11], [118, 40, 10], [73, 56, 7.5], [81, 48, 9], [92, 43.6, 9.4], [104, 43, 9.4], [115, 45.4, 9], [124.6, 51, 8.4], [129.6, 60, 6], [70, 63, 5]], c, hl, ligne, 3.3, 9);
      }
      case 4: { /* bouclés */
        if (A) return frises([[69, 68, 9], [131, 68, 9], [66, 55, 11], [134, 55, 11], [74, 41, 13], [126, 41, 13], [89, 32, 14], [111, 32, 14], [100, 34, 14]], c, hl, ligne, 5.2, 3);
        return P(CALOTTE, c) + frises([[82, 41, 11], [100, 37, 12], [118, 41, 11], [74, 55, 7], [83, 48, 8.6], [94, 45, 9], [106, 44.6, 9], [117, 47.6, 8.6], [126.4, 55, 7]], c, hl, ligne, 4.8, 12) +
          P("M88 52c-3 3 -3 7 .4 8.4c2.6 .8 3.6 -2.4 1.2 -3M112 52c4 2 5 6.4 2 8.6c-2.6 1.4 -4.4 -1.4 -2.2 -2.8", null, c, 2.2) + P("M87.6 52.4c-3 3 -3 7 .4 8.4", null, hl, .6, ' opacity=".5"');
      }
      case 5: /* carré */
        if (A) return ar("M62 84C55 44 78 27 100 27C122 27 145 44 138 84L141.6 121C134 127 127 127 121 124L79 124C73 127 66 127 58.4 121Z", { yb: 126, py: 28 });
        return p("M59.8 122.6C62 104 60.6 96 61.6 84C58 50 78 28.6 100 28.6C122 28.6 142 50 138.4 84C139.4 96 138 104 140.2 122.6C136.6 125.4 132.6 126 129 124.6C131.6 112 132.8 98 131.6 84C130 72 126.4 62.4 119.6 55.4C108 60.6 88 61.4 77.4 57.6C71.4 65.6 69 74 68.4 84C67.2 98 68.4 112 71 124.6C67.4 126 63.4 125.4 59.8 122.6Z", { yb: 126, py: 29, n: 60 }) + fl("M61 90q-2.4 14 -3.6 30M139 90q2.4 14 3.6 30M90 29q-3 -2 -6 -1");
      case 6: /* longs */
        if (A) return ar("M60 84C53 40 78 25 100 25C122 25 147 40 140 84C141 118 146 144 149 168L51 168C54 144 59 118 60 84Z", { yb: 172, py: 26 });
        return p("M53 172C57.4 148 61.4 120 62 90C57 50 78 27.4 100 27.4C122 27.4 143 50 138 90C138.6 120 142.6 148 147 172C144.4 177 141 181 137.6 184C137 181 136.4 179 135.4 177C133.8 179 132 180.4 130 181.6C131 150 133.6 118 132 92C130.6 70 118 51.6 100.4 44.4C82 51.6 69.4 70 68 92C66.4 118 69 150 70 181.6C68 180.4 66.2 179 64.6 177C63.6 179 63 181 62.4 184C59 181 55.6 177 53 172Z", { yb: 180, py: 28, n: 74 }) +
          P("M100.4 45Q99.6 36 100 28", null, "#000", 1, ' opacity=".38"') + fl("M60 100q-3 34 -11 72M140 104q2.4 32 10 70M86 29.6q-4 -1.4 -7 .4M116 29.6q3.4 -1.4 6 .8");
      case 7: /* queue de cheval */
        if (A) return ar("M118 40C150 38 160 70 152 110C148 128 154 142 147 156C137 138 133 112 136 92C138 72 132 54 118 47Z", { n: 40, champ: function (a, k) { return "M120 44C" + f5(140 + a * 9) + " " + f5(42 - a * 5) + " " + f5(147 + a * 8) + " 80 " + f5(144 + a * 8) + " 108S" + f5(147 + a * 5) + " 140 147 157"; } });
        return p("M65.6 84C61 52 79 31.4 100 31.4C121 31.4 139 52 134.4 84C131.6 65 119 51.4 100 50C81 51.4 68.4 65 65.6 84Z", { n: 54, ec: .3, champ: tires(119, 38) }) + P("M119.6 45.6l10 -4.6", null, "#a83560", 5) + P("M119.4 44.6l9.6 -4.4", null, "#f08ab0", 1.6) + fl("M70 66q-2 8 -2.4 15M130 66q2 7 2.6 13");
      case 8: /* chignon */
        if (A) return poils("M100 9.6C110 9.6 116 17 115.6 26C115.2 35 109 41 100 41C91 41 84.8 35 84.4 26C84 17 90 9.6 100 9.6Z", c, hl, ligne, { n: 34, champ: function (a) { return "M" + f5(100 + a * 14) + " 40C" + f5(80 + a * 8) + " " + f5(22 + a * 8) + " " + f5(104 + a * 10) + " " + f5(4 + a * 9) + " " + f5(118 - a * 4) + " " + f5(24 + a * 10); } });
        return p("M65.6 84C61 52 79 32 100 32C121 32 139 52 134.4 84C131.6 65 119 51.4 100 50C81 51.4 68.4 65 65.6 84Z", { n: 54, ec: .4, champ: tires(100, 32) }) + P("M87.6 36.6Q100 31.4 112.4 36.6", null, ligne, 3.4) + P("M88.6 35.6Q100 31 110 35", null, hl, .8, ' opacity=".5"') + fl("M69 68q-2.4 8 -1.4 16q1 4 -.4 8M131 68q2.4 8 1.4 16M92 11q-3 -2 -5 0");
      case 9: { /* tresses */
        if (A) return ar("M62 84C56 44 78 28 100 28C122 28 144 44 138 84L135 108L65 108Z", { yb: 110 });
        return p("M63 100C56 52 78 29.4 100 29.4C122 29.4 144 52 137 100L131.6 97C131 72 118 52 100 46C82 52 69 72 68.4 97Z", { yb: 104, py: 30, n: 58 }) + P("M100 46.4Q99.6 38 100 30", null, "#000", 1, ' opacity=".4"') + natte(69, -1, c, hl, ligne) + natte(131, 1, c, hl, ligne);
      }
    }
    return "";
  }

  /* ---------- visage v20 : ado stylé, façon héros de jeu vidéo ----------
     Ni bébé (v19) ni photo (v18) : visage allongé, mâchoire et pommettes dessinées, yeux en amande, ombres à bord NET (aplats), lumière de contour. */
  /* ---------- EXPRESSIONS (v32) ----------
     h / b : ouverture de l'œil en haut / en bas ; r : taille de l'iris ; sg / sd : sourcil gauche / droit de l'écran [montée, rotation] (rotation négative : froncé) ;
     m : bouche ; oeil : "clin", "rire", "etoile", "feu" ; pts : points gagnés qui la débloquent (sans : gratuite). L'ORDRE ne change jamais (code de la galerie) : ajouter à la fin. */
  var EXPRS = [
    { id: "", t: "Sourire en coin", ico: "😏", sg: [-1.1, 0], m: "coin" },
    { id: "serieux", t: "Sérieux", ico: "😐", m: "serieux" },
    { id: "sourire", t: "Grand sourire", ico: "😁", h: .94, b: .7, sg: [-1.2, 0], sd: [-1.2, 0], m: "sourire" },
    { id: "clin", t: "Clin d'œil", ico: "😉", pts: 30, sg: [.6, -2], sd: [-2, 0], oeil: "clin", m: "sourire" },
    { id: "determine", t: "Déterminé", ico: "😤", pts: 60, h: .84, b: .84, sg: [2.4, -11], sd: [2.4, -11], m: "ferme" },
    { id: "surpris", t: "Surpris", ico: "😲", pts: 100, h: 1.34, b: 1.3, r: .92, sg: [-4.4, 3], sd: [-4.4, 3], m: "oh" },
    { id: "rire", t: "Mort de rire", ico: "😂", pts: 150, sg: [-2.6, 4], sd: [-2.6, 4], oeil: "rire", m: "rire" },
    { id: "sceptique", t: "Tu es sûr de toi ?", ico: "🤨", pts: 210, h: .8, b: .9, sg: [2, -8], sd: [-4.6, 2], m: "doute" },
    { id: "etoiles", t: "Des étoiles plein les yeux", ico: "🤩", pts: 300, h: 1.3, b: 1.35, sg: [-3.2, 2], sd: [-3.2, 2], oeil: "etoile", m: "rire" },
    { id: "legende", t: "Regard légendaire", ico: "⚡", pts: 450, h: .95, b: .9, sg: [2, -10], sd: [2, -10], oeil: "feu", m: "coin" }
  ];
  function exprDe(id) { return EXPRS.filter(function (q) { return q.id === (id || ""); })[0] || EXPRS[0]; }
  function exprOuverte(id, pts) { var x = EXPRS.filter(function (q) { return q.id === id; })[0]; return !!x && (!x.pts || (pts == null ? gagnes() : pts) >= x.pts); }
  /* bouches (autour de 100, 114) : t = { f, lv lèvre, lf lèvre à l'ombre, o2 ombre, sk peau } */
  function bouche(m, t) {
    var f = t.f, noir = chair(t.lv, .72), s = "", b;
    var men = function (y) { return P("M95.4 " + y + "Q100 " + (y + 2) + " 104.6 " + y + "Q100 " + (y + .4) + " 95.4 " + y + "Z", t.o2, null, 0, ' opacity=".9"'); };
    if (m === "sourire" || m === "rire") {
      var R = m === "rire", y = R ? 109.4 : 110.4, w = R ? 11.6 : 10.8, bas = R ? 125 : 119.8, x0 = 100 - w, x1 = 100 + w;
      var ouv = "M" + x0 + " " + y + "C" + (x0 + 4) + " " + (y + 1.9) + " " + (x1 - 4) + " " + (y + 1.9) + " " + x1 + " " + y + "C" + (x1 - .8) + " " + (y + (bas - y) * .62) + " " + (x1 - 5.6) + " " + bas + " 100 " + bas + "C" + (x0 + 5.6) + " " + bas + " " + (x0 + .8) + " " + (y + (bas - y) * .62) + " " + x0 + " " + y + "Z";
      var id = "bo" + (++NPOIL) + "_" + UID, yd = y + (R ? 5.2 : 5.6);
      s += P(ouv, null, f ? t.lv : t.lf, f ? 3 : 1.9) + '<clipPath id="' + id + '"><path d="' + ouv + '"/></clipPath><g clip-path="url(#' + id + ')">' + P(ouv, "#4a1016") +
        (R ? E(100, bas - .4, 6.8, 5, "#d9606a") + P("M100 " + (bas - 4.6) + "V" + bas, null, "#a83c48", .8, ' opacity=".6"') : "") +
        P("M" + x0 + " " + y + "C" + (x0 + 4) + " " + (y + 1.9) + " " + (x1 - 4) + " " + (y + 1.9) + " " + x1 + " " + y + "C" + (x1 - 2) + " " + yd + " " + (x1 - 6) + " " + (yd + 1) + " 100 " + (yd + 1) + "C" + (x0 + 6) + " " + (yd + 1) + " " + (x0 + 2) + " " + yd + " " + x0 + " " + y + "Z", "#fdfbf8") +
        P("M" + x0 + " " + (y - .4) + "C" + (x0 + 4) + " " + (y + 1.5) + " " + (x1 - 4) + " " + (y + 1.5) + " " + x1 + " " + (y - .4) + "L" + x1 + " " + (y + 1.2) + "C" + (x1 - 4) + " " + (y + 3.2) + " " + (x0 + 4) + " " + (y + 3.2) + " " + x0 + " " + (y + 1.2) + "Z", "#4a1016", null, 0, ' opacity=".2"') +
        P("M100 " + (y + 1.6) + "V" + (yd + .8) + "M96.4 " + (y + 1.6) + "V" + (yd + .6) + "M103.6 " + (y + 1.6) + "V" + (yd + .6), null, "#c9c0c4", .35, ' opacity=".6"') + "</g>" + P(ouv, null, noir, .8);
      /* plis du sourire et fossettes */
      s += P("M" + (x0 - 1.6) + " " + (y - 3.4) + "Q" + (x0 - 3) + " " + (y - .4) + " " + (x0 - 1.4) + " " + (y + 2.8) + "M" + (x1 + 1.6) + " " + (y - 3.4) + "Q" + (x1 + 3) + " " + (y - .4) + " " + (x1 + 1.4) + " " + (y + 2.8), null, t.o2, 1, ' opacity=".85" stroke-linecap="round"');
      return s + (R ? "" : men(123.4));
    }
    if (m === "oh") return E(100, 115.6, f ? 5 : 4.8, 6.2, f ? t.lv : t.lf, f ? "" : ' opacity=".8"') + E(100, 115.7, 3.7, 4.9, "#4a1016", ' stroke="' + noir + '" stroke-width=".7"') + P("M97.2 112.6Q100 111 102.8 112.6Q100 113.7 97.2 112.6Z", "#fdfbf8") + E(100, 119, 2.5, 1.4, "#d9606a") + men(124);
    var g0, d0, mi;   /* coins et milieu du trait */
    if (m === "ferme") { g0 = [91.2, 115.2]; d0 = [108.8, 115.2]; mi = [113.2, 113.2]; }
    else if (m === "doute") { g0 = [92, 115.6]; d0 = [108.6, 112.2]; mi = [115.8, 111.4]; }
    if (g0) {
      var tr = "M" + g0.join(" ") + "C95 " + mi[0] + " 104.6 " + mi[1] + " " + d0.join(" "), my = (mi[0] + mi[1]) / 2 + .3;
      s += f ? P("M" + g0.join(" ") + "C94.6 " + (my - 2.6) + " 98 " + (my - 3.2) + " 100 " + (my - 2.4) + "C102 " + (my - 3.4) + " 105.4 " + (my - 2.6) + " " + d0.join(" ") + "C104.6 " + mi[1] + " 95 " + mi[0] + " " + g0.join(" ") + "Z", t.lf) + P(tr + "C105.6 " + (my + 4.6) + " 94.6 " + (my + 5) + " " + g0.join(" ") + "Z", t.lv) : P("M94.6 " + (my + 1.4) + "C98 " + (my + 2.2) + " 102.6 " + (my + 2) + " 105.8 " + (my + 1) + "C104 " + (my + 4) + " 97.4 " + (my + 4.4) + " 94.6 " + (my + 1.4) + "Z", t.lv, null, 0, ' opacity=".9"');
      s += P(tr, null, noir, f ? 1.05 : 1.4) + (m === "ferme" ? P("M89.6 113.6Q88.8 115.6 90 117.4M110.4 113.6Q111.2 115.6 110 117.4", null, t.o2, 1, ' opacity=".8"') : P("M109 108.6Q110.8 110.4 110 112.8", null, t.o2, 1, ' opacity=".9"'));
      return s + men(f ? 121 : 120.4);
    }
    return null;
  }
  function visage(p, peau, chev, u) {
    var f = p.genre === "f", sk = peau, s = "", v = u + "vz", XP = exprDe(p.expr);
    var lum = hex(sk), L = (lum[0] * .3 + lum[1] * .59 + lum[2] * .11) / 255, o1 = chair(sk, L > .6 ? .2 : .27), o2 = chair(sk, L > .6 ? .36 : .45), cl = clairP(sk, L > .6 ? .55 : .3), trait = chair(sk, .66);
    var arc = chev.indexOf("url") === 0, brow = arc ? "#33231d" : melange(teinte(chev, -.28), "#2a1712", .35), iris = YEUX[p.yeux].c, lid = "#1a0f10";
    var face = f ? "M67.4 78C66.8 53 82 37.6 100 37.6C118 37.6 133.2 53 132.6 78C132.4 88 131 96 128 103C125.4 109 119 117.6 111.4 124.4C107.4 128 103.6 129.6 100 129.6C96.4 129.6 92.6 128 88.6 124.4C81 117.6 74.6 109 72 103C69 96 67.6 88 67.4 78Z"
      : "M67 78C66.4 53 82 37.6 100 37.6C118 37.6 133.6 53 133 78C132.9 88 132 97 129.8 105.4C128.4 110.6 121.4 119.6 113.6 126.4C110.4 129.2 106.4 130.4 100 130.4C93.6 130.4 89.6 129.2 86.4 126.4C78.6 119.6 71.6 110.6 70.2 105.4C68 97 67.1 88 67 78Z";
    var W = f ? 8.6 : 8.2, H = (f ? 5 : 3.9) * (XP.h || 1), H2 = (f ? 3.1 : 2.7) * (XP.b || 1), R = (f ? 4.7 : 4.2) * (XP.r || 1), ex = 114.2, ey = 86.4, rot = f ? -7 : -4;
    var haut6 = "M" + (-W) + " 1.7C" + (-W * .7) + " " + (-H * .7) + " " + (-W * .25) + " " + (-H) + " " + (W * .15) + " " + (-H) + "C" + (W * .6) + " " + (-H) + " " + (W * .85) + " " + (-H * .5) + " " + W + " .2";
    var oD = haut6 + "C" + (W * .7) + " " + (H2 * .8) + " " + (W * .35) + " " + H2 + " 0 " + H2 + "C" + (-W * .45) + " " + H2 + " " + (-W * .7) + " " + (H2 * .9) + " " + (-W) + " 1.7Z";
    s += "<defs>" + lgU(v + "b", 74, 50, 128, 122, [[0, clairP(sk, .2)], [.5, sk], [1, chair(sk, .1)]]) + defDoux(v + "j", L > .5 ? "#e8604f" : "#a83a26", f ? .3 : .14) +
      lgU(v + "i", 0, -R, 0, R, [[0, teinte(iris, -.55)], [.5, teinte(iris, .05)], [1, teinte(iris, .55)]]) + lgU(v + "s", 0, -H, 0, H2, [[0, "#a9a0ab"], [.5, "#eeeaec"], [1, "#fbfafa"]]) +
      '<clipPath id="' + v + 'k"><path d="' + face + '"/></clipPath><clipPath id="' + v + 'e"><path d="' + oD + '"/></clipPath></defs>';
    [-1, 1].forEach(function (g) {
      s += '<g transform="translate(100 0) scale(' + g + ' 1)">' + P("M32 81C34.6 77 38.8 78 38.8 84C38.8 90 36.8 96.4 33.4 97.6C32.2 97.6 31.4 96 31.2 94Z", g < 0 ? sk : o1, trait, .6) + P("M34 83.4C36.4 82 36.8 85 36 88C35.4 90.4 34.6 92 33.6 93L33.2 87Z", o2, null, 0, ' opacity=".75"') + "</g>";
    });
    s += P(face, "url(#" + v + "b)", trait, .7) + '<g clip-path="url(#' + v + 'k)">';
    /* aplats d'ombre : côté droit et creux de la joue (d'un seul tenant), joue gauche, ombre des cheveux */
    s += P("M124.6 60C128 74 127.6 84 126.6 92C125.6 98.6 121.6 104.6 116.4 109.4C117.4 114.4 115.6 121 108.6 131H140V56Z", o1, null, 0, ' opacity=".85"') + P("M131.2 74C131.2 92 128.6 104 118 118L108 131H140V70Z", o2, null, 0, ' opacity=".4"') +
      P("M66 92C70.6 97.6 76.4 103.4 82.6 107C80.6 112.6 83.4 119 90 128L66 118Z", o1, null, 0, ' opacity="' + (f ? ".34" : ".5") + '"') +
      P("M64 34H136V74C133 66 128 60.6 120 58C108 62.4 92 63 80 60C73 63 69 68.6 66 76Z", o2, null, 0, ' opacity=".42"') +
      P("M73.4 95.6C77.4 97.8 83.4 99.2 90 98.2C84.6 102.4 77 101.4 73.4 95.6Z", cl, null, 0, ' opacity=".5"') + E(80, 101.6, 8.4, 5, "url(#" + v + "j)") + E(119.6, 101.6, 8, 5, "url(#" + v + "j)") +
      P("M130.6 72C131 90 129.4 101 123.4 109.8C128.4 103.4 131.8 96 132.4 80Z", clairP(sk, .35), null, 0, ' opacity="' + (L > .6 ? ".55" : ".4") + '"') + "</g>";
    var oeil = function (g) {
      var k = g < 0 ? 1 : -1;
      return P("M104.4 " + (f ? 83.2 : 82.6) + "C108 79 116 77.6 124.6 82.4C121 86 109 87.4 104.4 83.2Z", o1, null, 0, ' opacity=".6"') +
        '<g transform="translate(' + ex + " " + ey + ") rotate(" + rot + ')">' + P(oD, "url(#" + v + "s)") + '<g clip-path="url(#' + v + 'e)">' + C(0, -.7, R, "url(#" + v + "i)") + C(0, -.7, R - .3, "none", ' stroke="' + teinte(iris, -.7) + '" stroke-width=".8"') + C(0, -.9, R * .42, "#0b0708") + P("M" + (-R * .62) + " " + (R * .3) + "Q0 " + (R * .86) + " " + (R * .62) + " " + (R * .3), null, teinte(iris, .7), .7, ' opacity=".7"') +
        P(haut6 + "L" + W + " 1.6C" + (W * .5) + " " + (-H * .42) + " " + (-W * .5) + " " + (-H * .42) + " " + (-W) + " 1.7Z", "#160b14", null, 0, ' opacity=".34"') + C(k * R * .36, -R * .42, R * .24, "#fff") + "</g>" +
        /* trait de paupière en biseau, pointe vers la tempe */
        P("M" + (-W - .7) + " 2.4C" + (-W * .74) + " " + (-H * .9) + " " + (-W * .25) + " " + (-H - (f ? 1.5 : 1)) + " " + (W * .15) + " " + (-H - (f ? 1.6 : 1.1)) + "C" + (W * .62) + " " + (-H - (f ? 1.5 : 1)) + " " + (W * .9) + " " + (-H * .8) + " " + (f ? (W + 3.4) + " " + (-H * .62) : (W + 1.4) + " " + (-H * .1)) + "C" + (W + 1.2) + " .2 " + (W + .6) + " .6 " + (W - .2) + " .8C" + (W * .84) + " " + (-H * .3) + " " + (W * .56) + " " + (-H + .5) + " " + (W * .15) + " " + (-H + .5) + "C" + (-W * .25) + " " + (-H + .5) + " " + (-W * .6) + " " + (-H * .5) + " " + (-W - .7) + " 2.4Z", lid) +
        P("M" + (-W * .3) + " " + (H2 + .2) + "Q" + (W * .45) + " " + (H2 + .3) + " " + (W * .95) + " .8", null, trait, f ? .8 : .7, ' opacity=".8"') + P("M" + (-W * .62) + " " + (-H * .9 - 1.6) + "C" + (-W * .2) + " " + (-H - 3) + " " + (W * .5) + " " + (-H - 3) + " " + (W * .96) + " " + (-H * .8 - 1), null, o2, .8, ' opacity=".85"') + "</g>";
    };
    var sour = f ? P("M104.4 77.6L105 74.8C111 73 117.4 70.8 121.4 70.8C124 71.6 126.4 74 128 77C124.4 75 121.8 74 119.6 74C114.6 74.6 109.4 76.4 104.4 77.6Z", brow)
      : P("M104 78.4L104.6 75C110.6 73.6 117 71.5 121.4 71.4C124.6 72.4 126.8 75 128 78C124.6 76.2 122 75.2 119.6 75.2C114.4 75.8 109.2 77.6 104 78.4Z", brow);
    /* œil fermé : clin d'œil (cils vers le bas) ou fou rire (arc vers le haut) */
    var ferme = function (haut) {
      var y = haut ? 2.2 : -.6, c = haut ? -5.6 : 4.4;
      return '<g transform="translate(' + ex + " " + ey + ") rotate(" + (haut ? 0 : rot) + ')">' + P("M" + (-W) + " " + (y - 1) + "Q0 " + (c - 4) + " " + W + " " + (y - 1), null, o1, 3.4, ' opacity=".55"') +
        P("M" + (-W) + " " + y + "Q0 " + c + " " + (W + (f ? 2.6 : .8)) + " " + (y - (haut ? 0 : .8)) + "Q0 " + (c + (haut ? 3 : 2.4)) + " " + (-W) + " " + y + "Z", lid, lid, f ? 1.1 : .8, ' stroke-linejoin="round"') +
        P("M" + (-W * .7) + " " + (haut ? 4.4 : 5) + "Q0 " + (haut ? 5.4 : 6.6) + " " + (W * .8) + " " + (haut ? 4 : 3.8), null, o2, .8, ' opacity=".7"') + "</g>";
    };
    /* iris remplacé par une étoile ; ou regard lumineux, avec une traînée vers la tempe */
    var special = function () {
      if (XP.oeil === "etoile") return '<g transform="translate(' + ex + " " + (ey - .5) + ')">' + C(0, 0, R + .2, sk === "" ? "#fff" : "#fbfafa") + etoile(0, .2, f ? 5.6 : 5, "#ffc928", ' stroke="#b86e00" stroke-width=".7" stroke-linejoin="round"') + etoile(-.4, -.4, 2.3, "#fff3b0", "") + "</g>";
      if (XP.oeil !== "feu") return "";
      return '<g transform="translate(' + ex + " " + ey + ") rotate(" + rot + ')">' + '<g class="av-regard">' + E(0, -.4, W * 1.75, H * 2.3, "url(#" + v + "h)") + P("M" + (W * .3) + " " + (-H * .9) + "C" + (W + 3) + " " + (-H * 1.7) + " " + (W + 7) + " " + (-H * 2.6) + " " + (W + 10.5) + " " + (-H * 4) + "C" + (W + 9.4) + " " + (-H * 1.9) + " " + (W + 5) + " " + (-H * .3) + " " + (W * .6) + " " + (H2 * .5) + "Z", "url(#" + v + "t)") + "</g>" +
        '<g clip-path="url(#' + v + 'e)">' + P(oD, "url(#" + v + "f)") + C(0, -.6, R * .5, "#fff") + "</g></g>";
    };
    if (XP.oeil === "feu") s += "<defs>" + defDoux(v + "h", "#35d6ff", .85) + lgU(v + "t", 0, 0, W + 10, -H * 3.4, [[0, "#e9fdff", .95], [.45, "#4fdcff", .8], [1, "#2a8cff", 0]]) + lgU(v + "f", 0, -H, 0, H2, [[0, "#2fb8f5"], [.5, "#a8f3ff"], [1, "#e9fdff"]]) + "</defs>";
    var sourc = function (q) { q = q || [0, 0]; return q[0] || q[1] ? '<g transform="translate(0 ' + q[0] + ") rotate(" + q[1] + ' 116 75)">' + sour + "</g>" : sour; };
    var od = XP.oeil === "rire" ? ferme(1) : oeil(1) + special(), og = XP.oeil === "rire" ? ferme(1) : XP.oeil === "clin" ? ferme(0) : oeil(-1) + special();
    s += od + sourc(XP.sd) + '<g transform="matrix(-1 0 0 1 200 0)">' + og + sourc(XP.sg) + "</g>";
    /* larmes de rire */
    if (XP.oeil === "rire") [1, -1].forEach(function (g) { s += '<g transform="translate(' + (100 + g * 27) + ' 90) scale(' + g + ' 1)">' + P("M0 0C2.8 3.2 4.6 5.8 3.8 8.4C3 10.8 -.4 10.6 -1.2 8.2C-1.8 5.8 -.8 3 0 0Z", "#8fdcff", "#3a9ad6", .6) + P("M.2 5.4Q-.4 7.6 .8 8.8", null, "#fff", .9) + "</g>"; });
    var pau = '<g transform="translate(' + ex + " " + ey + ") rotate(" + rot + ')"><g transform="scale(1.1 1.25)">' + P(oD, o1) + "</g>" + P("M" + (-W) + " 2Q0 " + (H2 + 1.6) + " " + (W + (f ? 2.4 : .6)) + " " + (f ? -.8 : .6), null, lid, f ? 1.7 : 1.3) + "</g>";
    if (XP.oeil !== "rire") s += '<g class="av-paupiere" opacity="0">' + pau + (XP.oeil === "clin" ? "" : '<g transform="matrix(-1 0 0 1 200 0)">' + pau + "</g>") + "</g>";
    /* nez : un plan d'ombre net et un éclat, sans modelé réaliste */
    s += P("M102.6 82C102.4 89 103.4 95.6 105.6 100.6C106 103 104 104.4 100.6 104.4C102 102.4 102.2 100 101.4 97.6C101 92 101.4 87 102.6 82Z", o1) + P("M95.6 102.2C96.6 104.6 98.6 104.4 100 105.4C101.4 104.4 103.6 104.6 104.6 102.2C103.6 106.4 101.6 106.6 100 107.4C98.4 106.6 96.4 106.2 95.6 102.2Z", o2) + P("M96.2 103Q97.4 102.2 98.4 103.4M103.8 103Q102.6 102.2 101.6 103.4", null, trait, .9) +
      P("M99.2 86C99 91 98.8 95 98.2 98.4C98.6 100 100 100 100.4 98.6C100.2 94 100.2 90 100.2 86Z", cl, null, 0, ' opacity=".8"');
    /* bouche */
    var lv = melange(sk, L > .5 ? "#b5443f" : "#8a332e", f ? .58 : .26), lf = chair(lv, .22), b = XP.m === "coin" ? 1 : 0;
    var autre = bouche(XP.m, { f: f, lv: lv, lf: lf, o2: o2, sk: sk });
    if (autre !== null) return s + autre;
    var g0 = "91.4 " + (113.6 + b * .3), d0 = "108.8 " + (113.4 - b * 1.9);
    if (f) s += P("M" + g0 + "C94.6 112 97.4 110.8 98.8 110.8L100.2 111.5L101.6 110.7C103.4 110.6 106 111 " + d0 + "C106 113.6 103 114.6 100.2 114.6C97 114.6 94 114.4 " + g0 + "Z", lf) + P("M92.6 114C95 114.6 97.4 114.8 100.2 114.8C103 114.8 105.8 113.8 107.8 " + (113.6 - b * 1.4) + "C105.8 117.6 103 119.2 100.2 119.2C97.2 119.2 94.6 117.6 92.6 114Z", lv) + P("M97 116.6Q99.4 117.5 102 116.5Q99.6 118.2 97 116.6Z", "#fff", null, 0, ' opacity=".4"');
    else s += P("M94.4 112.8C97 111.6 98.6 111.6 100 112.2C101.6 111.4 103.6 111.2 106 " + (112.4 - b) + "L100 114.4Z", lf, null, 0, ' opacity=".7"') + P("M95 115C98 116 102.6 115.8 105.8 114.4C104 117.6 97.4 118.2 95 115Z", lv, null, 0, ' opacity=".9"');
    s += P("M" + g0 + "C95 114.7 97.6 114.6 100 114.9C103 114.6 106 113.6 " + d0, null, chair(lv, .72), f ? 1.05 : 1.3) + (b ? P("M109 109.6Q110.6 111 110 113", null, o2, 1, ' opacity=".9"') : "") +
      P("M95.4 " + (f ? 121 : 120) + "Q100 " + (f ? 123 : 122.4) + " 104.6 " + (f ? 121 : 120) + "Q100 " + (f ? 121.4 : 120.4) + " 95.4 " + (f ? 121 : 120) + "Z", o2, null, 0, ' opacity=".9"');
    return s;
  }

  /* ---------- mèches sculptées : feuilles effilées, un côté à l'ombre, un éclat ----------
     m = [x racine, y racine, x contrôle, y contrôle, x pointe, y pointe, largeur] */
  function mecheS(m, c, hl, ligne) {
    var g = [], d = [], mi = [], i, n = 11;
    for (i = 0; i <= n; i++) {
      var t = i / n, q = 1 - t, x = q * q * m[0] + 2 * q * t * m[2] + t * t * m[4], y = q * q * m[1] + 2 * q * t * m[3] + t * t * m[5];
      var dx = 2 * q * (m[2] - m[0]) + 2 * t * (m[4] - m[2]), dy = 2 * q * (m[3] - m[1]) + 2 * t * (m[5] - m[3]), l = Math.sqrt(dx * dx + dy * dy) || 1, w = m[6] * .5 * (.55 + .45 * Math.sin(Math.min(1, t * 1.7) * 1.57)) * (t < .45 ? 1 : Math.pow(1 - (t - .45) / .55, .75));
      g.push([x - dy / l * w, y + dx / l * w]); d.push([x + dy / l * w, y - dx / l * w]); mi.push([x, y]);
    }
    function li(a, mv) { return (mv ? "M" : "L") + a.map(function (q) { return f5(q[0]) + " " + f5(q[1]); }).join("L"); }
    /* le côté sombre est celui qui est à droite ou en bas (lumière en haut à gauche) */
    var sg = g[5][0] + g[5][1] > d[5][0] + d[5][1] ? g : d, cg = sg === g ? d : g;
    var ec = mi.slice(1, 8).map(function (q, k) { return [(q[0] + cg[k + 1][0]) / 2, (q[1] + cg[k + 1][1]) / 2]; });
    return P(li(g, 1) + li(rev(d)) + "Z", c, ligne, .9) + P(li(mi, 1) + li(rev(sg)) + "Z", ligne, null, 0, ' opacity=".36"') + P(li(ec, 1), null, hl, Math.min(1.1, m[6] * .085), ' opacity=".42"');
  }
  function sculpte(l, c, hl, ligne) { return l.map(function (m) { return mecheS(m, c, hl, ligne); }).join(""); }
  function miroirM(l) { return l.concat(l.map(function (m) { return [200 - m[0], m[1], 200 - m[2], m[3], 200 - m[4], m[5], m[6]]; })); }
  /* côtés courts en dégradé (taper) */
  function cotesCourts(c, u2, y1) {
    var id = "cc" + (++NPOIL) + "_" + UID, d = "M66.2 " + y1 + "C64.6 76 64.4 62 70 52L78 50C73.6 60 71.4 70 70.8 " + (y1 - 4) + "Z", x = P(d, "url(#" + id + ")");
    if (c.charAt(0) !== "#") c = "#7a5aa8";
    return "<defs>" + lgU(id, 0, 52, 0, y1, [[0, c, 1], [.5, c, .8], [1, c, .12]]) + "</defs>" + x + '<g transform="matrix(-1 0 0 1 200 0)">' + x + "</g>";
  }
  /* coupes redessinées : renvoie null si la coupe n'est pas concernée */
  function coupe20(k, c, hl, ligne, A) {
    var S = function (l) { return sculpte(l, c, hl, ligne); }, cal = function (d) { return P(d, c, ligne, .8) + P(d, ligne, null, 0, ' opacity=".34"'); };
    switch (k) {
      case 0: /* frange texturée, côtés courts */
        if (A) return "";
        return cotesCourts(c, 0, 84) + cal("M66.6 66C62 46 78 26 101 25C124 25 138 45 133.6 66C128 58 114 52 100 52C86 52 72 58 66.6 66Z") +
          S([[128, 40, 140, 46, 136, 68, 13], [72, 42, 61, 50, 65, 70, 13], [112, 30, 134, 28, 137, 50, 14], [90, 30, 70, 26, 62, 48, 14], [122, 38, 132, 50, 125, 66, 13], [80, 38, 66, 50, 74, 68, 13], [114, 34, 124, 48, 113, 67, 14], [90, 36, 76, 50, 86, 70, 14], [104, 32, 112, 50, 98, 71, 15],
            [98, 30, 86, 18, 72, 26, 12], [104, 30, 112, 15, 128, 25, 12], [100, 32, 98, 18, 108, 15, 10]]);
      case 1: /* volume balayé en arrière, raie basse */
        if (A) return "";
        return cotesCourts(c, 0, 84) + cal("M67 64C62 44 78 24 102 24C125 24 138 44 133 64C130 56 122 52 114 52C100 54 80 54 67 64Z") +
          S([[74, 58, 58, 44, 70, 24, 13], [130, 58, 142, 48, 134, 30, 12], [82, 56, 62, 32, 84, 14, 15], [126, 54, 142, 36, 126, 20, 13], [92, 54, 72, 26, 98, 10, 16], [120, 53, 134, 28, 114, 13, 14], [102, 54, 84, 24, 112, 9, 16], [112, 53, 104, 26, 128, 15, 14], [117, 53, 122, 36, 136, 27, 10]]);
      case "p-fade": /* dégradé haut, dessus en pics */
        if (A) return "";
        return cotesCourts(c, 0, 80) + cal("M69 60C66 42 80 26 100 26C120 26 134 42 131 60C124 54 112 52 100 52C88 52 76 54 69 60Z") +
          S([[73, 57, 62, 44, 64, 29, 11], [127, 57, 138, 44, 137, 29, 11], [80, 55, 70, 36, 75, 18, 12], [120, 55, 131, 36, 127, 18, 12], [89, 54, 80, 30, 89, 11, 13], [112, 54, 122, 30, 114, 12, 13], [100, 54, 94, 28, 103, 7, 14], [95, 55, 90, 38, 97, 22, 9], [107, 55, 112, 38, 106, 21, 9]]);
      case "p-wolf": /* wolf cut : étages effilés, pointes vers l'extérieur */
        if (A) return cal("M64 80C56 44 78 25 100 25C122 25 144 44 136 80L138 118H62Z") + S(miroirM([[70, 80, 62, 116, 46, 134, 13], [76, 86, 72, 118, 60, 142, 13], [84, 92, 82, 122, 76, 144, 13], [92, 96, 92, 120, 90, 140, 12]]));
        return S(miroirM([[72, 62, 66, 98, 54, 116, 11], [72, 50, 58, 78, 52, 96, 13]])) + cal("M65 72C60 44 78 25 100 25C122 25 140 44 135 72C128 60 114 54 100 54C86 54 72 60 65 72Z") +
          S([[120, 34, 146, 46, 142, 80, 15], [80, 34, 54, 46, 58, 80, 15], [112, 30, 134, 44, 131, 78, 14], [88, 30, 66, 44, 69, 78, 14], [106, 30, 126, 48, 119, 73, 13], [94, 30, 74, 48, 81, 73, 13], [100, 30, 114, 50, 106, 74, 12], [97, 30, 86, 50, 93, 76, 12], [98, 30, 88, 20, 76, 24, 10], [102, 30, 112, 19, 125, 24, 10]]);
      case 6: /* longs, volume et grandes mèches souples, raie décalée */
        if (A) return cal("M62 84C54 42 78 22 102 22C126 22 146 42 139 84C141 118 146 142 146 164H54C54 142 59 118 62 84Z") + S(miroirM([[66, 90, 50, 130, 52, 178, 17], [78, 96, 70, 134, 70, 176, 16]]));
        return P("M107 25C82 21 58 40 62 84C62 104 58 128 60 150C66 140 71 124 71.4 104C70 92 70 78 76 66C82 56 98 50 107 40Z", c, ligne, .8) + P("M105 25C130 22 143 44 138 84C138 104 142 128 140 150C134 140 129.4 124 129 104C130.6 90 130 74 124 62C119 53 111 48 106 40Z", c, ligne, .8) +
          S([[70, 70, 46, 120, 58, 180, 15], [130, 70, 154, 120, 142, 180, 15], [68, 84, 62, 130, 72, 174, 13], [132, 84, 138, 130, 128, 174, 13],
            [106, 27, 66, 26, 65, 92, 15], [107, 28, 78, 40, 67, 104, 13], [107, 30, 86, 52, 71, 86, 12], [106, 27, 138, 28, 135.4, 92, 14], [106, 30, 128, 46, 132, 104, 12]]);
      case 7:
        if (A) return S([[122, 42, 158, 34, 156, 96, 17], [122, 44, 150, 50, 148, 122, 18], [124, 46, 168, 62, 150, 142, 16], [126, 48, 146, 80, 160, 134, 13], [124, 48, 138, 90, 144, 158, 13]]);
        return P("M66 84C61 52 79 30 100 30C121 30 139 52 134 84C131.6 65 119 52.6 100 51C81 52.6 68.4 65 66 84Z", c, ligne, .8) +
          S([[66.6, 80, 64, 46, 118, 40, 12], [74, 62, 80, 42, 119, 40, 12], [86, 54.6, 98, 42, 121, 41, 11], [100, 51.6, 110, 44, 122, 42, 10], [133.4, 80, 136, 56, 122, 42, 12], [126, 61, 128, 50, 122, 42, 10]]) +
          S([[69, 70, 62, 84, 68, 102, 6]]) + P("M119.6 45.6l9 -4.6", null, "#8e2b52", 5) + P("M119.6 44.4l8.4 -4.2", null, "#e87aa6", 1.4);
    }
    return null;
  }

  /* ---------- v21 : les neuf autres coupes en mèches sculptées ---------- */
  /* ruban ondulé de (x0,y0) à (x1,y1) : amplitude a, n demi-vagues, phase p */
  function rubanS(m, c, hl, ligne) {
    var g = [], d = [], mi = [], i, N = 22, x0 = m[0], y0 = m[1], x1 = m[2], y1 = m[3], w = m[4], a = m[5], n = m[6], p = m[7] || 0;
    for (i = 0; i <= N; i++) { var t = i / N; mi.push([x0 + (x1 - x0) * t + Math.sin(t * n * 3.1416 + p) * a * Math.min(1, t * 2.4), y0 + (y1 - y0) * t]); }
    for (i = 0; i <= N; i++) { var u1 = mi[Math.max(0, i - 1)], u2 = mi[Math.min(N, i + 1)], dx = u2[0] - u1[0], dy = u2[1] - u1[1], l = Math.sqrt(dx * dx + dy * dy) || 1, q = i / N, e = w * .5 * (q < .7 ? 1 : Math.pow(Math.max(0, 1 - (q - .7) / .3), .7)); g.push([mi[i][0] - dy / l * e, mi[i][1] + dx / l * e]); d.push([mi[i][0] + dy / l * e, mi[i][1] - dx / l * e]); }
    function li(z, mv) { return (mv ? "M" : "L") + z.map(function (q) { return f5(q[0]) + " " + f5(q[1]); }).join("L"); }
    return P(li(g, 1) + li(rev(d)) + "Z", c, ligne, .9) + P(li(mi, 1) + li(rev(d)) + "Z", ligne, null, 0, ' opacity=".34"') + P(li(mi.slice(2, 16).map(function (q, k) { return [(q[0] + g[k + 2][0]) / 2, (q[1] + g[k + 2][1]) / 2]; }), 1), null, hl, 1, ' opacity=".4"');
  }
  /* natte plaquée le long du crâne, du front vers l'arrière */
  function rangNatte(q, c, hl, ligne) {
    var r = "", n = 7, k, ang = Math.atan2(q[3] - q[1], q[2] - q[0]) * 180 / Math.PI + 90;
    for (k = n; k >= 0; k--) { var t = k / n, x = q[0] + (q[2] - q[0]) * t + (q[4] || 0) * Math.sin(t * 3.14), y = q[1] + (q[3] - q[1]) * t, z = 1 - t * .3, sg = k % 2 ? 1 : -1;
      r += '<g transform="translate(' + f5(x) + " " + f5(y) + ") rotate(" + f5(ang + sg * 32) + ") scale(" + z.toFixed(2) + ')">' + E(0, 0, 2.5, 3.9, c, ' stroke="' + ligne + '" stroke-width=".7"') + P("M-.9 -2.2Q-1.6 0 -.8 2", null, hl, .7, ' opacity=".55"') + "</g>"; }
    return r;
  }
  function coupe21(k, c, hl, ligne, A) {
    var S = function (l) { return sculpte(l, c, hl, ligne); }, cal = function (d) { return P(d, c, ligne, .8) + P(d, ligne, null, 0, ' opacity=".34"'); }, pl = function (d) { return P(d, c, ligne, .8); };
    var R = function (l) { return l.map(function (m) { return rubanS(m, c, hl, ligne); }).join(""); };
    var mirR = function (l) { return l.concat(l.map(function (m) { return [200 - m[0], m[1], 200 - m[2], m[3], m[4], -m[5], m[6], -(m[7] || 0)]; })); };
    var raie = function (y0, y1) { return P("M100 " + y0 + "V" + y1, null, ligne, 1.1, ' opacity=".8"'); };
    var elast = function (x, y, a, co) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')">' + E(0, 0, 4, 5.4, co, ' stroke="' + teinte(co, -.45) + '" stroke-width=".7"') + P("M-1.6 -3.6Q0 0 -1.6 3.6M1 -4Q2.4 0 1 4", null, teinte(co, .5), .8) + "</g>"; };
    var tire = "M66 84C61 52 79 30 100 30C121 30 139 52 134 84C131.6 65 119 52.6 100 51C81 52.6 68.4 65 66 84Z";
    var gauche = "M100.6 25C78 21 58 42 62 84C62 104 58 128 60 150C66 140 71 124 71.4 104C70 92 70 78 76 66C82 56 94 50 100.6 40Z";
    switch (k) {
      case "p-lorenzini": /* façon RnBoi : raie au milieu, gros volume, mèches rideau qui retombent vers les pommettes, côtés courts */
        if (A) return "";
        return cotesCourts(c, 0, 78) + cal("M67 70C57 56 60 34 74 23C82 16.6 91 14 100 14C109 14 118 16.6 126 23C140 34 143 56 133 70C129 60 114 52 100 40C86 52 71 60 67 70Z") +
          S(miroirM([[80, 24, 56, 34, 62, 70, 14], [88, 19, 48, 34, 67, 84, 14], [94, 17.6, 54, 28, 73, 90, 14], [97, 18, 64, 26, 71, 77, 14], [98.6, 19, 72, 32, 79, 80, 13], [99.4, 22, 86, 40, 78, 66, 11], [99.7, 25, 93, 42, 86, 60, 8], [98, 17.6, 86, 15, 72, 27, 9]])) + raie(17, 38);
      case "p-rideau": { /* longs + frange rideau */
        if (A) return coupe20(6, c, hl, ligne, true);
        var gd = pl(gauche);
        return gd + '<g transform="matrix(-1 0 0 1 200 0)">' + gd + "</g>" + S(miroirM([[70, 70, 46, 120, 58, 180, 15], [68, 84, 62, 130, 72, 174, 13], [98, 27, 58, 26, 62, 98, 16], [99, 28, 72, 34, 58, 86, 14], [99.4, 30, 86, 46, 64, 78, 13], [99.6, 33, 93, 50, 74, 68, 10]])) + raie(27, 36);
      }
      case "p-couettes":
        if (A) return "";
        return S(miroirM([[62, 60, 36, 62, 36, 112, 14], [64, 58, 42, 78, 47, 138, 15], [65, 60, 52, 88, 58, 146, 14], [66, 60, 58, 90, 69, 126, 11]])) + cal(tire) +
          S(miroirM([[70, 80, 63, 70, 66, 60, 8], [99, 49, 82, 50, 68, 62, 10], [99, 43, 82, 42, 67, 60, 11], [99.4, 37, 80, 33, 66, 58, 12], [72, 62, 61, 80, 68, 106, 5]])) + raie(31, 49) + elast(65.6, 59, 20, "#e2558f") + elast(134.4, 59, -20, "#e2558f");
      case "p-demi": { /* dessus tiré vers l'arrière, longs lâchés, nœud */
        if (A) return coupe20(6, c, hl, ligne, true);
        var noeud = '<g transform="translate(125 38) rotate(28) scale(.8)">' + P("M-2 2L-10 20L-5.4 18L-3 22L1 3ZM2 2L9 19L4.6 17.6L3 22L-1 3Z", "#e9d9bf", "#8d7a5c", 1.2) + P("M0 0C-6 -12 -20 -14 -21 -5C-22 4 -10 6 0 2Z", "#fbf3e6", "#8d7a5c", 1.4) + P("M0 0C6 -12 20 -14 21 -5C22 4 10 6 0 2Z", "#f1e4cf", "#8d7a5c", 1.4) + P("M-17 -5Q-10 -5 -3 0M17 -5Q10 -5 3 0", null, "#b9a582", 1) + E(0, 1, 3.6, 3.6, "#e3cda6", ' stroke="#8d7a5c" stroke-width=".9"') + "</g>";
        return S(miroirM([[72, 60, 48, 110, 58, 180, 15], [70, 66, 50, 100, 66, 172, 13], [70, 76, 72, 120, 60, 166, 9]])) + cal(tire) +
          S([[67, 78, 62, 44, 116, 34, 13], [74, 62, 80, 40, 118, 35, 12], [86, 54.6, 98, 40, 120, 36, 11], [100, 51.6, 110, 42, 121, 38, 10], [133, 78, 137, 54, 123, 38, 12], [126, 61, 128, 50, 122, 38, 10], [71, 62, 59, 86, 67, 116, 6]]) + noeud;
      }
      case "p-ondules": /* mi-longs ondulés, raie sur le côté */
        if (A) return cal("M62 80C54 42 78 24 102 24C126 24 146 42 138 80L142 126H58Z") + R(mirR([[72, 54, 55, 138, 15, 3.4, 3, 0], [76, 70, 70, 140, 14, 3, 3, 1.6]]));
        return R([[74, 46, 58, 140, 13, 3.6, 3.6, 0], [126, 46, 142, 140, 13, 3.6, 3.6, 3.1], [66, 60, 68, 134, 11, 3.2, 3.4, 1.8], [134, 60, 132, 134, 11, 3.2, 3.4, 1.2]]) +
          pl("M107 25C82 21 58 40 63 84C65 88 68 88 69.4 84C70 74 74 64 82 57C92 51 103 48 107 38Z") + pl("M106 25C130 23 143 44 137 84C135 88 132 88 131 84C131 72 126 60 118 53C112 48 107 44 106 38Z") +
          S([[107, 26, 68, 24, 63, 80, 15], [108, 27, 76, 36, 69, 86, 13], [108, 30, 90, 52, 71, 70, 12], [107, 26, 138, 28, 136, 80, 14], [107, 30, 128, 44, 131, 86, 12]]);
      case "p-boxer": { /* nattes plaquées + deux longues nattes */
        if (A) return natte(72, -1, c, hl, ligne, "#d9a520") + natte(128, 1, c, hl, ligne, "#d9a520");
        var rg = "";
        [[68.4, 74, 73, 42, -5], [131.6, 74, 127, 42, 5], [73.6, 60, 80, 36, -3], [126.4, 60, 120, 36, 3], [82, 54.6, 87, 33, -1.4], [118, 54.6, 113, 33, 1.4], [91, 52, 94, 31.6, 0], [109, 52, 106, 31.6, 0], [100, 51.6, 100, 31, 0]].forEach(function (q) { rg += rangNatte(q, c, hl, ligne); });
        return cal(tire) + rg;
      }
      case 5: /* carré net, frange droite effilée */
        if (A) return cal("M62 84C55 44 76 21 100 21C124 21 145 44 138 84L141 118C130 124 70 124 59 118Z");
        return S(miroirM([[70, 56, 54, 90, 59, 126, 13], [74, 60, 60, 96, 68, 128, 13], [72, 76, 70, 104, 76, 122, 8]])) + cal("M65 68C61 44 76 21.4 100 21.4C124 21.4 139 44 135 68C124 56 76 56 65 68Z") +
          S([[88, 23, 56, 34, 62, 86, 15], [112, 23, 144, 34, 138, 86, 15], [92, 23, 68, 40, 71, 72, 13], [108, 23, 132, 40, 129, 72, 13], [94, 23, 78, 44, 80, 70, 13], [106, 23, 122, 44, 120, 70, 13], [97, 23, 88, 48, 90, 71, 13], [103, 23, 112, 48, 110, 71, 13], [100, 23, 100, 50, 100, 72, 13]]);
      case 8: /* chignon haut, un peu décoiffé */
        if (A) return S([[90, 24, 78, 12, 82, 5, 7], [110, 24, 123, 14, 119, 5, 7], [100, 16, 97, 4, 106, -1, 7]]) + cal("M100 6C112 6 117.6 14 117 22C116.4 32 110 38 100 38C90 38 83.6 32 83 22C82.4 14 88 6 100 6Z") + S([[88, 34, 74, 8, 106, 7, 12], [112, 35, 128, 14, 102, 6, 12], [86, 20, 98, 38, 115, 25, 11], [90, 12, 110, 10, 113, 28, 10], [94, 28, 98, 14, 109, 17, 8]]);
        return cal(tire) + S([[67, 80, 63, 46, 96, 32, 12], [133, 80, 137, 46, 104, 32, 12], [74, 62, 76, 44, 97, 32, 12], [126, 62, 124, 44, 103, 32, 12], [84, 55, 88, 44, 98, 32, 11], [116, 55, 112, 44, 102, 32, 11], [95, 52, 97, 42, 99, 32, 10], [106, 52, 104, 42, 101, 32, 9], [70, 64, 59, 86, 68, 112, 5.5], [130, 64, 141, 86, 132, 112, 5.5]]) + P("M89 34.4Q100 29.6 111 34.4", null, "#8e2b52", 3.6) + P("M90 33.4Q100 29.2 109 33.2", null, "#e87aa6", 1);
      case 9: { /* deux nattes, raie au milieu */
        if (A) return cal("M62 84C56 44 78 22.6 100 22.6C122 22.6 144 44 138 84L135 108L65 108Z");
        var g9 = pl("M100.6 26C78 22 59 42 62.6 84L63 102L73 102C70 90 70 78 76 66C82 56 94 50 100.6 42Z");
        return g9 + '<g transform="matrix(-1 0 0 1 200 0)">' + g9 + "</g>" + natte(68, -1, c, hl, ligne) + natte(132, 1, c, hl, ligne) + S(miroirM([[98, 27, 58, 26, 66, 104, 15], [99, 29, 74, 36, 69, 102, 13], [99.4, 33, 88, 50, 71, 88, 11], [74, 66, 66, 88, 76, 112, 4.5]])) + raie(28, 40);
      }
    }
    return null;
  }

  /* ---------- v22 : calage des coupes sur le crâne ----------
     [y haut avant, y haut après, y racines avant, y racines après, largeur] : le dessus et la ligne d'implantation descendent, front ≈ 1/3 du visage */
  var CALOTTE = "M66 66C64 44 80 28 100 28C120 28 136 44 134 66C126 54 114 50 100 50C86 50 74 54 66 66Z";   /* sous les boucles : pas de peau visible */
  var CALE = {
    0: [15, 23, 68, 74, 1.02], 1: [9, 19, 56, 64, 1.03], 2: [36.6, 36.6, 53, 57.5, 1], 3: [0, 7, 52, 61, 1.02], 4: [18, 25, 56, 63, 1.02],
    5: [21, 28, 72, 76, 1.02], 6: [22, 29, 50, 58, 1.02], 7: [30, 33.5, 51, 58, 1.03], 8: [30, 33.5, 51, 58, 1.03], 9: [22, 29, 50, 58, 1.02],
    "p-lorenzini": [13, 22, 40, 49, 1.02], "p-rideau": [24, 30, 50, 58, 1.02], "p-couettes": [30, 33.5, 51, 58, 1.03], "p-demi": [30, 33.5, 51, 58, 1.03],
    "p-ondules": [23, 29.5, 50, 58, 1.02], "p-boxer": [30, 33.5, 51, 58, 1.03], "p-fade": [7, 17, 56, 65, 1.03], "p-wolf": [22, 29, 74, 78, 1.02]
  };
  function cheveux(coupe, c, hl, ligne, couche) {
    var s = cheveuxNus(coupe, c, hl, ligne, couche), q = CALE[coupe];
    if (!s || !q) return s;
    var k = (q[3] - q[1]) / (q[2] - q[0]);
    return '<g transform="matrix(' + q[4] + " 0 0 " + k.toFixed(3) + " " + (100 - 100 * q[4]).toFixed(2) + " " + (q[1] - q[0] * k).toFixed(2) + ')">' + s + "</g>";
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }
  function prochainTitre(pts) { for (var i = 0; i < TITRES.length; i++) if (TITRES[i].p > pts) return TITRES[i]; return null; }

  function vue(c, z, o) { o = o || {}; o.vb = zone(z, morpho(c.genre)); if (z !== "tout") o.neutre = true; return dessiner(c, o); }
  function vign(c, z, alt) { if (!c.garderPose) c.pose = ""; var b = zone(z, morpho(c.genre)); return '<span class="v-vign" style="aspect-ratio:' + b[2] + "/" + b[3] + '" data-vg="' + vgPlusTard(c, z, alt) + '"></span>'; }
  /* v21 : vignettes dessinées seulement à l'approche de l'écran (44 avatars d'un coup faisaient attendre l'ouverture sur téléphone) */
  var VG_ATT = {}, VG_N = 0, VG_OBS = null, VG_PRET = false;
  function vgRemplir(e) { var k = e.getAttribute("data-vg"), q = VG_ATT[k]; if (!q) return; delete VG_ATT[k]; e.removeAttribute("data-vg"); e.innerHTML = vue(q[0], q[1], { cls: "ava", alt: q[2], petit: true }); }
  function vgPlusTard(c, z, alt) {
    var k = "g" + (++VG_N), d = {}; for (var a in c) d[a] = c[a];
    VG_ATT[k] = [d, z, alt];
    if (!VG_PRET) { VG_PRET = true; Promise.resolve().then(vgSuivre); }
    return k;
  }
  /* le cadre qui défile : sans lui, pas de préchargement avant l'écran */
  function vgCadre(e) { while (e && e !== document.body) { if (/auto|scroll/.test(getComputedStyle(e).overflowY)) return e; e = e.parentElement; } return null; }
  function vgSuivre() {
    VG_PRET = false;
    if (VG_OBS) VG_OBS.disconnect();
    var l = [].slice.call(document.querySelectorAll("[data-vg]")), vus = {}, k;
    l.forEach(function (e) { vus[e.getAttribute("data-vg")] = 1; });
    for (k in VG_ATT) if (!vus[k]) delete VG_ATT[k];        /* rayon quitté avant d'être dessiné */
    if (!window.IntersectionObserver) { l.forEach(vgRemplir); return; }
    VG_OBS = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { VG_OBS.unobserve(x.target); vgRemplir(x.target); } }); }, { root: vgCadre(l[0]), rootMargin: "350px 0px" });
    l.forEach(function (e) { VG_OBS.observe(e); });
  }

  /* carte « Mon avatar » de la page de la classe (index.html) : elle ne charge pas ce fichier (700 Ko), elle relit ici
     maths-avatar-vu = { p: points à dépenser, s: allure, i: portrait en petite image } */
  var VU = "maths-avatar-vu", VU_T = 0;
  function memoVu(o, so) {
    if (!o.perso.genre) { try { localStorage.removeItem(VU); } catch (e) {} if (!so) return; }
    var v = null, c = cfgDe(o), s = o.perso.genre ? JSON.stringify(c) : "";
    try { v = JSON.parse(localStorage.getItem(VU) || "null"); } catch (e) {}
    if (!v || typeof v !== "object") v = {};
    v.p = so;
    function garder() { try { localStorage.setItem(VU, JSON.stringify(v)); } catch (e) {} }
    garder();
    if (!s || (v.s === s && v.i)) return;
    clearTimeout(VU_T);
    VU_T = setTimeout(function () {
      figer(vue(c, "portrait", { alt: "" })).then(function (g) { return versImage(g, 144, 144); }).then(function (k) {
        var f = document.createElement("canvas"), x = f.getContext("2d"); f.width = f.height = 144;
        x.fillStyle = "#fff"; x.fillRect(0, 0, 144, 144); x.drawImage(k, 0, 0);
        v.i = f.toDataURL("image/jpeg", .86); v.s = s; garder();
      }).catch(function () {});
    }, 250);
  }

  function rendreBarre(node) {
    if (node) BARRE = node;
    if (!BARRE) return;
    var o = lire(), g = gagnes(), so = Math.max(0, g - depenses(o) - (o.perte || 0));
    AVANT = { g: g, rang: rangTitre(g) };
    var abordable = OBJETS.some(function (x) { return x.p && !possede(o, x.id) && enVente(x) && so >= prix(x); });
    /* une info par ligne : les points, le titre ; le bouton dit quoi faire (pastille = un objet est à portée) */
    BARRE.innerHTML =
      '<button type="button" class="pr-ava" aria-label="Ouvrir mon vestiaire">' + vue(cfgDe(o), "portrait", { alt: "Mon avatar" }) + "</button>" +
      '<div class="pr-info"><span class="pr-pts"><b>' + so + "</b> pts</span>" +
      '<span class="pr-titre">' + esc(titreAffiche(o, g)) + "</span></div>" +
      '<button type="button" class="pr-btn' + (abordable && o.perso.genre ? " vif" : "") + '"' + (abordable && o.perso.genre ? ' aria-label="Mon vestiaire : tu peux t\'offrir un objet"' : "") + ">" + (o.perso.genre ? "Mon vestiaire" : "Créer mon avatar") + "</button>" +
      '<p class="pr-regle"><b>1 exercice réussi = ' + VAL[0] + " à " + VAL[4] + " points</b> à dépenser dans ton vestiaire</p>";
    BARRE.querySelector(".pr-ava").addEventListener("click", ouvrir);
    BARRE.querySelector(".pr-btn").addEventListener("click", ouvrir);
    memoVu(o, so);
  }

  function gain(k) {
    var avant = AVANT || { g: gagnes(), rang: rangTitre(gagnes()) };
    rendreBarre();
    /* points réellement gagnés : 0 si l'exercice était déjà compté par une ceinture retrouvée avec le code */
    var apres = AVANT, pts = apres ? Math.max(0, apres.g - avant.g) : (VAL[k] || 0), b = BARRE && BARRE.querySelector(".pr-pts");
    if (b && pts) {
      var f = el('<span class="pr-plus" aria-hidden="true">+' + pts + "</span>");
      b.appendChild(f); setTimeout(function () { f.remove(); }, 1400);
      b.classList.remove("boing"); void b.offsetWidth; b.classList.add("boing");
    }
    if (apres && apres.rang > avant.rang) toast("🏅 Nouveau titre : <b>" + esc(TITRES[apres.rang].t) + "</b>");
    return pts;
  }

  function toast(html, cls) {
    var t = el('<div class="pr-toast' + (cls ? " " + cls : "") + '" role="status">' + html + "</div>");
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("part"); }, 2600);
    setTimeout(function () { t.remove(); }, 3200);
  }

  /* grande célébration pour un objet épique ou légendaire */
  function celebrer(x, o) {
    var c = cfgDe(o), R = RARETES[x.q], z = RAYON[x.r].z;
    var n = el('<div class="cele cele-' + x.q + '" role="dialog" aria-modal="true" aria-label="' + esc(R.nom + " : " + x.t) + '"><div class="cele-rayons" aria-hidden="true"></div>' +
      '<div class="cele-boite"><p class="cele-rar">' + R.nom + " !</p>" + '<div class="cele-ava">' + dessiner(c, { cls: "ava", anime: true }) + "</div>" + (/^(visage|cou|poignetG|poignetD|main|pieds)$/.test(z) ? '<div class="cele-loupe">' + vue(c, z, { cls: "ava" }) + "</div>" : "") +
      '<p class="cele-nom">' + esc(x.t) + '</p><button type="button" class="v-go">Trop bien !</button></div></div>');
    document.body.appendChild(n);
    var b = n.querySelector("button"); b.focus();
    function fin() { n.remove(); document.removeEventListener("keydown", k); }
    function k(ev) { if (ev.key === "Escape" || ev.key === "Enter") fin(); }
    b.addEventListener("click", fin); document.addEventListener("keydown", k);
  }


  /* =========================================================
     REVENTE : une question de calcul (programme de 4e) décide du remboursement
     Bonne réponse : 100 % du prix. Erreur : 50 %.
     La question dépend de l'objet et du nombre de reventes déjà faites :
     fermer puis rouvrir ne la change pas (pas de « relance » pour tomber sur plus facile).
     ========================================================= */
  function hasard(graine) { var a = graine >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function par(v) { return v < 0 ? "(−" + (-v) + ")" : String(v); }
  function nb(v) { return v < 0 ? "−" + (-v) : String(v).replace(".", ","); }
  function questionVente(x, k) {
    var h = hasard(x.n * 7919 + k * 104729 + 17), e = function (a, b) { return a + Math.floor(h() * (b - a + 1)); }, un = function (l) { return l[Math.floor(h() * l.length)]; };
    var dur = x.q === "e" || x.q === "l", a, b, c, t, rep, txt;
    t = un(dur ? ["prio", "pct2", "pyth", "equ", "puis", "rel3"] : ["rel", "pct", "pyth0", "rest", "puis0", "frac"]);
    switch (t) {
      case "rel": a = e(2, 9) * un([-1, 1]); b = e(2, 9) * un([-1, 1]); if (a > 0 && b > 0) a = -a; rep = a * b; txt = "Calcule : " + par(a) + " × " + par(b); break;
      case "rel3": a = e(2, 6) * un([-1, 1]); b = e(2, 5) * un([-1, 1]); c = e(2, 4) * -1; rep = a * b * c; txt = "Calcule : " + par(a) + " × " + par(b) + " × " + par(c); break;
      case "prio": a = e(2, 9); b = e(2, 6); c = e(2, 6) * -1; rep = -a + b * c; txt = "Calcule : −" + a + " + " + b + " × " + par(c); break;
      case "pct": a = un([10, 20, 25, 50]); b = un([40, 60, 80, 120, 200]); rep = a * b / 100; txt = "Combien font " + a + " % de " + b + " ?"; break;
      case "pct2": a = un([5, 15, 30, 75]); b = un([40, 60, 80, 120, 200]); rep = a * b / 100; txt = "Combien font " + a + " % de " + b + " ?"; break;
      case "pyth0": c = un([[3, 4, 5], [6, 8, 10], [5, 12, 13]]); rep = c[2]; txt = "Un triangle est rectangle. Les côtés de l'angle droit mesurent " + c[0] + " cm et " + c[1] + " cm. Longueur de l'hypoténuse (en cm) ?"; break;
      case "pyth": c = un([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]); rep = c[1]; txt = "Un triangle est rectangle. L'hypoténuse mesure " + c[2] + " cm et un côté de l'angle droit " + c[0] + " cm. Longueur de l'autre côté (en cm) ?"; break;
      case "rest": a = e(4, 9); b = a * e(4, 11) + e(1, a - 1); rep = b % a; txt = "Quel est le reste de la division euclidienne de " + b + " par " + a + " ?"; break;
      case "puis0": a = un([2, 3, 10]); b = a === 10 ? e(3, 5) : e(2, 4); rep = Math.pow(a, b); txt = "Combien vaut " + a + "<sup>" + b + "</sup> ?"; break;
      case "puis": a = un([-2, -3]); b = e(2, 3) + (a === -2 ? 1 : 0); rep = Math.pow(a, b); txt = "Combien vaut " + par(a) + "<sup>" + b + "</sup> ?"; break;
      case "equ": a = e(2, 7); c = e(-6, 9); b = e(1, 12) * un([-1, 1]); rep = c; txt = "Résous : " + a + "x " + (b < 0 ? "− " + (-b) : "+ " + b) + " = " + nb(a * c + b) + ". Combien vaut x ?"; break;
      default: a = un([2, 3, 4]); b = a * e(3, 9); c = e(1, a - 1); rep = b / a * c; txt = "Combien font " + c + "/" + a + " de " + b + " ?";
    }
    return { txt: txt, rep: rep, aff: nb(rep) };
  }
  function lireNombre(v) { v = String(v).replace(/\s/g, "").replace(",", ".").replace(/[−–]/g, "-"); return /^-?\d+(\.\d+)?$/.test(v) ? parseFloat(v) : null; }
  /* =========================================================
     LE VESTIAIRE
     ========================================================= */
  var V = null;

  /* Les rayons sont rangés en 8 familles : une rangée d'onglets (familles), puis une rangée de rayons. */
  var FAMILLES = [
    { id: "vitrine", nom: "Vitrine", ico: "🏷️", r: ["vitrine"] },
    { id: "moi", nom: "Moi", ico: "🙂", r: ["perso", "expr", "pose", "danse", "coiffure", "teinture"] },
    { id: "tenue", nom: "Tenue", ico: "👕", r: ["looks", "haut", "bas", "chaussures"], d: "haut" },
    { id: "acc", nom: "Accessoires", court: "Access.", ico: "🧢", r: ["tete", "lunettes", "boucles", "collier"] },
    { id: "bijoux", nom: "Bijoux", ico: "💍", r: ["montre", "bracelet", "bague"] },
    { id: "objets", nom: "Objets", ico: "🎒", r: ["sac", "breloque", "main", "ami"] },
    { id: "decor", nom: "Décor", ico: "🖼️", r: ["fond", "effet", "cadre"] },
    { id: "titres", nom: "Trophées", ico: "🏆", r: ["collec", "titres"] }
  ];
  var FAM_DE = {};
  FAMILLES.forEach(function (f) { f.r.forEach(function (r) { FAM_DE[r] = f.id; }); });
  var NOM_SOUS = { perso: "Mon look", expr: "Expressions", pose: "Positions", danse: "Danses", coiffure: "Coupes de pro", teinture: "Teintures", titres: "Titres", looks: "Mes tenues", collec: "Collections" };
  var FILTRES = [["tout", "Tout"], ["moi", "À moi"], ["achat", "Je peux acheter"]];

  function ouvrir() {
    if (V) return;
    var o = lire();
    /* la galerie n'apparaît que si assets/galerie.js est chargé et relié à son adresse */
    if (window.GALERIE && window.GALERIE.active() && !FAM_DE.galerie) { FAMILLES.push({ id: "galerie", nom: "Galerie", ico: "🏛️", r: ["galerie"] }); FAM_DE.galerie = "galerie"; }
    V = { o: o, essai: {}, onglet: o.perso.genre ? "vitrine" : "perso", confirme: "", filtre: "tout", vente: "", bilan: "", vue: null, look: -1, col: "", coul: {}, vit: "" };
    V.node = el('<div class="vest" role="dialog" aria-modal="true" aria-labelledby="vest-t"><div class="vest-boite">' +
      '<header class="vest-h"><h2 id="vest-t">Mon vestiaire</h2><span class="vest-coll"></span><span class="vest-solde"></span><button type="button" class="vest-x" aria-label="Fermer">✕</button></header>' +
      '<div class="vest-corps"><div class="vest-g"><div class="vest-ava"></div><div class="vest-act"></div></div>' +
      '<div class="vest-d"><div class="vest-nav"><nav class="vest-fam" role="tablist" aria-label="Familles"></nav><nav class="vest-sous" aria-label="Rayons"></nav></div><div class="vest-grille"></div></div></div>' +
      "</div></div>");
    document.body.appendChild(V.node);
    document.documentElement.classList.add("vest-ouvert");
    V.node.querySelector(".vest-x").addEventListener("click", fermer);
    V.node.addEventListener("click", function (ev) { if (V && ev.target === V.node) fermer(); });  /* V est déjà vide si le clic venait du bouton ✕ */
    var corps = V.node.querySelector(".vest-corps");
    /* sur téléphone (v13) : l'avatar en grand à gauche, la boutique à droite ; toucher l'avatar le fait sauter */
    V.node.querySelector(".vest-ava").addEventListener("click", function (ev) { var sv = V && V.node.querySelector(".ava.geant"); if (!sv) return;
      if (ev.target.closest && ev.target.closest(".v-photo")) { ouvrirCarte(); return; }
      /* il danse ; s'il danse déjà, il saute */
      if (V.onglet !== "danse" && !sv.classList.contains("en-danse")) { danser(this, cfgEssai(), danseOuverte(V.o.perso.danse) ? V.o.perso.danse : DANSES[0].id, danseDe(V.o.perso.danse).n > 8 ? 1 : 2); return; }
      sv.classList.remove("saut"); void sv.getBoundingClientRect(); sv.classList.add("saut"); });
    document.addEventListener("keydown", echap);
    rendreVest();
    setTimeout(function () { var x = V && V.node.querySelector(".vest-x"); if (x) x.focus(); }, 30);
  }
  function echap(ev) { if (ev.key === "Escape" && !document.querySelector(".cele,.gal-vue,.carte")) fermer(); }
  function fermer() {
    if (!V) return;
    V.node.remove(); V = null;
    document.documentElement.classList.remove("vest-ouvert");
    document.removeEventListener("keydown", echap);
    rendreBarre();
    var b = BARRE && BARRE.querySelector(".pr-btn"); if (b) b.focus();
  }

  /* V.vue : une apparence entière à l'essai (tenue enregistrée ou collection) */
  function cfgEssai() { if (V.vue) return V.vue; var c = cfgDe(V.o); c.col = colPlus(c.col, V.coul); for (var r in V.essai) c[r] = EMPL[r] ? (V.essai[r] === "" ? "" : avec(r, V.o.eq[r], V.essai[r])) : V.essai[r]; return c; }
  /* un objet de ce rayon que je peux m'offrir maintenant ? (pastille sur l'onglet) */
  function achetable(r, so) { return OBJETS.some(function (x) { return x.r === r && x.p && !possede(V.o, x.id) && enVente(x) && so >= prix(x); }); }
  function compte(r) {
    var l = OBJETS.filter(function (x) { return x.r === r; });
    return l.length ? l.filter(function (x) { return possede(V.o, x.id); }).length + "/" + l.length : "";
  }
  function aller(r) {
    V.onglet = r; V.vue = null; V.look = -1; V.col = ""; V.coul = {}; V.vit = ""; V.essai = {}; V.confirme = ""; V.vente = ""; V.bilan = ""; V.filtre = "tout"; rendreVest();
    var d = V.node.querySelector(".vest-d"); if (d) d.scrollTop = 0;
    var c = V.node.querySelector(".vest-corps"); if (c) c.scrollTop = 0;
    var on = V.node.querySelector(".vest-sous .on"); if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
  }

  function rendreVest() {
    var o = V.o, g = gagnes(), so = Math.max(0, g - depenses(o) - (o.perte || 0));
    V.node.querySelector(".vest-solde").innerHTML = "<b>" + so + "</b> pts";
    V.node.querySelector(".vest-coll").textContent = nbPossedes(o) + " / " + NB_COLLECTION + " objets";
    V.node.querySelector(".vest-corps").classList.toggle("photo", V.onglet === "galerie");
    if (V.onglet === "collec") V.vue = V.col ? cfgColl(cfgDe(o), collecDe(V.col)) : null;
    var ce = cfgEssai(), rz = RAYON[V.vit ? PAR_ID[V.vit].r : V.onglet], petit = rz && /^(visage|cou|poignetG|poignetD|main|mainG|pieds|hanche)$/.test(rz.z);
    V.node.querySelector(".vest-ava").innerHTML = dessiner(ce, { cls: "ava geant vivant" + (V.saut ? " saut" : "") }) +
      (petit ? '<div class="vest-loupe" aria-hidden="true">' + vue(ce, rz.z, { cls: "ava" }) + "</div>" : "") + '<p class="vest-titre">' + esc(titreAffiche(o, g)) + "</p>" + (o.perso.genre ? '<button type="button" class="v-photo" aria-label="Ma carte photo" title="Ma carte photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h4l1.6-2.6h6.8L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.6"/></svg></button>' : "");
    V.saut = 0; DANSE_N++;
    V.node.querySelector(".vest-ava").classList.toggle("a-socle", !!ce.socle);
    V.node.querySelector(".vest-grille").classList.toggle("fige", V.onglet !== "effet");
    var fam = FAM_DE[V.onglet] || "moi", F = null;
    V.node.querySelector(".vest-fam").innerHTML = FAMILLES.map(function (f) {
      var on = f.id === fam; if (on) F = f;
      var pastille = f.r.some(function (r) { return r === "vitrine" ? vitrine().some(function (x) { return !possede(o, x.id) && so >= prix(x); }) : RAYON[r] && achetable(r, so); });
      return '<button type="button" role="tab" class="v-fam' + (on ? " on" : "") + '" aria-selected="' + on + '" data-f="' + f.id + '">' +
        '<span class="v-fam-ico" aria-hidden="true">' + f.ico + (pastille ? '<i class="v-point" title="Un objet à ta portée"></i>' : "") + '</span><span class="v-fam-nom"><span class="long">' + f.nom + '</span><span class="court">' + (f.court || f.nom) + "</span></span></button>";
    }).join("");
    var sous = V.node.querySelector(".vest-sous");
    sous.innerHTML = F.r.length < 2 ? "" : F.r.map(function (r) {
      var x = RAYON[r], on = r === V.onglet, n = compte(r);
      return '<button type="button" class="v-sous' + (on ? " on" : "") + '" aria-pressed="' + on + '" data-o="' + r + '">' + esc(NOM_SOUS[r] || x.nom) +
        (n ? ' <small>' + n + "</small>" : "") + (x && achetable(r, so) ? '<i class="v-point"></i>' : "") + "</button>";
    }).join("");
    sous.hidden = F.r.length < 2;
    Array.prototype.forEach.call(V.node.querySelectorAll("[data-f]"), function (b) {
      b.addEventListener("click", function () {
        var f = FAMILLES.filter(function (x) { return x.id === b.getAttribute("data-f"); })[0];
        if (f.id === fam) return;
        aller(f.d || f.r[0]);
      });
    });
    Array.prototype.forEach.call(sous.querySelectorAll("[data-o]"), function (b) {
      b.addEventListener("click", function () { if (b.getAttribute("data-o") !== V.onglet) aller(b.getAttribute("data-o")); });
    });
    var G = V.node.querySelector(".vest-grille"), A = V.node.querySelector(".vest-act");
    A.innerHTML = "";
    if (V.onglet === "perso") grillePerso(G);
    else if (V.onglet === "pose" || V.onglet === "expr" || V.onglet === "danse") grillePoses(G, A, g, V.onglet);
    else if (V.onglet === "titres") grilleTitres(G, g);
    else if (V.onglet === "looks") grilleLooks(G, A);
    else if (V.onglet === "collec") grilleCollec(G, A);
    else if (V.onglet === "galerie") window.GALERIE.onglet(G, A, o);
    else grilleRayon(G, A, so);   /* rayons et vitrine */
    if (V.onglet === "danse") danser(V.node.querySelector(".vest-ava"), ce, V.essai.danse || (danseOuverte(o.perso.danse, g) ? o.perso.danse : DANSES[0].id), 0);
  }

  function grillePerso(G) {
    var o = V.o, p = o.perso, h = "";
    function vg(c, t, z) { c.tete = c.lunettes = c.ami = c.effet = c.cadre = ""; return vign(c, z || "tete", t); }
    h += '<div class="v-ligne"><span class="v-eti">Je suis</span><div class="v-items petits">' + [["f", "Une fille"], ["g", "Un garçon"]].map(function (x) {
      var c = cfgDe(o); c.genre = x[0]; c.fond = "f-uni";
      return '<button type="button" class="v-item' + (p.genre === x[0] ? " on" : "") + '" data-genre="' + x[0] + '" aria-pressed="' + (p.genre === x[0]) + '">' + vg(c, x[1], "portrait") + '<span class="v-nom">' + x[1] + "</span></button>";
    }).join("") + "</div></div>";
    h += '<div class="v-ligne"><span class="v-eti">Peau</span><div class="v-pastilles">' + PEAUX.map(function (c, i) {
      return '<button type="button" class="v-past' + (p.peau === i ? " on" : "") + '" style="background:' + c + '" data-peau="' + i + '" aria-label="Couleur de peau ' + (i + 1) + '" aria-pressed="' + (p.peau === i) + '"></button>';
    }).join("") + "</div></div>";
    h += '<div class="v-ligne"><span class="v-eti">Coupe</span><div class="v-items petits">' + COUPES.map(function (t, i) {
      var c = cfgDe(o); c.coupe = i; c.fond = "f-uni";
      return '<button type="button" class="v-item' + (p.coupe === i ? " on" : "") + '" data-coupe="' + i + '" aria-pressed="' + (p.coupe === i) + '">' + vg(c, t) + '<span class="v-nom">' + t + "</span></button>";
    }).join("") + "</div></div>";
    h += '<div class="v-ligne"><span class="v-eti">Cheveux</span><div class="v-pastilles">' + CHEVEUX.map(function (x, i) {
      return '<button type="button" class="v-past' + (p.cheveux === i ? " on" : "") + '" style="background:' + x.c + '" data-chev="' + i + '" aria-label="Cheveux ' + x.t.toLowerCase() + '" aria-pressed="' + (p.cheveux === i) + '"></button>';
    }).join("") + (o.eq.teinture ? '<span class="v-note">Ta teinture passe devant : retire-la dans « Teintures ».</span>' : "") + "</div></div>";
    h += '<div class="v-ligne"><span class="v-eti">Yeux</span><div class="v-pastilles">' + YEUX.map(function (x, i) {
      return '<button type="button" class="v-past" style="background:' + x.c + '" data-yeux="' + i + '" aria-label="Yeux ' + x.t.toLowerCase() + '" aria-pressed="' + (p.yeux === i) + '"' + (p.yeux === i ? ' data-on="1"' : "") + "></button>";
    }).join("") + "</div></div>";
    G.innerHTML = h;
    Array.prototype.forEach.call(G.querySelectorAll('[data-on="1"]'), function (b) { b.classList.add("on"); });
    function lier(attr, f) {
      Array.prototype.forEach.call(G.querySelectorAll("[" + attr + "]"), function (b) {
        b.addEventListener("click", function () { f(b.getAttribute(attr)); ecrire(V.o); V.saut = 1; rendreVest(); });
      });
    }
    lier("data-genre", function (v) { p.genre = v; });
    lier("data-peau", function (v) { p.peau = +v; });
    lier("data-coupe", function (v) { p.coupe = +v; o.eq.coiffure = ""; });
    lier("data-chev", function (v) { p.cheveux = +v; });
    lier("data-yeux", function (v) { p.yeux = +v; });
  }

  /* positions et expressions : gratuites ou débloquées par les points gagnés (jamais perdues, rien à acheter, pas de n° d'objet) */
  function grillePoses(G, A, g, k) {
    var X = k === "expr" ? { l: EXPRS, ouv: exprOuverte, z: "visage", une: "une expression", go: "Prendre cette expression : ", intro: "Choisis la tête que fait ton avatar. Gagne des points pour débloquer les autres." }
      : k === "danse" ? { l: DANSES, ouv: danseOuverte, z: "tout", une: "une danse", go: "Choisir : ", intro: "Choisis la danse de ton avatar, puis touche-le quand tu veux : il danse ! Il pose ce qu'il tient dans la main." }
      : { l: POSES, ouv: poseOuverte, z: "tout", une: "une position", go: "Prendre la position : ", intro: "Choisis comment ton avatar se tient. Montre, bracelet, bague et objet tenu suivent sa main." };
    var o = V.o, porte = k === "danse" ? (danseOuverte(o.perso.danse, g) ? o.perso.danse : DANSES[0].id) : cfgDe(o)[k], essai = V.essai[k] != null ? V.essai[k] : porte;
    G.innerHTML = '<p class="v-intro">' + X.intro + '</p><div class="v-items">' + X.l.map(function (x) {
      var c = cfgDe(o); c.effet = ""; c[k] = x.id; if (k === "pose") c.garderPose = true; else c.fond = "f-uni";
      var ouv = X.ouv(x.id, g), on = essai === x.id;
      var etat = porte === x.id ? '<span class="v-prix porte">✓ Choisie</span>' : (ouv ? '<span class="v-prix a">' + (x.pts ? "Débloquée" : "Gratuite") + "</span>" : '<span class="v-prix cher">🔒 ' + x.pts + " pts gagnés</span>");
      return '<button type="button" class="v-item' + (x.pts ? (x.pts >= 300 ? " rar-l" : " rar-e") : "") + (on ? " on" : "") + '" data-pose="' + x.id + '" aria-pressed="' + on + '">' + (x.pts ? '<span class="v-ruban">Récompense</span>' : "") +
        (k === "danse" ? '<span class="v-vign v-danse" style="aspect-ratio:4/7">' + dessiner(c, { cls: "ava", alt: x.t, petit: true, couche: "fond" }) + '<canvas data-dz="' + x.id + '"></canvas></span>' : vign(c, X.z, x.t)) + '<span class="v-nom">' + x.ico + " " + esc(x.t) + "</span>" + etat + "</button>";
    }).join("") + "</div>";
    Array.prototype.forEach.call(G.querySelectorAll("[data-pose]"), function (b) {
      b.addEventListener("click", function () { V.essai[k] = b.getAttribute("data-pose"); V.saut = 1; rendreVest(); });
    });
    if (k === "danse") vignDanses(G, cfgDe(o));
    var x = X.l.filter(function (q) { return q.id === essai; })[0];
    if (!x || essai === porte) { A.innerHTML = '<p class="v-astuce">Touche ' + X.une + " pour l'essayer.</p>"; return; }
    if (!X.ouv(x.id, g)) { A.innerHTML = '<p class="v-astuce"><span class="v-rar rar-e">Récompense</span> <b>' + esc(x.t) + "</b> : se débloque à <b>" + x.pts + " pts gagnés</b> (encore " + (x.pts - g) + " pts). Acheter des objets ne la fait jamais perdre.</p>"; return; }
    A.innerHTML = '<button type="button" class="v-go">' + X.go + esc(x.t) + "</button>";
    A.querySelector(".v-go").addEventListener("click", function () { o.perso[k] = x.id; ecrire(o); V.essai = {}; V.saut = 1; rendreVest(); });
  }

  /* vignettes des danses : une image de la danse sur le décor porté, toutes tirées du même atlas */
  function vignDanses(G, c) {
    atlasDe(c, 2).then(function (at) {
      [].forEach.call(G.querySelectorAll("canvas[data-dz]"), function (v) { if (!v.isConnected) return; var D = danseDe(v.getAttribute("data-dz")); v.width = 216; v.height = 432; pantin(at, D.f(D.vg), v); });
    }, function () {});
  }

  function grilleTitres(G, g) {
    var o = V.o, max = rangTitre(g), tc = complete(o, collecDe(o.titreC)) ? o.titreC : "", choisi = tc ? -9 : o.titre >= 0 && o.titre <= max ? o.titre : max;
    G.innerHTML = '<p class="v-intro">Un exercice réussi sans ouvrir la correction rapporte ses points une seule fois : blanche <b>1</b>, jaune <b>2</b>, verte <b>3</b>, bleue <b>4</b>, noire <b>5</b>. Tes points gagnés débloquent des titres ; acheter des objets ne te les fait jamais perdre.</p><div class="v-titres">' +
      TITRES.map(function (x, i) {
        var a = i <= max;
        return '<button type="button" class="v-tit' + (choisi === i ? " on" : "") + (a ? "" : " ferme") + '" data-t="' + i + '"' + (a ? "" : " disabled") + ' aria-pressed="' + (choisi === i) + '">' +
          '<span class="v-tit-n">' + esc(x.t) + "</span>" + '<span class="v-tit-p">' + (a ? (choisi === i ? "✓ Affiché" : "Choisir") : "🔒 " + x.p + " pts") + "</span>" +
          (!a && i === max + 1 ? '<span class="v-barre"><span style="width:' + Math.round(100 * (g - TITRES[max].p) / (x.p - TITRES[max].p)) + '%"></span></span>' : "") + "</button>";
      }).join("") + '</div><h3 class="v-tit-h">Titres de collection</h3><div class="v-titres">' + COLLECS.map(function (C) {
        var f = complete(o, C), on = tc === C.id;
        return '<button type="button" class="v-tit' + (on ? " on" : "") + (f ? "" : " ferme") + '" data-' + (f ? "tc" : "vc") + '="' + C.id + '" aria-pressed="' + on + '"><span class="v-tit-n">' + esc(C.titre) + '</span><span class="v-tit-p">' + (f ? (on ? "✓ Affiché" : "Choisir") : "🔒 " + esc(C.t) + " " + nbColl(o, C) + "/" + C.o.length) + "</span></button>";
      }).join("") + "</div>";
    Array.prototype.forEach.call(G.querySelectorAll("[data-tc]"), function (b) { b.addEventListener("click", function () { o.titreC = b.getAttribute("data-tc"); ecrire(o); rendreVest(); }); });
    Array.prototype.forEach.call(G.querySelectorAll("[data-vc]"), function (b) { b.addEventListener("click", function () { versCollec(b.getAttribute("data-vc")); }); });
    Array.prototype.forEach.call(G.querySelectorAll("[data-t]"), function (b) {
      b.addEventListener("click", function () { var i = +b.getAttribute("data-t"); o.titre = i === max ? -1 : i; o.titreC = ""; ecrire(o); rendreVest(); });
    });
  }

  /* =========================================================
     TENUES ENREGISTRÉES (v34) : 3 emplacements, un seul toucher pour changer de look
     o.looks[k] = { eq: tout ce qui est porté (rayon → id), p: { coupe, cheveux, pose, expr, socle } }.
     Le genre, la peau et les yeux ne changent pas. Une pièce revendue est simplement laissée de côté.
     Gardées sur l'appareil seulement (comme la position et l'expression) : pas dans le code de sauvegarde.
     ========================================================= */
  var NB_LOOKS = 3, LOOK_P = ["coupe", "cheveux", "pose", "expr", "socle"];
  function lookActuel(o) { var c = cfgDe(o), l = { eq: {}, p: {} }; for (var r in DEFAUT) l.eq[r] = c[r]; LOOK_P.forEach(function (k) { l.p[k] = c[k]; }); l.col = colTenue(c); return l; }
  /* la tenue k telle qu'on peut la porter aujourd'hui : apparence complète + pièces qui manquent */
  function lookCfg(o, k) {
    var l = o.looks[k], c = cfgDe(o), manque = []; if (!l) return null;
    LOOK_P.forEach(function (q) { if (l.p[q] != null) c[q] = l.p[q]; });
    c.coupe = borne(c.coupe, COUPES.length, 0); c.cheveux = borne(c.cheveux, CHEVEUX.length, 1);
    if (!poseOuverte(c.pose)) c.pose = ""; if (!exprOuverte(c.expr)) c.expr = ""; if (!complete(o, collecDe(c.socle))) c.socle = "";
    for (var r in DEFAUT) {
      var g = ids(l.eq[r]).filter(function (id) { var x = PAR_ID[id]; if (!x || x.r !== r) return false; if (possede(o, id)) return true; manque.push(x.t); return false; });
      c[r] = (EMPL[r] ? ranger(r, g).join(" ") : g[0]) || DEFAUT[r];
    }
    var cl = {}; if (l.col && typeof l.col === "object") for (var ic in l.col) if (COLORIS[ic]) cl[ic] = rangCol(l.col, ic);
    c.col = colPlus(c.col, cl);
    return { c: c, manque: manque };
  }
  function memeLook(a, b) { if (COL_R.some(function (q) { return rangCol(a.col, a[q]) !== rangCol(b.col, b[q]); })) return false; for (var r in DEFAUT) if ((a[r] || "") !== (b[r] || "")) return false; return LOOK_P.every(function (k) { return (a[k] || "") === (b[k] || ""); }); }
  function porterCfg(o, c) { for (var r in DEFAUT) o.eq[r] = c[r]; LOOK_P.forEach(function (k) { o.perso[k] = c[k]; }); var cl = colTenue(c); for (var ic in cl) garderCol(o, ic, cl[ic]); ecrire(o); }

  function grilleLooks(G, A) {
    var o = V.o, act = cfgDe(o), L = [], k;
    for (k = 0; k < NB_LOOKS; k++) L.push(lookCfg(o, k));
    var portee = L.map(function (l) { return !!l && memeLook(l.c, act); }), sauve = portee.indexOf(true) >= 0;
    G.innerHTML = '<div class="v-items v-looks">' + L.map(function (l, k) {
      if (!l) return '<button type="button" class="v-item v-vide-look" data-k="' + k + '"><span class="v-plus" aria-hidden="true">+</span><span class="v-nom">Tenue ' + (k + 1) + '</span><span class="v-prix">Enregistrer</span></button>';
      var on = V.look === k, c = {}; for (var a in l.c) c[a] = l.c[a]; c.garderPose = true;
      return '<button type="button" class="v-item' + (on ? " on" : "") + '" data-k="' + k + '" aria-pressed="' + on + '">' + vign(c, "tout", "Tenue " + (k + 1)) + '<span class="v-nom">Tenue ' + (k + 1) + "</span>" + (portee[k] ? '<span class="v-prix porte">✓ Portée</span>' : '<span class="v-prix a">Essayer</span>') + "</button>";
    }).join("") + "</div>";
    Array.prototype.forEach.call(G.querySelectorAll("[data-k]"), function (b) {
      b.addEventListener("click", function () {
        var k = +b.getAttribute("data-k"); V.confirme = "";
        if (!L[k]) { o.looks[k] = lookActuel(o); ecrire(o); V.look = k; V.vue = null; toast("👕 <b>Tenue " + (k + 1) + "</b> enregistrée !"); }
        else { V.look = k; V.vue = L[k].c; V.saut = 1; }
        rendreVest();
      });
    });
    k = V.look;
    if (k < 0 || !L[k]) { A.innerHTML = '<p class="v-astuce">' + (sauve ? "Touche une tenue pour l'essayer." : L.some(function (l) { return !l; }) ? "Touche <b>+</b> pour enregistrer ce que tu portes." : "Touche une tenue pour l'essayer ou la remplacer.") + "</p>"; return; }
    if (portee[k]) { A.innerHTML = '<p class="v-astuce">Tu portes la <b>tenue ' + (k + 1) + "</b>.</p>"; return; }
    if (V.confirme === "look") {
      A.innerHTML = '<p class="v-astuce">Remplacer la <b>tenue ' + (k + 1) + '</b> par ce que tu portes ?</p><div class="v-dbl"><button type="button" class="v-go achat" data-c="1">Oui, remplacer</button><button type="button" class="v-non" data-c="0">Non</button></div>';
      Array.prototype.forEach.call(A.querySelectorAll("[data-c]"), function (b) { b.addEventListener("click", function () {
        V.confirme = "";
        if (b.getAttribute("data-c") === "1") { o.looks[k] = lookActuel(o); ecrire(o); toast("👕 <b>Tenue " + (k + 1) + "</b> remplacée !"); V.vue = null; } else V.vue = L[k].c;
        rendreVest();
      }); });
      return;
    }
    A.innerHTML = (L[k].manque.length ? '<p class="v-astuce">Sans <b>' + L[k].manque.map(esc).join(", ") + "</b> : tu ne l'as plus.</p>" : "") +
      '<button type="button" class="v-go">Porter la tenue ' + (k + 1) + "</button>" + (sauve ? "" : '<p class="v-astuce">Ce que tu portes n\'est pas enregistré.</p>') +
      (sauve ? "" : '<button type="button" class="v-vendre">Enregistrer à la place</button>');
    A.querySelector(".v-go").addEventListener("click", function () { porterCfg(o, L[k].c); V.vue = null; V.saut = 1; rendreVest(); });
    var br = A.querySelector(".v-vendre"); if (br) br.addEventListener("click", function () { V.confirme = "look"; V.vue = null; rendreVest(); });
  }

  /* =========================================================
     CARTE PHOTO (v36) : l'élève enregistre une belle image de son avatar (1080 × 2240, JPEG)
     Tout ce qu'il porte y est (décor, effet, cadre, socle, compagnons), son titre, son nombre d'objets et la date ; aucun nom.
     La finition de la carte se débloque avec les points gagnés. Rien ne part en ligne : l'image est fabriquée sur l'appareil.
     ========================================================= */
  var FINIS = [
    { id: "cahier", t: "Cahier", pts: 0, p: "linear-gradient(#dbe5f6 1px,transparent 1px) 0 0/7px 7px,linear-gradient(90deg,#dbe5f6 1px,transparent 1px) 0 0/7px 7px,#fffef8", encre: "#1b2a5e", relief: "" },
    { id: "argent", t: "Argent", pts: 100, p: "linear-gradient(125deg,#fafcff,#8d99ad 38%,#f4f7fc 55%,#9aa6ba 78%,#e6ebf3)", encre: "#27324a", relief: "rgba(255,255,255,.85)", m: ["#8f9bb0", "#f7f9fd", "#a7b2c5", "#fdfeff", "#8b97ac", "#dfe5ee", "#9da9bc"], f: "#55627a" },
    { id: "or", t: "Or", pts: 250, p: "linear-gradient(125deg,#fff6c9,#c98f12 38%,#ffe98f 55%,#d49a1a 78%,#fff0b0)", encre: "#5a3200", relief: "rgba(255,250,215,.9)", m: ["#c18410", "#fff3b8", "#dba526", "#fffbe0", "#bd8010", "#f8d768", "#cf951c"], f: "#8a5600" },
    { id: "holo", t: "Holo", pts: 450, p: "linear-gradient(125deg,#ffb3dc,#c9b0ff 25%,#9fe0ff 50%,#b4ffd6 72%,#fff3a6)", encre: "#241a55", relief: "rgba(255,255,255,.95)" }
  ];
  var CW = 1080, CH = 2240, CA = [60, 60, 960, 1920];
  /* fige un dessin animé à un joli instant : les styles calculés sont recopiés dans le SVG (une image ne connaît pas avatar.css) */
  function figer(svg) {
    var h = el('<div aria-hidden="true" class="' + (calme() ? "vest-grille fige" : "") + '" style="position:fixed;left:-9999px;top:0;width:240px;height:480px"><div class="v-vign">' + svg + "</div></div>"); document.body.appendChild(h);
    var e = h.querySelector("svg"), P9 = ["transform", "transform-origin", "transform-box", "opacity", "stroke-dasharray", "stroke-dashoffset", "filter", "mix-blend-mode"], l = [].slice.call(e.querySelectorAll("[class*=av-]")), L = [];
    if (h.getAnimations) h.getAnimations({ subtree: true }).forEach(function (a) { try { a.pause(); a.currentTime = (+a.currentTime || 0) + 1650; } catch (z) {} });
    l.forEach(function (n) { var s = getComputedStyle(n), t = ""; P9.forEach(function (p) { var v = s.getPropertyValue(p); if (v && v !== "none" && v !== "normal" && !(p === "opacity" && v === "1")) t += p + ":" + v + ";"; }); L.push(t); });
    l.forEach(function (n, i) { if (n.classList.contains("av-paupiere")) return; if (L[i]) n.setAttribute("style", L[i].replace(/"/g, "'")); });
    e.setAttribute("class", ""); var liens = [].slice.call(e.querySelectorAll("image")).filter(function (n) { return !/^data:/.test(n.getAttribute("href")); });
    /* décors en fichier : recopiés dans le dessin */
    return Promise.all(liens.map(function (n) { return fetch(n.getAttribute("href")).then(function (r) { if (!r.ok) throw new Error("decor"); return r.blob(); }).then(function (b) { return new Promise(function (ok, non) { var f = new FileReader(); f.onload = function () { n.setAttribute("href", f.result); ok(); }; f.onerror = non; f.readAsDataURL(b); }); }); }))
      .then(function () { var t = e.outerHTML; h.remove(); return t; }, function (z) { h.remove(); throw z; });
  }
  function photoAvatar(c, danse) {
    var L = CA[2], H = CA[3], an = c.fond !== "f-trounoir";
    function im(o) { o.cls = "ava"; o.anime = an; return figer(dessiner(c, o)).then(function (s) { return versImage(s, L, H); }); }
    if (!danse) return im({});
    /* le compagnon perché suit l'épaule : on cherche d'abord où elle est */
    return atlasDe(c, 4).then(function (at) { var D = danseDe(danse), z = peauPantin(at.m, at.B, D.f(D.vg), { x: 0, y: 0 }).epaule; return Promise.all([im({ couche: "fond" }), at, im({ couche: "devant", epaule: decalEpaule(z, at.B) })]); }).then(function (l) {
      var v = l[0], p = document.createElement("canvas"), D = danseDe(danse); p.width = L; p.height = H;
      if (!pantin(l[1], D.f(D.vg), p)) throw new Error("danse"); var x = v.getContext("2d"); x.drawImage(p, 0, 0); x.drawImage(l[2], 0, 0); return v;
    });
  }
  function arrondi(x, a, b, l, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + l, b, a + l, b + h, r); x.arcTo(a + l, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + l, b, r); x.closePath(); }
  function fondCarte(x, F) {
    var g, i, k, a;
    if (F.id === "cahier") {
      x.fillStyle = "#fffef8"; x.fillRect(0, 0, CW, CH); x.strokeStyle = "#d3def3"; x.lineWidth = 2; x.beginPath();
      for (i = 30; i < CW; i += 30) { x.moveTo(i, 0); x.lineTo(i, CH); } for (i = 10; i < CH; i += 30) { x.moveTo(0, i); x.lineTo(CW, i); } x.stroke(); return;
    }
    if (F.id === "holo") {
      /* pavage de triangles : chaque facette renvoie sa couleur, comme un vrai film holographique ; triangles de Sierpinski gravés dessus */
      var T = 60, h = T * .866, r, q;
      for (r = -1; r * h < CH + h; r++) for (q = -1; q * T / 2 < CW + T; q++) {
        var x0 = q * T / 2, y0 = r * h, haut9 = (q + r) % 2 === 0, d = (x0 * .62 + y0 * .55) / 620, v = h5(q * 7 + r * 131);
        x.fillStyle = "hsl(" + ((d * 360 + v * 46) % 360 + 360) % 360 + "," + (90 + 10 * v) + "%," + (68 + 15 * h5(q * 3 + r * 17 + 5)) + "%)"; x.beginPath();
        if (haut9) { x.moveTo(x0, y0 + h + .6); x.lineTo(x0 + T / 2, y0 - .6); x.lineTo(x0 + T, y0 + h + .6); } else { x.moveTo(x0, y0 - .6); x.lineTo(x0 + T, y0 - .6); x.lineTo(x0 + T / 2, y0 + h + .6); } x.fill();
      }
      g = x.createLinearGradient(0, 0, CW, CH); for (i = 0; i <= 12; i++) g.addColorStop(i / 12, i % 2 ? "rgba(255,255,255,.5)" : "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, CW, CH);
      x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 1.6; x.beginPath();
      (function tri(a, b, c9, n) { x.moveTo(a, b); x.lineTo(a + c9 / 2, b - c9 * .866); x.lineTo(a + c9, b); x.closePath(); if (n) { tri(a, b, c9 / 2, n - 1); tri(a + c9 / 2, b, c9 / 2, n - 1); tri(a + c9 / 4, b - c9 * .433, c9 / 2, n - 1); } })(-60, CH + 10, 360, 4);
      (function tri(a, b, c9, n) { x.moveTo(a, b); x.lineTo(a + c9 / 2, b - c9 * .866); x.lineTo(a + c9, b); x.closePath(); if (n) { tri(a, b, c9 / 2, n - 1); tri(a + c9 / 2, b, c9 / 2, n - 1); tri(a + c9 / 4, b - c9 * .433, c9 / 2, n - 1); } })(CW - 300, CH + 10, 360, 4);
      x.stroke(); return;
    }
    /* métal brossé */
    g = x.createLinearGradient(0, 0, CW, CH * .9); F.m.forEach(function (c, i) { g.addColorStop(i / (F.m.length - 1), c); }); x.fillStyle = g; x.fillRect(0, 0, CW, CH);
    for (i = 0; i < 1500; i++) { x.fillStyle = h5(i) > .5 ? "rgba(255,255,255,.07)" : "rgba(60,40,10,.05)"; x.fillRect(h5(i + 9e3) * CW - 200, h5(i + 3e3) * CH, 200 + 500 * h5(i + 6e3), 1.5); }
    /* rosaces gravées (épitrochoïdes, comme sur les billets de banque) : un trait sombre, un reflet juste dessous */
    [["rgba(255,255,255,.6)", 1.8], [F.f, 0]].forEach(function (z) {
      x.save(); x.translate(z[1], z[1]); x.strokeStyle = z[0]; x.lineWidth = 1.4; x.globalAlpha = z[1] ? 1 : .6;
      [[0, CH], [CW, CH]].forEach(function (o) { [[232, 26, 24, 8], [160, 34, 16, 10], [78, 34, 12, 8]].forEach(function (w) { for (i = 0; i < w[3]; i++) { x.beginPath(); for (k = 0; k <= 360; k++) { a = k * Math.PI / 180; var R9 = w[0] + w[1] * Math.cos(a * w[2] + i * 2 * Math.PI / w[3]); x[k ? "lineTo" : "moveTo"](o[0] + R9 * Math.cos(a), o[1] + R9 * Math.sin(a)); } x.stroke(); } }); });
      x.restore();
    });
  }
  function dessinCarte(img, F, titre, sous) {
    var v = document.createElement("canvas"), x = v.getContext("2d"), a = CA, t = 118; v.width = CW; v.height = CH;
    fondCarte(x, F);
    /* passe-partout : l'image est posée dans un creux */
    if (F.relief) { arrondi(x, a[0] - 9, a[1] - 9, a[2] + 18, a[3] + 18, 41); x.fillStyle = F.relief; x.fill(); arrondi(x, a[0] - 12, a[1] - 12, a[2] + 20, a[3] + 20, 42); x.lineWidth = 5; x.strokeStyle = F.f || "rgba(60,40,140,.55)"; x.stroke(); }
    x.save(); arrondi(x, a[0], a[1], a[2], a[3], 34); x.clip(); x.drawImage(img, a[0], a[1], a[2], a[3]); x.restore();
    arrondi(x, a[0], a[1], a[2], a[3], 34); x.lineWidth = 7; x.strokeStyle = F.encre; x.stroke();
    x.textAlign = "center"; x.textBaseline = "alphabetic"; titre = titre.toUpperCase();
    do { x.font = "800 " + t + 'px "Big Shoulders Display","Arial Narrow",Impact,sans-serif'; t -= 4; } while (x.measureText(titre).width > (F.m ? 700 : 900) && t > 60);
    var y = 2118 - (114 - t) * .3, l = x.measureText(titre).width;
    if (F.id === "cahier") { x.fillStyle = "#ffe45e"; x.beginPath(); x.moveTo(540 - l / 2 - 26, y - t * .46); x.lineTo(540 + l / 2 + 30, y - t * .5); x.lineTo(540 + l / 2 + 22, y + 10); x.lineTo(540 - l / 2 - 30, y + 14); x.closePath(); x.fill(); }
    function ecrit(s, y9, w) { if (F.relief) { x.fillStyle = F.relief; x.fillText(s, 540, y9 + w); } x.fillStyle = F.encre; x.fillText(s, 540, y9); }
    ecrit(titre, y, 4); x.font = '600 38px "Work Sans",system-ui,-apple-system,"Segoe UI",sans-serif'; ecrit(sous, 2186, 2.5);
    return v;
  }
  function ouvrirCarte() {
    var o = V.o, g = gagnes(), c = cfgDe(o), avant = document.activeElement, n, S = { f: 0, d: "", b: null, u: "", n: 0 }, IM = {}, dz = danseOuverte(o.perso.danse, g) ? o.perso.danse : "rebond", ti = titreAffiche(o, g), nb9 = nbPossedes(o);
    FINIS.forEach(function (F, i) { if (g >= F.pts) S.f = i; });
    n = el('<div class="carte" role="dialog" aria-modal="true" aria-labelledby="carte-t"><div class="carte-b"><header><h2 id="carte-t">Ma carte photo</h2><button type="button" class="vest-x" aria-label="Fermer">✕</button></header>' +
      '<div class="carte-i" aria-live="polite"></div><div class="carte-f" role="group" aria-label="Finition de la carte">' + FINIS.map(function (F, i) { return '<button type="button" data-fi="' + i + '"><i style="background:' + F.p + '">' + (g >= F.pts ? "" : "🔒") + "</i>" + F.t + "</button>"; }).join("") + "</div>" +
      '<div class="carte-p" role="group" aria-label="Pose"><button type="button" data-po="">Ma position</button><button type="button" data-po="' + dz + '">' + danseDe(dz).ico + " " + esc(danseDe(dz).t) + '</button></div><div class="carte-a"></div></div></div>');
    document.body.appendChild(n);
    function fin() { document.removeEventListener("keydown", k, true); if (S.u) URL.revokeObjectURL(S.u); n.remove(); if (avant && avant.isConnected) avant.focus(); }
    function k(ev) { if (ev.key === "Escape") { ev.stopPropagation(); fin(); } }
    document.addEventListener("keydown", k, true);
    n.querySelector(".vest-x").addEventListener("click", fin); n.addEventListener("click", function (ev) { if (ev.target === n) fin(); });
    function action() {
      var F = FINIS[S.f], A = n.querySelector(".carte-a");
      [].forEach.call(n.querySelectorAll("[data-fi]"), function (b) { b.setAttribute("aria-pressed", +b.getAttribute("data-fi") === S.f); }); [].forEach.call(n.querySelectorAll("[data-po]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-po") === S.d); });
      if (g < F.pts) { A.innerHTML = "<p>Finition <b>" + F.t + "</b> : à <b>" + F.pts + " pts gagnés</b> (encore " + (F.pts - g) + ").</p>"; return; }
      A.innerHTML = '<button type="button" class="v-go achat"' + (S.b ? "" : " disabled") + ">" + (S.b ? "Enregistrer la photo" : "Un instant…") + "</button>";
      A.querySelector("button").addEventListener("click", garder);
    }
    function telecharge() { var a = document.createElement("a"); a.href = S.u; a.download = "Mon avatar.jpg"; document.body.appendChild(a); a.click(); a.remove(); toast("📸 Photo enregistrée dans tes téléchargements !"); }
    function garder() {
      /* téléphone et tablette : la feuille de partage propose « Enregistrer l'image » ; ordinateur : téléchargement */
      var f = null; try { f = new File([S.b], "Mon avatar.jpg", { type: "image/jpeg" }); } catch (z) {}
      if (f && navigator.canShare && window.matchMedia && matchMedia("(pointer:coarse)").matches && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(function (z) { if (z && z.name !== "AbortError") telecharge(); });
      else telecharge();
    }
    function faire() {
      var moi = ++S.n, I = n.querySelector(".carte-i"); S.b = null; I.classList.add("attend"); action();
      var pol = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('800 100px "Big Shoulders Display"'), document.fonts.load('600 38px "Work Sans"')]).catch(function () {}) : Promise.resolve();
      if (!IM[S.d]) IM[S.d] = new Promise(function (ok) { setTimeout(ok, 40); }).then(function () { return photoAvatar(c, S.d); });
      Promise.all([IM[S.d], Promise.race([pol, new Promise(function (ok) { setTimeout(ok, 2500); })])]).then(function (r) {
        if (moi !== S.n || !n.isConnected) return; var d = new Date(), v = dessinCarte(r[0], FINIS[S.f], ti, nb9 + " objet" + (nb9 > 1 ? "s" : "") + "  ·  " + d.getDate() + (d.getDate() === 1 ? "er" : "") + " " + ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"][d.getMonth()] + " " + d.getFullYear());
        v.toBlob(function (b) { if (moi !== S.n || !n.isConnected) return; if (S.u) URL.revokeObjectURL(S.u); S.b = b; S.u = URL.createObjectURL(b); I.innerHTML = '<img alt="Carte photo de mon avatar, finition ' + FINIS[S.f].t + '" src="' + v.toDataURL("image/jpeg", .9) + '">'; I.classList.remove("attend"); action(); }, "image/jpeg", .93);
      }).catch(function () { delete IM[S.d]; if (moi === S.n && n.isConnected) { I.classList.remove("attend"); n.querySelector(".carte-a").innerHTML = '<p>La photo n\'a pas pu être fabriquée.</p><button type="button" class="v-go">Réessayer</button>'; n.querySelector(".carte-a button").addEventListener("click", faire); } });
    }
    [].forEach.call(n.querySelectorAll("[data-fi]"), function (b) { b.addEventListener("click", function () { S.f = +b.getAttribute("data-fi"); faire(); }); });
    [].forEach.call(n.querySelectorAll("[data-po]"), function (b) { b.addEventListener("click", function () { S.d = b.getAttribute("data-po"); faire(); }); });
    faire(); n.querySelector(".vest-x").focus();
  }

  /* ---------- l'onglet Collections ---------- */
  function pips(o, C) { return '<span class="v-pips" role="img" aria-label="' + nbColl(o, C) + " objets sur " + C.o.length + '">' + C.o.map(function (id, i) { return "<i" + (i < nbColl(o, C) ? ' class="ok"' : "") + "></i>"; }).join("") + "</span>"; }
  function versObjet(id) { var x = PAR_ID[id]; aller(x.r); V.essai[x.r] = id; V.saut = 1; rendreVest(); var b = V.node.querySelector('.vest-grille [data-id="' + id + '"]'); if (b) b.scrollIntoView({ block: "center" }); }
  function versCollec(id) { aller("collec"); V.col = id; rendreVest(); }
  function grilleCollec(G, A) {
    var o = V.o, C = collecDe(V.col);
    if (!C) {
      G.innerHTML = '<p class="v-intro">Réunis tous les objets d\'une collection : tu gagnes un <b>titre</b> et un <b>socle</b> que rien d\'autre ne donne.</p><div class="v-items v-cols">' + COLLECS.map(function (C) {
        var f = complete(o, C), c = cfgColl(cfgDe(o), C);
        return '<button type="button" class="v-item rar-' + C.q + (f ? " a" : "") + '" data-col="' + C.id + '">' + (f ? '<span class="v-ruban fini">Complète</span>' : "") + vign(c, "tout", C.t) + '<span class="v-nom">' + esc(C.t) + "</span>" + pips(o, C) + "</button>";
      }).join("") + "</div>";
      Array.prototype.forEach.call(G.querySelectorAll("[data-col]"), function (b) { b.addEventListener("click", function () { V.saut = 1; versCollec(b.getAttribute("data-col")); }); });
      A.innerHTML = '<p class="v-astuce">Touche une collection pour la voir sur toi.</p>'; return;
    }
    var f = complete(o, C), act = cfgDe(o), reste = C.o.reduce(function (s, id) { return s + (possede(o, id) ? 0 : prix(PAR_ID[id])); }, 0), nr = C.o.length - nbColl(o, C);
    G.innerHTML = '<button type="button" class="v-retour">← Collections</button><h3 class="v-col-t">' + esc(C.t) + '</h3><div class="v-col-l">' + C.o.map(function (id) {
      var x = PAR_ID[id], a = possede(o, id), c = cfgDe(o); c.effet = ""; c[x.r] = EMPL[x.r] ? avec(x.r, c[x.r], id) : id; if (x.r !== "fond") c.fond = "f-uni";
      return '<button type="button" class="v-col-o' + (a ? " a" : "") + '" data-ob="' + id + '">' + vign(c, x.r === "ami" && emplDe(id) === "sol" ? "jambes" : /^(ami|fond|effet)$/.test(x.r) ? "portrait" : RAYON[x.r].z, x.t) + '<span class="v-nom">' + esc(x.t) + "</span>" + (a ? '<span class="v-prix porte">✓ À toi</span>' : '<span class="v-prix">' + prixHtml(x) + "</span>") + "</button>";
    }).join("") + '</div><div class="v-bonus' + (f ? " ok" : "") + '"><p>' + (f ? "Bonus gagnés" : "À gagner") + '</p><p>🏅 Titre <b>« ' + esc(C.titre) + " »</b></p><p>✨ Socle <b>« " + esc(C.socle) + " »</b></p></div>";
    G.querySelector(".v-retour").addEventListener("click", function () { aller("collec"); });
    Array.prototype.forEach.call(G.querySelectorAll("[data-ob]"), function (b) { b.addEventListener("click", function () { versObjet(b.getAttribute("data-ob")); }); });
    if (!f) { A.innerHTML = '<p class="v-astuce">Encore <b>' + nr + " objet" + (nr > 1 ? "s" : "") + "</b> à réunir : <b>" + reste + " pts</b>.</p>"; return; }
    var tout = memeLook(act, V.vue), soc = act.socle === C.id, tit = o.titreC === C.id;
    A.innerHTML = (tout ? '<p class="v-astuce">Tu portes toute la collection.</p>' : '<button type="button" class="v-go" data-a="tout">Porter tout</button>') +
      '<button type="button" class="' + (tout || soc ? "v-vendre" : "v-non") + '" data-a="socle">' + (soc ? "Retirer le socle" : "Porter juste le socle") + "</button>" +
      '<button type="button" class="' + (tit ? "v-vendre" : "v-non") + '" data-a="titre">' + (tit ? "Retirer ce titre" : "Afficher ce titre") + "</button>";
    Array.prototype.forEach.call(A.querySelectorAll("[data-a]"), function (b) { b.addEventListener("click", function () {
      var q = b.getAttribute("data-a");
      if (q === "tout") { porterCfg(o, cfgColl(cfgDe(o), C)); V.saut = 1; }
      else if (q === "socle") { o.perso.socle = soc ? "" : C.id; ecrire(o); }
      else { o.titreC = tit ? "" : C.id; ecrire(o); }
      rendreVest();
    }); });
  }
  /* une collection vient d'être complétée : la grande célébration, avec l'ensemble porté et son socle */
  function celebrerCollec(C, o) {
    var n = el('<div class="cele cele-' + (C.q === "l" ? "l" : "e") + ' cele-col" role="dialog" aria-modal="true" aria-label="Collection complète : ' + esc(C.t) + '"><div class="cele-rayons" aria-hidden="true"></div><div class="cele-boite"><p class="cele-rar">Collection complète !</p><div class="cele-ava">' +
      dessiner(cfgColl(cfgDe(o), C), { cls: "ava vivant", anime: true }) + '</div><p class="cele-nom">' + esc(C.t) + '</p><p class="cele-gain">🏅 Titre « ' + esc(C.titre) + " »<br>✨ Socle « " + esc(C.socle) + ' »</p><div class="cele-b"><button type="button" class="v-go achat" data-c="1">Tout porter</button><button type="button" class="v-go" data-c="0">Plus tard</button></div></div></div>');
    document.body.appendChild(n); n.querySelector("button").focus();
    function fin(p) { n.remove(); document.removeEventListener("keydown", k); if (p) { porterCfg(o, cfgColl(cfgDe(o), C)); o.titreC = C.id; ecrire(o); if (V) { V.essai = {}; V.saut = 1; rendreVest(); } } }
    function k(ev) { if (ev.key === "Escape") fin(false); }
    Array.prototype.forEach.call(n.querySelectorAll("[data-c]"), function (b) { b.addEventListener("click", function () { fin(b.getAttribute("data-c") === "1"); }); });
    document.addEventListener("keydown", k);
  }

  function etiquetteLim(x) { return x.lim ? '<span class="v-lim">' + (enVente(x) ? "⏳ Édition limitée" : "Revient en " + x.lim.txt) + "</span>" : ""; }

  function grilleRayon(G, A, so) {
    /* onglet Vitrine : mêmes cartes et même panneau ; r = rayon de l'objet touché (V.vit) */
    var o = V.o, vit = V.onglet === "vitrine", r = vit ? (V.vit ? PAR_ID[V.vit].r : "") : V.onglet;
    var liste = vit ? vitrine() : OBJETS.filter(function (x) { return x.r === r; }).sort(function (a, b) { return RARETES[a.q].ordre - RARETES[b.q].ordre || a.p - b.p; });
    var aucun = r === "haut" || r === "fond" || r === "bas" || r === "chaussures" ? null : { id: "", t: r === "teinture" ? "Couleur naturelle" : (r === "coiffure" ? "Ma coupe gratuite" : "Rien"), p: 0, q: "" };
    var multi = !!EMPL[r], porte = o.eq[r] || "", essai = vit ? V.vit : V.essai[r] != null ? V.essai[r] : (multi ? null : porte);
    var garde = V.filtre === "moi" ? function (x) { return possede(o, x.id); } : V.filtre === "achat" ? function (x) { return !possede(o, x.id) && enVente(x) && so >= prix(x); } : function () { return true; };
    var h = vit ? teteVit() : '<div class="v-outils"><div class="v-filtres" role="group" aria-label="Afficher">' + FILTRES.map(function (f) {
      return '<button type="button" class="v-filtre' + (V.filtre === f[0] ? " on" : "") + '" aria-pressed="' + (V.filtre === f[0]) + '" data-filtre="' + f[0] + '">' + f[1] + "</button>";
    }).join("") + "</div>" +
      (aucun ? '<button type="button" class="v-rien' + (essai === "" ? " on" : "") + '" data-id="" aria-pressed="' + (essai === "") + '">' + (r === "teinture" ? "🎨 Ma couleur" : r === "coiffure" ? "💇 Ma coupe gratuite" : multi ? "✕ Tout retirer" : "✕ Rien") + (porte === "" ? " ✓" : "") + "</button>" : "") + "</div>" +
      (multi ? '<p class="v-empl">' + (r === "ami" ? "🐾 Jusqu'à 3 compagnons ensemble : un au sol, un sur l'épaule, un en vol." : "🎒 Deux sacs ensemble : un dans le dos, un en bandoulière.") + "</p>" : "");
    var l = liste.filter(garde);
    if (l.length) h += '<div class="v-items' + (vit ? " vit" : "") + '">' + l.map(carte).join("") + "</div>";
    else h += '<p class="v-vide">' + (V.filtre === "achat" ? "Pas encore assez de points pour un objet de ce rayon. Réussis des exercices pour en gagner !" : "Tu n'as encore rien acheté dans ce rayon.") + "</p>";
    G.innerHTML = h;
    Array.prototype.forEach.call(G.querySelectorAll("[data-filtre]"), function (b) {
      b.addEventListener("click", function () { V.filtre = b.getAttribute("data-filtre"); rendreVest(); });
    });
    function carte(x) {
      var rc = x.r || r, mc = !!EMPL[rc], c = cfgDe(o); c.col = colPlus(c.col, V.coul); if (rc !== "effet") c.effet = ""; c[rc] = mc ? avec(rc, o.eq[rc] || "", x.id) : x.id;
      var a = !x.id || possede(o, x.id), on = essai === x.id, vente = enVente(x);
      var etat = porteDans(o, rc, x.id) ? '<span class="v-prix porte">✓ Porté</span>' : (a ? '<span class="v-prix a">À toi</span>' : (!vente ? '<span class="v-prix cher">🔒</span>' : '<span class="v-prix' + (so >= prix(x) ? "" : " cher") + '">' + prixHtml(x) + "</span>"));
      return '<button type="button" class="v-item' + (x.q ? " rar-" + x.q : "") + (on ? " on" : "") + (a ? " a" : " boutique" + (!vit && enVitrine(x) ? " promo" : "")) + '" data-id="' + x.id + '" aria-pressed="' + on + '">' +
        (x.q && x.q !== "c" ? '<span class="v-ruban">' + RARETES[x.q].nom + "</span>" : "") +
        vign(c, !vit ? RAYON[rc].z : rc === "ami" && emplDe(x.id) === "sol" ? "jambes" : /^(ami|fond|effet)$/.test(rc) ? "portrait" : RAYON[rc].z, x.t) + etiquetteLim(x) + '<span class="v-nom">' + esc(x.t) + "</span>" + pointsCol(x.id) + (mc ? '<span class="v-ou">' + EMPL[rc][emplDe(x.id)] + "</span>" : "") + etat + "</button>";
    }
    Array.prototype.forEach.call(G.querySelectorAll("[data-id]"), function (b) {
      b.addEventListener("click", function () { var id = b.getAttribute("data-id"); if (vit) { V.vit = id; V.essai = {}; r = PAR_ID[id].r; } V.essai[r] = id; V.coul = {}; V.confirme = ""; V.vente = ""; V.saut = 1; rendreVest(); });
    });
    if (vit && !V.vit && !V.bilan) { A.innerHTML = '<p class="v-astuce">Touche un objet pour l\'essayer.</p>'; return; }
    var x = PAR_ID[essai] || (essai === "" ? aucun : null);
    if (V.bilan) { A.innerHTML = V.bilan; V.bilan = ""; var okb = A.querySelector(".v-go"); if (okb) okb.addEventListener("click", function () { rendreVest(); }); return; }
    var vendable = !!(x && x.id && x.p && possede(o, x.id));
    if (vendable && V.vente === x.id) { venteUI(A, x, r); return; }
    panneau(); if (V.confirme !== essai || !essai) nuancier(A, x);
    function panneau() {
    var btnVendre = vendable ? '<button type="button" class="v-vendre">↩︎ Revendre · ' + Math.floor(reprise(o, x) / 2) + " à " + reprise(o, x) + " pts</button>" : "";
    function lierVendre() { var bv = A.querySelector(".v-vendre"); if (bv) bv.addEventListener("click", function () { V.vente = x.id; rendreVest(); }); }
    if (multi && (!x || (x.id && porteDans(o, r, x.id)) || (essai === "" && porte === ""))) {
      var noms = ids(porte).map(function (k) { return "<b>" + esc(PAR_ID[k].t) + "</b> (" + EMPL[r][emplDe(k)] + ")"; });
      if (x && x.id) {
        A.innerHTML = '<button type="button" class="v-go">Retirer : ' + esc(x.t) + "</button>" + btnVendre;
        A.querySelector(".v-go").addEventListener("click", function () { o.eq[r] = sans(o.eq[r], x.id); ecrire(o); V.essai = {}; rendreVest(); });
        lierVendre(); return;
      }
      A.innerHTML = '<p class="v-astuce">' + (noms.length ? "Tu portes " + noms.join(", ") + "." : "Touche un objet pour l'essayer.") + "</p>"; return;
    }
    if (!x || essai === porte) {
      A.innerHTML = vendable ? '<p class="v-astuce">Tu portes <b>' + esc(x.t) + "</b>.</p>" + btnVendre : '<p class="v-astuce">Touche un objet pour l\'essayer.</p>';
      lierVendre(); return;
    }
    var rar = x.q ? '<span class="v-rar rar-' + x.q + '">' + RARETES[x.q].nom + "</span> " : "";
    if (!x.id || possede(o, x.id)) {
      var remplace = multi && x.id ? ids(porte).filter(function (k) { return emplDe(k) === emplDe(x.id); })[0] : "";
      A.innerHTML = (remplace ? '<p class="v-astuce">Il prendra la place de <b>' + esc(PAR_ID[remplace].t) + "</b> (" + EMPL[r][emplDe(x.id)] + ").</p>" : "") +
        '<button type="button" class="v-go">' + (x.id ? "Porter : " + esc(x.t) : (r === "teinture" ? "Revenir à ma couleur" : multi ? "Tout retirer" : "Ne rien porter")) + "</button>" + btnVendre;
      A.querySelector(".v-go").addEventListener("click", function () { o.eq[r] = multi ? avec(r, o.eq[r], x.id) : x.id; ecrire(o); V.essai = {}; rendreVest(); });
      lierVendre(); return;
    }
    var colX = collecsDe(x.id)[0], lienCol = colX ? '<button type="button" class="v-lien-col">🏆 <b>' + esc(colX.t) + "</b> " + nbColl(o, colX) + "/" + colX.o.length + "</button>" : "";
    function lierCol() { var b = A.querySelector(".v-lien-col"); if (b) b.addEventListener("click", function () { versCollec(colX.id); }); }
    if (!enVente(x)) { A.innerHTML = '<p class="v-astuce">' + rar + "<b>" + esc(x.t) + "</b> : édition limitée, en vente seulement en " + x.lim.txt + ".</p>"; return; }
    var px = prix(x);
    if (so < px) { A.innerHTML = '<p class="v-astuce">' + rar + "<b>" + esc(x.t) + "</b> : encore <b>" + (px - so) + " pts</b> à gagner.</p>" + lienCol; lierCol(); return; }
    if (V.confirme !== x.id) {
      A.innerHTML = '<p class="v-astuce">' + rar + "<b>" + esc(x.t) + '</b></p><button type="button" class="v-go achat">Acheter ' + (px < x.p ? '<span class="v-px">' + prixHtml(x) + "</span>" : "· " + prixHtml(x)) + "</button>" + lienCol; lierCol();
      A.querySelector(".v-go").addEventListener("click", function () { V.confirme = x.id; rendreVest(); });
    } else {
      A.innerHTML = '<p class="v-astuce">Il te restera <b>' + (so - px) + ' pts</b>.</p><div class="v-dbl"><button type="button" class="v-go achat" data-c="1">Oui, je l\'achète</button><button type="button" class="v-non" data-c="0">Non</button></div>';
      Array.prototype.forEach.call(A.querySelectorAll("[data-c]"), function (b) {
        b.addEventListener("click", function () {
          if (b.getAttribute("data-c") === "1" && solde(o) >= px && px === prix(x) && enVente(x)) {
            if (o.own.indexOf(x.n) < 0) { o.own.push(x.n); if (px < x.p) o.promo.push(x.n); }
            garderCol(o, x.id, rangCol(colPlus(o.col, V.coul), x.id)); V.coul = {};
            o.eq[r] = multi ? avec(r, o.eq[r], x.id) : x.id; ecrire(o); V.essai = {}; V.confirme = ""; rendreVest();
            var fini = collecsDe(x.id).filter(function (C) { return complete(o, C); })[0];
            if (fini) celebrerCollec(fini, o);
            else if (x.q === "e" || x.q === "l") celebrer(x, o);
            else toast("🛍️ <b>" + esc(x.t) + "</b> est à toi !");
            return;
          }
          V.confirme = ""; rendreVest();
        });
      });
    }
    }
  }


  /* le panneau de revente : la question, la réponse, puis le bilan */
  function venteUI(A, x, r) {
    var o = V.o, q = questionVente(x, o.nv | 0), vaut = reprise(o, x), moitie = Math.floor(vaut / 2);
    A.innerHTML = '<div class="v-vente" role="group" aria-label="Revendre ' + esc(x.t) + '">' +
      '<p class="v-v-t">Revendre <b>' + esc(x.t) + "</b></p>" +
      '<div class="v-v-bar"><span class="ok">Juste : <b>+' + vaut + '</b> pts</span><span class="ko">Faux : <b>+' + moitie + "</b> pts</span></div>" +
      (x.lim && !enVente(x) ? '<p class="v-v-av">⏳ Édition limitée : tu ne pourras la racheter qu\'en ' + x.lim.txt + ".</p>" : "") +
      collecsDe(x.id).filter(function (C) { return complete(o, C); }).map(function (C) { return '<p class="v-v-av">🏆 Tu perdras le bonus « ' + esc(C.t) + " ».</p>"; }).join("") +
      '<p class="v-q">' + q.txt + '</p><form class="v-rep"><input type="text" inputmode="text" autocomplete="off" enterkeyhint="done" aria-label="Ta réponse" placeholder="Ta réponse"><button type="submit" class="v-go achat">Valider</button></form>' +
      '<p class="v-v-aide">Une seule réponse. Tu peux écrire −, une virgule.</p><button type="button" class="v-non">Je le garde</button></div>';
    var inp = A.querySelector("input"), f = A.querySelector("form");
    setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 40);
    A.querySelector(".v-non").addEventListener("click", function () { V.vente = ""; rendreVest(); });
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = lireNombre(inp.value);
      if (v === null) { inp.classList.remove("secoue"); void inp.offsetWidth; inp.classList.add("secoue"); inp.setAttribute("placeholder", "Écris un nombre"); inp.value = ""; return; }
      var juste = Math.abs(v - q.rep) < 1e-9, rend = juste ? vaut : moitie, i = o.own.indexOf(x.n);
      if (i < 0) { V.vente = ""; rendreVest(); return; }
      var pa = paye(o, x); o.own.splice(i, 1); o.promo = o.promo.filter(function (n) { return n !== x.n; }); o.perte = (o.perte || 0) + (pa - rend); o.nv = (o.nv | 0) + 1;
      if (EMPL[r]) o.eq[r] = sans(o.eq[r], x.id); else if (o.eq[r] === x.id) o.eq[r] = DEFAUT[r] || "";
      ecrire(o); V.vente = ""; V.vit = ""; V.essai = {};
      V.bilan = '<div class="v-bilan ' + (juste ? "ok" : "ko") + '" role="status"><p class="v-b-t">' + (juste ? "✓ Bonne réponse !" : "✗ Pas tout à fait…") + "</p>" +
        (juste ? "" : '<p class="v-b-c">La bonne réponse était <b>' + q.aff + "</b>.</p>") +
        '<p class="v-b-p"><b>' + esc(x.t) + "</b> revendu : <b>+" + rend + " pts</b>" + (vaut < pa ? "" : juste ? " (100 %)" : " (50 %)") + '</p><button type="button" class="v-go">OK</button></div>';
      rendreVest();
    });
  }
  window.AVA = {
    VAL: VAL, TITRES: TITRES, OBJETS: OBJETS, RARETES: RARETES,
    lire: lire, ecrire: ecrire, gagnes: gagnes, depenses: depenses, solde: solde, enVente: enVente,
    dessiner: dessiner, cfgDe: cfgDe, zone: function (z, g) { return zone(z, morpho(g)); }, RAYON: RAYON, rendreBarre: rendreBarre, gain: gain, danseChoisie: function () { var d = lire().perso.danse; return danseOuverte(d) ? d : DANSES[0].id; }, bonus: bonus, ouvrir: ouvrir,
    coder: coder, decoder: decoder, COLLECS: COLLECS, COLORIS: COLORIS, DANSES: DANSES, FINIS: FINIS, danser: danser, atlasDe: atlasDe, pantin: pantin, photoAvatar: photoAvatar, dessinCarte: dessinCarte, vitrine: vitrine, resteVit: resteVit, prix: prix, cfgColl: cfgColl, vign: vign, image: img6
  };
})();
