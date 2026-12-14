import asyncio, json, os, sys, edge_tts
sys.path.insert(0, os.path.dirname(__file__)); from plan import SEGS
D = os.path.join(os.path.dirname(__file__), '..', 'build', 'voz'); os.makedirs(D, exist_ok=True)
async def one(i, txt):
    mp3, js = f'{D}/{i:02d}.mp3', f'{D}/{i:02d}.json'
    if os.path.exists(mp3) and os.path.exists(js): return
    for k in range(10):
        try:
            com = edge_tts.Communicate(txt, 'en-US-AndrewNeural', rate='+6%', boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY'))
            a, w = bytearray(), []
            async for c in com.stream():
                if c['type'] == 'audio': a.extend(c['data'])
                elif c['type'] == 'WordBoundary': w.append({'word': c['text'], 'start': c['offset'] / 1e7, 'end': (c['offset'] + c['duration']) / 1e7})
            open(mp3, 'wb').write(a); json.dump(w, open(js, 'w')); print('ok', i); return
        except Exception as e: print('retry', e); await asyncio.sleep(3 + 2 * k)
async def main():
    for i, s in enumerate(SEGS): await one(i, s['text'])
asyncio.run(main())
