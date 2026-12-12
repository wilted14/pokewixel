// Les cinq Méga-Évolutions inventées pour la Ligue : Gromago (Andoni), Milobellus (Elisa), Suicune (« Suicune »), Corvaillus (Axel), Arceus (Maître WiWi).
// Chargé avant combat.js, qui donne ses outils de dessin (KIT). sh : la version chromatique ; sup : la version SUPER chromatique.
'use strict';
window.C.megasLigue = KIT => ({
// Méga-Gromago, pour Andoni : l'Idole en Fusion. L'or chauffé à blanc : corps incandescent aux ombres orange, fissures de magma sur le torse,
// les mèches deviennent une haute couronne de flammes, un grand anneau solaire (pointes d'or et rayons de feu) derrière la tête, des pièces en fusion qui filent autour de lui
m1000: { dex: 1000, swap: { f1ce47: 'ffe052', ffeb85: 'fffbe0', e6ba37: 'ffc62c', c79b30: 'fa9e1e', a37c2e: 'e8440a', '785c2c': '7a1c0c', bf6030: 'e8440a', de7e35: 'ff7a10', '9b403c': 'c8200c', '595e69': '5c2a22', '313536': '2e1410', a1adbf: 'ff7a10', d1daf0: 'fff0c0',
    e1a62e: 'ffe052', fdd34e: 'fffbe0', c07728: 'ff7a10', c0731f: 'fa9e1e', d58328: 'ffc62c', '7c4b15': '7a1c0c', be8f47: 'ff7a10', '804d2b': 'c8200c', '5b2f39': '7a1c0c', '90253d': 'e8440a', '333333': '2e1410', '5f5f5f': '5c2a22', '4d4d4d': '5c2a22', babecd: 'fff0c0', '7e8599': 'ff7a10', '000000': '101010' },
  pal: { '#': '101010', D: '7a1c0c', R: 'c8200c', f: 'e8440a', F: 'ff7a10', g: 'ff9c4a', y: 'fff0c0', a: 'fa9e1e', b: 'ffc62c', c: 'ffe052', w: 'fffbe0' },
  draw(row, px, back, rear, org) { const { ln, poly } = KIT(px, back), off = new Set(), efface = (x, y) => { off.add(x + y * 96); px(x, y, '_'); }, bk = (x, y, ch) => { if (!org(x, y) || off.has(x + y * 96)) px(x, y, ch); }, R = Math.round;
    // une langue de feu : large à la base, pointue au bout, sombre au bord et blanche au cœur
    const feu = (bx, by, r, tx, ty, bend, put = px, e = 0.8) => { const dx = tx - bx, dy = ty - by, l = Math.hypot(dx, dy), n = Math.ceil(l) * 2, S = new Map();
      for (const [m, ch] of [[1.1, 'D'], [0, 'f'], [-1.1, 'F'], [-2.1, 'g'], [-3, 'y']]) for (let i = 0; i <= n; i++) { const u = i / n, k = bend * Math.sin(u * Math.PI), X = bx + dx * u - dy / l * k, Y = by + dy * u + dx / l * k, q = r * Math.pow(1 - u, e) + m; if (q < 0.3) continue; for (let b = -Math.ceil(q); b <= q; b++) for (let a = -Math.ceil(q); a <= q; a++) if (a * a + b * b <= q * q) S.set(R(X + a) + ',' + R(Y + b), ch); }
      for (const [k, ch] of S) { const [x, y] = k.split(','); put(+x, +y, ch); } };
    // l'anneau solaire : une pointe d'or, un rayon de feu, une pointe d'or... ; ceux du haut laissent la place à la couronne
    const anneau = (cx, cy, put, sens, rayons) => { for (const k of rayons) { const t = k * Math.PI / 8, sx = Math.sin(t), sy = -Math.cos(t);
        if (k % 2 === 0) { const bx = cx + sx * 22, by = cy + sy * 22; poly([[R(bx - sy * 2.7), R(by + sx * 2.7)], [R(cx + sx * 30), R(cy + sy * 30)], [R(bx + sy * 2.7), R(by - sx * 2.7)]], (x, y) => (x - cx) * -sy + (y - cy) * sx < 0 ? 'c' : 'a', 'D', put); }
        else feu(cx + sx * 22.5, cy + sy * 22.5, 2.4, cx + Math.sin(t + 0.13 * sens) * 28.6, cy - Math.cos(t + 0.13 * sens) * 28.6, sens, put); }
      for (let y = -24; y <= 24; y++) for (let x = -24; x <= 24; x++) { const d = Math.hypot(x, y); if (d > 23.6 || d < 18.4) continue; put(cx + x, cy + y, d > 22.6 || d < 19.4 ? 'D' : d > 21.5 ? (x + y < 0 ? 'w' : 'c') : d > 20.5 ? 'F' : x + y < 0 ? 'b' : 'a'); } };
    // une pièce en fusion et sa traînée de feu
    const piece = (x, y, rx, ry, tx, ty, put = px) => { if (tx !== undefined) feu(x, y, Math.min(rx, ry) - 0.6, tx, ty, 1.5, put, 0.9); for (let b = -ry - 1; b <= ry + 1; b++) for (let a = -rx - 1; a <= rx + 1; a++) { const e = (a / (rx + 0.3)) ** 2 + (b / (ry + 0.3)) ** 2, i = (a / (rx - 0.7)) ** 2 + (b / (ry - 0.7)) ** 2, j = (a / (rx - 1.7)) ** 2 + (b / (ry - 1.7)) ** 2; if (e > 1) continue; put(x + a, y + b, i > 1 ? 'D' : j > 1 && rx > 3 ? (a + b < 0 ? 'g' : 'f') : a + b < -1 ? 'y' : a + b < 2 ? 'g' : 'F'); } };
    // une coulure d'or fondu et sa goutte
    const coulure = (x, y, n, put = px) => { for (let i = 0; i < n; i++) { put(x - 1, y + i, 'D'); put(x, y + i, i > n - 3 ? 'w' : 'c'); put(x + 1, y + i, 'a'); put(x + 2, y + i, 'D'); } put(x, y + n, 'D'); put(x + 1, y + n, 'D'); row(x, y + n + 2, 'DD'); put(x - 1, y + n + 3, 'D'); put(x, y + n + 3, 'w'); put(x + 1, y + n + 3, 'a'); put(x + 2, y + n + 3, 'D'); row(x, y + n + 4, 'DD'); };
    // la fissure de magma du torse : un zigzag rouge au cœur blanc
    const fissure = (x, y, d) => d.forEach((k, i) => { px(x + k, y + i, 'R'); px(x + k + 1, y + i, 'y'); });
    if (rear) {
      for (let y = 0; y <= 32; y++) for (let x = 0; x < 96; x++) { if (!org(x, y)) continue; if (y <= 22 || (y <= 25 && (x < (y === 23 ? 48 : 47) || x > (y === 23 ? 54 : y === 24 ? 56 : 57))) || (y >= 26 && x > 57)) efface(x, y); }
      for (let y = 52; y <= 68; y++) for (let x = 18; x <= 76; x++) if ((x < 27 && y > 62) || (x > 67 && y < 60)) px(x, y, '_');
      anneau(52, 38, bk, -1, [2, 3, 4, 5, 14]);
      feu(48, 25, 3, 38, 14, 2, bk); feu(57, 25, 3, 67, 15, -2, bk); feu(50, 23, 3.8, 43, 7, 2, bk); feu(55, 23, 3.8, 62, 8, -2, bk); feu(52, 24, 4.6, 52, 5, -2, bk);
      fissure(48, 42, [2, 1, 0, 0, 1, 2, 3, 3, 2, 1]);
      piece(12, 60, 4, 4, 22, 50, bk); piece(20, 76, 2, 3, 29, 81, bk); piece(85, 65, 4, 4, 91, 53, bk); piece(80, 75, 2, 3, 72, 81, bk); piece(86, 30, 2, 3, 90, 21, bk);
      coulure(31, 40, 4, bk); coulure(57, 75, 3, bk); return; }
    // les mèches d'origine s'effacent : la couronne de flammes prend leur place
    for (let y = 0; y <= 29; y++) for (let x = 0; x < 96; x++) { if (!org(x, y)) continue; const g = y === 21 ? 46 : y === 22 ? 45 : 44; if (!((y >= 21 && x >= g && x <= 57) || (y === 20 && x >= 55 && x <= 57))) efface(x, y); }
    anneau(51, 37, bk, 1, [2, 3, 11, 12, 13, 14]);
    feu(46, 24, 3, 37, 15, -2, bk); feu(56, 23, 3, 66, 13, 2, bk); feu(48, 22, 3.8, 42, 8, -2, bk); feu(54, 22, 3.8, 61, 7, 2, bk); feu(51, 23, 4.6, 51, 5, 2, bk);
    fissure(49, 40, [2, 1, 1, 0, 1, 2, 2, 1, 0, 0, 1, 2]);
    piece(9, 62, 4, 4, 19, 52, bk); piece(16, 44, 2, 3, 22, 36, bk); piece(88, 58, 4, 4, 82, 68, bk); piece(84, 77, 2, 3, 76, 83, bk); piece(88, 27, 2, 3, 92, 18, bk);
    coulure(29, 60, 4, bk); coulure(72, 53, 4, bk); coulure(60, 78, 3, bk);
  },
  sh: (h, s, l, v, n) => n ? [0.9, 0.15, l] : l >= 0.86 ? [0.95, 1, 0.97] : (h < 0.03 || h > 0.9) ? [0.93, 0.6, l * 0.95] : h < 0.085 ? [0.8, 0.6, l < 0.5 ? 0.74 : l < 0.6 ? 0.85 : 0.93] : [0.02 - v * 0.04, 0.62, l + 0.06],
  sup: (h, s, l, v, n) => n ? [0.6, 0.3, l * 0.5] : l >= 0.86 ? [0.53, 1, 0.95] : (h < 0.03 || h > 0.9) ? [0.66, 0.8, l * 0.6] : h < 0.085 ? [0.57, 1, 0.3 + (l - 0.45) * 1.6] : [0.71, 0.42, l > 0.75 ? 0.5 : 0.15 + (l - 0.549) * 1.08] },

// Méga-Milobellus, pour Elisa « la Marée » : la Reine des Marées. Corps de nacre aux reflets rose et turquoise, antennes devenues deux grands voiles
// de sirène qui se referment en cœur (rose, violet, turquoise), diadème d'or à cinq pointes, queue ouverte en immense roue irisée avec une perle
// au bout de chaque plume, une arche d'eau perlée derrière elle et quelques bulles qui montent
m350: { dex: 350, swap: { ffe6b4: 'eef2ff', debd8b: 'b9c4ec', ffffe6: 'fbfcff', '7b5252': '464e90', b43952: 'b8308a', e65262: 'e85aae', ee6a7b: 'ff9ad6', '622929': '4c1658', '833939': '74226e', '39acd5': '3fe0c8', '087b9c': '0f9a8c', '313131': '2c2470', '000000': '14102a' },
  pal: { '#': '14102a', d: 'b8308a', r: 'e85aae', p: 'ff9ad6', u: '6a34c8', v: '9a5cf0', V: 'bc94ff', t: '0f9a8c', c: '3fe0c8', C: '86f4e0', o: 'c8841c', g: 'f4b830', G: 'ffe68a', n: '0e4a80', a: '2a8ad0', A: '6fd0f4', L: 'c8f4ff', W: 'ffffff', P: 'ffd0ec', Q: 'c4fff2', k: 'e6f6ff', K: 'b4d6f0' },
  draw(row, px, back, rear, org) { const off = new Set(), K = (x, y) => x + y * 96, rad = Math.PI / 180;
    const efface = (x, y) => { if (org(x, y)) { off.add(K(x, y)); px(x, y, '_'); } };
    const bk = (x, y, ch) => { if (x >= 2 && x <= 93 && y >= 4 && y <= 85 && (!org(x, y) || off.has(K(x, y)))) px(x, y, ch); };   // derrière le corps
    const add = (S, x, y, ch) => { if (x >= 0 && x < 96 && y >= 0 && y < 96) S.set(K(x, y), ch); };
    const pose = (S, put, out = '#') => { for (const k of S.keys()) { const x = k % 96, y = k / 96 | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!S.has(K(x + a, y + b))) put(x + a, y + b, out); } for (const [k, ch] of S) put(k % 96, k / 96 | 0, ch); };
    // un voile : un ruban souple le long d'une courbe, étroit à la racine, large vers le bout, un bord qui ondule ; rose, puis violet, puis turquoise
    const voile = (P, W, put, f = 1) => { const S = new Map(), n = P.length - 1, at = t => { const i = Math.min(n - 1, Math.floor(t)), u = t - i, p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n, i + 2)]; return [0, 1].map(k => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * u * u * u)); };
      const N = n * 40; for (let j = 0; j <= N; j++) { const u = j / N, [x, y] = at(u * n), [x1, y1] = at(Math.max(0, u * n - 0.03)), [x2, y2] = at(Math.min(n, u * n + 0.03)), l = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / l * f, ny = (x2 - x1) / l * f, w = W(u), w2 = w * (1 + 0.35 * Math.sin(u * 15) * Math.min(1, u * 3)), z = u < 0.3 ? 'drp' : u < 0.58 ? 'uvV' : 'tcC';
        for (let e = -w2; e <= w; e += 0.4) add(S, Math.round(x + nx * e), Math.round(y + ny * e), z[e < -w * 0.45 ? 2 : e > w * 0.35 ? 0 : 1]); }
      pose(S, put); };
    const vw = m => u => 0.3 + m * Math.sin(Math.PI * Math.pow(u, 0.9));
    // la roue : des plumes en éventail autour du bout de la queue, des bandes de couleur, une perle au bout de chaque plume
    const roue = (cx, cy, R, a0, a1, N, put) => { const S = new Map(); for (let y = cy - R - 12; y <= cy + R + 2; y++) for (let x = cx - R - 2; x <= cx + R + 2; x++) { const dx = x - cx, dy = cy - y, r = Math.hypot(dx, dy); let a = Math.atan2(dy, dx) / rad; if (a < a0) a += 360; if (a > a1) continue;
        const t = (a - a0) / (a1 - a0) * N, k = Math.min(N - 1, Math.floor(t)), f = t - k, e = Math.abs(f - 0.5) * 2, ac = (a0 + (k + 0.5) / N * (a1 - a0)) * rad, Rk = R + 9 * Math.max(0, Math.sin(ac)) ** 2 - (k % 2 ? 4 : 0), Re = Rk - 3.5 * Math.pow(e, 2.2); if (r > Re) continue;
        const u = r / Re, T = e > 0.8 && r > 8 ? 0 : f < 0.36 ? 2 : 1, q = Math.hypot(x - (cx + Math.cos(ac) * (Rk - 5)), y - (cy - Math.sin(ac) * (Rk - 5)));
        add(S, x, y, q <= 1.5 ? 'W' : q <= 2.4 ? 'u' : u < 0.40 ? 'tcC'[T] : u < 0.46 ? 'ogG'[T] : u < 0.66 ? 'drp'[T] : u < 0.72 ? 'ogG'[T] : u < 0.93 ? 'uvV'[T] : 'tCC'[T]); }
      pose(S, put); };
    // l'arche d'eau : un grand arc qui ondule, des perles posées dessus
    const arche = (cx, cy, R, a0, a1, put) => { const S = new Map(); for (let y = cy - R - 6; y <= cy + R + 6; y++) for (let x = cx - R - 6; x <= cx + R + 6; x++) { const dx = x - cx, dy = cy - y, r = Math.hypot(dx, dy); let a = Math.atan2(dy, dx) / rad; if (a < a0) a += 360; if (a > a1) continue;
        const k = Math.min(1, (a - a0) / 30, (a1 - a) / 30), w = 0.6 + 2 * k, e = r - (R + 1.3 * Math.sin(a * rad * 7)); if (Math.abs(e) > w) continue; add(S, x, y, e > w * 0.35 ? 'L' : e > -w * 0.45 ? 'A' : 'a'); }
      pose(S, put, 'n');
      for (let a = a0 + 14; a < a1 - 8; a += 21) { const R2 = R + 1.3 * Math.sin(a * rad * 7), X = Math.round(cx + Math.cos(a * rad) * R2), Y = Math.round(cy - Math.sin(a * rad) * R2); for (let b = -3; b <= 3; b++) for (let c = -3; c <= 3; c++) { const q = c * c + b * b; if (q <= 9) put(X + c, Y + b, q > 4.5 ? 'n' : c + b < -1 ? 'W' : c + b < 2 ? 'k' : 'K'); } } };
    // le moyeu de la roue : une grosse perle sertie d'or ; les bulles
    const moyeu = (x, y) => { for (let b = -4; b <= 4; b++) for (let c = -4; c <= 4; c++) { const q = Math.hypot(c, b); if (q <= 4.3) px(x + c, y + b, q > 3.4 ? '#' : q > 2.3 ? (c + b < -1 ? 'G' : c + b > 2 ? 'o' : 'g') : c + b < -1 ? 'W' : c + b < 2 ? 'k' : 'K'); } };
    const bulle = (x, y, r) => { for (let b = -r - 1; b <= r + 1; b++) for (let c = -r - 1; c <= r + 1; c++) { const q = Math.hypot(c, b); if (q <= r + 0.4 && q > r - 0.6) bk(x + c, y + b, c + b < 0 ? 'A' : 'a'); } if (r > 1) bk(x - 1, y - 1, 'W'); else bk(x, y, 'W'); };
    // les rubans de la tête changent de couleur en descendant ; les taches de la queue deviennent de l'or ; la nacre a des reflets rose et turquoise
    const fam = { b43952: 0, e65262: 1, ee6a7b: 2 }, LU = 'ffe6b4', OM = 'debd8b', V4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], peint = (zone, or) => { for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) { const o = org(x, y); if (!o || off.has(K(x, y))) continue; const k = fam[o];
      if (k !== undefined) { if (or(x, y)) px(x, y, k ? 'G' : 'g'); else px(x, y, ['drp', 'uvV', 'tcC'][zone(x, y)][rear ? Math.min(2, k + 1) : k]); }
      else if (y < (rear ? 46 : 44)) continue; else if (org(x - 1, y) !== o && org(x + 1, y) !== o) continue;   // pas dans le tramage
      else if (o === LU && V4.some(([a, b]) => org(x + a, y + b) === OM)) px(x, y, 'P'); else if (o === OM && V4.some(([a, b]) => org(x + a, y + b) === LU)) px(x, y, 'Q'); } };
    if (rear) {
      for (let y = 4; y <= 48; y++) for (let x = 0; x < 96; x++) if ((x <= 34) || (x >= 44 && x <= 59 && y <= 28) || (x >= 69 && y <= 28) || (x >= 70 && y <= 31)) efface(x, y);
      arche(50, 52, 42, -20, 170, bk);
      roue(29, 47, 27, 78, 258, 11, bk);
      voile([[58, 28], [51, 21], [50, 12], [54, 8], [60, 8], [63, 12]], vw(3.2), bk, -1);
      voile([[71, 30], [79, 24], [86, 15], [83, 8], [75, 7], [70, 11]], vw(3.6), bk);
      peint((x, y) => y < 42 ? 0 : y < 54 ? 1 : 2, (x, y) => (x >= 50 && x <= 64 && y >= 56 && y <= 64) || (y >= 65 && x <= 42));
      row(63, 21, 'C'); row(63, 22, 'c'); row(61, 23, 'p.g.p'); row(61, 24, 'g.g.G'); row(61, 25, 'gggGG'); row(60, 26, 'ogggGGo'); row(60, 27, 'ogggGGGo'); row(60, 28, 'oooooooo');
      moyeu(29, 47); bulle(5, 72, 2); bulle(9, 81, 1); bulle(3, 64, 1);
      return; }
    for (let y = 4; y <= 48; y++) for (let x = 0; x < 96; x++) if ((x <= 24 && y <= 30) || (x <= 31 && y <= 14) || (x >= 42 && x <= 60 && y <= 30) || (x >= 60 && y <= 46) || (x >= 68 && y <= 48)) efface(x, y);
    arche(46, 52, 42, 10, 200, bk);
    roue(65, 46, 28, -78, 102, 11, bk);
    voile([[24, 32], [16, 25], [10, 15], [14, 8], [22, 7], [27, 11]], vw(3.6), bk, -1);
    voile([[43, 31], [49, 23], [51, 13], [48, 8], [43, 8], [40, 12]], vw(3.2), bk);
    peint((x, y) => y < 47 ? 0 : y < 61 ? 1 : 2, (x, y) => (y >= 62 && y <= 66 && x >= 52) || (y >= 67 && x >= 62) || (x === 57 && y === 67));
    // le diadème : cinq pointes d'or, une perle sur chacune, une gemme au milieu
    row(33, 21, 'C'); row(33, 22, 'c'); row(31, 23, 'p.g.p'); row(31, 24, 'g.g.g'); row(29, 25, 'p.Gopog.p'); row(29, 26, 'goGgrggog'); row(28, 27, 'oGGGGggggoo'); row(28, 28, 'oooooooooooo');
    moyeu(64, 46); px(34, 37, 'W'); bulle(86, 68, 2); bulle(91, 61, 1); bulle(89, 78, 1);
  },
  // chromatique : nacre dorée et corail, perles blanches, l'arche reste d'eau claire
  sh: (h, s, l, v, n) => n ? [0.13, 0.5, l] : h >= 0.59 && h < 0.675 ? (l > 0.975 ? [0.14, 1, 0.93] : l > 0.86 ? [0.125, 1, 0.77] : l > 0.7 ? [0.095, 0.8, 0.57] : [0.06, 0.65, 0.28]) : h >= 0.675 && h < 0.7 ? [0.97, 0.7, 0.2] : h >= 0.515 && h < 0.59 ? [0.48, 0.7, l] : h >= 0.44 && h < 0.515 ? [0.07, 0.75, 0.35 + l * 0.82] : h >= 0.7 && h < 0.82 ? [0.975, 0.85, l * 0.75] : h >= 0.82 && h < 0.97 ? [0.02, 0.95, l] : l < 0.5 ? [0.04, 0.7, 0.38] : l < 0.7 ? [0.1, 0.55, 0.86] : [0.12, 0.7, 0.95],
  // SUPER chromatique : la reine des abysses, corps bleu nuit, voiles et roue qui luisent (cyan, magenta, or)
  sup: (h, s, l, v, n) => n ? [0.5, 1, 0.94] : h >= 0.59 && h < 0.675 ? [0.645, 0.65, l > 0.975 ? 0.4 : l > 0.86 ? 0.27 : l > 0.7 ? 0.18 : 0.1] : h >= 0.675 && h < 0.7 ? [0.66, 0.7, 0.07] : h >= 0.515 && h < 0.59 ? [0.56, 1, l] : h >= 0.44 && h < 0.515 ? [0.5, 1, l > 0.8 ? 0.6 : Math.min(0.85, l * 1.1)] : h >= 0.7 && h < 0.82 ? [0.72, 0.75, l * 0.5] : h >= 0.82 && h < 0.97 ? [0.9, 1, l > 0.85 ? 0.5 : l * 0.95] : [0.13, 1, l] },

