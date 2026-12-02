import sys, subprocess, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from data import *
from decimal import Decimal as D

PREAMBLE = r"""
\documentclass[10.5pt,a4paper]{article}
\usepackage{fontspec}
\setmainfont{Latin Modern Sans}
\setsansfont{Latin Modern Sans}
\usepackage{polyglossia}
\setmainlanguage{french}
\usepackage{amsmath,amssymb}
\usepackage{mathastext}
\usepackage[a4paper,top=1.25cm,bottom=1.0cm,left=1.5cm,right=1.5cm]{geometry}
\usepackage{tikz}\usetikzlibrary{calc}
\usepackage{tcolorbox}
\usepackage{xcolor}
\usepackage{pgffor}
\usepackage{array}
\usepackage{tabularx}
\renewcommand{\familydefault}{\sfdefault}\AtBeginDocument{\fontsize{10.5}{12.8}\selectfont}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\newcommand{\blank}[1]{\rule[-1.2pt]{#1}{0.35pt}}
\newcommand{\lignes}[2][2.1mm]{\par\foreach \i in {1,...,#2}{\vspace{#1}\noindent{\color{black!45}\rule{\linewidth}{0.3pt}}\par}}
\newcommand{\ligneL}[2][2.1mm]{\par\vspace{#1}\noindent\rlap{\small\itshape #2}{\color{black!45}\rule{\linewidth}{0.3pt}}\par}
\newcommand{\exo}[2]{\vspace{#2}\noindent{\bfseries\large Exercice #1}\hfill{\bfseries(\ptsexo~points)}\par\nopagebreak\vspace{-2mm}\noindent\rule{\linewidth}{0.6pt}\par\vspace{1.6mm}}
\newcommand{\bandeau}[2]{\noindent\begin{tcolorbox}[colback=black!8,colframe=black,boxrule=0.6pt,arc=0pt,left=5pt,right=5pt,top=2pt,bottom=2pt]\centering{\bfseries #1}\\[-0.5mm]{\small #2}\end{tcolorbox}}
\newcommand{\cadre}{\begin{tikzpicture}[remember picture,overlay]\draw[line width=6pt] ($(current page.north west)+(0.75cm,-0.55cm)$) rectangle ($(current page.south east)+(-0.75cm,0.55cm)$);\draw[line width=0.8pt] ($(current page.north west)+(1.12cm,-0.92cm)$) rectangle ($(current page.south east)+(-1.12cm,0.92cm)$);\end{tikzpicture}}
\newcommand{\pts}[1]{{\small\itshape(#1)}}
"""

def fr(x):  # text-mode decimal
    return txt(x)

def P_latex(v):
    return r" \times ".join(par(x) for x in v['P'])

