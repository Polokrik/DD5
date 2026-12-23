// Rend la vidéo du prologue, image par image, puis l'assemble avec la musique.
//   NODE_PATH=$(npm root -g) node tools/video/rendre.cjs SORTIE MUSIQUE.wav [début fin]
// Écrit dans SORTIE : le-clan-destain.mp4, le-clan-destain-sans-texte.mp4, le-clan-destain.srt, images-cles/.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('node:child_process');
const { once } = require('node:events');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const [out, music, from = 0, to] = process.argv.slice(2);
const WORKERS = Math.max(1, Math.min(6, os.cpus().length));
const page = async browser => {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => { throw e; });
  await p.goto(`file://${path.join(__dirname, 'page.html')}`);
  await p.evaluate(() => Promise.all([...document.fonts].map(f => f.load())));
  return p;
};
const encoder = file => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '24', '-i', '-', '-c:v', 'libx264', '-preset', 'medium',
  '-crf', '23', '-threads', '2', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', file], { stdio: ['pipe', 'inherit', 'inherit'] });
(async () => {
  fs.mkdirSync(path.join(out, 'images-cles'), { recursive: true });
  const browser = await chromium.launch(), first = await page(browser);
  const info = await first.evaluate(() => ({ duration: DURATION, fps: FPS, cuts: CUTS, texts: TEXTS }));
  const start = Math.round(from * info.fps), end = Math.round((to ?? info.duration) * info.fps), size = Math.ceil((end - start) / WORKERS);
  const parts = Array.from({ length: WORKERS }, (_, i) => [start + i * size, Math.min(end, start + (i + 1) * size), i]);
  let done = 0; const t0 = Date.now();
  await Promise.all(parts.map(async ([a, b, i]) => {
    const p = i ? await page(browser) : first, files = ['texte', 'image'].map(k => path.join(out, `.${k}-${i}.mp4`)), enc = files.map(encoder);
    for (let f = a; f < b; f++) {
      const shots = await p.evaluate(async time => {
        const c = document.getElementById('c'), g = c.getContext('2d'), shot = () => c.toDataURL('image/jpeg', .96).slice(23);
        drawFrame(g, time, false); const bare = shot();
        const i = planAt(time); g.save(); drawText(g, i, time - CUTS[i], CUTS[i + 1] - CUTS[i]); g.restore();
        return [shot(), bare];
      }, f / info.fps);
      for (let k = 0; k < 2; k++) if (!enc[k].stdin.write(Buffer.from(shots[k], 'base64'))) await once(enc[k].stdin, 'drain');
      if (++done % 200 === 0) console.log(`${done}/${end - start} images, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    await Promise.all(enc.map(e => { e.stdin.end(); return once(e, 'close'); }));
  }));
  // Images clés : l'instant fort de chaque plan.
  const keys = [5.6, 10.6, 18.6, 26.2, 31.55, 39.2, 45.7, 47.9, 57.2, 62.9, 73.9, 78, 86];
  for (const [i, t] of keys.entries()) fs.writeFileSync(path.join(out, 'images-cles', `plan-${String(i + 1).padStart(2, '0')}.jpg`), Buffer.from(await first.evaluate(time => { const c = document.getElementById('c'); drawFrame(c.getContext('2d'), time); return c.toDataURL('image/jpeg', .9).slice(23); }, t), 'base64'));
  await browser.close();
  // Texte minuté, repère de la future voix.
  const stamp = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ','), cues = [];
  info.texts.forEach((T, i) => { const at = info.cuts[i], len = info.cuts[i + 1] - at; if (T.solo) T.solo.forEach(([a, b, s]) => cues.push([at + a, at + b, s.replace('|', '\n')])); else if (T.lines) cues.push([at + T.a, at + (T.b ?? len - .25), T.lines.join('\n')]); else cues.push([at + .1, at + 2, 'LE CLAN D’ESTAIN'], [at + 2, at + 5.6, 'L’histoire reste à écrire.']); });
  fs.writeFileSync(path.join(out, 'le-clan-destain.srt'), cues.map(([a, b, s], i) => `${i + 1}\n${stamp(a)} --> ${stamp(b)}\n${s}\n`).join('\n'));
  for (const [kind, name] of [['texte', 'le-clan-destain'], ['image', 'le-clan-destain-sans-texte']]) {
    const list = path.join(out, `.${kind}.txt`);
    fs.writeFileSync(list, parts.map(([, , i]) => `file '.${kind}-${i}.mp4'`).join('\n'));
    const length = (end - start) / info.fps;
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-ss', String(start / info.fps), '-i', music, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-t', String(length),
      '-af', `volume=5.4dB,alimiter=limit=0.84:level=disabled:attack=4:release=120,afade=t=out:st=${length - 1.2}:d=1.2`, '-ar', '48000', '-c:a', 'aac', '-b:a', '224k', '-movflags', '+faststart', path.join(out, `${name}.mp4`)], { stdio: 'inherit' });
    fs.rmSync(list); parts.forEach(([, , i]) => fs.rmSync(path.join(out, `.${kind}-${i}.mp4`)));
  }
  console.log(`Terminé en ${((Date.now() - t0) / 1000).toFixed(0)} s`);
})().catch(e => { console.error(e); process.exit(1); });
