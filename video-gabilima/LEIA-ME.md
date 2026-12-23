# Propaganda Gabi Lima – edição de vídeos (Remotion)

Vídeo 9:16 (1080x1920, 26,8s). O vídeo "se edita" na frente de quem assiste: começa bruto e cinza, a patinha do mascote
derruba da timeline o que sobra, a cor e o som são tratados e o toque final é "aquela lambida de capricho".

```bash
cd video-gabilima
npm install
npm run audio    # monta voz.wav e efeitos.wav
npm run studio   # editor visual
npm run render   # exporta exportados/propaganda-gabilima.mp4
```

- `src/marca.ts`: logo e mascote vetorizados a partir dos arquivos originais.
- `src/Mascote.tsx`: gato em camadas (cauda, corpo, cabeça), patinha e a logo que se escreve.
- `src/GabiLima.tsx`: cenas e textos. `src/tempo.json`: cortes (120 BPM), falas e efeitos.
- `public/audio/`: narração (ElevenLabs v4) e trilha (ElevenLabs Music v2.5), via Higgsfield.
