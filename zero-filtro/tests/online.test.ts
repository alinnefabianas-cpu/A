/**
 * Teste de ponta a ponta do multiplayer: sobe o servidor real e conecta
 * vários clientes Socket.IO, simulando celulares diferentes.
 */
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { io as connect, type Socket } from 'socket.io-client';
import type { PublicView } from '../shared/types.ts';

process.env.AWAY_AFTER_MS = '300';
process.env.JUDGE_TIMEOUT_MS = '600';
process.env.HOST_TIMEOUT_MS = '600';
const { createGameServer } = await import('../server/app.ts');

let server: ReturnType<typeof createGameServer>;
let url = '';

before(async () => {
  server = createGameServer({ dbFile: ':memory:', tickMs: 100 });
  await new Promise<void>((r) => server.http.listen(0, r));
  url = `http://localhost:${(server.http.address() as AddressInfo).port}`;
});
const clients: Client[] = [];
after(async () => {
  for (const c of clients) c.close();
  await server.close();
  server.http.closeAllConnections();
});

class Client {
  socket: Socket;
  view: PublicView | null = null;
  constructor() {
    this.socket = connect(url, { transports: ['websocket'], forceNew: true });
    this.socket.on('state', (v: PublicView) => (this.view = v));
    clients.push(this);
  }
  emit<T = any>(ev: string, payload: unknown = {}): Promise<T> {
    return new Promise((res) => this.socket.emit(ev, payload, res));
  }
  async until(pred: (v: PublicView) => boolean, ms = 3000) {
    const t0 = Date.now();
    while (!(this.view && pred(this.view))) {
      if (Date.now() - t0 > ms) throw new Error('timeout aguardando estado: ' + JSON.stringify(this.view?.phase));
      await new Promise((r) => setTimeout(r, 20));
    }
    return this.view!;
  }
  close() {
    this.socket.close();
  }
}

