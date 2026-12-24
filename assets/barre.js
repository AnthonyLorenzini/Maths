/* Barre de navigation ajoutée en bas de chaque page de ressource :
   retour au chapitre, ressource suivante, accueil. Ne rien modifier ici
   pour ajouter du contenu : tout se règle dans catalogue.js. */
(function () {
  /* Statistiques de fréquentation (GoatCounter) : stats.js est chargé ici pour que toute nouvelle page de ressource soit comptée sans rien ajouter. */
  try {
    var cs = document.currentScript;
    if (cs && cs.src) {
      var st = document.createElement("script");
      st.src = cs.src.replace(/barre\.js(\?.*)?$/, "stats.js$1");
      document.head.appendChild(st);
    }
  } catch (e) {}

  /* Site installable comme une app (écran d'accueil) : icône, nom et mode
     plein écran ajoutés à chaque page de ressource, sans rien toucher aux pages. */
  try {
    var src = document.currentScript && document.currentScript.src;
    if (src) {
      var racine = src.replace(/assets\/barre\.js(\?.*)?$/, "");
      var ajoute = function (tag, attrs) {
        var el = document.createElement(tag);
        for (var k in attrs) el.setAttribute(k, attrs[k]);
        document.head.appendChild(el);
      };
      if (!document.querySelector('link[rel="manifest"]')) {
        ajoute("link", { rel: "manifest", href: racine + "manifest.webmanifest" });
        ajoute("link", { rel: "apple-touch-icon", href: racine + "assets/apple-touch-icon.png" });
        ajoute("meta", { name: "apple-mobile-web-app-capable", content: "yes" });
        ajoute("meta", { name: "mobile-web-app-capable", content: "yes" });
        ajoute("meta", { name: "apple-mobile-web-app-title", content: "Maths" });
      }
      if ("serviceWorker" in navigator) navigator.serviceWorker.register(racine + "sw.js").catch(function () {});
    }
  } catch (e) {}

  var S = window.SITE;
  if (!S) return;
  var parts = location.pathname.split("/").filter(Boolean);
  var found = null;
  S.niveaux.forEach(function (n) {
    n.chapitres.forEach(function (c) {
      c.ressources.forEach(function (r, i) {
        if (parts.indexOf(r.id) !== -1) found = { n: n, c: c, r: r, i: i };
      });
    });
  });
  if (!found && S.escapes) {
    S.escapes.forEach(function (r) {
      if (parts.indexOf(r.id) === -1) return;
      var nv = S.niveaux.filter(function (x) { return x.id === r.niveau; })[0] || { nom: r.niveau, couleur: "violet" };
      found = { n: nv, c: { id: "escape", num: null, titre: "Escape games", ressources: [] }, r: r, i: 0 };
    });
  }
  /* séances de soutien d'un niveau (onglet « Soutien ») : même barre, le « chapitre » est la liste du soutien */
  if (!found) {
    S.niveaux.forEach(function (n) {
      (n.soutien || []).forEach(function (r, i) {
        if (parts.indexOf(r.id) !== -1) found = { n: n, c: { id: n.id + "/soutien", num: 0, titre: "Soutien", ressources: n.soutien }, r: r, i: i };
      });
    });
  }
  /* séances d'un projet de l'année (onglet « Projet ») : le « chapitre » est la liste des séances en ligne du projet */
  if (!found) {
    S.niveaux.forEach(function (n) {
      (n.projets || []).forEach(function (P) {
        var dispo = (P.seances || []).filter(function (x) { return x.id && !x.bientot; });
        dispo.forEach(function (r, i) {
          if (parts.indexOf(r.id) !== -1) found = { n: n, c: { id: n.id + "/projet", num: 0, titre: "Projet · " + P.titre, ressources: dispo }, r: r, i: i };
        });
      });
    });
  }
  /* page « Exercices » d'une classe (carte en tête des chapitres) : retour à la classe */
  if (!found) {
    S.niveaux.forEach(function (n) {
      if (n.exercices && parts.indexOf(n.exercices) !== -1)
        found = { n: n, c: { id: n.id, num: 0, titre: "Exercices", ressources: [] }, r: { id: n.exercices, titre: "Exercices · " + n.nom }, i: 0 };
    });
  }
  if (!found) return;

  var couleurs = { vert: "#0F9562", orange: "#E8700F", violet: "#6E4FE0", bleu: "#1F7AE0" };
  var accent = couleurs[found.n.couleur] || "#1B2333";
  var accueil = "../../index.html";
  var suivante = found.c.ressources[found.i + 1];

  try {
    localStorage.setItem("mathsLorenzini.derniere", JSON.stringify({
      id: found.r.id, titre: found.r.titre, chap: found.c.titre, niveau: found.n.nom, quand: Date.now()
    }));
  } catch (e) {}

  var css =
    ".ml-barre{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483000;" +
    "display:flex;gap:6px;align-items:center;font:700 13px/1.2 'Atkinson Hyperlegible','Work Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;" +
    "background:#FFFFFF;color:#1B2333;border:2px solid #1B2333;border-radius:999px;padding:5px;" +
    "box-shadow:0 6px 20px rgba(34,48,63,.22);max-width:calc(100vw - 24px);transition:transform .25s ease,visibility 0s}" +
    ".ml-barre.ml-cachee{transform:translateY(calc(100% + 24px + env(safe-area-inset-bottom,0px)));visibility:hidden;transition:transform .25s ease,visibility 0s .25s}" +
    "@media (prefers-reduced-motion:reduce){.ml-barre,.ml-barre.ml-cachee{transition:none}}" +
    ".ml-barre a{color:inherit;text-decoration:none;display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;white-space:nowrap}" +
    ".ml-barre a:hover,.ml-barre a:focus-visible{background:#EEF2FA;outline:none}" +
    ".ml-barre .ml-retour{font-weight:700}" +
    ".ml-barre .ml-court{display:none}" +
    "@media (max-width:480px){.ml-barre .ml-long{display:none}.ml-barre .ml-court{display:inline}}" +
    ".ml-barre .ml-chap{background:" + accent + ";color:#FFFFFF;min-width:0;overflow:hidden}" +
    ".ml-barre .ml-chap:hover,.ml-barre .ml-chap:focus-visible{background:" + accent + ";filter:brightness(1.12)}" +
    ".ml-barre .ml-chap span{overflow:hidden;text-overflow:ellipsis}" +
    ".ml-barre .ml-x{padding:7px 9px;color:#6B7A8A}" +
    ".ml-barre.ml-mini a:not(.ml-x){display:none}.ml-barre.ml-mini .ml-x{color:#1B2333}" +
    "@media print{.ml-barre{display:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var nomChap = (found.c.num ? "Ch. " + found.c.num + " · " : "") + found.c.titre;
  var bar = document.createElement("nav");
  bar.className = "ml-barre";
  bar.setAttribute("aria-label", "Navigation du site");
  bar.innerHTML =
    '<a class="ml-retour" href="' + accueil + "#" + found.c.id + '" title="Retour à la page précédente" aria-label="Retour à la page précédente">' +
      '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 3 4.5 8l5 5M5 8h8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>Retour</a>' +
    '<a href="' + accueil + '" title="Accueil du site" aria-label="Accueil du site">' +
      '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 7.5 8 2.5l6 5V14H10V10H6v4H2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></a>' +
    '<a class="ml-chap" href="' + accueil + "#" + found.c.id + '" title="Aller au chapitre"><span class="ml-long">' + found.n.nom + " · " + nomChap + '</span><span class="ml-court">' + (found.c.num ? "Ch. " + found.c.num : "Chapitre") + "</span></a>" +
    (suivante ? '<a href="../' + suivante.id + '/index.html" title="' + suivante.titre.replace(/"/g, "&quot;") + '">Suivant →</a>' : "") +
    '<a class="ml-x" href="#" role="button" aria-label="Réduire la barre" title="Réduire / afficher">×</a>';
  var cale = document.createElement("div");
  cale.style.height = "72px";
  cale.setAttribute("aria-hidden", "true");
  document.body.appendChild(cale);
  document.body.appendChild(bar);
  var retour = bar.querySelector(".ml-retour");
  retour.addEventListener("click", function (e) {
    var memeSite = document.referrer && document.referrer.indexOf(location.origin) === 0;
    if (history.length > 1 && memeSite) { e.preventDefault(); history.back(); }
  });
  var x = bar.querySelector(".ml-x");
  x.addEventListener("click", function (e) {
    e.preventDefault();
    var mini = bar.classList.toggle("ml-mini");
    x.textContent = mini ? "≡" : "×";
  });

  /* La barre se cache quand on descend (elle ne couvre plus l'exercice) et
     revient dès qu'on remonte un peu, tout en haut et en fin de page. */
  var page = document.scrollingElement || document.documentElement;
  var limite = function () { return Math.max(0, page.scrollHeight - window.innerHeight); };
  var position = function () { return Math.min(Math.max(window.pageYOffset, 0), limite()); };
  var avant = position(), hauteur = page.scrollHeight, cumul = 0;
  window.addEventListener("scroll", function () {
    var y = position(), d = y - avant, h = page.scrollHeight;
    avant = y;
    if (y < 40 || limite() - y < 40) { cumul = 0; bar.classList.remove("ml-cachee"); return; }
    /* une correction qui s'ouvre ou se ferme décale la page : ce n'est pas l'élève qui défile */
    if (h !== hauteur) { hauteur = h; cumul = 0; return; }
    if (d * cumul < 0) cumul = 0;
    cumul += d;
    if (cumul > 12) bar.classList.add("ml-cachee");
    else if (cumul < -24) bar.classList.remove("ml-cachee");
  }, { passive: true });
})();
