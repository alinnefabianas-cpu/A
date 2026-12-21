# Vídeo da aula 1.2: "Criando sua conta e conhecendo a tela"

Mesmo motor da aula 1.1 (Remotion + narração pt-BR + legendas palavra por palavra). `node_modules` é um link para o da aula 1.1: rode `npm install` lá antes.

- **Vídeo final:** `exportados/aula-1-2-conta-e-tela.mp4` (fora do Git, é grande demais)
- **Legendas:** `exportados/aula-1-2-legendas-PT.srt` · **Capa:** `exportados/capa-aula-1-2.jpg`
- **Roteiro falado:** `src/roteiro.json` · roteiro escrito: `../roteiros/1.2-conta-e-tela.md`
- **Telas de cadastro e interface:** ilustrativas, com visual próprio do curso. Não copiam o site do Claude nem do Google.

```bash
SSL_CERT_FILE=/root/.ccr/ca-bundle.crt python3 scripts/gerar-voz.py pt-BR-AntonioNeural +0%   # voz
node scripts/amostras.mjs 300,1300                # quadros de conferência
npm run render                                    # vídeo
python3 scripts/srt.py exportados/aula-1-2-legendas-PT.srt
node scripts/roteiro-md.mjs                        # atualiza o roteiro escrito
```
