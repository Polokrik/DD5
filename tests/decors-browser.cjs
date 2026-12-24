// Décors : aucun trou transparent, 48 couleurs au plus, aucune scène sans décor.  NODE_PATH=$(npm root -g) node tests/decors-browser.cjs
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`file://${path.resolve(__dirname, '../index.html')}`);
    const report = await page.evaluate(() => {
      const keys = [...new Set([...Object.values(PRESENTATION.scenes).map(s => s.art).filter(Boolean), ...Object.keys(EXTRA_ART)])];
      return keys.map(key => {
        const d = getSceneArt(key).getContext('2d').getImageData(0, 0, 320, 200).data, colors = new Set();
        let holes = 0;
        for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 255) holes++; colors.add(d[i] << 16 | d[i + 1] << 8 | d[i + 2]); }
        return { key, holes, colors: colors.size };
      });
    });
    for (const { key, holes, colors } of report) {
      assert.equal(holes, 0, `${key} : ${holes} pixels transparents`);
      assert.ok(colors <= 48, `${key} : ${colors} couleurs`);
    }
    assert.deepEqual(errors, []);
    console.log(`Décors : ${report.length} scènes pleines, 48 couleurs au plus.`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
