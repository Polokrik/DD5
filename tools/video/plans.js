// Les treize plans du prologue. Chaque plan : (g, t, d), t en secondes depuis le début du plan.
// Les coupes tombent sur les barres de la musique (80 à la noire, voir tools/musique/clan.py).
const CUTS = [0, 7.5, 13.5, 19.5, 27, 33, 40.5, 46.5, 52.5, 61.5, 67.5, 75, 82.5, 88.5];
const DURATION = 88.5, FPS = 24;
const TEXTS = [
  { a: 2.6, lines: ['Tout commença', 'par une fumée à l’horizon.'], gap: .8 },
  { a: .5, lines: ['Une ville en flammes.', 'Un dragon bleu dans la nuit.'], gap: 1.7 },
  { a: .7, lines: ['Certains choisirent l’épée.', 'Lui choisit d’épargner.'], gap: 1.9 },
  { a: .8, lines: ['À l’aube, un champion du Culte', 'fit plier Drek’Thar.'], gap: 2.1 },
  { a: .5, lines: ['Sous la montagne,', 'il ne plia pas une seconde fois.'], gap: 1, b: 4.1 },
  { a: .5, lines: ['Ils suivirent l’or volé,', 'de route en route, jusqu’aux marais.'], gap: 2 },
  { a: .5, lines: ['Là, tout un peuple', 'se leva contre ses maîtres.'], gap: 1.1 },
  { solo: [[.35, 2.35, 'Une trahison ouvrit la route du ciel.'], [2.5, 4.1, 'Des compagnons partirent.'], [4.3, 5.85, 'D’autres vinrent.']] },
  { solo: [[.5, 3, 'Dans une forteresse de nuages,'], [3.3, 6.1, 'un nain parla à une morte…'], [6.4, 8.8, 'et un géant changea de camp.']] },
  { a: .6, lines: ['Puis le cor des dragons résonna', 'sur la Côte des Épées.'], gap: 1.6 },
  { a: 2.45, lines: ['Dans la glace et dans la brume,', 'des dragons tombèrent.'], gap: 2.1 },
  { solo: [[.5, 4, 'Derrière le Culte,|une reine attend son retour.'], [4.3, 7.2, 'Même Thay s’en inquiète.']] },
  {}
];

// Caméra : chaque couche glisse selon sa profondeur (0 : au loin, 1 : au premier plan).
function at(g, cam, depth, fn) { g.save(); g.translate(W / 2, H / 2); const z = 1 + (cam.z - 1) * depth; g.scale(z, z); g.translate(-W / 2 - cam.x * depth, -H / 2 - cam.y * depth); fn(); g.restore(); }
const shake = (t, t0, amp, len = .5) => { const k = 1 - seg(t, t0, t0 + len); return t < t0 || k <= 0 ? [0, 0] : [boil(t, 71, amp * k), boil(t, 72, amp * k)]; };
const flash = (g, t, t0, len, color = '#fff4d6', a = .85) => { const k = t < t0 ? 0 : 1 - seg(t, t0, t0 + len); if (k > 0) { g.save(); g.globalAlpha = a * k; g.fillStyle = color; g.fillRect(0, 0, W, H); g.restore(); } };
const groundLine = (key, y, color, o = {}) => bake('sol-' + key, [-300, y - 80, W + 300, H + 240], g => { const r = rng(hashText(key)), pts = []; for (let x = -340; x <= W + 340; x += 130) pts.push([x, y + (r() - .5) * (o.amp ?? 22)]); cut(g, [...curve(pts, 4), [W + 340, H + 260], [-340, H + 260]], color, { sh: 16, torn: o.torn ?? 0, fibre: o.fibre }); o.more?.(g, r); });
const wagon = bakeLater('chariot', [-230, -270, 250, 60], g => { cut(g, [[-160, -96], [160, -96], [142, -30], [-142, -30]], '#7d5233', { sh: 8 }); [-80, 0, 80].forEach(x => cut(g, rect(x - 4, -92, 8, 60), '#5c3a24', { sh: 0 })); cut(g, curve([[-150, -94], [-150, -196], [-60, -236], [60, -236], [150, -196], [150, -94]], 5), '#d8c49c', { sh: 10 }); [-70, 10, 86].forEach(x => cut(g, line(x, -232, x - 4, -96, 5), '#b59f78', { sh: 0 })); });
const wheel = bakeLater('roue', [-60, -60, 60, 60], g => { cut(g, oval(0, 0, 44), '#5c3a24', { sh: 6 }); cut(g, oval(0, 0, 33), '#2b2023', { sh: 0 }); for (let i = 0; i < 4; i++) cut(g, line(Math.cos(i * .785) * 40, Math.sin(i * .785) * 40, -Math.cos(i * .785) * 40, -Math.sin(i * .785) * 40, 7), '#8a5e3a', { sh: 1 }); cut(g, oval(0, 0, 10), '#8a5e3a', { sh: 2 }); });
const ox = bakeLater('boeuf', [-150, -170, 170, 40], g => { [-60, -30, 40, 66].forEach(x => cut(g, line(x, -50, x + 2, 0, 18), '#4a3228', { sh: 3 })); cut(g, curve([[-86, -40], [-92, -100], [-30, -118], [60, -116], [88, -84], [80, -40], [-86, -40]], 5), '#6d4a38', { sh: 8 }); cut(g, [[64, -110], [110, -128], [146, -96], [134, -72], [90, -70]], '#5c3e30', { sh: 6 }); cut(g, [[104, -124], [122, -156], [118, -120]], C.cream, { sh: 2 }); });
function bakeLater(key, box, fn) { return () => bake(key, box, fn, 1.2); }
function drawWagon(g, x, y, s, t, o = {}) { const roll = (o.v ?? 1) * t * 2.4, b = Math.abs(Math.sin(t * 5 + x)) * 3; g.save(); g.translate(x, y); g.scale(s, s); o.before?.(g, b); put(g, wagon(), 0, -b); [-96, 96].forEach(q => put(g, wheel(), q, -34, { rot: roll })); put(g, ox(), 300, Math.sin(t * 6) * 2); put(g, bake('timon', [130, -100, 260, -30], q => cut(q, line(140, -60, 250, -70, 8), '#5c3a24', { sh: 3 })), 0, 0); g.restore(); }
const fortress = (key, color) => () => bake('fort-' + key, [-420, -420, 420, 80], g => { cut(g, rect(-340, -170, 680, 230), color, { sh: 14 }); for (let i = 0; i < 15; i++) cut(g, rect(-340 + i * 47, -198, 28, 34), color, { sh: 4 }); [[-300, 250], [300, 250], [-90, 320], [90, 320]].forEach(([x, h]) => { cut(g, rect(x - 46, -h, 92, h + 60), shade(color, .08), { sh: 14 }); for (let i = 0; i < 3; i++) cut(g, rect(x - 52 + i * 38, -h - 26, 26, 32), shade(color, .08), { sh: 4 }); cut(g, rect(x - 7, -h + 46, 14, 36), '#f1bf5e', { sh: 0 }); }); cut(g, [...oval(0, -60, 46, 52, 12, Math.PI, TAU), [46, 60], [-46, 60]], '#1c1922', { sh: 0 }); });
const silhouette = (g, fn, color = '#17131e', alpha = 1) => { const c = silhouette.c ??= canvas(W, H), q = c.getContext('2d'); q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W, H); q.restore(); fn(q); q.save(); q.globalCompositeOperation = 'source-in'; q.fillStyle = color; q.fillRect(0, 0, W, H); q.restore(); g.save(); g.globalAlpha *= alpha; g.drawImage(c, 0, 0); g.restore(); };
const caveWall = (key, tones, hole) => bake('grotte-' + key, [-300, -200, W + 300, H + 200], g => { cut(g, rect(-340, -240, W + 680, H + 480), tones[0], { sh: 0 }); hole.forEach((k, i) => { const r = rng(hashText(key) + i * 9), n = 15, ring = Array.from({ length: n }, (_, j) => { const a = j / n * TAU, q = .9 + r() * .2; return [W / 2 + Math.cos(a) * W * k * q * .56, H * .56 + Math.sin(a) * H * k * q * .6]; }); const c = tones[i + 1]; g.save(); cut(g, ring, c, { sh: 0, torn: 6, fibre: shade(c, .2), grad: .05 }); g.restore(); }); const r = rng(hashText(key) + 77); for (let i = 0; i < 16; i++) { const x = -100 + i * 140 + r() * 60, h = 90 + r() * 190; cut(g, [[x - 44, -220], [x + 44, -220], [x + 8, h]], tones[0], { sh: 14 }); } });
const torch = (g, x, y, t, id) => { put(g, bake('torche', [-30, -30, 30, 170], q => cut(q, line(0, 0, 0, 150, 14, 9), C.braid, { sh: 6 })), x, y); fire(g, x, y + 6, .62, t, id); };
const sparks = (g, x, y, t, t0, color = '#ffe6a0', n = 16) => { const k = seg(t, t0, t0 + .5); if (t < t0 || k >= 1) return; for (let i = 0; i < n; i++) { const r = rng(i + Math.floor(t0 * 97)), a = r() * TAU, v = 90 + r() * 260, q = (1 - k) * (6 + r() * 12); g.save(); g.translate(x + Math.cos(a) * v * out(k), y + Math.sin(a) * v * out(k) + k * k * 90); g.rotate(a); g.fillStyle = color; g.fillRect(-q, -q / 4, q * 2, q / 2); g.restore(); } glow(g, x, y, 340 * (1 - k * .5), 'rgba(255,226,150,.9)', 1 - k); };
const magic = (g, x, y, t, color, id) => { for (let i = 0; i < 6; i++) { const p = (t * .7 + i / 6 + id * .3) % 1, a = i * 2.1 + id + p * 2; g.save(); g.translate(x + Math.cos(a) * (14 + p * 46), y - p * 74 + Math.sin(a) * 12); g.rotate(a); g.fillStyle = color; g.globalAlpha = Math.sin(p * Math.PI); const q = 5 + 7 * (1 - p); trace(g, star(0, 0, q * 1.5, q * .5, 4)); g.fill(); g.restore(); } glow(g, x, y - 10, 90, color, .35); };
function darrin(g, x, y, o) { drawHero(g, 'darrin', x, y, o); const f = o.flip ? -1 : 1, s = o.s ?? 1; magic(g, x + f * 118 * s, y - 232 * s, o.t, '#f6cf5a', 1); magic(g, x - f * 118 * s, y - 136 * s, o.t, '#a9e4f2', 2); }

