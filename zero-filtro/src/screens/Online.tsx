import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { MAX_PLAYERS, MIN_PLAYERS, POINTS_OPTIONS, type PublicView } from '../../shared/types.ts';
import {
  GameHeader,
  GameOverPhase,
  JudgingPhase,
  PlayerChip,
  PlayingPhase,
  ResultPhase,
  RulesContent,
  ScoreSheet,
  playerById,
  type GameActions,
} from '../components/game.tsx';
import { AVATARS, Avatar, Button, Pill, Sheet, ask, cx, saveLocal } from '../components/ui.tsx';
import type { ConnStatus } from '../online/useOnline.ts';
import { PUBLIC_URL } from '../config.ts';

/* ---------- Perfil (nome + avatar) ---------- */
const PROFILE_KEY = 'zf-profile';
export const loadProfile = (): { name: string; avatar: number } => {
  try {
    return { name: '', avatar: Math.floor(Math.random() * AVATARS.length), ...JSON.parse(localStorage.getItem(PROFILE_KEY) ?? '{}') };
  } catch {
    return { name: '', avatar: 0 };
  }
};

export function AvatarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-2">
      {AVATARS.map((_, i) => (
        <button key={i} type="button" onClick={() => onChange(i)} aria-label={`Avatar ${i + 1}`} aria-pressed={value === i} className="shrink-0">
          <Avatar avatar={i} size={44} ring={value === i} className={cx('transition', value !== i && 'opacity-60 hover:opacity-100')} />
        </button>
      ))}
    </div>
  );
}

const inputCls =
  'w-full rounded-2xl border-2 border-white/10 bg-white/[0.04] px-4 py-3.5 text-lg font-semibold text-paper placeholder:text-paper/30 outline-none transition focus:border-acid';

