# Comercial conceito Uber (Remotion)

Vídeo 9:16 (1080x1920, 23,5s) com celular 3D, texto cinético e whip-pans, cortes na batida (120 BPM). Peça conceito, não oficial.

```bash
cd video-uber
npm install
npm run audio    # monta voz.wav e efeitos.wav
npm run studio   # editor visual
npm run render   # exporta exportados/comercial-uber.mp4
```

- `src/tempo.json`: cortes, posição de cada fala e efeitos.
- `src/Uber.tsx`: cenas e textos. `src/Celular.tsx`: aparelho 3D e telas (ilustrativas).
- `public/audio/narracao-original.mp3` (ElevenLabs v4) e `musica.mp3` (ElevenLabs Music v2.5), via Higgsfield.
