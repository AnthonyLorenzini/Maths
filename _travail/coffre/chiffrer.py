"""Chiffre un document réservé pour le site (voir assets/coffre.js).
   Usage : CODE_COFFRE="..." python3 chiffrer.py document.pdf "Titre affiché" [type MIME]
   Écrit evaluations/coffre/<id>.bin et affiche le lien à mettre dans catalogue.js.
   Ne JAMAIS écrire le code dans le dépôt, ni y déposer le document en clair (l'historique est public)."""
import os, sys, json, struct, secrets, re, pathlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
def chiffrer(octets, infos, code):
    code = re.sub(r"[\s-]+", "-", code.strip().lower())
    sel, iv = secrets.token_bytes(16), secrets.token_bytes(12)
    cle = PBKDF2HMAC(hashes.SHA256(), 32, sel, 600000).derive(code.encode())
    j = json.dumps(infos, ensure_ascii=False).encode()
    return sel + iv + AESGCM(cle).encrypt(iv, struct.pack(">I", len(j)) + j + octets, None)
if __name__ == "__main__":
    f, titre = pathlib.Path(sys.argv[1]), sys.argv[2]
    typ = sys.argv[3] if len(sys.argv) > 3 else "application/pdf"
    ident = secrets.token_hex(8)
    d = pathlib.Path(__file__).resolve().parents[2] / "evaluations/coffre"; d.mkdir(exist_ok=True)
    (d / f"{ident}.bin").write_bytes(chiffrer(f.read_bytes(), {"nom": f.name, "titre": titre, "type": typ}, os.environ["CODE_COFFRE"]))
    print(f"pages/coffre/index.html?d={ident}")
