import { useState } from 'react';
import { RulesContent } from '../components/game.tsx';
import { CAN_SUGGEST, SuggestSheet } from '../components/suggest.tsx';
import { Button, GameCard, Logo, Pill, Sheet } from '../components/ui.tsx';

const FLOATERS = [
  { kind: 'black' as const, card: 1, rot: -14, cls: 'left-[-5.5rem] top-[4%] sm:left-[6%] sm:top-[8%]' },
  { kind: 'white' as const, card: 4, rot: 11, cls: 'right-[-5.5rem] top-[30%] sm:right-[8%] sm:top-[14%]' },
  { kind: 'white' as const, card: 56, rot: -8, cls: 'left-[-2rem] bottom-[6%] sm:left-[14%] hidden sm:block' },
  { kind: 'black' as const, card: 45, rot: 9, cls: 'right-[-2.5rem] bottom-[9%] sm:right-[13%] hidden sm:block' },
];

export function Home({
  onPlay,
  resume,
  notify,
}: {
  onPlay: () => void;
  resume: { label: string; action: () => void }[];
  notify: (m: string) => void;
}) {
  const [rules, setRules] = useState(false);
  const [suggest, setSuggest] = useState(false);
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-10">
      {FLOATERS.map((f, i) => (
        <div
          key={i}
          className={`pointer-events-none absolute opacity-35 blur-[1px] sm:opacity-60 sm:blur-[0.5px] ${f.cls}`}
          style={{ ['--rot' as string]: `${f.rot}deg`, animation: `float-a ${6 + i}s ease-in-out ${i * 0.7}s infinite` }}
          aria-hidden
        >
          <GameCard kind={f.kind} card={f.card} size="sm" />
        </div>
      ))}

      <div className="relative z-10 flex flex-col items-center text-center">
        <Pill tone="hot" className="anim-fade-up mb-6">
          Conteúdo +16 · humor sem filtro
        </Pill>
        <div className="anim-pop">
          <Logo size="xl" />
        </div>
        <p className="anim-fade-up mt-6 max-w-sm text-balance text-lg text-paper/70" style={{ animationDelay: '150ms' }}>
          O jogo de cartas para pessoas com <span className="font-bold text-paper">senso de humor duvidoso</span> e amigos que aguentam.
        </p>

        <div className="anim-fade-up mt-10 flex w-full max-w-xs flex-col gap-3" style={{ animationDelay: '250ms' }}>
          <Button size="lg" onClick={onPlay} className="w-full text-xl">
            Jogar
          </Button>
          {resume.map((r) => (
            <Button key={r.label} variant="outline" onClick={r.action} className="w-full">
              {r.label}
            </Button>
          ))}
          <div className="flex justify-center gap-1">
            <Button variant="ghost" size="sm" onClick={() => setRules(true)}>
              Como jogar?
            </Button>
            {CAN_SUGGEST && (
              <Button variant="ghost" size="sm" onClick={() => setSuggest(true)}>
                💡 Sugerir carta
              </Button>
            )}
          </div>
        </div>

        <p className="mt-10 text-xs text-paper/35">3 a 10 jogadores · mesmo celular ou cada um no seu</p>
      </div>

      <Sheet open={rules} onClose={() => setRules(false)} title="Como jogar">
        <RulesContent />
      </Sheet>
      <SuggestSheet open={suggest} onClose={() => setSuggest(false)} notify={notify} />
    </main>
  );
}

export function ModeSelect({ onBack, onLocal, onOnline }: { onBack: () => void; onLocal: () => void; onOnline: () => void }) {
  const Option = ({
    onClick,
    emoji,
    title,
    desc,
    tone,
    delay,
  }: {
    onClick: () => void;
    emoji: string;
    title: string;
    desc: string;
    tone: 'paper' | 'black';
    delay: number;
  }) => (
    <button
      onClick={onClick}
      className={`anim-deal group flex aspect-[5/6] w-full max-w-[17rem] flex-col rounded-[1.6rem] p-6 text-left shadow-[0_24px_50px_-16px_rgba(0,0,0,0.8)] transition hover:-translate-y-2 hover:rotate-[-1deg] sm:aspect-[5/7] ${
        tone === 'paper' ? 'bg-paper text-ink' : 'bg-[#0f0e12] text-paper ring-1 ring-white/10'
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="text-5xl transition group-hover:scale-110">{emoji}</span>
      <span className="mt-auto font-display text-3xl uppercase leading-none">{title}</span>
      <span className={`mt-3 text-sm ${tone === 'paper' ? 'text-ink/65' : 'text-paper/60'}`}>{desc}</span>
      <span className={`mt-5 font-display text-xs uppercase tracking-widest ${tone === 'paper' ? 'text-hot' : 'text-acid'}`}>Escolher →</span>
    </button>
  );
  return (
    <main className="mx-auto flex min-h-[100svh] max-w-3xl flex-col px-5 py-6">
      <button onClick={onBack} className="self-start text-sm text-paper/60 hover:text-paper">
        ← Voltar
      </button>
      <div className="mt-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-hot">Como vai ser?</p>
        <h1 className="mt-2 font-display text-4xl uppercase">Escolha o modo</h1>
      </div>
      <div className="mt-10 grid flex-1 grid-cols-1 place-items-center gap-6 sm:grid-cols-2">
        <Option onClick={onLocal} emoji="📱" title="Mesmo celular" desc="Todo mundo junto, passando o celular de mão em mão. Cada um escolhe em segredo." tone="paper" delay={0} />
        <Option onClick={onOnline} emoji="🌐" title="Online" desc="Cada um no seu celular. Crie uma sala e mande o link ou o código para a galera." tone="black" delay={120} />
      </div>
    </main>
  );
}
