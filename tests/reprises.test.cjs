// Reprises : après une épreuve, la scène ne raconte plus l'arrivée, et ne cite que des épreuves qui existent.
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./support.cjs');

test('chaque reprise vise une épreuve réelle de sa salle, et chaque scène à épreuves a sa reprise', () => {
  const g = boot();
  const result = JSON.parse(g.run(`JSON.stringify({
    unknown: Object.entries(REPRISES).flatMap(([room, { suite, ...tries }]) => Object.keys(tries).filter(id => !EXPLOITS.some(e => e.room === room && e.id === id))),
    missing: EXPLOITS.filter(e => !REPRISES[e.room]?.[e.id]).map(e => e.id),
    endless: Object.keys(REPRISES).filter(room => !REPRISES[room].suite)
  })`));
  assert.deepEqual(result, { unknown: [], missing: [], endless: [] });
});

test('l’arrivée est racontée une fois, puis la reprise prend le relais', () => {
  const g = boot();
  const read = () => JSON.parse(g.run(`JSON.stringify(getScenePresentation(rooms.hunting_lodge).paragraphs)`));
  g.run(`enterRoom('hunting_lodge'); gameState.lastReport = null; gameState.resolvedOptions = []`);
  const arrival = read();
  assert.match(arrival[0], /gargouilles/);
  assert.equal(g.run(`sceneArtKey('hunting_lodge')`), 'lodge');
  g.run(`gameState.resolvedOptions = ['hunting_lodge:ex-gargouilles']`);
  const next = read();
  assert.notDeepEqual(next, arrival);
  assert.match(next[0], /éclats dans la neige/);
  assert.match(next[1], /Talis/);
  assert.equal(g.run(`sceneArtKey('hunting_lodge')`), 'lodge_hall');
  g.run(`gameState.resolvedOptions.push('hunting_lodge:ex-talis')`);
  assert.doesNotMatch(read()[1], /s’arrête net/);
});
