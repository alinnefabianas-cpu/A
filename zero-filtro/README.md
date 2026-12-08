# 🃏 Zero Filtro

Jogo de cartas de festa **+16**, com humor ácido, absurdo e de péssimo gosto. Uma carta preta faz a pergunta, cada jogador responde em segredo com uma carta branca, o juiz escolhe a mais engraçada. Nome, cartas e visual são originais.

- **Modo presencial:** todos num celular só, passando de mão em mão (com tela de "passe o celular para…" para ninguém espiar).
- **Modo online:** cada um no seu celular. Sala com código de 4 letras, link e QR code. Sincronização em tempo real.
- 125 cartas pretas e 253 cartas brancas em `shared/cards.ts`.

## Como rodar no seu computador

Requer **Node.js 22.13 ou mais novo** (https://nodejs.org).

```bash
cd zero-filtro
npm install
npm run dev
```

Abra http://localhost:5173. Para testar o online com amigos na mesma rede Wi-Fi, use o endereço "Network" que o Vite mostra no terminal (ex.: `http://192.168.0.10:5173`).

Versão de produção (um único servidor na porta 3001, que serve o site e o tempo real):

```bash
npm run build
npm start          # http://localhost:3001
```

Testes automáticos (motor do jogo + partida online real com 4 clientes, quedas, reconexão e troca de juiz):

```bash
npm test
```

## Publicar na internet (para jogar pelo celular)

O jogo é um único servidor Node (site + Socket.IO + banco SQLite). Não precisa de Supabase nem de conta em banco de dados externo. Qualquer serviço que rode Node com WebSocket funciona.

### Opção 1: Render (grátis, mais fácil)

1. Suba este repositório para o GitHub.
2. Em https://render.com, crie uma conta, clique em **New → Blueprint** e escolha o repositório. O arquivo `render.yaml` (na raiz do repositório) já configura tudo.
   - Sem Blueprint: **New → Web Service**, *Root Directory* `zero-filtro`, *Build Command* `npm ci --include=dev && npm run build`, *Start Command* `npm start`.
3. Ao terminar, você recebe um endereço tipo `https://zero-filtro.onrender.com`. Mande para os amigos.

Atenção no plano grátis do Render: o servidor "dorme" após 15 min sem uso (o primeiro acesso demora ~1 min para acordar) e o disco é apagado a cada reinício, então salas abertas somem quando ele reinicia. Para partidas casuais isso não atrapalha. Para salas persistentes, use um plano pago com *Persistent Disk* montado em `/data` e a variável `DATA_DIR=/data`.

### Opção 2: Railway / Fly.io / VPS (Docker)

Há um `Dockerfile` pronto:

```bash
docker build -t zero-filtro .
docker run -p 3001:3001 -v zf-data:/data zero-filtro
```

No Railway: *New Project → Deploy from GitHub*, *Root Directory* `zero-filtro`; ele detecta o Dockerfile. Adicione um volume em `/data` para o banco persistir.

## Painel de números e cartas sugeridas

Abra `https://SEU-ENDERECO/painel` e entre com a senha definida na variável `ADMIN_PASSWORD` do servidor (no Render: serviço → **Environment**). O painel mostra acessos, visitantes, partidas criadas e finalizadas por modo (online e presencial), salas abertas agora, e as cartas que os jogadores sugeriram, com botões para aprovar ou recusar. Os números são anônimos (nenhum nome é guardado).

## App de iPhone (App Store)

A pasta `ios/` tem o projeto do app (Capacitor). Para gerar e enviar para a Apple você precisa de um Mac com Xcode e de uma conta Apple Developer. O passo a passo completo, com os textos da loja prontos, está em **[APP-STORE.md](APP-STORE.md)**. Resumo:

```bash
VITE_SERVER_URL=https://SEU-ENDERECO npm run build:ios   # monta o app apontando para o servidor
npx cap open ios                                         # abre no Xcode
```

Ícone e capturas de tela para a loja ficam em `app-store/`. A política de privacidade fica em `public/privacidade.html` (publicada junto com o servidor).

## Como funciona

| Pasta | O que tem |
| --- | --- |
| `shared/engine.ts` | Motor do jogo (regras, baralho, rodadas, juiz, pontuação). Usado pelo servidor **e** pelo modo presencial. |
| `shared/cards.ts` | Banco de cartas. Adicione novas sempre **no final** da lista. |
| `server/` | Express + Socket.IO. O servidor é a autoridade: cada jogador recebe só a própria mão; as cartas jogadas chegam anônimas até o juiz decidir. |
| `server/db.ts` | SQLite (módulo nativo do Node). Salva o estado de cada sala e o histórico de partidas encerradas. |
| `src/` | React + TypeScript + Tailwind CSS. |

Regras implementadas: 3 a 10 jogadores; 7 cartas na mão com reposição automática e 3 cartas renovadas por rodada (a jogada mais as mais antigas; o juiz troca as 3 mais antigas); juiz não joga e muda a cada rodada; 1 ponto por vitória; meta de pontos configurável (3, 5, 7, 10, 15); anfitrião controla início, reinício, volta ao lobby, remoção de jogadores e pode passar a vez do juiz; troca de mão custando 1 ponto (opcional); jogador pode desfazer a jogada antes de todos jogarem.

Quedas e reconexão: a sessão fica salva no aparelho. Recarregar a página, perder o sinal ou bloquear a tela reconecta sozinho na mesma sala, com a mesma mão. Quem cai por mais de 15 s deixa de travar a rodada; juiz ausente por 45 s é substituído; anfitrião ausente por 30 s passa a coroa para outro jogador. Quem sai pelo botão "Sair" tem as cartas devolvidas e a partida continua (com menos de 2 jogadores ela termina).

Variáveis de ambiente opcionais: `PORT` (padrão 3001), `DATA_DIR` (padrão `./data`), `AWAY_AFTER_MS`, `JUDGE_TIMEOUT_MS`, `HOST_TIMEOUT_MS`.