// Méga-Suicune, pour « Suicune » du Conseil des 4 : l'Aurore du Nord. Le cristal du front devient une couronne de bois de glace (sept éclats en éventail),
// la crinière devient une aurore boréale (vert au ras du corps, turquoise, violet) dont les rayons roses montent derrière lui, les rubans sont des rivières gelées
// terminées par des pointes de glace, le givre prend les pattes et des éclats de givre flottent autour. Chromatique : argent, aube rose et or. Super : nuit polaire
m245: { dex: 245, swap: { '7bbdff': '5c8cf0', '5a7bd5': '3c5ccc', '31418b': '22307c', bdeeff: 'bff4ff', bdbdbd: 'c8e4f8', '838383': '7cb0e0', '525252': '3c70a8', dedede: 'e4f2fc' },
  pal: { '#': '10182c', W: 'ffffff', I: 'e4f6ff', c: 'a4dcff', k: '58a4e8', e: 'c8ffd0', G: '5ae896', g: '28b478', h: '0f6a48', f: 'a8fff4', T: '30dcd4', t: '189ca4', u: '0c6060', l: 'd4a8ff', V: '9c64f0', v: '6a3cc4', D: '3c1c7c', P: 'ff8cd8', p: 'd850b0', q: '7a2070' },
  draw(row, px, back, rear, org) { const { ln, poly } = KIT(px, back), MANE = { c594de: 0, ac6ad5: 1, '7b5ab4': 2, '52397b': 3 }, ICE = { '7bbdff': 'I', '5a7bd5': 'c', '31418b': 'k' }, BANDS = ['eGgh', 'fTtu', 'lVvD'];
    // l'aurore : la crinière repeinte en trois voiles (vert au ras du corps, turquoise, violet), les plis d'origine gardés
    const aurore = (base, slope) => { for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) { const m = MANE[org(x, y)]; if (m === undefined) continue; const d = base + x * slope - y + Math.sin(x * 0.45) * 1.5 + Math.sin(x * 0.19 + 1) * 1.2; px(x, y, BANDS[d < 8 ? 0 : d < 15 ? 1 : 2][m]); } };
    // une forme ajoutée : on la pose avec son contour sombre
    const pose = (S, out, put) => { for (const [k] of S) { const [x, y] = k.split(',').map(Number); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!S.has((x + a) + ',' + (y + b)) && y + b >= 4) put(x + a, y + b, out); } for (const [k, ch] of S) { const [x, y] = k.split(',').map(Number); put(x, y, ch); } };
    // les rayons : ils montent du haut de la crinière, penchés par le vent
    const SEQ = [[2, 1], [2, 0.6], [3, 0.85], [1, 0.45], [2, 0.95], [2, 0.5], [3, 0.75], [2, 1], [1, 0.55], [2, 0.8]];
    const rayons = (x0, x1, top) => { const R = new Map(); let i = 0, x = x0; while (x <= x1) { const [w, f] = SEQ[i++ % SEQ.length]; for (let a = 0; a < w && x + a <= x1; a++) { const X = x + a; let y = 0; while (y < 96 && MANE[org(X, y)] === undefined) y++; if (y >= 96) continue; const n = Math.round((y - top(X)) * f) - (a ? a : 0); for (let k = 1; k <= n; k++) { const q = k / n, Y = y - k; if (Y < 5) continue; R.set(X + ',' + Y, a === 0 ? (q < 0.35 ? 'l' : q < 0.7 ? 'P' : 'p') : (q < 0.35 ? 'V' : q < 0.7 ? 'p' : 'q')); } } x += w; } pose(R, 'D', back); };
    // un éclat de glace : pointu, une face claire, une arête blanche, une face dans l'ombre
    const eclat = (bx, by, tx, ty, w, put = px) => { const dx = tx - bx, dy = ty - by, n = Math.hypot(dx, dy), nx = -dy / n, ny = dx / n, lit = -nx - ny > 0 ? 1 : -1, P = (u, s) => [Math.round(bx + dx * u + nx * s), Math.round(by + dy * u + ny * s)], P1 = P(0, w * 0.5), P2 = P(0, -w * 0.5);
      poly([P1, P(0.3, w * 0.8), [tx, ty], P(0.3, -w * 0.8), P2], (x, y) => { const s = ((x - bx) * nx + (y - by) * ny) * lit, u = ((x - bx) * dx + (y - by) * dy) / n / n; return Math.abs(s) < 0.6 ? 'W' : s > 0 ? 'I' : u < 0.25 ? 'k' : 'c'; }, '#', put);
      let i = 0; ln(P1[0], P1[1], P2[0], P2[1], (x, y) => { i++; }); const m = i; i = 0; ln(P1[0], P1[1], P2[0], P2[1], (x, y) => { i++; if (i > 1 && i < m) put(x, y, 'c'); }); };
    // un éclat de givre en suspension
    const givre = (x, y, g) => (g ? ['..#..', '.#W#.', '.#I#.', '#WIc#', '.#c#.', '.#k#.', '..#..'] : ['..#..', '.#W#.', '#WIc#', '.#c#.', '..#..']).forEach((s, j) => { for (let i = 0; i < 5; i++) if (s[i] !== '.') back(x + i - 2, y + j, s[i]); });
    const cristal = ok => { for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) { const c = ICE[org(x, y)]; if (c && ok(x, y)) px(x, y, c); } };
    // le givre prend les pattes : le bas de chaque patte devient de la glace
    for (let x = 0; x < 96; x++) { let b = 95; while (b > 0 && !org(x, b)) b--; if (b < 70) continue; for (let y = b - 5 - (x % 3 ? 0 : 1); y <= b; y++) { const c = ICE[org(x, y)]; if (c) px(x, y, c); } }
    if (rear) {
      aurore(24.6, 0.28); rayons(12, 50, x => 6.5 + 2.5 * Math.sin(x * 0.3 + 1) + Math.max(0, x - 42) * 1.4 + Math.max(0, 19 - x) * 1.3);
      cristal((x, y) => y <= 27 && x >= 50);
      eclat(53, 16, 41, 9, 4); eclat(54, 12, 49, 4, 5); eclat(61, 11, 58, 4, 3); eclat(59, 14, 67, 4, 5); eclat(72, 13, 83, 12, 3); eclat(64, 18, 77, 8, 5); eclat(68, 22, 84, 17, 4);
      eclat(84, 57, 90, 51, 3); eclat(83, 58, 93, 65, 5); eclat(10, 39, 2, 33, 4); eclat(10, 45, 5, 50, 3);
      givre(5, 24, 0); givre(6, 60, 1); givre(90, 40, 1);
      return; }
    aurore(49.6, -0.12); rayons(46, 85, x => 9 + 3 * Math.sin(x * 0.3) + Math.max(0, 54 - x) * 1.2 + Math.max(0, x - 77) * 1.6);
    cristal((x, y) => y <= 33 ? x <= 37 : y <= 35 && x >= 17 && x <= 23);
    eclat(34, 21, 46, 11, 4); eclat(33, 15, 37, 4, 5); eclat(24, 12, 28, 5, 3); eclat(27, 19, 20, 5, 5); eclat(15, 18, 5, 18, 3); eclat(23, 25, 9, 12, 5); eclat(20, 30, 6, 25, 4);
    eclat(14, 56, 7, 51, 3); eclat(16, 57, 4, 63, 5); eclat(25, 65, 17, 71, 3); eclat(81, 45, 91, 41, 3); eclat(79, 51, 89, 54, 3);
    givre(7, 38, 1); givre(90, 62, 1); givre(90, 24, 0);
  },
  sh: (h, s, l, v, n) => { const d = h * 360; if (n) return [h, s, l]; if (d >= 186 && d < 215) return [0.93, 0.55, l + (1 - l) * 0.15]; if (d >= 215 && d < 248) return [0.61, 0.08, l * 1.05 + 0.06]; if (d >= 100 && d < 166) return [0.14, 1, l]; if (d >= 166 && d < 186) return [0.085, 1, l + 0.04]; if (d >= 248 && d < 295) return [0.94, 0.9, l]; if (d >= 295 && d < 345) return [0.89, 0.85, l + 0.08]; return [h, s, l]; },
  sup: (h, s, l, v, n) => { const d = h * 360; if (n) return [h, s, l]; if (d >= 186 && d < 215) return [0.6, s * 0.3, l + (1 - l) * 0.2]; if (d >= 215 && d < 248) return [0.64, 0.72, l * 0.42 + 0.02]; if (d >= 100 && d < 166) return [0.125, 1, l]; if (d >= 166 && d < 186) return [0.37, 1, l * 0.92]; if (d >= 248 && d < 295) return [0.88, 0.95, l]; if (d >= 295 && d < 345) return [0.96, 1, l]; return [h, s, l]; } },

