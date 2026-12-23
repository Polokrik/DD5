// Musique dans un vrai navigateur : décodage, tour de boucle sans trou, changement de lieu, coupure.
//   NODE_PATH=$(npm root -g) node tests/musique-browser.cjs
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  try {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => { const Real = window.AudioContext; window.__contexts = 0; window.AudioContext = class extends Real { constructor(...a) { super(...a); window.__contexts++; } }; });
    await page.goto(`file://${path.resolve(__dirname, '../index.html')}`);
    assert.equal(await page.evaluate(() => window.__contexts), 0, 'aucun son avant activation');

    // Les deux bords de la boucle doivent contenir la même musique : le tour est alors inaudible.
    const seams = await page.evaluate(async () => Promise.all(Object.entries(MUSIC_TRACKS).map(async ([id, t]) => {
      const bytes = Uint8Array.from(atob(t.data), c => c.charCodeAt(0)), rate = 48000;
      const buffer = await new OfflineAudioContext(2, rate, rate).decodeAudioData(bytes.buffer), d = buffer.getChannelData(0);
      const a = Math.round((t.lead - .1) * rate), shift = Math.round(t.seconds * rate), n = Math.round(.2 * rate);
      let diff = 0, power = 0, all = 0;
      for (let i = 0; i < n; i++) { diff += (d[a + i] - d[a + shift + i]) ** 2; power += d[a + i] ** 2; }
      for (let i = 0; i < d.length; i += 50) all += d[i] ** 2;
      return { id, seconds: buffer.duration, need: 2 * t.lead + t.seconds, ratio: Math.sqrt(diff / power), rms: Math.sqrt(all / (d.length / 50)) };
    })));
    for (const { id, seconds, need, ratio, rms } of seams) {
      assert.ok(seconds >= need - .06, `${id} : ${seconds} s décodées`);
      assert.ok(ratio < .2, `${id} : écart ${ratio.toFixed(3)} au tour de boucle`);
      assert.ok(rms > .02, `${id} : presque muet`);
    }

    await page.locator('#ambianceButton').click();
    await page.locator('#soundSetting').click();
    await page.waitForFunction(() => soundscape.track() === 'conseil');
    await page.locator('#musicSetting').fill('30');
    assert.equal(await page.evaluate(() => uiState.preferences.music), .3);
    assert.equal(await page.locator('#musicSetting').getAttribute('aria-valuetext'), '30 %');
    await page.evaluate(() => soundscape.setScene('verdure', 'verdure'));
    await page.waitForFunction(() => soundscape.track() === 'verdure');
    // Deux changements rapprochés : seul le dernier lieu compte.
    await page.evaluate(() => { soundscape.setScene('keep', 'route'); soundscape.setScene('keep', 'cumulus'); });
    await page.waitForFunction(() => soundscape.track() === 'cumulus');
    await page.locator('#soundSetting').click();
    await page.waitForFunction(() => soundscape.track() === null);
    await page.reload();
    assert.equal(await page.evaluate(() => uiState.preferences.music), .3, 'préférence conservée');
    assert.deepEqual(errors, []);
    console.log(`Musique : ${seams.map(s => `${s.id} ${s.ratio.toFixed(3)}`).join(', ')}; changement de lieu et coupure vérifiés.`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
