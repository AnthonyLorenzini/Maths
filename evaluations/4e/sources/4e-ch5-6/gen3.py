import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from data import num, par
from decimal import Decimal as D
import gen
PRE = gen.PREAMBLE.replace(r"\usepackage{tcolorbox}", r"\usepackage{tcolorbox}\tcbuselibrary{raster}")
PRE = PRE.replace(r"\newcommand{\exo}", r"\newcommand{\ptsexo}{0}\newcommand{\exo}")
def sq(x): return num(D(x)*D(x))

DATA = {
 'A': dict(L='A',
   ex1=[(r"(-7)\times 8","-56"),(r"(-63)\div(-9)","7"),(r"(-0{,}5)\times 12","-6"),(r"36\div(-4)","-9"),
        (r"(-2)\times(-5)\times(-3)","-30")], miss=("-6","42","-7"),
   ex2a=(r"A = 7 - 4 \times (-3)", r"A = 7 - (-12) = 7 + 12 = 19"),
   ex2b=(r"E = 2x^2 + 3x", "-4", r"E = 2\times(-4)^2 + 3\times(-4) = 2\times16 + (-12) = 32 - 12 = 20"),
   copies=[
    dict(n="Alix", task=r"$ABC$ a pour côtés $AB=5$, $BC=13$ et $AC=12$ (en cm). Est-il rectangle ?",
         lines=[r"Le plus grand côté est $[AC]$.", r"$AC^2=144$ et $AB^2+BC^2=194$", r"$144\neq194$ donc pas rectangle."],
         wrong=1, expl=r"Le plus grand côté est $[BC]$ ($13>12$) : c'est son carré qu'on compare à la somme des deux autres.",
         corr=r"\text{Le plus grand côté est } [BC]."),
    dict(n="Bilal", task=r"Calculer $B = 3 + (-2)\times(4-9)$.",
         lines=[r"$B = 3 + (-2)\times(-5)$", r"$B = 1 \times (-5)$", r"$B = -5$"],
         wrong=2, expl=r"La multiplication passe avant l'addition : on calcule d'abord $(-2)\times(-5)=10$.",
         corr=r"B = 3 + 10 \ (= 13)"),
    dict(n="Chloé", task=r"Calculer $C = -10 - (-4)\times 2$.",
         lines=[r"$C = -10 - (-8)$", r"$C = -10 + 8$", r"$C = -18$"],
         wrong=3, expl=r"$-10+8$ : on avance de 8 depuis $-10$, on arrive à $-2$ (et non $-18$).",
         corr=r"C = -2"),
   ],
   ex4=dict(tri="RST", sides=[('RS','8'),('ST','17'),('RT','15')], hyp=('ST','17'), legs=[('RS','8'),('RT','15')], vert='R'),
   ex5=["KLM","DEF","PQR"],
   ex6=dict(nom="Jade", AB='7.2', AC='9.6', BC='12', prix='3.5', sac='4'),
   ex7=dict(nom="Noé", pron="il", E='65', F='72', G='98', ok='97'),
 ),
 'B': dict(L='B',
   ex1=[(r"(-9)\times 7","-63"),(r"(-72)\div(-8)","9"),(r"(-0{,}5)\times 18","-9"),(r"42\div(-6)","-7"),
        (r"(-4)\times(-2)\times(-5)","-40")], miss=("-8","56","-7"),
   ex2a=(r"A = 9 - 5 \times (-2)", r"A = 9 - (-10) = 9 + 10 = 19"),
   ex2b=(r"E = 3x^2 + 2x", "-3", r"E = 3\times(-3)^2 + 2\times(-3) = 3\times9 + (-6) = 27 - 6 = 21"),
   copies=[
    dict(n="Inès", task=r"$EFG$ a pour côtés $EF=24$, $FG=25$ et $EG=7$ (en cm). Est-il rectangle ?",
         lines=[r"Le plus grand côté est $[EF]$.", r"$EF^2=576$ et $EG^2+FG^2=674$", r"$576\neq674$ donc pas rectangle."],
         wrong=1, expl=r"Le plus grand côté est $[FG]$ ($25>24$) : c'est son carré qu'on compare à la somme des deux autres.",
         corr=r"\text{Le plus grand côté est } [FG]."),
    dict(n="Hugo", task=r"Calculer $B = 5 + (-3)\times(2-6)$.",
         lines=[r"$B = 5 + (-3)\times(-4)$", r"$B = 2 \times (-4)$", r"$B = -8$"],
         wrong=2, expl=r"La multiplication passe avant l'addition : on calcule d'abord $(-3)\times(-4)=12$.",
         corr=r"B = 5 + 12 \ (= 17)"),
    dict(n="Lina", task=r"Calculer $C = -12 - (-3)\times 3$.",
         lines=[r"$C = -12 - (-9)$", r"$C = -12 + 9$", r"$C = -21$"],
         wrong=3, expl=r"$-12+9$ : on avance de 9 depuis $-12$, on arrive à $-3$ (et non $-21$).",
         corr=r"C = -3"),
   ],
   ex4=dict(tri="UVW", sides=[('UV','16'),('UW','20'),('VW','12')], hyp=('UW','20'), legs=[('UV','16'),('VW','12')], vert='V'),
   ex5=["XYZ","GHI","JKN"],
   ex6=dict(nom="Sami", AB='6.3', AC='8.4', BC='10.5', prix='4.5', sac='3'),
   ex7=dict(nom="Manon", pron="elle", E='60', F='91', G='110', ok='109'),
 ),
}
import math
for k,v in DATA.items():
    h=D(v['ex4']['hyp'][1]); a,b=[D(x[1]) for x in v['ex4']['legs']]; assert a*a+b*b==h*h
    e=v['ex6']; AB,AC,BC=D(e['AB']),D(e['AC']),D(e['BC']); assert AB*AB+AC*AC==BC*BC
    e=v['ex7']; E,F,G,ok=[D(e[x]) for x in 'EFG']+[D(e['ok'])]; assert E*E+F*F!=G*G and E*E+F*F==ok*ok
    x=D(v['ex2b'][1])
