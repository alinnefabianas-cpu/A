import { useEffect, useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { BLACK_CARDS, WHITE_CARDS } from '../../shared/cards.ts';
import { LOCAL_ONLY, NO_DIALOGS } from '../config.ts';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/* ---------- Botões ---------- */
type Variant = 'primary' | 'hot' | 'outline' | 'ghost' | 'danger';
export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: 'sm' | 'md' | 'lg' }) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-2xl font-display uppercase tracking-wide transition active:translate-y-[2px] disabled:opacity-40 disabled:active:translate-y-0 select-none';
  const sizes = { sm: 'px-3 py-2 text-xs', md: 'px-5 py-3 text-sm', lg: 'px-7 py-4 text-base sm:text-lg' };
  const variants: Record<Variant, string> = {
    primary: 'bg-acid text-ink shadow-[0_5px_0_0_#7f9a1a] hover:brightness-105 active:shadow-[0_2px_0_0_#7f9a1a]',
    hot: 'bg-hot text-white shadow-[0_5px_0_0_#9c1d4b] hover:brightness-105 active:shadow-[0_2px_0_0_#9c1d4b]',
    outline: 'border-2 border-paper/25 text-paper hover:border-paper/60 hover:bg-white/5',
    ghost: 'text-paper/80 hover:text-paper hover:bg-white/5',
    danger: 'border-2 border-hot/40 text-hot hover:bg-hot/10',
  };
  return (
    <button className={cx(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}

/* ---------- Logo ---------- */
export function Logo({ size = 'lg' }: { size?: 'sm' | 'lg' | 'xl' }) {
  const s = { sm: 'text-xl', lg: 'text-5xl sm:text-6xl', xl: 'text-6xl sm:text-8xl' }[size];
  return (
    <div className={cx('font-display leading-[0.85] select-none', s)}>
      <span className="block">ZERO</span>
      <span className="block text-acid -rotate-2 origin-left">
        FILTRO<span className="text-hot">.</span>
      </span>
    </div>
  );
}

/* ---------- Avatares ---------- */
export const AVATARS = ['🦝', '🐙', '🦩', '🐸', '👽', '🤡', '🦖', '🐌', '👹', '🦄', '🐷', '🦥', '🐍', '🦀', '🤖', '👻', '🐧', '🦉', '🐐', '🦔'];
const AVATAR_BG = ['#ff3d7f', '#d7ff3d', '#5ad7ff', '#ff9f1c', '#b388ff', '#2ee6a6', '#ff6b6b', '#ffd23f'];

export function Avatar({
  avatar,
  size = 40,
  dim,
  ring,
  className,
}: {
  avatar: number;
  size?: number;
  dim?: boolean;
  ring?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cx(
        'inline-grid shrink-0 place-items-center rounded-full transition',
        dim && 'grayscale opacity-40',
        ring && 'ring-2 ring-acid ring-offset-2 ring-offset-ink',
        className,
      )}
      style={{ width: size, height: size, background: AVATAR_BG[avatar % AVATAR_BG.length], fontSize: size * 0.56 }}
    >
      <span aria-hidden>{AVATARS[avatar % AVATARS.length]}</span>
    </span>
  );
}

/* ---------- Cartas ---------- */
/** Textos enviados pelo servidor (modo online): têm prioridade sobre o baralho embutido. */
const serverTexts = { black: new Map<number, string>(), white: new Map<number, string>() };
export function registerTexts(t: { black: Record<number, string>; white: Record<number, string> } | undefined) {
  if (!t) return;
  for (const [k, v] of Object.entries(t.black)) serverTexts.black.set(Number(k), v);
  for (const [k, v] of Object.entries(t.white)) serverTexts.white.set(Number(k), v);
}
export const blackText = (i: number | null) => (i === null ? '' : (serverTexts.black.get(i) ?? BLACK_CARDS[i] ?? '???'));
export const whiteText = (i: number | null) => (i === null ? '' : (serverTexts.white.get(i) ?? WHITE_CARDS[i] ?? '???'));

function BlackCardText({ text }: { text: string }) {
  const parts = text.split('____');
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <span className="mx-0.5 inline-block w-16 border-b-[3px] border-paper/80 align-baseline" />}
        </span>
      ))}
    </>
  );
}

