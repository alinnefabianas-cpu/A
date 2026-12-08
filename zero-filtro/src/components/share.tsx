/**
 * Compartilhar uma combinação como imagem vertical (Stories, Reels, WhatsApp).
 */
import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { useEffect, useState } from 'react';
import { LOCAL_ONLY, PUBLIC_URL } from '../config.ts';
import { Button, Sheet, comboParts } from './ui.tsx';

const W = 1080;
const H = 1920;
const INK = '#0c0a0f';
const ACID = '#d7ff3d';
const HOT = '#ff3d7f';
const PAPER = '#f4efe6';
const DISPLAY = '"Archivo Black", "Arial Black", sans-serif';
const SANS = '"Space Grotesk Variable", system-ui, sans-serif';

/** Endereço que aparece na imagem (sem https://). */
const siteLabel = () => (LOCAL_ONLY ? '' : PUBLIC_URL.replace(/^https?:\/\//, ''));

type Piece = { text: string; hl: boolean };
type Word = Piece[];

/** Quebra o texto em palavras, guardando quais trechos são a resposta destacada. */
function toWords(parts: { before: string; answer: string; after: string }): Word[] {
  const chars: { c: string; hl: boolean }[] = [];
  for (const c of parts.before) chars.push({ c, hl: false });
  for (const c of parts.answer) chars.push({ c, hl: true });
  for (const c of parts.after) chars.push({ c, hl: false });
  const words: Word[] = [];
  let cur: Word = [];
  for (const { c, hl } of chars) {
    if (/\s/.test(c)) {
      if (cur.length) words.push(cur);
      cur = [];
      continue;
    }
    const last = cur[cur.length - 1];
    if (last && last.hl === hl) last.text += c;
    else cur.push({ text: c, hl });
  }
  if (cur.length) words.push(cur);
  return words;
}

function layout(ctx: CanvasRenderingContext2D, words: Word[], maxW: number) {
  const space = ctx.measureText(' ').width;
  const width = (w: Word) => w.reduce((n, p) => n + ctx.measureText(p.text).width, 0);
  const lines: Word[][] = [];
  let line: Word[] = [];
  let lw = 0;
  for (const w of words) {
    const ww = width(w);
    if (line.length && lw + space + ww > maxW) {
      lines.push(line);
      line = [];
      lw = 0;
    }
    lw += (line.length ? space : 0) + ww;
    line.push(w);
  }
  if (line.length) lines.push(line);
  return { lines, space };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export async function renderComboImage(black: number, white: number): Promise<Blob> {
  await Promise.all([document.fonts.load(`64px ${DISPLAY}`), document.fonts.load(`40px ${SANS}`)]).catch(() => {});
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // fundo
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  const glow = (x: number, y: number, r: number, color: string) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  };
  glow(120, 80, 900, 'rgba(255,61,127,0.28)');
  glow(1000, 500, 800, 'rgba(215,255,61,0.14)');
  glow(540, 1950, 900, 'rgba(90,215,255,0.14)');

  // logo
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PAPER;
  ctx.font = `120px ${DISPLAY}`;
  ctx.fillText('ZERO', 90, 250);
  ctx.save();
  ctx.translate(90, 360);
  ctx.rotate(-0.035);
  ctx.fillStyle = ACID;
  ctx.fillText('FILTRO', 0, 0);
  ctx.restore();
  ctx.fillStyle = HOT;
  ctx.font = `700 34px ${SANS}`;
  ctx.fillText('A COMBINAÇÃO DA NOITE', 94, 460);

  // texto da carta, diminuindo a fonte até caber
  const words = toWords(comboParts(black, white));
  const cardX = 70;
  const cardW = W - 140;
  const pad = 72;
  const maxTextH = 980;
  let size = 84;
  let lay = layout(ctx, words, cardW - pad * 2);
  for (; size >= 40; size -= 4) {
    ctx.font = `${size}px ${DISPLAY}`;
    lay = layout(ctx, words, cardW - pad * 2);
    if (lay.lines.length * size * 1.28 <= maxTextH) break;
  }
  const lh = size * 1.28;
  const textH = lay.lines.length * lh;
  const cardH = textH + pad * 2 + 70;
  const cardY = Math.max(540, 1010 - cardH / 2);

  // carta preta
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 30;
  ctx.fillStyle = '#121016';
  roundRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 3;
  roundRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.stroke();

  ctx.font = `${size}px ${DISPLAY}`;
  let y = cardY + pad + size;
  for (const line of lay.lines) {
    let x = cardX + pad;
    let prevHl = false;
    for (const w of line) {
      if (x > cardX + pad) {
        // espaço entre palavras: destacado se estiver dentro da resposta
        if (prevHl && w[0].hl) {
          ctx.fillStyle = ACID;
          ctx.fillRect(x - 1, y - size * 0.86, lay.space + 2, size * 1.12);
        }
        x += lay.space;
      }
      for (const p of w) {
        const pw = ctx.measureText(p.text).width;
        if (p.hl) {
          ctx.fillStyle = ACID;
          ctx.fillRect(x - 1, y - size * 0.86, pw + 2, size * 1.12);
        }
        ctx.fillStyle = p.hl ? INK : PAPER;
        ctx.fillText(p.text, x, y);
        x += pw;
        prevHl = p.hl;
      }
    }
    y += lh;
  }
  ctx.fillStyle = 'rgba(244,239,230,0.35)';
  ctx.font = `700 26px ${SANS}`;
  ctx.fillText('ZERO FILTRO', cardX + pad, cardY + cardH - 44);

  // rodapé
  const site = siteLabel();
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(244,239,230,0.7)';
  ctx.font = `500 40px ${SANS}`;
  ctx.fillText(site ? 'Jogue grátis com a galera:' : 'O jogo de cartas sem vergonha', W / 2, 1700);
  if (site) {
    ctx.fillStyle = ACID;
    ctx.font = `${site.length > 26 ? 40 : 52}px ${DISPLAY}`;
    ctx.fillText(site, W / 2, 1780);
  }
  ctx.fillStyle = 'rgba(244,239,230,0.35)';
  ctx.font = `500 28px ${SANS}`;
  ctx.fillText('+16 · humor sem filtro', W / 2, 1850);

  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('Falha ao gerar imagem'))), 'image/png'));
}

