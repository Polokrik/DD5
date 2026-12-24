    // ───────────────────────── Scènes manquantes et scènes refaites ─────────────────────────
    // Même grammaire que les autres décors : aplats de la palette ART, plans superposés, puis finition commune
    // (79-finition-des-decors.js). Le bas gauche reste dégagé pour la compagnie.
    const bandSky = (g, colors, height) => colors.forEach((c, i) => paint(g, c, 0, Math.round(i * height / colors.length), 320, Math.ceil(height / colors.length) + 1));

    // Personnage drapé, éclairé d'un côté. h : hauteur; side : 1 si la lumière vient de la droite.
    function drawRobed(g, x, y, h, base, light, dark, { side = 1, hood = true, skin = ART.pathLight, hair = ART.timber, arms = 0 } = {}) {
      const w = Math.round(h * .3), top = y - h;
      pixelPolygon(g, [[x - w * .55, top + h * .28], [x + w * .55, top + h * .28], [x + w, y], [x - w, y]], base);
      pixelPolygon(g, side > 0 ? [[x + w * .1, top + h * .3], [x + w * .55, top + h * .28], [x + w, y], [x + w * .45, y]] : [[x - w * .1, top + h * .3], [x - w * .55, top + h * .28], [x - w, y], [x - w * .45, y]], light);
      pixelLine(g, x, top + h * .4, x - side * w * .2, y - 1, dark);
      const r = Math.max(2, Math.round(h * .13));
      if (hood) {
        pixelDisc(g, x, top + r, r, base); paint(g, dark, x - r + 1, top + r - 1, r * 2 - 1, r + 1); paint(g, skin, x - 1 + side, top + r, 1, 1);
      } else {
        paint(g, skin, x - Math.ceil(r * .4), top + r, Math.max(2, Math.round(r * .8)), r * 2);
        pixelDisc(g, x, top + r, r, hair);
        for (let row = -Math.floor(r * .25); row <= r; row++) { const half = Math.floor(Math.sqrt(r * r - row * row)) - 1; if (half > 0) paint(g, skin, x - half + (side > 0 ? 1 : 0), top + r + row, half * 2, 1); }
        paint(g, dark, x + side * Math.max(1, Math.round(r * .4)), top + r, Math.max(1, Math.round(r / 6)), Math.max(1, Math.round(r / 5)));
      }
      if (arms) { pixelLine(g, x + side * w * .5, top + h * .35, x + side * w * 1.7, top + h * (.35 - .3 * arms), base); pixelLine(g, x + side * w * .5, top + h * .37, x + side * w * 1.7, top + h * (.37 - .3 * arms), light); }
    }

    // Grand dragon assis, tourné vers la gauche. tint : { dark, mid, light, belly, membrane }.
    function drawGreatDragon(g, ox, oy, s, tint, flip = false) {
      const at = points => points.map(([x, y]) => [ox + (flip ? -x : x) * s, oy + y * s]);
      const shape = (points, color) => pixelPolygon(g, at(points), color);
      shape([[54, 40], [46, 12], [28, -14], [50, -5], [64, -20], [67, 8], [64, 32]], tint.dark);
      shape([[88, 64], [104, 71], [120, 67], [133, 56], [139, 59], [127, 74], [106, 82], [84, 80]], tint.mid);
      shape([[133, 56], [144, 48], [142, 62]], tint.light);
      shape([[48, 46], [62, 37], [80, 41], [92, 56], [94, 72], [84, 80], [58, 80], [46, 66]], tint.mid);
      shape([[62, 37], [80, 41], [92, 56], [84, 54], [70, 45]], tint.light);
      shape([[50, 52], [40, 40], [33, 26], [29, 15], [37, 9], [43, 20], [51, 32], [64, 42]], tint.mid);
      shape([[37, 9], [43, 20], [51, 32], [64, 42], [58, 42], [46, 31], [39, 20]], tint.light);
      shape([[50, 52], [42, 42], [35, 28], [39, 27], [47, 39], [57, 50], [60, 66], [50, 68]], tint.belly);
      shape([[60, 42], [67, 14], [58, -18], [80, -2], [99, -14], [103, 12], [122, 10], [109, 33], [116, 48], [90, 46], [74, 51]], tint.membrane);
      [[58, -18], [99, -14], [122, 10], [116, 48]].forEach(([x, y]) => { const [[x1, y1], [x2, y2]] = at([[65, 42], [x, y]]); pixelLine(g, x1, y1, x2, y2, tint.light); pixelLine(g, x1, y1 + 1, x2, y2 + 1, tint.dark); });
      shape([[52, 63], [45, 78], [38, 85], [55, 85], [61, 70]], tint.mid);
      shape([[73, 61], [87, 63], [91, 78], [96, 85], [75, 85], [69, 72]], tint.light);
      shape([[33, 8], [45, 0], [39, 11]], tint.belly); shape([[29, 7], [38, -3], [35, 9]], tint.belly);
      shape([[37, 8], [30, 5], [20, 8], [9, 14], [8, 19], [18, 20], [27, 21], [35, 20], [39, 15]], tint.mid);
      shape([[37, 8], [30, 5], [20, 8], [12, 12], [24, 12], [36, 13]], tint.light);
      shape([[12, 21], [26, 22], [34, 21], [30, 27], [18, 26]], tint.dark);
      for (let i = 0; i < 5; i++) shape([[40 + i * 5, 14 + i * 6], [46 + i * 5, 11 + i * 6], [44 + i * 5, 19 + i * 6]], tint.belly);
      const [[ex, ey]] = at([[26, 13]]); paint(g, ART.hot, ex, ey, Math.max(1, 2 * s), Math.max(1, 1.4 * s));
      const [[tx, ty]] = at([[14, 20]]); for (let i = 0; i < 4; i++) paint(g, ART.moon, tx + (flip ? -1 : 1) * i * 4 * s, ty, 1, Math.max(1, 2 * s));
    }

    // Rue de Verdure : deux rangées de maisons posées au sol, la rue fuit vers la forteresse.
    function drawStreetArt(g) {
      drawNightSky(g); paint(g, ART.ridge, 0, 108, 320, 20);
      paint(g, ART.soil, 0, 122, 320, 78);
      drawTower(g, 143, 122, 46, 14); drawTower(g, 163, 122, 38, 12); paint(g, ART.stone, 128, 108, 62, 14); paint(g, ART.stoneDark, 128, 119, 62, 3);
      pixelPolygon(g, [[150, 122], [172, 122], [268, 200], [62, 200]], ART.path);
      pixelPolygon(g, [[157, 122], [168, 122], [214, 200], [120, 200]], ART.pathLight);
      for (let i = 0; i < 46; i++) { const y = 126 + (i * 37 % 72), spread = (y - 122) * 1.2; paint(g, i % 3 ? ART.wallDark : ART.path, 161 - spread + (i * 53 % 100) / 100 * spread * 2, y, 2 + y / 60, 1); }
      const facade = (x, w, base, h, slant, wall, shade, roof, roofShade, seed) => {
        const top = base - h;
        paint(g, wall, x, top, w, h); paint(g, shade, slant > 0 ? x + w - w * .3 : x, top, w * .3, h);
        pixelPolygon(g, [[x - 5, top + 2], [x + w * .5, top - w * .36], [x + w + 5, top + 2]], roof);
        pixelPolygon(g, slant > 0 ? [[x + w * .5, top - w * .36], [x + w + 5, top + 2], [x + w * .62, top + 2]] : [[x + w * .5, top - w * .36], [x - 5, top + 2], [x + w * .38, top + 2]], roofShade);
        for (let i = 0; i < 4; i++) paint(g, ART.roofDark, x + w * .5 - w * .4 * (i + 1) / 5 + 1, top - w * .36 * (1 - (i + 1) / 5) + 2, w * .8 * (i + 1) / 5, 1);
        [0, w - 3].forEach(d => paint(g, ART.timber, x + d, top, 3, h)); paint(g, ART.timber, x, top + h * .46, w, 2);
        pixelLine(g, x + 3, top + h * .46, x + w * .32, top + 2, ART.timber); pixelLine(g, x + w - 4, top + h * .46, x + w * .68, top + 2, ART.timber);
        for (let row = 0; row < 2; row++) for (let col = 0; col < Math.max(1, Math.floor(w / 18)); col++) {
          const wx = x + 8 + col * 17, wy = top + h * (.14 + row * .46), lit = (seed + row * 2 + col) % 3;
          if (wx + 8 > x + w - 4 || (row && col === 0)) continue;
          paint(g, ART.timber, wx - 1, wy - 1, 9, 11); paint(g, lit ? ART.window : ART.shadow, wx, wy, 7, 9); paint(g, ART.timber, wx + 3, wy, 1, 9);
          if (lit) paint(g, ART.hot, wx, wy, 2, 4);
        }
        paint(g, ART.timber, x + 6, base - h * .36, 11, h * .36); paint(g, ART.roofDark, x + 7, base - h * .34, 9, h * .34); paint(g, ART.accent, x + 14, base - h * .18, 1, 2);
        paint(g, ART.stoneDark, x - 2, base - 3, w + 4, 3);
      };
      facade(112, 20, 128, 22, 1, ART.wallDark, ART.timber, ART.roof, ART.roofDark, 1); facade(190, 20, 128, 24, -1, ART.wallDark, ART.timber, ART.roof, ART.roofDark, 0);
      facade(80, 30, 140, 36, 1, ART.wall, ART.wallDark, ART.roofLight, ART.roof, 2); facade(212, 30, 140, 38, -1, ART.wall, ART.wallDark, ART.roofLight, ART.roof, 1);
      facade(30, 48, 160, 58, 1, ART.wallDark, ART.timber, ART.roof, ART.roofDark, 0); facade(244, 50, 162, 60, -1, ART.wall, ART.wallDark, ART.roofLight, ART.roof, 2);
      paint(g, ART.shadow, 0, 60, 14, 140); pixelPolygon(g, [[-4, 60], [6, 48], [26, 66], [14, 66]], ART.roofDark); paint(g, ART.timber, 12, 64, 3, 136);
      paint(g, ART.shadow, 306, 66, 14, 134); pixelPolygon(g, [[324, 66], [314, 52], [294, 70], [306, 70]], ART.roofDark); paint(g, ART.timber, 305, 68, 3, 132);
      // Huit kobolds barrent la rue, la famille est adossée à la porte.
      for (let i = 0; i < 8; i++) { const x = 132 + (i * 17 % 74), y = 146 + (i * 7 % 17); paint(g, ART.shadow, x - 3, y + 1, 7, 1); paint(g, ART.roof, x - 2, y - 7, 4, 7); paint(g, ART.ember, x - 1, y - 11, 4, 4); paint(g, ART.hot, x + 2, y - 10, 1, 1); pixelLine(g, x + 3, y - 3, x + 6, y - 11, ART.stoneLight); }
      [[236, 1.1], [243, .8], [249, .9]].forEach(([x, s], i) => { paint(g, [ART.cloak, ART.blueLight, ART.accent][i], x, 168 - 13 * s, 5, 13 * s); paint(g, ART.moon, x + 1, 168 - 16 * s, 3, 3); });
    }

    // Tournoi d'Elturel : plein jour, le second soleil au-dessus de la ville, les gradins et la lice.
    function drawArenaArt(g) {
      bandSky(g, [ART.blue, '#7f9fa8', ART.blueLight, '#b9b39a', ART.moon], 112);
      pixelDisc(g, 226, 30, 15, ART.moon); pixelDisc(g, 226, 30, 11, '#f7e6b8'); [[226, 6], [226, 54], [202, 30], [250, 30]].forEach(([x, y]) => paint(g, ART.moon, x - 1, y - 1, 3, 3));
      [[30, 24], [60, 28], [96, 20], [278, 44]].forEach(([x, y], i) => { pixelDisc(g, x, y, 6 + i % 2 * 2, '#d8d3bd'); pixelDisc(g, x + 9, y + 2, 5, '#d8d3bd'); paint(g, ART.blueLight, x - 6, y + 6, 24, 2); });
      pixelPolygon(g, [[0, 92], [40, 74], [92, 86], [140, 70], [320, 78], [320, 112], [0, 112]], '#8f9c93');
      for (let i = 0; i < 13; i++) { const x = 118 + i * 16, h = 18 + (i * 13 % 26); paint(g, i % 2 ? ART.wall : ART.stoneLight, x, 104 - h, 12, h); pixelPolygon(g, [[x - 2, 104 - h], [x + 6, 96 - h], [x + 14, 104 - h]], i % 3 ? ART.roofLight : ART.roof); paint(g, ART.timber, x + 4, 110 - h, 2, 4); }
      paint(g, ART.stoneLight, 100, 98, 220, 12); for (let x = 100; x < 320; x += 8) paint(g, ART.stoneLight, x, 95, 5, 4); paint(g, ART.stone, 100, 107, 220, 3);
      // Gradins et foule.
      pixelPolygon(g, [[0, 108], [320, 108], [320, 148], [0, 148]], ART.timber);
      for (let row = 0; row < 4; row++) {
        paint(g, row % 2 ? ART.wallDark : ART.roofDark, 0, 112 + row * 9, 320, 9);
        for (let i = 0; i < 62; i++) { const x = i * 5.3 + row * 2.4, k = (i * 7 + row * 5) % 6; paint(g, [ART.roofLight, ART.blue, ART.cloak, ART.grassLight, ART.accent, ART.wall][k], x, 116 + row * 9, 4, 5); paint(g, ART.moon, x + 1, 113 + row * 9, 2, 3); if (k === 3) paint(g, ART.moon, x + 4, 112 + row * 9, 1, 4); }
      }
      [[16, ART.roofLight], [86, ART.blue], [156, ART.accent], [226, ART.roofLight], [296, ART.blue]].forEach(([x, color]) => { paint(g, ART.timber, x, 74, 2, 74); pixelPolygon(g, [[x + 2, 76], [x + 20, 82], [x + 2, 90]], color); paint(g, color, x - 6, 110, 14, 24); pixelPolygon(g, [[x - 6, 134], [x + 8, 134], [x + 1, 140]], color); paint(g, ART.moon, x - 1, 116, 4, 8); });
      paint(g, ART.accent, 0, 146, 320, 3); paint(g, ART.timber, 0, 149, 320, 5); for (let x = 4; x < 320; x += 14) paint(g, ART.wallDark, x, 146, 2, 10);
      paint(g, ART.pathLight, 0, 154, 320, 46); pixelPolygon(g, [[0, 176], [120, 164], [320, 170], [320, 200], [0, 200]], ART.accent);
      for (let i = 0; i < 60; i++) paint(g, i % 2 ? ART.path : ART.moon, (i * 71) % 320, 158 + (i * 29 % 40), 3, 1);
      // Cible, râtelier et finalistes.
      pixelDisc(g, 292, 164, 11, ART.moon); pixelDisc(g, 292, 164, 8, ART.roofLight); pixelDisc(g, 292, 164, 5, ART.moon); pixelDisc(g, 292, 164, 2, ART.roofLight); pixelLine(g, 284, 174, 280, 184, ART.timber); pixelLine(g, 300, 174, 304, 184, ART.timber);
      paint(g, ART.path, 164, 191, 84, 3);
      const fighter = (x, body, light, dir, cap) => {
        [-6, 2].forEach(d => { paint(g, ART.timber, x + d, 176, 5, 15); paint(g, ART.wallDark, x + d + (dir > 0 ? 3 : 0), 176, 2, 15); });
        pixelPolygon(g, [[x - 9, 158], [x + 9, 158], [x + 7, 178], [x - 7, 178]], body); pixelPolygon(g, dir > 0 ? [[x + 3, 158], [x + 9, 158], [x + 7, 178], [x + 2, 178]] : [[x - 3, 158], [x - 9, 158], [x - 7, 178], [x - 2, 178]], light);
        paint(g, ART.accent, x - 8, 173, 16, 2); paint(g, ART.moon, x - 4, 149, 8, 9); paint(g, cap, x - 5, 146, 10, 5); paint(g, ART.shadow, x + dir * 2, 153, 1, 1);
        pixelPolygon(g, [[x + dir * 7, 159], [x + dir * 17, 162], [x + dir * 17, 166], [x + dir * 6, 165]], light); pixelLine(g, x + dir * 17, 166, x + dir * 21, 140, ART.stoneLight); pixelLine(g, x + dir * 18, 166, x + dir * 22, 140, ART.stoneDark); paint(g, ART.accent, x + dir * 17 - 3, 163, 7, 2);
        pixelDisc(g, x - dir * 9, 168, 6, ART.timber); pixelDisc(g, x - dir * 9, 168, 4, cap);
      };
      fighter(182, ART.stoneDark, ART.stoneLight, 1, ART.ember); fighter(232, ART.roof, ART.roofLight, -1, ART.stoneLight);
    }

    function iceHall(g, floor = 150) {
      paint(g, ART.shadow, 0, 0, 320, 200);
      pixelPolygon(g, [[26, 0], [294, 0], [270, floor], [50, floor]], ART.blueDark);
      pixelPolygon(g, [[0, 0], [26, 0], [50, floor], [0, 186]], '#27405a'); pixelPolygon(g, [[320, 0], [294, 0], [270, floor], [320, 186]], '#27405a');
      pixelPolygon(g, [[50, floor], [270, floor], [320, 186], [320, 200], [0, 200], [0, 186]], ART.river);
      for (let i = 0; i < 9; i++) pixelLine(g, 50 + i * 27.5, floor, -80 + i * 60, 200, ART.blueDark);
      [158, 168, 182].forEach(y => paint(g, ART.blue, 40 - (y - floor), y, 240 + (y - floor) * 2, 1));
      for (let y = 16; y < floor; y += 22) for (let x = 54 + (y / 22 % 2) * 14; x < 266; x += 30) { paint(g, '#3f5a76', x, y, 26, 1); paint(g, '#3f5a76', x, y, 1, 18); }
    }
    const icePillar = (g, x, top, base, w) => { paint(g, ART.blue, x, top, w, base - top); paint(g, ART.blueLight, x, top, Math.ceil(w / 3), base - top); paint(g, ART.moon, x, top, 1, base - top); paint(g, ART.blueLight, x - 3, top, w + 6, 4); paint(g, ART.blueLight, x - 3, base - 4, w + 6, 4); paint(g, ART.blueDark, x + w - 2, top + 4, 2, base - top - 8); };

    // Cumulus, la porte de six mètres et les ogres.
    function drawGiantGateArt(g) {
      iceHall(g); icePillar(g, 64, 0, 156, 14); icePillar(g, 262, 0, 156, 14);
      pixelPolygon(g, [[112, 152], [112, 36], [136, 14], [204, 14], [228, 36], [228, 152]], ART.blueLight);
      pixelPolygon(g, [[118, 152], [118, 40], [139, 20], [201, 20], [222, 40], [222, 152]], ART.timber);
      [122, 139, 156, 173, 190, 207].forEach((x, i) => paint(g, i % 2 ? ART.wallDark : ART.roofDark, x, 30, 15, 122));
      paint(g, ART.shadow, 169, 20, 2, 132); [48, 92, 134].forEach(y => { paint(g, ART.stoneDark, 118, y, 104, 6); paint(g, ART.stoneLight, 118, y, 104, 1); for (let x = 122; x < 220; x += 12) paint(g, ART.stoneLight, x, y + 2, 2, 2); });
      pixelDisc(g, 158, 104, 6, ART.accent); pixelDisc(g, 158, 104, 3, ART.wallDark); pixelDisc(g, 182, 104, 6, ART.accent); pixelDisc(g, 182, 104, 3, ART.wallDark);
      const ogre = (x, base, s, dir) => {
        paint(g, ART.shadow, x - 16 * s, base - 1, 32 * s, 3); [-9, 3].forEach(d => paint(g, ART.path, x + d * s, base - 16 * s, 7 * s, 16 * s));
        pixelPolygon(g, [[x - 14 * s, base - 14 * s], [x - 16 * s, base - 40 * s], [x - 8 * s, base - 48 * s], [x + 8 * s, base - 48 * s], [x + 16 * s, base - 40 * s], [x + 14 * s, base - 14 * s]], ART.pathLight);
        pixelPolygon(g, [[x + dir * 4 * s, base - 14 * s], [x + dir * 6 * s, base - 47 * s], [x + dir * 16 * s, base - 40 * s], [x + dir * 14 * s, base - 14 * s]], ART.accent);
        paint(g, ART.roof, x - 14 * s, base - 22 * s, 28 * s, 9 * s); pixelDisc(g, x + dir * 2, base - 52 * s, Math.round(7 * s), ART.pathLight); paint(g, ART.shadow, x + dir * 4 * s, base - 54 * s, 2, 2); paint(g, ART.moon, x + dir * 3 * s, base - 47 * s, 1, 3); paint(g, ART.moon, x + dir * 7 * s, base - 47 * s, 1, 3);
        pixelPolygon(g, [[x - dir * 14 * s, base - 40 * s], [x - dir * 21 * s, base - 18 * s], [x - dir * 15 * s, base - 16 * s], [x - dir * 9 * s, base - 34 * s]], ART.path);
        pixelPolygon(g, [[x - dir * 20 * s, base - 20 * s], [x - dir * 28 * s, base - 50 * s], [x - dir * 22 * s, base - 53 * s], [x - dir * 15 * s, base - 18 * s]], ART.timber);
      };
      ogre(244, 172, 1.15, -1); ogre(286, 184, 1.3, -1);
    }

    // Cumulus, la chambre des commandes : les runes naines et la présence d'Eskarotha.
    function drawRuneChamberArt(g) {
      iceHall(g, 146);
      pixelPolygon(g, [[96, 130], [96, 52], [118, 24], [160, 12], [202, 24], [224, 52], [224, 130]], ART.blueLight);
      pixelPolygon(g, [[101, 127], [101, 54], [121, 28], [160, 17], [199, 28], [219, 54], [219, 127]], ART.blue);
      paint(g, '#7f9fa8', 102, 84, 116, 22); paint(g, ART.blueLight, 102, 100, 116, 27);
      [[118, 92, 9], [134, 96, 12], [156, 100, 9], [176, 94, 13], [200, 98, 10]].forEach(([x, y, r]) => { pixelDisc(g, x, y, r, '#c7d1cc'); paint(g, ART.blueLight, x - r, y + r - 4, r * 2, 3); });
      paint(g, ART.blueLight, 102, 112, 117, 15); [140, 180].forEach(x => paint(g, ART.blueDark, x, 20, 2, 107)); paint(g, ART.blueDark, 101, 72, 118, 2);
      icePillar(g, 72, 0, 150, 12); icePillar(g, 236, 0, 150, 12);
      // Runes : traits droits et anguleux, sans imiter une écriture réelle.
      const rune = (x, y, s, seed) => { const c = seed % 3 ? '#bfe6e2' : ART.hot; paint(g, c, x, y, 1, 8 * s); [[0, 0, 4, 3], [0, 4, 4, 1], [0, 5, 4, 8], [4, 0, 4, 8], [0, 3, 4, 5]].forEach(([a, b, d, e], i) => { if ((seed >> i) & 1) pixelLine(g, x + a * s, y + b * s, x + d * s, y + e * s, c); }); };
      for (let i = 0; i < 15; i++) { const a = Math.PI * (1.04 + i * .0657), x = 160 + Math.cos(a) * 92, y = 118 + Math.sin(a) * 92; rune(Math.round(x) - 2, Math.round(y) - 4, 1, i * 7 + 5); }
      for (let i = 0; i < 9; i++) rune(116 + i * 10, 134 + (i % 2) * 3, 1, i * 11 + 3);
      // Eskarotha : une robe et une chevelure de lumière, bras ouverts, qui se défont vers le bas.
      const veil = '#a9c9cc', gleam = '#c7d1cc';
      pixelPolygon(g, [[154, 40], [148, 50], [143, 74], [147, 96], [152, 78], [154, 60], [166, 60], [168, 78], [173, 96], [177, 74], [172, 50], [166, 40], [160, 36]], ART.blueLight);
      pixelPolygon(g, [[153, 64], [167, 64], [171, 84], [178, 104], [142, 104], [149, 84]], veil); pixelPolygon(g, [[160, 64], [167, 64], [171, 84], [178, 104], [163, 104]], gleam);
      pixelPolygon(g, [[153, 65], [136, 78], [124, 74], [122, 78], [136, 84], [152, 75]], veil); pixelPolygon(g, [[167, 65], [184, 78], [196, 74], [198, 78], [184, 84], [168, 75]], gleam);
      paint(g, veil, 158, 58, 5, 7); pixelPolygon(g, [[155, 46], [160, 42], [165, 46], [165, 54], [160, 60], [155, 54]], gleam); paint(g, ART.blue, 157, 51, 2, 1); paint(g, ART.blue, 162, 51, 2, 1); paint(g, veil, 160, 52, 1, 3);
      for (let y = 104; y < 134; y++) for (let x = 142 - (y - 104) / 3; x < 178 + (y - 104) / 3; x += 2) if ((x + y) % 2 < 1 && noiseAt(x, y) > (y - 104) / 32) paint(g, x > 160 ? gleam : veil, x, y, 1, 1);
      pixelPolygon(g, [[132, 160], [188, 160], [198, 176], [122, 176]], ART.blueLight); pixelPolygon(g, [[138, 162], [182, 162], [188, 172], [132, 172]], ART.blueDark); for (let i = 0; i < 5; i++) rune(141 + i * 9, 164, .8, i * 5 + 9);
    }

    // Cumulus, l'assaut : Rezmir, deux mages rouges et la gargouille.
    function drawAssaultArt(g) {
      iceHall(g, 144); [60, 104, 204, 250].forEach((x, i) => icePillar(g, x, 0, i % 3 ? 148 : 160, i % 3 ? 10 : 14));
      paint(g, '#3b2f45', 124, 26, 72, 112); paint(g, ART.roof, 128, 30, 64, 104); pixelPolygon(g, [[128, 134], [192, 134], [160, 146]], ART.roof);
      [['#2b2430', -20], [ART.blue, -10], [ART.grassLight, 0], [ART.roofLight, 10], [ART.moon, 20]].forEach(([color, dx]) => { pixelLine(g, 160 + dx * .3, 96, 160 + dx, 58, color); pixelLine(g, 161 + dx * .3, 96, 161 + dx, 58, color); pixelDisc(g, 160 + dx, 55, 4, color); });
      pixelPolygon(g, [[150, 92], [170, 92], [176, 118], [160, 128], [144, 118]], ART.roofDark);
      pixelPolygon(g, [[116, 144], [204, 144], [214, 156], [106, 156]], ART.blueLight); paint(g, ART.blue, 106, 156, 108, 5);
      // Rezmir : armure noire, cape, silhouette demi-draconique sans détail de genre.
      pixelPolygon(g, [[146, 104], [174, 104], [186, 154], [134, 154]], '#2b2430'); pixelPolygon(g, [[163, 104], [174, 104], [186, 154], [172, 154]], '#4a3b52'); paint(g, ART.stoneDark, 150, 112, 20, 18); paint(g, ART.stoneLight, 164, 112, 4, 18); paint(g, ART.accent, 150, 130, 20, 2);
      pixelPolygon(g, [[151, 106], [148, 92], [154, 84], [167, 85], [179, 90], [182, 95], [180, 99], [169, 101], [167, 106]], '#2b2430'); pixelPolygon(g, [[154, 88], [146, 78], [158, 86]], ART.stoneLight); pixelPolygon(g, [[160, 87], [156, 74], [165, 87]], ART.stoneLight); paint(g, '#a8d070', 163, 90, 3, 2); paint(g, '#4a3b52', 170, 97, 11, 1); paint(g, ART.stoneLight, 175, 98, 1, 2); paint(g, ART.stoneLight, 179, 98, 1, 2);
      pixelLine(g, 178, 122, 208, 96, ART.stoneLight); pixelLine(g, 178, 123, 208, 97, '#a8d070'); pixelLine(g, 179, 124, 208, 98, ART.stoneDark);
      drawRobed(g, 118, 166, 42, '#7a2d33', '#a8443f', '#41202a', { arms: 1, side: 1 }); drawRobed(g, 226, 170, 44, '#7a2d33', '#a8443f', '#41202a', { arms: 1, side: -1 });
      [[138, 122], [204, 126]].forEach(([x, y]) => { pixelDisc(g, x, y, 5, ART.flame); pixelDisc(g, x, y, 3, ART.hot); });
      // Gargouille sur un socle.
      paint(g, ART.stoneDark, 272, 142, 32, 36); paint(g, ART.stone, 268, 138, 40, 5); pixelPolygon(g, [[278, 138], [274, 116], [286, 106], [298, 112], [302, 138]], ART.stone); pixelPolygon(g, [[290, 116], [304, 88], [316, 100], [312, 122], [300, 128]], ART.stoneDark); pixelPolygon(g, [[280, 114], [262, 92], [256, 110], [268, 126]], ART.stoneDark); pixelDisc(g, 283, 106, 6, ART.stoneLight); paint(g, ART.ember, 280, 105, 2, 2); pixelPolygon(g, [[279, 101], [276, 94], [283, 100]], ART.stoneLight);
    }

    // Tanière de Neronvein : le dragon vert, son trésor, la brume et le Dragophone.
    function drawDragonLairArt(g) {
      const cave = '#1b2f2e', moss = '#2b4a3c';
      paint(g, cave, 0, 0, 320, 200); pixelPolygon(g, [[20, 200], [34, 92], [70, 38], [128, 14], [214, 10], [276, 34], [304, 96], [312, 200]], '#27433f');
      pixelPolygon(g, [[60, 200], [76, 104], [112, 58], [168, 36], [230, 46], [272, 96], [286, 200]], '#35564c');
      pixelPolygon(g, [[150, 0], [184, 0], [236, 150], [128, 150]], '#46695a'); pixelPolygon(g, [[160, 0], [176, 0], [208, 150], [156, 150]], '#5c7d64');
      [[44, 0, 40], [66, 0, 58], [98, 0, 30], [124, 0, 44], [214, 0, 36], [246, 0, 62], [276, 0, 44], [300, 0, 74]].forEach(([x, y, h]) => { pixelPolygon(g, [[x - 9, y], [x + 9, y], [x, h]], cave); pixelLine(g, x + 5, y, x, h - 4, moss); });
      for (let i = 0; i < 9; i++) { let x = 60 + i * 25, y = 24 + (i * 17 % 30); for (let k = 0; k < 5; k++) { const nx = x + (i % 2 ? 6 : -5), ny = y + 12; pixelLine(g, x, y, nx, ny, ART.bark); x = nx; y = ny; } }
      paint(g, moss, 0, 158, 320, 42); pixelPolygon(g, [[0, 168], [90, 158], [230, 160], [320, 152], [320, 200], [0, 200]], '#35564c');
      // Trésor.
      pixelPolygon(g, [[150, 178], [176, 158], [206, 148], [250, 142], [292, 152], [320, 160], [320, 186], [150, 186]], ART.accent); pixelPolygon(g, [[176, 160], [206, 150], [250, 143], [236, 158], [198, 168]], ART.hot);
      for (let i = 0; i < 90; i++) { const x = 156 + (i * 47 % 162), y = 158 + (i * 13 % 26); paint(g, [ART.moon, ART.path, ART.flame, ART.hot][i % 4], x, y, 2, 1); }
      drawGreatDragon(g, 134, 72, 1.12, { dark: '#22463a', mid: '#3f7350', light: '#6f9f63', belly: '#b3b27a', membrane: '#5f7a48' });
      pixelPolygon(g, [[196, 178], [226, 164], [262, 166], [300, 174], [320, 172], [320, 190], [196, 190]], ART.accent); for (let i = 0; i < 40; i++) paint(g, i % 2 ? ART.hot : ART.path, 200 + (i * 37 % 118), 170 + (i * 11 % 18), 2, 1);
      // Neronvein devant la bête, puis la brume.
      drawRobed(g, 128, 172, 40, '#4c5f4a', '#7f8f5f', '#22332c', { arms: .8, side: -1, hood: false, skin: ART.moon }); pixelPolygon(g, [[122, 134], [128, 128], [135, 134], [128, 137]], ART.moon); pixelLine(g, 114, 152, 104, 128, ART.stoneLight);
      [[20, 176, 70], [96, 184, 90], [230, 190, 80]].forEach(([x, y, w]) => { for (let i = 0; i < w; i += 2) paint(g, '#6f9063', x + i, y + (i / 2 % 3), 1, 1); });
      [[44, 200, 34], [300, 200, 44]].forEach(([x, y, h]) => { pixelPolygon(g, [[x - 14, y], [x + 14, y], [x + 2, y - h]], cave); pixelLine(g, x + 9, y, x + 2, y - h + 4, moss); });
    }

    // Appartements de Mondath, sous la montagne.
    function drawMondathArt(g) {
      paint(g, ART.shadow, 0, 0, 320, 200); pixelPolygon(g, [[14, 0], [306, 0], [282, 142], [38, 142]], ART.stoneDark);
      for (let y = 8; y < 142; y += 16) for (let x = 24 + (y / 8 % 4) * 5; x < 296; x += 26) { paint(g, ART.ridge, x, y, 22, 1); paint(g, ART.ridge, x, y, 1, 14); if ((x * 7 + y) % 5 < 2) paint(g, ART.stone, x + 2, y + 2, 19, 12); }
      pixelPolygon(g, [[38, 142], [282, 142], [320, 182], [320, 200], [0, 200], [0, 182]], ART.wallDark); for (let i = 0; i < 9; i++) pixelLine(g, 38 + i * 30, 142, -40 + i * 50, 200, ART.timber);
      paint(g, ART.accent, 124, 18, 74, 3); paint(g, '#452756', 128, 20, 66, 88); paint(g, '#5d3a70', 134, 24, 54, 80); pixelPolygon(g, [[128, 108], [194, 108], [161, 120]], '#452756');
      [[ART.stoneLight, -18], [ART.blue, -9], [ART.grassLight, 0], [ART.roofLight, 9], [ART.shadow, 18]].forEach(([c, dx]) => { pixelLine(g, 161 + dx * .3, 84, 161 + dx, 50, c); pixelLine(g, 162 + dx * .3, 84, 162 + dx, 50, c); pixelDisc(g, 161 + dx, 46, 4, c); }); pixelPolygon(g, [[150, 82], [172, 82], [168, 98], [161, 102], [154, 98]], ART.accent);
      // Table, carte et ordre de transport.
      pixelPolygon(g, [[126, 142], [232, 142], [250, 158], [108, 158]], ART.wall); paint(g, ART.timber, 108, 158, 142, 5); [[114, 163], [240, 163]].forEach(([x, y]) => paint(g, ART.timber, x, y, 6, 22));
      pixelPolygon(g, [[142, 144], [192, 144], [198, 154], [136, 154]], ART.moon); pixelLine(g, 146, 152, 168, 146, ART.roofLight); pixelLine(g, 168, 146, 188, 150, ART.roofLight); paint(g, ART.roofLight, 186, 149, 3, 3); paint(g, ART.blue, 176, 145, 8, 2);
      pixelPolygon(g, [[204, 146], [222, 146], [226, 154], [206, 154]], ART.moon); [148, 150, 152].forEach(y => paint(g, ART.wallDark, 208, y, 12, 1)); pixelDisc(g, 222, 153, 2, ART.roofLight);
      paint(g, ART.accent, 124, 130, 4, 14); pixelDisc(g, 126, 127, 3, ART.flame); paint(g, ART.hot, 125, 124, 2, 4);
      // Lit, coffre, porte dérobée.
      paint(g, ART.timber, 244, 116, 58, 34); paint(g, ART.roof, 248, 124, 50, 20); paint(g, ART.roofLight, 248, 124, 50, 5); paint(g, ART.moon, 284, 118, 14, 9);
      paint(g, ART.timber, 60, 134, 40, 22); paint(g, ART.wallDark, 62, 136, 36, 18); paint(g, ART.accent, 60, 142, 40, 2); paint(g, ART.hot, 78, 142, 4, 5); [66, 74, 82, 90].forEach(x => paint(g, ART.hot, x, 132, 3, 2));
      pixelPolygon(g, [[62, 126], [62, 70], [76, 56], [90, 70], [90, 126]], ART.shadow); pixelPolygon(g, [[66, 126], [66, 72], [76, 61], [86, 72], [86, 126]], ART.night);
    }

    // Waterdeep au couchant, vue depuis la route.
    function drawWaterdeepArt(g) {
      bandSky(g, [ART.sky, ART.dusk, ART.haze, ART.glow, '#d59a63'], 104); pixelDisc(g, 74, 92, 14, ART.hot); pixelDisc(g, 74, 92, 11, ART.moon);
      [[150, 34], [190, 28], [36, 44]].forEach(([x, y], i) => { [0, 12, 22].forEach((d, k) => pixelDisc(g, x + d, y + k % 2 * 2, 6 - k, i ? ART.smokeLight : ART.haze)); });
      paint(g, ART.river, 0, 102, 320, 98); for (let i = 0; i < 40; i++) { const y = 104 + (i * 17 % 60); paint(g, i % 3 ? ART.ember : ART.window, 74 - y * .1 + (i * 23 % 34) - 17, y, 9 - i % 4, 1); }
      for (let i = 0; i < 44; i++) paint(g, i % 2 ? ART.blue : ART.blueDark, (i * 57) % 200, 106 + (i * 19 % 62), 7, 1);
      pixelPolygon(g, [[118, 112], [140, 96], [158, 74], [186, 62], [214, 44], [238, 50], [262, 40], [320, 52], [320, 140], [118, 140]], ART.ridge);
      for (let row = 0; row < 5; row++) for (let i = 0; i < 14; i++) {
        const x = 136 + i * 14 + (row % 2) * 6, base = 88 + row * 12 - Math.min(26, i * 3.2) * (1 - row / 5), h = 12 + (i * 11 + row * 7) % 12;
        if (x < 146 - row * 7 + (4 - row) * 11) continue;
        paint(g, (i + row) % 2 ? ART.wall : ART.wallDark, x, base - h, 11, h + 8); pixelPolygon(g, [[x - 1, base - h], [x + 5, base - h - 7], [x + 12, base - h]], (i + row) % 3 ? ART.roof : ART.roofLight); paint(g, (i * 3 + row) % 4 ? ART.window : ART.shadow, x + 3, base - h + 4, 2, 3); paint(g, ART.window, x + 7, base - h + 9, 2, 3);
      }
      // Palais sur la hauteur.
      paint(g, ART.stoneLight, 226, 34, 40, 26); drawTower(g, 220, 60, 42, 10); drawTower(g, 262, 60, 46, 10); drawTower(g, 240, 40, 30, 12); pixelPolygon(g, [[238, 10], [246, -2], [254, 10]], ART.blue); paint(g, ART.window, 244, 18, 3, 5);
      paint(g, ART.stone, 112, 134, 208, 16); for (let x = 112; x < 320; x += 8) paint(g, ART.stone, x, 131, 5, 4); paint(g, ART.stoneLight, 112, 134, 208, 2); [150, 214, 292].forEach(x => drawTower(g, x, 150, 30, 13));
      pixelPolygon(g, [[178, 150], [178, 138], [185, 132], [192, 138], [192, 150]], ART.shadow);
      pixelPolygon(g, [[0, 178], [60, 166], [130, 154], [320, 148], [320, 200], [0, 200]], ART.grass); pixelPolygon(g, [[176, 150], [194, 150], [190, 168], [150, 200], [70, 200], [150, 172]], ART.path); pixelPolygon(g, [[182, 150], [190, 150], [182, 168], [124, 200], [96, 200], [160, 172]], ART.pathLight);
      [[40, 118], [22, 126], [98, 122]].forEach(([x, y], i) => { pixelPolygon(g, [[x - 9, y], [x + 9, y], [x + 6, y + 4], [x - 6, y + 4]], ART.timber); paint(g, ART.timber, x, y - 16, 1, 16); pixelPolygon(g, [[x + 1, y - 15], [x + 9 - i, y - 7], [x + 1, y - 2]], ART.moon); });
      // Le corbeau de Leosin.
      pixelPolygon(g, [[236, 176], [244, 168], [254, 170], [262, 180], [250, 182]], ART.shadow); pixelPolygon(g, [[236, 176], [229, 175], [236, 173]], ART.accent); paint(g, ART.moon, 239, 172, 1, 1); pixelPolygon(g, [[248, 172], [272, 160], [264, 178]], ART.night); paint(g, ART.moon, 246, 183, 6, 3); drawPine(g, 300, 200, 46); drawPine(g, 280, 204, 34);
    }

    // L'invitation : une lettre au sceau rouge, un mage rouge près de la fenêtre.
    function drawThayArt(g) {
      paint(g, '#2a2430', 0, 0, 320, 200); paint(g, ART.roofDark, 18, 0, 284, 140);
      for (let x = 26; x < 300; x += 22) { paint(g, '#3a3040', x, 0, 2, 140); paint(g, ART.timber, x + 2, 0, 1, 140); } paint(g, ART.timber, 18, 104, 284, 4); paint(g, ART.accent, 18, 103, 284, 1);
      paint(g, ART.timber, 0, 140, 320, 60); for (let i = 0; i < 12; i++) pixelLine(g, 18 + i * 26, 140, -90 + i * 46, 200, ART.roofDark); paint(g, ART.wallDark, 0, 140, 320, 1);
      // Fenêtre sur la nuit de Waterdeep.
      pixelPolygon(g, [[92, 112], [92, 44], [106, 24], [132, 14], [158, 24], [172, 44], [172, 112]], ART.wallDark); pixelPolygon(g, [[97, 108], [97, 46], [109, 29], [132, 19], [155, 29], [167, 46], [167, 108]], ART.night);
      paint(g, ART.sky, 97, 62, 71, 24); paint(g, ART.haze, 97, 80, 71, 10); pixelDisc(g, 150, 42, 7, ART.moon); pixelDisc(g, 147, 40, 7, ART.night); [[108, 44], [120, 34], [136, 50], [114, 58]].forEach(([x, y]) => paint(g, ART.moon, x, y, 1, 1));
      for (let i = 0; i < 9; i++) { const h = 10 + i * 13 % 16; paint(g, ART.shadow, 97 + i * 8, 108 - h, 8, h); paint(g, ART.window, 100 + i * 8, 112 - h, 1, 2); } paint(g, ART.wallDark, 131, 19, 3, 90); paint(g, ART.wallDark, 97, 66, 71, 2);
      // Cheminée, tapis.
      paint(g, ART.stoneDark, 222, 60, 72, 84); paint(g, ART.stone, 216, 54, 84, 8); paint(g, ART.stoneLight, 216, 54, 84, 2); pixelPolygon(g, [[236, 144], [236, 94], [246, 82], [270, 82], [280, 94], [280, 144]], ART.shadow);
      [[246, 26], [256, 38], [266, 28]].forEach(([x, h]) => { pixelPolygon(g, [[x - 7, 142], [x, 142 - h], [x + 7, 142]], ART.ember); pixelPolygon(g, [[x - 4, 142], [x, 146 - h * .8], [x + 4, 142]], ART.flame); pixelPolygon(g, [[x - 2, 142], [x, 144 - h * .45], [x + 2, 142]], ART.hot); }); paint(g, ART.timber, 240, 140, 38, 4);
      pixelPolygon(g, [[96, 164], [276, 164], [310, 196], [66, 196]], '#5a2831'); pixelPolygon(g, [[104, 168], [268, 168], [296, 192], [80, 192]], ART.roof); pixelPolygon(g, [[116, 172], [256, 172], [278, 188], [96, 188]], '#5a2831');
      drawRobed(g, 196, 170, 72, '#7a2d33', '#b0453d', '#41202a', { side: 1, hood: false, skin: ART.moon, hair: ART.moon });
      pixelLine(g, 192, 101, 195, 106, '#7a2d33'); pixelLine(g, 195, 106, 192, 110, '#7a2d33'); paint(g, ART.accent, 187, 119, 18, 2); pixelLine(g, 207, 126, 218, 112, ART.moon); pixelLine(g, 219, 170, 219, 88, ART.timber); pixelDisc(g, 219, 86, 4, ART.roofLight); paint(g, ART.hot, 218, 85, 2, 2);
      // Table basse et lettre.
      pixelPolygon(g, [[116, 152], [168, 152], [176, 162], [108, 162]], ART.wall); paint(g, ART.timber, 108, 162, 68, 4); [[112, 166], [168, 166]].forEach(([x, y]) => paint(g, ART.timber, x, y, 4, 16));
      pixelPolygon(g, [[128, 146], [156, 142], [160, 156], [130, 159]], ART.moon); [147, 150].forEach((y, i) => pixelLine(g, 133, y + 1, 152, y - 2, ART.wallDark)); pixelDisc(g, 147, 153, 3, '#b0453d'); paint(g, ART.hot, 146, 152, 1, 1);
    }

    // Conseil des dragons : cinq formes humaines, des ombres immenses.
    function drawDragonShadowsArt(g) {
      paint(g, ART.shadow, 0, 0, 320, 200); paint(g, ART.stone, 20, 0, 280, 146); for (let y = 6; y < 146; y += 18) for (let x = 24 + (y / 18 % 2) * 16; x < 296; x += 34) { paint(g, ART.stoneDark, x, y, 32, 1); paint(g, ART.stoneDark, x, y, 1, 17); }
      const shade = { dark: '#3b444e', mid: '#3b444e', light: '#3b444e', belly: '#3b444e', membrane: '#46505a' };
      [[22, 44, .64, false], [122, 28, .8, false], [306, 44, .64, true]].forEach(([x, y, s, flip]) => drawGreatDragon(g, x, y, s, shade, flip));
      [0, 296].forEach(x => { paint(g, ART.stoneDark, x, 0, 24, 160); paint(g, ART.stoneLight, x + (x ? 0 : 20), 0, 3, 160); });
      paint(g, ART.wallDark, 0, 146, 320, 54); pixelPolygon(g, [[60, 146], [260, 146], [320, 200], [0, 200]], ART.path); for (let i = 0; i < 9; i++) pixelLine(g, 60 + i * 25, 146, i * 40, 200, ART.wallDark); [154, 166, 182].forEach(y => paint(g, ART.wallDark, 0, y, 320, 1));
      pixelPolygon(g, [[128, 138], [312, 138], [318, 148], [122, 148]], ART.stoneLight); paint(g, ART.stoneDark, 122, 148, 196, 5);
      [[146, '#b98f4a', '#e5c79d', '#6e5530'], [182, '#a45a3c', '#cf8a5c', '#5c3428'], [218, '#8d9298', '#c9ccc8', '#50565d'], [254, '#9a7a3c', '#d2ac78', '#574627'], [290, '#7d5a3a', '#b98a5c', '#46331f']].forEach(([x, base, light, dark], i) => { drawRobed(g, x, 148, i % 2 ? 48 : 52, base, light, dark, { side: x < 220 ? 1 : -1, hood: false, skin: ART.moon, hair: light }); });
      pixelPolygon(g, [[200, 178], [236, 178], [244, 190], [192, 190]], ART.stoneDark); pixelDisc(g, 218, 176, 6, ART.flame); pixelDisc(g, 218, 173, 4, ART.hot); paint(g, ART.accent, 200, 180, 36, 2);
    }

    const EXTRA_ART = { street: drawStreetArt, arena: drawArenaArt, giant_gate: drawGiantGateArt, rune_chamber: drawRuneChamberArt, cumulus_assault: drawAssaultArt,
      dragon_lair: drawDragonLairArt, mondath: drawMondathArt, waterdeep: drawWaterdeepArt, thay: drawThayArt, dragon_audience: drawDragonShadowsArt, ...PLACE_ART };
