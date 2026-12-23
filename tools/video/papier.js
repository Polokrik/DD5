// Moteur « papier découpé » : chaque forme est une feuille avec grain, tranche claire et ombre portée.
// Tout est dessiné par code et déterministe : la même image à la même seconde, à chaque rendu.
const W = 1920, H = 1080;
const mix = (a, b, k) => a + (b - a) * k;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const out = k => 1 - Math.pow(1 - clamp(k), 3);
const back = k => { k = clamp(k); const c = 1.4; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const TAU = Math.PI * 2;
function rng(seed) { let a = seed * 2654435761 >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hashText = s => [...s].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);
function canvas(w, h) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; }
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), f = v => Math.round(clamp(k > 0 ? v + (255 - v) * k : v * (1 + k), 0, 255)); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; }

// Grain de papier : bruit fin, quelques fibres. Une tuile, posée en multiplication.
const GRAIN = (() => {
  const c = canvas(512, 512), g = c.getContext('2d'), r = rng(7), im = g.createImageData(512, 512);
  for (let i = 0; i < 512 * 512; i++) { const v = 236 + r() * 19 - (r() < .02 ? 16 : 0); im.data[i * 4] = v; im.data[i * 4 + 1] = v - 1; im.data[i * 4 + 2] = v - 4; im.data[i * 4 + 3] = 255; }
  g.putImageData(im, 0, 0);
  for (let i = 0; i < 260; i++) { g.strokeStyle = r() < .5 ? 'rgba(90,70,50,.10)' : 'rgba(255,255,255,.22)'; g.lineWidth = .6 + r(); const x = r() * 512, y = r() * 512, a = r() * TAU, l = 6 + r() * 22; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + r() * 6, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  return c;
})();

// Coups de ciseaux : les longs côtés sont légèrement irréguliers. torn : déchirure à la main.
function scissor(pts, r, amp = 1.2, step = 46) {
  const res = [];
  pts.forEach(([x, y], i) => {
    const [nx, ny] = pts[(i + 1) % pts.length], d = Math.hypot(nx - x, ny - y), n = Math.max(1, Math.round(d / step));
    for (let k = 0; k < n; k++) { const f = k / n, j = k ? amp : amp * .5; res.push([mix(x, nx, f) + (r() - .5) * j * 2, mix(y, ny, f) + (r() - .5) * j * 2]); }
  });
  return res;
}
function trace(g, pts) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
let cutCount = 0;
function cut(g, pts, color, o = {}) {
  const r = rng(o.seed ?? 11 + cutCount++ * 17), { sh = 9, torn = 0, amp = 1.2, grad = .13, edge = .3 } = o;
  const inner = scissor(pts, r, amp, o.step ?? 46);
  const drop = () => { if (!sh) return; g.shadowColor = `rgba(12,8,18,${o.dark ?? .5})`; g.shadowBlur = sh * 1.5; g.shadowOffsetX = sh * .35; g.shadowOffsetY = sh * .75; };
  if (torn) {
    // Bord déchiré : la fibre claire dépasse de la couleur.
    let cx = 0, cy = 0; pts.forEach(p => { cx += p[0] / pts.length; cy += p[1] / pts.length; });
    const rough = scissor(pts, r, torn * .8, 11).map(([x, y]) => { const d = Math.hypot(x - cx, y - cy) || 1, k = torn * (.5 + r() * .9); return [x + (x - cx) / d * k, y + (y - cy) / d * k]; });
    g.save(); drop(); g.fillStyle = o.fibre ?? '#e6d8bd'; trace(g, rough); g.fill(); g.restore();
    const soft = scissor(pts, r, torn * .55, 13); g.save(); g.fillStyle = color; trace(g, soft); g.fill(); finishSheet(g, soft, color, grad, 0); g.restore();
    return;
  }
  g.save(); drop(); g.fillStyle = color; trace(g, inner); g.fill(); g.restore();
  g.save(); finishSheet(g, inner, color, grad, edge); g.restore();
}
function finishSheet(g, pts, color, grad, edge) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  pts.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
  trace(g, pts); g.clip();
  g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(GRAIN, 'repeat'); g.fillRect(x0, y0, x1 - x0, y1 - y0);
  g.globalCompositeOperation = 'source-over';
  const l = g.createLinearGradient(x0, y0, mix(x0, x1, .4), y1); l.addColorStop(0, `rgba(255,246,224,${grad})`); l.addColorStop(.5, 'rgba(255,246,224,0)'); l.addColorStop(1, `rgba(16,10,30,${grad * 1.25})`);
  g.fillStyle = l; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  if (edge) { g.lineJoin = 'round'; g.strokeStyle = `rgba(255,248,230,${edge})`; g.lineWidth = 2.4; g.translate(.9, 1.1); trace(g, pts); g.stroke(); }
}
// Formes usuelles.
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const oval = (x, y, rx, ry = rx, n = 22, a0 = 0, a1 = TAU) => Array.from({ length: n }, (_, i) => { const a = a0 + (a1 - a0) * i / (a1 - a0 === TAU ? n : n - 1); return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; });
const star = (x, y, r1, r2, n, rot = 0) => Array.from({ length: n * 2 }, (_, i) => { const a = rot + i * Math.PI / n, r = i % 2 ? r2 : r1; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; });
const line = (x0, y0, x1, y1, w, w2 = w) => { const a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return [[x0 + c * w / 2, y0 + s * w / 2], [x1 + c * w2 / 2, y1 + s * w2 / 2], [x1 - c * w2 / 2, y1 - s * w2 / 2], [x0 - c * w / 2, y0 - s * w / 2]]; };
const mirror = pts => pts.map(([x, y]) => [-x, y]);
const curve = (pts, n = 9) => { const res = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; res.push([0, 1].map(d => .5 * (2 * p1[d] + (p2[d] - p0[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * t3))); } } res.push(pts.at(-1)); return res; };
const ribbon = (spine, w0, w1) => { const s = curve(spine), a = [], b = []; s.forEach(([x, y], i) => { const [px, py] = s[Math.max(0, i - 1)], [nx, ny] = s[Math.min(s.length - 1, i + 1)], an = Math.atan2(ny - py, nx - px) + Math.PI / 2, w = mix(w0, w1, i / (s.length - 1)) / 2; a.push([x + Math.cos(an) * w, y + Math.sin(an) * w]); b.unshift([x - Math.cos(an) * w, y - Math.sin(an) * w]); }); return [...a, ...b]; };