export function OnlineEntry({
  initialCode,
  onBack,
  onEnter,
  status,
}: {
  initialCode: string;
  onBack: () => void;
  onEnter: (kind: 'create' | 'join', data: { name: string; avatar: number; code?: string }) => Promise<boolean>;
  status: ConnStatus;
}) {
  const [profile, setProfile] = useState(loadProfile);
  const [tab, setTab] = useState<'create' | 'join'>(initialCode ? 'join' : 'create');
  const [code, setCode] = useState(initialCode);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.name.trim()) return;
    saveLocal(PROFILE_KEY, profile);
    setBusy(true);
    await onEnter(tab, { ...profile, code });
    setBusy(false);
  };

  return (
    <main className="mx-auto flex min-h-[100svh] max-w-md flex-col px-5 py-6">
      <button onClick={onBack} className="self-start text-sm text-paper/60 hover:text-paper">
        ← Voltar
      </button>
      <div className="mt-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-hot">Modo online</p>
        <h1 className="mt-2 font-display text-4xl uppercase leading-none">{tab === 'create' ? 'Criar sala' : 'Entrar na sala'}</h1>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-1 rounded-2xl bg-white/5 p-1">
        {(['create', 'join'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cx('rounded-xl py-2.5 text-sm font-bold transition', tab === t ? 'bg-paper text-ink' : 'text-paper/60')}
          >
            {t === 'create' ? 'Criar sala' : 'Tenho um código'}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="anim-fade-up mt-6 flex flex-1 flex-col gap-5" key={tab}>
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-paper/50">Seu nome</span>
          <input
            className={inputCls}
            value={profile.name}
            maxLength={18}
            autoComplete="nickname"
            placeholder="Como vão te zoar?"
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />
        </label>
        <div>
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-paper/50">Seu avatar</span>
          <AvatarPicker value={profile.avatar} onChange={(avatar) => setProfile({ ...profile, avatar })} />
        </div>
        {tab === 'join' && (
          <label className="block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-paper/50">Código da sala</span>
            <input
              className={cx(inputCls, 'text-center font-display text-3xl tracking-[0.4em] uppercase')}
              value={code}
              maxLength={4}
              autoCapitalize="characters"
              autoCorrect="off"
              placeholder="ABCD"
              onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
            />
          </label>
        )}
        <div className="mt-auto pt-4">
          <Button
            size="lg"
            className="w-full"
            disabled={busy || !profile.name.trim() || (tab === 'join' && code.length !== 4) || status !== 'online'}
            type="submit"
          >
            {status !== 'online' ? 'Conectando…' : busy ? 'Só um segundo…' : tab === 'create' ? 'Criar sala' : 'Entrar'}
          </Button>
        </div>
      </form>
    </main>
  );
}

/* ---------- Lobby ---------- */
function Lobby({ view, call, onLeave }: { view: PublicView; call: (ev: string, p?: unknown) => Promise<unknown>; onLeave: () => void }) {
  const isHost = view.hostId === view.me?.id;
  const link = `${PUBLIC_URL}/?sala=${view.code}`;
  const [qr, setQr] = useState('');
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    QRCode.toDataURL(link, { margin: 1, width: 360, color: { dark: '#0c0a0f', light: '#f4efe6' } }).then(setQr);
  }, [link]);

  const share = async () => {
    const text = `Bora jogar Zero Filtro? Sala ${view.code}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Zero Filtro', text, url: link });
        return;
      } catch {
        /* cancelado */
      }
    }
    await navigator.clipboard?.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const enough = view.players.filter((p) => !p.away).length >= MIN_PLAYERS;

  return (
    <main className="mx-auto max-w-4xl px-5 py-6">
      <div className="flex items-center justify-between">
        <button onClick={onLeave} className="text-sm text-paper/60 hover:text-hot">
          ← Sair da sala
        </button>
        <Pill tone="hot">+16</Pill>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.1fr]">
        <section className="anim-fade-up rounded-3xl bg-paper p-6 text-ink shadow-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-ink/50">Código da sala</p>
          <p className="mt-1 font-display text-6xl tracking-[0.15em] sm:text-7xl" data-testid="room-code">
            {view.code}
          </p>
          <div className="mt-4 flex items-center gap-4">
            {qr && <img src={qr} alt="QR code para entrar na sala" className="h-28 w-28 rounded-xl" />}
            <p className="text-sm text-ink/65">Escaneie o QR code, abra o link ou digite o código em “Tenho um código”.</p>
          </div>
          <button
            onClick={share}
            className="mt-5 w-full rounded-2xl bg-ink py-3.5 font-display text-sm uppercase tracking-wider text-paper transition active:translate-y-[2px]"
          >
            {copied ? '✓ Link copiado!' : '📲 Convidar amigos'}
          </button>
        </section>

        <section className="anim-fade-up" style={{ animationDelay: '100ms' }}>
          <div className="mb-3 flex items-end justify-between">
            <h2 className="font-display text-2xl uppercase">Jogadores</h2>
            <span className="text-sm text-paper/50">
              {view.players.length}/{MAX_PLAYERS}
            </span>
          </div>
          <ul className="space-y-2">
            {view.players.map((p, i) => (
              <li key={p.id} className="anim-deal" style={{ animationDelay: `${i * 50}ms` }}>
                <PlayerChip p={p}>
                  {p.id === view.me?.id ? (
                    <span className="text-xs text-paper/40">você</span>
                  ) : (
                    isHost && (
                      <button
                        onClick={() => ask(`Remover ${p.name} da sala?`) && call('room:kick', { playerId: p.id })}
                        className="rounded-full px-2 py-1 text-xs text-paper/40 hover:bg-hot/10 hover:text-hot"
                      >
                        remover
                      </button>
                    )
                  )}
                </PlayerChip>
              </li>
            ))}
            {Array.from({ length: Math.max(0, MIN_PLAYERS - view.players.length) }).map((_, i) => (
              <li key={`empty${i}`} className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-white/10 px-3 py-2.5 text-paper/30">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/5">?</span>
                Esperando alguém sem vergonha…
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="anim-fade-up mt-6 rounded-3xl border border-white/10 bg-coal p-5" style={{ animationDelay: '200ms' }}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-paper/50">Pontos para vencer</p>
            <div className="flex gap-1.5">
              {POINTS_OPTIONS.map((n) => (
                <button
                  key={n}
                  disabled={!isHost}
                  onClick={() => call('game:settings', { pointsToWin: n })}
                  className={cx(
                    'h-11 w-11 rounded-xl font-display transition',
                    view.settings.pointsToWin === n ? 'bg-acid text-ink' : 'bg-white/5 text-paper/70 enabled:hover:bg-white/10',
                  )}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <label className={cx('flex items-center gap-3', isHost ? 'cursor-pointer' : 'opacity-70')}>
            <input
              type="checkbox"
              className="h-5 w-5 accent-[#d7ff3d]"
              checked={view.settings.allowHandSwap}
              disabled={!isHost}
              onChange={(e) => call('game:settings', { allowHandSwap: e.target.checked })}
            />
            <span className="text-sm">
              <b>Troca de mão</b>
              <span className="block text-paper/50">Trocar as 7 cartas custa 1 ponto</span>
            </span>
          </label>
        </div>
        <div className="mt-5">
          {isHost ? (
            <Button size="lg" className="w-full" disabled={!enough} onClick={() => call('game:start')}>
              {enough ? 'Começar a partida' : `Mínimo de ${MIN_PLAYERS} jogadores`}
            </Button>
          ) : (
            <p className="rounded-2xl bg-white/5 py-4 text-center text-sm text-paper/60">
              Aguardando <b className="text-paper">{playerById(view, view.hostId)?.name}</b> começar a partida…
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

/* ---------- Partida online ---------- */
export function OnlineGame({
  view,
  status,
  call,
  onLeave,
}: {
  view: PublicView;
  status: ConnStatus;
  call: (ev: string, p?: unknown) => Promise<unknown>;
  onLeave: () => void;
}) {
  const [scores, setScores] = useState(false);
  const [menu, setMenu] = useState(false);
  const [rules, setRules] = useState(false);
  const isHost = view.hostId === view.me?.id;
  const isJudge = view.judgeId === view.me?.id;
  const iSubmitted = view.me?.submittedCard !== null;
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view.phase, view.round, iSubmitted]);

  const actions: GameActions = {
    submit: (card) => call('game:submit', { card }),
    retract: () => call('game:retract'),
    reveal: (all) => call('game:reveal', { all }),
    pick: (submissionId) => call('game:pick', { submissionId }),
    next: () => call('game:next'),
    swapHand: () => call('game:swapHand'),
  };

  const leave = () => {
    if (ask('Sair da sala? Você perde sua mão e seus pontos.')) onLeave();
  };

  const banner =
    status !== 'online' ? (
      <div className="fixed inset-x-0 top-0 z-[70] bg-hot py-1.5 text-center text-xs font-bold uppercase tracking-wider text-white">Reconectando…</div>
    ) : null;

  if (view.phase === 'lobby') {
    return (
      <>
        {banner}
        <Lobby view={view} call={call} onLeave={leave} />
      </>
    );
  }

  const judge = playerById(view, view.judgeId);
  const host = playerById(view, view.hostId);

  return (
    <div className="min-h-[100svh]">
      {banner}
      <GameHeader
        view={view}
        onScores={() => setScores(true)}
        onMenu={() => setMenu(true)}
        left={
          <span className="rounded-lg bg-white/5 px-2.5 py-1 font-display text-sm tracking-[0.2em]" title="Código da sala">
            {view.code}
          </span>
        }
      />
      <main key={`${view.phase}-${view.round}`} className="mx-auto max-w-5xl px-4 sm:px-6">
        {view.phase === 'playing' && view.me && <PlayingPhase view={view} actions={actions} />}
        {view.phase === 'judging' && <JudgingPhase view={view} actions={actions} canJudge={isJudge} />}
        {view.phase === 'result' && (
          <ResultPhase
            view={view}
            actions={actions}
            canAdvance={isJudge || isHost}
            waitingFor={`Aguardando ${judge?.name ?? 'o juiz'} ou ${host?.name ?? 'o anfitrião'} avançar…`}
          />
        )}
        {view.phase === 'gameover' && (
          <GameOverPhase view={view}>
            {isHost ? (
              <>
                <Button size="lg" onClick={() => call('game:restart')}>
                  Jogar de novo
                </Button>
                <Button variant="outline" onClick={() => call('game:lobby')}>
                  Voltar ao lobby
                </Button>
              </>
            ) : (
              <p className="rounded-2xl bg-white/5 py-4 text-center text-sm text-paper/60">Aguardando {host?.name} decidir se tem revanche…</p>
            )}
            <Button variant="danger" onClick={onLeave}>
              Sair da sala
            </Button>
          </GameOverPhase>
        )}
      </main>

      <ScoreSheet view={view} open={scores} onClose={() => setScores(false)} />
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
          {isHost && (view.phase === 'playing' || view.phase === 'judging') && (
            <Button
              variant="outline"
              onClick={() => {
                setMenu(false);
                call('game:skipJudge');
              }}
            >
              ⚖️ Passar o juiz para o próximo
            </Button>
          )}
          {isHost && view.phase !== 'gameover' && (
            <>
              <Button
                variant="outline"
                onClick={() => {
                  if (ask('Reiniciar a partida? O placar volta a zero.')) {
                    setMenu(false);
                    call('game:restart');
                  }
                }}
              >
                🔄 Reiniciar partida
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  if (ask('Voltar todos para o lobby? O placar volta a zero.')) {
                    setMenu(false);
                    call('game:lobby');
                  }
                }}
              >
                🏠 Voltar ao lobby
              </Button>
            </>
          )}
          <Button variant="danger" onClick={leave}>
            🚪 Sair da sala
          </Button>
          <p className="mt-2 text-center text-xs text-paper/40">
            Sala {view.code} · {view.players.length} jogadores {isHost && '· você é o anfitrião 👑'}
          </p>
        </div>
      </Sheet>
      <Sheet open={rules} onClose={() => setRules(false)} title="Regras">
        <RulesContent />
      </Sheet>
    </div>
  );
}
