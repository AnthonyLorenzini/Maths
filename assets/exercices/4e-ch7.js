/* =========================================================
   4e · Chapitre 7 · Expressions littérales — exercices de la page « Exercices »
   (moteur et mode d'emploi : assets/exercices.js)
   Ceintures : 0 blanche · 1 jaune · 2 verte · 3 bleue · 4 noire
   Exercices nouveaux (différents de ceux des séances 1 à 5).
   Programme : écrire avec une lettre, réduire, développer k(a + b), factoriser, démontrer.
   Pas d'équation (chapitre suivant) ni de double distributivité.
   L'élève écrit lui-même les expressions : champs « expr ».
   ========================================================= */
(function () {
  "use strict";
  var U = EXO.U, F = EXO.F, Q = EXO.EXPR, G = U.G, fr = U.fr, INK = F.INK, r = U.r;
  var RED = G("reduire", "réduire"), DEV = G("developper", "développer"), FAC = G("factoriser", "factoriser"),
      FC = G("facteur", "facteur"), PER = G("perimetre", "périmètre"), AIRE = G("aire", "aire"), CE = G("contre-exemple", "contre-exemple");
  var X = "<i>x</i>", N = "<i>n</i>";

  /* ---------- écrire une expression : liste de termes [coefficient, lettres] ---------- */
  function it(l) { return l.replace(/[a-z]/g, "<i>$&</i>"); }
  function terme(a, l, nb) { return (a === 1 && l ? "" : nb(a)) + l; }
  /* pour l'écran : « 3x² − 5x + 2 » */
  function H(t) {
    var s = "";
    t.forEach(function (m) { if (!m[0]) return; var b = terme(Math.abs(m[0]), it(m[1]), fr); s += s ? (m[0] < 0 ? " − " : " + ") + b : (m[0] < 0 ? "−" : "") + b; });
    return s || fr(0);
  }
  /* en texte simple : pour les réponses attendues et les figures */
  function S(t) {
    var s = "";
    t.forEach(function (m) { if (!m[0]) return; var b = terme(Math.abs(m[0]), m[1], U.t); s += s ? (m[0] < 0 ? " − " : " + ") + b : (m[0] < 0 ? "−" : "") + b; });
    return s || "0";
  }
  /* regroupe les termes de la même sorte */
  function R(t) {
    var o = {}, ordre = [];
    t.forEach(function (m) { if (!(m[1] in o)) { o[m[1]] = 0; ordre.push(m[1]); } o[m[1]] = r(o[m[1]] + m[0]); });
    ordre.sort(function (a, b) { return (b.indexOf("²") >= 0) - (a.indexOf("²") >= 0) || (a === "") - (b === "") || (a < b ? -1 : 1); });
    return ordre.map(function (l) { return [o[l], l]; });
  }
  function P(a) { return a < 0 ? "(" + fr(a) + ")" : fr(a); }
  function par(t) { return "(" + H(t) + ")"; }
  function ab(i) { return "<b>" + "abcd"[i] + ")</b> "; }
  /* champ « expression » ; v = réponse (termes ou texte), p = [[réponse fausse, message], …] */
  function E(pre, v, forme, p, lettres) {
    var ans = typeof v === "string" ? v : S(v), pa = Q.lire(ans).p;
    return { k: "expr", pre: pre, ans: ans, forme: forme || "", lettres: lettres || "x",
      p: (p || []).map(function (z) { return { v: typeof z[0] === "string" ? z[0] : S(z[0]), m: z[1] }; }).filter(function (z) { return !Q.egal(Q.lire(z.v).p, pa); }) };
  }
  function nb(pre, ans, post, p) {
    return { k: "num", pre: pre, post: post || "", ans: r(ans), p: (p || []).filter(function (z) { return r(z[0]) !== r(ans); }).map(function (z) { return { v: r(z[0]), m: z[1] }; }) };
  }
  function lignes(t) { return "<p>" + t.join("<br>") + "</p>"; }
  function note(s) { return '<p class="cor-note">' + s + "</p>"; }
  /* trois tirages différents dans une liste */
  function tire(t, n) { return U.melange(t).slice(0, n); }
  /* texte de figure : les lettres en italique */
  function T(x, y, s, o) { return F.T(x, y, s.replace(/[a-z]/g, '<tspan font-style="italic">$&</tspan>'), o); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var VERT = "#dff1d3", JAUNE = "#fff0b3", BLEU = "#dbe8fd", ROSE = "#fde3dc";

  var OUBLI = "Quelqu'un a été oublié : le facteur multiplie chaque terme de la parenthèse.";
  var MELE = "Tu as regroupé des x et des nombres seuls. Ce n'est pas la même sorte.";

  var exos = [

    /* =================== CEINTURE BLANCHE =================== */
    { id: "B1", c: 0, titre: "L'ordre des étapes",
      gen: function () {
        var a = U.rnd(2, 9), b = U.rnd(2, 9); if (a === b) b = a === 9 ? 4 : a + 1;
        function opts(ok) {
          var l = [{ t: "J'ajoute " + a + ", puis je multiplie par " + b, k: 0 }, { t: "Je multiplie par " + b + ", puis j'ajoute " + a, k: 1 }, { t: "Je multiplie par " + a + ", puis j'ajoute " + b, k: 2 }];
          return l.map(function (z) { return z.k === ok ? { t: z.t, ok: true } : { t: z.t, m: z.k === 2 ? "Regarde quel nombre multiplie, et quel nombre s'ajoute." : ok === 0 ? "La parenthèse se calcule en premier." : "Sans parenthèse, le × caché passe avant le +." }; });
        }
        var A = { e: fr(b) + "(" + N + " + " + fr(a) + ")", k: 0 }, B = { e: fr(b) + N + " + " + fr(a), k: 1 }, t = U.melange([A, B]);
        return {
          enonce: "<p>On part d'un nombre " + N + ". Que fait chaque expression ?</p>",
          champs: t.map(function (z, i) { return { k: "choix", q: ab(i) + z.e, o: opts(z.k) }; }),
          indice: "Remplace " + N + " par 1. Quel calcul fais-tu en premier ?",
          correction: lignes(t.map(function (z, i) { return ab(i) + z.e + " : " + (z.k ? "je multiplie par " + b + ", puis j'ajoute " + a : "j'ajoute " + a + ", puis je multiplie par " + b) + "."; })) +
            note("Pour " + N + " = 1 : " + fr(b) + " × (1 + " + fr(a) + ") = " + fr(b * (1 + a)) + ", mais " + fr(b) + " × 1 + " + fr(a) + " = " + fr(b + a) + ".")
        };
      } },

    { id: "B2", c: 0, titre: "Des mots à la lettre",
      gen: function () {
        var k = U.rnd(4, 9), m = U.rnd(3, 9), M = U.pick([10, 20, 50, 100]);
        var fac = [
          { q: "le produit de " + k + " par " + N, v: k + "n", p: [["n+" + k, "Un produit, c'est une multiplication."]] },
          { q: "le triple de " + N, v: "3n", p: [["n+3", "3 + n, c'est « 3 de plus ». Le triple, c'est « 3 fois »."]] },
          { q: "la moitié de " + N, v: "n÷2", h: N + " ÷ 2", p: [["2n", "2n, c'est le double."], ["n-2", "La moitié, c'est diviser par 2."]] },
          { q: "le carré de " + N, v: "n²", p: [["2n", "2n, c'est le double. Le carré, c'est n × n."]] }];
        var moy = [
          { q: m + " de moins que " + N, v: "n-" + m, p: [[m + "-n", "On part de n, puis on retire " + m + "."]] },
          { q: "l'entier juste avant " + N, v: "n-1", p: [["n+1", "n + 1, c'est l'entier juste après."]] },
          { q: "ce qui manque à " + N + " pour arriver à " + M, v: M + "-n", p: [["n-" + M, "Essaie avec n = 4 : il manque " + (M - 4) + "."], ["n+" + M, "Essaie avec n = 4 : il manque " + (M - 4) + "."]] }];
        var dur = [
          { q: "le double de " + N + ", plus " + m, v: "2n+" + m, p: [["2(n+" + m + ")", "On double seulement n, puis on ajoute " + m + "."]] },
          { q: "le triple de la somme de " + N + " et de " + m, v: "3(n+" + m + ")", p: [["3n+" + m, "On triple toute la somme : il faut une parenthèse."]] }];
        var t = [U.pick(fac), U.pick(moy), U.pick(dur)];
        function ecrit(z) { return z.h || it(z.v.replace("-", " − ").replace("+", " + ")); }
        return {
          enonce: "<p>Écris avec la lettre " + N + ".</p>",
          champs: t.map(function (z, i) { return E(ab(i) + z.q + " :", z.v, "", z.p, "n"); }),
          indice: "Remplace " + N + " par 4 : quel calcul fais-tu ? Refais le même avec " + N + ".",
          correction: lignes(t.map(function (z, i) { return ab(i) + z.q + " : <b>" + ecrit(z) + "</b>"; }))
        };
      } },

    { id: "B3", c: 0, titre: "Même sorte ?",
      gen: function () {
        var a = U.rnd(2, 9), b = U.rnd(2, 9), c = U.rnd(2, 4);
        var oui = [{ t: [[a, "x"], [b, "x"]] }, { t: [[a + c, "x"], [-c, "x"]] }, { t: [[a, "x²"], [b, "x²"]] }, { t: [[a, "x"], [1, "x"]] }],
            non = [{ t: [[a, ""], [b, "x"]], m: "Un nombre seul et des x : ce n'est pas la même sorte." }, { t: [[a, "x"], [b, "x²"]], m: "Des x et des x² : ce n'est pas la même sorte." }, { t: [[a, "x"], [b, "y"]], m: "x et y peuvent être deux nombres différents." }];
        var t = U.melange(tire(oui, 2).concat(tire(non, 2)));
        return {
          enonce: "<p>Peut-on " + RED + " chaque expression ?</p>",
          champs: t.map(function (z, i) { return { k: "choix", q: ab(i) + H(z.t), o: [{ t: "Oui", ok: !z.m, m: z.m }, { t: "Non", ok: !!z.m, m: "Les deux termes sont de la même sorte." }] }; }),
          indice: "Pense aux boîtes de Boxy : on range ensemble seulement ce qui se ressemble.",
          correction: lignes(t.map(function (z, i) { return ab(i) + (z.m ? H(z.t) + " <b>ne se réduit pas</b>. " + z.m.replace(/\bx\b/g, X).replace(/\by\b/g, "<i>y</i>") : H(z.t) + " = <b>" + H(R(z.t)) + "</b>"); }))
        };
      } },

    { id: "B4", c: 0, titre: "Range les x",
      gen: function () {
        var a = U.rnd(2, 9), b = U.rnd(2, 9), c = U.rnd(7, 12), d = U.rnd(2, 5), e = U.rnd(3, 9), f = U.rnd(2, 9);
        var t = [[[a, "x"], [b, "x"]], [[c, "x"], [-d, "x"]], [[e, "x"], [f, ""], [2, "x"]]];
        return {
          enonce: "<p>Réduis.</p>",
          champs: t.map(function (z, i) {
            return E(ab(i) + H(z) + " =", R(z), "reduit", i === 2 ? [[[[e + 2 + f, "x"]], MELE]] : [[[[Math.abs(R(z)[0][0]), "x²"]], "Dans une somme, x reste x : 2 boîtes et 3 boîtes, ça fait 5 boîtes."]]);
          }),
          indice: "Compte les " + X + ". Les nombres seuls restent à part.",
          correction: lignes(t.map(function (z, i) { return ab(i) + H(z) + " = <b>" + H(R(z)) + "</b>"; }))
        };
      } },

    { id: "B5", c: 0, titre: "Un seul signe change",
      gen: function () {
        var k = U.rnd(3, 9);
        var t = U.melange([
          { e: fr(k) + X + " + " + X, v: [[k + 1, "x"]], p: [[[[k, "x²"]], "C'est une addition : on compte les x."]], c: X + ", c'est 1" + X + "." },
          { e: fr(k) + X + " × " + X, v: [[k, "x²"]], p: [[[[k + 1, "x"]], "C'est une multiplication, pas une addition."], [[[2 * k, "x"]], "x × x, ce n'est pas 2x."]], c: X + " × " + X + " = " + X + "²." },
          { e: fr(k) + X + " − " + X, v: [[k - 1, "x"]], p: [[[[k, ""]], "Il reste des x : on enlève un seul x."]], c: "On enlève un seul " + X + "." }]);
        return {
          enonce: "<p>Réduis. Regarde bien le signe !</p>",
          champs: t.map(function (z, i) { return E(ab(i) + z.e + " =", z.v, "reduit", z.p); }),
          indice: X + " tout seul, c'est 1" + X + ". Et " + X + " × " + X + ", c'est " + X + "².",
          correction: lignes(t.map(function (z, i) { return ab(i) + z.e + " = <b>" + H(z.v) + '</b> <span class="cor-note">(' + z.c + ")</span>"; }))
        };
      } },

    { id: "B6", c: 0, titre: "On n'oublie personne",
      gen: function () {
        var k = U.rnd(2, 9), a = U.rnd(2, 9), l = U.rnd(2, 9), b = U.rnd(2, 9);
        return {
          enonce: "<p>Développe.</p>",
          champs: [
            E(ab(0) + fr(k) + "(" + X + " + " + fr(a) + ") =", [[k, "x"], [k * a, ""]], "reduit", [[[[k, "x"], [a, ""]], OUBLI], [[[1, "x"], [k * a, ""]], OUBLI], [[[k, "x"], [k + a, ""]], "On multiplie " + k + " par " + a + ", on n'additionne pas."]]),
            E(ab(1) + fr(l) + "(" + X + " − " + fr(b) + ") =", [[l, "x"], [-l * b, ""]], "reduit", [[[[l, "x"], [-b, ""]], OUBLI], [[[l, "x"], [l * b, ""]], "Le signe − de la parenthèse ne bouge pas."]])],
          indice: "Trace deux flèches : du " + FC + " vers chaque terme de la parenthèse.",
          correction: lignes([
            ab(0) + fr(k) + "(" + X + " + " + fr(a) + ") = " + fr(k) + " × " + X + " + " + fr(k) + " × " + fr(a) + " = <b>" + H([[k, "x"], [k * a, ""]]) + "</b>",
            ab(1) + fr(l) + "(" + X + " − " + fr(b) + ") = " + fr(l) + " × " + X + " − " + fr(l) + " × " + fr(b) + " = <b>" + H([[l, "x"], [-l * b, ""]]) + "</b>"])
        };
      } },

    { id: "B7", c: 0, titre: "Le facteur en commun",
      gen: function () {
        var k = U.rnd(3, 9), m = U.rnd(2, 9), s = U.pick([1, -1]);
        function ch(q, ok, l) { return { k: "choix", q: q, o: U.melange([{ t: it(ok), ok: true }].concat(l.map(function (z) { return { t: it(z), m: it(z) + " n'est pas dans les deux termes." }; }))) }; }
        var e1 = H([[k, "x"], [s * k, "y"]]), e2 = H([[1, "xy"], [m, "x"]]), sg = s < 0 ? " − " : " + ";
        return {
          enonce: "<p>Repère le " + FC + " commun, puis factorise.</p>",
          champs: [
            ch(ab(0) + e1 + " : le facteur commun est", String(k), ["x", "y"]),
            E(e1 + " =", k + "(x" + sg + "y)", "facto", [[k + "xy", "Une somme ne devient pas un produit de tous les termes."]], "xy"),
            ch(ab(1) + e2 + " : le facteur commun est", "x", ["y", String(m)]),
            E(e2 + " =", "x(y+" + m + ")", "facto", [["y(x+" + m + ")", "Développe ta réponse : retrouves-tu le départ ?"]], "xy")],
          indice: "Ajoute les × cachés : <i>xy</i> = " + X + " × <i>y</i>. Quel facteur vois-tu deux fois ?",
          correction: lignes([
            ab(0) + e1 + " = " + fr(k) + " × " + X + sg + fr(k) + " × <i>y</i> = <b>" + fr(k) + "(" + X + sg + "<i>y</i>)</b>",
            ab(1) + e2 + " = " + X + " × <i>y</i> + " + X + " × " + fr(m) + " = <b>" + X + "(<i>y</i> + " + fr(m) + ")</b>"])
        };
      } },

    { id: "B8", c: 0, cahier: true, titre: "Dessine l'expression",
      gen: function () {
        var k = U.rnd(3, 6), a = U.rnd(2, 7);
        var fig = F.svg(300, 150, "Un rectangle de hauteur " + k + " coupé en deux morceaux, de longueurs x et " + a,
          rect(50, 35, 140, 90, VERT) + rect(190, 35, 80, 90, JAUNE) + T(120, 80, k + "x", { s: 20 }) + T(230, 80, String(k * a), { s: 20 }) + T(120, 20, "x") + T(230, 20, String(a)) + T(32, 80, String(k)));
        return {
          champs: [U.e(fr(k) + "(" + X + " + " + fr(a) + ") =", k + "x+" + k * a, "reduit", "x")],
          enonce: "<p>Voici une expression : " + fr(k) + "(" + X + " + " + fr(a) + ").</p><ol><li>Dessine un rectangle qui a cette aire. Écris ses dimensions.</li><li>Coupe-le en deux rectangles. Écris l'aire de chaque morceau.</li><li>Écris l'égalité que montre ton dessin.</li></ol>",
          indice: "Un produit, c'est l'" + AIRE + " d'un rectangle : une dimension est " + k + ", l'autre est " + X + " + " + a + ".",
          correction: '<div class="exo-fig">' + fig + "</div>" + lignes([
            "Le rectangle mesure " + fr(k) + " sur " + X + " + " + fr(a) + ".",
            "Morceau vert : " + fr(k) + " × " + X + " = " + H([[k, "x"]]) + ". Morceau jaune : " + fr(k) + " × " + fr(a) + " = " + fr(k * a) + ".",
            "Le dessin montre que <b>" + fr(k) + "(" + X + " + " + fr(a) + ") = " + H([[k, "x"], [k * a, ""]]) + "</b>."]) +
            note("Vers la droite, on développe. Vers la gauche, on factorise.")
        };
      } },

    /* =================== CEINTURE JAUNE =================== */
    { id: "J1", c: 1, titre: "Avec des moins",
      gen: function () {
        function un(neg) {
          var a = U.rnd(2, 6), c = neg ? a + U.rnd(2, 5) : U.rnd(7, 12), b = U.rnd(2, 9), d = U.rnd(2, 9);
          if (d === b) d = b === 9 ? 3 : b + 1;
          return neg ? [[a, "x"], [-b, ""], [-c, "x"], [d, ""]] : [[-a, "x"], [b, ""], [c, "x"], [-d - b, ""]];
        }
        var t = [un(false), un(true)];
        return {
          enonce: "<p>Réduis.</p>",
          champs: t.map(function (z, i) {
            var v = R(z), cx = v[0][0], cn = v[1][0];
            return E(ab(i) + H(z) + " =", v, "reduit", [
              [[[cx, "x"], [-cn, ""]], "Les " + "x sont justes. Revois le signe des nombres seuls."], [[[-cx, "x"], [cn, ""]], "Les nombres seuls sont justes. Revois le signe des x."],
              [[[cx, "x"], [Math.abs(z[1][0]) + Math.abs(z[3][0]), ""]], "Chaque terme garde le signe qui est devant lui."],
              [[[Math.abs(z[0][0]) + Math.abs(z[2][0]), "x"], [cn, ""]], "Chaque terme garde le signe qui est devant lui."], [[[r(cx + cn), "x"]], MELE]]);
          }),
          indice: "Entoure chaque terme <b>avec</b> le signe qui est devant. Range les " + X + ", puis les nombres.",
          correction: lignes(t.map(function (z, i) { return ab(i) + H(z) + " = " + H([z[0], z[2], z[1], z[3]]) + " = <b>" + H(R(z)) + "</b>"; }))
        };
      } },

    { id: "J2", c: 1, titre: "Que des produits",
      gen: function () {
        var a = U.rnd(2, 9), b = U.rnd(2, 6), c = U.rnd(2, 6), d = U.rnd(2, 9), e = U.rnd(2, 5), f = U.rnd(3, 7);
        var t = [
          { e: fr(a) + X + " × " + fr(b) + X, v: [[a * b, "x²"]], c: fr(a) + " × " + fr(b) + " × " + X + " × " + X, p: [[[[a * b, "x"]], "Il y a deux x : x × x = x²."], [[[a + b, "x²"]], "On multiplie les nombres, on ne les additionne pas."], [[[a + b, "x"]], "C'est un produit, pas une somme."]] },
          { e: P(-c) + " × " + fr(d) + X, v: [[-c * d, "x"]], c: P(-c) + " × " + fr(d) + " × " + X, p: [[[[c * d, "x"]], "Signes contraires : le produit est négatif."], [[[d - c, "x"]], "C'est un produit, pas une somme."]] },
          { e: "(−" + fr(e) + X + ") × (−" + fr(f) + X + ")", v: [[e * f, "x²"]], c: P(-e) + " × " + P(-f) + " × " + X + " × " + X, p: [[[[-e * f, "x²"]], "Deux facteurs négatifs : le produit est positif."], [[[e * f, "x"]], "Il y a deux x : x × x = x²."]] }];
        return {
          enonce: "<p>Réduis chaque produit.</p>",
          champs: t.map(function (z, i) { return E(ab(i) + z.e + " =", z.v, "reduit", z.p); }),
          indice: "Trois questions : quel signe ? quel nombre ? combien de " + X + " ?",
          correction: lignes(t.map(function (z, i) { return ab(i) + z.e + " = " + z.c + " = <b>" + H(z.v) + "</b>"; }))
        };
      } },

    { id: "J3", c: 1, titre: "Trois sortes à ranger",
      gen: function () {
        var a = U.rnd(4, 9), b = U.rnd(2, 9), c = U.rnd(1, a - 2), d = U.rnd(2, 9), e = U.rnd(2, 6), f = U.rnd(3, 9), g = U.rnd(2, 5), h = U.rnd(1, 9);
        var t = [[[a, "x²"], [b, "x"], [-c, "x²"], [d, "x"]], [[f, ""], [e, "x²"], [-g, "x"], [1, "x²"], [h, ""]]];
        return {
          enonce: "<p>Réduis.</p>",
          champs: t.map(function (z, i) {
            var v = R(z), tot = v.reduce(function (s, m) { return s + m[0]; }, 0);
            return E(ab(i) + H(z) + " =", v, "reduit", [[[[tot, "x²"]], "Des x et des x² ne se mélangent pas."], [[[tot, "x"]], "Des x et des x² ne se mélangent pas."], i ? [[[e, "x²"], [-g, "x"], [f + h, ""]], "x² tout seul, c'est 1x² : tu l'as oublié."] : [[[a + c, "x²"], [b + d, "x"]], "Regarde le signe devant le deuxième x²."]]);
          }),
          indice: "Trois couleurs : une pour les " + X + "², une pour les " + X + ", une pour les nombres seuls.",
          correction: lignes(t.map(function (z, i) { return ab(i) + H(z) + " = <b>" + H(R(z)) + "</b>"; }))
        };
      } },

    { id: "J4", c: 1, titre: "Le facteur change de tête",
      gen: function () {
        var k = U.rnd(3, 8), a = U.rnd(2, 5), b = U.rnd(2, 9), c = U.rnd(2, 9), m = U.rnd(2, 5), d = U.rnd(2, 7);
        var t = [
          { e: fr(k) + par([[a, "x"], [-b, ""]]), c: fr(k) + " × " + H([[a, "x"]]) + " − " + fr(k) + " × " + fr(b), v: [[k * a, "x"], [-k * b, ""]], p: [[[[k * a, "x"], [-b, ""]], OUBLI], [[[k * a, "x"], [k * b, ""]], "Le signe − de la parenthèse ne bouge pas."], [[[k + a, "x"], [-k * b, ""]], k + " × " + a + "x : on multiplie les nombres."]] },
          { e: X + par([[1, "x"], [c, ""]]), c: X + " × " + X + " + " + X + " × " + fr(c), v: [[1, "x²"], [c, "x"]], p: [[[[1, "x²"], [c, ""]], OUBLI], [[[2, "x"], [c, "x"]], "x × x = x², pas 2x."], [[[c + 1, "x²"]], "Des x et des x² ne se mélangent pas."]] },
          { e: H([[m, "x"]]) + par([[1, "x"], [-d, ""]]), c: H([[m, "x"]]) + " × " + X + " − " + H([[m, "x"]]) + " × " + fr(d), v: [[m, "x²"], [-m * d, "x"]], p: [[[[m, "x²"], [-d, ""]], OUBLI], [[[m, "x²"], [-m * d, ""]], "Il manque un x dans le deuxième terme."], [[[m, "x²"], [m * d, "x"]], "Le signe − de la parenthèse ne bouge pas."]] }];
        return {
          enonce: "<p>Développe, puis réduis si c'est possible.</p>",
          champs: t.map(function (z, i) { return E(ab(i) + z.e + " =", z.v, "reduit", z.p); }),
          indice: "Le " + FC + " est tout ce qui est écrit devant la parenthèse, lettre comprise.",
          correction: lignes(t.map(function (z, i) { return ab(i) + z.e + " = " + z.c + " = <b>" + H(z.v) + "</b>"; }))
        };
      } },

    { id: "J5", c: 1, titre: "Le facteur caché",
      gen: function () {
        var z = U.pick([[6, 15, 3], [10, 15, 5], [12, 18, 6], [8, 20, 4], [14, 21, 7], [6, 10, 2], [9, 15, 3], [8, 12, 4]]), g = z[2], k = U.rnd(3, 11), a = U.rnd(2, 9), s = U.pick([1, -1]);
        var sg = s > 0 ? " + " : " − ";
        var t = [
          { e: H([[z[0], "x"], [z[1], ""]]), v: g + "(" + z[0] / g + "x+" + z[1] / g + ")", h: fr(g) + par([[z[0] / g, "x"], [z[1] / g, ""]]), c: fr(g) + " × " + H([[z[0] / g, "x"]]) + " + " + fr(g) + " × " + fr(z[1] / g), p: [[g + "(" + z[0] / g + "x+" + z[1] + ")", "Développe ta réponse : retrouves-tu le départ ?"]] },
          { e: H([[1, "x²"], [-a, "x"]]), v: "x(x-" + a + ")", h: X + par([[1, "x"], [-a, ""]]), c: X + " × " + X + " − " + X + " × " + fr(a), p: [] },
          { e: H([[k, "x"], [s * k, ""]]), v: k + "(x" + sg + "1)", h: fr(k) + "(" + X + sg + fr(1) + ")", c: fr(k) + " × " + X + sg + fr(k) + " × " + fr(1), p: [[k + "x", "Il ne reste pas rien : " + k + " = " + k + " × 1."], [k + "(x" + sg + "0)", "Il ne reste pas rien : " + k + " = " + k + " × 1."], [k + "(x" + sg + k + ")", "Développe ta réponse : retrouves-tu le départ ?"]] }];
        return {
          enonce: "<p>Factorise, avec le plus grand " + FC + " possible.</p>",
          champs: t.map(function (y, i) { return E(ab(i) + y.e + " =", y.v, "facto", y.p); }),
          indice: "Écris chaque terme comme un produit. Et n'oublie pas : " + k + " = " + k + " × 1.",
          correction: lignes(t.map(function (y, i) { return ab(i) + y.e + " = " + y.c + " = <b>" + y.h + "</b>"; }))
        };
      } },

    { id: "J6", c: 1, titre: "Sans calculatrice",
      gen: function () {
        var d = U.pick([1.5, 2.5, 3.5, 4.5]), e = U.pick([2, 4, 6]), g = U.pick([2.7, 3.6, 4.8, 7.3, 1.9]), p = U.pick([37, 46, 58, 64, 73]), n = U.pick([13, 24, 37, 58, 76]);
        return {
          enonce: "<p>Transforme chaque calcul pour le faire de tête.</p>",
          champs: [
            nb(ab(0) + fr(d) + " × " + fr(100 + e) + " =", d * (100 + e), "", [[100 * d + e, "Tu as oublié de multiplier " + e + " par " + U.t(d) + "."]]),
            nb(ab(1) + fr(g) + " × " + fr(p) + " + " + fr(g) + " × " + fr(100 - p) + " =", 100 * g, "", [[g * 10, p + " + " + (100 - p) + " = 100."]]),
            nb(ab(2) + fr(n) + " × " + fr(101) + " − " + fr(n) + " =", 100 * n, "", [[101 * n, "Il reste à retirer " + n + " une fois."], [n * 102, "C'est une soustraction."]])],
          indice: "Pour le a), coupe " + fr(100 + e) + " en deux. Pour les autres, cherche le " + FC + " commun.",
          correction: lignes([
            ab(0) + fr(d) + " × (100 + " + fr(e) + ") = " + fr(100 * d) + " + " + fr(d * e) + " = <b>" + fr(d * (100 + e)) + "</b>",
            ab(1) + fr(g) + " × (" + fr(p) + " + " + fr(100 - p) + ") = " + fr(g) + " × 100 = <b>" + fr(100 * g) + "</b>",
            ab(2) + fr(n) + " × 101 − " + fr(n) + " × 1 = " + fr(n) + " × (101 − 1) = <b>" + fr(100 * n) + "</b>"])
        };
      } },

    { id: "J7", c: 1, titre: "Un essai, ça prouve quoi ?",
      gen: function () {
        var k = U.rnd(2, 6), a = U.rnd(2, 6), v = U.rnd(2, 5);
        var z = U.pick([
          { g: fr(k) + "(" + X + " + " + fr(a) + ")", d: H([[k, "x"], [a, ""]]), v: v, G: k * (v + a), D: k * v + a, s: "La bonne égalité : " + fr(k) + "(" + X + " + " + fr(a) + ") = " + H([[k, "x"], [k * a, ""]]) + "." },
          { g: H([[1, "x²"]]), d: H([[2, "x"]]), v: 2, G: 4, D: 4, s: "Avec " + X + " = 3 : 3² = 9, mais 2 × 3 = 6. L'égalité n'est pas toujours vraie." },
          { g: "2 + " + X, d: H([[2, "x"]]), v: 2, G: 4, D: 4, s: "Avec " + X + " = 5 : 2 + 5 = 7, mais 2 × 5 = 10. L'égalité n'est pas toujours vraie." },
          { g: fr(k) + "(" + X + " + " + fr(a) + ") − " + fr(k * a), d: H([[k, "x"]]), v: v, G: k * v, D: k * v, s: "Ici, c'est le calcul avec la lettre qui prouve l'égalité : " + H([[k, "x"], [k * a, ""], [-k * a, ""]]) + " = " + H([[k, "x"]]) + "." }]);
        var eg = z.G === z.D;
        return {
          enonce: "<p>Sacha pense que cette égalité est vraie pour <b>tous</b> les nombres " + X + " :</p><p><b>" + z.g + " = " + z.d + "</b></p><p>Il teste avec " + X + " = " + fr(z.v) + ".</p>",
          champs: [nb("À gauche :", z.G), nb("À droite :", z.D), { k: "choix", q: "Que peut-il conclure ?", o: [
            { t: "Son idée est fausse", ok: !eg, m: "Les deux résultats sont égaux : cet essai ne montre pas d'erreur." },
            { t: "Son idée est prouvée", m: eg ? "Il reste tous les autres nombres à tester !" : "Compare tes deux résultats." },
            { t: "Cet essai ne suffit pas", ok: eg, m: "Si ! Un seul contre-exemple suffit pour dire « faux »." }] }],
          indice: "« Pour tous les nombres » : combien d'essais ratés faut-il pour dire non ? Combien d'essais réussis pour dire oui ?",
          correction: "<p>À gauche : " + fr(z.G) + ". À droite : " + fr(z.D) + ".</p><p>" + (eg ? "C'est égal pour " + X + " = " + fr(z.v) + ", mais <b>cet essai ne suffit pas</b> : il reste tous les autres nombres." : "C'est différent : on a un " + CE + ". <b>Son idée est fausse.</b>") + "</p>" + note(z.s)
        };
      } },

    { id: "J8", c: 1, cahier: true, titre: "Je factorise, je vérifie",
      gen: function () {
        var k = U.rnd(4, 9), a = U.rnd(2, 9), b = U.rnd(3, 12), c = U.rnd(2, 6), d = U.rnd(2, 6);
        var t = [
          { e: H([[k, "x"], [-k * a, ""]]), f: fr(k) + "(" + X + " − " + fr(a) + ")", m: fr(k) + " × " + X + " − " + fr(k) + " × " + fr(a) },
          { e: H([[1, "x²"], [b, "x"]]), f: X + "(" + X + " + " + fr(b) + ")", m: X + " × " + X + " + " + X + " × " + fr(b) },
          { e: H([[c, "x²"], [c * d, "x"]]), f: H([[c, "x"]]) + "(" + X + " + " + fr(d) + ")", m: H([[c, "x"]]) + " × " + X + " + " + H([[c, "x"]]) + " × " + fr(d) }];
        return {
          champs: [U.e("a)", k + "(x-" + a + ")", "facto", "x"), U.e("b)", "x(x+" + b + ")", "facto", "x"), U.e("c)", c + "x(x+" + d + ")", "facto", "x")],
          enonce: "<p>Factorise chaque expression. Écris une ligne avec tous les ×.</p><p>Puis développe ta réponse pour vérifier.</p><ul>" + t.map(function (z, i) { return "<li>" + ab(i) + z.e + "</li>"; }).join("") + "</ul>",
          indice: "Au c), il y a deux facteurs communs : un nombre et une lettre. Sors les deux.",
          correction: t.map(function (z, i) { return "<p>" + ab(i) + z.e + " = " + z.m + " = <b>" + z.f + "</b><br><span class=\"cor-note\">Vérification : " + z.f + " = " + z.m + " = " + z.e + " ✓</span></p>"; }).join("")
        };
      } },

    /* =================== CEINTURE VERTE =================== */
    { id: "V1", c: 2, titre: "Double tournée",
      gen: function () {
        var a = U.rnd(2, 6), b = U.rnd(2, 7), c = U.rnd(2, 6), d = U.rnd(2, 7), e = U.rnd(2, 5), f = U.rnd(2, 6), g = U.rnd(2, 6);
        if (a * b === c * d) d = d + 1;
        var v1 = [[a + c, "x"], [a * b - c * d, ""]], v2 = [[1 + e, "x²"], [f - e * g, "x"]];
        if (f === e * g) { f = f + 1; v2 = [[1 + e, "x²"], [1, "x"]]; }
        var e1 = fr(a) + "(" + X + " + " + fr(b) + ") + " + fr(c) + "(" + X + " − " + fr(d) + ")", e2 = X + "(" + X + " + " + fr(f) + ") + " + H([[e, "x"]]) + "(" + X + " − " + fr(g) + ")";
        return {
          enonce: "<p>Développe, puis réduis.</p>",
          champs: [
            E(ab(0) + e1 + " =", v1, "reduit", [[[[a + c, "x"], [b - d, ""]], OUBLI], [[[a + c, "x"], [a * b + c * d, ""]], "Regarde le signe − dans la deuxième parenthèse."], [[[a + c, "x"], [a * b - d, ""]], OUBLI]]),
            E(ab(1) + e2 + " =", v2, "reduit", [[[[1 + e, "x²"], [f + e * g, "x"]], "Regarde le signe − dans la deuxième parenthèse."], [[[1 + e, "x²"], [f - g, "x"]], OUBLI]])],
          indice: "Une parenthèse à la fois. Range seulement à la fin.",
          correction: lignes([
            ab(0) + e1 + " = " + H([[a, "x"], [a * b, ""], [c, "x"], [-c * d, ""]]) + " = <b>" + H(v1) + "</b>",
            ab(1) + e2 + " = " + H([[1, "x²"], [f, "x"], [e, "x²"], [-e * g, "x"]]) + " = <b>" + H(v2) + "</b>"])
        };
      } },

    { id: "V2", c: 2, titre: "Un facteur négatif",
      gen: function () {
        var a = U.rnd(2, 6), b = U.rnd(2, 9), c = U.rnd(2, 6), d = U.rnd(2, 9), e = U.rnd(2, 5), m = U.rnd(7, 12);
        var v3 = [[m - e, "x"], [-e * a, ""]];
        return {
          enonce: "<p>Développe, puis réduis si c'est possible.</p>",
          champs: [
            E(ab(0) + fr(-a) + "(" + X + " + " + fr(b) + ") =", [[-a, "x"], [-a * b, ""]], "reduit", [[[[-a, "x"], [a * b, ""]], "(−" + a + ") × " + b + " : signes contraires, le produit est négatif."], [[[-a, "x"], [b, ""]], OUBLI]]),
            E(ab(1) + fr(-c) + "(" + X + " − " + fr(d) + ") =", [[-c, "x"], [c * d, ""]], "reduit", [[[[-c, "x"], [-c * d, ""]], "(−" + c + ") × (−" + d + ") : deux facteurs négatifs, le produit est positif."], [[[-c, "x"], [-d, ""]], OUBLI]]),
            E(ab(2) + H([[m, "x"]]) + " − " + fr(e) + "(" + X + " + " + fr(a) + ") =", v3, "reduit", [[[[m - e, "x"], [e * a, ""]], "Le facteur est −" + e + " : il multiplie aussi " + a + "."], [[[m - e, "x"], [a, ""]], OUBLI]])],
          indice: "Le " + FC + " garde son signe −. Il multiplie chaque terme : pense à la règle des signes.",
          correction: lignes([
            ab(0) + fr(-a) + "(" + X + " + " + fr(b) + ") = " + P(-a) + " × " + X + " + " + P(-a) + " × " + fr(b) + " = <b>" + H([[-a, "x"], [-a * b, ""]]) + "</b>",
            ab(1) + fr(-c) + "(" + X + " − " + fr(d) + ") = " + P(-c) + " × " + X + " − " + P(-c) + " × " + fr(d) + " = <b>" + H([[-c, "x"], [c * d, ""]]) + "</b>",
            ab(2) + H([[m, "x"]]) + " − " + fr(e) + "(" + X + " + " + fr(a) + ") = " + H([[m, "x"], [-e, "x"], [-e * a, ""]]) + " = <b>" + H(v3) + "</b>"])
        };
      } },

    { id: "V3", c: 2, titre: "Le tour et la surface",
      gen: function () {
        var k = U.rnd(2, 4), m = U.rnd(1, 3), a = U.rnd(2, 6), v = U.rnd(2, 4), L = [[m, "x"], [a, ""]];
        var P0 = [[2 * k + 2 * m, "x"], [2 * a, ""]], A0 = [[k * m, "x²"], [k * a, "x"]], l = H([[k, "x"]]);
        var pv = (2 * k + 2 * m) * v + 2 * a, av = k * v * (m * v + a);
        return {
          enonce: "<p>Ce rectangle a ses dimensions en cm. Écris son " + PER + " et son " + AIRE + ", développés et réduits.</p>",
          fig: F.svg(300, 170, "Rectangle de longueur " + S(L) + " et de largeur " + k + "x", rect(30, 40, 200, 105, BLEU) + T(130, 22, S(L), { s: 17 }) + T(242, 93, k + "x", { s: 17, a: "start" })),
          champs: [
            E("Périmètre =", P0, "reduit", [[[[k + m, "x"], [a, ""]], "Tu as compté deux côtés. Il y en a quatre."], [A0, "C'est l'aire. Le périmètre, c'est le tour."], [[[2 * k + 2 * m, "x"], [a, ""]], "La longueur est là deux fois : " + a + " aussi."]]),
            E("Aire =", A0, "reduit", [[[[k * m, "x²"], [a, ""]], OUBLI], [[[k * m, "x"], [k * a, "x"]], "x × x = x²."], [P0, "C'est le périmètre. L'aire, c'est longueur × largeur."]]),
            nb("Pour " + X + " = " + fr(v) + ", l'aire vaut", av, "cm²", [[pv, "C'est le périmètre."]])],
          indice: "Périmètre : additionne les quatre côtés. Aire : la longueur est une somme, mets-la entre parenthèses.",
          correction: lignes([
            "Périmètre : " + H(L) + " + " + l + " + " + H(L) + " + " + l + " = <b>" + H(P0) + "</b> (en cm)",
            "Aire : " + l + par(L) + " = <b>" + H(A0) + "</b> (en cm²)",
            "Pour " + X + " = " + fr(v) + " : " + fr(k * v) + " × " + fr(m * v + a) + " = <b>" + fr(av) + " cm²</b>"]) +
            note("Avec l'expression développée : " + (k * m === 1 ? "" : fr(k * m) + " × ") + fr(v) + "² + " + fr(k * a) + " × " + fr(v) + " = " + fr(k * m * v * v) + " + " + fr(k * a * v) + " = " + fr(av) + ".")
        };
      } },

    { id: "V4", c: 2, titre: "La pyramide",
      gen: function () {
        var p = U.rnd(2, 5), q = U.rnd(2, 9), s = U.rnd(2, 5), t = U.rnd(1, 9); if (t === q || t === 2 * q) t = q + 1;
        var A = [[p, "x"], [q, ""]], B = [[s, "x"], [-t, ""]], C = [[2, "x"], [q, ""]];
        var m1 = R(A.concat(B)), m2 = R(B.concat(C)), top = R(m1.concat(m2));
        function br(x, y, txt, c) { return rect(x, y, 96, 40, c) + (txt === "?" ? F.T(x + 48, y + 20, "?", { s: 19 }) : T(x + 48, y + 20, txt, { s: 17 })); }
        return {
          enonce: "<p>Chaque brique est la <b>somme</b> des deux briques juste en dessous. Complète, en réduisant.</p>",
          fig: F.svg(308, 140, "Pyramide de briques. En bas : " + S(A) + ", " + S(B) + " et " + S(C),
            br(106, 6, "?", JAUNE) + br(58, 48, "?", VERT) + br(154, 48, "?", VERT) + br(10, 90, S(A), BLEU) + br(106, 90, S(B), BLEU) + br(202, 90, S(C), BLEU)),
          champs: [
            E("Au milieu, à gauche :", m1, "reduit", [[[[p + s, "x"], [q + t, ""]], "Regarde le signe devant " + t + "."]]),
            E("Au milieu, à droite :", m2, "reduit", [[[[s + 2, "x"], [q + t, ""]], "Regarde le signe devant " + t + "."]]),
            E("Au sommet :", top, "reduit", [[R(A.concat(B, C)), "La brique du milieu, en bas, compte deux fois : elle sert à gauche et à droite."]])],
          indice: "Commence par la brique de gauche : " + par(A) + " + " + par(B) + ". Avec un + devant, la parenthèse s'enlève sans rien changer.",
          correction: lignes([
            "À gauche : " + H(A.concat(B)) + " = <b>" + H(m1) + "</b>",
            "À droite : " + H(B.concat(C)) + " = <b>" + H(m2) + "</b>",
            "Au sommet : " + H(m1.concat(m2)) + " = <b>" + H(top) + "</b>"])
        };
      } },

    { id: "V5", c: 2, titre: "Deux programmes jumeaux ?",
      gen: function () {
        var k = U.rnd(2, 6), a = U.rnd(2, 7), oui = Math.random() < 0.5, m = oui ? k * a : U.pick([a, k * a - 1, k * a + 2]);
        var A = [[k, "x"], [m, ""]], B = [[k, "x"], [k * a, ""]];
        return {
          enonce: "<p><b>Programme A</b> : je multiplie par " + fr(k) + ", puis j'ajoute " + fr(m) + ".</p><p><b>Programme B</b> : j'ajoute " + fr(a) + ", puis je multiplie par " + fr(k) + ".</p><p>On part du même nombre " + X + ".</p>",
          champs: [
            E("A donne", A, "reduit", [["" + k + "(x+" + m + ")", "On multiplie d'abord : pas de parenthèse."]]),
            E("B donne, développé,", B, "reduit", [[[[k, "x"], [a, ""]], "On ajoute d'abord : il faut une parenthèse, puis développer."]]),
            { k: "choix", q: "Les deux programmes donnent le même résultat :", o: [
              { t: "toujours", ok: oui, m: "Compare tes deux expressions réduites." }, { t: "jamais", ok: !oui, m: "Compare tes deux expressions réduites." },
              { t: "ça dépend du nombre choisi", m: "Regarde l'écart entre tes deux expressions : est-ce que " + X + " le change ?" }] }],
          indice: "B : écris d'abord avec une parenthèse. Puis développe pour pouvoir comparer.",
          correction: lignes(["A : <b>" + H(A) + "</b>", "B : " + fr(k) + "(" + X + " + " + fr(a) + ") = <b>" + H(B) + "</b>"]) +
            "<p>" + (oui ? "Les deux expressions sont égales : <b>toujours</b> le même résultat, quel que soit " + X + "." : "Les " + X + " sont les mêmes, mais pas les nombres seuls. L'écart est toujours de " + fr(Math.abs(m - k * a)) + " : les résultats ne sont <b>jamais</b> égaux.") + "</p>"
        };
      } },

    { id: "V6", c: 2, titre: "La valeur qui fait peur",
      gen: function () {
        var v = U.pick([1000, 2027, 998, 1234]), un = U.pick([0, 1, 1]), a = U.rnd(5, 9), b = U.rnd(2, a - 2), c = a - b - un, q = U.rnd(8, 15), s = U.rnd(1, 6);
        var e = [[a, "x"], [q, ""], [-b, "x"], [-s, ""], [-c, "x"]].filter(function (m) { return m[0]; }), w = R(e).filter(function (m) { return m[0]; }), rep = un * v + q - s;
        return {
          enonce: "<p>On veut calculer cette expression pour " + X + " = " + fr(v) + " :</p><p><b>" + H(e) + "</b></p><p>Réduis-la d'abord !</p>",
          champs: [E("Expression réduite :", w, "reduit", [[[[un, "x"], [q + s, ""]], "Regarde le signe devant " + s + "."]]), nb("Pour " + X + " = " + fr(v) + " :", rep, "", [])],
          indice: "Compte les " + X + " avec leurs signes. Combien en reste-t-il ?",
          correction: lignes([H(e) + " = <b>" + H(w) + "</b>", "Pour " + X + " = " + fr(v) + " : " + (un ? fr(v) + " + " + fr(q - s) + " = " : "") + "<b>" + fr(rep) + "</b>"]) +
            (un ? "" : note("Il ne reste plus de " + X + " : le résultat est le même pour tous les nombres."))
        };
      } },

    { id: "V7", c: 2, titre: "L'erreur de Milo",
      gen: function () {
        var a = U.rnd(3, 6), b = U.rnd(4, 8), c = U.rnd(2, 4), d = U.rnd(2, 4), e = U.pick([1, 2, 3, 4, 5]);
        if (a * b === c * d) b++;
        var m = a * b - c * d, L1 = [[a, "x"], [a * b, ""], [c, "x"], [-c * d, ""]], L2 = [[a, "x"], [c, "x"], [a * b, ""], [-c * d, ""]], L3 = [[a + c, "x"], [m, ""]], ex, bon;
        if (e === 1) { L1 = [[a, "x"], [b, ""], [c, "x"], [-c * d, ""]]; L2 = [[a, "x"], [c, "x"], [b, ""], [-c * d, ""]]; L3 = [[a + c, "x"], [b - c * d, ""]]; bon = 1; ex = "Le facteur " + a + " doit aussi multiplier " + b + " : " + a + " × " + b + " = " + a * b + "."; }
        if (e === 2) { L1[3] = [c * d, ""]; L2[3] = [c * d, ""]; L3 = [[a + c, "x"], [a * b + c * d, ""]]; bon = 1; ex = "Dans la deuxième parenthèse, il y a un − : c'est − " + c * d + "."; }
        if (e === 3) { L2[3] = [c * d, ""]; L3 = [[a + c, "x"], [a * b + c * d, ""]]; bon = 2; ex = "En rangeant les termes, il a perdu un signe : c'est − " + c * d + ", pas + " + c * d + "."; }
        if (e === 4) { L3 = [[a + c, "x²"], [m, ""]]; bon = 3; ex = H([[a, "x"], [c, "x"]]) + " = " + H([[a + c, "x"]]) + ". C'est une somme : pas de " + X + "²."; }
        if (e === 5) { L3 = [[a + c + m, "x"]]; bon = 3; ex = H([[a + c, "x"], [m, ""]]) + " ne se réduit plus : des " + X + " et un nombre seul."; }
        var dep = fr(a) + "(" + X + " + " + fr(b) + ") + " + fr(c) + "(" + X + " − " + fr(d) + ")";
        return {
          enonce: "<p>Milo développe et réduit <b>" + dep + "</b>.</p><p>Il s'est trompé une seule fois.</p>" + U.redac([ "Ligne 1 : = " + H(L1), "Ligne 2 : = " + H(L2), "Ligne 3 : = " + H(L3)]),
          champs: [{ k: "choix", q: "La première ligne fausse est :", o: [1, 2, 3].map(function (i) { return { t: "ligne " + i, ok: i === bon, m: i < bon ? "Cette ligne est juste. Continue." : "L'erreur est plus haut." }; }) },
            E("Le bon résultat :", [[a + c, "x"], [m, ""]], "reduit", [[L3, "C'est le résultat de Milo : il est faux."]])],
          indice: "Compare chaque ligne avec celle du dessus. Vérifie les signes et les " + X + ".",
          correction: "<p>La première ligne fausse est la <b>ligne " + bon + "</b>. " + ex + "</p><p>" + dep + " = " + H([[a, "x"], [a * b, ""], [c, "x"], [-c * d, ""]]) + " = <b>" + H([[a + c, "x"], [m, ""]]) + "</b></p>"
        };
      } },

    { id: "V8", c: 2, cahier: true, titre: "Deux découpages, une aire",
      gen: function () {
        var h = U.rnd(5, 8), b = U.rnd(2, 3), a = U.rnd(4, 9), c = h - b;
        function L(cut) {
          return '<polygon points="50,25 130,25 130,115 270,115 270,165 50,165" fill="' + BLEU + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
            (cut === 1 ? F.L([130, 115], [130, 165], "#c2571a", 3, 'stroke-dasharray="7 5"') : cut === 2 ? F.L([50, 115], [130, 115], "#c2571a", 3, 'stroke-dasharray="7 5"') : "") +
            T(90, 13, "x") + T(32, 95, String(h)) + T(200, 101, String(a)) + T(284, 140, String(b));
        }
        return {
          champs: [U.e("Aire réduite =", h + "x+" + a * b, "reduit", "x")],
          enonce: "<p>Cette pièce en L a ses dimensions en mètres.</p><ol><li>Coupe-la en deux rectangles. Écris son aire, puis réduis.</li><li>Recommence avec un autre découpage.</li><li>Que remarques-tu ?</li></ol>",
          fig: F.svg(300, 180, "Pièce en forme de L : hauteur totale " + h + ", largeur x en haut, avancée de " + a + " sur " + b + " en bas à droite", L(0)),
          indice: "Un trait vertical, puis un trait horizontal. Dans le deuxième cas, calcule d'abord la hauteur du rectangle du haut.",
          correction: '<div class="exo-fig">' + F.svg(300, 180, "Découpage vertical", L(1)) + "</div><p><b>Trait vertical</b> : " + fr(h) + " × " + X + " + " + fr(b) + " × " + fr(a) + " = <b>" + H([[h, "x"], [a * b, ""]]) + "</b></p>" +
            '<div class="exo-fig">' + F.svg(300, 180, "Découpage horizontal", L(2)) + "</div><p><b>Trait horizontal</b> : en haut, la hauteur est " + fr(h) + " − " + fr(b) + " = " + fr(c) + ".<br>" + fr(c) + " × " + X + " + " + fr(b) + "(" + X + " + " + fr(a) + ") = " + H([[c, "x"], [b, "x"], [a * b, ""]]) + " = <b>" + H([[h, "x"], [a * b, ""]]) + "</b></p>" +
            "<p>On trouve la même expression : c'est la même pièce !</p>" + note("On pouvait aussi compléter en un grand rectangle, puis enlever le coin : " + fr(h) + "(" + X + " + " + fr(a) + ") − " + fr(c) + " × " + fr(a) + " = " + H([[h, "x"], [h * a, ""], [-c * a, ""]]) + " = " + H([[h, "x"], [a * b, ""]]) + ".")
        };
      } },

    /* =================== CEINTURE BLEUE =================== */
    { id: "C1", c: 3, titre: "La sortie patinoire",
      gen: function () {
        var e = U.pick([4, 5, 6]), l = U.pick([2, 3]), b = U.pick([120, 150, 180]), n = U.rnd(24, 29);
        return {
          enonce: "<p>Une classe de " + X + " élèves va à la patinoire.</p><ul><li>Entrée : " + fr(e) + " € par élève</li><li>Patins : " + fr(l) + " € par élève</li><li>Bus : " + fr(b) + " € pour toute la classe</li></ul>",
          champs: [
            E("Prix total (réduit) =", [[e + l, "x"], [b, ""]], "reduit", [[[[e + l + b, "x"]], "Le bus se paie une seule fois, pas une fois par élève."], [[[e, "x"], [l + b, ""]], "Les patins se paient pour chaque élève."]]),
            nb("Pour " + fr(n) + " élèves :", (e + l) * n + b, "€", [[(e + l) * n, "Tu as oublié le bus."]])],
          indice: "Qu'est-ce qui dépend du nombre d'élèves ? Qu'est-ce qui n'en dépend pas ?",
          correction: lignes([H([[e, "x"], [l, "x"], [b, ""]]) + " = <b>" + H([[e + l, "x"], [b, ""]]) + "</b>", "Pour " + X + " = " + fr(n) + " : " + fr(e + l) + " × " + fr(n) + " + " + fr(b) + " = " + fr((e + l) * n) + " + " + fr(b) + " = <b>" + fr((e + l) * n + b) + " €</b>"])
        };
      } },

    { id: "C2", c: 3, titre: "La trottinette",
      gen: function () {
        var z = U.pick([[5, 0.2], [4, 0.25], [10, 0.15], [6, 0.25], [8, 0.25], [10, 0.2]]), k = z[0], p = z[1], v = U.pick([8, 10, 12, 14]), T1 = [[p, "x"], [1, ""]], T2 = [[k * p, "x"], [k, ""]];
        return {
          enonce: "<p>Une trottinette en libre-service coûte 1 € pour la débloquer, puis " + fr(p) + " € par minute.</p><p>Inaya fait " + fr(k) + " trajets dans la semaine. Chaque trajet dure " + X + " minutes.</p>",
          champs: [
            E("Prix d'un trajet =", T1, "reduit", [[[[1 + p, "x"]], "Le déblocage se paie une seule fois par trajet."], [[[1, "x"], [p, ""]], "Quel prix faut-il multiplier par le nombre de minutes ?"]]),
            E("Prix des " + k + " trajets, développé =", T2, "reduit", [[[[k * p, "x"], [1, ""]], "Elle débloque la trottinette à chaque trajet."]]),
            nb("Pour des trajets de " + fr(v) + " minutes :", k * p * v + k, "€", [[p * v + 1, "C'est le prix d'un seul trajet."]])],
          indice: fr(k) + " fois le prix d'un trajet entier : il faut une parenthèse.",
          correction: lignes(["Un trajet : <b>" + H(T1) + "</b>", fr(k) + " trajets : " + fr(k) + par(T1) + " = <b>" + H(T2) + "</b>", "Pour " + X + " = " + fr(v) + " : " + (k * p === 1 ? "" : fr(k * p) + " × ") + fr(v) + " + " + fr(k) + " = <b>" + fr(k * p * v + k) + " €</b>"])
        };
      } },

    { id: "C3", c: 3, titre: "L'enclos des chèvres",
      gen: function () {
        var a = U.rnd(3, 8), p = U.pick([10, 12, 15, 20]), v = U.rnd(4, 9), C = [[3, "x"], [a, ""]];
        return {
          enonce: "<p>Un enclos rectangulaire est collé au mur de la ferme. Il n'y a pas de grillage le long du mur.</p><p>Les longueurs sont en mètres. Le grillage coûte " + fr(p) + " € le mètre.</p>",
          fig: F.svg(300, 180, "Enclos contre un mur : profondeur x, longueur x + " + a, '<rect x="20" y="14" width="260" height="20" fill="#d9c3ad" stroke="' + INK + '" stroke-width="2"/>' + F.T(150, 24, "mur", { s: 13 }) + '<rect x="60" y="34" width="180" height="100" fill="' + VERT + '"/>' +
            F.L([60, 34], [60, 134], "#c2571a", 4) + F.L([60, 134], [240, 134], "#c2571a", 4) + F.L([240, 134], [240, 34], "#c2571a", 4) + T(44, 86, "x", { s: 17 }) + T(256, 86, "x", { s: 17 }) + T(150, 155, "x + " + a, { s: 17 })),
          champs: [
            E("Longueur de grillage (réduite) =", C, "reduit", [[[[4, "x"], [2 * a, ""]], "Tu as compté le côté du mur : il n'a pas de grillage."], [[[2, "x"], [a, ""]], "Il y a trois côtés à grillager."]]),
            E("Prix du grillage, développé =", [[3 * p, "x"], [p * a, ""]], "reduit", [[[[3 * p, "x"], [a, ""]], OUBLI]]),
            nb("Prix pour " + X + " = " + fr(v) + " :", p * (3 * v + a), "€", [[3 * v + a, "C'est la longueur de grillage. Il reste à calculer le prix."]])],
          indice: "Suis le grillage avec le doigt : combien de côtés ?",
          correction: lignes(["Grillage : " + X + " + (" + X + " + " + fr(a) + ") + " + X + " = <b>" + H(C) + "</b>", "Prix : " + fr(p) + par(C) + " = <b>" + H([[3 * p, "x"], [p * a, ""]]) + "</b>", "Pour " + X + " = " + fr(v) + " : " + fr(3 * v + a) + " m de grillage, et " + fr(p) + " × " + fr(3 * v + a) + " = <b>" + fr(p * (3 * v + a)) + " €</b>"])
        };
      } },

    { id: "C4", c: 3, titre: "Les soldes avec une lettre",
      gen: function () {
        var d = U.pick([10, 20, 25, 30, 40]), c = r(1 - d / 100), n = U.pick([2, 4]), l = U.rnd(3, 6), v = U.pick([20, 40, 60]), t = [[r(n * c), "x"], [l, ""]], tot = r(n * c * v + l);
        return {
          enonce: "<p>Un tee-shirt coûte " + X + " €. Il est soldé à −" + fr(d) + " %.</p><p>Jonas en achète " + fr(n) + " sur Internet. La livraison coûte " + fr(l) + " € en tout.</p>",
          champs: [
            E("Prix soldé d'un tee-shirt =", [[c, "x"]], "reduit", [["x-" + d, "On retire " + d + " % de x, pas " + d + " €."], ["x-" + U.t(d / 100), "On retire " + d + " % <b>de x</b> : " + U.t(d / 100) + "x."], [[[d / 100, "x"]], "C'est la réduction. Quel est le prix qui reste ?"]]),
            E("Total payé, réduit =", t, "reduit", [[[[r(n * c), "x"], [n * l, ""]], "La livraison se paie une seule fois."], [[[n, "x"], [l, ""]], "Tu as oublié la réduction."]]),
            nb("Total pour un tee-shirt à " + fr(v) + " € :", tot, "€", [[n * v + l, "Tu as oublié la réduction."]])],
          indice: "Un prix, c'est 1" + X + ". On en retire " + fr(d / 100) + X + ".",
          correction: lignes(["Prix soldé : " + X + " − " + fr(d / 100) + X + " = <b>" + H([[c, "x"]]) + "</b>", "Total : " + fr(n) + " × " + H([[c, "x"]]) + " + " + fr(l) + " = <b>" + H(t) + "</b>", "Pour " + X + " = " + fr(v) + " : " + fr(n * c) + " × " + fr(v) + " + " + fr(l) + " = " + fr(n * c * v) + " + " + fr(l) + " = <b>" + fr(tot) + " €</b>"]) +
            note(fr(c) + " est le coefficient du chapitre 1 : retirer " + fr(d) + " %, c'est multiplier par " + fr(c) + ".")
        };
      } },

    { id: "C5", c: 3, titre: "Le repas de quartier",
      gen: function () {
        var s = U.pick([2, 3]), m = U.rnd(9, 15), q = U.rnd(6, 8), fig = "", w = s === 2 ? 64 : 82, x0 = 150 - 1.5 * w;
        for (var i = 0; i < 3; i++) {
          fig += rect(x0 + i * w, 55, w, 44, "#f2dcbf");
          for (var j = 0; j < s; j++) { var cx = x0 + i * w + w * (j + 0.5) / s; fig += '<circle cx="' + f(cx) + '" cy="40" r="9" fill="#6E4FE0"/><circle cx="' + f(cx) + '" cy="114" r="9" fill="#6E4FE0"/>'; }
        }
        function f(z) { return Math.round(z * 10) / 10; }
        fig += '<circle cx="' + (x0 - 14) + '" cy="77" r="9" fill="#ffc61a" stroke="' + INK + '"/><circle cx="' + (x0 + 3 * w + 14) + '" cy="77" r="9" fill="#ffc61a" stroke="' + INK + '"/>';
        return {
          enonce: "<p>On colle des tables bout à bout pour faire une longue tablée. Chaque rond est une chaise. Ici, il y a 3 tables.</p>",
          fig: F.svg(300, 150, "Trois tables collées, " + s + " chaises de chaque côté de chaque table et une chaise à chaque bout", fig),
          champs: [
            nb("Avec " + fr(q) + " tables :", 2 * s * q + 2, "chaises", [[(2 * s + 2) * q, "Entre deux tables collées, il n'y a pas de chaise."], [2 * s * q, "Tu as oublié les deux bouts."]]),
            E("Avec " + N + " tables :", [[2 * s, "n"], [2, ""]], "", [[[[2 * s + 2, "n"]], "Entre deux tables collées, il n'y a pas de chaise."], [[[2 * s, "n"]], "Tu as oublié les deux bouts."], [[[s, "n"], [2, ""]], "Il y a des chaises des deux côtés."]], "n"),
            nb("Pour asseoir " + fr(2 * s * m + 2) + " personnes, il faut", m, "tables", [[(2 * s * m + 2) / (2 * s), "Mets d'abord de côté les deux personnes des bouts."], [m + 1, "Vérifie : combien de chaises avec " + (m + 1) + " tables ?"]])],
          indice: "Quelles chaises sont là à chaque table ? Lesquelles sont là une seule fois ?",
          correction: lignes(["Chaque table apporte " + fr(2 * s) + " chaises violettes. Les deux chaises jaunes sont aux bouts.", fr(q) + " tables : " + fr(2 * s) + " × " + fr(q) + " + 2 = <b>" + fr(2 * s * q + 2) + " chaises</b>", N + " tables : <b>" + H([[2 * s, "n"], [2, ""]]) + "</b>",
            "À l'envers : " + fr(2 * s * m + 2) + " − 2 = " + fr(2 * s * m) + ", puis " + fr(2 * s * m) + " ÷ " + fr(2 * s) + " = <b>" + fr(m) + " tables</b>"])
        };
      } },

    { id: "C6", c: 3, titre: "La carte du cinéma",
      gen: function () {
        var z = U.pick([[9, 5, 20, 5], [11, 7, 24, 6], [8, 5, 15, 5], [10, 6, 28, 7]]), p = z[0], q = z[1], c = z[2], a = z[3] - 2, b = z[3] + U.rnd(2, 4);
        function ch(n) {
          var A = p * n, B = q * n + c;
          return { k: "choix", q: "Le moins cher pour " + fr(n) + " séances :", o: [{ t: "sans carte", ok: A < B, m: "Calcule les deux prix : " + A + " € sans carte, " + B + " € avec." }, { t: "avec la carte", ok: B < A, m: "Calcule les deux prix : " + A + " € sans carte, " + B + " € avec." }] };
        }
        return {
          enonce: "<p>Au cinéma, il y a deux tarifs.</p><ul><li><b>Sans carte</b> : " + fr(p) + " € la séance</li><li><b>Avec la carte</b> : la carte coûte " + fr(c) + " €, puis " + fr(q) + " € la séance</li></ul><p>On va voir " + X + " films dans l'année.</p>",
          champs: [
            E("Prix sans carte =", [[p, "x"]], "reduit", []),
            E("Prix avec la carte =", [[q, "x"], [c, ""]], "reduit", [[[[q + c, "x"]], "La carte se paie une seule fois."], [[[c, "x"], [q, ""]], "Qu'est-ce qui se paie à chaque séance ?"]]), ch(a), ch(b)],
          indice: "Remplace " + X + " dans tes deux expressions, puis compare.",
          correction: lignes(["Sans carte : <b>" + H([[p, "x"]]) + "</b>. Avec la carte : <b>" + H([[q, "x"], [c, ""]]) + "</b>."].concat([a, b].map(function (n) {
            return "Pour " + fr(n) + " séances : " + fr(p) + " × " + fr(n) + " = " + fr(p * n) + " € et " + fr(q) + " × " + fr(n) + " + " + fr(c) + " = " + fr(q * n + c) + " €. Le moins cher : <b>" + (p * n < q * n + c ? "sans carte" : "avec la carte") + "</b>.";
          }))) + note("Pour " + fr(z[3]) + " séances, les deux prix sont égaux : " + fr(p * z[3]) + " €.")
        };
      } },

    { id: "C7", c: 3, titre: "Le potager s'agrandit",
      gen: function () {
        var a = U.rnd(2, 5), v = U.rnd(6, 12), k = U.pick([3, 4, 5]);
        return {
          enonce: "<p>Le potager du collège est un carré de côté " + X + " mètres. On l'allonge de " + fr(a) + " m d'un seul côté.</p><p>On plante " + fr(k) + " salades par m² dans la <b>nouvelle</b> partie.</p>",
          fig: F.svg(300, 170, "Un carré de côté x prolongé par une bande de largeur " + a, rect(50, 35, 120, 120, VERT) + '<rect x="170" y="35" width="60" height="120" fill="' + JAUNE + '" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="7 5"/>' + T(110, 20, "x", { s: 17 }) + T(200, 20, String(a), { s: 17 }) + T(34, 95, "x", { s: 17 }) + F.T(200, 95, "nouveau", { s: 12 })),
          champs: [
            E("Aire du grand potager, développée =", [[1, "x²"], [a, "x"]], "reduit", [[[[1, "x²"], [a, ""]], "La nouvelle partie est un rectangle : " + a + " sur x."], [[[2, "x"], [a, "x"]], "x × x = x², pas 2x."]]),
            E("Nombre de salades =", [[k * a, "x"]], "reduit", [[[[a, "x"]], "C'est l'aire de la nouvelle partie. Combien de salades par m² ?"], [[[k, "x²"], [k * a, "x"]], "On plante seulement dans la nouvelle partie."]]),
            nb("Nombre de salades pour " + X + " = " + fr(v) + " :", k * a * v, "", [[a * v, "C'est l'aire de la nouvelle partie."]])],
          indice: "La nouvelle partie est un rectangle. Quelles sont ses deux dimensions ?",
          correction: lignes(["Grand potager : " + X + "(" + X + " + " + fr(a) + ") = <b>" + H([[1, "x²"], [a, "x"]]) + "</b> (en m²)", "Nouvelle partie : " + H([[a, "x"]]) + " m². Salades : " + fr(k) + " × " + H([[a, "x"]]) + " = <b>" + H([[k * a, "x"]]) + "</b>", "Pour " + X + " = " + fr(v) + " : " + fr(k * a) + " × " + fr(v) + " = <b>" + fr(k * a * v) + " salades</b>"])
        };
      } },

    { id: "C8", c: 3, cahier: true, titre: "Le tour de la piscine",
      gen: function () {
        var m = U.pick([1, 2]), v = U.rnd(4, 6), p = U.pick([20, 25, 30]), A = [[6 * m, "x"], [4 * m * m, ""]], av = 6 * m * v + 4 * m * m;
        return {
          champs: [U.n("Aire pour " + X + " = " + fr(v) + " :", av, "m²"), U.n("Prix :", av * p, "€")],
          enonce: "<p>Une piscine rectangulaire mesure 2" + X + " m sur " + X + " m. On pose des dalles tout autour, sur une largeur de " + fr(m) + " m.</p><ol><li>Coupe la bordure en rectangles. Fais un schéma avec leurs dimensions.</li><li>Montre que l'aire de la bordure est " + H(A) + " (en m²).</li><li>Les dalles coûtent " + fr(p) + " € le m². Quel est le prix pour " + X + " = " + fr(v) + " ?</li></ol>",
          fig: F.svg(300, 180, "Une piscine de 2x sur x entourée d'une bordure de largeur " + m, rect(30, 20, 240, 140, "#eadfcb") + rect(60, 50, 180, 80, "#bfe3f7") + T(150, 63, "2x", { s: 16 }) + T(228, 90, "x", { s: 16 }) + T(45, 90, String(m), { s: 15 }) + T(150, 35, String(m), { s: 15 })),
          indice: "Deux longues bandes en haut et en bas, coins compris. Puis deux petites bandes sur les côtés.",
          correction: "<p><b>Schéma</b> : en haut et en bas, deux bandes de " + fr(m) + " m sur (2" + X + " + " + fr(2 * m) + ") m. Sur les côtés, deux bandes de " + fr(m) + " m sur " + X + " m.</p>" +
            "<p><b>Aire</b> : 2 × " + fr(m) + "(2" + X + " + " + fr(2 * m) + ") + 2 × " + fr(m) + " × " + X + "<br>= " + H([[4 * m, "x"], [4 * m * m, ""], [2 * m, "x"]]) + "<br>= <b>" + H(A) + "</b></p>" +
            "<p><b>Prix</b> : pour " + X + " = " + fr(v) + ", l'aire est " + fr(6 * m) + " × " + fr(v) + " + " + fr(4 * m * m) + " = " + fr(av) + " m². Et " + fr(av) + " × " + fr(p) + " = <b>" + fr(av * p) + " €</b>.</p>" +
            note("Autre découpage : quatre coins de " + fr(m * m) + " m², deux bandes de " + H([[2 * m, "x"]]) + " m² et deux bandes de " + H([[m, "x"]]) + " m².")
        };
      } },

    /* =================== CEINTURE NOIRE =================== */
    { id: "N1", c: 4, titre: "Règle le tour de magie",
      gen: function () {
        var b = U.rnd(2, 5), a = U.rnd(7, 12), t = U.rnd(2, 5), c = b * (a - t);
        return {
          enonce: "<ol><li>Choisis un nombre.</li><li>Ajoute " + fr(a) + ".</li><li>Multiplie par " + fr(b) + ".</li><li>Retire <b>?</b></li><li>Divise par " + fr(b) + ".</li><li>Retire ton nombre de départ.</li></ol><p>Tout le monde doit trouver " + fr(t) + ". Quel nombre faut-il écrire à l'étape 4 ?</p>",
          champs: [nb("À l'étape 4, on retire", c, "", [[a - t, "Presque : à l'étape 4, tout est encore multiplié par " + b + "."]])],
          indice: "Pars de " + X + ". Avant la dernière étape, que doit-on avoir pour finir à " + t + " ?",
          correction: "<p>On remonte depuis la fin.</p>" + lignes([
            "Avant l'étape 6, il faut " + X + " + " + fr(t) + ".", "Avant l'étape 5, il faut " + fr(b) + "(" + X + " + " + fr(t) + ") = " + H([[b, "x"], [b * t, ""]]) + ".",
            "Or, après l'étape 3, on a " + fr(b) + "(" + X + " + " + fr(a) + ") = " + H([[b, "x"], [b * a, ""]]) + ".", "On retire donc " + fr(b * a) + " − " + fr(b * t) + " = <b>" + fr(c) + "</b>."])
        };
      } },

    { id: "N2", c: 4, titre: "Sans connaître x",
      gen: function () {
        var s = U.rnd(6, 15), k = U.rnd(3, 6), m = U.rnd(2, 9), q = U.pick([20, 30, 50]), l = U.rnd(2, 4), d = U.rnd(1, 9);
        return {
          enonce: "<p>On ne cherche pas les valeurs des lettres !</p>",
          champs: [
            nb(ab(0) + "On sait que 2" + X + " + 3<i>y</i> = " + fr(s) + ". Alors " + fr(2 * k) + X + " + " + fr(3 * k) + "<i>y</i> − " + fr(m) + " =", k * s - m, "", [[k * s, "Il reste à retirer " + m + "."], [s - m, "Combien de fois 2x + 3y ?"]]),
            nb(ab(1) + "On sait que " + X + "² + " + X + " = " + fr(q) + ". Alors " + fr(l) + X + "² + " + fr(l) + X + " + " + fr(d) + " =", l * q + d, "", [[l * q, "Il reste à ajouter " + d + "."], [q + d, "Combien de fois x² + x ?"]])],
          indice: "Factorise le début de l'expression, pour faire apparaître ce que tu connais.",
          correction: lignes([
            ab(0) + fr(2 * k) + X + " + " + fr(3 * k) + "<i>y</i> − " + fr(m) + " = " + fr(k) + "(2" + X + " + 3<i>y</i>) − " + fr(m) + " = " + fr(k) + " × " + fr(s) + " − " + fr(m) + " = <b>" + fr(k * s - m) + "</b>",
            ab(1) + fr(l) + X + "² + " + fr(l) + X + " + " + fr(d) + " = " + fr(l) + "(" + X + "² + " + X + ") + " + fr(d) + " = " + fr(l) + " × " + fr(q) + " + " + fr(d) + " = <b>" + fr(l * q + d) + "</b>"])
        };
      } },

    { id: "N3", c: 4, titre: "Le carré magique",
      gen: function () {
        var m = U.rnd(4, 6), d = U.rnd(1, 2), k = U.rnd(1, 9);
        var C = [[[m, -k], [m + d, k], [m - d, 0]], [[m - d, k], [m, 0], [m + d, -k]], [[m + d, 0], [m - d, -k], [m, k]]].map(function (l) { return l.map(function (z) { return [[z[0], "x"], [z[1], ""]]; }); });
        var cache = { "0,2": "A", "2,0": "B", "2,2": "C" };
        var tab = '<table class="tab-p">' + C.map(function (l, i) { return "<tr>" + l.map(function (z, j) { var c = cache[i + "," + j]; return c ? '<td class="q">' + c + "</td>" : i === 2 ? "<td></td>" : "<td>" + H(z) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
        return {
          enonce: "<p>Dans un carré magique, chaque ligne, chaque colonne et chaque diagonale a la même somme.</p>" + tab,
          champs: [E("A =", C[0][2], "reduit", []), E("B =", C[2][0], "reduit", []), E("C =", C[2][2], "reduit", [])],
          indice: "Une ligne est complète : calcule sa somme. C'est la somme magique.",
          correction: lignes([
            "Ligne du milieu : " + H(C[1][0].concat(C[1][1], C[1][2])) + " = <b>" + H([[3 * m, "x"]]) + "</b>. C'est la somme magique.",
            "A, première ligne : les deux autres cases font " + H(R(C[0][0].concat(C[0][1]))) + ". Il manque <b>" + H(C[0][2]) + "</b>.",
            "B, première colonne : les deux autres cases font " + H(R(C[0][0].concat(C[1][0]))) + ". Il manque <b>" + H(C[2][0]) + "</b>.",
            "C, troisième colonne : A et la case du milieu font " + H(R(C[0][2].concat(C[1][2]))) + ". Il manque <b>" + H(C[2][2]) + "</b>."]) +
            note("Vérification avec la diagonale : " + H(C[0][0].concat(C[1][1], C[2][2])) + " = " + H([[3 * m, "x"]]) + ".")
        };
      } },

    { id: "N4", c: 4, titre: "Le nombre renversé",
      gen: function () {
        var a = U.rnd(2, 6), b = U.rnd(1, 9 - a); if (a === b) { a = 6; b = 3; }
        return {
          enonce: "<p>Prends un nombre à deux chiffres, comme " + fr(10 * a + b) + ". Échange ses chiffres : " + fr(10 * b + a) + ". Additionne les deux : " + fr(11 * (a + b)) + ".</p><p>On appelle <i>a</i> le chiffre des dizaines et <i>b</i> le chiffre des unités.</p>",
          champs: [
            E("Le nombre de départ s'écrit", "10a+b", "", [["ab", "ab, c'est a × b. Dans " + (10 * a + b) + ", combien vaut le chiffre " + a + " ?"], ["a+b", "Dans " + (10 * a + b) + ", le chiffre " + a + " vaut " + 10 * a + "."]], "ab"),
            E("La somme des deux nombres, factorisée :", "11(a+b)", "facto", [["a+b", "Écris aussi le nombre renversé, puis additionne."]], "ab"),
            { k: "choix", q: "Cette somme est toujours un multiple de :", o: [{ t: "9", m: "Teste avec l'exemple : " + 11 * (a + b) + ", ou regarde ton expression factorisée." }, { t: "10", m: "Regarde ton expression factorisée." }, { t: "11", ok: true }, { t: "aucun nombre en particulier", m: "Regarde ton expression factorisée : c'est un nombre fois une parenthèse." }] }],
          indice: fr(10 * a + b) + " = 10 × " + fr(a) + " + " + fr(b) + ". Fais pareil avec les lettres.",
          correction: lignes(["Départ : <b>10<i>a</i> + <i>b</i></b>. Renversé : 10<i>b</i> + <i>a</i>.", "Somme : 10<i>a</i> + <i>b</i> + 10<i>b</i> + <i>a</i> = 11<i>a</i> + 11<i>b</i> = <b>11(<i>a</i> + <i>b</i>)</b>",
            "<i>a</i> + <i>b</i> est un entier : la somme est toujours un <b>multiple de 11</b>."])
        };
      } },

    { id: "N5", c: 4, titre: "Le carré découpé",
      gen: function () {
        var a = U.rnd(2, 6), V = [[1, "x²"], [2 * a, "x"], [a * a, ""]], g = (100 + a) * (100 + a);
        return {
          enonce: "<p>Un grand carré a pour côté " + X + " + " + fr(a) + ". Tom affirme : « Son aire, c'est " + X + "² + " + fr(a * a) + ". »</p>",
          fig: F.svg(260, 200, "Grand carré de côté x + " + a + " coupé en quatre : un carré de côté x, un carré de côté " + a + " et deux rectangles", rect(60, 32, 105, 105, VERT) + rect(165, 32, 50, 105, JAUNE) + rect(60, 137, 105, 50, JAUNE) + rect(165, 137, 50, 50, ROSE) + T(112, 17, "x", { s: 17 }) + T(190, 17, String(a), { s: 17 }) + T(44, 85, "x", { s: 17 }) + T(44, 162, String(a), { s: 17 })),
          champs: [
            E("Tom a oublié une aire de", [[2 * a, "x"]], "reduit", [[[[a, "x"]], "Il y a deux rectangles jaunes."], [[[2, "x"]], "Un rectangle jaune mesure " + a + " sur x."]]),
            E("La bonne aire, réduite :", V, "reduit", [[[[1, "x²"], [a * a, ""]], "C'est la réponse de Tom. Regarde les rectangles jaunes."]]),
            nb("Calcule sans calculatrice : " + fr(100 + a) + "² =", g, "", [[10000 + a * a, "Tu as fait l'erreur de Tom !"]])],
          indice: "Écris l'aire de chacun des quatre morceaux. Pour la fin : " + fr(100 + a) + " = 100 + " + fr(a) + ".",
          correction: lignes(["Les deux rectangles jaunes : 2 × " + H([[a, "x"]]) + " = <b>" + H([[2 * a, "x"]]) + "</b>. Tom les a oubliés.", "Aire du grand carré : <b>" + H(V) + "</b>",
            "Avec " + X + " = 100 : 100² + " + fr(2 * a) + " × 100 + " + fr(a * a) + " = " + fr(10000) + " + " + fr(200 * a) + " + " + fr(a * a) + " = <b>" + fr(g) + "</b>"])
        };
      } },

    { id: "N6", c: 4, titre: "Toujours, jamais ou ça dépend ?",
      gen: function () {
        var T0 = [
          { e: [[6, "n"], [9, ""]], d: 3, c: "= 3(2" + N + " + 3)" }, { e: [[10, "n"], [5, ""]], d: 5, c: "= 5(2" + N + " + 1)" }, { e: [[8, "n"], [12, ""]], d: 4, c: "= 4(2" + N + " + 3)" }, { e: [[14, "n"], [21, ""]], d: 7, c: "= 7(2" + N + " + 3)" }];
        var J0 = [
          { e: [[4, "n"], [6, ""]], d: 4, c: "= 4(" + N + " + 1) + 2 : il reste toujours 2" }, { e: [[6, "n"], [3, ""]], d: 6, c: ": 6" + N + " est un multiple de 6, et il reste toujours 3" }, { e: [[10, "n"], [4, ""]], d: 5, c: "= 5 × 2" + N + " + 4 : il reste toujours 4" }, { e: [[3, "n"], [7, ""]], d: 3, c: "= 3(" + N + " + 2) + 1 : il reste toujours 1" }];
        var D0 = [
          { e: [[3, "n"], [6, ""]], d: 2, a: 1, b: 2 }, { e: [[5, "n"], [10, ""]], d: 10, a: 1, b: 2 }, { e: [[2, "n"], [6, ""]], d: 4, a: 2, b: 1 }, { e: [[1, "n"], [4, ""]], d: 3, a: 1, b: 2 }];
        var D = U.pick(D0), v = function (n) { return D.e[0][0] * n + D.e[1][0]; };
        D = { e: D.e, d: D.d, a: D.a, b: D.b, c: ": pour " + N + " = " + D.a + ", on trouve " + v(D.a) + " (non) ; pour " + N + " = " + D.b + ", on trouve " + v(D.b) + " (oui)" };
        var t = U.melange([[U.pick(T0), 0], [U.pick(J0), 1], [D, 2]]), M = ["toujours", "jamais", "ça dépend de " + N];
        return {
          enonce: "<p>" + N + " est un nombre entier positif.</p>",
          champs: t.map(function (z, i) {
            return { k: "choix", q: ab(i) + H(z[0].e) + " est un multiple de " + z[0].d + " :", o: M.map(function (x, j) { return { t: x, ok: j === z[1], m: z[1] === 2 ? "Teste avec " + N + " = 1, puis " + N + " = 2." : z[1] === 0 ? "Essaie de factoriser par " + z[0].d + "." : "Coupe le nombre seul pour sortir " + z[0].d + ". Que reste-t-il ?" }; }) };
          }),
          indice: "Teste avec " + N + " = 1, 2 et 3 pour avoir une idée. Puis cherche une preuve, avec la lettre.",
          correction: lignes(t.map(function (z, i) { return ab(i) + "<b>" + M[z[1]].charAt(0).toUpperCase() + M[z[1]].slice(1) + "</b>. " + H(z[0].e) + " " + z[0].c + "."; }))
        };
      } },

    { id: "N7", c: 4, cahier: true, titre: "Deux carrés voisins",
      champs: [U.n("8² − 7² =", 15), U.n("11² − 10² =", 21), U.e("(" + N + " + 1)² − " + N + "² =", "2n+1", "reduit", "n"), U.n("1 000² − 999² =", 1999)],
          enonce: "<p>5 et 4 se suivent. 5² − 4² = 25 − 16 = 9.</p><ol><li>Calcule 8² − 7², puis 11² − 10².</li><li>Compare chaque résultat aux deux nombres de départ. Quelle règle vois-tu ?</li><li>Prouve ta règle avec " + N + " et " + N + " + 1. Aide-toi du dessin.</li><li>Calcule de tête 1 000² − 999².</li></ol>",
      fig: function () { return F.svg(260, 200, "Grand carré de côté n + 1 qui contient un carré de côté n ; il reste une bande à droite, une bande en bas et un petit carré de côté 1", rect(60, 32, 120, 120, VERT) + rect(180, 32, 26, 120, JAUNE) + rect(60, 152, 120, 26, JAUNE) + rect(180, 152, 26, 26, ROSE) + T(120, 17, "n", { s: 17 }) + T(193, 17, "1", { s: 17 }) + T(44, 92, "n", { s: 17 }) + T(44, 165, "1", { s: 17 }) + T(120, 92, "n²", { s: 20 })); },
      indice: "Le grand carré moins le carré vert : il reste trois morceaux. Écris leurs aires.",
      correction: "<p><b>1.</b> 8² − 7² = 64 − 49 = 15 et 11² − 10² = 121 − 100 = 21.</p><p><b>2.</b> 9 = 5 + 4 ; 15 = 8 + 7 ; 21 = 11 + 10. On dirait que le résultat est la <b>somme des deux nombres</b>.</p>" +
        "<p><b>3.</b> Je nomme : les deux entiers sont " + N + " et " + N + " + 1.<br>Je calcule : quand on enlève le carré vert, il reste deux bandes d'aire " + N + " et un petit carré d'aire 1. Donc (" + N + " + 1)² − " + N + "² = " + N + " + " + N + " + 1 = 2" + N + " + 1.<br>Je transforme : " + N + " + " + N + " + 1 = " + N + " + (" + N + " + 1).<br>Je conclus : c'est bien la somme des deux nombres, pour tous les entiers " + N + ".</p>" +
        "<p><b>4.</b> 1 000² − 999² = 1 000 + 999 = <b>1 999</b>.</p>" + note("Sans dessin : (" + N + " + 1)(" + N + " + 1) = (" + N + " + 1) × " + N + " + (" + N + " + 1) × 1 = " + N + "² + " + N + " + " + N + " + 1.") }
  ];

  /* pas de coupure de ligne au milieu d'une expression courte (en gras, ou entre parenthèses) */
  function colle(h) {
    if (!h) return h;
    var long = function (s) { return s.replace(/<[^>]+>/g, "").length; }, lie = function (s) { return s.replace(/ (?![^<>]*>)/g, "\u00a0"); };
    return h.replace(/<b>.*?<\/b>/g, function (s) { return long(s) <= 18 ? lie(s) : s; }).replace(/\((?:<[^>]+>|[^()<>])*\)/g, function (s) { return long(s) <= 12 ? lie(s) : s; });
  }
  function colleTout(d) { d.enonce = colle(d.enonce); d.indice = colle(d.indice); d.correction = colle(d.correction); return d; }
  exos.forEach(function (e) {
    if (e.gen) { var g = e.gen; e.gen = function (a, b) { return colleTout(g(a, b)); }; }
    else colleTout(e);
  });

  EXO.chapitre("4e-ch7", { exos: exos });
})();
