/* COFFRE — documents réservés au professeur, réellement chiffrés (AES-256-GCM, clé tirée du code par PBKDF2).
   Le code n'est écrit nulle part dans le site : sans lui, les fichiers evaluations/coffre/*.bin sont illisibles.
   Fichier .bin = sel (16 octets) + iv (12) + contenu chiffré ; contenu = longueur (4) + JSON {nom, titre, type} + document.
   Pour en fabriquer un : _travail/coffre/chiffrer.py */
window.COFFRE = (function () {
  var CLE = "mathsLorenzini.coffre";
  function net(c) { return String(c || "").trim().toLowerCase().replace(/[\s-]+/g, "-"); }
  function lire() { try { return sessionStorage.getItem(CLE) || ""; } catch (e) { return ""; } }
  async function ouvrirOctets(buf, code) {
    var b = new Uint8Array(buf);
    var base = await crypto.subtle.importKey("raw", new TextEncoder().encode(net(code)), "PBKDF2", false, ["deriveKey"]);
    var cle = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: b.slice(0, 16), iterations: 600000 },
      base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    var clair;
    try { clair = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(16, 28) }, cle, b.slice(28))); }
    catch (e) { throw new Error("code"); }
    var n = new DataView(clair.buffer).getUint32(0);
    var infos = JSON.parse(new TextDecoder().decode(clair.slice(4, 4 + n)));
    infos.octets = clair.slice(4 + n);
    try { sessionStorage.setItem(CLE, net(code)); } catch (e) {}
    return infos;
  }
  async function ouvrir(url, code) {
    var r = await fetch(url);
    if (!r.ok) throw new Error("reseau");
    return ouvrirOctets(await r.arrayBuffer(), code);
  }
  return { ouvrir: ouvrir, ouvrirOctets: ouvrirOctets, code: lire };
})();
