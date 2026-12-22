# Reels "Antes e Depois" – portfólio de edição de vídeo (Remotion)

Vídeo 9:16 (1080x1920, ~33s). Metade off white (antes), metade azul (depois), com a mesma fala sincronizada.

```bash
npm install
npm run midia -- bruto.mov editado.mp4   # prepara e sincroniza os vídeos em public/
npm run studio                           # editor visual
npm run render                           # exportados/antes-depois.mp4
```

- `src/AntesDepois.tsx`: cores (`C`), trechos e legendas (`TRECHOS`), comparação de som (`SOM`), cortina (`CORTINA`), texto final (`Final`).
- `scripts/sincronizar.py`: alinha o bruto com o editado pelo áudio e sintetiza os efeitos.
- `bruto-sync.mp4` acelera o bruto nas pausas cortadas, só para manter a sincronia.
- Os vídeos originais e a versão em qualidade máxima não são commitados; a versão leve é.

## Reels "Motion" (`src/Motion.tsx`, 26s)

Só motion, sem imagens de clientes: `npm run trilha` e `npm run render:motion`.
Trilha original sintetizada (`scripts/trilha.py`, 120 bpm); os cortes caem nas batidas, então mude os dois juntos.
