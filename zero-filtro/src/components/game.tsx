import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { CARDS_RENEWED_PER_ROUND, type PublicPlayer, type PublicView } from '../../shared/types.ts';
import { ShareComboButton } from './share.tsx';
import { Avatar, BlackStrip, Button, Combo, Confetti, GameCard, Pill, Sheet, ask, cx, vibrate } from './ui.tsx';

export interface GameActions {
  submit: (card: number) => void;
  retract?: () => void;
  reveal: (all?: boolean) => void;
  pick: (submissionId: string) => void;
  next: () => void;
  swapHand: () => void;
}

export const playerById = (v: PublicView, id: string | null | undefined) => v.players.find((p) => p.id === id);

/* ---------- Cabeçalho da partida ---------- */
export function GameHeader({
  view,
  left,
  onScores,
  onMenu,
}: {
  view: PublicView;
  left: ReactNode;
  onScores: () => void;
  onMenu: () => void;
}) {
  const judge = playerById(view, view.judgeId);
  const me = playerById(view, view.me?.id);
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-ink/80 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-3 py-2.5 sm:px-5">
        {left}
        <div className="ml-1 hidden items-center gap-2 sm:flex">
          {view.round > 0 && <Pill>Rodada {view.round}</Pill>}
          <Pill tone="acid">Meta: {view.settings.pointsToWin} pts</Pill>
        </div>
        <div className="flex-1" />
        {judge && view.phase !== 'gameover' && (
          <div className="flex items-center gap-1.5 rounded-full bg-white/5 py-1 pr-3 pl-1 text-xs font-semibold">
            <Avatar avatar={judge.avatar} size={24} />
            <span className="max-w-[6.5rem] truncate">
              <span className="text-paper/50">Juiz:</span> {judge.id === view.me?.id ? 'você' : judge.name}
            </span>
          </div>
        )}
        <button
          onClick={onScores}
          className="flex items-center gap-1.5 rounded-full bg-acid px-3 py-1.5 font-display text-xs text-ink"
          aria-label="Placar e histórico"
        >
          🏆 {me ? me.score : 'Placar'}
        </button>
        <button onClick={onMenu} className="grid h-8 w-8 place-items-center rounded-full bg-white/5 text-lg leading-none hover:bg-white/10" aria-label="Menu">
          ⋯
        </button>
      </div>
    </header>
  );
}

/* ---------- Placar ---------- */
export function ScoreList({ view, compact }: { view: PublicView; compact?: boolean }) {
  const ranked = [...view.players].sort((a, b) => b.score - a.score);
  const max = Math.max(1, view.settings.pointsToWin);
  return (
    <ol className="space-y-2">
      {ranked.map((p, i) => (
        <li key={p.id} className={cx('flex items-center gap-3 rounded-2xl bg-white/[0.04] px-3', compact ? 'py-2' : 'py-2.5')}>
          <span className="w-5 text-center font-display text-sm text-paper/40">{i + 1}</span>
          <Avatar avatar={p.avatar} size={compact ? 30 : 36} dim={!p.connected && view.mode === 'online'} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="truncate font-semibold">{p.name}</span>
              {p.id === view.me?.id && view.mode === 'online' && <span className="text-xs text-paper/40">(você)</span>}
              {p.isJudge && view.phase !== 'gameover' && <span title="Juiz">⚖️</span>}
              {p.isHost && view.mode === 'online' && <span title="Anfitrião">👑</span>}
              {!p.connected && view.mode === 'online' && <span className="text-[0.65rem] uppercase text-hot">offline</span>}
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-acid transition-all duration-700" style={{ width: `${Math.min(100, (p.score / max) * 100)}%` }} />
            </div>
          </div>
          <span className="w-8 text-right font-display text-xl">{p.score}</span>
        </li>
      ))}
    </ol>
  );
}

