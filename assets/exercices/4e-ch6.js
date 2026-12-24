/* =========================================================
   4e · Chapitre 6 · Reconnaître un triangle rectangle — exercices de la page « Exercices »
   (moteur et mode d'emploi : assets/exercices.js)
   Ceintures : 0 blanche · 1 jaune · 2 verte · 3 bleue · 4 noire
   Exercices nouveaux (différents de ceux des séances et de la page « Entraînement »).
   Conclusion « pas rectangle » : la version attendue, puis la version contraposée.
   ========================================================= */
(function () {
  "use strict";
  var U = EXO.U, F = EXO.F, G = U.G, fr = U.fr, t = U.t, INK = F.INK, OR = "#c2571a";
  var TR = G("triangle-rectangle", "triangle rectangle"), REC = G("reciproque", "réciproque"), CON = G("contraposee", "contraposée"),
      HYP = G("hypotenuse", "hypoténuse"), DIAG = G("diagonale", "diagonale");

  var TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [15, 20, 25], [20, 21, 29], [10, 24, 26]];
  function q2(x) { return U.r(x * x, 6); }
  function seg(nom, X, Y) { return nom.indexOf(X) < nom.indexOf(Y) ? X + Y : Y + X; }
  /* R : sommet en face du plus grand côté [PQ] */
  function triangle() {
    var n = U.noms(), i = U.rnd(0, 2), R = n[i], o = n.filter(function (x) { return x !== R; });
    return nomme(n.join(""), R, o[0], o[1]);
  }
  function nomme(nom, R, P, Q) { return { nom: nom, R: R, P: P, Q: Q, RP: seg(nom, R, P), RQ: seg(nom, R, Q), PQ: seg(nom, P, Q) }; }
  /* trois longueurs [a, b, c] (c la plus grande), rectangle ou non ; pas = petit écart sur c */
  function longueurs(liste, oui, pas) {
    var v = U.pick(liste), a = v[0], b = v[1], c = v[2];
    if (Math.random() < 0.5) { a = v[1]; b = v[0]; }
    if (!oui) { var c2 = U.r(c + U.pick([-1, 1]) * pas, 6); if (c2 <= Math.max(a, b)) c2 = U.r(c + pas, 6); c = c2; }
    return [a, b, c];
  }
  function pile() { return Math.random() < 0.5; }
  function txtCotes(T, L, u) {
    return U.melange([T.RP + " = " + fr(L[0]) + " " + u, T.RQ + " = " + fr(L[1]) + " " + u, T.PQ + " = " + fr(L[2]) + " " + u]).join(" ; ");
  }

  /* triangle dessiné à partir de ses trois longueurs, SANS codage d'angle droit.
     n = [R, P, Q], L = [RP, RQ, PQ], lab = étiquettes dans le même ordre, carres = aires dans le même ordre */
  function tg(o) {
    var W = o.W || 280, H = o.H || 210, L = o.L, th = (o.th == null ? U.rnd(0, 359) : o.th) * Math.PI / 180, s = o.s || U.pick([1, -1]);
    var cs = (L[0] * L[0] + L[1] * L[1] - L[2] * L[2]) / (2 * L[0] * L[1]), al = Math.acos(cs) * s;
    var R = [0, 0], P = [L[0] * Math.cos(th), L[0] * Math.sin(th)], Q = [L[1] * Math.cos(th + al), L[1] * Math.sin(th + al)];
    var all = [R, P, Q], sq = null;
    function carre(A, B, C) {
      var e = [B[0] - A[0], B[1] - A[1]], n = [-e[1], e[0]], m = [(A[0] + B[0]) / 2 - C[0], (A[1] + B[1]) / 2 - C[1]];
      if (n[0] * m[0] + n[1] * m[1] < 0) n = [-n[0], -n[1]];
      return [A, B, [B[0] + n[0], B[1] + n[1]], [A[0] + n[0], A[1] + n[1]]];
    }
    if (o.carres) { sq = [carre(R, P, Q), carre(R, Q, P), carre(P, Q, R)]; sq.forEach(function (c) { all = all.concat(c); }); }
    var f = F.cadrer(all, W, H, sq ? 10 : (o.lab ? 54 : 34)), r = f(R), p = f(P), q = f(Q), cen = [(r[0] + p[0] + q[0]) / 3, (r[1] + p[1] + q[1]) / 3], out = "";
    if (sq) {
      var cols = [["#fdeeea", "#e4553f"], ["#fff6d6", "#e0ae1b"], ["#e8f6ee", "#3fa766"]];
      sq.forEach(function (c, i) { var z = c.map(f); out += F.P(z, cols[i][0], cols[i][1], 2.2) + F.T((z[0][0] + z[2][0]) / 2, (z[0][1] + z[2][1]) / 2, o.carres[i], { s: 15 }); });
    }
    out += F.P([r, p, q], o.fond || "#f3f7fe");
    if (o.n) [[r, o.n[0]], [p, o.n[1]], [q, o.n[2]]].forEach(function (x) {
      var d = [x[0][0] - cen[0], x[0][1] - cen[1]], l = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1;
      out += F.T(x[0][0] + d[0] / l * 15, x[0][1] + d[1] / l * 15, x[1], { s: 18, c: "fx fx-pt" });
    });
    if (o.lab) out += F.cote(cen, r, p, o.lab[0]) + F.cote(cen, r, q, o.lab[1]) + F.cote(cen, p, q, o.lab[2]);
    return F.svg(W, H, o.alt || "Triangle " + (o.n || []).join(""), out);
  }
  function figT(T, L, u) { return tg({ n: [T.R, T.P, T.Q], L: L, lab: L.map(function (x) { return t(x) + (u ? " " + u : ""); }) }); }
  function pt(p, n, dx, dy) { return F.T(p[0] + dx, p[1] + dy, n, { s: 18, c: "fx fx-pt" }); }

  /* --- champs communs --- */
  function pieges(L) {
    var a = L[0], b = L[1], c = L[2];
    return {
      c: [{ v: U.r(2 * c, 6), m: "Tu as multiplié par 2. Le carré, c'est " + t(c) + " × " + t(c) + "." }],
      s: [{ v: U.r(a + b, 6), m: "Tu as additionné les longueurs. Mets d'abord chaque longueur au carré." },
          { v: q2(a + b), m: "Tu as additionné avant de mettre au carré. Calcule d'abord chaque carré." },
          { v: U.r(2 * a + 2 * b, 6), m: "Tu as multiplié par 2. Le carré, c'est le nombre fois lui-même." },
          { v: U.r(q2(a) + q2(c), 6), m: "Tu as pris le plus grand côté. Il doit rester seul, dans l'autre calcul." },
          { v: U.r(q2(b) + q2(c), 6), m: "Tu as pris le plus grand côté. Il doit rester seul, dans l'autre calcul." }]
    };
  }
  function deuxCalculs(L, nomC, nomS) {
    var p = pieges(L);
    return [{ k: "num", pre: nomC || "(Plus grand côté)² =", ans: q2(L[2]), p: p.c },
            { k: "num", pre: nomS || "Somme des deux autres carrés =", ans: U.r(q2(L[0]) + q2(L[1]), 6), p: p.s }];
  }
  function sommet(T, oui, q) {
    var non = "Compare tes deux calculs : ils ne donnent pas le même nombre.";
    var face = "L'angle droit est en face du plus grand côté, [" + T.PQ + "].";
    var o = [T.R, T.P, T.Q].sort().map(function (X) {
      return X === T.R ? { t: "rectangle en " + X, ok: oui, m: non } : { t: "rectangle en " + X, m: oui ? face : non };
    });
    o.push({ t: "pas rectangle", ok: !oui, m: "Compare tes deux calculs : ils donnent le même nombre." });
    return { k: "choix", q: q || "Le triangle " + T.nom + " est :", o: o };
  }
  function ouiNon(oui, q, o, n) {
    return { k: "choix", q: q, o: [{ t: o || "Oui", ok: oui, m: "Compare tes deux calculs : ils ne donnent pas le même nombre." },
      { t: n || "Non", ok: !oui, m: "Compare tes deux calculs : ils donnent le même nombre." }] };
  }
  /* rédaction modèle, comme en classe */
  function red(T, L) {
    var a = L[0], b = L[1], c = L[2], C = q2(c), S = U.r(q2(a) + q2(b), 6), oui = C === S;
    var l = ["Dans le triangle " + T.nom + ", le plus grand côté est [" + T.PQ + "].",
      "D'une part, " + T.PQ + "² = " + fr(c) + "² = <b>" + fr(C) + "</b>.",
      "D'autre part, " + T.RP + "² + " + T.RQ + "² = " + fr(a) + "² + " + fr(b) + "² = " + fr(q2(a)) + " + " + fr(q2(b)) + " = <b>" + fr(S) + "</b>.",
      "On constate que " + T.PQ + "² " + (oui ? "=" : "≠") + " " + T.RP + "² + " + T.RQ + "²."];
    if (oui) l.push("D'après la " + REC + " du théorème de Pythagore, " + T.nom + " est <b>rectangle en " + T.R + "</b>.");
    else l.push("L'égalité de Pythagore n'est pas vérifiée, donc " + T.nom + " <b>n'est pas rectangle</b>.");
    return U.redac(l) + (oui ? "" : '<p class="cor-note">Version contraposée : d\'après la ' + CON + " du théorème de Pythagore, " + T.nom + " n'est pas rectangle.</p>");
  }
  function phrase(s) { return "<p><b>" + s + "</b></p>"; }

  /* phrases « Si… alors… » : p vraie, r réciproque, c contraposée, n (non sans échanger), v réciproque vraie ?, e explication */
  var PHR = [
    { p: "Si un nombre est un multiple de 4, alors il est pair.", r: "Si un nombre est pair, alors il est un multiple de 4.", c: "Si un nombre n'est pas pair, alors il n'est pas un multiple de 4.", n: "Si un nombre n'est pas un multiple de 4, alors il n'est pas pair.", v: false, e: "6 est pair, mais ce n'est pas un multiple de 4." },
    { p: "Si un quadrilatère est un carré, alors il a quatre angles droits.", r: "Si un quadrilatère a quatre angles droits, alors c'est un carré.", c: "Si un quadrilatère n'a pas quatre angles droits, alors ce n'est pas un carré.", n: "Si un quadrilatère n'est pas un carré, alors il n'a pas quatre angles droits.", v: false, e: "un rectangle de 5 cm sur 3 cm a quatre angles droits, mais ce n'est pas un carré." },
    { p: "Si on est en janvier, alors le mois a 31 jours.", r: "Si le mois a 31 jours, alors on est en janvier.", c: "Si le mois n'a pas 31 jours, alors on n'est pas en janvier.", n: "Si on n'est pas en janvier, alors le mois n'a pas 31 jours.", v: false, e: "mars a aussi 31 jours." },
    { p: "Si une chanson passe à fond dans ma chambre, alors ma chambre est bruyante.", r: "Si ma chambre est bruyante, alors une chanson y passe à fond.", c: "Si ma chambre n'est pas bruyante, alors aucune chanson n'y passe à fond.", n: "Si aucune chanson ne passe à fond dans ma chambre, alors ma chambre n'est pas bruyante.", v: false, e: "le bruit peut venir d'un aspirateur." },
    { p: "Si un triangle est équilatéral, alors ses trois angles mesurent 60°.", r: "Si les trois angles d'un triangle mesurent 60°, alors il est équilatéral.", c: "Si les trois angles d'un triangle ne mesurent pas tous 60°, alors il n'est pas équilatéral.", n: "Si un triangle n'est pas équilatéral, alors ses trois angles ne mesurent pas tous 60°.", v: true, e: "trois angles de 60° donnent toujours un triangle équilatéral." },
    { p: "Si un nombre entier se termine par 0, alors il est divisible par 10.", r: "Si un nombre entier est divisible par 10, alors il se termine par 0.", c: "Si un nombre entier n'est pas divisible par 10, alors il ne se termine pas par 0.", n: "Si un nombre entier ne se termine pas par 0, alors il n'est pas divisible par 10.", v: true, e: "10, 20, 30, 40… : tous les multiples de 10 se terminent par 0." }
  ];

  var SOL = '<rect x="10" y="184" width="280" height="12" fill="#ddefc9"/>' + F.L([10, 184], [290, 184], INK, 3);

  var exos = [

    /* =================== CEINTURE BLANCHE =================== */
    { id: "B1", c: 0, titre: "Le côté qui reste seul",
      gen: function () {
        var T = triangle(), L = U.pick([[7, 9, 11], [3.15, 2.9, 3.2], [12, 5, 13], [4.08, 3.6, 4.1], [6.5, 6.25, 2.5], [8, 15, 17], [0.75, 0.6, 0.8], [5.4, 5.09, 4.9]]).slice().sort(function (x, y) { return x - y; });
        function o(s, m) { return { t: "[" + s + "]", ok: !m, m: m }; }
        var m = "Ce n'est pas le plus long. Écris les longueurs avec autant de chiffres après la virgule, puis compare.";
        return {
          enonce: "<p>" + txtCotes(T, L, "cm") + ".</p><p>On veut savoir si " + T.nom + " est rectangle. On calcule le carré d'un côté <b>à part</b>.</p>",
          champs: [{ k: "choix", q: "C'est le carré du côté :", o: U.melange([o(T.PQ), o(T.RP, m), o(T.RQ, m)]) }],
          indice: "Si le triangle est rectangle, le côté seul est son hypoténuse. C'est donc le plus long des trois.",
          correction: "<p>Le plus grand côté est <b>[" + T.PQ + "]</b> : " + fr(L[2]) + " cm. On calcule " + T.PQ + "² d'une part, et " + T.RP + "² + " + T.RQ + "² d'autre part.</p>"
        };
      } },

    { id: "B2", c: 0, titre: "Deux calculs, une réponse",
      gen: function () {
        var T = triangle(), oui = pile(), L = longueurs(TRIP.slice(0, 7), oui, 1);
        return {
          enonce: "<p>Les longueurs sont en cm. Le triangle " + T.nom + " est-il rectangle ?</p>",
          fig: figT(T, L),
          champs: deuxCalculs(L, T.PQ + "² =", T.RP + "² + " + T.RQ + "² =").concat([ouiNon(oui, "Le triangle " + T.nom + " est :", "rectangle", "pas rectangle")]),
          indice: "Fais les deux calculs séparément. Compare seulement à la fin.",
          correction: red(T, L)
        };
      } },

    { id: "B3", c: 0, titre: "En quel sommet ?",
      gen: function () {
        var T = triangle(), inv = pile();
        var eg = inv ? T.RQ + "² + " + T.RP + "² = " + T.PQ + "²" : T.PQ + "² = " + T.RP + "² + " + T.RQ + "²";
        return {
          enonce: "<p>Dans le triangle " + T.nom + ", on constate que :</p><p><b>" + eg + "</b></p>",
          champs: [{ k: "choix", q: "D'après la réciproque, " + T.nom + " est rectangle en :", o: [T.R, T.P, T.Q].sort().map(function (X) {
            return { t: X, ok: X === T.R, m: X + " est une extrémité de [" + T.PQ + "], le côté seul. L'angle droit est en face." };
          }) }],
          indice: "Le côté seul dans l'égalité est l'hypoténuse. Quelle lettre du triangle n'est pas dans son nom ?",
          correction: "<p>Le côté seul est [" + T.PQ + "] : c'est l'" + HYP + ". L'angle droit est en face, au sommet qui n'est pas dans « " + T.PQ + " » : <b>" + T.R + "</b>.</p>"
        };
      } },

    { id: "B4", c: 0, titre: "L'égalité à vérifier",
      gen: function () {
        var T = triangle();
        return {
          enonce: "<p>On veut prouver que le triangle " + T.nom + " est rectangle en " + T.R + ".</p>",
          champs: [{ k: "choix", q: "Quelle égalité doit être vraie ?", o: U.melange([
            { t: T.PQ + "² = " + T.RP + "² + " + T.RQ + "²", ok: true },
            { t: T.RP + "² = " + T.PQ + "² + " + T.RQ + "²", m: "Ici, [" + T.RP + "] est seul. Avec cette égalité, l'angle droit serait en " + T.Q + "." },
            { t: T.RQ + "² = " + T.PQ + "² + " + T.RP + "²", m: "Ici, [" + T.RQ + "] est seul. Avec cette égalité, l'angle droit serait en " + T.P + "." },
            { t: T.PQ + " = " + T.RP + " + " + T.RQ, m: "Il manque les carrés." }]) }],
          indice: "Fais un schéma à main levée avec l'angle droit en " + T.R + ". Quel côté est en face ?",
          correction: "<p>Le côté en face de " + T.R + " est [" + T.PQ + "]. Son carré doit être seul : <b>" + T.PQ + "² = " + T.RP + "² + " + T.RQ + "²</b>.</p>"
        };
      } },

    { id: "B5", c: 0, titre: "Le mot de la fin",
      gen: function () {
        var T = triangle(), oui = pile(), L = longueurs(TRIP.slice(0, 7), oui, 1), C = q2(L[2]), S = q2(L[0]) + q2(L[1]);
        var o = oui ? [
          { t: "D'après la réciproque du théorème de Pythagore, " + T.nom + " est rectangle en " + T.R + ".", ok: true },
          { t: "D'après le théorème de Pythagore, " + T.nom + " est rectangle en " + T.R + ".", m: "Le théorème part d'un triangle déjà rectangle. Pour prouver l'angle droit, c'est la réciproque." },
          { t: "L'égalité de Pythagore n'est pas vérifiée, donc " + T.nom + " n'est pas rectangle.", m: "Les deux résultats sont égaux : l'égalité est vérifiée." }
        ] : [
          { t: "L'égalité de Pythagore n'est pas vérifiée, donc " + T.nom + " n'est pas rectangle.", ok: true },
          { t: "D'après la réciproque du théorème de Pythagore, " + T.nom + " est rectangle en " + T.R + ".", m: "Les deux résultats sont différents : " + C + " et " + S + "." },
          { t: "On ne peut pas savoir si " + T.nom + " est rectangle.", m: "Si ! Quand l'égalité est fausse, on est sûr que le triangle n'est pas rectangle." }
        ];
        return {
          enonce: "<p>Les calculs sont faits. Il manque la conclusion.</p>" + U.redac(["Le plus grand côté est [" + T.PQ + "].", "D'une part, " + T.PQ + "² = " + fr(C) + ".", "D'autre part, " + T.RP + "² + " + T.RQ + "² = " + fr(S) + "."]),
          champs: [{ k: "choix", q: "Quelle est la bonne conclusion ?", o: U.melange(o) }],
          indice: "Compare d'abord les deux résultats. Puis demande-toi : est-ce que je pars d'un angle droit, ou est-ce que je veux le prouver ?",
          correction: oui ? "<p>" + fr(C) + " = " + fr(S) + " : l'égalité est vérifiée. On cite la " + REC + ", et le triangle est <b>rectangle en " + T.R + "</b>, en face de [" + T.PQ + "].</p>"
            : "<p>" + fr(C) + " ≠ " + fr(S) + " : l'égalité n'est pas vérifiée, donc " + T.nom + " <b>n'est pas rectangle</b>.</p><p class=\"cor-note\">On peut aussi citer la " + CON + " du théorème de Pythagore.</p>"
        };
      } },

    { id: "B6", c: 0, titre: "Trois carrés, un secret",
      gen: function () {
        var oui = pile(), v = U.pick([[9, 16], [20, 30], [36, 64], [25, 40], [50, 50], [30, 45], [49, 32]]), S = v[0] + v[1], g = oui ? S : S + U.pick([-7, -5, 6, 8]);
        if (g <= Math.max(v[0], v[1])) g = S + 6;
        return {
          enonce: "<p>On a construit un carré sur chaque côté d'un triangle. L'aire de chaque carré est écrite dedans, en cm².</p>",
          fig: tg({ L: [Math.sqrt(v[0]), Math.sqrt(v[1]), Math.sqrt(g)], carres: [v[0], v[1], g], W: 300, H: 260, alt: "Un triangle avec un carré sur chaque côté, d'aires " + v[0] + ", " + v[1] + " et " + g + " cm²" }),
          champs: [{ k: "num", pre: "Les deux petits carrés ensemble :", post: "cm²", ans: S, p: [{ v: v[0] + g, m: "Prends les deux carrés les plus petits." }, { v: v[1] + g, m: "Prends les deux carrés les plus petits." }] },
            ouiNon(oui, "Le triangle du milieu est :", "rectangle", "pas rectangle")],
          indice: "L'aire d'un carré, c'est déjà la longueur du côté au carré. Pas besoin de calculer les longueurs !",
          correction: "<p>" + fr(v[0]) + " + " + fr(v[1]) + " = " + fr(S) + ", et le grand carré a une aire de " + fr(g) + " cm².</p><p>" + (oui ? "Les deux aires sont égales : d'après la " + REC + " du théorème de Pythagore, le triangle est <b>rectangle</b>." : "Les deux aires sont différentes : l'égalité de Pythagore n'est pas vérifiée, le triangle <b>n'est pas rectangle</b>.") + "</p>"
        };
      } },

    { id: "B7", c: 0, titre: "Retourne la phrase",
      gen: function () {
        var x = U.pick(PHR);
        return {
          enonce: "<p>Cette phrase est vraie :</p><p><b>« " + x.p + " »</b></p>",
          champs: [{ k: "choix", q: "Sa réciproque est :", o: U.melange([{ t: x.r, ok: true },
              { t: x.c, m: "Ici, on a échangé et ajouté « ne… pas » : c'est la contraposée." },
              { t: x.n, m: "Le « si » et le « alors » n'ont pas échangé leur place." }]) },
            { k: "choix", q: "Cette réciproque est :", o: [
              { t: "vraie", ok: x.v, m: "Cherche un contre-exemple : un cas où le « si » est vrai, mais pas le « alors »." },
              { t: "fausse", ok: !x.v, m: "As-tu un contre-exemple ? Il n'y en a pas : elle est vraie." }] }],
          indice: "Réciproque : on échange le « si » et le « alors », sans rien ajouter. Un seul contre-exemple suffit pour dire « fausse ».",
          correction: "<p>Réciproque : <b>« " + x.r + " »</b></p><p>Elle est <b>" + (x.v ? "vraie" : "fausse") + "</b> : " + x.e + "</p>"
        };
      } },

    { id: "B8", c: 0, cahier: true, titre: "Trois triangles à trier",
      gen: function () {
        var T = [], noms = {};
        while (T.length < 3) { var x = triangle(); if (!noms[x.nom]) { noms[x.nom] = 1; T.push(x); } }
        var o = U.melange([true, false, pile()]), L = o.map(function (oui, i) { return longueurs([TRIP.slice(0, 2), TRIP.slice(2, 5), TRIP.slice(5, 7)][i], oui, 1); });
        return {
          champs: T.map(function (x, i) { return U.q("abc"[i] + ". " + x.nom + " :", o[i] ? "rectangle en " + x.R : "pas rectangle", o[i] ? ["rectangle en " + x.P, "pas rectangle"] : ["rectangle en " + x.R, "rectangle en " + x.P]); }),
          enonce: "<p>Pour chaque triangle, écris les deux calculs dans ton cahier. Puis conclus : rectangle ou pas ?</p><ul>" + T.map(function (x, i) { return "<li><b>" + "abc"[i] + ".</b> " + txtCotes(x, L[i], "cm") + "</li>"; }).join("") + "</ul>",
          indice: "Souligne d'abord le plus grand côté de chaque triangle : il n'est pas toujours écrit en premier.",
          correction: T.map(function (x, i) {
            var C = q2(L[i][2]), S = q2(L[i][0]) + q2(L[i][1]);
            return "<p><b>" + "abc"[i] + ".</b> " + x.PQ + "² = " + fr(C) + " et " + x.RP + "² + " + x.RQ + "² = " + fr(q2(L[i][0])) + " + " + fr(q2(L[i][1])) + " = " + fr(S) + ". " + (o[i] ? "Égaux : " + x.nom + " est <b>rectangle en " + x.R + "</b>." : "Différents : " + x.nom + " <b>n'est pas rectangle</b>.") + "</p>";
          }).join("")
        };
      } },

    /* =================== CEINTURE JAUNE =================== */
    { id: "J1", c: 1, titre: "Avec des décimaux",
      gen: function () {
        var T = triangle(), oui = Math.random() < 0.6, L = longueurs([[1.5, 2, 2.5], [4.5, 6, 7.5], [2.4, 3.2, 4], [2.5, 6, 6.5], [1.6, 3, 3.4], [2, 2.1, 2.9], [3.6, 4.8, 6], [2.8, 4.5, 5.3]], oui, 0.1);
        return {
          enonce: "<p>" + txtCotes(T, L, "cm") + ".</p><p>Le triangle " + T.nom + " est-il rectangle ? Si oui, en quel sommet ?</p>",
          champs: deuxCalculs(L).concat([sommet(T, oui)]),
          indice: "Garde tous les chiffres après la virgule. Exemple : " + t(1.2) + "² = " + t(1.2) + " × " + t(1.2) + " = " + t(1.44) + ".",
          correction: red(T, L)
        };
      } },

    { id: "J2", c: 1, titre: "L'unité intruse",
      gen: function () {
        var T = triangle(), oui = Math.random() < 0.6, z = U.pick([{ u: "cm", v: "mm", k: 10, l: [[6, 8, 10], [4.5, 6, 7.5], [9, 12, 15], [5, 12, 13]], e: 0.5 }, { u: "m", v: "cm", k: 100, l: [[0.9, 1.2, 1.5], [0.8, 1.5, 1.7], [1.2, 1.6, 2], [0.5, 1.2, 1.3]], e: 0.1 }]);
        var L = longueurs(z.l, oui, z.e), i = U.rnd(0, 2), N = [T.RP, T.RQ, T.PQ];
        var txt = U.melange([0, 1, 2]).map(function (j) { return N[j] + " = " + (j === i ? fr(U.r(L[j] * z.k)) + " " + z.v : fr(L[j]) + " " + z.u); }).join(" ; ");
        return {
          enonce: "<p>" + txt + ".</p><p>Le triangle " + T.nom + " est-il rectangle ?</p>",
          champs: [{ k: "num", pre: N[i] + " =", post: z.u, ans: L[i], p: [{ v: U.r(L[i] * z.k), m: "C'est la longueur en " + z.v + ". Convertis-la en " + z.u + "." }, { v: U.r(L[i] * z.k * (z.k === 100 ? 0.1 : 0.01)), m: "1 " + (z.u === "m" ? "m = 100 cm" : "cm = 10 mm") + " : on divise par " + z.k + "." }] }, sommet(T, oui)],
          indice: "Mets les trois longueurs dans la même unité avant de chercher la plus grande.",
          correction: "<p>1 " + (z.u === "m" ? "m = 100 cm" : "cm = 10 mm") + ", donc " + N[i] + " = " + fr(U.r(L[i] * z.k)) + " ÷ " + z.k + " = <b>" + fr(L[i]) + " " + z.u + "</b>.</p>" + red(T, L)
        };
      } },

    { id: "J3", c: 1, titre: "La longueur parfaite",
      gen: function () {
        var T = triangle(), L = longueurs([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [1.5, 2, 2.5], [1.2, 0.9, 1.5], [15, 20, 25]], true, 0), cotePlus = Math.random() < 0.65;
        var a = L[0], b = L[1], c = L[2];
        return cotePlus ? {
          enonce: "<p>" + T.RP + " = " + fr(a) + " cm et " + T.RQ + " = " + fr(b) + " cm.</p><p>Quelle longueur faut-il donner à [" + T.PQ + "] pour que " + T.nom + " soit rectangle en " + T.R + " ?</p>",
          champs: [{ k: "num", pre: T.PQ + " =", post: "cm", ans: c, p: [{ v: U.r(a + b), m: "Tu as additionné les longueurs. Il faut additionner leurs carrés." }, { v: q2(c), m: "C'est " + T.PQ + "². Il reste la racine carrée." }] }],
          indice: "Il faut que " + T.PQ + "² = " + T.RP + "² + " + T.RQ + "². Calcule la somme, puis sa racine carrée.",
          correction: "<p>Il faut " + T.PQ + "² = " + fr(a) + "² + " + fr(b) + "² = " + fr(q2(a)) + " + " + fr(q2(b)) + " = " + fr(q2(c)) + ", donc " + T.PQ + " = √" + fr(q2(c)) + " = <b>" + fr(c) + " cm</b>.</p><p>L'égalité est alors vérifiée : d'après la " + REC + " du théorème de Pythagore, " + T.nom + " est rectangle en " + T.R + ".</p>"
        } : {
          enonce: "<p>" + T.RP + " = " + fr(a) + " cm et " + T.PQ + " = " + fr(c) + " cm.</p><p>Quelle longueur faut-il donner à [" + T.RQ + "] pour que " + T.nom + " soit rectangle en " + T.R + " ?</p>",
          champs: [{ k: "num", pre: T.RQ + " =", post: "cm", ans: b, p: [{ v: U.r(c - a), m: "Tu as soustrait les longueurs. Il faut soustraire leurs carrés." }, { v: q2(b), m: "C'est " + T.RQ + "². Il reste la racine carrée." }] }],
          indice: "L'angle droit doit être en " + T.R + " : quel côté sera l'hypoténuse ? Écris l'égalité, puis cherche " + T.RQ + "².",
          correction: "<p>[" + T.PQ + "] doit être l'" + HYP + " : " + T.PQ + "² = " + T.RP + "² + " + T.RQ + "².</p><p>Donc " + T.RQ + "² = " + fr(c) + "² − " + fr(a) + "² = " + fr(q2(c)) + " − " + fr(q2(a)) + " = " + fr(q2(b)) + ", et " + T.RQ + " = √" + fr(q2(b)) + " = <b>" + fr(b) + " cm</b>.</p>"
        };
      } },

    { id: "J4", c: 1, titre: "La contraposée",
      gen: function () {
        var x = U.pick(PHR);
        return {
          enonce: "<p>Cette phrase est vraie :</p><p><b>« " + x.p + " »</b></p>",
          champs: [{ k: "choix", q: "Sa contraposée est :", o: U.melange([{ t: x.c, ok: true },
              { t: x.r, m: "On a seulement échangé : c'est la réciproque. Il manque les « ne… pas »." },
              { t: x.n, m: "Les « ne… pas » y sont, mais le « si » et le « alors » n'ont pas échangé leur place." }]) },
            { k: "choix", q: "Cette contraposée est :", o: [
              { t: "vraie, c'est sûr", ok: true },
              { t: "fausse", m: "La contraposée d'une phrase vraie est toujours vraie." },
              { t: "on ne peut pas savoir", m: "Si : la phrase de départ est vraie, donc sa contraposée aussi." }] }],
          indice: "Contraposée : deux gestes. On échange le « si » et le « alors », et on met un « non » des deux côtés.",
          correction: "<p>Contraposée : <b>« " + x.c + " »</b></p><p>La phrase de départ est vraie, donc sa " + CON + " est <b>toujours vraie</b>.</p>"
        };
      } },

    { id: "J5", c: 1, titre: "Agrandir ou ajouter ?",
      gen: function () {
        var v = U.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), k = v[0] === 3 ? U.rnd(4, 12) : U.rnd(3, 6), d = U.pick([1, 2, 3]), A = v[0] + d, B = v[1] + d, C = v[2] + d;
        return {
          enonce: "<p>Le triangle " + v.join(" ; ") + " est rectangle. On l'agrandit : on multiplie ses trois longueurs par le <b>même</b> nombre.</p><p>Le plus petit côté mesure maintenant " + fr(v[0] * k) + " cm.</p>",
          champs: [
            { k: "num", pre: "Côté moyen =", post: "cm", ans: v[1] * k, p: [{ v: v[1] + v[0] * k - v[0], m: "Tu as ajouté le même nombre. Il faut multiplier par le même nombre." }] },
            { k: "num", pre: "Plus grand côté =", post: "cm", ans: v[2] * k, p: [{ v: v[2] + v[0] * k - v[0], m: "Tu as ajouté le même nombre. Il faut multiplier par le même nombre." }] },
            { k: "choix", q: "Et si on ajoute " + d + " cm à chaque côté du triangle de départ ? Le nouveau triangle est :", o: [
              { t: "rectangle", m: "Teste-le : calcule " + C + "², puis " + A + "² + " + B + "²." }, { t: "pas rectangle", ok: true }] }],
          indice: "Par combien a-t-on multiplié " + v[0] + " pour obtenir " + v[0] * k + " ? Pour la dernière question, teste les nouvelles longueurs.",
          correction: "<p>" + fr(v[0] * k) + " ÷ " + v[0] + " = " + k + " : on multiplie tout par " + k + ". Côté moyen : " + v[1] + " × " + k + " = <b>" + fr(v[1] * k) + " cm</b>. Plus grand côté : " + v[2] + " × " + k + " = <b>" + fr(v[2] * k) + " cm</b>.</p><p>Vérification : " + fr(v[2] * k) + "² = " + fr(q2(v[2] * k)) + " et " + fr(v[0] * k) + "² + " + fr(v[1] * k) + "² = " + fr(q2(v[0] * k) + q2(v[1] * k)) + " : il est encore rectangle.</p>" +
            "<p>En ajoutant " + d + " : " + C + "² = " + fr(C * C) + ", mais " + A + "² + " + B + "² = " + fr(A * A + B * B) + ". Il n'est <b>pas rectangle</b> : ajouter déforme le triangle.</p>"
        };
      } },

    { id: "J6", c: 1, titre: "La première ligne fausse",
      gen: function () {
        var T = triangle(), e = U.pick([1, 2, 3, 4, 5, 6]), v = U.pick([[6, 8, 10], [9, 12, 15], [5, 12, 13], [8, 15, 17], [12, 16, 20]]), a = v[0], b = v[1], c = v[2];
        if (e === 4) c = U.pick([c + 1, c - 1]); if (c <= b) c = b + 2;
        var A = a * a, B = b * b, C = c * c, S = A + B, PQ = T.PQ, som = T.RP + "² + " + T.RQ + "²", non = "L'égalité de Pythagore n'est pas vérifiée : " + T.nom + " n'est pas rectangle.";
        var l = ["Le plus grand côté est [" + PQ + "].", "D'une part, " + PQ + "² = " + c + "² = " + C + ".", "D'autre part, " + som + " = " + A + " + " + B + " = " + S + ".",
          "On constate que " + PQ + "² = " + som + ".", "D'après la réciproque du théorème de Pythagore, " + T.nom + " est rectangle en " + T.R + "."], ex = "";
        if (e === 1) { l = ["Le plus grand côté est [" + T.RQ + "].", "D'une part, " + T.RQ + "² = " + b + "² = " + B + ".", "D'autre part, " + T.RP + "² + " + PQ + "² = " + A + " + " + C + " = " + (A + C) + ".", "On constate que " + T.RQ + "² ≠ " + T.RP + "² + " + PQ + "².", non]; ex = "Le plus grand côté est [" + PQ + "], qui mesure " + c + " cm. Tous les calculs suivants partent d'un mauvais choix."; }
        if (e === 2) { l[1] = "D'une part, " + PQ + "² = " + c + "² = " + 2 * c + "."; l[3] = "On constate que " + PQ + "² ≠ " + som + "."; l[4] = non; ex = c + "² = " + c + " × " + c + " = " + C + ", et pas " + c + " × 2."; }
        if (e === 3) { l[2] = "D'autre part, " + som + " = (" + a + " + " + b + ")² = " + (a + b) * (a + b) + "."; l[3] = "On constate que " + PQ + "² ≠ " + som + "."; l[4] = non; ex = "On met chaque longueur au carré, puis on additionne : " + A + " + " + B + " = " + S + "."; }
        if (e === 4) ex = C + " et " + S + " ne sont pas égaux. « Presque » ne suffit pas : on écrit ≠, et " + T.nom + " n'est pas rectangle.";
        if (e === 5) { l[4] = "D'après le théorème de Pythagore, " + T.nom + " est rectangle en " + T.R + "."; ex = "Pour prouver un angle droit, on cite la réciproque du théorème de Pythagore."; }
        if (e === 6) { l[4] = "D'après la réciproque du théorème de Pythagore, " + T.nom + " est rectangle en " + T.P + "."; ex = "L'angle droit est en face de [" + PQ + "] : le triangle est rectangle en " + T.R + "."; }
        var bon = Math.min(e, 5);
        return {
          enonce: "<p>" + T.RP + " = " + a + " cm ; " + T.RQ + " = " + b + " cm ; " + PQ + " = " + c + " cm.</p><p>Voici la copie d'un élève. Une erreur s'y cache.</p>" + U.redac(l.map(function (x, i) { return "<b>" + (i + 1) + ".</b> " + x; })),
          champs: [{ k: "choix", q: "La première ligne fausse est la ligne :", o: [1, 2, 3, 4, 5].map(function (i) { return { t: String(i), ok: i === bon, m: i < bon ? "La ligne " + i + " est juste. Continue à lire." : "Il y a déjà une erreur avant la ligne " + i + "." }; }) }],
          indice: "Relis la copie ligne par ligne, et refais chaque calcul. Arrête-toi à la première erreur.",
          correction: "<p>La première erreur est à la <b>ligne " + bon + "</b>. " + ex + "</p>"
        };
      } },

    { id: "J7", c: 1, titre: "Calculer ou vérifier ?",
      gen: function () {
        var T = triangle(), v = U.pick(TRIP.slice(1, 7)), a = v[0], b = v[1], c = v[2];
        var S = [
          { e: T.nom + " est rectangle en " + T.R + ". " + T.RP + " = " + a + " cm et " + T.RQ + " = " + b + " cm. Combien mesure [" + T.PQ + "] ?", r: 0 },
          { e: T.nom + " est rectangle en " + T.R + ". " + T.PQ + " = " + c + " cm et " + T.RP + " = " + a + " cm. Combien mesure [" + T.RQ + "] ?", r: 0 },
          { e: T.RP + " = " + a + " cm, " + T.RQ + " = " + b + " cm et " + T.PQ + " = " + c + " cm. L'angle en " + T.R + " est-il droit ?", r: 1 },
          { e: T.RP + " = " + a + " cm et " + T.RQ + " = " + b + " cm. Sur le dessin, l'angle en " + T.R + " a l'air droit. Combien mesure [" + T.PQ + "] ?", r: 2 },
          { e: "Dans " + T.nom + ", " + T.RP + " = " + a + " cm et " + T.RQ + " = " + b + " cm. " + T.nom + " est-il rectangle en " + T.R + " ?", r: 2 }];
        var deux = U.melange([S[U.rnd(0, 1)], S[2], S[U.rnd(3, 4)]]);
        var N = ["Calculer avec le théorème", "Vérifier l'égalité (trois longueurs)", "Impossible : il manque une information"];
        var M = ["Le théorème demande un angle droit écrit dans l'énoncé. Y en a-t-il un ?", "Pour vérifier l'égalité, il faut connaître les trois longueurs, et chercher un angle droit.", "Relis l'énoncé : tu as tout ce qu'il faut."];
        return {
          enonce: "<p>Ne calcule rien. Pour chaque situation, choisis ce que tu peux faire.</p>",
          champs: deux.map(function (s, i) { return { k: "choix", q: "<b>" + "abc"[i] + ".</b> " + s.e, o: N.map(function (n, j) { return { t: n, ok: j === s.r, m: M[j] }; }) }; }),
          indice: "Deux questions : que sait-on ? que cherche-t-on ? Un angle qui « a l'air » droit n'est pas une information.",
          correction: deux.map(function (s, i) { return "<p><b>" + "abc"[i] + ".</b> <b>" + N[s.r] + ".</b> " + ["L'angle droit est donné et on cherche une longueur.", "On connaît les trois longueurs et on cherche un angle droit : réciproque ou contraposée.", "On ne connaît que deux longueurs, et aucun angle droit n'est donné."][s.r] + "</p>"; }).join("")
        };
      } },

    { id: "J8", c: 1, cahier: true, titre: "Je rédige comme en classe",
      gen: function () {
        var T = triangle(), L = longueurs([[2.4, 1.8, 3], [3.5, 1.2, 3.7], [4.5, 2.8, 5.3], [6.3, 1.6, 6.5], [5.6, 3.3, 6.5], [7.2, 5.4, 9]], pile(), 0.1);
        return {
          champs: [U.n(T.PQ + "² =", U.r(q2(L[2]), 6)), U.n(T.RP + "² + " + T.RQ + "² =", U.r(q2(L[0]) + q2(L[1]), 6)), U.q(T.nom + " est-il rectangle ?", Math.abs(q2(L[2]) - q2(L[0]) - q2(L[1])) < 1e-6 ? "Oui" : "Non", [Math.abs(q2(L[2]) - q2(L[0]) - q2(L[1])) < 1e-6 ? "Non" : "Oui"], 1)],
          enonce: "<p>" + txtCotes(T, L, "cm") + ".</p><p>Le triangle " + T.nom + " est-il rectangle ? Rédige ta réponse dans ton cahier. Si c'est « non », écris les deux conclusions.</p>",
          indice: "Cinq lignes : le plus grand côté, d'une part, d'autre part, on constate que, la conclusion.",
          correction: red(T, L) + '<p class="cor-note">Vérifie dans ta copie : les deux calculs sont séparés, et le signe = ou ≠ arrive seulement à la quatrième ligne.</p>'
        };
      } },

    /* =================== CEINTURE VERTE =================== */
    { id: "V1", c: 2, titre: "Le côté caché dans le périmètre",
      gen: function () {
        var T = triangle(), oui = Math.random() < 0.6, L = longueurs([[6, 8, 10], [5, 12, 13], [9, 12, 15], [4.5, 6, 7.5], [8, 15, 17], [2.5, 6, 6.5]], oui, 0.5), N = [T.RP, T.RQ, T.PQ], i = U.rnd(0, 2), P = U.r(L[0] + L[1] + L[2]);
        var d = [0, 1, 2].filter(function (j) { return j !== i; });
        return {
          enonce: "<p>Le triangle " + T.nom + " a un périmètre de " + fr(P) + " cm. On sait que " + N[d[0]] + " = " + fr(L[d[0]]) + " cm et " + N[d[1]] + " = " + fr(L[d[1]]) + " cm.</p><p>Est-il rectangle ?</p>",
          champs: [{ k: "num", pre: N[i] + " =", post: "cm", ans: L[i], p: [{ v: U.r(L[d[0]] + L[d[1]]), m: "C'est la somme des deux côtés connus. Enlève-la du périmètre." }] }, sommet(T, oui)],
          indice: "Trouve d'abord la troisième longueur. Ensuite seulement, cherche le plus grand côté.",
          correction: "<p><b>Étape 1.</b> " + N[i] + " = " + fr(P) + " − " + fr(L[d[0]]) + " − " + fr(L[d[1]]) + " = <b>" + fr(L[i]) + " cm</b>.</p><p><b>Étape 2.</b></p>" + red(T, L)
        };
      } },

    { id: "V2", c: 2, titre: "Coupé par la hauteur",
      gen: function () {
        var v = U.pick([[12, 9, 16, 15, 20], [24, 18, 32, 30, 40], [4.8, 3.6, 6.4, 6, 8], [12, 5, 16, 13, 20], [8, 6, 15, 10, 17], [12, 9, 5, 15, 13]]), h = v[0], x = v[1], y = v[2], ab = v[3], ac = v[4], bc = U.r(x + y);
        var m = Math.max(ab, ac, bc), oui = U.r(ab * ab + ac * ac) === q2(bc);
        var f = F.cadrer([[0, -h], [-x, 0], [y, 0]], 300, 200, 34), A = f([0, -h]), B = f([-x, 0]), C = f([y, 0]), H = f([0, 0]);
        var T = nomme("ABC", "A", "B", "C"), L = [ab, ac, bc];
        if (ab === m) { T = nomme("ABC", "C", "A", "B"); L = [ac, bc, ab]; }
        return {
          enonce: "<p>Le segment [AH] est perpendiculaire à [BC]. AH = " + fr(h) + " cm, BH = " + fr(x) + " cm et HC = " + fr(y) + " cm.</p><p>L'angle en A du triangle ABC est-il droit ?</p>",
          fig: F.svg(300, 200, "Triangle ABC coupé par la hauteur [AH], avec H sur [BC]", F.P([A, B, C], "#f3f7fe") + F.L(A, H, OR, 2.6) + F.D(H, A, C, 11) + pt(A, "A", 0, -15) + pt(B, "B", -13, 10) + pt(C, "C", 13, 10) + pt(H, "H", 0, 17)),
          champs: [
            { k: "num", pre: "AB =", post: "cm", ans: ab, p: [{ v: U.r(h + x), m: "Tu as additionné les longueurs. Additionne leurs carrés." }, { v: q2(ab), m: "C'est AB². Il reste la racine carrée." }] },
            { k: "num", pre: "AC =", post: "cm", ans: ac, p: [{ v: U.r(h + y), m: "Tu as additionné les longueurs. Additionne leurs carrés." }, { v: q2(ac), m: "C'est AC². Il reste la racine carrée." }] },
            ouiNon(oui, "L'angle en A du triangle ABC est droit :")],
          indice: "Il y a deux petits triangles rectangles en H : ils donnent AB et AC. Pour BC, regarde la figure. Ensuite, teste ABC.",
          correction: "<p><b>Étape 1.</b> ABH et ACH sont rectangles en H. D'après le théorème de Pythagore :</p><p>AB² = " + fr(h) + "² + " + fr(x) + "² = " + fr(q2(ab)) + ", donc AB = <b>" + fr(ab) + " cm</b>.<br>AC² = " + fr(h) + "² + " + fr(y) + "² = " + fr(q2(ac)) + ", donc AC = <b>" + fr(ac) + " cm</b>.</p><p>Et BC = " + fr(x) + " + " + fr(y) + " = " + fr(bc) + " cm.</p><p><b>Étape 2.</b> Je teste ABC.</p>" + red(T, L) + phrase(oui ? "L'angle en A est droit." : "L'angle en A n'est pas droit.")
        };
      } },

    { id: "V3", c: 2, titre: "Parallélogramme… ou rectangle ?",
      gen: function () {
        var oui = pile(), L = longueurs([[6, 8, 10], [5, 12, 13], [4.5, 6, 7.5], [9, 12, 15], [2.8, 2.1, 3.5]], oui, 0.5), T = nomme("ABC", "B", "A", "C");
        var A = [70, 40], B = [236, 40], C = [216, 156], D = [50, 156];
        return {
          enonce: "<p>ABCD est un parallélogramme. AB = " + fr(L[0]) + " cm, BC = " + fr(L[1]) + " cm et AC = " + fr(L[2]) + " cm.</p><p>Est-ce un rectangle ?</p>",
          fig: F.svg(300, 200, "Parallélogramme ABCD et sa diagonale [AC], dessinés à main levée", F.P([A, B, C, D], "#f3f7fe") + F.L(A, C, OR, 2.6, 'stroke-dasharray="7 5"') + pt(A, "A", -12, -10) + pt(B, "B", 12, -10) + pt(C, "C", 12, 12) + pt(D, "D", -12, 12) + F.T(150, 188, "figure à main levée", { s: 13, c: "fx fx-d" })),
          champs: deuxCalculs(L, "AC² =", "AB² + BC² =").concat([{ k: "choix", q: "ABCD est :", o: [
            { t: "un rectangle", ok: oui, m: "L'angle en B n'est pas droit : compare tes deux calculs." },
            { t: "un parallélogramme, mais pas un rectangle", ok: !oui, m: "L'angle en B est droit : compare tes deux calculs." },
            { t: "un losange", m: "Un losange a quatre côtés égaux. Ici, AB et BC sont différents." }] }]),
          indice: "Un parallélogramme avec un angle droit est un rectangle. Teste l'angle en B.",
          correction: red(T, L) + "<p>" + (oui ? "ABCD est un parallélogramme avec un angle droit en B : c'est <b>un rectangle</b>." : "L'angle en B n'est pas droit : ABCD <b>n'est pas un rectangle</b>.") + "</p>"
        };
      } },

    { id: "V4", c: 2, titre: "Presque un carré",
      gen: function () {
        var v = U.pick([[5, 7], [12, 17], [2.5, 3.5], [10, 14]]), a = v[0], d = v[1], T = nomme("ABC", "B", "A", "C");
        return {
          enonce: "<p>Les quatre côtés de ABCD mesurent " + fr(a) + " cm. Sa diagonale [AC] mesure " + fr(d) + " cm.</p><p>ABCD est-il un carré ?</p>",
          fig: F.svg(300, 230, "Un quadrilatère ABCD à quatre côtés égaux, avec sa diagonale [AC]", F.P([[64, 115], [150, 28], [236, 115], [150, 202]], "#f3f7fe") + F.L([64, 115], [236, 115], OR, 2.6, 'stroke-dasharray="7 5"') + pt([64, 115], "A", -14, 0) + pt([150, 28], "B", 0, -14) + pt([236, 115], "C", 14, 0) + pt([150, 202], "D", 0, 15) + F.T(150, 101, t(d) + " cm", { f: OR }) + F.T(98, 62, t(a) + " cm", { a: "end" })),
          champs: deuxCalculs([a, a, d], "AC² =", "AB² + BC² =").concat([{ k: "choix", q: "ABCD est :", o: [
            { t: "un carré", m: "Il lui faut des angles droits. Compare tes deux calculs : sont-ils vraiment égaux ?" },
            { t: "un losange, mais pas un carré", ok: true },
            { t: "un rectangle", m: "Un rectangle a des angles droits. Compare tes deux calculs." }] }]),
          indice: "Quatre côtés égaux : c'est déjà un losange. Pour un carré, il faut en plus un angle droit. Teste l'angle en B.",
          correction: red(T, [a, a, d]) + "<p>Quatre côtés égaux, mais pas d'angle droit en B : ABCD est un <b>losange, pas un carré</b>. À l'œil, impossible de le voir !</p>"
        };
      } },

    { id: "V5", c: 2, titre: "Les diagonales parlent",
      gen: function () {
        var oui = pile(), L = longueurs([[6, 8, 10], [5, 12, 13], [9, 12, 15], [3, 4, 5], [4.5, 6, 7.5]], oui, 0.5), oa = L[0], ob = L[1], ab = L[2], T = nomme("AOB", "O", "A", "B");
        if (oa < ob) { oa = L[1]; ob = L[0]; L = [oa, ob, ab]; }
        var A = [34, 112], C = [266, 112], B = [166, 26], D = [134, 198], O = [150, 112];
        return {
          enonce: "<p>ABCD est un parallélogramme de centre O. Ses diagonales mesurent AC = " + fr(2 * oa) + " cm et BD = " + fr(2 * ob) + " cm. De plus, AB = " + fr(ab) + " cm.</p><p>Est-ce un losange ?</p>",
          fig: F.svg(300, 235, "Parallélogramme ABCD de centre O avec ses diagonales, dessiné à main levée", F.P([A, B, C, D], "#f3f7fe") + F.L(A, C, OR, 2.2, 'stroke-dasharray="6 5"') + F.L(B, D, OR, 2.2, 'stroke-dasharray="6 5"') + pt(A, "A", -14, 0) + pt(B, "B", 6, -13) + pt(C, "C", 14, 0) + pt(D, "D", -10, 13) + F.T(O[0] + 13, O[1] + 13, "O", { s: 16, c: "fx fx-pt" }) + F.T(236, 222, "figure à main levée", { s: 13, c: "fx fx-d" })),
          champs: [
            { k: "num", pre: "OA =", post: "cm", ans: oa, p: [{ v: 2 * oa, m: "C'est toute la diagonale. O est son milieu." }] },
            { k: "num", pre: "OB =", post: "cm", ans: ob, p: [{ v: 2 * ob, m: "C'est toute la diagonale. O est son milieu." }] },
            { k: "choix", q: "ABCD est :", o: [
              { t: "un losange", ok: oui, m: "Il faut des diagonales perpendiculaires. Teste le triangle AOB : il n'est pas rectangle." },
              { t: "un parallélogramme, mais pas un losange", ok: !oui, m: "Teste le triangle AOB : il est rectangle en O." }] }],
          indice: "Un parallélogramme dont les diagonales sont perpendiculaires est un losange. Quel triangle faut-il tester ?",
          correction: "<p><b>Étape 1.</b> Les diagonales d'un parallélogramme se coupent en leur milieu : OA = " + fr(2 * oa) + " ÷ 2 = <b>" + fr(oa) + " cm</b> et OB = " + fr(2 * ob) + " ÷ 2 = <b>" + fr(ob) + " cm</b>.</p><p><b>Étape 2.</b></p>" + red(T, L) + "<p>" + (oui ? "Les diagonales sont perpendiculaires : le parallélogramme ABCD est <b>un losange</b>." : "Les diagonales ne sont pas perpendiculaires : ABCD <b>n'est pas un losange</b>.") + "</p>"
        };
      } },

    { id: "V6", c: 2, titre: "Une aire à débloquer",
      gen: function () {
        var T = triangle(), L = longueurs([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25], [20, 21, 29], [4.5, 6, 7.5]], true, 0), a = L[0], b = L[1], c = L[2];
        return {
          enonce: "<p>" + txtCotes(T, L, "cm") + ".</p><p>Trouve l'aire du triangle " + T.nom + ". Aucune hauteur n'est donnée !</p>",
          champs: [sommet(T, true), { k: "num", pre: "Aire =", post: "cm²", ans: U.r(a * b / 2), p: [
            { v: U.r(a * b), m: "C'est l'aire du rectangle. Le triangle en est la moitié." },
            { v: U.r(a * c / 2), m: "Utilise les deux côtés de l'angle droit, pas l'hypoténuse." }, { v: U.r(b * c / 2), m: "Utilise les deux côtés de l'angle droit, pas l'hypoténuse." },
            { v: U.r(a + b + c), m: "C'est le périmètre. On demande l'aire." }] }],
          indice: "Dans un triangle rectangle, un côté de l'angle droit sert de base, l'autre de hauteur. Prouve d'abord l'angle droit.",
          correction: "<p><b>Étape 1.</b> Je cherche un angle droit.</p>" + red(T, L) + "<p><b>Étape 2.</b> [" + T.RP + "] et [" + T.RQ + "] forment l'angle droit. Aire = (" + fr(a) + " × " + fr(b) + ") ÷ 2 = <b>" + fr(U.r(a * b / 2)) + " cm²</b>.</p>"
        };
      } },

    { id: "V7", c: 2, titre: "Rectangle sur quadrillage ?",
      gen: function () {
        var oui = Math.random() < 0.6, p, d, tries = 0;
        for (;;) {
          tries++;
          var x = U.pick([[2, 1], [3, 1], [1, 2], [2, 3], [3, 2], [1, 3], [4, 2]]), k = U.pick([1, 1, 2]), R = [U.rnd(0, 9), U.rnd(0, 9)], s = U.pick([1, -1]);
          var P = [R[0] + x[0], R[1] + x[1]], Q = [R[0] - s * k * x[1], R[1] + s * k * x[0]];
          if (!oui) Q = [Q[0] + U.pick([-1, 0, 1]), Q[1] + U.pick([-1, 1])];
          p = [R, P, Q];
          if (p.some(function (z) { return z[0] < 0 || z[1] < 0 || z[0] > 9 || z[1] > 9; })) continue;
          d = [car(R, P), car(R, Q), car(P, Q)];
          var m = d.slice().sort(function (y, z) { return y - z; }), aire = Math.abs((P[0] - R[0]) * (Q[1] - R[1]) - (Q[0] - R[0]) * (P[1] - R[1]));
          if ((m[0] + m[1] === m[2]) !== oui || m[1] === m[2] || aire < 5) continue;
          break;
        }
        function car(a, b) { return (a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]); }
        var ordre = U.melange([0, 1, 2]), n = ["", "", ""]; ordre.forEach(function (j, i) { n[j] = "ABC"[i]; });
        /* R doit être en face du plus grand côté */
        var mx = Math.max(d[0], d[1], d[2]), face = d[2] === mx ? 0 : (d[1] === mx ? 1 : 2);
        var au = [0, 1, 2].filter(function (j) { return j !== face; }).map(function (j) { return n[j]; }).sort(), T = nomme("ABC", n[face], au[0], au[1]);
        var c2 = {}; c2[seg("ABC", n[0], n[1])] = d[0]; c2[seg("ABC", n[0], n[2])] = d[1]; c2[seg("ABC", n[1], n[2])] = d[2];
        var pos = {}; [0, 1, 2].forEach(function (j) { pos[n[j]] = p[j]; });
        var g = 22, o = "", X = function (z) { return [41 + z[0] * g, 224 - z[1] * g]; };
        for (var i = 0; i <= 9; i++) o += F.L(X([i, 0]), X([i, 9]), "#dbe5f6", 1.2) + F.L(X([0, i]), X([9, i]), "#dbe5f6", 1.2);
        o += F.P(p.map(X), "rgba(31,111,214,.12)");
        var cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3;
        [0, 1, 2].forEach(function (j) { var z = X(p[j]), e = X([cx, cy]), l = Math.sqrt((z[0] - e[0]) * (z[0] - e[0]) + (z[1] - e[1]) * (z[1] - e[1])) || 1; o += pt(z, n[j], (z[0] - e[0]) / l * 14, (z[1] - e[1]) / l * 14); });
        function detail(s) { var a = pos[s[0]], b = pos[s[1]], h = Math.abs(a[0] - b[0]), v = Math.abs(a[1] - b[1]); return s + "² = " + h + "² + " + v + "² = <b>" + (h * h + v * v) + "</b>"; }
        var S = c2[T.RP] + c2[T.RQ];
        return {
          enonce: "<p>Chaque carreau mesure 1 cm de côté.</p><p>Trouve AB², AC² et BC² en comptant les carreaux. Le triangle ABC est-il rectangle ?</p>",
          fig: F.svg(280, 250, "Un triangle ABC dont les sommets sont sur un quadrillage", o),
          champs: ["AB", "AC", "BC"].map(function (s) {
            var a = pos[s[0]], b = pos[s[1]], h = Math.abs(a[0] - b[0]), v = Math.abs(a[1] - b[1]);
            return { k: "num", pre: s + "² =", ans: c2[s], p: [{ v: (h + v) * (h + v), m: "Mets chaque écart au carré, puis additionne." }, { v: h + v, m: "Tu as compté les carreaux. Il faut additionner les carrés des deux écarts." }] };
          }).concat([sommet(T, oui)]),
          indice: "Chaque côté est l'hypoténuse d'un petit triangle rectangle qui suit les carreaux. Compte les carreaux à l'horizontale, puis à la verticale. Garde les carrés : pas besoin de racine.",
          correction: "<p>Avec les écarts horizontaux et verticaux, d'après le théorème de Pythagore :</p><p>" + ["AB", "AC", "BC"].map(detail).join("<br>") + "</p><p>Le plus grand côté est [" + T.PQ + "] : " + T.PQ + "² = " + mx + " et " + T.RP + "² + " + T.RQ + "² = " + c2[T.RP] + " + " + c2[T.RQ] + " = " + S + ".</p><p>" + (oui ? "Égaux : d'après la " + REC + " du théorème de Pythagore, ABC est <b>rectangle en " + T.R + "</b>." : "Différents : l'égalité de Pythagore n'est pas vérifiée, ABC <b>n'est pas rectangle</b>.") + "</p>"
        };
      } },

    { id: "V8", c: 2, cahier: true, titre: "D'un triangle à l'autre",
      gen: function () {
        var v = U.pick([[6, 8, 10, 24, 26], [9, 12, 15, 8, 17], [9, 12, 15, 20, 25], [12, 16, 20, 21, 29], [12, 16, 20, 15, 25], [3, 4, 5, 12, 13]]), oui = pile(), ab = v[0], bc = v[1], ac = v[2], cd = v[3], ad = oui ? v[4] : v[4] + 1;
        var cs = (ac * ac + cd * cd - ad * ad) / (2 * ac * cd), base = Math.atan2(-ab, -bc), an = base + Math.acos(cs), Cc = [bc, 0];
        var f = F.cadrer([[0, -ab], [0, 0], Cc, [bc + cd * Math.cos(an), cd * Math.sin(an)]], 300, 230, 30), A = f([0, -ab]), B = f([0, 0]), C = f(Cc), D = f([bc + cd * Math.cos(an), cd * Math.sin(an)]);
        return {
          champs: [U.n("AC =", ac, "cm"), U.q("ACD est-il rectangle ?", oui ? "Oui, en C" : "Non", [oui ? "Non" : "Oui, en C", "Oui, en A"])],
          enonce: "<p>ABC est rectangle en B. AB = " + ab + " cm ; BC = " + bc + " cm ; CD = " + cd + " cm ; AD = " + ad + " cm.</p><p>Le triangle ACD est-il rectangle ? Rédige les deux étapes dans ton cahier.</p>",
          fig: F.svg(300, 230, "Deux triangles ABC et ACD collés le long de [AC] ; ABC est rectangle en B", F.P([A, B, C], "#eaf4ff") + F.P([A, C, D], "#fff6d6") + F.D(B, A, C) + pt(A, "A", -12, -8) + pt(B, "B", -12, 10) + pt(C, "C", 5, 16) + pt(D, "D", 13, 0)),
          indice: "Il manque une longueur dans ACD. Calcule-la d'abord dans ABC, où l'angle droit est donné.",
          correction: "<p><b>Étape 1.</b> Je calcule AC.</p>" + U.redac(["On a ABC un " + TR + " en B.", "D'après le théorème de Pythagore, on a : AB² + BC² = AC²", ab + "² + " + bc + "² = AC²", "AC² = " + ab * ab + " + " + bc * bc + " = " + ac * ac, "donc AC = √" + ac * ac + " = <b>" + ac + " cm</b>."]) + "<p><b>Étape 2.</b> Je teste ACD.</p>" + red(nomme("ACD", "C", "A", "D"), [ac, cd, ad]) + '<p class="cor-note">Deux outils différents : le théorème pour calculer, puis ' + (oui ? "sa réciproque pour prouver." : "l'égalité fausse pour dire non.") + "</p>"
        };
      } },

    /* =================== CEINTURE BLEUE =================== */
    { id: "C1", c: 3, titre: "Le sapin de la place",
      gen: function () {
        var oui = pile(), v = U.pick([[3.6, 1.5, 3.9], [4.8, 2, 5.2], [4.5, 2.4, 5.1], [4.2, 4, 5.8], [4, 3, 5]]), h = v[0], d = v[1], c = oui ? v[2] : U.r(v[2] + U.pick([-0.1, 0.1])), L = [h, d, c], T = nomme("PTA", "P", "T", "A");
        var o = SOL + '<rect x="104" y="150" width="12" height="34" fill="#8a5a2b" stroke="' + INK + '" stroke-width="2"/>';
        o += F.P([[110, 92], [160, 154], [60, 154]], "#2fa35b") + F.P([[110, 56], [150, 112], [70, 112]], "#38b368") + F.P([[110, 24], [138, 72], [82, 72]], "#45c277");
        o += '<path d="M110 6l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#ffd23f" stroke="' + INK + '" stroke-width="1.6"/>';
        [[96, 66], [122, 64], [88, 104], [110, 98], [134, 106], [80, 146], [110, 140], [142, 146]].forEach(function (p, i) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + ["#e4553f", "#ffd23f", "#1f6fd6"][i % 3] + '" stroke="' + INK + '" stroke-width="1.2"/>'; });
        o += F.L([110, 48], [234, 184], INK, 3) + '<circle cx="110" cy="48" r="4" fill="' + INK + '"/><circle cx="234" cy="184" r="4" fill="' + INK + '"/>' + pt([110, 48], "T", 18, -8) + pt([234, 184], "A", 14, -10) + pt([110, 184], "P", -16, -10);
        return {
          enonce: "<p>Le sapin de la place est tenu par un câble [TA]. Le câble est attaché au tronc en T, et au sol en A.</p><p>PT = " + fr(h) + " m, PA = " + fr(d) + " m et TA = " + fr(c) + " m. Le sol est horizontal.</p><p>Le tronc est-il bien vertical ?</p>",
          fig: F.svg(300, 200, "Un sapin décoré : un câble va du point T, sur le tronc, au point A, sur le sol ; P est le pied du sapin", o),
          champs: deuxCalculs(L).concat([ouiNon(oui, "Le tronc est vertical :")]),
          indice: "Le tronc est vertical s'il fait un angle droit avec le sol. Quel triangle faut-il tester ?",
          correction: "<p>Le tronc est vertical si PTA est rectangle en P.</p>" + red(T, L) + phrase(oui ? "Oui, le sapin est bien droit." : "Non, le sapin penche.")
        };
      } },

    { id: "C2", c: 3, titre: "Ciné en plein air",
      gen: function () {
        var oui = Math.random() < 0.4, v = U.pick([[8, 6, 10], [6.4, 4.8, 8], [7.2, 5.4, 9], [6, 4.5, 7.5], [5.6, 4.2, 7]]), a = v[0], b = v[1], c = v[2], d = oui ? c : U.r(c + U.pick([-0.2, -0.1, 0.1, 0.2])), L = [a, b, d];
        var o = '<rect x="0" y="0" width="300" height="200" rx="8" fill="#22305e"/>' + [[24, 22], [70, 12], [272, 30], [250, 14], [14, 80], [288, 96]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.8" fill="#ffd23f"/>'; }).join("");
        o += '<rect x="0" y="176" width="300" height="24" fill="#2f6b45"/>' + F.L([70, 40], [70, 178], "#9aa6b2", 5) + F.L([230, 40], [230, 178], "#9aa6b2", 5) + F.P([[70, 34], [230, 34], [230, 154], [70, 154]], "#ffffff") + F.L([70, 34], [230, 154], OR, 3, 'stroke-dasharray="7 5"');
        o += F.T(150, 22, t(a) + " m", { f: "#fff" }) + F.T(240, 94, t(b) + " m", { a: "start", f: "#fff" }) + F.T(136, 112, t(d) + " m", { a: "end", f: OR });
        return {
          enonce: "<p>Pour une séance en plein air, on monte un écran. Ses côtés opposés sont égaux : " + fr(a) + " m et " + fr(b) + " m. Sa " + DIAG + " mesure " + fr(d) + " m.</p><p>L'écran est-il bien rectangulaire ?</p>",
          fig: F.svg(300, 200, "Un écran de cinéma en plein air de " + t(a) + " m sur " + t(b) + " m, avec sa diagonale de " + t(d) + " m", o),
          champs: [{ k: "num", pre: "Dans un vrai rectangle, la diagonale mesure", post: "m", ans: c, p: [{ v: U.r(a + b), m: "Tu as additionné les longueurs. Additionne leurs carrés." }, { v: q2(c), m: "C'est le carré de la diagonale. Il reste la racine carrée." }] },
            { k: "choix", q: "Que faut-il faire ?", o: [
              { t: "Rien : l'écran est rectangulaire", ok: oui, m: "La diagonale mesurée n'est pas celle d'un vrai rectangle." },
              { t: "Redresser l'écran", ok: !oui, m: "La diagonale mesurée est exactement celle d'un vrai rectangle." }] }],
          indice: "Calcule la diagonale d'un vrai rectangle de " + t(a) + " m sur " + t(b) + " m. Puis compare avec la mesure.",
          correction: "<p>Dans un vrai rectangle : diagonale² = " + fr(a) + "² + " + fr(b) + "² = " + fr(q2(a)) + " + " + fr(q2(b)) + " = " + fr(q2(c)) + ", donc la diagonale mesure √" + fr(q2(c)) + " = <b>" + fr(c) + " m</b>.</p><p>On a mesuré " + fr(d) + " m : " + (oui ? "c'est la même longueur. L'égalité de Pythagore est vérifiée, l'angle est droit. Les côtés opposés sont égaux, donc <b>l'écran est rectangulaire</b>." : "ce n'est pas la même longueur. L'égalité de Pythagore n'est pas vérifiée (" + fr(d) + "² = " + fr(q2(d)) + "). <b>Il faut redresser l'écran.</b>") + "</p>"
        };
      } },

    { id: "C3", c: 3, titre: "La boucle du cross",
      gen: function () {
        var v = U.pick([[300, 400, 500, 1], [600, 800, 1000, 1], [500, 1200, 1300, 1], [400, 750, 850, 1], [300, 420, 480, 0], [600, 850, 950, 0], [400, 780, 820, 0]]), oui = !!v[3], L = v.slice(0, 3), P = L[0] + L[1] + L[2], T = nomme("ABC", "B", "A", "C");
        return {
          enonce: "<p>Au cross du collège, on court tout droit de A à B, puis de B à C, puis de C à A.</p><p>AB = " + fr(L[0]) + " m, BC = " + fr(L[1]) + " m et CA = " + fr(L[2]) + " m. Naïm court à 12 km/h.</p><p>Le virage en B est-il à angle droit ? Combien de minutes dure un tour ?</p>",
          fig: tg({ n: ["B", "A", "C"], L: L, lab: L.map(function (x) { return x + " m"; }), th: 180, s: 1, fond: "#e3f3d3", W: 300, alt: "Le parcours du cross : un triangle ABC" }),
          champs: [ouiNon(oui, "Le virage en B est à angle droit :"), { k: "num", pre: "Durée d'un tour =", post: "min", ans: P / 200, p: [{ v: P / 12000, m: "C'est la durée en heures. Convertis-la en minutes." }, { v: P / 12, m: "Attention aux unités : la distance est en mètres, la vitesse en km/h." }] }],
          indice: "Teste le triangle ABC. Pour la durée : 12 km en 60 min, cela fait combien de mètres en 1 min ?",
          correction: red(T, L) + phrase(oui ? "Oui, le virage en B est à angle droit." : "Non, le virage en B n'est pas à angle droit.") + "<p>Un tour : " + L.map(function (x) { return fr(x); }).join(" + ") + " = " + fr(P) + " m. Naïm fait 12 000 m en 60 min, donc 200 m en 1 min.</p><p>Durée : " + fr(P) + " ÷ 200 = <b>" + fr(P / 200) + " min</b>.</p>"
        };
      } },

    { id: "C4", c: 3, titre: "L'équerre imprimée en 3D",
      gen: function () {
        var oui = pile(), v = U.pick([[60, 91, 109], [48, 55, 73], [65, 72, 97], [36, 77, 85], [39, 80, 89], [33, 56, 65]]), L = [v[0], v[1], oui ? v[2] : v[2] + U.pick([-1, 1])], T = nomme("EQR", "E", "Q", "R");
        return {
          enonce: "<p>Lina a imprimé une équerre EQR en 3D. Elle la mesure : EQ = " + L[0] + " mm, ER = " + L[1] + " mm et QR = " + fr(L[2] / 10) + " cm.</p><p>Son équerre est-elle juste ?</p>",
          fig: tg({ n: ["E", "Q", "R"], L: L, lab: [L[0] + " mm", L[1] + " mm", t(L[2] / 10) + " cm"], th: -90, s: 1, fond: "#ffe1b8", W: 300, alt: "Une équerre triangulaire EQR" }),
          champs: [{ k: "num", pre: "QR =", post: "mm", ans: L[2], p: [{ v: L[2] / 10, m: "C'est la longueur en cm. Convertis-la en mm." }] }, ouiNon(oui, "L'équerre a un angle droit :")],
          indice: "Mets les trois longueurs en mm. Puis teste le triangle avec la calculatrice.",
          correction: "<p>QR = " + fr(L[2] / 10) + " × 10 = <b>" + L[2] + " mm</b>.</p>" + red(T, L) + phrase(oui ? "L'équerre de Lina est juste." : "L'équerre de Lina est fausse : il faut la réimprimer. Un seul millimètre a suffi !")
        };
      } },

    { id: "C5", c: 3, titre: "Le plan de la chambre",
      gen: function () {
        var oui = pile(), v = U.pick([[6, 8, 10], [7.2, 5.4, 9], [6.4, 4.8, 8], [8.4, 6.3, 10.5], [6, 4.5, 7.5]]), L = [v[0], v[1], oui ? v[2] : U.r(v[2] + U.pick([-0.2, 0.2]))], T = nomme("ABC", "B", "A", "C");
        var A = [54, 38], B = [54, 160], C = [236, 160];
        var o = '<rect x="6" y="6" width="288" height="188" rx="6" fill="#fffdf4" stroke="#d9d3bd"/>' + F.L(A, B, INK, 6, 'stroke-linecap="round"') + F.L(B, C, INK, 6, 'stroke-linecap="round"') + F.L(A, C, OR, 2.6, 'stroke-dasharray="7 5"');
        o += '<rect x="66" y="118" width="58" height="32" rx="4" fill="#cfe0fb" stroke="' + INK + '" stroke-width="1.6"/><rect x="70" y="122" width="14" height="24" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="1.3"/>' + pt(A, "A", 0, -16) + pt(B, "B", -16, 12) + pt(C, "C", 14, 12) + F.T(42, 98, "mur", { s: 13, a: "end", c: "fx fx-d" }) + F.T(150, 178, "mur", { s: 13, c: "fx fx-d" });
        return {
          enonce: "<p>Tom mesure le plan de sa chambre : AB = " + fr(L[0]) + " cm, BC = " + fr(L[1]) + " cm et AC = " + fr(L[2]) + " cm. Sur ce plan, 1 cm représente 50 cm.</p><p>Combien mesure le mur [AB] en vrai ? Une armoire à angle droit ira-t-elle parfaitement dans le coin B ?</p>",
          fig: F.svg(300, 200, "Le plan d'une chambre : deux murs [AB] et [BC], et la diagonale [AC]", o),
          champs: [{ k: "num", pre: "Le mur [AB] mesure", post: "m", ans: U.r(L[0] * 0.5), p: [{ v: U.r(L[0] * 50), m: "C'est la longueur en cm. Donne-la en mètres." }, { v: U.r(L[0] / 50), m: "En vrai, le mur est plus grand que sur le plan : on multiplie par 50." }] }, ouiNon(oui, "Le coin B est à angle droit :")],
          indice: "Un plan ne change pas les angles : tu peux tester le triangle avec les longueurs du plan.",
          correction: "<p>AB = " + fr(L[0]) + " × 50 = " + fr(U.r(L[0] * 50)) + " cm = <b>" + fr(U.r(L[0] * 0.5)) + " m</b> en vrai.</p><p>Un plan garde les angles. Je teste avec les longueurs du plan.</p>" + red(T, L) + phrase(oui ? "Le coin B est droit : l'armoire ira parfaitement." : "Le coin B n'est pas droit : il restera un espace entre l'armoire et le mur.")
        };
      } },

    { id: "C6", c: 3, titre: "La tablette d'angle",
      gen: function () {
        var T = triangle(), L = longueurs([[48, 64, 80], [30, 40, 50], [45, 60, 75], [36, 48, 60], [40, 42, 58]], true, 0), a = L[0], b = L[1], c = L[2];
        return {
          enonce: "<p>Sarah a découpé une tablette triangulaire " + T.nom + ". " + txtCotes(T, L, "cm") + ".</p><p>Elle veut la poser dans le coin de sa chambre, où les deux murs sont perpendiculaires. Elle veut aussi peindre le dessus.</p>",
          fig: tg({ n: [T.R, T.P, T.Q], L: L, fond: "#e8c08f", alt: "Une tablette triangulaire " + T.nom }),
          champs: [{ k: "choix", q: "Quel sommet met-elle dans le coin ?", o: [T.R, T.P, T.Q].sort().map(function (X) { return { t: X, ok: X === T.R, m: "L'angle droit est en face du plus grand côté. Cherche-le." }; }).concat([{ t: "Aucun : la tablette n'a pas d'angle droit", m: "Fais les deux calculs : l'égalité est vérifiée." }]) },
            { k: "num", pre: "Surface à peindre =", post: "cm²", ans: a * b / 2, p: [{ v: a * b, m: "C'est l'aire du rectangle. Le triangle en est la moitié." }, { v: a * c / 2, m: "Utilise les deux côtés de l'angle droit." }, { v: b * c / 2, m: "Utilise les deux côtés de l'angle droit." }, { v: a + b + c, m: "C'est le périmètre. On demande l'aire." }] }],
          indice: "Un coin à angle droit demande un sommet à angle droit. Prouve qu'il existe, puis sers-t'en pour l'aire.",
          correction: red(T, L) + phrase("Sarah met le sommet " + T.R + " dans le coin.") + "<p>Aire = (" + T.RP + " × " + T.RQ + ") ÷ 2 = (" + a + " × " + b + ") ÷ 2 = <b>" + fr(a * b / 2) + " cm²</b>.</p>"
        };
      } },

    { id: "C7", c: 3, titre: "Le robot a-t-il bien tourné ?",
      gen: function () {
        var oui = pile(), v = U.pick([[2.4, 1.8, 3], [3.5, 1.2, 3.7], [1.6, 1.2, 2], [2.8, 2.1, 3.5], [1.5, 0.8, 1.7]]), L = [v[0], v[1], oui ? v[2] : U.r(v[2] + U.pick([-0.1, 0.1]))], T = nomme("DVA", "V", "D", "A");
        var D = [46, 160], V = [226, 160], A = [226, 52];
        var o = F.L(D, V, "#1f6fd6", 3.5) + F.L(V, A, "#1f6fd6", 3.5) + F.L(D, A, OR, 2.6, 'stroke-dasharray="7 5"') + F.T(D[0] + 8, D[1] + 19, "D (départ)", { s: 15 }) + pt(V, "V", 12, 14);
        o += '<g transform="translate(226 40)"><rect x="-15" y="-11" width="30" height="22" rx="6" fill="#ffd23f" stroke="' + INK + '" stroke-width="2"/><circle cx="-6" cy="-2" r="2.6" fill="' + INK + '"/><circle cx="6" cy="-2" r="2.6" fill="' + INK + '"/><path d="M-5 5h10M0 -11v-8" stroke="' + INK + '" stroke-width="2"/><circle cx="0" cy="-20" r="3" fill="#e4553f"/></g>' + F.T(256, 44, "A", { s: 18, c: "fx fx-pt" });
        o += F.T(152, 179, t(L[0]) + " m") + F.T(236, 108, t(L[1]) + " m", { a: "start" }) + F.T(120, 94, t(L[2]) + " m", { a: "end", f: OR });
        return {
          enonce: "<p>Un robot part de D et avance de " + fr(L[0]) + " m jusqu'en V. Il tourne, puis avance de " + fr(L[1]) + " m jusqu'en A.</p><p>Il est maintenant à " + fr(L[2]) + " m de son départ. Il devait tourner à angle droit : l'a-t-il fait ?</p>",
          fig: F.svg(300, 200, "Le trajet du robot : de D à V, puis de V à A ; la distance DA est en pointillés", o),
          champs: deuxCalculs(L).concat([ouiNon(oui, "Le robot a tourné à angle droit :")]),
          indice: "Le trajet et la distance au départ forment un triangle. L'angle à tester est en V.",
          correction: red(T, L) + phrase(oui ? "Oui, le robot a tourné à angle droit." : "Non, le robot est mal réglé.")
        };
      } },

    { id: "C8", c: 3, cahier: true, titre: "Le mur d'escalade",
      gen: function () {
        var v = U.pick([[8.4, 3.5, 9.1], [7.2, 2.1, 7.5], [6, 2.5, 6.5], [9.6, 2.8, 10]]), oui = pile(), L = [v[0], v[1], oui ? v[2] : U.r(v[2] + 0.2)], T = nomme("PRS", "P", "R", "S");
        var o = SOL + '<rect x="196" y="14" width="40" height="170" fill="#d9dee8" stroke="' + INK + '" stroke-width="2.5"/>';
        [[210, 40], [224, 64], [208, 88], [222, 112], [210, 138], [224, 160]].forEach(function (p, i) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="' + ["#e4553f", "#ffd23f", "#2fa35b", "#1f6fd6"][i % 4] + '" stroke="' + INK + '" stroke-width="1.5"/>'; });
        o += F.L([196, 26], [104, 184], OR, 3) + '<circle cx="196" cy="26" r="4.5" fill="' + INK + '"/><circle cx="104" cy="184" r="4.5" fill="' + INK + '"/>' + pt([196, 26], "R", -14, -8) + pt([104, 184], "S", -12, -12) + pt([196, 184], "P", -14, -12) + F.T(138, 98, "corde", { a: "end", s: 14, c: "fx fx-d" });
        return {
          champs: [U.n("RS² =", U.r(q2(L[2]), 6)), U.n("PR² + PS² =", U.r(q2(L[0]) + q2(L[1]), 6)), U.q("Le mur est-il vertical ?", oui ? "Oui" : "Non", [oui ? "Non" : "Oui"], 1)],
          enonce: "<p>Une corde bien tendue relie le haut R d'un mur d'escalade à un point S du sol. P est le pied du mur. Le sol est horizontal.</p><p>PR = " + fr(L[0]) + " m, PS = " + fr(L[1]) + " m et la corde mesure RS = " + fr(L[2]) + " m.</p><p>Le mur est-il vertical ? Rédige dans ton cahier, avec une phrase-réponse.</p>",
          fig: F.svg(300, 200, "Un mur d'escalade de pied P et de sommet R ; une corde tendue relie R au point S du sol", o),
          indice: "Le mur est vertical si le triangle PRS a un angle droit au pied du mur.",
          correction: "<p>Le mur est vertical si PRS est rectangle en P.</p>" + red(T, L) + phrase(oui ? "Le mur est vertical." : "Le mur n'est pas vertical : il penche.")
        };
      } },

    /* =================== CEINTURE NOIRE =================== */
    { id: "N1", c: 4, titre: "Plus grand ou plus petit que 90° ?",
      gen: function () {
        var v = U.pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), i = U.pick([-1, 1, 1, -1, 0]), L = [v[0], v[1], v[2] + i], C = q2(L[2]), S = q2(L[0]) + q2(L[1]);
        if (L[2] <= L[1]) { L[2] = L[1] + 0.5; C = q2(L[2]); }
        var o = "", O = [96, 168], bras = 110;
        [[60, "#2fa35b"], [90, INK], [118, "#e4553f"]].forEach(function (z) {
          var a = z[0] * Math.PI / 180, p = [O[0] + 86 * Math.cos(a), O[1] - 86 * Math.sin(a)];
          o += F.L(p, [O[0] + bras, O[1]], z[1], 2, 'stroke-dasharray="6 5"') + F.L(O, p, z[1], 5, 'stroke-linecap="round"');
        });
        o += F.L(O, [O[0] + bras, O[1]], INK, 5, 'stroke-linecap="round"') + '<circle cx="' + O[0] + '" cy="' + O[1] + '" r="7" fill="#ffd23f" stroke="' + INK + '" stroke-width="2"/>' + F.T(O[0], O[1] + 20, "charnière", { s: 13, c: "fx fx-d" });
        return {
          enonce: "<p>Deux barres de " + L[0] + " cm et " + L[1] + " cm sont fixées par une charnière. Quand on les ouvre, leurs extrémités s'éloignent.</p><p>Les extrémités sont à " + fr(L[2]) + " cm l'une de l'autre. Sans rapporteur, que dire de l'angle de la charnière ?</p>",
          fig: F.svg(280, 200, "Deux barres sur une charnière, dans trois positions plus ou moins ouvertes", o),
          champs: [{ k: "num", pre: "Pour un angle droit, l'écart serait de", post: "cm", ans: v[2], p: [{ v: v[0] + v[1], m: "Là, les barres seraient alignées. Pense à Pythagore." }, { v: q2(v[2]), m: "C'est le carré de l'écart. Il reste la racine carrée." }] },
            { k: "choix", q: "L'angle de la charnière est :", o: [
              { t: "plus petit que 90°", ok: C < S, m: "Compare l'écart mesuré avec celui de l'angle droit." }, { t: "égal à 90°", ok: C === S, m: "L'écart n'est pas celui de l'angle droit." }, { t: "plus grand que 90°", ok: C > S, m: "Compare l'écart mesuré avec celui de l'angle droit." }] }],
          indice: "Calcule l'écart quand la charnière est à angle droit. Ici, est-elle plus ouverte ou plus fermée ?",
          correction: "<p>Avec un angle droit, d'après le théorème de Pythagore : écart² = " + L[0] + "² + " + L[1] + "² = " + S + ", donc l'écart serait de √" + S + " = <b>" + v[2] + " cm</b>.</p><p>Ici, l'écart est de " + fr(L[2]) + " cm. " + (C === S ? "C'est exactement celui de l'angle droit : l'angle est <b>égal à 90°</b> (réciproque du théorème de Pythagore)." : C > S ? "Les extrémités sont plus éloignées : la charnière est plus ouverte, l'angle est <b>plus grand que 90°</b>." : "Les extrémités sont plus proches : la charnière est plus fermée, l'angle est <b>plus petit que 90°</b>.") + '</p><p class="cor-note">Comparer les carrés dit donc plus que « oui » ou « non » : cela dit aussi si l\'angle est trop ouvert ou trop fermé.</p>'
        };
      } },

    { id: "N2", c: 4, titre: "Les baguettes",
      gen: function () {
        var s = U.pick([[3, 4, 5, 12, 13], [6, 8, 10, 15, 17], [9, 12, 15, 20, 25], [9, 12, 15, 16, 20], [6, 8, 10, 12, 14], [5, 9, 12, 13, 15], [9, 12, 15, 16, 20, 25], [7, 15, 20, 24, 25], [5, 10, 13, 24, 26]]), tr = [];
        for (var i = 0; i < s.length; i++) for (var j = i + 1; j < s.length; j++) for (var k = j + 1; k < s.length; k++) if (s[i] * s[i] + s[j] * s[j] === s[k] * s[k]) tr.push([s[i], s[j], s[k]]);
        var o = "", col = ["#e4553f", "#ffb021", "#2fa35b", "#1f6fd6", "#8a5ad0", "#c2571a"];
        s.forEach(function (x, i) { var y = 22 + i * 28, l = 215 * x / s[s.length - 1]; o += '<rect x="48" y="' + y + '" width="' + l.toFixed(1) + '" height="12" rx="6" fill="' + col[i] + '" stroke="' + INK + '" stroke-width="1.8"/>' + F.T(36, y + 6, t(x), { a: "end" }); });
        return {
          enonce: "<p>Zoé a " + s.length + " baguettes. Leurs longueurs sont sur la figure, en cm.</p><p>Elle en choisit trois et les met bout à bout pour former un triangle. Combien de triangles <b>rectangles</b> différents peut-elle faire ?</p>",
          fig: F.svg(280, 28 * s.length + 24, "Des baguettes de " + s.join(", ") + " cm", o),
          champs: [{ k: "num", pre: "Nombre de triangles rectangles :", ans: tr.length, p: [{ v: tr.length - 1, m: "Il en manque encore un. Range les carrés dans une liste." }, { v: tr.length + 1, m: "Il y en a un de trop. Vérifie chaque égalité." }] }],
          indice: "Écris la liste des carrés de toutes les longueurs. Puis cherche deux carrés dont la somme est aussi dans la liste.",
          correction: "<p>Les carrés : " + s.map(function (x) { return fr(x * x); }).join(" ; ") + ".</p><p>On cherche deux carrés dont la somme est dans la liste :</p><p>" + tr.map(function (x) { return fr(x[0] * x[0]) + " + " + fr(x[1] * x[1]) + " = " + fr(x[2] * x[2]) + " : triangle " + x.join(" ; "); }).join("<br>") + "</p><p>Il y a donc <b>" + tr.length + " triangle" + (tr.length > 1 ? "s" : "") + " rectangle" + (tr.length > 1 ? "s" : "") + "</b>.</p>"
        };
      } },

    { id: "N3", c: 4, titre: "Trois longueurs mystère",
      gen: function () {
        var v = U.pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [15, 20, 25], [10, 24, 26], [20, 21, 29]]), a = v[0], b = v[1], c = v[2], s = a + b;
        var lignes = [], x = Math.floor(s / 2); for (; x > a && lignes.length < 2; x--) lignes.push(x + "² + " + (s - x) + "² = " + fr(x * x + (s - x) * (s - x)) + " : trop petit");
        return {
          enonce: "<p>Un triangle est rectangle. Ses trois côtés sont des nombres entiers de cm.</p><p>Son périmètre est de " + (s + c) + " cm et son plus grand côté mesure " + c + " cm. Trouve les deux autres côtés.</p>",
          champs: [{ k: "num", pre: "Le plus petit côté =", post: "cm", ans: a, p: [{ v: b, m: "C'est l'autre côté. Écris ici le plus petit des deux." }] }, { k: "num", pre: "Le côté moyen =", post: "cm", ans: b, p: [{ v: a, m: "C'est le plus petit côté." }] }],
          indice: "Combien font les deux côtés ensemble ? Et leurs carrés ensemble ? Fais des essais, bien rangés.",
          correction: "<p>Ensemble, les deux côtés mesurent " + (s + c) + " − " + c + " = " + s + " cm. Et la somme de leurs carrés doit valoir " + c + "² = " + fr(c * c) + ".</p><p>J'essaie des paires dont la somme est " + s + " :</p><p>" + lignes.concat([lignes.length && x > a ? "…" : null, a + "² + " + b + "² = " + fr(a * a) + " + " + fr(b * b) + " = " + fr(c * c) + " : <b>c'est bon !</b>"]).filter(Boolean).join("<br>") + "</p><p>Les deux autres côtés mesurent <b>" + a + " cm</b> et <b>" + b + " cm</b>.</p>"
        };
      } },

    { id: "N4", c: 4, titre: "La hauteur secrète",
      gen: function () {
        var v = U.pick([[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [30, 40, 50]]), a = v[0], b = v[1], c = v[2], h = U.r(a * b / c), T = nomme("ABC", "A", "B", "C");
        var x = a * a / c, f = F.cadrer([[x, -h], [0, 0], [c, 0]], 300, 190, 34), A = f([x, -h]), B = f([0, 0]), C = f([c, 0]), H = f([x, 0]);
        return {
          enonce: "<p>AB = " + a + " cm, AC = " + b + " cm et BC = " + c + " cm. La droite (AH) est perpendiculaire à (BC).</p><p>Calcule AH. Aucune autre longueur n'est donnée !</p>",
          fig: F.svg(300, 190, "Triangle ABC et sa hauteur [AH], avec H sur [BC]", F.P([A, B, C], "#f3f7fe") + F.L(A, H, OR, 2.8) + F.D(H, A, C, 10) + pt(A, "A", 0, -15) + pt(B, "B", -13, 10) + pt(C, "C", 13, 10) + pt(H, "H", 0, 17) + F.T(H[0] + 9, (A[1] + H[1]) / 2 + 4, "?", { a: "start", s: 20 })),
          champs: [{ k: "num", pre: "Aire de ABC =", post: "cm²", ans: a * b / 2, p: [{ v: a * b, m: "Un triangle, c'est la moitié du rectangle." }, { v: a * c / 2, m: "Prouve d'abord où est l'angle droit : il est en face de [BC]." }, { v: b * c / 2, m: "Prouve d'abord où est l'angle droit : il est en face de [BC]." }] },
            { k: "num", pre: "AH =", post: "cm", ans: h, p: [{ v: U.r(h / 2), m: "Attention : aire = base × hauteur ÷ 2. N'oublie pas le ÷ 2 quand tu reviens en arrière." }] }],
          indice: "L'aire peut se calculer de deux façons : avec les côtés de l'angle droit, ou avec la base [BC] et la hauteur [AH].",
          correction: "<p><b>Étape 1.</b> Je prouve l'angle droit.</p>" + red(T, [a, b, c]) + "<p><b>Étape 2.</b> Aire = (AB × AC) ÷ 2 = (" + a + " × " + b + ") ÷ 2 = <b>" + fr(a * b / 2) + " cm²</b>.</p><p><b>Étape 3.</b> C'est aussi (BC × AH) ÷ 2. Donc " + c + " × AH = " + fr(a * b / 2) + " × 2 = " + fr(a * b) + ", et AH = " + fr(a * b) + " ÷ " + c + " = <b>" + fr(h) + " cm</b>.</p>"
        };
      } },

    { id: "N5", c: 4, titre: "Dans le carré",
      gen: function () {
        var v = U.pick([[4, 2, 1], [8, 4, 2], [12, 6, 3], [9, 3, 2], [9, 6, 2], [8, 4, 1], [8, 4, 3], [12, 6, 2], [12, 6, 4], [9, 3, 3]]), c = v[0], be = v[1], cf = v[2], ec = c - be, df = c - cf;
        var ae2 = c * c + be * be, ef2 = ec * ec + cf * cf, af2 = c * c + df * df, oui = ae2 + ef2 === af2, k = 168 / c, x0 = 62, y0 = 22;
        var A = [x0, y0], B = [x0 + 168, y0], C = [x0 + 168, y0 + 168], D = [x0, y0 + 168], E = [B[0], y0 + be * k], Fp = [C[0] - cf * k, C[1]];
        return {
          enonce: "<p>ABCD est un carré de côté " + c + " cm. E est sur [BC] avec BE = " + be + " cm. F est sur [CD] avec CF = " + cf + " cm.</p><p>L'angle en E du triangle AEF est-il droit ?</p>",
          fig: F.svg(300, 215, "Un carré ABCD avec E sur [BC] et F sur [CD], et le triangle AEF", F.P([A, B, C, D], "#fff") + F.P([A, E, Fp], "#fff6d6", OR, 2.6) + F.D(B, A, C, 9) + F.D(C, B, D, 9) + F.D(D, A, C, 9) + pt(A, "A", -13, -8) + pt(B, "B", 13, -8) + pt(C, "C", 13, 10) + pt(D, "D", -13, 10) + pt(E, "E", 14, 0) + pt(Fp, "F", 0, 15)),
          champs: [{ k: "num", pre: "AE² =", ans: ae2, p: [{ v: (c + be) * (c + be), m: "Mets chaque longueur au carré, puis additionne." }] },
            { k: "num", pre: "EF² =", ans: ef2, p: [{ v: be * be + cf * cf, m: "Dans le triangle ECF, il faut EC, pas BE. EC = " + c + " − " + be + "." }] },
            { k: "num", pre: "AF² =", ans: af2, p: [{ v: c * c + cf * cf, m: "Dans le triangle ADF, il faut DF, pas CF. DF = " + c + " − " + cf + "." }] },
            ouiNon(oui, "L'angle en E est droit :")],
          indice: "Trois triangles rectangles entourent AEF, dans les coins B, C et D du carré. Calcule EC et DF. Garde les carrés, sans racine.",
          correction: "<p>EC = " + c + " − " + be + " = " + ec + " cm et DF = " + c + " − " + cf + " = " + df + " cm.</p><p>D'après le théorème de Pythagore, dans les trois coins du carré :</p><p>ABE : AE² = " + c + "² + " + be + "² = <b>" + ae2 + "</b><br>ECF : EF² = " + ec + "² + " + cf + "² = <b>" + ef2 + "</b><br>ADF : AF² = " + c + "² + " + df + "² = <b>" + af2 + "</b></p><p>Le plus grand côté est [AF]. AF² = " + af2 + " et AE² + EF² = " + ae2 + " + " + ef2 + " = " + (ae2 + ef2) + ".</p><p>" + (oui ? "Égaux : d'après la " + REC + " du théorème de Pythagore, AEF est <b>rectangle en E</b>." : "Différents : l'égalité de Pythagore n'est pas vérifiée, <b>l'angle en E n'est pas droit</b>.") + "</p>"
        };
      } },

    { id: "N6", c: 4, titre: "L'angle droit fait deux coups",
      gen: function () {
        var v = U.pick([[13, 5, 12, 15, 9], [13, 5, 12, 20, 16], [10, 6, 8, 17, 15], [15, 9, 12, 13, 5], [20, 16, 12, 13, 5], [17, 15, 8, 10, 6], [25, 7, 24, 26, 10]]), ab = v[0], bd = v[1], ad = v[2], ac = v[3], dc = v[4];
        var f = F.cadrer([[0, -ad], [-bd, 0], [dc, 0]], 300, 210, 36), A = f([0, -ad]), B = f([-bd, 0]), C = f([dc, 0]), D = f([0, 0]), T = nomme("ABD", "D", "A", "B");
        return {
          enonce: "<p>D est un point du segment [BC]. AB = " + ab + " cm, BD = " + bd + " cm, AD = " + ad + " cm et AC = " + ac + " cm.</p><p>Calcule BC. Aucun angle droit n'est donné…</p>",
          fig: F.svg(300, 210, "Triangle ABC avec D sur [BC] ; le segment [AD] partage le triangle en deux", F.P([A, B, C], "#f3f7fe") + F.L(A, D, OR, 2.6) + pt(A, "A", 0, -15) + pt(B, "B", -13, 10) + pt(C, "C", 13, 10) + pt(D, "D", 0, 17)),
          champs: [{ k: "choix", q: "Le triangle ABD est :", o: [{ t: "rectangle en A", m: "L'angle droit est en face du plus grand côté, [AB]." }, { t: "rectangle en B", m: "L'angle droit est en face du plus grand côté, [AB]." }, { t: "rectangle en D", ok: true }, { t: "pas rectangle", m: "Refais les deux calculs : l'égalité est vérifiée." }] },
            { k: "num", pre: "DC =", post: "cm", ans: dc, p: [{ v: dc * dc, m: "C'est DC². Il reste la racine carrée." }, { v: ac - ad, m: "Tu as soustrait les longueurs. Soustrais leurs carrés." }, { v: U.r(Math.sqrt(ac * ac + ad * ad), 1), tol: 0.06, m: "[AC] est l'hypoténuse de ADC : on soustrait les carrés." }] },
            { k: "num", pre: "BC =", post: "cm", ans: bd + dc, p: [{ v: dc, m: "C'est DC. Ajoute BD." }] }],
          indice: "Commence par le triangle dont tu connais les trois côtés. S'il est rectangle en D, que dire de l'angle d'à côté ?",
          correction: "<p><b>Étape 1.</b> Je teste ABD.</p>" + red(T, [ad, bd, ab]) + "<p><b>Étape 2.</b> B, D et C sont alignés : (AD) est donc aussi perpendiculaire à [DC], et ADC est rectangle en D.</p>" + U.redac(["On a ADC un " + TR + " en D.", "D'après le théorème de Pythagore, on a : AD² + DC² = AC²", "DC² = " + ac + "² − " + ad + "² = " + ac * ac + " − " + ad * ad + " = " + dc * dc, "donc DC = √" + dc * dc + " = <b>" + dc + " cm</b>."]) + "<p><b>Étape 3.</b> BC = " + bd + " + " + dc + " = <b>" + (bd + dc) + " cm</b>.</p>"
        };
      } },

    { id: "N7", c: 4, cahier: true, titre: "Toute une famille",
      champs: [U.n("a. Avec k = 7, le plus grand côté mesure", 35), U.e("c. (3k)² + (4k)² =", "25k²", "reduit", "k"), U.e("(5k)² =", "25k²", "reduit", "k")],
          enonce: "<p>Le triangle 3 ; 4 ; 5 est rectangle. On multiplie ses trois longueurs par un même nombre positif, que l'on appelle k. On obtient un triangle de côtés 3k ; 4k ; 5k.</p><ul><li><b>a.</b> Teste avec k = 7.</li><li><b>b.</b> Pourquoi (3k)² est-il égal à 9k² ?</li><li><b>c.</b> Prouve que le triangle 3k ; 4k ; 5k est <b>toujours</b> rectangle.</li></ul><p>Rédige dans ton cahier.</p>",
      indice: "Pour b, écris (3k)² = 3 × k × 3 × k, puis change l'ordre des facteurs. Pour c, fais les deux calculs habituels, mais avec la lettre k.",
      correction: "<p><b>a.</b> Avec k = 7, les côtés sont 21, 28 et 35. 35² = " + fr(1225) + " et 21² + 28² = 441 + 784 = " + fr(1225) + " : il est rectangle.</p><p><b>b.</b> (3k)² = 3 × k × 3 × k = 3 × 3 × k × k = 9 × k² = <b>9k²</b>.</p><p><b>c.</b> Le plus grand côté mesure 5k.</p>" +
        U.redac(["D'une part, (5k)² = <b>25k²</b>.", "D'autre part, (3k)² + (4k)² = 9k² + 16k² = <b>25k²</b>.", "On constate que les deux résultats sont égaux.", "D'après la " + REC + " du théorème de Pythagore, le triangle est rectangle."]) +
        '<p class="cor-note">9k² + 16k², c\'est 9 paquets de k² et 16 paquets de k² : 25 paquets. Un exemple ne suffit pas pour dire « toujours » : la lettre k, elle, remplace tous les nombres à la fois.</p>' }
  ];

  /* une longueur ne se coupe pas en fin de ligne : « AC = 10,2 cm » (espaces insécables dans les énoncés) */
  function colle(h) { return h && h.replace(/ ([A-Z]{2}) = /g, " $1\u00a0=\u00a0").replace(/(\d|<\/span>) (cm²|cm|mm|m|km\/h|min)(?![a-zé])/g, "$1\u00a0$2"); }
  exos.forEach(function (e) {
    if (e.gen) { var g = e.gen; e.gen = function (a, b) { var d = g(a, b); d.enonce = colle(d.enonce); return d; }; }
    else e.enonce = colle(e.enonce);
  });

  EXO.chapitre("4e-ch6", { exos: exos });
})();
