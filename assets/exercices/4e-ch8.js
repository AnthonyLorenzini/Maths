/* =========================================================
   4e · Chapitre 8 · Thalès — exercices de la page « Exercices »
   (moteur et mode d'emploi : assets/exercices.js)
   Ceintures : 0 blanche · 1 jaune · 2 verte · 3 bleue · 4 noire
   Exercices nouveaux (différents de ceux des séances 1 à 5).
   Triangles emboîtés seulement. Ni réciproque, ni droite des milieux (ch. 11) : jamais de point au milieu d'un côté.
   Rédaction : toujours « Les points A, M, B et A, N, C sont alignés dans le même ordre ».
   ========================================================= */
(function () {
  "use strict";
  var U = EXO.U, F = EXO.F, fr = U.fr, t = U.t, r = U.r, INK = F.INK;
  var X = "<i>x</i>", OR = "#c2571a", VERT = "#17703f", GRIS = "#56608a", JAUNE = "#fff4b8", CIEL = "#bcd0ff";
  var THA = U.G("theoreme-thales", "théorème de Thalès"), PERI = U.G("perimetre", "périmètre"), AIRE = U.G("aire", "aire");

  /* ---------- textes ---------- */
  function q(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function eg(l) { return l.map(function (z) { return q(z[0], z[1]); }).join(" = "); }
  function trois(n) { return eg([[n[0] + n[3], n[0] + n[1]], [n[0] + n[4], n[0] + n[2]], [n[3] + n[4], n[1] + n[2]]]); }
  function al(n) { return "Les points " + n[0] + ", " + n[3] + ", " + n[1] + " et " + n[0] + ", " + n[4] + ", " + n[2] + " sont alignés dans le même ordre."; }
  function pa(n) { return "(" + n[3] + n[4] + ") et (" + n[1] + n[2] + ") sont parallèles."; }
  /* le début de toutes les corrections : les points, les parallèles, l'égalité */
  function th(n, par) { return "<p>" + al(n) + "<br>" + (par || pa(n)) + "</p><p>D'après le " + THA + " : " + trois(n) + "</p>"; }
  function donc(nom, a, b, c, u) { return nom + " = " + q(fr(a) + " × " + fr(b), fr(c)) + " = <b>" + fr(a * b / c) + (u ? " " + u : "") + "</b>"; }
  function p(s) { return "<p>" + s + "</p>"; }
  function note(s) { return '<p class="cor-note">' + s + "</p>"; }
  function ab(i) { return "<b>" + "abcd"[i] + ")</b> "; }
  function nb(pre, ans, post, pg, o) {
    var f = { k: "num", pre: pre, post: post || "", ans: r(ans), tol: 1e-6, p: (pg || []).filter(function (z) { return Math.abs(z[0] - ans) > 1e-6; }).map(function (z) { return { v: r(z[0]), m: z[1], tol: z[2] || 0.006 }; }) };
    for (var x in o || {}) f[x] = o[x];
    return f;
  }
  function ex(pre, ans, pg) { return { k: "expr", pre: pre, ans: ans, forme: "reduit", lettres: "x", p: (pg || []).map(function (z) { return { v: z[0], m: z[1] }; }) }; }
  function ch(qu, ok, faux, fixe) {
    var o = [{ t: ok, ok: true }].concat(faux.map(function (z) { return { t: z[0], m: z[1] }; }));
    return { k: "choix", q: qu, o: fixe ? o : U.melange(o) };
  }
  function ouinon(qu, vrai, oui, non, m) { return { k: "choix", q: qu, o: [{ t: oui, ok: vrai, m: m }, { t: non, ok: !vrai, m: m }] }; }
  var INV = "Tu as inversé × et ÷. Un côté du petit triangle est plus court que celui du grand.";
  var PLUS = "Tu as ajouté ou enlevé. Avec Thalès, on multiplie et on divise.";
  var BOUT = "Tu as utilisé un petit bout. Il n'est pas dans l'égalité.";

  /* ---------- figures ---------- */
  var NOMS = ["ABCMN", "EFGRS", "RSTUV", "DEFGH", "HIJKL", "OABPQ", "SKLEF", "CIJDE"];
  function noms() { return U.pick(NOMS); }
  function sur(A, B, k) { return [A[0] + k * (B[0] - A[0]), A[1] + k * (B[1] - A[1])]; }
  function hors(a, b, c) { var x = b[1] - a[1], y = a[0] - b[0], l = Math.sqrt(x * x + y * y); x /= l; y /= l; if ((c[0] - a[0]) * x + (c[1] - a[1]) * y > 0) { x = -x; y = -y; } return [x, y]; }
  /* triangle de côtés AB, AC, BC (vraies proportions), tourné de « rot » degrés, plus grand côté ramené à 200 */
  function place(AB, AC, BC, rot) {
    var g = 200 / Math.max(AB, AC, BC), c = (AB * AB + AC * AC - BC * BC) / (2 * AB * AC), a = Math.acos(c), z = (rot || 0) * Math.PI / 180;
    return [[0, 0], [AB * g * Math.cos(z), AB * g * Math.sin(z)], [AC * g * Math.cos(z - a), AC * g * Math.sin(z - a)]];
  }
  var ROT = [100, 118, 135, 40, 25, -60, 205, 230, 160];
  /* un dessin qui calcule son cadre. T : texte, S : segment, Z : surface, D : angle droit */
  function dessin() {
    var h = "", xs = [], ys = [], d = {
      bord: function (P) { xs.push(P[0] - 5, P[0] + 5); ys.push(P[1] - 5, P[1] + 5); },
      brut: function (s) { h += s; },
      T: function (x, y, s, o) {
        o = o || {}; var z = o.s || 17, w = String(s).length * z * .29 + 3;
        xs.push(x - w, x + w); ys.push(y - z * .7, y + z * .7);
        h += F.T(x, y, s, { s: s === "?" ? 21 : z, f: s === "?" ? OR : o.f, c: "fx" }).replace("<text ", '<text stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round" ');
      },
      N: function (x, y, s) { d.T(x, y, s, { s: 19 }); },
      S: function (a, b, c, w, plus) { d.bord(a); d.bord(b); h += F.L(a, b, c, w, 'stroke-linecap="round" ' + (plus || "")); },
      Z: function (l, c) { l.forEach(d.bord); h += F.P(l, c, "none", 0); },
      D: function (V, A, B) { h += F.D(V, A, B, 11); },
      cote: function (a, b, c, s, e) { /* longueur totale, sur une ligne à part */
        var u = hors(a, b, c), z0 = Math.abs(u[0]) * String(s).length, ec = 10 + z0 * 4.4; e = Math.max(e - 10, 24 + z0 * 9.5); var a2 = [a[0] + u[0] * e, a[1] + u[1] * e], b2 = [b[0] + u[0] * e, b[1] + u[1] * e], k = 5;
        d.S(a2, b2, GRIS, 1.8); [a2, b2].forEach(function (z) { d.S([z[0] - u[0] * k, z[1] - u[1] * k], [z[0] + u[0] * k, z[1] + u[1] * k], GRIS, 1.8); });
        d.T((a2[0] + b2[0]) / 2 + u[0] * ec, (a2[1] + b2[1]) / 2 + u[1] * Math.min(ec, 14), s, { f: GRIS });
      },
      lab: function (a, b, c, s) { var u = hors(a, b, c), e = 12 + Math.abs(u[0]) * String(s).length * 4.4; d.T((a[0] + b[0]) / 2 + u[0] * e, (a[1] + b[1]) / 2 + u[1] * Math.min(e, 15), s, { f: GRIS }); },
      fin: function (alt, box) {
        var b = box || [Math.min.apply(0, xs) - 3, Math.min.apply(0, ys) - 3, Math.max.apply(0, xs) - Math.min.apply(0, xs) + 6, Math.max.apply(0, ys) - Math.min.apply(0, ys) + 6];
        return '<svg viewBox="' + b.map(function (z) { return Math.round(z); }).join(" ") + '" role="img" aria-label="' + alt + '" xmlns="http://www.w3.org/2000/svg">' + h + "</svg>";
      }
    };
    return d;
  }
  /* deux triangles emboîtés. o : n (5 lettres), p (3 points), k ; lab [[segment, texte]] ; cot [[segment, texte, écart]] ; ang ; k2 + n2 (3e parallèle) ; fond(d), dessus(d, P) */
  function fig(o) {
    var n = o.n, A = o.p[0], B = o.p[1], C = o.p[2], P = {}, d = dessin();
    P[n[0]] = A; P[n[1]] = B; P[n[2]] = C; P[n[3]] = sur(A, B, o.k); P[n[4]] = sur(A, C, o.k);
    if (o.k2) { P[o.n2[0]] = sur(A, B, o.k2); P[o.n2[1]] = sur(A, C, o.k2); }
    if (o.fond) o.fond(d, P);
    if (!o.nu) { d.Z([A, B, C], JAUNE); d.Z([A, P[n[3]], P[n[4]]], CIEL); }
    d.S(A, B, INK, 3); d.S(A, C, INK, 3); d.S(B, C, VERT, 4); d.S(P[n[3]], P[n[4]], VERT, 4);
    if (o.k2) d.S(P[o.n2[0]], P[o.n2[1]], VERT, 4);
    (o.ang || []).forEach(function (z) { d.D(P[z[0]], P[z[1]], P[z[2]]); });
    if (o.dessus) o.dessus(d, P);
    var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], ga = n[1] + n[3] + (o.k2 ? o.n2[0] : ""), dr = n[2] + n[4] + (o.k2 ? o.n2[1] : "");
    function tiers(s) { var a = s[0], b = s[1]; return ga.indexOf(a) >= 0 && dr.indexOf(b) >= 0 ? A : ga.indexOf(a) >= 0 || ga.indexOf(b) >= 0 ? C : B; }
    (o.cot || []).forEach(function (z) { d.cote(P[z[0][0]], P[z[0][1]], tiers(z[0]), z[1], z[2] || 40); });
    (o.lab || []).forEach(function (z) { d.lab(P[z[0][0]], P[z[0][1]], tiers(z[0]), z[1]); });
    [n[0], n[1], n[2]].forEach(function (l) { var x = P[l][0] - G[0], y = P[l][1] - G[1], z = Math.sqrt(x * x + y * y); d.N(P[l][0] + x / z * 16, P[l][1] + y / z * 16, l); });
    var u = hors(A, B, C), v = hors(A, C, B);
    [[n[3], u], [n[4], v]].concat(o.k2 ? [[o.n2[0], u], [o.n2[1], v]] : []).forEach(function (z) { d.N(P[z[0]][0] + z[1][0] * 16, P[z[0]][1] + z[1][1] * 16, z[0]); });
    return d.fin(o.alt || "Deux triangles emboîtés : " + n[0] + n[3] + n[4] + " dans " + n[0] + n[1] + n[2] + ". " + al(n));
  }

  /* ---------- nombres : k = a/b (jamais 1/2), côtés du grand triangle = b × multiplicateurs ---------- */
  var KS = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10]];
  function cotes(o) {
    o = o || {}; var k, m, g, i, s;
    for (i = 0; i < 4000; i++) {
      k = U.pick(o.ks || KS); m = [0, 0, 0].map(function () { return o.dec ? U.pick(o.dec) : U.rnd(1, 9); });
      g = m.map(function (z) { return r(z * k[1]); }); s = g.slice().sort(function (a, b) { return a - b; });
      if (s[2] > (o.max || 30) || s[0] < (o.min || 6) || s[2] > .88 * (s[0] + s[1]) || s[0] < .45 * s[2] || o.lis && Math.min(m[0], m[1]) * k[0] < .29 * s[2] || m[0] === m[1] || m[1] === m[2] || m[0] === m[2]) continue;
      return { a: k[0], b: k[1], k: k[0] / k[1], AB: g[0], AC: g[1], BC: g[2], AM: r(m[0] * k[0]), AN: r(m[1] * k[0]), MN: r(m[2] * k[0]), p: place(g[0], g[1], g[2], U.pick(ROT)) };
    }
    throw new Error("tirage impossible");
  }
  var cm = function (x) { return t(x) + " cm"; };

  var exos = [

    /* =================== CEINTURE BLANCHE =================== */
    { id: "B1", c: 0, titre: "Où est le petit triangle ?",
      gen: function () {
        var n = noms(), z = cotes(), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4];
        return {
          enonce: p(pa(n)), fig: fig({ n: n, p: z.p, k: z.k }),
          champs: [
            ch(ab(0) + "Le sommet commun aux deux triangles :", A, [[M, M + " n'est un sommet que du petit triangle."], [B, B + " n'est un sommet que du grand triangle."]]),
            ch(ab(1) + "Le petit triangle :", A + M + N, [[A + B + C, "C'est le grand triangle."], [M + B + C, "Ses côtés doivent partir du sommet commun."]]),
            ch(ab(2) + "Dans l'égalité, " + A + N + " va avec :", A + C, [[N + C, N + C + " est un petit bout, pas un côté du grand triangle."], [A + B, "Reste sur la même droite que [" + A + N + "]."]])],
          indice: "Suis avec ton doigt les deux côtés qui se croisent. Où se rejoignent-ils ?",
          correction: p(ab(0) + "Le sommet commun est <b>" + A + "</b>.<br>" + ab(1) + "Le petit triangle est <b>" + A + M + N + "</b>, le grand est " + A + B + C + ".<br>" + ab(2) + A + N + " va avec <b>" + A + C + "</b> : ce sont deux côtés sur la même droite.") + p("L'égalité : " + trois(n))
        };
      } },

    { id: "B2", c: 0, titre: "La phrase du début",
      gen: function () {
        var n = noms(), z = cotes(), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4];
        function s(a) { return a[0] + ", " + a[1] + ", " + a[2] + " et " + a[3] + ", " + a[4] + ", " + a[5]; }
        return {
          enonce: p(pa(n)) + p("Avant d'écrire l'égalité, on commence par une phrase sur les points."), fig: fig({ n: n, p: z.p, k: z.k }),
          champs: [
            ch(ab(0) + "Les points … sont alignés dans le même ordre.", s([A, M, B, A, N, C]), [
              [s([A, B, M, A, C, N]), "Pars de " + A + " et avance. Quel point rencontres-tu en premier ?"],
              [s([A, M, C, A, N, B]), A + ", " + M + " et " + C + " ne sont pas sur une même droite."],
              [s([A, M, N, A, B, C]), "Ce sont les deux triangles, pas des points alignés."]]),
            ch(ab(1) + "La bonne égalité :", trois(n), [
              [eg([[A + M, M + B], [A + N, N + C], [M + N, B + C]]), "En bas, il faut les côtés du grand triangle."],
              [eg([[A + M, A + B], [A + C, A + N], [M + N, B + C]]), "Le deuxième quotient est à l'envers."]])],
          indice: "Pars du sommet commun. Nomme les points dans l'ordre où tu les rencontres.",
          correction: p(ab(0) + al(n).replace(/points (.*) sont/, "points <b>$1</b> sont")) + p(ab(1) + trois(n)) + note("La phrase donne déjà l'ordre des lettres : " + A + M + " sur " + A + B + ", puis " + A + N + " sur " + A + C + ".")
        };
      } },

    { id: "B3", c: 0, titre: "A-t-on tout ?",
      gen: function () {
        var L = U.melange(NOMS).slice(0, 3), a = U.rnd(2, 5), O = ["Oui", "Non, il manque les parallèles", "Non, il manque les points alignés"];
        var S = U.melange([
          { k: 0, n: L[0], s: function (n) { return al(n) + " " + U.pick([pa(n), "(" + n[3] + n[4] + ") et (" + n[1] + n[2] + ") sont perpendiculaires à (" + n[0] + n[1] + ")."]); }, e: "On a les points alignés et les parallèles." },
          { k: 1, n: L[1], s: function (n) { return al(n) + " " + n[0] + n[3] + " = " + fr(a) + " cm et " + n[0] + n[1] + " = " + fr(3 * a) + " cm."; }, e: "Rien ne dit que les deux droites sont parallèles." },
          { k: 2, n: L[2], s: function (n) { return pa(n) + " " + n[0] + n[3] + " = " + fr(a + 1) + " cm et " + n[0] + n[1] + " = " + fr(4 * a) + " cm."; }, e: "Rien ne dit où sont les points." }]);
        var M = ["Il y a tout : les points alignés et les parallèles.", "Cherche les parallèles dans la phrase.", "Cherche les points alignés dans la phrase."];
        var txt = S.map(function (z) { return z.s(z.n); });
        return {
          enonce: p("Avec ces informations, peut-on utiliser le " + THA + " ?"),
          champs: S.map(function (z, i) { return { k: "choix", q: ab(i) + txt[i], o: O.map(function (o, j) { return { t: o, ok: j === z.k, m: M[z.k] }; }) }; }),
          indice: "Il faut deux choses : des points alignés dans le même ordre <b>et</b> deux droites parallèles.",
          correction: p(S.map(function (z, i) { return ab(i) + "<b>" + O[z.k] + ".</b> " + z.e; }).join("<br>")) + (S.some(function (z, i) { return z.k === 0 && txt[i].indexOf("perpendiculaires") > 0; }) ? note("Deux droites perpendiculaires à une même droite sont parallèles.") : "")
        };
      } },

    { id: "B4", c: 0, titre: "Parallèles bien cachées",
      gen: function () {
        var oui = [["(<i>d</i>) et (<i>e</i>) sont toutes les deux perpendiculaires à (AB).", "Deux droites perpendiculaires à une même droite sont parallèles."],
          ["(<i>d</i>) et (<i>e</i>) sont toutes les deux parallèles à (AB).", "Deux droites parallèles à une même droite sont parallèles."],
          ["(<i>d</i>) et (<i>e</i>) portent deux côtés opposés d'un rectangle.", "Les côtés opposés d'un rectangle sont parallèles."],
          ["(<i>d</i>) et (<i>e</i>) sont deux poteaux verticaux.", "Deux droites verticales sont parallèles."]];
        var non = [["(<i>d</i>) et (<i>e</i>) ne se coupent pas sur ma feuille.", "Elles se coupent peut-être plus loin, en dehors de la feuille."],
          ["(<i>d</i>) est perpendiculaire à (AB) et (<i>e</i>) est perpendiculaire à (AC). ABC est un triangle.", "Il faut être perpendiculaire à la <b>même</b> droite."],
          ["(<i>d</i>) et (<i>e</i>) portent deux côtés d'un triangle.", "Deux côtés d'un triangle se coupent en un sommet."],
          ["(<i>d</i>) est verticale et (<i>e</i>) est horizontale.", "Elles sont perpendiculaires."]];
        var S = U.melange(U.melange(oui).slice(0, 2).map(function (z) { return [z[0], z[1], true]; }).concat(U.melange(non).slice(0, 2).map(function (z) { return [z[0], z[1], false]; })));
        return {
          enonce: p("Pour utiliser Thalès, il faut des parallèles. L'énoncé ne le dit pas toujours !") + p("Peut-on affirmer que (<i>d</i>) et (<i>e</i>) sont parallèles ?"),
          champs: S.map(function (z, i) { return ouinon(ab(i) + z[0], z[2], "Oui", "Non", z[1]); }),
          indice: "Fais un petit dessin à main levée pour chaque phrase.",
          correction: p(S.map(function (z, i) { return ab(i) + "<b>" + (z[2] ? "Oui" : "Non") + ".</b> " + z[1]; }).join("<br>"))
        };
      } },

    { id: "B5", c: 0, titre: "Trois fois le même quotient",
      gen: function () {
        var n = noms(), z = cotes({ ks: [[2, 5], [3, 5], [4, 5], [3, 10], [7, 10]] }), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4], k = z.k;
        var g = [[A + M, A + B, z.AM, z.AB], [A + N, A + C, z.AN, z.AC], [M + N, B + C, z.MN, z.BC]];
        return {
          enonce: p(pa(n) + " On sait que " + q(A + M, A + B) + " = " + fr(k) + ".") + p(g.map(function (y) { return y[1] + " = " + fr(y[3]) + " cm"; }).join(" ; ")), fig: fig({ n: n, p: z.p, k: k }),
          champs: g.map(function (y, i) { return nb(ab(i) + y[0] + " =", y[2], "cm", [[y[3] / k, "Ce côté est dans le petit triangle. Il doit être plus court que " + t(y[3]) + " cm."], [y[3] - k, PLUS]]); }),
          indice: "Si " + q(A + M, A + B) + " = " + fr(k) + ", alors " + A + M + " = " + fr(k) + " × " + A + B + ". Et les deux autres quotients ?",
          correction: p("D'après le " + THA + ", les trois quotients sont égaux : " + trois(n) + " = " + fr(k)) + p(g.map(function (y, i) { return ab(i) + y[0] + " = " + fr(k) + " × " + fr(y[3]) + " = <b>" + fr(y[2]) + " cm</b>"; }).join("<br>"))
        };
      } },

    { id: "B6", c: 0, titre: "Le nombre qui manque",
      gen: function () {
        function un(pos) {
          var k = U.pick(KS), u = U.rnd(2, 9), v; do { v = U.rnd(2, 9); } while (v === u);
          var c = [k[0] * u, k[1] * u, k[0] * v, k[1] * v], a = c[pos], s = c.slice(); s[pos] = "?";
          var x = [[1, 2, 3], [0, 3, 2], [0, 3, 1], [1, 2, 0]][pos];
          return { h: q(pos === 0 ? "?" : fr(c[0]), pos === 1 ? "?" : fr(c[1])) + " = " + q(pos === 2 ? "?" : fr(c[2]), pos === 3 ? "?" : fr(c[3])), a: a, x: x.map(function (i) { return c[i]; }) };
        }
        var L = U.melange([un(0), un(3), un(U.pick([1, 2]))]);
        return {
          enonce: p("Trouve le nombre qui manque dans chaque égalité."),
          champs: L.map(function (z, i) { return nb(ab(i) + z.h + " &nbsp; ? =", z.a, "", [[z.x[2] * z.x[0] / z.x[1], "Tu n'as pas multiplié les deux nombres en diagonale."], [z.x[2] * z.x[1] / z.x[0], "Tu n'as pas multiplié les deux nombres en diagonale."]]); }),
          indice: "Multiplie les deux nombres en diagonale, puis divise par le troisième.",
          correction: p(L.map(function (z, i) { return ab(i) + donc("?", z.x[0], z.x[1], z.x[2]); }).join("</p><p>"))
        };
      } },

    { id: "B7", c: 0, titre: "Possible ou impossible ?",
      gen: function () {
        var n = noms(), z = cotes({ ks: [[1, 3], [1, 4], [2, 5], [2, 3]] }), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4];
        var u = U.pick([true, false]), v = !u, w = U.pick([true, false]), m = z.b / z.a;
        var x1 = u ? z.BC : z.MN - U.rnd(1, Math.max(1, Math.min(3, z.MN - 1))), x2 = v ? z.AN : z.AC + U.rnd(1, 4), x3 = w ? z.AC : z.AN + z.AB - z.AM;
        if (!w && x3 === z.AC) x3 += 2;
        var a1 = "[" + B + C + "] est dans le grand triangle : il doit être plus long que [" + M + N + "].", a2 = "[" + A + N + "] est dans le petit triangle : il doit être plus court que [" + A + C + "].",
          a3 = "De " + t(z.AM) + " à " + t(z.AB) + ", on multiplie par " + t(m) + ". De " + t(z.AN) + " à " + t(x3) + (w ? " aussi." : ", non : on a ajouté " + t(z.AB - z.AM) + ".");
        return {
          enonce: p(pa(n) + " " + A + M + " = " + fr(z.AM) + " cm et " + A + B + " = " + fr(z.AB) + " cm.") + p("Ces longueurs sont-elles possibles ? Réfléchis avant de calculer."), fig: fig({ n: n, p: z.p, k: z.k }),
          champs: [
            ouinon(ab(0) + M + N + " = " + fr(z.MN) + " cm et " + B + C + " = " + fr(x1) + " cm", u, "Possible", "Impossible", a1),
            ouinon(ab(1) + A + C + " = " + fr(z.AC) + " cm et " + A + N + " = " + fr(x2) + " cm", v, "Possible", "Impossible", a2),
            ouinon(ab(2) + A + N + " = " + fr(z.AN) + " cm et " + A + C + " = " + fr(x3) + " cm", w, "Possible", "Impossible", "Du petit au grand triangle, on multiplie toujours par le même nombre. Vérifie avec " + A + M + " et " + A + B + ".")],
          indice: "Compare d'abord : le petit côté est-il plus court ? Ensuite, compare avec " + A + M + " et " + A + B + ".",
          correction: p(ab(0) + "<b>" + (u ? "Possible" : "Impossible") + ".</b> " + (u ? fr(z.MN) + " × " + fr(m) + " = " + fr(z.BC) + "." : a1)) + p(ab(1) + "<b>" + (v ? "Possible" : "Impossible") + ".</b> " + (v ? fr(z.AN) + " × " + fr(m) + " = " + fr(z.AC) + "." : a2)) + p(ab(2) + "<b>" + (w ? "Possible" : "Impossible") + ".</b> " + a3)
        };
      } },

    { id: "B8", c: 0, cahier: true, titre: "Je trace, je calcule, je mesure",
      gen: function () {
        var z = U.pick([[10, 8, 7.5, 4], [10, 9, 7, 4], [10, 8, 7, 6], [10, 9, 6, 7], [10, 7, 8, 3]]), k = z[3] / 10, AN = r(z[1] * k), MN = r(z[2] * k), n = "ABCMN";
        return {
          enonce: "<ol><li>Trace un triangle ABC avec AB = 10 cm, AC = " + fr(z[1]) + " cm et BC = " + fr(z[2]) + " cm.</li><li>Place M : les points A, M, B sont alignés dans cet ordre et AM = " + fr(z[3]) + " cm.</li><li>Trace la parallèle à (BC) qui passe par M. Elle coupe [AC] en N.</li><li>Calcule AN et MN. Mesure-les ensuite sur ta figure.</li></ol>",
          champs: [nb("AN =", AN, "cm", [[z[1] - 10 + z[3], PLUS], [z[1] / k, INV]]), nb("MN =", MN, "cm", [[z[2] - 10 + z[3], PLUS], [z[2] / k, INV]])],
          indice: "Pour la parallèle, fais glisser l'équerre le long de la règle.",
          correction: '<div class="exo-fig">' + fig({ n: n, p: place(10, z[1], z[2], 125), k: k, lab: [["AM", cm(z[3])]], cot: [["AC", cm(z[1]), 42], ["BC", cm(z[2]), 30]] }) + "</div>" + th(n) +
            p(eg([[fr(z[3]), fr(10)], ["AN", fr(z[1])]]) + ", donc " + donc("AN", z[3], z[1], 10, "cm")) + p(eg([[fr(z[3]), fr(10)], ["MN", fr(z[2])]]) + ", donc " + donc("MN", z[3], z[2], 10, "cm")) + note("Sur ta figure, un écart de 1 ou 2 mm est normal. Note ici les valeurs calculées.")
        };
      } },

    /* =================== CEINTURE JAUNE =================== */
    { id: "J1", c: 1, titre: "Un petit, un grand",
      gen: function () {
        var n = noms(), z = cotes({ lis: 1 }), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4];
        return {
          enonce: p(pa(n)), fig: fig({ n: n, p: z.p, k: z.k, lab: [[A + M, cm(z.AM)], [A + N, cm(z.AN)], [B + C, cm(z.BC)]], cot: [[A + B, cm(z.AB), 48]] }),
          champs: [nb(ab(0) + M + N + " =", z.MN, "cm", [[z.BC / z.k, INV], [z.BC - z.AB + z.AM, PLUS]]), nb(ab(1) + A + C + " =", z.AC, "cm", [[z.AN * z.k, INV], [z.AN + z.AB - z.AM, PLUS]])],
          indice: "Écris l'égalité avec les lettres. Le quotient " + q(fr(z.AM), fr(z.AB)) + " sert deux fois.",
          correction: th(n) + p(ab(0) + eg([[fr(z.AM), fr(z.AB)], [M + N, fr(z.BC)]]) + ", donc " + donc(M + N, z.AM, z.BC, z.AB, "cm")) + p(ab(1) + eg([[fr(z.AM), fr(z.AB)], [fr(z.AN), A + C]]) + ", donc " + donc(A + C, z.AB, z.AN, z.AM, "cm"))
        };
      } },

    { id: "J2", c: 1, titre: "Avec des virgules",
      gen: function () {
        var n = noms(), z = cotes({ lis: 1, dec: [.8, 1.2, 1.4, 1.5, 1.6, 1.8, 2.1, 2.3, 2.6], min: 2.5, max: 16, ks: [[2, 5], [3, 5], [3, 4], [2, 3], [3, 10], [7, 10]] }), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4];
        return {
          enonce: p(pa(n)), fig: fig({ n: n, p: z.p, k: z.k, lab: [[A + N, cm(z.AN)], [M + N, cm(z.MN)]], cot: [[A + C, cm(z.AC), 50], [A + B, cm(z.AB), 50]] }),
          champs: [nb(ab(0) + B + C + " =", z.BC, "cm", [[z.MN * z.k, INV], [z.MN + z.AC - z.AN, PLUS]]), nb(ab(1) + A + M + " =", z.AM, "cm", [[z.AB / z.k, INV], [z.AB - z.AC + z.AN, PLUS]])],
          indice: "Quel côté connais-tu dans les deux triangles ? C'est ton quotient de départ.",
          correction: th(n) + p(ab(0) + eg([[fr(z.AN), fr(z.AC)], [fr(z.MN), B + C]]) + ", donc " + donc(B + C, z.AC, z.MN, z.AN, "cm")) + p(ab(1) + eg([[A + M, fr(z.AB)], [fr(z.AN), fr(z.AC)]]) + ", donc " + donc(A + M, z.AB, z.AN, z.AC, "cm"))
        };
      } },

    { id: "J3", c: 1, titre: "Au dixième près",
      gen: function () {
        var n = noms(), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4], a, b, c, d, g, h;
        do { b = U.pick([7, 9, 11, 13]); a = U.rnd(3, b - 2); c = U.rnd(7, 14); d = U.rnd(3, 9); g = a * c / b; h = d * b / a; }
        while (Math.min(a, d) < .29 * Math.max(b, h, c) || Math.abs(b - 2 * a) < 1.5 || a % 3 === 0 && b === 9 || Math.abs(g * 10 - Math.round(g * 10)) < .06 || Math.abs(h * 10 - Math.round(h * 10)) < .06 || Math.abs(h * 10 % 1 - .5) < .02 || Math.abs(g * 10 % 1 - .5) < .02 || h > .85 * (b + c) || c > .85 * (b + h) || b > .85 * (c + h) || h < 6);
        function f(pre, v, pg) { return nb(pre, r(v, 1), "cm", pg, { arr: 1, exact: v }); }
        return {
          enonce: p(pa(n) + " Donne les résultats arrondis au dixième."), fig: fig({ n: n, p: place(b, h, c, U.pick(ROT)), k: a / b, lab: [[A + M, cm(a)], [A + N, cm(d)], [B + C, cm(c)]], cot: [[A + B, cm(b), 48]] }),
          champs: [f(ab(0) + M + N + " ≈", g, [[c * b / a, INV], [c - b + a, PLUS]]), f(ab(1) + A + C + " ≈", h, [[d * a / b, INV], [d + b - a, PLUS]])],
          indice: "Fais le calcul en une seule fois à la calculatrice. Arrondis seulement à la fin.",
          correction: th(n) + p(ab(0) + M + N + " = " + q(fr(a) + " × " + fr(c), fr(b)) + " ≈ <b>" + fr(g, 1) + " cm</b> (la calculatrice affiche " + fr(Math.floor(g * 1000) / 1000) + "…)") + p(ab(1) + A + C + " = " + q(fr(b) + " × " + fr(d), fr(a)) + " ≈ <b>" + fr(h, 1) + " cm</b> (la calculatrice affiche " + fr(Math.floor(h * 1000) / 1000) + "…)")
        };
      } },

    { id: "J4", c: 1, titre: "Des mètres et des centimètres",
      gen: function () {
        var n = noms(), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4], k = U.pick([[60, 1.5], [80, 2], [50, 2], [60, 2], [90, 1.2], [90, 3], [80, 3.2]]), m, G = k[1] * 100, BC;
        do { m = 5 * U.rnd(7, 18); BC = m * G / k[0]; } while (BC !== Math.round(BC) || m === k[0] || BC > 1.6 * G || BC < .5 * G);
        return {
          enonce: p(pa(n)) + p(A + M + " = " + fr(k[0]) + " cm ; " + A + B + " = " + fr(k[1]) + " m ; " + M + N + " = " + fr(m) + " cm"), fig: fig({ n: n, p: place(G, G * 1.1, BC, U.pick(ROT)), k: k[0] / G }),
          champs: [nb(ab(0) + A + B + " =", G, "cm", [[k[1] * 10, "1 m = 100 cm."], [k[1] * 1000, "1 m = 100 cm."]]), nb(ab(1) + B + C + " =", BC, "cm", [[m * k[1] / k[0], "Tu as mélangé des m et des cm.", .01], [m * k[0] / G, INV]]), nb(ab(2) + B + C + " =", BC / 100, "m", [[BC / 10, "1 m = 100 cm."]])],
          indice: "Dans un même quotient, les deux longueurs ont la même unité.",
          correction: p(ab(0) + fr(k[1]) + " m = <b>" + fr(G) + " cm</b>") + th(n) + p(ab(1) + eg([[fr(k[0]), fr(G)], [fr(m), B + C]]) + ", donc " + donc(B + C, G, m, k[0], "cm")) + p(ab(2) + "C'est <b>" + fr(BC / 100) + " m</b>.")
        };
      } },

    { id: "J5", c: 1, titre: "La longueur en trop",
      gen: function () {
        var n = noms(), z = cotes(), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4], u = U.pick([0, 1]);
        /* u = 0 : on cherche MN, AN ne sert pas ; u = 1 : on cherche AC, BC ne sert pas */
        var but = u ? A + C : M + N, trop = u ? B + C : A + N, an = u ? z.AC : z.MN, D = [[A + M, z.AM], [A + B, z.AB], u ? [A + N, z.AN] : [A + N, z.AN], [B + C, z.BC]];
        return {
          enonce: p(pa(n) + " On cherche <b>" + but + "</b>.") + p(D.map(function (y) { return y[0] + " = " + fr(y[1]) + " cm"; }).join(" ; ")), fig: fig({ n: n, p: z.p, k: z.k }),
          champs: [ch(ab(0) + "Quelle longueur ne sert pas ?", trop, D.filter(function (y) { return y[0] !== trop; }).map(function (y) { return [y[0], "Si, elle sert. Écris l'égalité et barre le quotient inutile."]; })),
            u ? nb(ab(1) + but + " =", an, "cm", [[z.AN * z.k, INV], [z.BC * z.AB / z.AM, "Tu as utilisé " + B + C + ". Ce n'est pas le bon quotient."], [z.AN + z.AB - z.AM, PLUS]]) : nb(ab(1) + but + " =", an, "cm", [[z.BC / z.k, INV], [z.AN * z.k, "Tu as utilisé " + A + N + ". Ce n'est pas le bon quotient."], [z.BC - z.AB + z.AM, PLUS]])],
          indice: "Remplace dans les trois quotients. Un seul reste avec une lettre inutile.",
          correction: th(n) + p(eg([[fr(z.AM), fr(z.AB)], [fr(z.AN), u ? A + C : A + C], [M + N, fr(z.BC)]])) + p(ab(0) + "On garde le quotient connu et celui de " + but + ". <b>" + trop + "</b> ne sert pas.") + p(ab(1) + (u ? donc(but, z.AB, z.AN, z.AM, "cm") : donc(but, z.AM, z.BC, z.AB, "cm")))
        };
      } },

    { id: "J6", c: 1, titre: "Trois copies",
      gen: function () {
        var n = noms(), z = cotes({ lis: 1 }), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4], T = U.melange(["Léo", "Mia", "Tom"]);
        var E = U.melange([[eg([[A + M, A + B], [M + N, B + C]]), 1], [eg([[A + B, A + M], [B + C, M + N]]), 1], [eg([[A + M, A + B], [B + C, M + N]]), 0]]), f = E.map(function (y) { return y[1]; }).indexOf(0);
        return {
          enonce: p(pa(n) + " Trois élèves cherchent " + B + C + ". Ils écrivent :") + "<ul>" + E.map(function (y, i) { return "<li>" + T[i] + " : " + y[0] + "</li>"; }).join("") + "</ul>",
          fig: fig({ n: n, p: z.p, k: z.k, lab: [[A + M, cm(z.AM)], [M + N, cm(z.MN)]], cot: [[A + B, cm(z.AB), 48]] }),
          champs: [ch(ab(0) + "Une seule égalité est fausse. C'est celle de :", T[f], T.filter(function (y, i) { return i !== f; }).map(function (y) { return [y, "Elle est juste. Petit sur grand partout, ou grand sur petit partout : les deux marchent."]; })),
            nb(ab(1) + B + C + " =", z.BC, "cm", [[z.MN * z.k, "C'est ce qu'on trouve avec l'égalité fausse. [" + B + C + "] doit être plus long que [" + M + N + "]."], [z.MN + z.AB - z.AM, PLUS]])],
          indice: "Dans chaque égalité, regarde ce qui est en haut : que des petits côtés ? que des grands ?",
          correction: p(ab(0) + "L'égalité de <b>" + T[f] + "</b> est fausse : à gauche le petit côté est en haut, à droite il est en bas.") + p("Les deux autres sont justes : petit sur grand partout, ou grand sur petit partout.") + th(n) + p(ab(1) + donc(B + C, z.AB, z.MN, z.AM, "cm"))
        };
      } },

    { id: "J7", c: 1, titre: "Quel calcul taper ?",
      gen: function () {
        var z; do { z = cotes({ lis: 1 }); } while (z.MN === z.AB || z.AM === z.AC);
        var n = noms(), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4];
        function c(a, b, d) { return q(fr(a) + " × " + fr(b), fr(d)); }
        return {
          enonce: p(pa(n) + " Choisis le bon calcul. Ne le fais pas !"), fig: fig({ n: n, p: z.p, k: z.k, lab: [[A + M, cm(z.AM)], [M + N, cm(z.MN)]], cot: [[A + B, cm(z.AB), 48], [A + C, cm(z.AC), 48]] }),
          champs: [
            ch(ab(0) + "Pour " + A + N + " :", c(z.AM, z.AC, z.AB), [[c(z.AB, z.AC, z.AM), INV], [c(z.AM, z.AB, z.AC), "Les deux nombres multipliés doivent être en diagonale dans l'égalité."]]),
            ch(ab(1) + "Pour " + B + C + " :", c(z.AB, z.MN, z.AM), [[c(z.AM, z.MN, z.AB), "[" + B + C + "] est un grand côté : le résultat doit dépasser " + t(z.MN) + " cm."], [c(z.AM, z.AB, z.MN), "Les deux nombres multipliés doivent être en diagonale dans l'égalité."]])],
          indice: "Écris l'égalité, remplace, puis repère les deux nombres en diagonale.",
          correction: th(n) + p(ab(0) + eg([[fr(z.AM), fr(z.AB)], [A + N, fr(z.AC)]]) + ", donc " + A + N + " = <b>" + c(z.AM, z.AC, z.AB) + "</b>") + p(ab(1) + eg([[fr(z.AM), fr(z.AB)], [fr(z.MN), B + C]]) + ", donc " + B + C + " = <b>" + c(z.AB, z.MN, z.AM) + "</b>") + note("Résultats : " + A + N + " = " + fr(z.AN) + " cm et " + B + C + " = " + fr(z.BC) + " cm.")
        };
      } },

    { id: "J8", c: 1, cahier: true, titre: "La rédaction complète",
      gen: function () {
        var n = noms(), z = cotes({ lis: 1 }), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4];
        return {
          enonce: p(pa(n) + " Calcule <b>" + A + N + "</b> puis <b>" + B + C + "</b>.") + p("Rédige comme en classe : les points, les parallèles, l'égalité, les longueurs, le calcul."), fig: fig({ n: n, p: z.p, k: z.k, lab: [[A + M, cm(z.AM)], [M + N, cm(z.MN)]], cot: [[A + B, cm(z.AB), 48], [A + C, cm(z.AC), 48]] }),
          champs: [nb(A + N + " =", z.AN, "cm", [[z.AC / z.k, INV], [z.AC - z.AB + z.AM, PLUS]]), nb(B + C + " =", z.BC, "cm", [[z.MN * z.k, INV], [z.MN + z.AB - z.AM, PLUS]])],
          indice: "Première phrase : « Les points … et … sont alignés dans le même ordre. »",
          correction: th(n) + p(eg([[fr(z.AM), fr(z.AB)], [A + N, fr(z.AC)], [fr(z.MN), B + C]])) + p(donc(A + N, z.AM, z.AC, z.AB, "cm")) + p(donc(B + C, z.AB, z.MN, z.AM, "cm")) + note("Je vérifie : " + t(z.AN) + " &lt; " + t(z.AC) + " et " + t(z.BC) + " &gt; " + t(z.MN) + ".")
        };
      } },

    /* =================== CEINTURE VERTE =================== */
    { id: "V1", c: 2, titre: "D'un petit bout à l'autre",
      gen: function () {
        var n = noms(), z = cotes({ min: 8, lis: 1 }), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4], NC = r(z.AC - z.AN), MB = r(z.AB - z.AM);
        return {
          enonce: p(pa(n) + " On cherche " + M + B + "."), fig: fig({ n: n, p: z.p, k: z.k, lab: [[A + M, cm(z.AM)], [A + N, cm(z.AN)], [N + C, cm(NC)], [M + B, "?"]] }),
          champs: [nb(ab(0) + A + C + " =", z.AC, "cm"), nb(ab(1) + A + B + " =", z.AB, "cm", [[z.AM * NC / z.AN, "Tu as trouvé " + M + B + " directement. Ici, on demande " + A + B + "."], [z.AM * z.k, INV]]), nb(ab(2) + M + B + " =", MB, "cm", [[z.AB, "C'est " + A + B + ". Il reste à enlever " + A + M + "."]])],
          indice: "Recolle d'abord les deux morceaux de [" + A + C + "].",
          correction: p(ab(0) + A + C + " = " + fr(z.AN) + " + " + fr(NC) + " = <b>" + fr(z.AC) + " cm</b>") + th(n) + p(ab(1) + eg([[fr(z.AM), A + B], [fr(z.AN), fr(z.AC)]]) + ", donc " + donc(A + B, z.AM, z.AC, z.AN, "cm")) + p(ab(2) + M + B + " = " + fr(z.AB) + " − " + fr(z.AM) + " = <b>" + fr(MB) + " cm</b>")
        };
      } },

    { id: "V2", c: 2, titre: "Caché dans le périmètre",
      gen: function () {
        var n = noms(), z = cotes({ lis: 1 }), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4], P = r(z.AB + z.AC + z.BC), Q = r(z.AM + z.AN + z.MN);
        return {
          enonce: p(pa(n) + " Le " + PERI + " du triangle " + A + B + C + " est <b>" + fr(P) + " cm</b>."), fig: fig({ n: n, p: z.p, k: z.k, lab: [[A + M, cm(z.AM)], [M + N, "?"]], cot: [[A + B, cm(z.AB), 48], [A + C, cm(z.AC), 48]] }),
          champs: [nb(ab(0) + B + C + " =", z.BC, "cm"), nb(ab(1) + M + N + " =", z.MN, "cm", [[z.BC / z.k, INV], [z.BC - z.AB + z.AM, PLUS]]), nb(ab(2) + "Périmètre de " + A + M + N + " =", Q, "cm", [[P - z.AB + z.AM, PLUS]])],
          indice: "Le périmètre, c'est la somme des trois côtés. Deux sont connus.",
          correction: p(ab(0) + B + C + " = " + fr(P) + " − " + fr(z.AB) + " − " + fr(z.AC) + " = <b>" + fr(z.BC) + " cm</b>") + th(n) + p(ab(1) + donc(M + N, z.AM, z.BC, z.AB, "cm")) + p(ab(2) + donc(A + N, z.AM, z.AC, z.AB, "cm") + "<br>Périmètre : " + fr(z.AM) + " + " + fr(z.AN) + " + " + fr(z.MN) + " = <b>" + fr(Q) + " cm</b>") + note("Plus rapide : le périmètre suit le même quotient que les côtés. " + q(fr(z.AM) + " × " + fr(P), fr(z.AB)) + " = " + fr(Q) + ".")
        };
      } },

    { id: "V3", c: 2, titre: "Trois parallèles",
      gen: function () {
        var K = U.pick([[2, 3, 5], [1, 3, 4], [3, 4, 5], [1, 3, 5], [2, 5, 7], [3, 5, 7]]), u = U.rnd(2, 3), v = U.rnd(2, 4); if (v === u) v = 4;
        var AM = K[0] * u, AP = K[1] * u, AB = K[2] * u, MN = K[0] * v, PQ = K[1] * v, BC = K[2] * v;
        return {
          enonce: p("(MN), (PQ) et (BC) sont parallèles.") + p("AM = " + fr(AM) + " cm ; MP = " + fr(AP - AM) + " cm ; PB = " + fr(AB - AP) + " cm ; MN = " + fr(MN) + " cm"),
          fig: fig({ n: "ABCMN", n2: "PQ", p: place(1, 1.08, Math.min(1.3, BC / AB), 125), k: K[0] / K[2], k2: K[1] / K[2], alt: "Triangle ABC avec deux parallèles à (BC) : (MN) et (PQ). Les points A, M, P, B et A, N, Q, C sont alignés dans le même ordre." }),
          champs: [nb(ab(0) + "PQ =", PQ, "cm", [[MN * (AP - AM) / AM, BOUT + " Il te faut AP."], [MN + AP - AM, PLUS]]), nb(ab(1) + "BC =", BC, "cm", [[PQ * (AB - AP) / AP, BOUT + " Il te faut AB."], [MN * (AB - AP) / AM, BOUT + " Il te faut AB."]])],
          indice: "Il y a trois triangles emboîtés. Pour PQ, prends AMN et APQ.",
          correction: p("Les points A, M, P, B et A, N, Q, C sont alignés dans le même ordre. Les trois droites sont parallèles.") + p(ab(0) + "AP = " + fr(AM) + " + " + fr(AP - AM) + " = " + fr(AP) + " cm. D'après le " + THA + " : " + eg([["AM", "AP"], ["MN", "PQ"]]) + "<br>" + donc("PQ", AP, MN, AM, "cm")) + p(ab(1) + "AB = " + fr(AP) + " + " + fr(AB - AP) + " = " + fr(AB) + " cm. De même : " + eg([["AM", "AB"], ["MN", "BC"]]) + "<br>" + donc("BC", AB, MN, AM, "cm")) + note("On pouvait aussi partir de APQ pour trouver BC.")
        };
      } },

    { id: "V4", c: 2, titre: "Le parallélogramme caché",
      gen: function () {
        var z = cotes({ ks: [[1, 3], [2, 3], [2, 5], [3, 5], [1, 4], [3, 4]] }), P0 = place(z.AB, z.AC, z.BC, 115), NC = r(z.AC - z.AN), CP = r(z.BC - z.MN);
        return {
          enonce: p("(MN) et (BC) sont parallèles. (NP) et (AB) aussi.") + p("AC = " + fr(z.AC) + " cm ; AN = " + fr(z.AN) + " cm ; BC = " + fr(z.BC) + " cm"),
          fig: fig({ n: "ABCMN", p: P0, k: z.k, alt: "Triangle ABC. Les points A, M, B et A, N, C sont alignés dans le même ordre, ainsi que C, P, B. (MN) est parallèle à (BC) et (NP) est parallèle à (AB).", dessus: function (d, Q) { var P = sur(Q.B, Q.C, z.k), u = hors(Q.B, Q.C, Q.A); d.S(Q.N, P, OR, 4); d.S(Q.A, Q.B, OR, 4); d.N(P[0] + u[0] * 17, P[1] + u[1] * 17, "P"); } }),
          champs: [nb(ab(0) + "MN =", z.MN, "cm", [[z.BC / z.k, INV], [z.BC * NC / z.AC, "Tu as utilisé NC. Le sommet commun est A."]]), nb(ab(1) + "Avec le sommet C : CP =", CP, "cm", [[z.MN, "Ici, le sommet commun est C : pars de CN, pas de AN."]]), nb(ab(2) + "BP =", z.MN, "cm", [[CP, "C'est CP. On demande l'autre morceau de [BC]."]]),
            ch(ab(3) + "MNPB est", "un parallélogramme", [["un losange", "Rien ne dit que ses quatre côtés sont égaux."], ["un rectangle", "Rien ne dit qu'il a un angle droit."]])],
          indice: "Pour CP, tourne la tête : le petit triangle est CNP, le grand est CAB.",
          correction: p(ab(0) + "Sommet commun A. " + eg([["AN", "AC"], ["MN", "BC"]]) + ", donc " + donc("MN", z.AN, z.BC, z.AC, "cm")) + p(ab(1) + "Sommet commun C. Les points C, N, A et C, P, B sont alignés dans le même ordre. (NP) et (AB) sont parallèles.<br>CN = " + fr(z.AC) + " − " + fr(z.AN) + " = " + fr(NC) + " cm<br>" + eg([["CN", "CA"], ["CP", "CB"]]) + ", donc " + donc("CP", NC, z.BC, z.AC, "cm")) + p(ab(2) + "BP = " + fr(z.BC) + " − " + fr(CP) + " = <b>" + fr(z.MN) + " cm</b>. C'est égal à MN !") + p(ab(3) + "Ses côtés opposés sont parallèles : c'est <b>un parallélogramme</b>. Voilà pourquoi MN = BP.")
        };
      } },

    { id: "V5", c: 2, titre: "L'aire du petit triangle",
      gen: function () {
        var z = U.pick([[12, 9, 15, 1, 3], [12, 9, 15, 2, 3], [12, 16, 20, 2, 5], [12, 16, 20, 3, 4], [16, 12, 20, 3, 4], [8, 6, 10, 3, 4], [20, 15, 25, 2, 5], [20, 15, 25, 3, 5]]), AH = z[0], BH = z[1], AB = z[2], k = z[3] / z[4], HC;
        do { HC = z[4] * U.rnd(2, 12) - BH; } while (HC < BH * .4 || HC > BH * 1.7 || HC === BH);
        var BC = BH + HC, AM = r(AB * k), AK = r(AH * k), MN = r(BC * k), S = r(MN * AK / 2), g = 190 / Math.max(BC, AH), P0 = [[0, 0], [-BH * g, AH * g], [HC * g, AH * g]];
        return {
          enonce: p("(MN) et (BC) sont parallèles. [AH] est la hauteur du triangle ABC. Elle coupe [MN] en K.") + p("AH = " + fr(AH) + " cm"),
          fig: fig({ n: "ABCMN", p: P0, k: k, lab: [["AM", cm(AM)]], cot: [["AB", cm(AB), 54], ["BC", cm(BC), 46]], alt: "Triangle ABC et sa hauteur [AH], qui coupe [MN] en K. AH = " + AH + " cm.",
            dessus: function (d) { var H = [0, AH * g], K = [0, AK * g]; d.S([0, 0], H, OR, 2.6, 'stroke-dasharray="7 5"'); d.D(H, [0, 0], [HC * g, AH * g]); d.D(K, [0, 0], [40, AK * g]); d.N(0, H[1] + 17, "H"); d.N(-12, K[1] - 12, "K"); } }) ,
          champs: [nb(ab(0) + "MN =", MN, "cm", [[BC / k, INV]]), nb(ab(1) + "AK =", AK, "cm", [[AH / k, INV], [AM, "[AM] n'est pas la hauteur."], [AH - AK, "C'est KH. On demande AK."]]), nb(ab(2) + "Aire de AMN =", S, "cm²", [[2 * S, "N'oublie pas de diviser par 2."], [MN * AM / 2, "La hauteur du petit triangle, c'est [AK]."], [BC * AH / 2, "C'est l'aire du grand triangle."]])],
          indice: "Pour AK, utilise Thalès dans le triangle ABH : (MK) et (BH) sont parallèles.",
          correction: th("ABCMN") + p(ab(0) + donc("MN", AM, BC, AB, "cm")) + p(ab(1) + "Les points A, M, B et A, K, H sont alignés dans le même ordre. (MK) et (BH) sont parallèles. " + eg([["AM", "AB"], ["AK", "AH"]]) + "<br>" + donc("AK", AM, AH, AB, "cm")) + p(ab(2) + "[AK] est la hauteur de AMN. Aire : " + q(fr(MN) + " × " + fr(AK), fr(2)) + " = <b>" + fr(S) + " cm²</b>")
        };
      } },

    { id: "V6", c: 2, titre: "Thalès en pourcentages",
      gen: function () {
        var pc = U.pick([20, 25, 30, 40, 60, 70, 75, 80]), n = noms(), A = n[0], B = n[1], C = n[2], M = n[3], N = n[4], u = pc % 25 === 0 ? 4 : 5, BC = u * U.rnd(2, 6), AC; do { AC = u * U.rnd(2, 6); } while (AC === BC || AC > 1.7 * BC || BC > 1.7 * AC);
        var k = pc / 100, MN = r(BC * k), NC = r(AC * (1 - k)), AB = Math.max(AC, BC);
        return {
          enonce: p(pa(n) + " " + A + M + " représente <b>" + fr(pc) + " %</b> de " + A + B + ".") + p(A + C + " = " + fr(AC) + " cm ; " + B + C + " = " + fr(BC) + " cm"), fig: fig({ n: n, p: place(AB, AC, BC, U.pick(ROT)), k: k }),
          champs: [nb(ab(0) + M + N + " =", MN, "cm", [[BC / k, INV], [BC - MN, "C'est ce qui manque pour aller jusqu'à " + B + C + "."]]), nb(ab(1) + M + B + " représente", 100 - pc, "% de " + A + B, [[pc, "C'est " + A + M + ". On demande l'autre morceau."]]), nb(ab(2) + N + C + " =", NC, "cm", [[AC * k, "C'est " + A + N + ". On demande " + N + C + "."]])],
          indice: "« " + fr(pc) + " % de " + A + B + " » veut dire " + q(A + M, A + B) + " = " + fr(k) + ".",
          correction: th(n) + p("Chaque quotient vaut " + fr(k) + ".") + p(ab(0) + M + N + " = " + fr(k) + " × " + fr(BC) + " = <b>" + fr(MN) + " cm</b>") + p(ab(1) + "100 % − " + fr(pc) + " % = <b>" + fr(100 - pc) + " %</b>") + p(ab(2) + A + N + " = " + fr(k) + " × " + fr(AC) + " = " + fr(AC * k) + " cm, donc " + N + C + " = " + fr(AC) + " − " + fr(AC * k) + " = <b>" + fr(NC) + " cm</b>") + note("On ne connaît pas " + A + B + ", et on n'en a pas eu besoin !")
        };
      } },

    { id: "V7", c: 2, titre: "M se promène",
      gen: function () {
        var AC, BC; do { AC = U.rnd(6, 13); BC = U.rnd(6, 13); } while (AC === BC || AC === 10 || BC === 10 || AC + BC === 20);
        var c = AC / 10, b = BC / 10, s = r(1 + c + b), v = U.pick([2, 3, 4, 6]);
        function L(z) { return t(z) + "x"; } function H(z) { return fr(z) + X; }
        return {
          enonce: p("(MN) et (BC) sont parallèles. M peut bouger : on pose <b>AM = " + X + "</b> (en cm).") + p("AB = 10 cm ; AC = " + fr(AC) + " cm ; BC = " + fr(BC) + " cm") + p("Exprime en fonction de " + X + " :"),
          fig: fig({ n: "ABCMN", p: place(10, AC, BC, 120), k: .4, lab: [["AM", "x"]] }).replace(/>x<\/text>/, '><tspan font-style="italic">x</tspan></text>'),
          champs: [ex(ab(0) + "AN =", L(c), [[L(AC), "Il manque la division par AB, qui vaut 10."]]), ex(ab(1) + "MN =", L(b), [[L(BC), "Il manque la division par AB, qui vaut 10."]]), ex(ab(2) + "Périmètre de AMN =", L(s), [[L(r(b + c)), "Tu as oublié le côté [AM]."]]), nb(ab(3) + "Pour " + X + " = " + fr(v) + ", ce périmètre vaut", s * v, "cm")],
          indice: "Remplace dans l'égalité : " + eg([["<i>x</i>", fr(10)], ["AN", fr(AC)]]) + ". Puis multiplie en diagonale.",
          correction: th("ABCMN") + p(eg([[X, fr(10)], ["AN", fr(AC)], ["MN", fr(BC)]])) + p(ab(0) + "AN = " + q(X + " × " + fr(AC), fr(10)) + " = <b>" + H(c) + "</b>") + p(ab(1) + "MN = " + q(X + " × " + fr(BC), fr(10)) + " = <b>" + H(b) + "</b>") + p(ab(2) + X + " + " + H(c) + " + " + H(b) + " = <b>" + H(s) + "</b>") + p(ab(3) + fr(s) + " × " + fr(v) + " = <b>" + fr(s * v) + " cm</b>")
        };
      } },

    { id: "V8", c: 2, cahier: true, titre: "Le relais",
      gen: function () {
        var K = U.pick([[2, 5], [3, 5], [1, 3], [2, 3], [3, 4]]), m = U.melange([3, 4, 5, 6]), AB = K[1] * m[0], AC = K[1] * m[1], AD = K[1] * m[2], AM = K[0] * m[0], AN = K[0] * m[1], AP = K[0] * m[2], k = K[0] / K[1];
        var A = [0, 0], B = [-60, 175], C = [110, 170], D = [215, 65], M = sur(A, B, k), N = sur(A, C, k), P = sur(A, D, k), d = dessin();
        d.Z([A, B, C], JAUNE); d.Z([A, C, D], "#e1f4e8"); d.Z([A, M, N], CIEL); d.Z([A, N, P], "#d5dcf7");
        [[A, B], [A, C], [A, D]].forEach(function (z) { d.S(z[0], z[1], INK, 3); });
        [[B, C], [M, N]].forEach(function (z) { d.S(z[0], z[1], VERT, 4); }); [[C, D], [N, P]].forEach(function (z) { d.S(z[0], z[1], OR, 4); });
        d.N(-4, -16, "A"); d.N(-72, 186, "B"); d.N(116, 188, "C"); d.N(232, 66, "D"); d.N(M[0] - 16, M[1] - 2, "M"); d.N(N[0] + 3, N[1] + 21, "N"); d.N(P[0] + 6, P[1] - 15, "P");
        return {
          enonce: p("(MN) et (BC) sont parallèles. (NP) et (CD) sont parallèles.") + p("AM = " + fr(AM) + " cm ; AB = " + fr(AB) + " cm ; AC = " + fr(AC) + " cm ; AD = " + fr(AD) + " cm") + p("Calcule AN, puis AP. Rédige les deux étapes."),
          fig: d.fin("Deux triangles ABC et ACD collés le long de [AC]. Les points A, M, B, puis A, N, C, puis A, P, D sont alignés dans le même ordre."),
          champs: [nb("AN =", AN, "cm", [[AC / k, INV], [AC - AB + AM, PLUS]]), nb("AP =", AP, "cm", [[AD / k, INV], [AD - AB + AM, PLUS]])],
          indice: "Le côté [AC] appartient aux deux grands triangles. AN fait le relais.",
          correction: p("<b>Dans ABC.</b>") + th("ABCMN") + p(donc("AN", AM, AC, AB, "cm")) + p("<b>Dans ACD.</b>") + th("ACDNP") + p(donc("AP", AN, AD, AC, "cm")) + note("Les quotients se passent le relais : " + eg([["AM", "AB"], ["AN", "AC"], ["AP", "AD"]]) + ". On pouvait donc trouver AP sans calculer AN.")
        };
      } },

    /* =================== CEINTURE BLEUE =================== */
    { id: "C1", c: 3, titre: "Service au tennis",
      gen: function () {
        var h = U.pick([2.55, 2.7, 2.85, 2.94, 3]), m = r(h / 3), ok = m > .91, S = U.pick(["Naïm", "Jade", "Lina", "Hugo"]), d = dessin();
        d.brut('<rect x="-24" y="150" width="342" height="34" fill="#c96a3b"/>'); d.brut(F.L([-24, 150], [318, 150], "#fff", 3));
        d.brut(F.L([290, 140], [290, 104], INK, 4) + '<circle cx="290" cy="94" r="10" fill="#f2c79b" stroke="' + INK + '" stroke-width="2"/>' + F.L([290, 112], [275, 84], INK, 3) + F.L([275, 84], [271, 66], INK, 3) + F.L([290, 128], [284, 150], INK, 3.5) + F.L([290, 128], [297, 150], INK, 3.5));
        d.S([0, 150], [270, 60], OR, 2.6, 'stroke-dasharray="7 5"'); d.S([90, 150], [90, 120], VERT, 4); d.S([270, 150], [270, 60], VERT, 3, 'stroke-dasharray="3 5"');
        d.brut('<circle cx="270" cy="58" r="6" fill="#e4f04a" stroke="' + INK + '" stroke-width="1.8"/>');
        d.N(-14, 140, "A"); d.N(90, 166, "N"); d.N(270, 167, "C"); d.bord([313, 178]); d.N(82, 104, "M"); d.N(284, 42, "B"); d.T(45, 166, "6 m"); d.T(182, 166, "12 m"); d.T(240, 112, t(h) + " m", { s: 15 });
        return {
          enonce: p(S + " frappe la balle en B, à <b>" + fr(h) + " m</b> de haut. La balle file tout droit et touche le sol en A.") + p("Au centre, le filet mesure <b>0,91 m</b>. [MN] et [BC] sont verticaux."), fig: d.fin("Vue de côté : la balle part de B, passe au-dessus du filet en M et touche le sol en A. AN = 6 m, NC = 12 m. Les points A, M, B et A, N, C sont alignés dans le même ordre."),
          champs: [nb(ab(0) + "AC =", 18, "m", [[12, "12 m, c'est NC."]]), nb(ab(1) + "Au filet, la balle est à", m, "m du sol", [[h * 6 / 12, BOUT + " Il te faut AC.", .01], [h * 3, INV]]), ouinon(ab(2) + "La balle", ok, "passe", "touche le filet", "Compare la hauteur de la balle avec 0,91 m.")],
          indice: "Le sommet commun, c'est l'endroit où la balle touche le sol.",
          correction: p(ab(0) + "AC = 6 + 12 = <b>18 m</b>") + th("ABCMN", "(MN) et (BC) sont verticales, donc parallèles.") + p(ab(1) + eg([[fr(6), fr(18)], ["MN", fr(h)]]) + ", donc " + donc("MN", 6, h, 18, "m")) + p(ab(2) + fr(m) + (ok ? " &gt; " : " &lt; ") + "0,91 : la balle <b>" + (ok ? "passe" : "touche le filet") + "</b>" + (ok ? ", de très peu !" : "."))
        };
      } },

    { id: "C2", c: 3, titre: "Le test de l'opticien",
      gen: function () {
        var D = U.pick([2, 3, 4]), H = U.pick([35, 45, 60, 70]), h = r(H * D / 5), g2 = 5 * U.pick([3, 4, 5]), p2 = r(g2 * D / 5), k = D / 5, d = dessin(), A = [0, 110], B = [250, 14], C = [250, 110];
        d.Z([A, B, C], JAUNE); d.Z([A, sur(A, B, k), sur(A, C, k)], CIEL); d.S(A, B, INK, 2.4); d.S(A, C, INK, 2.4); d.S(B, C, VERT, 6); d.S(sur(A, B, k), sur(A, C, k), VERT, 6);
        d.brut('<ellipse cx="-12" cy="110" rx="17" ry="10" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/><circle cx="-6" cy="110" r="6" fill="#1f6fd6"/>'); d.bord([-28, 110]);
        d.N(4, 88, "A"); d.N(256, -4, "B"); d.N(266, 116, "C"); d.N(250 * k - 6, 110 - 96 * k - 17, "M"); d.N(250 * k, 128, "N"); d.T(284, 62, t(H) + " mm"); d.T(250 * k - 14, 110 - 48 * k + 8, "?"); d.T(125 * k, 128, t(D) + " m"); d.S([0, 150], [250, 150], GRIS, 1.8); d.T(125, 150, "5 m", { f: GRIS });
        return {
          enonce: p("Un tableau de lettres est prévu pour être lu à <b>5 m</b>. Mais le cabinet est petit : le patient est à <b>" + fr(D) + " m</b> du mur.") + p("On imprime un tableau plus petit. Vue de l'œil A, chaque nouvelle lettre [MN] doit cacher exactement l'ancienne lettre [BC].") + p("Les lettres sont verticales. Le schéma n'est pas à l'échelle."),
          fig: d.fin("L'œil est en A. La petite lettre [MN] cache la grande lettre [BC]. AN = " + t(D) + " m et AC = 5 m. Les points A, M, B et A, N, C sont alignés dans le même ordre."),
          champs: [nb(ab(0) + "Une lettre de " + fr(H) + " mm devient une lettre de", h, "mm", [[H / k, "La nouvelle lettre est plus près : elle doit être plus petite."], [H - (5 - D), PLUS]]), nb(ab(1) + "Sur le petit tableau, une lettre mesure " + fr(p2) + " mm. Sur le grand, elle mesurait", g2, "mm", [[p2 * k, "Sur le grand tableau, les lettres sont plus grandes."]])],
          indice: "Chaque quotient garde son unité : des m d'un côté, des mm de l'autre.",
          correction: th("ABCMN", "(MN) et (BC) sont verticales, donc parallèles.") + p(ab(0) + eg([[fr(D), fr(5)], ["MN", fr(H)]]) + ", donc " + donc("MN", D, H, 5, "mm")) + p(ab(1) + eg([[fr(D), fr(5)], [fr(p2), "BC"]]) + ", donc " + donc("BC", 5, p2, D, "mm"))
        };
      } },

    { id: "C3", c: 3, titre: "La cale qui mesure",
      gen: function () {
        var z = U.pick([[120, 15], [150, 12], [100, 8], [160, 20]]), L = z[0], H = z[1], q0 = L / H, e = U.pick([3, 4, 5, 6, 7].filter(function (x) { return x < H * .9 && 2 * x !== H; })), f, d = dessin(); do { f = U.rnd(2, Math.floor(H * .8)); } while (f === e || 2 * f === H);
        var AN = e * q0, k = e / H, A = [0, 90], C = [260, 90], B = [260, 14], M = sur(A, B, k), N = sur(A, C, k);
        d.brut('<path d="M' + (M[0] - 60) + " " + M[1] + "H" + M[0] + "V" + (M[1] - 34) + "H" + (M[0] - 60) + 'Z" fill="#c9b79c" stroke="' + INK + '" stroke-width="2"/><path d="M' + (N[0] - 60) + " " + 90 + "H" + N[0] + "V" + 116 + "H" + (N[0] - 60) + 'Z" fill="#c9b79c" stroke="' + INK + '" stroke-width="2"/>'); d.bord([Math.min(-6, M[0] - 60), M[1] - 32]); d.bord([0, 114]);
        d.Z([A, B, C], JAUNE); d.S(A, B, INK, 3); d.S(A, C, INK, 3); d.S(B, C, VERT, 4); d.S(M, N, VERT, 4); d.D(C, A, B);
        d.N(-14, 90, "A"); d.N(272, 6, "B"); d.N(272, 100, "C"); d.N(M[0] + 13, M[1] - 23, "M"); d.N(N[0] + 13, 106, "N"); d.T(296, 52, t(H) + " mm"); d.S([0, 134], [260, 134], GRIS, 1.8); d.T(130, 134, t(L) + " mm", { f: GRIS });
        return {
          enonce: p("Un maçon glisse une cale dans une fente, jusqu'à ce qu'elle bloque. La cale mesure " + fr(L) + " mm de long et " + fr(H) + " mm d'épaisseur au bout.") + p("Elle s'enfonce de <b>AN = " + fr(AN) + " mm</b>. La largeur de la fente, c'est MN. (MN) et (BC) sont perpendiculaires à (AC)."), fig: d.fin("Une cale en forme de triangle ABC, rectangle en C, coincée dans une fente de largeur MN. Les points A, M, B et A, N, C sont alignés dans le même ordre."),
          champs: [nb(ab(0) + "La fente mesure", e, "mm de large", [[AN * L / H, "Trop large pour cette cale ! " + INV], [H * (L - AN) / L, BOUT]]), nb(ab(1) + "Pour lire les largeurs directement, il trace un repère sur la cale. Le repère « " + fr(f) + " mm » est à", f * q0, "mm de la pointe A", [[f * H / L, "Le repère doit être plus loin de la pointe. " + "Écris l'égalité avec les lettres."]])],
          indice: "La pointe de la cale est le sommet commun.",
          correction: th("ABCMN", "(MN) et (BC) sont perpendiculaires à (AC), donc parallèles.") + p(ab(0) + eg([[fr(AN), fr(L)], ["MN", fr(H)]]) + ", donc " + donc("MN", AN, H, L, "mm")) + p(ab(1) + eg([["AN", fr(L)], [fr(f), fr(H)]]) + ", donc " + donc("AN", L, f, H, "mm")) + note("Cet outil existe vraiment : c'est une jauge de fente.")
        };
      } },

    { id: "C4", c: 3, titre: "Les lattes de la voile",
      gen: function () {
        var z = U.pick([[9, 3, 3, 1], [8, 3.2, 2, .8], [10, 4, 3, 1.2], [7.5, 3, 2.5, 1.2], [8, 4, 2, 1]]), AB = z[0], BC = z[1], MB = z[2], w = z[3], AM = r(AB - MB), MN = r(AM * BC / AB), AW = r(w * AB / BC), g = 200 / AB, k = AM / AB;
        return {
          enonce: p("Une voile triangulaire est fixée au mât [AB] et à la bôme [BC]. Des lattes horizontales la gardent bien tendue.") + p("Mât : AB = " + fr(AB) + " m. Bôme : BC = " + fr(BC) + " m, horizontale.<br>La latte [MN] est à <b>" + fr(MB) + " m au-dessus de la bôme</b>."),
          fig: fig({ n: "ABCMN", p: [[0, 0], [0, 200], [BC * g * 1.25, 200]], k: k, ang: [["B", "A", "C"]], lab: [["MB", t(MB) + " m"], ["BC", t(BC) + " m"], ["MN", "?"]], cot: [["AB", t(AB) + " m", 62]], fond: function (d) { d.brut('<path d="M-20 232H' + Math.round(BC * g * 1.25 + 40) + 'l-18 24H4Z" fill="#c2571a" stroke="' + INK + '" stroke-width="2.4"/>'); d.bord([-22, 256]); d.bord([BC * g * 1.25 + 40, 240]); }, alt: "Un voilier. La voile est le triangle ABC, avec la latte [MN]. Les points A, M, B et A, N, C sont alignés dans le même ordre." }),
          champs: [nb(ab(0) + "La latte mesure MN =", MN, "m", [[MB * BC / AB, "Tu as utilisé " + t(MB) + " m. C'est MB, le petit bout.", .01], [BC / k, INV]]), nb(ab(1) + "Une autre latte mesure " + fr(w) + " m. Elle est à", r(AB - AW), "m au-dessus de la bôme", [[AW, "C'est la distance depuis le haut du mât. On compte depuis la bôme."]])],
          indice: "Le sommet commun est tout en haut. Combien mesure AM ?",
          correction: p(ab(0) + "AM = " + fr(AB) + " − " + fr(MB) + " = " + fr(AM) + " m") + th("ABCMN", "(MN) et (BC) sont horizontales, donc parallèles.") + p(eg([[fr(AM), fr(AB)], ["MN", fr(BC)]]) + ", donc " + donc("MN", AM, BC, AB, "m")) + p(ab(1) + "Cette fois, MN = " + fr(w) + " m. " + donc("AM", AB, w, BC, "m") + "<br>Hauteur au-dessus de la bôme : " + fr(AB) + " − " + fr(AW) + " = <b>" + fr(r(AB - AW)) + " m</b>")
        };
      } },

    { id: "C5", c: 3, titre: "L'éolienne",
      gen: function () {
        var y, po, d0, D, BC, d = dessin(); do { y = U.pick([1.5, 1.6]); po = U.pick([3.6, 4, 4.5, 3.5]); d0 = U.pick([5, 6, 8]); D = 10 * U.rnd(15, 40); BC = (po - y) * D / d0; } while (BC < 70 || BC > 120 || Math.abs(BC * 10 - Math.round(BC * 10)) > 1e-9);
        BC = r(BC); var MN = r(po - y), S = U.pick(["Zoé", "Ilyes", "Camille"]), T0 = r(BC + y);
        d.brut('<rect x="-30" y="160" width="320" height="12" fill="#7dbb62"/>');
        d.S([0, 130], [250, 10], OR, 2.2, 'stroke-dasharray="7 5"'); d.S([0, 130], [250, 130], GRIS, 2.2, 'stroke-dasharray="4 5"');
        d.brut('<circle cx="-9" cy="130" r="10" fill="#f2c79b" stroke="' + INK + '" stroke-width="2"/>' + F.L([-9, 140], [-9, 160], INK, 5)); d.S([75, 160], [75, 94], INK, 5); d.S([250, 160], [250, 10], "#8fa0b8", 7); d.S([75, 130], [75, 94], VERT, 4); d.S([250, 130], [250, 10], VERT, 3.5);
        [[-90], [30], [150]].forEach(function (a) { var z = a[0] * Math.PI / 180; d.brut(F.L([250, 10], [250 + 34 * Math.cos(z), 10 + 34 * Math.sin(z)], "#8fa0b8", 5, 'stroke-linecap="round"')); }); d.bord([250, -24]); d.bord([-22, 130]);
        d.N(-2, 110, "A"); d.N(75, 78, "M"); d.N(88, 118, "N"); d.N(266, 0, "B"); d.N(264, 122, "C"); d.T(38, 146, t(d0) + " m"); d.S([0, 188], [250, 188], GRIS, 1.8); d.T(125, 188, t(D) + " m", { f: GRIS }); d.bord([288, 170]);
        return {
          enonce: p(S + " se place pour voir le haut du poteau M juste devant le haut du mât B de l'éolienne.") + "<ul><li>Hauteur de ses yeux : " + fr(y) + " m</li><li>Poteau : " + fr(po) + " m de haut, à " + fr(d0) + " m</li><li>Éolienne : à " + fr(D) + " m</li></ul>" + p("(AC) est horizontale. Le terrain est plat."), fig: d.fin("Les yeux sont en A. M est le haut du poteau, B le haut du mât. N et C sont à la hauteur des yeux. Les points A, M, B et A, N, C sont alignés dans le même ordre."),
          champs: [nb(ab(0) + "MN =", MN, "m", [[po, "[MN] commence à la hauteur des yeux, pas au sol."]]), nb(ab(1) + "BC =", BC, "m", [[po * D / d0, "Tu as utilisé la hauteur totale du poteau."], [MN * d0 / D, INV]]), nb(ab(2) + "Hauteur du mât de l'éolienne :", T0, "m", [[BC, "BC part de la hauteur des yeux. On compte depuis le sol."]])],
          indice: "Le triangle ne descend pas jusqu'au sol. Il s'arrête à la hauteur des yeux.",
          correction: p(ab(0) + "MN = " + fr(po) + " − " + fr(y) + " = <b>" + fr(MN) + " m</b>") + th("ABCMN", "(MN) et (BC) sont verticales, donc parallèles.") + p(ab(1) + eg([[fr(d0), fr(D)], [fr(MN), "BC"]]) + ", donc " + donc("BC", D, MN, d0, "m")) + p(ab(2) + fr(BC) + " + " + fr(y) + " = <b>" + fr(T0) + " m</b>")
        };
      } },

    { id: "C6", c: 3, titre: "Le bureau sous la pente",
      gen: function () {
        var z = U.pick([[4, 2.4, 1.5], [4, 2.4, .9], [5, 3, 1.2], [4.5, 2.7, 1.2], [4, 3, 1.2], [5, 2.5, 1]]), AC = z[0], BC = z[1], h = z[2], AN = r(h * AC / BC), NC = r(AC - AN), ok = U.pick([true, false]), w = r(ok ? NC - U.pick([.1, .2, .3]) : NC + U.pick([.1, .2, .3])), g = 240 / AC, k = AN / AC;
        return {
          enonce: p("Dans une chambre sous les toits, le plafond descend jusqu'au sol en A. Le mur du fond [BC] mesure " + fr(BC) + " m de haut et AC = " + fr(AC) + " m.") + p("On pousse contre le mur [BC] un bureau de <b>" + fr(h) + " m de haut</b>. Il ne doit pas toucher le plafond."),
          fig: fig({ n: "ABCMN", p: [[0, 0], [240, -BC * g], [240, 0]], k: k, ang: [["C", "A", "B"]], lab: [["BC", t(BC) + " m"], ["MN", t(h) + " m"]], cot: [["AC", t(AC) + " m", 40]], alt: "Vue de côté : le plafond [AB], le sol [AC] et le mur [BC]. [MN] est la hauteur du bureau. Les points A, M, B et A, N, C sont alignés dans le même ordre." }),
          champs: [nb(ab(0) + "À partir de quelle distance de A a-t-on " + fr(h) + " m de hauteur ? AN =", AN, "m", [[h * BC / AC, "L'égalité est mal remplie : AN va avec AC, MN va avec BC.", .01]]), nb(ab(1) + "Il reste donc NC =", NC, "m", [[AN, "C'est AN. On veut la place entre le bureau et le mur."]]), ouinon(ab(2) + "Le bureau occupe " + fr(w) + " m au sol, depuis le mur.", ok, "Il rentre", "Il ne rentre pas", "Compare " + t(w) + " m avec la place disponible.")],
          indice: "Le mur et le côté du bureau sont verticaux. Le sommet commun est A.",
          correction: th("ABCMN", "(MN) et (BC) sont verticales, donc parallèles.") + p(ab(0) + eg([["AN", fr(AC)], [fr(h), fr(BC)]]) + ", donc " + donc("AN", AC, h, BC, "m")) + p(ab(1) + "NC = " + fr(AC) + " − " + fr(AN) + " = <b>" + fr(NC) + " m</b>") + p(ab(2) + fr(w) + (ok ? " &lt; " : " &gt; ") + fr(NC) + " : <b>" + (ok ? "il rentre" : "il ne rentre pas") + "</b>.")
        };
      } },

    { id: "C7", c: 3, titre: "La rampe du collège",
      gen: function () {
        var n = U.rnd(2, 4), m = U.pick([14, 15, 16, 17]), H = n * m, L = r(H * 20 / 100), ok = U.pick([true, false]), w = r(ok ? L + U.pick([.4, .8, 1.5]) : L - U.pick([.4, .8, 1.5]));
        return {
          enonce: p("Le collège remplace " + fr(n) + " marches de " + fr(m) + " cm par une rampe pour les fauteuils roulants.") + p("La pente choisie est de 5 % : pour <b>100 cm</b> à plat, la rampe monte de <b>5 cm</b>."),
          fig: fig({ n: "ABCMN", p: [[0, 0], [270, -84], [270, 0]], k: .34, ang: [["C", "A", "B"], ["N", "A", "M"]], lab: [["AN", "100 cm"], ["MN", "5 cm"], ["BC", "?"]], alt: "Une rampe [AB] vue de côté. AN = 100 cm, MN = 5 cm. Les points A, M, B et A, N, C sont alignés dans le même ordre." }),
          champs: [nb(ab(0) + "Hauteur à monter : BC =", H, "cm"), nb(ab(1) + "Longueur au sol : AC =", L, "m", [[H * 20, "C'est la longueur en cm. On la veut en m."], [H * 5 / 100, "Tu as calculé 5 % de la hauteur. " + "Écris l'égalité avec les lettres."]]), ouinon(ab(2) + "Devant la porte, on a " + fr(w) + " m au sol. La rampe", ok, "rentre", "ne rentre pas", "Compare " + t(w) + " m avec AC.")],
          indice: "Le petit triangle est dans la phrase sur la pente. La figure n'est pas à l'échelle.",
          correction: p(ab(0) + fr(n) + " × " + fr(m) + " = <b>" + fr(H) + " cm</b>") + th("ABCMN", "(MN) et (BC) sont verticales, donc parallèles.") + p(ab(1) + eg([[fr(100), "AC"], [fr(5), fr(H)]]) + ", donc " + donc("AC", 100, H, 5, "cm") + ", soit <b>" + fr(L) + " m</b>") + p(ab(2) + fr(w) + (ok ? " &gt; " : " &lt; ") + fr(L) + " : la rampe <b>" + (ok ? "rentre" : "ne rentre pas") + "</b>.")
        };
      } },

    { id: "C8", c: 3, cahier: true, titre: "La tyrolienne",
      gen: function () {
        var z = U.pick([[120, 18, 50], [120, 18, 40], [150, 24, 50], [160, 24, 60], [200, 30, 80]]), L = z[0], h = z[1], a = z[2], H = r(a * h / L), g = U.pick([1.2, 1.5, 2.4, 3]), ar = r(H - g), ok = g >= 2;
        return {
          enonce: p("Le câble d'une tyrolienne mesure " + fr(L) + " m. Il est bien tendu. Il part d'une plateforme à " + fr(h) + " m de haut et arrive au niveau du sol. Le terrain est plat.") + p("Un arbre de " + fr(ar) + " m pousse juste sous le câble. À cet endroit, il reste <b>" + fr(a) + " m de câble</b> jusqu'à l'arrivée.") + p("Pour la sécurité, il faut au moins <b>2 m</b> entre l'arbre et le câble. Faut-il tailler l'arbre ?") + p("Fais un schéma avec des lettres, puis rédige."),
          champs: [nb("Hauteur du câble au-dessus de l'arbre, depuis le sol :", H, "m", [[h * (L - a) / L, "Le sommet commun est l'arrivée. Pars de là."]]), nb("Écart entre le haut de l'arbre et le câble :", g, "m"), ouinon("Faut-il tailler l'arbre ?", !ok, "Oui", "Non", "Compare ton écart avec 2 m.")],
          indice: "Appelle A l'arrivée et B le départ. Le câble, l'arbre et la plateforme forment deux triangles emboîtés.",
          correction: '<div class="exo-fig">' + fig({ n: "ABCMN", p: [[0, 0], [250, -95], [250, 0]], k: a / L, ang: [["C", "A", "B"]], lab: [["AM", t(a) + " m"], ["BC", t(h) + " m"], ["MN", "?"]], cot: [["AB", t(L) + " m", 40]], alt: "Le schéma : A est l'arrivée, B le départ, C sous B, M le point du câble au-dessus de l'arbre, N au sol." }) + "</div>" + th("ABCMN", "(MN) et (BC) sont verticales, donc parallèles.") + p(eg([[fr(a), fr(L)], ["MN", fr(h)]]) + ", donc " + donc("MN", a, h, L, "m")) + p("Écart : " + fr(H) + " − " + fr(ar) + " = <b>" + fr(g) + " m</b>") + p(ok ? "C'est plus que 2 m : <b>pas besoin de tailler l'arbre</b>." : "C'est moins que 2 m : <b>il faut tailler l'arbre</b>.")
        };
      } },

    /* =================== CEINTURE NOIRE =================== */
    { id: "N1", c: 4, titre: "L'ombre sous le lampadaire",
      gen: function () {
        var m = U.pick([3, 4, 5]), h = U.pick([1.5, 1.6, 1.8]), H = r(h * m), o = U.pick([1.5, 2, 2.5, 3]), D = r(o * (m - 1)), S = U.pick(["Yanis", "Lou", "Nora"]), d = dessin(), k = 1 / m, X0 = 250 * k;
        d.brut('<rect x="-20" y="150" width="310" height="10" fill="#8f98ab"/>'); d.Z([[0, 150], [250, 30], [250, 150]], JAUNE);
        d.S([0, 150], [250, 30], OR, 2.4, 'stroke-dasharray="7 5"'); d.S([0, 150], [X0, 150], INK, 8); d.S([250, 150], [250, 30], INK, 5); d.S([X0, 150], [X0, 150 - 120 * k], VERT, 6); d.brut('<circle cx="250" cy="28" r="10" fill="#ffd23f" stroke="' + INK + '" stroke-width="2"/>'); d.bord([262, 14]);
        d.N(-12, 138, "A"); d.N(268, 20, "B"); d.N(266, 138, "C"); d.N(X0 - 2, 150 - 120 * k - 16, "M"); d.N(X0, 172, "N"); d.T(X0 / 2, 172, "?"); d.T((X0 + 250) / 2, 172, t(D) + " m"); d.T(276, 92, t(H) + " m");
        return {
          enonce: p("Le soir, " + S + " mesure " + fr(h) + " m et se tient à <b>" + fr(D) + " m</b> d'un lampadaire de " + fr(H) + " m.") + p("Son ombre, c'est [AN]. On ne connaît ni AN, ni AC !"), fig: d.fin("Le lampadaire [BC], la personne [MN] et son ombre [AN]. NC = " + t(D) + " m. Les points A, M, B et A, N, C sont alignés dans le même ordre."),
          champs: [nb(ab(0) + "[BC] est … fois plus grand que [MN] :", m, "fois"), nb(ab(1) + "On coupe [AC] en " + fr(m) + " parts égales : [AN] en fait une. [NC] en fait", m - 1, "parts", [[m, "C'est [AC] en entier."]]), nb(ab(2) + "L'ombre mesure", o, "m", [[D / m, "[NC] n'est pas [AC] en entier. Combien de parts dans [NC] ?", .01]]), nb(ab(3) + S + " recule : NC = " + fr(3 * D) + " m. Son ombre mesure", 3 * o, "m", [[o, "Son ombre change quand la distance change."]])],
          indice: "Écris l'égalité : " + eg([["AN", "AC"], ["MN", "BC"]]) + ". Que vaut ce quotient ?",
          correction: th("ABCMN", "(MN) et (BC) sont verticales, donc parallèles.") + p(ab(0) + fr(H) + " ÷ " + fr(h) + " = <b>" + fr(m) + "</b>. Donc " + eg([["AN", "AC"], [fr(1), fr(m)]]) + ".") + p(ab(1) + "[AN] fait 1 part sur " + fr(m) + ". Il reste <b>" + fr(m - 1) + "</b> parts pour [NC].") + p(ab(2) + "Une part : " + fr(D) + " ÷ " + fr(m - 1) + " = <b>" + fr(o) + " m</b>. C'est l'ombre.") + p(ab(3) + fr(3 * D) + " ÷ " + fr(m - 1) + " = <b>" + fr(3 * o) + " m</b>. Trois fois plus loin, ombre trois fois plus longue.")
        };
      } },

    { id: "N2", c: 4, titre: "Le rectangle qui glisse",
      gen: function () {
        var L = U.pick([8, 10, 12, 20]), k = .38, A = [0, 0], C = [210, 0], B = [210, -170], P = sur(C, B, k);
        var f = fig({ n: "ABCMN", p: [A, B, C], k: k, ang: [["C", "A", "B"]], alt: "Triangle ABC rectangle en C. M se déplace entre A et B. NCPM est un rectangle.", lab: [["AN", "x"]], dessus: function (d, Q) { d.brut(F.P([Q.M, Q.N, C, P], "#ffd9c7", OR, 3)); d.S(Q.M, Q.N, VERT, 4); d.D(C, A, B); d.N(226, P[1], "P"); } }).replace(/>x<\/text>/, '><tspan font-style="italic">x</tspan></text>');
        return {
          enonce: p("ABC est un triangle rectangle en C. M glisse de A vers B. NCPM est toujours un <b>rectangle</b>.") + p("On pose AN = " + X + " (en cm). AC = " + fr(L) + " cm."), fig: f,
          champs: [
            ex(ab(0) + "NC =", L + "-x", [["x", "AN + NC = AC."]]),
            ex(ab(1) + "On prend BC = " + fr(L) + " cm. MN =", "x", [[L + "-x", "Utilise Thalès avec AN et AC."]]),
            nb("Le périmètre du rectangle vaut alors", 2 * L, "cm", [[L, "C'est la moitié : un rectangle a deux longueurs et deux largeurs."]]),
            ch("Quand M glisse, ce périmètre :", "ne change jamais", [["augmente", "Regarde ton résultat : y a-t-il encore un x ?"], ["diminue", "Regarde ton résultat : y a-t-il encore un x ?"]]),
            ex(ab(2) + "On prend BC = " + fr(L / 2) + " cm. Le périmètre devient", 2 * L + "-x", [[String(2 * L), "MN n'est plus égal à x. Refais Thalès."], [L + "-0,5x", "C'est la moitié du périmètre."]])],
          indice: "(MN) et (BC) sont perpendiculaires à (AC). Écris l'égalité avec AN = " + X + ".",
          correction: th("ABCMN", "(MN) et (BC) sont perpendiculaires à (AC), donc parallèles.") + p(ab(0) + "NC = AC − AN = <b>" + fr(L) + " − " + X + "</b>") + p(ab(1) + eg([[X, fr(L)], ["MN", fr(L)]]) + ", donc MN = <b>" + X + "</b>.<br>Périmètre : 2(" + X + " + " + fr(L) + " − " + X + ") = 2 × " + fr(L) + " = <b>" + fr(2 * L) + " cm</b>. Il n'y a plus de " + X + " : il <b>ne change jamais</b>.") + p(ab(2) + eg([[X, fr(L)], ["MN", fr(L / 2)]]) + ", donc MN = 0,5" + X + ".<br>Périmètre : 2(0,5" + X + " + " + fr(L) + " − " + X + ") = 2(" + fr(L) + " − 0,5" + X + ") = <b>" + fr(2 * L) + " − " + X + "</b>. Cette fois, il diminue quand M s'éloigne de A.")
        };
      } },

    { id: "N3", c: 4, titre: "Trois angles droits",
      gen: function () {
        var e = U.pick([1, 2, .2, .4, 3]), AB = r(15 * e), AC = r(20 * e), BC = r(25 * e), AH = r(12 * e), BH = r(9 * e), HK = r(7.2 * e), d = dessin(), B = [0, 0], C = [250, 0], H = [90, 0], A = [90, -120], K = sur(B, A, .36);
        d.Z([A, B, C], JAUNE); d.Z([B, K, H], CIEL); d.D(A, B, C); d.D(H, A, C); d.D(K, B, H);
        [[A, B], [B, C]].forEach(function (z) { d.S(z[0], z[1], INK, 3); }); d.S(A, C, VERT, 4); d.S(K, H, VERT, 4); d.S(A, H, INK, 2.6);
        d.N(90, -138, "A"); d.N(-14, 6, "B"); d.N(264, 6, "C"); d.N(90, 18, "H"); d.N(K[0] - 15, K[1] - 9, "K"); d.T(26, -96, cm(AB), { f: GRIS }); d.lab(A, C, B, cm(AC)); d.T(118, -56, cm(AH), { f: GRIS });
        function py(a, b, c, s) { return a + "² " + s + " " + b + "² = " + c; }
        return {
          enonce: p("ABC est rectangle en A. [AH] est sa hauteur. (HK) est perpendiculaire à (AB)."), fig: d.fin("Triangle ABC rectangle en A, hauteur [AH], et [HK] perpendiculaire à (AB). Les points B, K, A et B, H, C sont alignés dans le même ordre."),
          champs: [nb(ab(0) + "BC =", BC, "cm", [[AB + AC, "Tu as additionné les longueurs, pas les carrés."], [r(BC * BC), "C'est BC². Il reste la racine carrée."]]), nb(ab(1) + "BH =", BH, "cm", [[r(AB - AH), "Tu as soustrait les longueurs, pas les carrés."], [r(BH * BH), "C'est BH². Il reste la racine carrée."]]), nb(ab(2) + "HK =", HK, "cm", [[AC * BC / BH, INV], [AC * BH / (BC - BH), BOUT + " Il te faut BC."]])],
          indice: "Deux fois Pythagore, puis une fois Thalès. Le sommet commun est B.",
          correction: p(ab(0) + "ABC est rectangle en A. D'après le théorème de Pythagore : BC² = " + py(fr(AB), fr(AC), fr(BC * BC), "+") + ", donc BC = <b>" + fr(BC) + " cm</b>.") + p(ab(1) + "ABH est rectangle en H. BH² = " + py(fr(AB), fr(AH), fr(BH * BH), "−") + ", donc BH = <b>" + fr(BH) + " cm</b>.") + p(ab(2) + "Les points B, K, A et B, H, C sont alignés dans le même ordre. (HK) et (AC) sont perpendiculaires à (AB), donc parallèles.") + p("D'après le " + THA + " : " + eg([["BK", "BA"], ["BH", "BC"], ["KH", "AC"]]) + "<br>" + donc("HK", BH, AC, BC, "cm"))
        };
      } },

    { id: "N4", c: 4, titre: "Et l'aire ?",
      gen: function () {
        var m = U.pick([3, 4, 5]), a = U.rnd(2, 5), b = U.rnd(3, 6); if (a * b % 2) b++; if (a === b) b += 2;
        var S = a * b / 2, T0 = S * m * m, g = 210 / (m * Math.max(a, b)), nom = U.pick(["Tom", "Inès", "Adam"]);
        return {
          enonce: p("ABC est rectangle en A. (MN) et (BC) sont parallèles. AM = " + fr(a) + " cm et AN = " + fr(b) + " cm.") + p("AB est <b>" + fr(m) + " fois</b> plus grand que AM. " + nom + " dit : « Alors l'" + AIRE + " aussi est " + fr(m) + " fois plus grande. »"),
          fig: fig({ n: "ABCMN", p: [[0, 0], [0, -m * a * g], [m * b * g, 0]], k: 1 / m, ang: [["A", "B", "C"]] }),
          champs: [nb(ab(0) + "Aire de AMN =", S, "cm²", [[2 * S, "Un triangle rectangle, c'est la moitié d'un rectangle."]]), nb(ab(1) + "Aire de ABC =", T0, "cm²", [[S * m, "C'est l'idée de " + nom + ". Calcule d'abord AB et AC."], [2 * T0, "Un triangle rectangle, c'est la moitié d'un rectangle."]]), nb(ab(2) + "L'aire est multipliée par", m * m, "", [[m, "Divise tes deux aires."]]), nb(ab(3) + "Combien de triangles AMN faudrait-il pour couvrir exactement MNCB ?", m * m - 1, "", [[m * m, "C'est pour couvrir ABC en entier."]])],
          indice: "D'après Thalès, AC aussi est " + fr(m) + " fois plus grand que AN.",
          correction: th("ABCMN") + p("Tous les quotients valent " + q(fr(1), fr(m)) + ". AB = " + fr(m * a) + " cm et AC = " + fr(m * b) + " cm.") + p(ab(0) + fr(a) + " × " + fr(b) + " ÷ 2 = <b>" + fr(S) + " cm²</b><br>" + ab(1) + fr(m * a) + " × " + fr(m * b) + " ÷ 2 = <b>" + fr(T0) + " cm²</b><br>" + ab(2) + fr(T0) + " ÷ " + fr(S) + " = <b>" + fr(m * m) + "</b>. " + nom + " a tort.<br>" + ab(3) + fr(m * m) + " − 1 = <b>" + fr(m * m - 1) + "</b>") + note("Deux longueurs sont multipliées par " + fr(m) + ", donc l'aire est multipliée par " + fr(m) + " × " + fr(m) + ".")
        };
      } },

    { id: "N5", c: 4, titre: "Le ricochet",
      gen: function () {
        var z = U.pick([[4, 6, 9], [9, 12, 16], [4, 10, 25], [8, 12, 18], [16, 20, 25], [9, 15, 25], [12, 18, 27]]), AP = z[0], AM = z[1], AB = z[2], k = AM / AB, u = U.rnd(2, 4), g = AM; while (g % 1 || AB * u % 1) g++;
        var a = AM, b = AB, c; while (b) { c = a % b; a = b; b = c; } var AN = AM / a * u, AC = AB / a * u;
        var A = [0, 0], B = [-95, 200], C = [150, 185], M = sur(A, B, k), N = sur(A, C, k), P = sur(A, B, k * k), d = dessin();
        d.Z([A, B, C], JAUNE); d.S(A, B, INK, 3); d.S(A, C, INK, 3); d.S(B, C, VERT, 4); d.S(M, N, VERT, 4); d.S(M, C, OR, 4); d.S(P, N, OR, 4);
        d.N(0, -16, "A"); d.N(-108, 210, "B"); d.N(164, 194, "C"); d.N(M[0] - 17, M[1] - 4, "M"); d.N(N[0] + 16, N[1] - 5, "N"); d.N(P[0] - 16, P[1] - 5, "P");
        return {
          enonce: p("(MN) et (BC) sont parallèles. (PN) et (MC) sont parallèles.") + p("AP = " + fr(AP) + " cm et AM = " + fr(AM) + " cm. C'est tout !"), fig: d.fin("Triangle ABC. Les points A, P, M, B et A, N, C sont alignés dans le même ordre. (MN) est parallèle à (BC), (PN) est parallèle à (MC)."),
          champs: [
            ch(ab(0) + "Dans le triangle AMC, " + q("AP", "AM") + " est égal à :", q("AN", "AC"), [[q("AM", "AC"), "Le petit triangle est APN, le grand est AMC."], [q("PN", "BC"), "[PN] est parallèle à [MC], pas à [BC]."]]),
            nb(ab(1) + "AB =", AB, "cm", [[AM + AM - AP, PLUS], [AP * AP / AM, INV, .01]]),
            nb(ab(2) + "On sait maintenant que AN = " + fr(AN) + " cm. AC =", AC, "cm", [[AN * k, INV, .01], [AN + AM - AP, PLUS]])],
          indice: "Écris les deux égalités de Thalès. Quel quotient apparaît dans les deux ?",
          correction: p("Les points A, P, M et A, N, C sont alignés dans le même ordre. Les points A, M, B et A, N, C aussi.") + p(ab(0) + "Dans AMC, avec (PN) et (MC) parallèles : " + eg([["AP", "AM"], ["AN", "AC"]]) + ".") + p(ab(1) + "Dans ABC, avec (MN) et (BC) parallèles : " + eg([["AM", "AB"], ["AN", "AC"]]) + ".<br>" + q("AN", "AC") + " est dans les deux, donc " + eg([["AP", "AM"], ["AM", "AB"]]) + ".<br>" + eg([[fr(AP), fr(AM)], [fr(AM), "AB"]]) + ", donc " + donc("AB", AM, AM, AP, "cm")) + p(ab(2) + eg([[fr(AP), fr(AM)], [fr(AN), "AC"]]) + ", donc " + donc("AC", AM, AN, AP, "cm")) + note("On connaît AB sans connaître aucune longueur sur [AC] : le quotient a fait un ricochet.")
        };
      } },

    { id: "N6", c: 4, titre: "Presque plein ?",
      gen: function () {
        var z = U.pick([[10, 5], [10, 4], [15, 5], [5, 5]]), h = z[0], R0 = z[1], hl = r(h * .8), rl = r(R0 * .8), k = .8, d = dessin(), A = [0, 180], B = [0, 0], C = [Math.min(110, 180 * R0 / h), 0], M = sur(A, B, k), N = sur(A, C, k), S = U.pick(["Sarah", "Malo", "Aya"]);
        d.brut('<path d="M' + -N[0] + " " + N[1] + "H" + N[0] + 'L0 180Z" fill="#ffb27a"/>'); d.brut(F.L([0, 180], [0, 222], INK, 5) + F.L([-34, 224], [34, 224], INK, 5)); d.bord([0, 226]); d.S([-C[0], 0], A, INK, 3); d.S(A, C, INK, 3); d.S([-C[0], 0], B, INK, 2); d.S(B, C, VERT, 4); d.S(M, N, VERT, 4); d.S(A, B, GRIS, 2, 'stroke-dasharray="6 5"'); d.D(B, A, C);
        d.N(-17, 184, "A"); d.N(0, -15, "B"); d.N(C[0] + 13, -6, "C"); d.N(-13, M[1] + 14, "M"); d.N(N[0] + 16, N[1] + 5, "N"); d.T(C[0] / 2 + 6, -15, cm(R0), { s: 15 }); d.T(N[0] / 2, N[1] + 17, "?");
        return {
          enonce: p("Un verre en forme de cône mesure " + fr(h) + " cm de haut (sans le pied). Son rayon en haut est BC = " + fr(R0) + " cm.") + p("On le remplit jusqu'à <b>AM = " + fr(hl) + " cm</b>. " + S + " dit : « Il est presque plein. »") + p("Volume d'un cône : π × rayon² × hauteur ÷ 3."), fig: d.fin("Un verre conique vu de face. A est la pointe, [AB] l'axe, [BC] le rayon du haut, [MN] le rayon du liquide. Les points A, M, B et A, N, C sont alignés dans le même ordre."),
          champs: [nb(ab(0) + "Rayon du liquide : MN =", rl, "cm", [[R0 / k, INV]]), nb(ab(1) + "Pour la hauteur, le verre est rempli à", 80, "%"), nb(ab(2) + "Pour le volume, il est rempli à", 51.2, "% (au dixième)", [[80, "80 %, c'est pour la hauteur. Calcule les deux volumes."], [64, "Le volume utilise le rayon deux fois <b>et</b> la hauteur."]], { tol: .101 }),
            ch(ab(3) + "En vrai, le verre est", "à moitié plein", [["presque plein", "Regarde le pourcentage du volume."], ["presque vide", "Regarde le pourcentage du volume."]])],
          indice: "Calcule le volume du liquide et celui du verre. Divise, sans arrondir avant la fin.",
          correction: th("ABCMN", "(MN) et (BC) sont horizontales, donc parallèles.") + p(ab(0) + donc("MN", hl, R0, h, "cm")) + p(ab(1) + fr(hl) + " ÷ " + fr(h) + " = 0,8 = <b>80 %</b>") + p(ab(2) + "Liquide : π × " + fr(rl) + "² × " + fr(hl) + " ÷ 3 ≈ " + fr(Math.PI * rl * rl * hl / 3, 1) + " cm³<br>Verre : π × " + fr(R0) + "² × " + fr(h) + " ÷ 3 ≈ " + fr(Math.PI * R0 * R0 * h / 3, 1) + " cm³<br>Liquide ÷ verre ≈ 0,512, soit <b>51,2 %</b>") + p(ab(3) + "Le verre est seulement <b>à moitié plein</b> !") + note("Le rayon compte deux fois et la hauteur une fois : 0,8 × 0,8 × 0,8 = 0,512.")
        };
      } },

    { id: "N7", c: 4, cahier: true, titre: "Trois parts égales, sans calcul",
      gen: function () {
        var L = U.pick([10, 11, 13]), v = L / 3, m = U.pick([5, 7]), A = [0, 0], B = [250, 0], E = [150, -120], d = dessin();
        d.S(A, B, INK, 3.4); d.S(A, sur(A, E, 1.18), GRIS, 2.4);
        [1, 2, 3].forEach(function (i) { var P = sur(A, E, i / 3), Q = sur(A, B, i / 3); d.S(P, Q, i === 3 ? OR : VERT, 3.4); d.brut('<circle cx="' + P[0] + '" cy="' + P[1] + '" r="4" fill="' + INK + '"/>'); d.N(P[0] - 9, P[1] - 16, "DEF"[i - 1]); if (i < 3) d.N(Q[0], 18, "MN"[i - 1]); });
        d.N(-13, 8, "A"); d.N(262, 12, "B");
        return {
          enonce: p("Il faut couper un ruban de " + fr(L) + " cm en 3 morceaux égaux. " + fr(L) + " ÷ 3 ne tombe pas juste. La géométrie, si !") + "<ol><li>Trace [AB] de " + fr(L) + " cm, puis une demi-droite qui part de A, dans une autre direction.</li><li>Au compas, reporte trois fois le même écart sur cette demi-droite : tu obtiens D, E et F.</li><li>Trace (FB). Trace les parallèles à (FB) qui passent par D et par E. Elles coupent [AB] en M et N.</li><li>Prouve que [AM] mesure exactement le tiers de [AB].</li></ol>",
          champs: [ch("Le quotient qui vaut " + q(fr(1), fr(3)) + " grâce au compas :", q("AD", "AF"), [[q("AD", "DF"), "Entre D et F, il y a deux écarts."], [q("AD", "AE"), "Entre A et E, il y a deux écarts."]]), nb("AM mesure, arrondi au dixième,", r(v, 1), "cm", [[r(2 * v, 1), "C'est AN."]], { arr: 1, exact: v }), nb("Pour couper le ruban en " + fr(m) + " morceaux égaux, on reporte l'écart", m, "fois", [[m - 1, "Pour 3 morceaux, tu as reporté 3 écarts."]])],
          indice: "Dans quel triangle (DM) est-elle parallèle à un côté ? Le sommet commun est A.",
          correction: '<div class="exo-fig">' + d.fin("La construction : A, D, E, F sur la demi-droite, M et N sur le ruban [AB], et trois droites parallèles.") + "</div>" + p("Les points A, D, F et A, M, B sont alignés dans le même ordre. (DM) et (FB) sont parallèles.") + p("D'après le " + THA + " : " + eg([["AD", "AF"], ["AM", "AB"]]) + ".") + p("Le compas a reporté trois fois le même écart, donc " + eg([["AD", "AF"], [fr(1), fr(3)]]) + ".") + p("Donc " + eg([["AM", "AB"], [fr(1), fr(3)]]) + " : [AM] est <b>exactement</b> le tiers de [AB].") + p("Avec E et N : " + eg([["AN", "AB"], [fr(2), fr(3)]]) + ". Les trois morceaux sont donc égaux.") + note("À la règle, tu lis environ " + fr(v, 1) + " cm. Pour " + fr(m) + " morceaux, on reporte " + fr(m) + " fois l'écart.")
        };
      } }
  ];

  /* pas de coupure de ligne au milieu d'un résultat court (en gras) ; un nombre reste avec son unité */
  function colle(h) {
    if (!h) return h;
    var long = function (s) { return s.replace(/<[^>]+>/g, "").length; }, lie = function (s) { return s.replace(/ (?![^<>]*>)/g, "\u00a0"); };
    return h.replace(/<b>.*?<\/b>/g, function (s) { return long(s) <= 18 ? lie(s) : s; }).replace(/ = (?=<span class="n">)/g, "\u00a0=\u00a0").replace(/<\/span> (cm²|cm³|cm|mm|m|%)(?![a-zà-ü])/g, "</span>\u00a0$1");
  }
  exos.forEach(function (e) { var g = e.gen; e.gen = function (a, b) { var d = g(a, b); d.enonce = colle(d.enonce); d.indice = colle(d.indice); d.correction = colle(d.correction); return d; }; });

  EXO.chapitre("4e-ch8", { exos: exos });
})();
