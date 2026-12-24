/* =========================================================
   4e · Chapitre 2 · Grandeurs quotients et produits — exercices de la page « Exercices »
   (moteur et mode d'emploi : assets/exercices.js)
   Ceintures : 0 blanche · 1 jaune · 2 verte · 3 bleue · 4 noire
   Notions des séances : vitesse (v = d ÷ t, km/h ↔ m/s), débit, masse volumique,
   aire et volume, énergie (E = P × t en kWh) et son coût, durées en heures décimales.
   ========================================================= */
(function () {
  "use strict";
  var U = EXO.U, G = U.G, fr = U.fr;
  var VIT = G("vitesse", "vitesse"), DEB = G("debit", "débit"), MV = G("masse-volumique", "masse volumique"),
      GQ = G("grandeur-quotient", "grandeur quotient"), GP = G("grandeur-produit", "grandeur produit"),
      KWH = G("kwh", "kWh"), ENE = G("energie", "énergie"), PUI = G("puissance-elec", "puissance"),
      VOL = G("volume", "volume"), AIRE = G("aire", "aire"), DUR = G("duree", "durée"),
      PAVE = G("pave-droit", "pavé droit"), MOY = G("moyenne", "moyenne"), CONV = G("conversion", "conversion");

  /* ---------- petits outils ---------- */
  function r2(x) { return U.r(x, 2); }
  function propre(x, d) { var p = Math.pow(10, d); return Math.abs(x * p - Math.round(x * p)) < 1e-7; }
  function tirer(f, ok) { for (var i = 0; i < 800; i++) { var x = f(); if (ok(x)) return x; } return f(); }
  /* une durée donnée en minutes : « 2 h 15 min », « 45 min », « 3 h » */
  function hm(m) {
    m = Math.round(m);
    var h = Math.floor(m / 60), r = m % 60;
    if (!h) return fr(r) + "&nbsp;min";
    return fr(h) + "&nbsp;h" + (r ? " " + fr(r) + "&nbsp;min" : "");
  }
  /* une heure de la journée (minutes depuis minuit) : « 9 h 05 » */
  function heure(m) {
    m = Math.round(m);
    var h = Math.floor(m / 60) % 24, r = m % 60;
    return '<span class="n">' + h + "</span>&nbsp;h&nbsp;" + '<span class="n">' + (r < 10 ? "0" : "") + r + "</span>";
  }
  function eur(x) {
    x = r2(x);
    var s = Number.isInteger(x) ? String(x) : x.toFixed(2), p = s.split(".");
    return '<span class="n">' + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (p[1] ? "," + p[1] : "") + "</span>&nbsp;€";
  }
  /* retire les pièges qui tomberaient sur la bonne réponse */
  function sans(p, ans) { return p.filter(function (z) { return Math.abs(z.v - ans) > 1e-6; }); }
  function u(x, unite) { return fr(x) + "&nbsp;" + unite; }

  var exos = [

    /* =================== CEINTURE BLANCHE : appliquer directement la définition =================== */
    { id: "B1", c: 0, titre: "Calculer une vitesse",
      gen: function () {
        var ctx = U.pick([["Un randonneur", [4, 5]], ["Une cycliste", [12, 15, 18, 20]], ["Une voiture", [60, 70, 80, 90, 110]], ["Un bateau", [25, 30, 35]]]);
        var v = U.pick(ctx[1]), t = U.rnd(2, 5), d = v * t;
        return {
          enonce: "<p>" + ctx[0] + " parcourt " + u(d, "km") + " en " + fr(t) + "&nbsp;h, à vitesse constante.</p><p>Calcule sa " + VIT + " en km/h.</p>",
          champs: [{ k: "num", pre: "v =", post: "km/h", ans: v, p: [{ v: U.r(t / d, 6), tol: 0.01, m: "Tu as divisé dans le mauvais sens : la vitesse, c'est la distance divisée par la durée." }, { v: d * t, m: "On ne multiplie pas : une vitesse, c'est une distance divisée par une durée." }] }],
          correction: "<p>v = d ÷ t = " + fr(d) + " ÷ " + fr(t) + " = <b>" + u(v, "km/h") + "</b>.</p><p class=\"cor-note\">L'unité le dit : des km par heure, donc des km divisés par des heures.</p>"
        };
      } },

    { id: "B2", c: 0, titre: "Distance ou durée ?",
      gen: function () {
        var v1 = U.pick([80, 90, 120, 150, 200]), t1 = U.pick([2, 3, 4]), d1 = v1 * t1;
        var v2 = U.pick([12, 15, 20, 25]), t2 = U.pick([2, 3, 4, 5]), d2 = v2 * t2;
        return {
          enonce: "<p><b>a.</b> Un train roule à " + u(v1, "km/h") + " pendant " + fr(t1) + "&nbsp;h. Quelle distance parcourt-il ?</p>" +
            "<p><b>b.</b> Un vélo roule à " + u(v2, "km/h") + ". Combien de temps met-il pour faire " + u(d2, "km") + " ?</p>",
          champs: [
            { k: "num", pre: "a. d =", post: "km", ans: d1, p: [{ v: U.r(v1 / t1, 6), tol: 0.01, m: "Tu connais la vitesse et la durée : d = v × t." }] },
            { k: "num", pre: "b. t =", post: "h", ans: t2, p: [{ v: d2 * v2, m: "On ne multiplie pas : t = d ÷ v." }, { v: U.r(v2 / d2, 6), tol: 0.01, m: "Tu as divisé dans le mauvais sens : t = d ÷ v." }] }
          ],
          indice: "v = d ÷ t, donc d = v × t et t = d ÷ v.",
          correction: "<p><b>a.</b> d = v × t = " + fr(v1) + " × " + fr(t1) + " = <b>" + u(d1, "km") + "</b>.</p><p><b>b.</b> t = d ÷ v = " + fr(d2) + " ÷ " + fr(v2) + " = <b>" + fr(t2) + "&nbsp;h</b>.</p>"
        };
      } },

    { id: "B3", c: 0, titre: "Les heures décimales",
      gen: function () {
        var x = U.pick([0.5, 0.25, 0.75, 1.5, 0.1, 0.2, 2.25, 1.75]);
        var a = U.rnd(1, 3), b = U.pick([15, 30, 45, 6, 12, 24, 36, 48]), y = U.r(a + b / 60, 6);
        return {
          enonce: "<p>Complète. Rappel : 1&nbsp;h = 60&nbsp;min.</p>",
          champs: [
            { k: "num", pre: fr(x) + " h =", post: "min", ans: U.r(x * 60, 6), p: [{ v: U.r(x * 100, 6), m: "Une heure, ce n'est pas 100 minutes : on multiplie par 60." }] },
            { k: "num", pre: fr(a) + " h " + fr(b) + " min =", post: "h", ans: y, p: [{ v: U.r(a + b / 100, 6), m: "Les minutes ne sont pas des centièmes d'heure : " + fr(b) + " min = " + fr(b) + " ÷ 60 h." }] }
          ],
          correction: "<p>" + fr(x) + " h = " + fr(x) + " × 60 = <b>" + fr(U.r(x * 60, 6)) + " min</b>.</p><p>" + fr(b) + " min = " + fr(b) + " ÷ 60 = " + fr(U.r(b / 60, 6)) + " h, donc " + fr(a) + " h " + fr(b) + " min = <b>" + fr(y) + " h</b>.</p>"
        };
      } },

    { id: "B4", c: 0, titre: "Quotient ou produit ?",
      gen: function () {
        var L = U.melange([
          ["la vitesse d'un vélo, en km/h", 1, "des km divisés par des heures"],
          ["l'aire d'un terrain, en m²", 0, "des m multipliés par des m"],
          ["l'énergie consommée, en kWh", 0, "des kW multipliés par des heures"],
          ["la masse volumique, en g/cm³", 1, "des grammes divisés par des cm³"],
          ["le débit d'un robinet, en L/min", 1, "des litres divisés par des minutes"],
          ["le volume d'une boîte, en cm³", 0, "des cm multipliés trois fois"],
          ["le prix du fromage, en €/kg", 1, "des euros divisés par des kg"]
        ]).slice(0, 3);
        return {
          enonce: "<p>Pour chaque grandeur, regarde son unité : est-ce une " + GQ + " ou une " + GP + " ?</p>",
          champs: L.map(function (g) {
            return { k: "choix", q: "C'est " + g[0] + ".", o: [
              g[1] ? { t: "Quotient", ok: true } : { t: "Quotient", m: "Lis l'unité : " + g[2] + "." },
              g[1] ? { t: "Produit", m: "Lis l'unité : " + g[2] + "." } : { t: "Produit", ok: true }] };
          }),
          correction: L.map(function (g) { return "<p>" + g[0].charAt(0).toUpperCase() + g[0].slice(1) + " : " + g[2] + ", c'est une <b>grandeur " + (g[1] ? "quotient" : "produit") + "</b>.</p>"; }).join("")
        };
      } },

    { id: "B5", c: 0, titre: "Le débit",
      gen: function () {
        var ctx = U.pick(["Un robinet remplit une bassine de", "Un tuyau d'arrosage remplit un bac de", "Une pompe vide une cuve de"]);
        var q = U.pick([6, 8, 12, 15, 20, 25]), t = U.rnd(3, 12), V = q * t;
        return {
          enonce: "<p>" + ctx + " " + u(V, "L") + " en " + fr(t) + "&nbsp;min.</p><p>Calcule son " + DEB + " en L/min.</p>",
          champs: [{ k: "num", pre: "Débit =", post: "L/min", ans: q, p: [{ v: U.r(t / V, 6), tol: 0.01, m: "Dans le mauvais sens : débit = volume ÷ durée." }, { v: V * t, m: "On ne multiplie pas : débit = volume ÷ durée." }] }],
          correction: "<p>Débit = volume ÷ durée = " + fr(V) + " ÷ " + fr(t) + " = <b>" + u(q, "L/min") + "</b>.</p><p class=\"cor-note\">Il coule " + fr(q) + " litres chaque minute.</p>"
        };
      } },

    { id: "B6", c: 0, titre: "La masse volumique",
      gen: function () {
        var m = U.pick([["aluminium", 2.7], ["fer", 7.9], ["cuivre", 8.9], ["argent", 10.5], ["bois de chêne", 0.7], ["or", 19.3]]);
        var V = U.pick([10, 20, 40, 50, 100]), M = U.r(m[1] * V, 6);
        return {
          enonce: "<p>Un petit objet a une masse de " + u(M, "g") + " pour un " + VOL + " de " + u(V, "cm³") + ".</p><p>Calcule sa " + MV + " en g/cm³.</p>",
          champs: [{ k: "num", pre: "Masse volumique =", post: "g/cm³", ans: m[1], tol: 0.001, p: [{ v: U.r(V / M, 6), tol: 0.01, m: "Dans le mauvais sens : masse volumique = masse ÷ volume." }, { v: M * V, m: "On ne multiplie pas : g/cm³, ce sont des grammes divisés par des cm³." }] }],
          correction: "<p>Masse volumique = masse ÷ volume = " + fr(M) + " ÷ " + fr(V) + " = <b>" + u(m[1], "g/cm³") + "</b>.</p><p class=\"cor-note\">C'est la masse volumique " + (m[0].charAt(0) === "a" || m[0].charAt(0) === "o" ? "de l'" : "du ") + m[0] + " : chaque cm³ pèse " + fr(m[1]) + " g.</p>"
        };
      } },

    { id: "B7", c: 0, titre: "L'énergie en kWh",
      gen: function () {
        var ap = U.pick([["Un radiateur", [1, 1.5, 2]], ["Un four", [2, 2.5, 3]], ["Une plaque de cuisson", [1.5, 2]], ["Un chauffe-eau", [2, 3]]]);
        var P = U.pick(ap[1]), t = U.pick([2, 3, 4, 5, 6]), E = U.r(P * t, 6);
        return {
          enonce: "<p>" + ap[0] + " de " + PUI + " " + u(P, "kW") + " fonctionne pendant " + fr(t) + "&nbsp;h.</p><p>Calcule l'" + ENE + " consommée en " + KWH + ".</p>",
          champs: [{ k: "num", pre: "E =", post: "kWh", ans: E, tol: 0.001, p: sans([{ v: U.r(P / t, 6), tol: 0.01, m: "L'énergie est une grandeur produit : E = P × t." }, { v: P + t, m: "On multiplie, on n'additionne pas : E = P × t." }], E) }],
          correction: "<p>E = P × t = " + fr(P) + " × " + fr(t) + " = <b>" + u(E, "kWh") + "</b>.</p><p class=\"cor-note\">kW × h donne des kWh : l'unité est un produit, comme le calcul.</p>"
        };
      } },

    { id: "B8", c: 0, cahier: true, titre: "Le bon calcul, la bonne unité",
      gen: function () {
        var v = U.pick([15, 20, 60, 80]), t = U.pick([2, 3, 4]), P = U.pick([2, 3]), h = U.pick([4, 5]), rho = U.pick([2.7, 7.9]), V = U.pick([10, 20]), a = U.pick([5, 6]), b = U.pick([3, 4]);
        return {
          champs: [U.n("a.", v), U.q("Unité du a.", "km/h", ["km", "h/km"]), U.n("b.", P * h), U.q("Unité du b.", "kWh", ["kW/h", "kW"]), U.n("c.", rho), U.q("Unité du c.", "g/cm³", ["cm³/g", "g"]), U.n("d.", a * b), U.q("Unité du d.", "m²", ["m", "m³"])],
          enonce: "<p>Dans ton cahier, écris pour chaque situation le calcul à faire, le résultat et son unité.</p><ul>" +
            "<li><b>a.</b> Un scooter fait " + u(v * t, "km") + " en " + fr(t) + "&nbsp;h. Sa vitesse ?</li>" +
            "<li><b>b.</b> Un four de " + u(P, "kW") + " chauffe pendant " + fr(h) + "&nbsp;h. L'énergie ?</li>" +
            "<li><b>c.</b> Une pièce de " + u(U.r(rho * V, 6), "g") + " a un volume de " + u(V, "cm³") + ". Sa masse volumique ?</li>" +
            "<li><b>d.</b> Une chambre mesure " + fr(a) + " m sur " + fr(b) + " m. L'aire du sol ?</li></ul>",
          indice: "L'unité du résultat se fabrique avec les unités du calcul : km ÷ h donne des km/h.",
          correction: "<p><b>a.</b> " + fr(v * t) + " ÷ " + fr(t) + " = <b>" + u(v, "km/h") + "</b> (grandeur quotient).</p>" +
            "<p><b>b.</b> " + fr(P) + " × " + fr(h) + " = <b>" + u(P * h, "kWh") + "</b> (grandeur produit).</p>" +
            "<p><b>c.</b> " + fr(U.r(rho * V, 6)) + " ÷ " + fr(V) + " = <b>" + u(rho, "g/cm³") + "</b> (grandeur quotient).</p>" +
            "<p><b>d.</b> " + fr(a) + " × " + fr(b) + " = <b>" + u(a * b, "m²") + "</b> (grandeur produit).</p>"
        };
      } },

    /* =================== CEINTURE JAUNE : une technique de calcul =================== */
    { id: "J1", c: 1, titre: "Une durée avec des minutes",
      gen: function () {
        var x = tirer(function () { return { v: U.pick([40, 60, 72, 80, 90, 100, 120]), a: U.rnd(1, 3), b: U.pick([15, 30, 45, 6, 12, 24, 36, 48]) }; },
          function (x) { return propre(x.v * (x.a + x.b / 60), 0); });
        var t = U.r(x.a + x.b / 60, 6), d = U.r(x.v * t, 6), faux = U.r(d / (x.a + x.b / 100), 2);
        return {
          enonce: "<p>Une voiture parcourt " + u(d, "km") + " en " + fr(x.a) + "&nbsp;h&nbsp;" + fr(x.b) + "&nbsp;min.</p><p>Calcule sa vitesse moyenne en km/h.</p>",
          champs: [
            { k: "num", pre: "Durée en heures : t =", post: "h", ans: t, p: [{ v: U.r(x.a + x.b / 100, 6), m: "Les minutes ne sont pas des centièmes d'heure : " + fr(x.b) + " min = " + fr(x.b) + " ÷ 60 h." }] },
            { k: "num", pre: "v =", post: "km/h", ans: x.v, tol: 0.001, p: [{ v: faux, tol: 0.05, m: "Ta durée est mal convertie : " + fr(x.b) + " min, ce n'est pas 0," + x.b + " h." }] }
          ],
          indice: "D'abord la durée en heures : " + fr(x.b) + " min = " + fr(x.b) + " ÷ 60 h.",
          correction: "<p>" + fr(x.b) + " min = " + fr(x.b) + " ÷ 60 = " + fr(U.r(x.b / 60, 6)) + " h, donc t = <b>" + fr(t) + " h</b>.</p><p>v = " + fr(d) + " ÷ " + fr(t) + " = <b>" + u(x.v, "km/h") + "</b>.</p>"
        };
      } },

    { id: "J2", c: 1, titre: "Des km/h aux m/s",
      gen: function () {
        var L = U.melange([5, 10, 15, 20, 25, 30, 35]), a = L[0], b = L[1], A = U.r(a * 3.6, 6), B = U.r(b * 3.6, 6);
        return {
          enonce: "<p>Convertis ces " + G("vitesse", "vitesses") + ". Rappel : 1&nbsp;h = 3&nbsp;600&nbsp;s et 1&nbsp;km = 1&nbsp;000&nbsp;m.</p>",
          champs: [
            { k: "num", pre: fr(A) + " km/h =", post: "m/s", ans: a, tol: 0.001, p: [{ v: U.r(A * 3.6, 6), tol: 0.01, m: "Une vitesse en m/s est plus petite qu'en km/h : on divise par 3,6." }] },
            { k: "num", pre: fr(b) + " m/s =", post: "km/h", ans: B, tol: 0.001, p: [{ v: U.r(b / 3.6, 6), tol: 0.01, m: "Dans ce sens, on multiplie par 3,6 : le nombre en km/h est plus grand." }] }
          ],
          indice: "De km/h à m/s : ÷ 3,6. De m/s à km/h : × 3,6.",
          correction: "<p>" + fr(A) + " km/h = " + fr(A) + " ÷ 3,6 = <b>" + u(a, "m/s") + "</b>.</p><p>" + fr(b) + " m/s = " + fr(b) + " × 3,6 = <b>" + u(B, "km/h") + "</b>.</p>" +
            "<p class=\"cor-note\">Pourquoi 3,6 ? 1 m/s, c'est 3 600 m en une heure, soit 3,6 km/h.</p>"
        };
      } },

    { id: "J3", c: 1, titre: "Changer l'unité d'un débit",
      gen: function () {
        var a = U.pick([4, 6, 12, 15, 25, 40]), k = U.pick([3, 5, 8, 10, 12, 18]), B = 60 * k;
        return {
          enonce: "<p>Convertis ces " + G("debit", "débits") + ".</p>",
          champs: [
            { k: "num", pre: fr(a) + " L/min =", post: "L/h", ans: a * 60, p: [{ v: U.r(a / 60, 6), tol: 0.01, m: "En une heure, il coule 60 fois plus qu'en une minute : on multiplie par 60." }, { v: a * 100, m: "Une heure, c'est 60 minutes, pas 100." }] },
            { k: "num", pre: fr(B) + " L/h =", post: "L/min", ans: k, p: [{ v: B * 60, m: "En une minute, il coule 60 fois moins qu'en une heure : on divise par 60." }] }
          ],
          correction: "<p>" + fr(a) + " L chaque minute, donc en 60 min : " + fr(a) + " × 60 = <b>" + u(a * 60, "L/h") + "</b>.</p><p>" + fr(B) + " L en une heure, donc en une minute : " + fr(B) + " ÷ 60 = <b>" + u(k, "L/min") + "</b>.</p>"
        };
      } },

    { id: "J4", c: 1, titre: "Des watts aux kWh",
      gen: function () {
        var x = tirer(function () { return { ap: U.pick([["Un sèche-cheveux", [1200, 1500, 1800, 2000]], ["Un aspirateur", [600, 800, 1000]], ["Une bouilloire", [2000, 2400]], ["Un fer à repasser", [1600, 2000, 2400]]]), m: U.pick([15, 30, 45, 90, 6, 12]) }; },
          function (x) { x.P = U.pick(x.ap[1]); return propre(x.P / 1000 * x.m / 60, 3); });
        var E = U.r(x.P / 1000 * x.m / 60, 6);
        return {
          enonce: "<p>" + x.ap[0] + " de " + u(x.P, "W") + " fonctionne pendant " + hm(x.m) + ".</p><p>Calcule l'" + ENE + " consommée en " + KWH + ".</p>",
          champs: [{ k: "num", pre: "E =", post: "kWh", ans: E, tol: 0.0001, p: [{ v: U.r(x.P * x.m / 60, 6), m: "Ça, ce sont des Wh. Pour des kWh, la puissance doit être en kW : " + fr(x.P) + " W = " + fr(x.P / 1000) + " kW." }, { v: U.r(x.P / 1000 * x.m, 6), m: "La durée doit être en heures : " + fr(x.m) + " min = " + fr(U.r(x.m / 60, 6)) + " h." }] }],
          indice: "Convertis d'abord : la puissance en kW (÷ 1 000) et la durée en heures (÷ 60).",
          correction: "<p>P = " + fr(x.P) + " W = " + fr(x.P / 1000) + " kW et t = " + fr(x.m) + " min = " + fr(U.r(x.m / 60, 6)) + " h.</p><p>E = " + fr(x.P / 1000) + " × " + fr(U.r(x.m / 60, 6)) + " = <b>" + u(E, "kWh") + "</b>.</p>"
        };
      } },

    { id: "J5", c: 1, titre: "Retrouver la masse",
      gen: function () {
        var m = U.pick([["fer", 7.9, "Une barre de fer"], ["aluminium", 2.7, "Un bloc d'aluminium"], ["cuivre", 8.9, "Un tuyau de cuivre"], ["verre", 2.5, "Une plaque de verre"]]);
        var V = U.pick([40, 50, 100, 200, 250, 400]), M = U.r(m[1] * V, 6);
        return {
          enonce: "<p>" + m[2] + " a un " + VOL + " de " + u(V, "cm³") + ". La " + MV + " du " + m[0] + " est " + u(m[1], "g/cm³") + ".</p><p>Calcule sa masse.</p>",
          champs: [
            { k: "num", pre: "Masse =", post: "g", ans: M, tol: 0.001, p: [{ v: U.r(V / m[1], 6), tol: 0.05, m: "Chaque cm³ pèse " + fr(m[1]) + " g : on multiplie." }, { v: U.r(m[1] / V, 6), tol: 0.001, m: "Chaque cm³ pèse " + fr(m[1]) + " g : on multiplie par le nombre de cm³." }] },
            { k: "num", pre: "Masse =", post: "kg", ans: U.r(M / 1000, 6), tol: 0.0001, p: [{ v: U.r(M / 100, 6), m: "1 kg = 1 000 g : on divise par 1 000." }] }
          ],
          correction: "<p>Masse volumique = masse ÷ volume, donc masse = masse volumique × volume.</p><p>" + fr(m[1]) + " × " + fr(V) + " = <b>" + u(M, "g") + "</b> = <b>" + u(U.r(M / 1000, 6), "kg") + "</b>.</p>"
        };
      } },

    { id: "J6", c: 1, titre: "Le volume de l'aquarium",
      gen: function () {
        var L = U.pick([50, 60, 80, 100]), l = U.pick([25, 30, 40]), h = U.pick([30, 35, 40, 50]), V = L * l * h;
        return {
          enonce: "<p>Un aquarium a la forme d'un " + PAVE + " de " + fr(L) + " cm de long, " + fr(l) + " cm de large et " + fr(h) + " cm de haut.</p><p>Combien de litres d'eau peut-il contenir ? Rappel : 1&nbsp;L = 1&nbsp;dm³ = 1&nbsp;000&nbsp;cm³.</p>",
          champs: [
            { k: "num", pre: "Volume =", post: "cm³", ans: V, p: [{ v: L + l + h, m: "Le volume est une grandeur produit : on multiplie les trois dimensions." }, { v: L * l, m: "Ça, c'est l'aire du fond. Multiplie aussi par la hauteur." }] },
            { k: "num", pre: "Volume =", post: "L", ans: V / 1000, tol: 0.001, p: [{ v: V / 100, m: "1 L = 1 000 cm³ : on divise par 1 000." }, { v: V, m: "Convertis : 1 L = 1 000 cm³." }] }
          ],
          correction: "<p>V = " + fr(L) + " × " + fr(l) + " × " + fr(h) + " = <b>" + u(V, "cm³") + "</b>.</p><p>" + fr(V) + " ÷ 1 000 = <b>" + u(V / 1000, "L") + "</b>.</p>"
        };
      } },

    { id: "J7", c: 1, titre: "En heures et minutes",
      gen: function () {
        var x = tirer(function () { return { v: U.pick([60, 80, 90, 100, 120]), m: U.pick([75, 90, 105, 135, 150, 165, 195, 225, 132, 108]) }; },
          function (x) { return propre(x.v * x.m / 60, 0) && x.m % 60 !== 0; });
        var d = x.v * x.m / 60, t = U.r(x.m / 60, 6), h = Math.floor(x.m / 60), mn = x.m % 60;
        return {
          enonce: "<p>Un car roule à " + u(x.v, "km/h") + " sur une distance de " + u(d, "km") + ".</p><p>Calcule la " + DUR + " du trajet, en heures, puis en heures et minutes.</p>",
          champs: [
            { k: "num", pre: "t =", post: "h", ans: t, tol: 0.001, p: [{ v: U.r(x.v / d, 6), tol: 0.01, m: "t = d ÷ v, pas v ÷ d." }] },
            { k: "num", pre: "t =", post: "h", ans: h },
            { k: "num", post: "min", ans: mn, p: [{ v: Math.round((t - h) * 100), m: "La partie décimale n'est pas en minutes : " + fr(U.r(t - h, 6)) + " h = " + fr(U.r(t - h, 6)) + " × 60 min." }] }
          ],
          correction: "<p>t = d ÷ v = " + fr(d) + " ÷ " + fr(x.v) + " = <b>" + fr(t) + " h</b>.</p><p>" + fr(U.r(t - h, 6)) + " h = " + fr(U.r(t - h, 6)) + " × 60 = " + fr(mn) + " min, donc t = <b>" + hm(x.m) + "</b>.</p>"
        };
      } },

    { id: "J8", c: 1, cahier: true, titre: "J'explique une conversion",
      gen: function () {
        var k = U.pick([1, 2, 3, 4, 5, 6]), V = 18 * k, ms = 5 * k;
        return {
          champs: [U.n("En 1 h, il parcourt", V * 1000, "m"), U.n("Sa vitesse est", ms, "m/s")],
          enonce: "<p>Un scooter roule à " + u(V, "km/h") + ".</p><p>Dans ton cahier, convertis cette vitesse en m/s <b>en expliquant chaque étape</b> (sans utiliser directement « ÷ 3,6 »).</p>",
          indice: "En 1 heure, combien de mètres ? Et combien de secondes dans 1 heure ?",
          correction: U.redac([
            fr(V) + " km/h : le scooter parcourt " + fr(V) + " km en 1 h.",
            fr(V) + " km = " + fr(V * 1000) + " m et 1 h = 3 600 s.",
            "Il parcourt donc " + fr(V * 1000) + " m en 3 600 s.",
            "En 1 s : " + fr(V * 1000) + " ÷ 3 600 = " + fr(ms) + " m.",
            "Donc " + fr(V) + " km/h = " + fr(ms) + " m/s."]) +
            '<p class="cor-note">Vérification : ' + fr(V) + " ÷ 3,6 = " + fr(ms) + ". Diviser par 1 000 puis par 3 600 et multiplier par 1 000 revient à diviser par 3,6.</p>"
        };
      } },

    /* =================== CEINTURE VERTE : plusieurs étapes =================== */
    { id: "V1", c: 2, titre: "Le TGV",
      gen: function () {
        var x = tirer(function () { return { v: U.pick([200, 240, 250, 270, 280, 300]), dep: U.rnd(6 * 4, 18 * 4) * 15 + U.pick([0, 3, 7, 11]), m: U.pick([90, 105, 135, 150, 165, 108, 144, 126, 162, 78]) }; },
          function (x) { return propre(x.v * x.m / 60, 0); });
        var d = x.v * x.m / 60, t = U.r(x.m / 60, 6), h = Math.floor(x.m / 60), mn = x.m % 60;
        return {
          enonce: "<p>Un TGV part à " + heure(x.dep) + " et arrive à " + heure(x.dep + x.m) + ". Il a parcouru " + u(d, "km") + ".</p><p>Calcule sa vitesse moyenne.</p>",
          champs: [
            { k: "num", pre: "Durée du trajet :", post: "min", ans: x.m },
            { k: "num", pre: "Durée en heures :", post: "h", ans: t, tol: 0.001, p: [{ v: U.r(h + mn / 100, 6), m: "Les minutes ne sont pas des centièmes d'heure : on divise par 60." }] },
            { k: "num", pre: "v =", post: "km/h", ans: x.v, tol: 0.001 }
          ],
          indice: "Compte d'abord les minutes entre le départ et l'arrivée.",
          correction: "<p>De " + heure(x.dep) + " à " + heure(x.dep + x.m) + " : " + hm(x.m) + " = " + fr(x.m) + " min.</p><p>" + fr(x.m) + " ÷ 60 = <b>" + fr(t) + " h</b>.</p><p>v = " + fr(d) + " ÷ " + fr(t) + " = <b>" + u(x.v, "km/h") + "</b>.</p>"
        };
      } },

    { id: "V2", c: 2, titre: "Ce que coûte le sèche-cheveux",
      gen: function () {
        var x = tirer(function () { return { P: U.pick([1200, 1500, 1800, 2000, 2400]), m: U.pick([6, 10, 12, 15, 20]), j: U.pick([30, 60, 365]), prix: U.pick([0.2, 0.25]) }; },
          function (x) { return propre(x.P / 1000 * x.m / 60, 3) && propre(x.P / 1000 * x.m / 60 * x.j, 2) && propre(x.P / 1000 * x.m / 60 * x.j * x.prix, 2); });
        var Ej = U.r(x.P / 1000 * x.m / 60, 6), E = U.r(Ej * x.j, 6), C = r2(E * x.prix);
        var per = x.j === 365 ? "une année (365 jours)" : x.j === 30 ? "un mois de 30 jours" : "deux mois (60 jours)";
        return {
          enonce: "<p>Un sèche-cheveux de " + u(x.P, "W") + " sert " + fr(x.m) + " minutes par jour. Le " + KWH + " coûte " + eur(x.prix) + ".</p><p>Calcule l'énergie consommée et son coût sur " + per + ".</p>",
          champs: [
            { k: "num", pre: "Énergie par jour :", post: "kWh", ans: Ej, tol: 0.0001, p: [{ v: U.r(x.P * x.m / 60, 6), m: "Ce sont des Wh : divise par 1 000 pour avoir des kWh." }, { v: U.r(x.P / 1000 * x.m, 6), m: "La durée doit être en heures : " + fr(x.m) + " min ÷ 60." }] },
            { k: "num", pre: "Énergie en tout :", post: "kWh", ans: E, tol: 0.001 },
            { k: "num", pre: "Coût :", post: "€", ans: C, tol: 0.001 }
          ],
          correction: "<p>P = " + fr(x.P / 1000) + " kW ; t = " + fr(x.m) + " min = " + fr(U.r(x.m / 60, 6)) + " h.</p><p>Par jour : " + fr(x.P / 1000) + " × " + fr(U.r(x.m / 60, 6)) + " = <b>" + u(Ej, "kWh") + "</b>.</p>" +
            "<p>En tout : " + fr(Ej) + " × " + fr(x.j) + " = <b>" + u(E, "kWh") + "</b>.</p><p>Coût : " + fr(E) + " × " + fr(x.prix) + " = <b>" + eur(C) + "</b>.</p>"
        };
      } },

    { id: "V3", c: 2, titre: "La piscine gonflable",
      gen: function () {
        var x = tirer(function () { return { L: U.pick([3, 4, 5]), l: U.pick([2, 2.5, 3]), h: U.pick([0.6, 0.8, 1]), q: U.pick([10, 12, 15, 20, 25, 40]) }; },
          function (x) { var V = x.L * x.l * x.h * 1000; return propre(V, 0) && propre(V / x.q, 0) && V / x.q > 60; });
        var Vm = U.r(x.L * x.l * x.h, 6), V = Math.round(Vm * 1000), m = V / x.q;
        return {
          enonce: "<p>Une piscine gonflable a la forme d'un " + PAVE + " : " + fr(x.L) + " m de long, " + fr(x.l) + " m de large et " + fr(x.h) + " m de profondeur.</p><p>On la remplit avec un tuyau de " + DEB + " " + u(x.q, "L/min") + ". Combien de temps faut-il ? Rappel : 1&nbsp;m³ = 1&nbsp;000&nbsp;L.</p>",
          champs: [
            { k: "num", pre: "Volume :", post: "m³", ans: Vm, tol: 0.001 },
            { k: "num", pre: "Volume :", post: "L", ans: V, p: [{ v: Vm * 100, m: "1 m³ = 1 000 L : on multiplie par 1 000." }] },
            { k: "num", pre: "Durée :", post: "h", ans: Math.floor(m / 60) },
            { k: "num", post: "min", ans: m % 60 }
          ],
          correction: "<p>V = " + fr(x.L) + " × " + fr(x.l) + " × " + fr(x.h) + " = <b>" + u(Vm, "m³") + "</b> = <b>" + u(V, "L") + "</b>.</p><p>t = volume ÷ débit = " + fr(V) + " ÷ " + fr(x.q) + " = " + fr(m) + " min = <b>" + hm(m) + "</b>.</p>"
        };
      } },

    { id: "V4", c: 2, titre: "Quel est ce métal ?",
      gen: function () {
        var MET = [["l'or", 19.3], ["l'argent", 10.5], ["le cuivre", 8.9], ["le fer", 7.9], ["l'aluminium", 2.7]];
        var m = U.pick(MET), a = U.pick([2, 3, 4]), b = U.pick([2, 5]), c = U.pick([1, 2, 5]), V = a * b * c, M = U.r(m[1] * V, 6);
        return {
          enonce: "<p>Un petit lingot a la forme d'un " + PAVE + " de " + fr(a) + " cm × " + fr(b) + " cm × " + fr(c) + " cm. Sa masse est " + u(M, "g") + ".</p>" +
            '<table class="tab-p"><tr><th>Métal</th><td>or</td><td>argent</td><td>cuivre</td><td>fer</td><td>alu</td></tr><tr><th>g/cm³</th><td>' + fr(19.3) + "</td><td>" + fr(10.5) + "</td><td>" + fr(8.9) + "</td><td>" + fr(7.9) + "</td><td>" + fr(2.7) + "</td></tr></table>" +
            "<p>Trouve de quel métal il est fait.</p>",
          champs: [
            { k: "num", pre: "Volume :", post: "cm³", ans: V },
            { k: "num", pre: "Masse volumique :", post: "g/cm³", ans: m[1], tol: 0.001, p: [{ v: U.r(V / M, 6), tol: 0.01, m: "Masse volumique = masse ÷ volume." }] },
            { k: "choix", q: "Ce lingot est en…", o: MET.map(function (z) { return z === m ? { t: z[0].replace(/^l'|^le /, ""), ok: true } : { t: z[0].replace(/^l'|^le /, ""), m: "Compare ta masse volumique avec le tableau." }; }) }
          ],
          correction: "<p>V = " + fr(a) + " × " + fr(b) + " × " + fr(c) + " = <b>" + u(V, "cm³") + "</b>.</p><p>Masse volumique : " + fr(M) + " ÷ " + fr(V) + " = <b>" + u(m[1], "g/cm³") + "</b>.</p><p>C'est celle de <b>" + m[0] + "</b>.</p>"
        };
      } },

    { id: "V5", c: 2, titre: "Un trajet en deux étapes",
      gen: function () {
        var x = tirer(function () { return { v1: U.pick([60, 80, 90, 100, 120]), t1: U.pick([30, 45, 60, 90]), v2: U.pick([30, 40, 50, 60, 110, 130]), t2: U.pick([30, 45, 60, 90, 120]) }; },
          function (x) { var d1 = x.v1 * x.t1 / 60, d2 = x.v2 * x.t2 / 60; return x.v1 !== x.v2 && x.t1 !== x.t2 && propre(d1, 0) && propre(d2, 0) && propre((d1 + d2) / ((x.t1 + x.t2) / 60), 0); });
        var d1 = x.v1 * x.t1 / 60, d2 = x.v2 * x.t2 / 60, D = d1 + d2, T = U.r((x.t1 + x.t2) / 60, 6), V = U.r(D / T, 6);
        return {
          enonce: "<p>Pour aller chez ses grands-parents, Yanis roule d'abord " + hm(x.t1) + " sur une route où il fait " + u(d1, "km") + ", puis " + hm(x.t2) + " sur une autre route où il fait " + u(d2, "km") + ".</p><p>Quelle est sa vitesse moyenne sur tout le trajet ?</p>",
          champs: [
            { k: "num", pre: "Distance totale :", post: "km", ans: D },
            { k: "num", pre: "Durée totale :", post: "h", ans: T, tol: 0.001 },
            { k: "num", pre: "Vitesse moyenne :", post: "km/h", ans: V, tol: 0.001, p: [{ v: U.r((x.v1 + x.v2) / 2, 6), tol: 0.001, m: "Ce n'est pas la moyenne des deux vitesses : divise la distance totale par la durée totale." }] }
          ],
          indice: "Vitesse moyenne = distance totale ÷ durée totale.",
          correction: "<p>Distance : " + fr(d1) + " + " + fr(d2) + " = <b>" + u(D, "km") + "</b>. Durée : " + hm(x.t1) + " + " + hm(x.t2) + " = " + hm(x.t1 + x.t2) + " = <b>" + fr(T) + " h</b>.</p><p>v = " + fr(D) + " ÷ " + fr(T) + " = <b>" + u(V, "km/h") + "</b>.</p>" +
            '<p class="cor-note">Sur chaque route il roulait à ' + u(x.v1, "km/h") + " puis " + u(x.v2, "km/h") + ". La moyenne de ces deux vitesses (" + fr(U.r((x.v1 + x.v2) / 2, 6)) + ") est fausse : il n'a pas roulé le même temps à chaque vitesse.</p>"
        };
      } },

    { id: "V6", c: 2, titre: "Repeindre le mur",
      gen: function () {
        var x = tirer(function () { return { L: U.pick([4, 4.5, 5, 5.5, 6]), H: U.pick([2.5, 2.6, 2.8]), fa: U.pick([[1.2, 1], [1.5, 1.2], [1, 1.2], [2, 1.5]]), c: U.pick([2, 3]), p: U.pick([5, 6, 8, 10]) }; },
          function (x) { var A = x.L * x.H - x.fa[0] * x.fa[1]; return propre(A, 2) && !propre(A * x.c / x.p, 0); });
        var A = U.r(x.L * x.H - x.fa[0] * x.fa[1], 6), T = U.r(A * x.c, 6), n = Math.ceil(T / x.p - 1e-9);
        return {
          enonce: "<p>Un mur mesure " + fr(x.L) + " m de long et " + fr(x.H) + " m de haut. Il a une fenêtre de " + fr(x.fa[0]) + " m sur " + fr(x.fa[1]) + " m, qu'on ne peint pas.</p><p>On passe " + x.c + " couches. Un pot couvre " + u(x.p, "m²") + " (pour une couche). Combien de pots faut-il acheter ?</p>",
          champs: [
            { k: "num", pre: "Aire à peindre :", post: "m²", ans: A, tol: 0.001, p: [{ v: U.r(x.L * x.H, 6), m: "Retire l'aire de la fenêtre." }] },
            { k: "num", pre: "Aire pour " + x.c + " couches :", post: "m²", ans: T, tol: 0.001 },
            { k: "num", pre: "Nombre de pots :", ans: n, p: [{ v: n - 1, m: "Avec " + (n - 1) + " pots, il manquerait de la peinture : on arrondit à l'entier supérieur." }, { v: Math.ceil(A / x.p - 1e-9), m: "N'oublie pas les " + x.c + " couches." }] }
          ],
          correction: "<p>Mur : " + fr(x.L) + " × " + fr(x.H) + " = " + u(U.r(x.L * x.H, 6), "m²") + ". Fenêtre : " + fr(x.fa[0]) + " × " + fr(x.fa[1]) + " = " + u(U.r(x.fa[0] * x.fa[1], 6), "m²") + ".</p><p>Aire à peindre : <b>" + u(A, "m²") + "</b>. Avec " + x.c + " couches : " + fr(A) + " × " + x.c + " = <b>" + u(T, "m²") + "</b>.</p>" +
            "<p>" + fr(T) + " ÷ " + fr(x.p) + " ≈ " + fr(U.r(T / x.p, 2)) + ", donc il faut <b>" + n + " pots</b> (on arrondit au-dessus).</p>"
        };
      } },

    { id: "V7", c: 2, titre: "La coureuse",
      gen: function () {
        var x = tirer(function () { return { ms: U.pick([2.5, 3, 3.5, 4, 5]), d: U.pick([5, 6, 9, 10, 12, 21]) }; }, function (x) { return propre(x.d / (x.ms * 3.6) * 60, 0); });
        var kmh = U.r(x.ms * 3.6, 6), m = Math.round(x.d / kmh * 60);
        return {
          enonce: "<p>Une coureuse avance à " + u(x.ms, "m/s") + ".</p><p>Combien de temps met-elle pour courir " + u(x.d, "km") + " ?</p>",
          champs: [
            { k: "num", pre: "Vitesse :", post: "km/h", ans: kmh, tol: 0.001, p: [{ v: U.r(x.ms / 3.6, 6), tol: 0.01, m: "De m/s à km/h, on multiplie par 3,6." }] },
            { k: "num", pre: "Durée :", post: "min", ans: m, p: [{ v: U.r(x.d / kmh, 6), tol: 0.001, m: "Ça, ce sont des heures : convertis en minutes (× 60)." }] }
          ],
          indice: "Mets la vitesse en km/h, puis t = d ÷ v.",
          correction: "<p>" + fr(x.ms) + " m/s = " + fr(x.ms) + " × 3,6 = <b>" + u(kmh, "km/h") + "</b>.</p><p>t = " + fr(x.d) + " ÷ " + fr(kmh) + " = " + fr(U.r(x.d / kmh, 6)) + " h = " + fr(U.r(x.d / kmh, 6)) + " × 60 = <b>" + fr(m) + " min</b>" + (m >= 60 ? " (" + hm(m) + ")" : "") + ".</p>" +
            '<p class="cor-note">Autre méthode : ' + fr(x.d) + " km = " + fr(x.d * 1000) + " m, " + fr(x.d * 1000) + " ÷ " + fr(x.ms) + " = " + fr(m * 60) + " s = " + fr(m) + " min.</p>"
        };
      } },

    { id: "V8", c: 2, cahier: true, titre: "Je trouve l'erreur",
      gen: function () {
        var k = U.pick([2, 3, 4, 5]), V = 18 * k, faux = U.r(V * 3.6, 6);
        return {
          champs: [U.n(fr(V) + " km/h =", 5 * k, "m/s"), U.q("L'erreur de Léo :", "Il a multiplié au lieu de diviser", ["Il s'est trompé de virgule", "Il fallait multiplier par 1 000"])],
          enonce: "<p>Pour convertir " + u(V, "km/h") + " en m/s, Léo écrit :</p><p style=\"text-align:center\"><b>" + fr(V) + " × 3,6 = " + fr(faux) + " m/s</b></p><p>Dans ton cahier : explique pourquoi son résultat ne peut pas être juste (sans refaire le calcul), puis corrige-le.</p>",
          indice: "Une voiture qui roule à " + fr(V) + " km/h fait-elle " + fr(faux) + " mètres en une seule seconde ?",
          correction: U.redac([
            fr(faux) + " m/s, c'est " + fr(faux) + " m en une seconde, soit plus de " + fr(Math.floor(faux * 3600 / 1000)) + " km en une heure : bien plus que " + fr(V) + " km/h.",
            "Une même vitesse s'écrit avec un nombre plus petit en m/s qu'en km/h.",
            "Il fallait diviser par 3,6, et non multiplier.",
            fr(V) + " ÷ 3,6 = " + fr(5 * k) + ", donc " + fr(V) + " km/h = " + fr(5 * k) + " m/s."])
        };
      } },

    /* =================== CEINTURE BLEUE : un problème concret =================== */
    { id: "C1", c: 3, titre: "Le car du voyage scolaire",
      gen: function () {
        var x = tirer(function () { return { v: U.pick([60, 70, 75, 80, 90]), dep: U.pick([7 * 60 + 30, 7 * 60 + 45, 8 * 60, 8 * 60 + 15, 6 * 60 + 50]), d: U.rnd(12, 40) * 10 }; },
          function (x) { return propre(x.d / x.v * 60, 0) && x.d / x.v > 1.2; });
        var m = Math.round(x.d / x.v * 60), arr = x.dep + m;
        return {
          enonce: "<p>Le car du voyage scolaire part à " + heure(x.dep) + ". Il doit parcourir " + u(x.d, "km") + " à " + u(x.v, "km/h") + " de moyenne, sans pause.</p><p>À quelle heure arrivera-t-il ?</p>",
          champs: [
            { k: "num", pre: "Durée du trajet :", post: "min", ans: m, p: [{ v: U.r(x.d / x.v, 6), tol: 0.001, m: "Ça, ce sont des heures. Convertis en minutes : × 60." }] },
            { k: "num", pre: "Arrivée à", post: "h", ans: Math.floor(arr / 60) },
            { k: "num", post: "min", ans: arr % 60 }
          ],
          correction: "<p>t = " + fr(x.d) + " ÷ " + fr(x.v) + " = " + fr(U.r(x.d / x.v, 6)) + " h = " + fr(U.r(x.d / x.v, 6)) + " × 60 = <b>" + fr(m) + " min</b>, soit " + hm(m) + ".</p><p>" + heure(x.dep) + " + " + hm(m) + " = <b>" + heure(arr) + "</b>.</p>"
        };
      } },

    { id: "C2", c: 3, titre: "Douche ou bain ?",
      gen: function () {
        var x = tirer(function () { return { q: U.pick([8, 9, 10, 12, 15]), m: U.rnd(5, 14), B: U.pick([120, 150, 180, 200]) }; }, function (x) { return Math.abs(x.q * x.m - x.B) >= 20; });
        var D = x.q * x.m, douche = D < x.B, eco = Math.abs(x.B - D);
        return {
          enonce: "<p>Un bain utilise " + u(x.B, "L") + " d'eau. Inès prend une douche de " + fr(x.m) + " minutes avec un pommeau de " + DEB + " " + u(x.q, "L/min") + ".</p><p>Qu'est-ce qui consomme le moins d'eau ?</p>",
          champs: [
            { k: "num", pre: "Eau de la douche :", post: "L", ans: D, p: [{ v: U.r(x.m / x.q, 6), tol: 0.01, m: "Chaque minute, il coule " + fr(x.q) + " L : on multiplie." }] },
            { k: "choix", q: "Le moins d'eau, c'est…", o: [douche ? { t: "la douche", ok: true } : { t: "la douche", m: "Compare " + fr(D) + " L et " + fr(x.B) + " L." }, douche ? { t: "le bain", m: "Compare " + fr(D) + " L et " + fr(x.B) + " L." } : { t: "le bain", ok: true }] },
            { k: "num", pre: "Différence :", post: "L", ans: eco }
          ],
          correction: "<p>Douche : " + fr(x.q) + " × " + fr(x.m) + " = <b>" + u(D, "L") + "</b>.</p><p>C'est <b>" + (douche ? "la douche" : "le bain") + "</b> qui consomme le moins, de " + fr(Math.max(D, x.B)) + " − " + fr(Math.min(D, x.B)) + " = <b>" + u(eco, "L") + "</b>.</p>" +
            (douche ? "" : '<p class="cor-note">Une longue douche peut consommer plus qu\'un bain !</p>')
        };
      } },

    { id: "C3", c: 3, titre: "La Seine à Paris",
      gen: function () {
        var q = U.pick([250, 300, 400, 500, 750]), V = q * 60, n = U.r(V / 2500, 6);
        return {
          enonce: "<p>Au printemps, la Seine à Paris a un " + DEB + " d'environ " + u(q, "m³/s") + ". Une piscine olympique contient " + u(2500, "m³") + " d'eau.</p><p>En une minute, combien de piscines olympiques la Seine pourrait-elle remplir ?</p>",
          champs: [
            { k: "num", pre: "Volume en 1 min :", post: "m³", ans: V, p: [{ v: q, m: "Ça, c'est en une seconde. Une minute, c'est 60 secondes." }] },
            { k: "num", pre: "Nombre de piscines :", ans: n, tol: 0.001, p: [{ v: U.r(q / 2500, 6), tol: 0.001, m: "Utilise le volume en une minute, pas en une seconde." }] }
          ],
          correction: "<p>En 1 min = 60 s : " + fr(q) + " × 60 = <b>" + u(V, "m³") + "</b>.</p><p>" + fr(V) + " ÷ 2 500 = <b>" + fr(n) + " piscines</b> chaque minute.</p>"
        };
      } },

    { id: "C4", c: 3, titre: "Le radar",
      gen: function () {
        var x = U.pick([[10, 36], [12.5, 45], [15, 54], [17.5, 63], [20, 72], [12, 43.2]]), t = U.pick([2, 4]), d = U.r(x[0] * t, 6), flash = x[1] > 50;
        return {
          enonce: "<p>En ville, la vitesse est limitée à " + u(50, "km/h") + ". Un radar mesure qu'une voiture parcourt " + u(d, "m") + " en " + fr(t) + " secondes.</p><p>La voiture roule-t-elle trop vite ?</p>",
          champs: [
            { k: "num", pre: "Vitesse :", post: "m/s", ans: x[0], tol: 0.001, p: [{ v: U.r(t / d, 6), tol: 0.01, m: "v = d ÷ t." }] },
            { k: "num", pre: "Vitesse :", post: "km/h", ans: x[1], tol: 0.001, p: [{ v: U.r(x[0] / 3.6, 6), tol: 0.01, m: "De m/s à km/h, on multiplie par 3,6." }] },
            { k: "choix", q: "Trop vite ?", o: [flash ? { t: "Oui", ok: true } : { t: "Oui", m: "Compare ta vitesse en km/h avec 50 km/h." }, flash ? { t: "Non", m: "Compare ta vitesse en km/h avec 50 km/h." } : { t: "Non", ok: true }] }
          ],
          correction: "<p>v = " + fr(d) + " ÷ " + fr(t) + " = <b>" + u(x[0], "m/s") + "</b>, soit " + fr(x[0]) + " × 3,6 = <b>" + u(x[1], "km/h") + "</b>.</p><p>" + (flash ? "<b>Oui</b> : " + fr(x[1]) + " km/h, c'est plus que 50 km/h." : "<b>Non</b> : " + fr(x[1]) + " km/h, c'est moins que 50 km/h.") + "</p>"
        };
      } },

    { id: "C5", c: 3, titre: "Le sable de la cour",
      gen: function () {
        var x = tirer(function () { return { L: U.pick([8, 10, 12, 15]), l: U.pick([5, 6, 8]), e: U.pick([5, 10, 15]), cap: U.pick([8, 10, 12]) }; },
          function (x) { var M = x.L * x.l * x.e / 100 * 1.6; return propre(M, 2) && !propre(M / x.cap, 0) && M > x.cap; });
        var V = U.r(x.L * x.l * x.e / 100, 6), M = U.r(V * 1.6, 6), n = Math.ceil(M / x.cap - 1e-9);
        return {
          enonce: "<p>On étale une couche de sable de " + fr(x.e) + " cm d'épaisseur sur un terrain rectangulaire de " + fr(x.L) + " m sur " + fr(x.l) + " m.</p><p>Le sable a une " + MV + " de " + u(1.6, "t/m³") + ". Un camion transporte au plus " + u(x.cap, "t") + ". Combien de voyages faut-il ?</p>",
          champs: [
            { k: "num", pre: "Volume de sable :", post: "m³", ans: V, tol: 0.001, p: [{ v: x.L * x.l * x.e, m: "Convertis l'épaisseur en mètres : " + fr(x.e) + " cm = " + fr(x.e / 100) + " m." }] },
            { k: "num", pre: "Masse de sable :", post: "t", ans: M, tol: 0.001, p: [{ v: U.r(V / 1.6, 6), tol: 0.01, m: "Chaque m³ pèse 1,6 t : on multiplie." }] },
            { k: "num", pre: "Nombre de voyages :", ans: n, p: [{ v: n - 1, m: "Il resterait du sable : on arrondit à l'entier supérieur." }] }
          ],
          correction: "<p>" + fr(x.e) + " cm = " + fr(x.e / 100) + " m. V = " + fr(x.L) + " × " + fr(x.l) + " × " + fr(x.e / 100) + " = <b>" + u(V, "m³") + "</b>.</p><p>Masse : " + fr(V) + " × 1,6 = <b>" + u(M, "t") + "</b>.</p><p>" + fr(M) + " ÷ " + fr(x.cap) + " ≈ " + fr(U.r(M / x.cap, 2)) + ", donc <b>" + n + " voyages</b>.</p>"
        };
      } },

    { id: "C6", c: 3, titre: "Recharger la voiture électrique",
      gen: function () {
        var x = tirer(function () { return { B: U.pick([40, 50, 60, 75]), a: U.pick([10, 20, 30]), b: U.pick([80, 90, 100]), P: U.pick([7, 11, 22, 50]) }; },
          function (x) { var E = x.B * (x.b - x.a) / 100; return propre(E, 1) && propre(E / x.P * 60, 0); });
        var E = U.r(x.B * (x.b - x.a) / 100, 6), m = Math.round(E / x.P * 60);
        return {
          enonce: "<p>La batterie d'une voiture électrique stocke " + u(x.B, "kWh") + " quand elle est pleine. Elle est chargée à " + fr(x.a) + "&nbsp;%.</p><p>On la branche sur une borne de " + PUI + " " + u(x.P, "kW") + " jusqu'à " + fr(x.b) + "&nbsp;%. Combien de temps dure la recharge ?</p>",
          champs: [
            { k: "num", pre: "Énergie à ajouter :", post: "kWh", ans: E, tol: 0.001, p: [{ v: U.r(x.B * x.b / 100, 6), m: "La batterie n'est pas vide : elle passe de " + fr(x.a) + " % à " + fr(x.b) + " %." }] },
            { k: "num", pre: "Durée :", post: "h", ans: Math.floor(m / 60) },
            { k: "num", post: "min", ans: m % 60 }
          ],
          indice: "E = P × t, donc t = E ÷ P.",
          correction: "<p>Il faut ajouter " + fr(x.b - x.a) + " % de " + fr(x.B) + " kWh : " + fr(U.r((x.b - x.a) / 100, 6)) + " × " + fr(x.B) + " = <b>" + u(E, "kWh") + "</b>.</p><p>t = E ÷ P = " + fr(E) + " ÷ " + fr(x.P) + " = " + fr(U.r(E / x.P, 6)) + " h = <b>" + hm(m) + "</b>.</p>"
        };
      } },

    { id: "C7", c: 3, titre: "L'orage approche",
      gen: function () {
        var s = U.rnd(3, 12), D = 340 * s, k = U.pick([1.7, 3.4, 5.1, 6.8]), s2 = U.r(k * 1000 / 340, 6);
        return {
          enonce: "<p>Le son voyage dans l'air à environ " + u(340, "m/s") + ". La lumière de l'éclair, elle, arrive presque tout de suite.</p><p><b>a.</b> Tu entends le tonnerre " + fr(s) + " secondes après l'éclair. À quelle distance est l'orage ?</p><p><b>b.</b> Un orage est à " + u(k, "km") + ". Combien de secondes entre l'éclair et le tonnerre ?</p>",
          champs: [
            { k: "num", pre: "a. Distance :", post: "km", ans: U.r(D / 1000, 6), tol: 0.001, p: [{ v: D, m: "Ce sont des mètres : convertis en km." }] },
            { k: "num", pre: "b. Durée :", post: "s", ans: s2, tol: 0.001, p: [{ v: U.r(k / 340, 6), tol: 0.001, m: "Convertis d'abord la distance en mètres." }] }
          ],
          correction: "<p><b>a.</b> d = 340 × " + fr(s) + " = " + u(D, "m") + " = <b>" + u(U.r(D / 1000, 6), "km") + "</b>.</p><p><b>b.</b> " + fr(k) + " km = " + fr(k * 1000) + " m ; t = " + fr(k * 1000) + " ÷ 340 = <b>" + fr(s2) + " s</b>.</p>" +
            '<p class="cor-note">Astuce de randonneur : environ 3 secondes par kilomètre.</p>'
        };
      } },

    { id: "C8", c: 3, cahier: true, titre: "La randonnée",
      gen: function () {
        var x = tirer(function () { return { d1: U.pick([6, 8, 9, 10]), v1: U.pick([4, 5]), p: U.pick([45, 60, 75]), d2: U.pick([4, 5, 6]), v2: U.pick([3, 4]), dep: U.pick([8 * 60 + 30, 9 * 60, 9 * 60 + 15]) }; },
          function (x) { return propre(x.d1 / x.v1 * 60, 0) && propre(x.d2 / x.v2 * 60, 0); });
        var m1 = x.d1 / x.v1 * 60, m2 = x.d2 / x.v2 * 60, arr = x.dep + m1 + x.p + m2, lim = 17 * 60 + 30;
        return {
          champs: [U.n("Durée totale :", m1 + x.p + m2, "min"), U.q("La classe sera-t-elle à l'heure ?", arr <= lim ? "Oui" : "Non", [arr <= lim ? "Non" : "Oui"], 1)],
          enonce: "<p>Une classe part en randonnée à " + heure(x.dep) + ". Le programme :</p><ul><li>montée de " + u(x.d1, "km") + " à " + u(x.v1, "km/h") + " ;</li><li>pique-nique de " + hm(x.p) + " ;</li><li>descente de " + u(x.d2, "km") + " à " + u(x.v2, "km/h") + " (on descend plus lentement, ça glisse).</li></ul><p>Le car repart à " + heure(lim) + ". La classe sera-t-elle à l'heure ? Rédige ta réponse dans ton cahier.</p>",
          indice: "Calcule la durée de la montée, puis celle de la descente (t = d ÷ v), puis additionne tout.",
          correction: U.redac([
            "Montée : t = " + fr(x.d1) + " ÷ " + fr(x.v1) + " = " + fr(U.r(x.d1 / x.v1, 6)) + " h = " + hm(m1) + ".",
            "Descente : t = " + fr(x.d2) + " ÷ " + fr(x.v2) + " = " + fr(U.r(x.d2 / x.v2, 6)) + " h = " + hm(m2) + ".",
            "Durée totale : " + hm(m1) + " + " + hm(x.p) + " + " + hm(m2) + " = " + hm(m1 + x.p + m2) + ", soit " + fr(m1 + x.p + m2) + " min.",
            "Arrivée : " + heure(x.dep) + " + " + hm(m1 + x.p + m2) + " = " + heure(arr) + ".",
            arr <= lim ? "La classe arrive avant " + heure(lim) + " : elle sera à l'heure." : "La classe arrive après " + heure(lim) + " : elle sera en retard."])
        };
      } },

    /* =================== CEINTURE NOIRE : un défi de raisonnement =================== */
    { id: "N1", c: 4, titre: "L'aller-retour",
      gen: function () {
        var x = U.pick([[60, 40, 48], [30, 20, 24], [90, 60, 72], [12, 6, 8], [120, 80, 96], [15, 10, 12]]), d = U.pick([60, 120, 240]);
        if (x[0] < 30) d = U.pick([12, 24, 36]);
        return {
          enonce: "<p>Un cycliste fait un aller-retour. À l'aller il roule à " + u(x[0], "km/h") + ", au retour (ça monte) à " + u(x[1], "km/h") + ".</p><p>Quelle est sa vitesse moyenne sur l'aller-retour ?</p>",
          champs: [{ k: "num", pre: "Vitesse moyenne :", post: "km/h", ans: x[2], tol: 0.001, p: [{ v: (x[0] + x[1]) / 2, m: "Piège classique ! Il roule plus longtemps au retour qu'à l'aller : ce n'est pas la moyenne des deux vitesses." }] }],
          indice: "La distance n'est pas donnée : choisis-en une, par exemple " + fr(d) + " km pour l'aller. Calcule les deux durées.",
          correction: "<p>Prenons " + fr(d) + " km pour l'aller. Aller : " + fr(d) + " ÷ " + fr(x[0]) + " = " + fr(U.r(d / x[0], 6)) + " h. Retour : " + fr(d) + " ÷ " + fr(x[1]) + " = " + fr(U.r(d / x[1], 6)) + " h.</p>" +
            "<p>En tout : " + fr(2 * d) + " km en " + fr(U.r(d / x[0] + d / x[1], 6)) + " h, donc v = " + fr(2 * d) + " ÷ " + fr(U.r(d / x[0] + d / x[1], 6)) + " = <b>" + u(x[2], "km/h") + "</b>.</p>" +
            '<p class="cor-note">Avec une autre distance, on trouve la même vitesse moyenne. Elle est plus proche de la vitesse la plus lente, car on roule plus longtemps à cette vitesse.</p>'
        };
      } },

    { id: "N2", c: 4, titre: "Le rattrapage",
      gen: function () {
        var x = tirer(function () { return { v1: U.pick([12, 15, 18]), dv: U.pick([3, 5, 6, 10]), r: U.pick([20, 30, 40, 60]) }; },
          function (x) { return propre(x.v1 * x.r / x.dv, 0); });
        var v2 = x.v1 + x.dv, ecart = U.r(x.v1 * x.r / 60, 6), m = x.v1 * x.r / x.dv, dep = 8 * 60, ratt = dep + x.r + m;
        return {
          enonce: "<p>Lina part à vélo à " + heure(dep) + " et roule à " + u(x.v1, "km/h") + ". Tom part du même endroit à " + heure(dep + x.r) + ", sur la même route, à " + u(v2, "km/h") + ".</p><p>À quelle heure Tom rattrape-t-il Lina ?</p>",
          champs: [
            { k: "num", pre: "Avance de Lina quand Tom part :", post: "km", ans: ecart, tol: 0.001 },
            { k: "num", pre: "Rattrapage à", post: "h", ans: Math.floor(ratt / 60) },
            { k: "num", post: "min", ans: ratt % 60 }
          ],
          indice: "Chaque heure, Tom fait " + fr(x.dv) + " km de plus que Lina : l'écart diminue de " + fr(x.dv) + " km par heure.",
          correction: "<p>En " + fr(x.r) + " min, Lina fait " + fr(x.v1) + " × " + fr(U.r(x.r / 60, 6)) + " = <b>" + u(ecart, "km") + "</b> d'avance.</p><p>Tom reprend " + fr(v2) + " − " + fr(x.v1) + " = " + u(x.dv, "km") + " par heure. Il lui faut " + fr(ecart) + " ÷ " + fr(x.dv) + " = " + fr(U.r(m / 60, 6)) + " h = " + hm(m) + ".</p>" +
            "<p>" + heure(dep + x.r) + " + " + hm(m) + " = <b>" + heure(ratt) + "</b>.</p>"
        };
      } },

    { id: "N3", c: 4, titre: "Deux robinets",
      gen: function () {
        var x = U.pick([[6, 12, 4], [10, 15, 6], [20, 30, 12], [12, 4, 3], [30, 60, 20], [12, 24, 8]]), V = U.pick([120, 240, 360]);
        return {
          enonce: "<p>Seul, le robinet A remplit une cuve en " + fr(x[0]) + " min. Seul, le robinet B la remplit en " + fr(x[1]) + " min.</p><p>On ouvre les deux en même temps. Combien de temps faut-il pour remplir la cuve ?</p>",
          champs: [{ k: "num", pre: "Durée :", post: "min", ans: x[2], tol: 0.001, p: [{ v: x[0] + x[1], m: "Avec deux robinets, ça va plus vite qu'avec un seul !" }, { v: (x[0] + x[1]) / 2, m: "Ce n'est pas la moyenne : ce sont les débits qui s'ajoutent, pas les durées." }] }],
          indice: "Choisis un volume pour la cuve, par exemple " + fr(V) + " L, et calcule le débit de chaque robinet.",
          correction: "<p>Prenons une cuve de " + fr(V) + " L. Débit de A : " + fr(V) + " ÷ " + fr(x[0]) + " = " + u(V / x[0], "L/min") + ". Débit de B : " + fr(V) + " ÷ " + fr(x[1]) + " = " + u(V / x[1], "L/min") + ".</p>" +
            "<p>Ensemble : " + fr(V / x[0] + V / x[1]) + " L/min. Durée : " + fr(V) + " ÷ " + fr(V / x[0] + V / x[1]) + " = <b>" + u(x[2], "min") + "</b>.</p>"
        };
      } },

    { id: "N4", c: 4, titre: "Tout agrandir",
      gen: function () {
        var k = U.pick([2, 3, 10]);
        return {
          enonce: "<p>On agrandit un " + PAVE + " : sa longueur, sa largeur et sa hauteur sont toutes multipliées par " + fr(k) + ".</p>",
          champs: [
            { k: "num", pre: "L'aire du fond est multipliée par", ans: k * k, p: sans([{ v: k, m: "L'aire est un produit de deux longueurs : chacune est multipliée par " + k + "." }, { v: 2 * k, m: "On multiplie, on n'additionne pas : " + k + " × " + k + "." }], k * k) },
            { k: "num", pre: "Le volume est multiplié par", ans: k * k * k, p: [{ v: k, m: "Le volume est un produit de trois longueurs." }, { v: 3 * k, m: "On multiplie trois fois par " + k + " : " + k + " × " + k + " × " + k + "." }, { v: k * k, m: "Il y a trois longueurs dans un volume, pas deux." }] }
          ],
          indice: "Essaie avec un cube de 1 cm de côté.",
          correction: "<p>Aire du fond : (" + k + " × L) × (" + k + " × l) = " + k + " × " + k + " × L × l : multipliée par <b>" + fr(k * k) + "</b>.</p><p>Volume : " + k + " × " + k + " × " + k + " × L × l × h : multiplié par <b>" + fr(k * k * k) + "</b>.</p>" +
            '<p class="cor-note">Un cube de 1 cm agrandi ' + k + " fois : son volume passe de 1 cm³ à " + fr(k * k * k) + " cm³. Il faut " + fr(k * k * k) + " petits cubes pour le remplir.</p>"
        };
      } },

    { id: "N5", c: 4, titre: "La pluie sur le toit",
      gen: function () {
        var A = U.pick([60, 80, 100, 120, 150]), h = U.pick([5, 8, 12, 15, 20]), L = A * h;
        return {
          enonce: "<p>Il est tombé " + fr(h) + " mm de pluie : sur le sol, l'eau ferait une couche de " + fr(h) + " mm de haut.</p><p>Le toit d'une maison a une " + AIRE + " (vue du dessus) de " + u(A, "m²") + ". Combien de litres d'eau peut-on récupérer dans la cuve ?</p>",
          champs: [{ k: "num", pre: "Eau récupérée :", post: "L", ans: L, p: [{ v: U.r(L / 1000, 6), m: "Ça, ce sont des m³. Une cuve se mesure en litres : 1 m³ = 1 000 L." }, { v: L * 1000, m: "Convertis les mm en m : 1 mm = 0,001 m." }, { v: L * 10, m: "1 mm = 0,001 m, pas 0,01 m." }] }],
          indice: "Le volume d'eau est un pavé : aire du toit × hauteur de pluie. Mets la hauteur en mètres.",
          correction: "<p>" + fr(h) + " mm = " + fr(h / 1000) + " m. Volume : " + fr(A) + " × " + fr(h / 1000) + " = " + u(U.r(L / 1000, 6), "m³") + ".</p><p>" + fr(U.r(L / 1000, 6)) + " m³ = <b>" + u(L, "L") + "</b>.</p>" +
            '<p class="cor-note">À retenir : 1 mm de pluie sur 1 m², c\'est exactement 1 litre.</p>'
        };
      } },

    { id: "N6", c: 4, titre: "Rouler plus vite, ça vaut le coup ?",
      gen: function () {
        var v = U.pick([[40, 60, 100, 120], [30, 50, 80, 100]]), d = U.pick([120, 240]);
        var g1 = Math.round(d / v[0] * 60 - d / v[1] * 60), g2 = Math.round(d / v[2] * 60 - d / v[3] * 60);
        return {
          enonce: "<p>Un ami affirme : « Rouler 20 km/h plus vite fait toujours gagner le même temps, quelle que soit la vitesse. »</p><p>Teste son idée sur un trajet de " + u(d, "km") + ".</p>",
          champs: [
            { k: "num", pre: "De " + v[0] + " à " + v[1] + " km/h, on gagne", post: "min", ans: g1 },
            { k: "num", pre: "De " + v[2] + " à " + v[3] + " km/h, on gagne", post: "min", ans: g2 },
            { k: "choix", q: "Ton ami a-t-il raison ?", o: [{ t: "Oui", m: "Compare tes deux résultats." }, { t: "Non", ok: true }] }
          ],
          indice: "Calcule la durée du trajet à chaque vitesse (t = d ÷ v), en minutes, puis fais les différences.",
          correction: "<p>À " + v[0] + " km/h : " + hm(d / v[0] * 60) + " ; à " + v[1] + " km/h : " + hm(d / v[1] * 60) + ". On gagne <b>" + hm(g1) + "</b>" + (g1 >= 60 ? " (" + fr(g1) + " min)" : "") + ".</p>" +
            "<p>À " + v[2] + " km/h : " + hm(d / v[2] * 60) + " ; à " + v[3] + " km/h : " + hm(d / v[3] * 60) + ". On gagne seulement <b>" + hm(g2) + "</b>" + (g2 >= 60 ? " (" + fr(g2) + " min)" : "") + ".</p>" +
            "<p><b>Non</b> : plus on roule déjà vite, moins on gagne de temps en accélérant.</p>"
        };
      } },

    { id: "N7", c: 4, cahier: true, titre: "La moyenne impossible",
      champs: [U.q("Sur la seconde moitié, il doit rouler à :", "Aucune vitesse ne convient", ["90 km/h", "120 km/h", "60 km/h"])],
          enonce: "<p>Sami fait un trajet. Sur la première moitié de la distance, il roule à 30 km/h.</p><p>À quelle vitesse doit-il rouler sur la seconde moitié pour avoir une " + MOY + " de 60 km/h sur tout le trajet ? Réponds dans ton cahier et justifie.</p>",
      indice: "Choisis une distance, par exemple 60 km en tout. Combien de temps a-t-il déjà mis pour la première moitié ? Et combien de temps a-t-il au total pour être à 60 km/h de moyenne ?",
      correction: U.redac([
        "Prenons un trajet de 60 km : chaque moitié fait 30 km.",
        "Première moitié : 30 ÷ 30 = 1 h.",
        "Pour 60 km/h de moyenne sur 60 km, il faut 60 ÷ 60 = 1 h en tout.",
        "Il a déjà utilisé cette heure entière sur la première moitié.",
        "Il devrait faire la seconde moitié en 0 h : c'est impossible.",
        "Aucune vitesse ne permet d'avoir 60 km/h de moyenne."]) +
        '<p class="cor-note">Beaucoup répondent 90 km/h, car (30 + 90) ÷ 2 = 60. Mais la moyenne des vitesses ne donne pas la vitesse moyenne.</p>' }
  ];

  EXO.chapitre("4e-ch2", { exos: exos });
})();
