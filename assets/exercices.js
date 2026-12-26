/* =========================================================
   MOTEUR DES PAGES « EXERCICES » (une page par classe, tous les chapitres)
   Styles : assets/exercices.css — Exemple : pages/4e-exercices/index.html

   Les 5 ceintures (k = 0 à 4) :
     0 blanche : appliquer directement la définition
     1 jaune   : une technique de calcul
     2 verte   : plusieurs étapes
     3 bleue   : un problème dans un contexte concret
     4 noire   : un défi de raisonnement
   Une ceinture est gagnée, pour un chapitre, quand l'élève a réussi POUR (= 5) exercices
   vérifiés automatiquement de cette couleur, sans avoir ouvert la correction avant.
   Les ceintures gagnées partent dans le code de sauvegarde de la montgolfière (assets/ascension.js).

   Un fichier par chapitre :  assets/exercices/<id du chapitre>.js  qui appelle
     EXO.chapitre("4e-ch4", { exos: [ … ] });

   Un exercice :
     { id: "J1", c: 1 (ceinture), titre: "…",
       — vérifié ici —
       gen: function (U, F) { return { enonce, fig, champs, indice, correction }; }   (valeurs au hasard : bouton 🎲)
       ou bien  enonce, fig, champs, indice, correction  directement (exercice fixe)
       — fait dans le cahier —
       cahier: true, champs, enonce, fig, indice, correction (une rédaction modèle) }
         l'élève rédige dans son cahier puis note seulement ses résultats : justes, ils rapportent les points comme les autres
     ⚠ id = lettre de la ceinture (B J V C N) + un numéro de 1 à 8 : c'est ainsi que le code de sauvegarde retient l'exercice.
     « indice » est facultatif : ne le mettre que s'il aide vraiment.

   Les champs (vérifiés ici) :
     { k: "num", pre: "BC =", post: "cm", ans: 15, tol: 0.001, arr: 1, exact: 14.866,
       p: [{ v: 225, m: "message ciblé pour cette erreur" }] }
         arr = nombre de chiffres après la virgule attendus (valeur approchée) ; exact = la valeur exacte
     { k: "choix", q: "question", o: [{ t: "réponse", ok: true }, { t: "…", m: "pourquoi c'est faux" }] }
     { k: "expr", pre: "3(x + 2) =", ans: "3x+6", forme: "reduit", lettres: "x",
       p: [{ v: "3x+2", m: "message ciblé" }] }
         l'élève tape une expression littérale ; toute écriture égale à « ans » est reconnue (ordre libre, × facultatif).
         forme : "reduit" (ni parenthèse ni ×, tout regroupé), "facto" (un produit, avec le plus grand facteur commun)
         ou rien (n'importe quelle écriture égale). Sinon : « c'est égal, mais… », sans donner la réponse.
   ========================================================= */
