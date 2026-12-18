# Petit test 4e ch.6 S4 « Rectangle ou pas ? » — versions A/B, sujet + corrigé
import subprocess, sys

V = {
 "A": dict(
   tri="KLM", c1="KL = 6 cm", c2="KM = 7,5 cm", c3="LM = 4,5 cm",
   gc="[KM]", g="KM", g2="7,5² = 56,25", a="KL", b="LM", s="6² + 4,5² = 36 + 20,25 = 56,25",
   const="KM² = KL² + LM²", som="L",
   ctx="Un panneau solaire est posé sur un toit plat. Un pied le soutient. "
       "L'installateur affirme&nbsp;: «&nbsp;Le pied est <b>perpendiculaire</b> au toit.&nbsp;»",
   P="P", T="T", S="S", lh="PT = 80 cm", lb="TS = 1,5 m", lo="PS = 1,75 m",
   objh="pied", objo="panneau", objb="toit",
   q="L'installateur a-t-il raison ? Justifie.",
   conv="80 cm = 0,8 m", gc2="[PS]", d1="PS² = 1,75² = 3,0625",
   d2="PT² + TS² = 0,8² + 1,5² = 0,64 + 2,25 = 2,89", ne="PS² ≠ PT² + TS²",
   tri2="PTS", ccl="Le pied n'est pas perpendiculaire au toit : l'installateur a tort.",
   phr="Si un nombre se termine par 0, alors il est divisible par 5.",
   rec="Si un nombre est divisible par 5, alors il se termine par 0.",
   vf="Fausse. Contre-exemple : 15 est divisible par 5 mais se termine par 5.",
   ctp="Si un nombre n'est pas divisible par 5, alors il ne se termine pas par 0.", cm="6 400 + 22 500 = 28 900 ≠ 30 625"),
 "B": dict(
   tri="RST", c1="RS = 6 cm", c2="ST = 6,5 cm", c3="RT = 2,5 cm",
   gc="[ST]", g="ST", g2="6,5² = 42,25", a="RS", b="RT", s="6² + 2,5² = 36 + 6,25 = 42,25",
   const="ST² = RS² + RT²", som="R",
   ctx="Une rampe d'accès s'appuie sur un muret. "
       "Le maçon affirme&nbsp;: «&nbsp;Le muret est <b>perpendiculaire</b> au sol.&nbsp;»",
   P="H", T="M", S="F", lh="HM = 45 cm", lb="MF = 2,4 m", lo="HF = 2,5 m",
   objh="muret", objo="rampe", objb="sol",
   q="Le maçon a-t-il raison ? Justifie.",
   conv="45 cm = 0,45 m", gc2="[HF]", d1="HF² = 2,5² = 6,25",
   d2="HM² + MF² = 0,45² + 2,4² = 0,2025 + 5,76 = 5,9625", ne="HF² ≠ HM² + MF²",
   tri2="HMF", ccl="Le muret n'est pas perpendiculaire au sol : le maçon a tort.",
   phr="Si un nombre est divisible par 6, alors il est pair.",
   rec="Si un nombre est pair, alors il est divisible par 6.",
   vf="Fausse. Contre-exemple : 4 est pair mais n'est pas divisible par 6.",
   ctp="Si un nombre n'est pas pair, alors il n'est pas divisible par 6.", cm="2 025 + 57 600 = 59 625 ≠ 62 500"),
}

