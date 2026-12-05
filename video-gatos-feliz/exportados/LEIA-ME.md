# How to Make Your Cat Happy — vídeo longo kawaii (EN, ~10:21)

- `happy-cat-kawaii-EN.mp4` — vídeo final 1920x1080
- `thumb-happy-cat-A.jpg` / `-B.jpg` — thumbnails
- `happy-cat-captions-EN.srt` — legendas
- `SEO-happy-cat.md` — SEO

Setup: npm ci && pip install edge-tts && node scripts/gerar-audio.mjs 240
Narração: python3 scripts/gerar-voz.py en-US-AndrewNeural -8% --tudo && node scripts/medir-voz.mjs
Render: ./node_modules/.bin/remotion render src/index.ts Video out/video.mp4
