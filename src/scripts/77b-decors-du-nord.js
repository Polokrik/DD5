    // ───────────────────────── Décors de Diderius et de la Mer de Glace ─────────────────────────
    // Un lieu, une image : la salle à la mosaïque, le bassin, le temple des serpents, le village, le navire, l'après-dragon.
    // Le bas gauche reste dégagé pour la compagnie. Les fonctions sont appelées depuis PLACE_ART (77-decors-par-lieu.js).
    const KOBOLD = { dark: '#5a3d3a', mid: '#8a5a48', light: '#b9805a' };
    const FROST = { dark: '#5b7384', mid: '#a9bcc0', light: '#dfe6df', membrane: '#7f9fa8' };

    // Kobold : museau pointu, queue, et souvent un panier. raised : lance levée.
    function drawKobold(g, x, y, h, face = 1, load = 'none') {
      const s = h / 16, at = points => points.map(([px, py]) => [x + px * face * s, y + py * s]), shape = (points, color) => pixelPolygon(g, at(points), color);
      shape([[-2, -5], [-7, -2], [-9, 0], [-4, -1], [-1, -4]], KOBOLD.dark);
      shape([[-3, -10], [3, -10], [3, -4], [3, 0], [1, 0], [0, -4], [-1, 0], [-3, 0]], KOBOLD.mid); shape([[1, -10], [3, -10], [3, -4], [1, -4]], KOBOLD.light);
      shape([[-3, -15], [2, -16], [7, -13], [7, -11], [1, -10], [-3, -11]], KOBOLD.mid); shape([[-1, -15], [2, -16], [7, -13], [2, -13]], KOBOLD.light); shape([[-3, -15], [-5, -18], [-1, -15]], KOBOLD.dark);
      const [[ex, ey]] = at([[2, -14]]); paint(g, ART.hot, ex, ey, 1, 1);
      if (load === 'basket') { const [[bx, by]] = at([[-6, -14]]); paint(g, ART.path, Math.min(bx, bx + 5 * s * face), by, 5 * s, 6 * s); paint(g, ART.pathLight, Math.min(bx, bx + 5 * s * face), by, 5 * s, 1); }
      if (load === 'spear') { const [[ax, ay], [bx, by], [cx, cy]] = at([[4, -4], [7, -26], [8, -30]]); pixelLine(g, ax, ay, bx, by, ART.pathLight); pixelLine(g, bx, by, cx, cy, ART.stoneLight); }
    }

    // Crapaud des glaces, assis ou debout.
    function drawIceToad(g, x, y, h, face = 1) {
      const s = h / 24, at = points => points.map(([px, py]) => [x + px * face * s, y + py * s]), shape = (points, color) => pixelPolygon(g, at(points), color);
      shape([[-9, 0], [-11, -9], [-7, -17], [2, -20], [9, -16], [10, -7], [8, 0]], '#4f7480'); shape([[0, -18], [9, -16], [10, -7], [8, 0], [2, 0], [3, -8]], '#7fa3a8');
      shape([[-6, -17], [-5, -23], [0, -24], [2, -19]], '#4f7480'); shape([[3, -19], [5, -24], [10, -22], [9, -16]], '#7fa3a8');
      shape([[-1, -13], [11, -13], [10, -11], [0, -11]], ART.shadow); shape([[1, -10], [9, -10], [7, -1], [2, -1]], '#c3d2cb');
      [[-2, -21], [7, -21]].forEach(([px, py]) => { const [[ex, ey]] = at([[px, py]]); paint(g, ART.hot, ex, ey, 2, 2); paint(g, ART.shadow, ex, ey, 1, 2); });
      shape([[-11, 0], [-6, -4], [-2, 0]], '#4f7480'); shape([[4, 0], [9, -4], [13, 0]], '#7fa3a8');
    }

    // Chasseur de glace : fourrure, capuche ronde, harpon.
    function drawIceHunter(g, x, y, h, face = 1, coat = ART.wallDark, harpoon = true) {
      const s = h / 30, at = points => points.map(([px, py]) => [x + px * face * s, y + py * s]), shape = (points, color) => pixelPolygon(g, at(points), color);
      shape([[-6, -20], [5, -20], [7, -5], [5, 0], [-6, 0], [-8, -5]], coat); shape([[1, -20], [5, -20], [7, -5], [5, 0], [2, 0]], ART.pathLight);
      shape([[-8, -6], [7, -6], [7, -3], [-8, -3]], ART.moon); shape([[-6, -21], [-5, -28], [0, -30], [5, -28], [6, -21]], ART.moon); shape([[-2, -22], [-2, -27], [3, -27], [4, -22]], ART.wallDark);
      const [[ex, ey]] = at([[2, -25]]); paint(g, ART.shadow, ex, ey, 1, 1);
      if (harpoon) { const [[ax, ay], [bx, by]] = at([[9, 0], [9, -36]]); pixelLine(g, ax, ay, bx, by, ART.bark); shape([[7, -35], [9, -42], [11, -35]], ART.stoneLight); shape([[5, -16], [10, -14], [10, -12], [5, -13]], coat); }
    }

    // Diderius : le sol de mosaïque, la porte du nord, les tapisseries, le golem sur son trône.
    function drawMosaicHallArt(g) {
      const clay = '#8f6b52', clayLight = '#b98f6c', clayDark = '#5d4640', knight = '#8399a0', beast = '#a05f4b';
      paint(g, ART.shadow, 0, 0, 320, 200); pixelPolygon(g, [[34, 0], [286, 0], [286, 122], [34, 122]], ART.wallDark);
      for (let row = 0; row < 11; row++) { paint(g, ART.stoneDark, 34, row * 11 + 4, 252, 1); for (let col = 0; col < 10; col++) paint(g, ART.stoneDark, 34 + col * 26 + row % 2 * 13, row * 11 + 4, 1, 11); }
      pixelPolygon(g, [[0, 0], [34, 0], [34, 122], [0, 170]], ART.stoneDark); pixelPolygon(g, [[286, 0], [320, 0], [320, 170], [286, 122]], ART.stoneDark);
      pixelPolygon(g, [[34, 122], [286, 122], [320, 170], [320, 200], [0, 200], [0, 170]], ART.path); paint(g, ART.stoneDark, 34, 119, 252, 4);
      for (let i = 0; i < 6; i++) paint(g, ART.wallDark, 0, 128 + i * i * 2.6, 320, 1); for (let i = 0; i < 13; i++) pixelLine(g, 34 + i * 21, 122, -90 + i * 41, 200, ART.wallDark);
      // Colonnes.
      [[40, 15], [136, 12], [208, 12], [272, 15]].forEach(([x, w]) => { paint(g, ART.stone, x, 0, w, 122); paint(g, ART.stoneLight, x, 0, 3, 122); paint(g, ART.stoneDark, x + w - 3, 0, 3, 122); paint(g, ART.cloak, x - 3, 8, w + 6, 4); paint(g, ART.cloak, x - 3, 117, w + 6, 5); });
      // Porte du nord.
      paint(g, ART.stoneLight, 152, 48, 52, 74); pixelPolygon(g, [[157, 122], [157, 66], [164, 56], [178, 51], [192, 56], [199, 66], [199, 122]], ART.night); paint(g, ART.timber, 159, 68, 18, 54); paint(g, ART.timber, 179, 68, 18, 54); [[161, 72], [181, 72]].forEach(([x, y]) => { for (let i = 0; i < 3; i++) paint(g, ART.bark, x + i * 5, y, 1, 48); paint(g, ART.accent, x, y + 8, 14, 1); paint(g, ART.accent, x, y + 36, 14, 1); }); paint(g, ART.hot, 174, 98, 2, 3); paint(g, ART.hot, 181, 98, 2, 3);
      // Tapisseries : des hommes en toge, la main levée.
      [[62, 26, ART.roof], [98, 26, '#3f5a52']].forEach(([x, w, tone]) => { paint(g, ART.accent, x - 2, 22, w + 4, 2); paint(g, tone, x, 24, w, 70); paint(g, ART.accent, x + 2, 26, 1, 66); paint(g, ART.accent, x + w - 3, 26, 1, 66); for (let i = 0; i < w; i += 3) paint(g, ART.accent, x + i, 94, 1, 4);
        const c = x + w / 2; pixelPolygon(g, [[c - 5, 46], [c + 5, 46], [c + 7, 84], [c - 7, 84]], ART.pathLight); pixelDisc(g, c, 40, 3, ART.moon); pixelLine(g, c + 4, 48, c + 9, 34, ART.moon); pixelLine(g, c + 5, 48, c + 10, 34, ART.moon); for (let i = 0; i < 4; i++) pixelLine(g, c - 3 + i * 2, 50, c - 4 + i * 3, 82, ART.path); });
      // Le trône et son golem.
      pixelPolygon(g, [[216, 122], [216, 30], [226, 20], [262, 20], [272, 30], [272, 122]], ART.stoneDark); pixelPolygon(g, [[220, 122], [220, 34], [228, 25], [260, 25], [268, 34], [268, 122]], ART.stone); paint(g, ART.accent, 222, 34, 1, 60); paint(g, ART.accent, 265, 34, 1, 60);
      pixelPolygon(g, [[226, 112], [222, 74], [228, 58], [260, 58], [266, 74], [262, 112]], clay); pixelPolygon(g, [[226, 112], [222, 74], [228, 58], [238, 58], [234, 112]], clayLight); pixelPolygon(g, [[234, 56], [235, 38], [244, 32], [253, 38], [254, 56]], clay); pixelPolygon(g, [[234, 56], [235, 38], [244, 32], [240, 56]], clayLight);
      paint(g, ART.shadow, 238, 43, 4, 2); paint(g, ART.shadow, 247, 43, 4, 2); paint(g, ART.hot, 239, 43, 2, 1); paint(g, ART.hot, 248, 43, 2, 1); paint(g, clayDark, 240, 50, 9, 1);
      pixelPolygon(g, [[216, 74], [226, 64], [232, 72], [226, 100], [214, 100]], clay); pixelPolygon(g, [[256, 72], [262, 64], [272, 74], [274, 100], [262, 100]], clayDark); paint(g, ART.cloak, 210, 98, 18, 5); paint(g, ART.cloak, 260, 98, 18, 5);
      pixelPolygon(g, [[226, 108], [242, 108], [242, 134], [226, 134]], clay); pixelPolygon(g, [[246, 108], [262, 108], [262, 134], [246, 134]], clayDark); paint(g, clayLight, 226, 108, 3, 26); [[230, 80], [240, 92], [250, 76], [236, 66]].forEach(([x, y]) => pixelLine(g, x, y, x + 5, y + 7, clayDark));
      paint(g, ART.stoneDark, 208, 132, 72, 6); paint(g, ART.stoneLight, 208, 132, 72, 1); [[216, 136], [222, 137], [270, 136]].forEach(([x, y]) => paint(g, ART.hot, x, y, 3, 1));
      // La mosaïque, en ovale couché sur le sol.
      const oval = (rx, ry, color) => { for (let row = -ry; row <= ry; row++) { const half = Math.floor(rx * Math.sqrt(1 - row * row / (ry * ry))); paint(g, color, 196 - half, 166 + row, half * 2, 1); } };
      oval(100, 27, ART.stoneDark); oval(97, 25, ART.accent); oval(92, 23, ART.blueDark); oval(88, 21, ART.moon);
      const rider = points => pixelPolygon(g, points, knight), monster = points => pixelPolygon(g, points, beast);
      // Le chevalier : cheval cabré, lance tendue.
      rider([[126, 176], [130, 164], [142, 160], [158, 160], [166, 152], [172, 154], [170, 160], [162, 164], [160, 170], [164, 178], [158, 178], [152, 170], [140, 171], [134, 180], [128, 180]]); pixelPolygon(g, [[144, 161], [144, 151], [148, 147], [153, 149], [154, 161]], ART.blue); paint(g, ART.stoneDark, 147, 146, 6, 5); pixelLine(g, 146, 156, 196, 160, ART.timber); pixelLine(g, 146, 157, 196, 161, ART.timber); pixelPolygon(g, [[194, 158], [203, 161], [194, 163]], ART.stoneDark);
      // La chimère : lion, chèvre et dragon, la queue en serpent.
      monster([[214, 178], [218, 166], [226, 160], [250, 160], [260, 166], [264, 178], [257, 178], [252, 171], [230, 172], [222, 180]]); pixelDisc(g, 217, 160, 7, ART.flame); pixelDisc(g, 217, 160, 5, beast); monster([[212, 160], [206, 163], [213, 165]]); pixelPolygon(g, [[230, 161], [231, 151], [227, 146], [234, 147], [240, 150], [239, 161]], ART.wallDark); pixelLine(g, 233, 147, 240, 142, ART.timber); pixelPolygon(g, [[244, 161], [246, 151], [240, 149], [247, 145], [254, 149], [252, 161]], ART.grass); pixelLine(g, 262, 168, 272, 160, ART.grass); pixelLine(g, 272, 160, 278, 164, ART.grass); pixelLine(g, 262, 169, 272, 161, ART.grass);
      [[216, 159], [232, 150], [245, 149]].forEach(([x, y]) => paint(g, ART.shadow, x, y, 1, 1));
      // Tesselles : joints fins, quelques pierres manquantes.
      for (let y = 142; y < 192; y += 3) for (let x = 104 + (y % 2) * 2; x < 290; x += 5) { const dx = (x - 196) / 96, dy = (y - 166) / 24; if (dx * dx + dy * dy < 1 && noiseAt(x, y) > .55) paint(g, noiseAt(y, x) > .5 ? ART.path : ART.cloak, x, y, 1, 1); }
    }

    // Le bassin de divination : une cuve ronde et vide, le tombeau dans l'alcôve, un corps et des flèches.
    function drawBasinArt(g) {
      const stain = '#5d3f45';
      paint(g, ART.shadow, 0, 0, 320, 200); pixelPolygon(g, [[26, 128], [26, 60], [60, 26], [118, 8], [204, 8], [262, 26], [296, 60], [296, 128]], ART.ridge);
      for (let i = 0; i < 9; i++) pixelLine(g, 160, 2, 26 + i * 34, 128, ART.shadow); for (let row = 0; row < 5; row++) paint(g, ART.shadow, 26, 52 + row * 16, 270, 1);
      pixelPolygon(g, [[0, 150], [26, 126], [296, 126], [320, 150], [320, 200], [0, 200]], ART.stoneDark); for (let i = 0; i < 4; i++) paint(g, ART.ridge, 0, 134 + i * i * 6, 320, 1);
      // Alcôve du tombeau.
      pixelPolygon(g, [[214, 126], [214, 62], [228, 46], [262, 46], [276, 62], [276, 126]], ART.night); paint(g, ART.stoneLight, 210, 60, 4, 66); paint(g, ART.stoneLight, 276, 60, 4, 66); pixelLine(g, 212, 60, 228, 43, ART.stoneLight); pixelLine(g, 228, 43, 262, 43, ART.stoneLight); pixelLine(g, 262, 43, 278, 60, ART.stoneLight);
      paint(g, ART.stoneDark, 222, 98, 48, 28); paint(g, ART.wall, 220, 92, 52, 7); paint(g, ART.moon, 220, 92, 52, 1); paint(g, ART.wallDark, 224, 101, 44, 23); for (let i = 0; i < 5; i++) { pixelPolygon(g, [[227 + i * 8, 122], [228 + i * 8, 110], [232 + i * 8, 110], [233 + i * 8, 122]], ART.path); paint(g, ART.pathLight, 229 + i * 8, 105, 3, 4); }
      pixelPolygon(g, [[226, 92], [230, 86], [254, 85], [264, 88], [268, 92]], ART.wall); pixelDisc(g, 260, 85, 3, ART.wall);
      // Piliers et braseros.
      [[56, 16], [120, 13], [186, 13]].forEach(([x, w]) => { paint(g, ART.stone, x, 14, w, 114); paint(g, ART.stoneLight, x, 14, 3, 114); paint(g, ART.stoneDark, x + w - 3, 14, 3, 114); paint(g, ART.stoneLight, x - 3, 122, w + 6, 6); paint(g, ART.stoneDark, x - 3, 127, w + 6, 2); });
      [[92, 124], [160, 122]].forEach(([x, y]) => { paint(g, ART.bark, x - 1, y - 16, 3, 18); pixelPolygon(g, [[x - 7, y - 21], [x + 8, y - 21], [x + 5, y - 15], [x - 4, y - 15]], ART.timber); paint(g, ART.ember, x - 5, y - 23, 11, 2); });
      // La cuve.
      const oval = (cy, rx, ry, color) => { for (let row = -ry; row <= ry; row++) { const half = Math.floor(rx * Math.sqrt(1 - row * row / (ry * ry))); paint(g, color, 196 - half, cy + row, half * 2, 1); } };
      oval(170, 96, 26, ART.shadow); oval(164, 96, 26, ART.stoneDark); oval(160, 96, 26, ART.stoneLight); oval(160, 90, 23, ART.wall); oval(162, 84, 20, ART.ridge); oval(165, 74, 16, ART.shadow); oval(168, 56, 10, ART.night);
      for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; pixelLine(g, 196 + Math.cos(a) * 85, 161 + Math.sin(a) * 21, 196 + Math.cos(a) * 94, 160 + Math.sin(a) * 25, ART.wallDark); }
      [[150, 170, 12], [214, 176, 16], [236, 164, 8], [176, 158, 9]].forEach(([x, y, w]) => { paint(g, stain, x, y, w, 1); paint(g, stain, x + 2, y + 1, w - 5, 1); });
      // Un filet qui s'élève en vapeur.
      for (let i = 0; i < 46; i++) { const y = 164 - i * 2.4, x = 196 + Math.sin(i * .42) * (3 + i * .22); paint(g, i % 3 ? ART.roofLight : ART.flame, x, y, i < 20 ? 2 : 1, 1); if (i % 4 === 0) paint(g, ART.hot, x + 5 - i % 7, y - 3, 1, 1); }
      // Le cultiste et les flèches au cobra.
      pixelPolygon(g, [[268, 190], [274, 182], [296, 181], [306, 187], [304, 193], [272, 195]], ART.roof); pixelPolygon(g, [[274, 183], [296, 181], [304, 186], [284, 187]], ART.roofLight); pixelDisc(g, 265, 189, 4, ART.roofDark); paint(g, ART.pathLight, 262, 188, 2, 3); pixelLine(g, 306, 190, 314, 194, ART.pathLight);
      [[246, 188, 252, 172], [288, 180, 298, 164], [300, 170, 306, 156], [258, 196, 262, 182]].forEach(([x, y, x2, y2]) => { pixelLine(g, x, y, x2, y2, ART.pathLight); pixelLine(g, x2 - 1, y2 + 2, x2 + 2, y2 - 2, ART.grassLight); paint(g, ART.grassLight, x2 - 2, y2, 2, 3); });
    }

    // Le repaire : le pont moussu, les deux cobras de pierre, la prêtresse et Varam en haut des marches.
    function drawSnakeTempleArt(g) {
      const deep = '#1d3030', wallTone = '#36504a', stoneTone = '#55705f', lightTone = '#87a07a', moss = '#6b8f4e', ruby = '#c0504a';
      paint(g, deep, 0, 0, 320, 200); pixelPolygon(g, [[60, 150], [60, 40], [100, 10], [290, 10], [320, 34], [320, 150]], wallTone);
      for (let row = 0; row < 9; row++) for (let col = 0; col < 14; col++) pixelPolygon(g, [[64 + col * 19 + row % 2 * 9, 20 + row * 14], [70 + col * 19 + row % 2 * 9, 14 + row * 14], [76 + col * 19 + row % 2 * 9, 20 + row * 14], [70 + col * 19 + row % 2 * 9, 24 + row * 14]], '#2e4641');
      pixelPolygon(g, [[60, 150], [60, 40], [30, 0], [0, 0], [0, 200], [40, 200]], deep);
      // Porte du sanctuaire et marches.
      pixelPolygon(g, [[166, 122], [166, 58], [180, 40], [206, 32], [232, 40], [246, 58], [246, 122]], stoneTone); pixelPolygon(g, [[172, 122], [172, 60], [184, 46], [206, 39], [228, 46], [240, 60], [240, 122]], deep); pixelPolygon(g, [[182, 122], [184, 70], [206, 52], [228, 70], [230, 122]], '#29403d');
      for (let i = 0; i < 6; i++) { paint(g, i % 2 ? stoneTone : wallTone, 160 - i * 7, 121 + i * 5, 92 + i * 14, 5); paint(g, lightTone, 160 - i * 7, 121 + i * 5, 92 + i * 14, 1); }
      // Cobras dressés, yeux de rubis.
      const cobra = (x, f) => { const at = points => points.map(([px, py]) => [x + px * f, py]), shape = (points, color) => pixelPolygon(g, at(points), color);
        shape([[-26, 146], [-26, 134], [26, 134], [26, 146]], wallTone); shape([[-26, 134], [26, 134], [24, 131], [-24, 131]], lightTone);
        shape([[-20, 132], [-18, 118], [14, 116], [20, 124], [20, 132]], stoneTone); shape([[-14, 120], [-12, 106], [10, 104], [16, 112], [14, 120]], '#486152'); shape([[-14, 108], [-10, 104], [10, 103], [14, 107]], lightTone); shape([[-20, 120], [-14, 117], [12, 116], [18, 120]], lightTone);
        shape([[-7, 108], [-9, 84], [-6, 68], [6, 68], [8, 84], [6, 108]], stoneTone); shape([[-7, 72], [-18, 60], [-20, 44], [-12, 30], [0, 25], [12, 30], [20, 44], [18, 60], [7, 72]], stoneTone); shape([[-7, 72], [-18, 60], [-20, 44], [-12, 30], [0, 25], [-6, 44], [-5, 64]], '#486152'); shape([[6, 34], [12, 32], [18, 44], [16, 58], [10, 66], [12, 48]], lightTone);
        shape([[-6, 42], [0, 36], [7, 40], [14, 47], [12, 52], [2, 53], [-6, 50]], lightTone); for (let i = 0; i < 6; i++) { const [[a, b]] = at([[-3, 60 + i * 8]]); paint(g, lightTone, Math.min(a, a + 7 * f), b, 7, 2); }
        const [[ex, ey], [tx, ty], [ux, uy]] = at([[5, 44], [13, 51], [19, 56]]); paint(g, ruby, ex, ey, 3, 2); paint(g, ART.hot, ex, ey, 1, 1); pixelLine(g, tx, ty, ux, uy, ruby); };
      cobra(132, 1); cobra(282, -1);
      // La prêtresse, et un nain blanc à côté d'elle.
      drawRobed(g, 202, 122, 40, '#47603f', '#86a05a', '#1f2f28', { side: -1, hood: true, arms: .5 }); pixelPolygon(g, [[198, 98], [190, 90], [189, 80], [194, 73], [202, 70], [210, 73], [215, 80], [214, 90], [206, 98]], '#47603f'); pixelPolygon(g, [[198, 95], [194, 88], [194, 80], [202, 74], [210, 80], [210, 88], [206, 95]], '#6b8f4e'); pixelPolygon(g, [[198, 92], [197, 85], [202, 81], [207, 85], [206, 92]], '#b3b27a'); paint(g, ART.shadow, 201, 92, 3, 1); paint(g, ART.hot, 200, 88, 1, 1); paint(g, ART.hot, 203, 88, 1, 1);
      pixelPolygon(g, [[220, 122], [221, 107], [230, 107], [232, 122]], ART.blueLight); pixelPolygon(g, [[221, 108], [222, 100], [229, 100], [230, 108]], ART.pathLight); pixelPolygon(g, [[221, 105], [230, 105], [228, 115], [225, 118], [223, 114]], ART.moon); paint(g, ART.blueDark, 220, 98, 11, 3); paint(g, ART.shadow, 223, 103, 1, 1); paint(g, ART.shadow, 227, 103, 1, 1); paint(g, ART.stoneLight, 219, 113, 13, 1);
      // Le gouffre et le pont.
      pixelPolygon(g, [[0, 150], [118, 150], [292, 150], [320, 156], [320, 200], [0, 200]], '#14211f'); pixelPolygon(g, [[118, 150], [294, 150], [290, 156], [124, 156]], stoneTone);
      pixelPolygon(g, [[178, 152], [234, 152], [256, 176], [272, 200], [120, 200], [150, 176]], stoneTone); pixelPolygon(g, [[178, 152], [184, 152], [160, 178], [136, 200], [120, 200], [150, 176]], lightTone); pixelPolygon(g, [[228, 152], [234, 152], [256, 176], [272, 200], [258, 200], [244, 178]], wallTone);
      for (let i = 0; i < 5; i++) paint(g, wallTone, 172 - i * 9, 158 + i * 9, 70 + i * 18, 1);
      [[176, 156, 22], [206, 164, 26], [158, 176, 34], [214, 180, 38], [146, 192, 40], [200, 194, 46]].forEach(([x, y, w]) => { pixelPolygon(g, [[x, y], [x + w * .3, y - 3], [x + w * .8, y - 2], [x + w, y + 2], [x + w * .6, y + 5], [x + w * .2, y + 4]], moss); for (let i = 0; i < 5; i++) paint(g, lightTone, x + 3 + i * w / 6, y - 1 + i % 3, 2, 1); });
      [[154, 178, 12], [244, 176, 14], [140, 196, 4], [264, 192, 8], [262, 186, 14]].forEach(([x, y, h]) => { pixelLine(g, x, y, x - 1, y + h, moss); pixelLine(g, x + 2, y, x + 2, y + h - 4, moss); });
      // Serpents au plafond.
      [[104, 12], [190, 10], [262, 10], [306, 28]].forEach(([x, y], i) => { let px = x, py = y; for (let k = 0; k < 6 + i % 3; k++) { const nx = x + Math.sin(k * 1.5 + i) * 5, ny = py + 4; pixelLine(g, px, py, nx, ny, moss); pixelLine(g, px + 1, py, nx + 1, ny, lightTone); px = nx; py = ny; } paint(g, ruby, px, py + 1, 2, 1); });
    }

    // Oyaviggaton : les tentes sous la montagne de glace, les os de baleine, ceux qui regardent de loin.
    function drawIceVillageArt(g) {
      [ART.blueDark, ART.blue, ART.blueLight, ART.fog, ART.pathLight].forEach((color, i) => paint(g, color, 0, i * 19, 320, 20)); paint(g, ART.blueLight, 0, 95, 320, 30);
      pixelPolygon(g, [[0, 92], [22, 78], [48, 70], [72, 40], [98, 50], [124, 18], [150, 30], [172, 12], [204, 40], [232, 34], [262, 66], [292, 60], [320, 88], [320, 130], [0, 130]], ART.blueLight);
      pixelPolygon(g, [[72, 40], [98, 50], [90, 92], [60, 104]], '#c3d2cb'); pixelPolygon(g, [[124, 18], [150, 30], [142, 84], [112, 98]], '#c3d2cb'); pixelPolygon(g, [[172, 12], [204, 40], [196, 88], [166, 92]], '#c3d2cb'); pixelPolygon(g, [[232, 34], [262, 66], [254, 100], [226, 92]], '#c3d2cb');
      [[98, 50, 104, 100], [150, 30, 156, 96], [204, 40, 212, 100], [262, 66, 268, 108]].forEach(([a, b, c, d]) => { pixelLine(g, a, b, c, d, ART.blue); pixelLine(g, a + 1, b, c + 1, d, ART.blue); });
      pixelPolygon(g, [[0, 118], [60, 108], [130, 114], [210, 106], [320, 116], [320, 200], [0, 200]], '#c3d2cb'); pixelPolygon(g, [[0, 150], [70, 138], [150, 144], [240, 134], [320, 142], [320, 200], [0, 200]], '#dfe6df'); [[40, 128, 60], [130, 126, 70], [230, 122, 80], [120, 160, 90], [236, 176, 70]].forEach(([x, y, w]) => { paint(g, ART.blueLight, x, y, w, 1); paint(g, ART.blueLight, x + 8, y + 2, w - 24, 1); });
      // Le mur de glace et ses morts, à droite.
      pixelPolygon(g, [[284, 128], [288, 74], [300, 62], [320, 58], [320, 140]], ART.blue); pixelPolygon(g, [[284, 128], [288, 74], [294, 68], [292, 130]], ART.blueLight); [[299, 84], [310, 78], [304, 104], [315, 102]].forEach(([x, y]) => { pixelDisc(g, x, y, 2, ART.blueDark); pixelPolygon(g, [[x - 3, y + 3], [x + 3, y + 3], [x + 2, y + 16], [x - 2, y + 16]], ART.blueDark); });
      // Os de baleine.
      const rib = (x, y, h, lean) => { let px = x, py = y; for (let i = 1; i <= 16; i++) { const t = i / 16, nx = x + lean * Math.sin(t * 2.3) * h * .42, ny = y - h * t; for (let w = 0; w < 4 - t * 3; w++) pixelLine(g, px + w, py, nx + w, ny, w ? ART.moon : ART.pathLight); px = nx; py = ny; } };
      [[20, 146, 62, -1], [36, 150, 70, -1], [54, 154, 66, -1], [92, 150, 60, 1], [76, 146, 56, 1]].forEach(([x, y, h, lean]) => rib(x, y, h, lean)); [[30, 118], [44, 128], [88, 122]].forEach(([x, y]) => { for (let i = 0; i < 3; i++) paint(g, ART.wallDark, x + i * 3, y, 2, 3); });
      // Tentes.
      const tent = (x, y, w, h, tone, light) => { pixelPolygon(g, [[x - w, y], [x - w * .12, y - h], [x + w * .12, y - h], [x + w, y]], tone); pixelPolygon(g, [[x - w, y], [x - w * .12, y - h], [x, y - h], [x - w * .3, y]], light); pixelPolygon(g, [[x - w * .16, y], [x, y - h * .5], [x + w * .22, y]], ART.shadow); [[-.16, -.2], [0, 0], [.16, .2]].forEach(([a, b]) => pixelLine(g, x + a * w * .4, y - h + 1, x + b * w, y - h - 9, ART.bark)); for (let i = 1; i < 4; i++) pixelLine(g, x - w * (1 - i * .24), y - h * i * .22, x + w * (1 - i * .24), y - h * i * .22, ART.timber); };
      tent(148, 138, 22, 34, ART.wallDark, ART.path); tent(262, 142, 24, 38, ART.wallDark, ART.path); tent(204, 152, 42, 66, ART.roofDark, ART.fog); pixelPolygon(g, [[166, 150], [180, 128], [184, 128], [174, 151]], ART.pathLight); pixelPolygon(g, [[226, 128], [234, 138], [230, 144], [222, 136]], ART.path); paint(g, ART.flame, 202, 142, 5, 9); paint(g, ART.hot, 203, 146, 3, 5);
      // Séchoir à poisson.
      paint(g, ART.bark, 232, 148, 2, 26); paint(g, ART.bark, 280, 148, 2, 28); paint(g, ART.bark, 230, 149, 54, 2); for (let i = 0; i < 6; i++) { pixelPolygon(g, [[238 + i * 7, 152], [241 + i * 7, 152], [242 + i * 7, 160], [239 + i * 7, 166], [237 + i * 7, 160]], i % 2 ? ART.blue : ART.stoneLight); paint(g, ART.shadow, 239 + i * 7, 154, 1, 1); }
      // Chasseurs, et des petits qui regardent entre deux peaux.
      drawIceHunter(g, 138, 170, 34, -1, ART.roof); drawIceHunter(g, 160, 162, 30, -1, ART.wallDark); drawIceHunter(g, 252, 190, 40, -1, ART.timber); drawIceHunter(g, 296, 182, 36, -1, ART.roof); drawIceHunter(g, 222, 164, 17, -1, ART.wallDark, false); drawIceHunter(g, 232, 168, 15, -1, ART.roof, false); drawIceHunter(g, 184, 166, 32, -1, ART.accent, false);
      [[138, 170], [160, 162], [252, 190], [296, 182], [222, 164], [232, 168], [184, 166]].forEach(([x, y]) => paint(g, ART.blueLight, x - 8, y, 18, 1));
    }

    // Le navire au cœur de la glace, et les kobolds qui l'entretiennent.
    function drawIceShipArt(g) {
      iceHall(g, 138); for (let i = 0; i < 13; i++) { const x = 30 + i * 22, h = 10 + (i * 29) % 34; pixelPolygon(g, [[x - 6, 0], [x + 6, 0], [x, h]], ART.blueLight); pixelLine(g, x + 3, 0, x, h - 2, ART.blue); }
      pixelPolygon(g, [[118, 160], [136, 146], [290, 146], [310, 160], [300, 170], [130, 170]], ART.blueLight); pixelPolygon(g, [[118, 160], [136, 146], [290, 146], [296, 150], [146, 152], [132, 162]], '#c3d2cb');
      // Étais.
      [[146, 170, 156, 140], [178, 172, 180, 146], [236, 172, 234, 146], [272, 170, 262, 140]].forEach(([a, b, c, d]) => { pixelLine(g, a, b, c, d, ART.bark); pixelLine(g, a + 1, b, c + 1, d, ART.path); });
      // Coque : bordés à clin, étrave relevée, tête de drakkar.
      pixelPolygon(g, [[116, 84], [124, 104], [140, 116], [276, 116], [294, 102], [302, 78], [306, 82], [300, 118], [282, 146], [262, 154], [160, 154], [138, 146], [122, 122]], ART.timber); pixelPolygon(g, [[122, 106], [140, 118], [276, 118], [298, 104], [296, 114], [278, 126], [140, 126], [124, 116]], ART.wallDark);
      [[126, 124, 296, 122], [131, 132, 290, 131], [138, 141, 282, 140], [148, 149, 272, 148]].forEach(([a, b, c, d]) => { pixelLine(g, a, b, c, d, ART.path); pixelLine(g, a, b + 1, c, d + 1, ART.bark); }); for (let i = 0; i < 17; i++) paint(g, ART.accent, 134 + i * 9, 121 + i % 2 * 9, 1, 1);
      pixelPolygon(g, [[116, 84], [110, 74], [100, 72], [98, 66], [112, 62], [122, 70], [126, 86], [124, 104]], ART.timber); pixelLine(g, 100, 71, 111, 70, ART.accent); paint(g, ART.hot, 110, 66, 2, 1); pixelPolygon(g, [[112, 62], [118, 56], [117, 66]], ART.path); pixelLine(g, 302, 78, 310, 68, ART.timber); pixelLine(g, 303, 79, 311, 69, ART.path);
      // Boucliers, mât, voile ferlée et cordages.
      for (let i = 0; i < 8; i++) { pixelDisc(g, 152 + i * 17, 114, 6, ART.bark); pixelDisc(g, 152 + i * 17, 114, 5, [ART.roof, ART.blue, ART.accent][i % 3]); pixelDisc(g, 152 + i * 17, 114, 1, ART.stoneLight); }
      paint(g, ART.bark, 208, 28, 5, 82); paint(g, ART.path, 208, 28, 1, 82); paint(g, ART.bark, 158, 42, 106, 3); pixelPolygon(g, [[162, 45], [260, 45], [254, 55], [232, 52], [212, 57], [190, 52], [168, 55]], ART.cloak); for (let i = 0; i < 6; i++) paint(g, ART.wallDark, 170 + i * 16, 45, 1, 9); [[210, 28, 128, 106], [210, 28, 292, 104], [160, 44, 150, 108], [262, 44, 272, 108]].forEach(([a, b, c, d]) => pixelLine(g, a, b, c, d, ART.wallDark));
      for (let i = 0; i < 9; i++) { const x = 164 + i * 11; pixelPolygon(g, [[x - 2, 57], [x + 2, 57], [x, 63 + i * 5 % 9]], ART.blueLight); }
      // Kobolds au travail.
      [[150, 178, 17, 1, 'basket'], [172, 188, 19, 1, 'basket'], [210, 182, 17, -1, 'none'], [236, 190, 20, -1, 'basket'], [268, 182, 17, 1, 'none'], [290, 192, 21, -1, 'basket'], [188, 112, 11, 1, 'none'], [240, 112, 11, -1, 'none'], [130, 192, 18, 1, 'none']].forEach(args => drawKobold(g, ...args));
      paint(g, ART.path, 212, 172, 1, 12); paint(g, ART.pathLight, 208, 170, 9, 3); drawCrate(g, 252, 176, 13, 10); drawCrate(g, 304, 182, 14, 11);
    }

    // Après la bataille : le dragon couché, et trois alliés autour d'une pile de livres.
    function drawIceVictoryArt(g) {
      iceHall(g, 140); [[60, 11], [250, 13]].forEach(([x, w]) => icePillar(g, x, 0, 144, w)); for (let i = 0; i < 12; i++) { const x = 34 + i * 24, h = 12 + (i * 23) % 28; pixelPolygon(g, [[x - 6, 0], [x + 6, 0], [x, h]], ART.blueLight); pixelLine(g, x + 3, 0, x, h - 2, ART.blue); }
      // Le dragon couché, tourné vers la gauche.
      const shape = (points, color) => pixelPolygon(g, points, color);
      shape([[270, 134], [292, 126], [312, 130], [320, 128], [320, 138], [296, 140], [276, 146]], FROST.mid); shape([[176, 146], [180, 122], [200, 104], [234, 98], [264, 106], [282, 126], [282, 146]], FROST.mid); shape([[180, 122], [200, 104], [234, 98], [264, 106], [246, 108], [212, 112], [192, 126]], FROST.light); shape([[178, 146], [186, 136], [240, 138], [270, 146]], ART.blueLight);
      shape([[196, 112], [178, 114], [160, 124], [146, 134], [146, 146], [164, 144], [186, 136]], FROST.mid); shape([[196, 112], [178, 114], [160, 124], [146, 134], [160, 132], [180, 122]], FROST.light);
      shape([[150, 132], [138, 128], [124, 133], [112, 141], [114, 147], [136, 148], [152, 145]], FROST.mid); shape([[150, 132], [138, 128], [124, 133], [116, 139], [132, 138], [148, 138]], FROST.light); shape([[148, 131], [162, 119], [156, 133]], ART.moon); shape([[142, 129], [152, 116], [149, 131]], ART.moon); pixelLine(g, 130, 137, 137, 138, ART.shadow); pixelLine(g, 114, 144, 134, 144, FROST.dark); for (let i = 0; i < 4; i++) shape([[166 + i * 10, 119 - i * 3], [173 + i * 10, 108 - i * 3], [174 + i * 10, 116 - i * 3]], ART.moon);
      shape([[214, 110], [222, 74], [246, 50], [262, 68], [284, 58], [288, 88], [308, 98], [290, 122], [262, 126], [236, 124]], FROST.membrane); [[246, 50], [284, 58], [308, 98]].forEach(([x, y]) => { pixelLine(g, 218, 112, x, y, FROST.light); pixelLine(g, 218, 113, x, y + 1, FROST.dark); }); shape([[200, 132], [196, 146], [186, 150], [212, 150], [216, 138]], FROST.light);
      paint(g, ART.blueDark, 114, 149, 170, 1);
      // Kobolds en fête sur son dos et autour.
      [[214, 104, 13, -1, 'spear'], [234, 98, 14, 1, 'spear'], [252, 104, 12, 1, 'none'], [172, 162, 16, 1, 'spear'], [288, 160, 16, -1, 'spear'], [304, 166, 17, -1, 'none'], [142, 164, 15, 1, 'none']].forEach(args => drawKobold(g, ...args)); drawIceHunter(g, 158, 172, 32, 1, ART.roof); drawIceHunter(g, 312, 190, 38, -1, ART.wallDark);
      // Maccath, la pile de livres, Marfulb.
      drawRobed(g, 186, 192, 44, '#7d3f42', '#a85a50', ART.shadow, { side: 1, hood: false, hair: ART.roofDark, arms: .1 });
      const book = (x, y, w, tone) => { paint(g, tone, x, y, w, 4); paint(g, ART.moon, x + 1, y + 1, w - 2, 1); paint(g, ART.accent, x + 2, y + 2, 2, 1); };
      [[206, 188, 26, ART.roof], [208, 184, 22, ART.blue], [205, 180, 25, ART.accent], [209, 176, 20, ART.grassLight], [207, 172, 23, ART.roofLight], [210, 168, 18, ART.blueDark], [228, 189, 14, ART.wall], [226, 185, 15, ART.roofDark]].forEach(args => book(...args)); shape([[212, 167], [218, 163], [226, 163], [228, 167]], ART.moon);
      drawIceToad(g, 252, 192, 34, -1); paint(g, ART.moon, 236, 172, 7, 9); paint(g, ART.path, 236, 172, 1, 9); for (let i = 0; i < 3; i++) paint(g, ART.wallDark, 238, 174 + i * 2, 4, 1);
      for (let i = 0; i < 24; i++) paint(g, i % 3 ? ART.blueLight : ART.moon, 116 + (i * 53) % 200, 152 + (i * 17) % 44, 3, 1);
    }

