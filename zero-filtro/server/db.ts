import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { GameState } from '../shared/types.ts';

/**
 * Persistência das salas em SQLite (módulo nativo do Node, sem dependências).
 * Cada sala é salva como JSON; se o servidor reiniciar, as salas voltam e os
 * jogadores reconectam automaticamente.
 */
export interface TrackEvent {
  type: 'visit' | 'room_create' | 'game_start' | 'game_finish';
  mode?: 'online' | 'local';
  platform?: 'web' | 'ios';
  visitor?: string;
}

export interface Suggestion {
  id: number;
  kind: 'white' | 'black';
  text: string;
  author: string | null;
  status: 'new' | 'approved' | 'rejected';
  createdAt: number;
}

export interface DayStats {
  day: string;
  visits: number;
  visitsIos: number;
  visitors: number;
  roomsCreated: number;
  started: { online: number; local: number };
  finished: { online: number; local: number };
}

const emptyDay = (day: string): DayStats => ({
  day,
  visits: 0,
  visitsIos: 0,
  visitors: 0,
  roomsCreated: 0,
  started: { online: 0, local: 0 },
  finished: { online: 0, local: 0 },
});

const dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' });
/** Data AAAA-MM-DD no horário de Brasília. */
export const dayKey = (ts = Date.now()) => dayFmt.format(ts);

export class RoomStore {
  private db: DatabaseSync;

  constructor(file = process.env.DB_FILE ?? path.join(process.env.DATA_DIR ?? 'data', 'zero-filtro.db')) {
    if (file !== ':memory:') mkdirSync(path.dirname(file), { recursive: true });
    this.db = new DatabaseSync(file);
    this.db.exec(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS rooms (
        code TEXT PRIMARY KEY,
        state TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        day TEXT NOT NULL,
        type TEXT NOT NULL,
        mode TEXT,
        platform TEXT,
        visitor TEXT,
        ts INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS events_day ON events (day, type);
      CREATE TABLE IF NOT EXISTS suggestions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        kind TEXT NOT NULL,
        text TEXT NOT NULL,
        author TEXT,
        status TEXT NOT NULL DEFAULT 'new',
        created_at INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS finished_games (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT NOT NULL,
        winner TEXT,
        rounds INTEGER NOT NULL,
        players TEXT NOT NULL,
        finished_at INTEGER NOT NULL
      );
    `);
  }

  save(s: GameState) {
    this.db
      .prepare(
        `INSERT INTO rooms (code, state, updated_at) VALUES (?, ?, ?)
         ON CONFLICT(code) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at`,
      )
      .run(s.code, JSON.stringify(s), s.updatedAt);
  }

  loadRecent(maxAgeMs: number): GameState[] {
    const rows = this.db
      .prepare('SELECT state FROM rooms WHERE updated_at > ?')
      .all(Date.now() - maxAgeMs) as { state: string }[];
    return rows.map((r) => JSON.parse(r.state) as GameState);
  }

  delete(code: string) {
    this.db.prepare('DELETE FROM rooms WHERE code = ?').run(code);
  }

  deleteOlderThan(maxAgeMs: number) {
    this.db.prepare('DELETE FROM rooms WHERE updated_at <= ?').run(Date.now() - maxAgeMs);
  }

  /* ---------- Estatísticas anônimas (painel) ---------- */

  /** Registra um evento: visit, room_create, game_start, game_finish. Nenhum nome é guardado. */
  track(e: TrackEvent) {
    this.db
      .prepare('INSERT INTO events (day, type, mode, platform, visitor, ts) VALUES (?, ?, ?, ?, ?, ?)')
      .run(dayKey(), e.type, e.mode ?? null, e.platform ?? null, e.visitor ?? null, Date.now());
  }

  /** Números por dia dos últimos `days` dias (dia no fuso de Brasília). */
  report(days: number) {
    const from = dayKey(Date.now() - (days - 1) * 86_400_000);
    const rows = this.db
      .prepare(
        `SELECT day, type, COALESCE(mode, '') AS mode, COALESCE(platform, '') AS platform,
                COUNT(*) AS n, COUNT(DISTINCT visitor) AS uniq
         FROM events WHERE day >= ? GROUP BY day, type, mode, platform`,
      )
      .all(from) as { day: string; type: string; mode: string; platform: string; n: number; uniq: number }[];
    const list: DayStats[] = [];
    for (let i = days - 1; i >= 0; i--) list.push(emptyDay(dayKey(Date.now() - i * 86_400_000)));
    const byDay = new Map(list.map((d) => [d.day, d]));
    for (const r of rows) {
      const d = byDay.get(r.day);
      if (!d) continue;
      if (r.type === 'visit') {
        d.visits += r.n;
        if (r.platform === 'ios') d.visitsIos += r.n;
      } else if (r.type === 'room_create') d.roomsCreated += r.n;
      else if (r.type === 'game_start' || r.type === 'game_finish') {
        const key = r.type === 'game_start' ? 'started' : 'finished';
        if (r.mode === 'online' || r.mode === 'local') d[key][r.mode] += r.n;
      }
    }
    // visitantes únicos: o identificador anônimo muda todo dia, então conta-se por dia
    const uniq = this.db
      .prepare(`SELECT day, COUNT(DISTINCT visitor) AS n FROM events WHERE type = 'visit' AND day >= ? GROUP BY day`)
      .all(from) as { day: string; n: number }[];
    for (const u of uniq) {
      const d = byDay.get(u.day);
      if (d) d.visitors = u.n;
    }
    return list;
  }

  addSuggestion(kind: 'white' | 'black', text: string, author: string) {
    this.db
      .prepare('INSERT INTO suggestions (kind, text, author, created_at) VALUES (?, ?, ?, ?)')
      .run(kind, text, author || null, Date.now());
  }

  listSuggestions() {
    return this.db
      .prepare('SELECT id, kind, text, author, status, created_at AS createdAt FROM suggestions ORDER BY id DESC LIMIT 1000')
      .all() as unknown as Suggestion[];
  }

  setSuggestionStatus(id: number, status: Suggestion['status']) {
    return this.db.prepare('UPDATE suggestions SET status = ? WHERE id = ?').run(status, id).changes > 0;
  }

  deleteOldEvents(maxAgeDays: number) {
    this.db.prepare('DELETE FROM events WHERE day < ?').run(dayKey(Date.now() - maxAgeDays * 86_400_000));
  }

  stats() {
    const rooms = this.db.prepare('SELECT COUNT(*) AS n FROM rooms').get() as { n: number };
    return { rooms: rooms.n };
  }
}