test('partida online completa com 4 celulares, segredo das cartas e reconexão', async () => {
  const host = new Client();
  const created = await host.emit('room:create', { name: 'Ana', avatar: 1 });
  assert.equal(created.ok, true);
  const code = created.code as string;
  assert.match(code, /^[A-Z]{4}$/);

  const res = await fetch(`${url}/api/rooms/${code}`);
  assert.equal(res.status, 200);

  const others = [new Client(), new Client(), new Client()];
  const names = ['Bia', 'Caio', 'Duda'];
  const sessions: any[] = [];
  for (let i = 0; i < 3; i++) {
    const r = await others[i].emit('room:join', { code: code.toLowerCase(), name: names[i], avatar: i + 2 });
    assert.equal(r.ok, true, r.error);
    sessions.push(r);
  }
  const bad = await new Client().emit('room:join', { code: 'ZZZZ', name: 'X' });
  assert.equal(bad.ok, false);

  const all = [host, ...others];
  await host.until((v) => v.players.length === 4);

  // só o anfitrião inicia
  const notHost = await others[0].emit('game:start');
  assert.equal(notHost.ok, false);
  assert.equal((await host.emit('game:settings', { pointsToWin: 2 })).ok, true);
  assert.equal((await host.emit('game:start')).ok, true);

  for (let round = 1; ; round++) {
    await Promise.all(all.map((c) => c.until((v) => v.phase === 'playing' && v.round === round && !!v.me)));
    const judgeId = host.view!.judgeId!;
    const judge = all.find((c) => c.view!.me!.id === judgeId)!;
    const players = all.filter((c) => c !== judge);

    // cada um só enxerga a própria mão
    for (const c of all) {
      assert.equal(c.view!.me!.hand.length, 7);
      const keys = new Set(Object.keys(c.view!.texts!.white).map(Number));
      const allowed = new Set([...c.view!.me!.hand, ...c.view!.history.flatMap((h) => h.entries.map((e) => e.card))]);
      assert.ok(c.view!.me!.hand.every((x) => keys.has(x)), 'textos da mão presentes');
      assert.ok([...keys].every((x) => allowed.has(x)), 'nenhum texto além da mão e do histórico');
      assert.equal(JSON.stringify(c.view).includes('"token"'), false);
    }

    const played: number[] = [];
    for (const c of players) {
      played.push(c.view!.me!.hand[0]);
      const r = await c.emit('game:submit', { card: c.view!.me!.hand[0] });
      assert.equal(r.ok, true, r.error);
    }
    const jv = await judge.until((v) => v.phase === 'judging');
    assert.equal(jv.submissions.length, 3);
    // o texto das cartas jogadas não vem junto enquanto estão viradas
    assert.ok(played.every((x) => !(x in jv.texts!.white)), 'texto das cartas viradas não vaza');
    assert.ok(jv.submissions.every((s) => s.card === null && s.playerId === null));

    // revelação sincronizada para todos
    await judge.emit('game:reveal', {});
    await Promise.all(all.map((c) => c.until((v) => v.revealed === 1)));
    assert.equal(players[0].view!.submissions.filter((s) => s.card !== null).length, 1);
    await judge.emit('game:reveal', { all: true });
    const v = await judge.until((v) => v.revealed === 3);

    // jogador comum não pode escolher
    assert.equal((await players[0].emit('game:pick', { submissionId: v.submissions[0].id })).ok, false);
    const r = await judge.emit('game:pick', { submissionId: v.submissions[0].id });
    assert.equal(r.ok, true, r.error);
    const rv = await host.until((v) => v.phase === 'result');
    assert.ok(rv.submissions.every((s) => s.playerId));

    if (rv.gameWinnerId) {
      await judge.emit('game:next');
      await host.until((v) => v.phase === 'gameover');
      break;
    }
    await judge.emit('game:next');
    await host.until((v) => v.round === round + 1);
    assert.notEqual(host.view!.judgeId, judgeId, 'juiz muda');
    if (round > 10) throw new Error('partida não terminou');
  }

  // reconexão: Bia cai e volta com o token
  const biaSession = sessions[0];
  others[0].close();
  await host.until((v) => v.players.find((p) => p.name === 'Bia')!.connected === false);
  const bia2 = new Client();
  const rj = await bia2.emit('room:rejoin', { code, playerId: biaSession.playerId, token: biaSession.token });
  assert.equal(rj.ok, true);
  await host.until((v) => v.players.find((p) => p.name === 'Bia')!.connected === true);
  const forged = await new Client().emit('room:rejoin', { code, playerId: biaSession.playerId, token: 'errado' });
  assert.equal(forged.ok, false);

  // reiniciar partida
  assert.equal((await host.emit('game:restart')).ok, true);
  await host.until((v) => v.phase === 'playing' && v.round === 1 && v.players.every((p) => p.score === 0));

  // jogador sai no meio da partida; o jogo continua
  const leaver = others[2];
  await leaver.emit('room:leave');
  await host.until((v) => v.players.length === 3 && v.phase === 'playing');

  for (const c of [host, bia2, others[1], leaver]) c.close();
});

test('jogador que cai não trava a rodada e o juiz ausente é substituído', async () => {
  const a = new Client();
  const { code } = await a.emit('room:create', { name: 'A', avatar: 0 });
  const b = new Client();
  const c = new Client();
  const d = new Client();
  for (const [cl, n] of [[b, 'B'], [c, 'C'], [d, 'D']] as const) await cl.emit('room:join', { code, name: n, avatar: 0 });
  await a.until((v) => v.players.length === 4);
  await a.emit('game:start');
  const clients = [a, b, c, d];
  await Promise.all(clients.map((x) => x.until((v) => v.phase === 'playing' && !!v.me)));

  const judge = clients.find((x) => x.view!.me!.id === x.view!.judgeId)!;
  const rest = clients.filter((x) => x !== judge && x !== a);
  // anfitrião (se não for juiz) e um jogador jogam; o outro cai
  const dropper = rest[0];
  const players = clients.filter((x) => x !== judge && x !== dropper);
  for (const p of players) await p.emit('game:submit', { card: p.view!.me!.hand[0] });
  dropper.close();
  const watcher = players[0];
  await watcher.until((v) => v.phase === 'judging', 4000);

  // agora o juiz cai: outro assume
  const oldJudge = watcher.view!.judgeId;
  judge.close();
  await watcher.until((v) => v.judgeId !== oldJudge, 5000);
  for (const x of clients) x.close();
});
