"""Sintetiza do zero a trilha (lo-fi leve, 96 BPM, loop) e os efeitos whoosh/pop. Sem samples externos.
Uso: python3 scripts/gerar-audio.py"""
import os, wave
import numpy as np

SR = 44100
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'audio')
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)

def salvar(nome, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    st = np.stack([x, x], 1) if x.ndim == 1 else x
    with wave.open(os.path.join(OUT, nome), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())
    print('✔', nome, f'{len(st)/SR:.1f}s')

def lp(x, a):
    y = np.empty_like(x); p = 0.0
    for i, v in enumerate(x):
        p += a * (v - p); y[i] = p
    return y

hz = lambda m: 440 * 2 ** ((m - 69) / 12)
BPM = 96; beat = 60 / BPM; bar = beat * 4
# Cmaj9 - Am9 - Fmaj7 - G6, 1 compasso cada, 8 compassos
acordes = [[48, 55, 59, 62, 64], [45, 52, 55, 59, 60], [41, 48, 52, 57, 60], [43, 50, 55, 59, 64]]
N = int(bar * 16 * SR)
t = np.arange(N) / SR
mus = np.zeros(N)

def nota(m, ini, dur, vol, brilho=3):
    i0 = int(ini * SR); n = int(dur * SR)
    tt = np.arange(n) / SR
    env = np.exp(-tt * 1.6) * np.minimum(1, tt / 0.01)
    f = hz(m)
    s = sum(np.sin(2 * np.pi * f * k * tt + 0.3 * np.sin(2 * np.pi * 5 * tt)) / k ** brilho for k in (1, 2, 3, 4))
    seg = s * env * vol
    fim = min(N, i0 + n)
    mus[i0:fim] += seg[: fim - i0]

for c in range(16):
    ac = acordes[c % 4]; ini = c * bar
    for j, m in enumerate(ac[1:]):
        nota(m + 12, ini + j * 0.025, bar * 0.95, 0.16)          # acorde (piano elétrico)
        nota(m + 12, ini + beat * 2.5 + j * 0.02, bar * 0.45, 0.07)
    nota(ac[0] - 12, ini, bar * 0.9, 0.5, brilho=6)             # baixo
    nota(ac[0] - 5, ini + beat * 2, bar * 0.45, 0.3, brilho=6)
    for k, m in enumerate([ac[3] + 24, ac[4] + 24, ac[2] + 24]):  # melodiazinha
        if (c + k) % (2 if c < 8 else 3) == 0 and not (c % 8 == 7 and k == 2):
            nota(m + (2 if c >= 8 and k == 1 else 0), ini + beat * (1 + k * (1.0 if c < 8 else 0.75)), beat * 1.2, 0.05, brilho=2)

# bateria macia
kick = lambda n: np.sin(2 * np.pi * (50 + 90 * np.exp(-np.arange(n) / SR * 30)) * np.arange(n) / SR) * np.exp(-np.arange(n) / SR * 9)
hat = lambda n: np.diff(rng.standard_normal(n + 1)) * np.exp(-np.arange(n) / SR * 60)
snare = lambda n: (rng.standard_normal(n) * 0.6 + np.sin(2 * np.pi * 190 * np.arange(n) / SR)) * np.exp(-np.arange(n) / SR * 18)
nb = int(0.35 * SR)
for b in range(64):
    i = int(b * beat * SR)
    if b % 4 in (0, 2) or (b % 8 == 7):
        mus[i:i + nb] += kick(nb)[: N - i] * 0.55
    if b % 4 in (1, 3):
        mus[i:i + nb] += lp(snare(nb), 0.25)[: N - i] * 0.12
    for h in (0, 0.5):
        j = int((b + h) * beat * SR)
        mus[j:j + nb] += hat(nb)[: N - j] * (0.05 if h else 0.035)

mus = lp(mus, 0.35)
# leve chiado de vinil
mus += lp(rng.standard_normal(N), 0.05) * 0.004
salvar('trilha.wav', mus)

# whoosh
n = int(0.7 * SR); tt = np.arange(n) / SR
env = np.sin(np.pi * tt / 0.7) ** 2
ruido = rng.standard_normal(n)
a = 0.02 + 0.25 * env
wh = np.empty(n); p = 0.0
for i in range(n):
    p += a[i] * (ruido[i] - p); wh[i] = p
salvar('whoosh.wav', wh * env)

# pop
n = int(0.18 * SR); tt = np.arange(n) / SR
salvar('pop.wav', np.sin(2 * np.pi * (300 + 900 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 28))
