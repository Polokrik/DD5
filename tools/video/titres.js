// Les titres à l'écran (quatre chapitres, deux arrivées, le titre) et la narration à lire, minutée.
// chapter : [numéro, titre] ; name : [nom, qui, x]. a et b : apparition et disparition, en secondes dans le plan.
const TITLES = {
  verdure: { chapter: ['I', 'VERDURE'], a: .5, b: 3.2 },
  camp: { chapter: ['II', 'LA PISTE DU TRÉSOR'], a: .15, b: 2.25 },
  talis: { chapter: ['III', 'LES ALLIÉS'], a: .3, b: 2.6 },
  kairon: { name: ['KAIRON', 'occultiste tieffelin', 610], a: .6, b: 2.3 },
  malar: { name: ['MALAR', 'voleur semi-elfe', 1400], a: 1.5, b: 3.6 },
  cor: { chapter: ['IV', 'L’APPEL DES DRAGONS'], a: .15, b: 2.3 }
};
// La voix du narrateur : [plan, décalage dans le plan, texte]. Les durées viennent des prises (voix.js).
const NARRATION = [
  ['colline', .5, 'Approchez, et écoutez l’aventure du Clan d’Estain. Ils escortaient un marchand vers Verdure, lorsque soudain retentit le rugissement d’un dragon.'],
  ['kobolds', .2, 'Dans les rues en flammes, des kobolds encerclent une famille. Bjolnir s’interpose, refuse de tuer, et leur parle si bien que, l’un après l’autre, ils jettent leurs lances.'],
  ['brume', .1, 'Au temple, Ellyjobell lève un brouillard si épais que les réfugiés s’échappent sous le nez des pillards, et le Clan court aux remparts repousser la bête.'],
  ['duel', .3, 'À l’aube, Langdedrosa réclame un duel contre la vie de ses otages. Drek’Thar s’avance, se bat jusqu’à s’écrouler, et sauve les prisonniers, mais il laisse son honneur dans la poussière.'],
  ['camp', 1.5, 'La nuit venue, sur une idée de Sislay, Darrin se glisse déguisé dans le camp ennemi, et les prisonniers s’enfuient entre les tentes en feu.'],
  ['revanche', .5, 'Et quand Drek’Thar retrouve son vainqueur sous la montagne, il lui reprend son honneur.'],
  ['route', .5, 'L’or volé, lui, roule vers le nord. Le Clan se glisse dans la caravane du Culte et la suit jusqu’au fond des marais.'],
  ['marais', .6, 'Là, un peuple d’hommes-lézards partage son repas avec les voyageurs, et raconte ses morts : les brutaciens le massacrent, et ses maîtres dragons l’ont abandonné. Le Clan écoute, puis souffle sur sa colère comme on souffle sur des braises, jusqu’à ce que chacun prenne les armes.'],
  ['naerytar', .4, 'Cachés dans les caisses du trésor, nos héros passent les portes du château. Les couvercles sautent, et derrière eux, c’est tout un peuple qui se soulève.'],
  ['talis', .3, 'Plus loin, dans la neige, Ellyjobell retrouve enfin Talis, qu’elle cherchait depuis Verdure, et qui trahit le Culte. Drek’Thar et Sislay font leurs adieux, Kairon l’occultiste se joint au Clan, et dans un château volant, Malar le voleur surgit de l’ombre.'],
  ['runes', .3, 'C’est l’âme d’une morte qui porte ce château au-dessus des nuages. Bjolnir la reconnaît dans les runes, lui parle, et convainc le géant, son époux, de se retourner contre le Culte.'],
  ['cor', .7, 'Alors résonne le cor qui appelle les dragons.'],
  ['bassin', .2, 'Kairon descend dans une crypte, verse son sang dans un bassin vide, et le monde se dévoile à ses yeux.'],
  ['iceberg', .3, 'Sous les glaces du Nord, d’autres kobolds servent un dragon blanc. Bjolnir leur parle, comme à Verdure. Les premiers avaient jeté leurs lances, ceux-ci les lèvent, et le dragon tombe sous les coups de ses propres esclaves.'],
  ['sentinelles', .4, 'Puis vient une forêt empoisonnée, où Malar bondit sur les sentinelles avant qu’elles n’aient levé le petit doigt.'],
  ['caverne', .2, 'Le dragon vert s’enfuit, Darrin l’abat, la caverne s’écroule, et voilà qu’un vieil arbre reprend vie pour les abriter.'],
  ['thay', .6, 'Et maintenant, les mages rouges de Thay les invitent. Iront-ils ?']
].map(([name, offset, text]) => { const start = CUTS[NAMES.indexOf(name)] + offset; return { name, start, end: start + VOICE[name].length, text }; });
// Les sous-titres : chaque phrase coupée en morceaux, affichés quand la voix les dit.
const SUBTITLES = NARRATION.flatMap(({ name, start, end }) => VOICE[name].cues.map(([at, text], i, all) => ({ start: start + at, end: i + 1 < all.length ? start + all[i + 1][0] - .04 : end + .25, text })));