def sujet(v):
    L = v['L']
    e1 = v['ex1']; e2 = v['ex2']; e3 = v['ex3']; e4 = v['ex4']; e5 = v['ex5']
    cal = []
    for a,op,b in e1:
        l, r, _ = calc(a,op,b); cal.append(l)
    names = e2['names']
    # ---- ex2 table
    rows = ""
    for i in range(3):
        rows += f"Ligne {i+1} & " + " & ".join(f"${e2['lines'][c][i]}$" for c in range(3)) + r" \\ \hline" + "\n"
    ex2_table = (r"\renewcommand{\arraystretch}{1.55}\begin{center}\small\begin{tabular}{|c|>{\centering\arraybackslash}p{4.9cm}|>{\centering\arraybackslash}p{4.9cm}|>{\centering\arraybackslash}p{4.9cm}|}\hline"
                 + "\n & " + " & ".join(f"\\textbf{{Copie de {n}}}" for n in names) + r" \\ \hline" + "\n" + rows
                 + r"\end{tabular}\end{center}\renewcommand{\arraystretch}{1}")
    ex2_ans = ""
    for c,n in enumerate(names):
        ex2_ans += (rf"\vspace{{1mm}}\textbf{{Copie de {n}}} : ligne fausse n°~\blank{{1cm}} \hfill ligne corrigée : \blank{{8.6cm}}\par" "\n"
                    r"\ligneL[2.1mm]{Explication de l'erreur :}" "\n" r"\lignes[2.1mm]{1}" "\n")
    # ---- ex4
    s = D('1.6')
    AB,BC,AC,BD,AD = [D(e4[k]) for k in ['AB','BC','AC','BD','AD']]
    xC = float(BC*s); xD = float(BD*s); yA = float(AB*s)
    fig = rf"""
\begin{{tikzpicture}}[line cap=round]
\coordinate (B) at (0,0); \coordinate (C) at ({xC:.2f},0); \coordinate (D) at ({xD:.2f},0); \coordinate (A) at (0.22,{yA:.2f});
\draw[line width=0.5pt,black!55] (-0.5,0) -- ({xD+0.5:.2f},0);
\foreach \y in {{-0.12}}{{ \foreach \x in {{-0.4,-0.1,...,{xD+0.4:.2f}}} \draw[black!35,line width=0.3pt] (\x,0) -- (\x-0.12,-0.14); }}
\draw[line width=1.5pt] (A) -- (B);
\draw[line width=0.7pt] (A) -- (C);
\draw[line width=0.7pt] (A) -- (D);
\foreach \p in {{A,B,C,D}} \fill (\p) circle (1.4pt);
\node[above] at (A) {{$A$}}; \node[below left=-1pt] at (B) {{$B$}}; \node[below=1pt] at (C) {{$C$}}; \node[below right=-1pt] at (D) {{$D$}};
\node[left] at ($(A)!0.5!(B)$) {{\small ${num(AB)}$ m}};
\node[above right=-3pt] at ($(A)!0.5!(C)$) {{\small ${num(AC)}$ m}};

\draw[<->,line width=0.5pt] (0,-0.62) -- ({xC:.2f},-0.62) node[midway,below] {{\small ${num(BC)}$ m}};
\draw[<->,line width=0.5pt] ({xC+0.1:.2f},-0.62) -- ({xD:.2f},-0.62) node[midway,below] {{\small \phantom{{x}}}};
\draw[<->,line width=0.5pt] (0,-1.32) -- ({xD:.2f},-1.32) node[midway,below] {{\small ${num(BD)}$ m}};
\node[font=\scriptsize\itshape,black!70,above right=-1pt] at ($(A)!0.6!(D)$) {{câble}};
\end{{tikzpicture}}"""
    # simpler: remove the dummy second arrow
    fig = fig.replace(rf"\draw[<->,line width=0.5pt] ({xC+0.1:.2f},-0.62) -- ({xD:.2f},-0.62) node[midway,below] {{\small \phantom{{x}}}};", "")
    # ---- ex5
    given = "\\ ; ".join(f"${a} = {num(b)}$~cm" for a,b in e5['given'])
    claim = e5['claim']
    t = rf"""
\documentclass{{article}}
"""
    body = rf"""
\begin{{document}}\cadre
\begin{{tcolorbox}}[colback=white,colframe=black,boxrule=0.8pt,arc=0pt,left=7pt,right=7pt,top=3pt,bottom=3pt]
\begin{{minipage}}[c]{{0.75\linewidth}}
{{\Large\bfseries ÉVALUATION DE MATHÉMATIQUES}}\\[0.8mm]
Classe de 4\textsuperscript{{e}} \ \textbullet\ Nombres relatifs \ \textbullet\ Réciproque et contraposée de Pythagore\\[2.6mm]
Nom et prénom : \blank{{6.4cm}} \quad Classe : \blank{{1.5cm}} \quad Date : \blank{{2.1cm}}
\end{{minipage}}\hfill\vrule\hfill
\begin{{minipage}}[c]{{0.2\linewidth}}\centering
{{\small VERSION}}\\[0.5mm]{{\fontsize{{30}}{{30}}\selectfont\bfseries {L}}}\\[1mm]
Durée : 50 min\\[2mm]
\textbf{{Note : \blank{{0.9cm}} / 20}}
\end{{minipage}}
\end{{tcolorbox}}
\vspace{{0.8mm}}
\vspace{{1mm}}
\bandeau{{PARTIE 1 \,—\, SANS CALCULATRICE \,—\, 20 minutes}}{{Calculatrice rangée dans la trousse fermée. Ne retourne pas la feuille avant le signal du professeur.}}

% ---------------- Exercice 1
\renewcommand{{\ptsexo}}{{4}}\exo{{1}}{{1.5mm}}
\textbf{{1.}} Calcule. \pts{{2 points : 0,5 par calcul}}\par\vspace{{2mm}}
\begin{{tabular}}{{@{{}}p{{0.485\linewidth}}p{{0.485\linewidth}}@{{}}}}
\textbf{{a)}} \ ${cal[0]} =$\ \blank{{2.4cm}} & \textbf{{b)}} \ ${cal[1]} =$\ \blank{{2.4cm}}\\[3.6mm]
\textbf{{c)}} \ ${cal[2]} =$\ \blank{{2.4cm}} & \textbf{{d)}} \ ${cal[3]} =$\ \blank{{2.4cm}}
\end{{tabular}}\par\vspace{{2.4mm}}
\textbf{{2.}} Sans effectuer le calcul, donne le signe du produit $P = {P_latex(v)}$ et justifie ta réponse. \pts{{2 points}}\par
\lignes[2.1mm]{{2}}

% ---------------- Exercice 2
\renewcommand{{\ptsexo}}{{3}}\exo{{2}}{{1.5mm}}
Trois élèves ont calculé $ {e2['expr']} $. Chacun a fait \textbf{{une seule erreur}}, à une étape différente. Voici leurs copies :
{ex2_table}
\textbf{{Pour chaque copie}}, indique la première ligne fausse, explique l'erreur, puis écris \emph{{uniquement}} cette ligne corrigée (inutile de tout recopier). \pts{{1 point par copie}}\par\vspace{{1mm}}
{ex2_ans}

% ---------------- Exercice 3
\renewcommand{{\ptsexo}}{{3}}\exo{{3}}{{1.5mm}}
Calcule chaque expression pour la valeur indiquée. Écris d'abord le calcul en remplaçant la lettre par sa valeur.\par\vspace{{1.6mm}}
\textbf{{a)}} $ {e3['a']['expr']} $ \ pour \ {e3['a']['val']}. \pts{{1 point}}\par
\lignes[2.1mm]{{2}}\vspace{{1.2mm}}
\textbf{{b)}} $ {e3['b']['expr']} $ \ pour \ {e3['b']['val']}. \pts{{2 points}}\par
\lignes[2.1mm]{{2}}
\vfill\hfill{{\small\itshape Fin de la partie 1 : attends le signal du professeur avant de retourner la feuille $\rightarrow$}}
\newpage
\bandeau{{PARTIE 2 \,—\, AVEC CALCULATRICE \,—\, 30 minutes}}{{Tu peux sortir ta calculatrice. Tu ne reviens plus à la partie 1. Les exercices de cette partie sont indépendants.}}

% ---------------- Exercice 4
\renewcommand{{\ptsexo}}{{6}}\exo{{4}}{{0mm}}
\begin{{minipage}}[t]{{0.60\linewidth}}\vspace{{0pt}}
Un jardinier a planté un poteau $[AB]$ dans un sol horizontal. Il veut vérifier que ce poteau est bien vertical. Il place un point $C$ sur le sol et mesure :\par\vspace{{1mm}}
\centerline{{$AB = {num(AB)}$ m \quad ; \quad $BC = {num(BC)}$ m \quad ; \quad $AC = {num(AC)}$ m.}}\par\vspace{{2mm}}
\textbf{{a)}} Montre que le triangle $ABC$ est rectangle en $B$. (Le poteau est donc bien vertical.) \pts{{3 points}}\par\vspace{{1.5mm}}
\textbf{{b)}} Pour consolider le poteau, il tend un câble entre le sommet $A$ et un piquet planté au point $D$ du sol, de sorte que $B$, $C$ et $D$ soient alignés dans cet ordre, avec $BD = {num(BD)}$ m. Calcule la longueur du câble $[AD]$. \pts{{3 points}}
\end{{minipage}}\hfill
\begin{{minipage}}[t]{{0.37\linewidth}}\vspace{{0pt}}\centering
{fig}\\[0.5mm]{{\scriptsize\itshape Figure non à l'échelle}}
\end{{minipage}}\par\vspace{{1mm}}
\textbf{{a)}} \lignes[2.6mm]{{6}}
\vspace{{1mm}}
\textbf{{b)}} \lignes[2.6mm]{{6}}

% ---------------- Exercice 5
\renewcommand{{\ptsexo}}{{4}}\exo{{5}}{{2mm}}
{e5['who']} a découpé dans du {e5['obj']} un triangle ${e5['tri']}$ tel que {given}. {e5['Pron']} affirme que ce triangle est rectangle en ${claim}$. {e5['who']} a-t-{e5['pron']} raison ? Justifie ta réponse. \pts{{4 points}}\par
{{\small\itshape Aucune figure n'est donnée.}}\par
\lignes[2.6mm]{{8}}
\vfill\hfill{{\small\itshape Fin du sujet}}
\end{{document}}
"""
    return PREAMBLE.replace(r"\newcommand{\exo}", r"\newcounter{dummy}\newcommand{\ptsexo}{0}\newcommand{\exo}") + body