CSS = """
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:'Source Sans 3','Open Sans',sans-serif;font-size:13.2pt;color:#1a1a1a;line-height:1.3}
.page{zoom:1.275;width:210mm;height:296mm;padding:11mm 13mm 8mm;position:relative;page-break-after:always;overflow:hidden}
.page:last-child{page-break-after:auto}
h1{font-size:19pt;margin:0;font-weight:700}
.sous{font-size:10.5pt;color:#555;margin-top:1mm}
.note{float:right;border:1.5px solid #222;padding:4mm 6mm;font-size:13pt;margin-top:-1mm}
.id{clear:both;margin-top:5mm;font-size:10.5pt;color:#444}
.id span{display:inline-block;width:31%;border-bottom:1px solid #999;padding-bottom:5mm;margin-right:2%}
.ex{margin-top:5mm}
.ex h2{font-size:13.5pt;margin:0 0 1.5mm;font-weight:700}
.ex h2 small{font-weight:400;color:#666;font-size:10.5pt}
.don{background:#eef3fa;border-left:4px solid #2a5a9a;padding:2mm 4mm;margin:1.5mm 0 2.5mm}
.don b{font-size:14pt}
.r{line-height:2.25}
.t{display:inline-block;border-bottom:1.3px dotted #333;min-width:24mm;text-align:center}
.t.l{min-width:50mm}.t.xl{min-width:105mm}.t.s{min-width:11mm}
.col{float:left;width:48.5%}.col+.col{margin-left:3%}
.clr{clear:both}
.lig{border-bottom:1px solid #bbb;height:8.6mm}
.pts{color:#666;font-size:10.5pt}
.cor .t{color:#1b4fb0;font-weight:700;border-bottom-color:#9ab}
.rep{color:#1b4fb0;font-weight:700}
.bar{color:#b23a1a;font-size:10.5pt;font-weight:400}
.bareme{border:1.5px solid #b23a1a;background:#fff5f0;padding:2mm 3.5mm;font-size:10pt;margin-top:3mm;line-height:1.25}
"""

def schema(v):
    # triangle « pas à l'échelle » : pied vertical à gauche, sol en bas, objet oblique
    return f"""<svg width="280" height="150" viewBox="0 0 280 150" xmlns="http://www.w3.org/2000/svg" font-family="Source Sans 3, Open Sans, sans-serif">
<line x1="10" y1="125" x2="270" y2="125" stroke="#888" stroke-width="2" stroke-dasharray="5 4"/>
<polygon points="60,40 60,125 240,125" fill="#f3f6fb" stroke="#222" stroke-width="2.2"/>
<line x1="60" y1="40" x2="240" y2="125" stroke="#2a5a9a" stroke-width="5"/>
<line x1="60" y1="40" x2="60" y2="125" stroke="#8a5a2b" stroke-width="5"/>
<circle cx="60" cy="40" r="3" fill="#222"/><circle cx="60" cy="125" r="3" fill="#222"/><circle cx="240" cy="125" r="3" fill="#222"/>
<text x="46" y="38" font-size="17" font-weight="700">{v['P']}</text>
<text x="44" y="143" font-size="17" font-weight="700">{v['T']}</text>
<text x="242" y="143" font-size="17" font-weight="700">{v['S']}</text>
<text x="4" y="88" font-size="14">{v['lh'].split(' = ')[1]}</text>
<text x="128" y="143" font-size="14">{v['lb'].split(' = ')[1]}</text>
<text x="158" y="72" font-size="14">{v['lo'].split(' = ')[1]}</text>
<text x="66" y="100" font-size="11" fill="#8a5a2b">{v['objh']}</text>
<text x="120" y="70" font-size="11" fill="#2a5a9a" transform="rotate(25 120 70)">{v['objo']}</text>
<text x="215" y="118" font-size="11" fill="#666">{v['objb']}</text>
</svg><div style="font-size:9.5pt;color:#666;margin-top:-1mm">Schéma, pas à l'échelle.</div>"""

