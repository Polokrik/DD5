    // ───────────────────────── Finition commune des décors ─────────────────────────
    // Chaque décor reçoit la même passe : dégradés tramés entre les bandes de ciel, une seule source de lumière,
    // ombres sur les bords et grain léger sur les aplats. Aucune couleur n'est inventée : on glisse d'une teinte
    // de la palette à sa voisine plus claire ou plus sombre, ce qui garde la limite de 48 couleurs par scène.
    //   light : [x, y, rayon, force]   sky : bandes à fondre (skyMax : limite basse)   grain : 0 à 1
    const ART_FINISH = {
      verdure: { light: [228, 105, 110, .5], sky: 1, grain: .35, edge: .5 },
      street: { light: [160, 112, 110, .55], sky: 1, grain: .5, edge: .8 },
      keep: { light: [282, 42, 130, .55], sky: 1, grain: .5, edge: .7 },
      wall: { light: [282, 42, 130, .55], sky: 1, grain: .5, edge: .7 },
      tunnel: { light: [160, 96, 90, .9], grain: .5, edge: 1 },
      temple: { light: [262, 128, 100, .8], sky: 1, grain: .5, edge: .8 },
      mill: { light: [282, 42, 140, .55], sky: 1, grain: .5, edge: .7 },
      duel: { own: true, light: [230, 92, 120, .7], sky: 1, grain: .5, edge: .6 },
      cave_duel: { own: true, light: [216, 124, 110, 1], grain: .5, edge: 1 },
      cult_camp: { light: [197, 156, 90, 1], sky: 1, grain: .5, edge: .8 },
      hatchery: { light: [178, 106, 90, .9], grain: .5, edge: 1 },
      caravan: { light: [280, 60, 170, .6], sky: 1, grain: .5, edge: .5 },
      carnath: { light: [204, 66, 110, .9], grain: .5, edge: 1 },
      marsh: { light: [230, 60, 130, .5], sky: 1, grain: .5, edge: .8 },
      portal: { light: [232, 128, 95, 1], grain: .5, edge: 1 },
      lodge: { light: [229, 120, 90, .9], sky: 1, grain: .5, edge: .7 },
      skyreach: { light: [250, 40, 150, .7], sky: 1, grain: .5, edge: .5 },
      ice_cave: { light: [200, 80, 110, .9], grain: .5, edge: 1 },
      council: { light: [182, 60, 130, .8], grain: .5, edge: .9 },
      tomb: { light: [200, 60, 120, .6], sky: 1, grain: .5, edge: .8 },
      ice_sea: { light: [250, 60, 140, .6], sky: 1, skyColors: ['#344c65', '#587a8e'], grain: .5, edge: .5 },
      dragon_audience: { light: [160, 60, 130, .8], grain: .5, edge: .9 },
      arena: { light: [226, 30, 190, .5], sky: 1, skyColors: ['#587a8e', '#7f9fa8', '#8399a0', '#b9b39a', '#e5c79d'], skyMax: 74, grain: .4, edge: .3 },
      giant_gate: { light: [170, 60, 130, .8], grain: .4, edge: .9 },
      rune_chamber: { light: [160, 80, 110, 1], grain: .35, edge: 1 },
      cumulus_assault: { light: [160, 110, 110, .9], grain: .4, edge: 1 },
      dragon_lair: { light: [186, 60, 130, .8], grain: .5, edge: 1 },
      mondath: { light: [128, 128, 100, 1], grain: .5, edge: 1 },
      waterdeep: { light: [74, 92, 190, .6], sky: 1, skyColors: ['#d59a63'], grain: .4, edge: .5 },
      thay: { light: [256, 128, 130, 1], grain: .35, edge: 1 },
      forest: { light: [225, 130, 100, .8], grain: .5, edge: .9 },
      mosaic_hall: { light: [196, 150, 150, .8], grain: .4, edge: .9 },
      basin: { light: [196, 140, 120, 1], grain: .4, edge: 1 },
      snake_temple: { light: [206, 90, 130, .9], grain: .4, edge: 1 },
      ice_village: { light: [204, 120, 170, .4], sky: 1, skyColors: ['#344c65', '#587a8e', '#8399a0', '#84706d', '#a39273'], skyMax: 96, grain: .3, edge: .3 },
      ice_ship: { light: [210, 90, 140, .8], grain: .3, edge: .9 },
      ice_victory: { light: [212, 140, 140, .8], grain: .3, edge: .9 },
      bivouac: { light: [238, 172, 110, 1], sky: 1, skyMax: 110, grain: .4, edge: .7 },
      altorn: { light: [212, 90, 170, .4], sky: 1, skyColors: ['#505b62', '#727477', '#84706d'], skyMax: 128, grain: .4, edge: .5 },
      webs: { light: [182, 104, 120, .8], grain: .4, edge: 1 },
      sunken_temple: { light: [206, 118, 130, .7], grain: .4, edge: .9 },
      dormitory: { light: [160, 100, 130, .9], grain: .35, edge: 1 },
      prince_chamber: { light: [94, 126, 150, .9], grain: .35, edge: .9 },
      reborn_tree: { light: [170, 60, 150, .8], grain: .35, edge: .8 },
      uprising: { light: [197, 118, 110, .8], sky: 1, skyMax: 100, grain: .4, edge: .8 },
      lodge_hall: { light: [272, 134, 140, 1], grain: .3, edge: .9 },
      hoard: { light: [214, 150, 130, .7], grain: .3, edge: 1 },
      fungus: { light: [212, 140, 120, .9], grain: .4, edge: 1 },
      roper: { light: [215, 112, 110, .8], grain: .4, edge: 1 },
      empty_camp: { light: [197, 174, 90, 1], sky: 1, skyMax: 110, grain: .4, edge: .8 },
      courtyard: { light: [204, 164, 110, .9], sky: 1, skyMax: 90, grain: .4, edge: .8 },
      departure: { light: [74, 74, 190, .5], sky: 1, skyColors: ['#587a8e', '#8399a0', '#84706d', '#b49970', '#e5c79d'], skyMax: 76, grain: .4, edge: .4 }
    };
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const bayerAt = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + .5) / 16 - .5;
    const noiseAt = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
    const colorInt = hex => parseInt(hex.slice(1), 16);
    const luminance = c => .3 * (c >> 16) + .59 * (c >> 8 & 255) + .11 * (c & 255);

    // Voisines claire et sombre de chaque teinte : la plus proche en teinte, avec un écart de lumière franc mais doux.
    function toneNeighbours(colors, own) {
      // Un décor déjà riche, ou partagé par deux grands combattants (own), garde ses propres teintes; les autres empruntent à la palette commune.
      const list = own || colors.size >= 22 ? [...colors] : [...new Set([...colors, ...Object.values(ART).map(colorInt)])], shifts = new Map();
      colors.forEach(color => {
        const base = luminance(color), pick = sign => {
          let best = null, score = Infinity;
          list.forEach(other => {
            const gap = (luminance(other) - base) * sign;
            if (gap < 5 || gap > 34) return;
            const dr = (other >> 16) - (color >> 16), dg = (other >> 8 & 255) - (color >> 8 & 255), db = (other & 255) - (color & 255), mean = (dr + dg + db) / 3;
            const distance = Math.abs(dr - mean) + Math.abs(dg - mean) + Math.abs(db - mean); const total = distance * 1.7 + Math.abs(gap - 14) * .8;
            if (total < score) { score = total; best = other; }
          });
          return score < 46 ? best : null;
        };
        shifts.set(color, [pick(-1), pick(1)]);
      });
      return shifts;
    }

    function finishArt(g, key) {
      const finish = ART_FINISH[key];
      if (!finish || !g.getImageData) return;
      const image = g.getImageData(0, 0, 320, 200), data = image.data, width = 320, height = 200;
      const source = new Uint32Array(width * height), output = new Uint32Array(width * height), colors = new Set();
      for (let i = 0; i < source.length; i++) { source[i] = data[i * 4] << 16 | data[i * 4 + 1] << 8 | data[i * 4 + 2]; colors.add(source[i]); }
      const skyColors = new Set([ART.night, ART.sky, ART.dusk, ART.haze, ART.glow, ...(finish.skyColors ?? [])].map(colorInt)), shifts = toneNeighbours(colors, finish.own);
      const [lx, ly, radius, force] = finish.light ?? [160, 100, 160, 0];
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
        const i = y * width + x; let color = source[i];
        const dither = bayerAt(x, y), isSky = finish.sky && y < (finish.skyMax ?? 200) && skyColors.has(color);
        if (isSky) {
          const row = Math.max(0, Math.min(height - 1, y + Math.round(dither * 24))), other = source[row * width + x];
          if (skyColors.has(other)) color = other;
        }
        const distance = Math.hypot(x - lx, (y - ly) * 1.15) / radius;
        const border = Math.max(0, Math.abs(x - 160) / 160 - .72) * 2.2 + Math.max(0, y / 200 - .86) * 3;
        let tone = force * Math.max(-.35, 1 - distance) - border * (finish.edge ?? .6);
        if (!isSky) {
          const flat = source[i] === source[Math.max(0, i - 2)] && source[i] === source[Math.min(source.length - 1, i + 2)] && source[i] === source[Math.max(0, i - width)] && source[i] === source[Math.min(source.length - 1, i + width)];
          if (flat) tone += (noiseAt(x >> 1, y) - .5) * (finish.grain ?? .5) * .9;
        }
        const level = tone + dither * .8, [darker, lighter] = shifts.get(color) ?? [null, null];
        if (level > .52 && lighter !== null && lighter !== undefined) color = lighter;
        else if (level < -.52 && darker !== null && darker !== undefined) color = darker;
        output[i] = color;
      }
      for (let i = 0; i < output.length; i++) { data[i * 4] = output[i] >> 16; data[i * 4 + 1] = output[i] >> 8 & 255; data[i * 4 + 2] = output[i] & 255; data[i * 4 + 3] = 255; }
      g.putImageData(image, 0, 0);
    }

