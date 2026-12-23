// Musique : chaque lieu a sa boucle, la préférence se garde, rien ne se charge avant que le joueur l'active.
const test = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./support.cjs');

test('chaque salle de l’aventure a une boucle musicale embarquée', () => {
  const g = boot();
  const result = JSON.parse(g.run(`JSON.stringify({
    tracks: Object.fromEntries(Object.entries(MUSIC_TRACKS).map(([id, t]) => [id, [t.lead, t.seconds, t.gain, t.data.length]])),
    missing: Object.keys(rooms).filter(id => !MUSIC_TRACKS[musicFor(id, PRESENTATION.scenes[id]?.art)]),
    used: [...new Set(Object.keys(rooms).map(id => musicFor(id, PRESENTATION.scenes[id]?.art)))].sort(),
    unknownRooms: Object.keys(MUSIC_BY_ROOM).filter(id => !rooms[id]),
    doubles: Object.values(MUSIC_BY_ART).flat().filter((art, i, all) => all.indexOf(art) !== i)
  })`));
  assert.deepEqual(result.missing, [], 'salles sans musique');
  assert.deepEqual(result.used, Object.keys(result.tracks).sort(), 'chaque boucle sert au moins une fois');
  assert.deepEqual(result.unknownRooms, []);
  assert.deepEqual(result.doubles, []);
  for (const [id, [lead, seconds, gain, size]] of Object.entries(result.tracks)) {
    assert.ok(lead > .1 && seconds > 60 && gain > .5 && gain < 2 && size > 100000, id);
  }
});

test('le volume de la musique est une préférence bornée, le son reste coupé par défaut', () => {
  const g = boot();
  assert.equal(g.run('uiState.preferences.music'), .7);
  assert.equal(g.run('uiState.preferences.sound'), false);
  assert.equal(g.run('soundscape.track()'), null);
});
