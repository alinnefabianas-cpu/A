# Como publicar o Zero Filtro na App Store

O jogo já está empacotado como app de iPhone (pasta `ios/`, feita com o Capacitor). Os passos finais precisam ser feitos por você, porque a Apple exige um Mac e a sua conta de desenvolvedor.

## O que você precisa

1. **Um Mac** com o **Xcode** atualizado (grátis na Mac App Store).
2. **Conta no Apple Developer Program**: US$ 99 por ano, em https://developer.apple.com/programs/. A aprovação da conta pode levar alguns dias.
3. **O servidor publicado** (Render, veja o `README.md`), se você quiser o modo online no app. Sem servidor, o app sai só com o modo presencial.
4. **Node.js 22.13 ou mais novo** no Mac (https://nodejs.org).

## Passo 1: publicar o servidor e a política de privacidade

1. Abra `public/privacidade.html` e troque `[coloque aqui o seu e-mail de contato]` pelo seu e-mail de suporte.
2. Publique no Render (passo a passo no `README.md`). Você vai ter um endereço como `https://zero-filtro.onrender.com`.
3. Confira que abre: `https://SEU-ENDERECO/privacidade.html`. Esse é o link de política de privacidade que a Apple pede.

> No plano grátis do Render o servidor "dorme" e leva ~1 minuto para acordar. Para um app na loja, vale usar um plano pago (a partir de US$ 7/mês), senão o primeiro jogador do dia espera.

## Passo 2: montar o app no Mac

No Terminal do Mac:

```bash
git clone https://github.com/alinnefabianas-cpu/a.git
cd a
git checkout claude/online-card-game-paiies
cd zero-filtro
npm install
```

Escolha o **identificador do app** (Bundle ID), algo como `com.seunome.zerofiltro`. Ele é único no mundo e não muda depois de publicado. Troque `com.zerofiltro.app` por ele em `capacitor.config.json`.

Monte o app apontando para o seu servidor (precisa ser `https://`):

```bash
VITE_SERVER_URL=https://SEU-ENDERECO npm run build:ios
npx cap open ios
```

Isso abre o projeto no Xcode.

## Passo 3: no Xcode

1. Clique em **App** (ícone azul na coluna da esquerda) → aba **Signing & Capabilities**.
2. Marque **Automatically manage signing** e escolha o seu **Team** (a conta de desenvolvedor).
3. Em **Bundle Identifier**, coloque o mesmo identificador do passo 2.
4. Teste: escolha um simulador de iPhone no topo e clique ▶. Se tiver um iPhone, conecte no cabo e rode nele também.
5. Na aba **General**, confira **Version** (ex.: 1.0) e **Build** (ex.: 1).

O app já vem configurado com: ícone, tela de abertura escura, só iPhone, só na vertical, barra de status clara e a declaração de que não usa criptografia própria (assim a Apple não pede documentação de exportação).

## Passo 4: criar o app no App Store Connect

Em https://appstoreconnect.apple.com → **Apps** → **+** → **Novo app**:

- **Plataforma:** iOS
- **Nome:** `Zero Filtro` (se já existir, tente `Zero Filtro: Cartas +16`)
- **Idioma principal:** Português (Brasil)
- **Bundle ID:** o mesmo do Xcode
- **SKU:** qualquer código seu, ex.: `zerofiltro001`

### Textos da loja (prontos para copiar)

**Subtítulo** (até 30 caracteres):
```
O jogo de cartas sem vergonha
```

**Texto promocional:**
```
Junte a galera, escolha a pior resposta possível e torça para o juiz ter o mesmo senso de humor duvidoso que você.
```

**Descrição:**
```
Zero Filtro é o jogo de cartas de festa para quem tem amigos que aguentam.

Uma carta preta faz a pergunta. Cada jogador responde em segredo com a carta branca mais absurda da mão. O juiz da rodada lê tudo em voz alta e escolhe a melhor. Quem chegar primeiro à pontuação vence.

• MESMO CELULAR: todo mundo junto, passando o celular de mão em mão. Cada um escolhe em segredo, sem espiar.
• ONLINE: cada um no seu celular. Crie uma sala e chame os amigos pelo código, link ou QR code.
• Centenas de cartas originais com humor ácido sobre ex, família, trabalho, velórios e situações constrangedoras.
• De 3 a 10 jogadores, juiz rotativo, placar e histórico das melhores combinações.
• Sem cadastro, sem anúncios.

Conteúdo adulto: humor de péssimo gosto. Indicado para maiores de 16 anos.
```

**Palavras-chave** (até 100 caracteres):
```
cartas,festa,amigos,humor,adulto,party,jogo de grupo,perguntas,respostas,juiz,piadas,resenha
```

- **Categoria:** Jogos → subcategorias **Cartas** e **Festa/Party** (ou **Família**, se Festa não aparecer)
- **URL de suporte:** o endereço do seu site no Render
- **URL da política de privacidade:** `https://SEU-ENDERECO/privacidade.html`

### Capturas de tela

Use as imagens da pasta `app-store/capturas/` (1320×2868, o tamanho de iPhone 6,9" que a Apple exige). O ícone em alta está em `app-store/icone-1024.png`.

### Classificação etária

Responda ao questionário com sinceridade. Para este conteúdo, o esperado é:

- Humor grosseiro ou vulgar: **frequente**
- Temas adultos ou sugestivos: **frequente**
- Conteúdo sexual ou nudez: **pouco frequente / leve** (são referências em texto, sem imagens)
- Álcool, tabaco ou drogas: **pouco frequente** (referências a bebida)
- Violência: **nenhuma** ou **pouco frequente / irreal**
- Jogos de azar, compras, conteúdo gerado por usuários, chat: **não** (os jogadores só digitam o próprio apelido)

A Apple calcula a idade a partir das respostas; espere **16+ ou 18+**.

### Privacidade do app (App Privacy)

O app não tem cadastro, anúncios nem rastreamento. Responda:

- **Coleta dados?** Sim. Marque:
  - **Conteúdo do usuário → Outro conteúdo do usuário** (o apelido no modo online e as cartas sugeridas). Usado para: **Funcionalidade do app**.
  - **Dados de uso → Interação com o produto** (contagem anônima de acessos e partidas). Usado para: **Análises**.
  - Nos dois: vinculado à identidade **Não**, usado para rastreamento **Não**.
- Todo o resto: **não coletado**.

## Passo 5: enviar

1. No Xcode, no topo, troque o simulador por **Any iOS Device (arm64)**.
2. Menu **Product → Archive**.
3. Na janela que abre: **Distribute App → App Store Connect → Upload**.
4. Em uns 15 minutos o build aparece no App Store Connect (aba **TestFlight**). Dá para testar no seu iPhone pelo app TestFlight antes de publicar.
5. Na página da versão, em **Build**, escolha o build enviado, preencha **Notas para a revisão** (sugestão abaixo) e clique em **Enviar para revisão**.

**Notas para a revisão** (sugestão):
```
Zero Filtro é um jogo de cartas de festa. Para testar sem outras pessoas: toque em Jogar → Mesmo celular, digite 3 nomes quaisquer e toque em Começar. O modo Online funciona com 3 ou mais aparelhos na mesma sala (código de 4 letras). Não há login, compras nem anúncios. O conteúdo é humor adulto em texto, sinalizado na tela inicial como +16.
```

A revisão costuma levar de 1 a 3 dias.

## Pontos de atenção na revisão da Apple

- **"Só um site dentro de um app" (diretriz 4.2):** a Apple recusa apps que são só um site embrulhado. O Zero Filtro tem o jogo inteiro dentro do app e o modo presencial funciona sem internet, o que ajuda. Se recusarem por isso, responda explicando que o jogo roda localmente e offline.
- **Conteúdo ofensivo (diretriz 1.1):** humor adulto é permitido com a classificação certa, mas cartas que citam figuras históricas sensíveis (por exemplo, "O bigode do Hitler") podem chamar atenção do revisor. Se a revisão reclamar de alguma carta, basta removê-la e reenviar.
- **Nome:** se "Zero Filtro" já estiver em uso na loja, a Apple não deixa criar o app com esse nome.

## Atualizações depois de publicado

- **Mudou cartas ou regras?** Elas estão dentro do app. Rode de novo `VITE_SERVER_URL=... npm run build:ios`, aumente o **Build** (e a **Version**, se quiser) no Xcode e repita o Passo 5.
- **Modo online:** o servidor manda o texto de cada carta para o app, então quem ainda está com uma versão antiga do app vê as cartas novas certinho. Basta publicar no Render a mesma versão do código.
