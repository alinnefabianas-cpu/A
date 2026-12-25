# "Every time someone says your name, you grow" (história 3D em blocos, inglês, 1:24)

História, personagens (Pip, Mia, Duke), trilha e efeitos originais. Animado em three.js, sem gastar créditos.

## Para postar
**Legenda (TikTok / Reels / Shorts):**
> In this town, every time someone says your name… you GROW 😨 whatever you do, don't comment "Pip"

**Hashtags:** #inthistown #storytime #animation #3danimation #fyp

**Comentário para fixar:** `he's already taller than the mountain. stop saying it.`

Marque o conteúdo como **gerado por IA** se a plataforma pedir (a voz é sintética).

## Refazer
```bash
npm install && pip install edge-tts numpy      # precisa também de ffmpeg e playwright
python3 scripts/voz.py              # roteiro + vozes + tempo de cada palavra
node scripts/render.mjs folha       # folha de conferência (rápido) e lista de cortes
python3 scripts/som.py              # trilha + efeitos + mixagem
node scripts/render.mjs video 1080  # ~5 min, gera dist/mudo.mp4
ffmpeg -i dist/mudo.mp4 -i dist/som.wav -c:v libx264 -crf 20 -af loudnorm=I=-14:TP=-1.5 -c:a aac -b:a 192k -movflags +faststart exportados/name-grow.mp4
```
