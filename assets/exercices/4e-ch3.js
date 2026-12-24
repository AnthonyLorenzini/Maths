/* =========================================================
   4e · Chapitre 3 · Divisibilité et nombres premiers — exercices de la page « Exercices »
   (moteur et mode d'emploi : assets/exercices.js)
   Ceintures : 0 blanche · 1 jaune · 2 verte · 3 bleue · 4 noire
   Notions des séances : diviseurs et multiples, critères de divisibilité, nombres premiers,
   décomposition en facteurs premiers (avec puissances), fractions irréductibles,
   problèmes de répartition (plus grand nombre de lots = produit des facteurs communs).
   Une décomposition se saisit par ses exposants (un champ par nombre premier).
   ========================================================= */
(function () {
  "use strict";
  var U = EXO.U, G = U.G, fr = U.fr;
  var PREM = G("nombre-premier", "nombre premier"), DIV = G("diviseur", "diviseur"), MUL = G("multiple", "multiple"),
      DEC = G("decomposition", "décomposition"), FP = G("facteur-premier", "facteurs premiers"), IRR = G("irreductible", "irréductible"),
      DIVC = G("diviseur-commun", "diviseur commun"), CRIT = G("critere-div", "critères de divisibilité"), CP = G("carre-parfait", "carré parfait");

  /* ---------- arithmétique ---------- */
  var PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
  function premier(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
  function pgcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function ppcm(a, b) { return a / pgcd(a, b) * b; }
  function diviseurs(n) { var r = []; for (var d = 1; d <= n; d++) if (n % d === 0) r.push(d); return r; }
  function ppd(n) { for (var d = 2; d <= n; d++) if (n % d === 0) return d; return n; }   // plus petit diviseur > 1
  /* décomposition : [[2, 3], [3, 1], [5, 1]] */
  function decomp(n) { var r = []; for (var p = 2; n > 1; p++) { var e = 0; while (n % p === 0) { n /= p; e++; } if (e) r.push([p, e]); } return r; }
  function expo(n, p) { var e = 0; while (n % p === 0) { n /= p; e++; } return e; }
  var SUP = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  /* « 2³ × 3 × 5 » (avec puissances) ou « 2 × 2 × 2 × 3 × 5 » (long) */
  function ecr(n, long) {
    if (n === 1) return "1";
    return decomp(n).map(function (f) {
      if (long) { var t = []; for (var i = 0; i < f[1]; i++) t.push(f[0]); return t.join(" × "); }
      return f[0] + (f[1] > 1 ? SUP[f[1]] : "");
    }).join(" × ");
  }
  /* la cascade de divisions, en lignes « 60 ÷ 2 = 30 » */
  function cascade(n) {
    var l = [];
    while (n > 1) { var p = ppd(n); l.push(fr(n) + " ÷ " + p + " = " + fr(n / p)); n /= p; }
    return l;
  }
  function frac(a, b) { return '<span class="n">' + a + "</span>/<span class=\"n\">" + b + "</span>"; }
  /* ligne « exposants : 2 → 3 ; 3 → 0 … » pour les décompositions saisies par exposants */
  function lexp(n) { return '<p class="cor-note">Exposants : ' + [2, 3, 5, 7].map(function (p) { return p + " → " + expo(n, p); }).join(" ; ") + " (0 si le nombre premier n\'apparaît pas).</p>"; }
  function sans(p, ans) { return p.filter(function (z) { return Math.abs(z.v - ans) > 1e-6; }); }
  function tirer(f, ok) { for (var i = 0; i < 2000; i++) { var x = f(); if (ok(x)) return x; } return f(); }
  function heure(m) { var h = Math.floor(m / 60) % 24, r = m % 60; return '<span class="n">' + h + "</span>&nbsp;h&nbsp;" + '<span class="n">' + (r < 10 ? "0" : "") + r + "</span>"; }
  function oui(b, mOui, mNon) {
    return [b ? { t: "Oui", ok: true } : { t: "Oui", m: mOui }, b ? { t: "Non", m: mNon } : { t: "Non", ok: true }];
  }
  /* nombre fabriqué à partir d'exposants : { 2: a, 3: b, … } */
  function fab(o) { var n = 1; for (var p in o) n *= Math.pow(+p, o[p]); return n; }

  var exos = [

    /* =================== CEINTURE BLANCHE : appliquer directement la définition =================== */
    { id: "B1", c: 0, titre: "Divisible par 2, 3, 5 ?",
      gen: function () {
        var n = tirer(function () { return U.rnd(100, 999); }, function (n) { var k = (n % 2 === 0) + (n % 3 === 0) + (n % 5 === 0); return k >= 1 && k <= 2; });
        var s = String(n).split("").reduce(function (a, c) { return a + (+c); }, 0), u = n % 10;
        return {
          enonce: "<p>Utilise les " + CRIT + ". Le nombre " + fr(n) + " est-il divisible…</p>",
          champs: [
            { k: "choix", q: "… par 2 ?", o: oui(n % 2 === 0, "Un nombre divisible par 2 se termine par 0, 2, 4, 6 ou 8.", "Il se termine par " + u + " : c'est un nombre pair.") },
            { k: "choix", q: "… par 3 ?", o: oui(n % 3 === 0, "Calcule la somme de ses chiffres : est-elle dans la table de 3 ?", "Calcule la somme de ses chiffres : " + s + " est dans la table de 3.") },
            { k: "choix", q: "… par 5 ?", o: oui(n % 5 === 0, "Un nombre divisible par 5 se termine par 0 ou 5.", "Il se termine par " + u + ".") }
          ],
          correction: "<p>Par 2 : il se termine par " + u + " → <b>" + (n % 2 ? "non" : "oui") + "</b>.</p><p>Par 3 : la somme des chiffres vaut " + s + " → <b>" + (n % 3 ? "non" : "oui") + "</b>.</p><p>Par 5 : il se termine par " + u + " → <b>" + (n % 5 ? "non" : "oui") + "</b>.</p>"
        };
      } },

    { id: "B2", c: 0, titre: "Premier ou pas ?",
      gen: function () {
        var p = Math.random() < 0.4, n = tirer(function () { return U.rnd(21, 99); }, function (n) { return premier(n) === p && (p || ppd(n) >= 3); });
        var d = ppd(n);
        return {
          enonce: "<p>Le nombre " + fr(n) + " est-il un " + PREM + " ?</p><p>Pour le savoir, cherche son plus petit " + DIV + " autre que 1.</p>",
          champs: [
            { k: "num", pre: "Plus petit diviseur autre que 1 :", ans: d, p: sans([{ v: 1, m: "On cherche un diviseur autre que 1 : essaie 2, puis 3, puis 5, puis 7." }], d) },
            { k: "choix", q: fr(n) + " est-il premier ?", o: oui(p, "Il a un diviseur autre que 1 et lui-même : " + d + ".", "Il n'est divisible ni par 2, ni par 3, ni par 5, ni par 7.") }
          ],
          indice: "Teste 2, 3, 5 puis 7. Si aucun ne marche, le nombre (inférieur à 100) est premier.",
          correction: p ? "<p>" + fr(n) + " n'est divisible ni par 2, ni par 3, ni par 5, ni par 7 : son plus petit diviseur autre que 1 est <b>" + fr(n) + "</b> lui-même.</p><p>Il n'a que deux diviseurs : <b>il est premier</b>.</p>"
            : "<p>" + fr(n) + " = " + d + " × " + fr(n / d) + " : son plus petit diviseur autre que 1 est <b>" + d + "</b>.</p><p>Il a au moins trois diviseurs (1, " + d + " et " + fr(n) + ") : <b>il n'est pas premier</b>.</p>"
        };
      } },

    { id: "B3", c: 0, titre: "Tous les diviseurs",
      gen: function () {
        var n = U.pick([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50]), D = diviseurs(n);
        var paires = []; for (var i = 0; i < D.length && D[i] * D[i] <= n; i++) paires.push(D[i] + " × " + (n / D[i]));
        return {
          enonce: "<p>Écris tous les " + G("diviseur", "diviseurs") + " de " + fr(n) + " dans ton cahier, puis compte-les.</p>",
          champs: [{ k: "num", pre: "Nombre de diviseurs :", ans: D.length, p: [{ v: D.length - 2, m: "N'oublie pas 1 et " + n + " : ce sont aussi des diviseurs." }, { v: D.length - 1, m: "Il en manque un : as-tu pensé à 1 et à " + n + " ?" }] }],
          indice: "Cherche-les par paires : 1 × " + n + ", 2 × …",
          correction: "<p>Par paires : " + paires.join(" ; ") + ".</p><p>Les diviseurs de " + fr(n) + " : " + D.join(", ") + ". Il y en a <b>" + D.length + "</b>.</p>"
        };
      } },

    { id: "B4", c: 0, titre: "Retrouver le nombre",
      gen: function () {
        var o = tirer(function () { return { 2: U.rnd(0, 4), 3: U.rnd(0, 2), 5: U.rnd(0, 2), 7: U.rnd(0, 1) }; },
          function (o) { var n = fab(o); return n >= 20 && n <= 900 && decomp(n).length >= 2 && (o[2] >= 2 || o[3] >= 2 || o[5] >= 2); });
        var n = fab(o), faux = 1;
        decomp(n).forEach(function (f) { faux *= f[1] > 1 ? f[0] * f[1] : f[0]; });
        return {
          enonce: "<p>Quel nombre a pour " + DEC + " en " + FP + " :</p><p style=\"text-align:center;font-size:1.25em\"><b>" + ecr(n) + "</b></p>",
          champs: [{ k: "num", pre: "Le nombre :", ans: n, p: sans([{ v: faux, m: "Attention aux puissances : 2³ = 2 × 2 × 2 = 8, et non 2 × 3." }], n) }],
          correction: "<p>" + ecr(n) + " = " + ecr(n, true) + " = <b>" + fr(n) + "</b>.</p>"
        };
      } },

    { id: "B5", c: 0, titre: "Diviseur ou multiple ?",
      gen: function () {
        var a = U.pick([3, 4, 6, 7, 8, 9, 12, 15]), k = U.rnd(3, 12), b = a * k, c = b + U.pick([1, 2, a > 4 ? 3 : 1]);
        var L = U.melange([
          [a + " est un diviseur de " + b + ".", true, b + " = " + a + " × " + k + "."],
          [b + " est un multiple de " + a + ".", true, b + " = " + a + " × " + k + " : il est dans la table de " + a + "."],
          [b + " est un diviseur de " + a + ".", false, "C'est l'inverse : " + a + " est un diviseur de " + b + "."],
          [c + " est un multiple de " + a + ".", false, c + " n'est pas dans la table de " + a + " : " + c + " ÷ " + a + " ne tombe pas juste."]
        ]).slice(0, 3);
        return {
          enonce: "<p>Vrai ou faux ? (" + G("diviseur", "diviseur") + ", " + MUL + ")</p>",
          champs: L.map(function (z) { return { k: "choix", q: z[0], o: [z[1] ? { t: "Vrai", ok: true } : { t: "Vrai", m: z[2] }, z[1] ? { t: "Faux", m: z[2] } : { t: "Faux", ok: true }] }; }),
          correction: L.map(function (z) { return "<p>" + z[0] + " <b>" + (z[1] ? "Vrai" : "Faux") + "</b> : " + z[2] + "</p>"; }).join("")
        };
      } },

    { id: "B6", c: 0, titre: "Les nombres premiers de la liste",
      gen: function () {
        var pieges = U.melange([1, 9, 15, 21, 27, 33, 39, 49, 51, 57, 87, 91]).slice(0, 4), vrais = U.melange([2, 3, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]).slice(0, U.rnd(2, 4));
        var L = U.melange(pieges.concat(vrais)), np = vrais.length;
        return {
          enonce: "<p>Combien de " + G("nombre-premier", "nombres premiers") + " y a-t-il dans cette liste ?</p><p style=\"text-align:center;font-size:1.15em\"><b>" + L.map(function (x) { return fr(x); }).join(" ; ") + "</b></p>",
          champs: [{ k: "num", pre: "Nombres premiers :", ans: np, p: sans([{ v: np + 1, m: "Attention : 1 n'est pas premier, et certains nombres impairs ne le sont pas non plus (pense à 3 et à 7)." }, { v: np + 2, m: "Méfie-toi des nombres impairs : teste 3 et 7." }], np) }],
          indice: "1 n'est pas premier. Un nombre impair peut ne pas être premier : 91 = 7 × 13.",
          correction: "<p>Premiers : <b>" + vrais.slice().sort(function (a, b) { return a - b; }).join(", ") + "</b>, soit <b>" + np + "</b>.</p><p>Pas premiers : " + pieges.sort(function (a, b) { return a - b; }).map(function (x) { return x === 1 ? "1 (un seul diviseur)" : x + " = " + ppd(x) + " × " + x / ppd(x); }).join(" ; ") + ".</p>"
        };
      } },

    { id: "B7", c: 0, titre: "Le facteur qui manque",
      gen: function () {
        var p = U.pick([3, 5, 7, 11, 13]), deb = U.pick([[2, 2], [2, 3], [2, 2, 2], [3, 3], [2, 5]]), m = deb.reduce(function (a, b) { return a * b; }, 1), n = m * p;
        return {
          enonce: "<p>Complète cette " + DEC + " en " + FP + " :</p><p style=\"text-align:center;font-size:1.25em\"><b>" + fr(n) + " = " + deb.join(" × ") + " × …</b></p>",
          champs: [{ k: "num", pre: "Le facteur manquant :", ans: p }],
          correction: "<p>" + deb.join(" × ") + " = " + m + " et " + fr(n) + " ÷ " + m + " = <b>" + p + "</b>, qui est bien premier.</p><p>" + fr(n) + " = " + deb.join(" × ") + " × " + p + " = " + ecr(n) + ".</p>"
        };
      } },

    { id: "B8", c: 0, cahier: true, titre: "Je justifie",
      gen: function () {
        var a = U.pick([91, 87, 57, 51, 69, 93, 77]), b = U.pick([89, 83, 79, 73, 67, 61, 59]), c = U.pick([95, 85, 65, 55]);
        var L = U.melange([a, b, c]);
        function just(n) { return premier(n) ? n + " n'est divisible ni par 2, ni par 3, ni par 5, ni par 7 : il est premier." : n + " = " + ppd(n) + " × " + n / ppd(n) + " : il a au moins trois diviseurs (1, " + ppd(n) + ", " + n + "), il n'est pas premier."; }
        return {
          champs: L.map(function (n) { return U.q(n + " est :", premier(n) ? "premier" : "pas premier", [premier(n) ? "pas premier" : "premier"], 1); }),
          enonce: "<p>Pour chaque nombre, dis s'il est premier. <b>Justifie</b> ta réponse dans ton cahier.</p><p style=\"text-align:center;font-size:1.2em\"><b>" + L.join(" ; ") + "</b></p>",
          indice: "Pour dire « non », un seul diviseur suffit (autre que 1 et le nombre). Pour dire « oui », il faut avoir testé 2, 3, 5 et 7.",
          correction: U.redac(L.map(just))
        };
      } },

    /* =================== CEINTURE JAUNE : une technique de calcul =================== */
    { id: "J1", c: 1, titre: "Je décompose",
      gen: function () {
        var o = tirer(function () { return { 2: U.rnd(0, 4), 3: U.rnd(0, 3), 5: U.rnd(0, 2), 7: U.rnd(0, 1) }; },
          function (o) { var n = fab(o); return n >= 40 && n <= 1000 && decomp(n).length >= 2; });
        var n = fab(o);
        return {
          enonce: "<p>Décompose " + fr(n) + " en produit de " + FP + ".</p><p>Écris l'exposant de chaque nombre premier (0 s'il n'apparaît pas) :</p><p style=\"text-align:center\">" + fr(n) + " = 2<sup>?</sup> × 3<sup>?</sup> × 5<sup>?</sup> × 7<sup>?</sup></p>",
          champs: [2, 3, 5, 7].map(function (p) {
            return { k: "num", pre: "Exposant de " + p + " :", ans: o[p], p: o[p] === 0 ? [{ v: 1, m: fr(n) + " n'est pas divisible par " + p + " : on écrit 0." }] : [] };
          }),
          indice: "Divise par 2 tant que c'est possible, puis par 3, puis par 5, puis par 7. Compte combien de fois tu as divisé par chacun.",
          correction: U.redac(cascade(n)) + "<p>Donc " + fr(n) + " = " + ecr(n, true) + " = <b>" + ecr(n) + "</b>.</p>" + lexp(n)
        };
      } },

    { id: "J2", c: 1, titre: "Un grand facteur premier",
      gen: function () {
        var g = U.pick([11, 13, 17, 19, 23, 29, 31]), m = U.pick([4, 6, 8, 9, 10, 12, 15, 18]), n = g * m;
        return {
          enonce: "<p>Décompose " + fr(n) + " en produit de " + FP + ".</p>",
          champs: [
            { k: "num", pre: "Le plus grand facteur premier :", ans: g, p: [{ v: g * ppd(m), m: g * ppd(m) + " n'est pas premier : continue à diviser." }] },
            { k: "num", pre: "Nombre de facteurs (en comptant les répétitions) :", ans: ecr(n, true).split("×").length }
          ],
          correction: U.redac(cascade(n)) + "<p>" + fr(n) + " = " + ecr(n, true) + " = <b>" + ecr(n) + "</b> : " + ecr(n, true).split("×").length + " facteurs, le plus grand est <b>" + g + "</b>.</p>"
        };
      } },

    { id: "J3", c: 1, titre: "Je simplifie une fraction",
      gen: function () {
        var x = tirer(function () { return { p: U.rnd(2, 9), q: U.rnd(2, 11), k: U.pick([6, 12, 15, 18, 14, 21, 10, 20]) }; },
          function (x) { return pgcd(x.p, x.q) === 1 && x.p < x.q && x.k * x.q < 200; });
        var a = x.p * x.k, b = x.q * x.k, c = ecr(x.k);
        return {
          enonce: "<p>Rends la " + G("fraction", "fraction") + " " + frac(a, b) + " " + IRR + ".</p>",
          champs: [
            { k: "num", pre: "Numérateur :", ans: x.p, p: [{ v: a / ppd(x.k), m: "Tu as simplifié une fois, mais ce n'est pas fini : il reste des facteurs communs." }] },
            { k: "num", pre: "Dénominateur :", ans: x.q, p: [{ v: b / ppd(x.k), m: "Il reste des facteurs communs : continue." }] }
          ],
          indice: "Décompose " + a + " et " + b + ", puis barre les facteurs premiers communs.",
          correction: "<p>" + a + " = " + ecr(a) + " et " + b + " = " + ecr(b) + ".</p><p>Facteurs communs : " + c + " = " + x.k + ".</p><p>" + frac(a, b) + " = <b>" + frac(x.p, x.q) + "</b>.</p>"
        };
      } },

    { id: "J4", c: 1, titre: "Irréductible ?",
      gen: function () {
        var irr = Math.random() < 0.45;
        var x = tirer(function () { return { a: U.rnd(10, 99), b: U.rnd(10, 99) }; },
          function (x) { var g = pgcd(x.a, x.b); return x.a < x.b && (irr ? g === 1 && x.a % 2 + x.b % 2 >= 1 && !premier(x.a) && !premier(x.b) : g >= 5 && premier(g)); });
        var g = pgcd(x.a, x.b);
        return {
          enonce: "<p>La fraction " + frac(x.a, x.b) + " est-elle " + IRR + " ? Si non, simplifie-la.</p>",
          champs: [
            { k: "choix", q: "Irréductible ?", o: oui(irr, "Cherche : " + x.a + " et " + x.b + " ont-ils un facteur premier commun ?", "Ils ont un facteur commun : cherche plus loin que 2, 3 et 5.") },
            { k: "num", pre: "Fraction irréductible : numérateur", ans: x.a / g },
            { k: "num", pre: "dénominateur", ans: x.b / g }
          ],
          correction: "<p>" + x.a + " = " + ecr(x.a) + " et " + x.b + " = " + ecr(x.b) + ".</p>" +
            (irr ? "<p>Aucun facteur premier commun : la fraction <b>est déjà irréductible</b>. On garde " + frac(x.a, x.b) + ".</p>"
              : "<p>Facteur commun : " + g + ". <b>Pas irréductible</b> : " + frac(x.a, x.b) + " = <b>" + frac(x.a / g, x.b / g) + "</b>.</p>")
        };
      } },

    { id: "J5", c: 1, titre: "Le plus grand diviseur commun",
      gen: function () {
        var x = tirer(function () { return { a: U.rnd(12, 120), b: U.rnd(12, 120) }; }, function (x) { var g = pgcd(x.a, x.b); return x.a !== x.b && g >= 6 && decomp(g).length >= 2 && x.a % x.b && x.b % x.a; });
        var g = pgcd(x.a, x.b);
        return {
          enonce: "<p>Quel est le plus grand nombre qui divise à la fois " + fr(x.a) + " et " + fr(x.b) + " ?</p>",
          champs: [{ k: "num", ans: g, p: sans([{ v: ppd(g), m: "C'est un diviseur commun, mais pas le plus grand : multiplie tous les facteurs premiers communs." }, { v: x.a * x.b, m: "Ça, c'est un multiple commun. On cherche un diviseur commun." }], g) }],
          indice: "Décompose les deux nombres, puis multiplie les facteurs premiers qu'ils ont en commun.",
          correction: "<p>" + fr(x.a) + " = " + ecr(x.a, true) + " et " + fr(x.b) + " = " + ecr(x.b, true) + ".</p><p>Facteurs communs : " + ecr(g, true) + " = <b>" + g + "</b>.</p>"
        };
      } },

    { id: "J6", c: 1, titre: "La fraction à trou",
      gen: function () {
        var x = tirer(function () { return { p: U.rnd(1, 7), q: U.rnd(2, 9), k: U.rnd(3, 9), j: U.rnd(2, 5) }; },
          function (x) { return pgcd(x.p, x.q) === 1 && x.p < x.q && x.k !== x.j; });
        var a = x.p * x.k, b = x.q * x.k, c = x.q * x.j;
        return {
          enonce: "<p>Complète pour que les fractions soient égales :</p><p style=\"text-align:center;font-size:1.25em\"><b>" + frac(a, b) + " = ? / " + c + "</b></p>",
          champs: [{ k: "num", pre: "? =", ans: x.p * x.j, p: [{ v: a - (b - c), m: "On n'ajoute pas et on ne retranche pas : on simplifie ou on multiplie haut et bas par le même nombre." }] }],
          indice: "Rends d'abord " + frac(a, b) + " irréductible.",
          correction: "<p>" + frac(a, b) + " = " + frac(x.p, x.q) + " (on simplifie par " + x.k + ").</p><p>" + x.q + " × " + x.j + " = " + c + ", donc " + frac(x.p, x.q) + " = " + frac(x.p * x.j, c) + " : <b>? = " + x.p * x.j + "</b>.</p>"
        };
      } },

    { id: "J7", c: 1, titre: "La décomposition d'un produit",
      gen: function () {
        var a = U.pick([12, 18, 20, 28, 45, 50, 24]), b = U.pick([6, 15, 14, 21, 35, 10, 9]), n = a * b;
        return {
          enonce: "<p>On sait que " + fr(a) + " = " + ecr(a) + " et " + fr(b) + " = " + ecr(b) + ".</p><p>Sans calculer " + fr(a) + " × " + fr(b) + ", donne la " + DEC + " du produit : 2<sup>?</sup> × 3<sup>?</sup> × 5<sup>?</sup> × 7<sup>?</sup></p>",
          champs: [2, 3, 5, 7].map(function (p) { return { k: "num", pre: "Exposant de " + p + " :", ans: expo(n, p), p: sans([{ v: Math.max(expo(a, p), expo(b, p)), m: "Les facteurs des deux nombres s'ajoutent : on les compte tous." }], expo(n, p)) }; }),
          indice: "Écris les deux décompositions l'une à côté de l'autre, et compte chaque nombre premier.",
          correction: "<p>" + fr(a) + " × " + fr(b) + " = " + ecr(a, true) + " × " + ecr(b, true) + " = <b>" + ecr(n) + "</b>.</p>" + lexp(n) + "<p class=\"cor-note\">Vérification : " + fr(a) + " × " + fr(b) + " = " + fr(n) + ".</p>"
        };
      } },

    { id: "J8", c: 1, cahier: true, titre: "Je pose la décomposition",
      gen: function () {
        var n = U.pick([180, 210, 252, 300, 330, 378, 420, 450, 504, 588, 630, 700]);
        return {
          champs: [2, 3, 5, 7].map(function (p) { var e = 0, m = n; while (m % p === 0) { m /= p; e++; } return U.n("Nombre de facteurs " + p + " :", e); }),
          enonce: "<p>Dans ton cahier, décompose " + fr(n) + " en produit de " + FP + " : écris chaque division, puis le résultat avec des puissances.</p>",
          indice: "Commence par 2, recommence avec le résultat, et n'avance au nombre premier suivant que quand ça ne marche plus.",
          correction: U.redac(cascade(n).concat([fr(n) + " = " + ecr(n, true) + " = " + ecr(n) + "."])) +
            '<p class="cor-note">Tu peux aussi commencer autrement (' + fr(n) + " = 10 × " + fr(n / 10) + "…) : on trouve toujours la même décomposition.</p>"
        };
      } },

    /* =================== CEINTURE VERTE : plusieurs étapes =================== */
    { id: "V1", c: 2, titre: "Une fraction plus grande que 1",
      gen: function () {
        var x = tirer(function () { return { p: U.rnd(3, 11), q: U.rnd(2, 9), k: U.pick([12, 14, 18, 21, 24, 28, 30, 36, 42]) }; },
          function (x) { return pgcd(x.p, x.q) === 1 && x.p > x.q && x.k * x.p < 400; });
        var a = x.p * x.k, b = x.q * x.k;
        return {
          enonce: "<p>Rends la fraction " + frac(a, b) + " " + IRR + ".</p>",
          champs: [
            { k: "num", pre: "Facteurs communs (leur produit) :", ans: x.k, p: [{ v: ppd(x.k), m: "Un seul facteur commun ? Il y en a d'autres : multiplie-les tous." }] },
            { k: "num", pre: "Numérateur :", ans: x.p },
            { k: "num", pre: "Dénominateur :", ans: x.q }
          ],
          correction: "<p>" + a + " = " + ecr(a) + " et " + b + " = " + ecr(b) + ".</p><p>Facteurs communs : " + ecr(x.k) + " = " + x.k + ".</p><p>" + frac(a, b) + " = " + frac(x.p + " × " + x.k, x.q + " × " + x.k) + " = <b>" + frac(x.p, x.q) + "</b>.</p>"
        };
      } },

    { id: "V2", c: 2, titre: "Des lots identiques",
      gen: function () {
        var ctx = U.pick([["roses", "tulipes", "bouquets", "bouquet"], ["crayons", "gommes", "trousses", "trousse"], ["cartes rares", "cartes communes", "paquets", "paquet"], ["bonbons", "chocolats", "sachets", "sachet"]]);
        var x = tirer(function () { return { g: U.pick([6, 8, 9, 10, 12, 14, 15, 18, 21, 24]), p: U.rnd(2, 9), q: U.rnd(2, 9) }; }, function (x) { return pgcd(x.p, x.q) === 1 && x.p !== x.q && x.g * Math.max(x.p, x.q) < 220; });
        var a = x.g * x.p, b = x.g * x.q;
        return {
          enonce: "<p>On a " + fr(a) + " " + ctx[0] + " et " + fr(b) + " " + ctx[1] + ". On veut faire des " + ctx[2] + " identiques, en utilisant tout.</p><p>Quel est le plus grand nombre de " + ctx[2] + " possible, et que contient chacun ?</p>",
          champs: [
            { k: "num", pre: "Nombre de " + ctx[2] + " :", ans: x.g, p: sans([{ v: ppd(x.g), m: "C'est possible, mais pas le maximum : multiplie tous les facteurs premiers communs." }], x.g) },
            { k: "num", pre: ctx[0].charAt(0).toUpperCase() + ctx[0].slice(1) + " par " + ctx[3] + " :", ans: x.p },
            { k: "num", pre: ctx[1].charAt(0).toUpperCase() + ctx[1].slice(1) + " par " + ctx[3] + " :", ans: x.q }
          ],
          correction: "<p>" + fr(a) + " = " + ecr(a) + " et " + fr(b) + " = " + ecr(b) + ".</p><p>Facteurs communs : " + ecr(x.g) + " = <b>" + x.g + " " + ctx[2] + "</b>.</p><p>Chacun contient " + fr(a) + " ÷ " + x.g + " = <b>" + x.p + " " + ctx[0] + "</b> et " + fr(b) + " ÷ " + x.g + " = <b>" + x.q + " " + ctx[1] + "</b>.</p>"
        };
      } },

    { id: "V3", c: 2, titre: "Trois quantités",
      gen: function () {
        var x = tirer(function () { return { g: U.pick([6, 9, 10, 12, 14, 15, 18, 20]), p: U.rnd(2, 9), q: U.rnd(2, 9), r: U.rnd(2, 9) }; },
          function (x) { return pgcd(pgcd(x.p, x.q), x.r) === 1 && pgcd(x.p, x.q) > 1 && x.p !== x.q && x.q !== x.r && x.p !== x.r && x.g * Math.max(x.p, x.q, x.r) < 250; });
        var a = x.g * x.p, b = x.g * x.q, c = x.g * x.r, g2 = pgcd(a, b);
        return {
          enonce: "<p>Pour une fête, on a " + fr(a) + " ballons, " + fr(b) + " guirlandes et " + fr(c) + " serpentins. On veut faire des kits identiques, en utilisant tout.</p><p>Combien de kits au maximum ?</p>",
          champs: [
            { k: "num", pre: "Nombre de kits :", ans: x.g, p: [{ v: g2, m: "Ça marche pour les ballons et les guirlandes, mais pas pour les serpentins : garde seulement les facteurs présents dans les trois." }] },
            { k: "num", pre: "Serpentins par kit :", ans: x.r }
          ],
          indice: "Ne garde que les facteurs premiers qui se trouvent dans les trois décompositions.",
          correction: "<p>" + fr(a) + " = " + ecr(a) + " ; " + fr(b) + " = " + ecr(b) + " ; " + fr(c) + " = " + ecr(c) + ".</p><p>Facteurs présents dans les trois : " + ecr(x.g) + " = <b>" + x.g + " kits</b>.</p><p>Chaque kit : " + x.p + " ballons, " + x.q + " guirlandes et <b>" + x.r + " serpentins</b>.</p>"
        };
      } },

    { id: "V4", c: 2, titre: "Égales ou pas ?",
      gen: function () {
        var eg = Math.random() < 0.5;
        var x = tirer(function () { return { p: U.rnd(2, 7), q: U.rnd(3, 11), k: U.rnd(4, 15), j: U.rnd(4, 15), d: U.pick([-1, 1]) }; },
          function (x) { return pgcd(x.p, x.q) === 1 && x.p < x.q && x.k !== x.j && pgcd(x.p + x.d, x.q) === 1 && x.p + x.d > 0 && x.p + x.d < x.q; });
        var p2 = eg ? x.p : x.p + x.d;
        var a = x.p * x.k, b = x.q * x.k, c = p2 * x.j, d = x.q * x.j;
        return {
          enonce: "<p>Les fractions " + frac(a, b) + " et " + frac(c, d) + " sont-elles égales ?</p><p>Rends-les " + IRR + "s pour comparer.</p>",
          champs: [
            { k: "num", pre: frac(a, b) + " = ? / " + x.q + " :", ans: x.p },
            { k: "num", pre: frac(c, d) + " = ? / " + x.q + " :", ans: p2 },
            { k: "choix", q: "Égales ?", o: oui(eg, "Compare leurs formes irréductibles.", "Compare leurs formes irréductibles.") }
          ],
          correction: "<p>" + frac(a, b) + " = " + frac(x.p, x.q) + " (on simplifie par " + x.k + ").</p><p>" + frac(c, d) + " = " + frac(p2, x.q) + " (on simplifie par " + x.j + ").</p><p><b>" + (eg ? "Oui, elles sont égales." : "Non, elles ne sont pas égales.") + "</b></p>"
        };
      } },

    { id: "V5", c: 2, titre: "Le nombre mystère",
      gen: function () {
        var x = tirer(function () { var a = U.pick([4, 6, 9, 12, 15]), b = U.pick([5, 7, 10, 14, 4, 9]); var lo = U.rnd(10, 30) * 10; return { a: a, b: b, lo: lo, hi: lo + U.pick([40, 50, 60]) }; },
          function (x) { if (x.a === x.b || x.a % x.b === 0 || x.b % x.a === 0) return false; var s = []; for (var n = x.lo; n <= x.hi; n++) if (n % x.a === 0 && n % x.b === 0) s.push(n); x.s = s; return s.length === 1; });
        var m = ppcm(x.a, x.b);
        return {
          enonce: "<p>Je suis un " + MUL + " de " + x.a + " et un multiple de " + x.b + ". Je suis compris entre " + fr(x.lo) + " et " + fr(x.hi) + ".</p><p>Qui suis-je ?</p>",
          champs: [{ k: "num", ans: x.s[0], p: sans([{ v: x.a * x.b, m: x.a * x.b + " est bien multiple des deux, mais il n'est pas dans l'intervalle." }], x.s[0]) }],
          indice: "Écris les multiples de " + Math.max(x.a, x.b) + " entre " + x.lo + " et " + x.hi + ", puis garde ceux qui sont aussi dans la table de " + Math.min(x.a, x.b) + ".",
          correction: "<p>Les multiples communs à " + x.a + " et " + x.b + " sont les multiples de " + m + " : " + [1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return m * k; }).filter(function (v) { return v <= x.hi + m; }).join(", ") + "…</p><p>Le seul entre " + fr(x.lo) + " et " + fr(x.hi) + " est <b>" + fr(x.s[0]) + "</b>.</p>"
        };
      } },

    { id: "V6", c: 2, titre: "Un partage possible ? Maximal ?",
      gen: function () {
        var x = tirer(function () { return { g: U.pick([12, 18, 20, 24, 30, 36]), p: U.rnd(2, 7), q: U.rnd(2, 7) }; }, function (x) { return pgcd(x.p, x.q) === 1 && x.p !== x.q; });
        var a = x.g * x.p, b = x.g * x.q, D = diviseurs(x.g).filter(function (d) { return d > 1 && d < x.g; });
        var r6 = Math.random(), poss = r6 < 0.65, k = r6 < 0.25 ? x.g : poss ? U.pick(D) : tirer(function () { return U.rnd(3, x.g - 1); }, function (k) { return x.g % k !== 0; });
        return {
          enonce: "<p>Un club a " + fr(a) + " maillots et " + fr(b) + " shorts. Le coach veut faire " + k + " lots identiques avec tout.</p>",
          champs: [
            { k: "choix", q: "Est-ce possible ?", o: oui(poss, k + " doit diviser " + a + " et " + b + " : vérifie les deux divisions.", "Vérifie : " + (a % k ? a + " ÷ " + k : b + " ÷ " + k) + " ne tombe pas juste.") },
            { k: "num", pre: "Le plus grand nombre de lots possible :", ans: x.g },
            { k: "choix", q: "Le coach a-t-il choisi le maximum ?", o: oui(k === x.g, "Compare " + k + " avec le maximum.", "Compare " + k + " avec le maximum.") }
          ],
          correction: "<p>" + fr(a) + " ÷ " + k + (a % k ? " ne tombe pas juste" : " = " + a / k) + " ; " + fr(b) + " ÷ " + k + (b % k ? " ne tombe pas juste" : " = " + b / k) + " : <b>" + (poss ? "possible" : "impossible") + "</b>.</p>" +
            "<p>" + fr(a) + " = " + ecr(a) + " et " + fr(b) + " = " + ecr(b) + " : au maximum " + ecr(x.g) + " = <b>" + x.g + " lots</b>.</p><p>" + (k === x.g ? "Le coach a donc choisi <b>le maximum</b>." : k + " n'est donc <b>pas</b> le maximum.") + "</p>"
        };
      } },

    { id: "V7", c: 2, titre: "Diviseur, sans calculer",
      gen: function () {
        var o = tirer(function () { return { 2: U.rnd(1, 3), 3: U.rnd(1, 2), 5: U.rnd(0, 1), 7: U.rnd(0, 1) }; }, function (o) { return o[5] + o[7] >= 1; });
        var n = fab(o);
        var cand = [];
        [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 35, 36, 45, 49].forEach(function (d) { if (d < n) cand.push(d); });
        var oui3 = U.melange(cand.filter(function (d) { return n % d === 0; })).slice(0, 2), non3 = U.melange(cand.filter(function (d) { return n % d !== 0; })).slice(0, 2);
        var L = U.melange(oui3.concat(non3)).slice(0, 3);
        return {
          enonce: "<p>On sait que <b>N = " + ecr(n) + "</b>.</p><p>Sans calculer N, dis si chaque nombre est un " + DIV + " de N. Aide-toi de sa décomposition.</p>",
          champs: L.map(function (d) { return { k: "choix", q: d + " = " + ecr(d) + " divise N ?", o: oui(n % d === 0, "Regarde les exposants : " + ecr(d) + " demande plus de facteurs que N n'en a.", "Tous les facteurs de " + ecr(d) + " sont dans N.") }; }),
          indice: "Un nombre divise N si tous ses facteurs premiers sont dans N, avec des exposants pas plus grands.",
          correction: L.map(function (d) { return "<p>" + d + " = " + ecr(d) + " : " + (n % d === 0 ? "<b>oui</b>, tous ses facteurs sont dans N." : "<b>non</b>, N n'a pas assez de facteurs pour ça.") + "</p>"; }).join("") + '<p class="cor-note">Vérification : N = ' + fr(n) + ".</p>"
        };
      } },

    { id: "V8", c: 2, cahier: true, titre: "Je rédige une répartition",
      gen: function () {
        var x = tirer(function () { return { g: U.pick([12, 15, 18, 21, 24, 30]), p: U.rnd(2, 7), q: U.rnd(2, 7) }; }, function (x) { return pgcd(x.p, x.q) === 1 && x.p !== x.q; });
        var a = x.g * x.p, b = x.g * x.q;
        return {
          champs: [U.n("Nombre de caisses :", x.g), U.n("Romans par caisse :", x.p), U.n("BD par caisse :", x.q)],
          enonce: "<p>Une bibliothécaire a " + fr(a) + " romans et " + fr(b) + " BD. Elle veut faire le plus grand nombre possible de caisses identiques, avec tous les livres.</p><p>Rédige ta réponse dans ton cahier, étape par étape.</p>",
          indice: "Trois étapes : je décompose, je repère les facteurs communs, je conclus (nombre de caisses et contenu).",
          correction: U.redac([
            fr(a) + " = " + ecr(a) + " et " + fr(b) + " = " + ecr(b) + ".",
            "Les facteurs premiers communs sont " + ecr(x.g, true) + ".",
            ecr(x.g) + " = " + x.g + " : elle peut faire " + x.g + " caisses au maximum.",
            fr(a) + " ÷ " + x.g + " = " + x.p + " et " + fr(b) + " ÷ " + x.g + " = " + x.q + ".",
            "Chaque caisse contient " + x.p + " romans et " + x.q + " BD."])
        };
      } },

    /* =================== CEINTURE BLEUE : un problème concret =================== */
    { id: "C1", c: 3, titre: "Les deux bus",
      gen: function () {
        var x = tirer(function () { return { a: U.pick([6, 8, 10, 12, 15, 20]), b: U.pick([9, 12, 14, 15, 18, 25]), dep: U.pick([7 * 60, 6 * 60 + 30, 7 * 60 + 15]) }; },
          function (x) { var m = ppcm(x.a, x.b); return x.a !== x.b && x.a % x.b && x.b % x.a && m <= 120 && m >= 30; });
        var m = ppcm(x.a, x.b);
        return {
          enonce: "<p>À l'arrêt du collège, le bus A passe toutes les " + x.a + " min et le bus B toutes les " + x.b + " min. Ils passent ensemble à " + heure(x.dep) + ".</p><p>À quelle heure repasseront-ils ensemble pour la première fois ?</p>",
          champs: [
            { k: "num", pre: "Au bout de", post: "min", ans: m, p: sans([{ v: x.a * x.b, m: "C'est bien un moment où ils sont ensemble, mais pas le premier." }], m) },
            { k: "num", pre: "À", post: "h", ans: Math.floor((x.dep + m) / 60) },
            { k: "num", post: "min", ans: (x.dep + m) % 60 }
          ],
          indice: "Écris les multiples de " + x.a + " et ceux de " + x.b + " : cherche le premier nombre commun.",
          correction: "<p>Bus A : " + [1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return x.a * k; }).filter(function (v) { return v <= m; }).join(", ") + "…</p><p>Bus B : " + [1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return x.b * k; }).filter(function (v) { return v <= m; }).join(", ") + "…</p><p>Premier multiple commun : <b>" + m + " min</b>, soit à <b>" + heure(x.dep + m) + "</b>.</p>"
        };
      } },

    { id: "C2", c: 3, titre: "Le carrelage",
      gen: function () {
        var x = tirer(function () { return { g: U.pick([20, 25, 30, 40, 45, 50, 60]), p: U.rnd(2, 9), q: U.rnd(2, 7) }; }, function (x) { return pgcd(x.p, x.q) === 1 && x.p > x.q && x.g * x.p <= 600; });
        var L = x.g * x.p, l = x.g * x.q;
        return {
          enonce: "<p>Le sol d'une salle de bains mesure " + fr(L) + " cm sur " + fr(l) + " cm. On veut le couvrir avec des carreaux carrés tous identiques, sans en couper aucun.</p><p>On veut les carreaux les plus grands possible. Quel est leur côté ? Combien en faut-il ?</p>",
          champs: [
            { k: "num", pre: "Côté d'un carreau :", post: "cm", ans: x.g, p: sans([{ v: ppd(x.g), m: "Des carreaux de " + ppd(x.g) + " cm marchent, mais on peut les prendre plus grands." }], x.g) },
            { k: "num", pre: "Nombre de carreaux :", ans: x.p * x.q, p: [{ v: x.p + x.q, m: "On multiplie le nombre de carreaux sur la longueur par celui sur la largeur." }] }
          ],
          indice: "Le côté doit diviser " + L + " et " + l + " : c'est le plus grand diviseur commun.",
          correction: "<p>" + fr(L) + " = " + ecr(L) + " et " + fr(l) + " = " + ecr(l) + ". Facteurs communs : " + ecr(x.g) + " = <b>" + x.g + " cm</b>.</p><p>Sur la longueur : " + L + " ÷ " + x.g + " = " + x.p + " carreaux ; sur la largeur : " + l + " ÷ " + x.g + " = " + x.q + ".</p><p>En tout : " + x.p + " × " + x.q + " = <b>" + x.p * x.q + " carreaux</b>.</p>"
        };
      } },

    { id: "C3", c: 3, titre: "Les rubans",
      gen: function () {
        var x = tirer(function () { return { g: U.pick([12, 15, 18, 24, 30, 35, 42]), p: U.rnd(2, 9), q: U.rnd(2, 9) }; }, function (x) { return pgcd(x.p, x.q) === 1 && x.p !== x.q; });
        var a = x.g * x.p, b = x.g * x.q;
        return {
          enonce: "<p>Pour des paquets cadeaux, Maël a deux rubans : un rouge de " + fr(a) + " cm et un doré de " + fr(b) + " cm. Il veut les couper en morceaux tous de même longueur, la plus grande possible, sans aucune chute.</p>",
          champs: [
            { k: "num", pre: "Longueur d'un morceau :", post: "cm", ans: x.g },
            { k: "num", pre: "Nombre de morceaux en tout :", ans: x.p + x.q, p: [{ v: x.p * x.q, m: "On additionne les morceaux des deux rubans." }] }
          ],
          correction: "<p>" + fr(a) + " = " + ecr(a) + " et " + fr(b) + " = " + ecr(b) + ". Facteurs communs : " + ecr(x.g) + " = <b>" + x.g + " cm</b>.</p><p>Rouge : " + a + " ÷ " + x.g + " = " + x.p + " morceaux. Doré : " + b + " ÷ " + x.g + " = " + x.q + ". En tout : <b>" + (x.p + x.q) + " morceaux</b>.</p>"
        };
      } },

    { id: "C4", c: 3, titre: "Le code du cadenas",
      gen: function () {
        var x = tirer(function () { return { c: U.rnd(1, 9), d: U.pick([9, 3]) }; }, function (x) {
          var s = []; for (var dz = 0; dz <= 9; dz++) { var n = x.c * 100 + dz * 10; if (n % x.d === 0) s.push(n); } x.s = s; return s.length === 1; });
        var n = x.s[0], dz = (n / 10) % 10;
        return {
          enonce: "<p>Le code d'un cadenas a 3 chiffres. Il est divisible par 10 et par " + x.d + ". Son chiffre des centaines est " + x.c + ".</p><p>Quel est le code ?</p>",
          champs: [{ k: "num", pre: "Code :", ans: n }],
          indice: "Divisible par 10 : il se termine par 0. Divisible par " + x.d + " : regarde la somme des chiffres.",
          correction: "<p>Divisible par 10 : le code est " + x.c + " ? 0.</p><p>Divisible par " + x.d + " : " + x.c + " + ? + 0 doit être dans la table de " + x.d + ". Seul ? = " + dz + " marche (" + x.c + " + " + dz + " = " + (x.c + dz) + ").</p><p>Le code est <b>" + n + "</b>.</p>"
        };
      } },

    { id: "C5", c: 3, titre: "Les rangées de chaises",
      gen: function () {
        var n = U.pick([24, 30, 36, 40, 48, 60, 72]), D = diviseurs(n), m = D.length - 2;
        return {
          enonce: "<p>Pour un spectacle, on dispose " + fr(n) + " chaises en rangées qui ont toutes le même nombre de chaises.</p><p>On veut <b>plus d'une</b> rangée, et <b>plus d'une</b> chaise par rangée. Combien de dispositions différentes sont possibles ?</p>",
          champs: [{ k: "num", pre: "Dispositions :", ans: m, p: [{ v: D.length, m: "Une seule rangée de " + n + " ou " + n + " rangées d'une chaise : c'est interdit ici." }, { v: m / 2, m: "3 rangées de 12 et 12 rangées de 3, ce n'est pas la même disposition : compte les deux." }] }],
          indice: "Le nombre de rangées doit être un diviseur de " + n + ".",
          correction: "<p>Le nombre de rangées est un diviseur de " + n + " : " + D.join(", ") + ".</p><p>On retire 1 et " + n + " : il reste " + D.slice(1, -1).join(", ") + ", soit <b>" + m + " dispositions</b>.</p>"
        };
      } },

    { id: "C6", c: 3, titre: "Les engrenages",
      gen: function () {
        var x = tirer(function () { return { a: U.pick([8, 10, 12, 15, 16, 18]), b: U.pick([20, 24, 30, 36, 40, 45]) }; }, function (x) { return x.b % x.a !== 0 && ppcm(x.a, x.b) <= 240; });
        var m = ppcm(x.a, x.b);
        return {
          enonce: "<p>Deux roues dentées tournent ensemble. La petite a " + x.a + " dents, la grande " + x.b + ". On marque d'un point rouge la dent où elles se touchent.</p><p>Combien de tours doit faire la petite roue pour que les deux points rouges se retrouvent face à face ?</p>",
          champs: [
            { k: "num", pre: "Nombre de dents passées :", ans: m, p: sans([{ v: x.a * x.b, m: "Ça marche, mais ce n'est pas la première fois : cherche le plus petit multiple commun." }], m) },
            { k: "num", pre: "Tours de la petite roue :", ans: m / x.a },
            { k: "num", pre: "Tours de la grande roue :", ans: m / x.b }
          ],
          indice: "Le nombre de dents passées doit être un multiple de " + x.a + " et de " + x.b + ".",
          correction: "<p>Multiples de " + x.b + " : " + [1, 2, 3, 4, 5, 6].map(function (k) { return x.b * k; }).filter(function (v) { return v <= m; }).join(", ") + ". Le premier qui est aussi multiple de " + x.a + " : <b>" + m + "</b>.</p><p>Petite roue : " + m + " ÷ " + x.a + " = <b>" + m / x.a + " tours</b> ; grande : " + m + " ÷ " + x.b + " = <b>" + m / x.b + " tours</b>.</p>"
        };
      } },

    { id: "C7", c: 3, titre: "Le sondage",
      gen: function () {
        var x = tirer(function () { return { p: U.rnd(1, 6), q: U.rnd(3, 9), k: U.pick([12, 14, 18, 21, 24, 28, 36]) }; }, function (x) { return pgcd(x.p, x.q) === 1 && x.p < x.q && x.q * x.k <= 300 && x.q * x.k >= 60; });
        var a = x.p * x.k, b = x.q * x.k;
        return {
          enonce: "<p>Dans un collège, " + fr(a) + " élèves sur " + fr(b) + " viennent à vélo.</p><p>Écris cette proportion sous forme de fraction " + IRR + ", puis complète la phrase.</p>",
          champs: [
            { k: "num", pre: "Fraction : numérateur", ans: x.p },
            { k: "num", pre: "dénominateur", ans: x.q },
            { k: "num", pre: "Cela fait", post: "élève(s) sur " + x.q + " à vélo.", ans: x.p }
          ],
          correction: "<p>" + frac(a, b) + " : " + a + " = " + ecr(a) + " et " + b + " = " + ecr(b) + ". On simplifie par " + x.k + " : <b>" + frac(x.p, x.q) + "</b>.</p><p>Cela fait <b>" + x.p + " élève" + (x.p > 1 ? "s" : "") + " sur " + x.q + "</b> à vélo.</p>"
        };
      } },

    { id: "C8", c: 3, cahier: true, titre: "Le fleuriste",
      gen: function () {
        var x = tirer(function () { return { g: U.pick([12, 18, 24, 30]), p: U.rnd(2, 7), q: U.rnd(2, 7) }; }, function (x) { return pgcd(x.p, x.q) === 1 && x.p !== x.q; });
        var a = x.g * x.p, b = x.g * x.q, k = tirer(function () { return U.rnd(4, x.g - 1); }, function (k) { return x.g % k !== 0 && (a % k !== 0 || b % k !== 0); });
        return {
          champs: [U.q("a. " + k + " bouquets ?", "Non", ["Oui"], 1), U.n("b. Bouquets au maximum :", x.g), U.n("Roses dans chacun :", x.p), U.n("Lys dans chacun :", x.q), U.n("c. Roses dans chacun :", a / (x.g / ppd(x.g))), U.n("Lys dans chacun :", b / (x.g / ppd(x.g)))],
          enonce: "<p>Un fleuriste a " + fr(a) + " roses et " + fr(b) + " lys. Il veut faire des bouquets identiques avec toutes ses fleurs.</p><ul><li><b>a.</b> Peut-il faire " + k + " bouquets ? Justifie.</li><li><b>b.</b> Quel est le plus grand nombre de bouquets possible ? Que contient chaque bouquet ?</li><li><b>c.</b> Peut-il faire " + x.g / ppd(x.g) + " bouquets ? Que contiendrait alors chacun ?</li></ul><p>Rédige dans ton cahier.</p>",
          indice: "a. " + k + " doit diviser les deux nombres. c. Un diviseur du maximum marche aussi.",
          correction: U.redac([
            "a. " + (a % k ? fr(a) + " ÷ " + k + " ne tombe pas juste" : fr(b) + " ÷ " + k + " ne tombe pas juste") + " : il ne peut pas faire " + k + " bouquets.",
            "b. " + fr(a) + " = " + ecr(a) + " et " + fr(b) + " = " + ecr(b) + ".",
            "Facteurs communs : " + ecr(x.g) + " = " + x.g + " : " + x.g + " bouquets au maximum.",
            "Chaque bouquet : " + a + " ÷ " + x.g + " = " + x.p + " roses et " + b + " ÷ " + x.g + " = " + x.q + " lys.",
            "c. " + fr(a) + " ÷ " + x.g / ppd(x.g) + " = " + a / (x.g / ppd(x.g)) + " et " + fr(b) + " ÷ " + x.g / ppd(x.g) + " = " + b / (x.g / ppd(x.g)) + " : oui.",
            "Chaque bouquet aurait " + a / (x.g / ppd(x.g)) + " roses et " + b / (x.g / ppd(x.g)) + " lys."])
        };
      } },

    /* =================== CEINTURE NOIRE : un défi de raisonnement =================== */
    { id: "N1", c: 4, titre: "Un carré parfait ?",
      gen: function () {
        var carre = Math.random() < 0.55;
        var o = tirer(function () { return { 2: U.rnd(0, 4), 3: U.rnd(0, 4), 5: U.rnd(0, 2), 7: U.rnd(0, 2) }; },
          function (o) { var n = fab(o), pair = [2, 3, 5, 7].every(function (p) { return o[p] % 2 === 0; }); return n >= 100 && n <= 3000 && pair === carre && decomp(n).length >= 2; });
        var n = fab(o), r = Math.round(Math.sqrt(n));
        return {
          enonce: "<p>Un " + CP + " est le carré d'un nombre entier (comme 36 = 6²).</p><p>Le nombre " + fr(n) + " = " + ecr(n) + " est-il un carré parfait ?</p>",
          champs: [
            { k: "choix", q: "Carré parfait ?", o: oui(carre, "Regarde les exposants : pour faire « deux paquets identiques », il faut qu'ils soient tous pairs.", "Tous les exposants sont pairs : on peut couper la décomposition en deux moitiés identiques.") },
            { k: "num", pre: "Si oui, de quel nombre est-il le carré ? (sinon, écris 0)", ans: carre ? r : 0 }
          ],
          indice: "Si n = a × a, alors chaque facteur premier de a apparaît deux fois dans n.",
          correction: carre ? "<p>Tous les exposants sont pairs : on coupe en deux moitiés identiques.</p><p>" + fr(n) + " = (" + ecr(r) + ") × (" + ecr(r) + ") = " + r + " × " + r + " : <b>oui, c'est " + r + "²</b>.</p>"
            : "<p>Un exposant est impair : impossible de couper la décomposition en deux moitiés identiques.</p><p><b>Non</b>, ce n'est pas un carré parfait : on écrit 0 (" + Math.floor(Math.sqrt(n)) + "² = " + Math.pow(Math.floor(Math.sqrt(n)), 2) + " et " + (Math.floor(Math.sqrt(n)) + 1) + "² = " + Math.pow(Math.floor(Math.sqrt(n)) + 1, 2) + ").</p>"
        };
      } },

    { id: "N2", c: 4, titre: "Compter les diviseurs sans les écrire",
      gen: function () {
        var o = tirer(function () { return { 2: U.rnd(1, 4), 3: U.rnd(1, 3), 5: U.rnd(0, 1) }; }, function (o) { return fab(o) > 60; });
        var n = fab(o), D = diviseurs(n).length, e = decomp(n).map(function (f) { return f[1]; });
        return {
          enonce: "<p>N = " + ecr(n) + ".</p><p>Combien N a-t-il de diviseurs ?</p>",
          champs: [{ k: "num", pre: "Nombre de diviseurs :", ans: D, p: sans([{ v: e.reduce(function (a, b) { return a * b; }, 1), m: "Pour 2³, on peut prendre 2⁰, 2¹, 2² ou 2³ : 4 choix, pas 3." }, { v: e.reduce(function (a, b) { return a + b; }, 0), m: "On ne compte pas les facteurs : on compte les façons de choisir un morceau de la décomposition." }], D) }],
          indice: "Un diviseur de N s'écrit 2<sup>?</sup> × 3<sup>?</sup>" + (o[5] ? " × 5<sup>?</sup>" : "") + ". Combien de choix pour chaque exposant ?",
          correction: "<p>Un diviseur de N s'écrit 2<sup>a</sup> × 3<sup>b</sup>" + (o[5] ? " × 5<sup>c</sup>" : "") + ", avec a de 0 à " + o[2] + " (" + (o[2] + 1) + " choix), b de 0 à " + o[3] + " (" + (o[3] + 1) + " choix)" + (o[5] ? ", c de 0 à 1 (2 choix)" : "") + ".</p><p>En tout : " + e.map(function (k) { return k + 1; }).join(" × ") + " = <b>" + D + " diviseurs</b>.</p>"
        };
      } },

    { id: "N3", c: 4, titre: "Divisible par tous",
      gen: function () {
        var k = U.pick([5, 6, 8, 9, 10]), m = 1;
        for (var i = 2; i <= k; i++) m = ppcm(m, i);
        return {
          enonce: "<p>Quel est le plus petit nombre entier (non nul) divisible par tous les nombres de 1 à " + k + " ?</p>",
          champs: [{ k: "num", ans: m, p: sans([{ v: (function () { var f = 1; for (var j = 2; j <= k; j++) f *= j; return f; })(), m: "Le produit de tous ces nombres marche, mais on peut trouver plus petit." }], m) }],
          indice: "Décompose chaque nombre de 2 à " + k + ". Il faut chaque facteur premier avec son plus grand exposant.",
          correction: "<p>De 2 à " + k + " : " + [2, 3, 4, 5, 6, 7, 8, 9, 10].filter(function (v) { return v <= k; }).map(function (v) { return v + " = " + ecr(v); }).join(" ; ") + ".</p><p>Il faut chaque nombre premier avec son plus grand exposant : " + ecr(m) + " = <b>" + fr(m) + "</b>.</p>"
        };
      } },

    { id: "N4", c: 4, titre: "Deux nombres premiers",
      gen: function () {
        var n = tirer(function () { return 2 * U.rnd(10, 49) + 1; }, function (n) { return premier(n - 2) && !premier(n); });
        return {
          enonce: "<p>La somme de deux " + G("nombre-premier", "nombres premiers") + " vaut " + fr(n) + ".</p><p>Quels sont ces deux nombres ?</p>",
          champs: [
            { k: "num", pre: "Le plus petit :", ans: 2 },
            { k: "num", pre: "Le plus grand :", ans: n - 2 }
          ],
          indice: fr(n) + " est impair. Que se passe-t-il quand on additionne deux nombres impairs ?",
          correction: "<p>Deux nombres impairs donnent une somme paire. Comme " + fr(n) + " est impair, l'un des deux est pair.</p><p>Le seul nombre premier pair est 2 : les nombres sont <b>2 et " + (n - 2) + "</b> (" + (n - 2) + " est bien premier).</p>"
        };
      } },

    { id: "N5", c: 4, titre: "Le paquet de cartes",
      gen: function () {
        var x = tirer(function () { var S = U.pick([[2, 3, 4], [2, 3, 5], [3, 4, 5], [2, 3, 4, 6], [2, 5]]), r = 1, p = U.pick([5, 7, 11]); var lo = U.rnd(3, 15) * 10; return { S: S, r: r, p: p, lo: lo, hi: lo + 80 }; },
          function (x) { if (x.S.indexOf(x.p) >= 0) return false; var s = []; for (var n = x.lo; n <= x.hi; n++) { if (n % x.p) continue; if (x.S.every(function (d) { return n % d === x.r; })) s.push(n); } x.s = s; return s.length === 1; });
        var L = 1; x.S.forEach(function (d) { L = ppcm(L, d); });
        return {
          enonce: "<p>Léna a entre " + fr(x.lo) + " et " + fr(x.hi) + " cartes. Si elle les range par paquets de " + x.S.join(", par paquets de ").replace(/, ([^,]*)$/, " ou $1") + ", il en reste toujours 1. Mais par paquets de " + x.p + ", il n'en reste aucune.</p><p>Combien a-t-elle de cartes ?</p>",
          champs: [{ k: "num", pre: "Cartes :", ans: x.s[0] }],
          indice: "Si on enlève 1 carte, le nombre restant est un multiple de " + x.S.join(", de ") + ".",
          correction: "<p>Nombre de cartes − 1 est un multiple de " + x.S.join(", ") + ", donc de " + L + ".</p><p>Les candidats sont 1 + un multiple de " + L + " : " + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(function (k) { return L * k + 1; }).filter(function (v) { return v >= x.lo && v <= x.hi; }).join(", ") + ".</p><p>Le seul multiple de " + x.p + " : <b>" + x.s[0] + " cartes</b>.</p>"
        };
      } },

    { id: "N6", c: 4, titre: "Combien de zéros ?",
      gen: function () {
        var a = U.rnd(2, 7), b = U.rnd(2, 7), c = U.rnd(0, 2);
        while (a === b) b = U.rnd(2, 7);
        var z = Math.min(a, b);
        return {
          enonce: "<p>Sans calculer, trouve par combien de zéros se termine le nombre :</p><p style=\"text-align:center;font-size:1.25em\"><b>" + ["2" + SUP[a], c ? "3" + (c > 1 ? SUP[c] : "") : "", "5" + SUP[b]].filter(Boolean).join(" × ") + "</b></p>",
          champs: [{ k: "num", pre: "Zéros à la fin :", ans: z, p: [{ v: Math.max(a, b), m: "Chaque zéro vient d'un 10 = 2 × 5 : il faut un 2 ET un 5." }, { v: a + b, m: "Un zéro, c'est un 10 = 2 × 5 : il faut une paire (2, 5)." }] }],
          indice: "10 = 2 × 5. Combien de paires « 2 × 5 » peux-tu former ?",
          correction: "<p>Chaque zéro final vient d'un facteur 10 = 2 × 5.</p><p>On peut former " + z + " paires (2 × 5) : il y a " + a + " facteurs 2 et " + b + " facteurs 5. Le nombre se termine par <b>" + z + " zéros</b>.</p><p class=\"cor-note\">Vérification : " + fr(Math.pow(2, a) * Math.pow(3, c) * Math.pow(5, b)) + ".</p>"
        };
      } },

    { id: "N7", c: 4, cahier: true, titre: "Toujours pair",
      champs: [U.q("L'argument qui prouve tout :", "L'un des deux nombres est pair", ["Ça marche pour 7 × 8 et 12 × 13", "Leur somme est impaire", "Les deux nombres sont pairs"])],
          enonce: "<p>Montre que le produit de deux nombres entiers qui se suivent (comme 7 × 8 ou 12 × 13) est toujours un nombre pair.</p><p>Ta preuve doit marcher pour tous les nombres, pas seulement pour des exemples. Rédige-la dans ton cahier.</p>",
      indice: "Parmi deux nombres qui se suivent, l'un est forcément… ? Et que se passe-t-il quand on multiplie un nombre par un nombre pair ?",
      correction: U.redac([
        "Prenons deux nombres entiers qui se suivent.",
        "Les nombres sont alternativement pairs et impairs : l'un des deux est forcément pair.",
        "Un nombre pair est divisible par 2 : il contient le facteur 2.",
        "Le produit contient donc lui aussi le facteur 2.",
        "Le produit est donc divisible par 2 : il est toujours pair."]) +
        '<p class="cor-note">Pour aller plus loin : le produit de trois entiers qui se suivent est toujours divisible par 6 (pourquoi ?).</p>' }
  ];

  EXO.chapitre("4e-ch3", { exos: exos });
})();