// Pièces cuites une fois, puis déplacées : c'est le théâtre de papier.
const BAKED = new Map();
function bake(key, [x0, y0, x1, y1], fn, res = 1) {
  if (!BAKED.has(key)) {
    const c = canvas((x1 - x0) * res, (y1 - y0) * res), g = c.getContext('2d'); g.scale(res, res); g.translate(-x0, -y0);
    cutCount = hashText(key) % 9973; fn(g); BAKED.set(key, { c, x0, y0, res });
  }
  return BAKED.get(key);
}
function put(g, sprite, x = 0, y = 0, o = {}) {
  g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale((o.flip ? -1 : 1) * (o.s ?? 1) * (o.sx ?? 1), (o.s ?? 1) * (o.sy ?? 1));
  if (o.alpha !== undefined) g.globalAlpha *= clamp(o.alpha);
  g.drawImage(sprite.c, sprite.x0, sprite.y0, sprite.c.width / sprite.res, sprite.c.height / sprite.res); g.restore();
}
// Le tremblé d'une animation image par image : une petite valeur qui change douze fois par seconde.
const boil = (t, id, amp = 1) => (rng(Math.floor(t * 12) * 31 + id * 7 + 3)() - .5) * 2 * amp;
const onTwos = t => Math.floor(t * 12) / 12;

function glow(g, x, y, r, color, alpha = 1) { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha *= alpha; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, color); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }
function wash(g, color, alpha, mode = 'multiply') { g.save(); g.globalCompositeOperation = mode; g.globalAlpha = alpha; g.fillStyle = color; g.fillRect(-W, -H, W * 3, H * 3); g.restore(); }
function sky(key, colors, o = {}) {
  return bake('ciel-' + key, [-300, -200, W + 300, H + 200], g => {
    const n = colors.length, h = (o.to ?? H) + 200;
    colors.forEach((color, i) => { const y = -200 + h * i / n, r = rng(hashText(key) + i), top = [];
      for (let x = -340; x <= W + 340; x += 90) top.push([x, y + (i ? Math.sin(x / 260 + i * 1.7) * (o.wave ?? 16) + (r() - .5) * 14 : -20)]);
      cut(g, [...top, [W + 340, H + 240], [-340, H + 240]], color, { sh: i ? 12 : 0, torn: i ? 5 : 0, grad: .05, fibre: shade(color, .28) }); });
  });
}
function hills(key, base, color, amp, o = {}) {
  return bake('collines-' + key, [-300, -200, W + 300, H + 200], g => { const r = rng(hashText(key)), pts = [], step = o.step ?? 120;
    for (let x = -340; x <= W + 340; x += step) pts.push([x, base - amp * (.3 + r() * .7) * (o.peak && Math.round(x / step) % 2 ? .35 : 1)]);
    cut(g, [...(o.peak ? pts : curve(pts, 5)), [W + 340, H + 240], [-340, H + 240]], color, { sh: o.sh ?? 16, torn: o.torn ?? 0, fibre: o.fibre, grad: .1 }); o.more?.(g, r); });
}

