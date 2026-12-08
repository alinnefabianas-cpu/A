import { timingSafeEqual } from 'node:crypto';
import { existsSync } from 'node:fs';
import { createServer as createHttpServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { Server, type Socket } from 'socket.io';
import * as G from '../shared/engine.ts';
import type { Ack, GameState, Settings } from '../shared/types.ts';
import { RoomStore, type Suggestion, type TrackEvent } from './db.ts';

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const AWAY_AFTER_MS = Number(process.env.AWAY_AFTER_MS ?? 15_000);
const JUDGE_TIMEOUT_MS = Number(process.env.JUDGE_TIMEOUT_MS ?? 45_000);
const HOST_TIMEOUT_MS = Number(process.env.HOST_TIMEOUT_MS ?? 30_000);
const LOBBY_DROP_MS = 3 * 60_000;
const ROOM_TTL_MS = 12 * 60 * 60_000;

interface SocketData {
  code?: string;
  playerId?: string;
}

type ZSocket = Socket<any, any, any, SocketData>;

export function createGameServer(opts: { dbFile?: string; tickMs?: number } = {}) {
  const store = new RoomStore(opts.dbFile);
  const rooms = new Map<string, GameState>();
  /** Salas cuja partida encerrada já foi registrada no histórico. */
  const recorded = new Set<string>();
  for (const s of store.loadRecent(ROOM_TTL_MS)) {
    // ninguém está conectado logo após reiniciar o servidor
    const now = Date.now();
    for (const p of s.players) {
      p.connected = false;
      p.disconnectedAt ??= now;
    }
    rooms.set(s.code, s);
  }

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  const http = createHttpServer(app);
  const io = new Server(http, { cors: { origin: true }, pingInterval: 10_000, pingTimeout: 8_000 });

  /* ---------- Persistência (com debounce) ---------- */
  const pendingSaves = new Map<string, NodeJS.Timeout>();
  const persist = (s: GameState) => {
    if (pendingSaves.has(s.code)) return;
    pendingSaves.set(
      s.code,
      setTimeout(() => {
        pendingSaves.delete(s.code);
        if (rooms.has(s.code)) store.save(s);
      }, 150),
    );
  };

  /* ---------- Broadcast: cada jogador recebe só a sua visão ---------- */
  const broadcast = async (s: GameState) => {
    persist(s);
    const sockets = await io.in(s.code).fetchSockets();
    for (const sock of sockets) {
      sock.emit('state', G.viewFor(s, (sock.data as SocketData).playerId ?? null));
    }
  };

  const newCode = () => {
    for (;;) {
      let c = '';
      for (let i = 0; i < 4; i++) c += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
      if (!rooms.has(c)) return c;
    }
  };

  const cleanName = (v: unknown) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, 18);
  const cleanAvatar = (v: unknown) => Math.max(0, Math.min(99, Math.floor(Number(v) || 0)));

  const attach = (socket: ZSocket, s: GameState, playerId: string) => {
    socket.data.code = s.code;
    socket.data.playerId = playerId;
    socket.join(s.code);
  };

  const isOnline = async (s: GameState, playerId: string) => {
    const sockets = await io.in(s.code).fetchSockets();
    return sockets.some((x) => (x.data as SocketData).playerId === playerId);
  };

  /* ---------- HTTP ---------- */
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, activeRooms: rooms.size, ...store.stats() });
  });

  // O app de iPhone chama a API de outro endereço (capacitor://localhost).
  app.use('/api', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });
  app.use('/api', express.json({ limit: '4kb', type: ['application/json', 'text/plain'] }));

  /** Limite simples por IP: no máximo `max` chamadas por janela. */
  const limiter = (max: number, windowMs: number) => {
    const hits = new Map<string, { n: number; until: number }>();
    return (ip: string) => {
      const now = Date.now();
      if (hits.size > 50_000) hits.clear();
      const h = hits.get(ip);
      if (!h || h.until < now) {
        hits.set(ip, { n: 1, until: now + windowMs });
        return true;
      }
      return ++h.n <= max;
    };
  };
  const eventLimit = limiter(120, 60_000);
  const suggestLimit = limiter(15, 60 * 60_000);
  const loginLimit = limiter(20, 15 * 60_000);

  const clean = (v: unknown, max: number) =>
    String(v ?? '')
      .replace(/[<>\u0000-\u001f]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, max);

  // estatísticas anônimas vindas dos aparelhos (acessos e partidas presenciais)
  app.post('/api/event', (req, res) => {
    if (!eventLimit(req.ip ?? '')) return res.status(429).json({ ok: false });
    const b = req.body ?? {};
    const platform: TrackEvent['platform'] = b.platform === 'ios' ? 'ios' : 'web';
    const visitor = clean(b.visitor, 32).replace(/[^a-zA-Z0-9]/g, '') || undefined;
    if (b.type === 'visit') store.track({ type: 'visit', platform, visitor });
    // partidas online são contadas pelo próprio servidor
    else if ((b.type === 'game_start' || b.type === 'game_finish') && b.mode === 'local')
      store.track({ type: b.type, mode: 'local', platform, visitor });
    else return res.status(400).json({ ok: false });
    res.json({ ok: true });
  });

  app.post('/api/suggestions', (req, res) => {
    if (!suggestLimit(req.ip ?? '')) return res.status(429).json({ ok: false, error: 'Muitas sugestões seguidas. Tente mais tarde.' });
    const b = req.body ?? {};
    const kind = b.kind === 'black' ? 'black' : 'white';
    const text = clean(b.text, 160);
    const author = clean(b.author, 40);
    if (text.length < 3) return res.status(400).json({ ok: false, error: 'Escreva a carta.' });
    store.addSuggestion(kind, text, author);
    res.json({ ok: true });
  });

  /* ---------- Painel (protegido pela senha ADMIN_PASSWORD) ---------- */
  const adminOk = (req: express.Request) => {
    const pw = process.env.ADMIN_PASSWORD ?? '';
    const given = String(req.headers.authorization ?? '').replace(/^Bearer /, '');
    const a = Buffer.from(pw);
    const b = Buffer.from(given);
    return pw.length > 0 && a.length === b.length && timingSafeEqual(a, b);
  };
  app.use('/api/admin', (req, res, next) => {
    if (!process.env.ADMIN_PASSWORD)
      return res.status(503).json({ ok: false, error: 'Painel desligado: defina a variável ADMIN_PASSWORD no servidor.' });
    if (!loginLimit(req.ip ?? '') && !adminOk(req))
      return res.status(429).json({ ok: false, error: 'Muitas tentativas. Espere 15 minutos.' });
    if (!adminOk(req)) return res.status(401).json({ ok: false, error: 'Senha incorreta.' });
    next();
  });
  app.get('/api/admin/report', (req, res) => {
    const days = Math.max(1, Math.min(365, Math.floor(Number(req.query.days) || 30)));
    let players = 0;
    let connected = 0;
    let playing = 0;
    for (const r of rooms.values()) {
      players += r.players.length;
      connected += r.players.filter((p) => p.connected).length;
      if (r.phase !== 'lobby' && r.phase !== 'gameover') playing++;
    }
    res.json({ ok: true, days: store.report(days), now: { rooms: rooms.size, playing, players, connected } });
  });
  app.get('/api/admin/suggestions', (_req, res) => {
    res.json({ ok: true, suggestions: store.listSuggestions() });
  });
  app.post('/api/admin/suggestions/:id', (req, res) => {
    const status = req.body?.status as Suggestion['status'];
    if (!['new', 'approved', 'rejected'].includes(status)) return res.status(400).json({ ok: false });
    res.json({ ok: store.setSuggestionStatus(Number(req.params.id), status) });
  });
  app.get('/api/rooms/:code', (req, res) => {
    const s = rooms.get(String(req.params.code).toUpperCase());
    if (!s) return res.status(404).json({ ok: false });
    res.json({ ok: true, code: s.code, phase: s.phase, players: s.players.length });
  });

  const here = path.dirname(fileURLToPath(import.meta.url));
  const clientDir = [path.join(here, '../client'), path.join(here, '../dist/client')].find((d) =>
    existsSync(path.join(d, 'index.html')),
  );
  if (clientDir) {
    app.use(express.static(clientDir, { maxAge: '1h', index: false }));
    app.get(/^\/(?!api\/|socket\.io\/).*/, (_req, res) => res.sendFile(path.join(clientDir, 'index.html')));
  }

  /* ---------- Socket.IO ---------- */
  io.on('connection', (socket: ZSocket) => {
    const room = () => (socket.data.code ? rooms.get(socket.data.code) : undefined);

    /** Envolve uma ação de jogo: valida sala/jogador, trata erros e transmite o estado. */
    const action =
      <P>(fn: (s: GameState, playerId: string, payload: P) => void) =>
      async (payload: P, ack?: (r: Ack) => void) => {
        const s = room();
        const pid = socket.data.playerId;
        if (!s || !pid || !G.getPlayer(s, pid)) return ack?.({ ok: false, error: 'Você não está em uma sala.' });
        try {
          fn(s, pid, payload ?? ({} as P));
          ack?.({ ok: true });
          if (s.phase === 'gameover' && s.gameWinnerId && !recorded.has(s.code)) {
            recorded.add(s.code);
            store.track({ type: 'game_finish', mode: 'online' });
          }
          await broadcast(s);
        } catch (e) {
          ack?.({ ok: false, error: e instanceof G.GameError ? e.message : 'Algo deu errado.' });
          if (!(e instanceof G.GameError)) console.error(e);
        }
      };

    const hostOnly = (s: GameState, pid: string) => {
      if (s.hostId !== pid) throw new G.GameError('Só o anfitrião pode fazer isso.');
    };

    const leaveCurrent = async () => {
      const s = room();
      if (s) {
        socket.leave(s.code);
        const pid = socket.data.playerId;
        socket.data.code = undefined;
        socket.data.playerId = undefined;
        if (pid && G.getPlayer(s, pid) && !(await isOnline(s, pid))) markDisconnected(s, pid);
        await broadcast(s);
      }
    };

    socket.on('room:create', async (p: { name: string; avatar: number }, ack: (r: Ack<any>) => void) => {
      await leaveCurrent();
      const name = cleanName(p?.name);
      if (!name) return ack({ ok: false, error: 'Digite seu nome.' });
      const s = G.createGame(newCode(), 'online');
      const player = G.addPlayer(s, { id: G.randomId(12), name, avatar: cleanAvatar(p?.avatar) });
      rooms.set(s.code, s);
      store.track({ type: 'room_create', mode: 'online' });
      attach(socket, s, player.id);
      ack({ ok: true, code: s.code, playerId: player.id, token: player.token });
      await broadcast(s);
    });

    socket.on('room:join', async (p: { code: string; name: string; avatar: number }, ack: (r: Ack<any>) => void) => {
      await leaveCurrent();
      const code = String(p?.code ?? '').trim().toUpperCase();
      const s = rooms.get(code);
      if (!s) return ack({ ok: false, error: 'Sala não encontrada. Confira o código.' });
      const name = cleanName(p?.name);
      if (!name) return ack({ ok: false, error: 'Digite seu nome.' });
      try {
        const player = G.addPlayer(s, { id: G.randomId(12), name, avatar: cleanAvatar(p?.avatar) });
        if (s.phase !== 'lobby' && s.phase !== 'gameover') s.notice = `${player.name} entrou na partida.`;
        attach(socket, s, player.id);
        ack({ ok: true, code: s.code, playerId: player.id, token: player.token });
        await broadcast(s);
      } catch (e) {
        ack({ ok: false, error: e instanceof G.GameError ? e.message : 'Não foi possível entrar.' });
      }
    });

    socket.on('room:rejoin', async (p: { code: string; playerId: string; token: string }, ack: (r: Ack<any>) => void) => {
      const s = rooms.get(String(p?.code ?? '').toUpperCase());
      const player = s && G.getPlayer(s, String(p?.playerId));
      if (!s || !player || player.token !== p?.token) return ack({ ok: false, error: 'Sessão expirada.' });
      attach(socket, s, player.id);
      player.connected = true;
      player.disconnectedAt = null;
      if (player.away) {
        player.away = false;
        s.notice = `${player.name} voltou.`;
      }
      G.touch(s);
      ack({ ok: true, code: s.code, playerId: player.id, token: player.token });
      await broadcast(s);
    });

    socket.on(
      'room:leave',
      async (_: unknown, ack?: (r: Ack) => void) => {
        const s = room();
        const pid = socket.data.playerId;
        if (s && pid) {
          socket.leave(s.code);
          socket.data.code = undefined;
          socket.data.playerId = undefined;
          // outras abas do mesmo jogador também saem
          for (const other of await io.in(s.code).fetchSockets()) {
            if ((other.data as SocketData).playerId === pid) {
              other.leave(s.code);
              other.data.code = undefined;
              other.data.playerId = undefined;
              other.emit('kicked', { reason: 'Você saiu da sala.' });
            }
          }
          G.removePlayer(s, pid);
          if (s.players.length === 0) {
            rooms.delete(s.code);
            store.delete(s.code);
          } else await broadcast(s);
        }
        ack?.({ ok: true });
      },
    );

    socket.on(
      'room:kick',
      action<{ playerId: string }>((s, pid, { playerId }) => {
        hostOnly(s, pid);
        if (playerId === pid) throw new G.GameError('Use o botão Sair.');
        if (!G.getPlayer(s, playerId)) throw new G.GameError('Jogador não encontrado.');
        io.in(s.code)
          .fetchSockets()
          .then((socks) => {
            for (const x of socks)
              if ((x.data as SocketData).playerId === playerId) {
                x.leave(s.code);
                x.data.code = undefined;
                x.data.playerId = undefined;
                x.emit('kicked', { reason: 'O anfitrião removeu você da sala.' });
              }
          });
        G.removePlayer(s, playerId);
      }),
    );

    socket.on(
      'game:settings',
      action<Partial<Settings>>((s, pid, patch) => {
        hostOnly(s, pid);
        G.updateSettings(s, patch);
      }),
    );
    socket.on(
      'game:start',
      action((s, pid) => {
        hostOnly(s, pid);
        G.startGame(s);
        store.track({ type: 'game_start', mode: 'online' });
      }),
    );
    socket.on('game:submit', action<{ card: number }>((s, pid, { card }) => G.submitCard(s, pid, Number(card))));
    socket.on('game:retract', action((s, pid) => G.retractCard(s, pid)));
    socket.on('game:reveal', action<{ all?: boolean }>((s, pid, { all }) => G.reveal(s, pid, !!all)));
    socket.on('game:pick', action<{ submissionId: string }>((s, pid, { submissionId }) => G.pickWinner(s, pid, String(submissionId))));
    socket.on(
      'game:next',
      action((s, pid) => {
        if (pid !== s.judgeId && pid !== s.hostId) throw new G.GameError('Só o juiz ou o anfitrião avançam.');
        G.nextRound(s);
      }),
    );
    socket.on(
      'game:skipJudge',
      action((s, pid) => {
        hostOnly(s, pid);
        G.reassignJudge(s);
      }),
    );
    socket.on('game:swapHand', action((s, pid) => G.swapHand(s, pid)));
    socket.on(
      'game:restart',
      action((s, pid) => {
        hostOnly(s, pid);
        recorded.delete(s.code);
        s.phase = 'gameover'; // permite reiniciar de qualquer fase
        G.startGame(s);
        store.track({ type: 'game_start', mode: 'online' });
      }),
    );
    socket.on(
      'game:lobby',
      action((s, pid) => {
        hostOnly(s, pid);
        recorded.delete(s.code);
        G.backToLobby(s);
      }),
    );

    socket.on('disconnect', async () => {
      const s = room();
      const pid = socket.data.playerId;
      if (!s || !pid || !G.getPlayer(s, pid)) return;
      if (await isOnline(s, pid)) return; // outra aba ainda conectada
      markDisconnected(s, pid);
      await broadcast(s);
    });
  });

  function markDisconnected(s: GameState, pid: string) {
    const p = G.getPlayer(s, pid);
    if (!p) return;
    p.connected = false;
    p.disconnectedAt = Date.now();
    G.touch(s);
  }

  /* ---------- Rotina de ausências: a partida nunca trava ---------- */
  const tick = async () => {
    const now = Date.now();
    for (const s of rooms.values()) {
      let changed = false;
      for (const p of [...s.players]) {
        if (p.connected || p.disconnectedAt === null) continue;
        const gone = now - p.disconnectedAt;
        if (s.phase === 'lobby' && gone > LOBBY_DROP_MS) {
          G.removePlayer(s, p.id);
          changed = true;
          continue;
        }
        if (!p.away && gone > AWAY_AFTER_MS) {
          G.setAway(s, p.id, true);
          if (s.phase === 'playing') s.notice = `${p.name} caiu. A rodada continua sem ele(a).`;
          changed = true;
        }
      }
      // anfitrião ausente: passa a coroa para alguém conectado
      const host = G.getPlayer(s, s.hostId);
      if (host && !host.connected && host.disconnectedAt && now - host.disconnectedAt > HOST_TIMEOUT_MS) {
        const heir = s.players.find((p) => p.connected);
        if (heir) {
          s.hostId = heir.id;
          s.notice = `${heir.name} agora é o anfitrião.`;
          G.touch(s);
          changed = true;
        }
      }
      // juiz ausente durante a rodada: outro assume
      const judge = s.judgeId ? G.getPlayer(s, s.judgeId) : undefined;
      if (
        judge &&
        (s.phase === 'playing' || s.phase === 'judging') &&
        !judge.connected &&
        judge.disconnectedAt &&
        now - judge.disconnectedAt > JUDGE_TIMEOUT_MS &&
        s.players.some((p) => p.connected && p.id !== judge.id)
      ) {
        try {
          G.reassignJudge(s);
          changed = true;
        } catch {
          /* sem candidatos */
        }
      }
      if (s.players.length === 0) {
        rooms.delete(s.code);
        store.delete(s.code);
        continue;
      }
      if (now - s.updatedAt > ROOM_TTL_MS) {
        rooms.delete(s.code);
        store.delete(s.code);
        continue;
      }
      if (changed) await broadcast(s);
    }
  };
  const interval = setInterval(() => void tick(), opts.tickMs ?? 2_000);
  const cleanup = setInterval(() => {
    store.deleteOlderThan(ROOM_TTL_MS);
    store.deleteOldEvents(400);
  }, 60 * 60_000);

  return {
    http,
    io,
    rooms,
    close: () =>
      new Promise<void>((resolve) => {
        clearInterval(interval);
        clearInterval(cleanup);
        for (const s of rooms.values()) store.save(s);
        io.close(() => resolve());
      }),
  };
}
