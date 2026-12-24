/* =========================================================
   4e · Chapitre 5 · Nombres relatifs : multiplication et division — exercices de la page « Exercices »
   (moteur et mode d'emploi : assets/exercices.js)
   Ceintures : 0 blanche · 1 jaune · 2 verte · 3 bleue · 4 noire
   Programme : règle des signes, plusieurs facteurs, quotients (et barre de fraction), priorités opératoires,
   remplacer une lettre par une valeur. Pas de développement ni de factorisation (chapitre de calcul littéral).
   Repris des séances (meilleurs exercices) : les erreurs de Tom (S2), remonter le temps (S3), les couples amis,
   le niveau du lac et le jeu des cartes (S4), la chaîne et « je pense à un nombre » (S5), le quiz,
   les erreurs de Noah et les cartes dans les cases (S6), la preuve de la règle des signes (S3).
   ========================================================= */
(function () {
  "use strict";
  var U = EXO.U, G = U.G, fr = U.fr;
  var RS = G("regle-signes", "règle des signes"), PRI = G("priorites", "priorités opératoires"), DZ = G("distance-zero", "distance à zéro"),
      OPP = G("oppose-nombre", "opposé"), FACS = G("facteur", "facteurs"), PROD = G("produit", "produit"), QUO = G("quotient", "quotient"),
      EF = G("ecriture-fractionnaire", "écriture fractionnaire"), EL = G("expression-litterale", "expression"), CAR = G("carre", "carré");

  /* ---------- petits outils ---------- */
  function sg() { return Math.random() < 0.5 ? 1 : -1; }
  function r(x) { return U.r(x, 6); }
  /* un nombre écrit comme facteur : entre parenthèses s'il est négatif */
  function P(x) { return x < 0 ? "(" + fr(x) + ")" : fr(x); }
  function Pt(x) { return x < 0 ? "(" + U.t(x) + ")" : U.t(x); }   /* le même, sans balise */
  var X = "<i>x</i>";
  /* écriture fractionnaire */
  function fra(h, b) { return '<span class="fr"><span>' + h + "</span><span>" + b + "</span></span>"; }
  /* a + b écrit naturellement : « −3 + 8 », « 4 − 7 » */
  function somme(a, b) { return fr(a) + (b < 0 ? " − " + fr(-b) : " + " + fr(b)); }
  /* kx + m : « 3x − 5 », « −x + 4 » */
  function lin(k, m) {
    var s = (k === 1 ? "" : k === -1 ? "−" : fr(k)) + X;
    if (m > 0) s += " + " + fr(m); else if (m < 0) s += " − " + fr(-m);
    return s;
  }
  function signeMot(x) { return x > 0 ? "positif" : x < 0 ? "négatif" : "nul"; }
  /* signes au hasard pour deux facteurs, sans « + + » */
  function signesDeux() { return U.pick([[-1, 1], [1, -1], [-1, -1]]); }
  function pSigne(ans, m) { return ans ? [{ v: -ans, m: m || "Bonne distance à zéro, mais le signe est faux. Revois la règle des signes." }] : []; }
  function nbNeg(t) { return t.filter(function (x) { return x < 0; }).length; }
  function produit(t) { return r(t.reduce(function (a, b) { return a * b; }, 1)); }
  function lettres(i) { return "abcdefgh".charAt(i) + ")"; }

  var exos = [

    /* =================== CEINTURE BLANCHE : appliquer directement la règle =================== */
    { id: "B1", c: 0, titre: "Le signe d'abord",
      gen: function () {
        var pats = U.melange([[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, -1]]).slice(0, 3);
        var t = pats.map(function (s) { return [s[0] * U.rnd(2, 15), s[1] * U.rnd(2, 15)]; });
        return {
          enonce: "<p>Ne calcule pas ! Donne seulement le signe de chaque " + PROD + ".</p>",
          champs: t.map(function (x, i) {
            var pos = x[0] * x[1] > 0, pourquoi = x[0] < 0 && x[1] < 0 ? "Deux facteurs négatifs : même signe, donc produit positif." :
              x[0] > 0 && x[1] > 0 ? "Deux facteurs positifs : le produit est positif." : "Un seul facteur négatif : signes contraires, donc produit négatif.";
            return { k: "choix", q: "<b>" + lettres(i) + "</b> " + P(x[0]) + " × " + P(x[1]) + " est :",
              o: [{ t: "positif", ok: pos, m: pos ? "" : pourquoi }, { t: "négatif", ok: !pos, m: !pos ? "" : pourquoi }] };
          }),
          indice: "Même signe : produit positif. Signes contraires : produit négatif. Monsieur + + et monsieur − − sont contents !",
          correction: "<p>" + t.map(function (x, i) { return "<b>" + lettres(i) + "</b> " + P(x[0]) + " × " + P(x[1]) + " : " + (x[0] * x[1] > 0 ? "même signe, <b>positif</b>" : "signes contraires, <b>négatif</b>"); }).join("<br>") + "</p>" +
            '<p class="cor-note">Règle des signes : même signe → positif ; signes contraires → négatif.</p>'
        };
      } },

    { id: "B2", c: 0, titre: "Multiplier deux relatifs",
      gen: function () {
        var pats = U.melange([[-1, 1], [1, -1], [-1, -1]]);
        var t = pats.map(function (s) { return [s[0] * U.rnd(2, 12), s[1] * U.rnd(2, 12)]; });
        return {
          enonce: "<p>Calcule de tête.</p>",
          champs: t.map(function (x) {
            var ans = x[0] * x[1];
            return { k: "num", pre: P(x[0]) + " × " + P(x[1]) + " =", ans: ans,
              p: pSigne(ans).concat([{ v: x[0] + x[1], m: "Tu as additionné. Ici, on multiplie." }]) };
          }),
          indice: "Le signe d'abord (même signe → +, signes contraires → −), puis multiplie les nombres sans leur signe.",
          correction: "<p>" + t.map(function (x) {
            var ans = x[0] * x[1];
            return P(x[0]) + " × " + P(x[1]) + " = <b>" + fr(ans) + "</b> <span class=\"cor-note\">(" + (ans > 0 ? "même signe" : "signes contraires") + ", et " + Math.abs(x[0]) + " × " + Math.abs(x[1]) + " = " + Math.abs(ans) + ")</span>";
          }).join("<br>") + "</p>"
        };
      } },

    { id: "B3", c: 0, titre: "Diviser deux relatifs",
      gen: function () {
        var pats = U.melange([[-1, 1], [1, -1], [-1, -1]]);
        var t = pats.map(function (s) { var b = U.rnd(2, 12), q = U.rnd(2, 12); return [s[0] * b * q, s[1] * b]; });
        return {
          enonce: "<p>Calcule de tête.</p>",
          champs: t.map(function (x) {
            var ans = x[0] / x[1];
            return { k: "num", pre: P(x[0]) + " ÷ " + P(x[1]) + " =", ans: ans,
              p: pSigne(ans, "Bonne distance à zéro, mais le signe est faux. Un quotient suit la même règle des signes qu'un produit.") };
          }),
          indice: "Diviser, c'est défaire une multiplication : le " + QUO + " suit la même " + RS + " que le produit.",
          correction: "<p>" + t.map(function (x) {
            var ans = x[0] / x[1];
            return P(x[0]) + " ÷ " + P(x[1]) + " = <b>" + fr(ans) + "</b> <span class=\"cor-note\">car " + P(ans) + " × " + P(x[1]) + " = " + fr(x[0]) + "</span>";
          }).join("<br>") + "</p>"
        };
      } },

    { id: "B4", c: 0, titre: "Compter les négatifs",
      gen: function () {
        var zero = Math.random() < 0.4 ? U.rnd(0, 1) : -1;
        function un(j) {
          var n = U.rnd(4, 5), t = [];
          for (var i = 0; i < n; i++) t.push(sg() * U.rnd(2, 9));
          if (j === zero) t[U.rnd(1, n - 1)] = 0;
          if (!nbNeg(t)) t[U.rnd(0, n - 1)] = -U.rnd(1, 9);
          return t;
        }
        var t = [un(0), un(1)];
        return {
          enonce: "<p>Ne calcule pas ! Quel est le signe de chaque " + PROD + " ?</p>",
          champs: t.map(function (f, i) {
            var p = produit(f), k = nbNeg(f), nul = f.indexOf(0) >= 0;
            var pq = nul ? "Un des facteurs vaut 0 : le produit est nul." : "Il y a " + k + " facteurs négatifs : c'est un nombre " + (k % 2 ? "impair" : "pair") + ". Les facteurs positifs ne comptent pas.";
            return { k: "choix", q: "<b>" + lettres(i) + "</b> " + f.map(P).join(" × ") + " est :",
              o: [{ t: "positif", ok: p > 0, m: pq }, { t: "négatif", ok: p < 0, m: pq }, { t: "nul", ok: p === 0, m: "Aucun facteur ne vaut 0 : le produit n'est pas nul." }] };
          }),
          indice: "Regarde d'abord s'il y a un 0. Sinon, compte seulement les facteurs négatifs : pair → positif, impair → négatif.",
          correction: "<p>" + t.map(function (f, i) {
            var k = nbNeg(f), nul = f.indexOf(0) >= 0;
            return "<b>" + lettres(i) + "</b> " + (nul ? "un facteur vaut 0 : le produit est <b>nul</b>." : k + " facteur" + (k > 1 ? "s" : "") + " négatif" + (k > 1 ? "s" : "") + ", nombre " + (k % 2 ? "impair" : "pair") + " : <b>" + (k % 2 ? "négatif" : "positif") + "</b>.");
          }).join("<br>") + "</p>"
        };
      } },

    { id: "B5", c: 0, titre: "Avec 0, 1 et −1",
      gen: function () {
        var a = sg() * U.pick([4.7, 12, 0.8, 35, 2.5, 19, 0.3]), b = sg() * U.rnd(2, 15), c = -U.rnd(2, 15);
        return {
          enonce: "<p>Trois calculs à connaître par cœur.</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> " + P(-1) + " × " + P(a) + " =", ans: -a, p: [{ v: a, m: "Multiplier par −1 change le signe : on obtient l'opposé." }] },
            { k: "num", pre: "<b>b)</b> 0 ÷ " + P(b) + " =", ans: 0, p: [{ v: b, m: "Vérifie avec une multiplication : quel nombre, multiplié par " + U.t(b) + ", donne 0 ?" }] },
            { k: "choix", q: "<b>c)</b> " + P(c) + " ÷ 0 =", o: [
              { t: "0", m: "Vérifie : 0 × 0 = 0, et pas " + U.t(c) + "." },
              { t: fr(c), m: "Vérifie : " + U.t(c) + " × 0 = 0, et pas " + U.t(c) + "." },
              { t: "C'est impossible", ok: true }] }
          ],
          indice: "Pour une division, vérifie avec la multiplication : " + fr(-12) + " ÷ 4 = " + fr(-3) + " car " + P(-3) + " × 4 = " + fr(-12) + ".",
          correction: "<p><b>a)</b> Multiplier par −1 donne l'" + OPP + " : " + P(-1) + " × " + P(a) + " = <b>" + fr(-a) + "</b>.</p>" +
            "<p><b>b)</b> 0 ÷ " + P(b) + " = <b>0</b>, car 0 × " + P(b) + " = 0.</p>" +
            "<p><b>c)</b> <b>Impossible</b> : aucun nombre multiplié par 0 ne donne " + fr(c) + ". On ne divise jamais par 0.</p>"
        };
      } },

    { id: "B6", c: 0, titre: "La barre de fraction",
      gen: function () {
        var d = U.rnd(2, 9), q = U.rnd(2, 9), n = d * q, s1 = signesDeux(), s2 = U.pick([[-1, -1], [1, -1]]);
        var d2 = U.rnd(2, 9), q2 = U.rnd(2, 9), n2 = d2 * q2;
        var a1 = s1[0] * n, b1 = s1[1] * d, a2 = s2[0] * n2, b2 = s2[1] * d2;
        return {
          enonce: "<p>La barre de fraction veut dire « divisé par ». Calcule, puis réponds.</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> " + fra(fr(a1), fr(b1)) + " =", ans: a1 / b1, p: pSigne(a1 / b1) },
            { k: "num", pre: "<b>b)</b> " + fra(fr(a2), fr(b2)) + " =", ans: a2 / b2, p: pSigne(a2 / b2) },
            { k: "choix", q: "<b>c)</b> Quelle écriture est égale à " + fra(fr(-n), fr(d)) + " ?", o: U.melange([
              { t: fra(fr(n), fr(-d)), ok: true },
              { t: fra(fr(-n), fr(-d)), m: "Deux signes − : ce quotient est positif, alors que " + U.t(-n) + " ÷ " + d + " est négatif." },
              { t: "−" + fra(fr(-n), fr(d)), m: "Le − devant la barre et le − du numérateur : deux signes −, le nombre est positif." },
              { t: fra(fr(-d), fr(n)), m: "Le numérateur et le dénominateur ont été échangés : ce n'est plus la même division." }]) }
          ],
          indice: "Une seule barre, un seul signe − : le nombre est négatif, où que soit le signe. Deux signes − : il est positif.",
          correction: "<p><b>a)</b> " + fra(fr(a1), fr(b1)) + " = " + fr(a1) + " ÷ " + P(b1) + " = <b>" + fr(a1 / b1) + "</b></p>" +
            "<p><b>b)</b> " + fra(fr(a2), fr(b2)) + " = " + fr(a2) + " ÷ " + P(b2) + " = <b>" + fr(a2 / b2) + "</b></p>" +
            "<p><b>c)</b> " + fra(fr(-n), fr(d)) + " = " + fra(fr(n), fr(-d)) + " = −" + fra(fr(n), fr(d)) + " = " + fr(-q) + " : le signe − peut être en haut, en bas ou devant la barre.</p>"
        };
      } },

    { id: "B7", c: 0, titre: "La règle en mots",
      gen: function () {
        var pool = [
          { q: "Le produit de deux nombres négatifs est :", o: ["positif", "négatif", "on ne peut pas savoir"], ok: 0, m: "Deux nombres de même signe : le produit est positif." },
          { q: "Le produit d'un nombre positif par un nombre négatif est :", o: ["positif", "négatif", "on ne peut pas savoir"], ok: 1, m: "Signes contraires : le produit est négatif." },
          { q: "Le quotient de deux nombres négatifs est :", o: ["positif", "négatif", "on ne peut pas savoir"], ok: 0, m: "Un quotient suit la même règle qu'un produit : même signe, positif." },
          { q: "Un produit de 5 facteurs négatifs est :", o: ["positif", "négatif", "on ne peut pas savoir"], ok: 1, m: "5 facteurs négatifs, c'est un nombre impair : négatif." },
          { q: "Un produit de 4 facteurs négatifs et 3 positifs est :", o: ["positif", "négatif", "on ne peut pas savoir"], ok: 0, m: "On compte seulement les négatifs : 4, c'est pair, donc positif." },
          { q: "Un nombre négatif divisé par un nombre positif donne un nombre :", o: ["positif", "négatif", "on ne peut pas savoir"], ok: 1, m: "Signes contraires : le quotient est négatif." },
          { q: "Le produit de deux nombres de même signe est :", o: ["toujours positif", "toujours négatif", "positif ou négatif, ça dépend"], ok: 0, m: "Même signe (+ + ou − −) : le produit est positif." }
        ];
        var t = U.melange(pool).slice(0, 3);
        return {
          enonce: "<p>Complète chaque phrase avec la " + RS + ". Aucun des nombres n'est nul.</p>",
          champs: t.map(function (x, i) {
            return { k: "choix", q: "<b>" + lettres(i) + "</b> " + x.q, o: x.o.map(function (o, j) { return j === x.ok ? { t: o, ok: true } : { t: o, m: x.m }; }) };
          }),
          correction: "<p>" + t.map(function (x, i) { return "<b>" + lettres(i) + "</b> " + x.q + " <b>" + x.o[x.ok] + "</b>. " + x.m; }).join("<br>") + "</p>"
        };
      } },

    { id: "B8", c: 0, cahier: true, titre: "Les erreurs de Tom",
      champs: [U.n("a)", -18), U.n("b)", -14), U.n("c)", -3), U.n("d)", 0), U.n("e)", 5)],
          enonce: "<p>Tom s'est trompé dans chaque calcul, à chaque fois d'une façon différente.</p><p>Dans ton cahier, explique chaque erreur en une phrase, puis donne le bon résultat.</p>" +
        "<ul><li><b>a)</b> 3 × " + P(-6) + " = " + fr(18) + "</li><li><b>b)</b> 7 × " + P(-2) + " = " + fr(5) + "</li><li><b>c)</b> " + P(-0.5) + " × 6 = " + fr(-30) + "</li><li><b>d)</b> 0 × " + P(-5) + " = " + fr(-5) + "</li><li><b>e)</b> " + P(-20) + " ÷ " + P(-4) + " = " + fr(-5) + "</li></ul>",
      indice: "Pour chaque calcul, vérifie trois choses : le signe, l'opération faite (multiplier ou additionner ?) et la virgule.",
      correction: "<p><b>a)</b> Il a oublié le signe : un seul facteur négatif, donc 3 × " + P(-6) + " = <b>" + fr(-18) + "</b>.</p>" +
        "<p><b>b)</b> Il a additionné au lieu de multiplier : 7 × " + P(-2) + " = <b>" + fr(-14) + "</b>.</p>" +
        "<p><b>c)</b> Erreur de virgule : multiplier par 0,5, c'est prendre la moitié. " + P(-0.5) + " × 6 = <b>" + fr(-3) + "</b>.</p>" +
        "<p><b>d)</b> Un produit par 0 vaut toujours 0 : 0 × " + P(-5) + " = <b>0</b>.</p>" +
        "<p><b>e)</b> Deux nombres négatifs : le quotient est positif. " + P(-20) + " ÷ " + P(-4) + " = <b>" + fr(5) + "</b>.</p>" },

    /* =================== CEINTURE JAUNE : une technique de calcul =================== */
    { id: "J1", c: 1, titre: "Avec des décimaux",
      gen: function () {
        var pool = [[0.5, 18], [2.5, 4], [0.25, 12], [1.2, 5], [0.1, 45], [1.5, 6], [0.5, 14], [2.5, 8], [0.25, 20], [1.5, 4], [0.2, 35], [0.75, 8], [0.1, 37], [2.5, 6]];
        var t = U.melange(pool).slice(0, 3).map(function (x) { var s = signesDeux(); var o = Math.random() < 0.5 ? [x[0], x[1]] : [x[1], x[0]]; return [s[0] * o[0], s[1] * o[1]]; });
        return {
          enonce: "<p>Calcule sans calculatrice.</p>",
          champs: t.map(function (x) {
            var ans = r(x[0] * x[1]);
            return { k: "num", pre: P(x[0]) + " × " + P(x[1]) + " =", ans: ans,
              p: pSigne(ans).concat([{ v: r(ans * 10), m: "Attention à la virgule : vérifie l'ordre de grandeur." }, { v: r(ans / 10), m: "Attention à la virgule : vérifie l'ordre de grandeur." }]) };
          }),
          indice: "Le signe d'abord. Puis : × 0,5, c'est la moitié ; × 0,25, le quart ; × 0,1, diviser par 10 ; × 2,5, c'est × 10 puis ÷ 4.",
          correction: "<p>" + t.map(function (x) {
            var ans = r(x[0] * x[1]);
            return P(x[0]) + " × " + P(x[1]) + " = <b>" + fr(ans) + "</b> <span class=\"cor-note\">(" + (ans > 0 ? "même signe" : "signes contraires") + ", et " + U.t(Math.abs(x[0])) + " × " + U.t(Math.abs(x[1])) + " = " + U.t(Math.abs(ans)) + ")</span>";
          }).join("<br>") + "</p>"
        };
      } },

    { id: "J2", c: 1, titre: "Plusieurs facteurs",
      gen: function () {
        function un(n) {
          var t = [];
          for (var i = 0; i < n; i++) t.push(sg() * U.rnd(1, 6));
          if (!nbNeg(t)) t[0] = -t[0];
          if (t.filter(function (x) { return Math.abs(x) === 1; }).length > 1) t[n - 1] = sg() * U.rnd(2, 6);
          if (!nbNeg(t)) t[0] = -Math.abs(t[0]);
          return t;
        }
        var t = [un(3), un(4)];
        return {
          enonce: "<p>Calcule : le signe d'abord, puis la " + DZ + ".</p>",
          champs: t.map(function (f, i) {
            var ans = produit(f), k = nbNeg(f);
            return { k: "num", pre: "<b>" + lettres(i) + "</b> " + f.map(P).join(" × ") + " =", ans: ans,
              p: pSigne(ans, "Bonne distance à zéro, mais le signe est faux : compte seulement les facteurs négatifs (ici " + k + ")."), };
          }),
          indice: "Compte les facteurs négatifs : pair → positif, impair → négatif. Puis multiplie les nombres sans leur signe.",
          correction: "<p>" + t.map(function (f, i) {
            var ans = produit(f), k = nbNeg(f);
            return "<b>" + lettres(i) + "</b> " + k + " facteur" + (k > 1 ? "s" : "") + " négatif" + (k > 1 ? "s" : "") + " (" + (k % 2 ? "impair" : "pair") + ") : " + (ans > 0 ? "positif" : "négatif") + ". Puis " + f.map(Math.abs).join(" × ") + " = " + Math.abs(ans) + ". Résultat : <b>" + fr(ans) + "</b>.";
          }).join("<br>") + "</p>"
        };
      } },

    { id: "J3", c: 1, titre: "Les couples amis",
      gen: function () {
        var amis = U.melange([[4, 25], [2, 5], [8, 125], [0.5, 2], [2.5, 4], [5, 20], [0.25, 4], [50, 2]]).slice(0, 2);
        var t = amis.map(function (a) {
          var k = U.pick([3, 7, 9, 11, 13, 17, 19, 23, 37]), f = [a[0], k, a[1]];
          if (Math.random() < 0.5) f = [a[1], k, a[0]];
          var s; do { s = [sg(), sg(), sg()]; } while (s.indexOf(-1) < 0);
          return { f: f.map(function (x, i) { return s[i] * x; }), ami: r(a[0] * a[1]), k: k };
        });
        return {
          enonce: "<p>Calcule de tête : le signe, puis regroupe les deux nombres qui vont bien ensemble.</p>",
          champs: t.map(function (x, i) {
            var ans = produit(x.f);
            return { k: "num", pre: "<b>" + lettres(i) + "</b> " + x.f.map(P).join(" × ") + " =", ans: ans, p: pSigne(ans) };
          }),
          indice: "Les couples amis : 4 × 25 = 100 ; 2 × 5 = 10 ; 8 × 125 = 1 000 ; 0,5 × 2 = 1 ; 2,5 × 4 = 10. On peut changer l'ordre des facteurs.",
          correction: "<p>" + t.map(function (x, i) {
            var ans = produit(x.f), k = nbNeg(x.f);
            return "<b>" + lettres(i) + "</b> " + k + " facteur" + (k > 1 ? "s" : "") + " négatif" + (k > 1 ? "s" : "") + " : " + (ans > 0 ? "positif" : "négatif") + ". Puis " + U.t(Math.abs(x.f[0])) + " × " + U.t(Math.abs(x.f[2])) + " = " + U.t(x.ami) + ", et " + U.t(x.ami) + " × " + x.k + " = " + U.t(Math.abs(ans)) + ". Résultat : <b>" + fr(ans) + "</b>.";
          }).join("<br>") + "</p>"
        };
      } },

    { id: "J4", c: 1, titre: "Diviser des décimaux",
      gen: function () {
        var pool = [[4.5, 9], [3, 0.5], [2, 8], [0.6, 3], [7.5, 3], [1, 0.5], [9, 2], [1.2, 4], [5, 0.5], [2, 0.25], [4.8, 6], [6.4, 8], [3, 4]];
        var t = U.melange(pool).slice(0, 3).map(function (x) { var s = signesDeux(); return [s[0] * x[0], s[1] * x[1]]; });
        return {
          enonce: "<p>Calcule sans calculatrice.</p>",
          champs: t.map(function (x) {
            var ans = r(x[0] / x[1]);
            return { k: "num", pre: P(x[0]) + " ÷ " + P(x[1]) + " =", ans: ans,
              p: pSigne(ans).concat([{ v: r(x[1] / x[0]), m: "Tu as divisé dans l'autre sens : c'est " + U.t(x[0]) + " qu'on partage." }]) };
          }),
          indice: "Le signe d'abord. Diviser par 0,5, c'est chercher combien de fois 0,5 dans le nombre : c'est le doubler !",
          correction: "<p>" + t.map(function (x) {
            var ans = r(x[0] / x[1]);
            return P(x[0]) + " ÷ " + P(x[1]) + " = <b>" + fr(ans) + "</b> <span class=\"cor-note\">car " + P(ans) + " × " + P(x[1]) + " = " + U.t(x[0]) + "</span>";
          }).join("<br>") + "</p>"
        };
      } },

    { id: "J5", c: 1, titre: "Le nombre manquant",
      gen: function () {
        var a = sg() * U.rnd(2, 9), m1 = sg() * U.rnd(2, 9), c1 = a * m1;
        var b = sg() * U.rnd(2, 9), q2 = sg() * U.rnd(2, 9), m2 = b * q2;
        var d = sg() * U.rnd(2, 9), m3 = sg() * U.rnd(2, 9), e = d * m3;
        if (a > 0 && m1 > 0) m1 = -m1, c1 = a * m1;
        var Q = "<b>□</b>";
        return {
          enonce: "<p>Trouve le nombre caché sous le carré. Vérifie en refaisant le calcul.</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> " + P(a) + " × " + Q + " = " + fr(c1) + " &nbsp;→ " + Q + " =", ans: m1, p: pSigne(m1, "Vérifie : " + U.t(a) + " × " + U.t(-m1) + " ne donne pas " + U.t(c1) + ". Le signe est faux.") },
            { k: "num", pre: "<b>b)</b> " + Q + " ÷ " + P(b) + " = " + fr(q2) + " &nbsp;→ " + Q + " =", ans: m2, p: pSigne(m2, "Vérifie : " + U.t(-m2) + " ÷ " + U.t(b) + " ne donne pas " + U.t(q2) + ". Le signe est faux.").concat([{ v: r(q2 / b), m: "Pour défaire une division, on multiplie : " + Q + " = " + U.t(q2) + " × " + U.t(b) + "." }]) },
            { k: "num", pre: "<b>c)</b> " + P(e) + " ÷ " + Q + " = " + fr(d) + " &nbsp;→ " + Q + " =", ans: m3, p: pSigne(m3, "Vérifie : " + U.t(e) + " ÷ " + U.t(-m3) + " ne donne pas " + U.t(d) + ". Le signe est faux.") }
          ],
          indice: "Cherche d'abord la distance à zéro (avec les tables), puis le signe avec la règle des signes.",
          correction: "<p><b>a)</b> " + Q + " = " + fr(c1) + " ÷ " + P(a) + " = <b>" + fr(m1) + "</b>. Vérification : " + P(a) + " × " + P(m1) + " = " + fr(c1) + ".</p>" +
            "<p><b>b)</b> On défait la division : " + Q + " = " + P(q2) + " × " + P(b) + " = <b>" + fr(m2) + "</b>. Vérification : " + P(m2) + " ÷ " + P(b) + " = " + fr(q2) + ".</p>" +
            "<p><b>c)</b> " + Q + " = " + fr(e) + " ÷ " + P(d) + " = <b>" + fr(m3) + "</b>. Vérification : " + P(e) + " ÷ " + P(m3) + " = " + fr(d) + ".</p>"
        };
      } },

    { id: "J6", c: 1, titre: "Le bloc passe en premier",
      gen: function () {
        function un(type) {
          var a = sg() * U.rnd(1, 12), op = U.pick(["+", "−"]), sgo = op === "+" ? 1 : -1, s, ans, ltr;
          if (type === 0) {
            var b = U.rnd(2, 9), c = -U.rnd(2, 9);
            s = fr(a) + " " + op + " " + fr(b) + " × " + P(c); ans = a + sgo * b * c; ltr = (a + sgo * b) * c;
            return { s: s, ans: ans, ltr: ltr, bloc: fr(b) + " × " + P(c), vb: b * c, a: a, op: op };
          }
          var d = U.rnd(2, 6), k = sg() * U.rnd(2, 9), bb = d * k, dd = k > 0 ? -d : (Math.random() < 0.5 ? d : -d);
          bb = dd * k;
          s = fr(a) + " " + op + " " + P(bb) + " ÷ " + P(dd); ans = a + sgo * k; ltr = r((a + sgo * bb) / dd);
          return { s: s, ans: ans, ltr: ltr, bloc: P(bb) + " ÷ " + P(dd), vb: k, a: a, op: op };
        }
        var t = [un(0), un(1)];
        if (Math.random() < 0.5) t.reverse();
        return {
          enonce: "<p>Calcule en respectant les " + PRI + ".</p>",
          champs: t.map(function (x, i) {
            return { k: "num", pre: "<b>" + lettres(i) + "</b> " + x.s + " =", ans: x.ans,
              p: (x.ltr !== x.ans ? [{ v: x.ltr, m: "Tu as calculé de gauche à droite. Le bloc × ou ÷ passe avant le + et le −." }] : []).concat(x.op === "−" ? [{ v: x.a + x.vb, m: "Le − devant le bloc est une soustraction : " + U.t(x.a) + " − " + (x.vb < 0 ? "(" + U.t(x.vb) + ")" : U.t(x.vb)) + "." }] : []) };
          }),
          indice: "Encadre le bloc × ou ÷ et calcule-le d'abord. Puis termine avec le + ou le −.",
          correction: "<p>" + t.map(function (x, i) {
            return "<b>" + lettres(i) + "</b> " + x.s + " = " + fr(x.a) + " " + x.op + " " + P(x.vb) + " = <b>" + fr(x.ans) + "</b>";
          }).join("<br>") + "</p>" + '<p class="cor-note">Le bloc × ou ÷ se calcule en premier, même quand il est à droite.</p>'
        };
      } },

    { id: "J7", c: 1, titre: "Remplace la lettre",
      gen: function () {
        var x = -U.rnd(2, 6);
        var pool = [
          function () { var k = U.rnd(2, 6), m = sg() * U.rnd(1, 9); return { e: lin(k, m), v: k * x + m, rep: fr(k) + " × " + P(x) + (m > 0 ? " + " + fr(m) : " − " + fr(-m)), p: [{ v: k + x + m, m: "Entre " + k + " et x, il y a un × caché : " + k + "x = " + k + " × x." }] }; },
          function () { var a = U.rnd(3, 12), k = U.rnd(2, 5); return { e: fr(a) + " − " + fr(k) + X, v: a - k * x, rep: fr(a) + " − " + fr(k) + " × " + P(x), p: [{ v: (a - k) * x, m: "Le − est une soustraction : le bloc " + k + " × x passe en premier." }, { v: a + k * x, m: "Soustraire un nombre négatif, c'est ajouter son opposé." }] }; },
          function () { var k = -U.rnd(2, 6), m = sg() * U.rnd(1, 9); return { e: lin(k, m), v: k * x + m, rep: fr(k) + " × " + P(x) + (m > 0 ? " + " + fr(m) : " − " + fr(-m)), p: [{ v: -k * x + m, m: "Deux facteurs négatifs : " + U.t(k) + " × (" + U.t(x) + ") est positif." }] }; },
          function () { var a = U.rnd(2, 15); return { e: fr(a) + " − " + X, v: a - x, rep: fr(a) + " − " + P(x), p: [{ v: a + x, m: "Soustraire " + U.t(x) + ", c'est ajouter " + U.t(-x) + "." }] }; }
        ];
        var t = U.melange(pool).slice(0, 2).map(function (f) { return f(); });
        return {
          enonce: "<p>Calcule chaque " + EL + " pour " + X + " = " + fr(x) + ".</p>",
          champs: t.map(function (q, i) { return { k: "num", pre: "<b>" + lettres(i) + "</b> " + q.e + " =", ans: q.v, p: q.p }; }),
          indice: "Remets le × caché et des parenthèses autour de " + U.t(x) + " : 3" + X + " devient 3 × (" + U.t(x) + ").",
          correction: "<p>" + t.map(function (q, i) { return "<b>" + lettres(i) + "</b> " + q.e + " = " + q.rep + " = <b>" + fr(q.v) + "</b>"; }).join("<br>") + "</p>" +
            '<p class="cor-note">On écrit d\'abord la ligne où l\'on remplace, avec le × et les parenthèses.</p>'
        };
      } },

    { id: "J8", c: 1, cahier: true, titre: "Je rédige, une ligne par étape",
      gen: function () {
        var a = -U.rnd(2, 9), b = U.rnd(2, 6), c = -U.rnd(2, 6);
        var d = U.rnd(2, 9), e = U.rnd(2, 6), f = -U.rnd(2, 6);
        var h = -U.rnd(2, 5), g = h * U.rnd(2, 6) * -1, i = U.rnd(2, 5), j = -U.rnd(2, 5);
        var A = a + b * c, B = d - e * f, C = g / h - i * j;
        return {
          champs: [U.n("A =", A), U.n("B =", B), U.n("C =", C)],
          enonce: "<p>Calcule en écrivant une ligne par étape. Encadre d'abord les blocs × et ÷.</p>" +
            "<p>A = " + fr(a) + " + " + fr(b) + " × " + P(c) + "<br>B = " + fr(d) + " − " + fr(e) + " × " + P(f) + "<br>C = " + P(g) + " ÷ " + P(h) + " − " + fr(i) + " × " + P(j) + "</p>",
          correction: U.redac(["A = " + fr(a) + " + " + fr(b) + " × " + P(c), "A = " + fr(a) + " + " + P(b * c), "A = <b>" + fr(A) + "</b>"]) +
            U.redac(["B = " + fr(d) + " − " + fr(e) + " × " + P(f), "B = " + fr(d) + " − " + P(e * f), "B = " + fr(d) + " + " + fr(-e * f), "B = <b>" + fr(B) + "</b>"]) +
            U.redac(["C = " + P(g) + " ÷ " + P(h) + " − " + fr(i) + " × " + P(j), "C = " + fr(g / h) + " − " + P(i * j), "C = " + fr(g / h) + " + " + fr(-i * j), "C = <b>" + fr(C) + "</b>"]) +
            '<p class="cor-note">Soustraire un nombre négatif, c\'est ajouter son opposé : la ligne « + » peut être faite de tête.</p>'
        };
      } },

    /* =================== CEINTURE VERTE : plusieurs étapes =================== */
    { id: "V1", c: 2, titre: "Deux blocs",
      gen: function () {
        var a = sg() * U.rnd(2, 9), b = -U.rnd(2, 6), c = U.rnd(2, 6), d = sg() * U.rnd(2, 9);
        var q = sg() * U.rnd(2, 8), e = -U.rnd(2, 6), f = q * e, g = U.rnd(2, 6), h = -U.rnd(2, 6);
        var A = a * b + c * d, B = q - g * h;
        var ltrA = (a * b + c) * d, ltrB = r((f / e - g) * h);
        return {
          enonce: "<p>Chaque calcul contient deux blocs. Calcule-les séparément, puis termine.</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> " + P(a) + " × " + P(b) + " + " + fr(c) + " × " + P(d) + " =", ans: A, p: [{ v: ltrA, m: "Tu as calculé de gauche à droite. Les deux blocs × passent avant le +." }].concat(pSigne(A, "Le signe est faux : revois chaque bloc avec la règle des signes.")) },
            { k: "num", pre: "<b>b)</b> " + P(f) + " ÷ " + P(e) + " − " + fr(g) + " × " + P(h) + " =", ans: B, p: [{ v: ltrB, m: "Tu as calculé de gauche à droite. Les blocs ÷ et × passent avant le −." }, { v: q + g * h, m: "Le − devant le bloc est une soustraction : soustraire un négatif, c'est ajouter." }] }
          ],
          indice: "Encadre les deux blocs. Calcule chacun de son côté, puis fais l'addition ou la soustraction.",
          correction: "<p><b>a)</b> " + P(a) + " × " + P(b) + " + " + fr(c) + " × " + P(d) + " = " + fr(a * b) + " + " + P(c * d) + " = <b>" + fr(A) + "</b></p>" +
            "<p><b>b)</b> " + P(f) + " ÷ " + P(e) + " − " + fr(g) + " × " + P(h) + " = " + fr(q) + " − " + P(g * h) + " = " + fr(q) + " + " + fr(-g * h) + " = <b>" + fr(B) + "</b></p>"
        };
      } },

    { id: "V2", c: 2, titre: "Avec ou sans parenthèses",
      gen: function () {
        var a = sg() * U.rnd(2, 12), b = sg() * U.rnd(2, 9), c = -U.rnd(2, 6);
        if (a + b === 0) b = b + (b > 0 ? 1 : -1);
        var avec = (a + b) * c, sans = a + b * c;
        var ord = Math.random() < 0.5;
        var f1 = { k: "num", pre: "(" + somme(a, b) + ") × " + P(c) + " =", ans: avec, p: (sans !== avec ? [{ v: sans, m: "Les parenthèses passent avant tout : calcule d'abord " + U.t(a) + (b < 0 ? " − " + U.t(-b) : " + " + U.t(b)) + "." }] : []).concat(pSigne(avec)) };
        var f2 = { k: "num", pre: somme(a, b) + " × " + P(c) + " =", ans: sans, p: (sans !== avec ? [{ v: avec, m: "Ici, pas de parenthèses : le × passe avant le " + (b < 0 ? "−" : "+") + "." }] : []) };
        var t = ord ? [f1, f2] : [f2, f1];
        t[0].pre = "<b>a)</b> " + t[0].pre; t[1].pre = "<b>b)</b> " + t[1].pre;
        return {
          enonce: "<p>Mêmes nombres, mêmes opérations… Calcule les deux.</p>",
          champs: t,
          correction: "<p>Avec parenthèses : (" + somme(a, b) + ") × " + P(c) + " = " + fr(a + b) + " × " + P(c) + " = <b>" + fr(avec) + "</b></p>" +
            "<p>Sans parenthèses : " + somme(a, b) + " × " + P(c) + " = " + fr(a) + " + " + P(b * c) + " = <b>" + fr(sans) + "</b></p>" +
            '<p class="cor-note">Les parenthèses commandent. Sans elles, le bloc × passe avant le + et le −.</p>'
        };
      } },

    { id: "V3", c: 2, titre: "Le carré et son signe",
      gen: function () {
        var a = U.rnd(2, 9), b = U.rnd(2, 9), k = U.rnd(2, 5), c = U.rnd(2, 5), d = U.rnd(1, 6), e = d + U.rnd(2, 6), f = U.rnd(1, 9);
        var pool = [
          { pre: "(" + fr(-a) + ")² =", ans: a * a, cor: "(" + fr(-a) + ")² = " + P(-a) + " × " + P(-a) + " = <b>" + fr(a * a) + "</b>", p: [{ v: -a * a, m: "Le signe − est dans la parenthèse : (" + U.t(-a) + ")² = (" + U.t(-a) + ") × (" + U.t(-a) + "), deux facteurs négatifs." }, { v: -2 * a, m: "Le carré, ce n'est pas « × 2 » : c'est le nombre multiplié par lui-même." }] },
          { pre: "−" + fr(b) + "² =", ans: -b * b, cor: "−" + fr(b) + "² = −(" + b + " × " + b + ") = <b>" + fr(-b * b) + "</b>", p: [{ v: b * b, m: "Sans parenthèses, le carré ne porte que sur " + b + " : −" + b + "² = −(" + b + " × " + b + ")." }] },
          { pre: fr(k) + " × (" + fr(-c) + ")² =", ans: k * c * c, cor: fr(k) + " × (" + fr(-c) + ")² = " + fr(k) + " × " + fr(c * c) + " = <b>" + fr(k * c * c) + "</b>", p: [{ v: k * k * c * c, m: "Le carré passe avant le × : calcule d'abord (" + U.t(-c) + ")², puis multiplie par " + k + "." }, { v: -k * c * c, m: "(" + U.t(-c) + ")² est positif : deux facteurs négatifs." }] },
          { pre: "(" + fr(d) + " − " + fr(e) + ")² − " + fr(f) + " =", ans: (d - e) * (d - e) - f, cor: "(" + fr(d) + " − " + fr(e) + ")² − " + fr(f) + " = (" + fr(d - e) + ")² − " + fr(f) + " = " + fr((d - e) * (d - e)) + " − " + fr(f) + " = <b>" + fr((d - e) * (d - e) - f) + "</b>", p: [{ v: -(d - e) * (d - e) - f, m: "(" + U.t(d - e) + ")² est positif : deux facteurs négatifs." }, { v: d * d - e * e - f, m: "Les parenthèses d'abord : calcule " + d + " − " + e + ", puis le carré." }] }
        ];
        var t = U.melange(pool).slice(0, 3);
        return {
          enonce: "<p>Avant de calculer, demande-toi : de quoi prend-on le " + CAR + " ?</p>",
          champs: t.map(function (x, i) { return { k: "num", pre: "<b>" + lettres(i) + "</b> " + x.pre, ans: x.ans, p: x.p }; }),
          indice: "Le carré porte sur ce qui est juste devant lui : (−3)² = 9, mais −3² = −9. Ordre : parenthèses, carrés, × et ÷, + et −.",
          correction: "<p>" + t.map(function (x, i) { return "<b>" + lettres(i) + "</b> " + x.cor; }).join("<br>") + "</p>"
        };
      } },

    { id: "V4", c: 2, titre: "La barre, une parenthèse invisible",
      gen: function () {
        function un() {
          var q, den, num, a, b, c, d;
          do {
            q = sg() * U.rnd(2, 6); den = sg() * U.rnd(2, 8); num = q * den;
            a = sg() * U.rnd(1, 15); b = num - a; c = sg() * U.rnd(1, 9); d = c - den;
          } while (!b || !d || Math.abs(b) > 30);
          var haut = somme(a, b), bas = fr(c) + (d < 0 ? " + " + fr(-d) : " − " + fr(d));
          return { haut: haut, bas: bas, num: num, den: den, q: q, piege: r(a + b / den) };
        }
        var t = [un(), un()];
        return {
          enonce: "<p>Calcule le haut, puis le bas, puis divise.</p>",
          champs: t.map(function (x, i) {
            return { k: "num", pre: "<b>" + lettres(i) + "</b> " + fra(x.haut, x.bas) + " =", ans: x.q,
              p: pSigne(x.q, "Le signe est faux : regarde le signe du haut et celui du bas.").concat(x.piege !== x.q ? [{ v: x.piege, m: "La barre agit comme des parenthèses : on calcule TOUT le haut et TOUT le bas avant de diviser." }] : []) };
          }),
          indice: "Imagine des parenthèses autour du haut et autour du bas : (haut) ÷ (bas).",
          correction: "<p>" + t.map(function (x, i) {
            return "<b>" + lettres(i) + "</b> " + fra(x.haut, x.bas) + " = " + fra(fr(x.num), fr(x.den)) + " = " + fr(x.num) + " ÷ " + P(x.den) + " = <b>" + fr(x.q) + "</b>";
          }).join("<br>") + "</p>"
        };
      } },

    { id: "V5", c: 2, titre: "Quand x est négatif",
      gen: function () {
        var x = -U.rnd(2, 5), xx = x * x;
        var pool = [
          { e: X + "² − " + X, v: xx - x, cor: "(" + fr(x) + ")² − " + P(x) + " = " + fr(xx) + " + " + fr(-x), p: [{ v: xx + x, m: "Soustraire " + U.t(x) + ", c'est ajouter " + U.t(-x) + "." }, { v: -xx - x, m: "(" + U.t(x) + ")² est positif : deux facteurs négatifs." }] },
          { e: "2" + X + "²", v: 2 * xx, cor: "2 × (" + fr(x) + ")² = 2 × " + fr(xx), p: [{ v: 4 * xx, m: "Le carré ne porte que sur x : calcule d'abord x², puis multiplie par 2." }, { v: -2 * xx, m: "(" + U.t(x) + ")² est positif." }] },
          { e: "−" + X + "²", v: -xx, cor: "−(" + fr(x) + ")² = −" + fr(xx), p: [{ v: xx, m: "−x², c'est l'opposé de x² : calcule x², puis change le signe." }] },
          { e: X + "² + 3" + X, v: xx + 3 * x, cor: "(" + fr(x) + ")² + 3 × " + P(x) + " = " + fr(xx) + " + " + P(3 * x), p: [{ v: -xx + 3 * x, m: "(" + U.t(x) + ")² est positif : deux facteurs négatifs." }, { v: xx + 3 + x, m: "3x = 3 × x : il y a un × caché." }] },
          { e: "1 − " + X + "²", v: 1 - xx, cor: "1 − (" + fr(x) + ")² = 1 − " + fr(xx), p: [{ v: 1 + xx, m: "On soustrait x², qui est positif : le résultat est négatif." }] },
          { e: "−" + X + " + 4", v: -x + 4, cor: "−" + P(x) + " + 4 = " + fr(-x) + " + 4", p: [{ v: x + 4, m: "−x est l'opposé de x : quand x est négatif, −x est positif." }] }
        ];
        var t = U.melange(pool).slice(0, 3);
        return {
          enonce: "<p>Calcule chaque " + EL + " pour " + X + " = " + fr(x) + ".</p>",
          champs: t.map(function (q, i) { return { k: "num", pre: "<b>" + lettres(i) + "</b> " + q.e + " =", ans: q.v, p: q.p }; }),
          indice: "Remplace chaque " + X + " par (" + U.t(x) + "), avec ses parenthèses. Le carré se calcule avant le × et le −.",
          correction: "<p>" + t.map(function (q, i) { return "<b>" + lettres(i) + "</b> " + q.e + " = " + q.cor + " = <b>" + fr(q.v) + "</b>"; }).join("<br>") + "</p>" +
            '<p class="cor-note">Pour x négatif : x² est positif, et −x aussi.</p>'
        };
      } },

    { id: "V6", c: 2, titre: "Vraie ou fausse ?",
      gen: function () {
        var x = -U.rnd(1, 5), k = U.pick([2, 3, 4, -2, -3]), p = U.pick([1, -1, 2, -4, 5].filter(function (v) { return v !== k; })), m = sg() * U.rnd(1, 9);
        var g = k * x + m, vraie = Math.random() < 0.5, q = g - p * x + (vraie ? 0 : sg() * U.rnd(1, 4)), d = p * x + q;
        return {
          enonce: "<p>L'égalité " + lin(k, m) + " = " + lin(p, q) + " est-elle vraie pour " + X + " = " + fr(x) + " ?</p><p>Calcule chaque côté tout seul, puis conclus.</p>",
          champs: [
            { k: "num", pre: "À gauche : " + lin(k, m) + " =", ans: g, p: [{ v: k + x + m, m: "Remets le × caché : " + U.t(k) + "x = " + U.t(k) + " × x." }, { v: -k * x + m, m: "Revois le signe du produit " + U.t(k) + " × (" + U.t(x) + ")." }] },
            { k: "num", pre: "À droite : " + lin(p, q) + " =", ans: d, p: [{ v: -p * x + q, m: "Revois le signe du produit " + U.t(p) + " × (" + U.t(x) + ")." }] },
            { k: "choix", q: "Pour " + X + " = " + U.t(x) + ", l'égalité est :", o: [{ t: "vraie", ok: g === d, m: "Compare tes deux résultats : sont-ils égaux ?" }, { t: "fausse", ok: g !== d, m: "Compare tes deux résultats : sont-ils égaux ?" }] }
          ],
          correction: "<p>À gauche : " + fr(k) + " × " + P(x) + (m > 0 ? " + " + fr(m) : " − " + fr(-m)) + " = <b>" + fr(g) + "</b></p>" +
            "<p>À droite : " + (p === 1 ? "" : p === -1 ? "−" : fr(p) + " × ") + P(x) + (q > 0 ? " + " + fr(q) : q < 0 ? " − " + fr(-q) : "") + " = <b>" + fr(d) + "</b></p>" +
            "<p>" + (g === d ? "Même résultat des deux côtés : l'égalité est <b>vraie</b> pour x = " + U.t(x) + "." : fr(g) + " ≠ " + fr(d) + " : l'égalité est <b>fausse</b> pour x = " + U.t(x) + ".") + "</p>"
        };
      } },

    { id: "V7", c: 2, titre: "La chaîne",
      gen: function () {
        var v, ops, vals, ok;
        do {
          v = sg() * U.pick([24, 36, 48, 60, 72, 96, 120]); ops = []; vals = []; ok = true;
          var cur = v;
          for (var i = 0; i < 3; i++) {
            var kk = U.pick([-2, -3, -4, -6, 2, 3, 4, 8, -5]), op = Math.random() < 0.55 && cur % kk === 0 ? "÷" : "×";
            if (i === 0 && cur % kk === 0) op = "÷";
            cur = op === "÷" ? cur / kk : cur * kk;
            ops.push([op, kk]); vals.push(cur);
          }
          if (vals.some(function (x) { return Math.abs(x) > 600 || x === 0; }) || nbNeg(ops.map(function (o) { return o[1]; })) === 0) ok = false;
        } while (!ok);
        var pre = fr(v);
        return {
          enonce: "<p>Pars de " + fr(v) + " et calcule chaque étape de la chaîne.</p><p>" + fr(v) + ops.map(function (o, i) { return " → " + o[0] + " " + P(o[1]) + " → <b>" + "①②③".charAt(i) + "</b>"; }).join("") + "</p>",
          champs: vals.map(function (x, i) {
            return { k: "num", pre: "①②③".charAt(i) + " =", ans: x, p: pSigne(x, "Bonne distance à zéro, mais le signe est faux. Revois la règle des signes à cette étape.") };
          }),
          correction: "<p>" + vals.map(function (x, i) { var avant = i ? vals[i - 1] : v; return P(avant) + " " + ops[i][0] + " " + P(ops[i][1]) + " = <b>" + fr(x) + "</b>"; }).join("<br>") + "</p>"
        };
      } },

    { id: "V8", c: 2, cahier: true, titre: "Les erreurs de Noah",
      champs: [U.n("a)", 11), U.n("b)", -9), U.n("c)", -8), U.n("d)", -10)],
          enonce: "<p>Les quatre calculs de Noah sont faux. Dans ton cahier, écris le bon calcul, puis son erreur en quelques mots.</p>" +
        "<ul><li><b>a)</b> 5 − 2 × " + P(-3) + " = 3 × " + P(-3) + " = " + fr(-9) + "</li><li><b>b)</b> −3² = " + fr(9) + "</li><li><b>c)</b> 12 ÷ " + P(-3) + " × 2 = 12 ÷ " + P(-6) + " = " + fr(-2) + "</li><li><b>d)</b> " + fr(-8) + " − 5 + 3 = " + fr(-8) + " − 8 = " + fr(-16) + "</li></ul>",
      indice: "Pour chaque calcul, demande-toi : quelle opération Noah a-t-il faite en premier ? Était-ce la bonne ?",
      correction: U.redac(["<b>a)</b> 5 − 2 × " + P(-3) + " = 5 − " + P(-6) + " = 5 + 6 = <b>11</b>"]) + '<p class="cor-note">Noah a fait la soustraction avant la multiplication.</p>' +
        U.redac(["<b>b)</b> −3² = −(3 × 3) = <b>" + fr(-9) + "</b>"]) + '<p class="cor-note">Le carré ne porte que sur le 3, pas sur le signe −.</p>' +
        U.redac(["<b>c)</b> 12 ÷ " + P(-3) + " × 2 = " + P(-4) + " × 2 = <b>" + fr(-8) + "</b>"]) + '<p class="cor-note">÷ et × ont la même priorité : on calcule de gauche à droite.</p>' +
        U.redac(["<b>d)</b> " + fr(-8) + " − 5 + 3 = " + fr(-13) + " + 3 = <b>" + fr(-10) + "</b>"]) + '<p class="cor-note">+ et − ont la même priorité : de gauche à droite.</p>' },

    /* =================== CEINTURE BLEUE : un problème concret =================== */
    { id: "C1", c: 3, titre: "Remonter le temps",
      gen: function () {
        var d = U.pick([1.5, 2, 2.5, 3, 0.5]), h1 = U.pick([20, 21, 22, 23]), h2 = U.pick([3, 4, 5, 6]), k = (h2 - h1 + 24) % 24, T = -U.rnd(2, 9), ans = r(T + k * d);
        return {
          enonce: "<p>Une nuit d'hiver, la température baisse de " + fr(d) + " °C par heure, toujours au même rythme.</p><p>À " + h2 + " h du matin, il fait " + fr(T) + " °C.</p><p>Quelle température faisait-il la veille à " + h1 + " h ?</p>",
          champs: [{ k: "num", pre: "À " + h1 + " h, il faisait", post: "°C", ans: ans,
            p: [{ v: r(T - k * d), m: "Tu as continué à descendre. On remonte le temps : avant, il faisait plus chaud." }, { v: r(k * d), m: "C'est l'écart de température. Ajoute-le à la température de " + h2 + " h." }, { v: r(T + (h2 - h1) * d), m: "Compte bien les heures entre " + h1 + " h et " + h2 + " h (on passe minuit)." }] }],
          indice: "Compte les heures entre " + h1 + " h et " + h2 + " h. « Il y a " + k + " h », c'est −" + k + " ; une baisse de " + U.t(d) + " °C, c'est −" + U.t(d) + ".",
          correction: "<p>De " + h1 + " h à " + h2 + " h, il y a " + k + " heures. En remontant le temps : " + P(-k) + " × " + P(-d) + " = " + fr(r(k * d)) + " (deux facteurs négatifs).</p><p>Il faisait donc " + fr(r(k * d)) + " °C de plus : " + fr(T) + " + " + fr(r(k * d)) + " = <b>" + fr(ans) + " °C</b>.</p>"
        };
      } },

    { id: "C2", c: 3, titre: "Le quiz",
      gen: function () {
        var b = U.pick([5, 4, 3]), m = b === 3 ? 2 : U.pick([2, 3]), g = U.rnd(5, 10), w = U.rnd(4, 10), S = g * b - w * m;
        var g2 = U.rnd(3, 7), w2 = Math.ceil(g2 * b / m) + U.rnd(1, 3), S2 = g2 * b - w2 * m;
        return {
          enonce: "<p>Au quiz de la classe, une bonne réponse rapporte " + b + " points, une mauvaise réponse fait perdre " + m + " point" + (m > 1 ? "s" : "") + ".</p><p><b>a)</b> Léna a " + g + " bonnes réponses et " + w + " mauvaises. Quel est son score ?</p><p><b>b)</b> Sacha a " + g2 + " bonnes réponses et un score de " + fr(S2) + " points. Combien a-t-il de mauvaises réponses ?</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> Score de Léna :", post: "points", ans: S, p: [{ v: g * b + w * m, m: "Une mauvaise réponse fait perdre des points : c'est " + w + " × (−" + m + ")." }, { v: g * b - w, m: "Chaque mauvaise réponse fait perdre " + m + " points, pas 1." }] },
            { k: "num", pre: "<b>b)</b> Mauvaises réponses de Sacha :", ans: w2, p: [{ v: g2 * b - S2, m: "C'est le nombre de points perdus. Combien de fois " + m + " ?" }, { v: -w2, m: "C'est un nombre de réponses : il est positif." }] }
          ],
          indice: "Perdre " + m + " points, c'est ajouter −" + m + ". Pour b) : ses bonnes réponses lui donnent " + g2 * b + " points. Combien en a-t-il perdu pour arriver à " + U.t(S2) + " ?",
          correction: "<p><b>a)</b> " + g + " × " + b + " + " + w + " × " + P(-m) + " = " + g * b + " + " + P(-w * m) + " = <b>" + fr(S) + " points</b>.</p>" +
            "<p><b>b)</b> Bonnes réponses : " + g2 + " × " + b + " = " + g2 * b + " points. De " + g2 * b + " à " + U.t(S2) + ", il a perdu " + (g2 * b - S2) + " points, et " + (g2 * b - S2) + " ÷ " + m + " = <b>" + w2 + " mauvaises réponses</b>.</p>" +
            '<p class="cor-note">Vérification : ' + g2 * b + " + " + w2 + " × (−" + m + ") = " + U.t(S2) + ".</p>"
        };
      } },

    { id: "C3", c: 3, titre: "Grand froid en Laponie",
      gen: function () {
        var t, moy, s;
        do {
          moy = -U.rnd(2, 7); t = [];
          for (var i = 0; i < 6; i++) t.push(U.rnd(-14, 4));
          s = t.reduce(function (a, b) { return a + b; }, 0);
          t.push(7 * moy - s);
        } while (t[6] < -16 || t[6] > 5);
        var jours = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
        return {
          enonce: "<p>Voici les températures relevées à Kiruna, chaque matin à 7 h, pendant une semaine (en °C).</p>" +
            '<p class="n" style="white-space:normal">' + t.map(fr).join(" ; ") + "</p><p>Calcule la température moyenne de la semaine.</p>",
          champs: [{ k: "num", pre: "Moyenne =", post: "°C", ans: moy, p: [{ v: 7 * moy, m: "C'est la somme des températures. Il reste à diviser par le nombre de jours." }, { v: -moy, m: "Le signe est faux : une somme négative divisée par 7 donne un nombre négatif." }] }],
          indice: "Additionne les 7 relevés (regroupe les négatifs ensemble, les positifs ensemble), puis divise par 7.",
          correction: "<p>Somme des négatifs : " + fr(t.filter(function (x) { return x < 0; }).reduce(function (a, b) { return a + b; }, 0)) + ". Somme des positifs : " + fr(t.filter(function (x) { return x > 0; }).reduce(function (a, b) { return a + b; }, 0)) + ".</p><p>Somme totale : " + fr(7 * moy) + ". Moyenne : " + P(7 * moy) + " ÷ 7 = <b>" + fr(moy) + " °C</b>.</p>"
        };
      } },

    { id: "C4", c: 3, titre: "Le sous-marin",
      gen: function () {
        var t = U.pick([4, 5, 6, 8]), v = U.pick([12, 15, 18, 20, 25, 30]), D = v * t, A0 = -U.rnd(2, 9) * 10, k = U.rnd(3, 12), Ak = A0 - k * v;
        if (k === t) k++; Ak = A0 - k * v;
        return {
          enonce: "<p>Un sous-marin de recherche est à l'altitude " + fr(A0) + " m (" + Math.abs(A0) + " m sous la surface).</p><p>Il descend de " + D + " m en " + t + " minutes, toujours au même rythme.</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> Variation de son altitude chaque minute :", post: "m", ans: -v, p: [{ v: v, m: "Il descend : son altitude diminue, la variation est négative." }, { v: r(t / D), m: "Tu as divisé dans l'autre sens : on partage " + D + " m en " + t + " minutes." }] },
            { k: "num", pre: "<b>b)</b> Son altitude au bout de " + k + " minutes :", post: "m", ans: Ak, p: [{ v: A0 + k * v, m: "Il descend : l'altitude doit être plus basse qu'au départ." }, { v: -k * v, m: "C'est la variation. Ajoute-la à l'altitude de départ, " + U.t(A0) + " m." }] }
          ],
          indice: "Une descente, c'est une variation négative : " + fr(-D) + " m en " + t + " minutes.",
          correction: "<p><b>a)</b> " + P(-D) + " ÷ " + t + " = <b>" + fr(-v) + " m</b> par minute.</p><p><b>b)</b> En " + k + " minutes : " + k + " × " + P(-v) + " = " + fr(-k * v) + " m. Altitude : " + fr(A0) + " + " + P(-k * v) + " = <b>" + fr(Ak) + " m</b>.</p>"
        };
      } },

    { id: "C5", c: 3, titre: "Au sommet de la station",
      gen: function () {
        var A1 = U.pick([1000, 1100, 1200, 1300, 1500]), n = U.rnd(8, 20), A2 = A1 + 100 * n, T1 = U.rnd(1, 8), ans = r(T1 - 0.6 * n);
        return {
          enonce: "<p>Au pied d'une station de ski, à " + fr(A1) + " m d'altitude, il fait " + fr(T1) + " °C.</p><p>Quand on monte de 100 m, la température baisse de 0,6 °C.</p><p>Quelle température fait-il au sommet, à " + fr(A2) + " m ?</p>",
          champs: [{ k: "num", pre: "Au sommet :", post: "°C", ans: ans,
            p: [{ v: r(T1 - 0.6 * A2 / 100), m: "On ne monte pas de " + U.t(A2) + " m : on part déjà de " + U.t(A1) + " m." }, { v: r(-0.6 * n), m: "C'est la variation. Ajoute-la à la température du pied." }, { v: r(T1 + 0.6 * n), m: "La température baisse quand on monte." }] }],
          indice: "De combien de fois 100 m monte-t-on entre " + U.t(A1) + " m et " + U.t(A2) + " m ?",
          correction: "<p>On monte de " + fr(A2) + " − " + fr(A1) + " = " + fr(100 * n) + " m, soit " + n + " fois 100 m.</p><p>Variation : " + n + " × " + P(-0.6) + " = " + fr(r(-0.6 * n)) + " °C.</p><p>Au sommet : " + fr(T1) + " + " + P(r(-0.6 * n)) + " = <b>" + fr(ans) + " °C</b>.</p>"
        };
      } },

    { id: "C6", c: 3, titre: "Le niveau du lac",
      gen: function () {
        var d = U.pick([0.5, 1.5, 2, 2.5]), w = U.rnd(2, 4), v = U.rnd(1, 3), L = U.rnd(60, 95), a1 = r(L + 7 * w * d), a2 = r(L - 7 * v * d);
        return {
          enonce: "<p>Pendant une sécheresse, le niveau d'un lac baisse de " + fr(d) + " cm par jour. Une règle graduée plantée dans l'eau indique aujourd'hui " + L + " cm.</p><p>Que montrait-elle il y a " + w + " semaines ? Que montrera-t-elle dans " + v + " semaine" + (v > 1 ? "s" : "") + ", si la sécheresse continue ?</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> Il y a " + w + " semaines :", post: "cm", ans: a1, p: [{ v: r(L - 7 * w * d), m: "Avant la baisse, le niveau était plus haut." }, { v: r(L + w * d), m: "Une semaine, c'est 7 jours." }] },
            { k: "num", pre: "<b>b)</b> Dans " + v + " semaine" + (v > 1 ? "s" : "") + " :", post: "cm", ans: a2, p: [{ v: r(L + 7 * v * d), m: "Le niveau continue de baisser." }, { v: r(L - v * d), m: "Une semaine, c'est 7 jours." }] }
          ],
          indice: "« Il y a " + w + " semaines », c'est " + U.t(-w) + " × 7 jours. Une baisse de " + U.t(d) + " cm, c'est " + U.t(-d) + ".",
          correction: "<p><b>a)</b> " + P(-w) + " × 7 × " + P(-d) + " = " + fr(r(7 * w * d)) + " : le niveau était " + U.t(r(7 * w * d)) + " cm plus haut. " + L + " + " + fr(r(7 * w * d)) + " = <b>" + fr(a1) + " cm</b>.</p>" +
            "<p><b>b)</b> " + v + " × 7 × " + P(-d) + " = " + fr(r(-7 * v * d)) + ". " + L + " + " + P(r(-7 * v * d)) + " = <b>" + fr(a2) + " cm</b>.</p>"
        };
      } },

    { id: "C7", c: 3, cahier: true, titre: "Le compte de Mme Diallo",
      gen: function () {
        var S0 = -U.rnd(2, 9) * 5, k1 = U.rnd(2, 4), p1 = U.pick([12, 15, 8, 20, 14]), k2 = U.rnd(2, 4), p2 = U.pick([25, 20, 30, 35]), S = S0 + k1 * -p1 + k2 * p2;
        return {
          champs: [U.n("Nouveau solde :", S, "€")],
          enonce: "<p>Le compte de Mme Diallo est à " + fr(S0) + " € (elle est à découvert).</p><p>Elle paie " + k1 + " fois " + p1 + " € de cantine, puis reçoit " + k2 + " virements de " + p2 + " €.</p><p>Dans ton cahier, écris le nouveau solde en <b>une seule expression</b>, puis calcule-le ligne par ligne.</p>",
          indice: "Payer " + p1 + " €, c'est ajouter " + U.t(-p1) + ". L'expression commence par " + U.t(S0) + " + " + k1 + " × (" + U.t(-p1) + ") …",
          correction: U.redac([fr(S0) + " + " + k1 + " × " + P(-p1) + " + " + k2 + " × " + fr(p2), "= " + fr(S0) + " + " + P(-k1 * p1) + " + " + fr(k2 * p2), "= " + fr(S0 - k1 * p1) + " + " + fr(k2 * p2), "= <b>" + fr(S) + "</b>"]) +
            "<p>Le nouveau solde est de <b>" + fr(S) + " €</b>" + (S < 0 ? " : elle est encore à découvert." : ".") + "</p>"
        };
      } },

    /* =================== CEINTURE NOIRE : un défi de raisonnement =================== */
    { id: "N1", c: 4, titre: "Le jeu des cartes",
      gen: function () {
        var c;
        do { c = U.melange([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]).slice(0, 5); } while (nbNeg(c) < 2 || nbNeg(c) > 3);
        c.sort(function (a, b) { return a - b; });
        var ps = [];
        for (var i = 0; i < 5; i++) for (var j = i + 1; j < 5; j++) for (var k = j + 1; k < 5; k++) ps.push(c[i] * c[j] * c[k]);
        var mx = Math.max.apply(null, ps), mn = Math.min.apply(null, ps), nmx = c[2] * c[3] * c[4], nmn = c[0] * c[1] * c[2];
        var cartes = c.map(function (x) { return '<span style="display:inline-block;min-width:2.4em;text-align:center;padding:6px 4px;margin:2px;border:2px solid #1b2a5e;border-radius:8px;background:' + (x < 0 ? "#dce8fb" : "#fff6d6") + '">' + fr(x) + "</span>"; }).join(" ");
        return {
          enonce: "<p>Tu choisis 3 cartes parmi les 5, et tu multiplies leurs nombres.</p><p>" + cartes + "</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> Le plus grand produit possible :", ans: mx, p: nmx !== mx ? [{ v: nmx, m: "Tu as pris les trois plus grands nombres. Mais deux négatifs donnent un produit positif…" }] : [] },
            { k: "num", pre: "<b>b)</b> Le plus petit produit possible :", ans: mn, p: nmn !== mn ? [{ v: nmn, m: "Le plus petit, c'est le plus loin possible de zéro du côté négatif. Essaie d'autres cartes." }] : [] }
          ],
          indice: "Pour le plus grand : il faut un produit positif, donc 0 ou 2 cartes négatives. Pour le plus petit : un produit négatif, le plus loin possible de zéro.",
          correction: "<p>On essaie les choix possibles, en pensant d'abord au signe.</p><p><b>a)</b> Le plus grand produit : <b>" + fr(mx) + "</b>. <b>b)</b> Le plus petit : <b>" + fr(mn) + "</b>.</p>" +
            '<p class="cor-note">Toutes les possibilités : ' + ps.map(fr).join(" ; ") + ".</p>"
        };
      } },

    { id: "N2", c: 4, titre: "Des produits géants",
      gen: function () {
        var n = U.pick([2025, 2026, 2027, 2028, 999, 1000]), a = U.rnd(3, 6), b = U.rnd(3, 6), f = 1;
        for (var i = 1; i <= a; i++) f *= i;
        var p2 = a % 2 ? -f : f, p1 = n % 2 ? -1 : 1;
        return {
          enonce: "<p>Calcule, sans tout écrire.</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> " + P(-1) + " × " + P(-1) + " × … × " + P(-1) + ", avec " + fr(n) + " facteurs =", ans: p1, p: [{ v: -p1, m: fr(n) + " est-il pair ou impair ?" }] },
            { k: "num", pre: "<b>b)</b> le produit de tous les entiers de " + fr(-a) + " à " + fr(-1) + " =", ans: p2, p: [{ v: -p2, m: "Combien y a-t-il de facteurs négatifs ? " + a + ", c'est " + (a % 2 ? "impair" : "pair") + "." }] },
            { k: "num", pre: "<b>c)</b> le produit de tous les entiers de " + fr(-b) + " à " + fr(b) + " =", ans: 0, p: [] }
          ],
          indice: "Pour c), écris tous les entiers de " + U.t(-b) + " à " + U.t(b) + " : n'en oublie aucun !",
          correction: "<p><b>a)</b> " + fr(n) + " facteurs négatifs : nombre " + (n % 2 ? "impair" : "pair") + ", donc <b>" + fr(p1) + "</b>.</p>" +
            "<p><b>b)</b> " + Array.apply(null, Array(a)).map(function (_, i) { return P(-(a - i)); }).join(" × ") + " : " + a + " facteurs négatifs, donc " + (a % 2 ? "négatif" : "positif") + ". Résultat : <b>" + fr(p2) + "</b>.</p>" +
            "<p><b>c)</b> Parmi les entiers de " + fr(-b) + " à " + fr(b) + ", il y a <b>0</b> : le produit est nul.</p>"
        };
      } },

    { id: "N3", c: 4, titre: "Je pense à un nombre",
      gen: function () {
        var k1 = U.pick([-2, -3, -4, -5]), k2 = U.pick([2, 3, -2, -3, 4]), m = sg() * U.rnd(1, 9), q = sg() * U.rnd(2, 9), x = q * k1, R = q * k2 + m;
        return {
          enonce: "<p>Je pense à un nombre. Je le divise par " + fr(k1) + ", puis je multiplie le résultat par " + fr(k2) + ", puis " + (m > 0 ? "j'ajoute " + m : "je soustrais " + -m) + ".</p><p>J'obtiens " + fr(R) + ". À quel nombre ai-je pensé ?</p>",
          champs: [{ k: "num", pre: "J'ai pensé à", ans: x, p: [{ v: -x, m: "Vérifie en refaisant le programme avec ton nombre : le signe n'est pas le bon." }, { v: r((R + m) / k2 * k1), m: "Pour défaire « " + (m > 0 ? "ajouter " + m : "soustraire " + -m) + " », on fait l'inverse." }] }],
          indice: "Pars de la fin et défais chaque étape, dans l'ordre inverse : une multiplication se défait par une division, une division par une multiplication.",
          correction: "<p>On remonte le programme à l'envers :</p>" +
            U.redac([fr(R) + (m > 0 ? " − " + m : " + " + -m) + " = " + fr(R - m), fr(R - m) + " ÷ " + P(k2) + " = " + fr(q), fr(q) + " × " + P(k1) + " = <b>" + fr(x) + "</b>"]) +
            '<p class="cor-note">Vérification : ' + Pt(x) + " ÷ " + Pt(k1) + " = " + U.t(q) + " ; " + Pt(q) + " × " + Pt(k2) + " = " + U.t(q * k2) + " ; " + U.t(q * k2) + (m > 0 ? " + " + m : " − " + -m) + " = " + U.t(R) + ".</p>"
        };
      } },

    { id: "N4", c: 4, titre: "Les cartes dans les cases",
      gen: function () {
        var c;
        do { c = U.melange([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]).slice(0, 3); } while (!nbNeg(c) || nbNeg(c) === 3);
        var perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], best = null, worst = null, ltr = [];
        perms.forEach(function (p) {
          var a = c[p[0]], b = c[p[1]], d = c[p[2]], v = a - b * d;
          if (!best || v > best.v) best = { v: v, a: a, b: b, d: d };
          if (!worst || v < worst.v) worst = { v: v, a: a, b: b, d: d };
          ltr.push((a - b) * d);
        });
        var lmax = Math.max.apply(null, ltr), lmin = Math.min.apply(null, ltr), Bx = '<span style="display:inline-block;width:1.6em;height:1.4em;border:2px solid #1b2a5e;border-radius:4px;vertical-align:middle"></span>';
        function ecr(o) { return fr(o.a) + " − " + P(o.b) + " × " + P(o.d) + " = " + fr(o.a) + " − " + P(o.b * o.d) + " = <b>" + fr(o.v) + "</b>"; }
        return {
          enonce: "<p>Place les trois cartes " + c.map(fr).join(" ; ") + ", une par case :</p><p style=\"font-size:1.3em\">" + Bx + " − " + Bx + " × " + Bx + "</p><p>Trouve le plus grand résultat possible, puis le plus petit.</p>",
          champs: [
            { k: "num", pre: "<b>a)</b> Le plus grand :", ans: best.v, p: lmax !== best.v ? [{ v: lmax, m: "Attention : le × passe avant le −." }] : [] },
            { k: "num", pre: "<b>b)</b> Le plus petit :", ans: worst.v, p: lmin !== worst.v ? [{ v: lmin, m: "Attention : le × passe avant le −." }] : [] }
          ],
          indice: "Le produit se calcule d'abord. Pour un grand résultat, on veut soustraire un produit très négatif.",
          correction: "<p><b>a)</b> " + ecr(best) + "</p><p><b>b)</b> " + ecr(worst) + "</p>" +
            '<p class="cor-note">Il n\'y a que 6 façons de placer les cartes : on peut toutes les essayer.</p>'
        };
      } },

    { id: "N5", c: 4, titre: "Somme et quotient",
      gen: function () {
        var q, b, a, s;
        do { q = -U.rnd(2, 6); b = sg() * U.rnd(2, 8); a = q * b; s = a + b; } while (!s);
        return {
          enonce: "<p>Je cherche deux nombres entiers. Le premier divisé par le second donne " + fr(q) + ". Leur somme est " + fr(s) + ".</p>",
          champs: [
            { k: "num", pre: "Le premier :", ans: a, p: [{ v: b, m: "Tu as échangé : le premier divisé par le second doit donner " + U.t(q) + "." }, { v: -a, m: "Vérifie la somme : elle doit faire " + U.t(s) + "." }] },
            { k: "num", pre: "Le second :", ans: b, p: [{ v: a, m: "Tu as échangé : le premier divisé par le second doit donner " + U.t(q) + "." }, { v: -b, m: "Vérifie la somme : elle doit faire " + U.t(s) + "." }] }
          ],
          indice: "Si le second vaut n, le premier vaut " + U.t(q) + " × n. Leur somme fait alors " + U.t(q) + "n + n = " + U.t(q + 1) + "n.",
          correction: "<p>Si le second vaut n, le premier vaut " + fr(q) + " × n. La somme vaut " + fr(q) + "n + n = " + fr(q + 1) + "n.</p><p>Donc " + fr(q + 1) + " × n = " + fr(s) + ", soit n = " + fr(s) + " ÷ " + P(q + 1) + " = " + fr(b) + ".</p><p>Le premier est <b>" + fr(a) + "</b>, le second est <b>" + fr(b) + "</b>.</p>" +
            '<p class="cor-note">Vérification : ' + Pt(a) + " ÷ " + Pt(b) + " = " + U.t(q) + " et " + U.t(a) + " + " + Pt(b) + " = " + U.t(s) + ". On peut aussi chercher en essayant des nombres.</p>"
        };
      } },

    { id: "N6", c: 4, titre: "Où mettre les parenthèses ?",
      gen: function () {
        var a, b, c, d, L, cible;
        do {
          a = U.rnd(2, 9); b = U.rnd(2, 6); c = -U.rnd(2, 6); d = U.rnd(1, 5);
          L = [
            { t: fr(a) + " − " + fr(b) + " × " + P(c) + " − " + fr(d), v: a - b * c - d },
            { t: "(" + fr(a) + " − " + fr(b) + ") × " + P(c) + " − " + fr(d), v: (a - b) * c - d },
            { t: fr(a) + " − " + fr(b) + " × (" + fr(c) + " − " + fr(d) + ")", v: a - b * (c - d) },
            { t: "(" + fr(a) + " − " + fr(b) + ") × (" + fr(c) + " − " + fr(d) + ")", v: (a - b) * (c - d) },
            { t: fr(a) + " − (" + fr(b) + " × " + P(c) + " − " + fr(d) + ")", v: a - b * c + d }
          ];
          var uniques = L.slice(1).filter(function (x) { return L.filter(function (y) { return y.v === x.v; }).length === 1; });
          cible = uniques.length ? U.pick(uniques) : null;
        } while (!cible || a === b);
        var opts = U.melange(L.filter(function (x) { return x !== cible; })).slice(0, 3).concat([cible]);
        return {
          enonce: "<p>Voici le calcul " + L[0].t + ".</p><p>Où faut-il placer des parenthèses pour obtenir " + fr(cible.v) + " ?</p>",
          champs: [{ k: "choix", o: U.melange(opts).map(function (x) { return x === cible ? { t: x.t, ok: true } : { t: x.t, m: "Cette écriture vaut " + U.t(x.v) + "." }; }) }],
          indice: "Calcule chaque écriture : d'abord les parenthèses, puis le ×, puis les − de gauche à droite.",
          correction: "<p>" + L.map(function (x) { return x.t + " = " + (x === cible ? "<b>" + fr(x.v) + "</b> ✓" : fr(x.v)); }).join("<br>") + "</p>"
        };
      } },

    { id: "N7", c: 4, titre: "Le signe sans les valeurs",
      gen: function () {
        var pool = [
          { e: X + " × <i>y</i>", s: -1, m: "Un seul facteur négatif (x)." },
          { e: X + "² × <i>y</i>", s: 1, m: "x² est positif, y aussi." },
          { e: X + " ÷ <i>y</i>", s: -1, m: "Signes contraires : quotient négatif." },
          { e: "−" + X + " × <i>y</i>", s: 1, m: "−x est l'opposé d'un négatif : il est positif." },
          { e: X + " × " + X + " × " + X, s: -1, m: "Trois facteurs négatifs : impair, donc négatif." },
          { e: X + " ÷ (−<i>y</i>)", s: 1, m: "x et −y sont tous les deux négatifs : quotient positif." },
          { e: "−" + X + "²", s: -1, m: "x² est positif, donc son opposé est négatif." },
          { e: "<i>y</i> − " + X, s: 1, m: "Soustraire un négatif, c'est ajouter un positif : y − x est positif." },
          { e: X + " − <i>y</i>", s: -1, m: "Un négatif, moins un positif : on recule encore, c'est négatif." }
        ];
        var t = U.melange(pool).slice(0, 4);
        return {
          enonce: "<p>Le nombre " + X + " est négatif et le nombre <i>y</i> est positif (aucun des deux n'est nul).</p><p>Sans connaître leurs valeurs, trouve le signe de chaque " + EL + ".</p>",
          champs: t.map(function (q, i) {
            return { k: "choix", q: "<b>" + lettres(i) + "</b> " + q.e + " est :", o: [{ t: "positif", ok: q.s > 0, m: q.m }, { t: "négatif", ok: q.s < 0, m: q.m }] };
          }),
          indice: "Essaie avec des valeurs, par exemple x = −2 et y = 3. Puis vérifie que le signe ne dépend pas des valeurs choisies.",
          correction: "<p>" + t.map(function (q, i) { return "<b>" + lettres(i) + "</b> " + q.e + " est <b>" + (q.s > 0 ? "positif" : "négatif") + "</b> : " + q.m; }).join("<br>") + "</p>"
        };
      } },

    { id: "N8", c: 4, cahier: true, titre: "Je prouve la règle des signes",
      gen: function () {
        var a = U.rnd(2, 9), b = U.rnd(2, 9);
        return {
          champs: [U.n("Façon 1 : B =", 0), U.n("Façon 2 : " + P(-a) + " × " + fr(b) + " =", -a * b), U.q("Conclusion : " + P(-a) + " × " + P(-b) + " est", "l'opposé de " + fr(-a * b), ["égal à " + fr(-a * b), "égal à 0"])],
          enonce: "<p>On veut prouver que " + P(-a) + " × " + P(-b) + " = " + fr(a * b) + ", sans utiliser la règle des signes.</p><p>Calcule B = " + P(-a) + " × [" + fr(b) + " + " + P(-b) + "] de deux façons, puis conclus. Rédige dans ton cahier.</p>",
          indice: "Façon 1 : calcule d'abord le crochet. Façon 2 : distribue " + P(-a) + " sur chaque nombre du crochet. Les deux résultats sont égaux.",
          correction: "<p><b>Façon 1</b> : d'abord le crochet.</p>" + U.redac(["B = " + P(-a) + " × [" + fr(b) + " + " + P(-b) + "]", "B = " + P(-a) + " × 0", "B = 0"]) +
            "<p><b>Façon 2</b> : on distribue " + P(-a) + ".</p>" + U.redac(["B = " + P(-a) + " × " + fr(b) + " + " + P(-a) + " × " + P(-b), "B = " + fr(-a * b) + " + " + P(-a) + " × " + P(-b)]) +
            "<p><b>Conclusion</b> : les deux façons donnent le même B, donc " + fr(-a * b) + " + " + P(-a) + " × " + P(-b) + " = 0.</p><p>" + P(-a) + " × " + P(-b) + " est le nombre qu'on ajoute à " + fr(-a * b) + " pour obtenir 0 : c'est son opposé, <b>" + fr(a * b) + "</b>.</p>" +
            '<p class="cor-note">Avec un produit d\'un seul facteur négatif (' + P(-a) + " × " + b + " = " + U.t(-a * b) + ") et la distributivité, on a démontré que deux facteurs négatifs donnent un produit positif.</p>"
        };
      } }
  ];

  EXO.chapitre("4e-ch5", { exos: exos });
})();
