// Confort de lecture : cartes courtes, aucun jargon de méthode à l'écran, police et textes embarqués.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { boot } = require('./support.cjs');

test('chaque carte des actes I à IV a une phrase courte et sans jargon', () => {
  const g = boot();
  const report = g.run(`(() => {
    const out = [];
    for (const act of ['ACT_I','ACT_II','ACT_III','ACT_IV']) for (const id of DATA.actRooms[act] ?? []) for (const o of rooms[id]?.options ?? []) {
      const t = cardText(o); out.push({ id: o.id, title: t.title ?? o.label, detail: t.detail });
    }
    return JSON.stringify(out);
  })()`);
  const cards = JSON.parse(report);
  assert.ok(cards.length > 100, `${cards.length} cartes`);
  const jargon = /checkpoint|cette variante|What If|chronique officielle|parcours alternatif|notes de campagne|DD \\d|retenter/i;
  for (const card of cards) {
    assert.ok(card.detail, `${card.id} n'a pas de phrase`);
    assert.ok(card.detail.length <= 115, `${card.id} : ${card.detail.length} caractères`);
    assert.doesNotMatch(card.detail, jargon, card.id);
  }
});

test('le récit ne parle plus de méthode au joueur', () => {
  const src = path.join(__dirname, '../src/scripts');
  const text = fs.readdirSync(src).map(f => fs.readFileSync(path.join(src, f), 'utf8')).join('\n')
    .split('\n').filter(line => !/"?riskText"?:|"?intent"?:|^\s*\/\//.test(line)).join('\n');
  for (const phrase of ['revenir avant cette', 'Cette variante', 'Greenest', 'bataille hypothétique', 'retour au checkpoint', 'ne précisent pas leurs noms']) {
    assert.equal(text.includes(phrase), false, phrase);
  }
});