// ───────── Héros : membres séparés, attachés aux épaules et aux hanches ─────────
const C = { steel: '#8b9ba1', steelL: '#bccacb', steelD: '#56666e', navy: '#2f4c80', gold: '#d9a73f', goldD: '#a8782a', braid: '#7d4c2b', skin: '#b98660', leather: '#6a4329', leatherL: '#9c6b40', green: '#63904f', greenD: '#456a3a', hair: '#23262f', red: '#a53b36', orange: '#b96d36', moss: '#4d6f40', mossL: '#88ab5b', purple: '#4b2b5e', purpleL: '#824a9a', horn: '#24222c', demon: '#ab3d3b', black: '#282731', cape: '#365a94', ink: '#1b1c26', cream: '#eadcc0', eye: '#f2cf57', ice: '#a9d5e0' };
const tightHair = [[-26, -36], [-30, -8], [-22, -20], [22, -22], [30, -6], [28, -36], [12, -48], [-12, -48]];
const eyes = (g, y, color, dx = 10, x = 4) => { [-dx, dx].forEach(d => cut(g, oval(x + d, y, 3.6, 3, 8), color, { sh: 0, edge: 0, amp: .3 })); };
const leg = (color, boot, w, h) => g => { cut(g, [[-w / 2, -6], [w / 2, -6], [w / 2 - 2, h - 12], [-w / 2 + 2, h - 12]], color, { sh: 5 }); cut(g, [[-w / 2 - 3, h - 18], [w / 2 + 2, h - 18], [w / 2 + 13, h], [-w / 2 - 3, h]], boot, { sh: 4 }); };
const HEROES = {
  bjolnir: { hip: -52, legs: [leg(C.leather, C.ink, 42, 52), 28], arm: [58, -112], shield: [-84, -74], head: [0, -140],
    body: g => { cut(g, [[-62, -92], [62, -92], [70, 6], [-70, 6]], C.steel); cut(g, rect(-70, -22, 140, 17), C.leather, { sh: 5 }); cut(g, rect(-12, -24, 24, 21), C.gold, { sh: 4 }); [-1, 1].forEach(k => cut(g, oval(k * 62, -88, 30, 25), C.steelL, { sh: 7 })); },
    headArt: g => { cut(g, oval(2, -14, 36, 35), C.skin); cut(g, [[-40, -10], [-34, 22], [-26, 62], [-8, 92], [10, 92], [28, 62], [38, 20], [42, -10], [22, 2], [-20, 2]], C.gold, { sh: 7 }); [-17, 2, 21].forEach((x, i) => { cut(g, line(x, 26, x * .7, 82 - Math.abs(i - 1) * 14, 12, 9), C.braid, { sh: 3 }); }); cut(g, [[-14, 4], [18, 4], [12, 13], [-8, 13]], C.goldD, { sh: 2 }); eyes(g, -13, C.ink, 13); cut(g, [[-42, -54], [44, -54], [44, -26], [-42, -26]], C.steelD, { sh: 6 }); cut(g, rect(-48, -30, 98, 10), C.steelL, { sh: 5 }); cut(g, rect(-3, -34, 11, 30), C.steelL, { sh: 3 }); },
    armArt: g => { cut(g, line(0, 0, 26, -28, 30, 24), C.steelD, { sh: 5 }); cut(g, line(22, 34, 58, -128, 12), C.braid, { sh: 5 }); cut(g, [[4, -184], [106, -166], [96, -106], [-6, -124]], C.steelL, { sh: 9 }); cut(g, line(2, -154, 100, -136, 11), C.gold, { sh: 3 }); cut(g, oval(30, -20, 14), C.skin, { sh: 4 }); },
    shieldArt: g => { const s = k => [[-46 * k, -58 * k], [46 * k, -58 * k], [46 * k, 14 * k], [28 * k, 48 * k], [0, 68 * k], [-28 * k, 48 * k], [-46 * k, 14 * k]]; cut(g, s(1.12), C.gold); cut(g, s(1), C.navy, { sh: 3 }); cut(g, rect(-9, -40, 18, 78), C.steelL, { sh: 3 }); cut(g, rect(-31, -18, 62, 18), C.steelL, { sh: 0 }); } },
  drekthar: { hip: -96, legs: [leg(C.leather, C.ink, 40, 96), 30], arm: [30, -92], head: [12, -126], lean: .07,
    body: g => { cut(g, [[-76, -112], [74, -112], [58, 8], [-54, 8]], C.steel); for (let i = 0; i < 6; i++) cut(g, line(-66 + i * 3, -92 + i * 16, 62 - i * 3, -92 + i * 16, 6), C.steelL, { sh: 0, edge: 0 }); cut(g, [[-82, -96], [-46, -100], [-40, 14], [-58, 34], [-78, 20]], C.red, { sh: 6 }); cut(g, rect(-56, -14, 114, 17), C.leather, { sh: 4 }); cut(g, rect(-10, -16, 22, 21), C.gold, { sh: 3 }); [-1, 1].forEach(k => cut(g, [[k * 40, -124], [k * 98, -116], [k * 102, -88], [k * 44, -92]], C.steelL, { sh: 8 })); },
    headArt: g => { cut(g, oval(0, -62, 15, 14), C.hair, { sh: 4 }); cut(g, [[-32, -40], [30, -42], [38, -4], [24, 22], [-20, 22], [-34, -2]], C.green, { sh: 7 }); cut(g, [[-37, -48], [35, -50], [39, -24], [-28, -24], [-30, 2], [-39, 0]], C.hair, { sh: 4 }); eyes(g, -10, C.eye, 12, 8); cut(g, [[-8, 12], [-3, -4], [3, 12]], C.cream, { sh: 2 }); cut(g, [[18, 12], [23, -4], [29, 12]], C.cream, { sh: 2 }); },
    armArt: g => { cut(g, line(6, 30, 146, -178, 17, 10), C.steelL, { sh: 8 }); cut(g, line(12, 22, 142, -172, 4, 3), C.steel, { sh: 0 }); cut(g, line(-14, 0, 38, 32, 11), C.gold, { sh: 4 }); cut(g, line(8, 28, -14, 60, 11), C.leather, { sh: 3 }); cut(g, line(-52, -6, 0, 40, 30, 23), C.greenD, { sh: 6 }); cut(g, line(34, -10, -4, 46, 28, 22), C.orange, { sh: 5 }); cut(g, oval(-2, 42, 15), C.green, { sh: 4 }); } },
  ellyjobell: { hip: -34, legs: [leg(C.leather, C.ink, 26, 34), 17], arm: [-44, -56], head: [4, -92],
    body: g => { cut(g, curve([[-52, 8], [-62, -26], [-48, -66], [0, -84], [50, -66], [62, -26], [52, 8], [0, 16], [-52, 8]], 5), C.moss); [[0, 2], [1, -26], [2, -50]].forEach(([row, y]) => { for (let i = -2 + (row === 2); i <= 2 - (row === 2); i++) { const x = i * 23 + (row % 2) * 9; cut(g, [[x - 15, y - 22], [x + 15, y - 22], [x + 9, y + 4], [x, y + 17], [x - 9, y + 4]], (i + row) % 2 ? C.mossL : '#6b8f4c', { sh: 5 }); } }); cut(g, rect(26, -14, 24, 19), C.leatherL, { sh: 4 }); },
    headArt: g => { cut(g, oval(2, 0, 29, 27), C.skin); eyes(g, 0, C.ink, 10); cut(g, [[-36, 10], [-38, -22], [-14, -50], [40, -92], [32, -44], [40, -14], [34, 12], [24, -10], [-22, -12], [-28, 14]], C.moss, { sh: 7 }); cut(g, [[-14, -50], [40, -92], [32, -44], [6, -30]], C.mossL, { sh: 3 }); },
    armArt: g => { cut(g, ribbon([[2, 58], [-8, 6], [4, -40], [-10, -92], [6, -128]], 13, 9), C.braid, { sh: 6 }); cut(g, [[6, -128], [38, -152], [44, -122], [18, -112]], C.mossL, { sh: 4 }); cut(g, line(26, 4, 0, -4, 20, 17), C.moss, { sh: 4 }); cut(g, oval(-2, -4, 11), C.skin, { sh: 3 }); } },
  darrin: { armRest: -.62, hip: -72, legs: [leg(C.leather, C.ink, 28, 72), 19], arm: [38, -104], arm2: [-38, -104], head: [0, -132],
    body: g => { cut(g, [[-44, -120], [44, -120], [58, 30], [-58, 30]], C.purple); cut(g, [[-6, -118], [8, -118], [12, 28], [-10, 28]], C.purpleL, { sh: 3 }); cut(g, line(-56, 20, 56, 20, 9), C.gold, { sh: 3 }); cut(g, line(-42, -100, 42, -100, 7), C.gold, { sh: 2 }); },
    headArt: g => { cut(g, oval(0, -8, 27, 31), C.skin); eyes(g, -8, C.ink, 10); cut(g, tightHair.map(([x, y]) => [x * 1.05, y]), '#5a3a28', { sh: 5 }); },
    armArt: g => { cut(g, [[-6, -14], [70, -22], [84, 14], [2, 16]], C.purpleL, { sh: 7 }); cut(g, oval(88, -4, 14), C.skin, { sh: 4 }); }, arm2Art: g => { cut(g, [[6, -14], [-70, -22], [-84, 14], [-2, 16]], C.purpleL, { sh: 7 }); cut(g, oval(-88, -4, 14), C.skin, { sh: 4 }); } },
  sislay: { hip: -90, legs: [leg(C.leather, C.ink, 27, 90), 19], arm: [36, -84], head: [2, -114],
    back: g => { cut(g, ribbon([[-74, -128], [-104, -84], [-88, -32], [-104, 22], [-72, 62]], 10, 10), C.braid, { sh: 6 }); g.strokeStyle = 'rgba(234,220,192,.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-74, -126); g.lineTo(-72, 60); g.stroke(); cut(g, line(38, -56, 58, -128, 25), C.leatherL, { sh: 5 }); [50, 60, 70].forEach(x => cut(g, [[x - 6, -152], [x + 5, -150], [x + 1, -122], [x - 8, -124]], C.red, { sh: 2 })); },
    body: g => { cut(g, [[-42, -100], [44, -100], [42, 14], [-44, 14]], C.leather); cut(g, [[-42, -102], [44, -102], [32, -52], [-30, -52]], C.greenD, { sh: 5 }); cut(g, line(-38, -94, 40, 0, 11), C.leatherL, { sh: 4 }); cut(g, rect(-44, -12, 86, 13), C.ink, { sh: 3 }); },
    headArt: g => { cut(g, [[-27, -36], [27, -36], [30, -2], [16, 20], [-16, 20], [-30, -2]], C.green, { sh: 6 }); eyes(g, -8, C.cream, 11, 3); cut(g, [[-32, -46], [30, -48], [33, -24], [-24, -26], [-30, 26], [-40, 22]], C.hair, { sh: 4 }); [[-8], [12]].forEach(([x]) => cut(g, [[x - 3, 12], [x, 2], [x + 4, 12]], C.cream, { sh: 1 })); },
    armArt: g => { cut(g, line(0, 0, 26, 46, 23, 18), C.greenD, { sh: 5 }); cut(g, line(22, 44, 130, 76, 8, 3), C.steelL, { sh: 5 }); cut(g, line(28, 34, 22, 60, 7), C.gold, { sh: 2 }); cut(g, oval(24, 47, 12), C.green, { sh: 3 }); } },
  kairon: { hip: -96, legs: [leg(C.black, C.ink, 29, 96), 20], arm: [44, -98], head: [0, -128],
    back: g => { cut(g, ribbon([[20, -4], [70, 34], [92, 78], [128, 66]], 15, 6), C.demon, { sh: 5 }); cut(g, [[124, 50], [156, 60], [128, 82]], C.demon, { sh: 4 }); },
    body: g => { cut(g, [[-46, -116], [46, -116], [54, -10], [66, 66], [22, 50], [2, -4], [-20, 52], [-66, 64], [-54, -10]], C.purple); cut(g, [[-46, -40], [-6, -10], [-20, 52], [-66, 64]], C.purpleL, { sh: 5 }); for (let i = 0; i < 5; i++) [-1, 1].forEach(k => cut(g, oval(k * 34, -92 + i * 21, 4, 4, 8), C.gold, { sh: 0, amp: .3 })); cut(g, [[-52, -120], [0, -100], [52, -120], [46, -88], [0, -74], [-46, -88]], C.purpleL, { sh: 6 }); },
    headArt: g => { [-1, 1].forEach(k => cut(g, ribbon([[k * 16, -34], [k * 34, -54], [k * 38, -86], [k * 54, -98]], 17, 3), C.horn, { sh: 5 })); cut(g, [[-27, -40], [27, -40], [30, -4], [14, 22], [-14, 22], [-30, -4]], C.demon, { sh: 6 }); eyes(g, -10, C.eye, 11, 2); },
    armArt: g => { cut(g, line(0, 0, 38, 24, 27, 21), C.purple, { sh: 5 }); cut(g, ribbon([[44, 190], [48, 60], [42, -40], [48, -128]], 13, 11), C.leather, { sh: 6 }); cut(g, oval(48, -146, 21), '#9a5cc0', { sh: 6 }); cut(g, oval(43, -152, 8), '#d9b4ee', { sh: 0 }); cut(g, oval(45, 26, 13), C.demon, { sh: 4 }); } },
  malar: { hip: -72, legs: [leg(C.black, C.ink, 29, 72), 34], arm: [30, -82], head: [16, -112], lean: .13,
    back: g => { cut(g, [[-12, -108], [-52, -98], [-96, -30], [-118, 44], [-70, 26], [-46, 52], [-22, -20]], C.cape, { sh: 8 }); },
    body: g => { cut(g, [[-40, -100], [42, -100], [36, 14], [-38, 14]], C.black); cut(g, line(-34, -90, 34, -6, 10), C.braid, { sh: 3 }); cut(g, rect(-39, -12, 76, 12), C.braid, { sh: 3 }); cut(g, [[-46, -110], [8, -112], [-6, -66], [-40, -36], [-62, -52]], C.cape, { sh: 6 }); },
    headArt: g => { cut(g, oval(0, -6, 25, 29), C.skin); cut(g, [[-20, -8], [-40, -20], [-22, 4]], C.skin, { sh: 3 }); eyes(g, -7, C.ink, 9, 5); cut(g, tightHair, '#4d3324', { sh: 5 }); },
    armArt: g => { cut(g, line(0, 0, 46, 20, 24, 18), C.black, { sh: 5 }); cut(g, line(50, 20, 218, -4, 7, 3), C.steelL, { sh: 5 }); cut(g, line(56, 2, 62, 38, 8), C.gold, { sh: 3 }); cut(g, oval(48, 20, 12), C.skin, { sh: 3 }); } },
  // Langdedrosa Cyanwrath : violet et bleu du jeu, bien plus grand que les héros.
  langdedrosa: { hip: -128, legs: [leg('#4a2b63', C.ink, 48, 128), 36], arm: [88, -92], head: [6, -158], lean: .05,
    back: g => { cut(g, ribbon([[-20, 0], [-90, 60], [-150, 100], [-214, 70]], 50, 6), '#41589a', { sh: 9 }); [[-86, 40], [-124, 74], [-164, 82]].forEach(([x, y]) => cut(g, [[x - 12, y], [x + 8, y + 4], [x - 6, y - 26]], C.steelL, { sh: 2 })); },
    body: g => { cut(g, [[-84, -146], [84, -146], [66, 24], [-64, 24]], '#6c3a86'); cut(g, [[-34, -146], [36, -146], [24, -40], [-22, -40]], '#c98d5a', { sh: 5 }); cut(g, [[0, -34], [18, -12], [0, 10], [-18, -12]], C.red, { sh: 3 }); cut(g, rect(-64, 4, 128, 17), C.goldD, { sh: 4 }); [-1, 1].forEach(k => { cut(g, [[k * 40, -158], [k * 116, -168], [k * 118, -112], [k * 52, -108]], '#8d3350', { sh: 9 }); cut(g, [[k * 84, -164], [k * 112, -206], [k * 116, -160]], C.cream, { sh: 4 }); }); },
    headArt: g => { cut(g, [[-34, -30], [-70, -72], [-18, -50]], C.cream, { sh: 5 }); cut(g, [[-10, -44], [-30, -98], [20, -52]], C.cream, { sh: 5 }); cut(g, [[-38, 22], [-40, -28], [-6, -54], [34, -44], [84, -16], [90, 4], [44, 14], [20, 34], [-14, 40]], '#4a66ad', { sh: 9 }); cut(g, [[38, 12], [90, 4], [70, 24], [28, 32]], '#33467c', { sh: 3 }); [50, 62, 74].forEach(x => cut(g, [[x, 6], [x + 8, 5], [x + 4, 17]], C.cream, { sh: 0 })); cut(g, [[4, -26], [28, -20], [8, -14]], C.eye, { sh: 0 }); },
    armArt: g => { cut(g, line(-98, 116, 116, -164, 13), C.goldD, { sh: 7 }); cut(g, [[108, -170], [150, -250], [136, -154], [118, -142]], C.steelL, { sh: 7 }); cut(g, [[92, -142], [66, -200], [120, -168]], C.steelL, { sh: 5 }); cut(g, line(0, 0, 8, -26, 40, 34), '#4a66ad', { sh: 7 }); cut(g, oval(10, -30, 20), '#5f7cc4', { sh: 5 }); } }
};
const HBOX = [-330, -330, 330, 330];
function drawHero(g, name, x, y, o = {}) {
  const h = HEROES[name], t = o.t ?? 0, s = o.s ?? 1, res = 1.4, id = hashText(name) % 97, part = (id2, fn) => bake(`${name}-${id2}`, HBOX, fn, res);
  const walk = o.walk ?? 0, swing = Math.sin(walk), bob = o.walk !== undefined ? -Math.abs(Math.cos(walk)) * 5 : Math.sin(t * 2 + id) * 1.6;
  g.save(); g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s); if (o.rot) g.rotate(o.rot); if (o.alpha !== undefined) g.globalAlpha *= o.alpha;
  const [legArt, gap] = h.legs, kneel = o.kneel ?? 0;
  [-1, 1].forEach(k => put(g, part('jambe', legArt), k * gap, h.hip * (1 - kneel * .55), { rot: (o.walk !== undefined ? k * swing * .42 : k * -.05) + kneel * k * .75, sy: 1 - kneel * .3 }));
  g.translate(0, h.hip * (1 - kneel * .5) + bob); g.rotate((h.lean ?? 0) + (o.lean ?? 0) + boil(t, id, .006));
  if (h.back) put(g, part('dos', h.back), 0, 0, { rot: Math.sin(t * 2.2 + id) * .025 });
  if (h.arm2Art) put(g, part('bras2', h.arm2Art), ...h.arm2, { rot: (o.arm2 ?? -.42) });
  put(g, part('corps', h.body));
  put(g, part('tete', h.headArt), ...h.head, { rot: (o.head ?? 0) + boil(t, id + 5, .012) });
  put(g, part('bras', h.armArt), ...h.arm, { rot: (o.arm ?? h.armRest ?? 0) + boil(t, id + 9, .01) });
  if (h.shieldArt) put(g, part('bouclier', h.shieldArt), h.shield[0] + (o.shield ?? 0) * 40, h.shield[1] - (o.shield ?? 0) * 26, { rot: boil(t, id + 2, .01) });
  g.restore();
}