const shareText = () => (siteLabel() ? `Olha o que saiu no Zero Filtro 😂 Joga com a gente: ${PUBLIC_URL}` : 'Olha o que saiu no Zero Filtro 😂');

async function blobToBase64(b: Blob) {
  const buf = new Uint8Array(await b.arrayBuffer());
  let s = '';
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return btoa(s);
}

/** Abre a folha de compartilhamento do sistema. Devolve false se não houver suporte. */
async function shareBlob(blob: Blob): Promise<boolean> {
  if (Capacitor.isNativePlatform()) {
    const file = await Filesystem.writeFile({ path: 'zero-filtro.png', data: await blobToBase64(blob), directory: Directory.Cache });
    await Share.share({ files: [file.uri], text: shareText() }).catch(() => {});
    return true;
  }
  const file = new File([blob], 'zero-filtro.png', { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text: shareText() });
    } catch {
      /* cancelado */
    }
    return true;
  }
  return false;
}

export function ShareSheet({ combo, onClose }: { combo: { black: number; white: number } | null; onClose: () => void }) {
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState('');
  const [hint, setHint] = useState('');

  useEffect(() => {
    if (!combo) return;
    let live = true;
    let objUrl = '';
    setBlob(null);
    setHint('');
    renderComboImage(combo.black, combo.white).then((b) => {
      if (!live) return;
      objUrl = URL.createObjectURL(b);
      setBlob(b);
      setUrl(objUrl);
    });
    return () => {
      live = false;
      if (objUrl) URL.revokeObjectURL(objUrl);
    };
  }, [combo]);

  const canNativeShare = Capacitor.isNativePlatform() || typeof navigator.canShare === 'function';

  return (
    <Sheet open={!!combo} onClose={onClose} title="Compartilhar">
      <div className="flex flex-col items-center gap-4">
        <div className="aspect-[9/16] w-full max-w-[15rem] overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
          {blob ? (
            <img src={url} alt="Imagem da combinação para compartilhar" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-white/10 border-t-acid" />
            </div>
          )}
        </div>
        <div className="flex w-full flex-col gap-2.5">
          {canNativeShare && (
            <Button
              size="lg"
              disabled={!blob}
              onClick={async () => {
                if (blob && !(await shareBlob(blob))) setHint('Este navegador não abre o compartilhamento. Use Baixar imagem ou toque e segure a imagem.');
              }}
            >
              📤 Compartilhar
            </Button>
          )}
          {!Capacitor.isNativePlatform() && blob && (
            <a
              href={url}
              download="zero-filtro.png"
              className="inline-flex items-center justify-center rounded-2xl border-2 border-paper/25 px-5 py-3 font-display text-sm uppercase tracking-wide hover:border-paper/60"
            >
              ⬇️ Baixar imagem
            </a>
          )}
          <p className="text-center text-xs text-paper/45">{hint || 'No celular, você também pode tocar e segurar a imagem para salvar.'}</p>
        </div>
      </div>
    </Sheet>
  );
}

/** Botão pequeno que abre o compartilhamento de uma combinação. */
export function ShareComboButton({ black, white, label = '📸 Compartilhar', className }: { black: number; white: number; label?: string; className?: string }) {
  const [combo, setCombo] = useState<{ black: number; white: number } | null>(null);
  return (
    <>
      <Button variant="outline" size="sm" className={className} onClick={() => setCombo({ black, white })}>
        {label}
      </Button>
      <ShareSheet combo={combo} onClose={() => setCombo(null)} />
    </>
  );
}
