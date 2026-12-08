/**
 * Motor do jogo. Funções puras sobre GameState (mutam o estado recebido),
 * usadas tanto pelo servidor (modo online) quanto pelo navegador (modo presencial).
 */
import { BLACK_CARDS, WHITE_CARDS } from './cards.ts';
import {
  CARDS_RENEWED_PER_ROUND,
  HAND_SIZE,
  MAX_PLAYERS,
  MIN_PLAYERS,
  type GameState,
  type Mode,
  type Player,
  type PublicView,
  type Settings,
} from './types.ts';

export type Rng = () => number;

export class GameError extends Error {}

const fail = (msg: string): never => {
  throw new GameError(msg);
};

export function shuffle<T>(arr: T[], rng: Rng = Math.random): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function randomId(len = 10, rng: Rng = Math.random): string {
  const chars = 'abcdefghijkmnopqrstuvwxyz23456789';
  let s = '';
  for (let i = 0; i < len; i++) s += chars[Math.floor(rng() * chars.length)];
  return s;
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function createGame(code: string, mode: Mode, settings?: Partial<Settings>): GameState {
  const now = Date.now();
  return {
    code,
    mode,
    phase: 'lobby',
    settings: { pointsToWin: 5, allowHandSwap: true, ...settings },
    players: [],
    hostId: '',
    judgeId: null,
    round: 0,
    black: null,
    submissions: [],
    revealed: 0,
    winnerSubmissionId: null,
    history: [],
    blackDeck: [],
    whiteDeck: [],
    blackDiscard: [],
    whiteDiscard: [],
    gameWinnerId: null,
    notice: null,
    createdAt: now,
    updatedAt: now,
    version: 0,
  };
}

export function touch(s: GameState) {
  s.updatedAt = Date.now();
  s.version++;
}

export const getPlayer = (s: GameState, id: string) => s.players.find((p) => p.id === id);

const requirePlayer = (s: GameState, id: string): Player => getPlayer(s, id) ?? fail('Jogador não encontrado.');

export function uniqueName(s: GameState, raw: string): string {
  const base = raw.trim().replace(/\s+/g, ' ').slice(0, 18) || 'Sem Nome';
  const taken = new Set(s.players.map((p) => p.name.toLowerCase()));
  if (!taken.has(base.toLowerCase())) return base;
  for (let i = 2; ; i++) {
    const n = `${base} ${i}`;
    if (!taken.has(n.toLowerCase())) return n;
  }
}

export function addPlayer(
  s: GameState,
  data: { id: string; name: string; avatar: number; token?: string },
  rng: Rng = Math.random,
): Player {
  if (s.players.length >= MAX_PLAYERS) fail(`A sala está cheia (máximo de ${MAX_PLAYERS}).`);
  const p: Player = {
    id: data.id,
    name: uniqueName(s, data.name),
    avatar: data.avatar,
    score: 0,
    hand: [],
    connected: true,
    away: false,
    disconnectedAt: null,
    token: data.token ?? randomId(24, rng),
    joinedAt: Date.now(),
  };
  s.players.push(p);
  if (!s.hostId) s.hostId = p.id;
  // Entrou com a partida em andamento: recebe a mão e já pode jogar.
  if (s.phase !== 'lobby' && s.phase !== 'gameover') refillHand(s, p);
  touch(s);
  return p;
}

/* ---------- Baralhos ---------- */

function drawWhite(s: GameState, rng: Rng): number | null {
  if (s.whiteDeck.length === 0) {
    s.whiteDeck = shuffle(s.whiteDiscard, rng);
    s.whiteDiscard = [];
  }
  return s.whiteDeck.pop() ?? null;
}

function drawBlack(s: GameState, rng: Rng): number {
  if (s.blackDeck.length === 0) {
    s.blackDeck = shuffle(s.blackDiscard, rng);
    s.blackDiscard = [];
  }
  return s.blackDeck.pop() ?? fail('Acabaram as cartas pretas.');
}

function refillHand(s: GameState, p: Player, rng: Rng = Math.random) {
  while (p.hand.length < HAND_SIZE) {
    const c = drawWhite(s, rng);
    if (c === null) break;
    p.hand.push(c);
  }
}

/* ---------- Fluxo da partida ---------- */

/** Jogadores que podem participar ativamente (não estão ausentes). */
export const activePlayers = (s: GameState) => s.players.filter((p) => !p.away);

/** Quem precisa jogar uma carta nesta rodada. */
export const requiredSubmitters = (s: GameState) => s.players.filter((p) => p.id !== s.judgeId && !p.away);

export function startGame(s: GameState, rng: Rng = Math.random) {
  if (s.phase !== 'lobby' && s.phase !== 'gameover') fail('A partida já começou.');
  if (activePlayers(s).length < MIN_PLAYERS) fail(`São necessários pelo menos ${MIN_PLAYERS} jogadores.`);
  s.blackDeck = shuffle(range(BLACK_CARDS.length), rng);
  s.whiteDeck = shuffle(range(WHITE_CARDS.length), rng);
  s.blackDiscard = [];
  s.whiteDiscard = [];
  s.history = [];
  s.round = 0;
  s.gameWinnerId = null;
  s.black = null;
  s.notice = null;
  for (const p of s.players) {
    p.score = 0;
    p.hand = [];
  }
  const candidates = activePlayers(s);
  s.judgeId = candidates[Math.floor(rng() * candidates.length)].id;
  startRound(s, rng);
}

function startRound(s: GameState, rng: Rng) {
  s.round++;
  s.black = drawBlack(s, rng);
  s.submissions = [];
  s.revealed = 0;
  s.winnerSubmissionId = null;
  s.phase = 'playing';
  s.freshHands = [];
  for (const p of s.players) refillHand(s, p, rng);
  touch(s);
}

/** Compra até n cartas novas ANTES de descartar as velhas, para elas não voltarem na hora. */
function drawFresh(s: GameState, n: number, rng: Rng): number[] {
  const fresh: number[] = [];
  while (fresh.length < n) {
    const c = drawWhite(s, rng);
    if (c === null) break;
    fresh.push(c);
  }
  return fresh;
}

/**
 * Na virada da rodada, cada um troca CARDS_RENEWED_PER_ROUND cartas no total:
 * quem jogou já trocou a carta jogada e troca mais as mais antigas; o juiz troca as mais antigas.
 * A mão fica em ordem de chegada (índice 0 = carta mais antiga).
 */
function renewHands(s: GameState, played: Set<string>, rng: Rng) {
  const skip = new Set(s.freshHands ?? []);
  for (const p of s.players) {
    if (skip.has(p.id)) continue;
    const extra = Math.min(p.hand.length, CARDS_RENEWED_PER_ROUND - (played.has(p.id) ? 1 : 0));
    if (extra <= 0) continue;
    const fresh = drawFresh(s, extra, rng);
    s.whiteDiscard.push(...p.hand.splice(0, fresh.length));
    p.hand.push(...fresh);
  }
}

function nextJudgeAfter(s: GameState, currentId: string | null): Player | null {
  const n = s.players.length;
  if (n === 0) return null;
  const start = Math.max(0, s.players.findIndex((p) => p.id === currentId));
  for (let k = 1; k <= n; k++) {
    const p = s.players[(start + k) % n];
    if (!p.away) return p;
  }
  return null;
}

export function submitCard(s: GameState, playerId: string, card: number, rng: Rng = Math.random) {
  if (s.phase !== 'playing') fail('Não é hora de jogar cartas.');
  if (playerId === s.judgeId) fail('O juiz não joga nesta rodada.');
  const p = requirePlayer(s, playerId);
  if (s.submissions.some((x) => x.playerId === playerId)) fail('Você já jogou nesta rodada.');
  const idx = p.hand.indexOf(card);
  if (idx < 0) fail('Essa carta não está na sua mão.');
  p.hand.splice(idx, 1);
  s.submissions.push({ id: randomId(8, rng), playerId, card });
  // Recebe outra carta automaticamente.
  refillHand(s, p, rng);
  touch(s);
  maybeStartJudging(s, rng);
}

/** Desfaz a jogada enquanto os outros ainda estão escolhendo. */
export function retractCard(s: GameState, playerId: string) {
  if (s.phase !== 'playing') fail('Agora não dá mais para trocar.');
  const i = s.submissions.findIndex((x) => x.playerId === playerId);
  if (i < 0) fail('Você ainda não jogou.');
  const p = requirePlayer(s, playerId);
  const [sub] = s.submissions.splice(i, 1);
  // devolve a carta comprada para o topo do baralho e a jogada para a mão
  if (p.hand.length >= HAND_SIZE) {
    const drawn = p.hand.pop();
    if (drawn !== undefined) s.whiteDeck.push(drawn);
  }
  // a carta volta como "antiga" (ela já estava na mão antes da compra)
  p.hand.unshift(sub.card);
  touch(s);
}

export function maybeStartJudging(s: GameState, rng: Rng = Math.random) {
  if (s.phase !== 'playing') return;
  const required = requiredSubmitters(s);
  const done = required.every((p) => s.submissions.some((x) => x.playerId === p.id));
  if (done && s.submissions.length > 0) {
    s.submissions = shuffle(s.submissions, rng);
    s.revealed = 0;
    s.phase = 'judging';
    touch(s);
  }
}

export function reveal(s: GameState, judgeId: string, all = false) {
  if (s.phase !== 'judging') fail('Não é hora de revelar.');
  if (judgeId !== s.judgeId) fail('Só o juiz revela as cartas.');
  s.revealed = all ? s.submissions.length : Math.min(s.submissions.length, s.revealed + 1);
  touch(s);
}

export function pickWinner(s: GameState, judgeId: string, submissionId: string) {
  if (s.phase !== 'judging') fail('Não é hora de escolher.');
  if (judgeId !== s.judgeId) fail('Só o juiz escolhe a vencedora.');
  if (s.revealed < s.submissions.length) fail('Revele todas as cartas antes de escolher.');
  const sub = s.submissions.find((x) => x.id === submissionId) ?? fail('Carta inválida.');
  const winner = getPlayer(s, sub.playerId);
  if (winner) winner.score++;
  s.winnerSubmissionId = sub.id;
  s.history.push({
    round: s.round,
    black: s.black!,
    judgeId,
    winnerId: sub.playerId,
    winningCard: sub.card,
    entries: s.submissions.map((x) => ({ playerId: x.playerId, card: x.card })),
  });
  if (winner && winner.score >= s.settings.pointsToWin) s.gameWinnerId = winner.id;
  s.phase = 'result';
  touch(s);
}

export function nextRound(s: GameState, rng: Rng = Math.random) {
  if (s.phase !== 'result') fail('A rodada ainda não terminou.');
  if (s.black !== null) s.blackDiscard.push(s.black);
  const played = new Set(s.submissions.map((x) => x.playerId));
  for (const x of s.submissions) s.whiteDiscard.push(x.card);
  s.submissions = [];
  if (s.gameWinnerId) {
    s.phase = 'gameover';
    touch(s);
    return;
  }
  if (activePlayers(s).length < 2) {
    endForLackOfPlayers(s);
    return;
  }
  s.judgeId = nextJudgeAfter(s, s.judgeId)?.id ?? null;
  s.notice = null;
  renewHands(s, played, rng);
  startRound(s, rng);
}

function endForLackOfPlayers(s: GameState) {
  const ranking = [...s.players].sort((a, b) => b.score - a.score);
  s.gameWinnerId = ranking[0]?.id ?? null;
  s.phase = 'gameover';
  s.notice = 'Partida encerrada: jogadores insuficientes.';
  touch(s);
}

/**
 * Troca o juiz da rodada atual (juiz ausente, ou o anfitrião passou a vez).
 * Se o novo juiz já tinha jogado, a carta dele volta para a mão.
 */
export function reassignJudge(s: GameState, newJudgeId?: string, rng: Rng = Math.random) {
  if (s.phase !== 'playing' && s.phase !== 'judging') fail('Só dá para trocar o juiz durante a rodada.');
  const next = newJudgeId ? requirePlayer(s, newJudgeId) : nextJudgeAfter(s, s.judgeId);
  if (!next || next.id === s.judgeId) return fail('Não há outro jogador para ser juiz.');
  if (next.away) fail('Esse jogador está ausente.');
  s.judgeId = next.id;
  const i = s.submissions.findIndex((x) => x.playerId === next.id);
  if (i >= 0) {
    const [sub] = s.submissions.splice(i, 1);
    // devolve a carta jogada; a carta extra comprada volta ao baralho
    if (next.hand.length >= HAND_SIZE) {
      const drawn = next.hand.pop();
      if (drawn !== undefined) s.whiteDeck.push(drawn);
    }
    next.hand.push(sub.card);
  }
  s.notice = `${next.name} agora é o juiz desta rodada.`;
  if (s.phase === 'judging') {
    s.revealed = Math.min(s.revealed, s.submissions.length);
    if (s.submissions.length === 0) {
      s.phase = 'playing';
    }
  }
  touch(s);
  maybeStartJudging(s, rng);
}

/** Troca a mão inteira, custa 1 ponto. */
export function swapHand(s: GameState, playerId: string, rng: Rng = Math.random) {
  if (!s.settings.allowHandSwap) fail('Troca de mão desativada nesta sala.');
  if (s.phase !== 'playing') fail('Só dá para trocar a mão durante a escolha.');
  const p = requirePlayer(s, playerId);
  if (s.submissions.some((x) => x.playerId === playerId)) fail('Você já jogou nesta rodada.');
  if (p.score < 1) fail('Você precisa de 1 ponto para trocar a mão.');
  p.score--;
  const fresh = drawFresh(s, HAND_SIZE, rng);
  s.whiteDiscard.push(...p.hand);
  p.hand = fresh;
  refillHand(s, p, rng);
  (s.freshHands ??= []).push(p.id);
  touch(s);
}

/** Jogador sai definitivamente da sala. */
export function removePlayer(s: GameState, playerId: string, rng: Rng = Math.random) {
  const idx = s.players.findIndex((p) => p.id === playerId);
  if (idx < 0) return;
  const [p] = s.players.splice(idx, 1);
  s.whiteDiscard.push(...p.hand);
  const subIdx = s.submissions.findIndex((x) => x.playerId === playerId);
  if (subIdx >= 0 && (s.phase === 'playing' || s.phase === 'judging')) {
    const [sub] = s.submissions.splice(subIdx, 1);
    s.whiteDiscard.push(sub.card);
    s.revealed = Math.min(s.revealed, s.submissions.length);
  }
  if (s.hostId === playerId) s.hostId = (s.players.find((x) => x.connected) ?? s.players[0])?.id ?? '';
  touch(s);

  if (s.phase === 'lobby' || s.phase === 'gameover') return;
  if (activePlayers(s).length < 2) {
    endForLackOfPlayers(s);
    return;
  }
  if (s.judgeId === playerId) {
    if (s.phase === 'result') {
      // o juiz já escolheu; a próxima rodada segue a ordem a partir de quem estava antes dele
      s.judgeId = s.players[(idx - 1 + s.players.length) % s.players.length].id;
    } else {
      s.judgeId = null;
      const next = s.players[idx % s.players.length];
      const candidate = next && !next.away ? next : nextJudgeAfter(s, next?.id ?? null);
      reassignJudge(s, candidate?.id, rng);
      s.notice = `${p.name} saiu. ${candidate?.name} agora é o juiz.`;
    }
  } else {
    s.notice = `${p.name} saiu da partida.`;
  }
  if (s.phase === 'judging' && s.submissions.length === 0) s.phase = 'playing';
  maybeStartJudging(s, rng);
}

export function setAway(s: GameState, playerId: string, away: boolean, rng: Rng = Math.random) {
  const p = getPlayer(s, playerId);
  if (!p || p.away === away) return;
  p.away = away;
  touch(s);
  if (away) maybeStartJudging(s, rng);
}

export function updateSettings(s: GameState, patch: Partial<Settings>) {
  if (patch.pointsToWin !== undefined) {
    const v = Math.round(Number(patch.pointsToWin));
    if (!Number.isFinite(v) || v < 1 || v > 50) fail('Pontuação inválida.');
    if (s.phase !== 'lobby' && s.phase !== 'gameover') {
      const top = Math.max(0, ...s.players.map((p) => p.score));
      if (v <= top) fail('Alguém já tem essa pontuação.');
    }
    s.settings.pointsToWin = v;
  }
  if (patch.allowHandSwap !== undefined) s.settings.allowHandSwap = !!patch.allowHandSwap;
  touch(s);
}

/** Volta para o lobby, zerando o placar. */
export function backToLobby(s: GameState) {
  for (const p of s.players) {
    p.score = 0;
    p.hand = [];
  }
  Object.assign(s, {
    phase: 'lobby',
    judgeId: null,
    round: 0,
    black: null,
    submissions: [],
    revealed: 0,
    winnerSubmissionId: null,
    history: [],
    gameWinnerId: null,
    notice: null,
  });
  touch(s);
}

/* ---------- Visão filtrada por jogador ---------- */

export function viewFor(s: GameState, playerId: string | null): PublicView {
  const showOwners = s.phase === 'result' || s.phase === 'gameover';
  const me = playerId ? getPlayer(s, playerId) : undefined;
  const mySub = me ? s.submissions.find((x) => x.playerId === me.id) : undefined;
  return {
    code: s.code,
    mode: s.mode,
    phase: s.phase,
    settings: { ...s.settings },
    players: s.players.map((p) => ({
      id: p.id,
      name: p.name,
      avatar: p.avatar,
      score: p.score,
      connected: p.connected,
      away: p.away,
      handCount: p.hand.length,
      submitted: s.submissions.some((x) => x.playerId === p.id),
      isHost: p.id === s.hostId,
      isJudge: p.id === s.judgeId,
    })),
    hostId: s.hostId,
    judgeId: s.judgeId,
    round: s.round,
    black: s.black,
    // Durante a escolha ninguém vê as cartas jogadas (nem quantas são de quem).
    submissions:
      s.phase === 'playing'
        ? []
        : s.submissions.map((x, i) => ({
            id: x.id,
            card: showOwners || i < s.revealed ? x.card : null,
            playerId: showOwners ? x.playerId : null,
          })),
    submittedCount: s.submissions.length,
    requiredCount: requiredSubmitters(s).length,
    revealed: s.revealed,
    winnerSubmissionId: s.winnerSubmissionId,
    history: s.history,
    gameWinnerId: s.gameWinnerId,
    notice: s.notice,
    version: s.version,
    texts: s.mode === 'online' ? collectTexts(s, me?.hand ?? []) : undefined,
    me: me ? { id: me.id, hand: [...me.hand], submittedCard: mySub?.card ?? null } : null,
  };
}

/** Textos das cartas que aparecem numa visão (só as que o jogador pode ver). */
function collectTexts(s: GameState, hand: number[]) {
  const black: Record<number, string> = {};
  const white: Record<number, string> = {};
  const b = (i: number | null) => {
    if (i !== null && BLACK_CARDS[i] !== undefined) black[i] = BLACK_CARDS[i];
  };
  const w = (i: number | null) => {
    if (i !== null && WHITE_CARDS[i] !== undefined) white[i] = WHITE_CARDS[i];
  };
  b(s.black);
  hand.forEach(w);
  const showOwners = s.phase === 'result' || s.phase === 'gameover';
  if (s.phase !== 'playing') s.submissions.forEach((x, i) => (showOwners || i < s.revealed) && w(x.card));
  for (const h of s.history) {
    b(h.black);
    w(h.winningCard);
    h.entries.forEach((e) => w(e.card));
  }
  return { black, white };
}