// ───────── Dragon en vol : corps, deux ailes articulées, teinte au choix ─────────
const DRAGONS = { bleu: ['#2f5a9e', '#5f8fd0', '#1f3a6d', '#c9b98d'], blanc: ['#b9cdd6', '#eef4f3', '#7d9dae', '#dfe8e6'], vert: ['#3f7a4c', '#7fae62', '#27523a', '#c0b77c'] };
function drawDragon(g, tint, x, y, o = {}) {
  const [mid, light, dark, belly] = DRAGONS[tint], box = [-640, -520, 640, 420], t = o.t ?? 0, flap = o.flap ?? Math.sin(t * 5);
  const wing = (key, color, ribs) => bake(`${tint}-${key}`, box, w => { cut(w, [[0, 0], [-60, -190], [-20, -420], [70, -300], [190, -400], [220, -240], [350, -250], [310, -110], [380, -40], [220, -10], [110, 40]], color, { sh: 14, torn: 0 }); [[-20, -420], [190, -400], [350, -250], [380, -40]].forEach(([a, b]) => cut(w, line(0, 0, a, b, 16, 5), ribs, { sh: 4 })); });
  g.save(); g.translate(x, y); g.scale((o.s ?? 1) * (o.flip ? -1 : 1), o.s ?? 1); g.rotate(o.rot ?? 0); if (o.alpha !== undefined) g.globalAlpha *= o.alpha;
  put(g, wing('aile-loin', dark, mid), 10, -50, { sy: mix(.55, 1.05, (flap + 1) / 2), sx: .86, rot: -.24 });
  put(g, bake(`${tint}-corps`, box, b => {
    cut(b, ribbon([[120, 0], [260, 40], [400, 20], [520, 70], [600, 30]], 100, 8), mid, { sh: 14 }); cut(b, [[590, 40], [634, -14], [628, 66]], light, { sh: 5 });
    cut(b, line(70, 50, 150, 150, 44, 22), dark, { sh: 8 }); cut(b, [[138, 140], [176, 176], [126, 176]], belly, { sh: 3 });
    cut(b, curve([[-190, -30], [-80, -76], [60, -70], [180, -30], [150, 50], [20, 90], [-120, 66], [-190, -30]], 6), mid, { sh: 14 });
    cut(b, curve([[-180, 10], [-60, 40], [60, 46], [140, 30], [40, 88], [-100, 74], [-180, 10]], 5), belly, { sh: 4 });
    cut(b, ribbon([[-120, -6], [-230, -34], [-290, -100], [-370, -120]], 118, 58), mid, { sh: 12 });
    cut(b, ribbon([[-130, 28], [-232, 4], [-300, -70], [-366, -96]], 40, 20), belly, { sh: 3 });
    for (let i = 0; i < 7; i++) { const [px, py] = [[-366, -156], [-320, -146], [-282, -112], [-236, -78], [-180, -64], [-110, -86], [-40, -96]][i]; cut(b, [[px - 14, py + 14], [px + 20, py + 16], [px + 16, py - 28]], light, { sh: 3 }); }
    cut(b, [[-366, -148], [-316, -232], [-340, -128]], belly, { sh: 6 }); cut(b, [[-396, -150], [-372, -226], [-370, -136]], belly, { sh: 6 });
    cut(b, [[-346, -100], [-360, -160], [-430, -156], [-540, -112], [-548, -88], [-470, -84], [-400, -70]], mid, { sh: 10 });
    cut(b, [[-360, -160], [-430, -156], [-540, -112], [-460, -124], [-372, -132]], light, { sh: 3 });
    cut(b, [[-360, -84], [-474, -78], [-520, -58], [-440, -44], [-372, -52]], dark, { sh: 4 });
    [-528, -504, -480, -456].forEach(q => cut(b, [[q, -86], [q + 13, -86], [q + 6, -64]], C.cream, { sh: 0 }));
    cut(b, [[-436, -136], [-404, -132], [-430, -122]], C.eye, { sh: 0 });
  }));
  put(g, wing('aile', mid, light), -20, -40, { sy: mix(.45, 1.12, (flap + 1) / 2), rot: -.08 });
  g.restore();
}

