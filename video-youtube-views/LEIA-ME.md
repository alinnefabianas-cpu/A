# Vídeo "How to Get More Views on YouTube" (EN, 10:16)

Vídeo explicativo de 10 minutos, em inglês, ensinando a ganhar mais views no YouTube. Motion graphics 100% em código
(Remotion + SVG), narração neural grátis (edge-tts, voz `en-US-AndrewNeural`, +6%), legenda palavra por palavra
sincronizada com a voz, trilha e efeitos sintetizados do zero (sem material de terceiros).

## Arquivos prontos (`exportados/`)
- `how-to-get-more-views-EN.mp4` — vídeo final 1920x1080, 30 fps
- `thumb-more-views-1.jpg` (recomendada) e `thumb-more-views-2.jpg` — thumbnails 1280x720
- `how-to-get-more-views-captions-EN.srt` — legendas
- `SEO-how-to-get-more-views.md` — títulos, descrição, capítulos e tags

## Capítulos
Intro · How the algorithm thinks · The right idea · Titles that get clicks · The thumbnail · The first 30 seconds ·
Keep them watching · Reading your numbers · Consistency · Recap

## Como refazer
```bash
cd video-youtube-views
npm ci && pip install edge-tts
python3 scripts/gerar-voz.py en-US-AndrewNeural +6%   # narração (public/voz) + tempos das palavras
node scripts/medir-voz.mjs                             # durações → src/duracoes.json
python3 scripts/gerar-audio.py                          # trilha + whoosh + pop (public/audio)
node scripts/folha.mjs                                  # 1 quadro por cena em out/folha (revisão)
./node_modules/.bin/remotion render src/index.ts Video out/video.mp4
./node_modules/.bin/remotion still src/index.ts Thumb out/thumb.png --props='{"v":1}'
python3 scripts/srt.py exportados/how-to-get-more-views-captions-EN.srt
```

## Onde mexer
| Arquivo | O que controla |
|---|---|
| `src/roteiro.ts` | Roteiro completo: texto de cada trecho, palavras destacadas na legenda e a cena (`v`). `w` = palavra que faz o elemento entrar. Um trecho por linha. |
| `src/cenas.tsx` | As 47 animações (feed, busca, gráfico de retenção, funil de CTR, painel do Studio, teste A/B, calendário…). |
| `src/prims.tsx` | Cores, fontes, ícones, thumbnails/cards de vídeo desenhados, cursor. |
| `src/Video.tsx` | Montagem: fundo, selo do capítulo, legenda, barra de progresso, áudio. |
| `src/Thumb.tsx` | As duas thumbnails. |

Para trocar uma fala: edite o texto em `roteiro.ts`, apague `public/voz/NN.mp3` e rode de novo `gerar-voz.py` e `medir-voz.mjs`.
