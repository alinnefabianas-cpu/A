# Why Does Your Cat Climb On You? — vídeo longo no estilo GrowKaz Stickman (EN, ~10:05)

- `why-cats-climb-on-you-stickman-EN.mp4` — vídeo final 1920x1080 com música, efeitos e narração
- `thumb-cat-climb-A.jpg` / `-B.jpg` — thumbnails
- `cat-climb-captions-EN.srt` — legendas
- `SEO-cat-climb.md` — SEO

Feito com o plugin GrowKaz Stickman (estúdio em `growkaz-stickman-studio/`), estilo de cor "sakura".
Roteiro + plano de cenas: `tools_local/roteiro.py` · narração: `tools_local/voz.py` · plano de planos: `tools_local/build_shots.py`
Cenas: `scenes/shots/auto.js`, cenários `scenes/sets/home.js`, gato stickman `scenes/_cat.js`.
Render: `node render.mjs --project projects/cat-climb --workers 4` → `python3 audio/mix.py --project projects/cat-climb`