// Lettres découpées une à une, posées sur l'image avec leur ombre.
const words = new Map();
function textSprite(text, size, o = {}) {
  const key = text + size + (o.color ?? '');
  if (!words.has(key)) {
    const probe = canvas(8, 8).getContext('2d'), font = `${o.weight ?? 700} ${size}px "Alegreya"`; probe.font = font; if ('letterSpacing' in probe) probe.letterSpacing = `${o.space ?? 1}px`;
    const w = probe.measureText(text).width + 120, h = size * 1.9, c = canvas(w, h), g = c.getContext('2d'), face = canvas(w, h), f = face.getContext('2d');
    [g, f].forEach(q => { q.font = font; if ('letterSpacing' in q) q.letterSpacing = `${o.space ?? 1}px`; q.textBaseline = 'alphabetic'; });
    f.fillStyle = o.color ?? '#f6e8c8'; f.fillText(text, 60, size * 1.28); f.globalCompositeOperation = 'source-atop'; f.globalAlpha = .8; f.fillStyle = f.createPattern(GRAIN, 'repeat'); f.globalCompositeOperation = 'multiply'; f.fillRect(0, 0, w, h); f.globalAlpha = 1; f.globalCompositeOperation = 'destination-in'; f.fillText(text, 60, size * 1.28);
    g.shadowColor = 'rgba(6,3,10,.85)'; g.shadowBlur = size * .2; g.shadowOffsetY = size * .07; g.drawImage(face, 0, 0); g.shadowBlur = size * .06; g.drawImage(face, 0, 0);
    words.set(key, c);
  }
  return words.get(key);
}
function drawLetters(g, text, size, y, t, o = {}) {
  const gap = size * .05, sprites = [...text].map(ch => ch === ' ' ? size * .32 : textSprite(ch, size, { weight: 700, color: '#f3dfb0', space: 0 })), width = sprites.reduce((w, s) => w + (typeof s === 'number' ? s : s.width - 120 + gap), 0);
  let x = 0; g.save(); g.translate(o.x ?? W / 2, y); g.scale(o.scale ?? 1, o.scale ?? 1); g.translate(-width / 2, 0);
  sprites.forEach((s, i) => { if (typeof s === 'number') { x += s; return; } const k = o.at === undefined ? 1 : back(seg(t, o.at + i * .035, o.at + i * .035 + .32)); if (k > 0) { g.save(); g.translate(x + (s.width - 120) / 2, boil(t, i, .8) + (1 - k) * 46); g.rotate((rng(i + 40)() - .5) * .05 + (1 - k) * .3); g.globalAlpha *= Math.min(1, k * 1.4); g.drawImage(s, -s.width / 2, -s.height / 2); g.restore(); } x += s.width - 120 + gap; });
  g.restore(); return width;
}
const drawLine = (g, text, size, y, k, o = {}) => { if (k <= 0) return; const c = textSprite(text, size, { weight: o.weight ?? 400, color: o.color }); g.save(); g.globalAlpha *= k; g.drawImage(c, (o.x ?? W / 2) - c.width / 2, y - c.height / 2); g.restore(); };
const rule = (g, x, y, half, k) => { g.save(); g.globalAlpha *= k; g.fillStyle = '#c99a4a'; g.fillRect(x - half * k, y, half * 2 * k, 4); g.restore(); };
function drawText(g, name, t, d) {
  if (name === 'titre') {
    const k = back(seg(t, .02, .34)), gone = 1 - ease(seg(t, d - .75, d - .1)); if (k <= 0) return;
    g.save(); g.globalAlpha = Math.min(1, seg(t, .02, .12)) * gone; drawLetters(g, 'LE CLAN D’ESTAIN', 196, 480, t, { scale: mix(1.2, .88, k) }); rule(g, W / 2, 636, 330, out(seg(t, .4, 1.2))); drawLine(g, 'L’histoire reste à écrire.', 70, 726, ease(seg(t, 1.2, 1.9))); g.restore(); return;
  }
  const T = TITLES[name]; if (!T) return;
  const shown = Math.min(ease(seg(t, T.a - .1, T.a + .3)), 1 - ease(seg(t, T.b - .4, T.b))); if (shown <= 0) return;
  g.save(); g.globalAlpha = shown;
  if (T.chapter) {
    const [number, title] = T.chapter, q = g.createLinearGradient(0, 0, 0, H * .6); q.addColorStop(0, 'rgba(8,5,14,.74)'); q.addColorStop(.55, 'rgba(8,5,14,.5)'); q.addColorStop(1, 'rgba(8,5,14,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H * .6);
    const k = out(seg(t, T.a, T.a + .6)), c = textSprite(number, 76, { weight: 700, color: '#d9a73f' }); drawLine(g, number, 76, 132, k, { weight: 700, color: '#d9a73f' }); [-1, 1].forEach(s => rule(g, W / 2 + s * (c.width / 2 + 60), 128, 80, k));
    drawLetters(g, title, title.length > 12 ? 142 : 178, 262, t, { at: T.a });
  } else {
    const [who, what, x] = T.name, q = g.createRadialGradient(x, 470, 0, x, 470, 760); q.addColorStop(0, 'rgba(8,5,14,.78)'); q.addColorStop(1, 'rgba(8,5,14,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    drawLetters(g, who, 186, 440, t, { x, at: T.a }); rule(g, x, 560, 210, out(seg(t, T.a + .25, T.a + .8))); drawLine(g, what, 74, 634, ease(seg(t, T.a + .3, T.a + .75)), { x });
  }
  g.restore();
}
// Deux lignes au plus, coupées là où elles s'équilibrent, sur un léger voile sombre en bas de l'image.
function wrapSubtitle(text) {
  const parts = text.split(' '); if (text.length <= 62) return [text];
  let best = 1; for (let i = 1; i < parts.length; i++) { const gap = k => Math.abs(parts.slice(0, k).join(' ').length - parts.slice(k).join(' ').length); if (gap(i) < gap(best)) best = i; }
  return [parts.slice(0, best).join(' '), parts.slice(best).join(' ')];
}
function drawSubtitle(g, time) {
  const cue = SUBTITLES.find(c => time >= c.start && time < c.end); if (!cue) return;
  const k = Math.min(seg(time, cue.start, cue.start + .14), 1 - seg(time, cue.end - .12, cue.end)), rows = wrapSubtitle(cue.text), q = g.createLinearGradient(0, H * .74, 0, H);
  q.addColorStop(0, 'rgba(8,5,14,0)'); q.addColorStop(.5, 'rgba(8,5,14,.6)'); q.addColorStop(1, 'rgba(8,5,14,.86)'); g.save(); g.globalAlpha = .7 + .3 * k; g.fillStyle = q; g.fillRect(0, H * .74, W, H * .26); g.restore();
  g.save(); rows.forEach((row, i) => drawLine(g, row, 52, 994 - (rows.length - 1 - i) * 62, k, { weight: 500, color: '#fbf3dd' })); g.restore();
}
// Vignette commune, puis l'image complète à un instant donné.
const VIGNETTE = (() => { const c = canvas(W, H), g = c.getContext('2d'), q = g.createRadialGradient(W / 2, H * .54, H * .5, W / 2, H * .54, H * 1.12); q.addColorStop(0, 'rgba(10,6,16,0)'); q.addColorStop(1, 'rgba(10,6,16,.62)'); g.fillStyle = q; g.fillRect(0, 0, W, H); return c; })();
function planAt(time) { let i = 0; while (i < PLANS.length - 1 && time >= CUTS[i + 1] - 1e-6) i++; return i; }
function drawTitle(g, time) { const i = planAt(time); g.save(); drawText(g, NAMES[i], time - CUTS[i], CUTS[i + 1] - CUTS[i]); g.restore(); drawSubtitle(g, time); }
function drawFrame(g, time, withText = true) {
  const i = planAt(time), t = time - CUTS[i], d = CUTS[i + 1] - CUTS[i];
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); PLANS[i](g, t, d); g.restore();
  g.drawImage(VIGNETTE, 0, 0); if (withText) drawTitle(g, time);
}
