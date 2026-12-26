    // ───────────────────────── Un décor par lieu ─────────────────────────
    // Sept lieux qui empruntaient l'image d'un autre. Même grammaire que 78-scenes-manquantes.js : aplats, plans
    // superposés, finition commune. Le bas gauche reste dégagé pour la compagnie.
    const LIZARD = { dark: '#2f4f3a', mid: '#4f7a4a', light: '#7fa35a', belly: '#b3b27a', crest: '#a05f4b' };

    // Homme-lézard debout. face : 1 vers la droite, -1 vers la gauche. raised : 0 lance au pied, 1 lance brandie.
    function drawLizardfolk(g, x, y, h, face = 1, raised = 0) {
      const s = h / 40, at = points => points.map(([px, py]) => [x + px * face * s, y + py * s]), shape = (points, color) => pixelPolygon(g, at(points), color);
      const line = (x1, y1, x2, y2, color) => { const [[a, b], [c, d]] = at([[x1, y1], [x2, y2]]); pixelLine(g, a, b, c, d, color); };
      shape([[-4, -14], [-12, -8], [-19, -1], [-23, 0], [-14, -13], [-5, -20]], LIZARD.dark);
      shape([[-5, -14], [-7, 0], [-1, 0], [0, -12]], LIZARD.dark); shape([[1, -14], [2, 0], [8, 0], [6, -14]], LIZARD.mid);
      shape([[-6, -27], [5, -28], [7, -12], [-6, -12]], LIZARD.mid); shape([[1, -27], [5, -28], [7, -12], [2, -12]], LIZARD.belly);
      shape([[-6, -15], [7, -15], [6, -9], [-7, -9]], ART.timber);
      shape([[-4, -26], [-3, -34], [1, -39], [6, -39], [15, -35], [15, -32], [5, -30], [3, -26]], LIZARD.mid);
      shape([[0, -38], [6, -39], [15, -35], [6, -35]], LIZARD.light); line(6, -33, 15, -33, LIZARD.dark);
      [[-2, -36], [-5, -32], [-6, -27]].forEach(([px, py]) => shape([[px, py + 3], [px - 5, py - 2], [px + 2, py - 1]], LIZARD.crest));
      const [[ex, ey]] = at([[6, -37]]); paint(g, ART.hot, ex, ey, Math.max(1, s * 1.6), Math.max(1, s * 1.6));
      if (raised) { line(-3, -25, -9, -37, LIZARD.light); line(-3, -24, -9, -36, LIZARD.mid); line(-14, -31, 4, -53, ART.pathLight); shape([[2, -52], [9, -60], [6, -49]], ART.stoneLight); }
      else { line(4, -24, 10, -19, LIZARD.light); line(4, -23, 10, -18, LIZARD.mid); line(10, 0, 10, -44, ART.pathLight); shape([[8, -43], [10, -52], [13, -43]], ART.stoneLight); }
    }

    function drawCrate(g, x, y, w, h, open = 0) {
      if (open) { paint(g, ART.shadow, x, y - h - 2, w, 4); pixelPolygon(g, [[x + w * .25, y - h - 1], [x + w + 1, y - h - 1], [x + w + open, y - h - w * .55], [x + w * .3 + open, y - h - w * .5]], ART.wallDark); pixelLine(g, x + w * .3 + open, y - h - w * .5, x + w + open, y - h - w * .55, ART.pathLight); }
      paint(g, ART.timber, x, y - h, w, h); paint(g, ART.wallDark, x + 1, y - h + 1, w - 2, h - 2);
      for (let row = 1; row < 4; row++) paint(g, ART.timber, x + 1, y - h + row * h / 4, w - 2, 1);
      [0, w - 3].forEach(dx => paint(g, ART.path, x + dx, y - h, 3, h)); paint(g, ART.pathLight, x, y - h, w, 1);
    }

    // Naerytar, la cour : les caisses s'ouvrent, le peuple des marais se soulève, les brutaciens quittent le mur.
    function drawUprisingArt(g) {
      drawNightSky(g); pixelPolygon(g, [[0, 104], [40, 92], [92, 100], [140, 90], [200, 98], [320, 88], [320, 150], [0, 150]], ART.tree);
      const moss = '#4c5b51', wet = '#2f4348';
      // Le corps de logis et ses deux tours.
      drawTower(g, 126, 124, 74, 20); drawTower(g, 246, 124, 82, 22);
      paint(g, ART.stoneDark, 146, 66, 100, 60); paint(g, ART.stone, 146, 66, 78, 60); for (let i = 0; i < 13; i++) paint(g, ART.stone, 146 + i * 8, 61, 5, 6);
      for (let row = 0; row < 7; row++) for (let col = 0; col < 7; col++) paint(g, ART.stoneDark, 148 + col * 14 + row % 2 * 6, 72 + row * 8, 11, 1);
      pixelPolygon(g, [[180, 126], [180, 100], [187, 91], [197, 88], [207, 91], [214, 100], [214, 126]], ART.shadow); pixelPolygon(g, [[185, 126], [185, 102], [197, 93], [209, 102], [209, 126]], ART.ember); pixelPolygon(g, [[190, 126], [190, 108], [197, 101], [204, 108], [204, 126]], ART.window);
      [[158, 78], [232, 78]].forEach(([x, y]) => { paint(g, ART.shadow, x, y, 6, 11); paint(g, ART.window, x + 1, y + 1, 4, 9); paint(g, ART.shadow, x + 3, y + 1, 1, 9); });
      // Le mur d'enceinte, de chaque côté, et la mousse qui le mange.
      paint(g, ART.stoneDark, 0, 100, 126, 34); paint(g, ART.stoneDark, 268, 96, 52, 38); for (let i = 0; i < 16; i++) paint(g, ART.stoneDark, i * 8, 95, 5, 6); for (let i = 0; i < 7; i++) paint(g, ART.stoneDark, 269 + i * 8, 91, 5, 6);
      for (let i = 0; i < 30; i++) paint(g, i % 3 ? moss : ART.stone, (i * 47) % 124, 104 + (i * 11) % 26, 4 + i % 5, 1); for (let i = 0; i < 12; i++) paint(g, i % 3 ? moss : ART.stone, 270 + (i * 19) % 46, 101 + (i * 7) % 28, 4 + i % 4, 1);
      // Brutaciens en déroute sur le chemin de ronde.
      [[64, 96, 1], [88, 97, 1], [286, 92, -1]].forEach(([x, y, d]) => { pixelDisc(g, x, y - 4, 4, moss); pixelDisc(g, x + d * 3, y - 9, 3, ART.grassLight); paint(g, ART.hot, x + d * 3, y - 12, 1, 1); paint(g, ART.hot, x + d * 5, y - 11, 1, 1); pixelLine(g, x - d * 3, y - 3, x - d * 8, y, moss); });
      // La cour détrempée.
      paint(g, wet, 0, 132, 320, 68); pixelPolygon(g, [[168, 126], [226, 126], [292, 200], [84, 200]], ART.path);
      for (let i = 0; i < 52; i++) paint(g, i % 3 ? ART.wallDark : ART.grassLight, (i * 61) % 320, 136 + (i * 17) % 62, 4 + i % 6, 1);
      [[106, 176, 26], [286, 150, 20], [178, 192, 30]].forEach(([x, y, w]) => { paint(g, ART.river, x - w / 2, y, w, 3); paint(g, ART.waterLight, x - w / 2 + 3, y, w * .5, 1); });
      // Le peuple qui se lève, du fond vers l'avant.
      [[150, 140, 24, 1, 1], [168, 143, 25, 1, 1], [232, 141, 24, -1, 1], [250, 144, 26, -1, 1], [270, 141, 24, -1, 0]].forEach(args => drawLizardfolk(g, ...args));
      drawCrate(g, 176, 164, 30, 17, 9); drawCrate(g, 222, 168, 32, 18, 9); drawCrate(g, 278, 160, 24, 15); drawCrate(g, 282, 146, 20, 13);
      [[194, 146], [204, 147], [186, 148]].forEach(([x, y], i) => paint(g, [ART.accent, ART.hot, ART.accent][i], x, y, 3, 1));
      [[150, 172, 40, 1, 1], [268, 180, 44, -1, 1], [302, 188, 46, -1, 1], [212, 190, 42, 1, 1]].forEach(args => drawLizardfolk(g, ...args));
      [[122, 118], [270, 116]].forEach(([x, y]) => { paint(g, ART.bark, x, y, 2, 20); paint(g, ART.ember, x - 2, y - 3, 6, 5); });
    }

    // Le pavillon, dedans : Talis sous sa capuche, la bannière aux cinq bandes, la neige à la porte.
    function drawTalisArt(g) {
      const log = '#5d4744', logLight = '#7a5c50';
      paint(g, ART.timber, 0, 0, 320, 200);
      for (let y = 0; y < 146; y += 13) { paint(g, log, 0, y, 320, 11); paint(g, logLight, 0, y + 1, 320, 2); paint(g, ART.roofDark, 0, y + 11, 320, 2); for (let i = 0; i < 6; i++) paint(g, ART.roofDark, (i * 59 + y * 7) % 316, y + 5 + i % 3, 8 + i % 7, 1); }
      paint(g, ART.roofDark, 0, 0, 320, 12); [36, 118, 214].forEach(x => { paint(g, ART.roofDark, x, 0, 9, 146); paint(g, log, x + 2, 0, 3, 146); });
      // La porte ouverte sur la nuit et la neige.
      paint(g, ART.roofDark, 54, 58, 50, 90); paint(g, ART.blueDark, 58, 62, 42, 84); paint(g, ART.blue, 58, 100, 42, 20); drawPine(g, 72, 128, 40, ART.shadow); drawPine(g, 90, 126, 30, ART.shadow);
      pixelPolygon(g, [[58, 126], [76, 121], [100, 125], [100, 147], [58, 147]], ART.blueLight); pixelPolygon(g, [[58, 134], [84, 128], [100, 132], [100, 147], [58, 147]], ART.moon);
      pixelPolygon(g, [[104, 58], [114, 52], [114, 152], [104, 148]], ART.wallDark); paint(g, ART.accent, 107, 104, 2, 3);
      // La fenêtre.
      paint(g, ART.roofDark, 142, 44, 44, 40); paint(g, ART.blueDark, 145, 47, 38, 34); paint(g, ART.blue, 145, 66, 38, 15); pixelPolygon(g, [[145, 81], [145, 74], [160, 71], [183, 76], [183, 81]], ART.moon); paint(g, ART.roofDark, 163, 47, 2, 34); paint(g, ART.roofDark, 145, 62, 38, 2);
      // Le plancher et la peau de bête.
      paint(g, ART.wallDark, 0, 146, 320, 54); for (let i = 0; i < 11; i++) pixelLine(g, 40 + i * 26, 146, -90 + i * 52, 200, ART.timber); [157, 172, 190].forEach(y => paint(g, ART.timber, 0, y, 320, 1)); paint(g, ART.pathLight, 0, 146, 320, 1);
      pixelPolygon(g, [[150, 168], [176, 160], [226, 160], [262, 170], [248, 184], [196, 190], [150, 182]], ART.path); pixelPolygon(g, [[162, 169], [182, 164], [222, 164], [248, 171], [236, 180], [196, 185], [160, 179]], ART.cloak);
      // L'âtre, les bois de cerf.
      paint(g, ART.stoneDark, 252, 74, 60, 78); for (let row = 0; row < 7; row++) for (let col = 0; col < 4; col++) paint(g, row * 3 + col & 1 ? ART.stone : ART.wallDark, 253 + col * 15 + row % 2 * 4, 76 + row * 11, 12, 9); paint(g, ART.stoneLight, 246, 68, 72, 7); paint(g, ART.stoneDark, 246, 74, 72, 2);
      pixelPolygon(g, [[264, 152], [264, 110], [272, 100], [294, 100], [302, 110], [302, 152]], ART.shadow);
      [[273, 24], [283, 36], [293, 26]].forEach(([x, h]) => { pixelPolygon(g, [[x - 7, 150], [x, 150 - h], [x + 7, 150]], ART.ember); pixelPolygon(g, [[x - 4, 150], [x, 153 - h * .8], [x + 4, 150]], ART.flame); pixelPolygon(g, [[x - 2, 150], [x, 151 - h * .45], [x + 2, 150]], ART.hot); }); paint(g, ART.timber, 266, 148, 34, 4);
      [[-1], [1]].forEach(([d]) => { [[0, 58, 12, 48], [12, 48, 16, 34], [8, 51, 8, 38], [13, 45, 22, 41]].forEach(([a, b, c, e]) => { pixelLine(g, 282 + a * d, b, 282 + c * d, e, ART.moon); pixelLine(g, 282 + a * d, b + 1, 282 + c * d, e + 1, ART.wall); }); }); pixelPolygon(g, [[276, 54], [288, 54], [285, 66], [279, 66]], ART.wall);
      // La bannière : cinq bandes, celles du livre.
      paint(g, ART.pathLight, 193, 66, 2, 104); pixelDisc(g, 194, 65, 2, ART.accent);
      ['#2b2430', ART.blue, '#4f7a4a', '#a8443f', ART.moon].forEach((color, i) => { for (let x = 0; x < 40; x++) paint(g, color, 192 - x, 72 + i * 8 + Math.round(Math.sin(x / 6) * 1.6), 1, 8); }); for (let y = 0; y < 40; y += 1) if (y % 3) paint(g, ART.shadow, 178, 73 + y, 1, 1);
      // Talis, une main sur la hampe.
      drawRobed(g, 218, 172, 78, '#4a3560', '#6f5285', '#2b2430', { side: 1 }); pixelPolygon(g, [[209, 100], [196, 108], [195, 116], [212, 112]], '#6f5285'); paint(g, ART.pathLight, 192, 108, 5, 5); paint(g, ART.accent, 209, 118, 19, 2);
      [[20, 146, 22, 20], [6, 146, 18, 14]].forEach(([x, y, w, h]) => drawCrate(g, x, y, w, h));
    }

    // Au fond de Cumulus : Glazael sur son or, les chaînes des géants, les prises de la glace.
    function drawHoardArt(g) {
      iceHall(g, 146); [[70, 11], [262, 13]].forEach(([x, w]) => icePillar(g, x, 0, 152, w));
      [[92, 46], [118, 74], [226, 60], [246, 34]].forEach(([x, y], i) => { pixelPolygon(g, [[x - 14, y - 16], [x + 10, y - 20], [x + 17, y + 6], [x + 4, y + 20], [x - 13, y + 14]], '#3f5a76'); pixelLine(g, x - 13, y - 15, x + 9, y - 19, ART.blueLight);
        if (i % 2) { pixelLine(g, x - 7, y + 10, x + 7, y - 12, ART.stoneLight); pixelLine(g, x - 6, y + 11, x + 8, y - 11, ART.stone); pixelLine(g, x - 8, y + 2, x + 1, y + 7, ART.accent); } else { pixelDisc(g, x, y, 7, ART.stoneDark); pixelDisc(g, x, y, 5, ART.roof); pixelDisc(g, x, y, 1, ART.accent); } });
      for (let i = 0; i < 12; i++) { const x = 34 + i * 24, h = 14 + (i * 23) % 30; pixelPolygon(g, [[x - 6, 0], [x + 6, 0], [x, h]], ART.blueLight); pixelLine(g, x + 3, 0, x, h - 2, ART.blue); }
      pixelPolygon(g, [[96, 200], [112, 182], [138, 164], [180, 148], [240, 142], [290, 152], [320, 166], [320, 200]], ART.path); pixelPolygon(g, [[112, 200], [128, 180], [150, 162], [190, 149], [240, 143], [286, 153], [320, 168], [320, 200]], ART.accent); pixelPolygon(g, [[150, 163], [190, 150], [240, 144], [226, 156], [180, 166]], ART.hot);
      drawGreatDragon(g, 132, 70, 1.1, { dark: '#5b7384', mid: '#a9bcc0', light: '#dfe6df', belly: ART.blueLight, membrane: '#7f9fa8' });
      pixelPolygon(g, [[146, 200], [168, 180], [204, 164], [246, 166], [290, 174], [320, 172], [320, 200]], ART.accent);
      for (let i = 0; i < 96; i++) { const x = 118 + (i * 47) % 200, y = 160 + (i * 13) % 40; if (y > 196 - (x - 118) * .5) paint(g, [ART.moon, ART.path, ART.flame, ART.hot][i % 4], x, y, 2, 1); }
      // Les chaînes : du cou et d'une patte jusqu'aux anneaux du sol.
      [[176, 94, 112, 158], [180, 100, 306, 150], [192, 160, 134, 182]].forEach(([x1, y1, x2, y2]) => { const steps = Math.round(Math.hypot(x2 - x1, y2 - y1) / 4); for (let i = 0; i <= steps; i++) { const x = x1 + (x2 - x1) * i / steps, y = y1 + (y2 - y1) * i / steps + Math.sin(i / steps * Math.PI) * 5; paint(g, i % 2 ? ART.stoneLight : ART.stoneDark, x, y, 3, 2); paint(g, ART.shadow, x, y + 2, 3, 1); } paint(g, ART.stoneDark, x2 - 3, y2 - 1, 8, 4); });
      pixelPolygon(g, [[170, 90], [182, 86], [186, 98], [175, 103]], ART.stoneDark); pixelLine(g, 171, 91, 176, 102, ART.stoneLight);
      [[214, 176, 7], [282, 168, 6]].forEach(([x, y, w]) => { paint(g, ART.accent, x - w / 2, y - 9, w, 5); paint(g, ART.hot, x - w / 2, y - 9, 2, 5); paint(g, ART.accent, x - 1, y - 4, 2, 4); paint(g, ART.accent, x - 3, y, 6, 1); });
    }

    // Une cavité de roche : même coupe que les autres salles sous la montagne.
    function drawCaveShell(g, back, mid) {
      paint(g, ART.shadow, 0, 0, 320, 200); pixelPolygon(g, [[24, 200], [38, 96], [76, 44], [130, 18], [214, 14], [274, 40], [300, 100], [312, 200]], back); pixelPolygon(g, [[62, 200], [82, 108], [120, 66], [170, 44], [228, 54], [266, 100], [282, 200]], mid);
      [[48, 46], [70, 66], [104, 38], [128, 52], [218, 44], [244, 70], [272, 50], [298, 82]].forEach(([x, h]) => { pixelPolygon(g, [[x - 9, 0], [x + 9, 0], [x, h]], ART.shadow); pixelLine(g, x + 5, 0, x, h - 4, back); });
    }

    // Le jardin de champignons.
    function drawFungusArt(g) {
      const glow = '#6fb5a8', pale = '#bfe6d2', deep = '#33605f', violet = '#6b4f7a', bloom = '#9a72a4';
      drawCaveShell(g, ART.ridge, '#30474f'); pixelPolygon(g, [[170, 140], [176, 104], [192, 88], [212, 86], [226, 100], [232, 140]], ART.night); pixelPolygon(g, [[0, 158], [90, 146], [180, 138], [250, 140], [320, 150], [320, 200], [0, 200]], ART.soil);
      pixelPolygon(g, [[84, 200], [140, 172], [176, 154], [190, 139], [214, 139], [208, 158], [196, 178], [206, 200]], ART.path); for (let i = 0; i < 18; i++) paint(g, ART.wallDark, 122 + (i * 23) % 80, 158 + (i * 7) % 40, 4, 1);
      const cap = (x, y, h, w, tone, light, spots) => {
        ditherRect(g, deep, x - w - 4, y - 4, w * 2 + 8, 6); paint(g, ART.fog, x - Math.max(1, w * .18), y - h, Math.max(2, w * .4), h); paint(g, pale, x - Math.max(1, w * .18), y - h, 1, h);
        pixelPolygon(g, [[x - w, y - h + 2], [x - w * .8, y - h - w * .45], [x - w * .3, y - h - w * .8], [x + w * .3, y - h - w * .8], [x + w * .8, y - h - w * .45], [x + w, y - h + 2]], tone); pixelPolygon(g, [[x - w * .8, y - h - w * .4], [x - w * .3, y - h - w * .8], [x + w * .2, y - h - w * .8], [x - w * .3, y - h - w * .3]], light); paint(g, light, x - w, y - h + 2, w * 2, 1);
        for (let i = 0; i < spots; i++) paint(g, pale, x - w * .5 + i * w * .45, y - h - w * (.25 + (i % 2) * .25), 2, 1);
      };
      [[152, 146, 14, 7], [236, 144, 16, 8], [252, 148, 10, 6], [138, 150, 9, 5], [164, 143, 7, 4], [226, 146, 6, 4], [268, 146, 18, 9]].forEach(([x, y, h, w], i) => cap(x, y, h, w, i % 3 ? glow : violet, i % 3 ? pale : bloom, 2));
      [[250, 176, 34, 18], [292, 186, 48, 23], [226, 188, 16, 11], [274, 194, 14, 9], [150, 186, 10, 7], [308, 160, 20, 11], [240, 196, 9, 7]].forEach(([x, y, h, w], i) => cap(x, y, h, w, i % 2 ? violet : glow, i % 2 ? bloom : pale, 3));
      [[60, 104, 9], [74, 124, 7], [262, 88, 8], [278, 110, 9], [102, 82, 6], [246, 74, 5]].forEach(([x, y, w], i) => { pixelPolygon(g, [[x - w, y], [x - w * .5, y - w * .6], [x + w * .5, y - w * .6], [x + w, y]], i % 2 ? glow : violet); paint(g, i % 2 ? pale : bloom, x - w, y, w * 2, 1); });
      for (let i = 0; i < 40; i++) paint(g, i % 3 ? glow : pale, 100 + (i * 67) % 200, 60 + (i * 31) % 120, 1, 1);
    }

    // L'enclos : deux statues de dragons, un rocher qui ouvre l'œil.
    function drawRoperArt(g) {
      const hide = '#5b5260', hideLight = '#84707a', hideDark = '#3a3644';
      drawCaveShell(g, ART.ridge, ART.far); paint(g, ART.soil, 0, 150, 320, 50); pixelPolygon(g, [[60, 200], [122, 160], [166, 148], [246, 148], [290, 164], [320, 188], [320, 200]], ART.stoneDark);
      for (let i = 0; i < 34; i++) paint(g, i % 3 ? ART.ridge : ART.stone, 90 + (i * 37) % 220, 154 + (i * 11) % 44, 5, 1);
      pixelPolygon(g, [[184, 148], [186, 104], [200, 88], [220, 86], [236, 102], [240, 148]], ART.night); for (let i = 0; i < 7; i++) { paint(g, ART.timber, 184 + i * 9, 126 + i % 2 * 2, 3, 24); paint(g, ART.wallDark, 184 + i * 9, 126 + i % 2 * 2, 1, 24); } paint(g, ART.timber, 182, 133, 62, 2);
      // Les statues.
      const rock = { dark: ART.stoneDark, mid: ART.stone, light: ART.stoneLight, belly: ART.stone, membrane: ART.stoneDark };
      [[184, 66, .62, true], [252, 65, .62, false]].forEach(([x, y, s, flip]) => drawGreatDragon(g, x, y, s, rock, flip)); paint(g, ART.stoneDark, 112, 119, 58, 30); paint(g, ART.stone, 109, 116, 64, 5); paint(g, ART.stoneLight, 109, 116, 64, 1); paint(g, ART.stoneDark, 258, 118, 60, 34); paint(g, ART.stone, 255, 115, 65, 5); paint(g, ART.stoneLight, 255, 115, 65, 1); [[124, 128], [146, 136], [274, 130], [296, 138]].forEach(([x, y]) => paint(g, ART.ridge, x, y, 14, 1));
      // Les vrilles, puis la bête.
      [[[200, 160], [174, 152], [150, 166], [124, 164], [104, 176]], [[204, 170], [182, 180], [158, 178], [140, 190]], [[238, 160], [262, 158], [276, 172], [304, 170]], [[236, 172], [254, 184], [282, 182], [308, 194]], [[212, 150], [194, 134], [176, 138], [166, 126]], [[230, 148], [246, 134], [258, 140], [268, 130]]].forEach(points => { for (let i = 1; i < points.length; i++) for (let w = 0; w < 4 - Math.min(2, i / 2); w++) pixelLine(g, points[i - 1][0], points[i - 1][1] + w, points[i][0], points[i][1] + w, w ? hide : hideLight); const [x, y] = points.at(-1); pixelDisc(g, x, y + 1, 2, hideLight); });
      pixelPolygon(g, [[192, 190], [198, 158], [205, 132], [213, 112], [220, 102], [227, 114], [234, 134], [243, 160], [250, 190]], hide); pixelPolygon(g, [[192, 190], [198, 158], [205, 132], [213, 112], [220, 102], [216, 134], [210, 164], [208, 190]], hideLight); pixelPolygon(g, [[232, 130], [243, 160], [250, 190], [236, 190], [232, 160]], hideDark);
      for (let i = 0; i < 16; i++) paint(g, i % 2 ? hideDark : hideLight, 204 + (i * 17) % 34, 118 + (i * 13) % 68, 4, 1);
      pixelDisc(g, 219, 134, 7, hideDark); pixelDisc(g, 219, 134, 5, ART.moon); pixelDisc(g, 218, 134, 3, ART.flame); paint(g, ART.shadow, 217, 131, 2, 7);
      pixelPolygon(g, [[206, 158], [219, 153], [233, 158], [230, 172], [219, 177], [209, 172]], ART.shadow); for (let i = 0; i < 5; i++) { pixelPolygon(g, [[208 + i * 5, 157], [212 + i * 5, 157], [210 + i * 5, 163]], ART.moon); pixelPolygon(g, [[210 + i * 4, 174], [213 + i * 4, 174], [212 + i * 4, 169]], ART.moon); }
      [[136, 108], [298, 106]].forEach(([x, y]) => { paint(g, ART.bark, x, y, 2, 10); paint(g, ART.ember, x - 2, y - 3, 6, 4); });
    }

    // Le canyon vidé : quelques chasseurs, un feu, des mâts sans toile, la grotte.
    function drawEmptyCampArt(g) {
      drawNightSky(g); paint(g, ART.haze, 0, 74, 320, 22); paint(g, ART.glow, 0, 90, 320, 14);
      pixelPolygon(g, [[0, 110], [54, 88], [118, 98], [170, 86], [240, 96], [320, 88], [320, 150], [0, 150]], ART.far);
      pixelPolygon(g, [[166, 200], [172, 128], [184, 96], [202, 62], [232, 40], [276, 28], [320, 20], [320, 200]], ART.stoneDark); pixelPolygon(g, [[184, 96], [202, 62], [232, 40], [276, 28], [262, 60], [232, 76], [210, 104], [192, 140]], ART.stone); pixelPolygon(g, [[232, 40], [276, 28], [320, 20], [320, 28], [276, 38], [240, 50]], ART.stoneLight);
      [[206, 86, 218, 118], [246, 62, 240, 88], [292, 40, 300, 84], [270, 48, 276, 70]].forEach(([a, b, c, d]) => { pixelLine(g, a, b, c, d, ART.shadow); pixelLine(g, a + 1, b, c + 1, d, ART.wallDark); });
      pixelPolygon(g, [[228, 154], [232, 118], [244, 98], [262, 90], [280, 98], [292, 120], [296, 156]], ART.ridge); pixelPolygon(g, [[234, 154], [238, 122], [248, 104], [262, 97], [276, 105], [286, 124], [290, 156]], ART.night);
      pixelPolygon(g, [[0, 132], [70, 126], [150, 134], [230, 150], [320, 154], [320, 200], [0, 200]], ART.soil); pixelPolygon(g, [[96, 200], [150, 172], [206, 158], [236, 153], [288, 155], [262, 168], [210, 182], [180, 200]], ART.path);
      for (let i = 0; i < 40; i++) paint(g, i % 3 ? ART.wallDark : ART.grassLight, (i * 53) % 316, 138 + (i * 17) % 60, 4, 1);
      // Traces du camp : ronds d'herbe couchée, mâts, piquets, une toile oubliée, l'ornière des chariots vers l'ouest.
      [[42, 146, 26], [100, 141, 22], [150, 152, 24]].forEach(([x, y, w], i) => { paint(g, ART.path, x - w / 2, y, w, 4); paint(g, ART.pathLight, x - w / 2 + 3, y, w - 8, 1); pixelLine(g, x, y + 1, x + 2 + i, y - 26 + i * 3, ART.timber); pixelLine(g, x + 1, y + 1, x + 3 + i, y - 26 + i * 3, ART.wallDark); [-1, 1].forEach(d => paint(g, ART.timber, x + d * (w / 2 + 3), y - 3, 1, 5)); });
      pixelPolygon(g, [[86, 142], [94, 132], [106, 136], [118, 143], [104, 146]], ART.roof); pixelLine(g, 94, 133, 104, 145, ART.roofDark); pixelLine(g, 0, 168, 96, 152, ART.wallDark); pixelLine(g, 0, 174, 100, 156, ART.wallDark);
      // Les chasseurs autour du feu.
      ditherRect(g, ART.ember, 172, 176, 50, 10); [[190, 181], [196, 183], [203, 181]].forEach(([x, y]) => paint(g, ART.stone, x, y, 5, 3)); pixelLine(g, 188, 180, 206, 176, ART.timber); pixelLine(g, 190, 176, 205, 181, ART.timber);
      [[172, 182, 1, ART.cloak, ART.wallDark], [224, 183, -1, ART.roofLight, ART.roofDark], [212, 172, -1, ART.grassLight, ART.tree]].forEach(([x, y, d, light, dark]) => { pixelPolygon(g, [[x - 5, y], [x - 4, y - 10], [x + 4, y - 10], [x + 6, y]], dark); pixelPolygon(g, d > 0 ? [[x, y - 10], [x + 4, y - 10], [x + 6, y], [x + 1, y]] : [[x, y - 10], [x - 4, y - 10], [x - 5, y], [x - 1, y]], light); pixelDisc(g, x, y - 13, 3, ART.timber); paint(g, ART.pathLight, x + (d > 0 ? 0 : -2), y - 14, 3, 4); pixelLine(g, x + d * 4, y - 6, x + d * 9, y - 5, light); });
      drawCrate(g, 142, 178, 15, 10); pixelLine(g, 236, 186, 252, 160, ART.pathLight);
    }

    // La cour de la forteresse. day : au matin, les chariots que l'on charge; sinon la nuit, les réfugiés autour des braseros.
    function drawCourtyardArt(g, day = false) {
      if (day) { bandSky(g, [ART.blue, ART.blueLight, ART.fog, ART.cloak, ART.moon], 96); pixelDisc(g, 74, 74, 9, ART.hot); } else drawNightSky(g);
      const wall = day ? ART.stoneLight : ART.stone, shade = day ? ART.stone : ART.stoneDark, joint = day ? ART.stone : ART.stoneDark;
      // Rempart du fond, chemin de ronde, donjon.
      paint(g, shade, 0, 78, 320, 62); paint(g, wall, 0, 84, 320, 56); for (let i = 0; i < 27; i++) paint(g, shade, i * 12, 71, 8, 8);
      for (let row = 0; row < 7; row++) for (let col = 0; col < 15; col++) paint(g, joint, col * 23 + row % 2 * 10, 90 + row * 7, 19, 1);
      paint(g, ART.timber, 0, 100, 148, 3); for (let i = 0; i < 8; i++) paint(g, ART.timber, 6 + i * 19, 103, 2, 36); pixelPolygon(g, [[140, 100], [148, 100], [172, 140], [162, 140]], ART.timber);
      paint(g, shade, 192, 26, 92, 114); paint(g, wall, 192, 26, 70, 114); for (let i = 0; i < 8; i++) paint(g, wall, 192 + i * 12, 19, 8, 8); for (let row = 0; row < 14; row++) for (let col = 0; col < 5; col++) paint(g, joint, 194 + col * 18 + row % 2 * 8, 33 + row * 8, 14, 1);
      [[204, 46], [230, 46], [256, 46], [204, 72], [256, 72]].forEach(([x, y], i) => { paint(g, ART.shadow, x, y, 9, 15); paint(g, day ? ART.blueDark : (i % 3 ? ART.window : ART.ember), x + 1, y + 1, 7, 13); paint(g, ART.shadow, x + 4, y + 1, 1, 13); });
      pixelPolygon(g, [[216, 140], [216, 108], [224, 97], [237, 92], [250, 97], [258, 108], [258, 140]], ART.shadow); pixelPolygon(g, [[221, 140], [221, 110], [228, 101], [237, 97], [246, 101], [253, 110], [253, 140]], day ? ART.timber : ART.ember); if (!day) pixelPolygon(g, [[228, 140], [228, 114], [237, 104], [246, 114], [246, 140]], ART.window); else for (let i = 0; i < 4; i++) paint(g, ART.roofDark, 226 + i * 7, 104, 1, 36);
      // Le sol.
      paint(g, day ? ART.path : ART.soil, 0, 138, 320, 62); pixelPolygon(g, [[214, 140], [260, 140], [300, 200], [110, 200]], day ? ART.pathLight : ART.path); for (let i = 0; i < 54; i++) paint(g, i % 3 ? ART.wallDark : (day ? ART.cloak : ART.grassLight), (i * 61) % 318, 142 + (i * 17) % 57, 4 + i % 3, 1);
      const folk = (x, y, s, i) => { const [light, dark] = [[ART.cloak, ART.wallDark], [ART.roofLight, ART.roofDark], [ART.blueLight, ART.blueDark], [ART.grassLight, ART.tree]][i % 4]; paint(g, ART.shadow, x - 5 * s, y, 11 * s, 2); pixelPolygon(g, [[x - 4 * s, y], [x - 3 * s, y - 14 * s], [x + 3 * s, y - 14 * s], [x + 5 * s, y]], dark); pixelPolygon(g, [[x, y - 14 * s], [x + 3 * s, y - 14 * s], [x + 5 * s, y], [x + 1 * s, y]], light); pixelDisc(g, x, y - 17 * s, Math.max(2, 3 * s), ART.timber); paint(g, ART.pathLight, x - 1, y - 18 * s, 3, 4 * s); };
      if (day) {
        drawCaravanWagon(g, 150, 164, 1.05); drawCaravanWagon(g, 236, 176, 1.15); drawCrate(g, 212, 168, 14, 11); drawCrate(g, 206, 184, 17, 13); drawCrate(g, 224, 188, 14, 10); [[202, 162, 1, 0], [140, 176, 1.1, 2], [300, 160, .9, 3]].forEach(([x, y, s, i]) => folk(x, y, s, i));
      } else {
        // Le puits, la paille, les familles serrées.
        paint(g, ART.stoneDark, 278, 152, 30, 16); paint(g, ART.stoneLight, 276, 149, 34, 4); [[279, 128], [305, 128]].forEach(([x, y]) => paint(g, ART.timber, x, y, 2, 22)); pixelPolygon(g, [[272, 130], [293, 118], [314, 130]], ART.roofDark);
        [[150, 166, 1, 0], [160, 168, .8, 1], [142, 170, .7, 2], [196, 160, 1, 3], [206, 161, .75, 0], [186, 163, .7, 1], [262, 180, 1.2, 2], [276, 183, .85, 1], [250, 184, .8, 3], [178, 190, 1.1, 1], [190, 192, .8, 0]].forEach(([x, y, s, i]) => folk(x, y, s, i));
        [[170, 168], [232, 176]].forEach(([x, y]) => { ditherRect(g, ART.ember, x - 14, y + 6, 30, 6); [-4, 5].forEach(d => pixelLine(g, x + d, y + 8, x + d * .4, y, ART.timber)); paint(g, ART.stoneDark, x - 6, y - 2, 13, 5); paint(g, ART.ember, x - 5, y - 3, 11, 2); });
        [[212, 192, 24], [120, 182, 18]].forEach(([x, y, w]) => { pixelPolygon(g, [[x - w / 2, y], [x - w / 3, y - 5], [x + w / 3, y - 6], [x + w / 2, y]], ART.pathLight); for (let i = 0; i < 6; i++) paint(g, ART.moon, x - w / 3 + i * 3, y - 4 + i % 3, 2, 1); });
      }
    }
    const drawDepartureArt = g => drawCourtyardArt(g, true);

    // Un lieu peut changer d'image quand l'histoire y avance : la cour se soulève une fois les caisses ouvertes,
    // et l'on entre dans le pavillon une fois les gargouilles brisées ou Talis en face de soi.
    const ART_AFTER = {
      castle_naerytar: [['naerytar-caisses-chronique', 'uprising']],
      hunting_lodge: [['ex-talis', 'lodge_hall'], ['ex-gargouilles', 'lodge_hall', true]],
      tangled_woods: [['ex-toiles', 'forest', true]]
    };
    function sceneArtKey(roomId) {
      const done = id => gameState.resolvedOptions?.includes(`${roomId}:${id}`);
      const change = (ART_AFTER[roomId] ?? []).find(([id, , onceRead]) => done(id) && !(onceRead && gameState.lastReport));
      return change?.[1] ?? PRESENTATION.scenes[roomId]?.art ?? 'keep';
    }

    const PLACE_ART = { uprising: drawUprisingArt, lodge_hall: drawTalisArt, hoard: drawHoardArt, fungus: drawFungusArt, roper: drawRoperArt, empty_camp: drawEmptyCampArt, courtyard: g => drawCourtyardArt(g), departure: drawDepartureArt,
      mosaic_hall: drawMosaicHallArt, basin: drawBasinArt, snake_temple: drawSnakeTempleArt, ice_village: drawIceVillageArt, ice_ship: drawIceShipArt, ice_victory: drawIceVictoryArt,
      bivouac: drawBivouacArt, altorn: drawAltornArt, webs: drawWebsArt, sunken_temple: drawSunkenTempleArt, dormitory: drawDormitoryArt, prince_chamber: drawPrinceChamberArt, reborn_tree: drawRebornTreeArt };
