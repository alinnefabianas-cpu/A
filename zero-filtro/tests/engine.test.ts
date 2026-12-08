import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as G from '../shared/engine.ts';
import { HAND_SIZE } from '../shared/types.ts';

function setup(n = 4, points = 3) {
  const s = G.createGame('TEST', 'local', { pointsToWin: points });
  for (let i = 0; i < n; i++) G.addPlayer(s, { id: `p${i}`, name: `Jogador ${i}`, avatar: i });
  return s;
}

const nonJudges = (s: ReturnType<typeof setup>) => s.players.filter((p) => p.id !== s.judgeId);

test('não começa com menos de 3 jogadores', () => {
  const s = setup(2);
  assert.throws(() => G.startGame(s), /pelo menos 3/);
});

test('fluxo completo de rodada: mãos, envio, revelação, vitória e rotação do juiz', () => {
  const s = setup(4);
  G.startGame(s);
  assert.equal(s.phase, 'playing');
  assert.ok(s.judgeId);
  for (const p of s.players) assert.equal(p.hand.length, HAND_SIZE);

  // juiz não pode jogar
  const judge = G.getPlayer(s, s.judgeId!)!;
  assert.throws(() => G.submitCard(s, judge.id, judge.hand[0]), /juiz/);

  const players = nonJudges(s);
  const played = players[0].hand[0];
  G.submitCard(s, players[0].id, played);
  assert.equal(players[0].hand.length, HAND_SIZE, 'recebe outra carta automaticamente');
  assert.ok(!players[0].hand.includes(played));
  assert.throws(() => G.submitCard(s, players[0].id, players[0].hand[0]), /já jogou/);

  // visão de outro jogador não mostra as cartas jogadas
  const v = G.viewFor(s, players[1].id);
  assert.equal(v.submissions.length, 0);
  assert.equal(v.submittedCount, 1);
  assert.equal(v.me!.hand.length, HAND_SIZE);
  assert.equal(JSON.stringify(v).includes(players[0].token), false, 'tokens nunca vazam');

  G.submitCard(s, players[1].id, players[1].hand[0]);
  G.submitCard(s, players[2].id, players[2].hand[0]);
  assert.equal(s.phase, 'judging');

  const jv = G.viewFor(s, judge.id);
  assert.ok(jv.submissions.every((x) => x.card === null && x.playerId === null), 'nada revelado ainda');
  assert.throws(() => G.pickWinner(s, judge.id, s.submissions[0].id), /Revele/);
  assert.throws(() => G.reveal(s, players[0].id), /juiz/);
  G.reveal(s, judge.id);
  assert.equal(G.viewFor(s, judge.id).submissions.filter((x) => x.card !== null).length, 1);
  G.reveal(s, judge.id, true);
  const winnerSub = s.submissions[1];
  G.pickWinner(s, judge.id, winnerSub.id);
  assert.equal(s.phase, 'result');
  assert.equal(G.getPlayer(s, winnerSub.playerId)!.score, 1);
  assert.equal(s.history.length, 1);
  const rv = G.viewFor(s, players[0].id);
  assert.ok(rv.submissions.every((x) => x.playerId), 'autores revelados no resultado');

  const oldJudge = s.judgeId;
  G.nextRound(s);
  assert.equal(s.phase, 'playing');
  assert.notEqual(s.judgeId, oldJudge, 'o juiz muda a cada rodada');
  assert.equal(s.round, 2);
});

test('partida termina quando alguém atinge a pontuação', () => {
  const s = setup(3, 2);
  G.startGame(s);
  let guard = 0;
  while (s.phase !== 'gameover' && guard++ < 50) {
    for (const p of nonJudges(s)) G.submitCard(s, p.id, p.hand[0]);
    G.reveal(s, s.judgeId!, true);
    // sempre dá a vitória ao jogador p0 quando possível
    const sub = s.submissions.find((x) => x.playerId === 'p0') ?? s.submissions[0];
    G.pickWinner(s, s.judgeId!, sub.id);
    G.nextRound(s);
  }
  assert.equal(s.phase, 'gameover');
  assert.ok(s.gameWinnerId);
  assert.equal(G.getPlayer(s, s.gameWinnerId!)!.score, 2);
});

