/* Page du professeur : créer les salles, voir et supprimer des avatars. Le mot de passe n'est jamais enregistré. */
(function () {
  "use strict";
  var N, MDP = "", L = null, CONF = "", OUV = {}, MSG = "";
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var MOTS = { mdp: "Mot de passe incorrect.", "code-pris": "Ce code est déjà utilisé par une autre salle.", "code-court": "Le code doit avoir 6 chiffres.", nom: "Donne un nom à la salle.", reglage: "Le mot de passe n'est pas encore réglé dans Cloudflare (12 caractères au moins).", reseau: "Pas de connexion à la galerie." };
  function va(quoi, q) {
    q = q || {}; q.mdp = MDP;
    return window.GALERIE.appel("prof/" + quoi, q).then(function (d) { L = d.salles; MSG = ""; CONF = ""; rend(); }).catch(function (e) { MSG = MOTS[e.message] || "La galerie ne répond pas (" + e.message + ")."; if (e.message === "mdp") L = null; rend(); });
  }
  function hasard() { var b = new Uint32Array(1); crypto.getRandomValues(b); return String(100000 + b[0] % 900000); }
  function sur(k, t, oui) { return CONF === k ? '<span class="gp-sur">' + t + ' <button type="button" data-a="' + k + '">' + oui + '</button> <button type="button" data-a="annuler">Annuler</button></span>' : ""; }
  function rend() {
    var h = MSG ? '<p class="gal-err" role="alert">' + esc(MSG) + "</p>" : "";
    if (!L) {
      N.innerHTML = '<form class="gal-entree"><label for="gp-m">Mot de passe</label><input id="gp-m" type="password" autocomplete="current-password" style="text-transform:none"><button type="submit" class="v-go achat">Ouvrir</button>' + h + "</form>";
      N.querySelector("form").addEventListener("submit", function (ev) { ev.preventDefault(); MDP = N.querySelector("input").value; va("lister"); }); return;
    }
    h += L.map(function (s) {
      var i = s.id;
      return '<section class="gp-salle"><div class="gp-t"><h2>' + esc(s.nom) + '</h2><span class="gp-code">' + esc(s.code.replace(/^(\d{3})/, "$1 ")) + "</span><span>" + s.avatars.length + " avatar" + (s.avatars.length > 1 ? "s" : "") + (s.ouverte ? "" : " · fermée") + "</span></div>" +
        '<div class="gp-b"><button type="button" data-a="voir:' + i + '">' + (OUV[i] ? "Masquer" : "Voir les avatars") + '</button><button type="button" data-a="ouvrir:' + i + '">' + (s.ouverte ? "Fermer aux ajouts" : "Rouvrir") + '</button><button type="button" data-a="?code:' + i + '">Nouveau code</button><button type="button" data-a="?vider:' + i + '">Vider</button><button type="button" data-a="?fermer:' + i + '">Supprimer la salle</button></div>' +
        sur("code:" + i, "L'ancien code ne marchera plus. Les avatars restent.", "Changer le code") + sur("vider:" + i, "Effacer tous les avatars de cette salle ?", "Tout effacer") + sur("fermer:" + i, "Supprimer la salle et ses avatars ?", "Supprimer") +
        (OUV[i] ? (s.avatars.length ? '<div class="gal-photo" data-ph="' + i + '"></div><div class="gp-b"><button type="button" data-f="' + i + ':0">Enregistrer la photo</button></div><div class="v-items">' + s.avatars.map(function (a, j) {
          var c = window.AVA.decoder(a[1]), k = "supprimer:" + i + ":" + a[0]; if (c) c.garderPose = true;
          return '<div class="v-item gal-carte">' + (c ? window.AVA.vign(c, "tout", "") : "") + "" + (CONF === k ? '<button type="button" class="gp-suppr sur" data-a="' + k + '">Confirmer</button>' : '<button type="button" class="gp-suppr" data-a="?' + k + '" aria-label="Supprimer l\'avatar ' + (j + 1) + '">Supprimer</button>') + "</div>";
        }).join("") + "</div>" : '<p class="v-vide">Aucun avatar pour le moment.</p>') : "") + "</section>";
    }).join("");
    if (!L.length) h += "<p>Crée une salle par classe, puis donne son code aux élèves. Choisis un nom neutre, pas « 4e5 ».</p>";
    h += '<form class="gp-neuf"><h2>Nouvelle salle</h2><label>Nom <input name="nom" maxlength="24" autocomplete="off" placeholder="Dragon"></label><label>Code <input name="code" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="6 chiffres"></label><button type="submit" class="v-go achat">Créer</button><p class="v-astuce">Laisse le code vide : il se fabrique tout seul.</p></form>';
    N.innerHTML = h;
    N.querySelector(".gp-neuf").addEventListener("submit", function (ev) { ev.preventDefault(); var f = ev.target; va("creer", { nom: f.nom.value, code: f.code.value || hasard() }); });
    function de(i) { return L.filter(function (x) { return x.id === +i; })[0]; }
    Array.prototype.forEach.call(N.querySelectorAll("[data-ph]"), function (n) {
      window.GALERIE.photo(n, de(n.getAttribute("data-ph")).avatars, { choix: function (k) { CONF = "supprimer:" + n.getAttribute("data-ph") + ":" + k; rend(); var b = N.querySelector(".gp-suppr.sur"); if (b) { b.scrollIntoView({ block: "center" }); b.focus({ preventScroll: true }); } } });
    });
    Array.prototype.forEach.call(N.querySelectorAll("[data-f]"), function (b) {
      b.addEventListener("click", function () { var q = b.getAttribute("data-f").split(":"), s = de(q[0]), t = b.textContent; b.disabled = true; b.textContent = "Je prépare…"; window.GALERIE.fichier(s.avatars, s.nom).catch(function () { MSG = "La photo n'a pas pu être fabriquée."; }).then(function () { b.disabled = false; b.textContent = t; }); });
    });
    Array.prototype.forEach.call(N.querySelectorAll("[data-a]"), function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-a"), p, s;
        if (a === "annuler") { CONF = ""; rend(); return; }
        if (a.charAt(0) === "?") { CONF = a.slice(1); rend(); return; }
        p = a.split(":"); s = L.filter(function (x) { return x.id === +p[1]; })[0];
        if (p[0] === "voir") { OUV[s.id] = !OUV[s.id]; rend(); return; }
        va(p[0], { id: s.id, ouverte: !s.ouverte, num: +p[2], code: p[0] === "code" ? hasard() : undefined });
      });
    });
  }
  window.GALERIE_PROF = function (n) { N = n; rend(); };
})();
