const assert = require('node:assert/strict');
const {test} = require('node:test');
const {Game} = require('./travessia.cjs');

test('carta comprometida não pode voltar para outra mão durante o preparo', () => {
  const game = new Game('ultima-carta');
  const first = game.players[0];
  game.leader = game.keyHolder = first;
  first.jokers.push(game.black.splice(game.black.indexOf('Coringa 1'), 1)[0]);
  const last = game.red.splice(game.red.findIndex(card => card.startsWith('10')), 1)[0];
  game.players[3].vault.push(...game.red.splice(0));
  game.redSpent.push(last);
  game.guardian();
  const events = type => game.events.filter(e => e.type === type);
  assert.deepEqual(events('compra_raid').map(e => e.card), [last, null, null, null]);
  assert.equal(events('compromisso_raid')[0].attackCard, last);
  const attacks = events('ataque_raid');
  assert.equal(attacks.length, 4);
  assert.equal(attacks[0].dice.length, 2);
  assert.equal(game.raids[0].target, 38 + events('rolagem_guardiao')[0].die);
  assert.equal(game.raids[0].attack, attacks.reduce((sum, e) => sum + e.contribution, 0));
  assert.equal(game.raidCommitted.length, 0);
  game.check();
});

test('a mesma semente reproduz todos os eventos', () => {
  assert.deepEqual(new Game('replay').run(), new Game('replay').run());
});
