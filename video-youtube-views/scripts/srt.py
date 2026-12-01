"""Gera a legenda SRT e a lista de capítulos a partir de roteiro.ts, duracoes.json e palavras.json.
Uso: python3 scripts/srt.py exportados/legendas-EN.srt"""
import json, os, re, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src = open(os.path.join(R, 'src/roteiro.ts')).read()
linhas = [l for l in src.splitlines() if 'texto: "' in l]
caps = re.findall(r"'([^']*)'", re.search(r"CAPITULOS = \[(.*?)\];", src).group(1))
dur = json.load(open(os.path.join(R, 'src/duracoes.json')))
pal = json.load(open(os.path.join(R, 'src/palavras.json')))
FPS = 30
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
def ts(s):
    ms = int(round(s * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
def mmss(s): s = int(s); return f"{s//60}:{s%60:02d}"
cur = round(0.4 * FPS); out = []; capitulos = []; k = 1; ult = None
for i, l in enumerate(linhas):
    cap = int(re.search(r'cap: (\d+)', l).group(1)); texto = re.search(r'texto: "(.*?)", destaque', l).group(1)
    ini = cur / FPS; d = dur[f'{i:02d}']
    novo = cap != ult
    if novo:
        capitulos.append(f"{mmss(ini)} {'Intro' if cap == 0 else caps[cap]}")
    # tempo de cada palavra do texto pelos tokens da voz (casamento sequencial); senão, proporcional
    toks = pal.get(f'{i:02d}', [])
    palavras = texto.split(); tempos = []; j = 0
    for w in palavras:
        while j < len(toks) and not norm(toks[j]['t']) and norm(w):
            j += 1
        if j < len(toks) and norm(w) and norm(toks[j]['t']).startswith(norm(w)[:3]):
            tempos.append((toks[j]['ini'], toks[j]['fim'])); j += 1
        else:
            tempos.append(None)
    blocos, b = [], []
    for n, w in enumerate(palavras):
        b.append(n)
        if len(b) >= 7 or (len(b) >= 3 and re.search(r'[.?!:,]$', w)):
            blocos.append(b); b = []
    if b: blocos.append(b)
    total = len(palavras)
    for bl in blocos:
        a = tempos[bl[0]][0] if tempos[bl[0]] else d * bl[0] / total
        z = tempos[bl[-1]][1] if tempos[bl[-1]] else d * (bl[-1] + 1) / total
        out.append(f"{k}\n{ts(ini + a)} --> {ts(ini + max(z, a + 0.6))}\n{' '.join(palavras[x] for x in bl)}\n"); k += 1
    cur += round(d * FPS) + round((0.8 if novo and i > 0 else 0.55) * FPS); ult = cap
open(sys.argv[1], 'w').write('\n'.join(out))
print('\n'.join(capitulos)); print('total', mmss((cur + 60) / FPS))
