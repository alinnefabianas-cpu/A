import { useCallback, useEffect, useRef, useState } from 'react';
import { track } from '../analytics.ts';
import { BLACK_CARDS, WHITE_CARDS } from '../../shared/cards.ts';
import * as G from '../../shared/engine.ts';
import { MAX_PLAYERS, MIN_PLAYERS, POINTS_OPTIONS, type GameState } from '../../shared/types.ts';
import {
  GameHeader,
  GameOverPhase,
  JudgingPhase,
  PlayingPhase,
  ResultPhase,
  RulesContent,
  ScoreSheet,
  SubmitStatus,
  playerById,
  type GameActions,
} from '../components/game.tsx';
import { AVATARS, Avatar, Button, GameCard, Pill, Sheet, ask, cx, saveLocal } from '../components/ui.tsx';

const LOCAL_KEY = 'zf-local';
const LOCAL_SETUP_KEY = 'zf-local-setup';
/** Assinatura do baralho: partidas salvas com outro baralho não são retomadas. */
const DECK_KEY = 'zf-local-deck';
const DECK_SIG = `${BLACK_CARDS.length}:${BLACK_CARDS.at(-1)}|${WHITE_CARDS.length}:${WHITE_CARDS.at(-1)}`;

export const loadLocalGame = (): GameState | null => {
  try {
    if (localStorage.getItem(DECK_KEY) !== DECK_SIG) return null;
    const s = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? 'null') as GameState | null;
    return s && s.phase !== 'lobby' ? s : null;
  } catch {
    return null;
  }
};
export const clearLocalGame = () => {
  try {
    localStorage.removeItem(LOCAL_KEY);
  } catch {
    /* indisponível */
  }
};

/* ---------- Configuração ---------- */
interface SetupPlayer {
  name: string;
  avatar: number;
}

export function LocalSetup({ onBack, onStart }: { onBack: () => void; onStart: (s: GameState) => void }) {
  const [players, setPlayers] = useState<SetupPlayer[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LOCAL_SETUP_KEY) ?? 'null');
      if (saved?.players?.length) return saved.players;
    } catch {
      /* ignora */
    }
    return [
      { name: '', avatar: 0 },
      { name: '', avatar: 1 },
      { name: '', avatar: 2 },
    ];
  });
  const [points, setPoints] = useState(5);
  const [swap, setSwap] = useState(true);
  const [error, setError] = useState('');

  const update = (i: number, patch: Partial<SetupPlayer>) => setPlayers(players.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  const filled = players.filter((p) => p.name.trim());

  const start = () => {
    const names = filled.map((p) => p.name.trim().toLowerCase());
    if (filled.length < MIN_PLAYERS) return setError(`Coloque pelo menos ${MIN_PLAYERS} nomes.`);
    if (new Set(names).size !== names.length) return setError('Tem nome repetido. Use apelidos diferentes.');
    saveLocal(LOCAL_SETUP_KEY, { players: filled });
    const s = G.createGame('LOCAL', 'local', { pointsToWin: points, allowHandSwap: swap });
    filled.forEach((p, i) => G.addPlayer(s, { id: `p${i}`, name: p.name, avatar: p.avatar }));
    G.startGame(s);
    track('game_start', 'local');
    onStart(s);
  };

  return (
    <main className="mx-auto flex min-h-[100svh] max-w-md flex-col px-5 py-6">
      <button onClick={onBack} className="self-start text-sm text-paper/60 hover:text-paper">
        ← Voltar
      </button>
      <div className="mt-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-hot">Mesmo celular</p>
        <h1 className="mt-2 font-display text-4xl uppercase leading-none">Quem vai jogar?</h1>
        <p className="mt-2 text-sm text-paper/60">
          De {MIN_PLAYERS} a {MAX_PLAYERS} pessoas. Toque no avatar para trocar.
        </p>
      </div>

      <ul className="mt-6 space-y-2.5">
        {players.map((p, i) => (
          <li key={i} className="anim-deal flex items-center gap-2" style={{ animationDelay: `${i * 40}ms` }}>
            <button type="button" onClick={() => update(i, { avatar: (p.avatar + 1) % AVATARS.length })} aria-label="Trocar avatar">
              <Avatar avatar={p.avatar} size={46} />
            </button>
            <input
              value={p.name}
              maxLength={18}
              placeholder={`Jogador ${i + 1}`}
              onChange={(e) => update(i, { name: e.target.value })}
              className="min-w-0 flex-1 rounded-2xl border-2 border-white/10 bg-white/[0.04] px-4 py-3 font-semibold outline-none placeholder:text-paper/30 focus:border-acid"
            />
            {players.length > MIN_PLAYERS && (
              <button
                type="button"
                onClick={() => setPlayers(players.filter((_, j) => j !== i))}
                className="grid h-10 w-10 place-items-center rounded-full text-paper/40 hover:bg-hot/10 hover:text-hot"
                aria-label="Remover jogador"
              >
                ✕
              </button>
            )}
          </li>
        ))}
      </ul>
      {players.length < MAX_PLAYERS && (
        <button
          type="button"
          onClick={() => setPlayers([...players, { name: '', avatar: (players.at(-1)?.avatar ?? 0) + 1 }])}
          className="mt-3 rounded-2xl border-2 border-dashed border-white/15 py-3 text-sm font-bold text-paper/60 hover:border-acid hover:text-acid"
        >
          + Adicionar jogador
        </button>
      )}

      <div className="mt-6 rounded-3xl border border-white/10 bg-coal p-5">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-paper/50">Pontos para vencer</p>
        <div className="flex gap-1.5">
          {POINTS_OPTIONS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPoints(n)}
              className={cx('h-11 w-11 rounded-xl font-display transition', points === n ? 'bg-acid text-ink' : 'bg-white/5 text-paper/70 hover:bg-white/10')}
            >
              {n}
            </button>
          ))}
        </div>
        <label className="mt-4 flex cursor-pointer items-center gap-3">
          <input type="checkbox" className="h-5 w-5 accent-[#d7ff3d]" checked={swap} onChange={(e) => setSwap(e.target.checked)} />
          <span className="text-sm">
            <b>Troca de mão</b> <span className="text-paper/50">(custa 1 ponto)</span>
          </span>
        </label>
      </div>

      {error && <p className="mt-4 text-center text-sm font-semibold text-hot">{error}</p>}
      <div className="mt-auto pt-6">
        <Button size="lg" className="w-full" onClick={start} disabled={filled.length < MIN_PLAYERS}>
          {filled.length < MIN_PLAYERS ? `Faltam ${MIN_PLAYERS - filled.length} nome(s)` : 'Começar'}
        </Button>
      </div>
    </main>
  );
}