// Méga-Corvaillus, pour Axel : le Seigneur de l'Ouragan. Armure d'acier d'orage à liserés bleu électrique, haut cimier de foudre,
// ailes ouvertes en éventail de lames d'épée, queue en lames, yeux rouges, et derrière lui l'œil d'un cyclone traversé d'éclairs
m823: { dex: 823, swap: { '251d4e': '1c1f40', '303360': '2a3058', '434475': '3b4576', '4d5488': '1f7fe8', '646ca8': '3fb8ff', '18173d': '16173a', '2c2b58': '222748', '3e3d6d': '343c66', '4e4150': '596070', '2e262f': '2c2e3c', f30101: 'ff1a1a', ffa8a8: 'ffd0c0' },
  pal: { '#': '0a0a12', a: '1c1f40', b: '2a3058', d: '3b4576', h: '5a6aa8', T: '1f7fe8', c: '3fb8ff', C: '8fe6ff', W: 'ffffff', m: '596070', M: '9ba1ae', L: 'd6dae2', e: '2f4a68', u: '5f86a8', q: '8fb4cf', R: 'ff1a1a', r: 'a80c18', p: 'ffd0c0' },
  draw(row, px, back, rear, org) { const { ln, poly, arc } = KIT(px, back), sol = rear ? 79 : 81;
    // l'œil du cyclone : deux bras de vent enroulés en spirale, derrière lui
    const cyclone = (cx, cy, R, sx, dir, ph) => { for (let y = cy - R; y <= cy + R; y++) for (let x = Math.round(cx - R / sx); x <= cx + R / sx; x++) { const dx = (x - cx) * sx, dy = y - cy, r = Math.hypot(dx, dy); if (r > R || r < 5) continue; const u = (Math.atan2(dy, dx) / 6.2832 * 2 * dir - r / 10 + ph + 99) % 1, w = 0.58 * Math.min(1, (R - r) / 8 + 0.1); if (u > w) continue; const f = u * 10, g = (w - u) * 10; back(x, y, f < 1 || g < 1 ? 'e' : g < 2.4 ? 'q' : 'u'); } };
    // une rémige-épée : du corps (bx, by) à la pointe (tx, ty), arête claire, fil bleu électrique
    const lame = (bx, by, tx, ty, w, put = back) => { const n = Math.hypot(tx - bx, ty - by), ux = (tx - bx) / n, uy = (ty - by) / n; let nx = -uy, ny = ux; if (ny > 0) { nx = -nx; ny = -ny; } const m = 0.68, P = (k, s) => [Math.max(2, Math.min(93, Math.round(bx + ux * n * k + nx * s))), Math.max(4, Math.min(sol, Math.round(by + uy * n * k + ny * s)))];
      poly([P(0, w * 0.6), P(m, w), [tx, ty], P(m, -w), P(0, -w * 0.6)], (x, y) => { const k = ((x - bx) * ux + (y - by) * uy) / n, sd = (x - bx) * nx + (y - by) * ny, hw = k < m ? w * (0.6 + 0.4 * k / m) : w * (1 - k) / (1 - m); return k > 0.94 ? 'W' : sd > hw - 1.3 ? 'c' : sd > 0.5 ? 'L' : sd > -0.5 ? 'W' : sd > -hw + 1.4 ? 'M' : 'm'; }, '#', put); };
    // une aile : un bras d'armure de l'épaule (sx, sy) au poignet (wx, wy), et les lames [angle, longueur, largeur] du poignet vers l'épaule
    const aile = (sx, sy, cx, cy, wx, wy, F, wd) => { const B = t => [(1 - t) * (1 - t) * wx + 2 * t * (1 - t) * cx + t * t * sx, (1 - t) * (1 - t) * wy + 2 * t * (1 - t) * cy + t * t * sy];
      F.forEach(([a, L, w], i) => { const [bx, by] = B(i / (F.length - 1)), r = a * Math.PI / 180; lame(Math.round(bx), Math.round(by), Math.max(2, Math.min(93, Math.round(bx + Math.cos(r) * L))), Math.max(4, Math.min(sol, Math.round(by + Math.sin(r) * L))), w); });
      const up = [], dn = [], mid = []; for (let i = 0; i <= 8; i++) { const t = i / 8, [x, y] = B(t), [x2, y2] = B(t + 0.01), n = Math.hypot(x2 - x, y2 - y), nx = -(y2 - y) / n, ny = (x2 - x) / n, k = wd * (0.55 + 0.45 * t); up.push([Math.round(x + nx * k), Math.round(y + ny * k)]); dn.unshift([Math.round(x - nx * k), Math.round(y - ny * k)]); mid.push([Math.round(x), Math.round(y)]); }
      poly([...up, ...dn], 'd', '#', back); for (let i = 0; i + 1 < mid.length; i++) ln(mid[i][0], mid[i][1], mid[i + 1][0], mid[i + 1][1], (x, y) => back(x, y, 'c')); };
    const cimier = (pts, f) => poly(pts, (x, y) => { const g = y + f(x); return g < 9 ? 'W' : g < 13 ? 'C' : g < 17 ? 'c' : 'T'; });
    // une épaulière : plaque bombée, reflet en haut, liseré bleu en bas
    const epaule = (pts, y0) => { poly(pts, (x, y) => y <= y0 ? 'h' : y <= y0 + 2 ? 'd' : y <= y0 + 4 ? 'b' : 'c'); };
    if (rear) {
      cyclone(48, 43, 36, 0.82, -1, 0.3);
      arc([[40, 5], [37, 10], [41, 13], [38, 19]]); arc([[79, 58], [75, 63], [79, 66], [74, 73]]);
      aile(43, 39, 30, 19, 17, 10, [[202, 12, 3], [188, 15, 3.4], [172, 19, 3.8], [156, 25, 4], [140, 30, 4], [125, 31, 3.8], [112, 26, 3.4]], 2.6);
      aile(62, 37, 72, 21, 82, 11, [[-22, 12, 3], [-8, 12, 3.2], [8, 17, 3.6], [24, 21, 3.8], [40, 26, 4], [55, 28, 3.8], [68, 26, 3.4]], 2.6);
      for (const [bx, by, tx, ty, w] of [[28, 68, 9, 79, 3], [27, 66, 2, 72, 3.2], [27, 63, 4, 60, 3]]) lame(bx, by, tx, ty, w);
      // les plaques du dos prennent un fil bleu sous chaque arête
      for (let y = 34; y <= 66; y++) for (let x = 18; x <= 62; x++) { const o = org(x, y); if ((o === '303360' || o === '434475') && org(x, y - 1) === '010101' && org(x, y + 1) !== '010101') px(x, y, 'T'); }
      epaule([[39, 37], [41, 33], [46, 31], [51, 33], [52, 37], [47, 39], [42, 39]], 33); row(44, 33, 'WW');
      cimier([[55, 19], [50, 14], [54, 15], [49, 8], [55, 11], [54, 4], [60, 9], [63, 6], [64, 12], [68, 11], [66, 19]], x => (66 - x) * 0.12);
      return; }
    cyclone(47, 44, 36, 0.82, 1, 0);
    arc([[27, 5], [30, 10], [26, 13], [30, 19]]); arc([[25, 56], [20, 61], [23, 64], [17, 70], [19, 74]]); arc([[62, 5], [59, 10], [63, 13], [60, 18]]);
    aile(29, 34, 22, 20, 15, 11, [[202, 11, 3], [188, 13, 3.2], [172, 15, 3.6], [156, 19, 3.8], [140, 23, 4], [125, 25, 3.8], [112, 23, 3.4]], 2.6);
    aile(57, 33, 66, 19, 76, 11, [[-22, 14, 3], [-8, 18, 3.4], [8, 21, 3.8], [24, 25, 4], [40, 28, 4], [55, 29, 3.8], [68, 27, 3.4]], 2.6);
    for (const [bx, by, tx, ty, w] of [[66, 64, 79, 78, 3], [67, 62, 89, 71, 3.2], [67, 60, 92, 60, 3]]) lame(bx, by, tx, ty, w);
    cimier([[35, 20], [35, 15], [37, 10], [39, 14], [41, 8], [44, 4], [46, 10], [50, 6], [53, 7], [52, 12], [57, 11], [58, 13], [53, 18], [49, 21]], x => (x - 35) * 0.12);
    epaule([[48, 34], [51, 29], [57, 26], [63, 28], [65, 33], [60, 36], [52, 36]], 29); row(54, 28, 'WW');
    // la gemme du plastron, les yeux de braise
    px(33, 35, '#'); row(32, 36, '#C#'); row(31, 37, '#CWc#'); row(31, 38, '#ccT#'); row(32, 39, '#T#'); px(33, 40, '#');
    px(39, 23, 'R'); px(41, 23, 'r');
  },
  sh: (h, s, l, v, n) => (h < 0.08 || h > 0.92) && s > 0.5 ? [0.4, 1, l] : n ? [0.12, 0.28, l] : h > 0.61 ? [0.07 + l * 0.04, 0.6, 0.12 + l * 1.05] : s >= 0.7 ? [0.46, 0.75, l * 0.9] : [0.12, 0.85, l * 0.9 + 0.1],
  sup: (h, s, l, v, n) => (h < 0.08 || h > 0.92) && s > 0.5 ? [0.57, 1, l] : n ? (l > 0.9 ? [0, 0, l] : [0.07 + l * 0.08, 0.85, l * 0.85 + 0.03]) : h > 0.61 ? (l < 0.22 ? [0.64, 0.26, 0.48 + l] : [0.11, 0.45, 0.74 + (l - 0.18) * 1.25]) : s >= 0.7 ? [0.12, 0.95, l * 0.9 + 0.05] : [0.56, 0.9, 0.42 + l * 0.5] },

