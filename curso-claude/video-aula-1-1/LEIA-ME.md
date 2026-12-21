# Vídeo da aula 1.1: "O que é o Claude"

Videoaula gerada por código (Remotion): narração em pt-BR, legendas sincronizadas palavra por palavra e motion graphics.

- **Vídeo final:** `exportados/aula-1-1-o-que-e-o-claude.mp4` (1920×1080, 30 fps, ~10 min, ~156 MB). **Fica fora do Git** (passa do limite de 100 MB do GitHub): guarde no Drive ou na plataforma de venda.
- **Roteiro falado:** `src/roteiro.json`, um trecho por cena. Mudou o texto? Rode a voz de novo: só os trechos alterados são refeitos.
- **Cenas e animações:** `src/cenas.tsx`. Cada animação dispara na palavra em que é falada (`quando(i, 'palavra')`).
- **Interface de chat:** `src/Chat.tsx`. É uma **interface ilustrativa, com visual próprio do curso**. Ela mostra o mesmo layout funcional do Claude (caixa de mensagem, botão de anexar, lista de conversas e nova conversa) sem copiar as cores, o logo ou o estilo dele.
- **Trilha:** `public/trilha.mp3`, um pad sintetizado com ffmpeg, sem direitos autorais.

## Comandos

```bash
npm install
SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 scripts/gerar-voz.py   # voz (padrão pt-BR-AntonioNeural, +6%)
SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 scripts/gerar-voz.py pt-BR-FranciscaNeural +6% --tudo   # voz feminina
node scripts/amostras.mjs 300,1300,2900          # quadros de conferência em out/amostras
npm run render                                    # vídeo completo em out/aula-1-1.mp4
```

## Observação sobre a voz

A narração usa vozes neurais gratuitas da Microsoft (edge-tts). Antes de vender, confira se os termos dessas vozes permitem uso comercial, ou troque por uma voz com licença comercial (ElevenLabs, Higgsfield) ou pela sua própria voz.