/* ---------- Partida presencial ---------- */
export function LocalGame({
  initial,
  onExit,
  onNewSetup,
  toast,
}: {
  initial: GameState;
  onExit: () => void;
  onNewSetup: () => void;
  toast: (m: string) => void;
}) {
  const [state, setState] = useState<GameState>(initial);
  /** Jogador que está com o celular na mão, vendo as próprias cartas. */
  const [privateFor, setPrivateFor] = useState<string | null>(null);
  const [judgeReady, setJudgeReady] = useState(false);
  const [scores, setScores] = useState(false);
  const [menu, setMenu] = useState(false);
  const [rules, setRules] = useState(false);

  useEffect(() => {
    saveLocal(LOCAL_KEY, state);
    try {
      localStorage.setItem(DECK_KEY, DECK_SIG);
    } catch {
      /* indisponível */
    }
  }, [state]);
  // estatística anônima: partida presencial terminada
  const prevPhase = useRef(initial.phase);
  useEffect(() => {
    if (state.phase === 'gameover' && prevPhase.current !== 'gameover') track('game_finish', 'local');
    if (state.phase === 'playing' && state.round === 1 && prevPhase.current === 'gameover') track('game_start', 'local');
    prevPhase.current = state.phase;
  }, [state.phase, state.round]);

  useEffect(() => {
    setJudgeReady(false);
    setPrivateFor(null);
    window.scrollTo({ top: 0 });
  }, [state.round]);

  const apply = useCallback(
    (fn: (s: GameState) => void) => {
      const next = structuredClone(state);
      try {
        fn(next);
        setState(next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        toast(e instanceof Error ? e.message : 'Algo deu errado.');
      }
    },
    [state, toast],
  );

  const publicView = G.viewFor(state, null);
  const judge = playerById(publicView, state.judgeId);
  const pending = G.requiredSubmitters(state).filter((p) => !state.submissions.some((x) => x.playerId === p.id));

  const actions: GameActions = {
    submit: (card) => {
      const who = privateFor;
      if (!who) return;
      apply((s) => G.submitCard(s, who, card));
      setPrivateFor(null);
    },
    reveal: (all) => apply((s) => G.reveal(s, s.judgeId!, all)),
    pick: (id) => apply((s) => G.pickWinner(s, s.judgeId!, id)),
    next: () => apply((s) => G.nextRound(s)),
    swapHand: () => privateFor && apply((s) => G.swapHand(s, privateFor)),
  };

  let content: React.ReactNode;
  if (state.phase === 'playing') {
    if (privateFor) {
      content = <PlayingPhase view={G.viewFor(state, privateFor)} actions={actions} />;
    } else {
      const nextP = pending[0];
      const first = state.submissions.length === 0;
      content = (
        <div className="flex flex-col items-center gap-6 py-6 text-center">
          {first ? (
            <>
              <div className="anim-fade-up">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-hot">Rodada {state.round}</p>
                <h1 className="mt-1 font-display text-3xl uppercase">
                  {judge?.name} é o juiz <span className="inline-block">⚖️</span>
                </h1>
                <p className="mx-auto mt-2 max-w-sm text-sm text-paper/60">Juiz: leia a carta em voz alta. Depois, o celular passa por cada jogador em segredo.</p>
              </div>
              <GameCard kind="black" card={state.black} size="lg" className="anim-deal" />
            </>
          ) : (
            <>
              <GameCard kind="black" card={state.black} size="sm" className="anim-deal" />
              <SubmitStatus view={publicView} />
            </>
          )}
          {nextP && (
            <div className="anim-fade-up mt-2 w-full max-w-sm rounded-3xl border border-white/10 bg-coal p-5" style={{ animationDelay: '150ms' }}>
              <p className="text-sm text-paper/60">Passe o celular para</p>
              <div className="mt-2 flex items-center justify-center gap-3">
                <Avatar avatar={nextP.avatar} size={48} />
                <span className="font-display text-3xl uppercase">{nextP.name}</span>
              </div>
              <p className="mt-2 text-xs text-paper/40">Os outros: nada de espiar 👀</p>
              <Button size="lg" className="mt-4 w-full" onClick={() => setPrivateFor(nextP.id)}>
                Sou {nextP.name} · ver cartas
              </Button>
            </div>
          )}
        </div>
      );
    }
  } else if (state.phase === 'judging' && !judgeReady) {
    content = (
      <div className="flex min-h-[70svh] flex-col items-center justify-center gap-5 text-center">
        <div className="anim-pop text-6xl">⚖️</div>
        <p className="text-sm uppercase tracking-[0.25em] text-hot">Todo mundo jogou</p>
        <h1 className="font-display text-3xl uppercase">Celular para o juiz</h1>
        {judge && (
          <div className="flex items-center gap-3">
            <Avatar avatar={judge.avatar} size={52} ring />
            <span className="font-display text-3xl uppercase">{judge.name}</span>
          </div>
        )}
        <p className="max-w-xs text-sm text-paper/60">Revele as cartas uma por uma, leia em voz alta e escolha a melhor. Todo mundo pode olhar agora.</p>
        <Button size="lg" onClick={() => setJudgeReady(true)}>
          Sou o juiz · revelar
        </Button>
      </div>
    );
  } else if (state.phase === 'judging') {
    content = <JudgingPhase view={publicView} actions={actions} canJudge />;
  } else if (state.phase === 'result') {
    content = <ResultPhase view={publicView} actions={actions} canAdvance />;
  } else {
    content = (
      <GameOverPhase view={publicView}>
        <Button size="lg" onClick={() => apply((s) => G.startGame(s))}>
          Jogar de novo
        </Button>
        <Button variant="outline" onClick={onNewSetup}>
          Mudar jogadores
        </Button>
        <Button variant="ghost" onClick={onExit}>
          Voltar ao início
        </Button>
      </GameOverPhase>
    );
  }

  return (
    <div className="min-h-[100svh]">
      <GameHeader
        view={publicView}
        onScores={() => setScores(true)}
        onMenu={() => setMenu(true)}
        left={<Pill>📱 Presencial</Pill>}
      />
      <main key={`${state.phase}-${state.round}-${privateFor ?? ''}-${judgeReady}`} className="mx-auto max-w-5xl px-4 sm:px-6">
        {privateFor && state.phase === 'playing' && (
          <div className="anim-fade-up mt-3 flex items-center justify-between rounded-2xl bg-white/5 px-3 py-2">
            <span className="flex items-center gap-2 text-sm">
              <Avatar avatar={playerById(publicView, privateFor)!.avatar} size={26} />
              Cartas de <b>{playerById(publicView, privateFor)!.name}</b>
            </span>
            <button onClick={() => setPrivateFor(null)} className="text-xs text-paper/50 hover:text-paper">
              Esconder
            </button>
          </div>
        )}
        {content}
      </main>

      <ScoreSheet view={publicView} open={scores} onClose={() => setScores(false)} />
      <Sheet open={menu} onClose={() => setMenu(false)} title="Menu">
        <div className="flex flex-col gap-2.5">
          <Button
            variant="outline"
            onClick={() => {
              setMenu(false);
              setRules(true);
            }}
          >
            📖 Regras
          </Button>
          {(state.phase === 'playing' || state.phase === 'judging') && (
            <Button
              variant="outline"
              onClick={() => {
                setMenu(false);
                setPrivateFor(null);
                apply((s) => G.reassignJudge(s));
              }}
            >
              ⚖️ Passar o juiz para o próximo
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => {
              if (ask('Reiniciar a partida? O placar volta a zero.')) {
                setMenu(false);
                if (state.phase !== 'gameover') track('game_start', 'local');
                apply((s) => {
                  s.phase = 'gameover';
                  G.startGame(s);
                });
              }
            }}
          >
            🔄 Reiniciar partida
          </Button>
          <Button variant="outline" onClick={onNewSetup}>
            👥 Mudar jogadores
          </Button>
          <Button variant="danger" onClick={onExit}>
            🚪 Sair (a partida fica salva)
          </Button>
        </div>
      </Sheet>
      <Sheet open={rules} onClose={() => setRules(false)} title="Regras">
        <RulesContent />
      </Sheet>
    </div>
  );
}
