# Baixa um modelo do Poly Haven (glTF + arquivos incluídos) para pasta/<id>/
import json, sys, pathlib, urllib.request
UA = {'User-Agent': 'video-renderer/1.0'}
def get(url): return urllib.request.urlopen(urllib.request.Request(url, headers=UA)).read()
aid, res, dest = sys.argv[1], sys.argv[2], pathlib.Path(sys.argv[3])
info = json.loads(get(f'https://api.polyhaven.com/files/{aid}'))
g = info['gltf'][res]['gltf']
out = dest / aid; out.mkdir(parents=True, exist_ok=True)
(out / g['url'].split('/')[-1]).write_bytes(get(g['url']))
for rel, meta in g.get('include', {}).items():
    p = out / rel; p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(get(meta['url']))
print(out / g['url'].split('/')[-1])
