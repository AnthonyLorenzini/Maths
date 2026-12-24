/* =========================================================
   4e · Chapitre 4 · Le théorème de Pythagore — exercices de la page « Exercices »
   (moteur et mode d'emploi : assets/exercices.js)
   Ceintures : 0 blanche · 1 jaune · 2 verte · 3 bleue · 4 noire
   Repris des séances (meilleurs exercices) : les trois triangles, le téléphérique, l'écran,
   le raccourci, la rampe du camion et le toboggan (séance 6).
   ========================================================= */
(function () {
  "use strict";
  var U = EXO.U, F = EXO.F, G = U.G, fr = U.fr, t = U.t, INK = F.INK;
  var HYP = G("hypotenuse", "hypoténuse"), AD = G("angle-droit", "angle droit"), TR = G("triangle-rectangle", "triangle rectangle"),
      PY = G("pythagore", "théorème de Pythagore"), RAC = G("racine-carree", "racine carrée"), DIAG = G("diagonale", "diagonale"),
      VA = G("valeur-approchee", "valeur approchée"), AIRE = G("aire", "aire"), PERI = G("perimetre", "périmètre");

  var TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29], [10, 24, 26], [12, 35, 37], [9, 40, 41]];
  function sq(x) { return U.r(x * x, 6); }
  function racine(x) { return Math.sqrt(x); }
  /* côté [XY] écrit dans l'ordre du nom du triangle */
  function seg(nom, X, Y) { return nom.indexOf(X) < nom.indexOf(Y) ? X + Y : Y + X; }
  /* tire un triangle : R = sommet de l'angle droit, P et Q les deux autres */
  function triangle() {
    var n = U.noms(), i = U.rnd(0, 2), R = n[i], o = n.filter(function (x) { return x !== R; });
    var nom = n.join("");
    return { nom: nom, R: R, P: o[0], Q: o[1], RP: seg(nom, R, o[0]), RQ: seg(nom, R, o[1]), PQ: seg(nom, o[0], o[1]) };
  }
  function unite() { return U.pick(["cm", "cm", "m", "mm"]); }
  function fig(T, a, b, lab, alt) {
    return F.tri({ n: [T.R, T.P, T.Q], a: a, b: b, th: U.rnd(0, 359), s: U.pick([1, -1]), lab: lab || {}, alt: alt || ("Triangle " + T.nom + " rectangle en " + T.R) });
  }
  function carre(x) { return t(x) + "²"; }

  /* rédactions modèles (formule de la classe) */
  function redHyp(T, a, b, u, d) {
    var s = U.r(sq(a) + sq(b), 6), c = racine(s), ex = Math.abs(c - Math.round(c * 1e6) / 1e6) < 1e-9 && Math.abs(c * 10 - Math.round(c * 10)) < 1e-9;
    var fin = ex ? "donc " + T.PQ + " = √" + fr(s) + " = <b>" + fr(c) + " " + u + "</b>."
      : "donc " + T.PQ + " = √" + fr(s) + " ≈ <b>" + fr(U.r(c, d == null ? 1 : d)) + " " + u + "</b> (" + VA + " au " + (d === 3 ? "millième" : d === 2 ? "centième" : "dixième") + ").";
    return U.redac([
      "On a " + T.nom + " un " + TR + " en " + T.R + ".",
      "D'après le " + PY + ", on a : " + T.RP + "² + " + T.RQ + "² = " + T.PQ + "²",
      fr(a) + "² + " + fr(b) + "² = " + T.PQ + "²",
      T.PQ + "² = " + fr(sq(a)) + " + " + fr(sq(b)) + " = " + fr(s),
      fin
    ]);
  }
  function redCote(T, a, c, u, d) {
    var s = U.r(sq(c) - sq(a), 6), x = racine(s), ex = Math.abs(x * 10 - Math.round(x * 10)) < 1e-9;
    var fin = ex ? "donc " + T.RQ + " = √" + fr(s) + " = <b>" + fr(U.r(x, 6)) + " " + u + "</b>."
      : "donc " + T.RQ + " = √" + fr(s) + " ≈ <b>" + fr(U.r(x, d == null ? 1 : d)) + " " + u + "</b> (" + VA + " au dixième).";
    return U.redac([
      "On a " + T.nom + " un " + TR + " en " + T.R + ".",
      "D'après le " + PY + ", on a : " + T.RP + "² + " + T.RQ + "² = " + T.PQ + "²",
      fr(a) + "² + " + T.RQ + "² = " + fr(c) + "²",
      T.RQ + "² = " + fr(c) + "² − " + fr(a) + "² = " + fr(sq(c)) + " − " + fr(sq(a)) + " = " + fr(s),
      fin
    ]);
  }
  /* erreurs typiques, pour des messages ciblés */
  function piegesHyp(a, b, c) {
    var p = [{ v: U.r(sq(a) + sq(b), 6), m: "C'est " + "le carré de l'hypoténuse. Il reste une étape : la racine carrée." },
             { v: U.r(a + b, 6), m: "Tu as additionné les longueurs. Le théorème additionne leurs carrés." }];
    if (Math.abs(a - b) > 1e-9) p.push({ v: U.r(racine(Math.abs(sq(b) - sq(a))), 1), tol: 0.06, m: "Tu as soustrait. Ici, on cherche l'hypoténuse : on additionne les carrés." });
    return p;
  }
  function piegesCote(a, c) {
    return [{ v: U.r(sq(c) - sq(a), 6), m: "C'est le carré du côté. Il reste une étape : la racine carrée." },
            { v: U.r(racine(sq(c) + sq(a)), 1), tol: 0.06, m: "Tu as additionné. L'hypoténuse est connue : on soustrait les carrés." },
            { v: U.r(c - a, 6), m: "Tu as soustrait les longueurs. Le théorème soustrait leurs carrés." }];
  }

  var exos = [

    /* =================== CEINTURE BLANCHE : appliquer directement la définition =================== */
    { id: "B1", c: 0, titre: "Où est l'hypoténuse ?",
      gen: function () {
        var T = triangle(), tr = U.pick(TRIP);
        var o = U.melange([{ t: "[" + T.PQ + "]", ok: true },
          { t: "[" + T.RP + "]", m: "[" + T.RP + "] touche l'angle droit en " + T.R + " : c'est un côté de l'angle droit." },
          { t: "[" + T.RQ + "]", m: "[" + T.RQ + "] touche l'angle droit en " + T.R + " : c'est un côté de l'angle droit." }]);
        return {
          enonce: "<p>Le triangle " + T.nom + " est tourné. Trouve son " + HYP + ".</p>",
          fig: fig(T, tr[0], tr[1]),
          champs: [{ k: "choix", q: "L'hypoténuse est le côté :", o: o }],
          indice: "Repère d'abord le petit carré : c'est l'" + AD + ". L'hypoténuse ne le touche pas.",
          correction: "<p>Le petit carré est en " + T.R + " : le triangle est rectangle en " + T.R + ".</p><p>L'" + HYP + " est le côté en face de l'angle droit : <b>[" + T.PQ + "]</b>. C'est aussi le plus long des trois côtés.</p>"
        };
      } },

    { id: "B2", c: 0, titre: "Sans figure",
      gen: function () {
        var T = triangle();
        return {
          enonce: "<p>Le triangle " + T.nom + " est rectangle en " + T.R + ". Il n'y a pas de figure.</p>",
          champs: [
            { k: "choix", q: "Son hypoténuse est :", o: U.melange([{ t: "[" + T.PQ + "]", ok: true },
              { t: "[" + T.RP + "]", m: "« Rectangle en " + T.R + " » : l'angle droit est en " + T.R + ". [" + T.RP + "] part de " + T.R + ", ce n'est pas l'hypoténuse." },
              { t: "[" + T.RQ + "]", m: "« Rectangle en " + T.R + " » : l'angle droit est en " + T.R + ". [" + T.RQ + "] part de " + T.R + ", ce n'est pas l'hypoténuse." }]) },
            { k: "choix", q: "Dans un triangle rectangle, l'hypoténuse est toujours :", o: [
              { t: "le plus long côté", ok: true },
              { t: "le côté horizontal", m: "Non : un triangle peut être tourné dans tous les sens." },
              { t: "le plus court côté", m: "Non : elle est en face du plus grand angle, l'angle droit." }] }
          ],
          indice: "Fais un petit schéma à main levée et code l'angle droit en " + T.R + ". L'hypoténuse ne passe pas par " + T.R + ".",
          correction: "<p>Le triangle est rectangle en " + T.R + ". Le côté en face de " + T.R + " est celui qui ne contient pas la lettre " + T.R + " : <b>[" + T.PQ + "]</b>.</p><p>L'hypoténuse est toujours le <b>plus long côté</b> du triangle rectangle.</p>"
        };
      } },

    { id: "B3", c: 0, titre: "La bonne égalité",
      gen: function () {
        var T = triangle(), tr = U.pick(TRIP);
        var o = U.melange([
          { t: T.RP + "² + " + T.RQ + "² = " + T.PQ + "²", ok: true },
          { t: T.RP + "² + " + T.PQ + "² = " + T.RQ + "²", m: "Ici, [" + T.RQ + "] est seul : ce n'est pas l'hypoténuse. Le côté seul doit être l'hypoténuse." },
          { t: T.RP + " + " + T.RQ + " = " + T.PQ, m: "Il manque les carrés : le théorème parle des carrés des longueurs." },
          { t: T.RP + "² × " + T.RQ + "² = " + T.PQ + "²", m: "On additionne les carrés, on ne les multiplie pas." }]);
        return {
          enonce: "<p>Quelle égalité donne le " + PY + " pour ce triangle ?</p>",
          fig: fig(T, tr[0], tr[1]),
          champs: [{ k: "choix", o: o }],
          indice: "Trouve d'abord l'hypoténuse : elle est seule d'un côté du signe =.",
          correction: "<p>Le triangle " + T.nom + " est rectangle en " + T.R + ", son hypoténuse est [" + T.PQ + "].</p><p>Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés : <b>" + T.RP + "² + " + T.RQ + "² = " + T.PQ + "²</b>.</p>"
        };
      } },

    { id: "B4", c: 0, titre: "Le grand carré",
      gen: function () {
        var tr = U.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), a = tr[0], b = tr[1];
        if (Math.random() < 0.5) { a = tr[1]; b = tr[0]; }
        return {
          enonce: "<p>On a construit un " + G("carre", "carré") + " sur chaque côté d'un " + TR + ".</p><p>Les carrés posés sur les côtés de l'angle droit ont pour aires " + fr(a * a) + " cm² et " + fr(b * b) + " cm².</p><p>Quelle est l'aire du carré posé sur l'" + HYP + " ?</p>",
          fig: F.tri({ a: a, b: b, th: U.rnd(0, 359), s: U.pick([1, -1]), carres: [t(a * a) + " cm²", t(b * b) + " cm²", "?"], W: 300, H: 260, alt: "Un triangle rectangle et un carré sur chaque côté ; deux aires sont données, celle du grand carré est inconnue" }),
          champs: [{ k: "num", pre: "Aire du grand carré =", post: "cm²", ans: tr[2] * tr[2],
            p: [{ v: Math.abs(a * a - b * b), m: "Le carré de l'hypoténuse est le plus grand des trois : on additionne les deux autres." },
                { v: tr[2], m: "Ça, c'est la longueur de l'hypoténuse. On demande l'aire de son carré." }] }],
          indice: "Le théorème de Pythagore en aires : les deux petits carrés, ensemble, ont la même aire que le grand.",
          correction: "<p>Le grand carré est sur l'hypoténuse. Son aire est la somme des aires des deux autres :</p><p>" + fr(a * a) + " + " + fr(b * b) + " = <b>" + fr(tr[2] * tr[2]) + " cm²</b>.</p>"
        };
      } },

    { id: "B5", c: 0, titre: "Le carré qui manque",
      gen: function () {
        var tr = U.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]]), k = U.rnd(0, 1), a = tr[k], b = tr[1 - k];
        return {
          enonce: "<p>Sur ce " + TR + ", le carré posé sur l'" + HYP + " a une aire de " + fr(tr[2] * tr[2]) + " cm².</p><p>Un des petits carrés a une aire de " + fr(a * a) + " cm². Quelle est l'aire de l'autre petit carré ?</p>",
          fig: F.tri({ a: a, b: b, th: U.rnd(0, 359), s: U.pick([1, -1]), carres: [t(a * a) + " cm²", "?", t(tr[2] * tr[2]) + " cm²"], W: 300, H: 260, alt: "Un triangle rectangle avec un carré sur chaque côté ; l'aire d'un petit carré est inconnue" }),
          champs: [{ k: "num", pre: "Aire du carré qui manque =", post: "cm²", ans: b * b,
            p: [{ v: tr[2] * tr[2] + a * a, m: "Le carré qui manque est un petit carré : il est plus petit que le grand. On soustrait." },
                { v: b, m: "Ça, c'est la longueur du côté. On demande l'aire du carré." }] }],
          indice: "Petit carré + petit carré = grand carré. Il te manque un petit : que fais-tu au grand ?",
          correction: "<p>Les deux petits carrés ensemble font le grand : " + fr(a * a) + " + ? = " + fr(tr[2] * tr[2]) + ".</p><p>Donc l'aire qui manque est " + fr(tr[2] * tr[2]) + " − " + fr(a * a) + " = <b>" + fr(b * b) + " cm²</b>.</p>"
        };
      } },

    { id: "B6", c: 0, titre: "Des racines carrées",
      gen: function () {
        var ks = U.melange([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]).slice(0, 3);
        return {
          enonce: "<p>Sans calculatrice, donne la " + RAC + " de chaque nombre.</p>",
          champs: ks.map(function (k) {
            return { k: "num", pre: "√" + fr(k * k) + " =", ans: k, p: [{ v: k * k / 2, m: "La racine carrée n'est pas la moitié : cherche le nombre qui, multiplié par lui-même, donne " + t(k * k) + "." }] };
          }),
          indice: "√" + fr(25) + " = 5, car 5 × 5 = 25. Cherche le nombre qui, multiplié par lui-même, donne le nombre sous la racine.",
          correction: "<p>" + ks.map(function (k) { return "√" + fr(k * k) + " = <b>" + fr(k) + "</b> car " + fr(k) + " × " + fr(k) + " = " + fr(k * k); }).join("<br>") + "</p>"
        };
      } },

    { id: "B7", c: 0, titre: "Peut-on utiliser Pythagore ?",
      enonce: "<p>Le " + PY + " ne marche que dans un " + TR + ".</p><p>Pour quel(s) triangle(s) peut-on l'utiliser ?</p>",
      fig: function () {
        var o = "";
        o += F.P([[14, 96], [14, 26], [92, 96]], "#eaf4ff") + F.D([14, 96], [14, 26], [92, 96]) + F.T(53, 118, "Triangle 1", { s: 14, c: "fx fx-d" });
        o += F.P([[128, 96], [212, 96], [166, 18]], "#fff6d6") + F.T(156, 84, "65°", { s: 13 }) + F.T(170, 118, "Triangle 2", { s: 14, c: "fx fx-d" });
        o += F.P([[244, 96], [326, 96], [290, 34]], "#fdeeea") + F.T(285, 118, "Triangle 3", { s: 14, c: "fx fx-d" });
        return F.svg(340, 130, "Trois triangles : le 1 a un angle droit codé, le 2 un angle de 65 degrés, le 3 aucune indication", o);
      },
      champs: [{ k: "choix", o: [
        { t: "Le triangle 1 seulement", ok: true },
        { t: "Les triangles 1 et 2", m: "Le triangle 2 a un angle de 65° : ce n'est pas un angle droit." },
        { t: "Les triangles 1 et 3", m: "Le triangle 3 a peut-être l'air rectangle, mais rien ne le dit. On ne mesure pas à l'œil." },
        { t: "Les trois", m: "Il faut être sûr qu'il y a un angle droit : un codage ou une phrase « rectangle en… »." }] }],
      indice: "Cherche le petit carré qui code un angle droit. Ce qui « a l'air droit » ne compte pas.",
      correction: "<p>Seul le <b>triangle 1</b> a un " + AD + " codé : c'est le seul " + TR + " sûr.</p><p>Le triangle 2 a un angle de 65°. Pour le triangle 3, rien ne dit qu'il est rectangle : on ne peut pas utiliser le théorème.</p>" },

    { id: "B8", c: 0, cahier: true, titre: "J'écris l'égalité de Pythagore",
      gen: function () {
        var T1 = triangle(), T2 = triangle(), T3 = triangle(), tr = U.pick(TRIP);
        while (T2.nom === T1.nom) T2 = triangle();
        return {
          champs: [T1, T2, T3].map(function (T, i) { return U.q("abc"[i] + ". " + T.nom + " :", T.RP + "² + " + T.RQ + "² = " + T.PQ + "²", [T.RP + "² + " + T.PQ + "² = " + T.RQ + "²", T.RQ + "² + " + T.PQ + "² = " + T.RP + "²"]); }),
          enonce: "<p>Pour chaque triangle, écris l'égalité du " + PY + " dans ton cahier.</p><ul><li><b>a.</b> Le triangle " + T1.nom + " de la figure.</li><li><b>b.</b> Le triangle " + T2.nom + " est rectangle en " + T2.R + ".</li><li><b>c.</b> Le triangle " + T3.nom + " est rectangle en " + T3.R + ".</li></ul>",
          fig: fig(T1, tr[0], tr[1]),
          indice: "Pour chacun : trouve l'angle droit, puis l'hypoténuse (le côté en face). L'hypoténuse est seule d'un côté du signe =.",
          correction: "<p><b>a.</b> " + T1.nom + " est rectangle en " + T1.R + ", l'hypoténuse est [" + T1.PQ + "] : <b>" + T1.RP + "² + " + T1.RQ + "² = " + T1.PQ + "²</b></p>" +
            "<p><b>b.</b> " + T2.nom + " est rectangle en " + T2.R + ", l'hypoténuse est [" + T2.PQ + "] : <b>" + T2.RP + "² + " + T2.RQ + "² = " + T2.PQ + "²</b></p>" +
            "<p><b>c.</b> " + T3.nom + " est rectangle en " + T3.R + ", l'hypoténuse est [" + T3.PQ + "] : <b>" + T3.RP + "² + " + T3.RQ + "² = " + T3.PQ + "²</b></p>" +
            '<p class="cor-note">Les deux côtés de l\'angle droit peuvent être écrits dans l\'autre ordre : c\'est juste aussi.</p>'
        };
      } },

    /* =================== CEINTURE JAUNE : une technique de calcul =================== */
    { id: "J1", c: 1, titre: "Calculer l'hypoténuse",
      gen: function () {
        var T = triangle(), tr = U.pick(TRIP.slice(0, 10)), u = unite();
        return {
          enonce: "<p>" + T.nom + " est un " + TR + " en " + T.R + " avec " + T.RP + " = " + fr(tr[0]) + " " + u + " et " + T.RQ + " = " + fr(tr[1]) + " " + u + ".</p><p>Calcule la longueur " + T.PQ + ".</p>",
          fig: fig(T, tr[0], tr[1], { RP: t(tr[0]) + " " + u, RQ: t(tr[1]) + " " + u, PQ: "?" }),
          champs: [{ k: "num", pre: T.PQ + " =", post: u, ans: tr[2], p: piegesHyp(tr[0], tr[1], tr[2]) }],
          indice: "[" + T.PQ + "] est l'hypoténuse : " + T.RP + "² + " + T.RQ + "² = " + T.PQ + "². Calcule, puis prends la racine carrée.",
          correction: redHyp(T, tr[0], tr[1], u)
        };
      } },

    { id: "J2", c: 1, titre: "Calculer un côté de l'angle droit",
      gen: function () {
        var T = triangle(), tr = U.pick(TRIP.slice(0, 10)), u = unite();
        return {
          enonce: "<p>" + T.nom + " est un " + TR + " en " + T.R + " avec " + T.RP + " = " + fr(tr[0]) + " " + u + " et " + T.PQ + " = " + fr(tr[2]) + " " + u + ".</p><p>Calcule la longueur " + T.RQ + ".</p>",
          fig: fig(T, tr[0], tr[1], { RP: t(tr[0]) + " " + u, RQ: "?", PQ: t(tr[2]) + " " + u }),
          champs: [{ k: "num", pre: T.RQ + " =", post: u, ans: tr[1], p: piegesCote(tr[0], tr[2]) }],
          indice: "Cette fois, l'hypoténuse [" + T.PQ + "] est connue. Écris l'égalité, puis isole " + T.RQ + "² : on soustrait.",
          correction: redCote(T, tr[0], tr[2], u)
        };
      } },

    { id: "J3", c: 1, titre: "Hypoténuse au dixième",
      gen: function () {
        var T = triangle(), a, b;
        do { a = U.rnd(3, 15); b = U.rnd(3, 15); } while (a === b || Number.isInteger(Math.sqrt(a * a + b * b)));
        var ex = racine(a * a + b * b);
        return {
          enonce: "<p>" + T.nom + " est un " + TR + " en " + T.R + ", avec " + T.RP + " = " + fr(a) + " cm et " + T.RQ + " = " + fr(b) + " cm.</p><p>Calcule " + T.PQ + ". Donne une " + VA + " au dixième.</p>",
          fig: fig(T, a, b, { RP: a + " cm", RQ: b + " cm", PQ: "?" }),
          champs: [{ k: "num", pre: T.PQ + " ≈", post: "cm", ans: U.r(ex, 1), tol: 0.001, arr: 1, exact: ex, p: piegesHyp(a, b) }],
          indice: "Calcule " + T.PQ + "², puis utilise la touche √ de la calculatrice. Garde un seul chiffre après la virgule, en arrondissant.",
          correction: redHyp(T, a, b, "cm")
        };
      } },

    { id: "J4", c: 1, titre: "Côté de l'angle droit au dixième",
      gen: function () {
        var T = triangle(), a, c;
        do { c = U.rnd(6, 20); a = U.rnd(2, c - 2); } while (Number.isInteger(Math.sqrt(c * c - a * a)));
        var ex = racine(c * c - a * a);
        return {
          enonce: "<p>" + T.nom + " est un " + TR + " en " + T.R + ", avec " + T.RP + " = " + fr(a) + " m et " + T.PQ + " = " + fr(c) + " m.</p><p>Calcule " + T.RQ + ". Donne une " + VA + " au dixième.</p>",
          fig: fig(T, a, ex, { RP: a + " m", RQ: "?", PQ: c + " m" }),
          champs: [{ k: "num", pre: T.RQ + " ≈", post: "m", ans: U.r(ex, 1), tol: 0.001, arr: 1, exact: ex, p: piegesCote(a, c) }],
          indice: "L'hypoténuse est connue : " + T.RQ + "² = " + T.PQ + "² − " + T.RP + "². Puis la touche √, et on arrondit au dixième.",
          correction: redCote(T, a, c, "m")
        };
      } },

    { id: "J5", c: 1, titre: "Encadrer une racine carrée",
      gen: function () {
        var n; do { n = U.rnd(5, 150); } while (Number.isInteger(Math.sqrt(n)));
        var k = Math.floor(Math.sqrt(n));
        return {
          enonce: "<p>Sans calculatrice, trouve les deux nombres entiers qui se suivent et qui encadrent √" + fr(n) + ".</p>",
          champs: [
            { k: "num", pre: "√" + fr(n) + " est plus grand que", ans: k, p: [{ v: Math.round(n / 2), m: "La racine carrée n'est pas la moitié. Cherche les carrés parfaits proches de " + n + "." }] },
            { k: "num", pre: "et plus petit que", ans: k + 1, p: [{ v: Math.round(n / 2), m: "La racine carrée n'est pas la moitié." }] }],
          indice: "Écris les carrés parfaits : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144… Entre lesquels se trouve " + n + " ?",
          correction: "<p>" + fr(k) + "² = " + fr(k * k) + " et " + fr(k + 1) + "² = " + fr((k + 1) * (k + 1)) + ".</p><p>Comme " + fr(k * k) + " &lt; " + fr(n) + " &lt; " + fr((k + 1) * (k + 1)) + ", on a <b>" + fr(k) + " &lt; √" + fr(n) + " &lt; " + fr(k + 1) + "</b>.</p><p class=\"cor-note\">À la calculatrice : √" + t(n) + " ≈ " + t(U.r(Math.sqrt(n), 2)) + ".</p>"
        };
      } },

    { id: "J6", c: 1, titre: "Avec des nombres décimaux",
      gen: function () {
        var T = triangle(), tr = U.pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [12, 16, 20], [8, 15, 17], [15, 20, 25], [21, 20, 29]]);
        var a = tr[0] / 10, b = tr[1] / 10, c = tr[2] / 10, hyp = Math.random() < 0.5;
        return hyp ? {
          enonce: "<p>" + T.nom + " est rectangle en " + T.R + " : " + T.RP + " = " + fr(a) + " m et " + T.RQ + " = " + fr(b) + " m.</p><p>Calcule " + T.PQ + ".</p>",
          fig: fig(T, a, b, { RP: t(a) + " m", RQ: t(b) + " m", PQ: "?" }),
          champs: [{ k: "num", pre: T.PQ + " =", post: "m", ans: c, p: piegesHyp(a, b, c) }],
          indice: "Attention aux carrés des décimaux : " + t(0.6) + "² = " + t(0.36) + " (et pas " + t(3.6) + ").",
          correction: redHyp(T, a, b, "m")
        } : {
          enonce: "<p>" + T.nom + " est rectangle en " + T.R + " : " + T.RP + " = " + fr(a) + " m et " + T.PQ + " = " + fr(c) + " m.</p><p>Calcule " + T.RQ + ".</p>",
          fig: fig(T, a, b, { RP: t(a) + " m", RQ: "?", PQ: t(c) + " m" }),
          champs: [{ k: "num", pre: T.RQ + " =", post: "m", ans: b, p: piegesCote(a, c) }],
          indice: "Attention aux carrés des décimaux : " + t(0.6) + "² = " + t(0.36) + " (et pas " + t(3.6) + ").",
          correction: redCote(T, a, c, "m")
        };
      } },

    { id: "J7", c: 1, cahier: true, titre: "Je rédige le calcul de l'hypoténuse",
      gen: function () {
        var T = triangle(), tr = U.pick(TRIP.slice(0, 10));
        return {
          champs: [U.n(T.PQ + " =", tr[2], "cm")],
          enonce: "<p>" + T.nom + " est un " + TR + " en " + T.R + ", avec " + T.RP + " = " + fr(tr[0]) + " cm et " + T.RQ + " = " + fr(tr[1]) + " cm.</p><p>Rédige le calcul de " + T.PQ + " comme en classe, ligne par ligne.</p>",
          fig: fig(T, tr[0], tr[1], { RP: tr[0] + " cm", RQ: tr[1] + " cm", PQ: "?" }),
          indice: "Cinq lignes : je nomme le triangle rectangle, j'écris l'égalité, je remplace, je calcule, je conclus avec l'unité.",
          correction: redHyp(T, tr[0], tr[1], "cm") + '<p class="cor-note">Vérifie chaque ligne de ta rédaction : le nom du triangle, l\'angle droit, l\'hypoténuse seule, l\'unité à la fin.</p>'
        };
      } },

    { id: "J8", c: 1, cahier: true, titre: "Je rédige le calcul d'un côté",
      gen: function () {
        var T = triangle(), tr = U.pick([[7, 24, 25], [5, 12, 13], [8, 15, 17], [20, 21, 29], [12, 16, 20], [9, 40, 41]]), d = U.pick([1, 10]);
        var a = tr[0] / d, c = tr[2] / d, u = d === 10 ? "m" : "cm";
        return {
          champs: [U.n(T.RQ + " =", tr[1] / d, u)],
          enonce: "<p>" + T.nom + " est un " + TR + " en " + T.R + ", avec " + T.PQ + " = " + fr(c) + " " + u + " et " + T.RP + " = " + fr(a) + " " + u + ".</p><p>Rédige le calcul de " + T.RQ + " comme en classe.</p>",
          fig: fig(T, a, tr[1] / d, { RP: t(a) + " " + u, RQ: "?", PQ: t(c) + " " + u }),
          indice: "L'égalité s'écrit toujours de la même façon, avec l'hypoténuse seule. C'est seulement au calcul que l'on soustrait.",
          correction: redCote(T, a, c, u)
        };
      } },

    /* =================== CEINTURE VERTE : plusieurs étapes =================== */
    { id: "V1", c: 2, titre: "La diagonale du rectangle",
      gen: function () {
        var L, l, ex;
        if (Math.random() < 0.5) { var tr = U.pick([[8, 6, 10], [12, 5, 13], [15, 8, 17], [12, 9, 15], [16, 12, 20], [24, 7, 25]]); L = tr[0]; l = tr[1]; }
        else { do { L = U.rnd(6, 16); l = U.rnd(3, L - 1); } while (Number.isInteger(Math.sqrt(L * L + l * l))); }
        ex = racine(L * L + l * l);
        var exact = Number.isInteger(ex), T = { nom: "ABC", R: "B", P: "A", Q: "C", RP: "AB", RQ: "BC", PQ: "AC" };
        return {
          enonce: "<p>ABCD est un " + G("rectangle", "rectangle") + " : AB = " + fr(L) + " cm et BC = " + fr(l) + " cm.</p><p>Calcule la longueur de sa " + DIAG + " [AC]" + (exact ? "" : ", au dixième") + ".</p>",
          fig: F.rect({ L: L, l: l, lab: { L: L + " cm", l: l + " cm", d: "?" }, alt: "Rectangle ABCD et sa diagonale AC" }),
          champs: [
            { k: "choix", q: "D'abord : quel triangle rectangle contient [AC] ?", o: [
              { t: "ABC, rectangle en B", ok: true },
              { t: "ABC, rectangle en A", m: "En A, l'angle du triangle ABC est coupé par la diagonale : il n'est pas droit." },
              { t: "ABC, rectangle en C", m: "En C, l'angle du triangle ABC est coupé par la diagonale : il n'est pas droit." }] },
            { k: "num", pre: "AC " + (exact ? "=" : "≈"), post: "cm", ans: exact ? ex : U.r(ex, 1), tol: 0.001, arr: exact ? null : 1, exact: ex, p: piegesHyp(L, l) }],
          indice: "Un rectangle a quatre angles droits. La diagonale coupe le rectangle en deux triangles rectangles : utilise ABC.",
          correction: "<p>Un rectangle a quatre angles droits, donc ABC est rectangle en B, et [AC] est son " + HYP + ".</p>" + redHyp(T, L, l, "cm")
        };
      } },

    { id: "V2", c: 2, titre: "Le périmètre",
      gen: function () {
        var T = triangle(), tr = U.pick(TRIP.slice(0, 8)), k = U.pick([1, 1, 2]), a = tr[0] * k, b = tr[1] * k, c = tr[2] * k;
        return {
          enonce: "<p>" + T.nom + " est rectangle en " + T.R + ", avec " + T.RP + " = " + fr(a) + " cm et " + T.RQ + " = " + fr(b) + " cm.</p><p>Calcule le " + PERI + " du triangle " + T.nom + ".</p>",
          fig: fig(T, a, b, { RP: a + " cm", RQ: b + " cm" }),
          champs: [{ k: "num", pre: "Périmètre =", post: "cm", ans: a + b + c, p: [
            { v: a + b, m: "Il manque le troisième côté : calcule d'abord " + T.PQ + " avec le théorème de Pythagore." },
            { v: a + b + a * a + b * b, m: "Tu as ajouté " + T.PQ + "² au lieu de " + T.PQ + ". Prends d'abord la racine carrée." },
            { v: c, m: "C'est la longueur " + T.PQ + ". Le périmètre, c'est la somme des trois côtés." }] }],
          indice: "Deux étapes : 1) calcule " + T.PQ + " avec Pythagore ; 2) additionne les trois côtés.",
          correction: "<p><b>Étape 1.</b> Je calcule " + T.PQ + ".</p>" + redHyp(T, a, b, "cm") + "<p><b>Étape 2.</b> Périmètre = " + fr(a) + " + " + fr(b) + " + " + fr(c) + " = <b>" + fr(a + b + c) + " cm</b>.</p>"
        };
      } },

    { id: "V3", c: 2, titre: "L'aire du triangle",
      gen: function () {
        var T = triangle(), tr = U.pick(TRIP.slice(0, 9)), a = tr[0], b = tr[1], c = tr[2];
        return {
          enonce: "<p>" + T.nom + " est rectangle en " + T.R + ", avec " + T.RP + " = " + fr(a) + " cm et " + T.PQ + " = " + fr(c) + " cm.</p><p>Calcule l'" + AIRE + " du triangle " + T.nom + ".</p>",
          fig: fig(T, a, b, { RP: a + " cm", PQ: c + " cm" }),
          champs: [{ k: "num", pre: "Aire =", post: "cm²", ans: a * b / 2, p: [
            { v: a * b, m: "Presque : l'aire d'un triangle rectangle, c'est le produit des côtés de l'angle droit, divisé par 2." },
            { v: a * c / 2, m: "Pour l'aire, il faut les deux côtés de l'angle droit, pas l'hypoténuse. Calcule d'abord " + T.RQ + "." },
            { v: a * c, m: "Pour l'aire, il faut les deux côtés de l'angle droit, pas l'hypoténuse. Calcule d'abord " + T.RQ + "." },
            { v: b, m: "C'est la longueur " + T.RQ + " : il reste à calculer l'aire." }] }],
          indice: "L'aire d'un triangle rectangle = (côté de l'angle droit × côté de l'angle droit) ÷ 2. Il te manque " + T.RQ + ".",
          correction: "<p><b>Étape 1.</b> Je calcule " + T.RQ + ".</p>" + redCote(T, a, c, "cm") + "<p><b>Étape 2.</b> Aire = (" + T.RP + " × " + T.RQ + ") ÷ 2 = (" + fr(a) + " × " + fr(b) + ") ÷ 2 = <b>" + fr(a * b / 2) + " cm²</b>.</p>"
        };
      } },

    { id: "V4", c: 2, titre: "La hauteur du triangle isocèle",
      gen: function () {
        var tr = U.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [12, 5, 13]]), m = tr[0], h = tr[1], c = tr[2];
        var k = 150 / Math.max(2 * m, h) * 0.9, W = 300, Hh = 230, x0 = W / 2, yb = Hh - 34;
        var A = [x0, yb - h * k], B = [x0 - m * k, yb], C = [x0 + m * k, yb], Hp = [x0, yb], o = "";
        o += F.P([A, B, C], "#f3f7fe") + F.L(A, Hp, "#c2571a", 2.5, 'stroke-dasharray="6 5"') + F.D(Hp, A, C, 11);
        function tic(P1, P2) { var M = [(P1[0] + P2[0]) / 2, (P1[1] + P2[1]) / 2], dx = P2[0] - P1[0], dy = P2[1] - P1[1], l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * 6, ny = dx / l * 6; return F.L([M[0] - nx, M[1] - ny], [M[0] + nx, M[1] + ny], INK, 2); }
        o += tic(A, B) + tic(A, C);
        o += F.T(A[0], A[1] - 14, "A", { s: 18, c: "fx fx-pt" }) + F.T(B[0] - 12, B[1] + 12, "B", { s: 18, c: "fx fx-pt" }) + F.T(C[0] + 12, C[1] + 12, "C", { s: 18, c: "fx fx-pt" }) + F.T(Hp[0], Hp[1] + 16, "H", { s: 18, c: "fx fx-pt" });
        o += F.T((A[0] + C[0]) / 2 + 12, (A[1] + C[1]) / 2 - 4, t(c) + " cm", { a: "start" }) + F.T(x0, yb + 32 - 4, "BC = " + t(2 * m) + " cm", { s: 14 }) + F.T(x0 - 8, (A[1] + yb) / 2, "?", { a: "end", s: 18 });
        var T = { nom: "AHC", R: "H", P: "C", Q: "A", RP: "HC", RQ: "AH", PQ: "AC" };
        return {
          enonce: "<p>ABC est un triangle " + G("isocele", "isocèle") + " en A : AB = AC = " + fr(c) + " cm et BC = " + fr(2 * m) + " cm.</p><p>H est le milieu de [BC], et (AH) est perpendiculaire à (BC).</p><p>Calcule la hauteur AH.</p>",
          fig: F.svg(W, Hh, "Triangle isocèle ABC de sommet A, avec la hauteur AH en pointillés", o),
          champs: [
            { k: "num", pre: "HC =", post: "cm", ans: m, p: [{ v: 2 * m, m: "H est le milieu de [BC] : HC est la moitié de BC." }] },
            { k: "num", pre: "AH =", post: "cm", ans: h, p: [
              { v: h * h, m: "C'est AH². Il reste à prendre la racine carrée." },
              { v: U.r(racine(c * c + m * m), 1), tol: 0.06, m: "AC est l'hypoténuse du triangle AHC : on soustrait." }] }],
          indice: "Le triangle AHC est rectangle en H. Son hypoténuse est [AC]. Et HC, c'est la moitié de la base.",
          correction: "<p><b>Étape 1.</b> H est le milieu de [BC], donc HC = " + fr(2 * m) + " ÷ 2 = " + fr(m) + " cm.</p><p><b>Étape 2.</b> (AH) est perpendiculaire à (BC), donc AHC est rectangle en H.</p>" + redCote(T, m, c, "cm")
        };
      } },

    { id: "V5", c: 2, titre: "Deux triangles collés",
      gen: function () {
        var v = U.pick([[6, 8, 10, 24, 26], [9, 12, 15, 20, 25], [3, 4, 5, 12, 13], [12, 16, 20, 21, 29], [8, 6, 10, 24, 26], [15, 20, 25, 60, 65]]);
        var ab = v[0], bc = v[1], ac = v[2], cd = v[3], ad = v[4];
        var Bp = [0, 0], Ap = [0, -ab], Cp = [bc, 0], u = [(Cp[0] - Ap[0]) / ac, (Cp[1] - Ap[1]) / ac], nv = [u[1], -u[0]];
        if (nv[0] < 0) nv = [-nv[0], -nv[1]];
        var Dp = [Cp[0] + nv[0] * cd, Cp[1] + nv[1] * cd];
        var f = F.cadrer([Ap, Bp, Cp, Dp], 300, 240, 30), A = f(Ap), B = f(Bp), C = f(Cp), D = f(Dp), o = "";
        o += F.P([A, B, C], "#eaf4ff") + F.P([A, C, D], "#fff6d6") + F.D(B, A, C) + F.D(C, A, D);
        o += F.T(A[0] - 14, A[1], "A", { s: 18, c: "fx fx-pt" }) + F.T(B[0] - 12, B[1] + 10, "B", { s: 18, c: "fx fx-pt" }) + F.T(C[0] + 4, C[1] + 16, "C", { s: 18, c: "fx fx-pt" }) + F.T(D[0] + 12, D[1], "D", { s: 18, c: "fx fx-pt" });
        o += F.T(A[0] - 8, (A[1] + B[1]) / 2, t(ab), { a: "end" }) + F.T((B[0] + C[0]) / 2, B[1] + 14, t(bc)) + F.T((C[0] + D[0]) / 2 + 10, (C[1] + D[1]) / 2 + 6, t(cd), { a: "start" });
        var T1 = { nom: "ABC", R: "B", P: "A", Q: "C", RP: "AB", RQ: "BC", PQ: "AC" }, T2 = { nom: "ACD", R: "C", P: "A", Q: "D", RP: "AC", RQ: "CD", PQ: "AD" };
        return {
          enonce: "<p>ABC est rectangle en B, ACD est rectangle en C. Les longueurs sont en cm.</p><p>Calcule AC, puis AD.</p>",
          fig: F.svg(300, 240, "Deux triangles rectangles collés le long de [AC] : ABC rectangle en B et ACD rectangle en C", o),
          champs: [
            { k: "num", pre: "AC =", post: "cm", ans: ac, p: piegesHyp(ab, bc, ac) },
            { k: "num", pre: "AD =", post: "cm", ans: ad, p: [{ v: ad * ad, m: "C'est AD². Il reste la racine carrée." }, { v: ac + cd, m: "Tu as additionné les longueurs : on additionne leurs carrés." }] }],
          indice: "[AC] est l'hypoténuse du premier triangle et un côté de l'angle droit du second. Calcule-la d'abord.",
          correction: "<p><b>Dans ABC</b> :</p>" + redHyp(T1, ab, bc, "cm") + "<p><b>Dans ACD</b> :</p>" + redHyp(T2, ac, cd, "cm")
        };
      } },

    { id: "V6", c: 2, titre: "La diagonale du carré",
      gen: function () {
        var a = U.rnd(3, 12), ex = racine(2 * a * a);
        var o = F.P([[70, 30], [230, 30], [230, 190], [70, 190]], "#f3f7fe") + F.L([70, 30], [230, 190], "#c2571a", 3, 'stroke-dasharray="7 5"') + F.D([230, 30], [70, 30], [230, 190]);
        o += F.T(58, 22, "A", { s: 18, c: "fx fx-pt" }) + F.T(242, 22, "B", { s: 18, c: "fx fx-pt" }) + F.T(242, 200, "C", { s: 18, c: "fx fx-pt" }) + F.T(58, 200, "D", { s: 18, c: "fx fx-pt" });
        o += F.T(150, 16, t(a) + " cm") + F.T(132, 122, "?", { s: 18 });
        return {
          enonce: "<p>ABCD est un " + G("carre", "carré") + " de côté " + fr(a) + " cm. On cherche la longueur de sa " + DIAG + " [AC].</p><p>Donne d'abord AC², puis une " + VA + " de AC au dixième.</p>",
          fig: F.svg(300, 210, "Carré ABCD et sa diagonale AC", o),
          champs: [
            { k: "num", pre: "AC² =", ans: 2 * a * a, p: [{ v: 2 * a, m: "Il faut les carrés : AB² + BC², et pas AB + BC." }, { v: a * a, m: "Il manque un des deux carrés : AB² + BC²." }] },
            { k: "num", pre: "AC ≈", post: "cm", ans: U.r(ex, 1), tol: 0.001, arr: 1, exact: ex, p: [{ v: 2 * a, m: "Tu as additionné les côtés : la diagonale est plus courte que AB + BC." }] }],
          indice: "Un carré a des angles droits : ABC est rectangle en B, avec AB = BC = " + t(a) + " cm.",
          correction: "<p>ABC est rectangle en B (angle du carré), et AB = BC = " + fr(a) + " cm.</p>" + redHyp({ nom: "ABC", R: "B", P: "A", Q: "C", RP: "AB", RQ: "BC", PQ: "AC" }, a, a, "cm")
        };
      } },

    { id: "V7", c: 2, cahier: true, titre: "Le losange",
      gen: function () {
        var tr = U.pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), a = tr[0], b = tr[1], c = tr[2];
        var k = 100 / Math.max(a, b), cx = 150, cy = 120, o = "";
        var A = [cx - b * k, cy], C = [cx + b * k, cy], B = [cx, cy - a * k], D = [cx, cy + a * k];
        o += F.P([A, B, C, D], "#f3f7fe") + F.L(A, C, "#9aa6b2", 2, 'stroke-dasharray="5 4"') + F.L(B, D, "#9aa6b2", 2, 'stroke-dasharray="5 4"') + F.D([cx, cy], C, B, 10);
        o += F.T(A[0] - 12, A[1], "A", { s: 18, c: "fx fx-pt" }) + F.T(B[0], B[1] - 13, "B", { s: 18, c: "fx fx-pt" }) + F.T(C[0] + 12, C[1], "C", { s: 18, c: "fx fx-pt" }) + F.T(D[0], D[1] + 13, "D", { s: 18, c: "fx fx-pt" }) + F.T(cx + 11, cy + 12, "O", { s: 16, c: "fx fx-pt" });
        return {
          champs: [U.n("AB =", c, "cm"), U.n("Périmètre =", 4 * c, "cm")],
          enonce: "<p>ABCD est un " + G("losange", "losange") + " de centre O. Ses diagonales mesurent AC = " + fr(2 * b) + " cm et BD = " + fr(2 * a) + " cm.</p><p>Calcule le " + PERI + " du losange. Rédige dans ton cahier.</p>",
          fig: F.svg(300, 240, "Losange ABCD de centre O avec ses deux diagonales", o),
          indice: "Les diagonales d'un losange se coupent en leur milieu, et à angle droit. Regarde le triangle AOB.",
          correction: "<p><b>Étape 1.</b> Les diagonales d'un losange se coupent en leur milieu et sont perpendiculaires. Donc AO = " + fr(2 * b) + " ÷ 2 = " + fr(b) + " cm, BO = " + fr(2 * a) + " ÷ 2 = " + fr(a) + " cm, et AOB est rectangle en O.</p>" +
            redHyp({ nom: "AOB", R: "O", P: "A", Q: "B", RP: "AO", RQ: "OB", PQ: "AB" }, b, a, "cm") +
            "<p><b>Étape 2.</b> Les quatre côtés d'un losange ont la même longueur. Périmètre = 4 × " + fr(c) + " = <b>" + fr(4 * c) + " cm</b>.</p>"
        };
      } },

    /* =================== CEINTURE BLEUE : un problème concret =================== */
    { id: "C1", c: 3, titre: "L'échelle du peintre",
      gen: function () {
        var v = U.pick([[2.5, 0.7, 2.4], [4.1, 0.9, 4], [3.4, 1.6, 3], [5, 1.4, 4.8], [2.6, 1, 2.4], [3.9, 1.5, 3.6]]), L = v[0], d = v[1], h = v[2];
        var o = '<rect x="20" y="182" width="270" height="14" fill="#ddefc9"/>' + F.L([20, 182], [290, 182], INK, 3);
        o += '<rect x="210" y="22" width="44" height="160" fill="#f0e2cf" stroke="' + INK + '" stroke-width="2.5"/>';
        for (var y = 34; y < 182; y += 16) o += F.L([210, y], [254, y], "#d7bfa1", 1.5);
        var top = [210, 40], pied = [120, 182];
        o += F.L(pied, top, INK, 9, 'stroke-linecap="round"') + F.L(pied, top, "#e0a458", 5, 'stroke-linecap="round"') + F.D([210, 182], [210, 40], [120, 182], 12);
        o += F.T(165, 196, t(d) + " m") + F.T(148, 100, t(L) + " m", { a: "end" }) + F.T(222, 112, "?", { a: "start", s: 20 });
        return {
          enonce: "<p>Un peintre appuie une échelle de " + fr(L) + " m contre un mur vertical. Le pied de l'échelle est à " + fr(d) + " m du mur.</p><p>À quelle hauteur l'échelle touche-t-elle le mur ?</p>",
          fig: F.svg(300, 205, "Une échelle appuyée contre un mur ; le pied est à " + t(d) + " m du mur", o),
          champs: [{ k: "num", pre: "Hauteur =", post: "m", ans: h, p: piegesCote(d, L) }],
          indice: "Le mur et le sol forment un angle droit. L'échelle est l'hypoténuse : elle est connue, donc on soustrait.",
          correction: "<p>Le mur est vertical et le sol horizontal : ils forment un angle droit. Je nomme M le pied du mur, H le haut de l'échelle et P son pied : MHP est rectangle en M, d'hypoténuse [HP].</p>" +
            redCote({ nom: "MHP", R: "M", P: "P", Q: "H", RP: "MP", RQ: "MH", PQ: "HP" }, d, L, "m") + "<p>L'échelle touche le mur à <b>" + fr(h) + " m</b> de hauteur.</p>"
        };
      } },

    { id: "C2", c: 3, titre: "Le téléphérique",
      gen: function () {
        var v = U.pick([[130, 50, 120], [170, 80, 150], [250, 70, 240], [290, 200, 210], [410, 90, 400], [340, 160, 300]]), c = v[0], h = v[1], d = v[2];
        var B = [34, 164], S = [254, 164], H = [254, 54], o = "";
        o += '<rect x="8" y="164" width="284" height="16" fill="#ddefc9"/>' + F.L([8, 164], [292, 164], INK, 3);
        o += F.L(H, S, "#1f56d6", 2.5, 'stroke-dasharray="6 5"') + F.D(S, B, H, 13) + F.L(B, H, INK, 4, 'stroke-linecap="round"');
        o += '<rect x="134" y="100" width="22" height="16" rx="3" fill="#e4553f" stroke="' + INK + '" stroke-width="2" transform="rotate(-27 145 108)"/>';
        o += '<rect x="20" y="148" width="28" height="16" fill="#fff6d6" stroke="' + INK + '" stroke-width="2"/><rect x="240" y="38" width="28" height="16" fill="#fff6d6" stroke="' + INK + '" stroke-width="2"/>';
        o += F.T(30, 132, "B", { s: 18, c: "fx fx-pt" }) + F.T(268, 28, "H", { s: 18, c: "fx fx-pt" }) + F.T(270, 176, "S", { s: 18, c: "fx fx-pt" });
        o += F.T(122, 80, "câble " + t(c) + " m", { a: "end" }) + F.T(264, 110, t(h) + " m", { a: "start" }) + F.T(144, 192, "?", { s: 20 });
        return {
          enonce: "<p>Le câble d'un téléphérique mesure " + fr(c) + " m. Il relie la station du bas B à la station du haut H, située " + fr(h) + " m plus haut.</p><p>Quelle distance horizontale BS sépare les deux stations ?</p>",
          fig: F.svg(300, 200, "Un téléphérique : le câble relie la station du bas B à la station du haut H. On cherche la distance horizontale BS", o),
          champs: [{ k: "num", pre: "BS =", post: "m", ans: d, p: piegesCote(h, c) }],
          indice: "BSH est rectangle en S. Le câble [BH] est l'hypoténuse.",
          correction: "<p>La verticale (HS) et l'horizontale (BS) sont perpendiculaires : BSH est rectangle en S, d'hypoténuse [BH].</p>" +
            redCote({ nom: "BSH", R: "S", P: "H", Q: "B", RP: "SH", RQ: "BS", PQ: "BH" }, h, c, "m") + "<p>Les stations sont à <b>" + fr(d) + " m</b> l'une de l'autre à l'horizontale.</p>"
        };
      } },

    { id: "C3", c: 3, titre: "La taille d'un écran",
      gen: function () {
        var v = U.pick([[112, 84, 140], [96, 72, 120], [80, 60, 100], [128, 96, 160]]), L = v[0], l = v[1], d = v[2], p = d / 2.54;
        return {
          enonce: "<p>La taille d'un écran se donne par la longueur de sa " + DIAG + ", en pouces. 1 pouce = 2,54 cm.</p><p>L'écran d'un téléviseur mesure " + fr(L) + " cm de long et " + fr(l) + " cm de haut.</p><p>Calcule sa diagonale en cm, puis en pouces (arrondie à l'unité).</p>",
          fig: F.rect({ L: L, l: l, n: ["A", "B", "C", "D"], lab: { L: L + " cm", l: l + " cm", d: "?" }, alt: "Écran rectangulaire ABCD et sa diagonale AC" }),
          champs: [
            { k: "num", pre: "Diagonale =", post: "cm", ans: d, p: piegesHyp(L, l, d) },
            { k: "num", pre: "Taille ≈", post: "pouces", ans: Math.round(p), tol: 0.001, arr: 0, exact: p, p: [{ v: Math.round(d * 2.54), tol: 1, m: "On divise par 2,54 : un pouce est plus long qu'un centimètre, il y a donc moins de pouces que de centimètres." }] }],
          indice: "L'écran est un rectangle : sa diagonale est l'hypoténuse d'un triangle rectangle. Ensuite, combien de fois 2,54 cm dans la diagonale ?",
          correction: "<p>ABC est rectangle en B (angle du rectangle).</p>" + redHyp({ nom: "ABC", R: "B", P: "A", Q: "C", RP: "AB", RQ: "BC", PQ: "AC" }, L, l, "cm") +
            "<p>En pouces : " + fr(d) + " ÷ 2,54 ≈ " + fr(U.r(p, 2)) + ". C'est un écran de <b>" + fr(Math.round(p)) + " pouces</b>.</p>"
        };
      } },

    { id: "C4", c: 3, titre: "Le raccourci",
      gen: function () {
        var v = U.pick([[70, 240, 250], [90, 120, 150], [120, 160, 200], [210, 280, 350], [45, 60, 75], [80, 150, 170]]), a = v[0], b = v[1], c = v[2];
        var o = '<polygon points="52,76 52,132 244,132" fill="#e3f3d3"/><path d="M52 66V132H254" fill="none" stroke="#9aa6b2" stroke-width="10"/>';
        o += F.D([52, 132], [52, 76], [244, 132], 12) + F.L([52, 76], [244, 132], "#b5680a", 3.5, 'stroke-dasharray="8 6"');
        o += '<circle cx="52" cy="76" r="5" fill="' + INK + '"/><circle cx="52" cy="132" r="5" fill="' + INK + '"/><circle cx="244" cy="132" r="5" fill="' + INK + '"/>';
        o += F.T(124, 116, "square", { c: "fx fx-d", s: 13 }) + F.T(38, 104, t(a) + " m", { a: "end" }) + F.T(148, 152, t(b) + " m");
        o += F.T(52, 58, "B", { s: 17, c: "fx fx-pt" }) + F.T(66, 58, "boulangerie", { a: "start", c: "fx fx-d", s: 13 });
        o += F.T(36, 148, "C", { s: 17, c: "fx fx-pt" }) + F.T(258, 128, "E", { a: "start", s: 17, c: "fx fx-pt" }) + F.T(252, 150, "école", { a: "start", c: "fx fx-d", s: 13 }) + F.T(150, 84, "sentier ?", { a: "start", s: 14 });
        return {
          enonce: "<p>Deux rues se coupent à angle droit au carrefour C. La boulangerie B est à " + fr(a) + " m de C, l'école E à " + fr(b) + " m de C.</p><p>Lina va de B à E. Elle peut suivre les rues, ou couper par le sentier [BE] à travers le square.</p><p>Quelle est la longueur du sentier ? Combien de mètres Lina économise-t-elle en le prenant ?</p>",
          fig: F.svg(300, 170, "Plan : deux rues à angle droit en C, la boulangerie B et l'école E, un sentier BE en diagonale", o),
          champs: [
            { k: "num", pre: "Sentier BE =", post: "m", ans: c, p: piegesHyp(a, b, c) },
            { k: "num", pre: "Économie =", post: "m", ans: a + b - c, p: [{ v: c, m: "C'est la longueur du sentier. Compare-la avec le chemin par les rues." }, { v: a + b, m: "C'est le chemin par les rues. Enlève la longueur du sentier." }] }],
          indice: "BCE est rectangle en C. Par les rues, Lina parcourt BC + CE.",
          correction: "<p>Les rues se coupent à angle droit : BCE est rectangle en C, d'hypoténuse [BE].</p>" + redHyp({ nom: "BCE", R: "C", P: "B", Q: "E", RP: "BC", RQ: "CE", PQ: "BE" }, a, b, "m") +
            "<p>Par les rues : " + fr(a) + " + " + fr(b) + " = " + fr(a + b) + " m. Économie : " + fr(a + b) + " − " + fr(c) + " = <b>" + fr(a + b - c) + " m</b>.</p>"
        };
      } },

    { id: "C5", c: 3, titre: "Retour au port",
      gen: function () {
        var v = U.pick([[9, 12, 15, 10, 90], [6, 8, 10, 12, 50], [12, 16, 20, 16, 75], [5, 12, 13, 26, 30], [8, 15, 17, 34, 30], [12, 9, 15, 20, 45]]), n = v[0], e = v[1], d = v[2], vit = v[3], min = v[4];
        var P = [50, 180], N = [50, 180 - n * 10], E = [50 + e * 14, 180 - n * 10], o = "";
        var k = Math.min(130 / n, 190 / e); N = [50, 180 - n * k]; E = [50 + e * k, 180 - n * k];
        o += '<rect x="0" y="0" width="300" height="210" fill="#e6f2fb"/>' + F.L(P, N, "#1f56d6", 3) + F.L(N, E, "#1f56d6", 3) + F.L(E, P, "#c2571a", 3, 'stroke-dasharray="7 5"') + F.D(N, P, E, 11);
        o += '<path d="M268 22v28M262 30l6-8 6 8" stroke="' + INK + '" stroke-width="2.5" fill="none"/>' + F.T(268, 60, "N", { s: 13 });
        o += '<circle cx="' + P[0] + '" cy="' + P[1] + '" r="6" fill="' + INK + '"/>' + F.T(P[0] - 10, P[1] + 14, "port", { a: "end", s: 13, c: "fx fx-d" });
        o += F.T(N[0] - 8, (P[1] + N[1]) / 2, t(n) + " km", { a: "end" }) + F.T((N[0] + E[0]) / 2, N[1] - 12, t(e) + " km") + F.T((P[0] + E[0]) / 2 + 14, (P[1] + E[1]) / 2 + 12, "?", { a: "start", s: 18 });
        o += '<path d="M' + (E[0] - 10) + " " + (E[1] + 2) + "h20l-4 6h-12z" + '" fill="' + INK + '"/><path d="M' + E[0] + " " + (E[1] + 1) + "v-16l9 13z" + '" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>';
        return {
          enonce: "<p>Un voilier quitte le port. Il navigue " + fr(n) + " km vers le nord, puis " + fr(e) + " km vers l'est.</p><p>Il rentre au port en ligne droite, à la vitesse de " + fr(vit) + " km/h.</p><p>Quelle distance doit-il parcourir pour rentrer ? Combien de minutes dure ce retour ?</p>",
          fig: F.svg(300, 210, "Trajet du voilier : vers le nord, puis vers l'est, puis retour en ligne droite au port", o),
          champs: [
            { k: "num", pre: "Distance =", post: "km", ans: d, p: piegesHyp(n, e, d) },
            { k: "num", pre: "Durée =", post: "min", ans: min, p: [{ v: d / vit, m: "C'est la durée en heures. Convertis en minutes : 1 h = 60 min." }, { v: vit / d * 60, m: "Durée = distance ÷ vitesse (et pas l'inverse)." }] }],
          indice: "Le nord et l'est forment un angle droit. Ensuite : durée = distance ÷ vitesse, en heures, puis en minutes.",
          correction: "<p>Nord et est sont perpendiculaires : le trajet forme un " + TR + ", et le retour est l'" + HYP + ".</p>" +
            redHyp({ nom: "PNV", R: "N", P: "P", Q: "V", RP: "PN", RQ: "NV", PQ: "PV" }, n, e, "km") +
            "<p>Durée = " + fr(d) + " ÷ " + fr(vit) + " = " + fr(U.r(d / vit, 4)) + " h = " + fr(U.r(d / vit, 4)) + " × 60 min = <b>" + fr(min) + " min</b>.</p>"
        };
      } },

    { id: "C6", c: 3, titre: "La rampe du camion",
      gen: function () {
        var v = U.pick([[0.9, 4.1, 4], [1.2, 3.7, 3.5], [1.1, 6.1, 6], [0.8, 1.7, 1.5], [1.4, 5, 4.8]]), h = v[0], r = v[1], d = v[2];
        var o = '<rect x="170" y="26" width="98" height="58" fill="#e8edf3" stroke="' + INK + '" stroke-width="2.5"/><rect x="170" y="84" width="98" height="26" fill="#9aa6b2" stroke="' + INK + '" stroke-width="2.5"/>';
        o += '<circle cx="202" cy="118" r="14" fill="' + INK + '"/><circle cx="202" cy="118" r="5" fill="#fff"/><circle cx="246" cy="118" r="14" fill="' + INK + '"/><circle cx="246" cy="118" r="5" fill="#fff"/>' + F.T(219, 56, "camion", { c: "fx fx-d", s: 14 });
        o += F.L([8, 132], [272, 132], INK, 3);
        o += F.L([30, 132], [170, 84], INK, 9, 'stroke-linecap="round"') + F.L([30, 132], [170, 84], "#c98b4b", 5, 'stroke-linecap="round"');
        o += F.L([170, 84], [170, 132], "#1f56d6", 2.5, 'stroke-dasharray="5 4"') + F.D([170, 132], [170, 84], [30, 132], 11);
        o += F.T(22, 148, "A", { s: 17, c: "fx fx-pt" }) + F.T(158, 72, "B", { a: "end", s: 17, c: "fx fx-pt" }) + F.T(172, 148, "H", { s: 17, c: "fx fx-pt" }) + F.T(98, 150, "AH = ?", { s: 15 });
        o += F.T(92, 94, "rampe " + t(r) + " m", { a: "end", s: 14 }) + F.T(160, 110, t(h) + " m", { a: "end", s: 14 });
        return {
          enonce: "<p>Pour charger un scooter, on pose une rampe [AB] de " + fr(r) + " m entre le sol et le plateau du camion. Le plateau est à " + fr(h) + " m du sol.</p><p>H est le point du sol juste sous B. À quelle distance AH du camion faut-il poser le bas de la rampe ?</p>",
          fig: F.svg(280, 160, "La rampe AB relie le sol au plateau du camion ; H est le point du sol sous B", o),
          champs: [{ k: "num", pre: "AH =", post: "m", ans: d, p: piegesCote(h, r) }],
          indice: "(BH) est verticale, le sol horizontal : ABH est rectangle en H. La rampe est l'hypoténuse.",
          correction: "<p>ABH est rectangle en H, d'hypoténuse [AB] (la rampe).</p>" + redCote({ nom: "ABH", R: "H", P: "B", Q: "A", RP: "BH", RQ: "AH", PQ: "AB" }, h, r, "m") + "<p>Il faut poser le bas de la rampe à <b>" + fr(d) + " m</b> du camion.</p>"
        };
      } },

    { id: "C7", c: 3, cahier: true, titre: "L'armoire passe-t-elle ?",
      gen: function () {
        var v = U.pick([[2.1, 0.6, 2.2], [2, 0.65, 2.1], [1.9, 0.6, 2], [2.2, 0.5, 2.3], [2.05, 0.6, 2.1]]), h = v[0], p = v[1], pl = v[2], dg = racine(h * h + p * p), passe = dg < pl;
        var o = F.L([20, 30], [280, 30], INK, 3) + F.T(150, 18, "plafond à " + t(pl) + " m du sol", { s: 13, c: "fx fx-d" }) + F.L([20, 190], [280, 190], INK, 3);
        o += '<rect x="150" y="54" width="44" height="136" fill="#e0a458" stroke="' + INK + '" stroke-width="2.5"/>' + F.L([150, 190], [194, 54], "#c2571a", 2.5, 'stroke-dasharray="6 5"');
        o += F.T(140, 122, t(h) + " m", { a: "end" }) + F.T(172, 204, t(p) + " m") + F.T(50, 172, "vue de côté", { s: 13, c: "fx fx-d", a: "start" });
        o += '<path d="M60 150q20 -40 70 -40" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 4"/><path d="M126 104l8 6-9 4" fill="none" stroke="' + INK + '" stroke-width="2"/>';
        return {
          champs: [U.n("Diagonale (au millième) ≈", U.r(dg, 3), "m", { tol: 0.0011 }), U.q("Peut-il la redresser ?", passe ? "Oui" : "Non", [passe ? "Non" : "Oui"], 1)],
          enonce: "<p>Paul a monté son armoire couchée sur le sol. Il veut maintenant la redresser.</p><p>L'armoire mesure " + fr(h) + " m de haut et " + fr(p) + " m de profondeur. Le plafond est à " + fr(pl) + " m du sol.</p><p>Peut-il la redresser sans toucher le plafond ? Justifie dans ton cahier.</p>",
          fig: F.svg(300, 212, "Une armoire vue de côté, avec sa diagonale, sous un plafond", o),
          indice: "En pivotant, l'armoire passe par une position où sa diagonale est verticale. Compare la diagonale avec la hauteur du plafond.",
          correction: "<p>Quand on redresse l'armoire, elle tourne autour d'un coin : à un moment, sa " + DIAG + " (vue de côté) est verticale. Il faut donc comparer la diagonale et la hauteur du plafond.</p>" +
            redHyp({ nom: "ABC", R: "B", P: "A", Q: "C", RP: "AB", RQ: "BC", PQ: "AC" }, h, p, "m", 3) +
            "<p>" + t(U.r(dg, 3)) + " m " + (passe ? "&lt;" : "&gt;") + " " + t(pl) + " m : <b>" + (passe ? "oui, Paul peut redresser son armoire (de justesse)." : "non, l'armoire touchera le plafond.") + "</b></p>"
        };
      } },

    { id: "C8", c: 3, cahier: true, titre: "Le toboggan",
      champs: [U.n("La glissière mesure", 3, "m")],
          enonce: "<p>L'échelle d'un toboggan est verticale et mesure 2,4 m. Le bas de la glissière est à 1,8 m du pied de l'échelle.</p><p>Calcule la longueur de la glissière. Rédige dans ton cahier, avec une phrase-réponse.</p>",
      fig: function () {
        var P = [70, 168], H = [70, 48], B = [160, 168], o = "";
        o += '<rect x="10" y="168" width="280" height="14" fill="#ddefc9"/>' + F.L([10, 168], [290, 168], INK, 3);
        o += F.L([62, 56], [62, 168], "#7a5210", 4) + F.L([78, 56], [78, 168], "#7a5210", 4);
        [72, 90, 108, 126, 144].forEach(function (y) { o += F.L([62, y], [78, y], "#7a5210", 3); });
        o += '<rect x="56" y="40" width="34" height="8" rx="2" fill="#b5680a" stroke="' + INK + '" stroke-width="2"/>';
        o += F.L([88, 46], [160, 166], INK, 11, 'stroke-linecap="round"') + F.L([88, 46], [160, 166], "#e4553f", 6, 'stroke-linecap="round"') + F.D(P, H, B, 12);
        o += F.T(50, 108, "2,4 m", { a: "end" }) + F.T(115, 192, "1,8 m") + F.T(142, 98, "?", { a: "start", s: 20 });
        o += F.T(44, 34, "H", { s: 18, c: "fx fx-pt" }) + F.T(54, 180, "P", { s: 18, c: "fx fx-pt" }) + F.T(176, 178, "B", { s: 18, c: "fx fx-pt" });
        return F.svg(300, 200, "Un toboggan : échelle verticale de 2,4 m, bas de la glissière à 1,8 m du pied de l'échelle", o);
      },
      indice: "L'échelle est verticale, le sol horizontal : le triangle HPB est rectangle en P. La glissière est l'hypoténuse.",
      correction: "<p>L'échelle [HP] est verticale et le sol horizontal : HPB est rectangle en P, d'hypoténuse [HB].</p>" +
        U.redac(["On a HPB un triangle rectangle en P.", "D'après le théorème de Pythagore, on a : HP² + PB² = HB²", "2,4² + 1,8² = HB²", "HB² = 5,76 + 3,24 = 9", "donc HB = √9 = <b>3 m</b>."]) +
        "<p>La glissière mesure <b>3 m</b>.</p>" },

    /* =================== CEINTURE NOIRE : un défi de raisonnement =================== */
    { id: "N1", c: 4, titre: "La spirale",
      gen: function () {
        var n = U.pick([3, 8, 15, 24]), rep = Math.sqrt(n + 1);
        var o = "", O = [150, 120], s = 34, ang = 0, r = 1, prev = [O[0] + s, O[1]];
        o += F.L(O, prev, INK, 2);
        for (var i = 1; i <= 7; i++) {
          var dir = [Math.cos(ang + Math.PI / 2), -Math.sin(ang + Math.PI / 2)];
          var nxt = [prev[0] + dir[0] * s, prev[1] + dir[1] * s];
          o += F.P([O, prev, nxt], i % 2 ? "#eaf4ff" : "#fff6d6", INK, 1.8) + F.D(prev, O, nxt, 7);
          var m = [(prev[0] + nxt[0]) / 2, (prev[1] + nxt[1]) / 2], ex = [m[0] - O[0], m[1] - O[1]], le = Math.sqrt(ex[0] * ex[0] + ex[1] * ex[1]);
          o += F.T(m[0] + ex[0] / le * 9, m[1] + ex[1] / le * 9, "1", { s: 12 });
          r = Math.sqrt(i + 1); ang = Math.atan2(-(nxt[1] - O[1]), nxt[0] - O[0]); prev = nxt;
        }
        o += F.T(150 + s / 2, 120 + 11, "1", { s: 12 });
        return {
          enonce: "<p>On construit des triangles rectangles les uns après les autres. Chacun a un côté de l'angle droit de longueur 1. L'autre côté de l'angle droit est l'hypoténuse du triangle précédent.</p><p>Le 1<sup>er</sup> triangle a deux côtés de 1 cm.</p><p>Combien mesure l'hypoténuse du " + n + "<sup>e</sup> triangle ?</p>",
          fig: F.svg(300, 250, "Une spirale de triangles rectangles : chacun a un côté de longueur 1", o),
          champs: [{ k: "num", pre: "Hypoténuse du " + n + "<sup>e</sup> =", post: "cm", ans: rep, p: [{ v: U.r(Math.sqrt(n), 2), tol: 0.02, m: "Regarde bien le décalage : le 1er triangle a déjà une hypoténuse de √2." }, { v: n, m: "Calcule les premières hypoténuses une par une : tu vas voir apparaître une régularité." }, { v: n + 1, m: "C'est le carré de l'hypoténuse. Il reste la racine carrée." }] }],
          indice: "Calcule les trois premières : hypoténuse 1 = √(1² + 1²) = √2, hypoténuse 2 = √(√2² + 1²) = √3… Que remarques-tu ?",
          correction: "<p>Triangle 1 : 1² + 1² = 2, hypoténuse √2.<br>Triangle 2 : (√2)² + 1² = 2 + 1 = 3, hypoténuse √3.<br>Triangle 3 : (√3)² + 1² = 4, hypoténuse √4 = 2.</p><p>À chaque triangle, le carré de l'hypoténuse augmente de 1. Le " + n + "<sup>e</sup> triangle a une hypoténuse de √" + (n + 1) + " = <b>" + rep + " cm</b>.</p>"
        };
      } },

    { id: "N2", c: 4, titre: "L'échelle qui glisse",
      gen: function () {
        var v = U.pick([[2.5, 0.7, 2.4, 1.5, 2], [5, 1.4, 4.8, 3, 4], [6.5, 1.6, 6.3, 3.9, 5.2], [8.5, 1.3, 8.4, 4, 7.5], [6.5, 2.5, 6, 3.3, 5.6]]);
        var L = v[0], d1 = v[1], h1 = v[2], d2 = v[3], h2 = v[4], desc = U.r(h1 - h2, 2), rec = U.r(d2 - d1, 2);
        var o = '<rect x="10" y="186" width="280" height="12" fill="#ddefc9"/>' + F.L([10, 186], [290, 186], INK, 3) + '<rect x="250" y="14" width="30" height="172" fill="#f0e2cf" stroke="' + INK + '" stroke-width="2.5"/>';
        var k = 165 / L, X = 250;
        o += F.L([X - d1 * k, 186], [X, 186 - h1 * k], "#9aa6b2", 6, 'stroke-linecap="round" opacity=".7"') + F.L([X - d2 * k, 186], [X, 186 - h2 * k], "#e0a458", 7, 'stroke-linecap="round"');
        o += F.T(X - d1 * k, 200, "avant", { s: 12, c: "fx fx-d" }) + F.T(X - d2 * k, 200, "après", { s: 12, c: "fx fx-d" });
        o += '<path d="M' + (X - d1 * k - 8) + ' 176h-' + ((d2 - d1) * k - 16) + '" stroke="#c2571a" stroke-width="2.5" marker-end="url(#fl)"/><defs><marker id="fl" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0l8 4-8 4z" fill="#c2571a"/></marker></defs>';
        return {
          enonce: "<p>Une échelle de " + fr(L) + " m est appuyée contre un mur vertical. Son pied est à " + fr(d1) + " m du mur.</p><p>Le pied glisse : il se retrouve à " + fr(d2) + " m du mur. Le pied a reculé de " + fr(rec) + " m.</p><p>De combien le haut de l'échelle est-il descendu le long du mur ?</p>",
          fig: F.svg(300, 210, "Une échelle contre un mur, avant et après la glissade du pied", o),
          champs: [{ k: "num", pre: "Le haut est descendu de", post: "m", ans: desc, tol: 0.001, p: [{ v: rec, m: "C'est le recul du pied. Le haut ne descend pas forcément d'autant : calcule les deux hauteurs." }, { v: h1, m: "C'est la hauteur avant la glissade. Calcule aussi la hauteur après." }, { v: h2, m: "C'est la hauteur après la glissade. Compare avec la hauteur avant." }] }],
          indice: "Deux triangles rectangles, avec la même hypoténuse (l'échelle). Calcule la hauteur avant, la hauteur après, puis la différence.",
          correction: "<p><b>Avant</b> : hauteur² = " + fr(L) + "² − " + fr(d1) + "² = " + fr(sq(L)) + " − " + fr(sq(d1)) + " = " + fr(U.r(sq(h1), 4)) + ", donc la hauteur est √" + fr(U.r(sq(h1), 4)) + " = " + fr(h1) + " m.</p>" +
            "<p><b>Après</b> : hauteur² = " + fr(L) + "² − " + fr(d2) + "² = " + fr(sq(L)) + " − " + fr(sq(d2)) + " = " + fr(U.r(sq(h2), 4)) + ", donc la hauteur est √" + fr(U.r(sq(h2), 4)) + " = " + fr(h2) + " m.</p>" +
            "<p>Le haut est descendu de " + fr(h1) + " − " + fr(h2) + " = <b>" + fr(desc) + " m</b>, alors que le pied a reculé de " + fr(rec) + " m : ce n'est pas la même chose !</p>"
        };
      } },

    { id: "N3", c: 4, titre: "Le crayon dans la boîte",
      gen: function () {
        var v = U.pick([[8, 6, 10, 15], [12, 4, 3, 12.5], [12, 9, 8, 17.5], [6, 4, 12, 13], [10, 10, 5, 14]]), L = v[0], l = v[1], h = v[2], cr = v[3];
        var d2 = L * L + l * l + h * h, D = Math.sqrt(d2), exact = Number.isInteger(D), oui = cr <= D;
        var sx = 150 / Math.max(L, l, h), a = L * sx, p = l * sx * 0.5, H = h * sx * 0.9, x0 = 40, y0 = 196, o = "";
        var A = [x0, y0], B = [x0 + a, y0], C = [x0 + a + p, y0 - p * 0.7], Dd = [x0 + p, y0 - p * 0.7];
        var up = function (P) { return [P[0], P[1] - H]; };
        if (y0 - p * 0.7 - H < 14) { var s = (y0 - 14) / (p * 0.7 + H); H *= s; }
        o += F.P([A, B, up(B), up(A)], "#eaf4ff", INK, 2) + F.P([B, C, up(C), up(B)], "#dce8fb", INK, 2) + F.P([up(A), up(B), up(C), up(Dd)], "#f3f7fe", INK, 2);
        o += F.L(A, Dd, INK, 1.5, 'stroke-dasharray="4 4"') + F.L(Dd, C, INK, 1.5, 'stroke-dasharray="4 4"') + F.L(Dd, up(Dd), INK, 1.5, 'stroke-dasharray="4 4"');
        o += F.L(A, C, "#1f56d6", 2.2, 'stroke-dasharray="6 4"') + F.L(A, up(C), "#c2571a", 3);
        o += F.T((A[0] + B[0]) / 2, y0 + 13, t(L) + " cm", { s: 13 }) + F.T((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2 + 6, t(l) + " cm", { s: 13, a: "start" }) + F.T(B[0] + p + 8, up(C)[1] + H / 2, t(h) + " cm", { s: 13, a: "start" });
        return {
          enonce: "<p>Une boîte a la forme d'un " + G("pave-droit", "pavé droit") + " de " + fr(L) + " cm sur " + fr(l) + " cm, et " + fr(h) + " cm de haut.</p><p>Le plus long objet qui tient dedans va d'un coin du fond au coin opposé du couvercle (en rouge).</p><p>Calcule cette longueur. Un crayon de " + fr(cr) + " cm tient-il dans la boîte, couvercle fermé ?</p>",
          fig: F.svg(300, 215, "Un pavé droit avec la diagonale du fond en bleu et la grande diagonale en rouge", o),
          champs: [
            { k: "num", pre: "Longueur " + (exact ? "=" : "≈"), post: "cm", ans: exact ? D : U.r(D, 1), tol: 0.001, arr: exact ? null : 1, exact: D, p: [{ v: U.r(Math.sqrt(L * L + l * l), 1), tol: 0.06, m: "C'est la diagonale du fond (en bleu). Il reste une étape pour monter jusqu'au couvercle." }, { v: d2, m: "C'est le carré de la longueur : prends la racine carrée." }] },
            { k: "choix", q: "Le crayon de " + t(cr) + " cm tient-il ?", o: [{ t: "Oui", ok: oui, m: oui ? "" : "Compare la longueur du crayon avec ta réponse." }, { t: "Non", ok: !oui, m: !oui ? "" : "Compare la longueur du crayon avec ta réponse." }] }],
          indice: "Deux étapes : d'abord la diagonale du fond (triangle rectangle au sol), puis un triangle rectangle « debout » formé avec la hauteur.",
          correction: "<p><b>Étape 1.</b> Diagonale du fond (en bleu) : son carré vaut " + fr(L) + "² + " + fr(l) + "² = " + fr(L * L + l * l) + ".</p>" +
            "<p><b>Étape 2.</b> La diagonale du fond et l'arête verticale forment un angle droit. Le carré de la grande diagonale vaut donc " + fr(L * L + l * l) + " + " + fr(h) + "² = " + fr(d2) + ".</p>" +
            "<p>Longueur = √" + fr(d2) + (exact ? " = <b>" + fr(D) + " cm</b>." : " ≈ <b>" + fr(U.r(D, 1)) + " cm</b>.") + "</p><p>" + t(cr) + " cm " + (oui ? "≤" : "&gt;") + " " + t(exact ? D : U.r(D, 1)) + " cm : <b>" + (oui ? "oui, le crayon tient." : "non, le crayon ne tient pas.") + "</b></p>" +
            '<p class="cor-note">Astuce de pro : pas besoin de calculer la racine carrée au milieu, on garde le carré (' + t(L * L + l * l) + ") pour l'étape 2.</p>"
        };
      } },

    { id: "N4", c: 4, titre: "Sur le quadrillage",
      gen: function () {
        var tr = U.pick([[3, 4, 5], [6, 8, 10], [8, 6, 10], [4, 3, 5], [5, 12, 13], [12, 5, 13]]), dx = tr[0], dy = tr[1];
        var xa = U.rnd(0, 13 - dx), ya = U.rnd(0, 13 - dy), xb = xa + dx, yb = ya + dy;
        if (Math.random() < 0.5) { var tmp = ya; ya = yb; yb = tmp; }
        var g = 17, ox = 30, oy = 236, o = "";
        for (var i = 0; i <= 13; i++) { o += F.L([ox + i * g, oy], [ox + i * g, oy - 13 * g], "#dbe5f6", 1) + F.L([ox, oy - i * g], [ox + 13 * g, oy - i * g], "#dbe5f6", 1); }
        o += F.L([ox, oy], [ox + 13 * g + 6, oy], INK, 2) + F.L([ox, oy], [ox, oy - 13 * g - 6], INK, 2) + F.T(ox - 8, oy + 10, "0", { s: 12 }) + F.T(ox + g, oy + 12, "1", { s: 12 }) + F.T(ox - 10, oy - g, "1", { s: 12 });
        var P = function (x, y) { return [ox + x * g, oy - y * g]; }, A = P(xa, ya), B = P(xb, yb);
        o += F.L(A, B, "#c2571a", 3) + '<circle cx="' + A[0] + '" cy="' + A[1] + '" r="5" fill="' + INK + '"/><circle cx="' + B[0] + '" cy="' + B[1] + '" r="5" fill="' + INK + '"/>';
        o += F.T(A[0] - 10, A[1] - 10, "A", { s: 16, c: "fx fx-pt" }) + F.T(B[0] + 10, B[1] - 10, "B", { s: 16, c: "fx fx-pt" });
        return {
          enonce: "<p>Dans ce repère, l'unité est le centimètre.</p><p>On place A(" + xa + " ; " + ya + ") et B(" + xb + " ; " + yb + ").</p><p>Calcule la longueur AB.</p>",
          fig: F.svg(270, 250, "Repère quadrillé avec les points A et B reliés", o),
          champs: [{ k: "num", pre: "AB =", post: "cm", ans: tr[2], p: [{ v: dx + dy, m: "Tu as additionné les écarts : il faut additionner leurs carrés." }, { v: dx * dx + dy * dy, m: "C'est AB². Il reste la racine carrée." }] }],
          indice: "Dessine un triangle rectangle : un côté horizontal et un côté vertical, avec [AB] comme hypoténuse. Compte les carreaux.",
          correction: "<p>Je place C(" + xb + " ; " + ya + ") : le triangle ACB est rectangle en C, avec AC = " + dx + " cm (horizontal) et CB = " + dy + " cm (vertical).</p>" +
            redHyp({ nom: "ACB", R: "C", P: "A", Q: "B", RP: "AC", RQ: "CB", PQ: "AB" }, dx, dy, "cm")
        };
      } },

    { id: "N5", c: 4, titre: "Le carré penché",
      gen: function () {
        var v = U.pick([[3, 4], [2, 5], [1, 4], [2, 3], [3, 5], [1, 6]]), a = v[0], b = v[1], c = a + b, k = 170 / c, x0 = 60, y0 = 20, o = "";
        var A = [x0, y0], B = [x0 + c * k, y0], C = [x0 + c * k, y0 + c * k], D = [x0, y0 + c * k];
        var E = [x0 + a * k, y0], Fp = [x0 + c * k, y0 + a * k], Gp = [x0 + b * k, y0 + c * k], H = [x0, y0 + b * k];
        o += F.P([A, B, C, D], "#fff") + F.P([E, Fp, Gp, H], "#fff6d6", "#c2571a", 2.8);
        o += F.T(E[0], E[1] - 12, "E", { s: 15, c: "fx fx-pt" }) + F.T(Fp[0] + 12, Fp[1], "F", { s: 15, c: "fx fx-pt" }) + F.T(Gp[0], Gp[1] + 13, "G", { s: 15, c: "fx fx-pt" }) + F.T(H[0] - 12, H[1], "H", { s: 15, c: "fx fx-pt" });
        o += F.T((A[0] + E[0]) / 2, y0 - 10, t(a), { s: 13 }) + F.T((E[0] + B[0]) / 2, y0 - 10, t(b), { s: 13 }) + F.T(B[0] + 12, (B[1] + Fp[1]) / 2, t(a), { s: 13, a: "start" }) + F.T(B[0] + 12, (Fp[1] + C[1]) / 2, t(b), { s: 13, a: "start" });
        o += F.D(A, B, D, 10) + F.D(B, C, A, 10);
        return {
          enonce: "<p>Dans un grand carré de côté " + fr(c) + " cm, on place sur chaque côté un point à " + fr(a) + " cm d'un coin, comme sur la figure. On obtient le carré penché EFGH.</p><p>Sans calculatrice, trouve l'aire du carré EFGH.</p>",
          fig: F.svg(300, 230, "Un grand carré avec un carré penché EFGH à l'intérieur", o),
          champs: [{ k: "num", pre: "Aire de EFGH =", post: "cm²", ans: a * a + b * b, p: [{ v: c * c, m: "C'est l'aire du grand carré. Le carré penché est plus petit." }, { v: U.r(Math.sqrt(a * a + b * b), 2), tol: 0.02, m: "C'est la longueur du côté EF. On demande l'aire du carré." }, { v: 2 * a * b, m: "C'est l'aire des quatre coins. Il faut l'aire du carré du milieu." }] }],
          indice: "Le côté [EF] est l'hypoténuse d'un petit triangle rectangle dans un coin. Et l'aire d'un carré, c'est son côté au carré : EF² !",
          correction: "<p>Le triangle EBF est rectangle en B (coin du grand carré), avec EB = " + fr(b) + " cm et BF = " + fr(a) + " cm.</p><p>D'après le " + PY + " : EF² = " + fr(b) + "² + " + fr(a) + "² = " + fr(b * b) + " + " + fr(a * a) + " = " + fr(a * a + b * b) + ".</p><p>L'aire du carré EFGH est EF × EF = EF² = <b>" + fr(a * a + b * b) + " cm²</b>. Pas besoin de racine carrée !</p>" +
            '<p class="cor-note">Autre méthode : aire du grand carré moins les 4 triangles des coins : ' + t(c * c) + " − 4 × " + t(a * b / 2) + " = " + t(a * a + b * b) + " cm².</p>"
        };
      } },

    { id: "N6", c: 4, titre: "L'aire sans le côté",
      gen: function () {
        var d = U.pick([4, 6, 8, 10, 12, 14]);
        var o = F.P([[150, 20], [250, 120], [150, 220], [50, 120]], "#f3f7fe") + F.L([150, 20], [150, 220], "#c2571a", 3, 'stroke-dasharray="7 5"') + F.D([250, 120], [150, 20], [150, 220], 11);
        o += F.T(162, 120, t(d) + " cm", { a: "start", f: "#c2571a" }) + F.T(150, 8, "A", { s: 16, c: "fx fx-pt" }) + F.T(262, 120, "B", { s: 16, c: "fx fx-pt" }) + F.T(150, 234, "C", { s: 16, c: "fx fx-pt" }) + F.T(38, 120, "D", { s: 16, c: "fx fx-pt" });
        return {
          enonce: "<p>ABCD est un carré. On ne connaît pas son côté, seulement sa " + DIAG + " : AC = " + fr(d) + " cm.</p><p>Trouve l'aire exacte du carré, sans calculer son côté.</p>",
          fig: F.svg(300, 245, "Un carré ABCD posé sur la pointe, avec sa diagonale AC", o),
          champs: [{ k: "num", pre: "Aire =", post: "cm²", ans: d * d / 2, p: [{ v: d * d, m: "C'est AC². Or AC² = AB² + BC² : l'aire du carré n'est que la moitié." }, { v: d * d / 4, m: "Trop petit : écris l'égalité de Pythagore dans le triangle ABC." }] }],
          indice: "ABC est rectangle en B et AB = BC. Écris l'égalité de Pythagore : AB² + AB² = AC². Et l'aire du carré, c'est AB².",
          correction: "<p>ABC est rectangle en B (angle du carré) et AB = BC.</p><p>D'après le " + PY + " : AB² + BC² = AC², donc AB² + AB² = " + fr(d) + "², soit 2 × AB² = " + fr(d * d) + ".</p><p>Donc AB² = " + fr(d * d) + " ÷ 2 = " + fr(d * d / 2) + ". Or l'aire du carré est AB × AB = AB² = <b>" + fr(d * d / 2) + " cm²</b>.</p>"
        };
      } },

    { id: "N7", c: 4, cahier: true, titre: "La grande diagonale du cube",
      gen: function () {
        var a = U.pick([2, 3, 4, 5, 6]), f2 = 2 * a * a, d2 = 3 * a * a, o = "";
        var A = [50, 200], B = [190, 200], C = [250, 150], D = [110, 150], up = function (P) { return [P[0], P[1] - 140]; };
        o += F.P([A, B, up(B), up(A)], "#eaf4ff", INK, 2) + F.P([B, C, up(C), up(B)], "#dce8fb", INK, 2) + F.P([up(A), up(B), up(C), up(D)], "#f3f7fe", INK, 2);
        o += F.L(A, D, INK, 1.5, 'stroke-dasharray="4 4"') + F.L(D, C, INK, 1.5, 'stroke-dasharray="4 4"') + F.L(D, up(D), INK, 1.5, 'stroke-dasharray="4 4"');
        o += F.L(A, C, "#1f56d6", 2.2, 'stroke-dasharray="6 4"') + F.L(A, up(C), "#c2571a", 3);
        o += F.T(A[0] - 10, A[1] + 10, "A", { s: 16, c: "fx fx-pt" }) + F.T(C[0] + 12, C[1] + 6, "C", { s: 16, c: "fx fx-pt" }) + F.T(up(C)[0] + 12, up(C)[1] - 6, "G", { s: 16, c: "fx fx-pt" }) + F.T(120, 214, t(a) + " cm", { s: 13 });
        return {
          champs: [U.n("AG (au dixième) ≈", U.r(racine(3 * a * a), 1), "cm", { arr: 1, exact: racine(3 * a * a), tol: 0.001 })],
          enonce: "<p>Un cube a des arêtes de " + fr(a) + " cm. Sa grande diagonale [AG] traverse le cube d'un coin au coin opposé (en rouge).</p><p>Calcule AG au dixième. Rédige les deux étapes dans ton cahier.</p>",
          fig: F.svg(300, 225, "Un cube avec la diagonale AC de la face du bas en bleu et la grande diagonale AG en rouge", o),
          indice: "Étape 1 : la diagonale [AC] de la face du bas. Étape 2 : le triangle ACG, rectangle en C, car l'arête [CG] est verticale.",
          correction: "<p><b>Étape 1.</b> La face du bas est un carré : le triangle ABC est rectangle en B.</p>" +
            U.redac(["On a ABC un triangle rectangle en B.", "D'après le théorème de Pythagore, on a : AB² + BC² = AC²", fr(a) + "² + " + fr(a) + "² = AC²", "AC² = " + fr(a * a) + " + " + fr(a * a) + " = " + fr(f2)]) +
            "<p><b>Étape 2.</b> L'arête [CG] est perpendiculaire à la face du bas, donc ACG est rectangle en C.</p>" +
            U.redac(["On a ACG un triangle rectangle en C.", "D'après le théorème de Pythagore, on a : AC² + CG² = AG²", fr(f2) + " + " + fr(a) + "² = AG²", "AG² = " + fr(f2) + " + " + fr(a * a) + " = " + fr(d2), "donc AG = √" + fr(d2) + " ≈ <b>" + fr(U.r(Math.sqrt(d2), 1)) + " cm</b>."]) +
            '<p class="cor-note">On garde AC² = ' + t(f2) + " sans calculer AC : c'est plus simple et plus précis.</p>"
        };
      } }
  ];

  EXO.chapitre("4e-ch4", { exos: exos });
})();
