# Baixa mapas 1k (diff, nor_gl, rough) de uma textura do Poly Haven
import json, sys, pathlib, urllib.request
UA = {'User-Agent': 'video-renderer/1.0'}
def get(url): return urllib.request.urlopen(urllib.request.Request(url, headers=UA)).read()
aid, dest = sys.argv[1], pathlib.Path(sys.argv[2]); out = dest / aid; out.mkdir(parents=True, exist_ok=True)
info = json.loads(get(f'https://api.polyhaven.com/files/{aid}'))
for key, nome in [('Diffuse', 'diff'), ('nor_gl', 'nor'), ('Rough', 'rough')]:
    if key in info:
        u = info[key]['1k']['jpg']['url']; (out / f'{nome}.jpg').write_bytes(get(u))
print(out)
