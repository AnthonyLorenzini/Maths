/* Galerie des avatars : l'onglet « Galerie » du vestiaire.
   Une salle par classe (code à 6 chiffres donné par le professeur). Les avatars n'ont ni nom ni numéro visible (le « num » sert seulement à la base). Rien d'autre que l'apparence ne part en ligne.
   ADRESSE vide = galerie invisible sur le site. Programme en ligne : _travail/avatar/ (galerie/worker.js). */
(function () {
  "use strict";
  var ADRESSE = "";
  var CLE = "maths-galerie";           /* { salle: code, nom, moi: { CODE: { num, cle, code } } } — reste sur l'appareil */
  var S = { charge: false, liste: null, erreur: "", msg: "", retrait: false, occupe: false };
  var G, A, O;

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function adresse() { return window.AVA_GALERIE || ADRESSE; }
  function normal(c) { return String(c).replace(/\D/g, "").slice(0, 6); }
  function lire() { var g = null; try { g = JSON.parse(localStorage.getItem(CLE) || "null"); } catch (e) {} if (!g || typeof g !== "object") g = {}; if (!g.moi || typeof g.moi !== "object") g.moi = {}; return g; }
  function ecrire(g) { try { localStorage.setItem(CLE, JSON.stringify(g)); } catch (e) {} }
  function appel(chemin, corps) {
    return fetch(adresse().replace(/\/$/, "") + "/" + chemin, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(corps) })
      .catch(function () { throw new Error("reseau"); })
      .then(function (r) { return r.json().catch(function () { throw new Error("panne"); }); })
      .then(function (d) { if (d.erreur) throw new Error(d.erreur); return d; });
  }
  var MOTS = {
    salle: "Ce code ne marche pas. Vérifie-le auprès de ton professeur.",
    fermee: "La salle est fermée pour le moment : tu peux regarder, mais pas exposer.",
    pleine: "La salle est pleine. Préviens ton professeur.",
    parti: "Ton avatar n'est plus dans la salle. Tu peux l'exposer à nouveau.",
    cle: "Cet avatar a été exposé depuis un autre appareil.",
    reseau: "Pas de connexion. Réessaie dans un instant."
  };
  function mot(e) { return MOTS[e.message] || "La galerie ne répond pas. Réessaie plus tard."; }
  function redessine() { if (G && G.isConnected) dessin(); }

  function charger() {
    var g = lire(); S.charge = true; S.erreur = "";
    return appel("voir", { salle: g.salle }).then(function (d) {
      var h = lire(); if (h.salle !== g.salle) return;
      S.charge = false; S.liste = d.avatars; S.ouverte = d.ouverte; h.nom = d.nom;
      var m = h.moi[h.salle]; if (m && !d.avatars.some(function (a) { return a[0] === m.num; })) delete h.moi[h.salle];
      ecrire(h); redessine();
    }).catch(function (e) {
      S.charge = false; S.liste = S.liste || [];
      if (e.message === "salle") { var h = lire(); delete h.salle; ecrire(h); S.liste = null; }
      S.erreur = mot(e); redessine();
    });
  }

  function onglet(g, a, o) {
    var neuf = G !== g; G = g; A = a; O = o;
    if (neuf || !S.vu) { S.liste = null; S.erreur = S.msg = ""; S.retrait = false; }
    S.vu = true;
    dessin();
  }

  function dessin() {
    var g = lire();
    if (!g.salle) { entree(); return; }
    if (!S.liste && !S.charge) charger();
    bouton(g); salle(g);
  }

  function entree() {
    A.innerHTML = "";
    G.innerHTML = '<form class="gal-entree"><h3>Entre dans ta salle</h3><p>Ton professeur te donne le code. Tu y verras les avatars de ta classe.</p>' +
      '<label for="gal-code">Code de la salle (6 chiffres)</label><input id="gal-code" class="gal-code" type="text" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="••••••"><button type="submit" class="v-go achat">Entrer</button>' +
      '<p class="gal-err" role="alert">' + esc(S.erreur) + "</p></form>";
    var f = G.querySelector("form"), i = f.querySelector("input");
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var c = normal(i.value), e = f.querySelector(".gal-err"), b = f.querySelector("button");
      if (c.length !== 6) { e.textContent = "Le code a 6 chiffres."; i.focus(); return; }
      b.disabled = true; b.textContent = "J'ouvre…"; e.textContent = "";
      appel("voir", { salle: c }).then(function (d) { var g = lire(); g.salle = c; g.nom = d.nom; ecrire(g); S.liste = d.avatars; S.ouverte = d.ouverte; S.erreur = S.msg = ""; redessine(); })
        .catch(function (x) { b.disabled = false; b.textContent = "Entrer"; e.textContent = mot(x); });
    });
  }

  /* sous le grand avatar : exposer, mettre à jour, retirer */
  function bouton(g) {
    var m = g.moi[g.salle], code = window.AVA.coder(O), h = "";
    if (S.occupe) h = '<p class="v-astuce">Un instant…</p>';
    else if (S.retrait && m) h = '<p class="v-astuce">Retirer ton avatar de la photo ?</p><div class="v-dbl"><button type="button" class="v-go" data-g="oui">Oui, retirer</button><button type="button" class="v-non" data-g="non">Non</button></div>';
    else if (!S.liste) h = "";
    else if (!m) h = S.ouverte === false ? '<p class="v-astuce">' + MOTS.fermee + "</p>" : '<button type="button" class="v-go achat" data-g="exposer">Exposer mon avatar</button><p class="v-astuce">Seul son look sera visible.</p>';
    else h = '<p class="gal-moi">Ton avatar est sur la photo</p>' + (m.code !== code ? (S.ouverte === false ? "" : '<button type="button" class="v-go achat" data-g="exposer">Montrer mon nouveau look</button>') : '<p class="v-astuce">À jour ✓</p>') + '<button type="button" class="v-vendre" data-g="retirer">Retirer de la salle</button>';
    if (S.msg) h += '<p class="gal-err" role="alert">' + esc(S.msg) + "</p>";
    A.innerHTML = h;
    Array.prototype.forEach.call(A.querySelectorAll("[data-g]"), function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-g"); S.msg = "";
        if (k === "retirer" || k === "non") { S.retrait = k === "retirer"; bouton(lire()); return; }
        envoyer(k === "oui" ? "retirer" : "exposer");
      });
    });
  }
  function envoyer(quoi) {
    var g = lire(), sa = g.salle, m = g.moi[sa], code = window.AVA.coder(O), q = { salle: sa };
    if (quoi === "exposer") q.code = code;
    if (m) { q.num = m.num; q.cle = m.cle; }
    S.occupe = true; S.retrait = false; bouton(g);
    appel(quoi, q).then(function (d) {
      var h = lire(); S.occupe = false;
      if (quoi === "retirer") { S.liste = S.liste.filter(function (a) { return a[0] !== m.num; }); delete h.moi[sa]; }
      else {
        h.moi[sa] = { num: d.num, cle: d.cle || m.cle, code: code };
        S.liste = S.liste.filter(function (a) { return a[0] !== d.num; }).concat([[d.num, code]]).sort(function (a, b) { return a[0] - b[0]; });
      }
      ecrire(h); redessine();
      if (quoi === "exposer" && !m && G && G.isConnected) grand(d.num, true);
    }).catch(function (e) {
      S.occupe = false; S.msg = mot(e);
      if (e.message === "parti") { var h = lire(); delete h.moi[sa]; ecrire(h); if (S.liste && m) S.liste = S.liste.filter(function (a) { return a[0] !== m.num; }); }
      redessine();
    });
  }

  /* la salle = une photo de classe : tout le monde en rangs devant la cour du collège */
  function rangee() { return (S.liste || []).slice().sort(function (a, b) { return a[0] - b[0]; }); }
  function salle(g) {
    var l = rangee(), m = g.moi[g.salle], h = '<div class="gal-tete"><h3>Salle ' + esc(g.nom || "") + "</h3>" + (S.liste && !S.erreur ? "<span>" + l.length + " avatar" + (l.length > 1 ? "s" : "") + "</span>" : "") + '<button type="button" class="gal-autre">Changer de salle</button></div>';
    if (S.erreur) h += '<p class="gal-err" role="alert">' + esc(S.erreur) + '</p><button type="button" class="v-non gal-re">Réessayer</button>';
    else if (!S.liste) h += '<p class="v-vide">J\'ouvre la salle…</p>';
    else {
      h += '<div class="gal-photo"></div>';
    }
    G.innerHTML = h;
    G.querySelector(".gal-tete .gal-autre").addEventListener("click", function () { var x = lire(); delete x.salle; delete x.nom; ecrire(x); S.liste = null; S.erreur = S.msg = ""; S.retrait = false; dessin(); });
    var re = G.querySelector(".gal-re"); if (re) re.addEventListener("click", function () { S.liste = null; S.erreur = ""; dessin(); });
    var ph = G.querySelector(".gal-photo"); if (ph) photo(ph, l, { moi: m && m.num, choix: grand, vide: "La photo attend ses élèves. Expose ton avatar : tu seras le premier !" });
  }

  /* ---------- la photo ----------
     Repère : 540 de haut (470 sur téléphone) ; 810 de large (ordinateur) ou 360 (téléphone, centre du même décor).
     Chaque avatar est transformé une fois en image (canvas) : trente dessins vivants feraient ramer un téléphone. */
  var IMG = {};
  function hp(L) { return L > 500 ? 540 : 470; }        /* sur téléphone, on coupe un peu de ciel pour que la photo tienne à l'écran */
  function rangs(n, L) {
    var PIEDS = hp(L) - 20, u = L - 34, best = null, R, k, sp, h;
    for (R = 1; R <= 7 && R <= n; R++) {
      k = Math.ceil(n / R); sp = Math.min(66, u / k); h = Math.min(L > 500 ? 205 : 190, sp * 3.35, (L > 500 ? 395 : 372) / (1 + .36 * (R - 1)));
      if (!best || h > best.h * 1.03) best = { R: R, h: h };
    }
    if (!best) return { places: [], bancs: [] };
    R = best.R; h = best.h; sp = Math.min(h / 2.75, u / Math.ceil(n / R));
    var gap = h * .36, places = [], bancs = [], i = 0, r, t, reste = n % R, c, dec = 0, av = -1;
    for (r = 0; r < R; r++) {                              /* r = 0 : rang de devant ; les rangs du fond prennent les places en plus */
      k = Math.floor(n / R) + (r >= R - reste ? 1 : 0);
      /* en quinconce : si deux rangs qui se suivent ont la même parité, on décale d'une demi-place */
      if (r && k % 2 === av % 2) dec += dec > 0 ? -sp / 2 : dec < 0 ? sp / 2 : (r % 2 ? 1 : -1) * sp / 4;
      if (!r && R > 1 && k % 2 === (Math.floor(n / R) + (1 >= R - reste ? 1 : 0)) % 2) dec = -sp / 4;
      av = k;
      if (r) bancs.push({ r: r, x: L / 2, l: Math.min(L - 6, k * sp + sp), y: PIEDS - r * gap, h: gap });
      for (t = 0; t < k; t++, i++) { c = (t - (k - 1) / 2) * sp + dec; places.push({ i: i, r: r, x: L / 2 + c, y: PIEDS - r * gap }); }
    }
    return { places: places, bancs: bancs, h: h, sp: sp, gap: gap, R: R };
  }
  function enImage(code, haut) {
    var k = code + "@" + haut; if (IMG[k]) return IMG[k];
    return (IMG[k] = new Promise(function (ok, non) {
      var c = window.AVA.decoder(code); if (!c) { non(); return; }
      c.fond = "f-uni"; c.cadre = c.effet = c.socle = "";
      var s = window.AVA.dessiner(c, { cls: "ava", sansFond: true, vb: [-30, 0, 300, 480] })
        .replace(/^<svg /, '<svg width="' + Math.round(haut * 300 / 480) + '" height="' + haut + '" ').replace("<defs>", "<style>.av-paupiere,.av-zap,.av-gresille,.av-filante{opacity:0}</style><defs>");
      /* le dessin est du HTML souple : on le fait relire puis réécrire en XML strict, sinon l'image est refusée */
      var bac = document.createElement("div"); bac.innerHTML = s; s = new XMLSerializer().serializeToString(bac.firstElementChild);
      var u = URL.createObjectURL(new Blob([s], { type: "image/svg+xml" })), im = new Image();
      im.onload = function () { var v = document.createElement("canvas"); v.width = Math.round(haut * 300 / 480); v.height = haut; v.getContext("2d").drawImage(im, 0, 0, v.width, v.height); URL.revokeObjectURL(u); ok(v); };
      im.onerror = function () { URL.revokeObjectURL(u); delete IMG[k]; non(); };
      im.src = u;
    }));
  }
  function decor(L) { return window.AVA.image(L > 500 ? "cour.jpg" : "cour-p.jpg"); }
  function photo(n, l, o) {
    var etroit = n.clientWidth < 520, L = etroit ? 360 : 810, HP = hp(L), P = rangs(l.length, L), px = n.clientWidth / L, haut = Math.max(120, Math.round((P.h || 100) * px * Math.min(2, window.devicePixelRatio || 1)));
    function pc(v, t) { return (100 * v / t).toFixed(3) + "%"; }
    n.className = "gal-photo" + (etroit ? " etroit" : "") + "";
    n.style.backgroundImage = 'url("' + decor(L) + '")';
    var h = "", r, R = P.R || 0;
    for (r = R - 1; r >= 0; r--) {
      P.bancs.filter(function (b) { return b.r === r; }).forEach(function (b) { h += '<i class="gal-banc" style="left:' + pc(b.x - b.l / 2, L) + ";width:" + pc(b.l, L) + ";top:" + pc(b.y - 7, HP) + ";height:" + pc(b.h + 2, HP) + '"></i>'; });
      P.places.filter(function (p) { return p.r === r; }).forEach(function (p) {
        var a = l[p.i], w = P.h * 300 / 480, moi = a[0] === o.moi;
        h += '<span class="gal-el r' + Math.min(r, 4) + '" data-i="' + p.i + '" style="left:' + pc(p.x - w / 2, L) + ";width:" + pc(w, L) + ";top:" + pc(p.y - P.h * 468 / 480, HP) + ";height:" + pc(P.h, HP) + '"></span>' +
          '<button type="button" class="gal-t' + (moi ? " moi" : "") + '" data-num="' + a[0] + '" aria-label="' + (moi ? "Voir mon avatar" : "Voir l'avatar " + (p.i + 1) + " sur " + l.length) + '" style="left:' + pc(p.x - P.sp / 2, L) + ";width:" + pc(P.sp, L) + ";top:" + pc(p.y - P.h * .93, HP) + ";height:" + pc(P.h * (r ? .5 : .95), HP) + '">' + (moi ? '<b style="top:' + (r ? 64 : 33.7) + '%">Moi</b>' : "") + "</button>";
      });
    }
    n.innerHTML = h || '<p class="gal-attend">' + esc(o.vide || "") + "</p>";
    Array.prototype.forEach.call(n.querySelectorAll("[data-num]"), function (b) { b.addEventListener("click", function () { o.choix(+b.getAttribute("data-num")); }); });
    /* les élèves arrivent l'un après l'autre */
    var file = Array.prototype.slice.call(n.querySelectorAll(".gal-el"));
    (function suite() {
      var e = file.shift(); if (!e || !n.isConnected) return;
      var code = l[+e.getAttribute("data-i")][1];
      enImage(code, haut).then(function (v) { var c = v; if (c.parentNode) { c = document.createElement("canvas"); c.width = v.width; c.height = v.height; c.getContext("2d").drawImage(v, 0, 0); } e.appendChild(c); }, function () {
        var q = window.AVA.decoder(code); if (q) { q.cadre = q.effet = q.socle = ""; e.innerHTML = window.AVA.dessiner(q, { cls: "ava", sansFond: true, vb: [-30, 0, 300, 480] }); }
      }).then(function () { setTimeout(suite, 0); });
    })();
  }

  /* la photo en fichier (page du professeur) : 2430 × 1620 */
  function fichier(l, titre) {
    var K = 3, L = 810, HP = 540, P = rangs(l.length, L), v = document.createElement("canvas"), x = v.getContext("2d"), haut = Math.round(P.h * K), fd = new Image(), r;
    v.width = L * K; v.height = HP * K;
    return new Promise(function (ok, non) { fd.onload = ok; fd.onerror = non; fd.src = decor(L); }).then(function () {
      return l.reduce(function (p, a) { return p.then(function (t) { return enImage(a[1], haut).then(function (c) { t.push(c); return t; }, function () { t.push(null); return t; }); }); }, Promise.resolve([]));
    }).then(function (t) {
      x.drawImage(fd, 0, 0, v.width, v.height);
      for (r = P.R - 1; r >= 0; r--) {
        P.bancs.forEach(function (b) { if (b.r !== r) return; var X = (b.x - b.l / 2) * K, Y = (b.y - 7) * K, w = b.l * K, h = (b.h + 2) * K, q = x.createLinearGradient(0, Y, 0, Y + h); q.addColorStop(0, "#d9a566"); q.addColorStop(.16, "#e3b377"); q.addColorStop(.17, "#a8703a"); q.addColorStop(1, "#7a4c24"); x.fillStyle = q; x.fillRect(X, Y, w, h); x.fillStyle = "rgba(60,32,12,.35)"; [.44, .72].forEach(function (f) { x.fillRect(X, Y + h * f, w, K); }); });
        P.places.forEach(function (p) {
          if (p.r !== r || !t[p.i]) return; var c = t[p.i];
          x.save(); x.filter = "brightness(" + (1 - .035 * r) + ")"; x.drawImage(c, p.x * K - c.width / 2, p.y * K - c.height * 468 / 480); x.restore();
        });
      }
      return new Promise(function (ok) { v.toBlob(ok, "image/jpeg", .92); });
    }).then(function (b) { var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "Photo salle " + titre + ".jpg"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); });
  }

  /* un avatar en grand ; flèches ou glissement pour passer au suivant */
  function grand(num, bravo) {
    var l = rangee(), i = l.map(function (a) { return a[0]; }).indexOf(num), avant = document.activeElement, x0 = null; if (i < 0) return;
    var n = document.createElement("div"); n.className = "gal-vue"; n.setAttribute("role", "dialog"); n.setAttribute("aria-modal", "true"); n.setAttribute("aria-label", "Avatar en grand");
    n.innerHTML = '<div class="gal-boite"><p class="gal-n" aria-live="polite"></p><div class="gal-g"></div><div class="gal-nav"><button type="button" data-p="-1" aria-label="Avatar précédent">‹</button><button type="button" class="gal-x">Fermer</button><button type="button" data-p="1" aria-label="Avatar suivant">›</button></div></div>';
    document.body.appendChild(n);
    function montre() {
      var g = lire(), m = g.moi[g.salle], moi = m && m.num === l[i][0];
      n.querySelector(".gal-n").innerHTML = bravo ? "Tu es sur la photo !" : moi ? "Mon avatar" : "";
      n.querySelector(".gal-g").innerHTML = window.AVA.dessiner(window.AVA.decoder(l[i][1]), { cls: "ava vivant", alt: moi ? "Mon avatar" : "Avatar " + (i + 1) + " sur " + l.length }); bravo = false;
    }
    function va(p) { i = (i + p + l.length) % l.length; montre(); }
    function fin() { document.removeEventListener("keydown", k); n.remove(); if (avant && avant.isConnected) avant.focus(); }
    function k(ev) { if (ev.key === "Escape") fin(); else if (ev.key === "ArrowRight") va(1); else if (ev.key === "ArrowLeft") va(-1); }
    Array.prototype.forEach.call(n.querySelectorAll("[data-p]"), function (b) { b.hidden = l.length < 2; b.addEventListener("click", function () { va(+b.getAttribute("data-p")); }); });
    n.querySelector(".gal-x").addEventListener("click", fin);
    n.addEventListener("click", function (ev) { if (ev.target === n) fin(); });
    n.addEventListener("touchstart", function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
    n.addEventListener("touchend", function (ev) { var d = ev.changedTouches[0].clientX - x0; if (Math.abs(d) > 45 && l.length > 1) va(d < 0 ? 1 : -1); });
    document.addEventListener("keydown", k); montre(); n.querySelector(".gal-x").focus();
  }

  var TR = 0; window.addEventListener("resize", function () { clearTimeout(TR); TR = setTimeout(function () { var p = G && G.isConnected && G.querySelector(".gal-photo"); if (p && (p.clientWidth < 520) !== p.classList.contains("etroit")) dessin(); }, 200); });

  window.GALERIE = { active: function () { return !!adresse(); }, onglet: onglet, appel: appel, normal: normal, photo: photo, fichier: fichier };
})();
