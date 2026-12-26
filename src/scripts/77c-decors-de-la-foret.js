    // ───────────────────────── Décors de la Forêt Brumeuse ─────────────────────────
    // Le bivouac, Altorn dans les arbres, les bois aux toiles, le temple sous la cascade, le dortoir, la chambre du prince, l'arbre qui revit.
    // Même règle que 77b : un lieu, une image, et le bas gauche dégagé pour la compagnie.
    const WOOD = { night: '#1b2f2e', deep: '#27433f', mid: '#35564c', moss: '#46695a', leaf: '#6f9f63', pale: '#b3b27a' };
    const YOUNG_BLUE = { dark: '#2b4159', mid: '#40688a', light: '#6f9ab5', belly: '#a9b7ad', membrane: '#35557a' };

    // Tronc : écorce à gauche dans l'ombre, liseré clair à droite, racines évasées si roots.
    function drawTrunk(g, x, top, base, w, { roots = 0, dark = ART.timber, mid = ART.bark, light = ART.wallDark } = {}) {
      pixelPolygon(g, [[x - w / 2, top], [x + w / 2, top], [x + w / 2, base - roots], [x + w / 2 + roots, base], [x - w / 2 - roots, base], [x - w / 2, base - roots]], mid);
      pixelPolygon(g, [[x - w / 2, top], [x - w / 5, top], [x - w / 4, base], [x - w / 2 - roots, base], [x - w / 2, base - roots]], dark);
      paint(g, light, x + w / 2 - 2, top, 1, base - top - roots);
      for (let i = 0; i < (base - top) / 13; i++) pixelLine(g, x - w / 6 + (i * 7 % Math.max(2, w / 2)), top + i * 13 + 3, x - w / 6 + (i * 5 % Math.max(2, w / 2)), top + i * 13 + 11, i % 3 ? dark : light);
    }
    function drawCanopy(g, x, y, r, dark, mid, light) {
      [[-.8, .15, .7], [.75, .1, .75], [0, -.2, .95], [-.35, .45, .6], [.4, .45, .6]].forEach(([dx, dy, k]) => pixelDisc(g, x + dx * r, y + dy * r, Math.round(r * k), dark));
      [[-.6, -.05, .5], [.5, -.12, .55], [0, -.4, .62]].forEach(([dx, dy, k]) => pixelDisc(g, x + dx * r, y + dy * r, Math.round(r * k), mid));
      for (let i = 0; i < r * 1.4; i++) paint(g, light, x - r + (i * 17 % (r * 2)), y - r * .75 + (i * 11 % Math.max(3, r)), 2, 1);
    }
    // Toile : rayons vers des points d'accroche, puis des cordes affaissées de l'un à l'autre.
    function drawWeb(g, cx, cy, anchors, rings, color, dew) {
      anchors.forEach(([x, y]) => pixelLine(g, cx, cy, x, y, color));
      for (let r = 1; r <= rings; r++) anchors.forEach(([x, y], i) => {
        const next = anchors[(i + 1) % anchors.length], k = r / (rings + 1), ax = cx + (x - cx) * k, ay = cy + (y - cy) * k, bx = cx + (next[0] - cx) * k, by = cy + (next[1] - cy) * k;
        const mx = (ax + bx) / 2 + (cx - (ax + bx) / 2) * .14, my = (ay + by) / 2 + (cy - (ay + by) / 2) * .14; pixelLine(g, ax, ay, mx, my, color); pixelLine(g, mx, my, bx, by, color);
        if ((i + r) % 3 === 0) paint(g, dew, mx, my, 1, 1);
      });
    }

    // Le bivouac : une tente qui penche, une palissade très droite, une tour de guet, et le jeune dragon bleu sur la butte.
    function drawBivouacArt(g) {
      drawNightSky(g); pixelPolygon(g, [[0, 112], [36, 98], [84, 104], [130, 95], [190, 104], [250, 94], [320, 102], [320, 140], [0, 140]], ART.tree);
      for (let i = 0; i < 17; i++) drawPine(g, 6 + i * 19, 122 + i % 3 * 3, 26 + i * 7 % 17, i % 2 ? ART.tree : ART.shadow);
      pixelPolygon(g, [[0, 118], [46, 112], [104, 122], [170, 126], [320, 122], [320, 200], [0, 200]], ART.grass); pixelPolygon(g, [[0, 146], [80, 140], [170, 146], [320, 140], [320, 200], [0, 200]], ART.soil);
      drawGreatDragon(g, 8, 78, .5, YOUNG_BLUE);
      // Les cultistes dans l'herbe haute.
      [[84, 134, 1], [104, 141, 1], [70, 143, 1], [126, 137, 1]].forEach(([x, y]) => { pixelPolygon(g, [[x - 9, y + 3], [x - 5, y - 3], [x + 2, y - 4], [x + 4, y + 3]], ART.roofDark); pixelDisc(g, x + 5, y - 3, 3, ART.roof); paint(g, ART.shadow, x + 5, y - 4, 3, 3); paint(g, ART.hot, x + 7, y - 3, 1, 1); pixelLine(g, x + 3, y + 2, x + 13, y - 1, ART.stoneLight); });
      // Tour de guet.
      [[250, 142, 256, 62], [286, 142, 280, 62], [262, 136, 264, 62], [275, 136, 273, 62]].forEach(([a, b, c, d], i) => { pixelLine(g, a, b, c, d, i < 2 ? ART.wallDark : ART.timber); pixelLine(g, a + 1, b, c + 1, d, ART.bark); });
      [[251, 118, 284, 96], [285, 118, 252, 96], [254, 92, 282, 72], [283, 92, 254, 72]].forEach(line => pixelLine(g, ...line, ART.timber));
      paint(g, ART.wallDark, 244, 60, 48, 4); paint(g, ART.path, 244, 60, 48, 1); for (let i = 0; i < 8; i++) paint(g, i % 2 ? ART.timber : ART.wallDark, 245 + i * 6, 47, 4, 13); paint(g, ART.path, 244, 50, 48, 1);
      pixelPolygon(g, [[240, 36], [268, 22], [296, 36]], ART.roofDark); pixelPolygon(g, [[268, 22], [296, 36], [276, 36]], ART.roof); paint(g, ART.timber, 247, 36, 2, 12); paint(g, ART.timber, 288, 36, 2, 12); pixelPolygon(g, [[260, 48], [262, 41], [270, 41], [272, 48]], ART.blueDark); paint(g, ART.pathLight, 264, 36, 5, 5); paint(g, ART.stoneDark, 263, 34, 7, 3); paint(g, ART.shadow, 264, 38, 1, 1); pixelLine(g, 275, 49, 275, 29, ART.stoneLight);
      // Palissade : des pieux bien taillés, et le trou.
      for (let i = 0; i < 28; i++) { const x = 136 + i * 7, y = 152 - Math.sin(i / 27 * Math.PI) * 9, h = 25 + i * 5 % 4; if (i === 9 || i === 10) continue; pixelPolygon(g, [[x, y + 3], [x, y - h + 6], [x + 3, y - h], [x + 6, y - h + 6], [x + 6, y + 3]], i % 3 ? ART.wallDark : ART.path); paint(g, ART.timber, x, y - h + 6, 1, h - 3); paint(g, ART.pathLight, x + 3, y - h + 2, 1, 5); }
      for (let i = 0; i < 27; i++) { if (i > 7 && i < 11) continue; const y = 138 - Math.sin(i / 27 * Math.PI) * 9; paint(g, ART.cloak, 136 + i * 7, y, 7, 1); paint(g, ART.timber, 136 + i * 7, y + 1, 7, 1); }
      // Le côté bohème : la tente, le linge, les bottes.
      pixelPolygon(g, [[134, 180], [162, 138], [206, 176], [198, 183], [140, 186]], ART.cloak); pixelPolygon(g, [[162, 138], [206, 176], [198, 183], [170, 184]], ART.path); pixelPolygon(g, [[149, 184], [161, 152], [168, 184]], ART.shadow); pixelLine(g, 162, 134, 164, 184, ART.timber); pixelLine(g, 162, 138, 128, 183, ART.pathLight); pixelLine(g, 204, 175, 216, 183, ART.pathLight);
      pixelLine(g, 164, 137, 226, 146, ART.pathLight); [[186, 141, ART.roofLight], [198, 143, ART.blueLight], [210, 145, ART.pathLight]].forEach(([x, y, c]) => pixelPolygon(g, [[x, y], [x + 8, y + 1], [x + 7, y + 11], [x + 1, y + 10]], c));
      [[178, 188], [184, 189]].forEach(([x, y]) => { paint(g, ART.timber, x, y - 5, 3, 6); paint(g, ART.timber, x, y, 5, 2); });
      // Le feu et les affaires.
      pixelDisc(g, 238, 178, 10, ART.shadow); [[229, 180], [233, 184], [241, 185], [247, 181], [245, 175], [232, 174]].forEach(([x, y]) => paint(g, ART.stone, x, y, 5, 3)); pixelLine(g, 232, 181, 246, 176, ART.timber); pixelLine(g, 233, 176, 246, 181, ART.bark); paint(g, ART.ember, 235, 178, 7, 2);
      drawCrate(g, 284, 184, 20, 15); drawCrate(g, 266, 190, 15, 11);
      for (let i = 0; i < 60; i++) paint(g, i % 3 ? ART.grassLight : ART.grass, i * 47 % 320, 142 + i * 29 % 56, 1, 3);
    }

    // Altorn : deux étages de maisons dans les arbres, éventrées, et Galin en bas avec son corbeau.
    function drawAltornArt(g) {
      const sky = ['#414553', '#505b62', '#727477', '#84706d'];
      sky.forEach((color, i) => paint(g, color, 0, i * 34, 320, 34)); paint(g, ART.fog, 0, 130, 320, 20);
      for (let i = 0; i < 14; i++) drawTrunk(g, 8 + i * 25, 0, 140, 5 + i * 3 % 4, { dark: ART.dusk, mid: ART.dusk, light: ART.stoneDark });
      pixelPolygon(g, [[0, 138], [80, 132], [200, 138], [320, 130], [320, 200], [0, 200]], WOOD.deep); pixelPolygon(g, [[0, 162], [110, 152], [220, 158], [320, 150], [320, 200], [0, 200]], ART.soil); pixelPolygon(g, [[112, 200], [150, 172], [196, 160], [230, 160], [214, 176], [206, 200]], ART.path);
      // Passerelles, derrière les grands troncs.
      const bridge = (x1, y1, x2, y2, sag, cut) => { for (let i = 0; i <= 24; i++) { const k = i / 24; if (cut && k > .42 && k < .62) continue; const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k + Math.sin(k * Math.PI) * sag; paint(g, i % 2 ? ART.wallDark : ART.path, x, y, 4, 2); paint(g, ART.pathLight, x, y - 8, 3, 1); if (i % 4 === 0) paint(g, ART.timber, x, y - 8, 1, 8); } };
      bridge(76, 74, 146, 70, 9); bridge(168, 70, 246, 62, 10, true); bridge(168, 122, 250, 118, 8); bridge(70, 124, 146, 122, 7);
      drawTrunk(g, 58, 0, 172, 26, { roots: 12 }); drawTrunk(g, 157, 0, 164, 30, { roots: 14 }); drawTrunk(g, 266, 0, 172, 38, { roots: 18 });
      // Maisons sur leurs plates-formes.
      const house = (x, y, w, h, ruin) => {
        paint(g, ART.timber, x - 5, y, w + 10, 4); paint(g, ART.path, x - 5, y, w + 10, 1); pixelLine(g, x - 2, y + 4, x + w * .3, y + 17, ART.timber); pixelLine(g, x + w + 2, y + 4, x + w * .7, y + 17, ART.timber);
        paint(g, ART.wallDark, x, y - h, w, h); paint(g, ART.wall, x, y - h, w * .62, h); for (let i = 0; i < w; i += 7) paint(g, ART.timber, x + i, y - h, 1, h); paint(g, ART.shadow, x + w * .36, y - h * .62, 6, h * .62); paint(g, ART.shadow, x + w * .72, y - h * .7, 5, 5);
        pixelPolygon(g, [[x - 5, y - h + 1], [x + w * .5, y - h - 13], [x + w + 5, y - h + 1]], ART.cloak); pixelPolygon(g, [[x + w * .5, y - h - 13], [x + w + 5, y - h + 1], [x + w * .6, y - h + 1]], ART.path); for (let i = 0; i < 5; i++) pixelLine(g, x + w * .5, y - h - 12, x - 3 + i * w / 4, y - h, ART.path);
        if (ruin) { pixelPolygon(g, [[x + w * .46, y - h - 14], [x + w + 7, y - h - 3], [x + w + 4, y - h * .35], [x + w * .8, y - h * .55], [x + w * .66, y - h * .2], [x + w * .5, y - h * .6]], ART.shadow); [[.55, .9], [.7, 1.1], [.86, .8]].forEach(([k, m]) => pixelLine(g, x + w * k, y - h * .3, x + w * (k + .06), y - h * m - 5, ART.timber)); for (let i = 0; i < 3; i++) pixelLine(g, x + w * .5 + i * 6, y - h - 9 + i * 3, x + w * .62 + i * 6, y - h * .3 + i * 2, WOOD.leaf); }
      };
      house(142, 68, 32, 20, true); house(248, 60, 38, 22, false); house(140, 120, 34, 22, false); house(246, 116, 42, 24, true); house(44, 72, 28, 18, true); house(42, 122, 30, 20, false);
      // Échelles.
      [[164, 124, 163], [274, 120, 170], [274, 64, 92]].forEach(([x, y0, y1]) => { paint(g, ART.pathLight, x, y0, 1, y1 - y0); paint(g, ART.pathLight, x + 7, y0, 1, y1 - y0); for (let y = y0 + 3; y < y1; y += 5) paint(g, ART.path, x, y, 8, 1); });
      // Feuillage : terne, avec des trous.
      [[20, 8, 26], [98, 4, 30], [206, 2, 32], [306, 10, 30], [150, -6, 26]].forEach(([x, y, r]) => drawCanopy(g, x, y, r, WOOD.night, WOOD.deep, WOOD.mid));
      // Le petit temple, fendu.
      pixelPolygon(g, [[196, 158], [196, 140], [210, 131], [224, 140], [224, 158]], ART.stoneDark); pixelPolygon(g, [[194, 141], [210, 129], [226, 141]], ART.stone); paint(g, ART.stoneLight, 198, 141, 2, 17); paint(g, ART.stoneLight, 220, 141, 2, 17); paint(g, ART.shadow, 206, 145, 8, 13); pixelLine(g, 211, 130, 216, 157, ART.shadow);
      // Décombres.
      [[118, 176, 24], [222, 186, 30], [292, 190, 22], [178, 192, 18]].forEach(([x, y, w], i) => { pixelLine(g, x, y, x + w, y - 5, ART.timber); pixelLine(g, x + 3, y - 6, x + w - 4, y + 2, ART.wallDark); paint(g, i % 2 ? ART.cloak : ART.wall, x + 6, y - 1, 8, 3); });
      // Galin et son corbeau.
      drawRobed(g, 246, 184, 38, WOOD.mid, WOOD.moss, WOOD.night, { side: -1, hood: false, skin: ART.pathLight, hair: ART.wallDark }); pixelLine(g, 236, 185, 234, 150, ART.pathLight);
      pixelPolygon(g, [[250, 152], [256, 147], [263, 150], [268, 157], [259, 156]], ART.night); pixelDisc(g, 255, 147, 2, ART.night); paint(g, ART.accent, 251, 147, 2, 1); paint(g, ART.moon, 254, 146, 1, 1);
    }

    // Les bois aux toiles : des troncs qui se resserrent, des fils tendus vers le cœur, une lueur verte au fond.
    function drawWebsArt(g) {
      const silk = '#8f9c90', bright = '#cfd6bf';
      paint(g, WOOD.night, 0, 0, 320, 200); pixelPolygon(g, [[96, 0], [262, 0], [244, 150], [118, 150]], WOOD.deep); pixelPolygon(g, [[140, 30], [222, 22], [216, 150], [146, 150]], WOOD.mid); pixelPolygon(g, [[162, 62], [200, 58], [200, 150], [164, 150]], WOOD.moss);
      for (let i = 0; i < 9; i++) drawTrunk(g, 104 + i * 18, 0, 146 + i % 2 * 5, 5 + i * 5 % 5, { dark: WOOD.night, mid: WOOD.deep, light: WOOD.mid });
      pixelPolygon(g, [[0, 156], [90, 146], [180, 144], [320, 150], [320, 200], [0, 200]], ART.soil); pixelPolygon(g, [[96, 200], [146, 170], [170, 148], [196, 148], [206, 170], [232, 200]], WOOD.deep); pixelPolygon(g, [[124, 200], [160, 168], [176, 150], [190, 150], [190, 172], [204, 200]], ART.path);
      // Troncs tordus du premier plan.
      const gnarled = (x, lean, w, flip) => { pixelPolygon(g, [[x, 0], [x + w, 0], [x + w + lean, 70], [x + w + lean * .3, 130], [x + w + 14, 200], [x - 10, 200], [x + lean * .2, 128], [x + lean, 72]], ART.bark); pixelPolygon(g, [[x, 0], [x + w * .35, 0], [x + w * .35 + lean, 70], [x + w * .3 + lean * .3, 130], [x, 200], [x - 10, 200], [x + lean * .2, 128], [x + lean, 72]], ART.timber); for (let i = 0; i < 6; i++) pixelLine(g, x + w * .5 + lean * (i < 3 ? i / 3 : 1 - i / 6), i * 30 + 6, x + w * .6 + lean * (i < 3 ? (i + 1) / 3 : 1 - (i + 1) / 7), i * 30 + 26, ART.wallDark); [[56, 26], [90, -20]].forEach(([y, up]) => { const dx = flip ? -34 : 34; pixelPolygon(g, [[x + w * .5 + lean, y], [x + w * .5 + lean + dx, y - up], [x + w * .5 + lean + dx * 1.3, y - up - 10], [x + w * .5 + lean + dx * .9, y - up + 3], [x + w * .5 + lean, y + 9]], ART.bark); }); };
      gnarled(22, 14, 24, false); gnarled(252, -14, 28, true); gnarled(302, -6, 26, true);
      // L'arbre tombé.
      pixelPolygon(g, [[214, 186], [312, 160], [320, 162], [320, 180], [222, 198]], ART.bark); pixelPolygon(g, [[214, 186], [312, 160], [320, 162], [320, 167], [218, 191]], ART.wallDark); pixelDisc(g, 218, 192, 7, ART.path); pixelDisc(g, 218, 192, 4, ART.timber); pixelDisc(g, 218, 192, 2, ART.path); [[250, 176, 244, 156], [276, 169, 284, 150], [298, 164, 294, 146]].forEach(line => pixelLine(g, ...line, ART.bark));
      // Toiles, puis les fils d'alarme.
      drawWeb(g, 82, 52, [[48, 14], [92, 2], [128, 26], [124, 74], [92, 104], [52, 88]], 5, silk, bright); drawWeb(g, 236, 66, [[206, 30], [244, 20], [262, 52], [258, 98], [226, 116], [200, 82]], 5, silk, bright); drawWeb(g, 160, 26, [[134, 2], [186, 0], [196, 30], [170, 54], [136, 44]], 4, silk, bright); drawWeb(g, 288, 122, [[270, 92], [306, 98], [308, 134], [284, 152], [266, 132]], 3, silk, bright);
      [[0, 118], [36, 178], [320, 60], [306, 190], [118, 0], [96, 162]].forEach(([x, y]) => pixelLine(g, x, y, 182, 104, bright));
      [[182, 104, 4], [60, 122, 5], [240, 132, 4]].forEach(([x, y, r], i) => { if (!i) return; pixelDisc(g, x, y, r, silk); pixelPolygon(g, [[x - r, y], [x + r, y], [x + 2, y + r * 2.6], [x - 2, y + r * 2.6]], silk); for (let k = 0; k < 4; k++) pixelLine(g, x - r + 1, y - 2 + k * 3, x + r - 1, y + k * 3, bright); });
      for (let i = 0; i < 44; i++) paint(g, i % 3 ? WOOD.mid : WOOD.moss, i * 53 % 320, 154 + i * 17 % 44, 3, 1);
    }

    // Le temple sous la cascade : le rideau d'eau, le lac, Eldath au milieu, la brume verte.
    function drawSunkenTempleArt(g) {
      const mist = '#6f9063', fall = '#a9bcc0';
      drawCaveShell(g, WOOD.deep, '#30474f');
      // La cascade et le jour derrière.
      pixelPolygon(g, [[24, 0], [82, 0], [88, 140], [18, 140]], ART.blue); pixelPolygon(g, [[32, 0], [74, 0], [78, 140], [28, 140]], ART.blueLight); for (let i = 0; i < 12; i++) pixelLine(g, 30 + i * 4, 0, 28 + i * 4.6, 140, i % 3 ? fall : ART.waterLight); pixelPolygon(g, [[8, 0], [26, 0], [20, 60], [24, 146], [0, 150], [0, 0]], ART.stoneDark); pixelPolygon(g, [[80, 0], [98, 0], [102, 70], [94, 142], [86, 142], [88, 60]], ART.stoneDark); pixelLine(g, 96, 4, 100, 70, ART.stone);
      // Colonnade.
      paint(g, ART.stoneDark, 110, 34, 210, 12); paint(g, ART.stone, 110, 34, 210, 7); paint(g, ART.stoneLight, 110, 34, 210, 1); for (let i = 0; i < 14; i++) paint(g, ART.stoneDark, 114 + i * 15, 37, 8, 2); paint(g, ART.night, 116, 46, 204, 82);
      [122, 160, 246, 286].forEach((x, i) => { paint(g, ART.stone, x, 46, 13, 84); paint(g, ART.stoneLight, x, 46, 3, 84); paint(g, ART.stoneDark, x + 9, 46, 4, 84); [5, 7].forEach(dx => paint(g, ART.stoneDark, x + dx, 52, 1, 72)); paint(g, ART.stoneLight, x - 3, 46, 19, 4); paint(g, ART.stoneLight, x - 3, 126, 19, 4); for (let k = 0; k < 7; k++) paint(g, k % 2 ? WOOD.moss : WOOD.leaf, x + Math.sin(k * 1.3 + i) * 5 + 5, 50 + k * 10, 3, 5); });
      pixelPolygon(g, [[182, 128], [182, 74], [190, 62], [210, 56], [230, 62], [238, 74], [238, 128]], ART.shadow); pixelPolygon(g, [[190, 128], [190, 78], [210, 64], [230, 78], [230, 128]], WOOD.night);
      // Ettins au loin : trois dos, six têtes.
      [[268, 126, 22], [304, 128, 24], [147, 126, 21]].forEach(([x, y, h]) => { pixelPolygon(g, [[x - 8, y], [x - 9, y - h * .7], [x + 9, y - h * .7], [x + 8, y]], ART.dusk); pixelDisc(g, x - 5, y - h * .86, 4, ART.dusk); pixelDisc(g, x + 5, y - h * .9, 4, ART.dusk); paint(g, ART.ember, x - 6, y - h * .88, 1, 1); paint(g, ART.ember, x + 4, y - h * .92, 1, 1); });
      // Le lac.
      pixelPolygon(g, [[0, 142], [100, 132], [320, 130], [320, 200], [0, 200]], ART.stoneDark); pixelPolygon(g, [[84, 148], [150, 136], [320, 136], [320, 192], [180, 190], [104, 172]], ART.river); pixelPolygon(g, [[128, 152], [210, 144], [300, 148], [306, 178], [210, 184], [142, 170]], ART.blueDark); pixelPolygon(g, [[160, 160], [214, 152], [272, 158], [262, 176], [204, 180], [172, 172]], ART.night);
      for (let i = 0; i < 26; i++) paint(g, i % 3 ? ART.waterLight : ART.blue, 104 + i * 41 % 206, 140 + i * 13 % 48, 5 + i % 5, 1);
      // Eldath sur son socle, les mains ouvertes, à moitié sous la crasse.
      const statue = ART.wall, lit = ART.moon, grime = WOOD.mid;
      pixelPolygon(g, [[186, 168], [192, 154], [230, 154], [236, 168]], ART.stone); paint(g, ART.stoneLight, 192, 154, 38, 2); paint(g, ART.stoneDark, 186, 166, 50, 3);
      pixelPolygon(g, [[196, 154], [201, 118], [204, 98], [218, 98], [222, 118], [227, 154]], statue); pixelPolygon(g, [[196, 154], [201, 118], [204, 98], [210, 98], [207, 154]], lit); pixelPolygon(g, [[202, 104], [201, 86], [205, 79], [211, 76], [217, 79], [221, 86], [220, 104]], ART.path); pixelPolygon(g, [[205, 86], [208, 82], [214, 82], [217, 86], [216, 93], [211, 98], [206, 93]], lit); pixelPolygon(g, [[212, 82], [214, 82], [217, 86], [216, 93], [211, 98]], statue); paint(g, ART.path, 207, 88, 3, 1); paint(g, ART.path, 213, 88, 3, 1); paint(g, ART.path, 210, 94, 3, 1); paint(g, statue, 208, 97, 6, 3);
      pixelPolygon(g, [[204, 102], [190, 118], [180, 120], [180, 123], [193, 123], [206, 112]], lit); pixelPolygon(g, [[218, 102], [232, 118], [242, 120], [242, 123], [229, 123], [216, 112]], statue); [[200, 130], [205, 118], [214, 126], [221, 140], [211, 144]].forEach(([x, y]) => pixelLine(g, x, y, x - 1, y + 12, ART.path));
      [[202, 84, 9], [218, 92, 7], [200, 112, 6], [222, 126, 6], [204, 140, 9], [218, 148, 8]].forEach(([x, y, h], i) => { paint(g, grime, x, y, 3 + i % 2, h); paint(g, WOOD.night, x + 1, y + h - 2, 1, 4); });
      // Brume verte et berge.
      [[96, 132, 90], [170, 128, 110], [250, 134, 70], [120, 186, 120]].forEach(([x, y, w]) => { for (let i = 0; i < w; i += 2) paint(g, mist, x + i, y + (i / 2 % 4), 1, 1); });
      pixelPolygon(g, [[0, 158], [70, 150], [112, 172], [150, 186], [190, 200], [0, 200]], WOOD.deep); for (let i = 0; i < 22; i++) paint(g, i % 2 ? WOOD.moss : WOOD.mid, i * 29 % 130, 160 + i * 11 % 38, 3, 1);
    }

    // Le dortoir : deux rangées de lits, des bosses sous les couvertures, un œil ouvert, une souris dans la lumière.
    function drawDormitoryArt(g) {
      const blanket = ['#5d3f45', '#4a4a60', '#5a5341'], fold = ['#7d5457', '#66667e', '#79705a'];
      paint(g, ART.shadow, 0, 0, 320, 200); pixelPolygon(g, [[44, 16], [276, 16], [276, 116], [44, 116]], ART.stoneDark); for (let row = 0; row < 9; row++) { paint(g, ART.ridge, 44, 24 + row * 11, 232, 1); for (let col = 0; col < 9; col++) paint(g, ART.ridge, 44 + col * 28 + row % 2 * 14, 24 + row * 11, 1, 11); }
      pixelPolygon(g, [[0, 0], [44, 16], [44, 116], [0, 160]], ART.ridge); pixelPolygon(g, [[320, 0], [276, 16], [276, 116], [320, 160]], ART.ridge); pixelPolygon(g, [[0, 0], [320, 0], [276, 16], [44, 16]], ART.timber); for (let i = 0; i < 6; i++) pixelPolygon(g, [[20 + i * 56, 0], [28 + i * 56, 0], [72 + i * 36, 16], [66 + i * 36, 16]], ART.bark);
      pixelPolygon(g, [[44, 116], [276, 116], [320, 160], [320, 200], [0, 200], [0, 160]], ART.roofDark); for (let i = 0; i < 12; i++) pixelLine(g, 44 + i * 21, 116, -70 + i * 42, 200, ART.timber); pixelPolygon(g, [[140, 116], [182, 116], [226, 200], [96, 200]], ART.wallDark); for (let i = 0; i < 5; i++) paint(g, ART.stoneDark, 140 - i * i * 2.4, 122 + i * i * 4.2, 44 + i * i * 5, 1);
      // La porte du couloir, éclairée.
      paint(g, ART.stone, 138, 54, 46, 62); pixelPolygon(g, [[143, 116], [143, 68], [150, 60], [172, 60], [179, 68], [179, 116]], ART.path); pixelPolygon(g, [[148, 116], [148, 74], [174, 74], [174, 116]], ART.accent); drawCrate(g, 150, 116, 12, 9); drawCrate(g, 163, 116, 10, 13); pixelLine(g, 166, 103, 170, 84, ART.stoneLight); pixelLine(g, 170, 103, 173, 82, ART.stoneLight);
      // La bannière à cinq bandes.
      paint(g, ART.accent, 72, 28, 32, 2); ['#25272d', '#40688a', '#3f7350', '#8e4038', '#d9d6c5'].forEach((color, i) => { paint(g, color, 74 + i * 6, 30, 5, 44 + (i % 2) * 4); }); paint(g, ART.accent, 216, 28, 32, 2); ['#25272d', '#40688a', '#3f7350', '#8e4038', '#d9d6c5'].forEach((color, i) => { paint(g, color, 218 + i * 6, 30, 5, 44 + (i % 2) * 4); });
      // Un lit vu de trois quarts : montants, matelas, dormeur.
      const bed = (x, y, s, side, tone, awake) => {
        const at = points => points.map(([px, py]) => [x + px * s * side, y + py * s]), shape = (points, color) => pixelPolygon(g, at(points), color);
        shape([[-2, 0], [44, 0], [56, 16], [6, 16]], ART.shadow); shape([[0, -11], [40, -11], [52, 6], [6, 6]], ART.timber); shape([[6, 6], [52, 6], [52, 14], [6, 14]], ART.bark); shape([[2, -14], [40, -14], [51, 2], [8, 2]], ART.wall);
        shape([[14, -15], [40, -15], [52, 2], [52, 8], [24, 8]], blanket[tone]); shape([[16, -17], [28, -23], [40, -19], [48, -4], [34, -8], [24, -4]], fold[tone]); shape([[14, -15], [18, -15], [28, 8], [24, 8]], ART.pathLight);
        const [[hx, hy]] = at([[9, -14]]); pixelDisc(g, hx, hy, Math.max(3, 4.6 * s), tone === 1 ? ART.timber : ART.roof); paint(g, ART.pathLight, hx - 2 * s, hy - s, 4 * s, 4 * s);
        if (awake) { paint(g, ART.moon, hx - 1, hy, 3, 2); paint(g, ART.shadow, hx + 1, hy, 1, 2); } else paint(g, ART.shadow, hx - 1, hy + 1, 3, 1);
        shape([[-3, -26], [0, -26], [2, 14], [-1, 14]], ART.wallDark); shape([[51, -14], [54, -14], [55, 16], [52, 16]], ART.wallDark); const [[bx, by]] = at([[30, 18]]); [0, 5].forEach(dx => { paint(g, ART.shadow, bx + dx, by - 4, 3, 5); paint(g, ART.shadow, bx + dx, by, 5, 2); });
      };
      bed(112, 122, .62, -1, 1); bed(212, 122, .62, 1, 0); bed(100, 142, .8, -1, 2); bed(222, 144, .82, 1, 1, true); bed(238, 176, 1.12, 1, 0);
      // La souris, prise dans la lumière, et la vaisselle qui n'existe pas.
      const mx = 168, my = 164; pixelDisc(g, mx, my, 5, ART.fog); pixelDisc(g, mx + 1, my - 1, 3, ART.wall); pixelDisc(g, mx - 6, my - 1, 3, ART.wall); [[-8, -5], [-4, -5]].forEach(([dx, dy]) => pixelDisc(g, mx + dx, my + dy, 1, ART.roofLight)); paint(g, ART.shadow, mx - 7, my - 1, 1, 1); paint(g, ART.roofLight, mx - 10, my, 1, 1); pixelLine(g, mx + 5, my + 2, mx + 14, my - 2, ART.roofLight); pixelLine(g, mx + 14, my - 2, mx + 18, my + 2, ART.roofLight); paint(g, ART.shadow, mx - 6, my + 5, 13, 1);
      // Lanternes.
      [[118, 34], [204, 34]].forEach(([x, y]) => { paint(g, ART.shadow, x, 16, 1, y - 16); paint(g, ART.timber, x - 3, y, 7, 2); paint(g, ART.window, x - 2, y + 2, 5, 7); paint(g, ART.hot, x - 1, y + 3, 3, 4); paint(g, ART.timber, x - 3, y + 9, 7, 1); });
    }

    // La chambre de Neronvein : un lit de prince, un bureau, un coffre, la pierre noire, et un pan de mur qui bâille.
    function drawPrinceChamberArt(g) {
      const silk = '#3f7350', silkLight = '#6f9f63', silkDark = '#22463a', rune = '#b5463c';
      paint(g, ART.shadow, 0, 0, 320, 200); paint(g, ART.stoneDark, 22, 0, 276, 128); for (let row = 0; row < 10; row++) { paint(g, ART.ridge, 22, 8 + row * 13, 276, 1); for (let col = 0; col < 9; col++) paint(g, ART.ridge, 22 + col * 34 + row % 2 * 17, 8 + row * 13, 1, 13); }
      paint(g, ART.wallDark, 0, 128, 320, 72); pixelPolygon(g, [[22, 128], [298, 128], [320, 156], [320, 200], [0, 200], [0, 156]], ART.wallDark); for (let i = 0; i < 12; i++) pixelLine(g, 22 + i * 25, 128, -60 + i * 42, 200, ART.stoneDark); [136, 150, 172].forEach(y => paint(g, ART.stoneDark, 0, y, 320, 1)); paint(g, ART.timber, 22, 124, 276, 4);
      // Boiseries en arc, racines qui passent au travers.
      [58, 150, 242].forEach(x => { paint(g, ART.path, x, 0, 5, 126); paint(g, ART.pathLight, x, 0, 1, 126); pixelLine(g, x + 2, 34, x + 26, 6, ART.path); pixelLine(g, x + 2, 34, x - 22, 6, ART.path); }); [[34, 0, 7], [128, 0, 9], [214, 0, 8], [286, 0, 6]].forEach(([x0, y0, n], i) => { let x = x0, y = y0; for (let k = 0; k < n; k++) { const nx = x + (k + i) % 3 * 5 - 5, ny = y + 11; pixelLine(g, x, y, nx, ny, WOOD.night); pixelLine(g, x + 1, y, nx + 1, ny, WOOD.mid); if (k % 2) paint(g, WOOD.leaf, nx - 2, ny - 3, 3, 2); x = nx; y = ny; } });
      // Le lit à baldaquin.
      paint(g, ART.timber, 166, 44, 3, 104); paint(g, ART.timber, 232, 44, 3, 104); pixelPolygon(g, [[160, 46], [164, 34], [236, 34], [240, 46]], silkDark); paint(g, silk, 160, 46, 80, 8); for (let i = 0; i < 10; i++) pixelPolygon(g, [[160 + i * 8, 54], [168 + i * 8, 54], [164 + i * 8, 59]], i % 2 ? silk : silkLight);
      paint(g, WOOD.night, 169, 56, 63, 62); pixelPolygon(g, [[166, 50], [182, 50], [178, 84], [172, 138], [164, 142]], silk); pixelPolygon(g, [[166, 50], [172, 50], [170, 92], [168, 140], [164, 142]], silkLight); pixelPolygon(g, [[236, 50], [220, 50], [224, 84], [230, 138], [238, 142]], silkDark); pixelLine(g, 228, 54, 233, 138, silk);
      pixelPolygon(g, [[172, 116], [230, 116], [240, 146], [164, 146]], ART.wall); pixelPolygon(g, [[172, 120], [231, 120], [240, 146], [164, 146]], silk); pixelPolygon(g, [[172, 120], [231, 120], [233, 126], [171, 126]], silkLight); paint(g, ART.moon, 180, 110, 18, 8); paint(g, ART.moon, 204, 110, 18, 8); paint(g, ART.timber, 164, 146, 76, 6); paint(g, ART.path, 164, 146, 76, 1);
      // Le bureau, la chandelle, le journal ouvert.
      pixelPolygon(g, [[86, 138], [148, 138], [154, 146], [80, 146]], ART.path); paint(g, ART.pathLight, 86, 138, 62, 1); paint(g, ART.timber, 80, 146, 74, 5); [[84, 151], [146, 151]].forEach(([x, y]) => paint(g, ART.timber, x, y, 5, 16)); pixelPolygon(g, [[104, 143], [106, 136], [117, 138], [128, 136], [131, 143], [118, 144]], ART.moon); pixelLine(g, 117, 138, 118, 144, ART.path); for (let i = 0; i < 3; i++) { paint(g, ART.path, 108, 138 + i * 2, 7, 1); paint(g, ART.path, 120, 138 + i * 2, 7, 1); } paint(g, ART.moon, 92, 128, 3, 11); paint(g, ART.accent, 89, 139, 9, 2); pixelLine(g, 136, 142, 144, 126, ART.stoneLight);
      // Le coffre.
      paint(g, ART.shadow, 184, 184, 44, 4); paint(g, ART.timber, 184, 166, 42, 19); pixelPolygon(g, [[184, 166], [187, 157], [223, 157], [226, 166]], ART.roof); paint(g, ART.roofLight, 187, 157, 36, 1); [184, 203, 222].forEach(x => paint(g, ART.accent, x, 158, 4, 27)); paint(g, ART.accent, 184, 166, 42, 2); paint(g, ART.hot, 202, 166, 6, 7); paint(g, ART.shadow, 204, 169, 2, 3); pixelLine(g, 226, 172, 236, 178, ART.stoneLight);
      // La pierre d'obsidienne et l'amulette.
      paint(g, ART.stone, 252, 150, 26, 22); paint(g, ART.stoneLight, 249, 146, 32, 5); paint(g, ART.stoneDark, 272, 151, 6, 21); pixelPolygon(g, [[257, 146], [255, 132], [262, 120], [271, 124], [275, 136], [272, 146]], '#14161f'); pixelPolygon(g, [[257, 146], [255, 132], [262, 120], [263, 132], [261, 146]], ART.dusk); [[265, 128, 268, 131], [268, 131, 265, 134], [265, 137, 270, 137], [267, 137, 266, 142]].forEach(line => pixelLine(g, ...line, rune)); pixelDisc(g, 284, 153, 3, ART.accent); pixelDisc(g, 284, 153, 1, silkLight); pixelLine(g, 281, 150, 276, 146, ART.accent);
      // Le passage : un pan de mur écarté, une lueur verte.
      pixelPolygon(g, [[286, 128], [286, 62], [314, 54], [314, 138]], ART.night); pixelPolygon(g, [[290, 130], [290, 68], [298, 65], [298, 133]], WOOD.moss); pixelPolygon(g, [[293, 131], [293, 74], [297, 73], [297, 132]], WOOD.leaf); pixelPolygon(g, [[300, 134], [300, 58], [320, 50], [320, 142]], ART.stone); pixelLine(g, 300, 58, 300, 134, ART.stoneLight);
      // Tapis.
      pixelPolygon(g, [[106, 176], [170, 172], [182, 196], [96, 198]], silkDark); pixelPolygon(g, [[112, 179], [167, 175], [175, 193], [105, 195]], silk); pixelPolygon(g, [[124, 182], [158, 180], [163, 189], [120, 191]], silkDark);
    }

    // L'arbre qui revit : la voûte ouverte, les branches qui portent les blocs, l'or dans les racines, le dragon sous les pierres.
    function drawRebornTreeArt(g) {
      const bark = '#5a4a3f', barkLight = '#8c7459', gold = ART.accent;
      paint(g, WOOD.night, 0, 0, 320, 200); pixelPolygon(g, [[0, 200], [0, 60], [40, 22], [96, 0], [262, 0], [306, 30], [320, 62], [320, 200]], WOOD.deep);
      pixelPolygon(g, [[104, 0], [236, 0], [286, 172], [70, 172]], WOOD.mid); pixelPolygon(g, [[132, 0], [210, 0], [240, 172], [112, 172]], WOOD.moss); pixelPolygon(g, [[152, 0], [190, 0], [206, 172], [142, 172]], '#5c7d64');
      pixelPolygon(g, [[0, 168], [80, 158], [180, 154], [320, 160], [320, 200], [0, 200]], ART.soil);
      // Le dragon vert sous les pierres.
      const scale = '#3f7350', scaleLight = '#6f9f63', scaleDark = '#22463a';
      pixelPolygon(g, [[268, 140], [262, 100], [284, 112], [298, 90], [308, 112], [320, 108], [320, 152]], '#5f7a48'); [[262, 100], [298, 90], [308, 112]].forEach(([x, y]) => { pixelLine(g, 290, 146, x, y, scaleLight); pixelLine(g, 291, 146, x + 1, y, scaleDark); });
      pixelPolygon(g, [[248, 180], [256, 152], [280, 138], [308, 140], [320, 148], [320, 186], [252, 188]], scaleDark); pixelPolygon(g, [[252, 178], [260, 154], [282, 141], [306, 142], [320, 150], [320, 180]], scale); pixelPolygon(g, [[260, 154], [282, 141], [306, 142], [318, 149], [286, 148], [266, 158]], scaleLight); for (let i = 0; i < 5; i++) pixelLine(g, 270 + i * 9, 158 + i % 2 * 2, 276 + i * 9, 164 + i % 2 * 2, scaleDark);
      pixelPolygon(g, [[262, 158], [248, 154], [236, 160], [230, 170], [240, 178], [256, 174], [266, 172]], scaleDark); pixelPolygon(g, [[262, 160], [248, 157], [238, 162], [234, 170], [242, 175], [256, 171], [264, 169]], scale); pixelPolygon(g, [[256, 171], [242, 175], [236, 170], [246, 170], [258, 166]], WOOD.pale);
      pixelPolygon(g, [[246, 166], [234, 162], [220, 166], [204, 174], [196, 180], [197, 186], [214, 188], [234, 186], [246, 180]], scaleDark); pixelPolygon(g, [[244, 167], [234, 164], [221, 168], [206, 175], [198, 180], [214, 181], [232, 181], [243, 177]], scale); pixelPolygon(g, [[234, 164], [221, 168], [206, 175], [214, 175], [226, 171]], scaleLight); pixelPolygon(g, [[198, 183], [214, 184], [232, 183], [230, 187], [212, 188], [200, 187]], WOOD.pale);
      [[202, 183], [208, 184], [214, 184], [220, 184]].forEach(([x, y]) => paint(g, ART.moon, x, y - 1, 2, 3)); pixelLine(g, 221, 173, 227, 172, scaleDark); paint(g, scaleDark, 201, 179, 2, 1); [[232, 164, 246, 146], [238, 165, 256, 152]].forEach(([x, y, x2, y2]) => { pixelPolygon(g, [[x - 3, y], [x + 4, y + 2], [x2, y2]], ART.pathLight); pixelLine(g, x + 3, y + 1, x2, y2, ART.path); });
      // L'arbre.
      pixelPolygon(g, [[146, 172], [152, 120], [150, 84], [158, 62], [184, 62], [190, 86], [190, 122], [200, 172], [222, 182], [196, 180], [182, 188], [172, 178], [158, 188], [148, 180], [122, 186]], bark); pixelPolygon(g, [[176, 62], [184, 62], [190, 86], [190, 122], [200, 172], [184, 172], [180, 120]], barkLight); [[158, 80, 156, 166], [166, 70, 168, 170], [174, 92, 178, 168]].forEach(line => pixelLine(g, ...line, ART.timber)); pixelDisc(g, 167, 118, 5, ART.timber); pixelDisc(g, 168, 118, 3, ART.shadow);
      const limb = points => { for (let i = 0; i < points.length - 1; i++) { const [x1, y1, w1] = points[i], [x2, y2, w2] = points[i + 1]; pixelPolygon(g, [[x1, y1 - w1], [x2, y2 - w2], [x2, y2 + w2], [x1, y1 + w1]], bark); pixelLine(g, x1, y1 - w1, x2, y2 - w2, barkLight); } };
      limb([[160, 84, 9], [120, 58, 7], [78, 48, 5], [36, 56, 3]]); limb([[180, 84, 9], [222, 56, 7], [266, 48, 5], [306, 58, 3]]); limb([[164, 72, 8], [146, 38, 5], [116, 22, 3]]); limb([[178, 72, 8], [198, 36, 5], [232, 22, 3]]);
      // Les blocs que les branches retiennent.
      const rock = (x, y, r) => { pixelPolygon(g, [[x - r, y + r * .3], [x - r * .7, y - r * .6], [x - r * .1, y - r * .85], [x + r * .7, y - r * .5], [x + r, y + r * .2], [x + r * .5, y + r * .75], [x - r * .5, y + r * .7]], ART.stoneDark); pixelPolygon(g, [[x - r * .7, y - r * .6], [x - r * .1, y - r * .85], [x + r * .7, y - r * .5], [x + r * .1, y - r * .15], [x - r * .5, y - r * .1]], ART.stone); pixelLine(g, x - r * .7, y - r * .6, x - r * .1, y - r * .85, ART.stoneLight); };
      [[52, 30, 21], [92, 24, 16], [20, 42, 15], [262, 26, 22], [298, 34, 18], [226, 6, 13], [120, 6, 13]].forEach(([x, y, r]) => rock(x, y, r)); [[44, 176, 9], [122, 190, 7], [290, 180, 17], [262, 192, 10], [272, 140, 10], [308, 162, 12]].forEach(([x, y, r]) => rock(x, y, r));
      // Les feuilles neuves : elles repartent des branches, par touffes.
      [[92, 56, 15], [58, 54, 11], [126, 42, 12], [144, 26, 11], [208, 42, 12], [246, 54, 15], [284, 56, 11], [198, 24, 11], [169, 48, 15], [30, 62, 7], [310, 64, 7]].forEach(([x, y, r]) => drawCanopy(g, x, y, r, scaleDark, scale, scaleLight));
      [[112, 56], [74, 60], [152, 44], [188, 42], [226, 56], [268, 60], [170, 60]].forEach(([x, y], i) => { for (let k = 0; k < 6; k++) paint(g, k % 2 ? WOOD.pale : scaleLight, x - 6 + (k * 5 + i * 3) % 14, y - 4 + k * 3 % 9, 2, 1); });
      // L'or dans les racines, l'épée plantée.
      pixelPolygon(g, [[128, 190], [150, 180], [182, 184], [190, 196], [130, 198]], gold); for (let i = 0; i < 46; i++) paint(g, [ART.hot, ART.moon, ART.path, gold][i % 4], 122 + i * 31 % 84, 178 + i * 7 % 20, 2, 1); [[232, 193], [276, 197], [208, 194]].forEach(([x, y]) => { paint(g, gold, x, y, 9, 2); paint(g, ART.hot, x + 2, y - 1, 3, 1); });
      pixelLine(g, 140, 186, 134, 152, ART.stoneLight); pixelLine(g, 141, 186, 135, 152, scaleLight); pixelLine(g, 127, 156, 142, 153, gold); pixelLine(g, 134, 152, 132, 144, ART.timber); paint(g, scaleLight, 131, 142, 3, 3);
    }
