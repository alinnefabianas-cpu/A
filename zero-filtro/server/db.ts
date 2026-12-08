import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { GameState } from '../shared/types.ts';

/**
 * Persistência das salas em SQLite (módulo nativo do Node, sem dependências).
 * Cada sala é salva como JSON; se o servidor reiniciar, as salas voltam e os
 * jogadores reconectam automaticamente.
 */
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

  recordFinished(s: GameState) {
    const winner = s.players.find((p) => p.id === s.gameWinnerId)?.name ?? null;
    this.db
      .prepare('INSERT INTO finished_games (code, winner, rounds, players, finished_at) VALUES (?, ?, ?, ?, ?)')
      .run(
        s.code,
        winner,
        s.history.length,
        JSON.stringify(s.players.map((p) => ({ name: p.name, score: p.score }))),
        Date.now(),
      );
  }

  stats() {
    const rooms = this.db.prepare('SELECT COUNT(*) AS n FROM rooms').get() as { n: number };
    const games = this.db.prepare('SELECT COUNT(*) AS n FROM finished_games').get() as { n: number };
    return { rooms: rooms.n, finishedGames: games.n };
  }
}
