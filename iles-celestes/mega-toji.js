// Les Méga de Toji, du Conseil des 4, dessinées à la main sur les sprites du jeu (comme mega-ligue.js) : Méga-Owen (Chaffreux), Méga-Mimiqui
// et Méga-Akwakwak (elle remplace celle de la 3e Arène, écrite dans combat.js).
// Chaque Méga : couleurs remplacées (swap), palette des ajouts (pal), puis draw(row, px, back, rear) ; back ne peint que là où le sprite est vide.
window.C.megasToji = KIT => {
  // une flamme qui monte, derrière le Pokémon : bord e, cœur c, centre w
  const flamme = (back, x, yb, h, wid, ph, e, c, w) => { for (let k = 0; k <= h; k++) { const t = k / h, Y = yb - k, W = Math.max(1, Math.round(wid * (1 - Math.pow(t, 1.4)))), cx = x + Math.round(Math.sin(k * 0.42 + ph) * 1.6 * t), L = cx - (W >> 1); for (let j = 0; j < W; j++) back(L + j, Y, W >= 3 && (j === 0 || j === W - 1) ? e : W >= 5 && j === (W >> 1) && t < 0.55 ? w : c); } };
  const rose = h => h > 0.9 || h < 0.035, or = (h, s) => h > 0.09 && h < 0.17 && s > 0.6;
  return {
    // ---------- Méga-Owen : le roi noir. Pelage de nuit, oreilles rouge sang, couronne d'or, cicatrice, griffes d'acier, flammes rouges ----------
    m432: { dex: 432,
      swap: { '8394b4': '4b5070', '6a7383': '363a54', a4acc5: '6c7296', '525a62': '262a3e', '414152': '1c1e2e', '7b5aa4': 'b8243c', '52396a': '70142a', d5528b: 'e0902c', ff7b9c: 'ffc85a', aca473: 'ff5a1c' },
      pal: { '#': '101010', G: 'ffd23f', g: 'b8860b', W: 'ffffff', R: 'e0243c', r: '8a1226', F: 'ff7a2c', f: 'b8243c', y: 'ffe662', S: 'dfe6f6', s: '8c96b8', C: 'ffd23f', c: 'b8860b' },
      draw(row, px, back, rear) { const { poly, arc } = KIT(px, back), fl = (x, yb, h, w, ph) => flamme(back, x, yb, h, w, ph, 'f', 'F', 'y');
        if (rear) {
          fl(6, 76, 12, 5, 0.5); fl(13, 76, 32, 9, 2.2); fl(84, 76, 30, 9, 4); fl(91, 76, 11, 5, 1.2); fl(26, 20, 9, 5, 3); fl(72, 19, 10, 5, 5.2);
          arc([[8, 48], [12, 40], [8, 33], [13, 26]]); arc([[90, 62], [86, 55], [90, 47], [85, 40]]);
          poly([[44, 33], [43, 23], [47, 28], [50, 18], [53, 28], [57, 23], [56, 33]], 'G'); row(45, 32, 'ggggggggggg'); row(45, 31, 'GyGGGyGGGyG'); px(50, 20, 'W'); px(44, 25, 'W'); px(56, 25, 'W'); px(50, 29, 'R'); px(50, 30, 'r');
          for (const cx of [20, 23, 26]) { px(cx, 75, 'S'); px(cx - 1, 76, 'S'); px(cx - 1, 77, 'W'); px(cx - 2, 77, '#'); px(cx, 76, '#'); px(cx - 1, 78, '#'); }
          return; }
        fl(8, 76, 11, 5, 0.5); fl(14, 76, 30, 9, 2.2); fl(22, 76, 12, 5, 4); fl(80, 76, 12, 5, 1.2); fl(86, 76, 32, 9, 5.2); fl(92, 76, 10, 5, 3); fl(22, 18, 9, 5, 3.3); fl(72, 19, 10, 5, 0.9);
        arc([[6, 56], [10, 48], [6, 41], [11, 33]]); arc([[90, 34], [86, 27], [90, 20], [86, 13]]);
        // la couronne, entre les deux oreilles
        poly([[38, 31], [37, 21], [41, 26], [44, 16], [47, 26], [51, 21], [50, 31]], 'G'); row(39, 30, 'ggggggggggg'); row(39, 29, 'GyGGGyGGGyG'); px(44, 18, 'W'); px(38, 23, 'W'); px(50, 23, 'W'); px(44, 27, 'R'); px(44, 28, 'r');
        // la cicatrice sur l'œil, et les yeux qui flambent
        for (const [x, y] of [[52, 34], [51, 35], [51, 36], [50, 37], [50, 38], [49, 43], [48, 44], [48, 45], [47, 46]]) px(x, y, 'r'); px(52, 33, 'R'); px(47, 47, 'R');
        px(32, 39, 'y'); px(31, 38, 'F'); px(30, 37, 'f'); px(51, 40, 'y'); px(52, 39, 'F'); px(53, 38, 'f');
        // les griffes d'acier
        for (const [cx, y] of [[31, 74], [34, 74], [37, 74], [57, 76], [60, 76], [62, 76]]) { px(cx, y, 'S'); px(cx - 1, y + 1, 'S'); px(cx - 1, y + 2, 'W'); px(cx - 2, y + 2, '#'); px(cx, y + 1, '#'); px(cx - 1, y + 3, '#'); px(cx + 1, y, '#'); }
      },
      // chromatique : le roi des sables. Pelage crème, oreilles et flammes bleu roi, l'or reste de l'or
      sh: (h, s, l, v, n) => or(h, s) ? [h, s, l] : rose(h) && s > 0.45 ? [0.6, 0.7, l] : h > 0.03 && h < 0.09 && s > 0.6 ? [0.55, 0.8, l] : h > 0.55 && h < 0.72 && s < 0.45 && l < 0.6 ? [0.09, 0.4, Math.min(0.86, l * 1.9 + 0.1)] : [h, s, l],
      // SUPER chromatique, doux : pelage lilas, oreilles et flammes turquoise pâle, l'or reste de l'or
      sup: (h, s, l, v, n) => or(h, s) ? [h, s * 0.85, l] : rose(h) && s > 0.45 ? [0.5, 0.5, Math.min(0.8, l * 1.25)] : h > 0.03 && h < 0.09 && s > 0.6 ? [0.48, 0.55, Math.min(0.85, l * 1.1)] : h > 0.55 && h < 0.72 && s < 0.45 && l < 0.6 ? [0.76, 0.32, Math.min(0.8, l * 1.6 + 0.12)] : [h, s, l] },
    // ---------- Méga-Mimiqui : le drap craque. Deux grandes mains d'ombre griffues, un œil qui regarde par la déchirure, flammes violettes ----------
    m778: { dex: 778,
      swap: { f2e291: 'dccf90', b3a76b: '8f8450', '665f3d': '4a4428', f28b24: 'e0243c', a55c18: '8a1226', b37d47: '6a4a9c', '805933': '432c70', '4d361f': '24163a', '404040': '241a3a' },
      pal: { '#': '101010', N: '1a1028', V: '4c2880', P: 'a56cf0', M: 'ff4cd8', W: 'ffffff', R: 'e0243c', C: 'c89cff', c: '7a44c8' },
      draw(row, px, back, rear) { const { poly, arc } = KIT(px, back), fl = (x, yb, h, w, ph) => flamme(back, x, yb, h, w, ph, 'c', 'C', 'W');
        // une main d'ombre : le bras sort de sous le drap, trois griffes vers le haut. s = 1 à droite, -1 à gauche
        const main = (bx, by, hx, hy, s) => { poly([[bx - 2 * s, by + 2], [bx + 6 * s, by - 4], [hx + 5 * s, hy + 2], [hx - 4 * s, hy + 6]], 'N', '#', back);
          poly([[hx - 5 * s, hy + 6], [hx - 6 * s, hy - 1], [hx + 6 * s, hy - 2], [hx + 6 * s, hy + 5]], 'V', '#', back);
          for (const [dx, tx, ty] of [[-5, -9, -15], [0, 1, -19], [5, 10, -14]]) { poly([[hx + (dx - 2) * s, hy], [hx + tx * s, hy + ty], [hx + (dx + 2) * s, hy - 1]], 'V', '#', back); back(hx + tx * s, hy + ty, 'W'); back(hx + tx * s, hy + ty + 1, 'P'); back(hx + (tx + dx) / 2 * s | 0, hy + (ty >> 1), 'P'); } };
        if (rear) {
          fl(8, 75, 12, 5, 0.5); fl(16, 75, 28, 9, 2.2); fl(24, 75, 11, 5, 4); fl(76, 75, 13, 5, 1.2); fl(84, 75, 29, 9, 5.2); fl(91, 75, 10, 5, 3); fl(55, 23, 9, 5, 3.3);
          main(42, 56, 18, 40, -1); main(64, 60, 82, 38, 1); arc([[6, 62], [10, 55], [6, 48]]); arc([[92, 64], [88, 57], [92, 50]]);
          return; }
        fl(6, 71, 11, 5, 0.5); fl(13, 71, 27, 9, 2.2); fl(21, 71, 11, 5, 4); fl(60, 71, 10, 5, 1.2); fl(68, 71, 14, 5, 3); fl(78, 71, 29, 9, 5.2); fl(88, 71, 11, 5, 0.9); fl(41, 23, 9, 5, 3.3);
        main(31, 62, 14, 42, -1); main(62, 60, 80, 36, 1);
        // la déchirure du drap, et l'œil derrière
        row(40, 57, '#'); row(39, 58, '#N#'); row(38, 59, '#NNN#'); row(37, 60, '#NMMMN#'); row(37, 61, '#NMWMN#'); row(38, 62, '#NMN#'); row(39, 63, '#N#'); row(40, 64, '#');
        // les yeux du déguisement s'allument
        px(37, 45, 'M'); px(38, 44, 'M'); px(47, 46, 'M'); px(46, 45, 'M');
      },
      // chromatique : le drap blanc de fantôme, les ombres restent violettes. Pas de super chromatique pour lui (demande) : il garde ces couleurs
      sh: (h, s, l, v, n) => h > 0.1 && h < 0.2 && s > 0.25 ? [0.62, 0.1, Math.min(0.94, l * 1.25)] : [h, s, l],
      sup: (h, s, l, v, n) => h > 0.1 && h < 0.2 && s > 0.25 ? [0.62, 0.1, Math.min(0.94, l * 1.25)] : [h, s, l] },
    // ---------- Méga-Akwakwak : le dieu des abysses. Corps de nuit à marques lumineuses, couronne de lames d'eau, armure d'or, ailes d'eau, trident ----------
    m55: { dex: 55,
      swap: { '8bacd5': '27306e', a4c5ff: '4050a8', '7b7bb4': '181b48', '31526a': '0a0b22', ffffa4: 'ffe9a0' },
      pal: { '#': '101010', D: '0a0b22', B: '27306e', L: '4050a8', S: '181b48', C: '7ff6ff', c: '2fb4ee', k: '1878c8', W: 'ffffff', G: 'ffd23f', g: 'b8860b', y: 'fff2a8', R: '8b0000', r: 'de1818', p: 'ff8a9a' },
      draw(row, px, back, rear) { const { ln, poly } = KIT(px, back);
        // une lame d'eau : base (x0, yb), longueur, pente, largeur selon la hauteur ; pointe blanche
        const lame = (x0, yb, len, sl, W) => { let top = x0; for (let k = 0; k < len; k++) { const Y = yb - k, w = W(k), L = x0 + Math.floor(k * sl), tip = k >= len - 3; top = L; px(L - 1, Y, 'D'); for (let q = 0; q < w; q++) px(L + q, Y, tip ? (k === len - 1 ? 'W' : 'C') : q === 0 ? 'C' : q === w - 1 && w > 2 ? 'k' : 'c'); px(L + w, Y, 'D'); } px(top, yb - len, 'D'); };
        // une aile d'eau : quatre plumes en éventail, derrière le corps. s = 1 à droite, -1 à gauche
        const aile = (bx, by, s) => { for (const [tx, ty, e] of [[34, -30, 4], [40, -17, 4], [38, -3, 3], [30, 9, 3]]) { const X = bx + tx * s, Y = by + ty; poly([[bx, by - e], [X, Y], [bx + 2 * s, by + e]], 'c', 'k', back); ln(bx + 6 * s, by + (ty >> 2), bx + Math.round(tx * 0.7) * s, by + Math.round(ty * 0.72), (x, y) => back(x, y, 'C')); back(X, Y, 'W'); back(X - s, Y + (ty < 0 ? 1 : -1), 'W'); } };
        // le trident d'or, tenu derrière la main
        const trident = (x, y0, y1) => { for (let y = y0 + 9; y <= y1; y++) { back(x, y, 'G'); back(x + 1, y, 'g'); back(x - 1, y, '#'); back(x + 2, y, '#'); }
          for (let X = x - 5; X <= x + 6; X++) { back(X, y0 + 9, 'g'); back(X, y0 + 8, 'G'); back(X, y0 + 10, '#'); }
          for (const [dx, h] of [[-5, 7], [0, 10], [5, 7]]) for (let k = 0; k <= h; k++) { const Y = y0 + 8 - k; back(x + dx, Y, k >= h - 1 ? 'W' : k >= h - 3 ? 'C' : 'G'); back(x + dx + 1, Y, k >= h - 1 ? 'C' : 'g'); back(x + dx - 1, Y, '#'); back(x + dx + 2, Y, '#'); if (k === h) { back(x + dx, Y - 1, '#'); back(x + dx + 1, Y - 1, '#'); } } };
        // le tourbillon : deux anneaux d'eau autour des pieds
        const remous = (cx, cy) => { for (const [rx, ry, e] of [[34, 5, 0], [25, 3, 1]]) for (let t = 0; t < 400; t++) { const a = t / 400 * Math.PI * 2; if ((t + e * 30) % 50 < 6) continue; const x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * ry); back(x, y, Math.sin(a) < -0.2 ? 'c' : 'C'); if (Math.sin(a) > 0.5) back(x, y + 1, 'c'); } };
        // une épaulière d'or, avec sa pointe. s = côté de la pointe
        const epaule = (x, y, s, w = 5) => { poly([[x - w, y + 3], [x - w, y - 1], [x - 1, y - 3], [x + w - 1, y - 2], [x + w, y + 3]], 'G'); row(x - w + 2, y + 1, 'ggggggg'.slice(0, 2 * w - 3)); px(x - 2, y - 1, 'y'); px(x - 1, y - 1, 'y'); poly([[x + 2 * s, y - 2], [x + 8 * s, y - 9], [x + 5 * s, y - 1]], 'G'); px(x + 7 * s, y - 8, 'W'); };
        if (rear) {
          aile(40, 47, -1); aile(56, 47, 1); remous(46, 73); trident(69, 6, 76);
          for (let Y = 19; Y <= 26; Y++) for (let X = 37; X <= 58; X++) px(X, Y, '_');
          lame(38, 27, 7, -0.55, k => k < 3 ? 2 : 1); lame(41, 27, 13, -0.4, k => k < 5 ? 3 : k < 10 ? 2 : 1); lame(45, 27, 19, -0.25, k => k < 8 ? 4 : k < 13 ? 3 : k < 16 ? 2 : 1); lame(50, 27, 13, -0.1, k => k < 5 ? 3 : k < 10 ? 2 : 1); lame(54, 27, 8, 0.1, k => k < 4 ? 2 : 1); px(57, 26, 'D');
          lame(22, 36, 6, -0.5, k => k < 3 ? 2 : 1); lame(25, 34, 9, 0, k => k < 5 ? 2 : 1); lame(28, 36, 6, 0.4, k => k < 3 ? 2 : 1);
          epaule(37, 41, -1); epaule(53, 42, 1);
          row(24, 38, 'CC'); row(24, 42, 'CCC'); row(25, 46, 'CCC');
          for (const Y of [44, 48, 52, 56]) row(44, Y, 'CCCCC'); row(45, 46, 'ccc'); row(45, 50, 'ccc'); row(45, 54, 'ccc');
          return; }
        aile(38, 46, -1); aile(57, 46, 1); remous(46, 75); trident(20, 4, 78);
        // la couronne : les petites pointes de la tête laissent la place à cinq longues lames d'eau
        for (let Y = 16; Y <= 24; Y++) for (let X = 36; X <= 54; X++) px(X, Y, '_');
        lame(55, 26, 9, 1, k => k < 4 ? 2 : 1); lame(50, 24, 13, 0.8, k => k < 5 ? 3 : k < 10 ? 2 : 1); lame(45, 24, 19, 0.5, k => k < 8 ? 4 : k < 13 ? 3 : k < 16 ? 2 : 1); lame(41, 24, 14, 0.3, k => k < 6 ? 3 : k < 11 ? 2 : 1); lame(37, 24, 8, 0.12, k => k < 4 ? 2 : 1);
        // le bout de la queue en éventail de lames
        lame(69, 35, 6, -0.5, k => k < 3 ? 2 : 1); lame(71, 33, 9, 0.1, k => k < 5 ? 2 : 1); lame(74, 35, 6, 0.5, k => k < 3 ? 2 : 1);
        // l'armure d'or : épaulières, collier et son rubis
        epaule(27, 37, -1, 4); epaule(55, 40, 1);
        row(41, 45, 'gGGGGGGGGg'); row(42, 46, 'gGyGGGGg'); row(44, 47, 'GrG'); row(44, 48, 'gRg'); px(45, 49, 'g');
        // les marques lumineuses : queue, bras, cuisses
        row(70, 38, 'CC'); row(70, 42, 'CCC'); row(68, 46, 'CCC');
        for (const X of [57, 61]) for (let Y = 42; Y <= 43; Y++) px(X, Y, 'C'); for (const X of [25, 28]) for (let Y = 41; Y <= 42; Y++) px(X, Y, 'C');
        row(35, 59, 'CCCC'); row(35, 61, 'CCC'); row(51, 58, 'CCCC'); row(52, 60, 'CCCC'); row(43, 52, 'C'); row(42, 54, 'CCC'); row(43, 56, 'C');
        // le troisième œil, énorme ; le regard laisse une traînée
        row(39, 28, 'R'); row(38, 29, 'RrR'); row(37, 30, 'RrWrR'); row(37, 31, 'RprrR'); row(38, 32, 'RrR'); row(39, 33, 'R');
        px(47, 32, 'C'); px(48, 31, 'C'); px(49, 30, 'c'); px(50, 29, 'c');
      },
      // chromatique : le dieu de jade. Corps vert sombre, lames et ailes inchangées
      sh: (h, s, l, v, n) => h > 0.6 && h < 0.72 ? [0.44, Math.min(0.6, s), l * 1.15] : [h, s, l],
      // SUPER chromatique : un beau bleu azur, doux. Corps bleu ciel, le troisième œil devient d'or
      sup: (h, s, l, v, n) => rose(h) && s > 0.4 ? [0.13, 0.7, Math.min(0.8, l * 1.25)] : h > 0.6 && h < 0.72 ? [0.585, Math.min(0.75, s + 0.15), Math.min(0.82, l * 1.7 + 0.14)] : [h, s, l] },
  };
};