def page(k, cor):
    v = V[k]
    T = (lambda x, c="": f'<span class="t {c}">{x if cor else "&nbsp;"}</span>')
    B = (lambda x: f' <span class="bar">{x}</span>' if cor else "")
    h = f"""<div class="page{' cor' if cor else ''}">
<div class="note">Note : &nbsp;&nbsp;&nbsp;&nbsp;/ 20</div>
<h1>Petit test · Rectangle ou pas ?{' · CORRIGÉ' if cor else ''}</h1>
<div class="sous">Version {k} · 15 minutes · calculatrice autorisée</div>
<div class="id"><span>Nom</span><span>Prénom</span><span>Classe</span></div>

<div class="ex"><h2>Exercice 1 <small>(8 points)</small> &nbsp;Complète la rédaction.</h2>
<div class="don">Triangle {v['tri']} : &nbsp; <b>{v['c1']}</b> &nbsp;·&nbsp; <b>{v['c2']}</b> &nbsp;·&nbsp; <b>{v['c3']}</b></div>
<div class="r">
Dans le triangle {v['tri']}, le plus grand côté est {T(v['gc'],'s')}.{B('1 pt')}<br>
D'une part, {T(v['g'] + '² = ' + v['g2'],'l')}.{B('1,5 pt')}<br>
D'autre part, {T(v['a'] + '² + ' + v['b'] + '² = ' + v['s'],'xl')}.{B('2 pts')}<br>
On constate que {T(v['const'],'l')}.{B('1 pt')}<br>
Donc, d'après {T('la réciproque du théorème de Pythagore','xl')},{B('1 pt')}<br>
le triangle {v['tri']} est rectangle en {T(v['som'],'s')}.{B('1,5 pt')}
</div></div>
"""
    if cor:
        h += '<div class="bareme" style="margin-top:1mm">Exercice 1 : calculs justes mais un côté mal placé (le plus grand côté avec les autres) : 0 au « plus grand côté », et 1 pt sur 3,5 pour les calculs. Le sommet de l\'angle droit est celui qui n\'est pas sur le plus grand côté.</div>'

    h += f"""
<div class="ex"><div class="col">
<h2>Exercice 2 <small>(7 points)</small></h2>
<div>{v['ctx']}</div>
<div style="margin:2mm 0">{schema(v).replace('width="280" height="150"', 'width="230" height="123"') if cor else schema(v)}</div>
<div><b>{v['q']}</b></div>
"""
    if cor:
        h += f"""<div class="rep" style="line-height:1.35;margin-top:1mm;font-size:11.6pt">
{v['conv']}{B('1 pt')}<br>
Dans le triangle {v['tri2']}, le plus grand côté est {v['gc2']}.{B('1 pt')}<br>
D'une part, {v['d1']}.{B('1 pt')}<br>
D'autre part, {v['d2']}.{B('1 pt')}<br>
On constate que {v['ne']}.{B('1 pt')}<br>
L'égalité de Pythagore n'est pas vérifiée, donc {v['tri2']} n'est pas rectangle en {v['T']}.{B('1 pt')}<br>
<span style="font-weight:400">(ou : d'après la contraposée du théorème de Pythagore…)</span><br>
{v['ccl']}{B('1 pt')}
</div>"""
    else:
        h += '<div class="lig"></div>' * 9
    h += f"""</div>
<div class="col">
<h2>Exercice 3 <small>(5 points)</small></h2>
<div>Voici une phrase <b>vraie</b> :</div>
<div class="don" style="font-weight:700">« {v['phr']} »</div>
<div><b>a)</b> Écris sa <b>réciproque</b>. <span class="pts">(1 pt)</span></div>
{'<div class="rep">' + v['rec'] + '</div>' if cor else '<div class="lig"></div>'*2}
<div style="margin-top:2mm"><b>b)</b> Cette réciproque est-elle vraie ? Si elle est fausse, donne un contre-exemple. <span class="pts">(2 pts)</span></div>
{'<div class="rep">' + v['vf'] + '</div>' if cor else '<div class="lig"></div>'*2}
<div style="margin-top:2mm"><b>c)</b> Écris sa <b>contraposée</b>. <span class="pts">(2 pts)</span></div>
{'<div class="rep">' + v['ctp'] + '</div>' if cor else '<div class="lig"></div>'*2}
"""
    if cor:
        h += f"""<div class="bareme" style="margin-top:5mm"><b>Sans le vocabulaire</b>, un élève peut obtenir 14 pts (ex. 1 sauf « réciproque », ex. 2 avec la version attendue).<br><b>Ex. 2</b> : les deux conclusions valent le point. Calculs en cm acceptés ({v["cm"]}). Unités mélangées : 0 à la conversion et aux calculs, points de méthode gardés si la conclusion suit les calculs.<br><b>Ex. 3</b> b) « fausse » sans contre-exemple : 1 pt. c) un seul « non » : 1 pt.</div>"""
    h += '</div><div class="clr"></div></div>'
    h += "</div>"
    return h

def build(cor, out):
    html = f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>' + page("A", cor) + page("B", cor) + "</body></html>"
    open(out + ".html", "w").write(html)
    subprocess.run(["wkhtmltopdf", "-q", "--enable-local-file-access", "-T", "0", "-B", "0", "-L", "0", "-R", "0",
                    "--page-size", "A4", out + ".html", out + ".pdf"], check=True)

build(False, "/home/claude/build/4e-ch6-petit-test-rectangle-sujets-A-et-B")
build(True, "/home/claude/build/4e-ch6-petit-test-rectangle-corrige-A-et-B")
