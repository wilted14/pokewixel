// Le Bois du Temps (l'histoire de Celebi, demandée le 2026-12-16) : derrière le grand arbre du Jardin Qui Attend, six îles dans le ciel.
// En bas, l'Allée des Saisons (quatre îlots, trois passages qui ne s'ouvrent qu'à leur saison) ; au milieu, la Clairière de l'Écho ; en haut, le Bois de l'Horloge et le Cœur du Bois.
// Ici, seulement ce qui ne bouge pas : les îles, les ponts, les arbres, les cloches, l'horloge de fleurs. Ce qui bouge (saisons, écho, aiguille, sablier, film) : oublies-celebi.js.
// Chargé après decor-jardin.js (O.kitJ) et AVANT art.js.
'use strict';
(() => {
  const CZ = window.CZ = window.CZ || {};
  const sol = q => { const n = 5 + CZ.SOLS.length; CZ.SOLS.push(q); CZ.HERB.push([[q.b, q.g, q.t], [q.b, q.a, q.t], q.t, q.t]); return n; };
  const MENTHE = sol({ g: '#94dcac', t: '#3c8c74', a: '#78c898', b: '#d0fad4', p: ['#f6eedc', '#c8b49c', '#fffcf0', '#e6d8c4'], l: ['#8c7c68', '#fff8ec'], e: ['#dcfce0', '#4cac84'] });
  const LILAS = sol({ g: '#b4c4f0', t: '#5c64a8', a: '#9cacdc', b: '#e4ecff', p: ['#f4ecf8', '#b8a4c8', '#ffffff', '#e0d4ec'], l: ['#8070a8', '#f8f0ff'], e: ['#eef0ff', '#6c74b4'] });
  CZ.EAU[MENTHE] = ['#3cb4cc', '#7ce0e4', '#2484ac', '#ecffff'];

  (CZ.oublies = CZ.oublies || []).push((O, E) => {
    const { C, solid, I, objs } = E, { mk, R, P, ell, disc, hash } = C, LG = C.ligue, { im, vie, cyl, bloc } = LG.outils, { mix, halo, etoile4 } = LG, pose = C.zpose, { grille, salle, signe } = O, J = O.kitJ;
    const { sin, cos, PI, floor, round, abs, max, min, sqrt, hypot } = Math, Y0 = 58, W = 56, H = 52;
    const OR = ['#6c4414', '#b07c24', '#e4b440', '#ffe07c', '#fffbd8'], BO = ['#54303c', '#8c5c50', '#c89078', '#ecc0a0', '#ffe4cc'];

    /* ================= les îles ================= */
    const S = grille(W, H); S.cv(1, 1, W - 2, H - 2, 'v');
    // [nom, centre x, centre y, rayons, sol, profondeur]
    const ILES = [['a1', 47, 43, 6.6, 6, MENTHE, 40], ['a23', 25, 43, 12.6, 6, MENTHE, 46], ['a4', 6, 42, 4.6, 5.2, MENTHE, 34], ['b', 17, 26, 13, 6.4, MENTHE, 46], ['c1', 20, 9, 11, 7.2, LILAS, 48], ['c2', 44, 8.5, 9, 6.4, LILAS, 44]];
    for (const [, a, b, p, q] of ILES) for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const u = (i - a) / p, v = (j - b) / q; if (u * u + v * v + (hash(i >> 1, j >> 1, 3401) - 0.5) * 0.1 < 1) S[j][i] = 'c'; }
    // les trous entre les îlots de l'Allée (le passage s'ouvre à sa saison) : x
    for (const [a, b] of [[38, 40], [10, 12]]) S.cv(a, 35, b, H - 2, 'v'); S.cv(38, 43, 40, 44, 'x'); S.cv(10, 43, 12, 44, 'x');
    // la rivière qui coupe le grand îlot : elle gèle en hiver
    for (let j = 35; j < H - 1; j++) for (const i of [24, 25]) if (S[j][i] === 'c') S[j][i] = 'w';
    // les chemins
    S.cv(46, 44, 47, 47, 'p', 'c'); S.cv(41, 43, 47, 44, 'p', 'c'); S.cv(26, 43, 37, 44, 'p', 'c'); S.cv(13, 43, 23, 44, 'p', 'c'); S.cv(3, 43, 9, 44, 'p', 'c'); S.cv(6, 37, 7, 44, 'p', 'c');
    S.cv(6, 32, 7, 36, 'b'); S.cv(6, 27, 7, 31, 'p', 'c'); S.cv(6, 26, 25, 27, 'p', 'c'); S.cv(25, 21, 26, 27, 'p', 'c'); S.cv(25, 16, 26, 20, 'b');
    S.cv(25, 12, 26, 15, 'p', 'c'); S.cv(19, 12, 26, 13, 'p', 'c'); S.cv(27, 8, 30, 9, 'p', 'c'); S.cv(25, 8, 26, 11, 'p', 'c'); S.cv(31, 8, 35, 9, 'x'); S.cv(36, 8, 44, 9, 'p', 'c'); S.cv(43, 6, 45, 10, 'p', 'c');
    S.cv(25, 21, 26, 21, 'p'); S.cv(25, 14, 26, 15, 'p'); S.cv(6, 30, 7, 31, 'p');   // les bouts des ponts, toujours reliés
    // les dalles de l'écho, et la grande fleur de retour
    S.cv(10, 23, 10, 23, 'p', 'c'); S.cv(21, 23, 21, 23, 'p', 'c');
    // les hautes herbes (demandées le 2026-12-16 : des Pokémon nouveaux dans les trois zones) : seulement sur l'herbe, jamais collées à un chemin, une dalle, un pont ou quelqu'un
    { const LOIN = [[47, 46], [44, 46], [51, 41], [43, 41], [29, 41], [16, 41], [4, 39], [45, 41], [8, 29], [22, 22], [10, 23], [21, 23], [14, 12], [19, 12], [44, 7], [44, 4], [38, 4], [50, 4], [39, 11], [49, 11]];
      const libre = (i, j) => { if (S[j][i] !== 'c') return false; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const ch = S[j + b] && S[j + b][i + a]; if (!ch || 'pbxwv'.includes(ch)) return false; } return !LOIN.some(([a, b]) => Math.abs(a - i) <= 2 && Math.abs(b - j) <= 2); };
      for (const [a, b, p, q] of [[51, 46, 2.2, 1.6], [32, 46.5, 3.2, 1.6], [18, 46.5, 3, 1.6], [5, 46.5, 2.2, 1.4], [31, 39, 2.4, 1.3], [12, 30.5, 3.2, 1.6], [20, 30.5, 2.6, 1.6], [15, 21.5, 2.6, 1.3], [12, 7.5, 2.2, 2.4], [28, 4.5, 2.4, 1.4], [40, 13, 2.2, 1.1], [48, 8, 2.2, 1.4]])
        for (let j = Math.floor(b - q); j <= Math.ceil(b + q); j++) for (let i = Math.floor(a - p); i <= Math.ceil(a + p); i++) if (((i - a) / p) ** 2 + ((j - b) / q) ** 2 <= 1 && j > 0 && j < H - 1 && i > 0 && i < W - 1 && libre(i, j)) S[j][i] = 'h'; }
    const ombres = [];
    const peint = r => { const g = r.g, [cv, x] = mk(W * 16, H * 16), T = (i, j) => { const ch = g(i, j); return ch === 'p' ? C.PATH : ch === 'w' ? C.WATER : ch === 'c' || ch === 'h' ? C.GRASS : C.VOID; };
      for (const [, a, b, p, q, n, d] of [...ILES].sort((u, v) => u[2] - v[2])) { const x0 = max(1, floor(a - p - 2)), y0 = max(1, floor(b - q - 2)), w = min(W - 2, Math.ceil(a + p + 2)) - x0 + 1, h = min(H - 2, Math.ceil(b + q + 2)) - y0 + 1; x.save(); x.translate(x0 * 16, y0 * 16); C.peintIle(x, r.x0 + x0, r.y0 + y0, w, h, (i, j) => T(x0 + i, y0 + j), n, d); x.restore(); }
      for (const [a, b, p, q] of r.ombres) { x.globalAlpha = 0.2; ell(x, a, b, p, q, '#1c4c5c'); x.globalAlpha = 1; }
      // les ponts de bois clair (les vrais : ceux qui ne dépendent de rien)
      for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { if (g(i, j) !== 'b') continue; const X = i * 16, Y = j * 16; for (let q = 0; q < 16; q += 4) { R(x, X, Y + q, 16, 4, BO[2]); R(x, X, Y + q, 16, 1, BO[3]); R(x, X, Y + q + 3, 16, 1, BO[1]); } if (g(i - 1, j) !== 'b') { R(x, X, Y, 3, 16, '#d84c7c'); R(x, X, Y, 1, 16, '#ff9cbc'); } if (g(i + 1, j) !== 'b') { R(x, X + 13, Y, 3, 16, '#b83868'); R(x, X + 13, Y, 1, 16, '#ff9cbc'); } }
      // la grande fleur de pierre du retour, et les dalles de l'écho
      J.rosace(x, r.rondL[0] * 16 + 8, r.rondL[1] * 16 + 8, 20, 0.7);
      for (const [i, j] of r.dallesL) { const X = i * 16, Y = j * 16; R(x, X, Y + 1, 16, 15, '#3c6c7c'); R(x, X + 1, Y + 1, 14, 13, '#c4e4ec'); R(x, X + 2, Y + 2, 12, 11, '#e8f8fc'); for (let q = 0; q < 4; q++) { const u = q / 4 * 2 * PI + 0.4; P(x, X + 8 + round(cos(u) * 4), Y + 7 + round(sin(u) * 3.4), '#6cc4d8'); } R(x, X + 7, Y + 6, 2, 2, '#6cc4d8'); }
      // les hautes herbes, aux couleurs de leur île (menthe en bas, lilas en haut)
      for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { if (g(i, j) !== 'h') continue; const n = j < 18 ? LILAS : MENTHE, X = i * 16, Y = j * 16; R(x, X, Y, 16, 16, C.tallSol(n)); x.drawImage(C.tallBack[2 * n + (hash(i, j, 77) < 0.5 ? 0 : 1)], X, Y - 4); }
      // l'herbe : pâquerettes, trèfles, pétales
      for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { if (g(i, j) !== 'c') continue; const k = hash(i, j, 3402), a = i * 16 + 3 + hash(i, j, 3403) * 9, b = j * 16 + 4 + hash(i, j, 3404) * 8; if (k > 0.74) { const f = k > 0.92 ? '#ffffff' : k > 0.83 ? '#ffd0e4' : j < 17 ? '#e8d8ff' : '#fff0a8'; R(x, a, b + 1, 3, 1, f); R(x, a + 1, b, 1, 3, f); P(x, a + 1, b + 1, '#ffe07c'); R(x, a + 1, b + 3, 1, 2, '#4cac84'); } else if (k < 0.12) { P(x, a, b, '#54b488'); P(x, a + 2, b, '#54b488'); P(x, a + 1, b + 1, '#3c8c74'); P(x, a + 1, b - 1, '#7cd8a4'); } }
      return cv; };
    const r = salle('celebi', 'Le Bois du Temps', 3250, Y0, S, 'gare', { peint }); r.fleurs.clear(); r.ciel = J.ciel;
    r.rondL = [47, 48]; r.rond = r.abs(47, 48); r.arrivee = r.abs(47, 46); r.dallesL = [[10, 23], [21, 23]]; r.dalles = r.dallesL.map(([i, j]) => r.abs(i, j));
    // les passages qui dépendent de quelque chose : la fleur (printemps), la rivière (hiver), les lianes (automne), la porte de l'écho, le pont de pétales
    const cases = (a, b, c, d) => { const L = []; for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) L.push(r.abs(i, j)); return L; };
    r.passe = { fleur: cases(38, 43, 40, 44), riviere: cases(24, 43, 25, 44), lianes: cases(10, 43, 12, 44), echo: cases(25, 19, 26, 19), petales: cases(31, 8, 35, 9) };
    for (const L of Object.values(r.passe)) for (const p of L) solid[I(...p)] = 1;   // fermés tant que oublies-celebi.js ne dit pas le contraire
    r.iles = ILES; r.zones = { a: [1, 34, 54, 50], b: [2, 18, 32, 33], c: [8, 1, 54, 17] };

    /* ================= les arbres : des cerisiers, roses en bas, lilas en haut ================= */
    const LIBRE = [[47, 46], [44, 46], [51, 41], [43, 41], [29, 41], [16, 41], [4, 39], [45, 41], [8, 29], [22, 22], [19, 6], [19, 7], [19, 8], [19, 12], [14, 12], [44, 9], [44, 4], [40, 7], [10, 23], [21, 23], [31, 40], [33, 47]];
    const pris = [], loin = (i, j) => { for (let b = -2; b <= 1; b++) for (let a = -1; a <= 1; a++) { const ch = r.g(i + a, j + b); if (ch !== 'c') return false; } return !LIBRE.some(([a, b]) => abs(a - i) < 4 && abs(b - j) < 4) && !pris.some(([a, b]) => abs(a - i) < 4 && abs(b - j) < 3); };
    const pres = (i, j) => { for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if ('pbx'.includes(r.g(i + a, j + b))) return true; return false; };
    for (let j = 3; j < H - 2; j++) for (let i = 2; i < W - 2; i++) { if (!loin(i, j) || hash(i, j, 3410) > 0.32 || pres(i, j) && hash(i, j, 3411) > 0.15) continue; pris.push([i, j]); const p = r.abs(i, j); pose(J.CE[j < 17 ? 2 + ((i + j) & 1) : (i * 3 + j) & 1], p); solid[I(...p)] = 1; r.ombres.push([i * 16 + 8, j * 16 + 14, 17, 5]); }

    /* ================= les cloches des saisons : une sur chaque îlot ================= */
    const CLOCHE = vie(im(22, 40, x => { bloc(x, 4, 34, 14, 6, J.PI_); R(x, 9, 8, 4, 27, BO[1]); R(x, 9, 8, 1, 27, BO[3]); R(x, 12, 8, 1, 27, BO[0]); for (let q = 0; q < 6; q++) R(x, 11 - q * 1.8, 2 + q, 2 + q * 3.6, 1, J.RO[q < 2 ? 4 : q < 4 ? 2 : 1]); R(x, 3, 8, 16, 2, BO[0]); }), (c, X, Y, T, o) => { const b = sin(T * 1.2 + o.x) * 0.8, cx = X + 11 + b; for (let j = 0; j < 11; j++) { const l = 2 + j * 0.42 + (j > 8 ? 1.4 : 0); R(c, round(cx - l), Y + 11 + j, round(l * 2), 1, j < 2 ? OR[3] : j > 8 ? OR[1] : OR[2]); P(c, round(cx - l + 1), Y + 11 + j, OR[4]); } R(c, round(cx - 1), Y + 22, 2, 2, OR[0]); halo(c, cx, Y + 17, 12, '#ffe07c', 0.08 + 0.04 * sin(T * 2 + o.x)); });
    r.cloches = [[43, 41], [29, 41], [16, 41]].map(([i, j]) => { const p = r.abs(i, j); pose(CLOCHE, p); solid[I(...p)] = 1; r.ombres.push([i * 16 + 8, j * 16 + 14, 9, 3]); return p; });

    /* ================= l'horloge de fleurs : douze massifs en rond, un levier au sud ================= */
    const HX = 19, HY = 8, HR = 50, HK = 0.62; r.horloge = { x: (r.x0 + HX) * 16 + 8, y: (r.y0 + HY) * 16 + 8, R: HR, K: HK, levier: r.abs(19, 12) };
    const FLEURS = ['#ff74b8', '#ffe07c', '#8cc4ff', '#ffffff'];
    const HORL = im(HR * 2 + 24, round(HR * HK * 2) + 34, x => { const cx = HR + 12, cy = round(HR * HK) + 14; ell(x, cx, cy + 3, HR + 9, (HR + 9) * HK, '#3c6c5c'); ell(x, cx, cy, HR + 8, (HR + 8) * HK, '#6cbc8c'); ell(x, cx, cy, HR - 6, (HR - 6) * HK, '#a4e0b0'); ell(x, cx, cy, HR - 9, (HR - 9) * HK, '#c4f0c4');
      for (let q = 0; q < 12; q++) { const u = q / 12 * 2 * PI - PI / 2, a = cx + cos(u) * HR, b = cy + sin(u) * HR * HK; J.houppe(x, [[round(a), round(b), 6, 5]], 3420 + q, [mix(FLEURS[q % 4], '#000000', 0.5), mix(FLEURS[q % 4], '#000000', 0.3), FLEURS[q % 4], mix(FLEURS[q % 4], '#ffffff', 0.4), '#ffffff', '#ffffff']); }
      for (let q = 0; q < 12; q++) { const u = q / 12 * 2 * PI - PI / 2, a = round(cx + cos(u) * (HR - 15)), b = round(cy + sin(u) * (HR - 15) * HK); R(x, a - 1, b - 1, 3, 3, '#3c6c5c'); R(x, a - 1, b - 2, 3, 3, q % 3 ? '#fffbf0' : '#ffe07c'); }
      disc(x, cx, cy, 5, '#8c5c50'); disc(x, cx, cy - 1, 4, OR[2]); disc(x, cx - 1, cy - 2, 2, OR[4]); });
    objs.push({ img: HORL, x: r.horloge.x - (HORL.width >> 1), y: r.horloge.y - round(HR * HK) - 14, by: -600 });
    for (let j = HY - 3; j <= HY + 3; j++) for (let i = HX - 4; i <= HX + 4; i++) if (((i - HX) / 4.4) ** 2 + ((j - HY) / 3.4) ** 2 < 1 && r.g(i, j) !== 'v') solid[I(...r.abs(i, j))] = 1;
    const LEVIER = im(18, 26, x => { bloc(x, 2, 20, 14, 6, J.PI_); R(x, 8, 4, 2, 17, '#6c6c7c'); R(x, 8, 4, 1, 17, '#c8c8d8'); disc(x, 9, 4, 3.4, '#c02c3c'); disc(x, 8, 3, 1.4, '#ff9c9c'); });
    { const [i, j] = [19, 12], p = r.abs(i, j); pose(LEVIER, p); solid[I(...p)] = 1; }

    /* ================= le socle du grand sablier, au Cœur du Bois ================= */
    r.sablier = r.abs(44, 4); for (let j = 2; j <= 5; j++) for (let i = 42; i <= 46; i++) if (r.g(i, j) !== 'v') solid[I(...r.abs(i, j))] = 1;
    for (const [i, j, s] of [[38, 4, 0], [50, 4, 1], [39, 11, 1], [49, 11, 0]]) { const p = r.abs(i, j); if (r.g(i, j) !== 'c') { console.error('Bois du Temps : lanterne mal placée', i, j); continue; } pose(J.lampe, p); solid[I(...p)] = 1; r.ombres.push([i * 16 + 8, j * 16 + 14, 8, 3]); }

    /* ================= les panneaux ================= */
    signe(r, 45, 41, ['L\'ALLÉE DES SAISONS.', 'Fais sonner une CLOCHE : la saison change.', 'Chaque passage ne s\'ouvre qu\'à SA saison.']);
    signe(r, 8, 29, ['LA CLAIRIÈRE DE L\'ÉCHO.', 'Ton écho refait tes pas, 5 secondes après toi.', 'Il faut quelqu\'un sur CHAQUE dalle. Toi sur l\'une. Ton écho sur l\'autre.']);
    signe(r, 14, 12, ['L\'HORLOGE-FLEUR.', 'Mets l\'aiguille sur l\'heure où Celebi est partie.', '(Le levier rouge fait avancer l\'aiguille.)']);
    for (const p of [r.arrivee, ...r.dalles, r.horloge.levier, r.abs(22, 22), r.abs(4, 39), r.abs(44, 9), r.abs(44, 46), r.abs(51, 41)]) if (solid[I(...p)] && p !== r.horloge.levier) console.error('Bois du Temps : case bouchée', p[0] - r.x0, p[1] - r.y0);
    O.celebi = r;
  });
})();