type CardSize = 'sm' | 'md' | 'lg' | 'fluid';
const CARD_DIM: Record<CardSize, string> = {
  sm: 'w-[9.5rem] h-[13.3rem]',
  md: 'w-[11.5rem] h-[16.1rem]',
  lg: 'w-[15rem] h-[21rem] sm:w-[17rem] sm:h-[23.8rem]',
  fluid: 'w-full h-[9.75rem] sm:w-[9.5rem] sm:h-[13.3rem]',
};
const CARD_TEXT: Record<CardSize, string> = {
  sm: 'text-[0.92rem] p-3.5',
  md: 'text-[1.05rem] p-4',
  lg: 'text-[1.3rem] p-5 sm:text-[1.45rem]',
  fluid: 'text-[0.95rem] p-3.5',
};

export function GameCard({
  kind,
  card,
  size = 'md',
  faceDown = false,
  selected = false,
  winner = false,
  onClick,
  footer,
  className,
  style,
  label,
}: {
  kind: 'black' | 'white';
  card: number | null;
  size?: CardSize;
  faceDown?: boolean;
  selected?: boolean;
  winner?: boolean;
  onClick?: () => void;
  footer?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}) {
  const text = kind === 'black' ? blackText(card) : whiteText(card);
  const isBlack = kind === 'black';
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-label={label ?? (faceDown ? 'Carta virada' : text)}
      className={cx(
        'card-shell relative block shrink-0 text-left transition-transform duration-300',
        CARD_DIM[size],
        selected && '-translate-y-4 sm:-translate-y-5',
        onClick && !selected && 'hover:-translate-y-1.5',
        className,
      )}
      style={style}
    >
      <div className={cx('card-inner', faceDown && 'is-flipped')}>
        {/* frente */}
        <div
          className={cx(
            'card-face flex flex-col rounded-[1.1rem] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]',
            CARD_TEXT[size],
            isBlack ? 'bg-[#0f0e12] text-paper ring-1 ring-white/10' : 'bg-paper text-ink',
            selected && 'ring-4 ring-acid',
            winner && 'ring-4 ring-acid anim-pulse-ring',
          )}
        >
          <p className={cx('font-display leading-[1.12] break-words hyphens-auto', isBlack ? '' : 'text-ink')} lang="pt-BR">
            {isBlack ? <BlackCardText text={text} /> : text}
          </p>
          <div className={cx('mt-auto flex items-center justify-between pt-2 text-[0.6rem] font-bold uppercase tracking-[0.18em]', isBlack ? 'text-paper/45' : 'text-ink/45')}>
            <span className="flex items-center gap-1.5">
              <span className={cx('inline-block h-2.5 w-2 rotate-12 rounded-[2px]', isBlack ? 'bg-acid' : 'bg-ink')} />
              Zero Filtro
            </span>
            {footer}
          </div>
        </div>
        {/* verso */}
        <div className="card-face back card-back-pattern grid place-items-center rounded-[1.1rem] ring-1 ring-white/10 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]">
          <div className="-rotate-12 text-center font-display text-2xl leading-[0.85] text-paper/90">
            ZERO
            <br />
            <span className="text-acid">FILTRO</span>
          </div>
        </div>
      </div>
    </Tag>
  );
}

/** Carta preta em faixa, fixa no topo no celular. */
export function BlackStrip({ card, className }: { card: number | null; className?: string }) {
  return (
    <div className={cx('sticky top-[3.4rem] z-10 w-full rounded-2xl bg-[#0f0e12]/95 p-4 font-display text-[1.05rem] leading-snug text-paper ring-1 ring-white/10 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.9)] backdrop-blur', className)}>
      <BlackCardText text={blackText(card)} />
    </div>
  );
}

