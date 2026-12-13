// Les Méga de Toji, du Conseil des 4, dessinées à la main sur les sprites du jeu (comme mega-ligue.js) : Méga-Owen (Chaffreux) et Méga-Mimiqui.
// Méga-Akwakwak reste celle de la 3e Arène (combat.js) ; ce fichier ne donne que sa couleur super chromatique (sup55).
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
    // ---------- Méga-Akwakwak (celle de combat.js) en super chromatique : un beau bleu azur, doux, la gemme et les yeux en or pâle ----------
    sup55: (h, s, l, v, n) => rose(h) && s > 0.4 ? [0.13, 0.7, Math.min(0.8, l * 1.25)] : h > 0.45 && h < 0.75 ? [0.575, Math.min(0.85, s * 0.95 + 0.1), Math.min(0.9, l * 1.22 + 0.06)] : [h, s, l],
  };
};
