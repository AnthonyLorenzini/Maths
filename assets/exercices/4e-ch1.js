/* =========================================================
   4e · Chapitre 1 · Les pourcentages — exercices de la page « Exercices »
   (moteur et mode d'emploi : assets/exercices.js)
   Ceintures : 0 blanche · 1 jaune · 2 verte · 3 bleue · 4 noire
   Repris des séances (meilleurs exercices) : les réductions successives de la console (S2),
   les abonnés de Nina (S2), le festival sur plusieurs années (S3), le casque du Black Friday (S4),
   l'addition du restaurant (S2).
   ========================================================= */
(function () {
  "use strict";
  var U = EXO.U, G = U.G, fr = U.fr;
  var POURC = G("pourcentage", "pourcentage"), PROP = G("proportionnalite", "proportionnalité"),
      COEF = G("coefficient", "coefficient"), PEC = G("produit-en-croix", "produit en croix"),
      TABP = G("tableau-proportionnalite", "tableau de proportionnalité"), AUG = G("augmentation", "augmentation"),
      RED = G("reduction", "réduction"), EVO = G("evolution", "évolution"), TAUX = G("taux", "taux"),
      QUO = G("quotient", "quotient"), ARR = G("arrondi", "arrondi");

  /* ---------- petits outils ---------- */
  function r2(x) { return U.r(x, 2); }
  function propre(x, d) { var p = Math.pow(10, d); return Math.abs(x * p - Math.round(x * p)) < 1e-7; }
  function pc(x, d) { return fr(x, d === undefined ? 2 : d) + "&nbsp;%"; }
  /* un prix : 12,50 € (deux chiffres après la virgule s'il y a des centimes) */
  function eur(x) {
    x = r2(x);
    var s = Number.isInteger(x) ? String(x) : x.toFixed(2), p = s.split(".");
    return '<span class="n">' + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (p[1] ? "," + p[1] : "") + "</span>&nbsp;€";
  }
  function dec(x) { return fr(U.r(x, 6)); }            // un coefficient : 1,15 ; 0,85
  /* tableau à deux lignes ; v = valeurs (nombre ou "?") */
  function tab(l1, v1, l2, v2) {
    function cel(x) { return "<td>" + (x === "?" ? '<b class="q">?</b>' : fr(x)) + "</td>"; }
    return '<table class="tab-p"><tr><th>' + l1 + "</th>" + v1.map(cel).join("") + "</tr><tr><th>" + l2 + "</th>" + v2.map(cel).join("") + "</tr></table>";
  }
  function distincts(n, liste) { return U.melange(liste).slice(0, n).sort(function (a, b) { return a - b; }); }
  /* tire jusqu'à obtenir un cas « propre » */
  function tirer(f, ok) { for (var i = 0; i < 500; i++) { var x = f(); if (ok(x)) return x; } return f(); }

  var exos = [

    /* =================== CEINTURE BLANCHE : appliquer directement la définition =================== */
    { id: "B1", c: 0, titre: "Proportionnel ou pas ?",
      gen: function () {
        var k = U.pick([1.5, 2, 2.5, 3, 4, 0.5, 1.2]), xs = distincts(4, [2, 3, 4, 5, 6, 8, 10, 12]);
        var ys = xs.map(function (x) { return U.r(x * k, 6); }), oui = Math.random() < 0.5;
        var kd = oui ? k : U.r(k + U.pick([0.5, -0.5]) * (k > 1 ? 1 : 0.2), 6);
        ys[3] = U.r(xs[3] * kd, 6);
        var ctx = U.pick([["Masse de fruits (kg)", "Prix (€)"], ["Nombre de stylos", "Prix (€)"], ["Volume d'essence (L)", "Prix (€)"]]);
        var q = xs.map(function (x, i) { return fr(ys[i]) + " ÷ " + fr(x) + " = " + fr(U.r(ys[i] / x, 6)); }).join(" ; ");
        return {
          enonce: "<p>Voici un tableau.</p>" + tab(ctx[0], xs, ctx[1], ys) + "<p>Calcule le " + QUO + " de la dernière colonne, puis réponds.</p>",
          champs: [
            { k: "num", pre: fr(ys[3]) + " ÷ " + fr(xs[3]) + " =", ans: kd, p: [{ v: U.r(xs[3] / ys[3], 6), tol: 0.005, m: "Tu as divisé dans l'autre sens. On divise la 2e ligne par la 1re." }] },
            { k: "choix", q: "Est-ce un " + TABP + " ?", o: [
              oui ? { t: "Oui", ok: true } : { t: "Oui", m: "Compare les quotients de toutes les colonnes : la dernière ne donne pas le même." },
              oui ? { t: "Non", m: "Calcule le quotient de chaque colonne : on trouve toujours " + dec(k) + "." } : { t: "Non", ok: true }] }
          ],
          correction: "<p>On divise la 2e ligne par la 1re dans chaque colonne : " + q + ".</p><p>" +
            (oui ? "Tous les quotients sont égaux : <b>c'est un tableau de proportionnalité</b>, de " + COEF + " " + dec(k) + "."
              : "Le dernier quotient n'est pas égal aux autres : <b>ce n'est pas un tableau de proportionnalité</b>.") + "</p>"
        };
      } },

    { id: "B2", c: 0, titre: "Le coefficient",
      gen: function () {
        var k = U.pick([1.5, 2.5, 3, 4, 0.5, 1.2, 0.8, 6]), xs = distincts(3, [2, 3, 4, 5, 6, 10, 15, 20]);
        var ys = xs.map(function (x) { return U.r(x * k, 6); });
        return {
          enonce: "<p>Ce tableau est un " + TABP + ".</p>" + tab("1re ligne", xs, "2e ligne", ys) + "<p>Par quel nombre multiplie-t-on la 1re ligne pour obtenir la 2e ?</p>",
          champs: [{ k: "num", pre: "Coefficient =", ans: k, p: [{ v: U.r(1 / k, 6), tol: 0.01, m: "Tu as divisé dans l'autre sens : on cherche le nombre qui transforme la 1re ligne en la 2e." }] }],
          correction: "<p>Le " + COEF + " est le quotient 2e ligne ÷ 1re ligne : " + fr(ys[0]) + " ÷ " + fr(xs[0]) + " = <b>" + dec(k) + "</b>.</p><p>Vérification : " + fr(xs[1]) + " × " + dec(k) + " = " + fr(ys[1]) + ".</p>"
        };
      } },

    { id: "B3", c: 0, titre: "Pourcentage et nombre décimal",
      gen: function () {
        var t = U.pick([7, 35, 60, 4, 125, 12.5, 3, 80]), d = U.pick([0.45, 0.08, 1.2, 0.5, 0.06, 0.725, 0.9]);
        return {
          enonce: "<p>Complète. Rappel : t&nbsp;% signifie t ÷ 100.</p>",
          champs: [
            { k: "num", pre: pc(t) + " =", ans: U.r(t / 100, 6), p: [{ v: U.r(t / 10, 6), m: "On divise par 100, pas par 10." }, { v: t, m: pc(t) + ", ce n'est pas " + fr(t) + " : ce sont " + fr(t) + " centièmes." }] },
            { k: "num", pre: fr(d) + " =", post: "%", ans: U.r(d * 100, 6), p: [{ v: U.r(d * 10, 6), m: "Pour passer en pourcentage, on multiplie par 100." }, { v: d, m: "Il faut multiplier par 100 pour l'écrire en pourcentage." }] }
          ],
          correction: "<p>" + pc(t) + " = " + fr(t) + " ÷ 100 = <b>" + fr(U.r(t / 100, 6)) + "</b>.</p><p>" + fr(d) + " = " + fr(U.r(d * 100, 6)) + " ÷ 100 = <b>" + pc(U.r(d * 100, 6)) + "</b>.</p>"
        };
      } },

    { id: "B4", c: 0, titre: "Les pourcentages faciles",
      gen: function () {
        var N = 20 * U.rnd(2, 30);
        return {
          enonce: "<p>Sans calculatrice, calcule pour " + fr(N) + " :</p>",
          champs: [
            { k: "num", pre: "50 % de " + fr(N) + " =", ans: N / 2, p: [{ v: N / 50, m: "50 %, c'est la moitié : on divise par 2." }] },
            { k: "num", pre: "25 % de " + fr(N) + " =", ans: N / 4, p: [{ v: N / 25, m: "25 %, c'est le quart : on divise par 4." }] },
            { k: "num", pre: "10 % de " + fr(N) + " =", ans: N / 10, p: [{ v: N / 100, m: "10 %, c'est le dixième : on divise par 10." }] }
          ],
          indice: "50 % = la moitié, 25 % = le quart, 10 % = le dixième.",
          correction: "<p>50 % de " + fr(N) + " = " + fr(N) + " ÷ 2 = <b>" + fr(N / 2) + "</b>.</p><p>25 % de " + fr(N) + " = " + fr(N) + " ÷ 4 = <b>" + fr(N / 4) + "</b>.</p><p>10 % de " + fr(N) + " = " + fr(N) + " ÷ 10 = <b>" + fr(N / 10) + "</b>.</p>"
        };
      } },

    { id: "B5", c: 0, titre: "Calculer t % d'une quantité",
      gen: function () {
        var t = U.pick([5, 15, 20, 30, 40, 60, 75, 35]), N = 20 * U.rnd(3, 40), a = N * t / 100;
        var ctx = U.pick([
          ["Un collège compte " + fr(N) + " élèves. " + pc(t) + " d'entre eux mangent à la cantine.", "Nombre d'élèves à la cantine :", "élèves"],
          ["Une vidéo a reçu " + fr(N) + " commentaires. " + pc(t) + " sont des questions.", "Nombre de questions :", "commentaires"],
          ["Un jeu compte " + fr(N) + " niveaux. Tu en as terminé " + pc(t) + ".", "Niveaux terminés :", "niveaux"]]);
        return {
          enonce: "<p>" + ctx[0] + "</p><p>Calcule ce nombre.</p>",
          champs: [{ k: "num", pre: ctx[1], post: ctx[2], ans: a, p: [{ v: N * t, m: "Tu as oublié de diviser par 100." }, { v: N - a, m: "C'est ce qu'il reste. On demande les " + pc(t) + "." }] }],
          correction: "<p>" + pc(t) + " de " + fr(N) + " = " + fr(t) + " ÷ 100 × " + fr(N) + " = <b>" + fr(a) + "</b>.</p>"
        };
      } },

    { id: "B6", c: 0, titre: "Quelle part, en pourcentage ?",
      gen: function () {
        var x = tirer(function () { var T = U.pick([20, 25, 40, 50, 200]); return { T: T, p: U.rnd(1, T - 1) }; }, function (x) { return propre(x.p / x.T * 100, 0); });
        var res = U.r(x.p / x.T * 100, 6);
        var ctx = U.pick([["Dans une classe de " + fr(x.T) + " élèves, " + fr(x.p) + " ont un animal.", "élèves ont un animal"],
          ["Sur " + fr(x.T) + " tirs au but, une joueuse en a réussi " + fr(x.p) + ".", "tirs sont réussis"],
          ["Sur " + fr(x.T) + " questions d'un quiz, tu as trouvé " + fr(x.p) + " bonnes réponses.", "réponses sont justes"]]);
        return {
          enonce: "<p>" + ctx[0] + "</p><p>Quel pourcentage cela représente-t-il ?</p>",
          champs: [{ k: "num", ans: res, post: "%", p: [{ v: U.r(x.p / x.T, 6), m: "C'est la proportion. Pour l'écrire en pourcentage, multiplie par 100." }, { v: U.r(x.T / x.p * 100, 2), tol: 0.05, m: "Tu as divisé dans l'autre sens : on divise la partie par le total." }] }],
          correction: "<p>On divise la partie par le total, puis on multiplie par 100 :</p><p>" + fr(x.p) + " ÷ " + fr(x.T) + " × 100 = <b>" + pc(res) + "</b>.</p>"
        };
      } },

    { id: "B7", c: 0, titre: "Le bon coefficient",
      gen: function () {
        var l = U.melange([5, 8, 12, 15, 20, 30, 35]), t = l[0], s = l[1];
        function opts(x, hausse) {
          return U.melange([
            { t: dec(1 + (hausse ? 1 : -1) * x / 100), ok: true },
            { t: dec(x / 100), m: "Multiplier par " + dec(x / 100) + ", c'est calculer " + pc(x) + " seulement. Il manque la quantité de départ." },
            { t: dec(1 - (hausse ? 1 : -1) * x / 100), m: hausse ? "C'est le coefficient d'une baisse." : "C'est le coefficient d'une hausse." },
            { t: fr(x), m: "On ne multiplie pas par " + fr(x) + " : " + pc(x) + " = " + dec(x / 100) + "." }]);
        }
        return {
          enonce: "<p>Pour appliquer une " + EVO + ", on multiplie par un seul nombre.</p>",
          champs: [
            { k: "choix", q: "Augmenter de " + pc(t) + ", c'est multiplier par :", o: opts(t, true) },
            { k: "choix", q: "Baisser de " + pc(s) + ", c'est multiplier par :", o: opts(s, false) }
          ],
          indice: "On garde 100 % de départ, et on ajoute (ou on retire) le pourcentage.",
          correction: "<p>Une hausse de " + pc(t) + " : 100 % + " + pc(t) + " = " + pc(100 + t) + ", on multiplie par <b>" + dec(1 + t / 100) + "</b>.</p><p>Une baisse de " + pc(s) + " : 100 % − " + pc(s) + " = " + pc(100 - s) + ", on multiplie par <b>" + dec(1 - s / 100) + "</b>.</p>"
        };
      } },

    { id: "B8", c: 0, cahier: true, titre: "Je justifie avec les quotients",
      gen: function () {
        var k1 = U.pick([1.5, 2.5, 3, 4]), x1 = distincts(3, [2, 4, 5, 6, 8, 10]), y1 = x1.map(function (x) { return U.r(x * k1, 6); });
        var k2 = U.pick([2, 3, 5]), x2 = distincts(3, [1, 2, 3, 4, 6]), y2 = x2.map(function (x) { return x * k2; });
        y2[2] = y2[2] + U.pick([1, -1]);
        var bon = Math.random() < 0.5;
        var A = bon ? [x1, y1, true, k1] : [x2, y2, false, k2], B = bon ? [x2, y2, false, k2] : [x1, y1, true, k1];
        function cor(T, nom) {
          var q = T[0].map(function (x, i) { return fr(T[1][i]) + " ÷ " + fr(x) + (propre(T[1][i] / x, 3) ? " = " + fr(U.r(T[1][i] / x, 6)) : " ≈ " + fr(U.r(T[1][i] / x, 2))); });
          return "<p><b>" + nom + "</b></p>" + U.redac(["Je calcule les quotients : " + q.join(" ; "), T[2] ? "Ils sont tous égaux, donc c'est un tableau de proportionnalité, de coefficient " + dec(T[3]) + "." : "Ils ne sont pas tous égaux, donc ce n'est pas un tableau de proportionnalité."]);
        }
        return {
          champs: [U.q("Tableau 1 : proportionnel ?", A[2] ? "Oui" : "Non", [A[2] ? "Non" : "Oui"], 1), U.q("Tableau 2 : proportionnel ?", B[2] ? "Oui" : "Non", [B[2] ? "Non" : "Oui"], 1), U.n("Coefficient du tableau proportionnel =", k1)],
          enonce: "<p>Ces tableaux sont-ils des " + G("tableau-proportionnalite", "tableaux de proportionnalité") + " ? Justifie chaque réponse dans ton cahier.</p><p><b>Tableau 1</b></p>" + tab("Durée (h)", A[0], "Prix (€)", A[1]) + "<p><b>Tableau 2</b></p>" + tab("Nombre de places", B[0], "Prix (€)", B[1]),
          correction: cor(A, "Tableau 1") + cor(B, "Tableau 2") + '<p class="cor-note">Un seul quotient différent suffit pour dire « non ». Pour dire « oui », il faut les vérifier tous.</p>'
        };
      } },

    /* =================== CEINTURE JAUNE : une technique =================== */
    { id: "J1", c: 1, titre: "La quatrième valeur",
      gen: function () {
        var ctx = U.pick([
          { k: [1.2, 2.4, 3.5, 1.8, 2.25], u: "€", f: function (a, b, c) { return fr(a) + " kg de pommes coûtent " + eur(b) + ". Combien coûtent " + fr(c) + " kg ?"; }, l: ["Masse (kg)", "Prix (€)"] },
          { k: [15, 20, 25, 12.5, 30], u: "g", f: function (a, b, c) { return "Pour " + fr(a) + " crêpes, il faut " + fr(b) + " g de farine. Combien en faut-il pour " + fr(c) + " crêpes ?"; }, l: ["Crêpes", "Farine (g)"] },
          { k: [0.6, 1.5, 2.5, 0.8], u: "L", f: function (a, b, c) { return "Un arrosage automatique utilise " + fr(b) + " L d'eau en " + fr(a) + " min. Combien en " + fr(c) + " min ?"; }, l: ["Durée (min)", "Eau (L)"] }]);
        var k = U.pick(ctx.k), a = U.pick([3, 4, 5, 6, 8]), c = tirer(function () { return U.rnd(7, 30); }, function (c) { return c % a !== 0; });
        var b = U.r(a * k, 6), x = U.r(c * k, 6);
        return {
          enonce: "<p>" + ctx.f(a, b, c) + "</p>" + tab(ctx.l[0], [a, c], ctx.l[1], [b, "?"]),
          champs: [{ k: "num", pre: "Réponse :", post: ctx.u, ans: x, tol: 0.001, p: [{ v: U.r(a * c / b, 6), tol: 0.01, m: "Produit en croix : on multiplie les deux nombres en diagonale (" + fr(b) + " × " + fr(c) + "), puis on divise par le troisième." }, { v: U.r(b * c, 6), m: "Tu as fait le produit en diagonale. Il reste à diviser par " + fr(a) + "." }] }],
          correction: "<p>Avec le " + PEC + " : " + fr(b) + " × " + fr(c) + " ÷ " + fr(a) + " = <b>" + fr(x) + " " + ctx.u + "</b>.</p><p>Ou avec le " + COEF + " : " + fr(b) + " ÷ " + fr(a) + " = " + fr(k) + ", puis " + fr(c) + " × " + fr(k) + " = " + fr(x) + ".</p>"
        };
      } },

    { id: "J2", c: 1, titre: "Un pourcentage pas rond",
      gen: function () {
        var N = U.pick([64, 128, 256, 512]), t = U.pick([12, 18, 35, 45, 64, 16, 72, 8]), a = U.r(N * t / 100, 6);
        return {
          enonce: "<p>Un téléphone a " + fr(N) + " Go de stockage. Les photos occupent " + pc(t) + " de cet espace.</p><p>Combien de Go occupent les photos ?</p>",
          champs: [{ k: "num", pre: "Photos :", post: "Go", ans: a, tol: 0.001, p: [{ v: N * t, m: "Tu as oublié de diviser par 100." }, { v: U.r(N - a, 6), m: "C'est l'espace qui reste. On demande l'espace des photos." }, { v: U.r(N / t, 2), tol: 0.01, m: "On ne divise pas par " + fr(t) + " : on multiplie par " + dec(t / 100) + "." }] }],
          correction: "<p>" + pc(t) + " de " + fr(N) + " = " + dec(t / 100) + " × " + fr(N) + " = <b>" + fr(a) + " Go</b>.</p>"
        };
      } },

    { id: "J3", c: 1, titre: "Trouver le pourcentage",
      gen: function () {
        var x = tirer(function () { var T = U.pick([24, 32, 40, 80, 16, 125, 250, 400, 75]); return { T: T, p: U.rnd(1, T - 1) }; },
          function (x) { var v = x.p / x.T * 100; return propre(v, 2) && !propre(v, 0); });
        var res = U.r(x.p / x.T * 100, 2);
        var ctx = U.pick([["Un club de foot compte " + fr(x.T) + " licenciés, dont " + fr(x.p) + " filles.", "de filles"],
          ["Une classe a lu " + fr(x.T) + " livres cette année. " + fr(x.p) + " sont des mangas.", "de mangas"],
          ["Sur " + fr(x.T) + " jours, il a plu " + fr(x.p) + " jours.", "de jours de pluie"]]);
        return {
          enonce: "<p>" + ctx[0] + "</p><p>Calcule le pourcentage " + ctx[1] + ".</p>",
          champs: [{ k: "num", ans: res, post: "%", tol: 0.001, p: [{ v: U.r(x.p / x.T, 6), tol: 0.0001, m: "C'est la proportion. Multiplie-la par 100 pour avoir le pourcentage." }, { v: U.r(x.T / x.p * 100, 2), tol: 0.05, m: "Tu as divisé dans l'autre sens : partie ÷ total." }] }],
          correction: "<p>" + fr(x.p) + " ÷ " + fr(x.T) + " × 100 = <b>" + pc(res) + "</b>.</p>"
        };
      } },

    { id: "J4", c: 1, titre: "Le prix soldé",
      gen: function () {
        var x = tirer(function () { return { P: U.pick([24, 35, 49, 60, 80, 120, 45, 18, 250, 39.9, 64]), t: U.pick([10, 15, 20, 25, 30, 40]) }; },
          function (x) { return propre(x.P * (1 - x.t / 100), 2); });
        var res = r2(x.P * (1 - x.t / 100)), obj = U.pick(["Un sweat", "Une paire de baskets", "Un casque audio", "Un jeu de société"]);
        return {
          enonce: "<p>" + obj + " coûte " + eur(x.P) + ". Pendant les soldes, son prix baisse de " + pc(x.t) + ".</p><p>Quel est le prix soldé ?</p>",
          champs: [{ k: "num", pre: "Prix soldé :", post: "€", ans: res, tol: 0.001, p: [{ v: r2(x.P * x.t / 100), m: "C'est le montant de la réduction. Le prix soldé = prix − réduction." }, { v: r2(x.P * (1 + x.t / 100)), m: "Tu as augmenté le prix. Une réduction le fait baisser." }, { v: r2(x.P - x.t), m: "On ne retire pas " + fr(x.t) + " € : on retire " + pc(x.t) + " du prix." }] }],
          correction: "<p>Baisser de " + pc(x.t) + ", c'est multiplier par 1 − " + dec(x.t / 100) + " = " + dec(1 - x.t / 100) + ".</p><p>" + eur(x.P) + " × " + dec(1 - x.t / 100) + " = <b>" + eur(res) + "</b>.</p>"
        };
      } },

    { id: "J5", c: 1, titre: "Du prix HT au prix TTC",
      gen: function () {
        var x = tirer(function () {
          var c = U.pick([["d'un ordinateur", 20, [250, 400, 520, 640, 380]], ["d'un repas au restaurant", 10, [18, 24, 32, 45, 56]], ["d'une bande dessinée", 5.5, [10, 12, 14, 16, 20]]]);
          return { o: c[0], t: c[1], P: U.pick(c[2]) };
        }, function (x) { return propre(x.P * (1 + x.t / 100), 2); });
        var res = r2(x.P * (1 + x.t / 100));
        return {
          enonce: "<p>Le prix hors taxes (HT) " + x.o + " est " + eur(x.P) + ". On ajoute la TVA de " + pc(x.t, 1) + " pour obtenir le prix toutes taxes comprises (TTC).</p><p>Calcule le prix TTC.</p>",
          champs: [{ k: "num", pre: "Prix TTC :", post: "€", ans: res, tol: 0.001, p: [{ v: r2(x.P * x.t / 100), m: "C'est le montant de la TVA. Ajoute-le au prix HT." }, { v: r2(x.P + x.t), m: "La TVA n'est pas " + fr(x.t) + " € : c'est " + pc(x.t, 1) + " du prix HT." }] }],
          correction: "<p>Augmenter de " + pc(x.t, 1) + ", c'est multiplier par " + dec(1 + x.t / 100) + ".</p><p>" + eur(x.P) + " × " + dec(1 + x.t / 100) + " = <b>" + eur(res) + "</b>.</p>"
        };
      } },

    { id: "J6", c: 1, titre: "Retrouver le total",
      gen: function () {
        var x = tirer(function () { return { T: 10 * U.rnd(20, 90), t: U.pick([12, 15, 24, 35, 40, 42, 60, 75]) }; }, function (x) { return propre(x.T * x.t / 100, 0); });
        var p = x.T * x.t / 100;
        var ctx = U.pick([[fr(p) + " élèves du collège sont demi-pensionnaires. Cela représente " + pc(x.t) + " des élèves.", "Combien le collège a-t-il d'élèves ?", "élèves"],
          ["Sur un serveur de jeu, " + fr(p) + " joueurs sont connectés. C'est " + pc(x.t) + " des inscrits.", "Combien y a-t-il d'inscrits ?", "inscrits"],
          ["Tu as déjà parcouru " + fr(p) + " m d'une randonnée, soit " + pc(x.t) + " du parcours.", "Quelle est la longueur totale du parcours ?", "m"]]);
        return {
          enonce: "<p>" + ctx[0] + "</p><p>" + ctx[1] + "</p>",
          champs: [{ k: "num", pre: "Total :", post: ctx[2], ans: x.T, p: [{ v: U.r(p * x.t / 100, 6), m: "Tu as calculé " + pc(x.t) + " de " + fr(p) + ". Mais " + fr(p) + " est déjà la partie : on cherche le total." }, { v: U.r(p / x.t, 6), m: "On divise par " + dec(x.t / 100) + ", pas par " + fr(x.t) + "." }, { v: U.r(p * (1 + x.t / 100), 6), m: "Ce n'est pas une augmentation : " + fr(p) + " est une partie du total." }] }],
          indice: "Total × " + dec(x.t / 100) + " = " + fr(p) + ". Quelle opération défait une multiplication ?",
          correction: "<p>" + pc(x.t) + " du total = " + fr(p) + ", donc total × " + dec(x.t / 100) + " = " + fr(p) + ".</p><p>Total = " + fr(p) + " ÷ " + dec(x.t / 100) + " = <b>" + fr(x.T) + "</b>.</p><p>Vérification : " + pc(x.t) + " de " + fr(x.T) + " = " + fr(p) + ".</p>"
        };
      } },

    { id: "J7", c: 1, titre: "Hausse ou baisse ?",
      gen: function () {
        var x = tirer(function () { return { B: U.pick([40, 50, 60, 80, 120, 200, 250]), t: U.pick([5, 10, 15, 20, 25, 30, 40]), h: Math.random() < 0.5 }; },
          function (x) { return propre(x.B * (1 + (x.h ? 1 : -1) * x.t / 100), 2); });
        var k = U.r(1 + (x.h ? 1 : -1) * x.t / 100, 6), A = U.r(x.B * k, 6);
        var o = [{ t: (x.h ? "une hausse" : "une baisse") + " de " + pc(x.t), ok: true },
          { t: (x.h ? "une baisse" : "une hausse") + " de " + pc(x.t), m: "Le coefficient est " + (x.h ? "plus grand" : "plus petit") + " que 1 : c'est " + (x.h ? "une hausse." : "une baisse.") },
          { t: (x.h ? "une hausse" : "une baisse") + " de " + pc(U.r(k * 100, 6)), m: "Le coefficient " + dec(k) + " = " + pc(U.r(k * 100, 6)) + " de la valeur de départ. L'écart avec 100 % donne le pourcentage." }];
        if (Math.abs(A - x.B) !== x.t) o.push({ t: (x.h ? "une hausse" : "une baisse") + " de " + pc(U.r(Math.abs(A - x.B), 6)), m: fr(U.r(Math.abs(A - x.B), 6)) + " est l'écart en euros, pas en pourcentage." });
        return {
          enonce: "<p>Le prix d'un article passe de " + eur(x.B) + " à " + eur(A) + ".</p>",
          champs: [
            { k: "num", pre: "Par quoi a-t-on multiplié le prix ?", ans: k, p: [{ v: U.r(x.B / A, 6), tol: 0.001, m: "On divise le nouveau prix par l'ancien, pas l'inverse." }, { v: U.r(A - x.B, 6), m: "C'est la différence. On cherche le coefficient : nouveau ÷ ancien." }] },
            { k: "choix", q: "C'est :", o: U.melange(o) }
          ],
          correction: "<p>Le coefficient est " + fr(A) + " ÷ " + fr(x.B) + " = <b>" + dec(k) + "</b>, soit " + pc(U.r(k * 100, 6)) + " du prix de départ.</p><p>C'est <b>" + (x.h ? "une hausse" : "une baisse") + " de " + pc(x.t) + "</b>.</p>"
        };
      } },

    { id: "J8", c: 1, cahier: true, titre: "Je rédige une réduction et une hausse",
      gen: function () {
        var x = tirer(function () { return { P: U.pick([45, 60, 80, 120, 36]), t: U.pick([15, 20, 25, 30]), Q: U.pick([8, 12, 15, 25]), s: U.pick([4, 5, 8, 10]) }; },
          function (x) { return propre(x.P * (1 - x.t / 100), 2) && propre(x.Q * (1 + x.s / 100), 2); });
        var a = r2(x.P * (1 - x.t / 100)), b = r2(x.Q * (1 + x.s / 100));
        return {
          champs: [U.n("a. Le jean coûte", a, "€"), U.n("b. L'abonnement coûte", b, "€")],
          enonce: "<p>Rédige chaque calcul en une ligne avec le coefficient, puis fais une phrase réponse.</p><ul><li><b>a.</b> Un jean à " + eur(x.P) + " est soldé à −" + pc(x.t) + ". Quel est son nouveau prix ?</li><li><b>b.</b> Un abonnement à " + eur(x.Q) + " par mois augmente de " + pc(x.s) + ". Quel est son nouveau prix ?</li></ul>",
          correction: "<p><b>a.</b></p>" + U.redac(["Baisser de " + pc(x.t) + ", c'est multiplier par 1 − " + dec(x.t / 100) + " = " + dec(1 - x.t / 100) + ".", fr(x.P) + " × " + dec(1 - x.t / 100) + " = " + fr(a), "Le jean soldé coûte " + eur(a) + "."]) +
            "<p><b>b.</b></p>" + U.redac(["Augmenter de " + pc(x.s) + ", c'est multiplier par 1 + " + dec(x.s / 100) + " = " + dec(1 + x.s / 100) + ".", fr(x.Q) + " × " + dec(1 + x.s / 100) + " = " + fr(b), "L'abonnement coûte maintenant " + eur(b) + " par mois."]) +
            '<p class="cor-note">On peut aussi calculer la réduction puis la soustraire : c\'est juste, mais en deux calculs.</p>'
        };
      } },

    /* =================== CEINTURE VERTE : plusieurs étapes =================== */
    { id: "V1", c: 2, titre: "Deux réductions de suite",
      gen: function () {
        var x = tirer(function () { var l = U.melange([10, 20, 25, 30, 50]); return { P: U.pick([60, 80, 120, 200, 300, 150, 240]), a: l[0], b: l[1] }; },
          function (x) { return x.a + x.b < 100 && propre(x.P * (1 - x.a / 100) * (1 - x.b / 100), 2); });
        var p1 = r2(x.P * (1 - x.a / 100)), res = r2(p1 * (1 - x.b / 100)), naif = r2(x.P * (1 - (x.a + x.b) / 100));
        return {
          enonce: "<p>Une console coûte " + eur(x.P) + ". Le premier jour, son prix baisse de " + pc(x.a) + ". Le lendemain, le nouveau prix baisse encore de " + pc(x.b) + ".</p>",
          champs: [
            { k: "num", pre: "Prix final :", post: "€", ans: res, tol: 0.001, p: [{ v: naif, m: "Les réductions ne s'ajoutent pas : la 2e porte sur le nouveau prix, pas sur " + eur(x.P) + "." }, { v: p1, m: "C'est le prix après la 1re réduction seulement." }] },
            { k: "choix", q: "Est-ce la même chose qu'une seule réduction de " + pc(x.a + x.b) + " ?", o: [{ t: "Non", ok: true }, { t: "Oui", m: "Calcule " + pc(x.a + x.b) + " de réduction sur " + eur(x.P) + " et compare avec ton prix final." }] }
          ],
          correction: "<p>1re réduction : " + eur(x.P) + " × " + dec(1 - x.a / 100) + " = " + eur(p1) + ".</p><p>2e réduction : " + eur(p1) + " × " + dec(1 - x.b / 100) + " = <b>" + eur(res) + "</b>.</p><p>Une réduction de " + pc(x.a + x.b) + " donnerait " + eur(x.P) + " × " + dec(1 - (x.a + x.b) / 100) + " = " + eur(naif) + ". <b>Ce n'est pas pareil</b> : la 2e réduction porte sur un prix plus petit.</p>"
        };
      } },

    { id: "V2", c: 2, titre: "Les abonnés de Nina",
      gen: function () {
        var x = tirer(function () { return { N: U.pick([8000, 2000, 500, 1200, 400, 6000, 3000]), t: U.pick([10, 20, 25, 50]) }; },
          function (x) { return propre(x.N * (1 + x.t / 100), 0) && propre(x.N * (1 + x.t / 100) * (1 - x.t / 100), 0); });
        var m1 = U.r(x.N * (1 + x.t / 100), 6), res = U.r(m1 * (1 - x.t / 100), 6);
        return {
          enonce: "<p>Nina a " + fr(x.N) + " abonnés. Ce mois-ci, elle en gagne " + pc(x.t) + ". Le mois suivant, elle en perd " + pc(x.t) + ".</p>",
          champs: [
            { k: "num", pre: "Abonnés à la fin :", ans: res, p: [{ v: x.N, m: "C'est ce que pense Nina… Fais les deux calculs l'un après l'autre." }, { v: m1, m: "C'est le nombre après le 1er mois. Il reste la baisse." }] },
            { k: "choix", q: "Par rapport au départ, Nina a :", o: [{ t: "moins d'abonnés", ok: true }, { t: "autant d'abonnés", m: "Les deux " + pc(x.t) + " ne portent pas sur le même nombre." }, { t: "plus d'abonnés", m: "Regarde ton résultat : il est plus petit que " + fr(x.N) + "." }] }
          ],
          correction: "<p>Après la hausse : " + fr(x.N) + " × " + dec(1 + x.t / 100) + " = " + fr(m1) + ".</p><p>Après la baisse : " + fr(m1) + " × " + dec(1 - x.t / 100) + " = <b>" + fr(res) + "</b>.</p><p>Elle a <b>moins d'abonnés</b> qu'au départ : la baisse de " + pc(x.t) + " porte sur " + fr(m1) + ", un nombre plus grand que " + fr(x.N) + ". Elle retire donc plus que ce que la hausse avait ajouté.</p>"
        };
      } },

    { id: "V3", c: 2, titre: "Le prix avant les soldes",
      gen: function () {
        var x = tirer(function () { return { P: U.pick([40, 60, 80, 120, 25, 250, 90, 140]), t: U.pick([10, 15, 20, 25, 30, 40]) }; }, function (x) { return propre(x.P * (1 - x.t / 100), 2); });
        var pay = r2(x.P * (1 - x.t / 100)), obj = U.pick(["un casque gaming", "une trottinette", "une montre", "un sac à dos"]);
        return {
          enonce: "<p>Après une réduction de " + pc(x.t) + ", " + obj + " coûte " + eur(pay) + ".</p><p>Quel était son prix avant la réduction ?</p>",
          champs: [{ k: "num", pre: "Prix de départ :", post: "€", ans: x.P, tol: 0.001, p: [{ v: r2(pay * (1 + x.t / 100)), m: "Piège classique ! Ajouter " + pc(x.t) + " au prix soldé ne redonne pas le prix de départ : les " + pc(x.t) + " portaient sur le prix de départ." }, { v: r2(pay / (x.t / 100)), m: "Le prix payé n'est pas " + pc(x.t) + " du prix de départ : c'est " + pc(100 - x.t) + "." }, { v: r2(pay + x.t), m: "La réduction n'est pas " + fr(x.t) + " € : c'est " + pc(x.t) + " du prix." }] }],
          indice: "Prix de départ × " + dec(1 - x.t / 100) + " = " + fr(pay) + ".",
          correction: "<p>Le prix soldé est " + pc(100 - x.t) + " du prix de départ : prix de départ × " + dec(1 - x.t / 100) + " = " + eur(pay) + ".</p><p>Prix de départ = " + fr(pay) + " ÷ " + dec(1 - x.t / 100) + " = <b>" + eur(x.P) + "</b>.</p><p>Vérification : " + fr(x.P) + " × " + dec(1 - x.t / 100) + " = " + fr(pay) + ".</p>"
        };
      } },

    { id: "V4", c: 2, titre: "Le taux d'évolution",
      gen: function () {
        var x = tirer(function () { return { B: U.pick([40, 50, 80, 120, 200, 250, 400, 1200]), t: U.pick([5, 10, 12, 15, 20, 25, 30, 35]), h: Math.random() < 0.5 }; },
          function (x) { return propre(x.B * (1 + (x.h ? 1 : -1) * x.t / 100), 0); });
        var A = U.r(x.B * (1 + (x.h ? 1 : -1) * x.t / 100), 6), d = Math.abs(A - x.B);
        var ctx = U.pick([["Le nombre de visiteurs d'un musée passe de ", " par jour à ", "."], ["Une ville comptait ", " vélos en libre-service. Elle en a maintenant ", "."], ["Un youtubeur avait ", " vues par vidéo. Il en a maintenant ", "."]]);
        return {
          enonce: "<p>" + ctx[0] + fr(x.B) + ctx[1] + fr(A) + ctx[2] + "</p><p>De quel pourcentage a-t-il évolué ?</p>",
          champs: [
            { k: "choix", q: "C'est :", o: [{ t: "une hausse", ok: x.h, m: x.h ? "" : "Le nombre a diminué." }, { t: "une baisse", ok: !x.h, m: x.h ? "Le nombre a augmenté." : "" }] },
            { k: "num", pre: "Taux d'évolution :", post: "%", ans: x.t, p: [{ v: d, m: "C'est l'écart. Divise-le par la valeur de départ, puis multiplie par 100." }, { v: U.r(d / A * 100, 1), tol: 0.06, m: "Tu as divisé par la nouvelle valeur. On divise toujours par la valeur de départ." }, { v: U.r(A / x.B * 100, 6), m: "C'est le pourcentage de la valeur de départ. L'écart avec 100 % donne l'évolution." }] }
          ],
          correction: "<p>Écart : " + fr(A) + " − " + fr(x.B) + " = " + (x.h ? "" : "−") + fr(d) + ".</p><p>Taux : " + fr(d) + " ÷ " + fr(x.B) + " × 100 = " + pc(x.t) + ". C'est <b>une " + (x.h ? "hausse" : "baisse") + " de " + pc(x.t) + "</b>.</p><p>Autre méthode : " + fr(A) + " ÷ " + fr(x.B) + " = " + dec(1 + (x.h ? 1 : -1) * x.t / 100) + ".</p>"
        };
      } },

    { id: "V5", c: 2, titre: "Plusieurs années de suite",
      gen: function () {
        var h = Math.random() < 0.6, N = U.pick(h ? [12000, 15000, 20000, 5000, 32000] : [8000, 5000, 12000, 25000]), t = U.pick(h ? [3, 4, 5, 6, 8, 10, 15] : [4, 5, 8, 10]), n = U.pick([2, 3]);
        var k = 1 + (h ? 1 : -1) * t / 100, v = N, l = [];
        for (var i = 0; i < n; i++) { var w = v * k; l.push("Année " + (i + 1) + " : " + fr(U.r(v, 4)) + " × " + dec(k) + " = " + fr(U.r(w, 4))); v = w; }
        var res = Math.round(v), naif = Math.round(N * (1 + (h ? 1 : -1) * n * t / 100));
        var ctx = h ? ["Un festival a accueilli " + fr(N) + " personnes. Chaque année, la fréquentation augmente de " + pc(t) + ".", "personnes"]
          : ["Une ruche géante compte " + fr(N) + " abeilles. Chaque année, leur nombre baisse de " + pc(t) + ".", "abeilles"];
        return {
          enonce: "<p>" + ctx[0] + "</p><p>Combien y en aura-t-il dans " + n + " ans ? Arrondis à l'unité.</p>",
          champs: [{ k: "num", pre: "Dans " + n + " ans :", post: ctx[1], ans: res, arr: 0, exact: v, p: [{ v: naif, tol: 0.5, m: "Les " + pc(t) + " ne s'ajoutent pas d'une année sur l'autre : chaque année, on multiplie le nouveau nombre par " + dec(k) + "." }] }],
          correction: "<p>Chaque année, on multiplie par " + dec(k) + " :</p><p>" + l.join("<br>") + "</p><p>Dans " + n + " ans : environ <b>" + fr(res) + " " + ctx[1] + "</b>.</p>"
        };
      } },

    { id: "V6", c: 2, titre: "Le sucre des céréales",
      gen: function () {
        var x = tirer(function () { return { m: U.pick([40, 50, 125, 200]), p: U.pick([8, 12, 15, 16, 20, 24, 30]), M: U.pick([375, 500, 750, 1000]) }; },
          function (x) { return propre(x.m * x.p / 100, 1) && propre(x.M * x.p / 100, 1); });
        var s = U.r(x.m * x.p / 100, 6), S = U.r(x.M * x.p / 100, 6);
        return {
          enonce: "<p>Sur un paquet de céréales, on lit : « pour une portion de " + fr(x.m) + " g : " + fr(s) + " g de sucres ».</p>",
          champs: [
            { k: "num", pre: "Pourcentage de sucres :", post: "%", ans: x.p, p: [{ v: U.r(s / x.m, 6), m: "Multiplie ce quotient par 100 pour avoir le pourcentage." }, { v: U.r(x.m / s * 100, 2), tol: 0.05, m: "On divise la masse de sucres par la masse de la portion." }] },
            { k: "num", pre: "Sucres dans le paquet de " + fr(x.M) + " g :", post: "g", ans: S, p: [{ v: U.r(x.M * x.p, 6), m: "Tu as oublié de diviser par 100." }] }
          ],
          correction: "<p>" + fr(s) + " ÷ " + fr(x.m) + " × 100 = <b>" + pc(x.p) + "</b> de sucres.</p><p>Dans " + fr(x.M) + " g : " + dec(x.p / 100) + " × " + fr(x.M) + " = <b>" + fr(S) + " g</b> de sucres.</p>"
        };
      } },

    { id: "V7", c: 2, titre: "Un seul coefficient",
      gen: function () {
        var x = tirer(function () { var l = U.melange([10, 20, 25, 30, 40, 50]); return { a: l[0], b: l[1] }; }, function (x) { return x.a !== x.b; });
        var k = U.r((1 + x.a / 100) * (1 - x.b / 100), 6), e = U.r(Math.abs(k - 1) * 100, 6);
        var o = [{ t: k > 1 ? "une hausse de " + pc(e) : (k < 1 ? "une baisse de " + pc(e) : "aucun changement"), ok: true }];
        if (x.a !== x.b) o.push({ t: (x.a > x.b ? "une hausse de " : "une baisse de ") + pc(Math.abs(x.a - x.b)), m: "Les taux ne se soustraient pas : il faut multiplier les coefficients." });
        o.push({ t: k > 1 ? "une baisse de " + pc(e) : (k < 1 ? "une hausse de " + pc(e) : "une baisse de " + pc(Math.abs(x.a - x.b))), m: "Regarde ton coefficient global : est-il plus grand ou plus petit que 1 ?" });
        return {
          enonce: "<p>Le prix d'un ticket de concert augmente de " + pc(x.a) + ", puis baisse de " + pc(x.b) + ".</p>",
          champs: [
            { k: "num", pre: "Coefficient global :", ans: k, tol: 0.0001, p: [{ v: U.r(1 + (x.a - x.b) / 100, 6), tol: 0.0001, m: "Les taux ne s'ajoutent pas. On multiplie les deux coefficients : " + dec(1 + x.a / 100) + " × " + dec(1 - x.b / 100) + "." }] },
            { k: "choix", q: "Au total, le prix a subi :", o: U.melange(o.filter(function (z, i) { return o.map(function (y) { return y.t; }).indexOf(z.t) === i; })) }
          ],
          correction: "<p>On multiplie les coefficients : " + dec(1 + x.a / 100) + " × " + dec(1 - x.b / 100) + " = <b>" + dec(k) + "</b>.</p><p>" + dec(k) + " = " + pc(U.r(k * 100, 6)) + " : c'est <b>" + o[0].t + "</b>.</p>"
        };
      } },

    { id: "V8", c: 2, cahier: true, titre: "Je réponds à une affirmation",
      gen: function () {
        var t = U.pick([10, 20, 25, 40, 50]), P = U.pick([100, 200, 50, 80]);
        var p1 = U.r(P * (1 - t / 100), 6), p2 = U.r(p1 * (1 + t / 100), 6);
        return {
          champs: [U.n("Un article à 100 € coûte à la fin", U.r(100 * (1 - t / 100) * (1 + t / 100), 6), "€"), U.q("Le vendeur a-t-il raison ?", "Non", ["Oui"], 1)],
          enonce: "<p>Un vendeur baisse ses prix de " + pc(t) + ". La semaine suivante, il les augmente de " + pc(t) + ".</p><p>Il affirme : « Mes prix sont revenus à leur valeur de départ. »</p><p>A-t-il raison ? Justifie avec un exemple chiffré, puis explique avec tes mots.</p>",
          indice: "Choisis un prix de départ simple, par exemple " + eur(P) + ", et fais les deux calculs.",
          correction: U.redac(["Exemple : un article à " + fr(P) + " €.", "Après la baisse : " + fr(P) + " × " + dec(1 - t / 100) + " = " + fr(p1) + " €.", "Après la hausse : " + fr(p1) + " × " + dec(1 + t / 100) + " = " + fr(p2) + " €.", fr(p2) + " € ≠ " + fr(P) + " € : il a tort.", "La hausse de " + pc(t) + " porte sur un prix plus petit, elle ajoute moins que ce que la baisse avait retiré."]) +
            '<p class="cor-note">Un seul exemple chiffré suffit pour montrer qu\'une affirmation est fausse : c\'est un contre-exemple. Avec un article à 100 €, on trouve ' + fr(U.r(100 * (1 - t / 100) * (1 + t / 100), 6)) + ' € à la fin.</p>'
        };
      } },

    /* =================== CEINTURE BLEUE : problème concret =================== */
    { id: "C1", c: 3, titre: "Le panier des soldes",
      gen: function () {
        var x = tirer(function () {
          return [{ o: "Un sweat", s: "soldé", P: U.pick([35, 40, 45, 50]), t: U.pick([20, 30, 40]) },
            { o: "Un jean", s: "soldé", P: U.pick([49.9, 60, 55, 70]), t: U.pick([10, 20, 50]) },
            { o: "Des baskets", s: "soldées", P: U.pick([80, 90, 120, 100]), t: U.pick([15, 25, 30]) }];
        }, function (l) { return l.every(function (a) { return propre(a.P * (1 - a.t / 100), 2); }); });
        var tot = 0, lignes = x.map(function (a) { var v = r2(a.P * (1 - a.t / 100)); tot += v; return a.o + " : " + eur(a.P) + " × " + dec(1 - a.t / 100) + " = " + eur(v); });
        tot = r2(tot);
        var sansRed = r2(x.reduce(function (s, a) { return s + a.P; }, 0));
        return {
          enonce: "<p>Léo achète pendant les soldes :</p><ul>" + x.map(function (a) { return "<li>" + a.o + " à " + eur(a.P) + ", " + a.s + " à −" + pc(a.t) + "</li>"; }).join("") + "</ul><p>Combien paie-t-il en tout ?</p>",
          champs: [{ k: "num", pre: "Total :", post: "€", ans: tot, tol: 0.001, p: [{ v: sansRed, m: "C'est le total sans les réductions." }, { v: r2(x.reduce(function (s, a) { return s + a.P * a.t / 100; }, 0)), m: "C'est l'économie réalisée. On demande ce que Léo paie." }] }],
          correction: "<p>" + lignes.join("<br>") + "</p><p>Total : <b>" + eur(tot) + "</b>.</p>"
        };
      } },

    { id: "C2", c: 3, titre: "Quelle offre choisir ?",
      gen: function () {
        var x = tirer(function () { return { P: U.pick([60, 80, 120, 150, 90, 200]), d: U.pick([20, 25, 30, 35, 40]) }; }, function (x) {
          var a = x.P * 0.7, b = x.P * 0.8 * 0.9, c = x.P - x.d, m = Math.min(a, b, c);
          return [a, b, c].filter(function (v) { return Math.abs(v - m) < 0.01; }).length === 1 && propre(b, 2);
        });
        var a = r2(x.P * 0.7), b = r2(x.P * 0.72), c = r2(x.P - x.d), m = Math.min(a, b, c);
        var noms = ["Magasin A", "Magasin B", "Magasin C"], vals = [a, b, c];
        return {
          enonce: "<p>Une tablette coûte " + eur(x.P) + " partout. Trois magasins font une offre :</p><ul><li><b>A</b> : −" + pc(30) + "</li><li><b>B</b> : −" + pc(20) + ", puis encore −" + pc(10) + " sur le nouveau prix</li><li><b>C</b> : un bon de réduction de " + eur(x.d) + "</li></ul>",
          champs: [
            { k: "choix", q: "Le moins cher est :", o: noms.map(function (n, i) { return vals[i] === m ? { t: n, ok: true } : { t: n, m: "Calcule le prix dans chaque magasin, puis compare." }; }) },
            { k: "num", pre: "Prix le plus bas :", post: "€", ans: m, tol: 0.001 }
          ],
          correction: "<p>A : " + eur(x.P) + " × 0,7 = " + eur(a) + ".</p><p>B : " + eur(x.P) + " × 0,8 × 0,9 = " + eur(b) + ". Attention, ce n'est pas −30 % !</p><p>C : " + eur(x.P) + " − " + eur(x.d) + " = " + eur(c) + ".</p><p>Le moins cher : <b>" + noms[vals.indexOf(m)] + ", à " + eur(m) + "</b>.</p>"
        };
      } },

    { id: "C3", c: 3, titre: "Le sondage du collège",
      gen: function () {
        var x = tirer(function () { return { N: U.pick([240, 300, 400, 500, 360, 600]), a: U.pick([30, 40, 45, 55, 60, 65]), b: U.pick([20, 25, 40, 50, 75]) }; },
          function (x) { var r = x.N * (1 - x.a / 100); return propre(r, 0) && propre(r * x.b / 100, 0) && propre(r * x.b / 100 / x.N * 100, 2); });
        var bus = x.N * x.a / 100, autres = x.N - bus, pied = autres * x.b / 100, pp = U.r(pied / x.N * 100, 2);
        return {
          enonce: "<p>On a interrogé " + fr(x.N) + " élèves d'un collège. " + pc(x.a) + " viennent en bus. Parmi les autres, " + pc(x.b) + " viennent à pied.</p>",
          champs: [
            { k: "num", pre: "Élèves à pied :", ans: pied, p: [{ v: x.N * x.b / 100, m: "Les " + pc(x.b) + " portent sur les élèves qui ne viennent pas en bus, pas sur les " + fr(x.N) + "." }, { v: autres, m: "Ce sont tous les élèves qui ne viennent pas en bus. Il reste à prendre " + pc(x.b) + "." }] },
            { k: "num", pre: "Pourcentage des " + fr(x.N) + " élèves :", post: "%", ans: pp, tol: 0.001, p: [{ v: x.b, m: pc(x.b) + ", c'est la part parmi les élèves qui ne prennent pas le bus. On demande la part parmi tous les élèves." }] }
          ],
          correction: "<p>En bus : " + dec(x.a / 100) + " × " + fr(x.N) + " = " + fr(bus) + ". Les autres : " + fr(x.N) + " − " + fr(bus) + " = " + fr(autres) + ".</p><p>À pied : " + dec(x.b / 100) + " × " + fr(autres) + " = <b>" + fr(pied) + " élèves</b>.</p><p>Part de tous les élèves : " + fr(pied) + " ÷ " + fr(x.N) + " × 100 = <b>" + pc(pp) + "</b>.</p>"
        };
      } },

    { id: "C4", c: 3, titre: "L'abonnement augmente",
      gen: function () {
        var c = U.pick([[8.99, 10.99, "de musique"], [11.99, 13.49, "de streaming"], [5.99, 6.99, "de jeux"], [17.99, 19.99, "de téléphone"], [9.99, 12.99, "de streaming"], [2.99, 3.49, "de stockage en ligne"]]);
        var ex = (c[1] - c[0]) / c[0] * 100, res = U.r(ex, 1);
        return {
          enonce: "<p>Un abonnement " + c[2] + " passe de " + eur(c[0]) + " à " + eur(c[1]) + " par mois.</p><p>De quel pourcentage augmente-t-il ? Arrondis au dixième.</p>",
          champs: [{ k: "num", pre: "Hausse :", post: "%", ans: res, tol: 0.001, arr: 1, exact: ex, p: [{ v: r2(c[1] - c[0]), m: "C'est l'augmentation en euros. Divise-la par l'ancien prix, puis × 100." }, { v: U.r((c[1] - c[0]) / c[1] * 100, 1), tol: 0.06, m: "On divise par l'ancien prix (la valeur de départ), pas par le nouveau." }] }],
          correction: "<p>Hausse en euros : " + eur(c[1]) + " − " + eur(c[0]) + " = " + eur(r2(c[1] - c[0])) + ".</p><p>En pourcentage : " + fr(r2(c[1] - c[0])) + " ÷ " + fr(c[0]) + " × 100 ≈ <b>" + pc(res, 1) + "</b>.</p>"
        };
      } },

    { id: "C5", c: 3, titre: "Le prix barré",
      gen: function () {
        var x = tirer(function () { return { P: U.pick([45, 60, 75, 90, 120, 150, 39, 59]), t: U.pick([20, 25, 30, 40, 50, 15]) }; }, function (x) { return propre(x.P * (1 - x.t / 100), 2); });
        var s = r2(x.P * (1 - x.t / 100)), e = r2(x.P - s);
        return {
          enonce: "<p>Sur une étiquette, le prix de départ est effacé. On lit seulement : <b>−" + pc(x.t) + "</b> et <b>prix soldé " + eur(s) + "</b>.</p>",
          champs: [
            { k: "num", pre: "Prix de départ :", post: "€", ans: x.P, tol: 0.001, p: [{ v: r2(s * (1 + x.t / 100)), m: "Ajouter " + pc(x.t) + " au prix soldé ne suffit pas : les " + pc(x.t) + " portaient sur le prix de départ." }] },
            { k: "num", pre: "Économie réalisée :", post: "€", ans: e, tol: 0.001, p: [{ v: r2(s * x.t / 100), m: "La réduction se calcule sur le prix de départ, pas sur le prix soldé." }] }
          ],
          correction: "<p>Le prix soldé est " + pc(100 - x.t) + " du prix de départ : prix de départ = " + fr(s) + " ÷ " + dec(1 - x.t / 100) + " = <b>" + eur(x.P) + "</b>.</p><p>Économie : " + eur(x.P) + " − " + eur(s) + " = <b>" + eur(e) + "</b>.</p>"
        };
      } },

    { id: "C6", c: 3, titre: "L'addition du restaurant",
      gen: function () {
        var x = tirer(function () { return { HT: U.pick([40, 56, 64, 72, 85, 120, 90]), n: U.pick([2, 4, 5]) }; }, function (x) { return propre(x.HT * 1.1, 2) && propre(x.HT * 1.1 / x.n, 2); });
        var T = r2(x.HT * 1.1);
        return {
          enonce: "<p>Au restaurant, " + x.n + " amis paient une addition de " + eur(T) + " TTC. La TVA du restaurant est de 10 %.</p>",
          champs: [
            { k: "num", pre: "Prix HT :", post: "€", ans: x.HT, tol: 0.001, p: [{ v: r2(T * 0.9), m: "Retirer 10 % du TTC ne redonne pas le HT : la TVA est 10 % du HT. On divise donc par 1,1." }] },
            { k: "num", pre: "Part de chacun (TTC) :", post: "€", ans: r2(T / x.n), tol: 0.001, p: [{ v: r2(x.HT / x.n), m: "Chacun paie sa part du prix TTC, pas du prix HT." }] }
          ],
          correction: "<p>HT × 1,1 = " + fr(T) + ", donc HT = " + fr(T) + " ÷ 1,1 = <b>" + eur(x.HT) + "</b>.</p><p>Chacun paie " + eur(T) + " ÷ " + x.n + " = <b>" + eur(r2(T / x.n)) + "</b>.</p>"
        };
      } },

    { id: "C7", c: 3, titre: "La batterie du téléphone",
      gen: function () {
        var x = tirer(function () { return { s: U.pick([100, 90, 85, 80, 75]), e: U.pick([20, 15, 10, 5]), r: U.pick([0.5, 1.5, 2, 2.5, 0.75]) }; }, function (x) { return propre((x.s - x.e) / x.r, 0); });
        var res = (x.s - x.e) / x.r;
        return {
          enonce: "<p>Ta batterie est à " + pc(x.s) + ". Un jeu vidéo la vide de " + pc(x.r) + " par minute.</p><p>Au bout de combien de minutes sera-t-elle à " + pc(x.e) + " ?</p>",
          champs: [{ k: "num", pre: "Durée :", post: "min", ans: res, p: [{ v: x.s / x.r, m: "Ça, c'est le temps pour la vider complètement. On s'arrête à " + pc(x.e) + "." }, { v: U.r(x.e / x.r, 6), m: "Calcule d'abord combien de % la batterie doit perdre." }] }],
          correction: "<p>La batterie doit perdre " + fr(x.s) + " − " + fr(x.e) + " = " + pc(x.s - x.e) + ".</p><p>À " + pc(x.r) + " par minute : " + fr(x.s - x.e) + " ÷ " + fr(x.r) + " = <b>" + fr(res) + " minutes</b>.</p><p class=\"cor-note\">Ici, les pourcentages se soustraient : ils portent tous sur la même batterie pleine.</p>"
        };
      } },

    { id: "C8", c: 3, cahier: true, titre: "Le voyage scolaire",
      gen: function () {
        var x = tirer(function () { return { C: U.pick([9600, 12000, 8400, 10800, 7200]), a: U.pick([20, 25, 30, 15]), F: U.pick([1200, 1500, 1800, 900]), n: U.pick([48, 50, 60, 40]) }; },
          function (x) { var r = x.C * (1 - x.a / 100) - x.F; return r > 0 && propre(x.C * x.a / 100, 0) && propre(r / x.n, 2); });
        var aide = x.C * x.a / 100, reste = x.C - aide - x.F, part = r2(reste / x.n);
        return {
          champs: [U.n("Chaque élève paie", part, "€"), U.n("Part des familles (au dixième) :", U.r(reste / x.C * 100, 1), "%", { arr: 1, exact: reste / x.C * 100, tol: 0.001 })],
          enonce: "<p>Un voyage scolaire coûte " + eur(x.C) + " en tout. La région en paie " + pc(x.a) + ". Le collège donne " + eur(x.F) + ". Le reste est partagé entre les " + x.n + " élèves.</p><p>Combien chaque élève paie-t-il ? Quel pourcentage du coût total les familles paient-elles ? Rédige ta réponse.</p>",
          indice: "Trois étapes : la part de la région, ce qui reste après les deux aides, puis le partage.",
          correction: U.redac(["Région : " + dec(x.a / 100) + " × " + fr(x.C) + " = " + fr(aide) + " €.", "Reste : " + fr(x.C) + " − " + fr(aide) + " − " + fr(x.F) + " = " + fr(reste) + " €.", "Par élève : " + fr(reste) + " ÷ " + x.n + " = " + eur(part) + ".", "Familles : " + fr(reste) + " ÷ " + fr(x.C) + " × 100 ≈ " + fr(U.r(reste / x.C * 100, 1)) + " %.", "Chaque élève paie " + eur(part) + ", soit environ " + pc(U.r(reste / x.C * 100, 1), 1) + " du coût total pour les familles."])
        };
      } },

    /* =================== CEINTURE NOIRE : défi =================== */
    { id: "N1", c: 4, titre: "Les champignons qui sèchent",
      gen: function () {
        var c = U.pick([[10, 99, 98, 5], [20, 99, 98, 10], [50, 98, 96, 25], [6, 99, 97, 2], [12, 95, 90, 6], [30, 96, 94, 20]]);
        return {
          enonce: "<p>On récolte " + fr(c[0]) + " kg de champignons frais. Ils contiennent " + pc(c[1]) + " d'eau.</p><p>On les fait sécher : ils ne contiennent plus que " + pc(c[2]) + " d'eau.</p><p>Quelle est leur masse maintenant ?</p>",
          champs: [{ k: "num", pre: "Masse :", post: "kg", ans: c[3], tol: 0.001, p: [{ v: U.r(c[0] * (1 - (c[1] - c[2]) / 100), 6), m: "Ce n'est pas la masse qui baisse de " + pc(c[1] - c[2]) + ". Cherche ce qui ne change pas quand on sèche." }, { v: U.r(c[0] * c[2] / 100, 6), m: "Cherche d'abord la masse de « matière sèche » : elle ne change pas." }] }],
          indice: "La matière sèche (tout sauf l'eau) ne change pas. Au début, c'est " + pc(100 - c[1]) + " de la masse. Après, c'est " + pc(100 - c[2]) + ".",
          correction: "<p>Matière sèche : " + pc(100 - c[1]) + " de " + fr(c[0]) + " kg = " + fr(U.r(c[0] * (100 - c[1]) / 100, 6)) + " kg. Elle ne change pas.</p><p>Après séchage, elle représente " + pc(100 - c[2]) + " de la nouvelle masse : nouvelle masse = " + fr(U.r(c[0] * (100 - c[1]) / 100, 6)) + " ÷ " + dec((100 - c[2]) / 100) + " = <b>" + fr(c[3]) + " kg</b>.</p><p>Surprenant : en perdant à peine quelques points d'eau, la masse a beaucoup diminué !</p>"
        };
      } },

    { id: "N2", c: 4, titre: "Revenir au départ",
      gen: function () {
        var t = U.pick([25, 50, 100, 20, 60, 150]), ex = t / (100 + t) * 100, res = U.r(ex, 1);
        return {
          enonce: "<p>Un prix augmente de " + pc(t) + ".</p><p>De quel pourcentage doit-il baisser pour revenir à sa valeur de départ ? Arrondis au dixième si besoin.</p>",
          champs: [{ k: "num", pre: "Baisse :", post: "%", ans: res, tol: 0.001, arr: 1, exact: ex, p: [{ v: t, m: "C'est le piège ! La baisse porte sur un prix plus grand : il faut un pourcentage plus petit." }] }],
          indice: "Essaie avec un prix de départ de 100 €.",
          correction: "<p>Avec 100 € : après la hausse, le prix est " + fr(100 + t) + " €. Il faut retirer " + fr(t) + " € à " + fr(100 + t) + " €.</p><p>" + fr(t) + " ÷ " + fr(100 + t) + " × 100 " + (propre(ex, 1) ? "= " : "≈ ") + "<b>" + pc(res, 1) + "</b>.</p>"
        };
      } },

    { id: "N3", c: 4, titre: "Sous la moitié",
      gen: function () {
        var t = U.pick([5, 10, 15, 20, 25, 30]), k = 1 - t / 100, v = 1, n = 0;
        while (v >= 0.5) { v *= k; n++; }
        return {
          enonce: "<p>Chaque semaine, un magasin baisse le prix d'un manteau de " + pc(t) + " (sur le prix de la semaine précédente).</p><p>Au bout de combien de semaines le prix sera-t-il, pour la première fois, inférieur à la moitié du prix de départ ?</p>",
          champs: [{ k: "num", pre: "Au bout de", post: "semaines", ans: n, p: [{ v: Math.ceil(50 / t), m: "Les baisses ne s'ajoutent pas : chaque semaine, on multiplie par " + dec(k) + "." }] }],
          indice: "Le prix de départ n'est pas donné : prends 100 €, puis multiplie par " + dec(k) + " semaine après semaine.",
          correction: "<p>Avec un prix de départ de 100 €, on multiplie par " + dec(k) + " chaque semaine :</p><p>" + (function () { var s = [], w = 100; for (var i = 1; i <= n; i++) { w *= k; s.push("semaine " + i + " : " + fr(U.r(w, 2)) + " €"); } return s.join(" ; "); })() + ".</p><p>Le prix passe sous 50 € au bout de <b>" + n + " semaines</b>.</p>"
        };
      } },

    { id: "N4", c: 4, titre: "Le club de sport",
      gen: function () {
        var x = tirer(function () { return { f: U.pick([40, 45, 55, 60, 30, 70]), a: U.pick([20, 30, 40, 50, 60]), b: U.pick([10, 20, 30, 50, 70, 80]) }; },
          function (x) { return x.a !== x.b && Math.abs((x.a + x.b) / 2 - (x.f * x.a + (100 - x.f) * x.b) / 100) > 0.5 && propre((x.f * x.a + (100 - x.f) * x.b) / 100, 2); });
        var res = U.r((x.f * x.a + (100 - x.f) * x.b) / 100, 2);
        return {
          enonce: "<p>Dans un collège, " + pc(x.f) + " des élèves sont des filles. " + pc(x.a) + " des filles et " + pc(x.b) + " des garçons sont inscrits au club de sport.</p><p>Quel pourcentage des élèves du collège est inscrit au club ?</p>",
          champs: [{ k: "num", ans: res, post: "%", tol: 0.001, p: [{ v: U.r((x.a + x.b) / 2, 2), m: "La moyenne des deux pourcentages ne marche que si filles et garçons sont aussi nombreux." }, { v: x.a + x.b, m: "On n'additionne pas des pourcentages qui portent sur des groupes différents." }] }],
          indice: "Imagine un collège de 100 élèves : combien de filles ? Combien de filles au club ? Puis les garçons.",
          correction: "<p>Sur 100 élèves : " + fr(x.f) + " filles et " + fr(100 - x.f) + " garçons.</p><p>Filles au club : " + dec(x.a / 100) + " × " + fr(x.f) + " = " + fr(U.r(x.f * x.a / 100, 6)) + ". Garçons au club : " + dec(x.b / 100) + " × " + fr(100 - x.f) + " = " + fr(U.r((100 - x.f) * x.b / 100, 6)) + ".</p><p>En tout : " + fr(res) + " élèves sur 100, soit <b>" + pc(res) + "</b>.</p>"
        };
      } },

    { id: "N5", c: 4, titre: "Remonter le temps",
      gen: function () {
        var x = tirer(function () { return { P: U.pick([50, 80, 100, 120, 150, 200, 250]), a: U.pick([10, 20, 25, 50]), b: U.pick([10, 20, 25, 40]) }; },
          function (x) { return propre(x.P * (1 + x.a / 100) * (1 - x.b / 100), 2); });
        var F = r2(x.P * (1 + x.a / 100) * (1 - x.b / 100)), k = U.r((1 + x.a / 100) * (1 - x.b / 100), 6);
        return {
          enonce: "<p>Le prix d'un vélo a augmenté de " + pc(x.a) + ", puis a baissé de " + pc(x.b) + ". Il coûte maintenant " + eur(F) + ".</p><p>Quel était son prix au départ ?</p>",
          champs: [{ k: "num", pre: "Prix de départ :", post: "€", ans: x.P, tol: 0.001, p: [{ v: r2(F * (1 - x.a / 100) * (1 + x.b / 100)), m: "On ne défait pas une évolution en appliquant le pourcentage inverse. Cherche le coefficient global, puis divise." }, { v: r2(F / (1 + (x.a - x.b) / 100)), m: "Les taux ne s'ajoutent pas : multiplie les coefficients." }] }],
          correction: "<p>Coefficient global : " + dec(1 + x.a / 100) + " × " + dec(1 - x.b / 100) + " = " + dec(k) + ".</p><p>Prix de départ × " + dec(k) + " = " + fr(F) + ", donc prix de départ = " + fr(F) + " ÷ " + dec(k) + " = <b>" + eur(x.P) + "</b>.</p>"
        };
      } },

    { id: "N6", c: 4, titre: "D'abord la TVA ou la réduction ?",
      gen: function () {
        var x = tirer(function () { return { HT: U.pick([50, 80, 100, 150, 200, 250]), t: U.pick([10, 20, 25, 30]) }; }, function (x) { return propre(x.HT * 1.2 * (1 - x.t / 100), 2); });
        var res = r2(x.HT * 1.2 * (1 - x.t / 100));
        return {
          enonce: "<p>Un vélo coûte " + eur(x.HT) + " HT. Il faut ajouter la TVA de 20 % et appliquer une réduction de " + pc(x.t) + ".</p><p>Le client préfère qu'on applique d'abord la réduction, puis la TVA. Le vendeur préfère l'inverse.</p>",
          champs: [
            { k: "choix", q: "Quel ordre est le plus avantageux pour le client ?", o: [{ t: "Ça ne change rien", ok: true }, { t: "D'abord la réduction", m: "Calcule les deux prix : compare-les." }, { t: "D'abord la TVA", m: "Calcule les deux prix : compare-les." }] },
            { k: "num", pre: "Prix payé :", post: "€", ans: res, tol: 0.001, p: [{ v: r2(x.HT * (1 + 0.2 - x.t / 100)), m: "Les pourcentages ne s'ajoutent pas : on multiplie par deux coefficients." }] }
          ],
          correction: "<p>Réduction puis TVA : " + fr(x.HT) + " × " + dec(1 - x.t / 100) + " × 1,2 = " + eur(res) + ".</p><p>TVA puis réduction : " + fr(x.HT) + " × 1,2 × " + dec(1 - x.t / 100) + " = " + eur(res) + ".</p><p><b>Ça ne change rien</b> : on multiplie par les mêmes coefficients, et l'ordre d'une multiplication ne change pas le résultat. Prix payé : <b>" + eur(res) + "</b>.</p>"
        };
      } },

    { id: "N7", c: 4, cahier: true, titre: "Toujours perdant",
      champs: [U.n("Hausse de 10 %, puis baisse de 10 % : le prix est multiplié par", 0.99), U.q("Pourquoi le prix final est-il toujours plus petit ?", "La baisse porte sur un prix plus grand", ["Le pourcentage de la baisse est plus grand", "Je l'ai vérifié sur un exemple"])],
          enonce: "<p>Montre que si on augmente un prix d'un pourcentage, puis qu'on le baisse du même pourcentage, on obtient toujours un prix plus petit que le prix de départ.</p><p>Ta preuve doit marcher pour n'importe quel prix et n'importe quel pourcentage (pas seulement un exemple). Rédige-la dans ton cahier.</p>",
      indice: "Compare ce que la hausse ajoute et ce que la baisse retire. Sur quel prix porte chacune ?",
      correction: U.redac(["Appelons P le prix de départ et t le pourcentage.", "La hausse ajoute t % de P.", "Après la hausse, le prix est plus grand que P.", "La baisse retire t % de ce nouveau prix, plus grand que P.", "Donc elle retire plus que ce que la hausse a ajouté.", "Le prix final est donc toujours plus petit que P."]) +
        '<p class="cor-note">Avec les coefficients : 1,1 × 0,9 = 0,99 ; 1,2 × 0,8 = 0,96 ; 1,5 × 0,5 = 0,75… Le produit est toujours plus petit que 1. Un exemple ne suffit pas pour prouver, mais il aide à comprendre.</p>' }
  ];

  EXO.chapitre("4e-ch1", { exos: exos });
})();