print("checks ok")

def boxes(v):
    out=r"\begin{tcbraster}[raster columns=3,raster equal height,raster column skip=2mm,raster before skip=1mm,raster after skip=1mm]"+"\n"
    for c in v['copies']:
        body=c['task']+r"\par\vspace{1mm}"+r"\par ".join(rf"\textbf{{Ligne {i+1}}} : {l}" for i,l in enumerate(c['lines']))
        out+=rf"\begin{{tcolorbox}}[colback=white,colframe=black,boxrule=0.5pt,arc=0pt,title={{\bfseries Copie de {c['n']}}},coltitle=black,colbacktitle=black!10,left=3pt,right=3pt,top=2pt,bottom=2pt,fontupper=\footnotesize,fonttitle=\small]{body}\end{{tcolorbox}}"+"\n"
    return out+r"\end{tcbraster}"

def fig6(v):
    e=v['ex6']; s=0.36
    yB=float(D(e['AB']))*s; xC=float(D(e['AC']))*s
    return rf"""\begin{{tikzpicture}}[line cap=round,line join=round]
\coordinate (A) at (0,0); \coordinate (B) at (0.15,{yB:.2f}); \coordinate (C) at ({xC:.2f},0.1);
\fill[black!6] (A)--(B)--(C)--cycle; \draw[line width=1pt] (A)--(B)--(C)--cycle;
\node[below left=-1pt] at (A) {{$A$}}; \node[above=1pt] at (B) {{$B$}}; \node[below right=-1pt] at (C) {{$C$}};
\node[left,font=\small] at ($(A)!0.5!(B)$) {{${num(e['AB'])}$ m}};
\node[below,font=\small] at ($(A)!0.5!(C)$) {{${num(e['AC'])}$ m}};
\node[above right=-2pt,font=\small] at ($(B)!0.5!(C)$) {{${num(e['BC'])}$ m}};
\end{{tikzpicture}}"""

