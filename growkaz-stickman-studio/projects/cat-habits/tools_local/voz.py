"""Gera a narração (edge-tts, en-US-AndrewNeural) por trecho, junta num voiceover único e escreve as palavras com tempo global."""
import asyncio, json, os, subprocess, sys, hashlib
H = lambda s: hashlib.md5(s.encode()).hexdigest()[:10]
import edge_tts
sys.path.insert(0, os.path.dirname(__file__))
from roteiro import S
VOZ, RATE = 'en-US-AndrewNeural', '-6%'
D = os.path.join(os.path.dirname(__file__), '..')
os.makedirs(f'{D}/voz', exist_ok=True)

async def um(i, txt):
    mp3 = f'{D}/voz/h_{H(txt)}.mp3'; js = f'{D}/voz/h_{H(txt)}.json'
    if os.path.exists(mp3) and os.path.exists(js): return
    for k in range(12):
        try:
            com = edge_tts.Communicate(txt, VOZ, rate=RATE, boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY'))
            audio, words = bytearray(), []
            async for c in com.stream():
                if c['type'] == 'audio': audio.extend(c['data'])
                elif c['type'] == 'WordBoundary': words.append({'word': c['text'], 'start': c['offset'] / 1e7, 'end': (c['offset'] + c['duration']) / 1e7})
            open(mp3, 'wb').write(audio); json.dump(words, open(js, 'w')); print('ok', i, flush=True); return
        except Exception as e:
            print('retry', i, e, flush=True); await asyncio.sleep(3 + k * 2)
    raise SystemExit(f'falhou {i}')

async def main():
    for i, s in enumerate(S): await um(i, s['text'])
asyncio.run(main())

# junta: silêncio inicial 0.4 s, pausa 0.55 s entre trechos (+0.5 s antes de capítulo novo)
dur = lambda p: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
t, partes, palavras, segs = 0.4, [], [], []
lista = open(f'{D}/voz/lista.txt', 'w')
def sil(sec, nome):
    p = f'{D}/voz/{nome}.wav'
    if not os.path.exists(p): subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(sec), p], check=True)
    lista.write(f"file '{p}'\n")
sil(0.4, 'sil040')
for i, s in enumerate(S):
    if i and s['cap'] != S[i - 1]['cap']: sil(0.5, 'sil050'); t += 0.5
    wav = f'{D}/voz/{i:02d}.wav'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/voz/h_{H(s["text"])}.mp3', '-ar', '24000', '-ac', '1', wav], check=True)
    d = dur(wav); lista.write(f"file '{wav}'\n")
    ws = json.load(open(f'{D}/voz/h_{H(s["text"])}.json'))
    segs.append({'i': i, 'start': round(t, 3), 'end': round(t + d, 3)})
    for w in ws: palavras.append({'word': w['word'], 'start': round(t + w['start'], 3), 'end': round(t + w['end'], 3), 'seg': i})
    t += d; sil(0.55, 'sil055'); t += 0.55
lista.close()
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{D}/voz/lista.txt', '-c:a', 'libmp3lame', '-b:a', '160k', f'{D}/input/voiceover.mp3'], check=True)
json.dump({'words': [{k: w[k] for k in ('word', 'start', 'end')} for w in palavras]}, open(f'{D}/input/script.json', 'w'))
json.dump({'segs': segs, 'words': palavras}, open(f'{D}/voz/tempos.json', 'w'))
print('total', round(t, 2), 's', len(palavras), 'palavras')
