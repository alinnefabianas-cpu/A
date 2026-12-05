"""Gera legendas SRT (inglês) e capítulos a partir de roteiro.ts, duracoes.json e palavras.json."""
import json, re, os, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src = open(os.path.join(R, 'src/roteiro.ts')).read()
itens = re.findall(r"cap: (\d+), texto: \"(.*?)\", destaque", src)
caps = re.findall(r"'([^']*)'|\"([^\"]*)\"", re.search(r"CAPITULOS = \[(.*?)\];", open(os.path.join(R, 'src/visuais.ts')).read()).group(1))
caps = [a or b for a, b in caps]
dur = json.load(open(os.path.join(R, 'src/duracoes.json')))
pal = json.load(open(os.path.join(R, 'src/palavras.json')))
FPS = 30
def ts(s):
    ms = int(round(s * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
def mmss(s): s = int(s); return f"{s//60}:{s%60:02d}"
cur = 12; out = []; capitulos = []; k = 1; ult = -1
for i, (cap, texto) in enumerate(itens):
    cap = int(cap); ini = cur / FPS; d = dur[f'{i:02d}']
    if cap != ult:
        capitulos.append(f"{mmss(ini)} {'Intro' if cap == 0 else caps[cap]}"); ult = cap
    palavras = texto.split()
    toks = pal.get(f'{i:02d}', [])
    # quebra em blocos de até ~7 palavras, cortando em pontuação
    blocos, b = [], []
    for w in palavras:
        b.append(w)
        if len(b) >= 7 or (len(b) >= 3 and re.search(r'[.?!:,]$', w)):
            blocos.append(b); b = []
    if b: blocos.append(b)
    total = sum(len(x) for x in blocos); acc = 0
    for bl in blocos:
        a = ini + d * acc / total; acc += len(bl); z = ini + d * acc / total
        out.append(f"{k}\n{ts(a)} --> {ts(z)}\n{' '.join(bl)}\n"); k += 1
    cur += round(d * FPS) + 18
open(sys.argv[1], 'w').write('\n'.join(out))
print('\n'.join(capitulos)); print('total', mmss((cur + 45) / FPS))