const PLANS = [
  // 1. Une colonne de fumée à l'horizon, un convoi s'arrête.
  (g, t, d) => {
    const cam = { x: 0, y: 10 - t * 2, z: 1 + t * .012 }, T = onTwos(t), stop = 1 - ease(seg(t, 3.4, 5)), dist = 150 * (Math.min(t, 3.4) + (t > 3.4 ? 1.6 * (1 - Math.pow(1 - seg(t, 3.4, 5), 2)) * .5 : 0));
    at(g, cam, .15, () => put(g, sky('aube', ['#2a2b49', '#43385c', '#6d4a63', '#a9605a', '#d98b58', '#efb873'], { to: 800 })));
    at(g, cam, .3, () => { put(g, hills('loin', 740, '#7a5667', 150, { peak: true })); glow(g, 1330, 720, 330, 'rgba(255,120,40,.75)', .7 + boil(t, 1, .06)); });
    at(g, cam, .35, () => { smoke(g, 1330, 716, t + 9, { n: 11, h: 660, drift: 120, s: 1.15, life: 11 }); [1290, 1330, 1364].forEach((x, i) => fire(g, x, 726, .16 + i % 2 * .08, T, i)); });
    at(g, cam, .5, () => put(g, hills('milieu', 800, '#4d3f58', 90)));
    at(g, cam, 1, () => { put(g, groundLine('butte', 905, '#231e2e', { amp: 30 }));
      silhouette(g, q => { q.save(); drawWagon(q, 60 + dist * .9, 905, .82, Math.min(T, 5), { v: stop }); q.restore(); [['bjolnir', 690], ['ellyjobell', 800], ['drekthar', 905], ['darrin', 1030], ['sislay', 1140]].forEach(([n, x], i) => drawHero(q, n, x - 430 + dist * .72, 912 + (i % 2) * 8, { s: .72, t: T, walk: stop > .02 ? T * 7 * (stop > .5 ? 1 : .6) + i : undefined })); }, '#1b1724'); });
    if (t < 2) { g.fillStyle = `rgba(0,0,0,${1 - ease(t / 2)})`; g.fillRect(0, 0, W, H); }
  },
  // 2. Verdure en flammes.
  (g, t, d) => {
    const hitAt = 2.45, [sx, sy] = shake(t, hitAt, 16), cam = { x: -40 + t * 16 + sx, y: sy, z: 1.03 }, T = onTwos(t);
    at(g, cam, .12, () => put(g, sky('feu', ['#161a33', '#232345', '#3b2c50', '#68384f', '#a34d42'], { to: 860 })));
    at(g, cam, .2, () => { glow(g, 900, 900, 1000, 'rgba(240,96,36,.6)', .75 + boil(t, 4, .06)); smoke(g, 420, 640, t + 3, { h: 560, s: 1.3, n: 8 }); smoke(g, 1240, 620, t + 6, { h: 540, s: 1.5, n: 8, drift: -50 }); });
    const p = t / d, dx = 2350 - p * 2700, dy = 418 + Math.sin(p * 5) * 34;
    at(g, cam, .45, () => { put(g, fortress('verdure', '#5b5566')(), 1500, 770, { s: .8 }); });
    if (t > hitAt - .04 && t < hitAt + .42) { const bolt = [[0, 0], [-34, 70], [22, 130], [-30, 214], [26, 288], [-10, 390]]; at(g, cam, .5, () => { glow(g, 900, 560, 620, 'rgba(120,190,255,.95)', 1); [['#5fa8ee', 40], ['#eef9ff', 18]].forEach(([c, w]) => { for (let i = 1; i < bolt.length; i++) cut(g, line(905 + bolt[i - 1][0], 400 + bolt[i - 1][1] * .62, 905 + bolt[i][0], 400 + bolt[i][1] * .62, w), c, { sh: 0, edge: 0, seed: i }); }); }); }
    at(g, cam, .5, () => drawDragon(g, 'bleu', dx, dy, { s: .76, t: T, flap: Math.sin(T * 5.2), rot: -.05 + Math.sin(p * 6) * .04 }));
    at(g, cam, .6, () => { [[180, 'a', 170, 170], [410, 'b', 150, 210], [650, 'c', 190, 160], [900, 'd', 170, 200], [1140, 'e', 160, 160]].forEach(([x, k, w, h], i) => { put(g, house(k, w, h, ['#8d7a68', '#a08a6c', '#7a6a60'][i % 3], ['#7f3d35', '#9a4a34', '#6d3634'][i % 3]), x, 850); if (i !== 1) fire(g, x + 20 - i * 6, 850 - h - 30, .9 + i % 2 * .25, T, i * 3); }); });
    if (t > hitAt) fire(g, 905 - cam.x * .6, 640, 1.35 * out(seg(t, hitAt, hitAt + .4)), T, 40);
    at(g, cam, .9, () => { put(g, groundLine('rue', 860, '#3a2a34', { amp: 26 })); [0, 1, 2, 3, 4, 5, 6].forEach(i => { const x = 120 + i * 190 + t * (120 + i % 3 * 24); silhouette(g, q => put(q, robe('fuite' + i % 2, i % 2 ? '#222' : '#333', { hood: i % 2 === 1 }), x, 985 + i % 3 * 22 - Math.abs(Math.sin(T * 9 + i)) * 12, { s: .78 + (i % 3) * .1, rot: .12 }), '#1a141f'); }); });
    at(g, cam, 1.2, () => { put(g, house('premier', 330, 420, '#241b27', '#1a141f', false), -10, 1130); });
    flash(g, t, hitAt, .28, '#cfe8ff', .42);
  },
  // 3. Bjolnir refuse de tuer : les lances s'abaissent une à une.
  (g, t, d) => {
    const cam = { x: -30 + t * 10, y: 0, z: 1 + t * .014 }, T = onTwos(t);
    at(g, cam, .15, () => put(g, sky('ruelle', ['#1b1f38', '#2b2947', '#4a3450', '#7d4a4c'], { to: 860 })));
    at(g, cam, .35, () => { glow(g, 1500, 820, 700, 'rgba(240,120,50,.5)', .8 + boil(t, 4, .05)); [[160, 'a3', 230, 330], [470, 'b3', 200, 270], [1330, 'c3', 210, 290], [1650, 'd3', 250, 350]].forEach(([x, k, w, h], i) => put(g, house(k, w, h, ['#5f5561', '#6c5c5c'][i % 2], ['#5a333a', '#6d3a38'][i % 2]), x, 850)); smoke(g, 1420, 520, t + 4, { h: 420, n: 6 }); fire(g, 1650, 480, 1, T, 7); });
    at(g, cam, .8, () => { put(g, groundLine('pave', 850, '#4b3b44', { amp: 16, more: (q, r) => { for (let i = 0; i < 60; i++) cut(q, oval(-200 + r() * 2300, 890 + r() * 220, 24 + r() * 26, 7 + r() * 6, 9), r() < .5 ? '#5a4852' : '#3f323c', { sh: 2 }); } })); });
    at(g, cam, 1, () => {
      const calm = ease(seg(t, 2.2, 3.2));
      [0, 1, 2, 3, 4, 5].forEach(i => { const drop = back(seg(t, 2.7 + i * .42, 3.2 + i * .42)), x = 1120 + i * 128 + (i % 2) * 20, y = 930 + (i % 3) * 38, fear = (1 - drop) * boil(t, i + 20, 4); g.save(); put(g, kobold(i), x + fear, y, { flip: true, s: 1.22, rot: drop * .06 }); put(g, spear('lance', 200), x - 44 + drop * 6, y - 56 + drop * 54, { rot: mix(-1.18 + boil(t, i, .03), -1.62, drop), s: 1 }); g.restore(); });
      drawHero(g, 'bjolnir', 700, 965, { s: 1.62, t: T, shield: 1 - calm * .8, arm: mix(-.25, 1.25, calm), lean: mix(.05, 0, calm) });
      glow(g, 760, 760, 420, 'rgba(255,226,160,.35)', calm);
    });
  },
  // 4. À l'aube, le premier duel. Drek'Thar s'effondre, ses compagnons le relèvent.
  (g, t, d) => {
    const T = onTwos(t), blow = 3.35, [sx, sy] = shake(t, blow, 20), cam = { x: sx, y: sy, z: 1.01 + ease(seg(t, 0, blow)) * .04 - ease(seg(t, 4.4, 6)) * .03 };
    at(g, cam, .12, () => { put(g, sky('duel', ['#3a3f66', '#6a5078', '#a9616c', '#e08a58', '#f3bd6f'], { to: 820 })); glow(g, 960, 760, 620, 'rgba(255,214,130,.8)', .8); put(g, bake('soleil', [-150, -150, 150, 150], q => cut(q, oval(0, 0, 112), '#f8dd96', { sh: 0 })), 960, 742); });
    at(g, cam, .35, () => { put(g, hills('duel', 780, '#6b4d63', 80)); put(g, fortress('duel', '#4e4356')(), 1560, 800, { s: .74 }); smoke(g, 330, 730, t + 5, { h: 430, n: 6, alpha: .8 }); });
    at(g, cam, .7, () => { put(g, groundLine('cercle', 845, '#8a5f4c', { amp: 10 })); for (let i = 0; i < 25; i++) put(g, soldier(i), 20 + i * 80, 872 + Math.sin(i / 24 * Math.PI) * -26, { s: .72 + i % 3 * .05, rot: boil(t, i, .008) }); });
    at(g, cam, 1, () => {
      put(g, bake('lice', [0, 860, W, H + 60], q => cut(q, oval(960, 1010, 900, 118, 40), '#c08f62', { sh: 10 })));
      const strike1 = Math.sin(clamp(seg(t, 1, 1.7)) * Math.PI), strike2 = Math.sin(clamp(seg(t, 2, 2.6)) * Math.PI), wind = ease(seg(t, 2.8, 3.2)), slam = out(seg(t, 3.22, blow)), rest = ease(seg(t, 4.2, 5));
      const fall = back(seg(t, blow, blow + .7)), lift = ease(seg(t, 5.4, 7));
      drawHero(g, 'langdedrosa', 1250 - strike1 * 20 - slam * 90 * (1 - rest * .3), 1000, { s: 1.46, flip: true, t: T, arm: -.2 * strike2 - wind * .8 + slam * 1.9 - rest * .9, lean: slam * .16 * (1 - rest) });
      drawHero(g, 'bjolnir', mix(-160, 420, out(seg(t, 4.5, 5.7))), 1000, { s: 1.12, t: T, walk: t > 4.4 && t < 5.7 ? T * 13 : undefined, shield: .5 });
      drawHero(g, 'sislay', mix(-330, 588, out(seg(t, 4.8, 6.1))), 982, { s: 1.08, t: T, walk: t > 4.7 && t < 6.1 ? T * 13 : undefined });
      drawHero(g, 'drekthar', 760 + strike1 * 60 - fall * 30, 1000 - fall * 26 + lift * 26, { s: 1.12, t: T, arm: -.35 + strike1 * 1.3 - strike2 * .5 + fall * 1.2 - lift * .3, lean: fall * .42 - lift * .3, kneel: fall * 1 - lift * .55 });
      sparks(g, 900, 690, t, 1.36); sparks(g, 880, 700, t, 2.3); sparks(g, 800, 790, t, blow, '#bfe0ff', 26);
    });
    flash(g, t, blow, .28, '#fff0d0', .7);
  },
  // 5. La revanche, sous la montagne. Le dernier coup n'est qu'une ombre.
  (g, t, d) => {
    const T = onTwos(t), end = 4.875;
    if (t < 4.05) {
      const cam = { x: Math.sin(t * .8) * 22, y: 0, z: 1.04 + t * .025 };
      at(g, cam, .3, () => { put(g, caveWall('duel', ['#15121d', '#241d2b', '#3a2b35', '#54393a'], [1.05, .82, .58])); glow(g, 300, 520, 640, 'rgba(255,140,50,.6)', .85 + boil(t, 5, .08)); glow(g, 1620, 520, 640, 'rgba(255,140,50,.6)', .85 + boil(t, 6, .08)); });
      at(g, cam, .6, () => { torch(g, 300, 500, T, 1); torch(g, 1620, 500, T, 2); });
      at(g, cam, 1, () => {
        const beat = k => Math.sin(clamp(seg(t, k, k + .55)) * Math.PI), a = beat(.55), b = beat(1.35), c = beat(2.15), e = beat(2.95);
        put(g, groundLine('grotte', 960, '#2a2029', { amp: 24 }));
        drawHero(g, 'langdedrosa', 1290 - b * 60 + (a + c + e) * 26, 1120, { s: 1.62, flip: true, t: T, arm: -.3 + b * 1 - (a + c) * .3 - e * .5, lean: b * .12 - e * .1 });
        drawHero(g, 'drekthar', 660 + (a + c) * 60 + e * 110, 1120, { s: 1.98, t: T, arm: -.4 + (a + c + e) * 1.15 - b * .5, lean: (a + c + e) * .1 });
        [[.83, 1000, 560], [1.62, 930, 600], [2.42, 1010, 540], [3.22, 1060, 620]].forEach(([q, x, y]) => sparks(g, x, y, t, q, '#ffd98a', 20));
      });
      wash(g, '#ffb978', .22);
    } else if (t < end) {
      // Le mur, l'ombre de l'épée levée.
      const k = seg(t, 4.05, end), [sx] = shake(t, 4.05, 3);
      g.save(); g.translate(sx, 0); put(g, bake('mur-ombre', [-100, -100, W + 100, H + 100], q => { cut(q, rect(-120, -120, W + 240, H + 240), '#a4502f', { sh: 0 }); const r = rng(5); for (let i = 0; i < 46; i++) cut(q, oval(r() * W, r() * H, 90 + r() * 150, 40 + r() * 70, 9), r() < .5 ? '#ad5933' : '#96472c', { sh: 3, torn: 3, fibre: '#bb6a40' }); }));
      glow(g, 960, 640, 1000, 'rgba(255,180,80,.55)', .8 + boil(t, 8, .1));
      g.filter = 'blur(3px)'; silhouette(g, q => { drawHero(q, 'drekthar', 800, 1330, { s: 3, t: T, arm: mix(-.75, -.95, ease(k * 1.4)) + out(seg(k, .8, 1)) * 1.5, lean: -.08 + out(seg(k, .8, 1)) * .3 }); }, '#2a0f12', .9); g.filter = 'none'; g.restore();
    } else { g.fillStyle = '#050308'; g.fillRect(0, 0, W, H); }
    flash(g, t, end, .12, '#fff2d8', .9);
  },
  // 6. L'or volé : la route, le tournoi d'Elturel, la caravane vers les marais.
  (g, t, d) => {
    const T = onTwos(t);
    if (t < 2.6 || t >= 4.7) {
      const dusk = t >= 4.7, v = t * 95, cam = { x: v, y: 0, z: 1 };
      put(g, sky(dusk ? 'soir' : 'jour', dusk ? ['#3c4a63', '#66687a', '#a78a7c', '#dba66c', '#c8b27a'] : ['#6f9db0', '#8fb6ba', '#b9ccb6', '#e6d9ac'], { to: 760 }));
      if (!dusk) put(g, bake('soleil2', [-120, -120, 120, 120], q => cut(q, oval(0, 0, 80), '#f7e3a4', { sh: 0 })), 1690, 420);
      for (let i = 0; i < 4; i++) put(g, cloud('route' + i % 2, dusk ? '#d9b08a' : '#f1ead6'), ((i * 640 + 200 - t * 14) % 2500) - 200, 170 + i % 2 * 130, { s: .55 + i % 3 * .14, alpha: .95 });
      const roll = (depth, period, fn) => { const o = v * depth % period; for (let x = -period; x < W + period; x += period) fn(x - o, Math.round((x + v * depth - o) / period)); };
      put(g, hills(dusk ? 'plaine-s' : 'plaine', 700, dusk ? '#76705f' : '#8ba377', 130), -v * .12 % 300, 0);
      roll(.4, 270, (x, i) => put(g, pine(Math.abs(i), dusk ? '#48523f' : '#5b7f54'), x, 800, { s: .62 }));
      put(g, groundLine(dusk ? 'route-s' : 'route', 800, dusk ? '#6d6446' : '#7c9a5a', { amp: 12 }));
      put(g, bake('chemin' + dusk, [-100, 830, W + 100, 1090], q => cut(q, [[-120, 872], [W + 120, 856], [W + 120, 1000], [-120, 1010]], dusk ? '#a98a5c' : '#d0b179', { sh: 5, torn: 4, fibre: '#e6d3a4' })));
      const peek = dusk ? Math.sin(clamp(seg(t, 5.5, 6.6)) * Math.PI) : 0;
      [0, 1, 2, 3].forEach(i => drawWagon(g, 330 + i * 560 - (dusk ? 120 : 40) + t * 6, 950, .82, T, { before: i === 1 && peek > 0 ? (q, b) => { [-1, 1].forEach(k => put(q, bake('dragonnet', [-60, -90, 90, 60], z => { cut(z, ribbon([[-6, 50], [-8, 6], [10, -20]], 24, 20), '#2a2833', { sh: 5 }); cut(z, [[-14, -40], [30, -44], [62, -24], [58, -12], [16, -6], [-12, -10]], '#35323f', { sh: 5 }); cut(z, [[-8, -38], [-26, -66], [6, -42]], C.cream, { sh: 2 }); cut(z, oval(20, -30, 4, 4, 8), C.eye, { sh: 0 }); }), k * 46 - 10, -186 - peek * 74 + (k > 0 ? 8 : 0), { flip: k < 0 })); } : undefined }));
      if (!dusk) [['bjolnir', 560], ['ellyjobell', 700], ['drekthar', 860], ['sislay', 1010]].forEach(([n, x], i) => drawHero(g, n, x + t * 10, 1046, { s: .82, t: T, walk: T * 8 + i * 1.4 }));
      else { silhouette(g, q => { for (let i = 0; i < 26; i++) { const r = rng(i + 3), x = (i * 92 - v * 1.3 % 92); put(q, bake('roseau' + i % 3, [-20, -240, 60, 20], z => { cut(z, line(0, 0, 10 + r() * 16, -150 - r() * 70, 8, 3), '#333', { sh: 0 }); cut(z, oval(12, -170, 7, 24, 10), '#333', { sh: 0 }); }), x, 1100, { rot: Math.sin(T * 1.6 + i) * .05, s: 1.1 }); } }, '#1f2622'); wash(g, '#e8b98a', .25); }
    } else {
      const u = t - 2.6, cam = { x: -30 + u * 26, y: 0, z: 1.02 + u * .02 };
      at(g, cam, .1, () => { put(g, sky('elturel', ['#7fa9b8', '#a3c2bd', '#d3d2b0', '#f0dfae'], { to: 700 })); glow(g, 1600, 230, 460, 'rgba(255,240,180,.9)', .9); put(g, bake('second-soleil', [-170, -170, 170, 170], q => { cut(q, star(0, 0, 160, 104, 16), '#f2cf73', { sh: 4 }); cut(q, oval(0, 0, 84), '#fbeeb9', { sh: 3 }); }), 1600, 230, { rot: t * .15, s: .8 }); });
      at(g, cam, .3, () => { for (let i = 0; i < 9; i++) put(g, tower('elt' + i % 3, 96 + i % 3 * 22, 190 + (i * 53 % 130), ['#cdb98f', '#b8a582', '#d8c7a0'][i % 3], ['#a5523a', '#6d8594'][i % 2]), 130 + i * 210, 640); });
      at(g, cam, .6, () => { put(g, bake('gradins', [-200, 520, W + 200, 930], q => { cut(q, rect(-220, 560, W + 440, 380), '#6d4a38', { sh: 12 }); for (let r = 0; r < 4; r++) { cut(q, rect(-220, 580 + r * 62, W + 440, 70), ['#7d5742', '#8d654a'][r % 2], { sh: 5 }); const rr = rng(r + 9); for (let i = 0; i < 52; i++) { const x = -190 + i * 44 + r * 14; cut(q, rect(x - 13, 582 + r * 62, 26, 34), ['#a5523a', '#4c6f8f', '#d2a24c', '#5e7d52', '#cdb98f'][Math.floor(rr() * 5)], { sh: 2 }); cut(q, oval(x, 572 + r * 62, 10, 12, 10), ['#c9956c', '#8d5f42', '#e0b48b'][i % 3], { sh: 2 }); } } }), 0, Math.abs(Math.sin(T * 9)) * -4); [120, 520, 1400, 1800].forEach((x, i) => { put(g, bake('mat', [-10, -420, 14, 20], q => cut(q, rect(0, -410, 9, 420), '#5c3a24', { sh: 4 })), x, 830); put(g, bake('fanion' + i % 2, [-10, -50, 190, 60], q => cut(q, [[0, -40], [176, 0], [0, 44]], ['#b0453a', '#3f6791'][i % 2], { sh: 8 })), x + 9, 460, { rot: Math.sin(T * 4 + i) * .08, sx: .9 + Math.sin(T * 5 + i) * .08 }); }); });
      at(g, cam, 1, () => { put(g, groundLine('sable', 850, '#d9b87e', { amp: 8 })); const push = Math.sin(u * 5.5) * 12 - ease(seg(u, 1, 2.1)) * -46; drawHero(g, 'bjolnir', 770 + push, 1010, { s: 1.3, t: T, shield: -.6, lean: .1, arm: .1 + Math.sin(u * 5.5) * .12 }); drawHero(g, 'drekthar', 1160 + push, 1012, { s: 1.24, t: T, flip: true, lean: .12, arm: .5 - Math.sin(u * 5.5) * .12 }); [0, 1, 2, 3].forEach(i => { const k = (u * 1.4 + i / 4) % 1; put(g, bake('poussiere', [-60, -40, 60, 40], q => cut(q, oval(0, 0, 40, 22, 12), '#e6cb98', { sh: 5 })), 960 + push + (i - 1.5) * 90, 1016 - k * 40, { s: .4 + k, alpha: (1 - k) * .8 }); }); });
    }
  },
  // 7. Naerytar : un couvercle s'entrouvre, les hommes-lézards se dressent.
  (g, t, d) => {
    const cam = { x: -20 + t * 8, y: 0, z: 1 + t * .016 }, T = onTwos(t);
    at(g, cam, .1, () => { put(g, sky('marais', ['#0f1f2b', '#173039', '#234a4a', '#3c6656', '#6d8a63'], { to: 800 })); glow(g, 1450, 210, 360, 'rgba(220,235,190,.55)', .9); put(g, bake('lune', [-100, -100, 100, 100], q => cut(q, oval(0, 0, 74), '#e8ecc9', { sh: 0 })), 1450, 210); });
    at(g, cam, .3, () => { put(g, fortress('naerytar', '#22383d')(), 940, 760, { s: 1.02 }); put(g, hills('marais', 790, '#1c3234', 46)); });
    at(g, cam, .5, () => { put(g, bake('eau', [-200, 760, W + 200, 1100], q => { cut(q, rect(-220, 790, W + 440, 330), '#24504f', { sh: 8 }); const r = rng(4); for (let i = 0; i < 40; i++) cut(q, line(r() * W, 810 + r() * 150, r() * 10 + r() * W, 0, 0), '#000', { sh: 0 }); for (let i = 0; i < 46; i++) { const x = r() * (W + 200) - 100, y = 806 + r() * 190; cut(q, rect(x, y, 60 + r() * 130, 5), r() < .4 ? '#7fa58a' : '#1c4142', { sh: 0, edge: 0 }); } })); });
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => { const order = [3, 5, 1, 6, 0, 4, 2, 7][i], up = back(seg(t, .5 + order * .42, 1.2 + order * .42)), row = i % 2, x = 170 + i * 205 + row * 30, y = 1010 + row * 60, raise = ease(seg(t, 3.5, 4.3)), beat = raise * Math.abs(Math.sin(T * 5.2)) * 16;
      at(g, cam, .75 + row * .15, () => { if (up <= 0) return; g.save(); g.beginPath(); g.rect(-400, -400, W + 800, y + 370); g.clip(); put(g, spear('trident', 260), x + 74, y - 130 + (1 - up) * 340 - raise * 90 - beat, { rot: .1 - raise * .06, s: 1.1 }); put(g, lizard(i), x, y + (1 - up) * 340 - beat * .3, { s: 1.02 + row * .12, flip: i > 4, rot: boil(t, i, .01) }); g.restore(); }); });
    at(g, cam, 1, () => { put(g, groundLine('vase', 1010, '#12211f', { amp: 30 }));
      const open = ease(seg(t, .3, 1.6)) * .42 + boil(t, 3, .01), x = 1500, y = 1050;
      if (open > 0) glow(g, x, y - 200, 330, 'rgba(255,206,110,.75)', open * 2);
      put(g, bake('caisse-fond', [-230, -230, 230, 20], q => cut(q, rect(-190, -196, 380, 40), '#120d10', { sh: 0 })), x, y);
      put(g, bake('regards', [-120, -30, 120, 30], q => { [[-60], [36]].forEach(([k]) => [0, 24].forEach(e => cut(q, oval(k + e, 0, 6, 5, 9), C.eye, { sh: 0 }))); }), x, y - 182, { alpha: seg(t, 1.2, 1.6), sy: Math.floor(T * 2.2) % 7 === 0 ? .1 : 1 });
      put(g, bake('caisse', [-240, -200, 240, 30], q => { cut(q, rect(-200, -168, 400, 178), '#86603d', { sh: 14 }); [-168, -112, -56].forEach(k => cut(q, rect(-200, k, 400, 50), k === -112 ? '#7a5536' : '#8f6843', { sh: 3 })); [-200, 164].forEach(k => cut(q, rect(k, -172, 36, 184), '#6a4730', { sh: 6 })); cut(q, line(-160, -10, 160, -160, 26), '#6a4730', { sh: 5 }); }), x, y);
      put(g, bake('couvercle', [-420, -40, 30, 20], q => { cut(q, rect(-412, -26, 424, 32), '#9a724a', { sh: 12 }); cut(q, rect(-300, -32, 30, 42), '#6a4730', { sh: 4 }); cut(q, rect(-110, -32, 30, 42), '#6a4730', { sh: 4 }); }), x + 206, y - 170, { rot: open }); });
    wash(g, '#9fd0b0', .16);
  },
  // 8. La neige. Talis et la bannière, puis les départs, puis l'arrivée de Kairon.
  (g, t, d) => {
    const T = onTwos(t), set = (cam, near) => { at(g, cam, .1, () => put(g, sky('neige', ['#2c3b56', '#46597a', '#7288a0', '#a9b9c1'], { to: 820 }))); at(g, cam, .3, () => { put(g, hills('neige', 760, '#8ea2b2', 190, { peak: true })); for (let i = 0; i < 12; i++) put(g, pine(i, '#3b5560'), 40 + i * 175, 840, { s: .8 + i % 3 * .16 }); }); };
    const lodge = () => bake('pavillon', [-560, -560, 560, 60], q => { cut(q, rect(-400, -270, 800, 300), '#7b5437', { sh: 16 }); for (let i = 0; i < 5; i++) cut(q, rect(-400, -262 + i * 56, 800, 46), i % 2 ? '#845b3c' : '#724c32', { sh: 3 }); [-290, 250].forEach(x => { cut(q, rect(x - 58, -200, 116, 104), '#4a3122', { sh: 5 }); cut(q, rect(x - 48, -190, 96, 84), '#f5c866', { sh: 0 }); cut(q, rect(x - 4, -190, 8, 84), '#4a3122', { sh: 0 }); }); cut(q, rect(-72, -220, 144, 250), '#4a3122', { sh: 6 }); cut(q, rect(-58, -206, 116, 236), '#f7cf77', { sh: 0 }); cut(q, [[-480, -250], [0, -520], [480, -250]], '#5a3a2c', { sh: 16 }); cut(q, [[-494, -262], [0, -545], [494, -262], [430, -262], [0, -476], [-430, -262]], '#eef2f0', { sh: 9, torn: 4, fibre: '#fff' }); });
    if (t < 2.4) {
      const cam = { x: 0, y: 0, z: 1.06 + t * .03 }; set(cam); at(g, cam, .55, () => { put(g, lodge(), 1330, 860, { s: .86 }); glow(g, 1330, 700, 520, 'rgba(255,200,110,.5)', .8); });
      at(g, cam, 1, () => { put(g, groundLine('neige', 850, '#dfe7e8', { amp: 26, torn: 4, fibre: '#fff' })); const give = ease(seg(t, .5, 1.5));
        drawHero(g, 'bjolnir', 520, 990, { s: 1.25, t: T, arm: 1.15 }); drawHero(g, 'ellyjobell', 760, 1012, { s: 1.45, t: T, arm: -.1 }); darrin(g, 300, 985, { s: 1.12, t: T });
        put(g, bake('banniere', [-40, -330, 260, 150], q => { cut(q, line(0, 130, 0, -310, 13), '#5c3a24', { sh: 6 }); cut(q, oval(0, -316, 12), C.gold, { sh: 3 }); ['#24222c', '#2f5a9e', '#3f7a4c', '#ad3b34', '#ece6d8'].forEach((c, i) => cut(q, [[6, -290 + i * 42], [226, -282 + i * 42], [226 - (i % 2) * 14, -240 + i * 42], [6, -248 + i * 42]], c, { sh: 4 })); }), mix(1080, 912, give), 930, { rot: mix(.05, -.09, give) + Math.sin(T * 3) * .015, s: 1.15 });
        put(g, robe('talis', '#4e2f66', { trim: '#8d6bb0' }), mix(1190, 1075, give), 1000, { s: 1.55, flip: true, rot: -.03 }); });
      flakes(g, t + 2, 90);
    } else if (t < 4.2) {
      const u = t - 2.4, cam = { x: -10 - u * 14, y: 0, z: 1.05 }; set(cam);
      at(g, cam, 1, () => { put(g, groundLine('neige2', 850, '#dfe7e8', { amp: 26, torn: 4, fibre: '#fff' })); for (let i = 0; i < 12; i++) put(g, bake('pas', [-20, -10, 20, 10], q => cut(q, oval(0, 0, 13, 5, 9), '#a9bac2', { sh: 0 })), 980 + i * 78 - u * 30, 965 + i % 2 * 16 + i * 5); drawHero(g, 'drekthar', 800 - u * 70, 960, { s: 1.12, flip: true, t: T, walk: T * 6, arm: .75, lean: .04 }); drawHero(g, 'sislay', 1000 - u * 70, 980, { s: 1.12, flip: true, t: T, walk: T * 6 + 1.2, arm: .5 }); });
      flakes(g, t + 2, 150, { wind: 90 }); g.save(); g.globalAlpha = .2 + u * .14; g.fillStyle = '#b9c8d2'; g.fillRect(0, 0, W, H); g.restore();
    } else {
      const u = t - 4.2, cam = { x: 0, y: 40, z: 1.12 + u * .05 }; set(cam); at(g, cam, .9, () => { put(g, lodge(), 960, 1010, { s: 1.62 }); glow(g, 960, 860, 640, 'rgba(255,206,120,.75)', .85); });
      at(g, cam, 1, () => { const lit = ease(seg(u, .35, 1.1)); drawHero(g, 'kairon', 960, 1030, { s: 1.22, t: T }); if (lit < 1) silhouette(g, q => drawHero(q, 'kairon', 960, 1030, { s: 1.22, t: T }), '#1c1420', 1 - lit); });
      flakes(g, t + 2, 70);
    }
  },
  // 9. Cumulus : le château dans les nuages, les runes d'Eskarotha, le géant.
  (g, t, d) => {
    const T = onTwos(t);
    const rune = i => bake('rune' + i % 7, [-30, -44, 30, 44], q => { const r = rng(i % 7 + 30), s = [[0, -36, 0, 36]]; [[0, -36, 20, -14], [20, -14, 0, 6], [0, 0, 20, 34], [0, -20, 20, -36], [-18, -20, 0, -4], [0, 14, -18, 34], [0, -6, 20, 8]].forEach((l, k) => { if ((i * 3 + k * 5 + Math.floor(r() * 3)) % 3 === 0) s.push(l); }); s.push([0, -36, 20, -12]); s.forEach(l => cut(q, line(...l, 8), '#d5f6f4', { sh: 0, edge: 0 })); });
    if (t < 3.05) {
      const cam = { x: -30 + t * 20, y: 12 - t * 6, z: 1 + t * .02 };
      at(g, cam, .08, () => { put(g, sky('haut', ['#1f3b63', '#3a6390', '#6f9cbc', '#a9ccd6', '#dfe9df'], { to: 900 })); });
      at(g, cam, .25, () => [0, 1, 2, 3].forEach(i => put(g, cloud('fond' + i, '#c3d8de'), 160 + i * 560 - t * 10, 560 + i % 2 * 90, { s: 1 })));
      at(g, cam, .5, () => { put(g, bake('chateau', [-560, -620, 560, 330], q => { cut(q, [[-420, 0], [420, 0], [330, 110], [190, 170], [60, 290], [-40, 210], [-210, 160], [-340, 90]], '#7fa9c4', { sh: 18 }); cut(q, [[-420, 0], [420, 0], [360, 60], [-360, 60]], '#eaf3f4', { sh: 4 }); cut(q, rect(-300, -190, 600, 200), '#b7d3de', { sh: 14 }); [[-300, 330], [300, 330], [-150, 420], [160, 400]].forEach(([x, h]) => { cut(q, rect(x - 52, -h, 104, h + 10), '#cde2e8', { sh: 12 }); cut(q, rect(x + 14, -h, 38, h + 10), '#9dc0d0', { sh: 0 }); cut(q, [[x - 68, -h + 4], [x, -h - 130], [x + 68, -h + 4]], '#5f8fb4', { sh: 9 }); cut(q, rect(x - 8, -h + 50, 16, 42), '#2c4f74', { sh: 0 }); }); cut(q, rect(-70, -520, 140, 530), '#dcecef', { sh: 14 }); cut(q, rect(20, -520, 50, 530), '#abcad7', { sh: 0 }); cut(q, [[-92, -514], [0, -616], [92, -514]], '#4c7ea8', { sh: 10 }); cut(q, [...oval(0, -70, 42, 50, 12, Math.PI, TAU), [42, 6], [-42, 6]], '#1f3b57', { sh: 0 }); }), 1010, 760 + Math.sin(t * 1.1) * 8, { s: .92 }); });
      at(g, cam, .8, () => [0, 1, 2, 3, 4].forEach(i => put(g, cloud('pres' + i % 3, '#f2f4ec'), i * 470 - 60 - t * 26, 930 + i % 2 * 60, { s: 1.15 })));
      at(g, cam, 1.1, () => { const k = back(seg(t, 1.1, 2.1)); put(g, bake('pilier', [-260, -1100, 260, 260], q => { cut(q, rect(-200, -1080, 300, 1300), '#1b2c44', { sh: 24 }); cut(q, rect(40, -1080, 60, 1300), '#2a4260', { sh: 0 }); }), 190, 960); if (k > 0) { drawHero(g, 'malar', mix(190, 430, k), 1060, { s: 1.35, t: T, arm: mix(.7, 0, k) }); put(g, BAKED.get('pilier'), 190, 960, { alpha: 1 - k }); } });
    } else if (t < 6.1) {
      const u = t - 3.05, cam = { x: 0, y: 0, z: 1.02 + u * .025 };
      at(g, cam, .25, () => { put(g, bake('salle', [-200, -200, W + 200, H + 200], q => { cut(q, rect(-240, -240, W + 480, H + 480), '#16263f', { sh: 0 }); for (let y = -160; y < 900; y += 130) for (let x = -200; x < W + 200; x += 250) cut(q, rect(x + (y / 130 % 2 ? 120 : 0), y, 236, 118), (x + y) % 3 ? '#1d3352' : '#1a2e4a', { sh: 5 }); })); const pulse = .75 + Math.sin(t * 3) * .15; glow(g, 1120, 520, 780, 'rgba(120,226,232,.65)', pulse * ease(u));
        for (let i = 0; i < 23; i++) { const a = Math.PI * (1 + i / 22), on = ease(seg(u, .1 + i * .045, .45 + i * .045)), x = 1120 + Math.cos(a) * 470, y = 800 + Math.sin(a) * 470; if (on > 0) { glow(g, x, y, 80, 'rgba(130,236,240,.8)', on * pulse); put(g, rune(i), x, y, { alpha: on * (.8 + boil(t, i, .15)), s: 1.05, rot: (i - 11) * .06 }); } }
        for (let i = 0; i < 27; i++) { const on = ease(seg(u, .8 + (i % 9) * .09, 1.2 + (i % 9) * .09)), x = 1120 + (i % 9 - 4) * 74, y = 510 + Math.floor(i / 9) * 104; if (on > 0) put(g, rune(i * 3 + 1), x, y, { alpha: on * (.62 + boil(t, i + 40, .2)), s: .8 }); } });
      at(g, cam, 1, () => { put(g, groundLine('dalles', 900, '#22405e', { amp: 6 })); glow(g, 1000, 960, 620, 'rgba(120,226,232,.4)', .8); drawHero(g, 'bjolnir', 700, 1030, { s: 1.75, t: T, arm: 1.15, shield: -.4, head: -.09 }); drawHero(g, 'malar', 330, 1040, { s: 1.24, t: T, arm: .75 }); });
      wash(g, '#8fd6e6', .2);
    } else {
      const u = t - 6.1, turn = ease(seg(u, .5, 1.7)), cam = { x: 0, y: 0, z: 1.04 + u * .02 };
      at(g, cam, .2, () => { put(g, sky('or', ['#2b4a73', '#55799c', '#9fb7bd', '#e4d3a3', '#f3d68e'], { to: 1000 })); [0, 1, 2, 3].forEach(i => put(g, cloud('gd' + i, '#dfe6e0'), 120 + i * 580 - t * 8, 700 + i % 2 * 100, { s: 1.1 })); });
      at(g, cam, .5, () => { const face = bake('geant', [-620, -640, 620, 620], q => { cut(q, [[-560, 620], [-470, 250], [-230, 170], [230, 170], [470, 250], [560, 620]], '#5f7f9e', { sh: 22 }); cut(q, [[-120, 160], [120, 160], [60, 600], [-60, 600]], '#e6dfc8', { sh: 10 }); cut(q, [[-560, 620], [-470, 250], [-330, 210], [-300, 620]], '#48657f', { sh: 12 }); cut(q, curve([[-210, -190], [-196, -330], [0, -400], [196, -330], [210, -190], [200, 40], [110, 190], [-110, 190], [-200, 40], [-210, -190]], 5), '#b9c7cc', { sh: 20 }); cut(q, [[-34, -110], [30, -110], [58, 34], [0, 56], [-46, 30]], '#cdd8da', { sh: 8 }); [-1, 1].forEach(k => { cut(q, [[k * 40, -148], [k * 158, -168], [k * 166, -128], [k * 48, -116]], '#f3f1e6', { sh: 6 }); cut(q, oval(k * 214, -80, 30, 56), '#a9b9bf', { sh: 9 }); }); cut(q, curve([[-232, -120], [-250, -360], [-90, -470], [110, -470], [256, -350], [232, -120], [196, -260], [60, -340], [-90, -336], [-200, -250], [-232, -120]], 5), '#f3f1e6', { sh: 12 }); [[-150, 250, 40], [150, 250, 40], [-82, 330, 46], [82, 330, 46], [0, 400, 54]].forEach(([x, y, w], i) => cut(q, curve([[x * 1.25 - w, 60], [x - w * .9, y * .7], [x * .8, y], [x + w * .9, y * .7], [x * 1.25 + w, 60]], 5), i % 2 ? '#e6e3d4' : '#f3f1e6', { sh: 9 })); cut(q, curve([[-212, -30], [-190, 110], [-90, 150], [0, 168], [90, 150], [190, 110], [212, -30], [130, 76], [0, 60], [-130, 76], [-212, -30]], 5), '#f7f5ea', { sh: 10 }); cut(q, [[-58, 96], [58, 96], [38, 116], [-38, 116]], '#7d5f62', { sh: 0 }); cut(q, curve([[-120, 98], [-60, 58], [0, 78], [60, 58], [120, 98], [50, 92], [0, 100], [-50, 92], [-120, 98]], 5), '#ffffff', { sh: 7 }); });
        g.save(); g.translate(1150 - turn * 50, 660 + turn * 34); g.rotate(-turn * .07); g.scale(.84, .84); put(g, face); [-100, 100].forEach(x => { put(g, bake('oeil', [-50, -30, 50, 30], q => { cut(q, oval(0, 0, 40, 20), '#f7f4e6', { sh: 0 }); }), x, -84, { sy: Math.abs(u - .3) < .07 ? .1 : 1 }); put(g, bake('iris', [-20, -20, 20, 20], q => { cut(q, oval(0, 0, 15), '#2f5a86', { sh: 0 }); cut(q, oval(0, 0, 7), '#141a26', { sh: 0 }); }), x - turn * 19 + 4, -84 + turn * 7); }); g.restore(); });
      at(g, cam, 1, () => { glow(g, 420, 980, 520, 'rgba(130,236,240,.7)', .9); for (let i = 0; i < 9; i++) put(g, rune(i * 2), 180 + i * 66, 880 - Math.sin(i / 8 * Math.PI) * 90 + Math.sin(t * 2 + i) * 6, { alpha: .85, s: .72 }); put(g, groundLine('balcon', 960, '#2a4766', { amp: 6 })); drawHero(g, 'bjolnir', 450, 1060, { s: 1.05, t: T, arm: 1.1, head: -.14 }); });
      glow(g, 960, 300, 1500, 'rgba(255,214,130,.4)', turn); 
    }
  },
  // 10. Le cor des dragons.
  (g, t, d) => {
    const T = onTwos(t);
    if (t < 3) {
      const [sx, sy] = shake(t, .02, 10, 1.6), cam = { x: sx + t * 8, y: sy, z: 1.02 + t * .02 };
      at(g, cam, .1, () => put(g, sky('eaux', ['#2c2f55', '#4d4470', '#86587a', '#cc7f6a', '#efb574'], { to: 720 })));
      for (let i = 0; i < 4; i++) { const k = seg(t, i * .42, i * .42 + 2.6); if (k > 0 && k < 1) { g.save(); g.globalAlpha = (1 - k) * .85; g.lineWidth = 26 * (1 - k) + 5; g.strokeStyle = '#f0dcae'; g.shadowColor = 'rgba(20,10,30,.5)'; g.shadowBlur = 14; g.shadowOffsetY = 8; g.beginPath(); g.ellipse(1240, 420, 140 + k * 1500, 60 + k * 640, 0, 0, TAU); g.stroke(); g.restore(); } }
      at(g, cam, .35, () => { put(g, bake('mont', [700, 100, 2300, 1000], q => { cut(q, [[820, 900], [1000, 560], [1130, 470], [1240, 270], [1330, 360], [1460, 300], [1620, 460], [1800, 420], [2240, 640], [2240, 900]], '#5a4a68', { sh: 16, torn: 5, fibre: '#8d7a92' }); })); for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const x = 1010 + i * 118 + (r % 2) * 50 - r * 34; put(g, i % 4 === r % 3 ? tower('wd' + r, 52, 170 + r * 14, '#9c88a0', '#5b6f94') : house('wd' + (i + r) % 4, 92, 74 + (i * 31 + r * 17) % 44, ['#a78f92', '#bda596', '#8f7c8a'][(i + r) % 3], ['#7f3d45', '#94503f', '#5f3a4e'][(i * 2 + r) % 3]), x, 620 + r * 84); } });
      at(g, cam, .5, () => { put(g, bake('mer', [-200, 700, W + 200, 1200], q => { cut(q, [[-220, 780], [900, 772], [1180, 900], [2200, 930], [2200, 1220], [-220, 1220]], '#3a4f78', { sh: 10 }); const r = rng(8); for (let i = 0; i < 44; i++) cut(q, rect(-180 + r() * 1200, 800 + r() * 280, 70 + r() * 150, 6), r() < .4 ? '#e2a27a' : '#2c3d62', { sh: 0, edge: 0 }); })); [[250, .8], [560, .6], [760, .45]].forEach(([x, s], i) => put(g, bake('voilier', [-120, -230, 120, 50], q => { cut(q, [[-86, 0], [90, 0], [62, 36], [-58, 36]], '#4a3228', { sh: 7 }); cut(q, line(0, 0, 0, -200, 7), '#4a3228', { sh: 3 }); cut(q, [[8, -196], [84, -40], [8, -34]], '#f0e2c2', { sh: 7 }); cut(q, [[-8, -170], [-62, -44], [-8, -38]], '#dcc9a2', { sh: 7 }); }), x, 860 + i * -18 + Math.sin(t * 2 + i) * 5, { s, rot: Math.sin(t * 1.7 + i) * .05 })); });
      for (let i = 0; i < 26; i++) { const r = rng(i + 70), k = t * (190 + r() * 170), a = -.5 - r() * 2.2, x = 1240 + Math.cos(a) * k + (r() - .5) * 420, y = 520 + Math.sin(a) * k * .8 + (r() - .5) * 90, f = Math.sin(T * 16 + i); g.save(); g.translate(x, y); g.scale(.6 + r() * .6, .6 + r() * .6); g.fillStyle = '#1f1a2b'; trace(g, [[-26, -12 * f], [0, 3], [26, -12 * f], [5, 10], [-5, 10]]); g.fill(); g.restore(); }
    } else {
      const u = t - 3, [sx, sy] = shake(t, 3.02, 14, 1.4), cam = { x: sx, y: sy, z: 1.03 + u * .02 };
      at(g, cam, .25, () => { put(g, bake('conseil', [-200, -200, W + 200, H + 200], q => { cut(q, rect(-240, -240, W + 480, H + 480), '#2b2233', { sh: 0 }); for (let i = 0; i < 9; i++) cut(q, rect(-160 + i * 250, -240, 120, 1100), i % 2 ? '#352a3e' : '#3b2f45', { sh: 9 }); [330, 960, 1590].forEach(x => { cut(q, [...oval(x, 330, 118, 150, 14, Math.PI, TAU), [x + 118, 640], [x - 118, 640]], '#6c5a72', { sh: 10 }); cut(q, [...oval(x, 336, 98, 128, 14, Math.PI, TAU), [x + 98, 624], [x - 98, 624]], '#e59a62', { sh: 0 }); cut(q, rect(x - 5, 210, 10, 414), '#6c5a72', { sh: 0 }); cut(q, rect(x - 98, 430, 196, 9), '#6c5a72', { sh: 0 }); }); })); glow(g, 960, 460, 900, 'rgba(255,170,100,.4)', .8); });
      const lords = [['l1', '#3f5f86', 0], ['l2', '#7a3a3c', 1], ['l3', '#b8a36c', 0], ['l4', '#4b6b4d', 1], ['l5', '#5c5a68', 0], ['l6', '#6d4a78', 1]];
      at(g, cam, .7, () => lords.forEach(([k, c, h], i) => { const x = 370 + i * 236, stand = back(seg(u, .12 + i * .07, .6 + i * .07)); put(g, robe(k, c, { hood: false, trim: C.gold, eyes: true, skin: ['#c9956c', '#8d5f42', '#e0b48b'][i % 3], hair: ['#4d3324', '#d8d3c8', '#23262f'][i % 3], crown: i === 2 }), x, 900 - stand * 44, { s: 1.35, flip: i > 2, rot: boil(t, i, .01) }); }));
      at(g, cam, 1, () => { put(g, bake('table', [-100, 760, W + 100, 1140], q => { cut(q, [[330, 850], [1590, 850], [1800, 1010], [120, 1010]], '#8a5f3e', { sh: 20 }); cut(q, [[120, 1010], [1800, 1010], [1790, 1066], [130, 1066]], '#5c3a24', { sh: 6 }); cut(q, [[640, 872], [1280, 868], [1370, 980], [560, 986]], '#e6d3a4', { sh: 6, torn: 5, fibre: '#f7ecd0' }); cut(q, curve([[760, 900], [860, 930], [940, 902], [1080, 940], [1200, 914]], 6).concat([[1210, 920], [1080, 950], [940, 912], [860, 940], [760, 908]]), '#8fae9c', { sh: 0, edge: 0 }); [[800, 948], [1010, 896], [1180, 955]].forEach(([x, y]) => cut(q, [[x, y], [x + 8, y - 30], [x + 34, y - 20], [x + 8, y - 10]], C.red, { sh: 3 })); })); [480, 1440].forEach((x, i) => { put(g, bake('bougie', [-20, -90, 20, 10], q => cut(q, rect(-9, -70, 18, 72), C.cream, { sh: 5 })), x, 930); fire(g, x, 864, .26, T, i + 60); }); });
    }
  },
  // 11. Trois lieux, trois coups : la crypte, l'iceberg, la forêt.
  (g, t, d) => {
    const T = onTwos(t);
    if (t < 2.25) {
      const [sx, sy] = shake(t, 0, 12), cam = { x: sx, y: sy, z: 1.1 - t * .03 };
      at(g, cam, .25, () => { put(g, caveWall('crypte', ['#14100f', '#2a1f1c', '#4a3529', '#6b4c35'], [1.08, .86, .62])); glow(g, 960, 760, 760, 'rgba(210,60,40,.55)', .8 + boil(t, 2, .06)); });
      at(g, cam, .6, () => { [230, 520, 1400, 1690].forEach((x, i) => put(g, bake('colonne', [-90, -780, 90, 60], q => { cut(q, rect(-52, -740, 104, 760), '#8a6a4a', { sh: 16 }); cut(q, rect(14, -740, 38, 760), '#6b4f38', { sh: 0 }); [-740, -20].forEach(y => cut(q, rect(-74, y, 148, 38), '#9c7a56', { sh: 7 })); for (let k = 0; k < 5; k++) cut(q, [[-20, -620 + k * 116], [4, -640 + k * 116], [20, -612 + k * 116], [0, -590 + k * 116]], '#4a3529', { sh: 0 }); }), x, 900, { s: i % 3 ? .86 : 1.05 })); torch(g, 660, 560, T, 4); torch(g, 1260, 560, T, 5); });
      at(g, cam, 1, () => { put(g, bake('bassin', [200, 800, 1720, 1140], q => { cut(q, rect(-200, 880, W + 400, 300), '#3a2a22', { sh: 0 }); cut(q, oval(960, 960, 600, 116, 40), '#8a6a4a', { sh: 16 }); cut(q, oval(960, 954, 540, 90, 40), '#4f3a2d', { sh: 0 }); cut(q, oval(960, 962, 430, 62, 36), '#3b2a23', { sh: 0, edge: .12 }); })); const pool = ease(seg(t, .5, 1.9)); if (pool > 0) { put(g, bake('sang', [-460, -80, 460, 80], q => { cut(q, oval(0, 0, 400, 54, 40), '#7d1418', { sh: 0 }); cut(q, oval(-30, -6, 250, 26, 30), '#a82326', { sh: 0 }); }), 960, 962, { s: pool }); glow(g, 960, 940, 560, 'rgba(230,60,50,.55)', pool); } for (let i = 0; i < 5; i++) { const k = (T * .8 + i * .2) % 1; g.save(); g.globalAlpha = 1 - k; g.strokeStyle = '#d2483f'; g.lineWidth = 4; g.beginPath(); g.ellipse(960, 962, (40 + k * 340) * pool, (6 + k * 44) * pool, 0, 0, TAU); g.stroke(); g.restore(); } silhouette(g, q => { [['bjolnir', 170, 0], ['malar', 1560, 1], ['darrin', 1790, 1]].forEach(([n, x, f]) => drawHero(q, n, x, 1066, { s: 1.05, t: T, flip: !!f, arm: n === 'malar' ? .8 : undefined })); }, '#120b0c'); drawHero(g, 'kairon', 560, 1040, { s: 1.25, t: T, flip: true, lean: .07 }); });
    } else if (t < 4.5) {
      const u = t - 2.25, hit = 1.15, k = Math.pow(seg(u, 0, hit), 1.6), [sx, sy] = shake(u, hit, 26, .7), cam = { x: sx, y: sy, z: 1.03 };
      at(g, cam, .1, () => put(g, sky('glace', ['#16283f', '#274768', '#456f8d', '#7ba3b5'], { to: 780 })));
      at(g, cam, .4, () => { put(g, bake('iceberg', [100, 200, 1900, 1000], q => { cut(q, [[260, 900], [420, 560], [560, 610], [690, 330], [830, 470], [960, 300], [1100, 520], [1260, 440], [1420, 700], [1560, 660], [1720, 900]], '#6f9db6', { sh: 18 }); cut(q, [[690, 330], [830, 470], [760, 900], [560, 900]], '#5684a0', { sh: 5 }); cut(q, [[960, 300], [1100, 520], [1040, 900], [900, 900], [930, 560]], '#47738f', { sh: 5 }); cut(q, [[1260, 440], [1420, 700], [1400, 900], [1220, 900]], '#5684a0', { sh: 5 }); })); });
      at(g, cam, .7, () => { drawDragon(g, 'blanc', mix(1500, 980, k), mix(-120, 800, k), { s: .92, t: T, flap: u < hit ? Math.sin(T * 12) * .5 + .2 : -.9, rot: mix(-.2, -.62, k) + (u > hit ? .5 * out(seg(u, hit, hit + .4)) : 0) }); });
      at(g, cam, .8, () => { put(g, bake('banquise', [-200, 800, W + 200, 1200], q => { cut(q, [[-220, 900], [400, 880], [900, 902], [1500, 876], [2200, 900], [2200, 1220], [-220, 1220]], '#e6f0f0', { sh: 16, torn: 6, fibre: '#fff' }); cut(q, [[300, 1010], [720, 980], [1100, 1016], [1540, 984], [1560, 994], [1100, 1032], [720, 996], [300, 1022]], '#7fa9bd', { sh: 0 }); })); if (u > hit) for (let i = 0; i < 22; i++) { const r = rng(i + 7), q = seg(u, hit, hit + .9), a = -.3 - r() * 2.5, v = 260 + r() * 560; put(g, bake('eclat' + i % 3, [-60, -60, 60, 60], z => cut(z, [[[-34, 20], [-6, -46], [30, 26]], [[-44, 4], [10, -26], [42, 10], [-4, 24]], [[-20, 34], [-26, -30], [28, -8]]][i % 3], '#e4f1f4', { sh: 7 })), 960 + Math.cos(a) * v * out(q), 880 + Math.sin(a) * v * out(q) + q * q * 420, { rot: r() * 6 + q * 5, s: .4 + r() * .9, alpha: 2 - q * 2 }); } });
      flakes(g, t, 110, { wind: -260 }); if (u > hit) flash(g, u, hit, .3, '#eef8ff', .75);
    } else {
      const u = t - 4.5, hit = 1.15, k = Math.pow(seg(u, 0, hit), 1.6), [sx, sy] = shake(u, hit, 28, .8), cam = { x: sx, y: sy, z: 1.03 + u * .012 };
      at(g, cam, .1, () => put(g, sky('brume', ['#1d2f2b', '#33504a', '#5c7a69', '#93a98c'], { to: 860 })));
      at(g, cam, .3, () => { for (let i = 0; i < 14; i++) put(g, pine(i, '#58776a'), -20 + i * 152, 860, { s: 1.25 }); put(g, cloud('b1', '#a5bba4', { torn: 3 }), 500 + t * 12, 800, { s: 1.5, alpha: .55 }); put(g, cloud('b2', '#a5bba4', { torn: 3 }), 1500 - t * 10, 760, { s: 1.6, alpha: .5 }); });
      at(g, cam, .7, () => drawDragon(g, 'vert', mix(520, 1010, k), mix(-140, 830, k), { s: .98, flip: true, t: T, flap: u < hit ? Math.sin(T * 12) * .5 + .2 : -.92, rot: mix(.2, -.55, k) + (u > hit ? .46 * out(seg(u, hit, hit + .4)) : 0) }));
      at(g, cam, .85, () => { [60, 250, 420, 1480, 1680, 1880].forEach((x, i) => { const bend = u > hit ? Math.sin(Math.min(1, (u - hit) * 2.2) * Math.PI) * .22 * (x < 960 ? -1 : 1) : 0; put(g, pine(i, '#2c4a3c'), x, 1010, { s: 1.75, rot: bend }); }); put(g, groundLine('foret', 960, '#1c2f28', { amp: 34 })); if (u > hit) for (let i = 0; i < 26; i++) { const r = rng(i + 170), q = seg(u, hit, hit + 1.3), a = -.2 - r() * 2.7, v = 240 + r() * 620; put(g, bake('feuille' + i % 4, [-30, -30, 30, 30], z => cut(z, [[-22, 0], [0, -13], [22, 0], [0, 13]], ['#7fae62', '#5f8a4a', '#c0b77c', '#3f6b4a'][i % 4], { sh: 5 })), 1000 + Math.cos(a) * v * out(q), 920 + Math.sin(a) * v * out(q) + q * q * 380, { rot: r() * 6 + q * 9, s: .6 + r(), alpha: 2 - q * 1.8 }); } put(g, cloud('b3', '#b9caaf', { torn: 3 }), 960 - t * 16, 1010, { s: 2, alpha: .4 }); });
      if (u > hit) flash(g, u, hit, .3, '#f2f6d8', .6);
    }
  },
  // 12. L'invitation de Thay, puis l'horizon de l'est.
  (g, t, d) => {
    const T = onTwos(t);
    if (t < 4.15) {
      const cam = { x: 0, y: 0, z: 1.02 + t * .022 }, give = ease(seg(t, .3, 2));
      at(g, cam, .2, () => { put(g, bake('cabinet', [-200, -200, W + 200, H + 200], q => { cut(q, rect(-240, -240, W + 480, H + 480), '#1a121f', { sh: 0 }); for (let i = 0; i < 12; i++) cut(q, rect(-200 + i * 200, -240, 150, 1200), i % 2 ? '#24172a' : '#2a1b30', { sh: 9 }); })); glow(g, 520, 700, 700, 'rgba(255,150,70,.5)', .8 + boil(t, 3, .07)); });
      at(g, cam, .7, () => { put(g, bake('mage', [-330, -640, 330, 420], q => { cut(q, [[-120, -300], [120, -300], [300, 420], [-300, 420]], '#8f2430', { sh: 20 }); cut(q, [[10, -300], [120, -300], [300, 420], [80, 420]], '#b0343a', { sh: 6 }); cut(q, [[-160, -262], [0, -190], [160, -262], [120, -340], [-120, -340]], '#6d1a28', { sh: 12 }); cut(q, line(-140, -278, 140, -278, 10), C.gold, { sh: 3 }); cut(q, oval(0, -420, 78, 98), '#caa07e', { sh: 14 }); cut(q, [[-52, -486], [-24, -506], [-30, -454], [-6, -470], [-20, -424], [-46, -450]], '#7a2d3a', { sh: 0, edge: 0 }); [-28, 26].forEach(x => cut(q, oval(x - 6, -414, 7, 6, 9), '#160d12', { sh: 0 })); }), 1330, 900, { rot: boil(t, 4, .004) }); });
      at(g, cam, 1, () => { put(g, bake('bureau', [-200, 880, W + 200, 1200], q => cut(q, rect(-220, 930, W + 440, 260), '#4a2c22', { sh: 20 }))); put(g, bake('manche', [-60, -70, 460, 90], q => { cut(q, [[120, -56], [450, -70], [450, 86], [130, 52]], '#a22c35', { sh: 14 }); cut(q, rect(112, -54, 24, 106), C.gold, { sh: 4 }); cut(q, [[112, -28], [30, -20], [-10, -6], [-6, 10], [34, 22], [112, 28]], '#caa07e', { sh: 7 }); }), mix(1120, 980, give), 800); put(g, bake('lettre', [-280, -190, 280, 190], q => { cut(q, rect(-240, -150, 480, 300), '#ecdcb8', { sh: 16, torn: 5, fibre: '#fbf3dc' }); cut(q, [[-240, -150], [240, -150], [0, 40]], '#e0cda2', { sh: 9 }); cut(q, star(0, 26, 56, 48, 14), '#6d2a78', { sh: 8 }); cut(q, oval(0, 26, 37), '#8a3d96', { sh: 3 }); cut(q, star(0, 26, 24, 9, 5, -Math.PI / 2), '#5a1f64', { sh: 0 }); }), mix(900, 760, give), mix(830, 800, give), { rot: mix(.12, -.07, give) }); put(g, bake('bougie2', [-40, -190, 40, 20], q => { cut(q, rect(-22, -150, 44, 156), C.cream, { sh: 9 }); }), 300, 960); fire(g, 300, 818, .5, T, 9); });
    } else {
      const u = t - 4.15, cam = { x: 0, y: -8 + u * 4, z: 1 + u * .018 };
      at(g, cam, .1, () => { put(g, sky('est', ['#150f22', '#261637', '#46204f', '#7a2f5a', '#b04c56'], { to: 860 })); glow(g, 960, 800, 900, 'rgba(210,70,110,.55)', .75 + Math.sin(t * 2) * .08); });
      at(g, cam, .25, () => { put(g, hills('est', 800, '#35193c', 170, { peak: true, torn: 4, fibre: '#6d3a62' })); for (let i = 0; i < 5; i++) { const x = 960 + (i - 2) * 92, h = 250 - Math.abs(i - 2) * 42; put(g, bake('aiguille' + i, [-40, -320, 40, 20], q => cut(q, [[-20, 0], [-9, -h], [0, -h - 40], [9, -h], [20, 0]], '#241029', { sh: 9 })), x, 760); } });
      at(g, cam, .5, () => put(g, hills('est2', 860, '#22112a', 60)));
      at(g, cam, 1, () => { put(g, groundLine('crete', 960, '#120b17', { amp: 30 })); silhouette(g, q => [['malar', 560], ['bjolnir', 730], ['ellyjobell', 890], ['darrin', 1060], ['kairon', 1280]].forEach(([n, x], i) => drawHero(q, n, x, 980, { s: 1.06, t: T, arm: n === 'bjolnir' ? 1.2 : n === 'malar' ? .9 : undefined, flip: i > 2 })), '#0c0710'); });
    }
  },
  // 13. Le titre.
  (g, t, d) => { g.fillStyle = '#07050a'; g.fillRect(0, 0, W, H); glow(g, 960, 470, 1100, 'rgba(150,60,40,.45)', Math.max(0, 1 - t * .1) * (.8 + boil(t, 2, .05))); for (let i = 0; i < 40; i++) { const r = rng(i + 900), p = (t * (.09 + r() * .1) + r()) % 1; g.save(); g.globalAlpha = Math.sin(p * Math.PI) * .8; g.fillStyle = r() < .5 ? '#f0a04a' : '#d9602f'; g.translate(r() * W + Math.sin(t + i) * 30, H - p * H * .95); g.rotate(t + i); const q = 3 + r() * 5; g.fillRect(-q, -q / 2, q * 2, q); g.restore(); } }
];

