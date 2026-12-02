# Vídeo "How to Get Your First 1,000 Subscribers" (EN, 10:07)

Segundo vídeo da série sobre crescer no YouTube (o primeiro, sobre views e algoritmo, está em `../video-youtube-views`).
Mesmo motor: motion graphics em código (Remotion + SVG), narração neural grátis (edge-tts, `en-US-AndrewNeural`, +6%),
legenda palavra por palavra, trilha e efeitos sintetizados do zero.

## Arquivos prontos (`exportados/`)
- `first-1000-subscribers-EN.mp4` — vídeo final 1920x1080, 30 fps, áudio normalizado a -14 LUFS
- `thumb-first-1000-subs-1.jpg` e `thumb-first-1000-subs-2.jpg` — thumbnails 1280x720
- `first-1000-subscribers-captions-EN.srt` — legendas
- `SEO-first-1000-subscribers.md` — títulos, descrição, capítulos e tags

## Capítulos
Why people subscribe · Pick your lane · Your channel page · Videos that earn subs · How to ask · Start with search ·
Build a community · Shorts that convert · Mistakes that keep you stuck · Recap

## Como refazer
```bash
npm ci && pip install edge-tts
python3 scripts/gerar-voz.py en-US-AndrewNeural +6% && node scripts/medir-voz.mjs
node scripts/folha.mjs                     # 1 quadro por cena em out/folha
./node_modules/.bin/remotion render src/index.ts Video out/video.mp4
./node_modules/.bin/remotion still src/index.ts Thumb out/thumb.png --props='{"v":1}'
python3 scripts/srt.py exportados/first-1000-subscribers-captions-EN.srt
```

## Onde mexer
| Arquivo | O que controla |
|---|---|
| `src/roteiro.ts` | Roteiro (texto, destaques e cena de cada trecho, um por linha). |
| `src/cenas2.tsx` | Cenas novas deste vídeo: meta de inscritos, página do canal, Venn, conversão, tabela, tendência x evergreen, quando pedir inscrição, marca d'água, enquete, collab… |
| `src/cenas.tsx` | Cenas herdadas do primeiro vídeo (agora com textos, ícones e cores configuráveis). |
| `src/prims.tsx`, `src/Video.tsx`, `src/Thumb.tsx` | Elementos base, montagem e thumbnails. |
