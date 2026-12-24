// Rend la vidéo du prologue, image par image, puis l'assemble.
//   NODE_PATH=$(npm root -g) node tools/video/rendre.cjs SORTIE [MUSIQUE.wav] [début fin]
// Écrit dans SORTIE : le-clan-destain.mp4 (titres, sous-titres, voix, et la musique si elle est donnée, baissée sous la voix),
// et de quoi refaire le montage, calé sur le même zéro : le-clan-destain-sans-titres.mp4 (image nue et muette),
// voix-du-conteur.wav, sous-titres.srt. Et images-cles/.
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
  fs.rmSync(path.join(out, 'images-cles'), { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'images-cles'), { recursive: true });
  const browser = await chromium.launch(), first = await page(browser);
  const info = await first.evaluate(() => ({ duration: DURATION, fps: FPS, cuts: CUTS, names: NAMES, voice: NARRATION, subtitles: SUBTITLES }));
  const start = Math.round(from * info.fps), end = Math.round((to ?? info.duration) * info.fps), size = Math.ceil((end - start) / WORKERS);
  const parts = Array.from({ length: WORKERS }, (_, i) => [start + i * size, Math.min(end, start + (i + 1) * size), i]);
  let done = 0; const t0 = Date.now();
  await Promise.all(parts.map(async ([a, b, i]) => {
    const p = i ? await page(browser) : first, files = ['texte', 'image'].map(k => path.join(out, `.${k}-${i}.mp4`)), enc = files.map(encoder);
    for (let f = a; f < b; f++) {
      const shots = await p.evaluate(async time => {
        const c = document.getElementById('c'), g = c.getContext('2d'), shot = () => c.toDataURL('image/jpeg', .96).slice(23);
        drawFrame(g, time, false); const bare = shot();
        drawTitle(g, time);
        return [shot(), bare];
      }, f / info.fps);
      for (let k = 0; k < 2; k++) if (!enc[k].stdin.write(Buffer.from(shots[k], 'base64'))) await once(enc[k].stdin, 'drain');
      if (++done % 200 === 0) console.log(`${done}/${end - start} images, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    await Promise.all(enc.map(e => { e.stdin.end(); return once(e, 'close'); }));
  }));
  // Images clés : l'instant fort de chaque plan (fraction de sa durée).
  const keys = { colline: .6, verdure: .42, duel: .42, camp: .5, revanche: .27, naerytar: .85, talis: .9, malar: .85, runes: .35, bassin: .85, iceberg: .72, kobolds: .9, route: .72, marais: .92, sentinelles: .42, caverne: .9, thay: .8, titre: .5 };
  for (const [i, name] of info.names.entries()) fs.writeFileSync(path.join(out, 'images-cles', `${String(i + 1).padStart(2, '0')}-${name}.jpg`), Buffer.from(await first.evaluate(time => { const c = document.getElementById('c'); drawFrame(c.getContext('2d'), time); return c.toDataURL('image/jpeg', .9).slice(23); }, info.cuts[i] + (info.cuts[i + 1] - info.cuts[i]) * (keys[name] ?? .62)), 'base64'));
  await browser.close();
  const stamp = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ',');
  fs.writeFileSync(path.join(out, 'sous-titres.srt'), info.subtitles.map(({ start, end, text }, i) => `${i + 1}\n${stamp(start)} --> ${stamp(end)}\n${text}\n`).join('\n'));
  const length = (end - start) / info.fps, begin = start / info.fps, voice = path.join(out, 'voix-du-conteur.wav');
  // Chaque prise à son heure, puis la voix entière dans un seul fichier.
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...info.voice.flatMap(v => ['-i', path.join(__dirname, 'voix', `${v.name}.flac`)]), '-filter_complex',
    `${info.voice.map((v, i) => `[${i}]adelay=${Math.round(v.start * 1000)}[v${i}]`).join(';')};${info.voice.map((v, i) => `[v${i}]`).join('')}amix=inputs=${info.voice.length}:normalize=0,apad=whole_dur=${info.duration}`,
    '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', voice], { stdio: 'inherit' });
  // La musique s'efface sous la voix et remonte dans les silences.
  const fade = `alimiter=limit=0.84:level=disabled:attack=4:release=120,afade=t=out:st=${length - 1.2}:d=1.2`;
  const mix = music ? `[1:a]aformat=channel_layouts=stereo,volume=3dB,asplit[v][k];[2:a]apad,volume=1dB[m];[m][k]sidechaincompress=threshold=0.02:ratio=6:attack=50:release=450[d];[v][d]amix=inputs=2:normalize=0,${fade}[a]`
    : `[1:a]aformat=channel_layouts=stereo,volume=3dB,${fade}[a]`;
  for (const [kind, name] of [['texte', 'le-clan-destain'], ['image', 'le-clan-destain-sans-titres']]) {
    const list = path.join(out, `.${kind}.txt`), at = ['-ss', String(begin), '-i'];
    fs.writeFileSync(list, parts.map(([, , i]) => `file '.${kind}-${i}.mp4'`).join('\n'));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, ...(kind === 'texte' ? [...at, voice, ...(music ? [...at, music] : []), '-filter_complex', mix, '-map', '0:v', '-map', '[a]',
      '-ar', '48000', '-c:a', 'aac', '-b:a', '224k'] : []), '-c:v', 'copy', '-t', String(length), '-movflags', '+faststart', path.join(out, `${name}.mp4`)], { stdio: 'inherit' });
    fs.rmSync(list); parts.forEach(([, , i]) => fs.rmSync(path.join(out, `.${kind}-${i}.mp4`)));
  }
  console.log(`Terminé en ${((Date.now() - t0) / 1000).toFixed(0)} s`);
})().catch(e => { console.error(e); process.exit(1); });
