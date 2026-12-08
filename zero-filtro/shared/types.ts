export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 10;
export const HAND_SIZE = 7;
/** Cartas trocadas por jogador a cada rodada (a jogada conta como uma). */
export const CARDS_RENEWED_PER_ROUND = 3;
export const POINTS_OPTIONS = [3, 5, 7, 10, 15] as const;

export type Phase = 'lobby' | 'playing' | 'judging' | 'result' | 'gameover';
export type Mode = 'online' | 'local';

export interface Settings {
  pointsToWin: number;
  /** Trocar a mão inteira custando 1 ponto. */
  allowHandSwap: boolean;
}

export interface Player {
  id: string;
  name: string;
  avatar: number;
  score: number;
  hand: number[];
  /** Tem pelo menos uma conexão ativa (só faz sentido no modo online). */
  connected: boolean;
  /** Desconectado há tempo suficiente para não travar a rodada. */
  away: boolean;
  disconnectedAt: number | null;
  /** Segredo usado para reconexão. Nunca é enviado para outros jogadores. */
  token: string;
  joinedAt: number;
}

export interface Submission {
  id: string;
  playerId: string;
  card: number;
}

export interface RoundRecord {
  round: number;
  black: number;
  judgeId: string;
  winnerId: string;
  winningCard: number;
  entries: { playerId: string; card: number }[];
}

export interface GameState {
  code: string;
  mode: Mode;
  phase: Phase;
  settings: Settings;
  players: Player[];
  hostId: string;
  judgeId: string | null;
  round: number;
  black: number | null;
  submissions: Submission[];
  revealed: number;
  winnerSubmissionId: string | null;
  history: RoundRecord[];
  blackDeck: number[];
  whiteDeck: number[];
  blackDiscard: number[];
  whiteDiscard: number[];
  gameWinnerId: string | null;
  notice: string | null;
  /** Quem trocou a mão inteira nesta rodada (não troca de novo na virada). */
  freshHands?: string[];
  createdAt: number;
  updatedAt: number;
  version: number;
}

/* ---------- Visão pública (o que cada jogador recebe) ---------- */

export interface PublicPlayer {
  id: string;
  name: string;
  avatar: number;
  score: number;
  connected: boolean;
  away: boolean;
  handCount: number;
  submitted: boolean;
  isHost: boolean;
  isJudge: boolean;
}

export interface PublicSubmission {
  id: string;
  /** null enquanto a carta não foi revelada. */
  card: number | null;
  /** Só aparece depois que o juiz escolheu o vencedor. */
  playerId: string | null;
}

export interface PublicView {
  code: string;
  mode: Mode;
  phase: Phase;
  settings: Settings;
  players: PublicPlayer[];
  hostId: string;
  judgeId: string | null;
  round: number;
  black: number | null;
  submissions: PublicSubmission[];
  submittedCount: number;
  requiredCount: number;
  revealed: number;
  winnerSubmissionId: string | null;
  history: RoundRecord[];
  gameWinnerId: string | null;
  notice: string | null;
  version: number;
  /** Texto de cada carta citada nesta visão, para o app mostrar o texto do servidor
   *  mesmo que o baralho embutido nele seja de outra versão. */
  texts?: { black: Record<number, string>; white: Record<number, string> };
  me: {
    id: string;
    hand: number[];
    submittedCard: number | null;
  } | null;
}

export type Ack<T = object> = ({ ok: true } & T) | { ok: false; error: string };
