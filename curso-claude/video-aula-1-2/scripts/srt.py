"""Gera legendas .srt da narração (src/roteiro.json + palavras.json + duracoes.json).
Uso: python3 scripts/srt.py exportados/legendas.srt"""
import json, math, sys
r = json.load(open('src/roteiro.json')); p = json.load(open('src/palavras.json')); d = json.load(open('src/duracoes.json'))
def ts(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); se, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{se:02d},{ms:03d}"
out, t0, n = [], 0.0, 1
for i in range(len(r)):
    k = f"{i:02d}"; frames = math.ceil(d[k] * 30) + 22; base = t0 + 8 / 30
    resto, ws = r[i]['texto'], []
    for w in p[k]['palavras']:
        j = resto.find(w['t'])
        if j < 0: ws.append(w); continue
        dep = resto[j + len(w['t']):]; pont = ''
        while dep and dep[0] in '.,:;!?': pont += dep[0]; dep = dep[1:]
        ws.append({**w, 't': w['t'] + pont}); resto = dep
    bloco = []
    for a, w in enumerate(ws):
        bloco.append(w); nx = ws[a + 1] if a + 1 < len(ws) else None
        if len(bloco) >= 7 or not nx or nx['ini'] - w['fim'] > 0.25:
            out.append(f"{n}\n{ts(base + bloco[0]['ini'])} --> {ts(base + bloco[-1]['fim'] + 0.1)}\n{' '.join(x['t'] for x in bloco)}\n"); n += 1; bloco = []
    t0 += frames / 30
open(sys.argv[1], 'w').write('\n'.join(out)); print(n - 1, 'legendas →', sys.argv[1])