// Méga-Arceus, pour WiWi le Créateur : « le Premier Jour ». Un immense double halo d'or serti de douze gemmes (une par couleur du monde),
// le bas du corps devenu ciel étoilé qui remonte vers le blanc, la crinière en traîne de nébuleuse, une couronne d'or, des sabots de lumière.
m493: { dex: 493, swap: { '837300': '9a6c14', bda418: 'dca62a', dec539: 'f6d44e', ffee5a: 'fbf0a0' },
  pal: { '#': '101010', W: 'ffffff', S: '9a6c14', O: 'dca62a', Y: 'f6d44e', Z: 'fbf0a0', y: 'f2d27a', z: 'fbf0b4', Q: 'b04ad0', R: 'e68cf0',
    1: 'd4cef6', 2: 'ada0ea', 3: '8468d8', 4: '6044be', 5: '44309e', 6: '31237e', 7: '221a60', 8: '181446',
    A: 'ff99a2', a: 'ff1f33', m: 'a8000f', B: 'ffc499', b: 'ff7d1f', n: 'a84700', C: 'fff299', c: 'ffe21f', o: 'a89200', D: 'd8ff99', d: 'aaff1f', p: '68a800', E: '99ffa9', e: '1fff43', q: '00a81b', F: '99ffe0', f: '1fffbc', r: '00a876',
    G: '99f3ff', g: '1fe4ff', s: '0094a8', H: '99c2ff', h: '1f78ff', t: '0043a8', I: 'a199ff', i: '311fff', u: '0d00a8', J: 'd299ff', j: '9c1fff', v: '5e00a8', K: 'ff99f5', k: 'ff1fe9', w: 'a80097', L: 'ff99c4', l: 'ff1f7d', x: 'a80047' },
  draw(row, px, back, rear, org) { const { ln, poly } = KIT(px, back);
    const hash = (x, y) => (Math.imul(x, 73856093) ^ Math.imul(y, 19349663)) >>> 0, TON = { e6e6ee: 0, b4b4bd: 1, '83838b': 2, '5a5a62': 2, '7b8394': 2, '5a6273': 3, '394152': 4 }, OR = { '837300': 'y', bda418: 'z', dec539: 'W', ffee5a: 'W' };
    const neb = (x, y) => Math.sin(x * 0.31 + y * 0.17) + Math.sin(y * 0.43 - x * 0.11);
    const ciel = (x, y, i, t) => px(x, y, i >= 5 && hash(x, y) % 23 === 0 ? 'W' : i >= 4 && i <= 7 && neb(x, y) > 1.4 ? (!t && neb(x, y) > 1.9 ? 'R' : 'Q') : String(i));
    // le double halo, derrière le corps : deux anneaux d'or, douze gemmes sur le grand, douze perles sur le petit
    const halo = (cx, cy, a0, sous) => { for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) { const d = Math.hypot(x - cx, y - cy), a = Math.round(d - 36), b = Math.round(d - 28), lum = (x - cx) + (y - cy) < -20;
        if (a >= -2 && a <= 2) back(x, y, a === -2 || a === 2 ? '#' : a === 1 ? (lum ? 'Z' : 'Y') : a === 0 ? (lum ? 'Y' : 'O') : 'S'); else if (b >= -1 && b <= 2) back(x, y, b === -1 || b === 2 ? '#' : b === 1 ? (lum ? 'Z' : 'Y') : 'O'); }
      for (let k = 0; k < 12; k++) { const u = (k * 30 + a0) * Math.PI / 180, gx = Math.round(cx + Math.cos(u) * 36), gy = Math.round(cy + Math.sin(u) * 36), L = 'ABCDEFGHIJKL'[k], M = 'abcdefghijkl'[k], D = 'mnopqrstuvwx'[k];
        let vu = 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (!org(gx + a, gy + b)) vu++; if (sous.includes(k)) vu = 0;
        if (vu >= 12) for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) { const e = a * a + b * b; if (e <= 11) back(gx + a, gy + b, e > 5 ? '#' : a + b < -1 ? L : a + b < 2 ? M : D); } if (vu >= 12) back(gx - 1, gy - 1, 'W');
        const u2 = (k * 30 + a0 + 15) * Math.PI / 180, hx = Math.round(cx + Math.cos(u2) * 28.5), hy = Math.round(cy + Math.sin(u2) * 28.5), k2 = (k + 6) % 12; let net = 1; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (org(hx + a, hy + b)) net = 0;
        if (net) for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const e = a * a + b * b; if (e <= 5) back(hx + a, hy + b, e > 2 ? '#' : a + b < 0 ? 'ABCDEFGHIJKL'[k2] : a + b < 1 ? 'abcdefghijkl'[k2] : 'mnopqrstuvwx'[k2]); } } };
    // une traîne de nébuleuse : voile courbe (courbe de Bézier) qui enfle puis s'affine, cœur rose, bord indigo, semée d'étoiles
    const traine = (P, rm, c0) => { const n = 90, F = new Map(), O = new Set(), bz = (u, k) => (1 - u) ** 3 * P[0][k] + 3 * (1 - u) ** 2 * u * P[1][k] + 3 * (1 - u) * u * u * P[2][k] + u ** 3 * P[3][k];
      for (let i = 0; i <= n; i++) { const u = i / n, X = bz(u, 0), Y = bz(u, 1), R = rm * Math.pow(Math.sin(Math.PI * (0.22 + 0.78 * u)), 0.8) + 0.4; for (let b = -Math.ceil(R) - 1; b <= R + 1; b++) for (let a = -Math.ceil(R) - 1; a <= R + 1; a++) { const e = Math.hypot(a, b), key = Math.round(X + a) + ',' + Math.round(Y + b); if (e <= R) { const q = F.get(key); if (!q || e / R < q[1]) F.set(key, [u, e / R, b / R]); } else if (e <= R + 1) O.add(key); } }
      for (const key of O) if (!F.has(key)) { const [x, y] = key.split(',').map(Number); px(x, y, '#'); }
      for (const [key, [u, e, s]] of F) { const [x, y] = key.split(',').map(Number), i = Math.min(8, Math.max(1, c0 + Math.round(u * (7 - c0)) + (s > 0.35 ? 1 : s < -0.45 ? -1 : 0)));
        px(x, y, i >= 5 && hash(x, y) % 9 === 0 ? 'W' : e < 0.5 && s <= 0.2 && u > 0.12 && u < 0.8 ? (u < 0.3 ? '1' : u < 0.55 ? 'R' : 'Q') : String(i)); } };
    const etoile = (x, y, n) => { for (let k = n; k >= 1; k--) { const ch = k === n ? 'Y' : k === 1 ? 'Z' : 'Y'; back(x - k, y, ch); back(x + k, y, ch); back(x, y - k, ch); back(x, y + k, ch); } if (n >= 3) for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) back(x + a, y + b, 'Y'); back(x, y, 'W'); };
    // la couronne : un bandeau d'or sur le front, trois pointes d'or derrière les deux cornes (f = +1 de face, la pointe du milieu porte un losange et une gemme)
    const couronne = (x0, x1, y, mid, av, ar) => { poly(av, 'Y', '#', back); poly(ar, 'Y', '#', back); const [mx, my] = mid; poly([[mx - 1, my + 12], [mx - 1, my + 5], [mx - 3, my + 3], [mx, my], [mx + 1, my], [mx + 4, my + 3], [mx + 2, my + 5], [mx + 2, my + 12]], (x, y) => x > mx ? 'O' : 'Y', '#', back);
      back(mx, my + 2, 'G'); back(mx + 1, my + 2, 'g'); back(mx, my + 3, 'g'); back(mx + 1, my + 3, 's'); back(mx - 1, my + 3, 'Z'); back(mx, my + 1, 'Z');
      for (let x = x0; x <= x1; x++) { if (!org(x, y)) continue; px(x, y, (x - x0) % 4 === 1 ? 'Z' : 'Y'); px(x, y + 1, 'O'); px(x, y + 2, 'S'); } const c = (x0 + x1) >> 1; px(c, y, 'A'); px(c + 1, y, 'a'); px(c, y + 1, 'a'); px(c + 1, y + 1, 'm'); px(c - 4, y + 1, 'g'); px(c + 5, y + 1, 'e'); };
    if (rear) {
      halo(44, 44, -85, [10, 11]);
      for (let y = 8; y <= 83; y++) for (let x = 0; x < 96; x++) { const o = org(x, y), t = TON[o]; if (OR[o] && y >= 73) { px(x, y, OR[o]); continue; } if (t === undefined) continue;
        if (y <= 24 && x <= 54) { const i = Math.floor((52 - x) / 5) + t; if (i >= 1) ciel(x, y, Math.min(8, i), t); continue; }
        const b = Math.floor((y + Math.round(1.5 * Math.sin(x * 0.45)) - 47) / 3.5); if (b >= 1) ciel(x, y, Math.min(8, b + t), t); }
      traine([[36, 19], [24, 9], [14, 21], [3, 11]], 4, 2); traine([[34, 21], [24, 26], [16, 22], [6, 29]], 2.4, 3);
      couronne(57, 69, 14, [64, 4], [[69, 13], [75, 6], [74, 17]], [[59, 13], [52, 5], [53, 15]]);
      etoile(88, 30, 3); etoile(6, 62, 2); etoile(86, 66, 2); etoile(24, 6, 2);
      return; }
    halo(48, 44, -100, [2]);
    for (let y = 8; y <= 83; y++) for (let x = 0; x < 96; x++) { const o = org(x, y), t = TON[o]; if (OR[o] && y >= 72 && !(x >= 59 && x <= 64) && x !== 51) { px(x, y, OR[o]); continue; } if (t === undefined) continue;
      if (y <= 25 && x >= 36) { const i = Math.floor((x - 40) / 5) + t; if (i >= 1) ciel(x, y, Math.min(8, i), t); continue; }
      const b = Math.floor((y + Math.round(1.5 * Math.sin(x * 0.45)) - 47) / 3.5); if (b >= 1) ciel(x, y, Math.min(8, b + t), t); }
    traine([[53, 20], [64, 15], [76, 25], [92, 13]], 4, 2); traine([[56, 23], [66, 28], [76, 24], [89, 30]], 2.4, 3);
    couronne(20, 30, 17, [26, 4], [[16, 18], [13, 8], [21, 13]], [[32, 15], [38, 7], [37, 16], [33, 16]]);
    etoile(7, 24, 3); etoile(89, 58, 2); etoile(8, 70, 2); etoile(67, 7, 2);
  },
  sh: (h, s, l, v, n) => s > 0.97 ? [h + 0.04, 1, l] : n ? [0.12, 0.62, l * 0.92] : h > 0.07 && h < 0.2 ? [0.6, 0.12, 0.2 + l * 0.8] : [h - 0.22, s, l],
  sup: (h, s, l, v, n) => s > 0.97 ? [h, 1, l] : n ? [0.04, 0.3 + (1 - l) * 0.8, l + (1 - l) * 0.35] : h > 0.07 && h < 0.2 ? [0.11, 0.8, 0.3 + l * 0.68] : [0.93 + Math.max(0, v - 0.45) * 0.3, 0.92, 0.36 + l * 0.6] },

});