/** Junta a carta preta com a resposta, para a tela de resultado. */
/** Divide a combinação em: texto antes, resposta (destacada) e texto depois. */
export function comboParts(black: number, white: number) {
  const b = blackText(black);
  let w = whiteText(white).trim();
  if (b.includes('____')) {
    const [before, ...after] = b.split('____');
    const rest = after.join('____');
    if (rest.trim().length > 0 && /^[.!?]/.test(rest.trim())) w = w.replace(/[.!]$/, '');
    if (before.trim().length > 0 && !/[.!?:"]\s*$/.test(before)) w = w.charAt(0).toLowerCase() + w.slice(1);
    return { before, answer: w, after: rest };
  }
  return { before: b + ' ', answer: w, after: '' };
}

export function Combo({ black, white, className }: { black: number; white: number; className?: string }) {
  const { before, answer, after } = comboParts(black, white);
  return (
    <p className={cx('font-display leading-tight', className)}>
      {before}
      <span className="rounded-md bg-acid px-1.5 text-ink [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">{answer}</span>
      {after}
    </p>
  );
}

/* ---------- Modal / folha inferior ---------- */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={title}>
      <button aria-label="Fechar" className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="anim-fade-up relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-white/10 bg-coal p-5 safe-bottom sm:rounded-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl uppercase">{title}</h2>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-lg hover:bg-white/10" aria-label="Fechar">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}

/* ---------- Confete ---------- */
export function Confetti({ count = 70 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        dur: 2.4 + Math.random() * 1.8,
        dx: `${(Math.random() - 0.5) * 30}vw`,
        spin: `${(Math.random() - 0.5) * 1440}deg`,
        color: ['#d7ff3d', '#ff3d7f', '#5ad7ff', '#f4efe6', '#ff9f1c'][i % 5],
        w: 6 + Math.random() * 8,
      })),
    [count],
  );
  const [on, setOn] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setOn(false), 5000);
    return () => clearTimeout(t);
  }, []);
  if (!on) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 block rounded-[2px]"
          style={
            {
              left: `${p.left}%`,
              width: p.w,
              height: p.w * 0.45,
              background: p.color,
              animation: `confetti-fall ${p.dur}s ${p.delay}s cubic-bezier(.2,.6,.4,1) forwards`,
              '--dx': p.dx,
              '--spin': p.spin,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/* ---------- Toast ---------- */
export function Toast({ message, onDone }: { message: string | null; onDone: () => void }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [message, onDone]);
  if (!message) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top)+1rem)] z-[60] flex justify-center px-4" role="status">
      <div className="anim-pop rounded-full border border-white/10 bg-smoke/95 px-5 py-3 text-sm font-semibold shadow-2xl backdrop-blur">
        {message}
      </div>
    </div>
  );
}

export function Pill({ children, tone = 'default', className }: { children: ReactNode; tone?: 'default' | 'acid' | 'hot'; className?: string }) {
  const tones = {
    default: 'bg-white/8 text-paper/80 border-white/10',
    acid: 'bg-acid/15 text-acid border-acid/30',
    hot: 'bg-hot/15 text-hot border-hot/30',
  };
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider', tones[tone], className)}>
      {children}
    </span>
  );
}

export const vibrate = (pattern: number | number[]) => {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* sem suporte */
  }
};

/** Sem servidor: só o modo presencial. */
export const STANDALONE = LOCAL_ONLY;

/** Confirmação; onde diálogos são bloqueados (página do claude.ai), segue direto. */
export const ask = (msg: string) => {
  if (NO_DIALOGS) return true;
  try {
    return window.confirm(msg);
  } catch {
    return true;
  }
};

export const saveLocal = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* armazenamento indisponível */
  }
};
