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

## Segundo vídeo: "Desafio do gatinho" (31s)

"Quantas vezes o gatinho aparece nesse vídeo?" Resposta: **8**, contando só entre "Valendo!" e "Tempo!".
Um clipe na fileira (5–6,5s), uma peça que vira (7,4s), o canto de baixo no zoom (8,6s), o centro do zoom (9–10s),
o facho de luz (11,2s), o quadro na parede (12s), o flash no "não pisca" (14,6s) e o gato caindo (15–16s).

`npm run audio:desafio` e `npm run render:desafio`. Código em `src/Desafio.tsx`, tempos em `src/desafio.json`.
