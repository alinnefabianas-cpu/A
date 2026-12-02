"""Imprime (JSON) um quadro por trecho: perto do fim da fala. Replica o cálculo de tempo de src/roteiro.ts."""
import json, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
linhas = [l for l in open(os.path.join(R, 'src/roteiro.ts')) if 'texto: "' in l]
dur = json.load(open(os.path.join(R, 'src/duracoes.json')))
FPS = 30; cur = round(0.4 * FPS); out = []; ult = None
for i, l in enumerate(linhas):
    cap = int(re.search(r'cap: (\d+)', l).group(1)); texto = re.search(r'texto: "(.*?)", destaque', l).group(1)
    seg = dur.get(f'{i:02d}', len(texto.split()) / 2.7 + 0.3)
    fala = round(seg * FPS)
    novo = i > 0 and cap != ult; ult = cap
    out.append(cur + round(fala * 0.9))
    cur += fala + round((0.8 if novo else 0.55) * FPS)
print(json.dumps(out))