// ───────── Petits rôles et accessoires ─────────
const FIG = [-160, -260, 160, 60];
const kobold = i => bake('kobold' + i % 3, FIG, g => { const c = ['#9d4b34', '#b3633a', '#854030'][i % 3]; cut(g, ribbon([[-10, -30], [-50, -14], [-78, -34]], 16, 4), c, { sh: 4 }); [-12, 12].forEach(x => cut(g, line(x, -30, x + 3, 0, 13), shade(c, -.25), { sh: 3 })); cut(g, [[-24, -78], [20, -78], [24, -22], [-24, -22]], c, { sh: 6 }); cut(g, rect(-24, -44, 48, 20), C.leather, { sh: 3 }); cut(g, [[-24, -78], [-26, -112], [6, -122], [52, -98], [54, -86], [12, -76]], c, { sh: 6 }); [[-20], [-6]].forEach(([x]) => cut(g, [[x, -112], [x - 12, -140], [x + 10, -116]], C.cream, { sh: 2 })); cut(g, oval(12, -102, 4, 4, 8), C.eye, { sh: 0 }); }, 1.4);
const spear = (key = 'lance', len = 190) => bake(key + len, [-60, -260, 60, 80], g => { cut(g, line(0, 50, 0, -len + 30, 8), C.braid, { sh: 5 }); cut(g, [[-12, -len + 36], [0, -len - 12], [12, -len + 36]], C.steelL, { sh: 4 }); }, 1.3);
const lizard = i => bake('lezard' + i % 3, [-200, -360, 220, 60], g => { const c = ['#4b7a52', '#5f8a4a', '#3f6b57'][i % 3]; cut(g, ribbon([[-20, -90], [-86, -30], [-150, -6], [-190, -30]], 46, 6), c, { sh: 8 }); [-26, 24].forEach(x => cut(g, line(x, -96, x + 4, 0, 32, 26), shade(c, -.18), { sh: 6 })); cut(g, [[-52, -226], [48, -226], [42, -76], [-46, -76]], c, { sh: 10 }); cut(g, [[-14, -220], [34, -220], [28, -84], [-8, -84]], '#b9b27c', { sh: 3 }); cut(g, rect(-48, -112, 92, 26), C.leather, { sh: 5 }); cut(g, [[-40, -222], [-44, -282], [0, -306], [96, -272], [100, -254], [20, -226]], c, { sh: 9 }); cut(g, [[14, -240], [100, -254], [70, -232], [20, -226]], shade(c, -.3), { sh: 2 }); [-40, -20, 0].forEach((x, k) => cut(g, [[x - 8, -286 - k * 7], [x + 14, -296 - k * 5], [x - 8, -324 - k * 4]], '#d9894a', { sh: 3 })); cut(g, oval(26, -276, 6, 5, 9), C.eye, { sh: 0 }); }, 1.2);
const robe = (key, color, o = {}) => bake('robe-' + key, FIG, g => { cut(g, [[-26, -196], [26, -196], [56, 0], [-56, 0]], color, { sh: 9 }); cut(g, [[4, -190], [26, -196], [56, 0], [18, 0]], shade(color, .16), { sh: 3 }); if (o.trim) cut(g, line(-55, -10, 55, -10, 10), o.trim, { sh: 2 }); if (o.hood === false) { cut(g, oval(0, -220, 23, 27), o.skin ?? C.skin, { sh: 5 }); if (o.eyes) eyes(g, -218, C.ink, 9, 0); if (o.hair) cut(g, tightHair.map(([x, y]) => [x * .9, y - 212]), o.hair, { sh: 4 }); if (o.crown) cut(g, [[-22, -236], [-24, -258], [-8, -246], [0, -264], [10, -246], [24, -258], [22, -236]], C.gold, { sh: 3 }); } else { cut(g, [[-34, -178], [-32, -226], [0, -256], [32, -226], [34, -178], [0, -166]], color, { sh: 7 }); cut(g, oval(6, -206, 17, 21), '#15131b', { sh: 0 }); } }, 1.3);
const soldier = i => bake('foule' + i % 4, FIG, g => { const c = ['#2c3040', '#3a3344', '#2a3a42', '#40343a'][i % 4]; cut(g, [[-24, -130], [24, -130], [30, 0], [-30, 0]], c, { sh: 6 }); cut(g, oval(0, -148, 19, 22), shade(c, .1), { sh: 4 }); if (i % 2) cut(g, line(34, 0, 38, -200, 6), shade(c, .2), { sh: 3 }); }, 1);
const flame = k => bake('flamme' + k, [-80, -200, 80, 30], g => { const r = rng(k + 40), j = () => (r() - .5) * 20; cut(g, curve([[-46, 10], [-52, -40 + j()], [-24, -84 + j()], [-26 + j(), -132], [6, -96], [16 + j(), -168 + j()], [34, -92 + j()], [52, -44], [44, 10], [-46, 10]], 4), '#c9502c', { sh: 6 }); cut(g, curve([[-28, 10], [-32, -30], [-8, -66 + j()], [4 + j(), -112], [24, -58], [30, 10], [-28, 10]], 4), '#ec9039', { sh: 3 }); cut(g, curve([[-14, 10], [-14, -20], [2 + j() * .4, -58], [16, -18], [14, 10], [-14, 10]], 4), '#f8d877', { sh: 2 }); });
const fire = (g, x, y, s, t, id = 0) => { glow(g, x, y - 40 * s, 230 * s, 'rgba(255,140,50,.55)', .75 + boil(t, id + 60, .12)); put(g, flame((Math.floor(t * 12) + id * 3) % 5), x, y, { s: s * (1 + boil(t, id, .05)), flip: (Math.floor(t * 6) + id) % 2 === 0 }); };
const puff = i => bake('volute' + i % 4, [-130, -130, 130, 130], g => { const r = rng(i % 4 + 90), n = 9, pts = Array.from({ length: n }, (_, k) => { const a = k / n * TAU, q = 74 + r() * 30; return [Math.cos(a) * q, Math.sin(a) * q * .84]; }); cut(g, curve([...pts, pts[0]], 5), ['#5c5262', '#6b5d6a', '#4d4657', '#786872'][i % 4], { sh: 12, torn: 4, fibre: '#9a8c92' }); });
const smoke = (g, x, y, t, o = {}) => { const n = o.n ?? 7, life = o.life ?? 7; for (let i = n - 1; i >= 0; i--) { const p = ((t / life + i / n) % 1 + 1) % 1; put(g, puff(i), x + (o.drift ?? 60) * p * p * 2 + Math.sin(p * 5 + i) * 16, y - p * (o.h ?? 420), { s: (o.s ?? 1) * (.28 + p * 1.05), rot: p * .8 + i, alpha: Math.min(1, p * 8, (1 - p) * 3) * (o.alpha ?? 1) }); } };
const flakes = (g, t, n, o = {}) => { for (let i = 0; i < n; i++) { const r = rng(i + 500), x0 = r() * (W + 200), sp = 60 + r() * 90, q = 4 + r() * 7, x = ((x0 + Math.sin(t * .8 + i) * 40 + t * (o.wind ?? 30)) % (W + 200)) - 100, y = ((r() * H + t * sp) % (H + 60)) - 30; g.save(); g.translate(x, y); g.rotate(t * (r() - .5) * 3 + i); g.fillStyle = o.color ?? 'rgba(240,246,246,.9)'; g.shadowColor = 'rgba(10,10,30,.35)'; g.shadowBlur = 4; g.shadowOffsetY = 4; g.fillRect(-q / 2, -q / 2, q, q * .8); g.restore(); } };
const house = (key, w, h, wall, roof, lit = true) => bake('maison-' + key, [-w, -h * 2, w, 60], g => { cut(g, rect(-w / 2, -h, w, h), wall, { sh: 10 }); [-w / 2, w / 2 - 10, -5].forEach(x => cut(g, rect(x, -h, 10, h), C.leather, { sh: 2 })); cut(g, line(-w / 2, -h * .52, w / 2, -h * .52, 9), C.leather, { sh: 2 }); cut(g, [[-w / 2 - 18, -h + 6], [0, -h - w * .52], [w / 2 + 18, -h + 6]], roof, { sh: 9 }); for (let i = 1; i < 4; i++) cut(g, line(-w * .5 * i / 4 - 4, -h - w * .52 * (1 - i / 4) + 3, w * .5 * i / 4 + 4, -h - w * .52 * (1 - i / 4) + 3, 4), shade(roof, -.25), { sh: 0, edge: 0 }); [[-w * .26, -h * .84], [w * .24, -h * .84], [w * .24, -h * .38]].forEach(([x, y]) => cut(g, rect(x - 11, y, 22, 30), lit ? '#f1bf5e' : C.ink, { sh: 2 })); cut(g, rect(-w * .26 - 14, -44, 28, 44), C.braid, { sh: 3 }); });
const tower = (key, w, h, color, roof) => bake('tour-' + key, [-w * 1.4, -h - w * 2, w * 1.4, 60], g => { cut(g, rect(-w / 2, -h, w, h + 40), color, { sh: 12 }); cut(g, rect(w * .16, -h, w * .34, h + 40), shade(color, -.16), { sh: 0, edge: 0 }); if (roof) cut(g, [[-w * .72, -h + 4], [0, -h - w * 1.25], [w * .72, -h + 4]], roof, { sh: 9 }); else { cut(g, rect(-w * .62, -h - 14, w * 1.24, 26), shade(color, .08), { sh: 5 }); for (let i = 0; i < 4; i++) cut(g, rect(-w * .62 + i * w * .353, -h - 38, w * .2, 28), shade(color, .08), { sh: 4 }); } for (let i = 0; i < Math.floor(h / 95); i++) cut(g, rect(-7, -h + 42 + i * 88, 14, 32), i % 2 ? '#f1bf5e' : C.ink, { sh: 0 }); });
const pine = (i, color) => bake(`sapin-${i % 3}-${color}`, [-150, -420, 150, 40], g => { const r = rng(i % 3 + 12), h = 320 + r() * 60; cut(g, rect(-11, -50, 22, 60), C.leather, { sh: 4 }); for (let k = 0; k < 4; k++) { const y = -30 - k * h * .2, w = 118 - k * 24; cut(g, [[-w, y], [-w * .4, y - 20], [0, y - h * .36], [w * .42, y - 18], [w, y + 3], [w * .5, y - 5], [0, y + 9], [-w * .5, y - 4]], shade(color, k * .05), { sh: 8 }); } });
const cloud = (key, color, o = {}) => bake('nuage-' + key, [-420, -190, 420, 170], g => { const r = rng(hashText(key)), top = [], n = 7; for (let i = 0; i <= n; i++) top.push([-360 + i * 720 / n, 40 - Math.sin(i / n * Math.PI) * (90 + r() * 60) - r() * 18]); cut(g, [...curve(top, 6), [350, 84], [-350, 88]], color, { sh: 18, torn: o.torn ?? 5, fibre: '#f7f2e4' }); });