(function () {
  "use strict";

  var POUR = 5;
  var CEIN = [
    { nom: "blanche", c: "#ffffff", f: "#1b2a5e", d: "J'applique la définition." },
    { nom: "jaune", c: "#ffd23f", f: "#1b2a5e", d: "J'utilise une technique de calcul." },
    { nom: "verte", c: "#2fa35b", f: "#fff", d: "J'enchaîne plusieurs étapes." },
    { nom: "bleue", c: "#1f6fd6", f: "#fff", d: "Je résous un problème concret." },
    { nom: "noire", c: "#1b1b1f", f: "#fff", d: "Je relève un défi de raisonnement." }
  ];
  var TEINTE = ["#f1f3f9", "#fff4c7", "#e1f4e8", "#e0ecfc", "#e9e8f2"];

  /* ---------------- utilitaires (aussi utilisés par les fichiers de chapitre) ---------------- */
  var U = {
    rnd: function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
    pick: function (t) { return t[Math.floor(Math.random() * t.length)]; },
    /* raccourcis pour écrire les champs : n = nombre, q = choix (bonne réponse, puis les fausses ; fixe = garder l'ordre Oui / Non), e = expression */
    n: function (pre, ans, post, o) { var f = { k: "num", pre: pre, ans: ans, post: post || "" }; for (var x in o || {}) f[x] = o[x]; if (f.tol == null) f.tol = 1e-6; return f; },
    q: function (q, bon, faux, fixe) {
      var o = [{ t: bon, ok: true }].concat(faux.map(function (x) { return { t: x }; })), r = ["Oui", "premier"];
      return { k: "choix", q: q, o: fixe ? o.sort(function (a, b) { return (r.indexOf(b.t) >= 0) - (r.indexOf(a.t) >= 0); }) : U.melange(o) };
    },
    e: function (pre, ans, forme, lettres) { return { k: "expr", pre: pre, ans: ans, forme: forme || "", lettres: lettres || "x" }; },
    melange: function (t) { t = t.slice(); for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; } return t; },
    r: function (x, d) { var p = Math.pow(10, d === undefined ? 6 : d); return Math.round(x * p) / p; },
    fr: function (x, d) {
      var s = (+(+x).toFixed(d === undefined ? 6 : d)).toString(), neg = s.charAt(0) === "-";
      if (neg) s = s.slice(1);
      var p = s.split("."), e = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      return '<span class="n">' + (neg ? "−" : "") + e + (p[1] ? "," + p[1] : "") + "</span>";
    },
    /* le même, sans balise (pour les figures SVG) */
    t: function (x, d) {
      var s = (+(+x).toFixed(d === undefined ? 6 : d)).toString();
      return s.replace("-", "−").replace(".", ",");
    },
    lire: function (txt) {
      var s = String(txt).replace(/[\s  ]/g, "").replace(/[−–]/g, "-").replace(",", ".").replace(/[a-zA-Zéèêàùôîâ²³°%€]+$/, "");
      s = s.replace(/^\((.*)\)$/, "$1").replace(/^\+/, "");   // « (−5) » et « +5 » acceptés (relatifs)
      if (!/^-?\d+(\.\d+)?$/.test(s) && !/^-?\.\d+$/.test(s)) return null;
      return parseFloat(s);
    },
    nb: function (s) { return String(s).replace(/ ([?!:;»])/g, " $1").replace(/« /g, "« "); },
    G: function (id, txt) { return '<span class="gl" data-t="' + id + '">' + txt + "</span>"; },
    /* trois lettres pour nommer un triangle */
    noms: function () {
      return U.pick(["ABC", "DEF", "EFG", "GHI", "IJK", "KLM", "MNP", "PQR", "RST", "UVW", "LMN", "BCD", "JKL", "STU", "HIJ"]).split("");
    },
    /* une rédaction modèle, ligne par ligne, sur un cahier réglé */
    redac: function (lignes) {
      return '<ol class="redac">' + lignes.map(function (l) { return "<li>" + U.nb(l) + "</li>"; }).join("") + "</ol>";
    }
  };

  /* ---------------- expressions littérales (champs « expr ») ----------------
     Un polynôme est un objet { "xx": 3, "x": 5, "": -2 } pour 3x² + 5x − 2. */
  var X_ = {
    lire: function (txt) {
      var s = String(txt).toLowerCase().replace(/[\s\u00a0\u202f]/g, "").replace(/[−–—]/g, "-").replace(/[×*·⋅]/g, "*").replace(/[÷:]/g, "/").replace(/\^2/g, "²").replace(/,/g, ".");
      if (!s) return { err: "Écris une expression." };
      if (/[a-z)]\d/.test(s)) return { err: "Le nombre s'écrit devant la lettre. Pour un carré, utilise la touche ²." };
      if (/[^0-9a-z.+\-*\/²()]/.test(s)) return { err: "Écris seulement une expression, sans le signe =." };
      var i = 0, faux = {};
      function somme() {
        var l = [], sg = 1;
        if (s[i] === "+" || s[i] === "-") { sg = s[i] === "-" ? -1 : 1; i++; }
        l.push({ s: sg, n: produit() });
        while (s[i] === "+" || s[i] === "-") { sg = s[i] === "-" ? -1 : 1; i++; l.push({ s: sg, n: produit() }); }
        return { t: "somme", l: l };
      }
      function produit() {
        var l = [{ d: false, n: facteur() }];
        while (i < s.length && s[i] !== "+" && s[i] !== "-" && s[i] !== ")") {
          var d = false;
          if (s[i] === "*" || s[i] === "/") { d = s[i] === "/"; i++; }
          l.push({ d: d, n: facteur() });
        }
        return { t: "produit", l: l };
      }
      function facteur() {
        var a, m;
        if (s[i] === "(") { i++; a = somme(); if (s[i] !== ")") throw faux; i++; a = { t: "par", n: a }; }
        else if ((m = /^\d+(\.\d+)?/.exec(s.slice(i)))) { i += m[0].length; a = { t: "nb", v: parseFloat(m[0]) }; }
        else if (/[a-z]/.test(s[i] || "")) a = { t: "let", v: s[i++] };
        else throw faux;
        if (s[i] === "²") { i++; a = { t: "carre", n: a }; }
        return a;
      }
      try { var arbre = somme(); if (i < s.length) throw faux; return { a: arbre, p: X_.poly(arbre), s: s }; }
      catch (e) { if (e !== faux) throw e; return { err: "Je n'arrive pas à lire. Vérifie les signes et les parenthèses." }; }
    },
    fois: function (p, q) {
      var r = {}; Object.keys(p).forEach(function (a) { Object.keys(q).forEach(function (b) { var k = (a + b).split("").sort().join(""); r[k] = (r[k] || 0) + p[a] * q[b]; }); });
      return r;
    },
    poly: function (n) {
      var r = {}, k;
      if (n.t === "nb") return { "": n.v };
      if (n.t === "let") { r[n.v] = 1; return r; }
      if (n.t === "par") return X_.poly(n.n);
      if (n.t === "carre") { r = X_.poly(n.n); return X_.fois(r, r); }
      if (n.t === "somme") { n.l.forEach(function (z) { var p = X_.poly(z.n); for (k in p) r[k] = (r[k] || 0) + z.s * p[k]; }); return r; }
      r = { "": 1 };
      n.l.forEach(function (z) {
        var p = X_.poly(z.n);
        if (z.d) { var c = X_.net(p), kk = Object.keys(c); p = { "": kk.length === 1 && kk[0] === "" ? 1 / c[""] : NaN }; }
        r = X_.fois(r, p);
      });
      return r;
    },
    net: function (p) { var r = {}; for (var k in p) if (!(Math.abs(p[k]) < 1e-9)) r[k] = p[k]; return r; },
    egal: function (p, q) {
      p = X_.net(p); q = X_.net(q);
      var a = Object.keys(p), b = Object.keys(q);
      return a.length === b.length && a.every(function (k) { return k in q && Math.abs(p[k] - q[k]) < 1e-6; });
    },
    /* "" si la réponse est bonne, sinon le message pour l'élève */
    juger: function (txt, f) {
      var e = X_.lire(txt), L = f.lettres || "x";
      if (e.err) return e.err;
      var autre = (e.s.match(/[a-z]/g) || []).filter(function (c) { return L.indexOf(c) < 0; });
      if (autre.length) return "Utilise seulement " + (L.length > 1 ? "les lettres " : "la lettre ") + L.split("").join(" et ") + ".";
      if (X_.egal(e.p, X_.lire(f.ans).p)) return X_.forme(e, f.forme);
      var m = "";
      (f.p || []).forEach(function (p) { if (!m && X_.egal(e.p, X_.lire(p.v).p)) m = p.m; });
      return m || "Ce n'est pas ça. Reprends étape par étape, puis teste avec un nombre.";
    },
    /* "" si l'écriture a la forme demandée, sinon le message */
    forme: function (e, f) {
      var P = X_.net(e.p), nbT = Math.max(1, Object.keys(P).length);
      if (f === "reduit") {
        if (e.s.indexOf("(") >= 0) return "C'est égal, mais il reste une parenthèse.";
        if (/[*\/]/.test(e.s)) return "C'est égal, mais il reste un signe × ou ÷ à faire disparaître.";
        if (e.a.l.length > nbT) return "C'est égal, mais on peut encore réduire.";
        var m = "";
        e.a.l.forEach(function (z) {
          var vu = {};
          z.n.l.forEach(function (x) {
            var y = x.n;
            if (y.t === "nb" && y.v === 1 && z.n.l.length > 1) m = "C'est égal, mais on n'écrit pas le 1 devant une lettre.";
            var c = y.t === "let" ? y.v : y.t === "carre" && y.n.t === "let" ? y.n.v : "";
            if (c) { if (vu[c]) m = "C'est égal, mais " + c + " × " + c + " s'écrit plus court."; vu[c] = 1; }
            else if (y.t === "carre") m = "C'est égal, mais on peut encore réduire.";
          });
        });
        return m;
      }
      if (f === "facto") {
        var pasP = "C'est égal, mais ce n'est pas un produit : sors le facteur commun devant une parenthèse.";
        if (e.a.l.length !== 1) return pasP;
        var par = e.a.l[0].n.l.filter(function (x) { return x.n.t === "par" && X_.net(X_.poly(x.n)) && Object.keys(X_.net(X_.poly(x.n))).length > 1; });
        if (par.length !== 1 || e.a.l[0].n.l.length < 2) return pasP;
        var q = X_.net(X_.poly(par[0].n)), ks = Object.keys(q), g = 0;
        if (par[0].n.n.l.length > ks.length) return "C'est égal, mais réduis la parenthèse.";
        ks.forEach(function (k) { var a = Math.round(Math.abs(q[k])), b = g; while (a) { var t = b % a; b = a; a = t; } g = b; });
        var com = ks[0].split("").some(function (c) { return ks.every(function (k) { return k.indexOf(c) >= 0; }); });
        if (g > 1 || com) return "C'est égal, mais il reste un facteur commun dans la parenthèse.";
      }
      return "";
    }
  };

  /* ---------------- figures (SVG en texte) ---------------- */
  var INK = "#1b2a5e";
  function f1(x) { return (Math.round(x * 10) / 10).toString(); }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k]; }
  function len(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1]); }
  function norm(a) { var l = len(a) || 1; return [a[0] / l, a[1] / l]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function pts(a) { return a.map(function (p) { return f1(p[0]) + "," + f1(p[1]); }).join(" "); }
  var F = {
    INK: INK,
    svg: function (W, H, alt, inner) {
      return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + String(alt).replace(/"/g, "&quot;") + '" xmlns="http://www.w3.org/2000/svg">' + inner + "</svg>";
    },
    T: function (x, y, txt, o) {
      o = o || {};
      var cls = o.c || "fx";
      if (txt === "?") cls += " fx-q";
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (o.a || "middle") + '" dominant-baseline="central" font-size="' + (o.s || 15) + '" class="' + cls + '"' + (o.f ? ' style="fill:' + o.f + '"' : "") + ">" + txt + "</text>";
    },
    L: function (a, b, st, w, extra) {
      return '<line x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '" stroke="' + (st || INK) + '" stroke-width="' + (w || 2.5) + '" ' + (extra || "") + "/>";
    },
    P: function (points, fill, st, w, extra) {
      return '<polygon points="' + pts(points) + '" fill="' + (fill || "#fff") + '" stroke="' + (st || INK) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round" ' + (extra || "") + "/>";
    },
    /* codage de l'angle droit en V (A et B : les deux autres points) */
    D: function (V, A, B, m) {
      m = m || 12;
      var u = norm(sub(A, V)), v = norm(sub(B, V));
      var p1 = add(V, mul(u, m)), p3 = add(V, mul(v, m)), p2 = add(p1, mul(v, m));
      return '<polygon points="' + pts([V, p1, p2, p3]) + '" fill="#ffd23f" stroke="' + INK + '" stroke-width="1.4"/>';
    },
    /* étiquette d'un côté, posée à l'extérieur du triangle (cen = centre du triangle) */
    cote: function (cen, A, B, txt, s) {
      if (!txt) return "";
      var mid = mul(add(A, B), 0.5), d = norm(sub(mid, cen));
      var anc = d[0] > 0.35 ? "start" : (d[0] < -0.35 ? "end" : "middle");
      var pos = add(mid, [d[0] * 9, d[1] * (anc === "middle" ? 15 : 10)]);
      return F.T(pos[0], pos[1], txt, { a: anc, s: s || 15, c: txt === "?" ? "fx" : "fx fx-l" });
    },
    /* place des points (coordonnées libres) dans un cadre W × H */
    cadrer: function (all, W, H, pad, max) {
      var xs = all.map(function (p) { return p[0]; }), ys = all.map(function (p) { return p[1]; });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var bw = (x1 - x0) || 1, bh = (y1 - y0) || 1;
      var sc = Math.min((W - 2 * pad) / bw, (H - 2 * pad) / bh);
      if (max) sc = Math.min(sc, max);
      var ox = (W - bw * sc) / 2 - x0 * sc, oy = (H - bh * sc) / 2 - y0 * sc;
      return function (p) { return [p[0] * sc + ox, p[1] * sc + oy]; };
    },
    /* Triangle rectangle en R ; RP = a, RQ = b (proportions du dessin). th = direction de [RP] en degrés,
       s = 1 ou −1 (sens), n = [R, P, Q] (noms), lab = { RP, RQ, PQ } (étiquettes), carres = [aire RP, aire RQ, aire PQ] */
    tri: function (o) {
      var W = o.W || 280, H = o.H || 210, n = o.n, t = (o.th || 0) * Math.PI / 180, s = o.s || 1;
      var R = [0, 0], P = [o.a * Math.cos(t), o.a * Math.sin(t)], Q = [-o.b * s * Math.sin(t), o.b * s * Math.cos(t)];
      var all = [R, P, Q], sq = null;
      function carre(U1, V1, Wp) {
        var e = sub(V1, U1), Ls = len(e), nn = norm([-e[1], e[0]]);
        if (dot(nn, sub(mul(add(U1, V1), 0.5), Wp)) < 0) nn = mul(nn, -1);
        var off = mul(nn, Ls);
        return [U1, V1, add(V1, off), add(U1, off)];
      }
      if (o.carres) { sq = [carre(R, P, Q), carre(R, Q, P), carre(P, Q, R)]; sq.forEach(function (c) { all = all.concat(c); }); }
      var f = F.cadrer(all, W, H, o.carres ? 10 : 36, o.max || 26);
      var r = f(R), p = f(P), q = f(Q), cen = [(r[0] + p[0] + q[0]) / 3, (r[1] + p[1] + q[1]) / 3], out = "";
      if (sq) {
        var cols = [["#fdeeea", "#e4553f"], ["#fff6d6", "#e0ae1b"], ["#e8f6ee", "#3fa766"]];
        sq.forEach(function (c, i) {
          var z = c.map(f), ctr = [(z[0][0] + z[2][0]) / 2, (z[0][1] + z[2][1]) / 2];
          out += F.P(z, cols[i][0], cols[i][1], 2.2) + F.T(ctr[0], ctr[1], o.carres[i], { s: 15, c: o.carres[i] === "?" ? "fx" : "fx fx-l" });
        });
      }
      out += F.P([r, p, q], o.fond || "#fff") + F.D(r, p, q);
      if (n) [[r, n[0]], [p, n[1]], [q, n[2]]].forEach(function (x) {
        var pos = add(x[0], mul(norm(sub(x[0], cen)), 15));
        out += F.T(pos[0], pos[1], x[1], { s: 18, c: "fx fx-pt" });
      });
      var lab = o.lab || {};
      if (!sq) out += F.cote(cen, r, p, lab.RP) + F.cote(cen, r, q, lab.RQ) + F.cote(cen, p, q, lab.PQ);
      return F.svg(W, H, o.alt || "Triangle rectangle", out);
    },
    /* rectangle ABCD (noms n) avec la diagonale [AC] ; lab = { L, l, d } */
    rect: function (o) {
      var W = o.W || 300, H = o.H || 200, n = o.n || ["A", "B", "C", "D"], k = Math.min((W - 110) / o.L, (H - 70) / o.l);
      var w = o.L * k, h = o.l * k, x0 = (W - w) / 2 - 10, y0 = (H - h) / 2;
      var A = [x0, y0], B = [x0 + w, y0], C = [x0 + w, y0 + h], D = [x0, y0 + h], out = "";
      out += F.P([A, B, C, D], o.fond || "#f3f7fe") + F.L(A, C, "#c2571a", 3, 'stroke-dasharray="7 5"') + F.D(B, A, C);
      out += F.T(A[0] - 13, A[1] - 11, n[0], { s: 18, c: "fx fx-pt" }) + F.T(B[0] + 13, B[1] - 11, n[1], { s: 18, c: "fx fx-pt" }) + F.T(C[0] + 13, C[1] + 12, n[2], { s: 18, c: "fx fx-pt" }) + F.T(D[0] - 13, D[1] + 12, n[3], { s: 18, c: "fx fx-pt" });
      var lab = o.lab || {};
      if (lab.L) out += F.T((A[0] + B[0]) / 2, A[1] - 13, lab.L, { c: lab.L === "?" ? "fx" : "fx fx-l" });
      if (lab.l) out += F.T(B[0] + 10, (B[1] + C[1]) / 2, lab.l, { a: "start", c: lab.l === "?" ? "fx" : "fx fx-l" });
      if (lab.d) {
        var m = mul(add(A, C), 0.5), nn = norm([-(C[1] - A[1]), C[0] - A[0]]);
        out += '<rect x="' + f1(m[0] + nn[0] * 4 - 30) + '" y="' + f1(m[1] + nn[1] * 4 - 11) + '" width="60" height="22" rx="6" fill="#fff" opacity=".92"/>' + F.T(m[0] + nn[0] * 4, m[1] + nn[1] * 4, lab.d, { f: "#c2571a" });
      }
      return F.svg(W, H, o.alt || "Rectangle et sa diagonale", out);
    }
  };

  /* ---------------- la ceinture dessinée ---------------- */
  function ceinture(k, cls) {
    var c = CEIN[k];
    return '<svg class="' + (cls || "ceint") + '" viewBox="0 0 64 40" aria-hidden="true">' +
      '<path d="M3 12h58v11H3z" fill="' + c.c + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M29 18l-9 19 7 2 6-15zM35 18l9 19-7 2-6-15z" fill="' + c.c + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<rect x="26" y="9" width="12" height="17" rx="3" fill="' + c.c + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      (k === 4 ? '<path d="M3 17.5h23M38 17.5h23" stroke="#ffd23f" stroke-width="1.3"/>' : "") +
      "</svg>";
  }

  /* ---------------- état sur l'appareil (via assets/ascension.js) ---------------- */
  var A = window.ASC;
  function lireEtat() {
    if (A && A.lireCeintures) return A.lireCeintures();
    var o = null; try { o = JSON.parse(localStorage.getItem("maths-ceintures") || "null"); } catch (e) {}
    if (!o || o.v !== 1) o = { v: 1, cein: {}, ok: {} };
    o.cein = o.cein || {}; o.ok = o.ok || {}; return o;
  }
  function ecrireEtat(o) {
    if (A && A.ecrireCeintures) A.ecrireCeintures(o);
    else try { localStorage.setItem("maths-ceintures", JSON.stringify(o)); } catch (e) {}
  }
  function aCeinture(ch, k) { return !!((lireEtat().cein[ch] | 0) & (1 << k)); }
  function nbReussis(ch, k) {
    var ok = lireEtat().ok[ch] || {}, n = 0;
    (CH[ch] ? CH[ch].exos : []).forEach(function (e) { if (e.c === k && ok[e.id]) n++; });
    return n;
  }
  function estReussi(ch, id) { var ok = lireEtat().ok[ch] || {}; return !!ok[id]; }
  function estVu(ch, id) { var v = (lireEtat().vu || {})[ch] || {}; return !!v[id]; }
  function marquer(ch, id, quoi) {
    var o = lireEtat();
    o[quoi] = o[quoi] || {}; o[quoi][ch] = o[quoi][ch] || {}; o[quoi][ch][id] = 1;
    ecrireEtat(o);
  }

  /* ---------------- chapitres ---------------- */
  var CH = {};
  function chapitre(id, def) { CH[id] = def; }

  /* ---------------- la page ---------------- */
  /* DÉFI DE LA SEMAINE : 5 exercices des anciens chapitres (tous ceux qui sont ouverts, sauf le dernier), un par ceinture,
     les mêmes pour toute la classe (les nombres changent d'un élève à l'autre), nouveaux chaque lundi. Mémoire et points : ascension.js.
     Seulement des exercices à valeurs au hasard et vérifiés ici : un exercice déjà réussi redevient un vrai exercice. */
  var CFG, VISIBLES = [], BIENTOT = [], LISTE = [], ROOT, F_ETAT = { ch: "", b: -1, n: 4, hasard: null, defi: -1 };
  var CARTES = {};   // cartes affichées : clé → état de la carte
  var DERNIER = {};  // dernier nombre de réussis affiché par chapitre:ceinture (pour animer la case qui se remplit)

  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function Ch(id) { for (var i = 0; i < VISIBLES.length; i++) if (VISIBLES[i].id === id) return VISIBLES[i]; return null; }
  function nomCourt(c) { return "Ch. " + c.num; }
  function titreCourt(c) { return c.court || c.titre; }

  function lancer(cfg) {
    CFG = cfg;
    ROOT = document.getElementById(cfg.el || "exos");
    var S = window.SITE, niv = null;
    if (S) S.niveaux.forEach(function (n) { if (n.id === cfg.niveau) niv = n; });
    var ouverts = niv ? niv.chapitres.map(function (c) { return c.id; }) : null;
    var aCharger = [];
    (cfg.chapitres || []).forEach(function (c) {
      var cat = niv ? niv.chapitres.filter(function (x) { return x.id === c.id; })[0] : null;
      if (ouverts && ouverts.indexOf(c.id) === -1) return;           // chapitre réservé (mot de passe) : absent de la page
      var info = { id: c.id, num: cat ? cat.num : c.num, titre: cat ? cat.titre.replace(/ \(réservé\)$/, "") : c.titre, court: c.court, pret: !!c.pret, prive: !!(cat && cat.prive) };
      if (info.pret) { VISIBLES.push(info); aCharger.push(c.id); } else BIENTOT.push(info);
    });
    try { var f = JSON.parse(sessionStorage.getItem("exos-filtres-" + cfg.niveau) || "null"); if (f) { F_ETAT.ch = f.ch || ""; F_ETAT.b = typeof f.b === "number" ? f.b : -1; F_ETAT.defi = f.d >= 0 && f.d < 5 ? f.d : -1; } } catch (e) {}
    /* lien « Exercices » d'un chapitre du site : …/4e-exercices/index.html#4e-ch4 ouvre directement ce chapitre */
    var vise = location.hash.slice(1);
    if (VISIBLES.some(function (c) { return c.id === vise; })) {
      F_ETAT.ch = vise; F_ETAT.b = -1; F_ETAT.defi = -1; sauverFiltres();
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    }
    var i = 0;
    (function suivant() {
      if (i >= aCharger.length) { pret(); return; }
      var id = aCharger[i++];
      if (CH[id]) { suivant(); return; }               // déjà chargé (fichier inclus dans la page)
      var s = document.createElement("script");
      s.src = (cfg.racine || "../../") + "assets/exercices/" + id + ".js?v=" + (cfg.version || "1");
      s.onload = suivant;
      s.onerror = function () { VISIBLES = VISIBLES.filter(function (c) { return c.id !== id; }); suivant(); };
      document.body.appendChild(s);
    })();
  }

  function pret() {
    VISIBLES = VISIBLES.filter(function (c) { return CH[c.id] && CH[c.id].exos.length; });
    if (!VISIBLES.length) { ROOT.innerHTML = '<p class="vide">Pas encore d\'exercice ici.</p>'; return; }
    /* rien n'est choisi à l'arrivée : l'élève prend un chapitre, puis une ceinture, et les exercices apparaissent */
    if (!Ch(F_ETAT.ch)) { F_ETAT.ch = VISIBLES.length === 1 ? VISIBLES[0].id : ""; F_ETAT.b = -1; }
    if (F_ETAT.b >= CEIN.length) F_ETAT.b = -1;
    ROOT.innerHTML =
      (window.AVA ? '<section class="profil" id="profil" aria-label="Mon avatar"></section>' : "") +
      '<section class="defi" id="defi" aria-label="Défi de la semaine"></section>' +
      '<section class="panneau" id="choix" aria-label="Choisir les exercices"></section>' +
      '<div class="liste" id="liste" aria-live="polite"></div>' +
      '<details class="sauv" id="sauv"></details>';
    if (window.AVA) window.AVA.rendreBarre(document.getElementById("profil"));
    preparerDefi(); rendreTableau(); rendreListe(); rendreSauvegarde(); codeScanne();
  }
  function sauverFiltres() { try { sessionStorage.setItem("exos-filtres-" + CFG.niveau, JSON.stringify({ ch: F_ETAT.ch, b: F_ETAT.b, d: F_ETAT.defi })); } catch (e) {} }
  function choisir(ch, b) {
    if (ch !== F_ETAT.ch) { F_ETAT.ch = ch; F_ETAT.b = -1; }
    if (b != null) F_ETAT.b = b;
    F_ETAT.n = 4; F_ETAT.hasard = null; F_ETAT.defi = -1; sauverFiltres(); rendreTableau(); rendreListe();
  }

  /* --- le défi de la semaine --- */
  var DEFI = null;                                     // { s: semaine, ex: [5 clés « chapitre:exercice »] } ou null
  function exoDe(cle) {
    var q = String(cle).split(":"), c = Ch(q[0]), x = null;
    if (c) CH[c.id].exos.forEach(function (e, i) { if (e.id === q[1]) x = { ch: c.id, e: e, i: i, num: c.num }; });
    return x;
  }
  function tirage(s) {
    /* un chapitre sous code ne compte pas, même quand le professeur l'a ouvert pour lui */
    var L = VISIBLES.filter(function (c) { return !c.prive; }).slice(0, -1), n = L.length;
    if (n < 3) return null;
    var ex = CEIN.map(function (b, k) {
      /* chaque semaine, tout se décale d'un chapitre ; un même chapitre ne retrouve la même ceinture que n semaines plus tard, avec l'exercice suivant */
      var c = L[(s + k) % n], t = CH[c.id].exos.filter(function (e) { return e.c === k && e.gen && !e.cahier; });
      return t.length ? c.id + ":" + t[(Math.floor(s / Math.min(n, 5)) + 2 * c.num + 3 * k) % t.length].id : "";
    });
    return ex.every(Boolean) ? ex : null;
  }
  function preparerDefi() {
    DEFI = null;
    if (!A || !A.lireDefi) return;
    var o = A.lireDefi(), s = A.semaineDefi();
    /* la liste de la semaine est figée sur l'appareil : elle ne change pas si un chapitre ouvre en cours de semaine */
    if (o.s !== s || o.ex.length !== 5 || !o.ex.every(exoDe)) {
      var ex = tirage(s);
      if (!ex) { F_ETAT.defi = -1; return; }
      o.s = s; o.ex = ex; A.ecrireDefi(o);
    }
    DEFI = { s: s, ex: o.ex };
  }
  function masqueDefi() { return DEFI ? A.lireDefi().m[DEFI.s] | 0 : 0; }
  function marcheFaite(k) { return !!(masqueDefi() & (1 << k)); }
  function marcheLibre(k) { for (var i = 1; i <= 5; i++) if (!marcheFaite((k + i) % 5)) return (k + i) % 5; return -1; }
  function allerMarche(k) {
    F_ETAT.defi = k; F_ETAT.hasard = null; sauverFiltres(); rendreTableau(); rendreListe();
    document.getElementById("defi").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function resteDefi() {
    var j = new Date().getDay(); j = j ? 8 - j : 1;    // 7 le lundi, 1 le dimanche
    return j === 1 ? "Dernier jour !" : "Encore " + j + " jours";
  }
  var AVA_DEFI = "";                                    // apparence dessinée dans l'escalier (redessinée seulement si elle change)
  function rendreDefi() {
    var z = document.getElementById("defi"); if (!z) return;
    /* visible à l'arrivée et pendant le défi ; caché dès qu'un chapitre est choisi */
    z.hidden = !DEFI || (F_ETAT.defi < 0 && !!F_ETAT.ch);
    if (z.hidden) return;
    var k0 = F_ETAT.defi, m = masqueDefi(), fini = m === 31, ouvert = k0 >= 0, n = 0, i;
    for (i = 0; i < 5; i++) if (m & (1 << i)) n++;
    z.classList.toggle("ouvert", ouvert);
    if (!z.firstChild) {
      z.innerHTML = '<div class="d-tete"><h2>Défi de la semaine</h2><span class="d-reste"></span></div><div class="d-scene"><span class="d-prix" aria-hidden="true">+25</span><div class="d-ava" aria-hidden="true"></div><div class="d-marches"></div></div><div class="d-pied"><p></p><button type="button"></button></div>';
      z.querySelector(".d-marches").innerHTML = CEIN.map(function (b, k) { return '<button type="button" class="d-m" data-k="' + k + '" style="--bc:' + b.c + ";--bf:" + b.f + '"><span></span></button>'; }).join("");
      Array.prototype.forEach.call(z.querySelectorAll(".d-m"), function (bt) { bt.addEventListener("click", function () { allerMarche(+bt.getAttribute("data-k")); }); });
      z.querySelector(".d-pied button").addEventListener("click", function () { if (F_ETAT.defi >= 0) choisir(""); else allerMarche(marcheLibre(4) < 0 ? 0 : marcheLibre(4)); });
    }
    z.querySelector(".d-reste").textContent = fini ? "Réussi ✓" : resteDefi();
    Array.prototype.forEach.call(z.querySelectorAll(".d-m"), function (bt, k) {
      var f = marcheFaite(k), x = exoDe(DEFI.ex[k]);
      bt.classList.toggle("faite", f); bt.classList.toggle("ici", k === k0);
      bt.firstChild.textContent = f ? "✓" : k + 1;
      bt.setAttribute("aria-label", "Marche " + (k + 1) + ", chapitre " + x.num + (f ? ", réussie" : ""));
      if (k === k0) bt.setAttribute("aria-current", "step"); else bt.removeAttribute("aria-current");
    });
    /* l'avatar : au pied de l'escalier au départ, sur la marche choisie pendant le défi, en haut quand tout est réussi */
    var av = z.querySelector(".d-ava"), pos = ouvert ? k0 : fini ? 4 : n ? marcheLibre(4) - 1 : -1;
    z.querySelector(".d-prix").hidden = fini || pos === 4;
    if (window.AVA) {
      var c = window.AVA.cfgDe(window.AVA.lire()), cle; c.cadre = c.effet = c.socle = ""; if (fini) c.pose = "victoire";
      cle = JSON.stringify(c);
      if (cle !== AVA_DEFI) { AVA_DEFI = cle; av.innerHTML = window.AVA.dessiner(c, { cls: "ava", sansFond: true, vb: [-30, 0, 300, 480] }); }
    }
    if (av.style.getPropertyValue("--p") !== String(pos)) {
      var avant = av.style.getPropertyValue("--p"); av.style.setProperty("--p", pos);
      if (avant !== "") { av.classList.remove("saute"); void av.offsetWidth; av.classList.add("saute"); }
    }
    z.querySelector(".d-pied p").innerHTML = fini ? "<b>Bravo !</b> Nouveau défi lundi."
      : ouvert || n ? "<b>" + n + "/5</b> réussi" + (n > 1 ? "s" : "") : "5 exercices des anciens chapitres.<br><b>10 points</b> chacun, <b>+25</b> si tu réussis les cinq.";
    var bt = z.querySelector(".d-pied button");
    bt.textContent = ouvert ? "← Les chapitres" : fini ? "Revoir" : n ? "Continuer" : "Relever le défi";
    bt.className = ouvert || fini ? "d-sortir" : "d-go";
  }
  /* défi terminé : l'avatar danse */
  function feterDefi(pts) {
    var v = el('<div class="voile-cein" role="dialog" aria-modal="true" aria-labelledby="df-t"><div class="gagne d-fin">' +
      '<h2 id="df-t">Défi réussi !</h2><div class="d-danse"></div>' +
      '<p class="g-bonus">' + pts + " points avec ce défi</p><p>Prochain défi : lundi.</p>" +
      '<div class="actions"><button type="button" class="b-verif">Trop bien !</button></div></div></div>');
    document.body.appendChild(v);
    function fin() { v.remove(); document.removeEventListener("keydown", touche); var x = document.querySelector("#defi .d-pied button"); if (x) x.focus({ preventScroll: true }); }
    function touche(ev) { if (ev.key === "Escape") fin(); }
    document.addEventListener("keydown", touche);
    v.querySelector("button").addEventListener("click", fin);
    v.addEventListener("click", function (ev) { if (ev.target === v) fin(); });
    if (window.AVA) {
      var c = window.AVA.cfgDe(window.AVA.lire()), d = v.querySelector(".d-danse");
      d.innerHTML = window.AVA.dessiner(c, { cls: "ava geant" });
      setTimeout(function () { if (d.isConnected) window.AVA.danser(d, c, window.AVA.danseChoisie(), 4); }, 350);
    }
    setTimeout(function () { var b = v.querySelector("button"); if (b) b.focus({ preventScroll: true }); }, 50);
  }

  /* --- le panneau de choix : chapitre, puis ceintures (qui montrent aussi la progression) --- */
  function rendreTableau() {
    var t = document.getElementById("choix"); if (!t) return;
    rendreDefi(); t.hidden = F_ETAT.defi >= 0;
    var ch = F_ETAT.ch, h = "", bCh;
    t.classList.remove("p-noire"); t.style.removeProperty("--bc"); t.style.removeProperty("--teinte");
    /* étape 1 : les chapitres, chacun avec sa couleur et son dessin */
    if (!ch) {
      t.innerHTML = '<h2>Choisis un chapitre</h2><div class="c-chap" role="group" aria-label="Chapitre">' + VISIBLES.map(function (c) {
        var won = CEIN.map(function (b, k) { return aCeinture(c.id, k) ? '<i style="background:' + b.c + '"></i>' : ""; }).join("");
        return '<button type="button" class="chapi" style="' + couleurs(c) + '" data-ch="' + c.id + '">' + dessin(c) + "<span><b>" + nomCourt(c) + "</b>" + esc(titreCourt(c)) +
          (won ? '<em role="img" aria-label="' + (won.split("<i").length - 1) + ' ceinture(s) gagnée(s)">' + won + "</em>" : "") + "</span></button>";
      }).join("") + "</div>";
      Array.prototype.forEach.call(t.querySelectorAll("[data-ch]"), function (bt) { bt.addEventListener("click", function () { choisir(bt.getAttribute("data-ch")); t.scrollIntoView({ block: "nearest" }); var x = t.querySelector(".tuile"); if (x) x.focus({ preventScroll: true }); }); });
      return;
    }
    /* étape 2 : le chapitre choisi tient sur une ligne, les ceintures arrivent dessous */
    h += '<div class="c-choisi" style="' + couleurs(Ch(ch)) + '">' + dessin(Ch(ch)) + "<span><b>" + nomCourt(Ch(ch)) + "</b>" + esc(titreCourt(Ch(ch))) + "</span>" +
      (VISIBLES.length > 1 ? '<button type="button" id="b-chap">Changer</button>' : "") + "</div>";
    if (F_ETAT.b < 0) h += "<h2>Choisis une ceinture</h2>";
    h += '<div class="c-cein" role="group" aria-label="Ceinture">';
    CEIN.forEach(function (b, k) {
      var tot = CH[ch].exos.filter(function (e) { return e.c === k; }).length;
      if (!tot) return;
      var g = aCeinture(ch, k), n = Math.min(POUR, nbReussis(ch, k)), on = F_ETAT.b === k;
      h += '<button type="button" class="tuile' + (on ? " on" : "") + (g ? " gagnee" : "") + '" style="--tc:' + (k ? b.c : "#aab3cc") + ";--tt:" + TEINTE[k] + '" data-b="' + k + '" aria-pressed="' + on + '" aria-label="Ceinture ' + b.nom + " : " + (g ? "gagnée" : n + " sur " + POUR) + '">' +
        ceinture(k) + '<span class="t-nom">' + (k === 4 ? "⚡ Défi" : b.nom) + '</span><span class="t-n">' + (g ? "✓" : n + "/" + POUR) + "</span></button>";
    });
    h += "</div>";
    var hasard = '<button type="button" class="hasard" id="b-hasard" title="Un exercice du chapitre, au hasard">🎲 Au hasard</button>';
    if (F_ETAT.b < 0) { t.innerHTML = h + '<div class="c-pied c-seul">' + hasard + "</div>"; lierPanneau(t); return; }
    /* étape 3 : la ceinture est choisie, les exercices sont affichés sous le panneau */
    var k0 = F_ETAT.b, g0 = aCeinture(ch, k0), n0 = g0 ? POUR : Math.min(POUR, nbReussis(ch, k0)), cle0 = ch + ":" + k0;
    var neuf = DERNIER[cle0] != null && n0 > DERNIER[cle0] ? n0 - 1 : -1;
    DERNIER[cle0] = n0;
    var jauge = '<div class="jauge" aria-hidden="true">';
    for (var i = 0; i < POUR; i++) jauge += '<span class="' + (i < n0 ? "plein" : "") + (i === neuf ? " neuf" : "") + '"></span>';
    jauge += "</div>";
    var txt = g0 ? "<b>Ceinture " + CEIN[k0].nom + " gagnée ✓</b> Tu peux continuer à t'entraîner."
      : "<b>Encore " + (POUR - n0) + " à réussir</b> <span>sans ouvrir la correction</span>";
    h += '<div class="c-pied"><div class="c-prog">' + jauge + "<p>" + txt + "</p></div>" +
      hasard + "</div>";
    t.innerHTML = h;
    t.style.setProperty("--bc", k0 === 0 ? "#aab3cc" : CEIN[k0].c); t.style.setProperty("--teinte", TEINTE[k0]);
    t.classList.toggle("p-noire", k0 === 4);
    lierPanneau(t);
  }
  function lierPanneau(t) {
    Array.prototype.forEach.call(t.querySelectorAll("[data-b]"), function (bt) { bt.addEventListener("click", function () { choisir(F_ETAT.ch, +bt.getAttribute("data-b")); var x = document.querySelector('#choix [data-b="' + F_ETAT.b + '"]'); if (x) x.focus({ preventScroll: true }); }); });
    var bo = document.getElementById("b-chap");
    if (bo) bo.addEventListener("click", function () { choisir(""); document.getElementById("choix").scrollIntoView({ block: "nearest" }); });
    document.getElementById("b-hasard").addEventListener("click", tirerHasard);
  }
  /* couleur d'un chapitre [vive, claire], dans l'ordre des numéros ; dessin repris de assets/illustrations.js */
  var COUL = [["#E8700F", "#ffe3c9"], ["#0F9562", "#cdf3e0"], ["#1F7AE0", "#d5e7ff"], ["#D6336C", "#ffdbe7"], ["#6E4FE0", "#e4dcff"], ["#0B8FA3", "#cdf1f6"], ["#C98A00", "#ffefb8"], ["#C2410C", "#ffdccd"]];
  function couleurs(c) { var x = COUL[((c.num || 1) - 1) % COUL.length]; return "--c:" + x[0] + ";--cc:" + x[1]; }
  function dessin(c) { return window.ILLU && window.ILLU[c.id] ? '<span class="illu">' + window.ILLU[c.id] + "</span>" : ""; }
  function rendreFiltres() { rendreTableau(); }

  function filtrer() {
    var l = [], c = Ch(F_ETAT.ch);
    if (c) CH[c.id].exos.forEach(function (e, i) { if (e.c === F_ETAT.b) l.push({ ch: c.id, e: e, i: i, num: c.num }); });
    return l;
  }

  /* au hasard : dans tout le chapitre choisi, en priorité un exercice pas encore réussi */
  function tirerHasard() {
    var c = Ch(F_ETAT.ch); if (!c) return;
    var l = CH[c.id].exos.map(function (e, i) { return { ch: c.id, e: e, i: i, num: c.num }; });
    var autre = function (x) { return !F_ETAT.hasard || F_ETAT.hasard !== x.ch + ":" + x.e.id; };
    var pas = l.filter(function (x) { return !estReussi(x.ch, x.e.id) && autre(x); });
    var pool = pas.length ? pas : l.filter(autre);
    if (!pool.length) pool = l;
    var x = U.pick(pool);
    F_ETAT.hasard = x.ch + ":" + x.e.id;
    rendreListe();
    document.getElementById("liste").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function rendreListe() {
    var L = document.getElementById("liste"), l = filtrer();
    LISTE = l; CARTES = {};
    L.innerHTML = "";
    if (F_ETAT.defi >= 0 && DEFI) {
      var xd = exoDe(DEFI.ex[F_ETAT.defi]); xd.defi = F_ETAT.defi;
      L.appendChild(carte(xd)); lierGlossaire(L);
      return;
    }
    if (F_ETAT.hasard) {
      var c = Ch(F_ETAT.ch), x = null;
      if (c) CH[c.id].exos.forEach(function (e, i) { if (c.id + ":" + e.id === F_ETAT.hasard) x = { ch: c.id, e: e, i: i, num: c.num, hasard: true }; });
      if (x) {
        L.appendChild(el('<div class="bandeau-hasard"><button type="button" id="h-autre">🎲 Un autre</button><button type="button" id="h-liste">← Retour à la liste</button></div>'));
        L.appendChild(carte(x));
        document.getElementById("h-autre").addEventListener("click", tirerHasard);
        document.getElementById("h-liste").addEventListener("click", function () { F_ETAT.hasard = null; rendreListe(); });
        lierGlossaire(L);
        return;
      }
      F_ETAT.hasard = null;
    }
    if (F_ETAT.b < 0 || !F_ETAT.ch) return;                     // pas encore de ceinture choisie : aucun exercice affiché
    if (!l.length) { L.appendChild(el('<p class="vide">Pas encore d\'exercice ici.</p>')); return; }
    var nb = Math.min(F_ETAT.n, l.length);
    l.slice(0, nb).forEach(function (x) { L.appendChild(carte(x)); });
    if (nb < l.length) {
      var plus = el('<button type="button" class="plus"></button>');
      var maj = function () { var r = l.length - F_ETAT.n; plus.textContent = "Voir la suite (" + r + ")"; };
      maj();
      plus.addEventListener("click", function () {
        var avant = F_ETAT.n; F_ETAT.n = l.length; plus.remove();
        l.slice(avant).forEach(function (y) { L.appendChild(carte(y)); });
        lierGlossaire(L);
      });
      L.appendChild(plus);
    }
    lierGlossaire(L);
  }
  function lierGlossaire(root) { if (window.GLOSSAIRE && window.GLOSSAIRE.lier) window.GLOSSAIRE.lier(root); }

  /* --- une carte d'exercice --- */
  function instance(e) {
    if (e.gen) return e.gen(U, F);
    return { enonce: e.enonce, fig: typeof e.fig === "function" ? e.fig(U, F) : e.fig, champs: e.champs, indice: e.indice, correction: e.correction };
  }

  function carte(x) {
    var e = x.e, ch = x.ch, c = Ch(ch), b = CEIN[e.c], st = { x: x, d: instance(e), vu: false };
    var cle = ch + ":" + e.id;
    CARTES[cle] = st;
    var node = el('<article class="exo' + (e.c === 4 ? " exo-noire" : "") + '" style="--bc:' + b.c + ";--teinte:" + TEINTE[e.c] + '" data-cle="' + cle + '"></article>');
    st.node = node;
    remplir(st);
    return node;
  }

  function etiquette(st) {
    var e = st.x.e, ch = st.x.ch;
    if (st.x.defi != null) return '<span class="badge ' + (marcheFaite(st.x.defi) ? 'ok">✓ Réussi' : 'd-ch">Chapitre ' + st.x.num) + "</span>";
    if (estReussi(ch, e.id)) return '<span class="badge ok">✓ Réussi</span>';
    if (e.cahier) return '<span class="badge cahier">✏️ Cahier</span>';
    return "";
  }

  function remplir(st) {
    var e = st.x.e, ch = st.x.ch, c = Ch(ch), b = CEIN[e.c], d = st.d, node = st.node;
    st.vu = !e.gen && estVu(ch, e.id);
    var h = '<header class="exo-h">' + (st.x.hasard || st.x.defi != null ? ceinture(e.c, "ceint mini") : "") + '<h3>' + U.nb(e.titre) + "</h3>" + etiquette(st) +
      (e.gen ? '<button type="button" class="b-new" title="Le même exercice avec d\'autres nombres" aria-label="Autres nombres">🎲</button>' : "") + "</header>";
    h += '<div class="exo-corps' + (d.fig ? " a-fig" : "") + '"><div class="exo-texte">' + U.nb(d.enonce || "") + "</div>" + (d.fig ? '<figure class="exo-fig">' + d.fig + "</figure>" : "") + "</div>";
    if (d.champs) {
      if (e.cahier) h += '<p class="consigne-cahier">Rédige dans ton cahier, puis note tes résultats ici.</p>';
      h += '<div class="champs">';
      d.champs.forEach(function (f, i) {
        if (f.k === "num") {
          h += '<div class="champ" data-i="' + i + '"><label><span class="pre">' + U.nb(f.pre || "") + '</span><input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="' + esc((f.pre || "Réponse").replace(/<[^>]+>/g, "")) + '"><span class="post">' + (f.post || "") + '</span></label><span class="retour" role="status"></span></div>';
        } else if (f.k === "expr") {
          h += '<div class="champ expr" data-i="' + i + '"><label><span class="pre">' + U.nb(f.pre || "") + '</span><input type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="' + esc((f.pre || "Réponse").replace(/<[^>]+>/g, "")) + '"><span class="post">' + (f.post || "") + '</span></label><span class="retour" role="status"></span></div>';
        } else if (f.k === "choix") {
          h += '<div class="champ choix" data-i="' + i + '">' + (f.q ? '<p class="q">' + U.nb(f.q) + "</p>" : "") + '<div class="opts">' +
            f.o.map(function (o, j) { return '<button type="button" class="opt" data-j="' + j + '" aria-pressed="false">' + U.nb(o.t) + "</button>"; }).join("") +
            '</div><span class="retour" role="status"></span></div>';
        }
      });
      h += "</div>";
      var lx = {}; d.champs.forEach(function (f) { if (f.k === "expr") (f.lettres || "x").split("").forEach(function (c) { lx[c] = 1; }); });
      if (Object.keys(lx).length) h += '<div class="touches" role="group" aria-label="Touches pour écrire l\'expression">' + Object.keys(lx).concat(["²", "(", ")", "+", "−"]).map(function (c) {
        return '<button type="button" data-t="' + c + '" aria-label="' + (c === "²" ? "au carré" : c) + '">' + (/[a-z]/.test(c) ? "<i>" + c + "</i>" : c) + "</button>"; }).join("") + "</div>";
    }
    h += '<div class="actions">' +
      (d.champs ? '<button type="button" class="b-verif">Vérifier</button>' : "") +
      (d.indice ? '<button type="button" class="b-ind">💡 Indice</button>' : "") +
      '<button type="button" class="b-cor">Correction</button>' +
      "</div>";
    h += '<div class="msg" role="status" aria-live="polite"></div>';
    if (d.indice) h += '<div class="indice" hidden><b>Indice</b> ' + U.nb(d.indice) + "</div>";
    h += '<div class="correction" hidden><div class="cor-t">Correction</div>' + U.nb(d.correction || "") + "</div>";
    node.innerHTML = h;
    node.classList.toggle("reussi", st.x.defi != null ? marcheFaite(st.x.defi) : estReussi(ch, e.id));

    Array.prototype.forEach.call(node.querySelectorAll(".champ.choix"), function (cz) {
      Array.prototype.forEach.call(cz.querySelectorAll(".opt"), function (o) {
        o.addEventListener("click", function () {
          Array.prototype.forEach.call(cz.querySelectorAll(".opt"), function (z) { z.setAttribute("aria-pressed", "false"); z.classList.remove("ok", "ko"); });
          o.setAttribute("aria-pressed", "true");
          cz.querySelector(".retour").textContent = ""; cz.classList.remove("ok", "ko");
        });
      });
    });
    Array.prototype.forEach.call(node.querySelectorAll("input"), function (inp) {
      inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter") { ev.preventDefault(); verifier(st); } });
      inp.addEventListener("input", function () { var cz = inp.closest(".champ"); cz.classList.remove("ok", "ko"); cz.querySelector(".retour").textContent = ""; });
    });
    /* touches : elles écrivent dans le dernier champ « expr » touché, sans fermer le clavier du téléphone */
    var cible = node.querySelector(".champ.expr input");
    Array.prototype.forEach.call(node.querySelectorAll(".champ.expr input"), function (inp) { inp.addEventListener("focus", function () { cible = inp; }); });
    Array.prototype.forEach.call(node.querySelectorAll(".touches button"), function (bt) {
      bt.addEventListener("pointerdown", function (ev) { ev.preventDefault(); });
      bt.addEventListener("mousedown", function (ev) { ev.preventDefault(); });
      bt.addEventListener("click", function () {
        var c = bt.getAttribute("data-t"), a = cible.selectionStart, b = cible.selectionEnd;
        if (a == null) a = b = cible.value.length;
        cible.value = cible.value.slice(0, a) + c + cible.value.slice(b);
        cible.focus(); cible.setSelectionRange(a + 1, a + 1);
        cible.dispatchEvent(new Event("input", { bubbles: true }));
      });
    });
    var bv = node.querySelector(".b-verif"); if (bv) bv.addEventListener("click", function () { verifier(st); });
    var bi = node.querySelector(".b-ind");
    if (bi) bi.addEventListener("click", function () { var p = node.querySelector(".indice"); p.hidden = !p.hidden; bi.textContent = p.hidden ? "💡 Indice" : "💡 Cacher"; });
    var bc = node.querySelector(".b-cor");
    bc.addEventListener("click", function () {
      var p = node.querySelector(".correction");
      if (p.hidden && d.champs && !estReussiInst(st) && !st.vu) {
        st.vu = true;
        if (!e.gen) marquer(ch, e.id, "vu");
        msg(st, e.gen ? "Cette fois, il ne compte pas pour " + (st.x.defi != null ? "le défi" : "la ceinture") + ". 🎲 pour le refaire avec d'autres nombres."
          : "Il ne compte plus pour la ceinture.", "info");
      }
      p.hidden = !p.hidden; bc.textContent = p.hidden ? "Correction" : "Cacher";
      if (!p.hidden) lierGlossaire(p);
    });
    var bn = node.querySelector(".b-new");
    if (bn) bn.addEventListener("click", function () { st.d = instance(e); st.vu = false; st.fait = false; remplir(st); lierGlossaire(node); });
  }
  function estReussiInst(st) { return !!st.fait; }

  function msg(st, t, type) { var m = st.node.querySelector(".msg"); m.className = "msg " + (type || ""); m.innerHTML = t; }

  function verifier(st) {
    var e = st.x.e, ch = st.x.ch, d = st.d, tout = true, vide = false;
    d.champs.forEach(function (f, i) {
      var cz = st.node.querySelector('.champ[data-i="' + i + '"]'), r = cz.querySelector(".retour"), bon = false, m = "";
      if (f.k === "num") {
        var v = U.lire(cz.querySelector("input").value);
        if (cz.querySelector("input").value.trim() === "") { vide = true; m = ""; }
        else if (v === null) m = "Écris seulement un nombre (avec une virgule si besoin).";
        else {
          var tol = f.tol == null ? 1e-6 : f.tol;
          if (Math.abs(v - f.ans) <= tol + 1e-9) bon = true;
          else {
            (f.p || []).forEach(function (p) { if (!m && Math.abs(v - p.v) <= (p.tol == null ? Math.max(tol, 1e-6) : p.tol) + 1e-9) m = p.m; });
            if (!m && f.arr != null && f.exact != null) {
              var pas = Math.pow(10, -f.arr);
              if (Math.abs(v - f.exact) < pas) m = f.arr === 0 ? "Presque ! Arrondis à l'unité : aucun chiffre après la virgule." : "Presque ! Arrondis au " + (f.arr === 1 ? "dixième : un seul chiffre" : "centième : deux chiffres") + " après la virgule.";
            }
            if (!m) m = "Ce n'est pas ça. Reprends ton calcul étape par étape.";
          }
        }
      } else if (f.k === "expr") {
        var w = cz.querySelector("input").value;
        if (w.trim() === "") { vide = true; }
        else { m = X_.juger(w, f); bon = !m; }
      } else if (f.k === "choix") {
        var sel = cz.querySelector('.opt[aria-pressed="true"]');
        if (!sel) { vide = true; }
        else {
          var o = f.o[+sel.getAttribute("data-j")];
          bon = !!o.ok; m = bon ? "" : (o.m || "Ce n'est pas la bonne réponse.");
          sel.classList.toggle("ok", bon); sel.classList.toggle("ko", !bon);
        }
      }
      cz.classList.toggle("ok", bon); cz.classList.toggle("ko", !bon && !!m);
      r.innerHTML = bon ? "✓" : U.nb(m);
      if (!bon) tout = false;
    });
    if (vide && !tout) { msg(st, "Réponds à toutes les questions avant de vérifier.", "info"); return; }
    if (!tout) { msg(st, "Pas encore : lis le message sous ta réponse.", "ko"); return; }
    st.fait = true;
    if (st.vu) { msg(st, "Juste ! Mais la correction était ouverte : " + (e.gen ? "🎲 pour qu'il compte." : "il ne compte pas."), "info"); return; }
    var deja = estReussi(ch, e.id);
    marquer(ch, e.id, "ok");
    if (st.x.defi != null) { gagnerMarche(st, deja); return; }
    var n = Math.min(POUR, nbReussis(ch, e.c)), b = CEIN[e.c];
    var pts = !deja && window.AVA ? window.AVA.gain(e.c) : 0, plus = pts ? ' <span class="m-pts">+' + pts + " pt" + (pts > 1 ? "s" : "") + "</span>" : "";
    st.node.classList.add("reussi");
    var badge = st.node.querySelector(".badge"); if (badge) { badge.className = "badge ok"; badge.textContent = "✓ Réussi"; }
    st.node.querySelector(".exo-h").insertAdjacentHTML("beforeend", '<span class="tampon" aria-hidden="true">Réussi !</span>');
    if (aCeinture(ch, e.c)) msg(st, U.pick(["Bien joué !", "Juste !", "Parfait !"]) + plus, "ok");
    else if (n >= POUR) { msg(st, "Bravo, c'est juste !" + plus, "ok"); gagner(ch, e.c); }
    else msg(st, "Et de " + n + " ! " + (POUR - n === 1 ? "<b>Plus qu'un</b> pour la ceinture " + b.nom + " !" : "Plus que <b>" + (POUR - n) + "</b> pour la ceinture " + b.nom + ".") + plus, "ok");
    rendreTableau(); rendreSauvegarde();
  }

  /* --- une marche du défi réussie : ses points, ceux de l'exercice s'il est nouveau, puis la marche suivante --- */
  function gagnerMarche(st, deja) {
    var k = st.x.defi, e = st.x.e, ch = st.x.ch, neuve = !marcheFaite(k), o = A.lireDefi(), pts = 0;
    if (neuve) { o.m[DEFI.s] = (o.m[DEFI.s] | 0) | (1 << k); A.ecrireDefi(o); }
    if (window.AVA && (neuve || !deja)) pts = window.AVA.gain(e.c);
    var suiv = marcheLibre(k), fini = suiv < 0;
    st.node.classList.add("reussi");
    var badge = st.node.querySelector(".badge"); if (badge) { badge.className = "badge ok"; badge.textContent = "✓ Réussi"; }
    if (!st.node.querySelector(".tampon")) st.node.querySelector(".exo-h").insertAdjacentHTML("beforeend", '<span class="tampon" aria-hidden="true">Réussi !</span>');
    msg(st, "Bien joué !" + (pts ? ' <span class="m-pts">+' + pts + " pts</span>" : "") + (fini ? "" : ' <button type="button" class="d-suiv">Marche suivante →</button>'), "ok");
    var bs = st.node.querySelector(".d-suiv"); if (bs) { bs.addEventListener("click", function () { allerMarche(suiv); }); bs.focus({ preventScroll: true }); }
    rendreTableau(); rendreSauvegarde();
    if (!aCeinture(ch, e.c) && nbReussis(ch, e.c) >= POUR) gagner(ch, e.c);
    if (fini && neuve) feterDefi(A.valeurDefi(31));
  }

  /* --- ceinture gagnée --- */
  function gagner(ch, k) {
    var neuve = A && A.gagnerCeinture ? A.gagnerCeinture(ch, k) : (function () { var o = lireEtat(); o.cein[ch] = (o.cein[ch] | 0) | (1 << k); ecrireEtat(o); return true; })();
    if (!neuve) return;
    var c = Ch(ch), b = CEIN[k], suiv = k < 4 && CH[ch].exos.some(function (e) { return e.c === k + 1; }) ? k + 1 : -1;
    var v = el('<div class="voile-cein" role="dialog" aria-modal="true" aria-labelledby="gagne-t"><div class="gagne">' +
      '<div class="gagne-dessin">' + ceinture(k, "ceint geante") + "</div>" +
      '<h2 id="gagne-t">Ceinture ' + b.nom + " gagnée !</h2>" +
      "<p>" + nomCourt(c) + " · " + esc(titreCourt(c)) + "</p>" +
      (window.AVA ? '<p class="g-bonus">+' + window.AVA.bonus(k) + " points bonus</p>" : "") +
      '<p class="doux">Elle est gardée sur cet appareil et dans ton code de sauvegarde, en bas de la page.</p>' +
      '<div class="actions">' + (suiv >= 0 ? '<button type="button" class="b-verif" data-s="1">Passer à la ceinture ' + CEIN[suiv].nom + "</button>" : "") +
      '<button type="button" class="b-cor" data-s="0">Continuer</button></div></div></div>');
    document.body.appendChild(v);
    function fermer(aller) {
      v.remove();
      if (aller) { F_ETAT.ch = ch; F_ETAT.b = suiv; F_ETAT.n = 4; F_ETAT.hasard = null; F_ETAT.defi = -1; sauverFiltres(); rendreFiltres(); rendreListe(); document.getElementById("choix").scrollIntoView({ behavior: "smooth" }); }
    }
    Array.prototype.forEach.call(v.querySelectorAll("button"), function (bt) { bt.addEventListener("click", function () { fermer(bt.getAttribute("data-s") === "1"); }); });
    v.addEventListener("click", function (ev) { if (ev.target === v) fermer(false); });
    setTimeout(function () { var bt = v.querySelector("button"); if (bt) bt.focus(); }, 50);
    rendreTableau(); rendreSauvegarde();
    if (window.AVA) window.AVA.gain(k);
  }

  /* --- QR code : l'adresse de la page suivie de #code=… ; ce qui suit # n'est jamais envoyé au serveur --- */
  function adresse() { return /^https?:/.test(location.protocol) ? location.href.split("#")[0].split("?")[0] : "https://anthonylorenzini.github.io/Maths/pages/4e-exercices/"; }
  function dessinQR(t) {
    var q = window.qrcode(0, "L"); q.addData(t); q.make();
    var n = q.getModuleCount(), d = "";
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) d += "M" + x + " " + y + "h1v1h-1z";
    return '<svg viewBox="-4 -4 ' + (n + 8) + " " + (n + 8) + '" role="img" aria-label="QR code de ma sauvegarde" shape-rendering="crispEdges"><path fill="#fff" d="M-4-4h' + (n + 8) + "v" + (n + 8) + 'h-' + (n + 8) + 'z"/><path d="' + d + '"/></svg>';
  }
  /* page ouverte par un QR code : le code est déjà écrit, l'élève n'a plus qu'à confirmer */
  function codeScanne() {
    var m = /^#code=(MONT[0-9A-Z]+)$/.exec(location.hash); if (!m) return;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    var s = document.getElementById("sauv"), c = document.getElementById("saisie-code"); if (!c) return;
    s.open = true; c.value = m[1]; document.getElementById("etat-code").textContent = "Ton code est prêt : touche le bouton pour retrouver ta progression.";
    s.scrollIntoView({ block: "center" });
  }

  /* --- code de sauvegarde (le même que la montgolfière) --- */
  function rendreSauvegarde() {
    var s = document.getElementById("sauv");
    var ouvert = s.open;
    if (!A || !A.coder) { s.innerHTML = '<summary>💾 Ma sauvegarde</summary><p class="doux">Ta progression reste sur cet appareil.</p>'; return; }
    var code = A.aDuProgres() ? A.coder() : "";
    s.innerHTML = '<summary>💾 Mon code de sauvegarde</summary>' +
      '<p class="doux">Le même code que ta montgolfière. Il garde tes exercices réussis, tes points, tes ceintures et ton avatar, pour les retrouver sur un autre appareil.</p>' +
      (code ? '<div class="code" id="code-sauv">' + esc(code) + '</div><div class="rang">' + (window.qrcode ? '<button type="button" class="b-verif" id="b-qr" aria-expanded="false">Passer sur mon téléphone</button>' : "") + '<button type="button" class="b-cor" id="b-copier">Copier mon code</button></div><div id="z-qr" hidden></div><p class="etat" id="etat-copie" role="status"></p>'
        : '<p class="doux">Ton code apparaîtra ici dès ton premier exercice réussi.</p>') +
      '<form id="f-code"><label for="saisie-code">J\'ai changé d\'appareil : je saisis mon code</label><div class="rang"><input id="saisie-code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="MONT-XXXX-XXXX…"><button class="b-cor" type="submit">Retrouver</button></div></form>' +
      '<p class="etat" id="etat-code" role="status"></p>';
    s.open = ouvert;
    var bq = document.getElementById("b-qr");
    if (bq) bq.addEventListener("click", function () {
      var z = document.getElementById("z-qr"); z.hidden = !z.hidden; bq.setAttribute("aria-expanded", String(!z.hidden));
      if (!z.hidden) z.innerHTML = '<div class="qr">' + dessinQR(adresse() + "#code=" + code.replace(/-/g, "")) + '</div><p>Scanne ce dessin avec l\'appareil photo de ton téléphone.</p>';
    });
    var bc = document.getElementById("b-copier");
    if (bc) bc.addEventListener("click", function () {
      var elc = document.getElementById("code-sauv"), m = document.getElementById("etat-copie");
      var choisir = function () { var r = document.createRange(); r.selectNodeContents(elc); var se = getSelection(); se.removeAllRanges(); se.addRange(r); m.textContent = "Code sélectionné : copie-le avec ton appareil."; };
      try { navigator.clipboard.writeText(elc.textContent.trim()).then(function () { m.textContent = "Code copié. Garde-le dans ton cahier."; }, choisir); } catch (e) { choisir(); }
    });
    document.getElementById("f-code").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var m = document.getElementById("etat-code"), r = A.restaurer(document.getElementById("saisie-code").value);
      if (!r.ok) { m.textContent = r.raison === "controle" ? "Ce code ne marche pas : vérifie chaque signe, il y a peut-être une faute de frappe." : "Ce code n'a pas la bonne forme. Il ressemble à MONT-7K2P-9QXA…"; return; }
      rendreTableau(); rendreListe(); rendreSauvegarde();
      if (window.AVA) window.AVA.rendreBarre();
      var L = [], dit = function (n, a, b) { if (n) L.push(n + " " + (n > 1 ? b : a)); };
      dit(r.exos, "exercice réussi", "exercices réussis"); dit(r.ceintures, "ceinture", "ceintures"); dit(r.objets, "objet", "objets"); dit(r.defis, "défi de la semaine", "défis de la semaine");
      document.getElementById("etat-code").textContent = L.length ? "C'est retrouvé : " + L.join(", ") + "." : "Code lu : ton altitude est à jour.";
    });
  }

  window.EXO = { U: U, F: F, EXPR: X_, chapitre: chapitre, lancer: lancer, CEIN: CEIN, POUR: POUR, ceinture: ceinture };
})();