if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else '.'
    for k in 'AB':
        tex = sujet(V[k])
        fn = f"sujet_{k}.tex"
        open(fn,'w').write(tex)
        subprocess.run(['xelatex','-interaction=nonstopmode',fn],capture_output=True); r = subprocess.run(['xelatex','-interaction=nonstopmode',fn],capture_output=True)
        print(k, 'rc', r.returncode)
        if r.returncode: print(r.stdout[-2500:].decode('latin-1'))


def corrige_body(v):
    L=v['L']; e1=v['ex1']; e2=v['ex2']; e3=v['ex3']; e4=v['ex4']; e5=v['ex5']
    res=[calc(a,op,b) for a,op,b in e1]
    negs=[x for x in v['P'] if D(x)<0]; nn=len(negs)
    pos = nn%2==0
    AB,BC,AC,BD,AD=[D(e4[k]) for k in ['AB','BC','AC','BD','AD']]
    sq=lambda x:num(x*x)
    (hn,hv)=e5['longest']; l1,l2=e5['legs']; T=e5['tri']; cl=e5['claim']
    hv=D(hv); a=D(l1[1]); b=D(l2[1])
    names=e2['names']
    def bar(rows):
        return r"\begin{tabularx}{\linewidth}{@{}Xr@{}}"+"".join(f"{t} & \\textbf{{{p}}}\\\\\n" for t,p in rows)+r"\end{tabularx}"
    ex2=""
    for c,n in enumerate(names):
        ex2+=f"\\textbf{{{n}}} : ligne {c+1} fausse. {e2['expl'][c]} Ligne corrigée : ${e2['corr'][c]}$.\\par\n"
    r=rf"""
{{\Large\bfseries CORRIGÉ \,—\, Version {L}}} \hfill {{\bfseries Total : 20 points}}\par\vspace{{1mm}}\noindent\rule{{\linewidth}}{{0.8pt}}\par\vspace{{2mm}}
{{\small
\textbf{{Exercice 1 — 4 pts}} · règle des signes (×, ÷) \quad \textbf{{Ex. 2 — 3 pts}} · repérer et expliquer une erreur (priorités) \quad \textbf{{Ex. 3 — 3 pts}} · remplacer une lettre \quad \textbf{{Ex. 4 — 6 pts}} · réciproque puis exploitation (« Montre que… », puis question qui s'en sert) \quad \textbf{{Ex. 5 — 4 pts}} · contraposée, sans schéma.\par}}
\vspace{{1mm}}
{{\small \textbf{{Déroulé}} : partie 1 (recto, ex. 1 à 3, 10 pts) sans calculatrice, 20 min, puis la feuille est retournée au signal ; partie 2 (verso, ex. 4 et 5, 10 pts) avec calculatrice, 30 min.\par}}
\vspace{{1mm}}
\textbf{{Exercice 1 (4 points)}}\par
1. ${res[0][0]}={res[0][1]}$ ; \ ${res[1][0]}={res[1][1]}$ ; \ ${res[2][0]}={res[2][1]}$ ; \ ${res[3][0]}={res[3][1]}$ \hfill \textbf{{0,5 par calcul}}\par
2. $P$ comporte {nn} facteurs négatifs ({', '.join('$'+par(x)+'$' for x in negs)}), nombre {'pair' if pos else 'impair'} : le produit est donc \textbf{{{'positif' if pos else 'négatif'}}}.\par
{bar([("Signe correct (1)  ·  justification par le nombre de facteurs négatifs (1)","2")])}
\vspace{{2mm}}
\textbf{{Exercice 2 (3 points)}} \quad $ {e2['expr']} = {e2['ans']}$\par
{ex2}
{bar([("Par copie : ligne fausse repérée (0,25)  ·  explication de l'erreur (0,5)  ·  ligne corrigée (0,25)","1 × 3")])}
Explication acceptée si elle nomme la règle en jeu (parenthèse d'abord, règle des signes, addition de relatifs) ; la valeur correcte de $ {e2['v']}$ est ${e2['ans']}$.
\vspace{{2mm}}

\textbf{{Exercice 3 (3 points)}}\par
a) ${e3['a']['sub']}$\par
b) ${e3['b']['sub']}$\par
{bar([("a) remplacement avec parenthèses (0,5)  ·  résultat (0,5)","1"),("b) remplacement avec parenthèses (0,5)  ·  carré d'un négatif (positif) (0,5)  ·  produits (0,5)  ·  résultat (0,5)","2")])}
\vspace{{2mm}}

\textbf{{Exercice 4 (6 points)}}\par
a) Dans le triangle $ABC$, $[AC]$ est le plus grand côté.\par
$AC^2={num(AC)}^2={sq(AC)}$ \ ; \ $AB^2+BC^2={num(AB)}^2+{num(BC)}^2={sq(AB)}+{sq(BC)}={num(AB*AB+BC*BC)}$.\par
Donc $AB^2+BC^2=AC^2$ : d'après la \textbf{{réciproque}} du théorème de Pythagore, le triangle $ABC$ est rectangle en $B$.\par
{bar([("Calculs sans vocabulaire : $AC^2$ (0,5)  ·  $AB^2+BC^2$ (1)  ·  égalité constatée (0,5)","2"),("Plus grand côté repéré (0,5)  ·  conclusion : réciproque nommée et sommet $B$ (0,5)","1")])}
b) $D$ est sur la droite $(BC)$ : l'angle $\widehat{{ABD}}$ est donc droit (c'est le résultat du a). Dans le triangle $ABD$ rectangle en $B$, d'après le théorème de Pythagore : $AB^2+BD^2=AD^2$.\par
$AD^2={sq(AB)}+{sq(BD)}={num(AB*AB+BD*BD)}$, donc $AD=\sqrt{{{num(AD*AD)}}}={num(AD)}$ m.\par
{bar([("Justifier que $ABD$ est rectangle en $B$ en utilisant a) (1)  ·  égalité de Pythagore (1)  ·  $AD^2$ (0,5)  ·  $AD$ avec l'unité (0,5)","3")])}
Un élève qui n'a pas réussi a) peut obtenir tous les points de b) en s'appuyant sur le résultat donné dans l'énoncé.
\vspace{{2mm}}

\textbf{{Exercice 5 (4 points)}}\par
Le plus grand côté est ${hn}$. ${hn}^2={num(hv)}^2={sq(hv)}$ \ ; \ ${l1[0]}^2+{l2[0]}^2={num(a)}^2+{num(b)}^2={sq(a)}+{sq(b)}={num(a*a+b*b)}$.\par
Or ${sq(hv)}\neq{num(a*a+b*b)}$ : l'égalité de Pythagore n'est pas vérifiée, donc (contraposée du théorème de Pythagore) le triangle ${T}$ \textbf{{n'est pas rectangle}} en ${cl}$. {e5['who']} {e5['wrong']}.\par
{bar([("Plus grand côté repéré (0,5)  ·  $"+hn+"^2$ (0,5)  ·  $"+l1[0]+"^2+"+l2[0]+"^2$ (1)  ·  constat « $\\neq$ » (0,5)","2,5"),("Conclusion rédigée (égalité non vérifiée, donc non rectangle, contraposée nommée) (1)  ·  réponse à la question (0,5)","1,5")])}
"""
    return r

def corrige_doc():
    return PREAMBLE.replace(r"\newcommand{\exo}", r"\newcommand{\ptsexo}{0}\newcommand{\exo}") + r"\begin{document}\setlength{\parskip}{1.2mm}" + corrige_body(V['A']) + r"\newpage" + corrige_body(V['B']) + r"\end{document}"

if __name__=='__main__':
    open('corrige.tex','w').write(corrige_doc())
    r=subprocess.run(['xelatex','-interaction=nonstopmode','corrige.tex'],capture_output=True)
    print('corrige rc',r.returncode)
    if r.returncode: print(r.stdout[-2000:].decode('latin-1'))