// ───────── Le texte : grands intertitres découpés, jamais en bas d'écran ─────────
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
function drawText(g, plan, t, d) {
  const T = TEXTS[plan], size = 86, veil = k => { if (k <= 0) return; const q = g.createLinearGradient(0, 0, 0, H * .62); q.addColorStop(0, `rgba(8,5,14,${.66 * k})`); q.addColorStop(.55, `rgba(8,5,14,${.46 * k})`); q.addColorStop(1, 'rgba(8,5,14,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H * .62); };
  const lineAt = (text, y, a, k) => { const c = textSprite(text, size); g.save(); g.globalAlpha = k; g.drawImage(c, W / 2 - c.width / 2, y - c.height / 2 + (1 - out(a)) * 22); g.restore(); };
  if (T.solo) {
    const all = T.solo, open = Math.max(...all.map(([a, b]) => Math.min(ease(seg(t, a - .3, a + .3)), 1 - ease(seg(t, b - .1, b + .3))))); veil(open);
    all.forEach(([a, b, text]) => { const k = Math.min(ease(seg(t, a, a + .5)), 1 - ease(seg(t, b - .35, b))); if (k > 0) { const lines = text.split('|'); lines.forEach((l, i) => { const q = Math.min(ease(seg(t, a + i * .7, a + .5 + i * .7)), 1 - ease(seg(t, b - .35, b))); if (q > 0) lineAt(l, 250 + (i - (lines.length - 1) / 2) * 108, seg(t, a + i * .7, a + .8 + i * .7), q); }); } });
  } else if (T.lines) {
    const b = T.b ?? d - .25, gone = 1 - ease(seg(t, b - .4, b)); veil(Math.min(ease(seg(t, T.a - .3, T.a + .4)), gone));
    T.lines.forEach((l, i) => { const a = T.a + i * T.gap, k = Math.min(ease(seg(t, a, a + .6)), gone); if (k > 0) lineAt(l, 196 + i * 108, seg(t, a, a + .9), k); });
  } else {
    const k = back(seg(t, .02, .34)), out13 = 1 - ease(seg(t, 5.3, 5.95));
    if (k > 0) { g.save(); g.globalAlpha = Math.min(1, seg(t, .02, .12)) * out13; let x = 0; const title = 'LE CLAN D’ESTAIN', sprites = [...title].map(ch => ch === ' ' ? 62 : textSprite(ch, 196, { weight: 700, color: '#f3dfb0', space: 0 })), width = sprites.reduce((w, s) => w + (typeof s === 'number' ? s : s.width - 120 + 9), 0); g.translate(W / 2, 480); { const q = mix(1.2, .88, k); g.scale(q, q); } g.translate(-width / 2, 0); sprites.forEach((s, i) => { if (typeof s === 'number') { x += s; return; } g.save(); g.translate(x + (s.width - 120) / 2, boil(t, i, .8)); g.rotate((rng(i + 40)() - .5) * .05); g.drawImage(s, -s.width / 2, -s.height / 2); g.restore(); x += s.width - 120 + 9; }); g.restore();
      const l = out(seg(t, .5, 1.5)); g.save(); g.globalAlpha = l * out13; g.fillStyle = '#c99a4a'; g.fillRect(W / 2 - 330 * l, 636, 660 * l, 4); g.restore();
      const s = Math.min(ease(seg(t, 2, 2.9)), out13); if (s > 0) { const c = textSprite('L’histoire reste à écrire.', 70, { weight: 400 }); g.save(); g.globalAlpha = s; g.drawImage(c, W / 2 - c.width / 2, 660); g.restore(); } }
  }
}
// Vignette et grain communs à toute l'image.
const VIGNETTE = (() => { const c = canvas(W, H), g = c.getContext('2d'), q = g.createRadialGradient(W / 2, H * .54, H * .5, W / 2, H * .54, H * 1.12); q.addColorStop(0, 'rgba(10,6,16,0)'); q.addColorStop(1, 'rgba(10,6,16,.62)'); g.fillStyle = q; g.fillRect(0, 0, W, H); return c; })();
function planAt(time) { let i = 0; while (i < PLANS.length - 1 && time >= CUTS[i + 1] - 1e-6) i++; return i; }
function drawFrame(g, time, withText = true) {
  const i = planAt(time), t = time - CUTS[i], d = CUTS[i + 1] - CUTS[i];
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); PLANS[i](g, t, d); g.restore();
  g.drawImage(VIGNETTE, 0, 0); if (withText) drawText(g, i, t, d);
}
