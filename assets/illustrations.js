/* =========================================================
   VIGNETTES DES CHAPITRES — une petite illustration par chapitre, pour reconnaître
   le chapitre d'un coup d'œil avant de lire le titre.

   Pour en ajouter une : ajoute une entrée  "<id du chapitre>": svg(` … `)  ci-dessous.
   Un chapitre sans illustration garde simplement sa pastille numérotée.

   Style commun : traits épais (encre), 3 couleurs max (couleur du niveau, jaune soleil, blanc),
   fond = couleur claire du niveau. Les couleurs viennent des classes CSS .f-* / .s-* (voir index.html),
   donc l'illustration prend automatiquement la couleur du niveau (vert 6e, orange 5e, violet 4e).
   ========================================================= */
(function () {
  const svg = (corps) => '<svg viewBox="0 0 72 72" aria-hidden="true" focusable="false">' + corps + '</svg>';

  // ----- 6e ch.1 : numération — deux tuiles de chiffres autour d'une virgule
  const numeration = svg(
    '<rect class="f-b s-i" x="6" y="21" width="23" height="30" rx="6" stroke-width="3"/>' +
    '<text class="tx f-i" x="17.5" y="36" text-anchor="middle" dominant-baseline="central" font-size="22">3</text>' +
    '<circle class="f-i" cx="36" cy="46" r="3"/>' +
    '<path class="s-i" d="M36 48.5q0 4.5-3 6.5" fill="none" stroke-width="2.6"/>' +
    '<rect class="f-c s-i" x="43" y="21" width="23" height="30" rx="6" stroke-width="3"/>' +
    '<text class="tx f-b" x="54.5" y="36" text-anchor="middle" dominant-baseline="central" font-size="22">5</text>'
  );

  // ----- 6e ch.2 : points, droites, distances — une droite, A et B dessus, C et sa distance à la droite
  const droites = svg(
    '<line class="s-i" x1="5" y1="48" x2="67" y2="48" stroke-width="3"/>' +
    '<line class="s-i" x1="36" y1="22" x2="36" y2="48" stroke-width="2.5" stroke-dasharray="3 4.5"/>' +
    '<path class="s-i" d="M36 42h6v6" fill="none" stroke-width="2"/>' +
    '<circle class="f-c s-i" cx="17" cy="48" r="5" stroke-width="2.5"/>' +
    '<circle class="f-c s-i" cx="55" cy="48" r="5" stroke-width="2.5"/>' +
    '<circle class="f-s s-i" cx="36" cy="17" r="5.5" stroke-width="2.5"/>' +
    '<text class="tx f-i" x="17" y="66" text-anchor="middle" font-size="12">A</text>' +
    '<text class="tx f-i" x="55" y="66" text-anchor="middle" font-size="12">B</text>' +
    '<text class="tx f-i" x="47" y="20" text-anchor="middle" font-size="12">C</text>'
  );

  // ----- 6e ch.3 : fractions — un disque partagé en 3 parts égales, 2 colorées
  const fractions = svg(
    '<path class="f-c s-i" d="M36 36V11.5A24.5 24.5 0 0 1 57.2 48.2Z" stroke-width="3"/>' +
    '<path class="f-s s-i" d="M36 36L57.2 48.2A24.5 24.5 0 0 1 14.8 48.2Z" stroke-width="3"/>' +
    '<path class="f-b s-i" d="M36 36L14.8 48.2A24.5 24.5 0 0 1 36 11.5Z" stroke-width="3"/>'
  );

  // ----- 6e ch.4 : décimaux — la « fleur des décimaux » (10 pétales, 3 colorés)
  let petales = '';
  for (let i = 0; i < 10; i++) {
    petales += '<ellipse class="' + (i < 3 ? 'f-c' : 'f-b') + ' s-i" cx="36" cy="18.5" rx="5.3" ry="11" ' +
      'transform="rotate(' + (i * 36) + ' 36 36)" stroke-width="2.2"/>';
  }
  const decimaux = svg(petales + '<circle class="f-s s-i" cx="36" cy="36" r="7" stroke-width="2.5"/>');

  // ----- 6e ch.5 : cercle et disque — un disque, son centre et un rayon
  const cercle = svg(
    '<circle class="f-b s-c" cx="36" cy="37" r="26" stroke-width="4"/>' +
    '<circle class="f-s" cx="36" cy="37" r="20"/>' +
    '<line class="s-i" x1="36" y1="37" x2="56" y2="24" stroke-width="3"/>' +
    '<circle class="f-i" cx="36" cy="37" r="3.3"/>' +
    '<circle class="f-c s-i" cx="56" cy="24" r="3.6" stroke-width="2"/>' +
    '<text class="tx f-i" x="43" y="48" text-anchor="middle" font-size="14">r</text>'
  );

  // ----- 6e ch.6 : quotients — le signe ÷ (deux points de part et d'autre d'une barre) dans un disque
  const quotients = svg(
    '<circle class="f-c s-i" cx="36" cy="36" r="27" stroke-width="3.2"/>' +
    '<line class="s-i" x1="19" y1="36" x2="53" y2="36" stroke-width="9"/>' +
    '<line stroke="#fff" x1="19" y1="36" x2="53" y2="36" stroke-width="4.6"/>' +
    '<circle class="f-s s-i" cx="36" cy="20.5" r="5.6" stroke-width="2.6"/>' +
    '<circle class="f-s s-i" cx="36" cy="51.5" r="5.6" stroke-width="2.6"/>'
  );

  // ----- 6e ch.7 : proportionnalité — un tableau à deux lignes et la flèche « × » qui passe de l'une à l'autre
  const proportionnalite = svg(
    '<rect class="f-c s-i" x="5" y="12" width="48" height="20" rx="4" stroke-width="3"/>' +
    '<rect class="f-b s-i" x="5" y="40" width="48" height="20" rx="4" stroke-width="3"/>' +
    '<g class="s-i" stroke-width="2.4"><line x1="21" y1="12" x2="21" y2="32"/><line x1="37" y1="12" x2="37" y2="32"/><line x1="21" y1="40" x2="21" y2="60"/><line x1="37" y1="40" x2="37" y2="60"/></g>' +
    '<path class="s-i" d="M56 22Q68 36 56 50M53 44.5L56 50.5L62 48" fill="none" stroke-width="3"/>' +
    '<circle class="f-s s-i" cx="63" cy="36" r="7.5" stroke-width="2.4"/>' +
    '<text class="tx f-i" x="63" y="36.5" text-anchor="middle" dominant-baseline="central" font-size="12">×</text>'
  );

  // ----- 6e « Défis calcul » : les quatre opérations
  const op = (x, y, fond, couleurTexte, signe) =>
    '<rect class="' + fond + ' s-i" x="' + x + '" y="' + y + '" width="26" height="26" rx="7" stroke-width="2.6"/>' +
    '<text class="tx ' + couleurTexte + '" x="' + (x + 13) + '" y="' + (y + 13.5) + '" text-anchor="middle" dominant-baseline="central" font-size="22">' + signe + '</text>';
  const defis = svg(
    op(6, 6, 'f-c', 'f-b', '+') + op(40, 6, 'f-s', 'f-i', '−') +
    op(6, 40, 'f-s', 'f-i', '×') + op(40, 40, 'f-c', 'f-b', '÷')
  );

  // ----- 5e « Automatismes » : un chronomètre
  const auto = svg(
    '<rect class="f-c s-i" x="30.5" y="7" width="11" height="7" rx="2.5" stroke-width="2.4"/>' +
    '<line class="s-i" x1="36" y1="14" x2="36" y2="19" stroke-width="3"/>' +
    '<line class="s-c" x1="55" y1="21" x2="60" y2="16" stroke-width="5"/>' +
    '<circle class="f-b" cx="36" cy="42" r="22"/>' +
    '<path class="f-s" d="M36 42V20A22 22 0 0 1 58 42Z"/>' +
    '<circle class="s-i" cx="36" cy="42" r="22" fill="none" stroke-width="3.2"/>' +
    '<line class="s-i" x1="36" y1="42" x2="47.5" y2="30.5" stroke-width="3.2"/>' +
    '<circle class="f-i" cx="36" cy="42" r="3.4"/>'
  );

  // ----- 4e ch.1 : pourcentages — le signe %
  const pourcentages = svg(
    '<line class="s-c" x1="51" y1="9" x2="21" y2="63" stroke-width="6.5"/>' +
    '<circle class="f-s s-i" cx="21" cy="21" r="10" stroke-width="3.2"/>' +
    '<circle class="f-b s-i" cx="51" cy="51" r="10" stroke-width="3.2"/>'
  );

  // ----- 4e ch.2 : grandeurs quotients — un compteur de vitesse (km/h)
  let graduations = '';
  for (let a = 20; a <= 160; a += 28) {
    const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    graduations += '<line class="s-i" x1="' + (36 + 17.5 * c).toFixed(1) + '" y1="' + (45 - 17.5 * s).toFixed(1) +
      '" x2="' + (36 + 22 * c).toFixed(1) + '" y2="' + (45 - 22 * s).toFixed(1) + '" stroke-width="2.6"/>';
  }
  const grandeurs = svg(
    '<path class="f-b s-i" d="M8 45A28 28 0 0 1 64 45Z" stroke-width="3.2"/>' +
    graduations +
    '<line class="s-c" x1="36" y1="45" x2="51" y2="26" stroke-width="4.2"/>' +
    '<circle class="f-i" cx="36" cy="45" r="4.5"/>' +
    '<text class="tx f-i" x="36" y="63" text-anchor="middle" font-size="11">km/h</text>'
  );

  // ----- 4e ch.3 : divisibilité et nombres premiers — un bout de crible, les premiers colorés
  const premiers = [2, 3, 5, 7];
  let crible = '';
  for (let i = 0; i < 9; i++) {
    const n = i + 2, x = 6 + (i % 3) * 20, y = 8 + Math.floor(i / 3) * 20, p = premiers.includes(n);
    crible += '<g' + (p ? '' : ' opacity=".42"') + '>' +
      '<rect class="' + (p ? 'f-c' : 'f-b') + ' s-i" x="' + x + '" y="' + y + '" width="18" height="18" rx="5" stroke-width="2.2"/>' +
      '<text class="tx ' + (p ? 'f-b' : 'f-i') + '" x="' + (x + 9) + '" y="' + (y + 9.5) + '" text-anchor="middle" dominant-baseline="central" font-size="' + (n > 9 ? 9.5 : 12) + '">' + n + '</text></g>';
  }
  const divisibilite = svg(crible);

  // ----- 4e ch.4 : Pythagore — un triangle rectangle et ses trois carrés
  const pythagore = svg(
    '<g transform="translate(-7.5 -4.5) scale(1.15)">' +
    '<path class="f-b s-i" d="M28 43H48V63H28Z" stroke-width="2.6"/>' +
    '<path class="f-b s-i" d="M28 28V43H13V28Z" stroke-width="2.6"/>' +
    '<path class="f-c s-i" d="M48 43L28 28L43 8L63 23Z" stroke-width="2.6"/>' +
    '<path class="f-s s-i" d="M28 43H48L28 28Z" stroke-width="2.6"/>' +
    '</g>'
  );

  // ===== Séances : un dessin par séance (clé = id du chapitre + "-s" + numéro de séance) =====
  const lab = (x, y, t, taille) => '<text class="tx f-i" x="' + x + '" y="' + y + '" text-anchor="middle" dominant-baseline="central" font-size="' + (taille || 13) + '">' + t + '</text>';
  // triangle rectangle « 3-4-5 » avec un côté surligné (pour calculer l'hypoténuse ou un côté de l'angle droit)
  const tri = (surligne, couleur, etiqs) =>
    '<line class="' + couleur + '" x1="' + surligne[0] + '" y1="' + surligne[1] + '" x2="' + surligne[2] + '" y2="' + surligne[3] + '" stroke-width="9"/>' +
    '<path class="f-b s-i" d="M12 54V18L60 54Z" stroke-width="3"/>' +
    '<path class="s-i" d="M12 47H19V54" fill="none" stroke-width="2.2"/>' + etiqs;
  const SEANCES = {
    // 6e ch.9 : Nombres décimaux, comparaison et arrondi
    "6e-ch9-s1": svg( // qui a sauté le plus loin ? le bac à sable et deux drapeaux plantés à des distances différentes
      '<rect class="f-s s-i" x="4" y="46" width="64" height="14" rx="3" stroke-width="2.8"/>' +
      '<line class="s-i" x1="26" y1="48" x2="26" y2="22" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="f-b s-i" d="M26 22L14 27L26 32Z" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<line class="s-i" x1="48" y1="48" x2="48" y2="12" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="f-c s-i" d="M48 12L60 17L48 22Z" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<circle class="f-i" cx="26" cy="49" r="2.4"/><circle class="f-i" cx="48" cy="49" r="2.4"/>'),
    "6e-ch9-s5": svg( // Bip ne s'arrête plus ! un robot imprime un ruban de chiffres
      '<path class="f-b s-i" d="M30 42H66V58H30Z" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path class="s-s" d="M38 50H42M48 50H52M58 50H62" stroke-width="3" stroke-linecap="round"/>' +
      '<line class="s-i" x1="22" y1="16" x2="22" y2="8" stroke-width="2.6"/><circle class="f-s s-i" cx="22" cy="7" r="3.4" stroke-width="2"/>' +
      '<rect class="f-c s-i" x="8" y="16" width="28" height="20" rx="6" stroke-width="2.6"/>' +
      '<circle class="f-i" cx="17" cy="25" r="2.4"/><circle class="f-i" cx="27" cy="25" r="2.4"/>' +
      '<rect class="f-s s-i" x="10" y="38" width="24" height="22" rx="5" stroke-width="2.6"/>'),
    "6e-ch9-s4": svg( // Gribouille et les nénuphars : une grenouille saute d'une feuille vers le nénuphar le plus proche
      '<ellipse class="f-b s-i" cx="14" cy="54" rx="11" ry="4" stroke-width="2.2"/>' +
      '<ellipse class="f-b s-i" cx="58" cy="54" rx="11" ry="4" stroke-width="2.2"/>' +
      '<ellipse class="f-s s-i" cx="40" cy="55" rx="7" ry="2.6" stroke-width="1.8"/>' +
      '<path class="s-s" d="M40 50Q48 26 56 46" fill="none" stroke-width="2.4" stroke-dasharray="3 3" stroke-linecap="round"/>' +
      '<ellipse class="f-c s-i" cx="40" cy="42" rx="8" ry="7" stroke-width="2.2"/>' +
      '<circle class="f-c s-i" cx="36" cy="34" r="3.4" stroke-width="1.8"/><circle class="f-c s-i" cx="44" cy="34" r="3.4" stroke-width="1.8"/>' +
      '<circle class="f-i" cx="36" cy="34" r="1.3"/><circle class="f-i" cx="44" cy="34" r="1.3"/>'),
    "6e-ch9-s3": svg( // le trésor : deux drapeaux plantés de part et d'autre d'un coffre, sur une règle graduée
      '<line class="s-i" x1="4" y1="54" x2="68" y2="54" stroke-width="2.6"/>' +
      '<path class="s-i" d="M8 50V58M20 51V57M32 51V57M44 51V57M56 51V57M64 50V58" stroke-width="2"/>' +
      '<line class="s-i" x1="20" y1="54" x2="20" y2="14" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="f-c s-i" d="M20 14L33 19L20 24Z" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<line class="s-i" x1="56" y1="54" x2="56" y2="14" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="f-c s-i" d="M56 14L69 19L56 24Z" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<rect class="f-b s-i" x="28" y="36" width="20" height="14" rx="2" stroke-width="2.4"/>' +
      '<path class="f-s s-i" d="M28 36Q38 28 48 36Z" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<rect class="f-s s-i" x="36" y="39" width="4" height="5" rx="1" stroke-width="1.6"/>'),
    "6e-ch9-s2": svg( // panique au CDI : une étagère, des livres rangés et un nouveau livre qui se glisse au milieu
      '<rect class="f-s s-i" x="4" y="54" width="64" height="7" rx="2" stroke-width="2.6"/>' +
      '<rect class="f-b s-i" x="9" y="26" width="10" height="28" rx="2" stroke-width="2.4"/>' +
      '<rect class="f-b s-i" x="21" y="22" width="10" height="32" rx="2" stroke-width="2.4"/>' +
      '<rect class="f-b s-i" x="43" y="24" width="10" height="30" rx="2" stroke-width="2.4"/>' +
      '<rect class="f-b s-i" x="55" y="28" width="10" height="26" rx="2" stroke-width="2.4"/>' +
      '<rect class="f-c s-i" x="32" y="8" width="10" height="28" rx="2" stroke-width="2.4" transform="rotate(8 37 22)"/>' +
      '<path class="s-s" d="M37 40V50M33 46L37 50L41 46" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
    // 6e ch.8 : Vocabulaire des angles
    "6e-ch8-s1": svg( // c'est quoi, un angle ? des ciseaux ouverts : la vis est le sommet, les lames sont les côtés
      '<path class="f-c" d="M30 40L64 26A37 37 0 0 1 64 54Z"/>' +
      '<path class="f-b s-i" d="M28 37L68 23L69 26L31 43Z" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path class="f-b s-i" d="M28 43L68 57L69 54L31 37Z" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<circle class="s-i" cx="14" cy="30" r="8" fill="none" stroke-width="4"/><circle class="s-i" cx="14" cy="50" r="8" fill="none" stroke-width="4"/>' +
      '<path class="s-i" d="M21 33L30 40L21 47" fill="none" stroke-width="3.5"/>' +
      '<circle class="f-s s-i" cx="30" cy="40" r="3.6" stroke-width="2"/>'),
    "6e-ch8-s2": svg( // nommer un angle : trois lettres sous un chapeau, au-dessus de l'angle qu'elles désignent
      '<path class="s-s" d="M18 23L37 15L56 23" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      lab(24, 33, 'B', 15) + '<text class="tx f-c" x="37" y="33" text-anchor="middle" dominant-baseline="central" font-size="15">A</text>' + lab(50, 33, 'C', 15) +
      '<path class="f-c" d="M12 64L40 64A28 28 0 0 0 37.7 52.9Z"/>' +
      '<path class="s-i" d="M12 64H66M12 64L56 45" fill="none" stroke-width="3" stroke-linecap="round"/>' +
      '<circle class="f-s s-i" cx="12" cy="64" r="4" stroke-width="2.2"/>'),
    "6e-ch8-s3": svg( // aigu, droit, obtus, plat : l'équerre posée sur le sommet, le côté de l'angle obtus dépasse
      '<path class="f-c" d="M26 58L46 58A20 20 0 0 0 16 40.7Z"/>' +
      '<path class="f-b s-i" d="M26 58H56L26 18Z M31 53H44L31 35.7Z" fill-rule="evenodd" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path class="s-i" d="M26 51H33V58" fill="none" stroke-width="2"/>' +
      '<path class="s-i" d="M26 58H68M26 58L6 23.4" fill="none" stroke-width="3.2" stroke-linecap="round"/>' +
      '<circle class="f-s s-i" cx="26" cy="58" r="4.5" stroke-width="2.2"/>'),
    "6e-ch8-s4": svg( // les détectives des angles : un angle droit et un angle aigu collés, et une loupe
      '<path class="f-c" d="M22 58L52 58A30 30 0 0 0 4.8 33.4Z" opacity=".55"/>' +
      '<path class="f-b s-i" d="M22 58H30V50H22Z" stroke-width="1.8"/>' +
      '<path class="s-i" d="M22 58H58M22 58V22M22 58L2 29.4" fill="none" stroke-width="3" stroke-linecap="round"/>' +
      '<circle class="f-s s-i" cx="22" cy="58" r="3.6" stroke-width="2"/>' +
      '<circle class="f-b s-i" cx="50" cy="28" r="11" stroke-width="3.2"/>' +
      '<path class="s-i" d="M58 36L67 45" fill="none" stroke-width="5" stroke-linecap="round"/>'),
    "6e-ch8-s5": svg( // la fabrique de flocons : le flocon déplié, une étoile à 6 branches percée d'une étoile au centre
      '<path class="f-b s-i" d="M36.0 6.0L28.5 23.0L10.0 21.0L21.0 36.0L10.0 51.0L28.5 49.0L36.0 66.0L43.5 49.0L62.0 51.0L51.0 36.0L62.0 21.0L43.5 23.0Z" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path class="f-c s-i" d="M36.0 27.0L34.0 32.5L28.2 31.5L32.0 36.0L28.2 40.5L34.0 39.5L36.0 45.0L38.0 39.5L43.8 40.5L40.0 36.0L43.8 31.5L38.0 32.5Z" stroke-width="1.8" stroke-linejoin="round"/>'),
    // 6e ch.7 : Proportionnalité
    "6e-ch7-s1": svg( // proportionnel… ou pas ? une balance : « × 2 » et « × 2 » sont-ils égaux ?
      '<line class="s-i" x1="36" y1="14" x2="36" y2="62" stroke-width="3.2"/>' +
      '<path class="f-c s-i" d="M24 64H48L36 56Z" stroke-width="2.6"/>' +
      '<line class="s-i" x1="8" y1="20" x2="64" y2="20" stroke-width="3.2"/>' +
      '<circle class="f-s s-i" cx="36" cy="14" r="4" stroke-width="2.2"/>' +
      '<path class="s-i" d="M8 20L2 38M8 20L14 38M64 20L58 38M64 20L70 38" fill="none" stroke-width="1.8"/>' +
      '<rect class="f-b s-i" x="0" y="38" width="17" height="13" rx="3" stroke-width="2.4"/>' + lab(8.5, 45, '×2', 8.5) +
      '<rect class="f-b s-i" x="55" y="38" width="17" height="13" rx="3" stroke-width="2.4"/>' + lab(63.5, 45, '×2', 8.5)),
    "6e-ch7-s2": svg( // le nombre magique : une machine « × ? » entre deux nombres
      '<rect class="f-c s-i" x="18" y="14" width="36" height="44" rx="7" stroke-width="3"/>' +
      '<rect class="f-b s-i" x="23" y="25" width="26" height="22" rx="4" stroke-width="2.4"/>' + lab(36, 36.5, '×?', 12) +
      '<circle class="f-s s-i" cx="26" cy="19.5" r="2.6" stroke-width="1.6"/><circle class="f-s s-i" cx="46" cy="19.5" r="2.6" stroke-width="1.6"/>' +
      '<path class="s-i" d="M2 36H13M9 31.5L14 36L9 40.5M58 36H69M65 31.5L70 36L65 40.5" fill="none" stroke-width="2.8"/>'),
    "6e-ch7-s3": svg( // quand le coefficient ne marche pas : la même flèche « ×2 » en haut et en bas du tableau
      '<rect class="f-c s-i" x="8" y="24" width="24" height="12" stroke-width="2.4"/><rect class="f-b s-i" x="40" y="24" width="24" height="12" stroke-width="2.4"/>' +
      '<rect class="f-c s-i" x="8" y="36" width="24" height="12" stroke-width="2.4"/><rect class="f-b s-i" x="40" y="36" width="24" height="12" stroke-width="2.4"/>' +
      '<path class="s-i" d="M20 22C20 8 52 8 52 19M20 50C20 64 52 64 52 53" fill="none" stroke-width="2.4"/>' +
      '<path class="f-i" d="M47.5 17.5H56.5L52 23ZM47.5 54.5H56.5L52 49Z"/>' +
      '<rect class="f-s s-i" x="28" y="5" width="16" height="11" rx="5.5" stroke-width="1.8"/>' + lab(36, 10.8, '×2', 8) +
      '<rect class="f-s s-i" x="28" y="56" width="16" height="11" rx="5.5" stroke-width="1.8"/>' + lab(36, 61.8, '×2', 8)),
    "6e-ch7-s4": svg( // le retour à l'unité : on passe par la colonne « 1 » (÷ puis ×)
      '<rect class="f-c s-i" x="3" y="30" width="20" height="15" stroke-width="2.4"/><rect class="f-s s-i" x="26" y="30" width="20" height="15" stroke-width="2.4"/><rect class="f-c s-i" x="49" y="30" width="20" height="15" stroke-width="2.4"/>' +
      '<rect class="f-b s-i" x="3" y="45" width="20" height="15" stroke-width="2.4"/><rect class="f-s s-i" x="26" y="45" width="20" height="15" stroke-width="2.4"/><rect class="f-b s-i" x="49" y="45" width="20" height="15" stroke-width="2.4"/>' +
      lab(36, 38, '1', 12) +
      '<path class="s-i" d="M13 27C13 13 33 13 34 23M38 23C39 13 59 13 59 27" fill="none" stroke-width="2.4"/>' +
      '<path class="f-i" d="M30.5 21.5H37.5L34 27ZM55.5 22.5H62.5L59 28Z"/>' +
      lab(23, 10, '÷', 11) + lab(49, 10, '×', 11)),
    "6e-ch7-s5": svg( // plans et échelles : un plan vu de dessus, une règle posée dessous
      '<rect class="f-b s-i" x="6" y="6" width="60" height="40" stroke-width="3"/>' +
      '<rect class="f-c" x="7.5" y="7.5" width="30.5" height="20.5"/>' +
      '<path class="s-i" d="M38 6V46M6 28H38" fill="none" stroke-width="2.4"/>' +
      lab(51, 26, '1/200', 8.5) +
      '<rect class="f-s s-i" x="4" y="53" width="64" height="13" rx="2" stroke-width="2.2"/>' +
      '<path class="s-i" d="M10 53v6M16 53v3.5M22 53v6M28 53v3.5M34 53v6M40 53v3.5M46 53v6M52 53v3.5M58 53v6M64 53v3.5" fill="none" stroke-width="1.5"/>'),
    "6e-ch7-s6": svg( // le grand marché de Noël : un chalet au toit enneigé et une étiquette prix
      '<rect class="f-c s-i" x="14" y="30" width="44" height="34" stroke-width="3"/>' +
      '<path class="f-s s-i" d="M6 32L36 8L66 32Z" stroke-width="3"/>' +
      '<circle class="f-b s-i" cx="20" cy="33" r="2.2" stroke-width="1.2"/><circle class="f-b s-i" cx="36" cy="33" r="2.2" stroke-width="1.2"/><circle class="f-b s-i" cx="52" cy="33" r="2.2" stroke-width="1.2"/>' +
      '<rect class="f-b s-i" x="22" y="38" width="28" height="16" stroke-width="2.4"/>' +
      '<rect class="f-i" x="18" y="54" width="36" height="4"/>' +
      lab(36, 46.5, '€', 11)),
    // 6e ch.6 : Quotients
    "6e-ch6-s1": svg( // le quotient, un nombre à trouver : une tablette à partager, et ce que reçoit chacun ?
      '<rect class="f-c" x="6" y="10" width="60" height="34"/>' +
      '<g class="s-i" stroke-width="2.4"><line x1="21" y1="10" x2="21" y2="44"/><line x1="36" y1="10" x2="36" y2="44"/><line x1="51" y1="10" x2="51" y2="44"/><line x1="6" y1="27" x2="66" y2="27"/></g>' +
      '<rect class="s-i" x="6" y="10" width="60" height="34" rx="4" fill="none" stroke-width="3.2"/>' +
      '<circle class="f-s s-i" cx="52" cy="53" r="13" stroke-width="3"/>' + lab(52, 54, '?', 20)),
    "6e-ch6-s2": svg( // les égalités à trous : la machine × défait la machine ÷
      '<rect class="f-c s-i" x="4" y="14" width="25" height="25" rx="6" stroke-width="3"/>' +
      '<text class="tx f-b" x="16.5" y="27" text-anchor="middle" dominant-baseline="central" font-size="22">÷</text>' +
      '<rect class="f-s s-i" x="43" y="14" width="25" height="25" rx="6" stroke-width="3"/>' +
      lab(55.5, 27, '×', 22) +
      '<path class="s-i" d="M31 26.5H39M35.5 22.5L40 26.5L35.5 30.5" fill="none" stroke-width="2.8"/>' +
      '<path class="s-c" d="M55.5 45Q55.5 62 36 62Q16.5 62 16.5 47M12 51.5L16.5 45.5L21 51.5" fill="none" stroke-width="3.4"/>'),
    "6e-ch6-s3": svg( // un même nombre, plusieurs écritures : 1/4 = 0,25
      lab(14, 22, '1', 17) + '<line class="s-i" x1="6" y1="36" x2="22" y2="36" stroke-width="3"/>' + lab(14, 50, '4', 17) +
      lab(29, 37, '=', 17) +
      '<rect class="f-s s-i" x="36" y="23" width="32" height="27" rx="6" stroke-width="3"/>' + lab(52, 37, '0,25', 12.5)),
    "6e-ch6-s4": svg( // ça s'arrête ou ça boucle ? un 6 qui revient sans cesse
      '<path class="s-c" d="M36 11A25 25 0 1 1 13.8 24.5" fill="none" stroke-width="5"/>' +
      '<path class="f-c" d="M7.2 19.5L14.5 33L22.4 21.4Z"/>' +
      '<circle class="f-s s-i" cx="36" cy="36" r="14" stroke-width="3"/>' + lab(36, 37, '6', 20)),
    "6e-ch6-s5": svg( // carte d'identité d'un quotient
      '<rect class="f-b s-i" x="4" y="13" width="64" height="46" rx="7" stroke-width="3.2"/>' +
      '<rect class="f-c s-i" x="10" y="20" width="21" height="27" rx="4" stroke-width="2.6"/>' +
      '<text class="tx f-b" x="20.5" y="33.5" text-anchor="middle" dominant-baseline="central" font-size="20">÷</text>' +
      '<g class="s-i" stroke-width="3" stroke-linecap="round"><line x1="37" y1="24" x2="61" y2="24"/><line x1="37" y1="33" x2="56" y2="33"/></g>' +
      '<rect class="f-s s-i" x="37" y="40" width="22" height="9" rx="4.5" stroke-width="2.2"/>' +
      '<line class="s-i" x1="10" y1="53" x2="31" y2="53" stroke-width="3" stroke-linecap="round"/>'),
    "6e-ch6-s6": svg( // le bon quotient pour le bon problème : un minibus plein… il en faut un de plus (+1)
      '<rect class="f-c s-i" x="4" y="14" width="64" height="36" rx="9" stroke-width="3.2"/>' +
      '<g class="s-i" stroke-width="2.2"><rect class="f-s" x="11" y="21" width="11" height="11" rx="2.5"/><rect class="f-s" x="25" y="21" width="11" height="11" rx="2.5"/><rect class="f-s" x="39" y="21" width="11" height="11" rx="2.5"/><rect class="f-s" x="53" y="21" width="9" height="11" rx="2.5"/></g>' +
      '<circle class="f-i" cx="19" cy="52" r="7"/><circle class="f-b" cx="19" cy="52" r="2.6"/>' +
      '<circle class="f-i" cx="53" cy="52" r="7"/><circle class="f-b" cx="53" cy="52" r="2.6"/>' +
      '<circle class="f-b s-i" cx="58" cy="13" r="11" stroke-width="2.6"/>' + lab(58, 13.5, '+1', 12)),
    "6e-ch6-s7": svg( // un problème, plusieurs étapes : un escalier de trois marches et le drapeau en haut
      '<path class="f-c s-i" d="M5 64V50H22V36H39V22H58V64Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<g class="s-i" stroke-width="2.4"><line x1="22" y1="50" x2="22" y2="64"/><line x1="39" y1="36" x2="39" y2="64"/></g>' +
      lab(13.5, 57.5, '1', 11) + lab(30.5, 50.5, '2', 11) + lab(48.5, 43.5, '3', 11) +
      '<line class="s-i" x1="52" y1="22" x2="52" y2="5" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path class="f-s s-i" d="M52 5L67 9.5L52 14Z" stroke-width="2.2" stroke-linejoin="round"/>'),
    // 6e ch.5 : Cercle et disque
    "6e-ch5-s1": svg( // le vocabulaire : un cercle, son diamètre, une corde et un arc
      '<circle class="f-b s-i" cx="36" cy="38" r="27" stroke-width="3.4"/>' +
      '<path class="s-s" d="M60.6 49.2A27 27 0 0 1 36 65" fill="none" stroke-width="6.5"/>' +
      '<line class="s-i" x1="19" y1="22" x2="53" y2="22" stroke-width="3"/>' +
      '<line class="s-c" x1="9" y1="38" x2="63" y2="38" stroke-width="4.2"/>' +
      '<circle class="f-i" cx="36" cy="38" r="3"/>'),
    "6e-ch5-s2": svg( // dedans, dessus, dehors : trois points autour d'un disque
      '<circle class="f-c s-i" cx="30" cy="38" r="24" stroke-width="3.4"/>' +
      '<circle class="f-b s-i" cx="22" cy="40" r="4.5" stroke-width="2.4"/>' +
      '<circle class="f-s s-i" cx="54" cy="38" r="5" stroke-width="2.6"/>' +
      '<circle class="f-b s-i" cx="63" cy="14" r="4.5" stroke-width="2.4"/>'),
    "6e-ch5-s3": svg( // le tour d'un cercle : un peu plus de 3 diamètres mis bout à bout
      '<circle class="f-b s-i" cx="15" cy="20" r="10" stroke-width="3"/>' +
      '<line class="s-c" x1="5" y1="20" x2="25" y2="20" stroke-width="3.4"/>' +
      '<rect class="f-c s-i" x="6" y="44" width="20" height="14" stroke-width="2.8"/>' +
      '<rect class="f-b s-i" x="26" y="44" width="20" height="14" stroke-width="2.8"/>' +
      '<rect class="f-c s-i" x="46" y="44" width="20" height="14" stroke-width="2.8"/>' +
      '<rect class="f-s s-i" x="66" y="44" width="3" height="14" stroke-width="2.2"/>'),
    "6e-ch5-s4": svg( // les formules du tour : π
      '<circle class="f-s s-i" cx="36" cy="36" r="29" stroke-width="3.4"/>' +
      lab(36, 38, 'π', 36)),
    "6e-ch5-s5": svg( // le tour d'une piste : deux lignes droites et deux demi-cercles
      '<rect class="f-c s-i" x="4" y="16" width="64" height="40" rx="20" stroke-width="3.4"/>' +
      '<rect class="f-b s-i" x="16" y="28" width="40" height="16" rx="8" stroke-width="3"/>' +
      '<line class="s-s" x1="36" y1="16" x2="36" y2="28" stroke-width="4"/>'),
    // 6e ch.4 : Fractions décimales et nombres décimaux
    "6e-ch4-s1": svg( // les dixièmes : 13/10 = une barre entière + 3 dixièmes
      '<rect class="f-c" x="6" y="12" width="60" height="18"/>' +
      '<rect class="f-s" x="6" y="42" width="18" height="18"/>' +
      '<rect class="f-b" x="24" y="42" width="42" height="18"/>' +
      '<g class="s-i" stroke-width="2"><line x1="12" y1="12" x2="12" y2="30"/><line x1="18" y1="12" x2="18" y2="30"/><line x1="24" y1="12" x2="24" y2="30"/><line x1="30" y1="12" x2="30" y2="30"/><line x1="36" y1="12" x2="36" y2="30"/><line x1="42" y1="12" x2="42" y2="30"/><line x1="48" y1="12" x2="48" y2="30"/><line x1="54" y1="12" x2="54" y2="30"/><line x1="60" y1="12" x2="60" y2="30"/>' +
      '<line x1="12" y1="42" x2="12" y2="60"/><line x1="18" y1="42" x2="18" y2="60"/><line x1="24" y1="42" x2="24" y2="60"/><line x1="30" y1="42" x2="30" y2="60"/><line x1="36" y1="42" x2="36" y2="60"/><line x1="42" y1="42" x2="42" y2="60"/><line x1="48" y1="42" x2="48" y2="60"/><line x1="54" y1="42" x2="54" y2="60"/><line x1="60" y1="42" x2="60" y2="60"/></g>' +
      '<rect class="s-i" x="6" y="12" width="60" height="18" rx="3" fill="none" stroke-width="3"/>' +
      '<rect class="s-i" x="6" y="42" width="60" height="18" rx="3" fill="none" stroke-width="3"/>'),
    "6e-ch4-s2": svg( // les centièmes et la virgule : un carré en 100 parts, une part colorée, 0,01
      '<rect class="f-b" x="18" y="5" width="36" height="36"/>' +
      '<rect class="f-s" x="18" y="5" width="3.6" height="3.6"/>' +
      '<g class="s-i" stroke-width="1.2"><line x1="25.2" y1="5" x2="25.2" y2="41"/><line x1="32.4" y1="5" x2="32.4" y2="41"/><line x1="39.6" y1="5" x2="39.6" y2="41"/><line x1="46.8" y1="5" x2="46.8" y2="41"/>' +
      '<line x1="18" y1="12.2" x2="54" y2="12.2"/><line x1="18" y1="19.4" x2="54" y2="19.4"/><line x1="18" y1="26.6" x2="54" y2="26.6"/><line x1="18" y1="33.8" x2="54" y2="33.8"/></g>' +
      '<rect class="s-i" x="18" y="5" width="36" height="36" rx="2" fill="none" stroke-width="3"/>' +
      '<rect class="f-s s-i" x="18" y="5" width="7.2" height="7.2" stroke-width="2"/>' +
      lab(36, 58, '0,01', 15)),
    "6e-ch4-s3": svg( // les fleurs : un nombre décimal au cœur d'une fleur à six pétales
      (function () { let f = ''; for (let i = 0; i < 6; i++) f += '<ellipse class="' + (i % 2 ? 'f-b' : 'f-c') + ' s-i" cx="36" cy="17" rx="8" ry="12" transform="rotate(' + (i * 60) + ' 36 36)" stroke-width="2.4"/>'; return f; })() +
      '<circle class="f-s s-i" cx="36" cy="36" r="12" stroke-width="2.8"/>' + lab(36, 36.5, '2,5', 11)),
    "6e-ch4-s4": svg( // les pourcentages : une jauge remplie à 75 %
      '<rect class="f-b" x="5" y="10" width="62" height="26" rx="9"/>' +
      '<rect class="f-c" x="5" y="10" width="47" height="26" rx="9"/>' +
      '<rect class="f-c" x="40" y="10" width="12" height="26"/>' +
      '<rect class="s-i" x="5" y="10" width="62" height="26" rx="9" fill="none" stroke-width="3.2"/>' +
      '<line class="s-i" x1="52" y1="10" x2="52" y2="36" stroke-width="3.2"/>' +
      lab(36, 56, '75 %', 16)),
    "6e-ch4-s5": svg( // une droite graduée en dixièmes : on place 2,4 entre 2 et 3
      '<path class="s-i" d="M3 46H69" fill="none" stroke-width="3"/>' +
      (function () { let t = ''; for (let i = 1; i < 10; i++) t += '<line class="s-i" x1="' + (12 + i * 4.8).toFixed(1) + '" y1="42" x2="' + (12 + i * 4.8).toFixed(1) + '" y2="50" stroke-width="2"/>'; return t; })() +
      '<g class="s-i" stroke-width="3.2"><line x1="12" y1="38" x2="12" y2="54"/><line x1="60" y1="38" x2="60" y2="54"/></g>' +
      '<path class="s-c" d="M31.2 29V39M26.5 34L31.2 40L36 34" fill="none" stroke-width="3.4"/>' +
      '<circle class="f-s s-i" cx="31.2" cy="46" r="3.6" stroke-width="2"/>' +
      lab(31.2, 18, '2,4', 15) + lab(12, 64, '2', 12) + lab(60, 64, '3', 12)),
    "6e-ch4-s6": svg( // calculer avec des décimaux : des pièces (prix, monnaie)
      '<circle class="f-c s-i" cx="42" cy="30" r="22" stroke-width="3.2"/>' +
      '<circle class="f-s s-i" cx="29" cy="43" r="22" stroke-width="3.2"/>' +
      '<circle class="s-i" cx="29" cy="43" r="15.5" fill="none" stroke-width="1.8"/>' +
      lab(29, 43.5, '€', 21)),
    // 6e ch.3 : Les fractions
    "6e-ch3-s1": svg( // partager en parts égales : une tablette en 4 parts, 3 colorées
      '<rect class="f-c" x="6" y="18" width="45" height="36"/>' +
      '<rect class="f-b" x="51" y="18" width="15" height="36"/>' +
      '<g class="s-i" stroke-width="2.6"><line x1="17.2" y1="18" x2="17.2" y2="54"/><line x1="28.5" y1="18" x2="28.5" y2="54"/><line x1="39.8" y1="18" x2="39.8" y2="54"/></g>' +
      '<rect class="s-i" x="6" y="18" width="60" height="36" rx="5" fill="none" stroke-width="3.4"/>'),
    "6e-ch3-s2": svg( // une demi-droite graduée : on place 3/4 entre 0 et 1
      '<path class="s-i" d="M4 46H68M62 40L68 46L62 52" fill="none" stroke-width="3"/>' +
      '<g class="s-i" stroke-width="3"><line x1="10" y1="39" x2="10" y2="53"/><line x1="58" y1="39" x2="58" y2="53"/></g>' +
      '<g class="s-i" stroke-width="2.2"><line x1="22" y1="42" x2="22" y2="50"/><line x1="34" y1="42" x2="34" y2="50"/><line x1="46" y1="42" x2="46" y2="50"/></g>' +
      '<path class="s-c" d="M46 30V40M41 35L46 41L51 35" fill="none" stroke-width="3.4"/>' +
      '<circle class="f-s s-i" cx="46" cy="21" r="8" stroke-width="2.8"/>' +
      lab(10, 63, '0', 12) + lab(58, 63, '1', 12)),
    "6e-ch3-s3": svg( // graduer un segment : une règle, et le segment partagé en 3 parts égales
      '<rect class="f-s s-i" x="4" y="8" width="64" height="22" rx="4" stroke-width="3"/>' +
      '<g class="s-i" stroke-width="2.4"><line x1="14" y1="8" x2="14" y2="20"/><line x1="24" y1="8" x2="24" y2="16"/><line x1="34" y1="8" x2="34" y2="20"/><line x1="44" y1="8" x2="44" y2="16"/><line x1="54" y1="8" x2="54" y2="20"/></g>' +
      '<line class="s-i" x1="8" y1="52" x2="64" y2="52" stroke-width="3"/>' +
      '<circle class="f-c s-i" cx="8" cy="52" r="4.5" stroke-width="2.4"/><circle class="f-b s-i" cx="26.7" cy="52" r="4.5" stroke-width="2.4"/>' +
      '<circle class="f-b s-i" cx="45.3" cy="52" r="4.5" stroke-width="2.4"/><circle class="f-c s-i" cx="64" cy="52" r="4.5" stroke-width="2.4"/>'),
    "6e-ch3-s4": svg( // le milieu d'un segment gradué : 1/2
      '<line class="s-i" x1="8" y1="48" x2="64" y2="48" stroke-width="3"/>' +
      '<circle class="f-c s-i" cx="8" cy="48" r="5" stroke-width="2.6"/><circle class="f-c s-i" cx="64" cy="48" r="5" stroke-width="2.6"/>' +
      '<circle class="f-s s-i" cx="36" cy="48" r="7.5" stroke-width="3"/>' +
      lab(36, 10, '1', 15) + '<line class="s-i" x1="27" y1="20" x2="45" y2="20" stroke-width="3"/>' + lab(36, 31, '2', 15)),
    // 6e ch.2 : Points, droites et distances
    "6e-ch2-s1": svg( // le vocabulaire : une droite, une demi-droite, un segment
      '<path class="s-i" d="M3 14H69M9 8L3 14L9 20M63 8L69 14L63 20" fill="none" stroke-width="3"/>' +
      '<path class="s-c" d="M14 36H69M62 30L69 36L62 42" fill="none" stroke-width="3.4"/>' +
      '<circle class="f-c s-i" cx="14" cy="36" r="5" stroke-width="2.6"/>' +
      '<line class="s-i" x1="12" y1="58" x2="60" y2="58" stroke-width="3"/>' +
      '<circle class="f-s s-i" cx="12" cy="58" r="5" stroke-width="2.6"/>' +
      '<circle class="f-s s-i" cx="60" cy="58" r="5" stroke-width="2.6"/>'),
    "6e-ch2-s2": svg( // reporter une longueur : un compas
      '<path class="s-i" d="M36 14L18 58M36 14L54 58" fill="none" stroke-width="3.4"/>' +
      '<path class="s-c" d="M10 62Q36 50 62 62" fill="none" stroke-width="2.6" stroke-dasharray="3 4.5"/>' +
      '<circle class="f-s s-i" cx="36" cy="12" r="7" stroke-width="3"/>' +
      '<circle class="f-c s-i" cx="18" cy="58" r="3.8" stroke-width="2.2"/>' +
      '<circle class="f-c s-i" cx="54" cy="58" r="3.8" stroke-width="2.2"/>'),
    "6e-ch2-s3": svg( // lire une figure codée : un segment [AB], M au milieu, deux traits égaux
      '<line class="s-i" x1="10" y1="34" x2="62" y2="34" stroke-width="3"/>' +
      '<line class="s-c" x1="23" y1="26" x2="23" y2="42" stroke-width="4"/>' +
      '<line class="s-c" x1="49" y1="26" x2="49" y2="42" stroke-width="4"/>' +
      '<circle class="f-s s-i" cx="10" cy="34" r="5" stroke-width="2.6"/>' +
      '<circle class="f-b s-i" cx="36" cy="34" r="5" stroke-width="2.6"/>' +
      '<circle class="f-s s-i" cx="62" cy="34" r="5" stroke-width="2.6"/>' +
      lab(10, 54, 'A', 13) + lab(36, 54, 'M', 13) + lab(62, 54, 'B', 13)),
    // 6e ch.1 : Numération entière et décimale
    "6e-ch1-s1": svg( // lire les grands nombres : trois classes de chiffres, séparées comme dans « 12 345 678 »
      '<rect class="f-c s-i" x="2" y="22" width="21" height="28" rx="5" stroke-width="2.6"/>' +
      '<text class="tx f-b" x="12.5" y="36.5" text-anchor="middle" dominant-baseline="central" font-size="11">12</text>' +
      '<rect class="f-b s-i" x="26" y="22" width="21" height="28" rx="5" stroke-width="2.6"/>' + lab(36.5, 36.5, '345', 8.5) +
      '<rect class="f-b s-i" x="50" y="22" width="21" height="28" rx="5" stroke-width="2.6"/>' + lab(60.5, 36.5, '678', 8.5) +
      '<path class="s-s" d="M5 60H67" fill="none" stroke-width="4"/>'),
    "6e-ch1-s2": svg( // le rang des chiffres : dans 3 752, on désigne le chiffre des centaines
      '<rect class="f-b s-i" x="5" y="10" width="15" height="26" rx="4" stroke-width="2.6"/>' + lab(12.5, 23.5, '3', 14) +
      '<rect class="f-s s-i" x="21" y="10" width="15" height="26" rx="4" stroke-width="2.8"/>' + lab(28.5, 23.5, '7', 14) +
      '<rect class="f-b s-i" x="37" y="10" width="15" height="26" rx="4" stroke-width="2.6"/>' + lab(44.5, 23.5, '5', 14) +
      '<rect class="f-b s-i" x="53" y="10" width="15" height="26" rx="4" stroke-width="2.6"/>' + lab(60.5, 23.5, '2', 14) +
      '<path class="s-c" d="M28.5 66V46M20 54L28.5 45L37 54" fill="none" stroke-width="5"/>'),
    "6e-ch1-s3": svg( // zéros inutiles : dans 03,50 les deux zéros barrés ne changent pas la valeur
      '<g opacity=".45"><rect class="f-b s-i" x="3" y="22" width="12" height="28" rx="4" stroke-width="2.4"/>' + lab(9, 36.5, '0', 14) + '</g>' +
      '<rect class="f-b s-i" x="19" y="22" width="12" height="28" rx="4" stroke-width="2.6"/>' + lab(25, 36.5, '3', 14) +
      '<circle class="f-i" cx="36.5" cy="46" r="2.8"/>' +
      '<rect class="f-b s-i" x="42" y="22" width="12" height="28" rx="4" stroke-width="2.6"/>' + lab(48, 36.5, '5', 14) +
      '<g opacity=".45"><rect class="f-b s-i" x="58" y="22" width="12" height="28" rx="4" stroke-width="2.4"/>' + lab(64, 36.5, '0', 14) + '</g>' +
      '<line class="s-c" x1="4" y1="50" x2="14" y2="22" stroke-width="4"/>' +
      '<line class="s-c" x1="59" y1="50" x2="69" y2="22" stroke-width="4"/>'),
    // 4e ch.3 : Divisibilité et nombres premiers
    "4e-ch3-s1": svg( // découverte des nombres premiers : une loupe sur 17
      '<circle class="f-b s-i" cx="31" cy="31" r="22" stroke-width="4"/>' +
      '<line class="s-c" x1="47" y1="47" x2="64" y2="64" stroke-width="9"/>' +
      lab(31, 32, '17', 19)),
    "4e-ch3-s2": svg( // décomposition : un arbre de facteurs (60 = 2 × 30, 30 = 2 × 15)
      '<g class="s-i" stroke-width="2.6"><line x1="30" y1="10" x2="14" y2="30"/><line x1="30" y1="10" x2="46" y2="30"/>' +
      '<line x1="46" y1="30" x2="34" y2="52"/><line x1="46" y1="30" x2="58" y2="52"/></g>' +
      '<circle class="f-b s-i" cx="30" cy="10" r="8.5" stroke-width="2.6"/>' + lab(30, 10.5, '60', 9.5) +
      '<circle class="f-c s-i" cx="14" cy="30" r="7.5" stroke-width="2.6"/><text class="tx f-b" x="14" y="30.5" text-anchor="middle" dominant-baseline="central" font-size="10.5">2</text>' +
      '<circle class="f-b s-i" cx="46" cy="30" r="8.5" stroke-width="2.6"/>' + lab(46, 30.5, '30', 9.5) +
      '<circle class="f-c s-i" cx="34" cy="53" r="7.5" stroke-width="2.6"/><text class="tx f-b" x="34" y="53.5" text-anchor="middle" dominant-baseline="central" font-size="10.5">2</text>' +
      '<circle class="f-b s-i" cx="58" cy="53" r="8.5" stroke-width="2.6"/>' + lab(58, 53.5, '15', 9.5)),
    "4e-ch3-s3": svg( // simplifier une fraction : 6/9 devient 2/3
      lab(13, 20, '6', 17) + '<line class="s-i" x1="3" y1="36" x2="23" y2="36" stroke-width="3"/>' + lab(13, 52, '9', 17) +
      '<path class="s-c" d="M27 36H35M32 30L38 36L32 42" fill="none" stroke-width="4"/>' +
      '<text class="tx f-c" x="57" y="20" text-anchor="middle" dominant-baseline="central" font-size="17">2</text>' +
      '<line class="s-c" x1="47" y1="36" x2="67" y2="36" stroke-width="3"/>' +
      '<text class="tx f-c" x="57" y="52" text-anchor="middle" dominant-baseline="central" font-size="17">3</text>'),
    "4e-ch3-s4": svg( // problèmes de répartition : un bouquet
      '<g class="s-i" stroke-width="2.6"><line x1="21" y1="26" x2="36" y2="46"/><line x1="36" y1="22" x2="36" y2="46"/><line x1="51" y1="26" x2="36" y2="46"/></g>' +
      '<circle class="f-s s-i" cx="20" cy="19" r="8" stroke-width="2.8"/>' +
      '<circle class="f-b s-i" cx="36" cy="13" r="8" stroke-width="2.8"/>' +
      '<circle class="f-s s-i" cx="52" cy="19" r="8" stroke-width="2.8"/>' +
      '<path class="f-c s-i" d="M18 36H54L36 66Z" stroke-width="3.2"/>'),
    "4e-ch3-s5": svg( // répartition en groupe (AP) : trois élèves
      '<circle class="f-c s-i" cx="15" cy="27" r="7.5" stroke-width="2.8"/><path class="f-c s-i" d="M4 56A11 11 0 0 1 26 56Z" stroke-width="2.8"/>' +
      '<circle class="f-s s-i" cx="57" cy="27" r="7.5" stroke-width="2.8"/><path class="f-s s-i" d="M46 56A11 11 0 0 1 68 56Z" stroke-width="2.8"/>' +
      '<circle class="f-b s-i" cx="36" cy="22" r="8.5" stroke-width="3"/><path class="f-b s-i" d="M23 56A13 13 0 0 1 49 56Z" stroke-width="3"/>'),
    // 4e ch.2 : Grandeurs quotients et produits
    "4e-ch2-s1": svg( // la vitesse : une voiture lancée
      '<line class="s-c" x1="3" y1="34" x2="13" y2="34" stroke-width="4"/>' +
      '<line class="s-c" x1="3" y1="43" x2="11" y2="43" stroke-width="4"/>' +
      '<line class="s-c" x1="3" y1="52" x2="13" y2="52" stroke-width="4"/>' +
      '<path class="f-b s-i" d="M24 38L32 24H49L57 38Z" stroke-width="3"/>' +
      '<rect class="f-c s-i" x="14" y="36" width="52" height="18" rx="7" stroke-width="3.2"/>' +
      '<circle class="f-i" cx="28" cy="55" r="8"/><circle class="f-b" cx="28" cy="55" r="3"/>' +
      '<circle class="f-i" cx="53" cy="55" r="8"/><circle class="f-b" cx="53" cy="55" r="3"/>'),
    "4e-ch2-s2": svg( // le débit et la densité : un robinet qui coule
      '<rect class="f-s s-i" x="14" y="6" width="16" height="7" rx="2.5" stroke-width="2.6"/>' +
      '<rect class="f-b s-i" x="6" y="13" width="40" height="14" rx="5" stroke-width="3"/>' +
      '<rect class="f-b s-i" x="31" y="27" width="15" height="11" rx="3" stroke-width="3"/>' +
      '<path class="f-c s-i" d="M38.5 42C33 50 32 55 38.5 55C45 55 44 50 38.5 42Z" stroke-width="2.6"/>' +
      '<path class="f-c s-i" d="M38.5 58C35 63 34.5 66 38.5 66C42.5 66 42 63 38.5 58Z" stroke-width="2.4"/>'),
    "4e-ch2-s3": svg( // aire, volume et énergie : l'éclair
      '<path class="f-s s-i" d="M42 5L17 40H34L27 67L56 29H39Z" stroke-width="3.4"/>'),
    "4e-ch2-s4": svg( // bilan du chapitre : la coupe
      '<path class="s-i" d="M22 16H11V22A11 11 0 0 0 23 33M50 16H61V22A11 11 0 0 1 49 33" fill="none" stroke-width="3"/>' +
      '<path class="f-s s-i" d="M22 9H50V28A14 14 0 0 1 22 28Z" stroke-width="3.2"/>' +
      '<rect class="f-b s-i" x="32" y="43" width="8" height="10" stroke-width="2.6"/>' +
      '<rect class="f-c s-i" x="22" y="53" width="28" height="9" rx="3" stroke-width="3"/>'),
    // 4e ch.1 : Les pourcentages
    "4e-ch1-s1": svg( // la proportionnalité : un tableau, chaque ligne = ligne du haut × 3
      '<rect class="f-b s-i" x="6" y="8" width="18" height="18" rx="3" stroke-width="2.6"/>' + lab(15, 17.5, '1', 12) +
      '<rect class="f-b s-i" x="27" y="8" width="18" height="18" rx="3" stroke-width="2.6"/>' + lab(36, 17.5, '2', 12) +
      '<rect class="f-b s-i" x="48" y="8" width="18" height="18" rx="3" stroke-width="2.6"/>' + lab(57, 17.5, '4', 12) +
      '<rect class="f-c s-i" x="6" y="29" width="18" height="18" rx="3" stroke-width="2.6"/><text class="tx f-b" x="15" y="38.5" text-anchor="middle" dominant-baseline="central" font-size="12">3</text>' +
      '<rect class="f-c s-i" x="27" y="29" width="18" height="18" rx="3" stroke-width="2.6"/><text class="tx f-b" x="36" y="38.5" text-anchor="middle" dominant-baseline="central" font-size="12">6</text>' +
      '<rect class="f-c s-i" x="48" y="29" width="18" height="18" rx="3" stroke-width="2.6"/><text class="tx f-b" x="57" y="38.5" text-anchor="middle" dominant-baseline="central" font-size="10.5">12</text>' +
      '<rect class="f-s s-i" x="22" y="52" width="28" height="14" rx="7" stroke-width="2.4"/>' + lab(36, 59.5, '×3', 11)),
    "4e-ch1-s2": svg( // trouver un pourcentage : une partie du disque
      '<circle class="f-b s-i" cx="36" cy="36" r="28" stroke-width="3.2"/>' +
      '<path class="f-c s-i" d="M36 36V8A28 28 0 1 1 8 36Z" stroke-width="3.2"/>' +
      '<text class="tx f-b" x="44" y="46" text-anchor="middle" dominant-baseline="central" font-size="20">%</text>'),
    "4e-ch1-s3": svg( // calculer un pourcentage d'une quantité : une étiquette de prix −30 %
      '<path class="f-c s-i" d="M4 13H41L68 36L41 59H4Z" stroke-width="3.2"/>' +
      '<circle class="f-b s-i" cx="13" cy="36" r="3.4" stroke-width="2"/>' +
      '<text class="tx f-b" x="35" y="36.5" text-anchor="middle" dominant-baseline="central" font-size="15">−30%</text>'),
    "4e-ch1-s4": svg( // les évolutions : une hausse et une baisse
      '<path class="s-i" d="M23 62V22M11 33L23 19L35 33" fill="none" stroke-width="11"/>' +
      '<path class="s-c" d="M23 62V22M11 33L23 19L35 33" fill="none" stroke-width="5"/>' +
      '<path class="s-i" d="M49 10V50M37 39L49 53L61 39" fill="none" stroke-width="11"/>' +
      '<path class="s-s" d="M49 10V50M37 39L49 53L61 39" fill="none" stroke-width="5"/>'),
    "4e-ch1-s5": svg( // les évolutions successives : départ, −30 %, puis +30 %
      '<rect class="f-c s-i" x="8" y="10" width="16" height="50" rx="2" stroke-width="3.2"/>' +
      '<rect class="f-b s-i" x="28" y="25" width="16" height="35" rx="2" stroke-width="3.2"/>' +
      '<rect class="f-c s-i" x="48" y="14.5" width="16" height="45.5" rx="2" stroke-width="3.2"/>'),
    "4e-ch1-s6": svg( // le pourcentage réciproque : on remonte au prix de départ
      '<path class="s-i" d="M16.9 25A22 22 0 1 1 16.9 47" fill="none" stroke-width="11"/>' +
      '<path class="s-c" d="M16.9 25A22 22 0 1 1 16.9 47" fill="none" stroke-width="5"/>' +
      '<path class="f-c s-i" d="M12.4 39.3L22.9 43.5L10.9 50.5Z" stroke-width="2.4"/>' +
      lab(37, 37, '?', 24)),
    // 4e ch.4 : Pythagore
    "4e-ch4-s1": svg( // le puzzle des aires : 9 + 16 = 25
      '<rect class="f-s s-i" x="7" y="6" width="18" height="18" rx="1.5" stroke-width="2.8"/>' + lab(30.5, 15, '+', 15) +
      '<rect class="f-b s-i" x="36" y="3" width="24" height="24" rx="1.5" stroke-width="2.8"/>' + lab(15, 53, '=', 18) +
      '<rect class="f-c s-i" x="28" y="38" width="30" height="30" rx="2" stroke-width="2.8"/>'),
    "4e-ch4-s2": svg( // la racine carrée
      '<path class="s-c" d="M8 40L16 34L27 60L43 12H66" fill="none" stroke-width="6"/>' + lab(54, 36, '9', 22)),
    "4e-ch4-s3": svg( // écrire l'égalité : on nomme les sommets, l'hypoténuse est repérée
      '<path class="f-s s-i" d="M14 14V52H58Z" stroke-width="3"/>' +
      '<path class="s-i" d="M14 45H21V52" fill="none" stroke-width="2.2"/>' +
      '<line class="s-c" x1="14" y1="14" x2="58" y2="52" stroke-width="3"/>' +
      lab(8, 10, 'B', 13) + lab(7, 60, 'A', 13) + lab(64, 58, 'C', 13)),
    "4e-ch4-s4": svg(tri([12, 18, 60, 54], 's-c', lab(5, 36, '3', 13) + lab(36, 64, '4', 13) + lab(47, 28, '?', 16))), // hypoténuse
    "4e-ch4-s5": svg(tri([12, 54, 60, 54], 's-s', lab(5, 36, '3', 13) + lab(36, 64, '?', 16) + lab(47, 28, '5', 13))), // côté de l'angle droit
    "4e-ch4-s6": svg( // les ceintures : une ceinture nouée, deux pans qui retombent
      '<path class="f-b s-i" d="M33 42L25 66H39L40 44Z" stroke-width="3"/>' +
      '<path class="f-c s-i" d="M39 42L49 67H63L47 42Z" stroke-width="3"/>' +
      '<rect class="f-c s-i" x="5" y="22" width="62" height="19" rx="4" stroke-width="3.2"/>' +
      '<rect class="f-s s-i" x="28" y="17" width="16" height="29" rx="4" stroke-width="3.2"/>' +
      '<path class="s-i" d="M32 28H40M32 35H40" fill="none" stroke-width="2.2"/>'),  // la ceinture de judo du « niveau »
    // 4e ch.5 : Nombres relatifs, multiplication et division
    "4e-ch5-s1": svg( // le marcheur sur la droite graduée, qui recule
      '<line class="s-i" x1="4" y1="56" x2="68" y2="56" stroke-width="3"/>' +
      '<line class="s-i" x1="36" y1="50" x2="36" y2="62" stroke-width="3"/>' +
      '<rect class="f-c s-i" x="38" y="28" width="13" height="18" rx="5" stroke-width="2.6"/>' +
      '<circle class="f-b s-i" cx="44.5" cy="19" r="7" stroke-width="2.6"/>' +
      '<path class="s-i" d="M42 46L40 55M47 46L49 55" fill="none" stroke-width="3"/>' +
      '<path class="s-s" d="M33 66H14" fill="none" stroke-width="4"/><path class="f-s" d="M8 66L16 61V71Z"/>'),
    "4e-ch5-s2": svg( // le même pas répété trois fois vers la gauche : 3 × (−2)
      '<line class="s-i" x1="4" y1="52" x2="68" y2="52" stroke-width="3"/>' +
      '<line class="s-i" x1="62" y1="46" x2="62" y2="58" stroke-width="3"/>' +
      '<path class="s-i" d="M62 46Q53 24 44 46M44 46Q35 24 26 46M26 46Q17 24 8 46" fill="none" stroke-width="7"/>' +
      '<path class="s-c" d="M62 46Q53 24 44 46M44 46Q35 24 26 46M26 46Q17 24 8 46" fill="none" stroke-width="3.5"/>' +
      '<path class="f-s s-i" d="M44 49L39 38L49 40Z M26 49L21 38L31 40Z M8 49L3 38L13 40Z" stroke-width="1.6"/>' +
      lab(36, 64, '×3', 13)),
    "4e-ch5-s3": svg( // remonter le temps : la flèche qui revient en arrière, et le thermomètre qui monte
      '<path class="s-c" d="M32 14A21 21 0 0 0 32 56" fill="none" stroke-width="4.5"/>' +
      '<path class="f-c s-i" d="M39 56L30 50V62Z" stroke-width="1.8"/>' +
      '<rect class="f-b s-i" x="44" y="8" width="14" height="46" rx="7" stroke-width="3"/>' +
      '<rect class="f-s" x="48" y="18" width="6" height="40"/>' +
      '<circle class="f-s s-i" cx="51" cy="60" r="8" stroke-width="3"/>' +
      lab(23, 35, '+', 20)),
    "4e-ch5-s4": svg( // les négatifs vont par deux : deux jetons liés par un « + », le troisième reste seul
      '<rect class="f-c s-i" x="3" y="10" width="19" height="21" rx="5" stroke-width="2.8"/>' + '<text class="tx f-b" x="12.5" y="20.5" text-anchor="middle" dominant-baseline="central" font-size="17">−</text>' +
      '<rect class="f-c s-i" x="26.5" y="10" width="19" height="21" rx="5" stroke-width="2.8"/>' + '<text class="tx f-b" x="36" y="20.5" text-anchor="middle" dominant-baseline="central" font-size="17">−</text>' +
      '<rect class="f-c s-i" x="50" y="10" width="19" height="21" rx="5" stroke-width="2.8"/>' + '<text class="tx f-b" x="59.5" y="20.5" text-anchor="middle" dominant-baseline="central" font-size="17">−</text>' +
      '<path class="s-s" d="M12.5 34Q24.25 62 36 34" fill="none" stroke-width="4"/>' +
      '<circle class="f-s s-i" cx="24.25" cy="52" r="9" stroke-width="2.6"/>' +
      '<text class="tx f-i" x="24.25" y="52.5" text-anchor="middle" dominant-baseline="central" font-size="16">+</text>'),
    "4e-ch5-s5": svg( // une barre de fraction : un « − » en haut, un « − » en bas, et le quotient « + »
      '<rect class="f-c s-i" x="6" y="6" width="26" height="24" rx="6" stroke-width="2.8"/>' + '<text class="tx f-b" x="19" y="18" text-anchor="middle" dominant-baseline="central" font-size="20">−</text>' +
      '<line class="s-i" x1="3" y1="36" x2="35" y2="36" stroke-width="3.5"/>' +
      '<rect class="f-c s-i" x="6" y="42" width="26" height="24" rx="6" stroke-width="2.8"/>' + '<text class="tx f-b" x="19" y="54" text-anchor="middle" dominant-baseline="central" font-size="20">−</text>' +
      '<text class="tx f-i" x="45" y="36" text-anchor="middle" dominant-baseline="central" font-size="17">=</text>' +
      '<circle class="f-s s-i" cx="60" cy="36" r="10" stroke-width="2.6"/>' +
      '<text class="tx f-i" x="60" y="36.5" text-anchor="middle" dominant-baseline="central" font-size="17">+</text>'),
    "4e-ch5-s6": svg( // les priorités : des parenthèses autour d'un « × » encadré, avec l'étiquette « 1 »
      '<path class="s-i" d="M15 12Q2 36 15 60M57 12Q70 36 57 60" fill="none" stroke-width="4"/>' +
      '<rect class="f-c s-i" x="21" y="23" width="30" height="27" rx="7" stroke-width="2.8"/>' +
      '<text class="tx f-b" x="36" y="37" text-anchor="middle" dominant-baseline="central" font-size="20">×</text>' +
      '<circle class="f-s s-i" cx="51" cy="19" r="9" stroke-width="2.6"/>' +
      '<text class="tx f-i" x="51" y="19.5" text-anchor="middle" dominant-baseline="central" font-size="13">1</text>'),
    "4e-ch5-s7": svg( // remplacer la lettre : la case « x » descend et devient « (−3) »
      '<rect class="f-b s-i" x="22" y="4" width="28" height="25" rx="6" stroke-width="2.8"/>' +
      '<text class="tx f-i" x="36" y="16.5" text-anchor="middle" dominant-baseline="central" font-size="20" font-style="italic">x</text>' +
      '<path class="s-i" d="M36 31V39" fill="none" stroke-width="3"/><path class="f-s s-i" d="M29 38H43L36 46Z" stroke-width="2"/>' +
      '<rect class="f-c s-i" x="6" y="47" width="60" height="22" rx="6" stroke-width="2.8"/>' +
      '<text class="tx f-b" x="36" y="58.5" text-anchor="middle" dominant-baseline="central" font-size="16">(−3)</text>'),
    // 4e ch.6 : Égalité de Pythagore, reconnaître un triangle rectangle
    "4e-ch6-s1": svg( // la corde à nœuds tendue en 3 – 4 – 5, l'angle droit marqué
      '<path class="s-i" d="M14 60V24L62 60Z" fill="none" stroke-width="4" stroke-linejoin="round"/>' +
      '<path class="s-s" d="M14 52H22V60" fill="none" stroke-width="3"/>' +
      [[14,60,1],[14,48],[14,36],[14,24],[23.6,31.2],[33.2,38.4],[42.8,45.6],[52.4,52.8],[62,60],[50,60],[38,60],[26,60]].map(function (q) {
        return '<circle class="' + (q[2] ? 'f-c' : 'f-b') + ' s-i" cx="' + q[0] + '" cy="' + q[1] + '" r="4" stroke-width="2"/>';
      }).join('')),
    "4e-ch6-s2": svg( // la réciproque : les étiquettes « si » et « alors » qui échangent leur place
      '<rect class="f-c s-i" x="5" y="7" width="44" height="24" rx="6" stroke-width="2.8"/>' +
      '<text class="tx f-b" x="27" y="19.5" text-anchor="middle" dominant-baseline="central" font-size="15">si</text>' +
      '<rect class="f-b s-i" x="5" y="41" width="44" height="24" rx="6" stroke-width="2.8"/>' +
      '<text class="tx f-i" x="27" y="53.5" text-anchor="middle" dominant-baseline="central" font-size="15">alors</text>' +
      '<path class="s-i" d="M54 19Q68 36 54 53" fill="none" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="f-s s-i" d="M50 14L58 15L54 22Z" stroke-width="2" stroke-linejoin="round"/>' +
      '<path class="f-s s-i" d="M50 58L58 57L54 50Z" stroke-width="2" stroke-linejoin="round"/>'),
    "4e-ch6-s3": svg( // l'œil ment : un triangle qui a l'air rectangle, sous la loupe du sceptique, avec ≠
      '<path class="f-b s-i" d="M8 60V28L50 60Z" stroke-width="3.6" stroke-linejoin="round"/>' +
      '<circle class="f-c s-i" cx="46" cy="30" r="17" fill-opacity=".92" stroke-width="3.2"/>' +
      '<path class="s-i" d="M58 42L68 54" stroke-width="5" stroke-linecap="round"/>' +
      '<text class="tx f-b" x="46" y="31" text-anchor="middle" dominant-baseline="central" font-size="24">≠</text>'),
    "4e-ch6-s4": svg( // l'aiguillage : une voie qui se sépare en deux
      '<path class="s-i" d="M6 40H26C38 40 38 18 50 18H66" fill="none" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path class="s-s" d="M26 40C38 40 38 62 50 62H66" fill="none" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle class="f-c s-i" cx="34" cy="26" r="6" stroke-width="2.6"/>' +
      '<circle class="f-s s-i" cx="34" cy="54" r="6" stroke-width="2.6"/>'),
    "4e-ch6-s5": svg( // le chantier : une ferme de charpente avec l'angle droit au faîtage
      '<path class="f-b s-i" d="M6 62H70L38 30Z" stroke-width="3.6" stroke-linejoin="round"/>' +
      '<path class="s-s" d="M38 30V62" fill="none" stroke-width="3" stroke-dasharray="5 4"/>' +
      '<path class="s-i" d="M33 35L38 40L43 35" fill="none" stroke-width="2.6"/>' +
      '<circle class="f-c s-i" cx="62" cy="18" r="9" stroke-width="2.6"/>' +
      '<path class="s-i" d="M58 18l3 3l5 -6" fill="none" stroke-width="2.6" stroke-linecap="round"/>'),
    "4e-ch7-s1": svg( // la machine à nombres : un tampon écrase le jeton « n » posé sur le tapis
      '<rect class="f-c s-i" x="18" y="4" width="36" height="22" rx="6" stroke-width="3"/>' +
      '<path class="s-i" d="M36 26V40" fill="none" stroke-width="5" stroke-linecap="round"/>' +
      '<rect class="f-s s-i" x="22" y="38" width="28" height="9" rx="3" stroke-width="2.8"/>' +
      '<rect class="f-b s-i" x="16" y="49" width="40" height="13" rx="6.5" stroke-width="2.8"/>' +
      '<text class="tx f-i" x="36" y="56" text-anchor="middle" dominant-baseline="central" font-size="12" font-style="italic">n</text>' +
      '<path class="s-i" d="M6 66H66" fill="none" stroke-width="3.4" stroke-linecap="round"/>'),
    "4e-ch7-s2": svg( // réduire : deux boîtes « x » bout à bout, et le carré x² de Boxy
      '<rect class="f-s s-i" x="34" y="5" width="30" height="30" rx="2" stroke-width="3"/>' +
      '<text class="tx f-i" x="49" y="21" text-anchor="middle" dominant-baseline="central" font-size="13" font-style="italic">x²</text>' +
      '<rect class="f-c s-i" x="6" y="44" width="29" height="16" rx="4" stroke-width="2.8"/>' +
      '<rect class="f-c s-i" x="37" y="44" width="29" height="16" rx="4" stroke-width="2.8"/>' +
      '<text class="tx f-i" x="20.5" y="52.5" text-anchor="middle" dominant-baseline="central" font-size="11" font-style="italic">x</text>' +
      '<text class="tx f-i" x="51.5" y="52.5" text-anchor="middle" dominant-baseline="central" font-size="11" font-style="italic">x</text>' +
      '<path class="s-i" d="M6 66H66" fill="none" stroke-width="3.4" stroke-linecap="round"/>'),
    "4e-ch7-s3": svg( // développer : une enveloppe d'où partent deux flèches vers deux maisons
      '<rect class="f-c s-i" x="22" y="6" width="28" height="19" rx="2.5" stroke-width="3"/>' +
      '<path class="s-i" d="M22 8L36 18L50 8" fill="none" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path class="s-s" d="M30 28L20 38M42 28L52 38" fill="none" stroke-width="4" stroke-linecap="round"/>' +
      '<path class="f-b s-i" d="M7 66V52L18 42L29 52V66Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-s s-i" d="M43 66V52L54 42L65 52V66Z" stroke-width="3" stroke-linejoin="round"/>'),
    "4e-ch7-s4": svg( // factoriser : deux rectangles de même hauteur, recollés en un seul
      '<rect class="f-c s-i" x="6" y="6" width="22" height="22" rx="2" stroke-width="3"/>' +
      '<rect class="f-s s-i" x="40" y="6" width="26" height="22" rx="2" stroke-width="3"/>' +
      '<path class="s-s" d="M36 30V39M31 35L36 40L41 35" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect class="f-c s-i" x="12" y="44" width="22" height="22" rx="2" stroke-width="3"/>' +
      '<rect class="f-s s-i" x="34" y="44" width="26" height="22" rx="2" stroke-width="3"/>'),
    "4e-ch9-s5": svg( // Nara : Shika le cerf, avec son écharpe
      '<path class="s-i" d="M27 24Q17 18 19 5M21 15Q13 14 10 8M45 24Q55 18 53 5M51 15Q59 14 62 8" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path class="f-c s-i" d="M20 33Q5 25 5 36Q9 45 22 42ZM52 33Q67 25 67 36Q63 45 50 42Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-c s-i" d="M36 20Q55 20 54 40Q52 62 36 63Q20 62 18 40Q17 20 36 20Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-b s-i" d="M36 45Q47 45 46 54Q43 63 36 63Q29 63 26 54Q25 45 36 45Z" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path class="f-i" d="M31 48H41Q40 54 36 54Q32 54 31 48Z"/><circle class="f-i" cx="27" cy="39" r="3"/><circle class="f-i" cx="45" cy="39" r="3"/>' +
      '<path class="s-s" d="M20 67H52" fill="none" stroke-width="5" stroke-linecap="round"/>'),
    "4e-ch9-s4": svg( // Palenque : le temple à degrés, avec x au pied des marches
      '<circle class="f-s s-i" cx="59" cy="13" r="7" stroke-width="3"/>' +
      '<path class="f-c s-i" d="M4 66V54H13V42H21V30H51V42H59V54H68V66Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-b s-i" d="M27 30V18H45V30ZM23 18L28 9H44L49 18Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-b s-i" d="M27 66V44H45V66Z" stroke-width="3" stroke-linejoin="round"/>' + lab(36, 60, 'x', 15)),
    "4e-ch9-s3": svg( // Amsterdam : deux maisons au bord du canal et un vélo
      '<path class="f-c s-i" d="M8 40V18H13V12H18V6H25V12H30V18H35V40Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-s s-i" d="M37 40V20L50.500 7L64 20V40Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-b s-i" d="M17 19H26V27H17ZM46 19H55V27H46Z" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<circle class="f-b s-i" cx="22" cy="54" r="9.5" stroke-width="3.2"/><circle class="f-b s-i" cx="50" cy="54" r="9.5" stroke-width="3.2"/>' +
      '<path class="s-s" d="M22 54L30 40H44L50 54M30 40L36 54H22M36 54L44 40M44 40L42 34M30 40L28 35" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path class="s-i" d="M4 67H68" fill="none" stroke-width="3" stroke-linecap="round"/>'),
    "4e-ch9-s2": svg( // Nairobi : le matatu sur la route, avec l'inconnue sur sa portière
      '<circle class="f-s s-i" cx="59" cy="12" r="7" stroke-width="3"/>' +
      '<path class="f-c s-i" d="M6 54V28Q6 22 12 22H48Q53 22 55 26L64 39Q67 41 67 45V54Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-b s-i" d="M12 28H22V37H12ZM27 28H37V37H27ZM42 28H49L55 37H42Z" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<circle class="f-b s-i" cx="20" cy="55" r="6.5" stroke-width="3.4"/><circle class="f-b s-i" cx="53" cy="55" r="6.5" stroke-width="3.4"/>' +
      '<path class="s-i" d="M3 65H69" fill="none" stroke-width="3" stroke-linecap="round"/>' + lab(36, 47, 'x', 13)),
    "4e-ch9-s1": svg( // l'inconnue : le ticket de caisse, avec le prix effacé dans une boîte
      '<path class="f-b s-i" d="M14 5H58V66L51 60L43.700 66L36 60L28.300 66L21 60L14 66Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="s-i" d="M21 17H32M21 34H36M44 34H51M21 48H51" fill="none" stroke-width="3.4" stroke-linecap="round"/>' +
      '<rect class="f-s s-i" x="37" y="9" width="16" height="16" rx="3" stroke-width="3"/>' + lab(45, 17.5, 'x', 12)),
    "4e-ch8-s1": svg( // l'ombre de la pyramide : le soleil, la pyramide, le bâton et le rayon commun
      '<circle class="f-s s-i" cx="59" cy="13" r="7" stroke-width="3"/>' +
      '<path class="f-c s-i" d="M27 60L46 25L65 60Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="s-s" d="M46 25L5 59" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 5"/>' +
      '<path class="s-i" d="M18 60V48" fill="none" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path class="s-i" d="M4 60H68" fill="none" stroke-width="3" stroke-linecap="round"/>'),
    "4e-ch8-s2": svg( // écrire l'égalité : Acro, le triangle danseur, la tête en bas
      '<path class="f-s s-i" d="M10 14H62L36 66Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-c s-i" d="M23 40H49L36 66Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="s-i" d="M21 39H51" fill="none" stroke-width="6" stroke-linecap="round"/>' +
      '<circle class="f-i" cx="32" cy="48" r="1.8"/><circle class="f-i" cx="40" cy="48" r="1.8"/>' +
      '<path class="f-b s-i" d="M6 13V6H20V13ZM52 13V6H66V13Z" stroke-width="2.600" stroke-linejoin="round"/>'),
    "4e-ch8-s4": svg( // le piège du petit bout : le projecteur, l'écran qui recule et le morceau en plus
      '<path class="f-s s-i" d="M12 50H62V16Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-c s-i" d="M12 50H40V31Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="s-i" d="M40 50V31M62 54V12" fill="none" stroke-width="5" stroke-linecap="round"/>' +
      '<rect class="f-b s-i" x="3" y="42" width="13" height="13" rx="3" stroke-width="3"/>' +
      '<path d="M41 62H61M41 58v8M61 58v8" fill="none" stroke="#d9620b" stroke-width="4" stroke-linecap="round"/>'),
    "4e-ch8-s5": svg( // les ceintures de Thalès : la tête de Miso, le chat judoka, et sa ceinture nouée
      '<path class="f-s s-i" d="M17 24L15 5L29 13ZM55 24L57 5L43 13Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse class="f-s s-i" cx="36" cy="27" rx="22" ry="18" stroke-width="3"/>' +
      '<ellipse class="f-b" cx="36" cy="34" rx="10" ry="7"/>' +
      '<circle class="f-i" cx="27" cy="25" r="3"/><circle class="f-i" cx="45" cy="25" r="3"/>' +
      '<path class="s-i" d="M31 34Q33.500 38 36 34Q38.500 38 41 34" fill="none" stroke-width="2.400" stroke-linecap="round"/>' +
      '<path class="f-i s-i" d="M5 51H67V59H5Z" stroke-width="2" stroke-linejoin="round"/>' +
      '<path class="f-i s-i" d="M33 57L25 69L32 70L38 58ZM39 57L47 69L40 70L34 58Z" stroke-width="2" stroke-linejoin="round"/>' +
      '<rect class="f-c s-i" x="30" y="49" width="12" height="12" rx="2.500" stroke-width="2.600"/>'),
    "4e-ch8-s3": svg( // calculer une longueur : le tremplin, ses deux poteaux et un skate qui monte
      '<path class="f-s s-i" d="M6 60H62V34Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="f-c s-i" d="M6 60H38V45Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="s-i" d="M38 60V45M62 60V34" fill="none" stroke-width="5" stroke-linecap="round"/>' +
      '<g transform="translate(35 37) rotate(-25)"><path class="s-i" d="M-16-7Q-13-4-10-4H10Q13-4 16-7" fill="none" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><circle class="f-b s-i" cx="-8" cy="1" r="3.200" stroke-width="2.400"/><circle class="f-b s-i" cx="8" cy="1" r="3.200" stroke-width="2.400"/></g>'),
    "4e-ch7-s5": svg( // démontrer : un chapeau de magicien d'où sort une carte « x »
      '<rect class="f-b s-i" x="24" y="5" width="24" height="32" rx="3" stroke-width="3"/>' +
      '<text class="tx f-i" x="36" y="21" text-anchor="middle" dominant-baseline="central" font-size="18" font-style="italic">x</text>' +
      '<path class="f-s s-i" d="M18 38H54L50 65H22Z" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="s-i" d="M8 38H64" fill="none" stroke-width="5" stroke-linecap="round"/>' +
      '<path class="f-c s-i" d="M59 10l1.800 4.200 4.200 1.800-4.200 1.800L59 22l-1.800-4.200L53 16l4.200-1.800Z" stroke-width="1.600"/>' +
      '<path class="f-c s-i" d="M12 14l1.600 3.600 3.600 1.600-3.600 1.600L12 24.400l-1.600-3.600L6.800 19.200l3.600-1.600Z" stroke-width="1.600"/>'),
    "4e-ch6-entrainement": svg( // l'entraînement : une fiche avec un triangle à tester et trois étoiles de niveau
      '<rect class="f-b s-i" x="10" y="5" width="52" height="62" rx="6" stroke-width="3"/>' +
      '<path class="f-c s-i" d="M20 42V16L48 42Z" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<text class="tx f-i" x="40" y="24" text-anchor="middle" dominant-baseline="central" font-size="12">?</text>' +
      [20, 36, 52].map(function (x) { return '<path class="f-s s-i" d="M' + x + ' 49l2.6 5.2 5.8 .8-4.2 4 1 5.7-5.2-2.7-5.2 2.7 1-5.7-4.2-4 5.8-.8z" stroke-width="1.4" stroke-linejoin="round"/>'; }).join(''))
  };

  // ----- 4e ch.5 : relatifs — moins par moins donne plus
  const relatifsMul = svg(
    '<rect class="f-c s-i" x="6" y="6" width="27" height="27" rx="6" stroke-width="3"/>' +
    '<text class="tx f-b" x="19.5" y="20" text-anchor="middle" dominant-baseline="central" font-size="22">−</text>' +
    '<text class="tx f-i" x="36" y="20" text-anchor="middle" dominant-baseline="central" font-size="14">×</text>' +
    '<rect class="f-c s-i" x="39" y="6" width="27" height="27" rx="6" stroke-width="3"/>' +
    '<text class="tx f-b" x="52.5" y="20" text-anchor="middle" dominant-baseline="central" font-size="22">−</text>' +
    '<rect class="f-s s-i" x="22" y="40" width="28" height="27" rx="6" stroke-width="3"/>' +
    '<text class="tx f-i" x="36" y="54" text-anchor="middle" dominant-baseline="central" font-size="24">+</text>'
  );

  // ----- 4e ch.6 : réciproque de Pythagore — un triangle, son angle droit à vérifier, et la coche
  const reciproque = svg(
    '<path class="f-b s-i" d="M10 60V16L58 60Z" stroke-width="3" stroke-linejoin="round"/>' +
    '<path class="s-c" d="M10 50H20V60" fill="none" stroke-width="3.5"/>' +
    '<circle class="f-s s-i" cx="52" cy="22" r="14" stroke-width="3"/>' +
    '<path class="s-i" d="M45 22L50.5 27.5L60 17" fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
  );

  // ----- 4e ch.7 : expressions littérales — une tuile « n » qui devient « 2n » sous une flèche
  const lettreN = svg(
    '<rect class="f-c s-i" x="5" y="20" width="26" height="32" rx="6" stroke-width="3"/>' +
    '<text class="tx f-i" x="18" y="36" text-anchor="middle" dominant-baseline="central" font-size="22" font-style="italic">n</text>' +
    '<path class="s-i" d="M34 36H42" fill="none" stroke-width="3" stroke-linecap="round"/><path class="f-s s-i" d="M40 30L48 36L40 42Z" stroke-width="2" stroke-linejoin="round"/>' +
    '<rect class="f-b s-i" x="46" y="20" width="22" height="32" rx="6" stroke-width="3"/>' +
    '<text class="tx f-b" x="57" y="36" text-anchor="middle" dominant-baseline="central" font-size="15" font-style="italic">2n</text>'
  );

  // ----- 6e ch.8 : vocabulaire des angles — un angle colorié, son petit arc et son sommet
  const angles = svg(
    '<path class="f-c" d="M12 58L54 58A42 42 0 0 0 44.2 31Z"/>' +
    '<path class="s-i" d="M12 58H66M12 58L58 19" fill="none" stroke-width="3.2" stroke-linecap="round"/>' +
    '<path class="s-s" d="M34 58A22 22 0 0 0 28.8 43.9" fill="none" stroke-width="4.5"/>' +
    '<circle class="f-s s-i" cx="12" cy="58" r="5" stroke-width="2.4"/>'
  );

  // ----- 6e ch.9 : décimaux, comparaison et arrondi — deux tuiles de nombres autour d'un signe « > »
  const comparaison = svg(
    '<rect class="f-b s-i" x="3" y="23" width="26" height="22" rx="5" stroke-width="3"/>' + lab(16, 34.5, '4,5', 10.5) +
    '<rect class="f-c s-i" x="43" y="23" width="26" height="22" rx="5" stroke-width="3"/>' + lab(56, 34.5, '4,15', 9) +
    '<path class="s-s" d="M32 27L40 34L32 41" fill="none" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path class="s-i" d="M6 56H66" fill="none" stroke-width="3" stroke-linecap="round"/>' +
    '<path class="s-i" d="M6 52V60M18 53V59M30 53V59M42 53V59M54 53V59M66 52V60" fill="none" stroke-width="2.2" stroke-linecap="round"/>'
  );

  // ----- 4e ch.8 : Thalès — un petit triangle emboîté dans un grand, deux côtés parallèles
  const thales = svg(
    '<path class="f-c s-i" d="M30 8L7 62H66Z" stroke-width="3" stroke-linejoin="round"/>' +
    '<path class="f-s s-i" d="M30 8L18.5 35H48Z" stroke-width="3" stroke-linejoin="round"/>' +
    '<path class="s-i" d="M18.5 35H48M7 62H66" fill="none" stroke-width="5" stroke-linecap="round"/>'
  );

  // ----- 4e ch.9 : équations — une balance en équilibre, la boîte x d'un côté, des pièces de l'autre
  const equations = svg(
    '<path class="f-c s-i" d="M36 46L25 65H47Z" stroke-width="3" stroke-linejoin="round"/>' +
    '<path class="s-i" d="M17 38V46H55V38M5 37H29M43 37H67" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect class="f-s s-i" x="7" y="14" width="20" height="20" rx="4" stroke-width="3"/>' + lab(17, 24.5, 'x', 15) +
    '<circle class="f-s s-i" cx="49" cy="29" r="5" stroke-width="2.600"/><circle class="f-s s-i" cx="61" cy="29" r="5" stroke-width="2.600"/><circle class="f-s s-i" cx="55" cy="19" r="5" stroke-width="2.600"/>'
  );

  window.ILLU = {
    "6e-ch1": numeration,
    "6e-ch2": droites,
    "6e-ch3": fractions,
    "6e-ch4": decimaux,
    "6e-ch5": cercle,
    "6e-ch6": quotients,
    "6e-ch7": proportionnalite,
    "6e-ch8": angles,
    "6e-ch9": comparaison,
    "6e-defis": defis,
    "5e-auto": auto,
    "4e-ch1": pourcentages,
    "4e-ch2": grandeurs,
    "4e-ch3": divisibilite,
    "4e-ch4": pythagore,
    "4e-ch5": relatifsMul,
    "4e-ch6": reciproque,
    "4e-ch7": lettreN,
    "4e-ch8": thales,
    "4e-ch9": equations
  };
  Object.assign(window.ILLU, SEANCES);
})();
