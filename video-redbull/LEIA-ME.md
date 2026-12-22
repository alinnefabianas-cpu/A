# Comercial conceito Red Bull (Remotion + Three.js)

Vídeo 9:16 (1080x1920, 20,8s). Ideia: "te dá asas" como um vídeo que só sobe. Começa cinza e pesado, a lata abre,
a cor volta e cada corte leva mais alto (altímetro) até a estratosfera, referência ao salto Red Bull Stratos (38.969 m, 14/10/2012).
Peça conceito, não oficial.

```bash
cd video-redbull
npm install
npm run audio    # monta voz.wav e efeitos.wav
npm run studio   # editor visual
npm run render   # exporta exportados/comercial-redbull.mp4
```

- `src/tempo.json`: cortes (na batida, 140 BPM), falas e golpes sonoros.
- `src/Lata.tsx`: lata 3D, rótulo desenhado em canvas, gotas, anel e asas.
- `src/RedBull.tsx`: cenas, textos, altímetro e transições.
- `public/audio/`: narração (ElevenLabs v4) e trilha (ElevenLabs Music v2.5) via Higgsfield; a trilha é abafada até a lata abrir.
- `public/touro.png`: touro extraído do ícone da marca em simple-icons.
