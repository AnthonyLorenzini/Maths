from decimal import Decimal as D

def num(x):
    x = D(x)
    s = format(x.normalize(), 'f')
    return s.replace('.', '{,}')

def par(x):
    x = D(x)
    return f"({num(x)})" if x < 0 else num(x)

def txt(x):
    return num(x).replace('{,}', ',')

OPS = {'*': r'\times', '/': r'\div'}

def calc(a, op, b):
    a, b = D(a), D(b)
    r = a * b if op == '*' else a / b
    return f"{par(a)} {OPS[op]} {par(b)}", num(r), r

V = {}

# ---------------- Version A ----------------
V['A'] = dict(
    L='A',
    ex1=[('-7','*','6'), ('-1.5','*','-4'), ('48','/','-8'), ('-56','/','-7')],
    P=['-3','8','-5','-2','-1'],
    ex2=dict(
        expr=r"A = -12 \div (-3) + 5 \times (2-6)", v='A', ans='-16',
        names=["Alix","Bilal","Chloé"],
        lines=[
          [r"A = -12 \div (-3) + 5 \times 4", r"A = 4 + 20", r"A = 24"],
          [r"A = -12 \div (-3) + 5 \times (-4)", r"A = -4 + (-20)", r"A = -24"],
          [r"A = -12 \div (-3) + 5 \times (-4)", r"A = 4 + (-20)", r"A = 16"],
        ],
        wrong=[1,2,3],
        expl=[
          r"La parenthèse se calcule en premier : $2-6=-4$ et non $4$ (erreur de signe).",
          r"$-12 \div (-3)=4$ : deux signes $-$ donnent un quotient positif, pas $-4$.",
          r"$4+(-20)=-16$ : le nombre le plus « fort » est $-20$, le résultat est négatif ; le signe a été oublié.",
        ],
        corr=[r"A = -12 \div (-3) + 5 \times (-4)", r"A = 4 + (-20)", r"A = -16"],
    ),
    ex3=dict(
        a=dict(expr=r"E = 5 - 3x", val="$x=-4$", sub=r"E = 5 - 3 \times (-4) = 5 + 12 = 17", res='17'),
        b=dict(expr=r"F = 2x^2 - 5y", val="$x=-3$ et $y=-2$",
               sub=r"F = 2 \times (-3)^2 - 5 \times (-2) = 2 \times 9 + 10 = 18 + 10 = 28", res='28'),
    ),
    ex4=dict(AB='1.5', BC='2', AC='2.5', BD='3.6', AD='3.9'),
    ex5=dict(who="Marion", tri="MNP", given=[('MN','4.5'),('NP','7.6'),('MP','6')], longest=('NP','7.6'),
             legs=[('MN','4.5'),('MP','6')], claim='M', pron='elle', Pron='Elle', right="a raison", wrong="a tort", obj="carton"),
)

# ---------------- Version B ----------------
V['B'] = dict(
    L='B',
    ex1=[('-8','*','7'), ('-2.5','*','-6'), ('63','/','-9'), ('-72','/','-8')],
    P=['-2','5','-4','6','-3'],
    ex2=dict(
        expr=r"C = -18 \div (-6) + 4 \times (3-7)", v='C', ans='-13',
        names=["Inès","Hugo","Lina"],
        lines=[
          [r"C = -18 \div (-6) + 4 \times (-10)", r"C = 3 + (-40)", r"C = -37"],
          [r"C = -18 \div (-6) + 4 \times (-4)", r"C = 3 + 16", r"C = 19"],
          [r"C = -18 \div (-6) + 4 \times (-4)", r"C = 3 + (-16)", r"C = -19"],
        ],
        wrong=[1,2,3],
        expl=[
          r"La parenthèse se calcule en premier : $3-7=-4$ et non $-10$ (on a additionné au lieu de soustraire).",
          r"$4 \times (-4)=-16$ : deux signes différents donnent un produit négatif, pas $+16$.",
          r"$3+(-16)=-13$ : on calcule $16-3=13$ et on garde le signe de $-16$ ; ce ne sont pas $3$ et $16$ qu'on additionne.",
        ],
        corr=[r"C = -18 \div (-6) + 4 \times (-4)", r"C = 3 + (-16)", r"C = -13"],
    ),
    ex3=dict(
        a=dict(expr=r"E = 6 - 4x", val="$x=-3$", sub=r"E = 6 - 4 \times (-3) = 6 + 12 = 18", res='18'),
        b=dict(expr=r"F = 3x^2 - 4y", val="$x=-2$ et $y=-5$",
               sub=r"F = 3 \times (-2)^2 - 4 \times (-5) = 3 \times 4 + 20 = 12 + 20 = 32", res='32'),
    ),
    ex4=dict(AB='1.2', BC='1.6', AC='2', BD='3.5', AD='3.7'),
    ex5=dict(who="Léo", tri="EFG", given=[('EF','12.6'),('EG','7.5'),('FG','10')], longest=('EF','12.6'),
             legs=[('EG','7.5'),('FG','10')], claim='G', pron='il', Pron='Il', right="a raison", wrong="a tort", obj="bois"),
)