test('jogador ausente não trava a rodada e o juiz pode ser trocado', () => {
  const s = setup(4);
  G.startGame(s);
  const [a, b, c] = nonJudges(s);
  G.submitCard(s, a.id, a.hand[0]);
  G.submitCard(s, b.id, b.hand[0]);
  assert.equal(s.phase, 'playing');
  G.setAway(s, c.id, true);
  assert.equal(s.phase, 'judging', 'segue sem o ausente');

  // troca de juiz: novo juiz tem a carta devolvida
  const s2 = setup(4);
  G.startGame(s2);
  const [x, y] = nonJudges(s2);
  const card = x.hand[0];
  G.submitCard(s2, x.id, card);
  G.reassignJudge(s2, x.id);
  assert.equal(s2.judgeId, x.id);
  assert.ok(x.hand.includes(card));
  assert.equal(x.hand.length, HAND_SIZE);
  assert.equal(s2.submissions.length, 0);
  assert.ok(y);
});

test('saída de jogadores: juiz sai, partida continua; com 1 jogador termina', () => {
  const s = setup(4);
  G.startGame(s);
  const judge = s.judgeId!;
  G.removePlayer(s, judge);
  assert.equal(s.players.length, 3);
  assert.ok(s.judgeId && s.judgeId !== judge);
  assert.equal(s.phase, 'playing');
  G.removePlayer(s, s.players[0].id);
  G.removePlayer(s, s.players[0].id);
  assert.equal(s.phase, 'gameover');
});

test('desfazer jogada e trocar mão', () => {
  const s = setup(3);
  G.startGame(s);
  const [a] = nonJudges(s);
  const before = [...a.hand].sort();
  G.submitCard(s, a.id, a.hand[2]);
  G.retractCard(s, a.id);
  assert.deepEqual([...a.hand].sort(), before);
  assert.throws(() => G.swapHand(s, a.id), /1 ponto/);
  a.score = 1;
  G.swapHand(s, a.id);
  assert.equal(a.score, 0);
  assert.equal(a.hand.length, HAND_SIZE);
});

test('baralho é reembaralhado ao acabar', () => {
  const s = setup(10, 1000);
  G.startGame(s);
  for (let r = 0; r < 60; r++) {
    for (const p of nonJudges(s)) G.submitCard(s, p.id, p.hand[0]);
    G.reveal(s, s.judgeId!, true);
    G.pickWinner(s, s.judgeId!, s.submissions[0].id);
    G.nextRound(s);
    for (const p of s.players) assert.equal(p.hand.length, HAND_SIZE);
    // nenhuma carta duplicada entre as mãos
    const all = s.players.flatMap((p) => p.hand);
    assert.equal(new Set(all).size, all.length);
  }
});

test('cada um renova 3 cartas por rodada, inclusive o juiz', () => {
  const s = setup(5, 1000);
  G.startGame(s);
  for (let r = 0; r < 40; r++) {
    const before = new Map(s.players.map((p) => [p.id, [...p.hand]]));
    const judge = s.judgeId!;
    for (const p of nonJudges(s)) G.submitCard(s, p.id, p.hand[r % HAND_SIZE]);
    G.reveal(s, judge, true);
    G.pickWinner(s, judge, s.submissions[0].id);
    G.nextRound(s);
    for (const p of s.players) {
      const old = before.get(p.id)!;
      const kept = p.hand.filter((c) => old.includes(c));
      assert.equal(p.hand.length, HAND_SIZE);
      assert.equal(kept.length, HAND_SIZE - 3, `jogador ${p.id} (juiz: ${p.id === judge}) manteve ${kept.length}`);
      // as que saíram (além da jogada) são as mais antigas
      assert.deepEqual(kept, old.filter((c) => p.hand.includes(c)));
    }
  }
});

test('trocar a mão nunca devolve as cartas descartadas, mesmo com o baralho no fim', () => {
  const s = setup(3, 1000);
  G.startGame(s);
  const [a] = nonJudges(s);
  a.score = 5;
  // baralho quase vazio: o resto já foi para o descarte
  s.whiteDiscard = s.whiteDeck.slice(2);
  s.whiteDeck = s.whiteDeck.slice(0, 2);
  const old = [...a.hand];
  G.swapHand(s, a.id);
  assert.equal(a.hand.length, HAND_SIZE);
  assert.equal(a.hand.filter((c) => old.includes(c)).length, 0);
});
