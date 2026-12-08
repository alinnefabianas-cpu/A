/** Testes do painel: estatísticas anônimas, sugestões de cartas e senha. */
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { io as connect } from 'socket.io-client';

process.env.ADMIN_PASSWORD = 'segredo-teste';
const { createGameServer } = await import('../server/app.ts');

let server: ReturnType<typeof createGameServer>;
let url = '';
before(async () => {
  server = createGameServer({ dbFile: ':memory:', tickMs: 100 });
  await new Promise<void>((r) => server.http.listen(0, r));
  url = `http://localhost:${(server.http.address() as AddressInfo).port}`;
});
after(async () => {
  await server.close();
  server.http.closeAllConnections();
});

const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  fetch(url + path, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'text/plain', ...headers } });
const admin = (path: string, pw = 'segredo-teste') => fetch(url + path, { headers: { Authorization: `Bearer ${pw}` } });

test('painel exige senha', async () => {
  assert.equal((await admin('/api/admin/report', 'errada')).status, 401);
  assert.equal((await fetch(url + '/api/admin/report')).status, 401);
  assert.equal((await admin('/api/admin/report')).status, 200);
});

test('conta acessos, visitantes, partidas por modo e salas', async () => {
  await post('/api/event', { type: 'visit', visitor: 'aaa', platform: 'web' });
  await post('/api/event', { type: 'visit', visitor: 'aaa', platform: 'web' });
  await post('/api/event', { type: 'visit', visitor: 'bbb', platform: 'ios' });
  await post('/api/event', { type: 'game_start', mode: 'local' });
  await post('/api/event', { type: 'game_finish', mode: 'local' });
  // o aparelho não pode inventar partidas online
  assert.equal((await post('/api/event', { type: 'game_start', mode: 'online' })).status, 400);
  assert.equal((await post('/api/event', { type: 'hack' })).status, 400);

  // partida online real: conta sala e início
  const s = connect(url, { transports: ['websocket'], forceNew: true });
  const created: any = await new Promise((r) => s.emit('room:create', { name: 'A', avatar: 0 }, r));
  assert.equal(created.ok, true);
  const others = [1, 2].map(() => connect(url, { transports: ['websocket'], forceNew: true }));
  for (const o of others) await new Promise((r) => o.emit('room:join', { code: created.code, name: 'P' + Math.random(), avatar: 0 }, r));
  const started: any = await new Promise((r) => s.emit('game:start', {}, r));
  assert.equal(started.ok, true);

  const r = await (await admin('/api/admin/report?days=7')).json();
  assert.equal(r.days.length, 7);
  const today = r.days.at(-1);
  assert.equal(today.visits, 3);
  assert.equal(today.visitsIos, 1);
  assert.equal(today.visitors, 2);
  assert.deepEqual(today.started, { online: 1, local: 1 });
  assert.deepEqual(today.finished, { online: 0, local: 1 });
  assert.equal(today.roomsCreated, 1);
  assert.equal(r.now.rooms, 1);
  assert.equal(r.now.connected, 3);
  for (const c of [s, ...others]) c.close();
});

test('sugestões de cartas: enviar, listar e aprovar', async () => {
  assert.equal((await post('/api/suggestions', { kind: 'white', text: '' })).status, 400);
  const ok = await (await post('/api/suggestions', { kind: 'black', text: '  Meu chefe <b>adora</b> ____.  ', author: '@fulano' })).json();
  assert.equal(ok.ok, true);
  const list = (await (await admin('/api/admin/suggestions')).json()).suggestions;
  assert.equal(list.length, 1);
  assert.equal(list[0].text, 'Meu chefe b adora /b ____.');
  assert.equal(list[0].kind, 'black');
  assert.equal(list[0].status, 'new');
  const upd = await fetch(`${url}/api/admin/suggestions/${list[0].id}`, {
    method: 'POST',
    body: JSON.stringify({ status: 'approved' }),
    headers: { Authorization: 'Bearer segredo-teste', 'Content-Type': 'application/json' },
  });
  assert.equal((await upd.json()).ok, true);
  const again = (await (await admin('/api/admin/suggestions')).json()).suggestions;
  assert.equal(again[0].status, 'approved');
  // sugestão sem senha não lista
  assert.equal((await fetch(url + '/api/admin/suggestions')).status, 401);
});

test('API aceita chamadas do app de iPhone (CORS)', async () => {
  const r = await fetch(url + '/api/suggestions', { method: 'OPTIONS', headers: { Origin: 'capacitor://localhost' } });
  assert.equal(r.status, 204);
  assert.equal(r.headers.get('access-control-allow-origin'), '*');
});
