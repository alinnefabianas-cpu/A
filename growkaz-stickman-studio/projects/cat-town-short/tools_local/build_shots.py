"""Monta story/shots.json a partir do roteiro (specs) + tempos reais das palavras."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from roteiro import S
D = os.path.join(os.path.dirname(__file__), '..')
T = json.load(open(f'{D}/voz/tempos.json')); W = T['words']
cfg = json.load(open(f'{D}/config.json')); DUR = round(cfg['duration'] + 1.5, 3)
bywseg = {}
for w in W: bywseg.setdefault(w['seg'], []).append(w)
SPLITTABLE = {'room', 'wild'}
MUSIC = {0: ('playful', 0.5), 1: ('playful', 0.45), 2: ('tension', 0.5), 3: ('calm', 0.4), 4: ('mystery', 0.5), 5: ('triumph', 0.55), 6: ('hopeful', 0.45), 7: ('triumph', 0.5)}
AMB = {'bedroom': ('roomtone', -28), 'living': ('roomtone', -28), 'office': ('hum', -30), 'lab': ('hum', -30), 'wild': ('wind', -26)}

def cut_points(ws, n):
    """índices de palavra onde começar cada uma das n partes (prefere fim de frase/vírgula)."""
    if n <= 1: return [0]
    pts, L = [0], len(ws)
    for k in range(1, n):
        ideal = round(L * k / n); best, bs = ideal, 99
        for j in range(max(pts[-1] + 2, ideal - 5), min(L - 2, ideal + 5) + 1):
            prev = ws[j - 1]['word']; score = abs(j - ideal) - (6 if re.search(r'[.?!]$', prev) else 3 if re.search(r'[,:;]$', prev) else 0)
            if score < bs: best, bs = j, score
        pts.append(max(pts[-1] + 1, min(L - 1, best)))
    return pts

shots = []
for i, seg in enumerate(S):
    ws = bywseg[i]; specs = seg['specs']; pts = cut_points(ws, len(specs))
    for k, sp in enumerate(specs):
        a = ws[pts[k]]; b = ws[(pts[k + 1] - 1) if k + 1 < len(pts) else -1]
        start = max(0.0, a['start'] - 0.15)
        parts = [(start, sp, a, b)]
        # divide planos longos em cortes com enquadramento alternado
        ws_part = ws[pts[k]:(pts[k + 1] if k + 1 < len(pts) else len(ws))]
        span = b['end'] - start
        if sp['tpl'] in SPLITTABLE and span > 2.8 and len(ws_part) > 4:
            n = min(4, int(span // 1.8) + 1); sub = cut_points(ws_part, n)
            parts = []
            for j in range(n):
                spj = dict(sp, alt=(j % 2 == 1), cut=j)
                if False:
                    spj = {'tpl': 'catface', 'set': sp.get('set', 'living'), 'expr': {'sleepy': 'sleepy', 'happy': 'happy', 'blink': 'blink'}.get((sp.get('cat') or {}).get('expr', ''), ['blink', 'happy', 'open', 'smug'][i % 4]), 'alt': True}
                elif j % 2 == 1 and sp['tpl'] == 'room':
                    spj = dict(sp, cam={'push': 'pushClose', 'pushClose': 'left', 'left': 'right', 'right': 'pushClose', 'pull': 'pushClose', 'up': 'pushClose'}.get(sp.get('cam', 'push'), 'pushClose'), alt=True)
                elif j == 1 and sp['tpl'] == 'room' and sp.get('doc'):
                    spj = {'tpl': 'bigface', 'set': 'lab', 'who': 'doc', 'expr': 'smile', 'alt': True}
                elif j == 1 and sp['tpl'] == 'room' and n >= 3 and sp.get('human'):
                    spj = {'tpl': 'bigface', 'set': sp.get('set', 'living'), 'expr': sp['human'].get('expr', 'neutral'), 'alt': True}
                parts.append((max(0.0, ws_part[sub[j]]['start'] - 0.15), spj, ws_part[sub[j]], None))
        for st, spp, wa, _ in parts:
            shots.append({'start': round(st, 3), 'line': None, 'params': spp, 'cap': seg['cap'], 'seg': i})
shots.sort(key=lambda s: s['start'])
shots[0]['start'] = 0.0
out = []
for j, s in enumerate(shots):
    end = shots[j + 1]['start'] if j + 1 < len(shots) else DUR
    P = s['params']; tpl = P['tpl']
    words = [w['word'] for w in W if s['start'] <= w['start'] < end]
    sh = {'id': f's{j + 1:03d}', 'start': s['start'], 'end': round(end, 3), 'line': ' '.join(words), 'scene': f"{tpl} {P.get('set', '')} {P.get('diagram', '')} {(P.get('cat') or {}).get('mode', '')}".strip(),
          'set': P.get('set'), 'bars': P.get('bars'), 'in': {'type': 'cut'}, 'sfx': [], 'params': P}
    prevcap = out[-1]['_cap'] if out else -1
    if tpl == 'chapter': sh['in'] = {'type': 'dip', 'dur': 0.5}; sh['bars'] = P.get('bars') or 'scope'; sh['sfx'].append({'at': 0.2, 'name': 'shimmer', 'gain': -12})
    elif tpl == 'title': sh['in'] = {'type': 'fade', 'dur': 0.6}; sh['bars'] = 'scope'; sh['captions'] = False; sh['sfx'].append({'at': 0.1, 'name': 'stinger', 'gain': -8})
    elif tpl == 'cover': sh['in'] = {'type': 'cut'}; sh['bars'] = 'none'; sh['captions'] = False; sh['sfx'].append({'at': 0.0, 'name': 'impact', 'gain': -8}); sh['sfx'].append({'at': 0.3, 'name': 'shimmer', 'gain': -12})
    elif tpl == 'end': sh['in'] = {'type': 'fade', 'dur': 0.6}; sh['bars'] = 'none'; sh['captions'] = False
    elif P.get('fx') == 'freeze': sh['in'] = {'type': 'flash', 'dur': 0.35}; sh['bars'] = 'scope'; sh['sfx'].append({'at': 0.0, 'name': 'freeze', 'gain': -6})
    elif tpl in ('bp', 'data'): sh['in'] = {'type': 'zoom', 'dur': 0.4} if out and out[-1]['params']['tpl'] not in ('bp', 'data') else {'type': 'cut'}; sh['bars'] = 'none'; sh['sfx'].append({'at': 0.4, 'name': 'blip', 'gain': -14})
    if out and tpl not in ('chapter', 'title', 'end', 'cover'): sh['sfx'].append({'at': 0.0, 'name': 'swish', 'gain': -18})
    if P.get('ov'): sh['sfx'].append({'at': 0.5, 'name': 'pop', 'gain': -14})
    if P.get('stamp'): sh['sfx'].append({'at': max(0.2, (end - s['start']) * 0.6), 'name': 'impact', 'gain': -6})
    cm = (P.get('cat') or {}).get('mode', '')
    if cm in ('lapArrive', 'shoulderClimb'): sh['sfx'].append({'at': 0.4, 'name': 'swish', 'gain': -12})
    if P.get('fx') == 'hearts': sh['sfx'].append({'at': 0.3, 'name': 'shimmer', 'gain': -16})
    if tpl in ('room', 'wild') and P.get('set', 'wild') in AMB: n, gdb = AMB[P.get('set') or 'wild']; sh['amb'] = {'name': n, 'gain': gdb}
    dur = end - s['start']
    if tpl == 'street' and P.get('own') and not P.get('claimed') and any(c.get('enter') for c in P.get('cats', [])): sh['sfx'].append({'at': round(min(dur * 0.55, 1.1), 2), 'name': 'shimmer', 'gain': -10}); sh['sfx'].append({'at': round(min(dur * 0.55, 1.1) + 0.15, 2), 'name': 'pop', 'gain': -10})
    if tpl in ('street', 'tower', 'perch'): sh['amb'] = {'name': 'wind', 'gain': -30}
    if tpl == 'townmap': sh['sfx'].append({'at': 0.3, 'name': 'blip', 'gain': -14})
    if tpl == 'perch': sh['sfx'].append({'at': round(dur * 0.62, 2), 'name': 'shimmer', 'gain': -8})
    if tpl == 'townface' and P.get('gold'): sh['sfx'].append({'at': 0.05, 'name': 'impact', 'gain': -8}); sh['sfx'].append({'at': 0.2, 'name': 'shimmer', 'gain': -10})
    sh['_cap'] = s['cap']; out.append(sh)
music = []
for sh in out:
    m, it = MUSIC[sh['_cap']]
    if music and music[-1]['mood'] == m and abs(music[-1]['intensity'] - it) < 1e-6: music[-1]['end'] = sh['end']
    else: music.append({'start': sh['start'], 'end': sh['end'], 'mood': m, 'intensity': it})
for sh in out: del sh['_cap']
story = {'title': cfg['title'], 'duration': DUR, 'shots': out, 'music': music, 'sfx': []}
json.dump(story, open(f'{D}/story/shots.json', 'w'), indent=1)
lens = sorted(s['end'] - s['start'] for s in out)
print(len(out), 'shots; median', round(lens[len(lens) // 2], 2), 's; max', round(lens[-1], 2), '; per min', round(len(out) / (DUR / 60), 1))
