"""Gera a narração (edge-tts, voz neural pt-BR) de cada trecho de src/roteiro.json.

Grava public/voz/NN.mp3, o tempo de cada palavra em src/palavras.json e a duração
de cada trecho em src/duracoes.json (o vídeo sincroniza animações e legenda com isso).
Uso:  SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 scripts/gerar-voz.py [voz] [velocidade] [--tudo]
"""
import asyncio, json, os, subprocess, sys
import edge_tts

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
VOZ = ARGS[0] if len(ARGS) > 0 else 'pt-BR-AntonioNeural'
RATE = ARGS[1] if len(ARGS) > 1 else '+6%'
PROXY = os.environ.get('HTTPS_PROXY') or None
trechos = json.load(open(os.path.join(RAIZ, 'src', 'roteiro.json'), encoding='utf-8'))

async def um(i, texto):
    com = edge_tts.Communicate(texto, VOZ, rate=RATE, boundary='WordBoundary', proxy=PROXY)
    audio, palavras = bytearray(), []
    async for c in com.stream():
        if c['type'] == 'audio':
            audio.extend(c['data'])
        elif c['type'] == 'WordBoundary':
            ini = c['offset'] / 1e7
            palavras.append({'t': c['text'], 'ini': round(ini, 3), 'fim': round(ini + c['duration'] / 1e7, 3)})
    open(os.path.join(RAIZ, 'public', 'voz', f'{i:02d}.mp3'), 'wb').write(audio)
    return palavras

def duracao(arq):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', arq]).decode().strip())

async def main():
    arq = os.path.join(RAIZ, 'src', 'palavras.json')
    try:
        tempos = {} if '--tudo' in sys.argv else json.load(open(arq))
    except Exception:
        tempos = {}
    for i, t in enumerate(trechos):
        k = f'{i:02d}'
        if k in tempos and tempos[k].get('texto') == t['texto'] and os.path.exists(os.path.join(RAIZ, 'public', 'voz', f'{k}.mp3')):
            continue
        for tentativa in range(8):
            try:
                tempos[k] = {'texto': t['texto'], 'palavras': await um(i, t['texto'])}
                print(f'✔ {k} ({len(tempos[k]["palavras"])} palavras)')
                break
            except Exception as e:
                print(f'  tentativa {tentativa + 1} falhou no {k}: {e}')
                await asyncio.sleep(3 + tentativa * 3)
        else:
            raise SystemExit(f'Falhou no trecho {k}')
        json.dump(tempos, open(arq, 'w'), ensure_ascii=False, indent=1)
    dur = {f'{i:02d}': round(duracao(os.path.join(RAIZ, 'public', 'voz', f'{i:02d}.mp3')), 3) for i in range(len(trechos))}
    json.dump(dur, open(os.path.join(RAIZ, 'src', 'duracoes.json'), 'w'), indent=1)
    print(f'{len(trechos)} trechos, {sum(dur.values()):.1f}s de narração')

asyncio.run(main())