def sujet(v):
    L=v['L']; e1=v['ex1']; c=v['copies']; e4=v['ex4']; e6=v['ex6']; e7=v['ex7']; t5=v['ex5']
    ex1=(r"\renewcommand{\arraystretch}{1.9}\begin{tabular}{@{}p{0.31\linewidth}p{0.31\linewidth}p{0.31\linewidth}@{}}"
         rf"\textbf{{a)}} ${e1[0][0]} =$ \blank{{1.7cm}} & \textbf{{b)}} ${e1[1][0]} =$ \blank{{1.7cm}} & \textbf{{c)}} ${e1[2][0]} =$ \blank{{1.7cm}}\\"
         rf"\textbf{{d)}} ${e1[3][0]} =$ \blank{{1.7cm}} & \textbf{{e)}} ${e1[4][0]} =$ \blank{{1.5cm}} & \textbf{{f)}} ${par(v['miss'][0])} \times$ \blank{{1.5cm}} $= {v['miss'][1]}$"
         r"\end{tabular}\renewcommand{\arraystretch}{1}")
    cols=r"\begin{tcbraster}[raster columns=3,raster equal height,raster column skip=2.5mm,raster before skip=0pt,raster after skip=1mm]"
    for cc in c:
        body=cc['task']+r"\par\vspace{0.8mm}"+r"\par ".join(rf"\textbf{{Ligne {j+1}}} : {l}" for j,l in enumerate(cc['lines']))
        cols+=rf"\begin{{tcolorbox}}[colback=white,colframe=black,boxrule=0.5pt,arc=0pt,title={{\bfseries Copie de {cc['n']}}},coltitle=black,colbacktitle=black!10,left=3pt,right=3pt,top=2pt,bottom=2pt,fontupper=\footnotesize,fonttitle=\small]{body}\end{{tcolorbox}}"
    cols+=r"\end{tcbraster}"+"\n"
    for i,cc in enumerate(c):
        cols+=(r"\begin{minipage}[t]{0.322\linewidth}\vspace{0pt}"
               r"{\small\textbf{1.} Première ligne fausse : n°~\blank{0.9cm}\par\vspace{1mm}\textbf{2.} Explication :}\lignesP{2}"
               r"{\small\textbf{3.} Ligne corrigée :}\lignesP{1}"
               r"\end{minipage}"+(r"\hfill" if i<2 else ""))
    sides4=" \\ ; \\ ".join(f"${a} = {b}$ cm" for a,b in e4['sides'])
    box=r"$\square$"
    tab5=(r"\renewcommand{\arraystretch}{1.35}\begin{tabularx}{\linewidth}{|X|c|c|c|}\hline"
          r"\textbf{Situation} & \textbf{Théorème} & \textbf{Réciproque} & \textbf{Contraposée}\\\hline"
          rf"\small ${t5[0]}$ est rectangle en ${t5[0][0]}$ : je veux calculer la longueur ${t5[0][1]}{t5[0][2]}$. & {box} & {box} & {box}\\\hline"
          rf"\small J'ai trouvé ${t5[1][0]}{t5[1][1]}^2+{t5[1][0]}{t5[1][2]}^2={t5[1][1]}{t5[1][2]}^2$ : je veux prouver que ${t5[1]}$ est rectangle. & {box} & {box} & {box}\\\hline"
          rf"\small J'ai trouvé ${t5[2][0]}{t5[2][1]}^2+{t5[2][0]}{t5[2][2]}^2\neq {t5[2][1]}{t5[2][2]}^2$ : je veux prouver que ${t5[2]}$ n'est pas rectangle. & {box} & {box} & {box}\\\hline"
          r"\end{tabularx}\renewcommand{\arraystretch}{1}")
    t = PRE + r"""
\newcommand{\lignesP}[1]{\par\foreach \i in {1,...,#1}{\noindent\rule{0pt}{6.9mm}{\color{black!45}\rule{\linewidth}{0.3pt}}\par}\vspace{0.3mm}}
\begin{document}\cadre
\begin{tcolorbox}[colback=white,colframe=black,boxrule=0.8pt,arc=0pt,left=6pt,right=6pt,top=2pt,bottom=2pt]
{\large\bfseries ÉVALUATION DE MATHÉMATIQUES \,—\, 4\textsuperscript{e}}\hfill{\bfseries Version @@L@@}\hfill Durée : 50 min\hfill\textbf{Note : \blank{0.9cm} / 20}\\[0.5mm]
{\small Nombres relatifs \ \textbullet\ Réciproque et contraposée du théorème de Pythagore}\\[2.5mm]
Nom et prénom : \blank{7.2cm} \hfill Classe : \blank{1.6cm}
\end{tcolorbox}
\vspace{0.5mm}
\bandeau{PARTIE 1 \,—\, SANS CALCULATRICE \,—\, 20 minutes}{Calculatrice rangée dans la trousse fermée. Ne retourne pas la feuille avant le signal du professeur.}

\renewcommand{\ptsexo}{3}\exo{1}{0.5mm}
Calcule. Pour le f), écris le nombre qui manque. \pts{0,5 point par réponse}\par\vspace{-1mm}
@@EX1@@\par

\renewcommand{\ptsexo}{2}\exo{2}{2mm}
Calcule en écrivant toutes les étapes. \pts{1 point par calcul}\par\vspace{1mm}
\begin{minipage}[t]{0.485\linewidth}\vspace{0pt}\textbf{a)} $@@E2A@@$\lignesP{3}\end{minipage}\hfill
\begin{minipage}[t]{0.485\linewidth}\vspace{0pt}\textbf{b)} $@@E2B@@$ \ lorsque $x = @@X@@$\lignesP{3}\end{minipage}

\renewcommand{\ptsexo}{3}\exo{3}{1mm}
Chaque élève a fait \textbf{une seule erreur}. Sous chaque copie : \textbf{1.} écris le numéro de la première ligne fausse ; \textbf{2.} explique l'erreur par une phrase ; \textbf{3.} recopie cette ligne en la corrigeant (ne refais pas tout l'exercice). \pts{1 point par copie}\par\vspace{1.5mm}
@@COLS@@

\renewcommand{\ptsexo}{2}\exo{4}{1mm}
Le triangle $@@T4@@$ a pour côtés : @@S4@@. Aucune figure n'est donnée. Ce triangle est-il rectangle ? Justifie par une rédaction complète. S'il est rectangle, précise en quel sommet. \pts{2 points}
\lignesP{6}
\newgeometry{top=0.9cm,bottom=0.7cm,left=1.5cm,right=1.5cm}
\bandeau{PARTIE 2 \,—\, AVEC CALCULATRICE \,—\, 30 minutes}{Tu peux sortir ta calculatrice. Tu ne reviens plus à la partie 1.}

\renewcommand{\ptsexo}{1,5}\exo{5}{0.5mm}
Pour chaque situation, coche la propriété à utiliser (une seule case par ligne). Rien à calculer. \pts{0,5 point par ligne}\par\vspace{1mm}
@@TAB5@@

\renewcommand{\ptsexo}{5}\exo{6}{1.5mm}
\begin{minipage}[t]{0.67\linewidth}\vspace{0pt}
Le potager de @@NOM6@@ a la forme du triangle $ABC$ ci-contre.\par\vspace{0.4mm}
\textbf{1.} @@NOM6@@ veut faire tout le tour du potager avec une clôture vendue $@@PRIX@@$~€ le mètre. Combien va coûter la clôture ? \pts{1 point}\par\vspace{0.4mm}
\textbf{2.} Montre que le triangle $ABC$ est rectangle en $A$. \pts{2 points}\par\vspace{0.4mm}
\textbf{3.} @@NOM6@@ veut recouvrir tout le potager de terreau. Un sac couvre $@@SAC@@$~m². Combien de sacs doit-@@P6@@ acheter au minimum ? \pts{2 points}\par
{\small\itshape Pour la question 3, tu peux utiliser le résultat de la question 2, même si tu ne l'as pas démontré.}
\end{minipage}\hfill
\begin{minipage}[t]{0.30\linewidth}\vspace{0pt}\centering
@@FIG6@@\\{\scriptsize\itshape Figure non à l'échelle}
\end{minipage}\par
\textbf{1.}\lignesP{2}
\textbf{2.}\lignesP{5}
\textbf{3.}\lignesP{3}

\renewcommand{\ptsexo}{3,5}\exo{7}{1mm}
@@NOM7@@ fabrique une équerre en bois. Ses trois côtés mesurent $EF = @@E@@$ cm, $FG = @@F@@$ cm et $EG = @@G@@$ cm. @@PRON@@ affirme : « Mon équerre a un angle droit en $F$, ça se voit. » Aucune figure n'est donnée.\par\vspace{0.5mm}
\textbf{a)} @@NOM7@@ a-t-@@PRONL@@ raison ? Justifie par une rédaction complète. \pts{2 points}
\lignesP{5}
\textbf{b)} Sans changer $EF$ et $FG$, quelle longueur doit mesurer $[EG]$ pour que l'angle en $F$ soit droit ? \pts{1,5 point}
\lignesP{3}
\end{document}
"""
    rep={'@@L@@':L,'@@EX1@@':ex1,'@@E2A@@':v['ex2a'][0],'@@E2B@@':v['ex2b'][0],'@@X@@':v['ex2b'][1],
         '@@COLS@@':cols,'@@T4@@':e4['tri'],'@@S4@@':sides4,'@@TAB5@@':tab5,
         '@@NOM6@@':e6['nom'],'@@P6@@':('elle' if e6['nom']=='Jade' else 'il'),'@@PRIX@@':num(e6['prix']).replace('{,}5','{,}50'),'@@SAC@@':e6['sac'],'@@FIG6@@':fig6(v),
         '@@NOM7@@':e7['nom'],'@@E@@':e7['E'],'@@F@@':e7['F'],'@@G@@':e7['G'],
         '@@PRON@@':e7['pron'].capitalize(),'@@PRONL@@':e7['pron']}
    for k,x in rep.items(): t=t.replace(k,x)
    return t

