// Portable de 13 pouces à 100 % : le dé, le résultat et le premier choix se voient sans défiler.  NODE_PATH=$(npm root -g) node tests/ecran-browser.cjs
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  try {
    await Promise.all([[1280, 710], [1440, 790], [900, 700], [1920, 950]].map(async ([width, height]) => {
      const page = await browser.newPage({ viewport: { width, height } }), errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`file://${path.resolve(__dirname, '../index.html')}`);
      const open = room => page.evaluate(id => { resetCampaignState(); enterRoom(id); gameState.lastReport = null; refreshInterface(); render(); }, room);
      const seen = selector => page.locator(selector).first().evaluate(e => { const r = e.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; });
      const size = `${width} × ${height}`;
      for (const room of ['hill_overlook', 'sanctuary_approach', 'duel_field']) {
        await open(room);
        for (const part of ['#gameCanvas', '#choiceList .choice-card', '#sceneNarrative p']) assert.ok(await seen(part), `${size}, ${room} : ${part} hors de l’écran`);
      }
      // On clique depuis le bas de la page : le dé doit quand même se voir pendant qu'il roule, puis une fois arrêté.
      await open('sanctuary_approach');
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await page.locator('#choiceList .choice-card').first().click();
      assert.equal(await page.locator('#checkPanel').getAttribute('data-outcome'), 'pending', size);
      assert.ok(await seen('#d20Die'), `${size} : le dé roule hors de l’écran`);
      await page.locator('#checkPanel:not([data-outcome="pending"])').waitFor({ timeout: 8000 });
      for (const part of ['#d20Die', '#checkSummary', '#choiceList .choice-card', '#sceneNarrative p']) assert.ok(await seen(part), `${size}, résultat : ${part} hors de l’écran`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${size} : débordement horizontal`);
      // Une fenêtre ramenée à la largeur d'un téléphone remet le dé dans le récit, sous l'image.
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForFunction(() => document.getElementById('context').contains(document.getElementById('checkPanel')), null, { timeout: 3000 });
      assert.deepEqual(errors, []);
      await page.close();
    }));
    console.log('Écran : le dé et le premier choix sont visibles sans défiler, de 900 × 700 à 1920 × 950.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
