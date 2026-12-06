/* =========================================================
   MOTEUR DES PAGES « ENTRAÎNEMENT » (une page par chapitre)
   Styles : assets/entrainement.css

   Dans la page :
     un conteneur  div id="entr" , puis ce fichier (balise script src="../../assets/entrainement.js"),
     puis un script qui appelle  ENTR.lancer({ cle: "4e-ch6-entrainement-v1", themes: [...], ex: [...], badges: [...], wid: {...} });

   Un exercice :
     { id: "E01", niv: 1|2|3, type: "calcul"|"redaction"|"vie"|"inter", theme: "<id d'un thème>",
       titre: "…", but: "Je …",
       — exercice fixe —
       enonce: "<p>…</p>", fig: "<svg…>" ou function (U) { return "<svg…>"; },
       champs: [ …voir plus bas… ], astuces: ["…", "…"], sol: "…",
       cahier: "texte de la consigne « sur ton cahier »" (facultatif),
       — ou exercice à valeurs aléatoires —
       gen: function (U) { return { enonce, fig, champs, astuces, sol }; },
       — ou exercice sur papier, sans saisie (autocorrection) —
       papier: true, coche: ["J'ai …", "J'ai …"]  (la liste à cocher en face du corrigé) }

   Les champs :
     { k: "num", pre: "BC² =", post: "cm", ans: 25, tol: 0.001, p: [{ v: 10, m: "erreur typique ciblée" }] }
     { k: "ch", q: "question", o: [{ t: "réponse", ok: true }, { t: "…", m: "pourquoi c'est faux" }], ligne: true }
     { k: "w", w: "<nom d'un widget>", opt: { … } }   → widgets définis dans la page (wid: { nom: { init, check, alea } })

   Les badges : { id, ic: "🌱", nom: "…", desc: "…", test: function (S) { return S.nb() >= 1; } }
     S.nb(filtre) = nombre d'exercices réussis, S.tot(filtre), S.fini(filtre) = tous réussis,
     S.sa = réussis sans aide, S.alea = réussites sur des valeurs nouvelles (exercices 🎲).
     filtre = function (e) { return e.niv === 3; } (facultatif)
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- utilitaires (aussi utilisés par les pages) ---------------- */
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  var U = {
    rnd: function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
    pick: function (t) { return t[Math.floor(Math.random() * t.length)]; },
    melange: function (t) { t = t.slice(); for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; } return t; },
    r: function (x, d) { var p = Math.pow(10, d === undefined ? 6 : d); return Math.round(x * p) / p; },
    sq: function (x) { return Math.round(x * x * 1e6) / 1e6; },
    fr: function (x, d) {
      var s = (+(+x).toFixed(d === undefined ? 6 : d)).toString(), neg = s.charAt(0) === "-";
      if (neg) s = s.slice(1);
      var p = s.split("."), e = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      return (neg ? "−" : "") + e + (p[1] ? "," + p[1] : "");
    },
    nb: function (s) { return String(s).replace(/ ([?!:;»])/g, "&nbsp;$1").replace(/« /g, "«&nbsp;"); },
    lireNombre: function (txt) {
      var s = String(txt).replace(/[\s  ]/g, "").replace("−", "-").replace(",", ".").replace(/[a-zA-Zéèêàùôîâ²³°%€]+$/, "");
      if (!/^-?\d+(\.\d+)?$/.test(s) && !/^-?\.\d+$/.test(s)) return null;
      return parseFloat(s);
    },
    /* trois lettres pour nommer un triangle (le hasard est dans les longueurs) */
    noms: function () {
      var t = U.pick(["ABC", "DEF", "EFG", "GHI", "IJK", "KLM", "MNP", "PQR", "RST", "UVW", "XYZ", "LMN", "BCD", "JKL", "STU"]);
      return t.split("");
    },
    /* étiquette de longueur (pastille blanche) */
    pastille: function (x, y, t, col) {
      var w = String(t).length * 6.6 + 12;
      return '<rect x="' + (x - w / 2) + '" y="' + (y - 10) + '" width="' + w + '" height="19" rx="6" fill="#fff" stroke="' + (col || "#c2571a") + '" stroke-width="1.6"/><text x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle" font-family="Source Sans 3,sans-serif" font-weight="700" font-size="13" fill="#1b2a5e">' + t + "</text>";
    },
    /* Triangle dessiné à l'échelle.
       o.s = ["A","B","C"] ; o.l = [AB, BC, CA] (longueurs pour le dessin) ; o.t = [texte AB, texte BC, texte CA] ("" = rien)
       o.droit = indice du sommet codé (angle droit donné) ou -1 ; o.rot = rotation en degrés ; o.w, o.h ; o.col ; o.alt */
    tri: function (o) {
      var W = o.w || 240, H = o.h || 160, ab = o.l[0], bc = o.l[1], ca = o.l[2];
      var x2 = (ab * ab + ca * ca - bc * bc) / (2 * ab), y2 = -Math.sqrt(Math.max(0, ca * ca - x2 * x2));
      var P = [[0, 0], [ab, 0], [x2, y2]], g = [(ab + x2) / 3, y2 / 3], a = (o.rot || 0) * Math.PI / 180;
      P = P.map(function (p) { var dx = p[0] - g[0], dy = p[1] - g[1]; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)]; });
      var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
      var mx = Math.min.apply(null, xs), Mx = Math.max.apply(null, xs), my = Math.min.apply(null, ys), My = Math.max.apply(null, ys);
      var pad = 30, k = Math.min((W - 2 * pad) / (Mx - mx || 1), (H - 2 * pad) / (My - my || 1));
      var ox = (W - (Mx - mx) * k) / 2 - mx * k, oy = (H - (My - my) * k) / 2 - my * k;
      var Q = P.map(function (p) { return [ox + p[0] * k, oy + p[1] * k]; });
      var G = [(Q[0][0] + Q[1][0] + Q[2][0]) / 3, (Q[0][1] + Q[1][1] + Q[2][1]) / 3];
      function out(p, d) { var vx = p[0] - G[0], vy = p[1] - G[1], n = Math.sqrt(vx * vx + vy * vy) || 1; return [p[0] + vx / n * d, p[1] + vy / n * d]; }
      var h = '<polygon points="' + Q.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" ") + '" fill="' + (o.fond || "#fff4b8") + '" stroke="#1b2a5e" stroke-width="2.5" stroke-linejoin="round"/>';
      if (o.droit >= 0) {
        var v = Q[o.droit], u1 = Q[(o.droit + 1) % 3], u2 = Q[(o.droit + 2) % 3];
        var n1 = Math.hypot(u1[0] - v[0], u1[1] - v[1]), n2 = Math.hypot(u2[0] - v[0], u2[1] - v[1]), z = 11;
        var e1 = [(u1[0] - v[0]) / n1 * z, (u1[1] - v[1]) / n1 * z], e2 = [(u2[0] - v[0]) / n2 * z, (u2[1] - v[1]) / n2 * z];
        h += '<path d="M' + (v[0] + e1[0]).toFixed(1) + " " + (v[1] + e1[1]).toFixed(1) + "L" + (v[0] + e1[0] + e2[0]).toFixed(1) + " " + (v[1] + e1[1] + e2[1]).toFixed(1) + "L" + (v[0] + e2[0]).toFixed(1) + " " + (v[1] + e2[1]).toFixed(1) + '" fill="none" stroke="#c0392b" stroke-width="2.2"/>';
      }
      [[0, 1], [1, 2], [2, 0]].forEach(function (s, i) {
        var t = o.t && o.t[i]; if (!t) return;
        var m = [(Q[s[0]][0] + Q[s[1]][0]) / 2, (Q[s[0]][1] + Q[s[1]][1]) / 2], p = out(m, 14);
        h += U.pastille(p[0], p[1], t, o.col);
      });
      Q.forEach(function (q, i) { var p = out(q, 13); h += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 5).toFixed(1) + '" text-anchor="middle" font-family="Work Sans,sans-serif" font-weight="800" font-size="15" fill="#1b2a5e">' + o.s[i] + "</text>"; });
      return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (o.alt || ("Triangle " + o.s.join(""))) + '">' + h + "</svg>";
    }
  };

  var TYPES = {
    calcul: { nom: "Calcul", ic: "🧮" },
    redaction: { nom: "Rédaction", ic: "✍️" },
    vie: { nom: "Vie courante", ic: "🏠" },
    inter: { nom: "Interactif", ic: "🎮" }
  };
  var ETOILES = ["", "★", "★★", "★★★"];

  function lancer(cfg) {
    var KEY = cfg.cle, WID = cfg.wid || {}, EX = cfg.ex, nb = U.nb, col = cfg.couleur || "#c2571a";
    var racine = document.getElementById(cfg.conteneur || "entr");
    var THEMES = {}; cfg.themes.forEach(function (t) { THEMES[t.id] = t; });
    var MOTS = cfg.mots || ["Bravo !", "Validé !", "Bien joué !", "Exact !"];
    var etat = {};
    function lire() { try { var s = localStorage.getItem(KEY); if (s) { var o = JSON.parse(s); if (o && typeof o === "object") return o; } } catch (e) {} return {}; }
    function ecrire() { try { localStorage.setItem(KEY, JSON.stringify(etat)); } catch (e) {} }
    function eEx(id) { if (!has(etat, id)) etat[id] = { ok: false, sa: false, n: 0, r: 0 }; return etat[id]; }
    function $(s, r) { return (r || racine).querySelector(s); }
    function $$(s, r) { return Array.prototype.slice.call((r || racine).querySelectorAll(s)); }
    function estAlea(e) { return !!e.gen || (e.champs || []).some(function (f) { return f.k === "w" && WID[f.w] && WID[f.w].alea; }); }
    var parId = {}; EX.forEach(function (e, i) { e.num = i + 1; e.alea = estAlea(e); parId[e.id] = e; });

    /* ---------- squelette de la page ---------- */
    var nivs = [1, 2, 3].filter(function (n) { return EX.some(function (e) { return e.niv === n; }); });
    var types = Object.keys(TYPES).filter(function (t) { return EX.some(function (e) { return e.type === t; }); });
    function chips(g, liste) {
      return liste.map(function (x) { return '<button type="button" class="chip' + (g === "niv" ? " etoile" : "") + '" data-g="' + g + '" data-v="' + x[0] + '" aria-pressed="false">' + x[1] + "</button>"; }).join("");
    }
    racine.innerHTML =
      '<section class="bord" aria-label="Ma progression">' +
        '<div class="bord-l"><b class="gros" data-r="total"></b><span class="niv" data-r="niv"></span></div>' +
        '<div class="jauge"><i data-r="jauge"></i></div>' +
        '<div class="badges" data-r="badges"></div>' +
        '<p class="bdg-desc" data-r="bdesc" aria-live="polite">Touche un badge pour savoir comment le gagner.</p>' +
      "</section>" +
      '<section class="filtres" data-r="filtres" aria-label="Choisir les exercices">' +
        '<div class="f-l"><span class="lab">Niveau</span>' + chips("niv", nivs.map(function (n) { return [n, ETOILES[n]]; })) + "</div>" +
        '<div class="f-l"><span class="lab">Type</span>' + chips("type", types.map(function (t) { return [t, TYPES[t].ic + " " + TYPES[t].nom]; })) + "</div>" +
        '<div class="f-l"><span class="lab">Thème</span>' + chips("theme", cfg.themes.map(function (t) { return [t.id, t.nom]; })) + "</div>" +
        '<div class="f-bas"><span class="compte" data-r="compte" aria-live="polite"></span>' +
          '<button type="button" class="btn sec f-plie" data-act="plier" aria-expanded="false">🔎 Filtrer</button>' +
          '<button type="button" class="chip" data-g="afaire" data-v="1" aria-pressed="false">Seulement à faire</button>' +
          '<button type="button" class="btn" data-act="hasard">🎲 Un exercice au hasard</button></div>' +
      "</section>" +
      '<div class="vide-filtre" data-r="vide" hidden>Aucun exercice ne correspond. Enlève un filtre&nbsp;!</div>' +
      '<div class="exgrid" data-r="grille"></div>' +
      '<p class="bas">Ta progression reste sur cet appareil. Personne d’autre ne la voit.<button type="button" data-act="reset">Effacer ma progression</button></p>' +
      '<div class="toast" data-r="toast" role="status" aria-live="polite"></div>';
    var grille = $('[data-r="grille"]');

    /* ---------- une carte d'exercice ---------- */
    function instancier(e) {
      var d = e.gen ? e.gen(U) : e;
      return { enonce: d.enonce, fig: d.fig, champs: d.champs || [], astuces: d.astuces || [], sol: d.sol, coche: d.coche || e.coche, cahier: d.cahier || e.cahier, nvg: d.nvg };
    }
    function champHtml(e, f, i, n) {
      var id = e.id + "-" + n + "-" + i;
      if (f.k === "w") return '<div class="wid" data-f="' + i + '" data-w="' + f.w + '"></div>';
      if (f.k === "num") {
        return '<label class="champ" data-f="' + i + '" for="in-' + id + '"><span class="pre">' + nb(f.pre || "") + '</span><input id="in-' + id + '" type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + (f.nom || f.pre || "Réponse").replace(/"/g, "") + '">' + (f.post ? '<span class="post">' + f.post + "</span>" : "") + "</label>";
      }
      var h = '<fieldset class="choix' + (f.ligne ? " ligne" : "") + '" data-f="' + i + '"><legend>' + nb(f.q) + '</legend><div class="opts">';
      f.o.forEach(function (o, j) { h += '<label class="opt"><input type="radio" name="r-' + id + '" value="' + j + '"><span>' + nb(o.t) + "</span></label>"; });
      return h + "</div></fieldset>";
    }
    var compteurInst = 0;
    function corpsHtml(e, I) {
      var n = ++compteurInst, h = '<div class="ex-enonce">' + nb(I.enonce) + "</div>";
      if (I.cahier) h += '<span class="cahier">📝 ' + nb(I.cahier === true ? "Sur ton cahier : la rédaction complète. Ici, seulement les résultats." : I.cahier) + "</span>";
      if (I.fig) { var f = typeof I.fig === "function" ? I.fig(U) : I.fig; h += '<div class="fxfig">' + f + (I.nvg ? '<span class="nvg">' + I.nvg + "</span>" : "") + "</div>"; }
      if (e.papier) {
        h += '<div class="vrow"><button type="button" class="vbtn papier" data-act="papier">📝 J’ai fini sur mon cahier</button></div>';
      } else {
        h += '<form class="champs" novalidate>';
        I.champs.forEach(function (f, i) { h += champHtml(e, f, i, n); });
        h += '<div class="vrow"><button type="submit" class="vbtn">Vérifier</button></div></form>';
      }
      h += '<div class="retour" role="status" aria-live="polite"></div>';
      h += '<div class="btn-row">' + (I.astuces.length ? '<button type="button" class="toggle-btn astuce" data-act="astuce">💡 Astuce</button>' : "") +
        (e.papier ? "" : '<button type="button" class="toggle-btn solution" data-act="sol" disabled>✅ Solution</button>') +
        (e.alea ? '<button type="button" class="toggle-btn de" data-act="neuf">🎲 Nouvelles valeurs</button>' : "") +
        (e.papier ? "" : '<span class="btn-note" data-note>La solution s’ouvre après un essai.</span>') + "</div>";
      h += '<div class="pnl astuce-panel" data-panel="astuce"></div>';
      h += '<div class="pnl corrige" data-panel="sol"><span class="label">' + (e.papier ? "Le corrigé" : "Solution") + "</span>" + nb(I.sol) + "</div>";
      if (e.papier) {
        h += '<div class="coche" data-panel="coche" hidden><b>Compare avec ta copie. J’ai bien…</b>' +
          (I.coche || []).map(function (c) { return '<label><input type="checkbox"><span>' + nb(c) + "</span></label>"; }).join("") +
          '<div class="vrow"><button type="button" class="vbtn" data-act="valider">C’est tout bon</button></div></div>';
      }
      return h;
    }
    function carteHtml(e) {
      var T = TYPES[e.type] || { nom: e.type, ic: "" };
      return '<article class="ex n' + e.niv + '" id="ex-' + e.id + '" data-id="' + e.id + '">' +
        '<h3 class="ex-t"><span class="fx-n" title="Exercice n° ' + e.num + '">' + e.num + '</span><span class="ex-nom">' + nb(e.titre) + '</span><span class="ex-etat"></span></h3>' +
        '<div class="ex-tags"><span class="tg et n' + e.niv + '" aria-label="niveau ' + e.niv + ' sur 3">' + ETOILES[e.niv] + '</span><span class="tg' + (e.type === "inter" ? " inter" : "") + '">' + T.ic + " " + T.nom + '</span><span class="tg">' + (THEMES[e.theme] ? THEMES[e.theme].nom : "") + "</span>" + (e.alea ? '<span class="tg">🎲 valeurs au hasard</span>' : "") + "</div>" +
        '<div class="ex-but"><span aria-hidden="true">🎯</span> ' + nb(e.but) + "</div>" +
        '<div class="ex-corps"></div></article>';
    }
    function monter(art, e) {
      var I = instancier(e);
      art.__I = I; art.__a = false; art.__fini = false; art.__essai = false;
      var c = art.querySelector(".ex-corps");
      c.innerHTML = corpsHtml(e, I);
      $$(".fxfig svg", c).forEach(function (v) { var w = +v.getAttribute("viewBox").split(" ")[2]; if (w < 200) v.style.maxWidth = Math.round(w * 1.7) + "px"; });
      $$(".wid", c).forEach(function (b) { var f = I.champs[+b.getAttribute("data-f")]; WID[f.w].init(b, f.opt || {}, U); });
      var s = etat[e.id];
      if (!e.alea && s && s.n >= 1) debloquer(art);
      var t = art.querySelector(".tampon"); if (t) t.parentNode.removeChild(t);
    }
    function debloquer(art) {
      art.__essai = true;
      var b = art.querySelector('[data-act="sol"]'); if (b) b.disabled = false;
      var n = art.querySelector("[data-note]"); if (n) n.textContent = "";
    }
    grille.innerHTML = EX.map(carteHtml).join("");
    EX.forEach(function (e) { monter(document.getElementById("ex-" + e.id), e); });

    /* ---------- vérification ---------- */
    function verifier(I, art) {
      var tousOk = true, msgs = [], vides = 0;
      I.champs.forEach(function (f, i) {
        var box = art.querySelector('.ex-corps [data-f="' + i + '"]'), res = { ok: false, vide: false, m: "" };
        if (f.k === "w") { var q = WID[f.w].check(box, f.opt || {}, U); res.ok = !!q.ok; res.vide = !!q.vide; res.m = q.m || ""; }
        else if (f.k === "num") {
          var raw = box.querySelector("input").value, v = U.lireNombre(raw), tol = f.tol || 0.001;
          if (!String(raw).trim()) { res.vide = true; res.m = "Écris ta réponse."; }
          else if (v === null) { res.m = "Écris seulement un nombre (avec une virgule si besoin)."; }
          else if (Math.abs(v - f.ans) <= tol) { res.ok = true; }
          else {
            res.m = "Pas encore. Reprends ton calcul, ou ouvre l’astuce 💡.";
            (f.p || []).some(function (q) { if (Math.abs(v - q.v) <= (q.t || tol)) { res.m = q.m; return true; } return false; });
          }
        } else {
          var chk = box.querySelector("input:checked");
          if (!chk) { res.vide = true; res.m = "Choisis une réponse."; }
          else { var o = f.o[+chk.value]; if (o.ok) res.ok = true; else res.m = o.m || "Ce n’est pas la bonne réponse."; }
        }
        box.classList.toggle("ok", res.ok);
        box.classList.toggle("ko", !res.ok && !res.vide);
        if (res.vide) vides++;
        if (!res.ok) {
          tousOk = false;
          var q = f.k === "ch" ? (String(f.q).match(/^[a-e1-9]\)/) || ["Question " + (i + 1) + " :"])[0] : f.k === "w" ? "" : f.pre;
          msgs.push({ nom: f.nom || q, m: res.m });
        }
      });
      return { ok: tousOk, msgs: msgs, toutVide: vides === I.champs.length };
    }
    function tamponner(art, e) {
      var t = document.createElement("span"); t.className = "tampon"; t.textContent = MOTS[e.num % MOTS.length]; art.appendChild(t);
      void t.offsetWidth; t.classList.add("go");
    }
    function reussir(art, e) {
      var s = eEx(e.id), neuf = !s.ok;
      if (!art.__fini) { art.__fini = true; s.r = (s.r || 0) + 1; }
      if (!s.ok) { s.ok = true; s.sa = !art.__a; } else if (!art.__a) s.sa = true;
      if (neuf || e.alea) tamponner(art, e);
      return neuf;
    }
    function aide(art, e) { art.__a = true; eEx(e.id); ecrire(); }

    grille.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var art = ev.target.closest(".ex"); if (!art) return;
      var e = parId[art.getAttribute("data-id")], I = art.__I, r = verifier(I, art), s = eEx(e.id), zone = art.querySelector(".retour");
      if (!r.toutVide) { s.n++; debloquer(art); }
      if (r.ok) {
        var dejaFini = art.__fini;
        reussir(art, e);
        zone.innerHTML = '<div class="bon">✔ Bravo ! ' + (!art.__a ? "Réussi sans aide. " : "") + (e.alea && !dejaFini ? "Essaie avec de nouvelles valeurs 🎲, ou ouvre la solution pour comparer." : "Ouvre la solution pour comparer avec ta rédaction.") + "</div>";
      } else {
        var h = '<div class="non">';
        r.msgs.forEach(function (m) { h += "<p>" + (I.champs.length > 1 && m.nom ? "<b>" + nb(m.nom) + "</b> " : "") + nb(m.m) + "</p>"; });
        zone.innerHTML = h + "</div>";
      }
      ecrire(); maj();
    });
    grille.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-act],.autre"); if (!btn) return;
      var art = btn.closest(".ex"); if (!art) return;
      var e = parId[art.getAttribute("data-id")], I = art.__I;
      if (btn.classList.contains("autre")) { montrerAstuce(art, I, +btn.getAttribute("data-k")); aide(art, e); return; }
      var act = btn.getAttribute("data-act");
      if (act === "astuce") {
        var p = art.querySelector('[data-panel="astuce"]');
        if (!p.innerHTML) montrerAstuce(art, I, 1); else p.classList.toggle("show");
        if (p.classList.contains("show")) aide(art, e);
      } else if (act === "sol" && !btn.disabled) {
        var q = art.querySelector('[data-panel="sol"]'), on = q.classList.toggle("show");
        btn.textContent = on ? "🙈 Masquer la solution" : "✅ Solution";
        if (on && !art.__fini) aide(art, e);
      } else if (act === "neuf") {
        monter(art, e);
      } else if (act === "papier") {
        var s = eEx(e.id); s.n++;
        art.querySelector('[data-panel="sol"]').classList.add("show");
        art.querySelector('[data-panel="coche"]').hidden = false;
        btn.textContent = "📝 Le corrigé est ouvert"; btn.disabled = true;
        ecrire();
      } else if (act === "valider") {
        var cases = $$('[data-panel="coche"] input', art), manque = cases.filter(function (c) { return !c.checked; }).length, zone = art.querySelector(".retour");
        if (manque) {
          zone.innerHTML = '<div class="non"><p>Il reste ' + manque + " point" + (manque > 1 ? "s" : "") + " à corriger. Complète ta copie avec le corrigé, puis coche. Le mieux&nbsp;: refais-le demain sans regarder&nbsp;!</p></div>";
        } else {
          reussir(art, e);
          zone.innerHTML = '<div class="bon">✔ Bravo ! Ta copie est complète.</div>';
          ecrire(); maj();
        }
      }
    });
    function montrerAstuce(art, I, k) {
      var p = art.querySelector('[data-panel="astuce"]'), h = "";
      for (var i = 0; i < k; i++) h += "<p>" + (I.astuces.length > 1 ? "<b>Astuce " + (i + 1) + "/" + I.astuces.length + ".</b> " : "") + nb(I.astuces[i]) + "</p>";
      if (k < I.astuces.length) h += '<button type="button" class="autre" data-k="' + (k + 1) + '">Une autre astuce</button>';
      p.innerHTML = h; p.classList.add("show");
    }

    /* ---------- filtres ---------- */
    var F = { niv: [], type: [], theme: [], afaire: false };
    var filtres = $('[data-r="filtres"]');
    function garder(e) {
      var s = etat[e.id];
      return (!F.niv.length || F.niv.indexOf(String(e.niv)) >= 0) && (!F.type.length || F.type.indexOf(e.type) >= 0) &&
        (!F.theme.length || F.theme.indexOf(e.theme) >= 0) && (!F.afaire || !(s && s.ok));
    }
    function filtrer() {
      var n = 0, nOk = 0;
      EX.forEach(function (e) { var v = garder(e), art = document.getElementById("ex-" + e.id); art.hidden = !v; if (v) { n++; if (etat[e.id] && etat[e.id].ok) nOk++; } });
      $$(".chip", filtres).forEach(function (c) {
        var g = c.getAttribute("data-g"), v = c.getAttribute("data-v");
        c.setAttribute("aria-pressed", String(g === "afaire" ? F.afaire : F[g].indexOf(v) >= 0));
      });
      var tout = !F.niv.length && !F.type.length && !F.theme.length && !F.afaire;
      $('[data-r="compte"]').innerHTML = (tout ? "Tous les exercices" : n + " exercice" + (n > 1 ? "s" : "")) + (n ? " · " + nOk + " réussi" + (nOk > 1 ? "s" : "") : "");
      $('[data-r="vide"]').hidden = n > 0;
      var pl = $('[data-act="plier"]'); if (pl) pl.textContent = "🔎 Filtrer" + (tout ? "" : " (actifs)");
      etat._f = F; ecrire();
    }
    filtres.addEventListener("click", function (ev) {
      var c = ev.target.closest(".chip");
      if (c) {
        var g = c.getAttribute("data-g"), v = c.getAttribute("data-v");
        if (g === "afaire") F.afaire = !F.afaire;
        else { var k = F[g].indexOf(v); if (k >= 0) F[g].splice(k, 1); else F[g].push(v); }
        filtrer(); return;
      }
      var b = ev.target.closest("[data-act]"); if (!b) return;
      if (b.getAttribute("data-act") === "plier") {
        var f = filtres.classList.toggle("ferme"); b.setAttribute("aria-expanded", String(!f));
      } else if (b.getAttribute("data-act") === "hasard") {
        var vis = EX.filter(garder), aFaire = vis.filter(function (e) { return !(etat[e.id] && etat[e.id].ok); });
        var L = aFaire.length ? aFaire : vis; if (!L.length) return;
        var art = document.getElementById("ex-" + U.pick(L).id);
        art.scrollIntoView({ behavior: "smooth", block: "start" });
        art.classList.remove("eclair"); void art.offsetWidth; art.classList.add("eclair");
      }
    });
    if (window.matchMedia && window.matchMedia("(max-width:640px)").matches) filtres.classList.add("ferme");

    /* ---------- progression et badges ---------- */
    var BADGES = cfg.badges || [];
    function stats() {
      function ok(e) { return !!(etat[e.id] && etat[e.id].ok); }
      var S = {
        nb: function (f) { return EX.filter(function (e) { return (!f || f(e)) && ok(e); }).length; },
        tot: function (f) { return EX.filter(function (e) { return !f || f(e); }).length; },
        fini: function (f) { return S.nb(f) === S.tot(f) && S.tot(f) > 0; },
        sa: EX.filter(function (e) { return ok(e) && etat[e.id].sa; }).length,
        alea: EX.reduce(function (t, e) { return t + (e.alea && etat[e.id] ? etat[e.id].r || 0 : 0); }, 0)
      };
      return S;
    }
    var zb = $('[data-r="badges"]');
    zb.innerHTML = BADGES.map(function (b, i) { return '<button type="button" class="bdg" data-b="' + i + '" aria-pressed="false"><span class="ic" aria-hidden="true">' + b.ic + "</span>" + b.nom + "</button>"; }).join("");
    zb.addEventListener("click", function (ev) {
      var c = ev.target.closest(".bdg"); if (!c) return;
      var b = BADGES[+c.getAttribute("data-b")], on = c.classList.contains("on");
      $$(".bdg", zb).forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
      $('[data-r="bdesc"]').innerHTML = (on ? "✔ " : "🔒 ") + "<b>" + b.nom + "</b> : " + nb(b.desc);
    });
    var toastT = null;
    function toast(h) { var t = $('[data-r="toast"]'); t.innerHTML = h; t.classList.add("go"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("go"); }, 3800); }
    function maj(silence) {
      var S = stats(), tot = EX.length, n = S.nb();
      EX.forEach(function (e) {
        var s = etat[e.id], art = document.getElementById("ex-" + e.id), ok = !!(s && s.ok);
        art.classList.toggle("reussi", ok);
        art.querySelector(".ex-etat").textContent = ok ? (s.sa ? "✔ sans aide" : "✔ réussi") + (e.alea && s.r > 1 ? " ×" + s.r : "") : "";
      });
      $('[data-r="total"]').textContent = n + " / " + tot + " réussi" + (n > 1 ? "s" : "");
      $('[data-r="niv"]').innerHTML = nivs.map(function (k) { return "<i>" + ETOILES[k] + "</i> " + S.nb(function (e) { return e.niv === k; }) + "/" + S.tot(function (e) { return e.niv === k; }); }).join(" · ") + " · sans aide&nbsp;: " + S.sa;
      $('[data-r="jauge"]').style.width = (100 * n / tot) + "%";
      var eus = etat._b || [], nouveaux = [];
      BADGES.forEach(function (b, i) {
        var g = !!b.test(S), c = zb.children[i];
        c.classList.toggle("on", g);
        c.setAttribute("aria-label", b.nom + (g ? " (gagné)" : " (à gagner)"));
        if (g && eus.indexOf(b.id) < 0) { eus.push(b.id); nouveaux.push(b); }
      });
      etat._b = eus;
      if (nouveaux.length && !silence) toast("🏅 Nouveau badge : <b>" + nouveaux.map(function (b) { return b.ic + " " + b.nom; }).join(", ") + "</b>");
      ecrire();
      if (F) filtrerCompte();
    }
    function filtrerCompte() { if (F.afaire) filtrer(); else { var n = 0, nOk = 0; EX.forEach(function (e) { if (garder(e)) { n++; if (etat[e.id] && etat[e.id].ok) nOk++; } }); var tout = !F.niv.length && !F.type.length && !F.theme.length; $('[data-r="compte"]').innerHTML = (tout ? "Tous les exercices" : n + " exercice" + (n > 1 ? "s" : "")) + (n ? " · " + nOk + " réussi" + (nOk > 1 ? "s" : "") : ""); } }

    /* ---------- remise à zéro ---------- */
    var rst = $('[data-act="reset"]'), rstT = null;
    rst.addEventListener("click", function () {
      if (rst.getAttribute("data-sur") !== "1") {
        rst.setAttribute("data-sur", "1"); rst.textContent = "Sûr(e) ? Clique encore";
        rstT = setTimeout(function () { rst.removeAttribute("data-sur"); rst.textContent = "Effacer ma progression"; }, 4000);
        return;
      }
      clearTimeout(rstT); etat = { _f: F }; ecrire();
      rst.removeAttribute("data-sur"); rst.textContent = "Effacer ma progression";
      EX.forEach(function (e) { var art = document.getElementById("ex-" + e.id); art.querySelector(".retour").innerHTML = ""; monter(art, e); });
      maj(true); filtrer();
    });

    /* ---------- départ ---------- */
    etat = lire();
    if (etat._f && typeof etat._f === "object") { ["niv", "type", "theme"].forEach(function (g) { if (Array.isArray(etat._f[g])) F[g] = etat._f[g].map(String); }); F.afaire = !!etat._f.afaire; }
    EX.forEach(function (e) { var s = etat[e.id]; if (s && s.n >= 1 && !e.alea) debloquer(document.getElementById("ex-" + e.id)); });
    maj(true); filtrer();
  }

  window.ENTR = { U: U, lancer: lancer, types: TYPES };
})();