export function HistoryList({ view }: { view: PublicView }) {
  if (view.history.length === 0) return <p className="py-6 text-center text-paper/50">Nenhuma rodada concluída ainda.</p>;
  return (
    <ol className="space-y-3">
      {[...view.history].reverse().map((h) => {
        const w = playerById(view, h.winnerId);
        const j = playerById(view, h.judgeId);
        return (
          <li key={h.round} className="rounded-2xl bg-white/[0.04] p-4">
            <div className="mb-2 flex items-center justify-between text-xs text-paper/50">
              <span className="font-bold uppercase tracking-wider">Rodada {h.round}</span>
              <span>Juiz: {j?.name ?? '—'}</span>
            </div>
            <Combo black={h.black} white={h.winningCard} className="text-[0.95rem]" />
            <div className="mt-3 flex items-center gap-2 text-sm">
              {w && <Avatar avatar={w.avatar} size={22} />}
              <span className="font-semibold">{w?.name ?? 'Jogador que saiu'}</span>
              <span className="text-paper/40">+1</span>
              <ShareComboButton black={h.black} white={h.winningCard} label="📸" className="ml-auto !px-2.5 !py-1.5" />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function ScoreSheet({ view, open, onClose }: { view: PublicView; open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<'score' | 'history'>('score');
  return (
    <Sheet open={open} onClose={onClose} title="Placar">
      <div className="mb-4 grid grid-cols-2 gap-1 rounded-2xl bg-white/5 p-1">
        {(['score', 'history'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cx('rounded-xl py-2 text-sm font-bold transition', tab === t ? 'bg-paper text-ink' : 'text-paper/60')}
          >
            {t === 'score' ? 'Pontuação' : `Histórico (${view.history.length})`}
          </button>
        ))}
      </div>
      {tab === 'score' ? <ScoreList view={view} /> : <HistoryList view={view} />}
    </Sheet>
  );
}

/* ---------- Status de quem já jogou ---------- */
export function SubmitStatus({ view }: { view: PublicView }) {
  const others = view.players.filter((p) => !p.isJudge);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {others.map((p) => (
        <div key={p.id} className="flex flex-col items-center gap-1" title={p.name}>
          <div className="relative">
            <Avatar avatar={p.avatar} size={38} dim={p.away} className={cx(!p.submitted && !p.away && 'anim-wiggle')} />
            {p.submitted && (
              <span className="anim-pop absolute -right-1 -bottom-1 grid h-5 w-5 place-items-center rounded-full bg-acid text-[0.65rem] text-ink">✓</span>
            )}
          </div>
          <span className={cx('max-w-[4.5rem] truncate text-[0.7rem]', p.submitted ? 'text-paper' : 'text-paper/45')}>{p.name}</span>
        </div>
      ))}
    </div>
  );
}

function PhaseTitle({ kicker, title, sub }: { kicker?: string; title: ReactNode; sub?: ReactNode }) {
  return (
    <div className="anim-fade-up text-center">
      {kicker && <p className="text-xs font-bold uppercase tracking-[0.25em] text-hot">{kicker}</p>}
      <h1 className="mt-1 font-display text-2xl uppercase leading-tight sm:text-3xl">{title}</h1>
      {sub && <p className="mx-auto mt-2 max-w-md text-sm text-paper/60">{sub}</p>}
    </div>
  );
}

/* ---------- Fase: escolha das cartas ---------- */
export function PlayingPhase({ view, actions }: { view: PublicView; actions: GameActions }) {
  const me = view.me!;
  const isJudge = view.judgeId === me.id;
  const myPlayer = playerById(view, me.id);
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => setSelected(null), [view.round, me.submittedCard]);
  // As cartas recém-chegadas (fim da mão) aparecem primeiro, com o selo NOVA.
  const newCount = view.round > 1 ? Math.min(CARDS_RENEWED_PER_ROUND, me.hand.length) : 0;
  const hand = newCount ? [...me.hand.slice(-newCount), ...me.hand.slice(0, -newCount)] : me.hand;

  if (isJudge) {
    return (
      <div className="flex flex-col items-center gap-6 py-4">
        <PhaseTitle kicker="Você é o juiz ⚖️" title="Leia a carta em voz alta" sub="Enquanto isso, os outros escolhem a resposta mais absurda. Você não joga nesta rodada." />
        <GameCard kind="black" card={view.black} size="lg" className="anim-deal" />
        <p className="text-sm text-paper/60">
          {view.submittedCount} de {view.requiredCount} já jogaram
        </p>
        <SubmitStatus view={view} />
      </div>
    );
  }

  if (me.submittedCard !== null) {
    return (
      <div className="flex flex-col items-center gap-6 py-4">
        <PhaseTitle kicker="Carta jogada" title="Agora é esperar" sub={`${view.submittedCount} de ${view.requiredCount} jogadores já escolheram.`} />
        <div className="flex flex-wrap items-end justify-center gap-4">
          <GameCard kind="black" card={view.black} size="md" className="anim-deal" />
          <GameCard kind="white" card={me.submittedCard} size="md" className="anim-deal" style={{ animationDelay: '120ms', ['--r' as string]: '6deg' }} />
        </div>
        <SubmitStatus view={view} />
        {actions.retract && (
          <Button variant="ghost" size="sm" onClick={actions.retract}>
            ↺ Me arrependi, trocar carta
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5 pt-3 pb-28">
      <BlackStrip card={view.black} className="anim-fade-up sm:hidden" />
      <GameCard kind="black" card={view.black} size="md" className="anim-deal hidden sm:block" />
      <p className="text-center text-sm text-paper/60">
        Escolha a resposta <span className="font-bold text-acid">mais absurda</span> da sua mão
      </p>
      <div className="grid w-full max-w-4xl grid-cols-2 justify-items-center gap-x-3 gap-y-3 sm:grid-cols-3 sm:gap-y-5 md:grid-cols-4">
        {hand.map((c, i) => (
          <GameCard
            key={c}
            kind="white"
            card={c}
            size="fluid"
            footer={
              i < newCount ? (
                <span className="rounded-md bg-hot px-1.5 py-0.5 tracking-wider text-white">Nova</span>
              ) : undefined
            }
            selected={selected === c}
            onClick={() => {
              setSelected(selected === c ? null : c);
              vibrate(8);
            }}
            className="anim-deal"
            style={{ animationDelay: `${i * 55}ms`, ['--r' as string]: `${(i % 2 ? 1 : -1) * 5}deg` }}
          />
        ))}
      </div>
      {view.settings.allowHandSwap && (
        <Button
          variant="ghost"
          size="sm"
          disabled={(myPlayer?.score ?? 0) < 1}
          onClick={() => {
            if (ask('Trocar as 7 cartas da mão por novas? Custa 1 ponto.')) actions.swapHand();
          }}
        >
          🔁 Trocar mão inteira (−1 ponto)
        </Button>
      )}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink/90 px-4 pt-3 backdrop-blur-md safe-bottom">
        <div className="mx-auto flex max-w-md items-center gap-3">
          <p className="flex-1 text-sm text-paper/60">{selected === null ? 'Toque numa carta para selecionar' : 'Boa escolha. Ou não.'}</p>
          <Button
            size="lg"
            disabled={selected === null}
            onClick={() => {
              if (selected !== null) {
                actions.submit(selected);
                vibrate(20);
              }
            }}
          >
            Jogar carta
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Fase: revelação e escolha do juiz ---------- */
export function JudgingPhase({ view, actions, canJudge }: { view: PublicView; actions: GameActions; canJudge: boolean }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const allRevealed = view.revealed >= view.submissions.length;
  const judge = playerById(view, view.judgeId);
  useEffect(() => setChosen(null), [view.round]);

  return (
    <div className={cx('flex flex-col items-center gap-5 pt-2', canJudge && 'pb-28')}>
      <PhaseTitle
        kicker={allRevealed ? 'Hora do veredito' : 'Revelação'}
        title={
          canJudge
            ? allRevealed
              ? 'Escolha a melhor resposta'
              : 'Revele as cartas'
            : allRevealed
              ? `${judge?.name ?? 'O juiz'} está decidindo…`
              : `${judge?.name ?? 'O juiz'} está revelando…`
        }
        sub={canJudge && !allRevealed ? 'Toque na carta brilhando para virar. Leia cada uma em voz alta com a carta preta.' : undefined}
      />
      <div className="flex w-full max-w-5xl flex-col items-center gap-5 lg:flex-row lg:items-start lg:justify-center">
        <BlackStrip card={view.black} className="sm:hidden" />
        <GameCard kind="black" card={view.black} size="md" className="hidden sm:block lg:sticky lg:top-20" />
        <div className="grid w-full grid-cols-2 justify-items-center gap-x-3 gap-y-5 sm:w-auto sm:grid-cols-3">
          {view.submissions.map((s, i) => {
            const isNext = i === view.revealed && canJudge;
            const revealed = s.card !== null;
            return (
              <div key={s.id} className="relative w-full sm:w-auto">
                <GameCard
                  kind="white"
                  card={s.card}
                  size="fluid"
                  faceDown={!revealed}
                  selected={chosen === s.id}
                  className={cx('anim-deal', isNext && 'rounded-[1.1rem] anim-pulse-ring')}
                  style={{ animationDelay: `${i * 70}ms` }}
                  label={revealed ? undefined : isNext ? 'Revelar carta' : 'Carta virada'}
                  onClick={
                    canJudge
                      ? () => {
                          if (!revealed) {
                            if (isNext) actions.reveal();
                          } else if (allRevealed) {
                            setChosen(s.id);
                            vibrate(8);
                          }
                        }
                      : undefined
                  }
                />
                {isNext && (
                  <span className="pointer-events-none absolute inset-x-0 -bottom-3 mx-auto w-max rounded-full bg-acid px-2.5 py-0.5 text-[0.65rem] font-bold uppercase text-ink">
                    Toque
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {canJudge && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink/90 px-4 pt-3 backdrop-blur-md safe-bottom">
          <div className="mx-auto flex max-w-md items-center justify-end gap-3">
            {!allRevealed ? (
              <>
                <p className="flex-1 text-sm text-paper/60">
                  {view.revealed}/{view.submissions.length} reveladas
                </p>
                <Button variant="outline" onClick={() => actions.reveal(true)}>
                  Revelar todas
                </Button>
              </>
            ) : (
              <>
                <p className="flex-1 text-sm text-paper/60">{chosen ? 'Tem certeza?' : 'Toque na vencedora'}</p>
                <Button
                  size="lg"
                  variant="hot"
                  disabled={!chosen}
                  onClick={() => {
                    if (chosen) actions.pick(chosen);
                  }}
                >
                  🏆 Essa venceu
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Fase: resultado da rodada ---------- */
export function ResultPhase({
  view,
  actions,
  canAdvance,
  waitingFor,
}: {
  view: PublicView;
  actions: GameActions;
  canAdvance: boolean;
  waitingFor?: string;
}) {
  const win = view.submissions.find((s) => s.id === view.winnerSubmissionId);
  const winner = playerById(view, win?.playerId);
  const iWon = !!winner && winner.id === view.me?.id && view.mode === 'online';
  useEffect(() => {
    if (iWon) vibrate([30, 60, 30, 60, 80]);
  }, [iWon]);
  const champion = playerById(view, view.gameWinnerId);
  const others = view.submissions.filter((s) => s.id !== view.winnerSubmissionId);

  return (
    <div className="flex flex-col items-center gap-6 pt-2 pb-28">
      <Confetti count={iWon || view.mode === 'local' ? 90 : 40} />
      <div className="anim-pop flex flex-col items-center gap-2 text-center">
        {winner && <Avatar avatar={winner.avatar} size={72} ring />}
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-hot">Rodada {view.round}</p>
        <h1 className="font-display text-3xl uppercase sm:text-4xl">
          {iWon ? 'Você levou!' : winner ? `${winner.name} levou!` : 'Ponto para quem saiu'}
        </h1>
        <p className="text-sm text-paper/50">+1 ponto · agora com {winner?.score ?? '—'}</p>
      </div>

      {win && view.black !== null && (
        <div className="anim-fade-up w-full max-w-xl rounded-3xl bg-[#0f0e12] p-6 ring-1 ring-white/10 shadow-2xl sm:p-8" style={{ animationDelay: '150ms' }}>
          <Combo black={view.black} white={win.card!} className="text-2xl sm:text-3xl" />
          <div className="mt-5 flex justify-end">
            <ShareComboButton black={view.black} white={win.card!} />
          </div>
        </div>
      )}

      {others.length > 0 && (
        <div className="w-full max-w-3xl">
          <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-paper/40">As outras respostas</p>
          <div className="flex flex-wrap justify-center gap-3">
            {others.map((s, i) => {
              const p = playerById(view, s.playerId);
              return (
                <GameCard
                  key={s.id}
                  kind="white"
                  card={s.card}
                  size="sm"
                  className="anim-deal"
                  style={{ animationDelay: `${250 + i * 70}ms` }}
                  footer={<span className="max-w-[4.5rem] truncate normal-case tracking-normal text-ink/70">{p?.name ?? '—'}</span>}
                />
              );
            })}
          </div>
        </div>
      )}

      <div className="w-full max-w-md">
        <ScoreList view={view} compact />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink/90 px-4 pt-3 backdrop-blur-md safe-bottom">
        <div className="mx-auto flex max-w-md items-center justify-center gap-3">
          {canAdvance ? (
            <Button size="lg" className="w-full" onClick={actions.next}>
              {champion ? '🏆 Ver o campeão' : 'Próxima rodada →'}
            </Button>
          ) : (
            <p className="py-3 text-sm text-paper/60">{waitingFor ?? 'Aguardando o juiz ir para a próxima rodada…'}</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Fim de jogo ---------- */
const RANK_TITLES = ['Campeão(ã) do caos', 'Quase sem vergonha', 'Medianamente perturbado(a)', 'Ainda tem algum filtro'];

export function GameOverPhase({ view, children }: { view: PublicView; children: ReactNode }) {
  const ranked = useMemo(() => [...view.players].sort((a, b) => b.score - a.score), [view.players]);
  const champ = playerById(view, view.gameWinnerId) ?? ranked[0];
  return (
    <div className="flex flex-col items-center gap-7 py-6">
      <Confetti count={120} />
      <div className="anim-pop flex flex-col items-center text-center">
        <div className="text-6xl">🏆</div>
        {champ && <Avatar avatar={champ.avatar} size={96} ring className="mt-3" />}
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-hot">Fim de jogo</p>
        <h1 className="mt-1 font-display text-4xl uppercase sm:text-6xl">
          <span className="text-shimmer">{champ?.name ?? '—'}</span>
        </h1>
        <p className="mt-2 text-paper/60">venceu com {champ?.score ?? 0} pontos. Que vergonha. Parabéns.</p>
        {view.notice && <p className="mt-2 text-sm text-hot">{view.notice}</p>}
      </div>

      <ol className="w-full max-w-md space-y-2">
        {ranked.map((p, i) => (
          <li
            key={p.id}
            className={cx('anim-fade-up flex items-center gap-3 rounded-2xl px-4 py-3', i === 0 ? 'bg-acid text-ink' : 'bg-white/[0.05]')}
            style={{ animationDelay: `${200 + i * 80}ms` }}
          >
            <span className="w-6 font-display text-lg">{i + 1}º</span>
            <Avatar avatar={p.avatar} size={36} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{p.name}</p>
              <p className={cx('text-xs', i === 0 ? 'text-ink/70' : 'text-paper/50')}>
                {i === ranked.length - 1 && ranked.length > 1 ? RANK_TITLES[3] : (RANK_TITLES[i] ?? RANK_TITLES[2])}
              </p>
            </div>
            <span className="font-display text-2xl">{p.score}</span>
          </li>
        ))}
      </ol>

      <div className="flex w-full max-w-md flex-col gap-3">{children}</div>

      {view.history.length > 0 && (
        <section className="w-full max-w-xl">
          <h2 className="mb-3 text-center font-display text-lg uppercase">Melhores momentos</h2>
          <HistoryList view={view} />
        </section>
      )}
    </div>
  );
}

/* ---------- Regras ---------- */
export function RulesContent() {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-paper/80">
      <p>
        <b className="text-paper">1.</b> A cada rodada, uma <b className="text-paper">carta preta</b> é revelada e um jogador é o <b className="text-paper">juiz</b>.
      </p>
      <p>
        <b className="text-paper">2.</b> Todo mundo (menos o juiz) escolhe em segredo uma <b className="text-paper">carta branca</b> da mão de 7 para completar a frase ou
        responder a pergunta.
      </p>
      <p>
        <b className="text-paper">3.</b> As respostas aparecem embaralhadas e anônimas. O juiz vira uma por uma, lê em voz alta e escolhe a mais engraçada.
      </p>
      <p>
        <b className="text-paper">4.</b> Quem jogou a vencedora ganha <b className="text-acid">1 ponto</b>. O juiz passa para o próximo jogador e cada um troca 3 cartas: a que jogou e as mais antigas da mão (o juiz troca as 3 mais antigas). As novas aparecem com o selo NOVA.
      </p>
      <p>
        <b className="text-paper">5.</b> Ganha quem chegar primeiro à pontuação definida. Mão ruim? Troque as 7 cartas por 1 ponto.
      </p>
      <p className="rounded-xl bg-hot/10 p-3 text-hot">Conteúdo +16: humor ácido, absurdo e de péssimo gosto. Jogue com quem aguenta.</p>
    </div>
  );
}

export function PlayerChip({ p, children }: { p: PublicPlayer; children?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] px-3 py-2.5">
      <Avatar avatar={p.avatar} size={40} dim={!p.connected} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{p.name}</p>
        <p className="text-xs text-paper/45">
          {p.isHost ? '👑 Anfitrião' : 'Jogador'}
          {!p.connected && <span className="ml-1 text-hot">· offline</span>}
        </p>
      </div>
      {children}
    </div>
  );
}
