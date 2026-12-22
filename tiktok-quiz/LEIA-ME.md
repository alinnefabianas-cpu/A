# Quiz para TikTok (inglês, 1080x1920)

Vídeos prontos em `out/`; perguntas dos episódios anteriores em `episodes/`.

Novo episódio: edite `quiz.json` (bandeiras = código do país com 2 letras, emojis, respostas e falas), depois:

    npm install && ./make.sh quiz-03

Narração (Kokoro, local) e trilha (sintetizada em `audio.py`) são geradas aqui, sem créditos nem música de terceiros.
`render.mjs` usa o Playwright pré-instalado em `/opt/node22`.