def build(fn):
    for _ in range(2): r=subprocess.run(['xelatex','-interaction=nonstopmode',fn],capture_output=True)
    if r.returncode: print(r.stdout[-2500:].decode('latin-1'))
    return r.returncode

if __name__=='__main__':
    for k in 'AB':
        open(f'ev3_{k}.tex','w').write(sujet(DATA[k])); print(k,build(f'ev3_{k}.tex'))

def corr_body(v):
    L=v['L']; e1=v['ex1']; c=v['copies']; e4=v['ex4']; e6=v['ex6']; e7=v['ex7']; t5=v['ex5']
    AB,AC,BC=D(e6['AB']),D(e6['AC']),D(e6['BC']); prix=D(e6['prix']); sac=D(e6['sac'])
    per=AB+AC+BC; cout=per*prix; aire=AB*AC/2; ns=aire/sac; import math; nsac=math.ceil(ns)
    E,F,G,ok=[D(e7[x]) for x in 'EFG']+[D(e7['ok'])]
    h=e4['hyp']; l1,l2=e4['legs']
    def eur(x): return f"{x:.2f}".replace('.','{,}')
    def bar(rows):
        return (r"\begin{tabularx}{\linewidth}{@{}Xcr@{}}"+"".join(f"{t} & {n} & \\textbf{{{p}}}\\\\\n" for t,n,p in rows)+r"\end{tabularx}")
    ex3=""
    for cc in c:
        ex3+=f"\\textbf{{{cc['n']}}} — ligne {cc['wrong']} : {cc['expl']} Ligne corrigée : ${cc['corr']}$.\\par\n"
    return rf"""
{{\Large\bfseries CORRIGÉ \,—\, Version {L}}} \hfill {{\bfseries /20}}\par\vspace{{0.5mm}}\noindent\rule{{\linewidth}}{{0.8pt}}\par
{{\footnotesize \textbf{{Niveaux}} — N1 : accessible à tous (5 pts) · N2 : élève qui a appris (6,5 pts) · N3 : rédaction et raisonnement complets (5,5 pts) · N4 : prise d'initiative (3 pts). Repères visés : N1 seul $\approx$ 5 ; N1+N2 $\approx$ 10-11 ; jusqu'à N3 $\approx$ 15-17.\par}}
\vspace{{1mm}}
\textbf{{Ex. 1 (3 pts) · règle des signes}}\par
a) ${e1[0][1]}$ \ b) ${e1[1][1]}$ \ c) ${e1[2][1]}$ \ d) ${e1[3][1]}$ \ e) ${e1[4][1]}$ \ f) ${v['miss'][2]}$\par
{bar([("a) à d) : 0,5 chacun","N1","2"),("e) plusieurs facteurs, f) facteur manquant : 0,5 chacun","N2","1")])}
\textbf{{Ex. 2 (2 pts) · priorités, remplacer une lettre}}\par
a) ${v['ex2a'][1]}$ \qquad b) ${v['ex2b'][2]}$\par
{bar([("a) multiplication d'abord (0,5) · résultat (0,5)","N2","1"),("b) remplacement avec parenthèses","N2","0,5"),("b) carré calculé avant le produit, résultat","N3","0,5")])}
\textbf{{Ex. 3 (3 pts) · analyser une erreur}}\par
{ex3}
{bar([("Par copie : bonne ligne repérée (0,5)","N2","1,5"),("Par copie : explication juste (0,25) · ligne corrigée (0,25)","N3","1,5")])}
\textbf{{Ex. 4 (2 pts) · réciproque, sans figure}}\par
Plus grand côté ${h[0]}$ : ${h[0]}^2={sq(h[1])}$ ; ${l1[0]}^2+{l2[0]}^2={sq(l1[1])}+{sq(l2[1])}={num(D(l1[1])**2+D(l2[1])**2)}$. Égalité vérifiée : d'après la réciproque du théorème de Pythagore, ${e4['tri']}$ est rectangle en ${e4['vert']}$ (sommet opposé au plus grand côté).\par
{bar([("Les trois carrés justes","N1","0,5"),("Plus grand côté isolé et comparaison","N2","0,5"),("Conclusion avec la réciproque nommée","N3","0,5"),("Sommet de l'angle droit","N4","0,5")])}
\textbf{{Ex. 5 (1,5 pt) · choisir l'outil}} \quad 1 : théorème de Pythagore \ · \ 2 : réciproque \ · \ 3 : contraposée\par
{bar([("Ligne 1","N1","0,5"),("Lignes 2 et 3","N2","1")])}
\textbf{{Ex. 6 (5 pts) · problème : « Montre que… » puis exploitation}}\par
1. Périmètre $={num(AB)}+{num(AC)}+{num(BC)}={num(per)}$ m ; coût $={num(per)}\times{num(prix)}={eur(cout)}$~€.\par
2. ${{BC}}$ plus grand côté : $BC^2={sq(BC)}$ ; $AB^2+AC^2={sq(AB)}+{sq(AC)}={num(AB*AB+AC*AC)}$. Égalité vérifiée : réciproque, $ABC$ rectangle en $A$.\par
3. Rectangle en $A$ : $[AB]$ et $[AC]$ sont base et hauteur. Aire $={num(AB)}\times{num(AC)}\div2={num(aire)}$ m². ${num(aire)}\div{num(sac)}={num(ns)}$ : il faut \textbf{{{nsac} sacs}} (on arrondit au-dessus).\par
{bar([("1. périmètre (0,5) · coût (0,5)","N1","1"),("2. carrés justes","N1","0,5"),("2. comparaison","N2","0,5"),("2. conclusion rédigée (réciproque, sommet $A$)","N3","1"),("3. aire avec les côtés de l'angle droit","N3","1"),("3. division (0,5) · arrondi à l'unité supérieure (0,5)","N4","1")])}
La question 3 est faisable même si la 2 est ratée : l'énoncé affirme l'angle droit.\par
\textbf{{Ex. 7 (3,5 pts) · contraposée, esprit critique, sans figure}}\par
a) $EG$ plus grand côté : $EG^2={sq(G)}$ ; $EF^2+FG^2={sq(E)}+{sq(F)}={num(E*E+F*F)}$. ${sq(G)}\neq{num(E*E+F*F)}$ : l'égalité de Pythagore n'est pas vérifiée, donc l'équerre n'a pas d'angle droit en $F$ (contraposée). {e7['nom']} a tort : « avoir l'air droit » ne suffit pas.\par
b) Il faut $EG^2=EF^2+FG^2={num(E*E+F*F)}$, donc $EG=\sqrt{{{num(E*E+F*F)}}}={num(ok)}$ cm.\par
{bar([("a) carrés justes","N1","0,5"),("a) comparaison « $\\neq$ »","N2","0,5"),("a) conclusion rédigée et réponse à la question","N3","1"),("b) égalité voulue (0,5) · longueur (1)","N4","1,5")])}
"""

def corr_doc():
    return PRE.replace("top=1.25cm,bottom=1.0cm","top=0.9cm,bottom=0.8cm") + r"\begin{document}\setlength{\parskip}{0.6mm}\small" + corr_body(DATA['A']) + r"\newpage" + corr_body(DATA['B']) + r"\end{document}"

if __name__=='__main__':
    open('corr3.tex','w').write(corr_doc()); print('corr',build('corr3.tex'))
