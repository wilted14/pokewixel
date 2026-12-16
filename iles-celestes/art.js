// Les Îles Célestes — décors, héros et Centre Pokémon dessinés en pixels par ce code ; les habitants viennent des planches pnj/foret.png et pnj/eau.png
// (fournies par le créateur du jeu). Résolution intérieure 320×180, cases de 16 pixels, comme sur une console d'autrefois.
'use strict';
const C = window.C = { W: 320, H: 180, TS: 16, MW: 4320, MH: 112, OW: 504, OH: 58 };   // OW : largeur du monde extérieur ; au-delà et plus bas, les îles à énigmes (zones-decor.js)
  /* la force des couleurs (combat.js, calc) : super chromatique et Statator, puis chromatique simple. Changer les chiffres ici suffit : les textes suivent */
  C.SUPER_X = 1.5; C.SHINY_X = 1;   /* chromatique simple : x1, comme un Pokémon normal, en face comme chez toi (demande du 2026-12-15) */ C.statX = 'x' + String(C.SUPER_X).replace('.', ','); C.shinyX = 'x' + String(C.SHINY_X).replace('.', ',');
//   // OH : hauteur du monde extérieur ; en dessous, loin, la salle du Centre Pokémon
(() => {
  const { MW, MH } = C, CZ = window.CZ;
  const mk = C.mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return [c, x]; };
  const hash = C.hash = (x, y, s = 0) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1442695041); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const R = C.R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const P = C.P = (c, x, y, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), 1, 1); };
  const ell = C.ell = (c, cx, cy, rx, ry, col) => { c.fillStyle = col; for (let y = -ry; y <= ry; y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry))) + 0.4); c.fillRect(Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1); } };
  const disc = C.disc = (c, cx, cy, r, col) => ell(c, cx, cy, r, r, col);
  const K = '#27254a';
  /** entoure une image d'un trait sombre d'un pixel (le dessin gagne 1 pixel de chaque côté) */
  const outline = C.outline = (src, col = K) => { const [o, x] = mk(src.width + 2, src.height + 2); for (const [dx, dy] of [[0, 1], [2, 1], [1, 0], [1, 2]]) x.drawImage(src, dx, dy); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, o.width, o.height); x.globalCompositeOperation = 'source-over'; x.drawImage(src, 1, 1); return o; };
  const sprite = (rows, pal, w = 16) => { const [c, x] = mk(w, rows.length); rows.forEach((r, j) => { if (r.length !== w) console.error('sprite : ligne de ' + r.length + ' au lieu de ' + w, r); for (let i = 0; i < w; i++) { const p = pal[r[i]]; if (p) P(x, i, j, p); } }); return c; };
  const flip = C.flip = c => { const [o, x] = mk(c.width, c.height); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); return o; };

  /* ===================== personnages (16 × 21) ===================== */
  const HEAD_N = ['....kkkkkkkk....', '...kHHJJJJHHk...', '..kHHJJJJJJHHk..', '..kHHHHHHHHHHk..', '.kHHHHHHHHHHHHk.', '.kHHsHHssHHsHHk.', '.kHssssssssssHk.', '.kHsessssssesHk.', '.kHsessssssesHk.', '..kssssddssssk..', '...kssssssssk...', '....kkkkkkkk....'];
  const B_N = ['...kwwwwwwwwk...', '..kwwwwyywwwwk..', '..kgwwwwwwwwgk..', '..kswyyyyyywsk..', '...kwwwwwwwwk...', '...kwwwwwwwwk...', '..kwwwwwwwwwwk..', '..kgwwwwwwwwgk..', '...kkkkkkkkkk...'];
  const body = (head, b, pal) => { const [c, x] = mk(16, 21); x.drawImage(sprite(head, pal), 0, 0); x.drawImage(sprite(b, pal), 0, 12); return c; };
  // le héros : tiré du modèle voxel « Trainer Red - Pokémon (3D Sprite) » de MatiasH290 (Sketchfab, licence CC-BY-4.0), regardé de face, de dos et de profil ;
  // sa casquette est recolorée comme celle du héros du monde 3D (lettres majuscules), et les pas de la marche sont ajoutés ici
  const PAL_RED = {a: '#f86848',b: '#c03838',c: '#e8e8f8',d: '#682828',e: '#b0b0d0',f: '#1c1a34',g: '#383878',h: '#a87840',i: '#784040',j: '#d89070',k: '#f8c090',l: '#70a0c0',m: '#b89838',n: '#f8d858',A: '#5a5a76',B: '#34344e',C: '#f8d038',D: '#1e1d36',E: '#c98a10'};
  const R_F0 = ['...AAAAAAAA...', '..BAAAAAAAAB..', '.BBAAAAAAAABB.', '.BBBAAAAAABBB.', '.BBBBBCCBBBBB.', '.DDEBEBBEBEDD.', '.ffgCCCCCCgff.', '.hijggggggjih.', '.jjjkfkkfkjjj.', '..ijjikkijji..', '.fgfijjjjifgf.', 'kkggbffffbggkk', 'jjjgbbeebbgjjj', '..ffbaccabff..', '..glgffffglg..', '..ffllffllff..', '..fggf..fggf..', '...ff....ff...'];
  const R_F1 = ['...AAAAAAAA...', '..BAAAAAAAAB..', '.BBAAAAAAAABB.', '.BBBAAAAAABBB.', '.BBBBBCCBBBBB.', '.DDEBEBBEBEDD.', '.ffgCCCCCCgff.', '.hijggggggjih.', '.jjjkfkkfkjjj.', '..ijjikkijji..', '.fgfijjjjifgf.', 'kkggbffffbggkk', 'jjjgbbeebbgjjj', '..ffbaccabff..', '..glgffffglg..', '..fggfffllff..', '...ff...fggf..', '.........ff...'];
  const R_B0 = ['...AAAAAAAA...', '..BAAAAAAAAB..', '.BBAAAAAAAABB.', '.BBBBBBBBBBBB.', '.BBBBBBBBBBBB.', '.DDDBBffBBDDD.', '.iiiDDDDDDiii.', '.iiiihiihiiii.', '.jiiiiiiiiiij.', '..iiiiiiiiii..', '.fgimbbbbmigf.', 'kfgbmnnnnmbgfk', 'jjfbinnnnibfjj', '..fbmnnnnmbf..', '..glmmmmmmlg..', '..fflmiimlff..', '..fggf..fggf..', '...ff....ff...'];
  const R_B1 = ['...AAAAAAAA...', '..BAAAAAAAAB..', '.BBAAAAAAAABB.', '.BBBBBBBBBBBB.', '.BBBBBBBBBBBB.', '.DDDBBffBBDDD.', '.iiiDDDDDDiii.', '.iiiihiihiiii.', '.jiiiiiiiiiij.', '..iiiiiiiiii..', '.fgimbbbbmigf.', 'kfgbmnnnnmbgfk', 'jjfbinnnnibfjj', '..fbmnnnnmbf..', '..glmmmmmmlg..', '..fggfiimlff..', '...ff...fggf..', '.........ff...'];
  const R_S0 = ['...AAAAAAA....', '..BAAAAAAAA...', '.BBAAAAAAAAA..', '.BBBAAAAAAAB..', '.BBBBBBBBCCB..', '.DDDDBBBBEEDD.', '.iiiDDDgCCCCCC', '.iiiihjjjkgg..', '.iiiijjkkfkk..', '..iiijjkkkkj..', '..fiijjjjjf...', '.nmfggbbbbf...', 'nnmfgkkbbbaf..', 'nmmfbjjbbbaf..', '.mmfglllllf...', '...fllffllf...', '...fggffggf...', '....ff..ff....'];
  const R_S1 = ['...AAAAAAA....', '..BAAAAAAAA...', '.BBAAAAAAAAA..', '.BBBAAAAAAAB..', '.BBBBBBBBCCB..', '.DDDDBBBBEEDD.', '.iiiDDDgCCCCCC', '.iiiihjjjkgg..', '.iiiijjkkfkk..', '..iiijjkkkkj..', '..fiijjjjjf...', '.nmfggbbbbf...', 'nnmfbggkkbaf..', 'nmmfbbbjjbaf..', '.mmfglllllf...', '..fllf.flllf..', '.fggf...fggf..', '..ff.....ff...'];
  const R_S2 = ['...AAAAAAA....', '..BAAAAAAAA...', '.BBAAAAAAAAA..', '.BBBAAAAAAAB..', '.BBBBBBBBCCB..', '.DDDDBBBBEEDD.', '.iiiDDDgCCCCCC', '.iiiihjjjkgg..', '.iiiijjkkfkk..', '..iiijjkkkkj..', '..fiijjjjjf...', '.nmfggbbbbf...', 'nnmfkkgbbbaf..', 'nmmfjjbbbbaf..', '.mmfglllllf...', '....fllllf....', '....fggggf....', '.....ffff.....'];
  const red = rows => { const [c, x] = mk(16, 21); x.drawImage(sprite(rows, PAL_RED, 14), 1, 3); return c; };
  const [F0, F1, B0, B1, S0, S1, S2] = [R_F0, R_F1, R_B0, R_B1, R_S0, R_S1, R_S2].map(red);
  // heroF[direction][image] : directions 0 bas, 1 gauche, 2 droite, 3 haut ; images 0 arrêt, 1 pas, 2 arrêt, 3 autre pas
  C.heroF = [[F0, F1, F0, flip(F1)], [flip(S0), flip(S1), flip(S0), flip(S2)], [S0, S1, S0, S2], [B0, B1, B0, flip(B1)]];
  const npcPal = (robe, shade, hair, hairL) => ({ k: K, w: robe, g: shade, y: '#f2d368', s: '#ffd0a8', d: '#e09878', e: K, H: hair, J: hairL });
  C.npcF = [npcPal('#eaf3ff', '#b9d6ff', '#e8c860', '#fff0b8'), npcPal('#ffe1ee', '#f5a8c8', '#7a5236', '#a87a56'), npcPal('#e2f8e6', '#9fd8b0', '#5a5a8a', '#8a8ac0'), npcPal('#fff3cf', '#f2c56a', '#c8503c', '#f08a6a'), npcPal('#e8e4ff', '#b0a4f0', '#f4f4ff', '#ffffff')].map(p => body(HEAD_N, B_N, p));

  /* ===================== carte ===================== */
  const VOID = 0, GRASS = 1, PATH = 2, TALL = 3, WATER = 4, CLOUD = 5, PLAZA = 6, FLOWER = 7, BRIDGE = 8, INDOOR = 9, CLIFF = 11, STAIR = 12, ICE = 13;   // 10 : le sol des grottes (SHARD, plus bas)
  Object.assign(C, { CLIFF, STAIR, ICE, VOID, GRASS, PATH, TALL, WATER, CLOUD, PLAZA, FLOWER, BRIDGE, INDOOR });
  const map = C.map = new Uint8Array(MW * MH), isl = new Int8Array(MW * MH).fill(-1), solid = C.solid = new Uint8Array(MW * MH);
  const I = C.I = (x, y) => y * MW + x, inb = C.inb = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH;
  const at = C.at = (x, y) => inb(x, y) ? map[I(x, y)] : VOID;
  const set = (x, y, t) => { if (inb(x, y)) map[I(x, y)] = t; };
  const ISL = [{ cx: 37.5, cy: 30.5, rx: 18.5, ry: 12, d: 60 }, { cx: 37.5, cy: 14, rx: 10.5, ry: 6.5, d: 42 }, { cx: 67.5, cy: 30.5, rx: 8, ry: 8.5, d: 46 }, { cx: 8.5, cy: 30.5, rx: 6.5, ry: 6, d: 38 }, { cx: 37.5, cy: 49.5, rx: 7.5, ry: 4.5, d: 32 }, { cx: 67.5, cy: 10.5, rx: 7.5, ry: 5.5, d: 40 }, { cx: 92, cy: 12.5, rx: 9.5, ry: 7.5, d: 46 }, { cx: 92, cy: 29, rx: 8.5, ry: 5, d: 38 }, { cx: 93, cy: 45, rx: 12.5, ry: 7, d: 46 }, { cx: 139.5, cy: 33, rx: 27.5, ry: 18, d: 64 },
    { cx: 203, cy: 41, rx: 25, ry: 13, d: 64 }, { cx: 206, cy: 19, rx: 19, ry: 15.5, d: 50 },
    { cx: 262, cy: 37, rx: 22, ry: 16, d: 70 }, { cx: 300, cy: 15, rx: 16, ry: 12, d: 54 },
    // le Grand Ciel : des plateformes d'herbe entre les nuages, puis l'île du Temple Céleste
    { cx: 331, cy: 15, rx: 6.5, ry: 4.8, d: 34 }, { cx: 344, cy: 28, rx: 7.5, ry: 4.8, d: 36 }, { cx: 329, cy: 41, rx: 7.5, ry: 5.2, d: 38 }, { cx: 352, cy: 45, rx: 9, ry: 6, d: 42 }, { cx: 353, cy: 11, rx: 7, ry: 4.6, d: 36 },
    { cx: 372, cy: 9, rx: 5.8, ry: 4.2, d: 32 }, { cx: 374, cy: 30, rx: 8, ry: 5.6, d: 40 }, { cx: 370, cy: 48, rx: 6.2, ry: 4.2, d: 32 }, { cx: 396, cy: 13, rx: 7.5, ry: 5, d: 38 }, { cx: 396, cy: 45, rx: 8, ry: 5, d: 38 },
    { cx: 428, cy: 31, rx: 18, ry: 14.5, d: 74 }];   // l'Île-Marmite et son volcan, puis les Cimes de Givre   // le Bois Murmure, et le Mont Kiaï qui le domine : les deux se touchent   // la dixième : la Prairie des Alizés, tout à l'est   // la huitième : l'Île des Brumes ; la neuvième : l'Île-Cascade   // la septième : l'Île des Foudres, à l'est de l'Île de Cristal   // la sixième : l'Île de Cristal, au nord du Jardin des Nuées
  const ZI = ISL.length; ISL.push(...CZ.isl); const ZC = ISL.length; ISL.push(...(CZ.islCiel || [])); const ZB = ISL.length; ISL.push(...(CZ.islZone || []));   // ZB : les bouts d'île ajoutés aux îles du bas (decor-antres3.js) ; ZC : les deux îles de Latios et Latias (decor-lati.js)
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) for (let k = y < 58 ? 0 : ZI; k < (y < 58 ? ZB : ISL.length); k = y < 58 ? (k === ZI - 1 ? ZC : k + 1) : k === ZC - 1 ? ZB : k + 1) {
    const S = ISL[k], dx = (x + 0.5 - S.cx) / S.rx, dy = (y + 0.5 - S.cy) / S.ry, a = Math.atan2(dy, dx), lim = 1 + 0.06 * Math.sin(a * 3 + k * 1.7) + 0.045 * Math.sin(a * 7 + k);
    if (dx * dx + dy * dy < lim * lim) { map[I(x, y)] = GRASS; isl[I(x, y)] = k; break; }
  }
  const land = t => t !== VOID && t !== CLOUD;
  const edgeDist = (x, y, r) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (!land(at(x + i, y + j))) return true; return false; };
  // grande allée est-ouest et nord-sud, ponts de nuages entre les îles
  for (let x = 4; x <= 63; x++) for (let y = 29; y <= 31; y++) { if (at(x, y) === VOID) { if (x > 10 && x < 62) set(x, y, CLOUD); } else set(x, y, PATH); }
  for (let y = 13; y <= 51; y++) for (let x = 36; x <= 38; x++) set(x, y, at(x, y) === VOID ? CLOUD : PATH);
  for (let y = 9; y <= 23; y++) for (let x = 66; x <= 68; x++) set(x, y, at(x, y) === VOID ? CLOUD : PATH);   // le pont de cristal et le sentier de l'Antre
  for (let x = 69; x <= 93; x++) for (let y = 11; y <= 13; y++) set(x, y, at(x, y) === VOID ? CLOUD : PATH);   // le pont d'éther, de l'Île de Cristal à l'Île des Foudres, et son allée
  for (let y = 14; y <= 48; y++) for (let x = 91; x <= 93; x++) set(x, y, at(x, y) === VOID ? CLOUD : PATH);   // vers le sud : le pont d'orage, l'Île des Brumes, la Cascade des Nuages, l'Île-Cascade
  for (let x = 86; x <= 90; x++) for (let y = 29; y <= 30; y++) if (at(x, y) !== VOID) set(x, y, PATH);          // le sentier de la Grotte des Brumes
  for (let x = 94; x <= 96; x++) for (let y = 47; y <= 48; y++) if (at(x, y) !== VOID) set(x, y, PATH);          // le sentier de l'Arène des Flots
  // la Prairie des Alizés : le pont des Alizés part de l'est de l'Île-Cascade ; une allée la traverse d'ouest en est, une autre du nord au sud, et la Halte se tient au croisement
  for (let x = 101; x <= 103; x++) if (at(x, 47) !== VOID) set(x, 47, PATH);
  for (let y = 44; y <= 46; y++) for (let x = 102; x <= 103; x++) if (at(x, y) !== VOID) set(x, y, PATH);
  for (let x = 104; x <= 141; x++) for (let y = 44; y <= 45; y++) set(x, y, at(x, y) === VOID ? CLOUD : PATH);
  for (let y = 19; y <= 45; y++) for (let x = 140; x <= 141; x++) if (at(x, y) !== VOID) set(x, y, PATH);
  for (let x = 111; x <= 170; x++) for (let y = 30; y <= 31; y++) if (at(x, y) !== VOID) set(x, y, PATH);
  // le Bois Murmure et le Mont Kiaï : un long pont de nuage, puis le bois d'automne, et trois terrasses séparées par des falaises et des escaliers
  let IO = null;   // IO : une salle des Terres Oubliées en train d'être peinte (C.peintIle)
  const bio = C.bio = (x, y) => IO ? IO.bio : y >= 58 ? CZ.bio(x, y) : x >= 320 ? CZ.ciel(x, y) : x < 176 ? 0 : x >= 234 ? (x >= 284 && y < 29 ? 3 : 4) : y >= 26 ? 1 : y >= 19 ? 2 : 3, MG = (x0, x1, y0, y1, t = PATH) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = at(x, y); if (v === VOID) { if (t === CLOUD) set(x, y, CLOUD); } else if (t !== CLOUD) set(x, y, t); } };
  C.seal4 = []; for (let x = 160; x <= 177; x++) for (let y = 30; y <= 31; y++) if (at(x, y) === VOID) { set(x, y, CLOUD); if (C.seal4.length < 2 && at(x - 2, y) !== VOID) C.seal4.push([x, y]); }
  MG(176, 177, 30, 41, CLOUD); MG(176, 181, 40, 41, CLOUD); MG(177, 202, 40, 41); MG(198, 200, 34, 40); MG(201, 202, 41, 51); MG(190, 203, 50, 51, PLAZA); MG(194, 204, 34, 36, PLAZA); MG(204, 209, 35, 36); MG(208, 209, 28, 35); MG(202, 218, 46, 46); MG(217, 221, 42, 46, PLAZA);
  MG(188, 224, 23, 23); MG(193, 194, 21, 23); MG(208, 209, 23, 25); MG(193, 194, 16, 18); MG(193, 210, 16, 16); MG(208, 209, 14, 16); MG(203, 214, 10, 11, PLAZA);
  for (const [a, b, up] of [[26, 27, 208], [19, 20, 193], [12, 13, 208]]) for (let y = a; y <= b; y++) for (let x = 180; x < 236; x++) if (at(x, y) !== VOID) set(x, y, x === up || x === up + 1 ? STAIR : CLIFF);
  for (let y = 21; y <= 25; y++) for (let x = 214; x <= 224; x++) if (Math.hypot(x + 0.5 - 219.5, (y + 0.5 - 23.5) * 1.25) < 3.1 && at(x, y) !== VOID) set(x, y, PLAZA);   // le cercle de lutte
  const LAC = C.lac = { x: 211, y: 14, g: ['o.....o......', '..o........B.', '.o....oo.....', '..o..........', '.....o......o'] };   // le lac gelé : on glisse jusqu'au prochain rocher ; B : la cloche
  LAC.g.forEach((r, j) => { for (let i = 0; i < r.length; i++) set(LAC.x + i, LAC.y + j, ICE); }); LAC.bell = [222, 15];
  for (const [x, y] of [[189, 22], [190, 22], [191, 22], [190, 21], [191, 21]]) if (at(x, y) !== VOID) set(x, y, WATER);   // la source chaude
  // l'Île-Marmite (un volcan, un village, une rivière de lave) et les Cimes de Givre : deux ponts de nuage, fermés tant que l'histoire ne les ouvre pas
  MG(219, 229, 40, 41); MG(226, 243, 40, 41, CLOUD); C.seal5 = [[232, 40], [232, 41]];
  MG(241, 281, 40, 41); MG(246, 258, 38, 45, PLAZA); MG(262, 263, 33, 39); MG(257, 258, 46, 50); MG(257, 268, 50, 50); MG(279, 280, 36, 39); MG(279, 283, 36, 37);
  // le Grand Ciel : les hautes herbes, les parvis et les allées
  { const HZ = [[345, 28.5, 4.4, 2.4], [330, 42, 4, 2.4], [372, 30.5, 4.6, 3], [369.5, 48.5, 3.6, 2], [395, 13.5, 4.4, 2.6], [397, 45.5, 4.6, 2.6], [417, 37, 3.6, 3], [439, 37, 3.6, 3]];
    for (const [a, b, p, q] of HZ) for (let y = Math.floor(b - q); y <= b + q; y++) for (let x = Math.floor(a - p); x <= a + p; x++) if (at(x, y) === GRASS && !edgeDist(x, y, 1) && ((x + 0.5 - a) / p) ** 2 + ((y + 0.5 - b) / q) ** 2 < 1) set(x, y, TALL);
    MG(348, 356, 44, 46, PLAZA); MG(328, 333, 14, 15, PLAZA); MG(427, 429, 31, 42); MG(421, 435, 31, 34, PLAZA); MG(424, 432, 41, 42, PLAZA); }
  for (let y = 31; y <= 53; y++) for (let x = 271; x <= 272; x++) if (at(x, y) !== VOID) set(x, y, y === 40 || y === 41 ? BRIDGE : WATER);   // la lave descend du volcan et tombe de l'île
  MG(282, 293, 36, 37, CLOUD); MG(292, 293, 26, 37, CLOUD); C.seal6 = [[285, 36], [285, 37]]; C.pontGivre = []; for (let y = 26; y <= 37; y++) for (let x = 282; x <= 293; x++) if (at(x, y) === CLOUD) C.pontGivre.push([x, y]);
  MG(292, 293, 20, 25); MG(288, 300, 20, 23, PLAZA); MG(299, 301, 11, 19); for (let y = 16; y <= 19; y++) for (let x = 304; x <= 309; x++) if (at(x, y) !== VOID && !edgeDist(x, y, 1)) set(x, y, ICE);   // une petite patinoire
  CZ.terrain({ set, at, edgeDist, T: { VOID, GRASS, PATH, PLAZA, TALL, WATER, ICE, FLOWER, CLOUD, BRIDGE } });
  const PRA = C.PRA = { camp: (x, y) => x >= 130 && x <= 149 && y >= 23 && y <= 33, pond: [154, 39, 5.5, 3] };
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const t = at(x, y), k = isl[I(x, y)]; if (!land(t)) continue;
    if (k >= ZI) continue;
    if (k >= 10) { const E = (cx, cy, rx, ry) => ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 < 1; if (t !== GRASS || edgeDist(x, y, 1)) continue;
      if (E(253, 48.5, 5, 2.2) || E(248, 30.5, 4, 2.5) || E(266.5, 36, 3.5, 2) || E(277, 32, 4, 3.2) || E(307, 10, 4, 2.5) || E(291, 10.5, 4, 2.5) || E(187, 36.5, 7, 3) || E(186, 46, 6.5, 3) || E(213, 40, 8, 3.2) || E(210, 50, 6, 2.6) || (y >= 24 && y <= 25 && x >= 196 && x <= 206) || (y >= 21 && y <= 22 && x >= 197 && x <= 213) || (y >= 14 && y <= 15 && x >= 197 && x <= 206) || (y >= 17 && y <= 18 && x >= 197 && x <= 208)) set(x, y, TALL);
      continue; }
    if (k === 9) { const E = (cx, cy, rx, ry) => ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 < 1, safe = !edgeDist(x, y, 1);
      if (x >= 131 && x <= 148 && y >= 29 && y <= 32) set(x, y, PLAZA);                                   // la place de la Halte des Alizés
      else if (Math.hypot(x + 0.5 - 141, y + 0.5 - 18.5) < 2.5) set(x, y, PLAZA);                          // le Belvédère du Grand Vent, tout au nord
      else if (t === GRASS && safe && E(154, 39, 5.5, 3)) set(x, y, WATER);                                 // l'Étang aux Reflets
      else if (t === GRASS && safe && !PRA.camp(x, y) && !E(154, 39, 6.7, 4.2) && (E(126.5, 24, 12, 5.2) || E(155.5, 23.5, 10.5, 5.5) || E(127.5, 37.5, 10, 4.5) || E(154, 39, 11, 6))) set(x, y, TALL);   // les Grands Prés, les Champs Dorés, les Prés du Vent et le Marais
      continue; }
    if (Math.hypot(x - 37, y - 30) < 5.3) set(x, y, PLAZA);                                   // place de la fontaine
    if (k === 1 && y <= 19 && !edgeDist(x, y, 1)) set(x, y, PLAZA);                            // parvis du temple
    if (k === 3 && Math.hypot(x - 8, y - 30) < 2.7) set(x, y, PLAZA);                          // plate-forme d'arrivée
    if (k === 2 && t === GRASS && ((x + 0.5 - 68.5) / 5.6) ** 2 + ((y + 0.5 - 30) / 6.2) ** 2 < 1) set(x, y, TALL);   // Jardin des Nuées
    if (k === 4 && t === GRASS && x >= 40 && !edgeDist(x, y, 1)) set(x, y, TALL);
    if (k === 2 && Math.hypot(x - 70.5, y - 35.5) < 1.9) set(x, y, WATER);
    if (k === 6 && t === GRASS && y >= 15 && !edgeDist(x, y, 1)) set(x, y, TALL);                                // Île des Foudres : les hautes herbes du sud
    if (k === 6 && y >= 11 && Math.hypot(x + 0.5 - 92.5, y + 0.5 - 13) < 3.3) set(x, y, PLAZA);                   // le parvis de l'Arène de K6
    if (k === 8 && t === GRASS && x >= 82 && x <= 89 && y >= 40 && y <= 44 && !edgeDist(x, y, 1)) set(x, y, TALL);   // Île-Cascade : les hautes herbes du nord-ouest
    if (k === 8 && Math.hypot(x + 0.5 - 98.5, y + 0.5 - 48.5) < 2.7) set(x, y, PLAZA);                             // le parvis de l'Arène des Flots
    if (k === 8 && !edgeDist(x, y, 1) && ((x + 0.5 - 86.5) / 3.2) ** 2 + ((y + 0.5 - 47) / 2.2) ** 2 < 1) set(x, y, WATER);   // le lac suspendu
  }
  // source, ruisseau et cascade ; chemin des maisons du sud avec son petit pont
  for (let y = 34; y <= 35; y++) for (let x = 41; x <= 43; x++) set(x, y, WATER);
  let fallY = 36; for (let y = 36; y < MH && land(at(42, y)); y++) { set(42, y, WATER); fallY = y; }
  let fall2Y = 48; for (let y = 49; y < C.OH && land(at(86, y)); y++) { set(86, y, WATER); fall2Y = y; }   // le lac de l'Île-Cascade se déverse dans le vide
  for (let x = 28; x <= 47; x++) if (at(x, 38) === GRASS) set(x, 38, PATH);
  set(42, 38, BRIDGE);
  const HOUSES = C.HOUSES = [{ x: 25, y: 25, roof: 0, gym: true, box: 'Famille Cumulus. Pas de pub, merci. Sauf pour les Poké Balls.' }, { x: 26, y: 36, roof: 2, box: 'Boîte aux lettres. Une carte postale dépasse : Ici il fait beau. Normal, on est au-dessus de la pluie !' }, { x: 45, y: 36, roof: 1, shop: true, box: 'Boîte aux lettres. Elle est pleine de prospectus pour des parapluies. Personne n\'en a jamais acheté.' }];
  const CENTER = C.center = { x: 44, y: 25, door: [47, 25], out: [47, 26] };
  for (const h of HOUSES) { if (h.y < 30) for (let y = h.y + 1; y <= 28; y++) set(h.x + 2, y, PATH); else set(h.x + 2, h.y + 1, PATH); }
  for (let y = 26; y <= 28; y++) set(47, y, PATH);
  // là où se tiennent les habitants : ni arbre ni fleur
  const PRA_KEEP = [...[[198, 37], [206, 33], [207, 31], [210, 31], [204, 38], [194, 39], [184, 39], [190, 42], [204, 44], [213, 45], [215, 47], [222, 43], [219, 41], [203, 49], [188, 49], [189, 50], [196, 48], [193, 48], [199, 48], [191, 24], [195, 24], [196, 22], [207, 24], [210, 24], [215, 24], [195, 15], [196, 17], [207, 15], [210, 14], [210, 18], [202, 10], [215, 10], [201, 11], [192, 17]], [124, 43], [133, 46], [121, 32], [118, 29], [142, 22], [158, 29], [154, 35], [126, 47], [152, 32], [140, 48], [139, 20], [143, 20], [148, 39], [153, 42], [154, 42], [155, 42], [142, 46], [126, 29], [162, 28], [167, 32], [105, 43], [116, 34], [146, 47], [146, 33], [131, 48], [164, 34], [150, 20], [113, 29]];
  const KEEP = C.KEEP = [[10, 30], [34, 33], [39, 21], [53, 33], [37, 48], [40, 35], [44, 34], [41, 27], [29, 26], [21, 33], [40, 24], [36, 33], [13, 29], [63, 29], [34, 17], [40, 39], [60, 28], [64, 34], [96, 28], [90, 41], [90, 47], [87, 50], ...PRA_KEEP, ...CZ.garde], kept = (x, y, r = 0) => KEEP.some(([a, b]) => Math.abs(a - x) <= r && Math.abs(b - y) <= r);
  const nearHouse = (x, y) => HOUSES.some(h => x >= h.x - 1 && x <= h.x + 5 && y >= h.y - 4 && y <= h.y + 1) || (x >= 32 && x <= 42 && y >= 5 && y <= 13) || (x >= 43 && x <= 51 && y >= 20 && y <= 27) || (x >= 22 && x <= 32 && y >= 20 && y <= 27) || (x >= 62 && x <= 72 && y >= 3 && y <= 10) || (x >= 320 && (x >= 412 && y < 32 || C.moulins && C.moulins.some(m => Math.abs(m[0] - x) < 4 && Math.abs(m[1] - y) < 3))) || (x >= 80 && x < 108 && y < 23) || PRA.camp(x, y) || (x >= 244 && x <= 260 && y >= 32 && y <= 46) || (x >= 253 && x <= 272 && y >= 20 && y <= 34) || (x >= 262 && x <= 271 && y >= 43 && y <= 51) || (x >= 273 && x <= 279 && y >= 42 && y <= 46) || (x >= 286 && x <= 302 && y >= 13 && y <= 24) || (x >= 295 && x <= 305 && y >= 4 && y <= 12) || (x >= 195 && x <= 206 && y >= 28 && y <= 38) || (x >= 190 && x <= 204 && y >= 47 && y <= 51) || (x >= 203 && x <= 214 && y <= 11) || (x >= 83 && x <= 91 && y >= 24 && y <= 31) || (x >= 93 && x <= 103 && y >= 40 && y <= 51);
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (at(x, y) === GRASS && hash(x, y, 11) > 0.93 && (y < 58 || bio(x, y) === 5 || bio(x, y) === 0) && !nearHouse(x, y) && !kept(x, y)) set(x, y, FLOWER);
  // massifs de fleurs devant les maisons, le Centre et autour de la mare
  const bed = (x, y) => { if (at(x, y) === GRASS && !kept(x, y)) set(x, y, FLOWER); };
  for (const h of HOUSES) for (const dx of [-1, 0, 4, 5]) bed(h.x + dx, h.y + 1);
  for (const dx of [0, 1, 5, 6]) bed(CENTER.x + dx, CENTER.y + 1);
  for (const [x, y] of [[40, 34], [44, 35], [40, 36], [41, 36], [43, 36], [44, 36], [41, 33], [42, 33], [43, 33]]) bed(x, y);

  /* ===================== tuiles ===================== */
  const SOL = C.SOL = [null, { g: '#e0bc62', t: '#b8682c', a: '#c69a42', b: '#f6dc90', p: ['#d8b890', '#b08c64', '#ecd4b0', '#c8a47c'], l: ['#8a5a2c', '#c08a4c'], e: ['#f6e2a0', '#a8702c'] }, { g: '#b8ac94', t: '#7c8a54', a: '#9c8e74', b: '#d8ceb8', p: ['#dcd2bc', '#b0a48a', '#f0e8d6', '#c8bca2'], l: ['#8a7c62', '#cabd9e'], e: ['#ddd2ba', '#84765c'] }, { g: '#e8f0fa', t: '#a8c0dc', a: '#cfdcee', b: '#ffffff', p: ['#b8c6da', '#93a4be', '#d8e2f0', '#a4b4cc'], l: ['#8496b4', '#f4f8fd'], e: ['#ffffff', '#a8bcd8'] }, { g: '#7a6a64', t: '#8c3a2c', a: '#62524e', b: '#9a8880', p: ['#a89084', '#7c6860', '#c4ae9e', '#907a70'], l: ['#4a3a38', '#94806e'], e: ['#9a8880', '#3c2e2c'] }];
  SOL.push(...CZ.SOLS);
  const tGrass = (c, x, y, tall) => { const X = x * 16, Y = y * 16, Q = SOL[bio(x, y)]; if (Q) { window.BEAU.herbe(c, x, y, tall, bio(x, y)); if (tall) return;
      for (let i = 0; i < 0; i++) { const px = X + 1 + ((hash(x, y, i) * 12) | 0), py = Y + 2 + ((hash(x, y, i + 9) * 11) | 0); R(c, px, py, 2, 1, Q.a); P(c, px + 1, py - 1, Q.b); }
      if (bio(x, y) === 1 && hash(x, y, 41) > 0.35) for (let i = 0; i < 3; i++) { const px = X + 2 + ((hash(x, y, 42 + i) * 11) | 0), py = Y + 2 + ((hash(x, y, 46 + i) * 11) | 0), q = ['#e8542c', '#f08c2c', '#b83a2c'][(hash(x, y, 50 + i) * 3) | 0]; R(c, px, py, 2, 2, q); P(c, px + 2, py + 1, q); P(c, px, py, '#ffb468'); }   // des feuilles mortes
      if (bio(x, y) === 2 && hash(x, y, 41) > 0.6) { const px = X + 3 + ((hash(x, y, 42) * 8) | 0), py = Y + 5 + ((hash(x, y, 46) * 7) | 0); R(c, px, py, 4, 2, '#857860'); R(c, px, py - 1, 3, 1, '#d0c4aa'); }   // des cailloux
      if (bio(x, y) === 4 && hash(x, y, 41) > 0.7) { const px = X + 2 + ((hash(x, y, 42) * 8) | 0), py = Y + 4 + ((hash(x, y, 46) * 8) | 0); R(c, px, py, 5, 1, '#3c2e2c'); R(c, px + 3, py + 1, 3, 1, '#3c2e2c'); P(c, px + 2, py, '#ff8a2c'); P(c, px + 4, py + 1, '#ffd84a'); }   // des fissures où la braise rougeoie
      CZ.motif && CZ.motif(c, X, Y, x, y, bio(x, y), { R, P, disc, ell, hash });
      return; } window.BEAU.herbe(c, x, y, tall, 0); return;
    for (let i = 0; i < 3; i++) { const a = hash(x, y, i), b = hash(x, y, i + 9), px = X + 1 + ((a * 12) | 0), py = Y + 2 + ((b * 11) | 0); P(c, px, py, '#4cba86'); P(c, px + 1, py + 1, '#4cba86'); P(c, px + 2, py, '#4cba86'); if (a > 0.45) P(c, px + 1, py - 1, '#98ecbc'); } };
  const tPath = (c, x, y) => { return window.BEAU.chemin(c, x, y, bio(x, y), at); const X = x * 16, Y = y * 16, o = (x + y) & 1, Q = SOL[bio(x, y)]; if (Q) { const [a, d, l, m] = Q.p; R(c, X, Y, 16, 16, a); R(c, X, Y + 7, 16, 1, d); R(c, X, Y + 15, 16, 1, d); R(c, X, Y + 8, 16, 1, l); R(c, X, Y, 16, 1, l); R(c, X + (o ? 5 : 11), Y, 1, 7, d); R(c, X + (o ? 11 : 4), Y + 8, 1, 7, d); for (let i = 0; i < 4; i++) P(c, X + 2 + ((hash(x, y, i + 30) * 12) | 0), Y + 2 + ((hash(x, y, i + 40) * 12) | 0), m); return; } R(c, X, Y, 16, 16, '#f0e8d8'); R(c, X, Y + 7, 16, 1, '#cfc2aa'); R(c, X, Y + 15, 16, 1, '#cfc2aa'); R(c, X, Y + 8, 16, 1, '#fbf7ee'); R(c, X, Y, 16, 1, '#fbf7ee');
    R(c, X + (o ? 5 : 11), Y, 1, 7, '#cfc2aa'); R(c, X + (o ? 11 : 4), Y + 8, 1, 7, '#cfc2aa'); for (let i = 0; i < 2; i++) P(c, X + 2 + ((hash(x, y, i + 30) * 12) | 0), Y + 2 + ((hash(x, y, i + 40) * 12) | 0), '#e2d8c4'); };
  const tPlaza = (c, x, y) => { const X = x * 16, Y = y * 16, Q = SOL[bio(x, y)]; if (Q) { const [a, d, l, m] = Q.p; R(c, X, Y, 16, 16, l); R(c, X, Y, 16, 1, d); R(c, X, Y, 1, 16, d); R(c, X + 1, Y + 1, 15, 1, '#fffdf4'); if ((x + y) & 1) { R(c, X + 4, Y + 4, 9, 9, a); R(c, X + 4, Y + 4, 9, 1, m); R(c, X + 4, Y + 4, 1, 9, m); } else if (Q.or) { R(c, X + 8, Y + 4, 1, 9, Q.or[0]); R(c, X + 4, Y + 8, 9, 1, Q.or[0]); R(c, X + 7, Y + 7, 3, 3, Q.or[0]); R(c, X + 6, Y + 8, 5, 1, Q.or[1]); R(c, X + 8, Y + 6, 1, 5, Q.or[1]); P(c, X + 8, Y + 8, '#ffffff'); } else { disc(c, X + 8, Y + 8, 3, '#c8483c'); disc(c, X + 8, Y + 8, 1, l); } return; } R(c, X, Y, 16, 16, '#f6f1e6'); R(c, X, Y, 16, 1, '#dbd1bd'); R(c, X, Y, 1, 16, '#dbd1bd'); R(c, X + 1, Y + 1, 15, 1, '#fffdf7');
    if ((x + y) & 1) { for (let j = -3; j <= 3; j++) R(c, X + 8 - (3 - Math.abs(j)), Y + 8 + j, (3 - Math.abs(j)) * 2 + 1, 1, '#a9d8f6'); R(c, X + 7, Y + 6, 2, 2, '#e9f7ff'); } else { R(c, X + 7, Y + 7, 3, 3, '#edc14e'); P(c, X + 7, Y + 7, '#fff0b0'); } };
  const ROCK = ['#5e4028', '#b88858', '#e4bc84', '#8a6238'];
  const ROCHE0 = ROCK; const tWater = (c, x, y) => { const ROCK = CZ.RIVE && CZ.RIVE[bio(x, y)] || ROCHE0, X = x * 16, Y = y * 16, lave = bio(x, y) === 4, E9 = CZ.EAU[bio(x, y)]; window.BEAU.eau(c, x, y, bio(x, y), at); const w = t => t === WATER || t === BRIDGE;
    for (let i = 0; i < 2; i++) { const px = X + 3 + ((hash(x, y, 70 + i) * 7) | 0), py = Y + 5 + i * 6; R(c, px, py, 4, 1, E9 ? E9[1] : lave ? '#ffd84a' : '#8cc8ff'); R(c, px + 4, py + 1, 2, 1, E9 ? E9[1] : lave ? '#ffb040' : '#8cc8ff'); }
    const N = !w(at(x, y - 1)), S_ = !w(at(x, y + 1)) && land(at(x, y + 1)), Wt = !w(at(x - 1, y)), E = !w(at(x + 1, y)), gap = (p, s) => hash(p, s, 81) > 0.74;
    if (N) R(c, X, Y + 5, 16, 2, E9 ? E9[2] : lave ? '#b83a10' : '#3a7cd0'); if (Wt) R(c, X + 4, Y, 1, 16, E9 ? E9[2] : lave ? '#b83a10' : '#3a7cd0');
    if (N) { R(c, X, Y, 16, 5, ROCK[0]); R(c, X, Y + 1, 16, 2, ROCK[2]); R(c, X, Y + 3, 16, 1, ROCK[1]); for (let p = 0; p < 16; p++) if (gap(x * 16 + p, y)) R(c, X + p, Y + 1, 1, 3, ROCK[3]); }
    if (S_) { R(c, X, Y + 12, 16, 4, ROCK[0]); R(c, X, Y + 13, 16, 1, ROCK[2]); R(c, X, Y + 14, 16, 1, ROCK[1]); for (let p = 0; p < 16; p++) if (gap(x * 16 + p, y + 9)) R(c, X + p, Y + 13, 1, 2, ROCK[3]); }
    if (Wt) { R(c, X, Y, 4, 16, ROCK[0]); R(c, X + 1, Y, 1, 16, ROCK[2]); R(c, X + 2, Y, 1, 16, ROCK[1]); for (let p = 0; p < 16; p++) if (gap(y * 16 + p, x + 31)) R(c, X + 1, Y + p, 2, 1, ROCK[3]); }
    if (E) { R(c, X + 12, Y, 4, 16, ROCK[0]); R(c, X + 13, Y, 1, 16, ROCK[2]); R(c, X + 14, Y, 1, 16, ROCK[1]); for (let p = 0; p < 16; p++) if (gap(y * 16 + p, x + 57)) R(c, X + 13, Y + p, 2, 1, ROCK[3]); } };
  const tBridge = (c, x, y) => { const X = x * 16, Y = y * 16; tWater(c, x, y); R(c, X, Y + 1, 16, 13, '#b99432'); R(c, X, Y + 2, 16, 11, '#f0e8d8'); for (let i = 3; i < 16; i += 5) R(c, X + i, Y + 2, 1, 11, '#cfc2aa'); R(c, X, Y + 2, 16, 1, '#f6dc7a'); R(c, X, Y + 12, 16, 1, '#f6dc7a'); R(c, X, Y + 14, 16, 2, '#2f86cc'); };
  // la falaise (un haut et un bas), les marches, la glace
  const tCliff = (c, x, y) => { const X = x * 16, Y = y * 16, top = at(x, y - 1) !== CLIFF, hi = y < 16, col = hi ? ['#8c9ab8', '#6c7a9c', '#b4c0d8', '#4c5878'] : y > 22 ? ['#a88c68', '#84684a', '#ccb088', '#5c4632'] : ['#a09684', '#7c7260', '#c8bea8', '#544c40'];
    R(c, X, Y, 16, 16, col[0]); for (let k = 0; k < 5; k++) { const px = (hash(x, y, 200 + k) * 12) | 0, py = (hash(x, y, 210 + k) * 12) | 0, w = Math.min(3 + ((hash(x, y, 220 + k) * 5) | 0), 16 - px); R(c, X + px, Y + py, w, 3, k & 1 ? col[2] : col[1]); R(c, X + px, Y + py + 3, w, 1, col[3]); }
    for (let p = 0; p < 16; p += 4) if (hash(x * 4 + (p >> 2), y, 230) > 0.5) R(c, X + p, Y + 2, 1, 12, col[1]);
    if (top) { const q = SOL[y < 21 ? 3 : 2]; for (let p = 0; p < 16; p++) { const h = 3 + ((hash((x * 16 + p) >> 1, y, 240) * 4) | 0); R(c, X + p, Y, 1, h, q.g); P(c, X + p, Y + h, col[3]); } R(c, X, Y, 16, 1, q.b); } else { R(c, X, Y + 13, 16, 3, col[3]); R(c, X, Y + 12, 16, 1, col[1]); }
    if (at(x - 1, y) === STAIR) { R(c, X, Y, 3, 16, col[2]); R(c, X + 3, Y, 1, 16, col[3]); } if (at(x + 1, y) === STAIR) { R(c, X + 13, Y, 3, 16, col[2]); R(c, X + 12, Y, 1, 16, col[3]); } };
  const tStair = (c, x, y) => { const X = x * 16, Y = y * 16; for (let k = 0; k < 4; k++) { R(c, X, Y + k * 4, 16, 4, '#d8ccb4'); R(c, X, Y + k * 4, 16, 1, '#fbf4e2'); R(c, X, Y + k * 4 + 3, 16, 1, '#8a7c64'); P(c, X + 3 + ((hash(x, y, k) * 9) | 0), Y + k * 4 + 2, '#b8aa90'); } };
  const tIce = (c, x, y) => { const X = x * 16, Y = y * 16; if (bio(x, y) === 10) { R(c, X, Y, 16, 16, (x + y) & 1 ? '#e8d048' : '#f0dc60'); ell(c, X + 5 + hash(x, y, 252) * 6, Y + 5 + hash(x, y, 253) * 6, 3, 1, '#fff8b8'); if (hash(x, y, 254) > 0.6) disc(c, X + 4 + hash(x, y, 255) * 8, Y + 11, 1, '#b8a01c'); const J = (a, b) => at(x + a, y + b) !== ICE; if (J(0, -1)) R(c, X, Y, 16, 2, '#a88c14'); if (J(0, 1)) R(c, X, Y + 14, 16, 2, '#fff8b8'); if (J(-1, 0)) R(c, X, Y, 2, 16, '#a88c14'); if (J(1, 0)) R(c, X + 14, Y, 2, 16, '#fff8b8'); return; } R(c, X, Y, 16, 16, (x + y) & 1 ? '#a8dcf6' : '#b6e4fa'); for (let p = 0; p < 5; p++) P(c, X + 3 + p, Y + 8 - p, '#ffffff'); if (hash(x, y, 250) > 0.5) for (let p = 0; p < 4; p++) P(c, X + 9 + p, Y + 13 - p, '#eafaff'); if (hash(x, y, 251) > 0.7) { R(c, X + 4, Y + 11, 6, 1, '#78b8e0'); R(c, X + 9, Y + 12, 4, 1, '#78b8e0'); }
    if (at(x, y - 1) !== ICE) { R(c, X, Y, 16, 3, '#f4fafe'); R(c, X, Y + 3, 16, 1, '#7cb8dc'); } if (at(x, y + 1) !== ICE) R(c, X, Y + 13, 16, 3, '#f4fafe'); if (at(x - 1, y) !== ICE) R(c, X, Y, 2, 16, '#f4fafe'); if (at(x + 1, y) !== ICE) R(c, X + 14, Y, 2, 16, '#f4fafe'); };
  // hautes herbes : deux rangs de grands brins sombres par case ; ceux du fond dépassent sur la case du dessus, ceux de devant passent devant les personnages jusqu'à la taille
  const blade = (c, x, base, h, [L, M, D]) => { R(c, x, base - h + 2, 2, h - 2, M); R(c, x + 1, base - h + 3, 1, h - 3, D); P(c, x, base - h, L); P(c, x, base - h + 1, L); P(c, x + 1, base - h + 1, M); };
  const mkTall = (BACK, FRONT, B1, B2) => { const [tall, tx_] = mk(16, 20), [tallF, tf_] = mk(16, 12); R(tx_, 0, 11, 16, 3, B1); [[0, 11], [3, 13], [6, 10], [9, 12], [12, 11], [14, 9]].forEach(([x, h]) => blade(tx_, x, 14, h, BACK));
  for (const [c, oy] of [[tx_, 20], [tf_, 12]]) { R(c, 0, oy - 3, 16, 3, B2); [[1, 8], [4, 6], [7, 9], [10, 7], [13, 8]].forEach(([x, h]) => blade(c, x, oy, h, FRONT)); } return [tall, tallF]; };
  const HERBES = [mkTall(['#7fdc9c', '#2c9668', '#196b4c'], ['#d4ffd2', '#4ccc86', '#1f8258'], '#1c7352', '#196b4c'), mkTall(['#f2a048', '#c8622c', '#8c3a1c'], ['#ffe08a', '#f0903c', '#b4522a'], '#8c4420', '#7c3818'), mkTall(['#b8bc78', '#7c8a4c', '#56623a'], ['#e8e8ac', '#a4ac64', '#6c7844'], '#5c683c', '#505c34'), mkTall(['#e8f4ff', '#9cbcdc', '#6c90b8'], ['#ffffff', '#c4dcf2', '#86a8cc'], '#7c9cc0', '#6c8cb4'), mkTall(['#f08a3c', '#b8482c', '#7c2c20'], ['#ffc46c', '#e8683c', '#a83c28'], '#7c3020', '#6c2818')];
  for (const h of CZ.HERB) HERBES.push(mkTall(...h));
  // deux variantes (l'une est le miroir de l'autre), tirées au sort case par case pour casser la répétition
  const talls = HERBES.flatMap(([t]) => [t, flip(t)]); C.tallFront = HERBES.flatMap(([, t]) => [t, flip(t)]); C.tallVar = (x, y) => (hash(x, y, 77) < 0.5 ? 0 : 1) + 2 * bio(x, y);
  C.NHERBE = HERBES.length; C.HERBES0 = [[['#7fdc9c', '#2c9668', '#196b4c'], ['#d4ffd2', '#4ccc86', '#1f8258']], [['#f2a048', '#c8622c', '#8c3a1c'], ['#ffe08a', '#f0903c', '#b4522a']], [['#b8bc78', '#7c8a4c', '#56623a'], ['#e8e8ac', '#a4ac64', '#6c7844']], [['#e8f4ff', '#9cbcdc', '#6c90b8'], ['#ffffff', '#c4dcf2', '#86a8cc']], [['#f08a3c', '#b8482c', '#7c2c20'], ['#ffc46c', '#e8683c', '#a83c28']], ...CZ.HERB]; C.tallBack = talls; C.tallSol = k => (SOL[k] || {}).t || '#36a472';   // les Terres Oubliées reprennent ces herbes-là (decor-oublies.js)
  C.tallTile = talls[0];

  /* ===================== calques du monde ===================== */
  const PW = C.OW * 16, PH = C.OH * 16;
  const [cliff, cg0] = mk(PW, PH), [cloud, clg0] = mk(PW, PH), [landC, lg] = mk(PW, PH);
  const peindre = (cg, clg, lg, X0, X1, Y0, Y1) => {
  // dessous rocheux des îles : plus profond au milieu, déchiqueté
  const FAL0 = ['#4a3f86', '#c2b8ee', '#a99ddd', '#978bd0', '#8275c0', '#6d61ad', '#5b4f9a'];
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) {
    if (!land(at(x, y)) || land(at(x, y + 1))) continue; const k = Math.max(0, isl[I(x, y)]), S = IO ? IO.S : ISL[k], y0 = (y + 1) * 16, FA = IO && CZ.FAL && CZ.FAL[IO.bio] || FAL0;   // FA : la roche des îles du monde d'Arceus a sa propre couleur
    for (let p = 0; p < 16; p++) { const wx = x * 16 + p, u = (wx / 16 - S.cx) / S.rx, dep = Math.round(S.d * Math.sqrt(Math.max(0.04, 1 - u * u)) * 0.72 + 7 * Math.abs(Math.sin(wx * 0.19 + k * 2)) + 6 * hash(wx >> 1, k, 7) + 4);
      for (let q = 0; q < dep; q++) { const f = q / dep, li = hash(wx >> 1, q >> 2, k + 3) > 0.7; P(cg, wx, y0 + q, q < 3 ? FA[0] : f < 0.3 ? (li ? FA[1] : FA[2]) : f < 0.62 ? (li ? FA[3] : FA[4]) : (li ? FA[5] : FA[6])); } }
  }
  // ponts de nuages
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) if (at(x, y) === CLOUD) {
    const X = x * 16, Y = y * 16; R(clg, X, Y, 16, 16, '#f6fbff');
    if (at(x, y - 1) === VOID) for (const b of [4, 12]) disc(clg, X + b, Y + 1, 5, '#f6fbff'); if (at(x - 1, y) === VOID) for (const b of [4, 12]) disc(clg, X + 1, Y + b, 5, '#f6fbff'); if (at(x + 1, y) === VOID) for (const b of [4, 12]) disc(clg, X + 14, Y + b, 5, '#f6fbff');
    if (at(x, y + 1) === VOID) { for (const b of [4, 12]) disc(clg, X + b, Y + 15, 5, '#c4e0f8'); for (const b of [4, 12]) disc(clg, X + b, Y + 12, 5, '#f6fbff'); }
    for (let i = 0; i < 2; i++) { const a = hash(x, y, 50 + i), b = hash(x, y, 60 + i); ell(clg, X + 3 + a * 10, Y + 4 + b * 8, 3, 1, '#dcedfb'); }
  }
  const isGreen = t => t === GRASS || t === TALL || t === FLOWER;
  for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) {
    const t = at(x, y); if (!land(t)) continue; const X = x * 16, Y = y * 16;
    if (t === PATH) tPath(lg, x, y); else if (t === PLAZA) { tPlaza(lg, x, y); window.BEAU.grain(lg, x, y); } else if (t === WATER) tWater(lg, x, y); else if (t === BRIDGE) { tBridge(lg, x, y); window.BEAU.grain(lg, x, y, 1.2); } else if (t === CLIFF) { tCliff(lg, x, y); window.BEAU.grain(lg, x, y, 1.8, false); } else if (t === STAIR) { tStair(lg, x, y); window.BEAU.grain(lg, x, y, 1.3, false); } else if (t === ICE) { tIce(lg, x, y); window.BEAU.grain(lg, x, y, 0.8, false); } else { tGrass(lg, x, y, t === TALL); if (t === TALL) lg.drawImage(talls[C.tallVar(x, y)], X, Y - 4); }
    const Q = SOL[bio(x, y)];
    if (t === PATH) { } else if (Q && (t === PATH || t === PLAZA)) { const [d, l] = Q.l; if (isGreen(at(x, y - 1))) { R(lg, X, Y, 16, 1, d); R(lg, X, Y + 1, 16, 1, l); } if (isGreen(at(x, y + 1))) { R(lg, X, Y + 15, 16, 1, d); R(lg, X, Y + 14, 16, 1, l); } if (isGreen(at(x - 1, y))) { R(lg, X, Y, 1, 16, d); R(lg, X + 1, Y, 1, 16, l); } if (isGreen(at(x + 1, y))) { R(lg, X + 15, Y, 1, 16, d); R(lg, X + 14, Y, 1, 16, l); } }
    else if (t === PATH || t === PLAZA) {   // liseré doré contre l'herbe
      if (isGreen(at(x, y - 1))) { R(lg, X, Y, 16, 1, '#c9a43c'); R(lg, X, Y + 1, 16, 1, '#f6dc7a'); } if (isGreen(at(x, y + 1))) { R(lg, X, Y + 15, 16, 1, '#c9a43c'); R(lg, X, Y + 14, 16, 1, '#f6dc7a'); }
      if (isGreen(at(x - 1, y))) { R(lg, X, Y, 1, 16, '#c9a43c'); R(lg, X + 1, Y, 1, 16, '#f6dc7a'); } if (isGreen(at(x + 1, y))) { R(lg, X + 15, Y, 1, 16, '#c9a43c'); R(lg, X + 14, Y, 1, 16, '#f6dc7a'); }
    }
    const n = at(x, y - 1) === VOID, s = at(x, y + 1) === VOID, w = at(x - 1, y) === VOID, e = at(x + 1, y) === VOID;
    const EH = Q ? Q.e[0] : '#b8f6d0', EB = Q ? Q.e[1] : '#3fae7c';
    if (n) R(lg, X, Y, 16, 2, EH); if (w) R(lg, X, Y, 2, 16, EH); if (e) R(lg, X + 14, Y, 2, 16, EB);
    if (s) { R(lg, X, Y + 13, 16, 3, EB); for (let p = 0; p < 16; p += 2) P(lg, X + p, Y + 12, EB); }
    window.BEAU.fin(lg, x, y, t, bio(x, y), at, !!IO); if (n && w) { lg.clearRect(X, Y, 3, 1); lg.clearRect(X, Y + 1, 2, 1); lg.clearRect(X, Y + 2, 1, 1); } if (n && e) { lg.clearRect(X + 13, Y, 3, 1); lg.clearRect(X + 14, Y + 1, 2, 1); lg.clearRect(X + 15, Y + 2, 1, 1); }
    if (s && w) { lg.clearRect(X, Y + 15, 3, 1); lg.clearRect(X, Y + 14, 2, 1); lg.clearRect(X, Y + 13, 1, 1); } if (s && e) { lg.clearRect(X + 13, Y + 15, 3, 1); lg.clearRect(X + 14, Y + 14, 2, 1); lg.clearRect(X + 15, Y + 13, 1, 1); }
  }
  };
  peindre(cg0, clg0, lg, 0, C.OW, 0, C.OH);
  /* les Terres Oubliées (decor-oublies.js) : la même main que pour les îles. T : les tuiles d'une salle et d'une bande d'une case autour ; la carte est prêtée le temps de peindre, puis rendue */
  C.peintIle = (c, x0, y0, w, h, T, b, d) => { const avant = []; for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) { const p = I(x0 + i, y0 + j); avant.push(map[p]); map[p] = T(i, j); } IO = { bio: b, S: { cx: x0 + w / 2, rx: w * 0.62, d } };
    try { c.save(); c.translate(-x0 * 16, -y0 * 16); peindre(c, c, c, x0, x0 + w, y0, y0 + h); c.restore(); } finally { IO = null; let q = 0; for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) map[I(x0 + i, y0 + j)] = avant[q++]; } };
  C.zones = CZ.DEF; const ZL = new Map(); for (const z of C.zones) { const w = (z.x1 - z.x0 + 1) * 16, h = (z.y1 - z.y0 + 1) * 16, q = [mk(w, h), mk(w, h), mk(w, h)]; for (const a of q) a[1].translate(-z.x0 * 16, -z.y0 * 16); ZL.set(z, q); z.px = z.x0 * 16; z.py = z.y0 * 16; peindre(q[0][1], q[1][1], q[2][1], z.x0, z.x1 + 1, z.y0, z.y1 + 1); }
  // repeindre quelques cases d'une île après coup (le lagon vidé, la rivière comblée)
  C.repeint = (z, x0, y0, x1, y1) => { const c = z.img.getContext('2d'); c.save(); c.translate(1 - z.px, 1 - z.py); c.beginPath(); c.rect(x0 * 16, y0 * 16, (x1 - x0 + 1) * 16, (y1 - y0 + 1) * 16); c.clip(); peindre(c, c, c, x0, x1 + 1, y0, y1 + 1); c.restore(); };
  // plate-forme d'arrivée : cercle gravé
  { const cx = 8 * 16 + 8, cy = 30 * 16 + 8; disc(lg, cx, cy, 21, '#c9a43c'); disc(lg, cx, cy, 20, '#f6dc7a'); disc(lg, cx, cy, 18, '#fdf8e8'); disc(lg, cx, cy, 15, '#8fd4ff'); disc(lg, cx, cy, 13, '#e8f6ff'); for (let j = -6; j <= 6; j++) R(lg, cx - (6 - Math.abs(j)), cy + j, (6 - Math.abs(j)) * 2 + 1, 1, '#f2d368'); for (let j = -3; j <= 3; j++) R(lg, cx - (3 - Math.abs(j)), cy + j, (3 - Math.abs(j)) * 2 + 1, 1, '#fffbe0'); }
  C.pad = { x: 8 * 16 + 8, y: 30 * 16 + 8 };
  C.fall = { x: 42 * 16, y: (fallY + 1) * 16, len: 0 };
  { const S = ISL[0], u = (42.5 - S.cx) / S.rx; C.fall.len = Math.round(S.d * Math.sqrt(1 - u * u) * 0.72) + 34; }
  { const S = ISL[8], u = (86.5 - S.cx) / S.rx; C.falls = [C.fall, { x: 86 * 16, y: (fall2Y + 1) * 16, len: Math.round(S.d * Math.sqrt(1 - u * u) * 0.72) + 34 }]; }   // toutes les cascades qui tombent d'une île

  /* ===================== objets ===================== */
  const objs = C.objs = [];
  const block = (x, y, w = 1, h = 1) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (inb(x + i, y + j)) solid[I(x + i, y + j)] = 1; };
  const shadow = (cx, cy, rx, ry) => { const z = cy >= C.OH * 16 && CZ.at(cx >> 4, cy >> 4), lz = z && ZL.get(z); if (z && !lz) { const x = z.img.getContext('2d'); x.save(); x.translate(-z.px, -z.py); x.globalAlpha = 0.2; ell(x, cx, cy, rx, ry, '#0c3a30'); x.restore(); return; }   /* l'île est déjà peinte (les antres arrivent à la fin) */
    const lg = lz ? lz[2][1] : shadow.lg; lg.globalAlpha = 0.2; ell(lg, cx, cy, rx, ry, '#0c3a30'); lg.globalAlpha = 1; };
  shadow.lg = lg;
  // Poké Ball dessinée (enseigne du Centre, tapis, soins)
  const pball = C.pball = (x, cx, cy, r) => { disc(x, cx, cy, r + 1, K); disc(x, cx, cy, r, '#ffffff'); for (let j = -r; j < 0; j++) { const w = Math.floor(Math.sqrt(r * r - j * j)); R(x, cx - w, cy + j, w * 2 + 1, 1, '#e8443c'); } R(x, cx - r, cy - 1, r * 2 + 1, r > 5 ? 2 : 1, K); if (r > 2) { const q = Math.max(1, r >> 2); disc(x, cx, cy, q + 1, K); disc(x, cx, cy, q, '#ffffff'); } };
  const mixb = (a, b, k) => '#' + [1, 3, 5].map(p => Math.round(parseInt(a.substr(p, 2), 16) * (1 - k) + parseInt(b.substr(p, 2), 16) * k).toString(16).padStart(2, '0')).join('');
  /* Les bâtiments : tous bâtis sur le même modèle, vu de face et d'un peu haut. Un grand toit à deux pentes couvert de tuiles en rangs
     (le faîtage part vers le fond), un pignon sous le toit, une façade avec sa porte au milieu. o = { w, h, wall, rise, depth, roof: [couleur, ombre, clair],
     walls: [mur, ombre, joint], post, chimney, front(x, G) } ; G donne les repères de la façade au dessin de la porte, des fenêtres et de l'enseigne. */
  const mkBuild = o => { const W = o.w, H = o.h, [c, x] = mk(W, H), cx = W >> 1, wl = 6, wr = W - 6, bot = H - 1, ey = bot - o.wall, ay = ey - o.rise, D = o.depth, xl = 1, xr = W - 2;
    const fy = X => Math.round(ay + Math.abs(X + 0.5 - cx) * o.rise / (cx - xl));   // le bord avant du toit, colonne par colonne
    const [rb, rd, rl] = o.roof, [wb, wd, wj] = o.walls, rs = mixb(rb, rd, 0.5), rsd = mixb(rd, K, 0.3), post = o.post;
    // la façade et son pignon
    for (let X = wl; X < wr; X++) { const top = Math.min(ey, fy(X) + 2); R(x, X, top, 1, bot - top, wb);
      for (let y = top; y < bot - 5; y++) { if (o.brick ? (y - ey + 400) % 5 === 0 || ((y - ey + 400) % 5 !== 0 && (X + (Math.floor((y - ey + 400) / 5) & 1) * 5) % 10 === 0) : (y - ey + 400) % 4 === 3) P(x, X, y, wj); }
      for (let k = 0; k < 4; k++) if (top + k < bot) P(x, X, top + k, mixb(wb, K, 0.34 - k * 0.07)); }   // l'ombre du toit sur le mur
    R(x, wr - 7, ey + 2, 7, bot - ey - 2, wd); for (let y = ey + 2; y < bot - 5; y++) if (o.brick ? (y - ey + 400) % 5 === 0 : (y - ey + 400) % 4 === 3) R(x, wr - 7, y, 7, 1, mixb(wd, K, 0.16));
    if (post) { for (const px of [wl, wr - 3]) { R(x, px, ey + 1, 3, bot - ey - 1, post); R(x, px, ey + 1, 1, bot - ey - 1, mixb(post, '#ffffff', 0.25)); } R(x, wl, ey, wr - wl, 2, post); R(x, wl, ey, wr - wl, 1, mixb(post, '#ffffff', 0.25)); }
    R(x, wl - 1, bot - 5, wr - wl + 2, 5, o.base || '#8f96ae'); R(x, wl - 1, bot - 5, wr - wl + 2, 1, mixb(o.base || '#8f96ae', '#ffffff', 0.4)); for (let X = wl + 5; X < wr; X += 11) R(x, X, bot - 3, 1, 3, mixb(o.base || '#8f96ae', K, 0.25));
    o.front(x, { W, H, cx, wl, wr, bot, ey, ay, fy });
    // la cheminée, plantée dans le pan de droite (dessinée avant le toit du devant, qui la recouvre en bas)
    const chim = o.chimney ? { X: cx + Math.round(W * 0.2), w: 9 } : null;
    // le toit : rangs de tuiles parallèles au bord avant, pan gauche au soleil, pan droit à l'ombre
    for (let X = xl; X <= xr; X++) { const f = fy(X), left = X < cx; for (let k = D; k >= 0; k--) { const y = f - k, row = k % 4, band = (k / 4) | 0; let col;
        if (k <= 1) col = k ? (o.trim || '#fbf6e8') : mixb(o.trim || '#fbf6e8', K, 0.22);                       // la planche de rive, claire
        else if (k >= D - 1) col = left ? rd : rsd;                                                              // le bord du fond
        else if (row === 0) col = left ? rd : rsd;                                                               // l'ombre entre deux rangs
        else if ((X + (band & 1) * 3) % 6 === 0) col = left ? mixb(rb, rd, 0.55) : mixb(rs, rsd, 0.6);           // le joint entre deux tuiles
        else if (row === 3 && left) col = rl; else col = left ? rb : rs;
        P(x, X, y, col); } }
    for (let k = 2; k < D - 1; k++) { R(x, cx - 2, ay - k, 4, 1, k % 6 === 0 ? rd : rl); P(x, cx - 2, ay - k, mixb(rl, '#ffffff', 0.35)); P(x, cx + 1, ay - k, rb); }   // le faîtage
    R(x, cx - 3, ay - 1, 6, 3, o.trim || '#fbf6e8'); R(x, cx - 3, ay + 1, 6, 1, mixb(o.trim || '#fbf6e8', K, 0.22));
    R(x, xl, fy(xl) - D, 2, D, mixb(rd, K, 0.1)); R(x, xr - 1, fy(xr) - D, 2, D, rsd);
    if (chim) { const X = chim.X, by = fy(X + 4) - Math.round(D * 0.42), top = by - 17; R(x, X, top, chim.w, 17, '#b9705a'); R(x, X + chim.w - 3, top, 3, 17, '#8f4f40'); for (let y = top + 4; y < by; y += 4) R(x, X, y, chim.w, 1, '#8f4f40'); for (let y = top + 2; y < by - 2; y += 8) { P(x, X + 3, y, '#8f4f40'); P(x, X + 3, y + 1, '#8f4f40'); }
      R(x, X - 1, top - 2, chim.w + 2, 3, '#d8d2c6'); R(x, X - 1, top, chim.w + 2, 1, '#a39c8e'); R(x, X + 1, top - 2, chim.w - 2, 1, '#f4f0e6'); R(x, X, by, chim.w, 1, rsd); }
    return outline(c); };
  // une fenêtre à croisillons (avec ou sans jardinière), une vitrine, une porte
  const win = (x, wx, wy, w, h, box, fr = '#ffffff') => { R(x, wx - 1, wy - 1, w + 2, h + 2, mixb(fr, K, 0.35)); R(x, wx, wy, w, h, fr); R(x, wx + 1, wy + 1, w - 2, h - 2, '#3f86d8'); R(x, wx + 1, wy + 1, w - 2, Math.max(2, (h - 2) >> 1), '#7fbdf5'); for (let k = 0; k < Math.min(4, h - 4); k++) P(x, wx + 2 + k, wy + h - 3 - k, '#e0f4ff'); R(x, wx + (w >> 1) - 1, wy, 2, h, fr); R(x, wx, wy + (h >> 1), w, 1, fr);
    if (box) { R(x, wx - 2, wy + h, w + 4, 4, '#9a5c34'); R(x, wx - 2, wy + h, w + 4, 1, '#c88850'); for (let k = 0; k * 4 < w + 2; k++) { R(x, wx - 1 + k * 4, wy + h - 2, 2, 2, ['#f04838', '#ffd84a', '#ff8fb0'][k % 3]); P(x, wx + 1 + k * 4, wy + h - 1, '#3fa860'); } } else { R(x, wx - 1, wy + h + 1, w + 2, 2, mixb(fr, K, 0.2)); } };
  const glassDoor = (x, dx, dy, w, h) => { R(x, dx - 2, dy - 2, w + 4, h + 2, '#585e78'); R(x, dx, dy, w, h, '#bfe6ff'); R(x, dx, dy, w, 5, '#eaf8ff'); R(x, dx + (w >> 1) - 1, dy, 2, h, '#585e78'); for (let k = 0; k < 6; k++) { P(x, dx + 2 + k, dy + h - 4 - k, '#ffffff'); P(x, dx + (w >> 1) + 3 + k, dy + h - 4 - k, '#ffffff'); } R(x, dx - 3, dy + h, w + 6, 2, '#aab0c4'); R(x, dx - 3, dy + h, w + 6, 1, '#d6dae8'); };
  const woodDoor = (x, dx, dy, w, h) => { R(x, dx - 2, dy - 2, w + 4, h + 2, '#5a3a26'); R(x, dx, dy, w, h, '#b87848'); R(x, dx, dy, w, 2, '#dca070'); R(x, dx + 2, dy + 4, w - 4, (h >> 1) - 5, '#99603a'); R(x, dx + 2, dy + (h >> 1) + 1, w - 4, (h >> 1) - 4, '#99603a'); R(x, dx + 2, dy + 4, w - 4, 1, '#7c4a2a'); R(x, dx + 2, dy + (h >> 1) + 1, w - 4, 1, '#7c4a2a'); R(x, dx + w - 4, dy + (h >> 1) - 1, 2, 2, '#f8d858'); R(x, dx - 3, dy + h, w + 6, 2, '#aab0c4'); R(x, dx - 3, dy + h, w + 6, 1, '#d6dae8'); };
  const band = (x, G, y, h, col) => { R(x, G.wl, y, G.wr - G.wl, h, col); R(x, G.wl, y, G.wr - G.wl, 1, mixb(col, '#ffffff', 0.4)); R(x, G.wl, y + h - 1, G.wr - G.wl, 1, mixb(col, K, 0.3)); R(x, G.wr - 7, y, 7, h, mixb(col, K, 0.2)); };
  // les maisons : murs clairs à colombages, toit de tuiles rouges, orangées ou roses, cheminée, jardinières
  const mkHouse = rc => mkBuild({ w: 80, h: 96, wall: 34, rise: 22, depth: 30, roof: rc, walls: ['#f7f2e4', '#e2dccb', '#e4dcc8'], post: '#a9744c', chimney: true,
    front(x, G) { woodDoor(x, 33, G.bot - 26, 14, 21); win(x, 12, G.ey + 9, 14, 12, true); win(x, 54, G.ey + 9, 14, 12, true); win(x, G.cx - 5, G.ay + 13, 10, 9, false); } });
  const ROOFS = [['#e2543e', '#a8332a', '#f58a6c'], ['#e47a36', '#ac5220', '#f7a868'], ['#d64a62', '#9c2e46', '#f08698']].map(mkHouse);
  for (const h of HOUSES) { if (h.gym || h.shop) continue; objs.push({ img: ROOFS[h.roof], x: h.x * 16 - 1, y: (h.y + 1) * 16 - 97, by: (h.y + 1) * 16 - 2 }); block(h.x, h.y - 3, 5, 4); shadow(h.x * 16 + 40, (h.y + 1) * 16, 42, 4); }
  // le Centre Pokémon : grand toit rouge, murs blancs, bandeau rouge, porte vitrée, Poké Ball au pignon
  const mkCenter = () => mkBuild({ w: 112, h: 116, wall: 40, rise: 28, depth: 36, roof: ['#e4443c', '#a82a2c', '#ff8674'], walls: ['#f8f6f0', '#e0ddd4', '#e6e2d8'], base: '#9aa0b8',
    front(x, G) { band(x, G, G.ey + 3, 5, '#e4443c'); win(x, 12, G.ey + 13, 22, 15, false); win(x, 78, G.ey + 13, 22, 15, false); glassDoor(x, 44, G.bot - 29, 24, 24);
      R(x, 40, G.bot - 37, 32, 7, '#a82a2c'); R(x, 40, G.bot - 37, 32, 5, '#e4443c'); R(x, 40, G.bot - 37, 32, 1, '#ff8674'); R(x, 55, G.bot - 36, 2, 4, '#ffffff'); R(x, 54, G.bot - 35, 4, 2, '#ffffff'); pball(x, G.cx, G.ay + 19, 9); } });
  objs.push({ img: mkCenter(), x: CENTER.x * 16 - 1, y: (CENTER.y + 1) * 16 - 117, by: (CENTER.y + 1) * 16 - 2 }); block(CENTER.x, CENTER.y - 4, 7, 5); shadow(CENTER.x * 16 + 56, (CENTER.y + 1) * 16, 58, 4);
  // l'Arène d'Aubenuée : murs de pierre taillée, toit d'ardoise brune, bandeau doré, grande porte double entre deux colonnes, blason à la montagne
  const GYM = C.gym = { x: 24, y: 25, door: [27, 25], out: [27, 26] }, MART = C.mart = { x: 45, y: 36, door: [47, 36], out: [47, 37] };
  const peak = (x, cx, top, h, col, snow) => { for (let j = 0; j < h; j++) R(x, cx - j, top + j, j * 2 + 1, 1, j < snow ? '#ffffff' : col); };
  const mkGym = () => mkBuild({ w: 112, h: 116, wall: 40, rise: 28, depth: 36, roof: ['#8c6a52', '#5a4030', '#b8947a'], walls: ['#d9d2c2', '#bdb5a2', '#bcb4a0'], brick: true, base: '#7c766a', trim: '#f2d67a',
    front(x, G) { band(x, G, G.ey + 3, 5, '#f2b838');
      for (const wx of [13, 81]) { R(x, wx - 1, G.ey + 13, 20, 16, '#5c5648'); R(x, wx, G.ey + 14, 18, 14, '#3f6ea8'); R(x, wx, G.ey + 14, 18, 5, '#7fb0e0'); for (let k = 0; k < 3; k++) R(x, wx + 4 + k * 5, G.ey + 14, 1, 14, '#5c5648'); R(x, wx - 2, G.ey + 29, 22, 2, '#a39c8a'); }
      R(x, 40, G.bot - 33, 32, 28, '#4a3222'); R(x, 42, G.bot - 31, 28, 26, '#a8743c'); R(x, 42, G.bot - 31, 28, 3, '#cc9a60'); R(x, 55, G.bot - 31, 2, 26, '#4a3222'); for (const dx of [45, 59]) { R(x, dx, G.bot - 26, 8, 8, '#8a5a2c'); R(x, dx, G.bot - 15, 8, 8, '#8a5a2c'); R(x, dx, G.bot - 26, 8, 1, '#6c4420'); R(x, dx, G.bot - 15, 8, 1, '#6c4420'); } R(x, 52, G.bot - 18, 2, 3, '#f8d858'); R(x, 58, G.bot - 18, 2, 3, '#f8d858');
      for (const px of [35, 73]) { R(x, px, G.bot - 35, 5, 30, '#efe9da'); R(x, px + 3, G.bot - 35, 2, 30, '#c9c1ae'); R(x, px - 1, G.bot - 37, 7, 3, '#f2b838'); R(x, px - 1, G.bot - 7, 7, 2, '#a39c8a'); }
      R(x, 37, G.bot - 39, 39, 3, '#efe9da'); R(x, 37, G.bot - 37, 39, 1, '#c9c1ae');
      const ex = G.cx - 13, ty = G.ay + 9; R(x, ex - 1, ty - 1, 28, 20, K); R(x, ex, ty, 26, 18, '#f2b838'); R(x, ex, ty, 26, 2, '#ffe07a'); R(x, ex, ty + 16, 26, 2, '#b88018'); peak(x, ex + 8, ty + 7, 8, '#8a7a6c', 0); peak(x, ex + 15, ty + 3, 12, '#6c5c50', 3); R(x, ex + 2, ty + 15, 22, 1, '#5c4c40'); } });
  objs.push({ img: mkGym(), x: GYM.x * 16 - 1, y: (GYM.y + 1) * 16 - 117, by: (GYM.y + 1) * 16 - 2 }); block(GYM.x, GYM.y - 4, 7, 5); shadow(GYM.x * 16 + 56, (GYM.y + 1) * 16, 58, 4);
  // la Boutique : toit de tuiles bleues, bandeau bleu, deux vitrines garnies, porte vitrée, enseigne à la Poké Ball
  const mkMart = () => mkBuild({ w: 80, h: 96, wall: 34, rise: 22, depth: 30, roof: ['#3f7fe0', '#27509f', '#8fc0fb'], walls: ['#f6f6fa', '#dfe2ee', '#e4e6f0'], base: '#9aa0b8',
    front(x, G) { band(x, G, G.ey + 3, 4, '#3f7fe0');
      for (const wx of [10, 53]) { win(x, wx, G.ey + 11, 17, 13, false); R(x, wx + 1, G.ey + 20, 15, 3, '#dfe6f4'); R(x, wx + 3, G.ey + 18, 3, 3, '#e8443c'); R(x, wx + 3, G.ey + 19, 3, 1, K); R(x, wx + 8, G.ey + 17, 3, 4, '#b070e8'); P(x, wx + 9, G.ey + 16, '#e8ecf4'); R(x, wx + 12, G.ey + 17, 3, 4, '#f0a038'); P(x, wx + 13, G.ey + 16, '#e8ecf4'); }
      glassDoor(x, 32, G.bot - 26, 16, 21); R(x, G.cx - 11, G.ay + 9, 22, 16, K); R(x, G.cx - 10, G.ay + 10, 20, 14, '#ffffff'); R(x, G.cx - 10, G.ay + 22, 20, 2, '#c9cee0'); pball(x, G.cx, G.ay + 16, 5); } });
  objs.push({ img: mkMart(), x: MART.x * 16 - 1, y: (MART.y + 1) * 16 - 97, by: (MART.y + 1) * 16 - 2 }); block(MART.x, MART.y - 3, 5, 4); shadow(MART.x * 16 + 40, (MART.y + 1) * 16, 42, 4);
  // barrières blanches des jardins, boîtes aux lettres
  const fence = (x, y) => { if (at(x, y) !== GRASS && at(x, y) !== FLOWER || solid[I(x, y)] || kept(x, y)) return; set(x, y, GRASS); const X = x * 16, Y = y * 16; lg.globalAlpha = 0.2; R(lg, X, Y + 14, 16, 2, '#0c3a30'); lg.globalAlpha = 1; R(lg, X, Y + 6, 16, 2, '#e4e8f4'); R(lg, X, Y + 8, 16, 1, '#a9aec4'); R(lg, X, Y + 11, 16, 1, '#e4e8f4'); R(lg, X, Y + 12, 16, 1, '#a9aec4');
    for (let i = 0; i < 4; i++) { R(lg, X + 1 + i * 4, Y + 3, 3, 12, '#ffffff'); R(lg, X + 3 + i * 4, Y + 4, 1, 11, '#c3c8dc'); P(lg, X + 2 + i * 4, Y + 2, '#ffffff'); P(lg, X + 1 + i * 4, Y + 15, '#7d839c'); P(lg, X + 2 + i * 4, Y + 15, '#7d839c'); } block(x, y); };
  for (const h of HOUSES) if (h.y < 30) for (const dx of [-1, 0, 1, 3, 4, 5]) fence(h.x + dx, h.y + 2);
  const mkMail = () => { const [c, x] = mk(10, 16); R(x, 4, 7, 2, 9, '#8a90a8'); R(x, 0, 0, 10, 8, '#e8443c'); R(x, 0, 0, 10, 2, '#ff8a78'); R(x, 2, 4, 6, 1, '#7a1c1c'); R(x, 8, 1, 2, 3, '#f8d038'); return outline(c); };
  const MAIL = mkMail(), mails = [];
  for (const h of HOUSES) { if (h.gym || h.shop) continue; const x = h.x + 1, y = h.y + 1; set(x, y, GRASS); objs.push({ img: MAIL, x: x * 16 + 2, y: y * 16 + 15 - 18, by: y * 16 + 15 }); block(x, y); mails.push({ x, y, txt: [h.box] }); }
  const mkLamp = () => { const [c, x] = mk(12, 30); R(x, 5, 10, 2, 18, '#dcd9ee'); R(x, 6, 10, 1, 18, '#a9a5c6'); R(x, 3, 27, 6, 2, '#8a86a8'); R(x, 4, 25, 4, 2, '#c9c6de'); R(x, 3, 9, 6, 1, '#f2d368');
    [1, 3, 5, 5, 5, 3, 1].forEach((w, j) => { R(x, 6 - ((w + 1) >> 1) + (w === 1 ? 0 : 0), 1 + j, w, 1, '#8fe8ff'); }); R(x, 5, 3, 1, 3, '#e8fbff'); R(x, 7, 5, 1, 2, '#3aa6d8'); return outline(c); };
  const LAMP = mkLamp();
  for (const [x, y] of [[35, 23], [39, 23], [35, 40], [39, 40], [23, 28], [23, 32], [52, 28], [52, 32], [34, 20], [40, 20], [11, 28], [11, 32], [61, 28], [61, 32], [34, 47], [40, 47]]) if (at(x, y) === GRASS || at(x, y) === FLOWER) { set(x, y, GRASS); objs.push({ img: LAMP, x: x * 16 + 8 - 7, y: y * 16 + 15 - 31, by: y * 16 + 15, glow: [x * 16 + 8, y * 16 - 10] }); block(x, y); }
  const mkFountain = () => { const [c, x] = mk(50, 46); ell(x, 24, 30, 23, 14, '#a9a5c6'); ell(x, 24, 27, 23, 14, '#eeeaf8'); ell(x, 24, 27, 19, 10, '#3f9ee0'); ell(x, 24, 26, 16, 8, '#6cc4f6'); R(x, 21, 9, 6, 17, '#eeeaf8'); R(x, 25, 9, 2, 17, '#b7b3d2'); ell(x, 24, 11, 9, 3, '#d9d5ea'); ell(x, 24, 10, 9, 3, '#f6f3ff'); ell(x, 24, 10, 6, 1, '#6cc4f6');
    [1, 3, 5, 3, 1].forEach((w, j) => R(x, 24 - (w >> 1), 1 + j, w, 1, '#8fe8ff')); P(x, 23, 3, '#ffffff'); R(x, 23, 6, 3, 3, '#f2d368'); return outline(c); };
  objs.push({ img: mkFountain(), x: 37 * 16 + 8 - 26, y: 30 * 16 + 8 - 28, by: 31 * 16 + 4, fountain: [37 * 16 + 8, 30 * 16 - 8] }); block(36, 29, 3, 3); solid[I(36, 29)] = 0; solid[I(38, 29)] = 0;
  const mkTemple = () => { const [c, x] = mk(144, 110);
    R(x, 12, 44, 120, 48, '#f3efe2'); R(x, 12, 44, 120, 4, '#cfc8b4'); R(x, 58, 56, 28, 2, '#f2d368'); R(x, 60, 58, 24, 34, '#1d2a5a'); R(x, 63, 62, 18, 30, '#2f4c9a'); R(x, 66, 68, 12, 24, '#4f7fd0'); R(x, 69, 76, 6, 16, '#9fd4ff');
    R(x, 4, 92, 136, 7, '#e4e0f2'); R(x, 4, 92, 136, 1, '#ffffff'); R(x, 4, 98, 136, 1, '#a9a5c6'); R(x, 40, 99, 64, 11, '#d9d5ea'); for (const j of [99, 103, 107]) { R(x, 40, j, 64, 1, '#f8f6ff'); R(x, 40, j + 3, 64, 1, '#b7b3d2'); }
    for (const cx of [10, 30, 50, 86, 106, 126]) { R(x, cx, 40, 8, 52, '#fbf8ff'); R(x, cx + 5, 40, 3, 52, '#d2cde6'); R(x, cx + 2, 42, 1, 48, '#e6e2f4'); R(x, cx - 2, 38, 12, 3, '#f2d368'); R(x, cx - 2, 38, 12, 1, '#fff0b0'); R(x, cx - 2, 89, 12, 3, '#d2cde6'); }
    R(x, 2, 30, 140, 8, '#fbf8ff'); R(x, 2, 36, 140, 2, '#d2cde6'); for (let i = 0; i < 14; i++) R(x, 7 + i * 10, 32, 4, 3, '#6cbcf0');
    for (let j = 0; j <= 24; j++) { const half = Math.round(j * 70 / 24); R(x, 72 - half, 5 + j, half * 2, 1, '#eef4ff'); R(x, 72 - half, 5 + j, 3, 1, '#5aa8ee'); R(x, 72 + half - 3, 5 + j, 3, 1, '#5aa8ee'); }
    disc(x, 72, 20, 6, '#f2d368'); disc(x, 72, 20, 3, '#fff6c8'); for (const [i, j] of [[0, -9], [0, 9], [-9, 0], [9, 0], [-7, -7], [7, -7]]) P(x, 72 + i, 20 + j, '#f2d368'); R(x, 71, 0, 2, 6, '#f2d368'); return outline(c); };
  objs.push({ img: mkTemple(), x: 33 * 16 - 1, y: 13 * 16 - 111, by: 13 * 16 - 2 }); block(33, 9, 9, 4); shadow(33 * 16 + 72, 13 * 16, 70, 4);
  const mkSign = () => { const [c, x] = mk(14, 15); R(x, 6, 8, 2, 7, '#7a5236'); R(x, 0, 0, 14, 9, '#b98850'); R(x, 1, 1, 12, 7, '#e0b47c'); R(x, 3, 3, 8, 1, '#7a5236'); R(x, 3, 5, 6, 1, '#7a5236'); return outline(c); };
  const SIGN = mkSign(); C.signs = mails;
  for (const [x, y, txt] of [[54, 28, ["Jardin des Nuées : tout droit vers l'est.", 'Les Pokémon sauvages se promènent dans les hautes herbes.']], [33, 26, ['Aubenuée', 'Première des Îles Célestes. Temple des Vents au nord.']], [49, 26, ['Centre Pokémon d\'Aubenuée', 'Soins gratuits, sourire compris.']], [26, 26, ['Arène d\'Aubenuée. Champion : Max.', 'Sa devise : "J\'aimerais bien me rappeler... mais je peux pas."']], [46, 37, ['Boutique d\'Aubenuée', 'Balls, Potions, Baies et CT. On ne rembourse pas les regrets.']]]) { objs.push({ img: SIGN, x: x * 16 + 8 - 8, y: y * 16 + 15 - 16, by: y * 16 + 15 }); block(x, y); C.signs.push({ x, y, txt }); }
  /* ---------- l'Île de Cristal ---------- */
  const quartz = (x, px, py, h, w = 5) => { for (let pass = 0; pass < 2; pass++) for (let j = 0; j < h; j++) { const k = Math.min(w, 1 + j * 2), x0 = px - (k >> 1), Y = py - h + j;
      if (!pass) { R(x, x0 - 1, Y, k + 2, 1, '#2a5a98'); if (!j) P(x, px, Y - 1, '#2a5a98'); continue; } R(x, x0, Y, k, 1, '#7fdcff'); P(x, x0, Y, '#c8f6ff'); if (k > 2) P(x, x0 + k - 1, Y, '#3aa6d8'); if (k >= 5 && j > 2 && j < h - 2) P(x, x0 + 1, Y, '#ffffff'); if (j < 2) P(x, px, Y, '#e6fbff'); } };
  const mkQGate = () => { const [c, x] = mk(18, 26); for (const [px, h, w] of [[4, 19, 5], [9, 24, 7], [14, 17, 5]]) quartz(x, px, 25, h, w); return c; };
  const QGATE = mkQGate();
  const mkMound = () => { const [c, x] = mk(96, 70);
    ell(x, 48, 50, 47, 20, '#5b4f9a'); ell(x, 48, 40, 40, 28, '#6d61ad'); ell(x, 44, 34, 32, 24, '#8275c0'); ell(x, 40, 28, 22, 16, '#978bd0'); ell(x, 36, 22, 11, 7, '#b4aae4');
    x.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 80; i++) { const px = (hash(i, 3, 91) * 96) | 0, py = (hash(i, 5, 92) * 70) | 0; R(x, px, py, 2 + (i & 1), 1, i % 3 ? '#5b4f9a' : '#c2b8ee'); } R(x, 0, 66, 96, 4, '#4a3f86'); x.globalCompositeOperation = 'source-over';
    ell(x, 48, 58, 12, 16, '#27254a'); R(x, 36, 58, 25, 12, '#27254a'); ell(x, 48, 59, 9, 13, '#14102e'); R(x, 39, 59, 19, 11, '#14102e'); ell(x, 48, 64, 5, 6, '#2a3f8a'); R(x, 43, 64, 11, 6, '#2a3f8a'); ell(x, 48, 67, 3, 3, '#4f7fd0');
    for (const [px, py, h, w] of [[14, 54, 16, 5], [22, 60, 11, 5], [80, 56, 18, 7], [72, 62, 10, 5], [30, 22, 12, 5], [62, 18, 15, 7], [50, 12, 9, 5], [8, 64, 8, 3], [88, 66, 9, 3]]) quartz(x, px, py, h, w);
    return outline(c); };
  objs.push({ img: mkMound(), x: 67 * 16 + 8 - 49, y: 9 * 16 - 71, by: 9 * 16 - 2 }); block(65, 6, 5, 3); block(64, 8); block(70, 8); shadow(67 * 16 + 8, 9 * 16, 46, 4);
  for (const [x, y] of [[62, 9], [72, 10], [63, 13], [70, 14], [61, 11], [73, 8]]) if (at(x, y) === GRASS || at(x, y) === FLOWER) { set(x, y, GRASS); objs.push({ img: QGATE, x: x * 16 - 1, y: y * 16 + 15 - 26, by: y * 16 + 15, glow: [x * 16 + 8, y * 16 + 2] }); block(x, y); shadow(x * 16 + 8, y * 16 + 14, 8, 2); }
  { const x = 69, y = 10; if (at(x, y) === GRASS || at(x, y) === FLOWER) { set(x, y, GRASS); objs.push({ img: SIGN, x: x * 16, y: y * 16 + 15 - 16, by: y * 16 + 15 }); block(x, y); C.signs.push({ x, y, txt: ['Antre de Cristal', 'Un labyrinthe de quartz. On dit qu\'un Pokémon légendaire dort tout au fond.'] }); } }
  /* ---------- l'Île des Foudres : l'Arène de K6, des paratonnerres plantés dans l'herbe, un voile d'éther qui ferme le pont ---------- */
  const GYM2 = C.gym2 = { x: 89, y: 10, door: [92, 10], out: [92, 11] };
  const zap = (x, px, py, col, s = 1) => [[3, 3], [2, 3], [1, 3], [0, 6], [3, 3], [2, 3], [1, 2], [0, 1]].forEach(([a, w], j) => R(x, px + a * s, py + j * s, w * s, s, col));   // un éclair
  const mkGym2 = () => mkBuild({ w: 112, h: 116, wall: 40, rise: 28, depth: 36, roof: ['#f2c230', '#b07a14', '#ffe98a'], walls: ['#6a7290', '#4c5470', '#58607c'], base: '#33384c', trim: '#ffd84a',
    front(x, G) { band(x, G, G.ey + 3, 5, '#ffd84a'); for (let i = G.wl + 3; i < G.wr - 8; i += 8) R(x, i, G.ey + 4, 4, 3, K);
      for (const wx of [13, 81]) { R(x, wx - 1, G.ey + 13, 20, 16, K); R(x, wx, G.ey + 14, 18, 14, '#1f4a8c'); R(x, wx, G.ey + 14, 18, 5, '#3f86d8'); zap(x, wx + 6, G.ey + 17, '#ffe98a'); R(x, wx - 2, G.ey + 29, 22, 2, '#8a90a8'); }
      R(x, 40, G.bot - 33, 32, 28, K); R(x, 42, G.bot - 31, 28, 26, '#8a92b0'); R(x, 42, G.bot - 31, 28, 3, '#c9cee0'); R(x, 55, G.bot - 31, 2, 26, K);
      for (const dx of [45, 59]) { R(x, dx, G.bot - 26, 8, 19, '#6a7290'); R(x, dx, G.bot - 26, 8, 1, '#4c5470'); zap(x, dx + 1, G.bot - 21, '#ffd84a'); } R(x, 52, G.bot - 18, 2, 3, '#ffd84a'); R(x, 58, G.bot - 18, 2, 3, '#ffd84a');
      for (const px of [34, 73]) { R(x, px + 1, G.bot - 33, 3, 28, '#c9cee0'); R(x, px + 3, G.bot - 33, 1, 28, '#8a90a8'); for (let k = 0; k < 5; k++) { R(x, px - 1, G.bot - 30 + k * 5, 7, 2, '#d08840'); R(x, px - 1, G.bot - 30 + k * 5, 7, 1, '#f0b060'); } disc(x, px + 2, G.bot - 37, 3, K); disc(x, px + 2, G.bot - 37, 2, '#7fdcff'); P(x, px + 1, G.bot - 38, '#ffffff'); R(x, px - 1, G.bot - 7, 7, 2, '#33384c'); }
      const ex = G.cx - 13, ty = G.ay + 9; R(x, ex - 1, ty - 1, 28, 20, K); R(x, ex, ty, 26, 18, '#ffd84a'); R(x, ex, ty, 26, 2, '#fff6b0'); R(x, ex, ty + 16, 26, 2, '#c89a18'); zap(x, ex + 7, ty + 1, K, 2); } });
  objs.push({ img: mkGym2(), x: GYM2.x * 16 - 1, y: (GYM2.y + 1) * 16 - 117, by: (GYM2.y + 1) * 16 - 2 }); block(GYM2.x, GYM2.y - 4, 7, 5); shadow(GYM2.x * 16 + 56, (GYM2.y + 1) * 16, 58, 4);
  const mkRod = () => { const [c, x] = mk(14, 44); R(x, 3, 40, 8, 3, '#4c5470'); R(x, 4, 38, 6, 2, '#8a92b0'); R(x, 6, 8, 2, 30, '#c9cee0'); R(x, 7, 8, 1, 30, '#8a90a8'); for (const y of [14, 22, 30]) { R(x, 4, y, 6, 2, '#d08840'); R(x, 4, y, 6, 1, '#f0b060'); } R(x, 6, 4, 2, 4, '#e6ebf8'); disc(x, 7, 3, 2, '#ffd84a'); P(x, 6, 2, '#ffffff'); return outline(c); };
  const ROD = mkRod(); C.stormRods = [];
  for (const [x, y] of [[85, 9], [98, 9], [99, 13], [86, 14], [96, 14]]) if (at(x, y) === GRASS) { objs.push({ img: ROD, x: x * 16, y: y * 16 + 15 - 45, by: y * 16 + 15 }); block(x, y); shadow(x * 16 + 8, y * 16 + 14, 6, 2); C.stormRods.push([x * 16 + 8, y * 16 + 15 - 43]); }
  for (const [x, y] of [[87, 10], [87, 14], [97, 11]]) if (at(x, y) === GRASS) { objs.push({ img: LAMP, x: x * 16 + 8 - 7, y: y * 16 + 15 - 31, by: y * 16 + 15, glow: [x * 16 + 8, y * 16 - 10] }); block(x, y); }
  { const x = 88, y = 10; if (at(x, y) === GRASS) { objs.push({ img: SIGN, x: x * 16, y: y * 16 + 15 - 16, by: y * 16 + 15 }); block(x, y); C.signs.push({ x, y, txt: ['Arène des Foudres. Championne : K6.', 'Sa devise : "Tant que ça fait des étincelles, c\'est que ça marche."'] }); } }
  { const x = 84, y = 10; if (at(x, y) === GRASS) { objs.push({ img: SIGN, x: x * 16, y: y * 16 + 15 - 16, by: y * 16 + 15 }); block(x, y); C.signs.push({ x, y, txt: ['Île des Foudres', 'Ici, l\'orage ne s\'arrête jamais. Les Pokémon Électrik adorent. Les parapluies, beaucoup moins.'] }); } }
  C.seal = [[77, 11], [77, 12], [77, 13]];   // le voile d'éther, sur le pont : il ne s'ouvre qu'avec l'Orbe
  /* ---------- l'Île des Brumes (la grotte) et l'Île-Cascade (l'Arène de Toji), au sud de l'Île des Foudres ---------- */
  const GROT = C.grot = { door: [87, 28], out: [87, 29] };
  const mkGrotto = () => { const [c, x] = mk(96, 70);
    ell(x, 48, 50, 47, 20, '#34587c'); ell(x, 48, 40, 40, 28, '#44709a'); ell(x, 44, 34, 32, 24, '#5a8ab4'); ell(x, 40, 28, 22, 16, '#74a4cc'); ell(x, 36, 22, 11, 7, '#9cc4e4');
    x.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 80; i++) { const px = (hash(i, 3, 191) * 96) | 0, py = (hash(i, 5, 192) * 70) | 0; R(x, px, py, 2 + (i & 1), 1, i % 3 ? '#34587c' : '#b4d8f0'); }
    for (let i = 0; i < 34; i++) { const px = 20 + ((hash(i, 7, 193) * 48) | 0), py = 9 + ((hash(i, 9, 194) * 13) | 0); R(x, px, py, 3, 1, '#58c690'); P(x, px + 1, py - 1, '#7fe0aa'); }   // de la mousse sur le dessus
    R(x, 0, 66, 96, 4, '#28466a'); x.globalCompositeOperation = 'source-over';
    for (const fx of [19, 75]) { R(x, fx, 31, 3, 35, '#8cc8ff'); R(x, fx + 1, 31, 1, 35, '#e6f6ff'); R(x, fx - 1, 65, 5, 2, '#ffffff'); P(x, fx - 2, 66, '#ffffff'); P(x, fx + 4, 66, '#ffffff'); }   // deux filets d'eau
    ell(x, 48, 58, 12, 16, K); R(x, 36, 58, 25, 12, K); ell(x, 48, 59, 9, 13, '#0c1c30'); R(x, 39, 59, 19, 11, '#0c1c30'); ell(x, 48, 64, 5, 6, '#1f4a7a'); R(x, 43, 64, 11, 6, '#1f4a7a'); ell(x, 48, 67, 3, 3, '#58a4f0');
    return outline(c); };
  objs.push({ img: mkGrotto(), x: GROT.out[0] * 16 + 8 - 49, y: GROT.out[1] * 16 - 71, by: GROT.out[1] * 16 - 2, mist: [GROT.out[0] * 16 + 8, GROT.out[1] * 16 - 6] }); block(85, 26, 5, 3); block(84, 28); block(90, 28); shadow(GROT.out[0] * 16 + 8, GROT.out[1] * 16, 46, 4);
  const GYM3 = C.gym3 = { x: 95, y: 46, door: [98, 46], out: [98, 47] };
  const drop = (x, px, py, col, li) => { [[2, 1], [2, 1], [1, 3], [1, 3], [0, 5], [0, 5], [0, 5], [1, 3]].forEach(([a, w], j) => R(x, px + a, py + j, w, 1, col)); P(x, px + 1, py + 4, li); P(x, px + 1, py + 5, li); };   // une goutte
  const wave = (x, px, py, k, col) => { for (let i = 0; i < k; i++) { R(x, px + i * 4, py + 1, 2, 1, col); R(x, px + i * 4 + 2, py, 2, 1, col); } };   // une ligne de vagues
  const mkGym3 = () => mkBuild({ w: 112, h: 116, wall: 40, rise: 28, depth: 36, roof: ['#3f86d8', '#1f4a8c', '#a8dcff'], walls: ['#e6eef8', '#b4c6dc', '#cfdcec'], base: '#4a6a8c', trim: '#58a4f0',
    front(x, G) { band(x, G, G.ey + 3, 5, '#58a4f0'); wave(x, G.wl + 4, G.ey + 5, 23, '#ffffff');
      for (const wx of [13, 81]) { R(x, wx - 1, G.ey + 13, 20, 16, K); R(x, wx, G.ey + 14, 18, 14, '#1f4a8c'); R(x, wx, G.ey + 14, 18, 5, '#3f86d8'); wave(x, wx + 1, G.ey + 21, 4, '#a8dcff'); wave(x, wx + 1, G.ey + 24, 4, '#8cc8ff'); R(x, wx - 2, G.ey + 29, 22, 2, '#8a9ab0'); }
      R(x, 40, G.bot - 33, 32, 28, K); R(x, 42, G.bot - 31, 28, 26, '#6aa6d8'); R(x, 42, G.bot - 31, 28, 3, '#bfe4ff'); R(x, 55, G.bot - 31, 2, 26, K);
      for (const dx of [45, 59]) { R(x, dx, G.bot - 26, 8, 19, '#3f7ab8'); R(x, dx, G.bot - 26, 8, 1, '#1f4a8c'); drop(x, dx + 1, G.bot - 22, '#e6f6ff', '#8cc8ff'); } R(x, 52, G.bot - 18, 2, 3, '#ffd84a'); R(x, 58, G.bot - 18, 2, 3, '#ffd84a');
      for (const px of [33, 74]) { R(x, px, G.bot - 35, 5, 3, '#8a9ab0'); R(x, px, G.bot - 35, 5, 1, '#c4d2e4'); R(x, px + 1, G.bot - 32, 3, 27, '#8cc8ff'); R(x, px + 2, G.bot - 32, 1, 27, '#e6f6ff'); R(x, px - 1, G.bot - 6, 7, 2, '#ffffff'); }   // deux filets d'eau de part et d'autre de la porte
      const ex = G.cx - 13, ty = G.ay + 9; R(x, ex - 1, ty - 1, 28, 20, K); R(x, ex, ty, 26, 18, '#3f86d8'); R(x, ex, ty, 26, 2, '#a8dcff'); R(x, ex, ty + 16, 26, 2, '#1f4a8c'); drop(x, ex + 10, ty + 3, '#ffffff', '#a8dcff'); wave(x, ex + 3, ty + 13, 5, '#ffffff'); } });
  objs.push({ img: mkGym3(), x: GYM3.x * 16 - 1, y: (GYM3.y + 1) * 16 - 117, by: (GYM3.y + 1) * 16 - 2 }); block(GYM3.x, GYM3.y - 4, 7, 5); shadow(GYM3.x * 16 + 56, (GYM3.y + 1) * 16, 58, 4);
  const signAt = (x, y, txt) => { if (at(x, y) !== GRASS && at(x, y) !== FLOWER) return; set(x, y, GRASS); objs.push({ img: SIGN, x: x * 16, y: y * 16 + 15 - 16, by: y * 16 + 15 }); block(x, y); C.signs.push({ x, y, txt }); };
  const lampAt = (x, y) => { if (at(x, y) !== GRASS && at(x, y) !== FLOWER) return; set(x, y, GRASS); objs.push({ img: LAMP, x: x * 16 + 8 - 7, y: y * 16 + 15 - 31, by: y * 16 + 15, glow: [x * 16 + 8, y * 16 - 10] }); block(x, y); };
  signAt(94, 26, ['Île des Brumes', 'À l\'ouest : la Grotte des Brumes. On y entend l\'eau gronder, même sans pluie. Surtout sans pluie.']);
  signAt(94, 40, ['Île-Cascade', 'Ici, la pluie tombe d\'un nuage... qui est en dessous. Ne cherche pas à comprendre. Prends un parapluie.']);
  signAt(94, 46, ['Arène des Flots. Champion : Toji.', 'Sa devise : "L\'eau est calme. Moi aussi. OWEN, DESCENDS !!"']);
  for (const [x, y] of [[90, 25], [94, 31], [90, 39], [94, 44]]) lampAt(x, y);   /* plus de lampadaire en 101,49 : avec la bulle de la Baignoire du Titan posée juste à côté, il enfermait le joueur au retour de l'île (2026-12-13) */
  C.seal2 = [[91, 21], [92, 21], [93, 21]];   // le rideau d'orage, sur le pont du sud : le Badge Déclic l'écarte
  C.seal3 = [[91, 35], [92, 35], [93, 35]];   // le mur de brume, sur la Cascade des Nuages : il tombe quand Latias est libre
  const mkTree = (p, seed) => { const [c, x] = mk(34, 46); R(x, 15, 28, 4, 14, '#7a5236'); R(x, 15, 28, 1, 14, '#9a6c48'); R(x, 18, 28, 1, 14, '#5a3a26'); R(x, 13, 41, 8, 2, '#5a3a26');
    const blobs = [[17, 14, 11], [9, 19, 7], [25, 19, 7], [12, 9, 7], [22, 9, 7], [17, 22, 8]];
    for (const [bx, by, r] of blobs) disc(x, bx, by + 1, r, p[2]); for (const [bx, by, r] of blobs) disc(x, bx - 1, by - 1, r - 1, p[1]); for (const [bx, by, r] of blobs) disc(x, bx - 2, by - 3, Math.max(2, r - 4), p[0]);
    x.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 34; i++) { const px = 3 + ((hash(i, seed, 1) * 28) | 0), py = 2 + ((hash(i, seed, 2) * 26) | 0), li = hash(i, seed, 3) > 0.5; P(x, px, py, li ? p[3] : p[2]); P(x, px + 1, py, li ? p[3] : p[2]); } x.globalCompositeOperation = 'source-over';
    return outline(c); };
  const TREES = [['#ffd2e4', '#ff9cc4', '#d8689c', '#ffffff'], ['#e6fbff', '#aee4f6', '#6cb4d8', '#ffffff'], ['#b8f09c', '#6fd07c', '#3a9a62', '#e6ffc8'], ['#ff9a5c', '#e8582c', '#a8321c', '#ffc890'], ['#ffd66c', '#f2a028', '#b8701c', '#fff0b0'], ['#f07a5c', '#c83a30', '#86202a', '#ffb49c']].map((p, i) => mkTree(p, i + 1));
  const mkPine = snow => { const [c, x] = mk(34, 46), A = snow ? ['#4c7c86', '#356068', '#244650'] : ['#5c8c5c', '#427048', '#2c5238']; R(x, 15, 36, 4, 6, '#6a4630'); R(x, 13, 41, 8, 2, '#5a3a26'); [[2, 15, 5], [10, 15, 8], [19, 17, 12]].forEach(([y0, h, w]) => { for (let j = 0; j < h; j++) { const q = Math.round(1 + w * j / h); R(x, 17 - q, y0 + j, q * 2, 1, A[1]); R(x, 17 - q, y0 + j, q, 1, A[0]); if (j > h - 3) R(x, 17 - q, y0 + j, q * 2, 1, A[2]); if (snow && j < h * 0.55) { R(x, 17 - q, y0 + j, q * 2, 1, '#ffffff'); R(x, 17 + (q >> 1), y0 + j, q - (q >> 1), 1, '#cfe0f2'); } } }); return outline(c); };
  CZ.arbres({ mk, R, P, ell, disc, hash, outline, mkTree });
  TREES.push(mkPine(false), mkPine(true)); C.arbreImg = TREES[3]; C.arbresImg = TREES;
  { const [c, x] = mk(34, 42); R(x, 15, 14, 4, 26, '#3a2c2a'); R(x, 15, 14, 1, 26, '#5c4844'); R(x, 13, 39, 8, 2, '#2c2020'); for (const [a, b, d, l] of [[16, 22, -1, 9], [17, 18, 1, 10], [16, 28, 1, 6], [16, 14, -1, 6]]) for (let k = 0; k < l; k++) { R(x, a + d * k, b - k, 2, 2, '#3a2c2a'); if (k === l - 1) { P(x, a + d * k, b - k - 1, '#ff8a2c'); P(x, a + d * k + d, b - k, '#ffd84a'); } } R(x, 16, 4, 2, 10, '#3a2c2a'); P(x, 16, 3, '#ff8a2c'); TREES.push(outline(c)); }   // l'arbre brûlé de l'Île-Marmite, des braises au bout des branches
  /* ---------- la Prairie des Alizés : la Halte (un Centre et une Boutique au croisement), ses panneaux et ses lampadaires ---------- */
  { const C2 = { x: 132, y: 28 }, M2 = { x: 143, y: 28 };
    objs.push({ img: mkCenter(), x: C2.x * 16 - 1, y: (C2.y + 1) * 16 - 117, by: (C2.y + 1) * 16 - 2 }); block(C2.x, C2.y - 4, 7, 5); shadow(C2.x * 16 + 56, (C2.y + 1) * 16, 58, 4);
    objs.push({ img: mkMart(), x: M2.x * 16 - 1, y: (M2.y + 1) * 16 - 97, by: (M2.y + 1) * 16 - 2 }); block(M2.x, M2.y - 3, 5, 4); shadow(M2.x * 16 + 40, (M2.y + 1) * 16, 42, 4);
    C.alt = [{ room: 0, door: [C2.x + 3, C2.y], out: [C2.x + 3, C2.y + 1] }, { room: 2, door: [M2.x + 2, M2.y], out: [M2.x + 2, M2.y + 1] }];   // d'autres portes vers la même salle : on ressort par où l'on est entré
    signAt(105, 43, ['Pont des Alizés', 'Vers l\'est : la Prairie des Alizés. Pokémon costauds : niveau 33 et plus. Panneau offert par l\'Amicale des Dresseurs Essoufflés.']);
    signAt(119, 43, ['Prairie des Alizés', 'Des hautes herbes à perte de vue. Si tu te perds, suis le vent. Si tu perds le vent, bon courage.']);
    signAt(142, 33, ['Halte des Alizés', 'Centre Pokémon au toit rouge, Boutique au toit bleu. Les Grands Prés à l\'ouest, les Champs Dorés au nord-est, l\'Étang au sud-est.']);
    signAt(139, 22, ['Belvédère du Grand Vent', 'SILENCE. Concours de sieste en cours. Le tenant du titre dort depuis mardi. On ne sait plus lequel.']);
    signAt(146, 33, ['Étang aux Reflets', 'Pêche interdite. Les Magicarpe se vexent. Et un Magicarpe vexé, ça ne fait rien du tout. Mais quand même.']);
    signAt(165, 29, () => C.flags && C.flags.e3 ? ['Vers le Bois Murmure', 'Pont terminé. Le nuage est sec. Il est même un peu croustillant.'] : ['Vers le Bois Murmure', 'Pont en construction. Le nuage n\'est pas encore sec. Il ne portera qu\'un vainqueur de Toji.']);
    for (const [x, y] of [[130, 29], [149, 29], [130, 32], [149, 32], [120, 46], [139, 43], [142, 21], [163, 32]]) lampAt(x, y); }
  /* ---------- le Bois Murmure et le Mont Kiaï : le Refuge, les trois arbres bavards, le cercle de lutte, le lac gelé et sa cloche, le Dojo des Cieux ---------- */
  { const C3 = { x: 196, y: 33 }, LAC = C.lac; objs.push({ img: mkCenter(), x: C3.x * 16 - 1, y: (C3.y + 1) * 16 - 117, by: (C3.y + 1) * 16 - 2 }); block(C3.x, C3.y - 4, 7, 5); shadow(C3.x * 16 + 56, (C3.y + 1) * 16, 58, 4); C.alt.push({ room: 0, door: [199, 33], out: [199, 34] });
    const face = (im, k) => { const [c, x] = mk(im.width, im.height); x.drawImage(im, 0, 0); R(x, 9, 18, 5, 5, K); R(x, 20, 18, 5, 5, K); R(x, 10, 19, 3, 3, '#fff6d0'); R(x, 21, 19, 3, 3, '#fff6d0'); R(x, 11, 20, 2, 2, K); R(x, 21 + (k === 1 ? 1 : 0), 20, 2, 2, K); if (k === 0) { R(x, 12, 26, 10, 2, K); R(x, 13, 28, 8, 2, K); R(x, 14, 28, 6, 1, '#e8584c'); } else if (k === 1) { R(x, 13, 27, 8, 2, K); P(x, 12, 26, K); P(x, 21, 26, K); } else { R(x, 14, 26, 6, 5, K); R(x, 15, 28, 4, 2, '#e8584c'); } return c; };
    C.arbres = [[192, 49], [195, 49], [198, 49]]; C.arbres.forEach(([x, y], i) => { set(x, y, GRASS); objs.push({ img: face(TREES[3 + i], i), x: x * 16 + 8 - 18, y: y * 16 + 14 - 44, by: y * 16 + 15 }); block(x, y); shadow(x * 16 + 8, y * 16 + 13, 10, 3); });
    const mkRoc = () => { const [c, x] = mk(16, 18); ell(x, 8, 11, 7, 6, '#6c7a9c'); ell(x, 7, 9, 6, 5, '#8c9ab8'); ell(x, 6, 7, 4, 3, '#b4c0d8'); ell(x, 7, 4, 4, 2, '#ffffff'); R(x, 4, 5, 6, 1, '#ffffff'); P(x, 11, 12, '#4c5878'); P(x, 9, 14, '#4c5878'); return outline(c); }, ROC = mkRoc();
    const roc = (x, y) => { objs.push({ img: ROC, x: x * 16 - 1, y: y * 16 - 3, by: y * 16 + 15 }); block(x, y); };
    LAC.g.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'o') roc(LAC.x + i, LAC.y + j); }); for (let y = 14; y <= 18; y++) for (let x = 224; x <= 226; x++) if (at(x, y) !== VOID) roc(x, y);
    const mkBell = () => { const [c, x] = mk(20, 30); R(x, 1, 3, 3, 26, '#c8382c'); R(x, 16, 3, 3, 26, '#c8382c'); R(x, 1, 3, 1, 26, '#f0705c'); R(x, 16, 3, 1, 26, '#f0705c'); R(x, 0, 1, 20, 3, '#8c2420'); R(x, 0, 1, 20, 1, '#f0705c'); R(x, 9, 4, 2, 3, K); [[8, 4], [7, 6], [6, 8], [6, 8], [5, 10], [5, 10], [5, 10], [4, 12], [4, 12]].forEach(([a, w], j) => { R(x, a, 7 + j, w, 1, '#f2b838'); R(x, a, 7 + j, 2, 1, '#fff0a8'); R(x, a + w - 2, 7 + j, 2, 1, '#b8801c'); }); R(x, 4, 16, 12, 2, '#b8801c'); R(x, 9, 18, 2, 3, K); return outline(c); };
    objs.push({ img: mkBell(), x: LAC.bell[0] * 16 - 3, y: LAC.bell[1] * 16 + 15 - 31, by: LAC.bell[1] * 16 + 15, glow: [LAC.bell[0] * 16 + 8, LAC.bell[1] * 16 - 4] }); block(...LAC.bell);
    // le portique rouge, au pied du Dojo, et des lanternes de pierre
    const mkTorii = () => { const [c, x] = mk(72, 54); for (const px of [10, 56]) { R(x, px, 10, 6, 43, '#d8402c'); R(x, px, 10, 2, 43, '#f87c5c'); R(x, px + 4, 10, 2, 43, '#a02820'); R(x, px - 1, 49, 8, 4, K); } R(x, 4, 18, 64, 4, '#d8402c'); R(x, 4, 18, 64, 1, '#f87c5c'); R(x, 0, 4, 72, 3, '#33303c'); R(x, 1, 7, 70, 5, '#d8402c'); R(x, 1, 11, 70, 1, '#a02820'); R(x, 0, 2, 5, 3, '#33303c'); R(x, 67, 2, 5, 3, '#33303c'); R(x, 4, 3, 64, 1, '#6c6878'); R(x, 31, 10, 10, 12, '#f2b838'); R(x, 32, 11, 8, 10, '#fff6d8'); R(x, 34, 13, 4, 1, K); R(x, 35, 12, 2, 8, K); R(x, 33, 16, 6, 1, K); return outline(c); };
    objs.push({ img: mkTorii(), x: 207 * 16 - 5, y: 36 * 16 - 55 - 48, by: 32 * 16 + 14 }); block(207, 32); block(210, 32);
    const mkTsuki = () => { const [c, x] = mk(16, 26); R(x, 2, 22, 12, 3, '#8a8ea4'); R(x, 2, 22, 12, 1, '#c4c8dc'); R(x, 6, 14, 4, 8, '#a4a8be'); R(x, 3, 12, 10, 2, '#8a8ea4'); R(x, 4, 7, 8, 5, '#a4a8be'); R(x, 5, 8, 6, 3, '#ffe07a'); R(x, 7, 8, 2, 3, '#fffbe0'); R(x, 1, 4, 14, 3, '#8a8ea4'); R(x, 3, 2, 10, 2, '#a4a8be'); R(x, 2, 3, 12, 1, '#ffffff'); R(x, 6, 0, 4, 2, '#ffffff'); return outline(c); }, TSU = mkTsuki();
    for (const [x, y] of [[204, 10], [213, 10], [194, 37], [205, 37], [214, 21], [224, 21], [206, 28], [211, 28]]) if (at(x, y) !== VOID && !solid[I(x, y)] && at(x, y) !== CLIFF) { if (at(x, y) === TALL || at(x, y) === FLOWER) set(x, y, GRASS); objs.push({ img: TSU, x: x * 16 - 1, y: y * 16 + 15 - 27, by: y * 16 + 15, glow: [x * 16 + 8, y * 16 - 2] }); block(x, y); }
    // le Dojo des Cieux : grand toit sombre, murs de papier, rideau rouge, un poing doré au pignon
    const GYM4 = C.gym4 = { x: 205, y: 9, door: [208, 9], door2: 209, out: [208, 10] };   // sa porte est en face des deux marches : 208 et 209
    const mkGym4 = () => mkBuild({ w: 112, h: 116, wall: 40, rise: 28, depth: 36, roof: ['#4c4a68', '#2c2a44', '#7c7aa0'], walls: ['#fbf4e4', '#e0d4bc', '#ece0c8'], base: '#7c5a48', trim: '#e8483c', post: '#8c3424',
      front(x, G) { band(x, G, G.ey + 3, 4, '#c8382c'); for (const wx of [12, 80]) { R(x, wx - 1, G.ey + 11, 21, 19, '#6a3420'); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { R(x, wx + i * 7, G.ey + 12 + j * 9, 5, 8, '#fffbe8'); R(x, wx + i * 7, G.ey + 12 + j * 9, 5, 2, '#ffe8a8'); } }
        R(x, 39, G.bot - 33, 34, 28, '#6a3420'); R(x, 42, G.bot - 30, 28, 25, '#2c1c24'); R(x, 44, G.bot - 12, 24, 7, '#e8c888'); for (let i = 0; i < 4; i++) { R(x, 42 + i * 7, G.bot - 30, 6, 12, '#d8382c'); R(x, 42 + i * 7, G.bot - 30, 1, 12, '#f87c5c'); } R(x, 52, G.bot - 27, 8, 5, '#fff6d8'); R(x, 55, G.bot - 29, 2, 9, '#fff6d8');
        for (const px of [33, 75]) { R(x, px + 1, G.bot - 34, 3, 3, K); R(x, px - 1, G.bot - 31, 7, 10, '#e8483c'); R(x, px, G.bot - 32, 5, 12, '#e8483c'); R(x, px + 1, G.bot - 30, 2, 8, '#ffb45c'); R(x, px - 1, G.bot - 26, 7, 1, '#a02820'); R(x, px + 1, G.bot - 20, 3, 2, '#f2d368'); }
        const ex = G.cx - 13, ty = G.ay + 9; R(x, ex - 1, ty - 1, 28, 20, K); R(x, ex, ty, 26, 18, '#c8382c'); R(x, ex, ty, 26, 2, '#f87c5c'); R(x, ex, ty + 16, 26, 2, '#8c2420'); R(x, ex + 7, ty + 4, 12, 7, '#ffd84a'); for (let i = 0; i < 4; i++) { R(x, ex + 7 + i * 3, ty + 4, 2, 4, '#fff0a8'); R(x, ex + 9 + i * 3, ty + 4, 1, 4, '#b8801c'); } R(x, ex + 5, ty + 8, 4, 3, '#ffd84a'); R(x, ex + 9, ty + 11, 8, 3, '#f2b838'); R(x, ex + 8, ty + 13, 10, 1, '#fff6d8'); } });
    objs.push({ img: mkGym4(), x: GYM4.x * 16 + 7, y: (GYM4.y + 1) * 16 - 117, by: (GYM4.y + 1) * 16 - 2 }); block(GYM4.x, GYM4.y - 4, 8, 5); shadow(GYM4.x * 16 + 64, (GYM4.y + 1) * 16, 58, 4);
    // la cantine du Refuge : une roulotte à nouilles
    const mkRamen = () => { const [c, x] = mk(46, 42); R(x, 3, 16, 3, 22, '#7a4a30'); R(x, 40, 16, 3, 22, '#7a4a30'); R(x, 4, 24, 38, 13, '#b87444'); R(x, 4, 24, 38, 2, '#e0a06c'); for (let i = 8; i < 42; i += 7) R(x, i, 26, 1, 11, '#8c5430'); R(x, 10, 19, 8, 5, '#ffffff'); R(x, 11, 18, 6, 1, '#ffd84a'); R(x, 22, 19, 8, 5, '#e8483c'); R(x, 23, 18, 6, 1, '#ffe9a0'); for (let i = 0; i < 46; i += 1) { const st = ((i / 6) | 0) & 1; R(x, i, 4, 1, 10 + (i % 6 === 0 || i % 6 === 5 ? -1 : 0), st ? '#fff6e0' : '#d8382c'); } R(x, 0, 3, 46, 2, '#8c2420'); R(x, 12, 0, 22, 4, '#ffd84a'); disc(x, 8, 38, 3, '#4a4658'); disc(x, 38, 38, 3, '#4a4658'); P(x, 8, 38, '#ffffff'); P(x, 38, 38, '#ffffff'); return outline(c); };
    objs.push({ img: mkRamen(), x: 203 * 16, y: 38 * 16 + 15 - 43, by: 38 * 16 + 14, mist: [203 * 16 + 14, 37 * 16 + 4] }); for (let x = 203; x <= 205; x++) { set(x, 38, GRASS); block(x, 38); }
    signAt(183, 42, ['Bois Murmure', 'Ici, les arbres parlent. Ne leur confie aucun secret : ils répètent tout. Surtout le gros du milieu.']);
    signAt(198, 39, ['Refuge du Bois', 'Centre Pokémon au toit rouge. Nouilles chaudes à droite. Mont Kiaï au nord-est. Arbres bavards au sud.']);
    signAt(203, 47, ['La Clairière des Commères est en bas, la grande clairière est à l\'est.', 'Attention aux arbres qui éternuent : ce ne sont peut-être pas des arbres.']);
    signAt(207, 34, ['Mont Kiaï', 'UN sceau ouvre le Dojo. Le plus simple : le Calme, au bois, chez les trois arbres bavards.', 'Le Maître Kinku n\'ouvre à personne d\'autre. Même pas au facteur.']);
    signAt(216, 25, ['Cercle de lutte', 'Ici, on pousse. Celui qui sort du cercle a perdu. Celui qui tombe de l\'île aussi.']);
    signAt(209, 18, ['Lac du Souffle', 'Sur la glace, on glisse tout droit jusqu\'au prochain rocher. Fais sonner la cloche, tout au bout.', 'Coincé ? Ressors par la gauche et recommence. Le Maître dit que c\'est ça, la vie.']);
    signAt(202, 10, ['Dojo des Cieux. Champion : Kinku.', 'Sa devise : « Seule compte la vérité du combat. » Et en dessous : « Essuie tes pieds. »']);
    for (const [x, y] of [[183, 39], [190, 39], [200, 45], [216, 45], [207, 37], [195, 22]]) lampAt(x, y); }
  /* ---------- l'Île-Marmite : le volcan Grand-Faitout, le village de Marmiton, la Grande Marmite, le restaurant-arène ; puis les Cimes de Givre et le Palais ---------- */
  { const VX = 4208, VB = 33 * 16, VW = 460, VH = 452, VC = VW >> 1, VT = 24, VL = VH - VT - 2, vFlou = (x, y, q) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, f = k => k * k * (3 - 2 * k), m = (p, r, k) => p + (r - p) * k; return m(m(hash(a, b, q), hash(a + 1, b, q), f(u)), m(hash(a, b + 1, q), hash(a + 1, b + 1, q), f(u)), f(v)); };
    // la pente est creusée : raide en haut, large en bas ; le pied s'arrondit vers les bords
    const wAt = j => { const u = j / VL; return 40 + 172 * (0.44 * u + 0.56 * Math.pow(u, 2.2)); }, bord = (j, sd) => wAt(j) + 3 * Math.sin(j * 0.13 + sd * 2) + 2 * Math.sin(j * 0.37 + sd) + 4 * (vFlou(j / 6, sd * 9, 905) - 0.5), pied = a => VL - 24 * a * a;
    const COUL = [[-0.5, -0.66, 0, 0.6, 5, 4, 0.06, 1], [-0.16, -0.3, 0, 0.36, 6, 3, 0.05, 4], [0.1, 0.16, 0, 0.5, 5, 3, 0.05, 2], [0.42, 0.68, 0, 0.985, 6, 26, 0.035, 0], [0.5, 0.34, 0.3, 0.72, 4, 3, 0.04, 5]], flux = [];
    const mkVolcan = () => { const [c, x] = mk(VW, VH), im = x.createImageData(VW, VH), hx = q => [parseInt(q.slice(1, 3), 16), parseInt(q.slice(3, 5), 16), parseInt(q.slice(5, 7), 16)];
      const ROC = ['#21161c', '#34232a', '#4a3336', '#624642', '#7c5c52', '#987566', '#b89480'].map(hx), FEU = ['#250e14', '#45161a', '#6c2620', '#94402a', '#bc6036', '#de8a4c', '#f6bc74'].map(hx), BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
      for (let j = 0; j < VL; j++) { const L = -bord(j, 1), RR = bord(j, 2), u = j / VL; for (let i = Math.ceil(L); i <= RR; i++) { const a = i / wAt(j); if (j > pied(a)) continue;
          // les crêtes descendent du sommet en s'écartant ; chacune a son flanc clair (à gauche) et son flanc sombre
          const w1 = a * 8.5 + 1.1 * Math.sin(j * 0.014 + a * 2) + 2.2 * (vFlou(a * 4 + 9, j / 60, 906) - 0.5), w2 = a * 21 + 1.6 * Math.sin(j * 0.03 + a * 5) + 3 * (vFlou(a * 9 + 20, j / 26, 907) - 0.5);
          let l = 0.5 - a * 0.34 - 0.2 * Math.cos(w1) * (0.6 + u) - 0.11 * Math.cos(w2) + 0.34 * (vFlou(i / 5 + 60, j / 4, 908) - 0.5) + 0.12 * (vFlou(i / 22 + 80, j / 18, 909) - 0.5);
          const mar = (j + 7 * Math.sin(a * 7) + 10 * vFlou(a * 5 + 40, 3, 910)) % 58; if (u > 0.2 && vFlou(a * 7 + 7, Math.floor(j / 58), 911) > 0.42) { if (mar < 2) l += 0.2; else if (mar < 7) l -= 0.24; }   // les marches de roche
          if (i - L < 3) l += 0.2; if (RR - i < 4) l -= 0.18; if (pied(a) - j < 5) l -= 0.15;
          const q = Math.max(0, Math.min(6, Math.floor(l * 6.6 + (BAY[(j & 3) * 4 + (i & 3)] / 16 - 0.5) * 0.7))), chaud = u < 0.05 + 0.2 * vFlou(a * 6 + 30, j / 14, 912), col = (chaud ? FEU : ROC)[q], k = ((VT + j) * VW + VC + i) * 4; im.data[k] = col[0]; im.data[k + 1] = col[1]; im.data[k + 2] = col[2]; im.data[k + 3] = 255; } }
      x.putImageData(im, 0, 0);
      // les coulées suivent la pente ; la roche rougeoie autour, et la plus grosse devient la rivière
      const traits = COUL.map(([a0, a1, u0, u1, w0, w1, wi, ph]) => { const T = []; for (let j = Math.round(u0 * VL); j < u1 * VL; j++) { const k = (j / VL - u0) / (u1 - u0), a = a0 + (a1 - a0) * Math.pow(k, 0.8) + wi * Math.sin(j * 0.045 + ph) * (1 - k * 0.6) + wi * 0.4 * Math.sin(j * 0.13 + ph * 2); if (j > pied(a)) break; T.push([VC + a * wAt(j), VT + j, w0 + (w1 - w0) * k * k]); } return T; });
      for (const [e, col] of [[5, '#4a1c1e'], [3, '#7c2a1c'], [1, '#c23c18']]) for (const T of traits) for (const [X, Y, w] of T) R(x, X - w / 2 - e + (hash(Y, e, 913) * 2 - 1), Y, w + e * 2, 1, col);
      for (const T of traits) { for (const [X, Y, w] of T) { R(x, X - w / 2, Y, w, 1, '#ff7a1c'); R(x, X - w / 4, Y, Math.max(1, w / 2), 1, hash(Y >> 1, 4, 914) > 0.4 ? '#ffa83a' : '#ff8e28'); } const [X, Y, w] = T[T.length - 1]; if (w < 10) { ell(x, X, Y, w / 2 + 3, 3, '#c23c18'); ell(x, X, Y - 1, w / 2 + 1, 2, '#ff8e28'); } flux.push(T.filter((p, i) => i % 2 === 0)); }
      // le cratère : la paroi du fond, déchiquetée, puis le lac de lave
      for (let i = -42; i <= 42; i++) { const h = Math.round(7 * Math.sqrt(Math.max(0, 1 - (i / 43) ** 2)) + 5 * vFlou(i / 5 + 50, 2, 915) + (Math.abs(i) > 30 ? 3 : 0)); R(x, VC + i, VT + 1 - h, 1, h + 3, i < -8 ? '#4a1c1e' : i < 18 ? '#6c2620' : '#94402a'); P(x, VC + i, VT + 1 - h, i < 10 ? '#de8a4c' : '#94402a'); }
      ell(x, VC, VT + 3, 40, 8, '#250e14'); ell(x, VC, VT + 4, 37, 7, '#a8321c'); ell(x, VC, VT + 4, 34, 5, '#ff7a1c'); ell(x, VC - 3, VT + 4, 25, 3, '#ffb03a'); ell(x, VC - 6, VT + 4, 13, 1, '#fff0a0');
      // un petit cône, né sur le flanc gauche
      { const px = VC - 132, py = VT + Math.round(VL * 0.86); for (let j = 0; j < 40; j++) { const w = 8 + j * 0.62 + Math.sin(j * 0.5); for (let i = -Math.round(w); i <= w; i++) { const l = 0.62 - (i / w) * 0.5 - 0.2 * Math.cos(i * 0.6 + j * 0.06) + 0.2 * (hash(i, j, 916) - 0.5); P(x, px + i, py - 34 + j, ['#34232a', '#4a3336', '#624642', '#7c5c52', '#987566', '#b89480'][Math.max(0, Math.min(5, (l * 6) | 0))]); } } ell(x, px, py - 34, 8, 3, '#250e14'); ell(x, px, py - 33, 6, 2, '#ff7a1c'); ell(x, px, py - 33, 3, 1, '#ffd84a'); for (let j = 0; j < 22; j++) { const X = px + 3 + Math.sin(j * 0.4) * 1.5 + j * 0.2; R(x, X - 1, py - 31 + j, 4, 1, '#a8321c'); R(x, X, py - 31 + j, 2, 1, '#ff8e28'); } }
      // l'entrée du repaire : une grande arche de pierres taillées, des braseros, des marches et un fanion très discret
      const mx = 4200 - (VX - VC), by = VH - 2; R(x, mx - 26, by - 34, 52, 34, '#21161c'); disc(x, mx, by - 34, 26, '#21161c');
      for (let k = 0; k <= 12; k++) { const an = Math.PI * (1 + k / 12), X = mx + Math.cos(an) * 21, Y = by - 34 + Math.sin(an) * 21; R(x, X - 4, Y - 4, 8, 8, '#21161c'); R(x, X - 3, Y - 3, 6, 6, k < 6 ? '#b89480' : k === 6 ? '#d8b49c' : '#7c5c52'); R(x, X - 3, Y + 2, 6, 1, '#4a3336'); }
      for (let k = 0; k < 4; k++) for (const [X, col] of [[mx - 25, '#987566'], [mx + 16, '#624642']]) { R(x, X, by - 34 + k * 8, 9, 7, col); R(x, X, by - 34 + k * 8, 9, 1, '#b89480'); R(x, X, by - 28 + k * 8, 9, 1, '#34232a'); }
      R(x, mx - 15, by - 34, 30, 34, '#0e0812'); disc(x, mx, by - 34, 15, '#0e0812'); for (let k = 0; k < 8; k++) R(x, mx - 15 + k, by - 10 + k, 30 - k * 2, 1, k & 1 ? '#3a1418' : '#250e14'); for (const [a, h] of [[-12, 6], [-5, 9], [3, 7], [10, 5]]) for (let j = 0; j < h; j++) R(x, mx + a - (h - j) / 4, by - 48 + Math.abs(a) / 3 + j, Math.max(1, (h - j) / 2), 1, '#4a3336');
      for (let k = 0; k < 3; k++) { R(x, mx - 13 - k * 2, by - 6 + k * 2, 26 + k * 4, 2, '#987566'); R(x, mx - 13 - k * 2, by - 5 + k * 2, 26 + k * 4, 1, '#4a3336'); }
      for (const X of [mx - 37, mx + 33]) { R(x, X - 1, by - 15, 6, 15, '#21161c'); R(x, X, by - 14, 4, 14, '#7c5c52'); R(x, X - 4, by - 20, 12, 6, '#21161c'); R(x, X - 3, by - 19, 10, 4, '#4a4858'); R(x, X - 2, by - 24, 8, 5, '#ff7a1c'); R(x, X, by - 27, 4, 6, '#ffb03a'); R(x, X + 1, by - 24, 2, 4, '#fff0a0'); }
      R(x, mx - 48, by - 66, 2, 58, '#2c2030'); R(x, mx - 46, by - 66, 14, 26, '#7a3a9c'); R(x, mx - 46, by - 66, 14, 2, '#b070d8'); R(x, mx - 46, by - 42, 14, 2, '#4c2266'); R(x, mx - 42, by - 60, 2, 14, '#ffffff'); R(x, mx - 40, by - 60, 4, 2, '#ffffff'); R(x, mx - 37, by - 58, 2, 4, '#ffffff'); R(x, mx - 40, by - 54, 4, 2, '#ffffff');
      return outline(c, '#21141a'); };
    const vImg = mkVolcan(), vx0 = VX - VC - 1, vy0 = VB - VH + 1;
    C.volcan = { x: VX, haut: vy0 + VT };
    objs.push({ img: vImg, x: vx0, y: vy0, by: VB - 2, volc: { x: VX, y: vy0 + 1 + VT + 4, flux: flux.map(T => T.map(([X, Y, w]) => [Math.round(X + vx0 + 1), Y + vy0 + 1, Math.round(w)])), feux: [[4200 - 35, VB - 22], [4200 + 35, VB - 22]], petit: [VX - 132, vy0 + VT + Math.round(VL * 0.86) - 34] } });
    for (let r = 4; r <= 32; r++) for (let x = 246; x <= 280; x++) { const px = x * 16 + 8 - VX, j = r * 16 + 8 - vy0 - VT; if (j > 0 && Math.abs(px) < wAt(Math.min(j, VL)) + 2 && j < pied(px / wAt(Math.min(j, VL))) + 4 && inb(x, r)) { if (at(x, r) === TALL || at(x, r) === FLOWER) set(x, r, GRASS); solid[I(x, r)] = 1; } }
    C.repDoor = { door: [262, 32], out: [262, 33] };
    const C5 = { x: 246, y: 37 }, M5 = { x: 254, y: 37 }, C6 = { x: 288, y: 19 };
    for (const c of [C5, C6]) { objs.push({ img: mkCenter(), x: c.x * 16 - 1, y: (c.y + 1) * 16 - 117, by: (c.y + 1) * 16 - 2 }); block(c.x, c.y - 4, 7, 5); shadow(c.x * 16 + 56, (c.y + 1) * 16, 58, 4); C.alt.push({ room: 0, door: [c.x + 3, c.y], out: [c.x + 3, c.y + 1] }); }
    objs.push({ img: mkMart(), x: M5.x * 16 - 1, y: (M5.y + 1) * 16 - 97, by: (M5.y + 1) * 16 - 2 }); block(M5.x, M5.y - 3, 5, 4); shadow(M5.x * 16 + 40, (M5.y + 1) * 16, 42, 4); C.alt.push({ room: 2, door: [M5.x + 2, M5.y], out: [M5.x + 2, M5.y + 1] });
    // la Grande Marmite, au milieu de la place : on y cuisine le cassoulet
    const mkMarmite = () => { const [c, x] = mk(40, 36); for (let k = 0; k < 5; k++) { R(x, 6 + k * 6, 30 - (k % 2) * 2, 4, 5, k & 1 ? '#ff8a2c' : '#ffd84a'); R(x, 7 + k * 6, 33, 2, 2, '#e8483c'); } R(x, 3, 32, 34, 3, '#5a3a26'); ell(x, 20, 20, 17, 11, '#2c2a36'); ell(x, 19, 19, 15, 9, '#4a4858'); R(x, 2, 9, 36, 5, '#2c2a36'); R(x, 2, 9, 36, 1, '#7c7a90'); ell(x, 20, 10, 15, 3, '#c8742c'); ell(x, 20, 10, 11, 2, '#e8a04c'); P(x, 14, 10, '#fff0c0'); P(x, 24, 9, '#fff0c0'); R(x, 0, 13, 3, 5, '#2c2a36'); R(x, 37, 13, 3, 5, '#2c2a36'); R(x, 8, 16, 2, 7, '#7c7a90'); return outline(c); };
    C.marmite = [[251, 42], [252, 42]]; objs.push({ img: mkMarmite(), x: 251 * 16 - 5, y: 42 * 16 + 15 - 37, by: 42 * 16 + 15, mist: [251 * 16 + 16, 41 * 16 + 2] }); C.marmite.forEach(p => block(...p));
    // le restaurant-arène de Merguez : toit de tuiles, store rayé, une flamme au pignon
    const G5 = C.gym5 = { x: 264, y: 49, door: [267, 49], out: [267, 50] };
    const mkGym5 = () => mkBuild({ w: 112, h: 116, wall: 40, rise: 28, depth: 36, roof: ['#e8642c', '#a83c1c', '#ffa060'], walls: ['#fff4dc', '#e8d4b0', '#f0e0c0'], base: '#8c5a48', trim: '#f2b838', post: '#8c3424',
      front(x, G) { for (let i = G.wl; i < G.wr; i += 8) { R(x, i, G.ey + 3, 4, 7, '#d8382c'); R(x, i + 4, G.ey + 3, 4, 7, '#fff6e0'); } R(x, G.wl, G.ey + 10, G.wr - G.wl, 1, '#8c2420');
        for (const wx of [12, 80]) { R(x, wx - 1, G.ey + 13, 21, 17, '#6a3420'); R(x, wx, G.ey + 14, 19, 15, '#ffe9a0'); R(x, wx, G.ey + 14, 19, 3, '#fff8d8'); R(x, wx + 9, G.ey + 14, 1, 15, '#6a3420'); R(x, wx - 2, G.ey + 30, 23, 3, '#c8382c'); }
        R(x, 39, G.bot - 33, 34, 28, '#6a3420'); R(x, 42, G.bot - 30, 28, 25, '#2c1c24'); R(x, 44, G.bot - 12, 24, 7, '#e8c888'); R(x, 55, G.bot - 30, 2, 18, '#6a3420'); P(x, 52, G.bot - 20, '#f2d368'); P(x, 59, G.bot - 20, '#f2d368');
        const ex = G.cx - 13, ty = G.ay + 9; R(x, ex - 1, ty - 1, 28, 20, K); R(x, ex, ty, 26, 18, '#fff6e0'); R(x, ex, ty, 26, 2, '#ffffff'); R(x, ex, ty + 16, 26, 2, '#d8c8a0'); [[12, 2], [11, 4], [10, 6], [9, 8], [8, 10], [8, 10], [9, 8], [10, 6]].forEach(([a, w], j) => { R(x, ex + a, ty + 4 + j, w, 1, '#e8483c'); R(x, ex + a + 2, ty + 4 + j, Math.max(1, w - 4), 1, j > 2 ? '#ffb040' : '#e8483c'); }); R(x, ex + 12, ty + 9, 2, 3, '#ffe98a'); } });
    objs.push({ img: mkGym5(), x: G5.x * 16 - 1, y: (G5.y + 1) * 16 - 117, by: (G5.y + 1) * 16 - 2 }); block(G5.x, G5.y - 4, 7, 5); shadow(G5.x * 16 + 56, (G5.y + 1) * 16, 58, 4);
    // des fumerolles, des haricots, et l'habit de l'épouvantail
    const mkFum = () => { const [c, x] = mk(16, 12); ell(x, 8, 8, 7, 3, '#4a3a38'); ell(x, 8, 7, 5, 2, '#2c2020'); ell(x, 8, 7, 3, 1, '#ff8a2c'); R(x, 2, 5, 3, 2, '#8a7870'); R(x, 11, 4, 3, 2, '#8a7870'); return outline(c); }, FUM = mkFum();
    for (const [x, y] of [[268, 38], [276, 38], [250, 31], [248, 47], [281, 33], [260, 47]]) if (at(x, y) === GRASS && !solid[I(x, y)]) { objs.push({ img: FUM, x: x * 16 - 1, y: y * 16 + 2, by: y * 16 + 15, mist: [x * 16 + 8, y * 16 - 6] }); block(x, y); }
    const mkBean = () => { const [c, x] = mk(16, 20); R(x, 7, 2, 1, 17, '#a8864c'); for (const [a, b, d] of [[3, 14, 1], [9, 11, -1], [3, 8, 1], [9, 5, -1]]) { R(x, a, b, 4, 2, '#4ca85c'); R(x, a + (d > 0 ? 0 : 1), b - 1, 3, 1, '#8ce090'); P(x, a + 2, b + 2, '#f4eccc'); } return outline(c); }, BEAN = mkBean();
    C.haricots = [[275, 43], [276, 43], [277, 43], [275, 45], [277, 45]]; for (const [x, y] of C.haricots) if (at(x, y) !== VOID) { set(x, y, GRASS); objs.push({ img: BEAN, x: x * 16 - 1, y: y * 16 + 15 - 21, by: y * 16 + 15 }); block(x, y); }
    { const [c, x] = mk(34, 46); R(x, 16, 12, 2, 32, '#8c5a38'); R(x, 4, 18, 26, 2, '#8c5a38'); R(x, 9, 16, 16, 15, '#c8a04c'); R(x, 9, 16, 16, 2, '#e8c878'); for (let k = 0; k < 4; k++) { R(x, 4 + k * 2, 20, 1, 4 + (k & 1), '#e8c878'); R(x, 24 + k * 2, 20, 1, 4 + (k & 1), '#e8c878'); R(x, 10 + k * 4, 31, 2, 4, '#e8c878'); } disc(x, 17, 9, 6, '#e8d8a8'); R(x, 9, 3, 16, 2, '#7a4a30'); R(x, 12, 0, 10, 4, '#7a4a30'); R(x, 14, 8, 2, 2, K); R(x, 19, 8, 2, 2, K); R(x, 14, 12, 7, 1, K); R(x, 12, 22, 4, 4, '#d8382c'); C.epouvImg = outline(c); }
    signAt(243, 39, ['Île-Marmite, village de Marmiton', 'Ici, le sol est chaud, la soupe aussi, et le volcan ronfle. Ne réveillez aucun des trois.']);
    signAt(260, 34, ['Volcan Grand-Faitout', 'ENTRÉE INTERDITE. Il ne se passe rien de louche ici. Signé : des gens en violet tout à fait normaux.']);
    signAt(269, 51, ['Chez Merguez, restaurant-arène', 'Menu du jour : cassoulet. Menu de demain : cassoulet. Fermé tant que ça ne sent pas bon dans tout le village.']);
    signAt(274, 43, ['Champ de haricots', 'Défense de voler. L\'épouvantail vous regarde. Il vous regarde VRAIMENT.']);
    signAt(281, 38, () => C.flags && C.flags.e6 ? ['Vers les Cimes de Givre', 'Pont de glace. Ça glisse. Ça tient. C\'est le ciel qui a gelé, on n\'a pas tout compris.'] : ['Vers les Cimes de Givre', 'Pas de pont. Il faudrait geler le ciel. Bon courage.']);
    signAt(250, 46, ['RECETTE DU CASSOULET (à moitié brûlée)', 'D\'abord les h... Ensuite la c... Puis le c... Et à la fin, la s...', '(Le reste est parti en fumée. Merci, le volcan.)']);
    for (const [x, y] of [[245, 39], [259, 39], [245, 46], [259, 44], [264, 34], [270, 42], [278, 42]]) lampAt(x, y);
    // les Cimes de Givre : le Palais de Drake, tout en glace
    const G6 = C.gym6 = { x: 297, y: 10, door: [300, 10], out: [300, 11] };
    const mkGym6 = () => mkBuild({ w: 112, h: 116, wall: 40, rise: 28, depth: 36, roof: ['#7cc4f0', '#3c84c8', '#d0f0ff'], walls: ['#eaf6ff', '#c4dcf2', '#d4e8f8'], base: '#6c90c0', trim: '#9fe8ff', post: '#5c80b8',
      front(x, G) { band(x, G, G.ey + 3, 4, '#3c84c8'); for (const wx of [14, 82]) { for (let k = 0; k < 9; k++) { const w = k < 5 ? 2 + k * 2 : 18 - k * 2; R(x, wx + 8 - (w >> 1), G.ey + 11 + k * 2, w, 2, k < 5 ? '#bfeaff' : '#7cc4f0'); } R(x, wx + 7, G.ey + 13, 1, 12, '#ffffff'); }
        R(x, 39, G.bot - 33, 34, 28, '#3c84c8'); R(x, 42, G.bot - 30, 28, 25, '#1c2c54'); R(x, 44, G.bot - 12, 24, 7, '#bfeaff'); for (let k = 0; k < 4; k++) R(x, 43 + k * 7, G.bot - 30, 5, 3 + (k & 1) * 3, '#eaf6ff');
        const ex = G.cx - 13, ty = G.ay + 9; R(x, ex - 1, ty - 1, 28, 20, K); R(x, ex, ty, 26, 18, '#2c5aa8'); R(x, ex, ty, 26, 2, '#7cc4f0'); R(x, ex + 12, ty + 3, 2, 12, '#ffffff'); R(x, ex + 7, ty + 8, 12, 2, '#ffffff'); for (const [a, b] of [[9, 5], [15, 5], [9, 11], [15, 11]]) R(x, ex + a, ty + b, 2, 2, '#bfeaff'); } });
    objs.push({ img: mkGym6(), x: G6.x * 16 - 1, y: (G6.y + 1) * 16 - 117, by: (G6.y + 1) * 16 - 2 }); block(G6.x, G6.y - 4, 7, 5); shadow(G6.x * 16 + 56, (G6.y + 1) * 16, 58, 4);
    signAt(294, 24, ['Cimes de Givre', 'Ici, même le feu met une écharpe.']);
    signAt(302, 12, ['Palais de Givre. Champion : Drake.', 'Sa devise : « La neige et les Dragons ne pardonnent pas. » En dessous, au feutre : « large ».']);
    signAt(303, 21, ['Patinoire municipale', 'On glisse tout droit jusqu\'au bord. C\'est le règlement. Et la physique.']);
    for (const [x, y] of [[289, 21], [298, 24], [298, 13], [302, 14]]) lampAt(x, y); }
  { const K2 = '#1c2450', C7 = { x: 349, y: 44 };   // le Relais Céleste : un Centre Pokémon qui flotte
    objs.push({ img: mkCenter(), x: C7.x * 16 - 1, y: (C7.y + 1) * 16 - 117, by: (C7.y + 1) * 16 - 2 }); block(C7.x, C7.y - 4, 7, 5); shadow(C7.x * 16 + 56, (C7.y + 1) * 16, 58, 4); C.alt.push({ room: 0, door: [C7.x + 3, C7.y], out: [C7.x + 3, C7.y + 1] });
    // les trois Grands Moulins : la tour ; les ailes et la girouette sont dessinées à chaque image (jeu.js)
    const mkMoulin = () => { const [c, x] = mk(36, 62); for (let j = 0; j < 44; j++) { const w = 9 + j * 0.16; R(x, 18 - w, 18 + j, w * 2, 1, '#e8eefc'); R(x, 18 - w, 18 + j, 4, 1, '#ffffff'); R(x, 18 + w - 5, 18 + j, 5, 1, '#b4c0e0'); if (j % 9 === 8) R(x, 18 - w, 18 + j, w * 2, 1, '#c8d4ee'); } for (let j = 0; j < 14; j++) { const w = 2 + j * 0.75; R(x, 18 - w, 6 + j, w * 2, 1, '#3c7cd0'); R(x, 18 - w, 6 + j, 3, 1, '#7cb4f4'); R(x, 18 + w - 3, 6 + j, 3, 1, '#2858a0'); } R(x, 7, 19, 22, 2, '#f2c84a');
      R(x, 13, 46, 10, 16, '#27254a'); R(x, 14, 47, 8, 15, '#8c5a38'); P(x, 20, 55, '#f2d368'); R(x, 14, 34, 8, 7, '#27254a'); R(x, 15, 35, 6, 5, '#ffe9a0'); R(x, 4, 58, 28, 4, '#8c9cc8'); R(x, 4, 58, 28, 1, '#dce6f6'); return outline(c, K2); }, MOU = mkMoulin();
    C.moulins = [[354, 11], [328, 39], [342, 26]]; C.moulins.forEach(([x, y], i) => { objs.push({ img: MOU, x: x * 16 - 2, y: y * 16 + 16 - 64, by: y * 16 + 15, moulin: [x * 16 + 16, y * 16 - 22, i] }); block(x, y, 2, 1); shadow(x * 16 + 16, y * 16 + 15, 16, 4); });
    // le Temple Céleste : du marbre, des tuiles bleues, deux tours, un dôme et deux ailes de pierre
    const TX = 428 * 16 + 8, TB = 31 * 16, TW = 400, TH = 356, cx = TW >> 1, MB = ['#4c5c94', '#7c8cc0', '#a8b8dc', '#d0dcf2', '#f2f7ff', '#ffffff'];
    const mkTemple = () => { const [c, x] = mk(TW, TH), by = TH - 1;
      // les ailes de pierre, derrière : neuf plumes en éventail de chaque côté
      for (const d of [-1, 1]) for (let k = 8; k >= 0; k--) { const an = (-0.12 - k * 0.145) * 1, L = 158 - Math.abs(k - 4) * 9, bx = cx + d * 52, byy = 168 - k * 4; for (let q = 0; q <= L; q++) { const u = q / L, X = bx + d * Math.cos(an) * q, Y = byy + Math.sin(an) * q + 26 * u * u - 18 * Math.sin(u * 2.6), r = 9 * Math.pow(1 - u, 0.45) + 1.5; R(x, X, Y - r, 1, r * 2 + 1, MB[2]); R(x, X, Y - r, 1, 2, MB[5]); R(x, X, Y - r + 2, 1, r * 0.9, MB[4]); R(x, X, Y + r - 1, 1, 2, MB[1]); if (q % 13 === 5) R(x, X, Y - r * 0.4, 1, r * 0.9, MB[3]); } }
      const tuile = (x0, y0, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i += 1) { const v = (i + ((j >> 2) & 1) * 3) % 6; R(x, x0 + i, y0 + j, 1, 1, (j & 3) === 3 ? '#234e98' : v === 0 ? '#2c62b4' : j < 3 ? '#8cc4fa' : v < 3 ? '#4a90e0' : '#3c7cd0'); } };
      const col = (X, y0, y1, w) => { R(x, X, y0, w, y1 - y0, MB[3]); R(x, X, y0, Math.max(2, w >> 2), y1 - y0, MB[5]); R(x, X + w - Math.max(2, w >> 2), y0, Math.max(2, w >> 2), y1 - y0, MB[1]); for (let i = 3; i < w - 3; i += 3) R(x, X + i, y0 + 5, 1, y1 - y0 - 10, MB[2]); R(x, X - 2, y0, w + 4, 4, MB[4]); R(x, X - 2, y0 + 4, w + 4, 1, MB[1]); R(x, X - 2, y1 - 5, w + 4, 5, MB[4]); R(x, X - 2, y1 - 1, w + 4, 1, MB[1]); };
      // le dôme et sa lanterne
      for (let j = 0; j < 62; j++) { const w = Math.round(60 * Math.sqrt(1 - ((62 - j) / 64) ** 2)); for (let i = -w; i <= w; i++) { const a = i / (w + 0.01), rib = Math.abs((Math.asin(a) * 4.2) % 1) < 0.09; P(x, cx + i, 74 + j, rib ? '#f2c84a' : a < -0.55 ? '#8cc4fa' : a < 0.1 ? '#4a90e0' : a < 0.6 ? '#3c7cd0' : '#2858a0'); } } R(x, cx - 64, 134, 128, 5, '#f2c84a'); R(x, cx - 64, 134, 128, 1, '#fff0a8'); R(x, cx - 64, 138, 128, 1, '#a87c20');
      R(x, cx - 14, 52, 28, 24, MB[3]); for (const i of [-13, -5, 3, 11]) R(x, cx + i, 54, 3, 20, MB[5]); R(x, cx - 16, 50, 32, 4, '#f2c84a'); for (let j = 0; j < 12; j++) R(x, cx - 14 + j, 49 - j, 28 - j * 2, 1, '#3c7cd0');
      [1, 3, 5, 7, 9, 9, 9, 7, 7, 5, 5, 3, 3, 1].forEach((w, j) => { R(x, cx - (w >> 1), 22 + j, w, 1, j < 5 ? '#e8fdff' : '#8ce8ff'); R(x, cx + (w >> 1) - 1, 22 + j, 1, 1, '#3cb4e8'); });
      // les deux tours
      for (const d of [-1, 1]) { const X = cx + d * 112 - 17; R(x, X, 108, 34, by - 148, MB[3]); R(x, X, 108, 8, by - 148, MB[5]); R(x, X + 24, 108, 10, by - 148, MB[1]); for (let j = 108; j < by - 44; j += 12) R(x, X, j, 34, 1, MB[2]); R(x, X - 4, 104, 42, 6, '#f2c84a'); R(x, X - 4, 104, 42, 1, '#fff0a8'); for (let j = 0; j < 42; j++) { const w = j * 0.52; R(x, X + 17 - w, 62 + j, w * 2, 1, (j & 3) === 3 ? '#234e98' : '#3c7cd0'); R(x, X + 17 - w, 62 + j, w * 0.6, 1, '#7cb4f4'); } R(x, X + 16, 52, 2, 12, '#f2c84a'); disc(x, X + 17, 52, 3, '#ffe98a');
        for (const y of [124, 164, 204]) { R(x, X + 11, y, 12, 22, K2); disc(x, X + 17, y, 6, K2); R(x, X + 13, y + 1, 8, 20, '#3c6cd8'); disc(x, X + 17, y + 1, 4, '#3c6cd8'); R(x, X + 14, y, 2, 20, '#9fe8ff'); } }
      // les galeries à colonnes, de chaque côté
      for (const d of [-1, 1]) { const X0 = d < 0 ? 14 : cx + 100, X1 = X0 + 86; R(x, X0, 226, 86, by - 262, '#2c3c80'); for (let j = 0; j < 8; j++) R(x, X0, 226 + j, 86, 1, '#1c2860'); tuile(X0 - 6, 204, 98, 18); R(x, X0 - 6, 221, 98, 5, '#f2c84a'); R(x, X0 - 6, 221, 98, 1, '#fff0a8'); for (let i = 0; i < 5; i++) col(X0 + 2 + i * 18, 226, by - 36, 10); }
      // la nef : fronton, six grandes colonnes, porte dorée
      R(x, cx - 88, 176, 176, by - 212, '#24347c'); for (let j = 0; j < 12; j++) R(x, cx - 88, 176 + j, 176, 1, '#18245c'); for (let j = 0; j < 40; j++) { const w = 10 + j * 2.3; R(x, cx - w, 132 + j, w * 2, 1, MB[3]); R(x, cx - w, 132 + j, 5, 1, MB[5]); R(x, cx + w - 5, 132 + j, 5, 1, MB[1]); } for (let j = 0; j < 28; j++) { const w = j * 2.3; R(x, cx - w, 140 + j, w * 2, 1, '#3c6cc8'); } R(x, cx - 104, 172, 208, 6, '#f2c84a'); R(x, cx - 104, 172, 208, 1, '#fff0a8'); R(x, cx - 104, 177, 208, 1, '#a87c20');
      // l'emblème : une tête d'oiseau des tempêtes entre deux ailes
      for (const d of [-1, 1]) for (let k = 0; k < 5; k++) for (let q = 0; q < 34 - k * 5; q++) R(x, cx + d * (5 + q), 158 + k * 3 - q * q * 0.011 * (2 - k * 0.3), 1, 2, k & 1 ? MB[4] : '#ffffff'); disc(x, cx, 157, 5, '#ffffff'); R(x, cx - 2, 160, 4, 8, '#ffffff'); P(x, cx - 2, 156, '#24347c'); P(x, cx + 2, 156, '#24347c');
      for (const i of [-84, -56, -32, 20, 44, 72]) col(cx + i, 178, by - 36, 13);
      R(x, cx - 19, by - 102, 38, 66, '#f2c84a'); disc(x, cx, by - 102, 19, '#f2c84a'); R(x, cx - 19, by - 102, 2, 66, '#fff0a8'); R(x, cx - 15, by - 100, 30, 64, '#101838'); disc(x, cx, by - 101, 15, '#101838'); for (let j = 0; j < 40; j++) { x.globalAlpha = j / 90; R(x, cx - 15, by - 76 + j, 30, 1, '#6cc8ff'); } x.globalAlpha = 1;
      // le grand perron
      for (let j = 0; j < 36; j++) { const st = j >> 2, w = 152 + st * 5, v = j & 3; R(x, cx - Math.min(w, 198), by - 36 + j, Math.min(w, 198) * 2, 1, v === 0 ? MB[5] : v === 3 ? MB[1] : MB[3]); } for (let j = 0; j < 36; j++) R(x, cx - 22, by - 36 + j, 44, 1, (j & 3) === 0 ? '#8cc4fa' : (j & 3) === 3 ? '#234e98' : '#3c7cd0'); R(x, cx - 24, by - 36, 2, 36, '#f2c84a'); R(x, cx + 22, by - 36, 2, 36, '#f2c84a');
      for (const d of [-1, 1]) { const X = cx + d * 40; R(x, X - 8, by - 50, 16, 46, MB[2]); R(x, X - 8, by - 50, 4, 46, MB[5]); R(x, X - 10, by - 54, 20, 5, MB[4]); disc(x, X, by - 62, 7, MB[3]); disc(x, X - 1, by - 63, 5, '#ffffff'); for (let q = 0; q < 12; q++) R(x, X + d * (4 + q), by - 66 - q, 2, 5, MB[4]); }   // deux oiseaux de marbre
      return outline(c, K2); };
    const tx0 = TX - cx - 1, ty0 = TB - TH - 1; C.templeExt = { x: TX, haut: ty0, door: [428, 30], out: [428, 31] };
    objs.push({ img: mkTemple(), x: tx0, y: ty0, by: TB - 2, temple: [TX, ty0 + 30] }); for (let y = 18; y <= 30; y++) for (let x = 416; x <= 440; x++) if (Math.abs(x + 0.5 - 428.5) * 16 < (y > 22 ? 196 : y > 19 ? 130 : 90)) { if (at(x, y) === TALL || at(x, y) === FLOWER) set(x, y, GRASS); if (at(x, y) !== VOID) solid[I(x, y)] = 1; } shadow(TX, TB, 190, 6);
    // des statues, des vasques et des bannières sur l'allée
    const mkVas = () => { const [c, x] = mk(16, 22); R(x, 5, 10, 6, 10, MB[3]); R(x, 5, 10, 2, 10, MB[5]); R(x, 3, 19, 10, 3, MB[2]); R(x, 1, 5, 14, 5, MB[4]); R(x, 1, 9, 14, 1, MB[1]); ell(x, 8, 5, 6, 2, '#6cc8ff'); R(x, 6, 4, 4, 1, '#ffffff'); return outline(c, K2); }, VAS = mkVas();
    for (const [x, y] of [[425, 36], [431, 36], [425, 39], [431, 39], [422, 35], [434, 35]]) { objs.push({ img: VAS, x: x * 16 - 1, y: y * 16 + 16 - 24, by: y * 16 + 15, glow: [x * 16 + 8, y * 16 - 2] }); block(x, y); }
    for (const [x, y] of [[334, 16], [347, 47], [357, 47], [343, 31], [423, 42], [433, 42]]) lampAt(x, y);
    signAt(326, 14, ['Le Grand Ciel', 'Altitude : beaucoup. Garde tes lacets faits. Si tu tombes : ne tombe pas.']);
    signAt(357, 10, ['Moulin du Nord', 'S\'il dort, parle-lui : il se réveillera. Il y a 3 moulins à réveiller pour chasser l\'orage.']);
    signAt(325, 40, ['Moulin de l\'Ouest', 'S\'il dort, parle-lui : il se réveillera. Sois gentil. Le matin, il est grognon.']);
    signAt(340, 28, ['Moulin du Milieu', 'S\'il dort, parle-lui : il se réveillera. Ne crie pas. Il a le vertige.']);
    signAt(375, 10, ['Les Anneaux de Zéphyr', 'Traverse les 6 anneaux en volant, dans l\'ordre que tu veux. L\'orage s\'ouvrira.', '(Dessous, au crayon : « Rentre les coudes. »)']);
    signAt(399, 12, ['Le Couloir des Rafales', 'Le vent souffle, puis il respire. Passe quand il respire. Repose-toi entre deux colonnes.']);
    signAt(424, 35, ['Temple Céleste', 'Ici dort celui qui chantait pour le ciel. Essuie tes pieds. Coupe ton réacteur.']); }
  // les murs d'orage : 1 et 2 s'ouvrent quand l'énigme est résolue, 3 borde le couloir des rafales, 4 ferme la route de l'est
  const orage = C.orage = new Uint8Array(MW * MH), ORG = (x0, x1, y0, y1, g) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (at(x, y) === VOID) orage[I(x, y)] = g; };
  ORG(361, 362, 0, 57, 5); ORG(361, 362, 25, 34, 1); ORG(385, 386, 0, 57, 5); ORG(385, 386, 24, 33, 2); ORG(404, 411, 0, 25, 5); ORG(404, 411, 32, 57, 5); ORG(412, 420, 0, 12, 5); ORG(412, 418, 50, 57, 5); ORG(448, 449, 0, 57, 4);
  for (let y = 1; y < 12; y++) for (let x = 405; x < 411; x++) orage[I(x, y)] = 0; for (let y = 46; y < 57; y++) for (let x = 405; x < 411; x++) orage[I(x, y)] = 0;   // seul le bord des murs est dessiné
  for (let y = 0; y < 58; y++) for (const x of [404, 411]) if ((y < 26 || y > 31) && at(x, y) === VOID) orage[I(x, y)] = 5;
  C.rafales = [[404, 405], [407, 408], [410, 411]]; C.rafY = [26, 31]; C.anneaux = [[381, 10], [367, 18], [379, 20], [366, 39], [382, 41], [379, 52]];   // violet, bleu, vert, jaune, orange, rouge
  /* ---------- plus de boutiques (12/12/2026) : une vraie aux Cimes de Givre, et des étals aux endroits stratégiques ---------- */
  { const M8 = { x: 295, y: 20 }; objs.push({ img: mkMart(), x: M8.x * 16 - 1, y: (M8.y + 1) * 16 - 97, by: (M8.y + 1) * 16 - 2 }); block(M8.x, M8.y - 3, 5, 4); shadow(M8.x * 16 + 40, (M8.y + 1) * 16, 42, 4); C.alt.push({ room: 2, door: [M8.x + 2, M8.y], out: [M8.x + 2, M8.y + 1] });
    // l'étal : le fond et les poteaux derrière le marchand, l'auvent rayé et le comptoir devant lui. [x, y] : la case de gauche du comptoir (3 cases de large)
    const [fond, f] = mk(48, 48); R(f, 3, 12, 42, 30, '#5a3a24'); R(f, 4, 13, 40, 28, '#8a5c38'); for (let i = 4; i < 44; i += 8) R(f, i, 13, 1, 28, '#74492a'); R(f, 4, 22, 40, 1, '#b88450'); for (const [i, c1] of [[7, '#e8443c'], [13, '#3c7ce0'], [34, '#f2c230'], [40, '#a35cff']]) { R(f, i - 1, 17, 5, 5, '#27254a'); R(f, i, 17, 3, 2, c1); R(f, i, 20, 3, 1, '#ffffff'); }
    const [av, a] = mk(54, 52); for (const x of [3, 48]) { R(a, x, 14, 3, 35, '#4a3020'); R(a, x + 1, 14, 1, 35, '#a8743f'); } R(a, 1, 2, 52, 13, '#1f2f66'); for (let i = 0; i < 10; i++) { const w = i & 1, X = 2 + i * 5; R(a, X, 3, 5, 10, w ? '#f8fbff' : '#3f7fe0'); R(a, X, 3, 5, 2, w ? '#ffffff' : '#8fc0fb'); R(a, X, 11, 5, 2, w ? '#d4def0' : '#27509f'); R(a, X, 13, 5, 2, '#1f2f66'); R(a, X + 1, 13, 3, 1, w ? '#d4def0' : '#27509f'); }
    R(a, 1, 37, 52, 13, '#3a2416'); R(a, 2, 38, 50, 3, '#e0b070'); R(a, 2, 38, 50, 1, '#f8dca8'); R(a, 2, 41, 50, 8, '#a8703c'); for (let i = 2; i < 52; i += 10) R(a, i, 41, 1, 8, '#80502a'); R(a, 2, 48, 50, 1, '#80502a');
    { const X = 27, Y = 44; disc(a, X, Y, 4, '#27254a'); disc(a, X, Y, 3, '#ffffff'); R(a, X - 2, Y - 3, 5, 3, '#e8443c'); R(a, X - 3, Y - 1, 7, 1, '#e8443c'); R(a, X - 3, Y, 7, 1, '#27254a'); P(a, X, Y, '#ffffff'); }
    for (const [i, c1, c2] of [[6, '#8a5cf0', '#d8c4ff'], [11, '#3cb0e8', '#c8f0ff'], [41, '#f08c3c', '#ffe0b8']]) { R(a, i, 33, 4, 6, '#27254a'); R(a, i + 1, 34, 2, 4, c1); R(a, i + 1, 34, 1, 2, c2); R(a, i + 1, 31, 2, 2, '#e8ecf4'); } R(a, 45, 35, 5, 4, '#27254a'); R(a, 46, 36, 3, 1, '#e8443c'); R(a, 46, 37, 3, 1, '#ffffff');
    C.etalImg = [fond, av]; C.batiBase = { centre: mkCenter, boutique: mkMart };   /* repris par les Terres Oubliées */ C.etals = [[83, 14], [203, 32], [200, 15], [356, 45], [433, 38]];   /* toujours sur le côté : jamais devant un temple, une Arène ou un Centre */ for (const [x, y] of C.etals) { objs.push({ img: fond, x: x * 16, y: (y + 1) * 16 - 46, by: y * 16 + 4 }, { img: av, x: x * 16 - 3, y: (y + 1) * 16 - 49, by: (y + 1) * 16 + 1 }); block(x, y - 1, 3, 2); shadow(x * 16 + 24, (y + 1) * 16, 26, 3); } }
  C.refait = (x, y) => { const z = CZ.at(x, y); if (z) { const q = ZL.get(z); for (const a of q) a[1].save(); for (const a of q) { a[1].beginPath(); a[1].rect(x * 16, y * 16, 16, 16); a[1].clip(); } peindre(q[0][1], q[1][1], q[2][1], x, x + 1, y, y + 1); for (const a of q) a[1].restore(); } };
  C.deco5 = { ROC: CZ.roc(mk, outline, ell, P, hash) };
  CZ.objets({ mk, R, P, ell, disc, hash, outline, objs, block, shadow, set, at, T: { VOID, GRASS, PATH, PLAZA, TALL, WATER, ICE, FLOWER, CLOUD, BRIDGE }, SIGN, LAMP, C, refait: C.refait });
  // le Grand Ciel : chaque île a son style (decor-celeste.js) ; on ne pose rien sur les gens ni sur les objets cachés
  { const PRIS = [[376, 33], [375, 33], [374, 33], [373, 33], [356, 46], [334, 14], [426, 38], [372, 7], [370, 50], [397, 10], [400, 47], [355, 13], [441, 33], [346, 31], [135, 50], [148, 48], [40, 8], [114, 33], [118, 36], [123, 40], [31, 52], [139, 18], [146, 32]]; CZ.celeste({ mk, R, P, ell, disc, hash, outline, objs, block, shadow, set, at, T: { VOID, GRASS, FLOWER, PLAZA }, C, LAMP, TREES, solide: (x, y) => solid[I(x, y)], pris: (x, y) => kept(x, y) || PRIS.some(p => p[0] === x && p[1] === y) }); }
  const placed = [];
  for (let y = 2; y < MH - 2; y++) for (let x = 2; x < MW - 2; x++) {
    if (at(x, y) !== GRASS || hash(x, y, 21) < (bio(x, y) > 4 ? CZ.SEUIL[bio(x, y)] : bio(x, y) === 1 ? 0.6 : bio(x, y) === 4 ? 0.8 : bio(x, y) ? 0.72 : 0.83) || nearHouse(x, y) || kept(x, y, 1) || isl[I(x, y)] === 2 && hash(x, y, 22) < 0.5) continue;
    let ok = true; for (let j = -1; j <= 1 && ok; j++) for (let i = -1; i <= 1; i++) { const t = at(x + i, y + j); if (t === PATH || t === PLAZA || t === WATER || t === CLOUD || t === BRIDGE || t === STAIR || t === ICE) { ok = false; break; } }
    for (let j = -1; j <= 1 && ok; j++) for (let i = -1; i <= 1; i++) if (solid[I(x + i, y + j)]) { ok = false; break; }
    if (!ok || placed.some(([a, b]) => Math.abs(a - x) < 3 && Math.abs(b - y) < 2)) continue; placed.push([x, y]);
    const k = bio(x, y) === 4 ? 8 : bio(x, y) === 1 ? 3 + ((hash(x, y, 23) * 3) | 0) : bio(x, y) ? (bio(x, y) === 2 ? 6 : 7) : isl[I(x, y)] === 2 ? 2 : hash(x, y, 23) < 0.6 ? 0 : hash(x, y, 24) < 0.6 ? 1 : 2;
    objs.push({ img: bio(x, y) > 4 ? CZ.arbre(bio(x, y), hash(x, y, 24)) : TREES[k], x: x * 16 + 8 - 18, y: y * 16 + 14 - 44, by: y * 16 + 15 }); block(x, y); shadow(x * 16 + 8, y * 16 + 13, 10, 3);
  }
  /* ---------- le petit décor : rochers à facettes, obsidienne, mares de lave, cristaux, tas de feuilles ---------- */
  // un rocher : une silhouette bosselée, découpée en facettes qui prennent la lumière d'en haut à gauche
  const mkRoc = (w, h, pal, sd, neige) => { const [c, x] = mk(w, h), N = 5 + ((w * h) >> 6), F = []; for (let k = 0; k < N; k++) F.push([hash(k, sd, 871) * w, hash(k, sd, 872) * h, hash(k, sd, 873) * 0.7 - 0.35]);
    const top = i => { const u = (i + 0.5 - w / 2) / (w / 2); return h * (1 - Math.sqrt(Math.max(0, 1 - u * u)) * (0.86 + 0.14 * Math.sin(i * 0.7 + sd * 2.1))); };
    for (let i = 0; i < w; i++) { const t0 = Math.round(top(i)), b = h - Math.round(2.4 * Math.pow(Math.abs((i + 0.5 - w / 2) / (w / 2)), 3)); for (let j = Math.max(0, t0); j < b; j++) { let d = 1e9, f = 0; for (const q of F) { const e = (q[0] - i) ** 2 + ((q[1] - j) * 1.2) ** 2; if (e < d) { d = e; f = q[2]; } }
        const l = 0.95 - (i / w) * 0.62 - (j / h) * 0.5 + f; let col = pal[l > 0.72 ? 3 : l > 0.36 ? 2 : l > 0.02 ? 1 : 0]; if (neige && j < t0 + h * 0.3 + 2 * Math.sin(i * 1.3 + sd)) col = i > w * 0.62 ? '#c8dcf2' : '#ffffff'; P(x, i, j, col); } } return outline(c, '#241820'); };
  // une aiguille (cristal, obsidienne) : face claire à gauche, face sombre à droite
  const aig = (x, cx, by, w, h, lean, p) => { for (let j = 0; j < h; j++) { const k = j / h, q = Math.max(1, Math.round(w * (k < 0.28 ? k / 0.28 : 1))), X = Math.round(cx + lean * (1 - k) - q / 2), Y = by - h + j; R(x, X, Y, q, 1, p[1]); R(x, X, Y, Math.ceil(q * 0.42), 1, p[2]); if (q > 3) P(x, X + 1, Y, p[3]); if (q > 2) P(x, X + q - 1, Y, p[0]); } };
  const mkAig = (w, h, L, p, ol) => { const [c, x] = mk(w, h); for (const [cx, ww, hh, ln] of L) aig(x, cx, h, ww, hh, ln, p); return outline(c, ol); };
  const BRAISE = ['#3c1e22', '#6a3634', '#96564c', '#c48a74'], CENDRE = ['#2e2830', '#544a50', '#7c7072', '#a89c98'], GRIS = ['#4c5a78', '#7488a8', '#9cb0cc', '#c8d8ec'], MOUSSE = ['#4a3628', '#74583c', '#9c7c54', '#c8a878'], OBS = ['#12101c', '#2c2840', '#4c4870', '#b0b4e8'], GLA = ['#3c84c8', '#7cc4f0', '#bfeaff', '#ffffff'];
  const ROCS = { 4: [mkRoc(16, 14, BRAISE, 1), mkRoc(18, 18, CENDRE, 2), mkRoc(17, 15, BRAISE, 3)], 3: [mkRoc(16, 15, GRIS, 4, 1), mkRoc(18, 18, GRIS, 5, 1), mkRoc(17, 14, GRIS, 6, 1)], 2: [mkRoc(16, 14, MOUSSE, 7)], 1: [mkRoc(16, 14, MOUSSE, 8)] };
  const GROS = { 4: [mkRoc(34, 28, BRAISE, 11), mkRoc(32, 30, CENDRE, 12)], 3: [mkRoc(34, 28, GRIS, 13, 1), mkRoc(32, 30, GRIS, 14, 1)] };
  const PICS = { 4: [mkAig(18, 24, [[5, 6, 14, -2], [13, 6, 16, 2], [9, 7, 22, 0]], OBS, '#0c0a14'), mkAig(16, 18, [[5, 5, 11, -2], [10, 6, 17, 1]], OBS, '#0c0a14')], 3: [mkAig(20, 28, [[5, 6, 16, -3], [15, 6, 18, 3], [10, 8, 27, 0]], GLA, '#1c4c88'), mkAig(16, 18, [[5, 5, 12, -2], [10, 6, 17, 1]], GLA, '#1c4c88')] };
  const mkGrav = (p, sd) => { const [c, x] = mk(16, 9); for (let k = 0; k < 4; k++) { const X = 2 + k * 3 + ((hash(k, sd, 875) * 2) | 0), Y = 3 + ((hash(k, sd, 876) * 4) | 0); ell(x, X, Y, 2, 1, p[1]); P(x, X - 1, Y - 1, p[3]); P(x, X, Y - 1, p[2]); } return outline(c, p[0]); };
  const mkFeuil = sd => { const [c, x] = mk(20, 10), Q = ['#e8542c', '#f0a03c', '#c83a30', '#ffd066']; for (let k = 0; k < 46; k++) { const u = hash(k, sd, 877) * 2 - 1, px = 10 + u * 9, py = 9 - hash(k, sd, 878) * (1 - u * u) * 8; R(x, px | 0, py | 0, 2, 1, Q[(hash(k, sd, 879) * 4) | 0]); } return outline(c, '#7a2c1c'); };
  const mkChamp = () => { const [c, x] = mk(14, 13); for (const [a, b, r] of [[5, 5, 4], [11, 8, 2]]) { R(x, a - 1, b, 3, 12 - b, '#fff2dc'); ell(x, a, b - 1, r, r - 1, '#d8382c'); R(x, a - r, b, r * 2 + 1, 1, '#a82420'); P(x, a - 1, b - 2, '#ffffff'); P(x, a + 1, b - 1, '#ffffff'); } return outline(c); };
  const mkOs = () => { const [c, x] = mk(30, 13), O = '#f0e8d8', o = '#c4b8a4'; R(x, 8, 5, 20, 2, O); for (let k = 0; k < 4; k++) { R(x, 11 + k * 4, 1, 1, 10, O); R(x, 12 + k * 4, 0, 2, 1, O); R(x, 12 + k * 4, 11, 2, 1, o); } ell(x, 5, 6, 4, 4, O); P(x, 3, 5, K); P(x, 6, 5, K); R(x, 3, 9, 4, 1, o); return outline(c, '#5c5048'); };
  const mkMare = (w, h) => { const [c, x] = mk(w, h), cx = w / 2, cy = h / 2; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = Math.atan2(j - cy, i - cx), d = Math.hypot((i - cx) / cx, (j - cy) / cy) + 0.06 * Math.sin(a * 5) + 0.05 * Math.sin(a * 9 + 1); if (d > 0.97) continue; P(x, i, j, d > 0.86 ? '#2c1a1e' : d > 0.78 ? '#5a2c28' : d > 0.7 ? '#a8321c' : d > 0.6 ? '#e8541c' : hash(i >> 2, j, 881) > 0.8 ? '#ffd84a' : hash(i >> 1, j >> 1, 882) > 0.6 ? '#ff9a2c' : '#ff7a1c'); }
    for (const [a, b, r] of [[0.36, 0.42, 4], [0.64, 0.62, 3]]) { ell(x, w * a, h * b, r + 1, r - 1, '#a8321c'); ell(x, w * a, h * b - 1, r, r - 2, '#4a2c2c'); R(x, (w * a - r + 1) | 0, (h * b - r + 1) | 0, r, 1, '#7c5048'); } return c; };
  const mkBonh = () => { const [c, x] = mk(18, 26); disc(x, 9, 18, 7, '#d4e4f6'); disc(x, 8, 17, 6, '#ffffff'); disc(x, 9, 8, 5, '#d4e4f6'); disc(x, 8, 7, 4, '#ffffff'); P(x, 7, 7, K); P(x, 11, 7, K); R(x, 9, 9, 4, 1, '#ff8a2c'); R(x, 4, 12, 11, 2, '#d8382c'); R(x, 12, 13, 2, 5, '#d8382c'); R(x, 5, 1, 8, 3, '#27254a'); R(x, 3, 4, 12, 1, '#27254a'); P(x, 8, 17, K); P(x, 8, 20, K); return outline(c, '#5c7ca8'); };
  { const pris = new Set(['267,39', '265,33', '274,42', '262,51', '281,32', '276,45', '276,44', '276,46', '275,27', '298,16', '303,18', '301,13', '296,22', '290,22', '282,32', '280,32'].concat(['243,30', '257,30', '248,49', '269,33', '276,48', '283,30', '243,46', '275,50', '288,9', '312,10', '311,20', '286,14', '305,22']));
    const pose = (img, x, y, dur, w = 1) => { objs.push({ img, x: x * 16 + (w * 16 - img.width >> 1), y: y * 16 + 15 - img.height + (dur ? 0 : -2), by: dur ? y * 16 + 15 : y * 16 + 1 }); if (dur) { block(x, y, w, 1); shadow(x * 16 + w * 8, y * 16 + 13, w * 8 - 1, 3); } };
    const libre = (x, y) => at(x, y) === GRASS && !solid[I(x, y)] && !pris.has(x + ',' + y), aere = (x, y) => { for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const t = at(x + i, y + j); if (t === PATH || t === PLAZA || t === CLOUD || t === BRIDGE || t === STAIR || t === ICE) return false; } return true; };
    const loin = []; const seul = (x, y, d) => loin.every(([a, b]) => Math.abs(a - x) + Math.abs(b - y) >= d);
    const BONH = mkBonh(), OS = mkOs(), CHAMP = mkChamp(), FEU = [mkFeuil(1), mkFeuil(2), mkFeuil(3)], MARE = mkMare(50, 32);
    for (const [x, y] of [[246, 25], [249, 27], [274, 36], [278, 50], [264, 44]]) { let ok = true; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) if (!libre(x + i, y + j) && !(at(x + i, y + j) === FLOWER && !solid[I(x + i, y + j)])) ok = false; if (!ok) continue; objs.push({ img: MARE, x: x * 16 - 1, y: y * 16, by: y * 16 + 2, mist: [x * 16 + 24, y * 16 - 2] }); block(x, y, 3, 2); loin.push([x + 1, y]); }
    if (libre(305, 14)) { pose(BONH, 305, 14, true); loin.push([305, 14]); }
    for (let y = 2; y < C.OH - 2; y++) for (let x = 178; x < C.OW - 2; x++) { if (!libre(x, y)) continue; const z = bio(x, y), h = hash(x, y, 883), g = hash(x, y, 884); if (!z || x >= 320) continue;
        if (z >= 3 && x >= 234) { if (h > 0.5 && g > 0.82 && aere(x, y) && seul(x, y, 3)) { loin.push([x, y]); const q = hash(x, y, 885); if (q < 0.3 && libre(x + 1, y) && aere(x + 1, y)) pose(GROS[z][(h * 97 | 0) & 1], x, y, true, 2); else if (q < 0.62) pose(ROCS[z][(h * 97 | 0) % 3], x, y, true); else if (q < 0.82) pose(PICS[z][(h * 97 | 0) & 1], x, y, true); else if (z === 4 && q > 0.93) pose(OS, x, y, false); else pose(mkGrav(z === 4 ? CENDRE : GRIS, x), x, y, false); } else if (h < 0.05) pose(mkGrav(z === 4 ? BRAISE : GRIS, x + y), x, y, false); }
        else if (x < 234) { if (z === 1 && h < 0.1) pose(FEU[(g * 3) | 0], x, y, false); else if (z === 1 && h > 0.975) pose(CHAMP, x, y, false); else if (h < 0.035) pose(mkGrav(z === 3 ? GRIS : MOUSSE, x + y), x, y, false); } }
    // la rivière de lave tombe de l'île
    const S = ISL[12]; for (const x of [271, 272]) { let y = 0; for (let j = 26; j < C.OH; j++) if (at(x, j) === WATER) y = j; if (y) C.falls.push({ lave: 1, x: x * 16, y: (y + 1) * 16, len: Math.round(S.d * Math.sqrt(Math.max(0.1, 1 - ((x + 0.5 - S.cx) / S.rx) ** 2)) * 0.72) + 24 }); } }
  C.deco5 = { mkAig, GLA, OBS }; C.atelier = { K, mkBuild, win, glassDoor, woodDoor, band, peak, mixb, mkTree, mkPine, mkRoc, mkAig, mkGrav, mkFeuil, mkChamp, mkOs, mkMare, mkFountain, mkLamp, BRAISE, CENDRE, GRIS, MOUSSE, OBS, GLA };   // les outils de dessin, repris par les Terres Oubliées (dessins-oublies.js)
  // cristaux flottants au-dessus du vide
  const [cr, crx] = mk(7, 11); [1, 3, 5, 7, 7, 7, 5, 5, 3, 3, 1].forEach((w, j) => R(crx, 3 - (w >> 1), j, w, 1, j < 4 ? '#c8f6ff' : '#7fdcff')); R(crx, 2, 3, 1, 4, '#ffffff'); R(crx, 4, 5, 1, 4, '#3aa6d8');
  C.crystal = outline(cr, '#2a6aa8'); C.crystals = [[17, 24], [58, 22], [57, 39], [18, 38], [26, 12], [50, 12], [76, 20], [3, 23], [47, 47], [27, 47], [70, 42], [81, 23], [103, 35], [79, 38], [104, 26], [109, 22], [112, 51], [171, 22], [172, 44], [140, 55], [111, 40], [182, 27], [229, 30], [231, 49], [184, 12], [228, 9], [180, 52], [172, 37]].filter(([x, y]) => at(x, y) === VOID);

  for (let i = 0; i < map.length; i++) if (map[i] === VOID || map[i] === WATER) solid[i] = 1;
  C.cliffL = outline(cliff, '#2c2460');
  for (const z of C.zones) { const q = ZL.get(z), [o, x] = mk(q[0][0].width + 2, q[0][0].height + 2); x.drawImage(outline(q[0][0], '#2c2460'), 0, 0); x.drawImage(outline(q[1][0], '#86b6e4'), 0, 0); x.drawImage(outline(q[2][0], z.trait), 0, 0); z.img = o; z.px--; z.py--; ZL.delete(z); } C.cloudL = outline(cloud, '#86b6e4'); C.landL = outline(landC, '#1f6b58');
  { const x0 = 178 * 16, Lg = (319 - 178) * 16, [cut, cx2] = mk(Lg + 2, C.OH * 16); cx2.drawImage(landC, 1 - x0, 0); const o = outline(cut, '#5a4450'), l2 = C.landL.getContext('2d'); l2.clearRect(x0, 0, Lg + 2, C.OH * 16 + 2); l2.drawImage(o, 1, 0, Lg + 2, C.OH * 16 + 2, x0, 0, Lg + 2, C.OH * 16 + 2); }   /* découpé un pixel plus large de chaque côté : sinon le bord de la découpe devenait un trait sombre en travers de l'île (au début du bois d'automne) */
  { const x0 = 320 * 16, Lg = 130 * 16, [cut, cx2] = mk(Lg, C.OH * 16); cx2.drawImage(landC, -x0, 0); const o = outline(cut, '#3c4488'), l2 = C.landL.getContext('2d'); l2.clearRect(x0, 0, Lg + 2, C.OH * 16 + 2); l2.drawImage(o, x0, 0); }   // le contour du bois et du mont n'est pas vert
  C.doors = HOUSES.filter(h => !h.gym && !h.shop).map(h => ({ x: h.x + 2, y: h.y })).concat([{ x: 37, y: 12, temple: true }]);

  /* ===================== l'intérieur du Centre Pokémon (rangé loin sous la carte, entouré de noir) ===================== */
  const RX = 32, RY = 62, RW = 15, RH = 9;
  const plant = (x, px, py) => { const L = [[8, -16, 5], [4, -13, 4], [12, -13, 4], [8, -21, 3]]; R(x, px + 3, py - 9, 10, 9, K); R(x, px + 4, py - 8, 8, 7, '#c8683c'); R(x, px + 4, py - 8, 8, 2, '#e8885c'); for (const [dx, dy, r] of L) disc(x, px + dx, py + dy, r + 1, K); for (const [dx, dy, r] of L) { disc(x, px + dx, py + dy, r, '#3fae6a'); disc(x, px + dx - 1, py + dy - 1, Math.max(1, r - 2), '#7fdc9c'); } };
  // petit mobilier commun au Centre et à la Boutique
  const stool = (x, cx, by, top, side) => { ell(x, cx, by - 3, 7, 3, 'rgba(60,40,20,.18)'); R(x, cx - 4, by - 6, 2, 4, K); R(x, cx + 2, by - 6, 2, 4, K); ell(x, cx, by - 8, 7, 5, K); ell(x, cx, by - 8, 6, 4, side); ell(x, cx, by - 10, 6, 3, top); R(x, cx - 3, by - 12, 3, 1, '#ffffff'); };
  const tileFloor = (x, i, j, base, sq, hi, lo) => { const X = i * 16, Y = j * 16; R(x, X, Y, 16, 16, base); for (const [u, v] of [[1, 1], [9, 1], [1, 9], [9, 9]]) { const c = typeof sq === 'function' ? sq(X + u + 3, Y + v + 3) : sq; R(x, X + u + 1, Y + v, 4, 6, c); R(x, X + u, Y + v + 1, 6, 4, c); R(x, X + u + 1, Y + v, 4, 1, hi); R(x, X + u, Y + v + 1, 1, 3, hi); R(x, X + u + 1, Y + v + 5, 4, 1, lo); } };
  const mkRoom = () => { const [c, x] = mk(RW * 16, RH * 16 + 6), FW = RW * 16, PB = [120, 104];
    // le carrelage, avec une grande Poké Ball dessinée par les carreaux au milieu de la salle
    const ballSq = (px, py) => { const dx = px - PB[0], dy = py - PB[1], d = Math.hypot(dx, dy); if (d > 27) return '#eedca6'; if (d < 7) return '#fffdf4'; if (Math.abs(dy) < 4) return '#e2925a'; return dy < 0 ? '#f4a86c' : '#fffaf0'; };
    for (let j = 2; j < RH; j++) for (let i = 0; i < RW; i++) tileFloor(x, i, j, '#f8ecc6', ballSq, '#fbf4dc', '#e2cc94');
    // le mur : une bande blanche en haut, du lambris orange, une plinthe
    R(x, 0, 0, FW, 4, '#ffffff'); R(x, 0, 4, FW, 1, '#d6d2e4'); R(x, 0, 5, FW, 23, '#eea062'); R(x, 0, 5, FW, 3, '#f6bc84');
    for (let i = 0; i < FW; i += 16) { R(x, i, 8, 1, 20, '#d4844a'); R(x, i + 1, 8, 1, 20, '#f8c896'); }
    R(x, 0, 26, FW, 2, '#e08c52'); R(x, 0, 28, FW, 4, '#a85a30'); R(x, 0, 28, FW, 1, '#c87442');
    // la machine de soin et ses six alvéoles (derrière le comptoir)
    R(x, 82, 8, 28, 34, K); R(x, 83, 9, 26, 32, '#e6eaf4'); R(x, 83, 9, 26, 3, '#ffffff'); R(x, 104, 12, 5, 29, '#b4bcd4'); R(x, 86, 15, 16, 13, '#2c3550'); R(x, 86, 15, 16, 2, '#46557a'); for (let k = 0; k < 6; k++) disc(x, 89 + (k % 3) * 5, 19 + ((k / 3) | 0) * 6, 1, '#5a7098');
    R(x, 86, 31, 8, 3, '#58d878'); R(x, 96, 31, 6, 3, '#f8d038'); R(x, 105, 15, 3, 3, '#e8443c'); R(x, 86, 36, 16, 1, '#b4bcd4'); R(x, 84, 10, 2, 30, '#ffffff');
    // l'écran au mur, à droite de la machine
    R(x, 132, 7, 36, 19, K); R(x, 133, 8, 34, 17, '#9aa4bc'); R(x, 135, 10, 30, 13, '#2a3a5c'); R(x, 135, 10, 30, 4, '#3e5684'); R(x, 138, 12, 8, 1, '#8fc8ff'); R(x, 138, 16, 14, 1, '#58d878'); R(x, 138, 19, 10, 1, '#58d878'); R(x, 147, 26, 6, 2, K);
    // l'escalier qui monte à l'étage des échanges (decor-etage.js), à la place du grand classeur, et ce qu'il reste du classeur
    R(x, 15, 2, 34, 44, K); R(x, 16, 3, 32, 42, '#2c2440');
    for (let k = 0; k < 8; k++) { const y = 40 - k * 5, q = k / 8, c = ['#f4e4c0', '#ecd8b0', '#dcc49c', '#c8ac88', '#ac9078', '#8c7468', '#6c5a5c', '#4c4250'][k]; R(x, 19, y, 26, 5, c); R(x, 19, y, 26, 1, k < 5 ? '#fffdf0' : '#8c8088'); R(x, 19, y + 4, 26, 1, k < 5 ? '#a8805c' : '#342c40'); R(x, 27, y, 10, 4, k < 4 ? '#e8803c' : k < 6 ? '#a8583c' : '#5c3840'); }
    for (const a of [16, 45]) { R(x, a, 3, 3, 42, '#a85a30'); R(x, a, 3, 1, 42, '#f6bc84'); R(x, a + 2, 3, 1, 42, '#7c3c20'); disc(x, a + 1, 42, 2, '#f8d038'); P(x, a, 41, '#fff6c8'); }
    R(x, 50, 9, 13, 36, K); R(x, 51, 10, 11, 34, '#f4f0e4'); R(x, 51, 10, 11, 2, '#ffffff'); for (const sy of [24, 38]) { R(x, 51, sy, 11, 2, '#c8bc9c'); R(x, 51, sy + 2, 11, 1, '#e8e0cc'); }
    { const BIND = ['#e8443c', '#3f8fe8', '#f8c038', '#58b868', '#b070e8', '#58c8f0']; for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { const bx = 52 + k * 3, top = 13 + r * 14 + ((k * 2 + r) % 3); R(x, bx, top, 2, 24 + r * 14 - top, BIND[k + r * 3]); P(x, bx, top, '#ffffff'); } }
    plant(x, 0, 46);
    // le téléphone sur sa petite console, puis le grand PC du Centre
    R(x, 177, 26, 14, 18, K); R(x, 178, 27, 12, 16, '#f4f0e4'); R(x, 178, 27, 12, 2, '#ffffff'); R(x, 178, 34, 12, 1, '#c8bc9c'); R(x, 179, 19, 10, 8, K); R(x, 180, 20, 8, 6, '#e8443c'); R(x, 180, 20, 8, 2, '#ff8a78'); R(x, 181, 23, 6, 2, '#ffffff');
    R(x, 194, 6, 30, 39, K); R(x, 195, 7, 28, 37, '#e2e6f0'); R(x, 195, 7, 28, 3, '#ffffff'); R(x, 219, 10, 3, 34, '#b4bcd4');
    R(x, 198, 11, 19, 14, '#27354f'); R(x, 199, 12, 17, 12, '#2a5ea8'); R(x, 199, 12, 17, 3, '#58a0f0'); R(x, 201, 17, 9, 1, '#bfe6ff'); R(x, 201, 20, 6, 1, '#bfe6ff'); P(x, 214, 22, '#58d878');
    R(x, 197, 28, 22, 6, '#b4bcd4'); for (let k = 0; k < 5; k++) R(x, 199 + k * 4, 30, 3, 2, '#ffffff'); R(x, 198, 37, 10, 2, '#7d869e'); R(x, 211, 37, 6, 2, '#58d878'); R(x, 198, 41, 20, 1, '#c8cedc');
    plant(x, 224, 46); plant(x, 0, 142); plant(x, 224, 142);
    // les tabourets roses et jaunes, et la table en verre
    stool(x, 8, 96, '#f4a0a0', '#d06a6a'); stool(x, 24, 96, '#f8d868', '#d0a830');
    R(x, 193, 99, 30, 26, 'rgba(60,40,20,.16)'); R(x, 194, 97, 28, 24, K); R(x, 195, 98, 26, 22, '#a8dce6'); R(x, 196, 99, 24, 20, '#c4ecf2');
    for (let k = 0; k < 6; k++) { P(x, 205 + k, 102 + k, '#f4feff'); P(x, 206 + k, 102 + k, '#f4feff'); P(x, 211 + k, 106 + k, '#f4feff'); } R(x, 195, 119, 26, 1, '#78b0c0'); R(x, 196, 121, 3, 5, K); R(x, 217, 121, 3, 5, K);
    stool(x, 184, 110, '#f8d868', '#d0a830'); stool(x, 184, 126, '#f4a0a0', '#d06a6a'); stool(x, 200, 142, '#f4a0a0', '#d06a6a'); stool(x, 216, 142, '#f8d868', '#d0a830');
    // le paillasson orange de la sortie et le seuil
    R(x, 110, 130, 20, 14, '#a85a30'); R(x, 111, 131, 18, 12, '#e8803c'); R(x, 113, 133, 14, 8, '#f4a060'); for (let k = 0; k < 3; k++) R(x, 115, 135 + k * 2, 10, 1, '#e8803c'); R(x, 110, 144, 20, 6, '#f8ecc6'); R(x, 110, 149, 20, 1, '#c8a868');
    return outline(c); };
  const mkCounter = () => { const [c, x] = mk(112, 22); R(x, 0, 4, 112, 7, '#fff6dc'); R(x, 0, 4, 112, 2, '#ffffff'); R(x, 0, 10, 112, 1, '#d8c8a0'); R(x, 0, 11, 112, 11, '#b8b8e6'); R(x, 0, 11, 112, 2, '#dcdcfa'); R(x, 0, 19, 112, 3, '#8484c0');
    for (let i = 16; i < 112; i += 16) { R(x, i, 13, 1, 6, '#9c9cd4'); R(x, i + 1, 13, 1, 6, '#d0d0f4'); } R(x, 48, 6, 16, 3, '#ffffff'); R(x, 48, 8, 16, 1, '#d8c8a0');
    for (const bx of [7, 105]) { disc(x, bx, 6, 6, K); disc(x, bx, 6, 5, '#ffffff'); for (let j = -5; j < 0; j++) { const w = Math.floor(Math.sqrt(25 - j * j)); R(x, bx - w, 6 + j, w * 2 + 1, 1, '#e8443c'); } R(x, bx - 5, 6, 11, 1, K); disc(x, bx, 6, 2, K); P(x, bx, 6, '#ffffff'); P(x, bx - 2, 3, '#ff9a8c'); }
    disc(x, 92, 7, 2, '#f8d038'); P(x, 92, 5, '#fff6c8'); return outline(c); };
  for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) { map[I(RX + i, RY + j)] = INDOOR; solid[I(RX + i, RY + j)] = j < 2 || (j === 2 && (i < 4 || i > 10)) || (j === 3 && i >= 4 && i <= 10) ? 1 : 0; }
  for (const [i, j] of [[0, 5], [1, 5], [0, 8], [14, 8], [12, 6], [13, 6], [12, 7], [13, 7], [11, 6], [11, 7], [12, 8], [13, 8]]) solid[I(RX + i, RY + j)] = 1;
  objs.push({ img: mkCounter(), x: (RX + 4) * 16 - 1, y: (RY + 3) * 16 - 7, by: (RY + 3) * 16 + 15 });
  C.room = { img: mkRoom(), px: RX * 16 - 1, py: RY * 16 - 1, mat: [RX + 7, RY + 8], spot: [RX + 7, RY + 4], nurse: [RX + 7, RY + 2], slot: k => [RX * 16 + 89 + (k % 3) * 5, RY * 16 + 19 + ((k / 3) | 0) * 6], counter: (x, y) => y === RY + 3 && x >= RX + 4 && x <= RX + 10 };
  { const PCT = () => ['Tu allumes le PC du Centre. ' + (C.pc.length ? C.pc.length + ' Pokémon dans la Boîte.' : 'La Boîte est vide.')], STOOL = ['Un tabouret moelleux. Tes jambes disent oui, l\'aventure dit non.'], TABLE = ['Une table en verre. On voit ses pieds à travers. Et les tiens.'];
    C.signs.push({ x: RX + 12, y: RY + 2, pc: true, txt: PCT }, { x: RX + 13, y: RY + 2, pc: true, txt: PCT }, { x: RX + 11, y: RY + 2, txt: ['Un téléphone. Il ne sonne jamais : personne n\'a le numéro des nuages.'] },
      { x: RX + 4, y: RY + 2, txt: ['Une grosse Poké Ball posée sur le comptoir. Vide. Enfin, on espère.'] }, { x: RX + 1, y: RY + 2, txt: ['L\'ÉTAGE DES ÉCHANGES. Monte les marches : ça marche tout seul. Enfin, avec tes pieds.'] }, { x: RX + 2, y: RY + 2, txt: ['L\'ÉTAGE DES ÉCHANGES. Monte les marches : ça marche tout seul. Enfin, avec tes pieds.'] }, { x: RX + 3, y: RY + 2, txt: ['Une étagère pleine de classeurs bien rangés. Trop bien rangés. Suspect.'] },
      { x: RX + 0, y: RY + 5, txt: STOOL }, { x: RX + 1, y: RY + 5, txt: STOOL }, { x: RX + 11, y: RY + 6, txt: STOOL }, { x: RX + 11, y: RY + 7, txt: STOOL }, { x: RX + 12, y: RY + 8, txt: STOOL }, { x: RX + 13, y: RY + 8, txt: STOOL },
      { x: RX + 12, y: RY + 6, txt: TABLE }, { x: RX + 13, y: RY + 6, txt: TABLE }, { x: RX + 12, y: RY + 7, txt: TABLE }, { x: RX + 13, y: RY + 7, txt: TABLE },
      { x: RX + 0, y: RY + 2, txt: ['Une plante verte. Elle a l\'air d\'en savoir long.'] }, { x: RX + 14, y: RY + 2, txt: ['Une plante verte. Elle pousse vers l\'écran. Elle aussi veut voir.'] }, { x: RX + 0, y: RY + 8, txt: ['Une plante verte. Elle a l\'air d\'en savoir long.'] }, { x: RX + 14, y: RY + 8, txt: ['Une plante verte. Elle fait semblant de ne pas t\'écouter.'] }); }
  Object.assign(C.room, { x0: RX, x1: RX + RW - 1, door: CENTER.door, out: CENTER.out });

  /* ===================== l'intérieur de l'Arène : trois salles en enfilade, reliées par un tapis rouge. En bas, les rochers à pousser sur les dalles ;
     au milieu, les quatre cristaux de la mémoire ; au fond, la salle de Max. Les deux portes de pierre s'ouvrent quand l'énigme de la salle est résolue. ===================== */
  const GX = 3, GY = 58, GW = 25, GH = 16, GC = 12;   // GC : la colonne du tapis, de l'entrée jusqu'à Max
  const G_STONES = [[13, 12], [4, 14], [21, 14], [0, 11], [24, 11], [0, 15], [24, 15], [0, 9], [24, 9], [0, 4], [24, 4]], G_PILLARS = [[6, 9], [18, 9], [7, 3], [17, 3]];
  const G_PLATES = [[2, 11], [22, 11], [16, 12]], G_ROCKS = [[5, 13], [19, 14], [8, 12]], G_CRYSTALS = [[3, '#e8483c', 'rouge'], [8, '#3fb06c', 'vert'], [16, '#f8c838', 'jaune'], [21, '#4a7fd8', 'bleu']];
  const gHas = (l, i, j) => l.some(e => e[0] === i && e[1] === j);
  const gymSolid = (i, j) => j < 3 || j === 5 || j === 6 || j === 10 ? !(i === GC && j === 5) : ((i === 10 || i === 14) && j === 3) || gHas(G_STONES, i, j) || gHas(G_PILLARS, i, j);   // les deux portes (colonne du tapis) sont fermées au départ
  const mixc = (a, b, k) => '#' + [1, 3, 5].map(p => Math.round(parseInt(a.substr(p, 2), 16) * (1 - k) + parseInt(b.substr(p, 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const rock = (x, px, py, s) => { ell(x, px + 8, py + 9, 8, 6, K); ell(x, px + 8, py + 8, 7, 5, '#857d70'); ell(x, px + 7, py + 7, 5, 4, '#aaa293'); ell(x, px + 6, py + 5, 2, 1, '#d8d2c4'); R(x, px + 9, py + 11, 4, 1, '#5c5648'); if (s > 0.5) { P(x, px + 11, py + 6, '#5c5648'); P(x, px + 4, py + 10, '#5c5648'); } };
  const gBricks = (x, y0, h, FW) => { R(x, 0, y0, FW, h, '#7c7468'); for (let j = 0; j * 6 + 5 <= h - 1; j++) for (let i = -1; i <= FW / 16; i++) { R(x, i * 16 + (j & 1) * 8, y0 + j * 6, 15, 5, '#8e867a'); R(x, i * 16 + (j & 1) * 8, y0 + j * 6, 15, 1, '#a69e90'); } R(x, 0, y0 + h - 2, FW, 2, '#5c5648'); };
  const gWallBand = (x, y0, top, face, FW) => { R(x, 0, y0, FW, top, '#5c5648'); R(x, 0, y0, FW, 1, '#8e867a'); for (let i = 0; i < FW; i += 16) P(x, i + 4 + ((hash(i, y0, 5) * 8) | 0), y0 + 2 + ((hash(i, y0, 6) * (top - 3)) | 0), '#746c60'); gBricks(x, y0 + top, face, FW); };   // un mur vu d'en haut : le dessus, puis la face en briques
  const gTorch = (x, bx, y) => { R(x, bx - 3, y + 11, 6, 12, K); R(x, bx - 2, y + 12, 4, 10, '#5c5648'); R(x, bx - 6, y + 7, 12, 5, K); R(x, bx - 5, y + 8, 10, 3, '#8e867a'); disc(x, bx, y + 4, 3, '#f08030'); disc(x, bx, y + 5, 2, '#f8d038'); P(x, bx, y, '#f08030'); };
  const gPlaque = (x, X, y) => { R(x, X + 3, y, 10, 7, K); R(x, X + 4, y + 1, 8, 5, '#c89858'); R(x, X + 4, y + 1, 8, 1, '#e8c080'); R(x, X + 5, y + 3, 6, 1, '#7a5236'); };
  const mkGymRoom = () => { const [c, x] = mk(GW * 16, GH * 16 + 6), FW = GW * 16, CX = GC * 16;
    for (let j = 3; j < GH; j++) for (let i = 0; i < GW; i++) { const X = i * 16, Y = j * 16, v = hash(i, j, 61), hall = j < 5 ? ['#d6c8a2', '#ccbc94', '#b09e78', '#e8dcb8'] : j < 10 ? ['#bdb4a2', '#b3aa98', '#948c7c', '#d2cab8'] : ['#c8b48c', '#c0aa82', '#a08c68', '#dccca4'];
      R(x, X, Y, 16, 16, v < 0.5 ? hall[0] : hall[1]); R(x, X, Y + 15, 16, 1, hall[2]); R(x, X + 15, Y, 1, 16, hall[2]); P(x, X + 1, Y + 1, hall[3]); if (v > 0.75) { P(x, X + 5, Y + 9, hall[2]); P(x, X + 10, Y + 5, hall[2]); } }
    // le grand mur du fond : bandeau doré, bannières, blason à la montagne, torches
    gBricks(x, 4, 44, FW); R(x, 0, 0, FW, 3, '#f2b838'); R(x, 0, 3, FW, 1, '#b88018'); R(x, 0, 44, FW, 4, '#5c5648'); R(x, 0, 44, FW, 1, '#8e867a');
    disc(x, CX + 8, 23, 17, K); disc(x, CX + 8, 23, 16, '#f2b838'); disc(x, CX + 8, 23, 13, '#ffe07a'); peak(x, CX + 8, 13, 15, '#6c5c50', 4); peak(x, CX - 1, 21, 7, '#857564', 2); peak(x, CX + 17, 21, 7, '#857564', 2);
    for (const bx of [56, 136, 264, 344]) { R(x, bx - 8, 7, 16, 3, K); R(x, bx - 7, 8, 14, 1, '#c89858'); R(x, bx - 6, 10, 12, 24, '#b8404c'); for (let k = 0; k < 6; k++) R(x, bx - 6 + k, 34 + k, 12 - k * 2, 1, '#b8404c'); R(x, bx - 6, 10, 1, 24, '#f2b838'); R(x, bx + 5, 10, 1, 24, '#f2b838'); R(x, bx - 4, 10, 2, 24, '#d05a66'); peak(x, bx, 17, 5, '#f2b838', 0); R(x, bx - 3, 25, 7, 1, '#f2b838'); }
    for (const bx of [24, 96, 168, 232, 304, 376]) gTorch(x, bx, 14);
    // les deux murs intérieurs, percés par le passage du tapis
    gWallBand(x, 80, 12, 20, FW); gWallBand(x, 160, 6, 10, FW);
    for (const [y, h] of [[80, 32], [160, 16]]) { R(x, CX, y, 16, h, '#b3aa98'); R(x, CX - 3, y, 3, h, K); R(x, CX + 16, y, 3, h, K); R(x, CX - 2, y, 1, h, '#a69e90'); R(x, CX + 17, y, 1, h, '#a69e90'); R(x, CX - 4, y + h - 4, 5, 4, '#f2b838'); R(x, CX + 15, y + h - 4, 5, 4, '#f2b838'); R(x, CX - 4, y + h - 1, 5, 1, '#b88018'); R(x, CX + 15, y + h - 1, 5, 1, '#b88018'); }
    for (const [i] of G_CRYSTALS) { const X = i * 16; R(x, X, 92, 16, 18, K); R(x, X + 1, 93, 14, 17, '#3a3630'); R(x, X + 1, 93, 14, 1, '#24201c'); P(x, X + 1, 93, K); P(x, X + 14, 93, K); R(x, X + 2, 107, 12, 3, '#a69e90'); R(x, X + 2, 107, 12, 1, '#d8d2c4'); R(x, X + 6, 112, 4, 2, '#f2b838'); }
    gPlaque(x, 11 * 16, 97); gPlaque(x, 13 * 16, 97); gPlaque(x, 11 * 16, 167); gPlaque(x, 13 * 16, 167);
    for (const bx of [88, 312]) gTorch(x, bx, 84);
    // l'estrade de Max, ses deux brasiers, et le tapis rouge
    R(x, 160, 45, 80, 20, K); R(x, 161, 46, 78, 18, '#e6dcc0'); R(x, 161, 46, 78, 2, '#f6f0dc'); R(x, 161, 61, 78, 3, '#b4a888'); R(x, 161, 59, 78, 1, '#cfc4a4');
    R(x, CX + 1, 46, 14, 197, '#b8404c'); R(x, CX + 1, 46, 1, 197, '#f2b838'); R(x, CX + 14, 46, 1, 197, '#f2b838'); R(x, CX + 2, 46, 1, 197, '#d05a66'); R(x, CX + 13, 46, 1, 197, '#8c2c38');
    for (let y = 54; y < 240; y += 16) { R(x, CX + 7, y - 2, 2, 6, '#f2b838'); R(x, CX + 5, y, 6, 2, '#f2b838'); P(x, CX + 7, y, '#b8404c'); P(x, CX + 8, y + 1, '#b8404c'); }
    for (const i of [10, 14]) { const X = i * 16, Y = 48; R(x, X + 5, Y + 6, 6, 9, K); R(x, X + 6, Y + 7, 4, 7, '#8e867a'); R(x, X + 3, Y + 13, 10, 3, K); R(x, X + 4, Y + 14, 8, 1, '#a69e90'); R(x, X + 1, Y + 2, 14, 5, K); R(x, X + 2, Y + 3, 12, 3, '#c89858'); R(x, X + 2, Y + 3, 12, 1, '#f2d090'); disc(x, X + 8, Y - 1, 4, '#f08030'); disc(x, X + 8, Y, 2, '#f8d038'); P(x, X + 8, Y - 6, '#f08030'); P(x, X + 6, Y - 5, '#f08030'); }
    // les dalles dorées (salle des rochers) et les rochers fixes
    for (const [i, j] of G_PLATES) { const X = i * 16, Y = j * 16; R(x, X + 1, Y + 1, 14, 14, '#7a6a4c'); R(x, X + 2, Y + 2, 12, 12, '#b89c5c'); R(x, X + 2, Y + 2, 12, 1, '#8a7444'); R(x, X + 2, Y + 2, 1, 12, '#8a7444'); R(x, X + 7, Y + 4, 2, 8, '#f8d038'); R(x, X + 4, Y + 7, 8, 2, '#f8d038'); R(x, X + 6, Y + 6, 4, 4, '#fff0a0'); }
    for (const [i, j] of G_STONES) rock(x, i * 16, j * 16, hash(i, j, 62));
    R(x, CX, 243, 16, 13, '#7a5236'); R(x, CX + 1, 244, 14, 11, '#b98850'); for (let j = 0; j < 4; j++) R(x, CX + 5 + j, 247 + j, 6 - j * 2 + 1, 1, '#7a5236'); R(x, CX - 2, 256, 20, 6, '#c8b48c'); R(x, CX - 2, 261, 20, 1, '#a08c68');
    return outline(c); };
  // ce qui bouge ou change dans l'Arène : rochers à pousser, portes de pierre, cristaux éteints et allumés, colonnes
  const mkGymRock = () => { const [c, x] = mk(16, 17); ell(x, 8, 9, 8, 7, '#6a5a44'); ell(x, 8, 8, 7, 6, '#a08a64'); ell(x, 7, 7, 5, 4, '#c4ae84'); ell(x, 6, 4, 2, 1, '#e8d8b0'); R(x, 9, 13, 4, 1, '#6a5a44'); P(x, 12, 6, '#6a5a44'); P(x, 3, 10, '#6a5a44'); R(x, 7, 6, 2, 6, '#f8d038'); R(x, 5, 8, 6, 2, '#f8d038'); return outline(c); };
  const mkGymGate = () => { const [c, x] = mk(16, 18); R(x, 0, 0, 16, 18, '#5c5648'); for (const i of [1, 5, 9, 13]) { R(x, i, 0, 2, 18, '#8e867a'); R(x, i, 0, 1, 18, '#b4ac9e'); } R(x, 0, 3, 16, 2, '#746c60'); R(x, 0, 13, 16, 2, '#746c60'); R(x, 0, 0, 16, 1, '#f2b838'); disc(x, 8, 9, 3, K); disc(x, 8, 9, 2, '#f2b838'); P(x, 8, 9, K); return c; };
  const mkGymCrystal = (col, lit) => { const [c, x] = mk(10, 14), b = lit ? col : mixc(col, '#4c4854', 0.6); [2, 4, 6, 8, 10, 10, 10, 10, 8, 8, 6, 6, 4, 2].forEach((w, j) => { const x0 = 5 - w / 2; R(x, x0, j, w, 1, b); R(x, x0, j, w >> 1, 1, mixc(b, '#ffffff', lit ? 0.45 : 0.2)); R(x, x0 + w - (w > 4 ? 2 : 1), j, w > 4 ? 2 : 1, 1, mixc(b, '#000000', 0.3)); }); if (lit) { R(x, 3, 4, 1, 4, '#ffffff'); P(x, 4, 3, '#ffffff'); } return outline(c); };
  const mkGymPillar = () => { const [c, x] = mk(16, 44); R(x, 0, 0, 16, 5, '#ded2b6'); R(x, 0, 0, 16, 1, '#f4ecd6'); R(x, 1, 5, 14, 2, '#b4a888'); R(x, 3, 7, 10, 30, '#cfc3a4'); R(x, 4, 7, 2, 30, '#ece2c8'); R(x, 7, 7, 1, 30, '#b8ac90'); R(x, 10, 7, 3, 30, '#a89c80'); R(x, 3, 9, 10, 2, '#f2b838'); R(x, 3, 10, 10, 1, '#b88018'); R(x, 1, 37, 14, 3, '#b4a888'); R(x, 0, 40, 16, 4, '#ded2b6'); R(x, 0, 43, 16, 1, '#a89c80'); return outline(c); };
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { map[I(GX + i, GY + j)] = INDOOR; solid[I(GX + i, GY + j)] = gymSolid(i, j) ? 1 : 0; }
  { const pil = mkGymPillar(); for (const [i, j] of G_PILLARS) objs.push({ img: pil, x: (GX + i) * 16 - 1, y: (GY + j) * 16 + 16 - 45, by: (GY + j) * 16 + 15 }); }
  const gAbs = ([i, j]) => [GX + i, GY + j];
  C.gymRoom = { img: mkGymRoom(), px: GX * 16 - 1, py: GY * 16 - 1, x0: GX, x1: GX + GW - 1, mat: [GX + GC, GY + 15], door: GYM.door, out: GYM.out, max: [GX + GC, GY + 3], mew: [GX + 13, GY + 3], t1: [GX + GC, GY + 12], t2: [GX + 1, GY + 7], t3: [GX + 23, GY + 7],
    gate1: [GX + GC, GY + 10], gate2: [GX + GC, GY + 6], plates: G_PLATES.map(gAbs), rocks: G_ROCKS.map(gAbs), rockImg: mkGymRock(), gateImg: mkGymGate(),
    crystals: G_CRYSTALS.map(([i, col, name]) => ({ x: GX + i, y: GY + 6, col, name, on: mkGymCrystal(col, true), off: mkGymCrystal(col, false) })) };

  /* ===================== l'intérieur de la Boutique : un long comptoir, trois vendeurs, des rayons pleins ===================== */
  const SX = 56, SY = 63, SW = 11, SHH = 8;
  const goods = (x, x0, y0, w, n, seed) => { const COL = ['#e8443c', '#58b868', '#f8c038', '#3f8fe8', '#f08a3c', '#b070e8', '#ffffff']; for (let k = 0; k < n; k++) { const gx = x0 + k * Math.floor(w / n), c = COL[(k * 3 + seed) % COL.length]; R(x, gx, y0, 3, 5, c); R(x, gx, y0, 3, 1, '#ffffff'); P(x, gx + 2, y0 + 4, 'rgba(0,0,0,.25)'); } };
  const mkShopRoom = () => { const [c, x] = mk(SW * 16, SHH * 16 + 6), FW = SW * 16;
    for (let j = 2; j < SHH; j++) for (let i = 0; i < SW; i++) { const X = i * 16, Y = j * 16; R(x, X, Y, 16, 16, '#3e6cd4'); R(x, X + 1, Y + 1, 14, 14, '#4a7ade'); R(x, X + 4, Y + 4, 8, 8, '#7aa4f0'); R(x, X + 4, Y + 4, 8, 1, '#a8c6fa'); R(x, X + 4, Y + 4, 1, 8, '#a8c6fa'); R(x, X + 5, Y + 11, 7, 1, '#5a86e2'); R(x, X, Y + 15, 16, 1, '#3260c4'); R(x, X + 15, Y, 1, 16, '#3260c4'); }
    R(x, 0, 0, FW, 4, '#5cbc6c'); R(x, 0, 4, FW, 1, '#3a8a48'); R(x, 0, 5, FW, 23, '#f6e8a6'); R(x, 0, 5, FW, 2, '#fbf2c8'); R(x, 0, 26, FW, 2, '#e8d488'); R(x, 0, 28, FW, 4, '#b89c58'); R(x, 0, 28, FW, 1, '#d4ba72');
    // l'affiche de la Boutique
    R(x, 4, 7, 20, 17, K); R(x, 5, 8, 18, 15, '#ffffff'); pball(x, 14, 13, 3); R(x, 7, 18, 14, 1, '#e8443c'); R(x, 7, 20, 10, 1, '#3f8fe8');
    // les vitrines réfrigérées (trois portes de verre) et deux rayons muraux
    for (let k = 0; k < 3; k++) { const vx = 30 + k * 24; R(x, vx, 4, 24, 26, K); R(x, vx + 1, 5, 22, 24, '#c8d2e0'); R(x, vx + 2, 6, 20, 22, '#d6f0f8'); for (const sy of [12, 20]) { R(x, vx + 2, sy + 5, 20, 1, '#9ab4c4'); goods(x, vx + 4, sy, 16, 4, k * 2 + sy); } for (let t = 0; t < 7; t++) { P(x, vx + 4 + t, 7 + t, '#ffffff'); P(x, vx + 12 + t, 9 + t, 'rgba(255,255,255,.8)'); } R(x, vx + 20, 14, 1, 6, '#8a96a8'); }
    for (let k = 0; k < 2; k++) { const rx = 106 + k * 34; R(x, rx, 6, 32, 24, K); R(x, rx + 1, 7, 30, 22, '#f4f6fa'); R(x, rx + 1, 7, 30, 2, '#5cbc6c'); for (const sy of [11, 19]) { goods(x, rx + 3, sy, 26, 6, k * 3 + sy); R(x, rx + 1, sy + 5, 30, 2, '#b8c0d0'); } }
    // les vitrines basses des coins, les rayons blancs sur les côtés, les plantes
    for (const X of [0, 160]) { R(x, X + 1, 30, 14, 18, K); R(x, X + 2, 31, 12, 16, '#e8ecf4'); R(x, X + 2, 31, 12, 7, '#d6f0f8'); goods(x, X + 3, 32, 10, 3, X); R(x, X + 2, 38, 12, 1, '#9ab4c4'); R(x, X + 2, 44, 12, 1, '#b8c0d0'); }
    for (const X of [0, 160]) { R(x, X + 1, 74, 14, 40, K); R(x, X + 2, 75, 12, 38, '#f4f6fa'); R(x, X + 2, 75, 12, 2, '#ffffff'); for (let r = 0; r < 4; r++) { goods(x, X + 3, 78 + r * 9, 10, 3, r + X); R(x, X + 2, 83 + r * 9, 12, 2, '#b8c0d0'); } }
    plant(x, 0, 126); plant(x, 160, 126);
    // le tapis du stand du Statator : vert, bordé d'or
    R(x, 126, 94, 34, 22, '#8a5c10'); R(x, 127, 95, 32, 20, '#f2c848'); R(x, 129, 97, 28, 16, '#1c7a48'); R(x, 129, 97, 28, 1, '#34a868');
    // celui de la Coloriste, à gauche : violet, bordé d'argent
    R(x, 30, 94, 36, 22, '#4a4c84'); R(x, 31, 95, 34, 20, '#d4d8f4'); R(x, 33, 97, 30, 16, '#6a34a8'); R(x, 33, 97, 30, 1, '#9a60dc'); for (const [i, j] of [[36, 101], [43, 108], [52, 100], [59, 106]]) { R(x, i, j, 1, 1, '#f0c8ff'); }
    // le tapis rouge de l'entrée et le seuil
    R(x, 78, 114, 20, 14, '#a83028'); R(x, 79, 115, 18, 12, '#d84838'); R(x, 81, 117, 14, 8, '#f06a50'); R(x, 81, 117, 14, 1, '#ff9a80'); R(x, 78, 128, 20, 6, '#4a7ade'); R(x, 78, 133, 20, 1, '#3260c4');
    return outline(c); };
  const mkShopCounter = () => { const [c, x] = mk(144, 22); R(x, 0, 0, 144, 9, '#f8fbff'); R(x, 0, 0, 144, 2, '#ffffff'); R(x, 0, 8, 144, 1, '#b4c4dc'); R(x, 0, 9, 144, 13, '#cfe2f2'); R(x, 0, 9, 144, 1, '#ffffff'); R(x, 0, 19, 144, 3, '#7d8cae');
      for (let i = 0; i < 144; i += 16) { R(x, i, 10, 1, 9, '#9ab4c4'); for (let t = 0; t < 5; t++) P(x, i + 4 + t, 11 + t, '#f4feff'); } for (const cx of [24, 72, 120]) pball(x, cx, 15, 3);
      R(x, 38, 0, 18, 8, K); R(x, 39, 1, 16, 6, '#c9d2e4'); R(x, 40, 2, 7, 2, '#58d878'); R(x, 49, 2, 5, 4, '#7d869e'); R(x, 88, 1, 6, 6, '#f0a038'); R(x, 89, 0, 4, 1, '#e8ecf4'); R(x, 98, 2, 5, 5, '#58c8f0'); return outline(c); };
  for (let j = 0; j < SHH; j++) for (let i = 0; i < SW; i++) { map[I(SX + i, SY + j)] = INDOOR; solid[I(SX + i, SY + j)] = j < 2 || j === 3 || (j === 2 && (i < 1 || i > 9)) || ((i === 0 || i === 10) && j >= 5) ? 1 : 0; }
  objs.push({ img: mkShopCounter(), x: (SX + 1) * 16 - 1, y: (SY + 3) * 16 - 7, by: (SY + 3) * 16 + 15 });
  // le présentoir du Statator : un socle d'or, l'objet qui flotte, des étincelles qui tournent (8 images)
  C.standImg = [...Array(8)].map((_, k) => { const [c, x] = mk(26, 38), b = [0, -1, -2, -2, -1, 0, 1, 1][k], S = [[2, 6], [8, 1], [18, 1], [23, 7], [22, 15], [17, 20], [8, 20], [3, 15]];
    R(x, 4, 34, 18, 3, '#7a4c0c'); R(x, 4, 33, 18, 2, '#f2c848'); R(x, 6, 25, 14, 8, '#c98a18'); R(x, 6, 25, 3, 8, '#f8dc78'); R(x, 17, 25, 3, 8, '#9a640e'); R(x, 4, 22, 18, 3, '#f8dc78'); R(x, 4, 24, 18, 1, '#9a640e'); R(x, 12, 27, 2, 5, '#ffffff'); R(x, 11, 28, 4, 1, '#ffffff'); R(x, 10, 29, 6, 1, '#ffffff');
    const y = 11 + b; disc(x, 13, y, 7, '#12402a'); disc(x, 13, y, 6, '#1f8a4c'); disc(x, 13, y, 5, '#3fc878'); R(x, 9, y - 4, 3, 1, '#d8ffe4'); R(x, 9, y - 3, 1, 2, '#d8ffe4'); for (let j = 0; j < 4; j++) R(x, 13 - j, y - 4 + j, 1 + j * 2, 1, '#ffffff'); R(x, 12, y, 3, 5, '#ffffff'); R(x, 12, y + 4, 3, 1, '#ffd84a');
    for (let j = 0; j < 8; j += 4) { const [u, v] = S[(k + j) % 8]; R(x, u, v - 1, 1, 3, '#ffe98a'); R(x, u - 1, v, 3, 1, '#ffe98a'); P(x, u, v, '#ffffff'); } return c; });
  C.shopRoom = { img: mkShopRoom(), px: SX * 16 - 1, py: SY * 16 - 1, x0: SX, x1: SX + SW - 1, mat: [SX + 5, SY + 7], door: MART.door, out: MART.out, clerks: [[SX + 2, SY + 2], [SX + 5, SY + 2], [SX + 8, SY + 2]] };
  /* ===================== l'Antre de Cristal : un labyrinthe de quartz. Deux chemins partent du hall d'entrée, se rejoignent dans la grande salle,
     puis une porte étroite mène à la salle du fond, où la Team Pflicht retient Méga-Latios. Les éclats au sol sont les « hautes herbes » de la grotte. ===================== */
  const VX = 2, VY = 76, VW = 34, VH = 22, SHARD = C.SHARD = 10, vg = [];
  for (let j = 0; j < VH; j++) vg.push(new Array(VW).fill('#'));
  const carve = (x0, y0, x1, y1, ch = '.') => { for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) vg[j][i] = ch; };
  carve(13, 2, 21, 5); carve(17, 6, 17, 7); carve(12, 8, 22, 12); carve(3, 3, 8, 7); carve(25, 3, 30, 7); carve(5, 8, 5, 14); carve(6, 10, 11, 10); carve(28, 8, 28, 14); carve(23, 10, 27, 10);
  carve(3, 15, 7, 20); carve(26, 15, 30, 20); carve(14, 16, 20, 20); carve(8, 18, 13, 18); carve(21, 18, 25, 18); carve(17, 21, 17, 21); carve(17, 13, 17, 15); carve(6, 12, 6, 12); carve(27, 12, 27, 12);
  carve(4, 4, 7, 6, 'g'); carve(26, 4, 29, 6, 'g'); carve(4, 16, 6, 19, 'g'); carve(27, 16, 29, 19, 'g'); carve(14, 9, 20, 11, 'g');
  const vF = (i, j) => j >= 0 && j < VH && i >= 0 && i < VW && vg[j][i] !== '#';
  const mkCave = () => { const [c, x] = mk(VW * 16, VH * 16 + 6); R(x, 0, 0, VW * 16, VH * 16 + 6, '#17132e');
    for (let j = 0; j < VH; j++) for (let i = 0; i < VW; i++) { const X = i * 16, Y = j * 16, v = hash(i, j, 301);
      if (vF(i, j)) { const deep = j <= 5 && i >= 13 && i <= 21, A = deep ? ['#5d5aa6', '#5653a0', '#4a4790', '#7f7cc8'] : ['#4c4684', '#474180', '#3d3772', '#625ca0'];
        R(x, X, Y, 16, 16, v < 0.5 ? A[0] : A[1]); R(x, X, Y + 15, 16, 1, A[2]); R(x, X + 15, Y, 1, 16, A[2]); P(x, X + 1, Y + 1, A[3]);
        if (v > 0.7) { P(x, X + 5, Y + 9, A[2]); P(x, X + 10, Y + 4, A[2]); P(x, X + 11, Y + 4, A[2]); } if (v < 0.12) P(x, X + 8, Y + 7, '#9fe0ff');
        if (vg[j][i] === 'g') for (let k = 0; k < 5; k++) { const px = X + 2 + ((hash(i * 7 + k, j, 311) * 12) | 0), py = Y + 4 + ((hash(i, j * 7 + k, 312) * 10) | 0); R(x, px, py - 2, 1, 3, '#9fe0ff'); P(x, px - 1, py, '#5ab0e8'); P(x, px + 1, py, '#5ab0e8'); P(x, px, py - 3, '#ffffff'); }
        if (!vF(i, j - 1)) { x.globalAlpha = 0.4; R(x, X, Y, 16, 3, '#17132e'); x.globalAlpha = 1; } }
      else if (vF(i, j + 1)) {   // la face d'un mur de quartz, vue de devant
        R(x, X, Y, 16, 16, '#3f6fc0'); R(x, X, Y, 16, 4, '#8fd4f8'); R(x, X, Y + 4, 16, 5, '#5f9fe0'); R(x, X, Y + 13, 16, 3, '#2a4a98'); R(x, X, Y, 16, 1, '#e6fbff');
        for (let p = 0; p < 16; p++) { const f = hash(X + p, j, 321); if (f > 0.78) R(x, X + p, Y + 1, 1, 14, f > 0.9 ? '#c8f6ff' : '#2f58a8'); } }
      else {   // le dessus d'un mur : roche sombre
        R(x, X, Y, 16, 16, v < 0.5 ? '#231d48' : '#1f1a42'); if (v > 0.6) { P(x, X + 4, Y + 6, '#2f2860'); P(x, X + 11, Y + 10, '#2f2860'); }
        if (vF(i, j - 1)) R(x, X, Y, 16, 2, '#3a3470'); if (vF(i - 1, j)) R(x, X, Y, 2, 16, '#3a3470'); if (vF(i + 1, j)) R(x, X + 14, Y, 2, 16, '#3a3470'); } }
    for (let j = 1; j < VH - 1; j++) for (let i = 0; i < VW; i++) if (!vF(i, j) && !vF(i, j + 1) && !vF(i, j - 1) && hash(i, j, 331) > 0.78) quartz(x, i * 16 + 8, j * 16 + 14, 8 + ((hash(i, j, 332) * 8) | 0), 5);
    { const cx = 17 * 16 + 8, cy = 3 * 16 + 12; for (let a = 0; a < 90; a++) { const an = a / 90 * Math.PI * 2; P(x, cx + Math.cos(an) * 34, cy + Math.sin(an) * 18, a % 3 ? '#9fe0ff' : '#ffffff'); if (a % 2) P(x, cx + Math.cos(an) * 26, cy + Math.sin(an) * 13, '#7fb0f0'); } }   // le cercle de quartz où dort le gardien
    for (const i of [15, 19]) { R(x, i * 16 + 2, 15 * 16 + 3, 12, 10, K); R(x, i * 16 + 3, 15 * 16 + 4, 10, 8, '#e6fbff'); R(x, i * 16 + 5, 15 * 16 + 6, 6, 1, '#3f6fc0'); R(x, i * 16 + 5, 15 * 16 + 8, 6, 1, '#3f6fc0'); R(x, i * 16 + 5, 15 * 16 + 10, 4, 1, '#3f6fc0'); }   // deux plaques gravées
    { const X = 17 * 16, Y = 7 * 16; R(x, X + 2, Y + 3, 12, 10, '#2a4a98'); R(x, X + 3, Y + 4, 10, 8, '#7fdcff'); R(x, X + 3, Y + 4, 10, 1, '#e6fbff'); R(x, X + 6, Y + 7, 4, 2, '#ffffff'); }   // la dalle du raccourci
    { const X = 17 * 16, Y = 21 * 16; R(x, X + 1, Y + 2, 14, 14, '#8fd4f8'); R(x, X + 1, Y + 2, 14, 1, '#e6fbff'); R(x, X + 3, Y + 8, 10, 8, '#e6fbff'); }   // la lumière de la sortie
    return c; };
  for (let j = 0; j < VH; j++) for (let i = 0; i < VW; i++) { const f = vg[j][i]; map[I(VX + i, VY + j)] = f === 'g' ? SHARD : INDOOR; solid[I(VX + i, VY + j)] = f === '#' ? 1 : 0; }
  const vAbs = (i, j) => [VX + i, VY + j];
  C.cave = { img: mkCave(), px: VX * 16, py: VY * 16, x0: VX, x1: VX + VW - 1, y0: VY, y1: VY + VH - 1, mat: vAbs(17, 21), door: [67, 8], out: [67, 9], boss: vAbs(17, 3), gate: vAbs(17, 13), plate: vAbs(17, 7), tA: vAbs(6, 12), tB: vAbs(27, 12), tC: vAbs(18, 8), gateImg: QGATE, barrier: [[66, 19], [67, 19], [68, 19]], grid: vg };
  C.signs.push({ x: VX + 15, y: VY + 15, txt: ['Gravé dans le quartz : Deux chemins, une seule salle. Les éclats au sol bougent... des Pokémon y vivent.'] }, { x: VX + 19, y: VY + 15, txt: ['Gravé dans le quartz : Un dragon bleu garde l\'Éther des îles. (Dessous, à la craie violette : « Plus maintenant. Signé : la Team Pflicht. »)'] });
  /* ===================== l'Arène des Foudres : quatre salles autour d'une grande dynamo. Des arcs bleus et des arcs jaunes ferment les passages,
     jamais ensemble : un interrupteur magnétique les inverse. Trois paratonnerres à charger font tomber le rideau d'éclairs de K6. ===================== */
  const KX = 42, KY = 76, KW = 19, KG = ['###################', '###################', '########...########', '########...########', '########FFF########', '##...............##', '##...............##', '##...............##', '###B###########Y###',
    '#......#####......#', '#......#####......#', '#......#####......#', '#......#####......#', '#......#####......#', '#......#####......#', '###Y###########B###', '#.................#', '#.................#', '#.................#', '#########M#########'], KH = KG.length;
  const kF = (i, j) => j >= 0 && j < KH && i >= 0 && i < KW && KG[j][i] !== '#';
  const K_SW = [[5, 8, 5], [13, 8, 5], [9, 15, -3]], K_RODS = [[1, 14], [17, 14], [9, 6]];   // les trois interrupteurs (colonne, ligne, hauteur du boîtier sur le mur) et les trois paratonnerres
  const mkArena2 = () => { const [c, x] = mk(KW * 16, KH * 16 + 6); R(x, 0, 0, KW * 16, KH * 16 + 6, '#14162a');
    for (let j = 0; j < KH; j++) for (let i = 0; i < KW; i++) { const X = i * 16, Y = j * 16, v = hash(i, j, 401), ch = KG[j][i];
      if (kF(i, j)) { const A = j <= 3 ? ['#6f7194', '#696b8e', '#585a7e', '#9092b8'] : ['#4a5270', '#454c68', '#383e58', '#66709a'];
        R(x, X, Y, 16, 16, v < 0.5 ? A[0] : A[1]); R(x, X, Y + 15, 16, 1, A[2]); R(x, X + 15, Y, 1, 16, A[2]); P(x, X + 1, Y + 1, A[3]); P(x, X + 13, Y + 13, A[2]); if (v > 0.72) { P(x, X + 4, Y + 10, A[2]); P(x, X + 5, Y + 10, A[2]); }
        if (ch === 'B' || ch === 'Y') { const col = ch === 'B' ? '#4aa8ff' : '#ffd84a'; R(x, X, Y, 16, 16, '#2c3048'); R(x, X, Y, 16, 1, '#1c1e30'); R(x, X, Y + 15, 16, 1, '#1c1e30'); for (let p = 2; p < 14; p += 4) { R(x, X + p, Y + 6, 2, 1, col); R(x, X + p + 1, Y + 7, 2, 1, col); R(x, X + p, Y + 8, 2, 1, col); } }
        if (ch === 'F') { R(x, X, Y, 16, 16, '#3a3c5a'); R(x, X, Y + 6, 16, 4, K); R(x, X, Y + 7, 16, 2, '#ffd84a'); for (let p = 1; p < 16; p += 4) R(x, X + p, Y + 7, 2, 2, K); }
        if (ch === 'M') { R(x, X + 1, Y + 2, 14, 14, '#c9cee0'); R(x, X + 1, Y + 2, 14, 1, '#ffffff'); R(x, X + 3, Y + 8, 10, 8, '#ffffff'); }
        if (!kF(i, j - 1)) { x.globalAlpha = 0.35; R(x, X, Y, 16, 3, '#14162a'); x.globalAlpha = 1; } }
      else if (kF(i, j + 1)) {   // une cloison d'acier, vue de devant
        if (j > 0 && !kF(i, j - 1)) { const y0 = Y - 8; R(x, X, y0, 16, 24, '#6c7696'); R(x, X, y0, 16, 2, '#aab4d0'); R(x, X, y0 + 2, 16, 1, '#8c96b6'); R(x, X, Y + 12, 16, 4, '#474e6a'); R(x, X, Y + 11, 16, 1, '#ffd84a'); R(x, X + 15, y0, 1, 24, '#565e7c'); for (const px of [3, 11]) { P(x, X + px, y0 + 5, '#aab4d0'); P(x, X + px, y0 + 6, '#474e6a'); } }
        else { R(x, X, Y, 16, 5, '#2c3048'); R(x, X, Y, 16, 1, '#454c68'); R(x, X, Y + 5, 16, 11, '#6c7696'); R(x, X, Y + 5, 16, 1, '#aab4d0'); R(x, X, Y + 13, 16, 3, '#474e6a'); R(x, X, Y + 12, 16, 1, '#ffd84a'); R(x, X + 15, Y + 5, 1, 11, '#565e7c'); } }
      else { R(x, X, Y, 16, 16, v < 0.5 ? '#23263c' : '#202338'); if (v > 0.6) R(x, X + 3, Y + 7, 10, 1, '#2c3048'); if (kF(i, j - 1)) R(x, X, Y, 16, 2, '#33384e'); if (kF(i - 1, j)) R(x, X, Y, 2, 16, '#33384e'); if (kF(i + 1, j)) R(x, X + 14, Y, 2, 16, '#33384e'); } }
    // les bornes de chaque passage, de la couleur de son arc
    for (let j = 0; j < KH; j++) for (let i = 0; i < KW; i++) { const ch = KG[j][i]; if (ch !== 'B' && ch !== 'Y') continue; const X = i * 16, Y = j * 16, col = ch === 'B' ? '#4aa8ff' : '#ffd84a', li = ch === 'B' ? '#bfe4ff' : '#fff6b0';
      for (const ex of [X - 4, X + 16]) { R(x, ex, Y + 1, 4, 15, K); R(x, ex + 1, Y + 2, 2, 13, col); R(x, ex + 1, Y + 2, 2, 2, li); } }
    for (const ex of [8 * 16 - 4, 11 * 16]) { R(x, ex, 4 * 16 - 10, 4, 26, K); R(x, ex + 1, 4 * 16 - 9, 2, 24, '#ffd84a'); R(x, ex + 1, 4 * 16 - 9, 2, 2, '#ffffff'); }   // les deux bornes du rideau de K6
    // les boîtiers des interrupteurs, deux plaques gravées dans le hall
    for (const [i, j, o] of K_SW) { const X = i * 16, Y = j * 16 + o; R(x, X + 1, Y - 1, 14, 11, K); R(x, X + 2, Y, 12, 9, '#dfe4f2'); R(x, X + 2, Y, 12, 1, '#ffffff'); R(x, X + 4, Y + 6, 8, 1, '#8a90a8'); R(x, X + 3, Y + 1, 3, 3, '#1f3a66'); R(x, X + 10, Y + 1, 3, 3, '#6a5a18'); }
    for (const i of [7, 11]) { const X = i * 16, Y = 15 * 16 - 3; R(x, X + 2, Y, 12, 10, K); R(x, X + 3, Y + 1, 10, 8, '#ffe98a'); R(x, X + 5, Y + 3, 6, 1, '#8a6a10'); R(x, X + 5, Y + 5, 6, 1, '#8a6a10'); R(x, X + 5, Y + 7, 4, 1, '#8a6a10'); }
    // la grande dynamo, vue de dessus : grilles, couronne de cuivre, rayons, cœur doré
    { const cx = 152, cy = 186; R(x, 114, 132, 76, 98, '#2c3048'); R(x, 114, 132, 76, 1, '#454c68'); R(x, 114, 229, 76, 1, '#1c1e30'); for (const [px, py] of [[118, 136], [185, 136], [118, 225], [185, 225]]) { disc(x, px, py, 2, '#8a92b0'); P(x, px - 1, py - 1, '#dfe4f2'); }
      R(x, 132, 136, 40, 14, K); R(x, 133, 137, 38, 12, '#565e7c'); for (let p = 0; p < 9; p++) R(x, 135 + p * 4, 139, 2, 8, '#23263c');
      disc(x, cx, cy, 33, K); disc(x, cx, cy, 32, '#7a84a4'); disc(x, cx, cy, 29, '#4a5270'); disc(x, cx, cy, 26, '#a86428'); disc(x, cx, cy, 25, '#d08840'); disc(x, cx, cy, 22, '#f0b060'); for (let a = 0; a < 28; a++) { const an = a / 28 * Math.PI * 2; R(x, Math.round(cx + Math.cos(an) * 23.5) - 1, Math.round(cy + Math.sin(an) * 23.5) - 1, 2, 2, '#a86428'); }
      disc(x, cx, cy, 19, K); disc(x, cx, cy, 18, '#383e58'); for (let a = 0; a < 8; a++) { const an = a / 8 * Math.PI * 2 + 0.39; for (let r = 9; r < 18; r++) P(x, Math.round(cx + Math.cos(an) * r), Math.round(cy + Math.sin(an) * r), '#8a92b0'); }
      disc(x, cx, cy, 9, K); disc(x, cx, cy, 8, '#ffd84a'); disc(x, cx, cy, 5, '#fff6b0'); zap(x, cx - 3, cy - 4, K);
      R(x, 114, cy - 3, 5, 6, K); R(x, 114, cy - 2, 4, 4, '#4aa8ff'); R(x, 185, cy - 3, 5, 6, K); R(x, 186, cy - 2, 4, 4, '#ffd84a'); }
    // le blason de K6 sur le mur du fond, et son tapis jaune
    disc(x, 152, 17, 9, K); disc(x, 152, 17, 8, '#ffd84a'); disc(x, 152, 15, 6, '#ffe98a'); zap(x, 149, 13, K);
    R(x, 9 * 16 + 2, 32, 12, 32, '#c89a18'); R(x, 9 * 16 + 3, 32, 10, 32, '#ffd84a'); R(x, 9 * 16 + 4, 32, 1, 32, '#fff6b0'); R(x, 9 * 16 + 11, 32, 1, 32, '#c89a18');
    return c; };
  const mkRodIn = on => { const [c, x] = mk(14, 34); R(x, 2, 29, 10, 4, '#33384c'); R(x, 3, 27, 8, 3, '#8a92b0'); R(x, 3, 27, 8, 1, '#c9cee0'); R(x, 6, 7, 2, 21, '#c9cee0'); R(x, 7, 7, 1, 21, '#8a90a8'); for (const y of [12, 18, 24]) { R(x, 4, y, 6, 2, on ? '#ffd84a' : '#d08840'); R(x, 4, y, 6, 1, on ? '#fff6b0' : '#f0b060'); } disc(x, 7, 4, 3, on ? '#ffd84a' : '#6c7696'); disc(x, 7, 4, 2, on ? '#fff6b0' : '#8c96b6'); P(x, 6, 3, '#ffffff'); return outline(c); };
  for (let j = 0; j < KH; j++) for (let i = 0; i < KW; i++) { map[I(KX + i, KY + j)] = INDOOR; solid[I(KX + i, KY + j)] = KG[j][i] === '#' ? 1 : 0; }
  for (const [i, j] of K_RODS) solid[I(KX + i, KY + j)] = 1;
  const kAbs = (i, j) => [KX + i, KY + j];
  C.arena2 = { img: mkArena2(), px: KX * 16, py: KY * 16, x0: KX, x1: KX + KW - 1, y0: KY, y1: KY + KH - 1, mat: kAbs(9, 19), door: GYM2.door, out: GYM2.out, k6: kAbs(9, 2), blue: [kAbs(3, 8), kAbs(15, 15)], yellow: [kAbs(15, 8), kAbs(3, 15)], curtain: [kAbs(8, 4), kAbs(9, 4), kAbs(10, 4)],
    sw: K_SW.map(([i, j, o]) => [KX + i, KY + j, o]), rods: K_RODS.map(([i, j]) => kAbs(i, j)), t: [kAbs(2, 13), kAbs(16, 13), kAbs(8, 6)], rodImg: [mkRodIn(false), mkRodIn(true)], core: [KX * 16 + 152, KY * 16 + 186], grid: KG };
  C.signs.push({ x: KX + 7, y: KY + 15, txt: ['Arène des Foudres, règle n° 1 : les arcs BLEUS et les arcs JAUNES ne brillent jamais ensemble.', 'Un interrupteur magnétique les inverse. Il y en a un par salle. Celui du hall est juste à droite.'] },
    { x: KX + 11, y: KY + 15, txt: ['Arène des Foudres, règle n° 2 : trois paratonnerres, trois gardiens. Bats un gardien, puis abaisse la manette de son paratonnerre.', 'Quand les trois brillent, le rideau d\'éclairs de K6 tombe. Signé : K6. Enfin, je crois que c\'est moi.'] });
  /* ===================== la Grotte des Brumes : trois étages reliés par des cascades. Une Pierre des Marées les inverse toutes : elles remontent,
     et un nuage emporte le dresseur vers le haut. Deux Perles de Brume à réveiller ouvrent la Porte d'Écume ; derrière, le bassin où la Team Pflicht retient Méga-Latias. ===================== */
  const flow = C.flow = new Uint8Array(MW * MH), slick = C.slick = new Uint8Array(MW * MH); for (let i = 0; i < map.length; i++) if (map[i] === ICE) slick[i] = 1; else if (map[i] === CLIFF) solid[i] = 1;   // courants (1 à 4 : sens fixe ; 5 : cascade, selon la marée) et sol mouillé
  const BX = 64, BY = 77, BW = 33, BH = 22, bg = [];
  for (let j = 0; j < BH; j++) bg.push(new Array(BW).fill('#'));
  const bcarve = (x0, y0, x1, y1, ch = '.') => { for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) bg[j][i] = ch; };
  bcarve(12, 1, 20, 2, '~'); bcarve(12, 3, 20, 3); bg[2][16] = 'k'; bg[4][16] = 'D'; bcarve(2, 5, 30, 7); bcarve(5, 8, 5, 10, 'c'); bcarve(27, 8, 27, 10, 'c');
  bcarve(2, 11, 11, 13); bcarve(21, 11, 30, 13); bcarve(12, 11, 20, 13, '~'); bcarve(16, 8, 16, 16, 'v'); bcarve(8, 14, 8, 16, 'c'); bcarve(24, 14, 24, 16, 'c');
  bcarve(2, 17, 18, 20); bcarve(21, 17, 30, 20); bg[21][10] = 'M';
  bcarve(12, 18, 17, 20, 'g'); bcarve(10, 11, 11, 13, 'g'); bcarve(29, 11, 30, 13, 'g'); bcarve(19, 5, 24, 6, 'g'); bcarve(26, 19, 30, 20, 'g');   // la brume où vivent les Pokémon sauvages
  const bF = (i, j) => j >= 0 && j < BH && i >= 0 && i < BW && bg[j][i] !== '#', bW = (i, j) => bF(i, j) && '~cvk'.includes(bg[j][i]);
  const B_ST = [[6, 17], [10, 5], [22, 17]], B_PE = [[3, 5], [29, 17]];   // les trois Pierres des Marées, les deux Perles de Brume
  const mkCave2 = () => { const [c, x] = mk(BW * 16, BH * 16 + 6); R(x, 0, 0, BW * 16, BH * 16 + 6, '#0e1c2c');
    for (let j = 0; j < BH; j++) for (let i = 0; i < BW; i++) { const X = i * 16, Y = j * 16, v = hash(i, j, 501), ch = bg[j][i];
      if (bW(i, j)) { const deep = ch === '~' || ch === 'k'; R(x, X, Y, 16, 16, deep ? '#2c64b8' : '#4a94e8');
        for (let k = 0; k < 2; k++) { const px = X + 2 + ((hash(i, j, 510 + k) * 9) | 0), py = Y + 4 + k * 7; R(x, px, py, 4, 1, deep ? '#4a86dc' : '#8cc8ff'); R(x, px + 4, py + 1, 2, 1, deep ? '#4a86dc' : '#8cc8ff'); }
        if (!bW(i, j - 1)) { R(x, X, Y, 16, 4, '#1c3c70'); R(x, X, Y + 4, 16, 1, '#7fb8f0'); }
        if (!bW(i - 1, j)) { R(x, X, Y, 2, 16, '#1c3c70'); R(x, X + 2, Y, 1, 16, '#7fb8f0'); } if (!bW(i + 1, j)) { R(x, X + 14, Y, 2, 16, '#1c3c70'); R(x, X + 13, Y, 1, 16, '#7fb8f0'); }
        if (!bW(i, j + 1) && bF(i, j + 1)) { R(x, X, Y + 13, 16, 3, '#e6f6ff'); for (let p = 0; p < 16; p += 3) P(x, X + p, Y + 12, '#ffffff'); } }   // l'écume, là où l'eau rejoint le sol
      else if (bF(i, j)) { const A = j <= 4 ? ['#4f86a8', '#4a80a2', '#3a6a8a', '#7ab0cc'] : ['#3e6a84', '#3a6480', '#2e5068', '#5a8aa4'];
        R(x, X, Y, 16, 16, v < 0.5 ? A[0] : A[1]); R(x, X, Y + 15, 16, 1, A[2]); R(x, X + 15, Y, 1, 16, A[2]); P(x, X + 1, Y + 1, A[3]);
        if (v > 0.7) { P(x, X + 5, Y + 9, A[2]); P(x, X + 10, Y + 4, A[2]); P(x, X + 11, Y + 4, A[2]); } if (v < 0.14) { R(x, X + 6, Y + 8, 4, 1, '#7fb8f0'); R(x, X + 5, Y + 9, 6, 1, '#5a9ad8'); }   // une flaque
        if (ch === 'g') for (let k = 0; k < 4; k++) { const px = X + 3 + ((hash(i * 7 + k, j, 511) * 10) | 0), py = Y + 4 + ((hash(i, j * 7 + k, 512) * 9) | 0); R(x, px - 2, py, 5, 1, '#9fd0e4'); R(x, px - 1, py - 1, 3, 1, '#d8f0fa'); }
        if (ch === 'M') { R(x, X + 1, Y + 2, 14, 14, '#8fd4f8'); R(x, X + 1, Y + 2, 14, 1, '#e6fbff'); R(x, X + 3, Y + 8, 10, 8, '#e6fbff'); }
        if (ch === 'D') { R(x, X, Y, 16, 16, '#2a4a66'); R(x, X, Y, 16, 1, '#1c3c58'); R(x, X + 2, Y + 6, 12, 1, '#3f6a8c'); R(x, X + 2, Y + 10, 12, 1, '#3f6a8c'); }
        if (!bF(i, j - 1)) { x.globalAlpha = 0.4; R(x, X, Y, 16, 3, '#0e1c2c'); x.globalAlpha = 1; } }
      else if (bF(i, j + 1)) {   // la face d'un mur : de la roche mouillée, des filets d'eau
        R(x, X, Y, 16, 16, '#2a5a80'); R(x, X, Y, 16, 4, '#6aa6c8'); R(x, X, Y + 4, 16, 5, '#3f7aa0'); R(x, X, Y + 13, 16, 3, '#1c3c58'); R(x, X, Y, 16, 1, '#bfe4f0');
        for (let p = 0; p < 16; p++) { const q = hash(X + p, j, 521); if (q > 0.8) R(x, X + p, Y + 1, 1, 14, q > 0.92 ? '#bfe4ff' : '#22486a'); } }
      else { R(x, X, Y, 16, 16, v < 0.5 ? '#16283a' : '#132434'); if (v > 0.6) { P(x, X + 4, Y + 6, '#20384e'); P(x, X + 11, Y + 10, '#20384e'); }
        if (bF(i, j - 1)) R(x, X, Y, 16, 2, '#2a4a66'); if (bF(i - 1, j)) R(x, X, Y, 2, 16, '#2a4a66'); if (bF(i + 1, j)) R(x, X + 14, Y, 2, 16, '#2a4a66'); } }
    for (const i of [3, 13]) { const X = i * 16, Y = 16 * 16; R(x, X + 2, Y + 3, 12, 10, K); R(x, X + 3, Y + 4, 10, 8, '#e6fbff'); R(x, X + 5, Y + 6, 6, 1, '#2a5a80'); R(x, X + 5, Y + 8, 6, 1, '#2a5a80'); R(x, X + 5, Y + 10, 4, 1, '#2a5a80'); }   // deux plaques gravées
    for (const ex of [16 * 16 - 4, 17 * 16]) { R(x, ex, 4 * 16 - 9, 4, 25, K); R(x, ex + 1, 4 * 16 - 8, 2, 23, '#8cc8ff'); R(x, ex + 1, 4 * 16 - 8, 2, 2, '#ffffff'); }   // les montants de la Porte d'Écume
    return c; };
  const mkTide = up => { const [c, x] = mk(14, 23); R(x, 2, 18, 10, 4, '#2a4a66'); R(x, 3, 16, 8, 3, '#5a8aa4'); R(x, 3, 16, 8, 1, '#9fd0e4'); R(x, 5, 11, 4, 6, '#6aa6c8'); R(x, 5, 11, 1, 6, '#bfe4f0'); R(x, 8, 11, 1, 6, '#3f7aa0');
    disc(x, 7, 6, 6, up ? '#8a4ac8' : '#1f5aa8'); disc(x, 7, 6, 5, up ? '#c89af8' : '#6ab4f8'); P(x, 4, 3, '#ffffff'); P(x, 5, 3, '#ffffff');
    for (const [px, py] of up ? [[7, 3], [6, 4], [7, 4], [8, 4], [5, 5], [7, 5], [9, 5], [7, 6], [7, 7], [7, 8], [7, 9]] : [[7, 3], [7, 4], [7, 5], [7, 6], [5, 7], [7, 7], [9, 7], [6, 8], [7, 8], [8, 8], [7, 9]]) P(x, px, py, K); return outline(c); };   // la flèche dit le sens des cascades
  const mkPearl = on => { const [c, x] = mk(14, 20); R(x, 1, 15, 12, 4, '#2a4a66'); R(x, 2, 13, 10, 3, '#5a8aa4'); R(x, 2, 13, 10, 1, '#9fd0e4'); ell(x, 7, 11, 6, 3, '#d888b0'); ell(x, 7, 10, 5, 2, '#ffc8e0');
    disc(x, 7, 6, 4, on ? '#bfeeff' : '#5a6884'); disc(x, 7, 6, 3, on ? '#f2fdff' : '#7c8aa6'); P(x, 5, 4, on ? '#ffffff' : '#a8b4cc'); P(x, 6, 4, on ? '#ffffff' : '#a8b4cc'); return outline(c); };
  for (let j = 0; j < BH; j++) for (let i = 0; i < BW; i++) { const ch = bg[j][i], p = I(BX + i, BY + j); map[p] = ch === 'g' ? SHARD : INDOOR; solid[p] = ch === '#' || ch === '~' || ch === 'D' ? 1 : 0; flow[p] = ch === 'c' ? 5 : ch === 'v' ? 1 : 0; }
  for (const [i, j] of B_ST.concat(B_PE)) solid[I(BX + i, BY + j)] = 1;
  const bAbs = (i, j) => [BX + i, BY + j];
  C.cave2 = { img: mkCave2(), px: BX * 16, py: BY * 16, x0: BX, x1: BX + BW - 1, y0: BY, y1: BY + BH - 1, mat: bAbs(10, 21), door: GROT.door, out: GROT.out, boss: bAbs(16, 2), gate: bAbs(16, 4), stones: B_ST.map(([i, j]) => bAbs(i, j)), pearls: B_PE.map(([i, j]) => bAbs(i, j)),
    t: [bAbs(6, 11), bAbs(6, 5), bAbs(28, 17)], tideImg: [mkTide(false), mkTide(true)], pearlImg: [mkPearl(false), mkPearl(true)], grid: bg };
  C.signs.push({ x: BX + 3, y: BY + 16, txt: ['Gravé dans la roche : Ici, l\'eau obéit à la lune. Touche une Pierre des Marées, et toutes les cascades s\'inversent : elles remontent !', 'Une cascade qui monte t\'emporte en haut, sur un nuage. Une cascade qui descend te ramène en bas.'] },
    { x: BX + 13, y: BY + 16, txt: ['Gravé dans la roche : Deux Perles de Brume dorment dans la grotte. Réveille-les toutes les deux, et la Porte d\'Écume s\'ouvrira.', 'La grande chute du milieu descend toujours. C\'est le chemin du retour.'] });
  /* ===================== l'Arène des Flots : un pont de bois sec, puis un grand sol mouillé où l'on glisse tout droit jusqu'au prochain obstacle
     (une bouée, un nageur, un mur). Tout en haut, la porte de Toji, son bassin, et Owen qui pêche. ===================== */
  const TX = 70, TY = 58, TW = 21, T_OBS = [[15, 12], [10, 12], [17, 5], [7, 13], [9, 9], [16, 12], [5, 6], [16, 10], [13, 5]], T_TR = [[4, 8], [14, 11]], TG = [];
  for (let j = 0; j < 18; j++) { const row = []; for (let i = 0; i < TW; i++) row.push(j === 17 ? (i === 10 ? 'M' : '#') : j >= 14 ? (i >= 1 && i <= 19 ? '.' : '#') : j >= 5 ? (i >= 1 && i <= 19 ? 's' : '#') : j === 4 ? (i === 10 ? '.' : '#') : j >= 1 ? (i >= 6 && i <= 14 ? '.' : '#') : '#'); TG.push(row); }
  for (const [i, j] of T_OBS) TG[j][i] = 'o'; for (const [i, j] of T_TR) TG[j][i] = 't'; for (const [i, j] of [[6, 1], [7, 1], [13, 1], [14, 1], [6, 2], [14, 2]]) TG[j][i] = '~';
  const TH = TG.length, tF = (i, j) => j >= 0 && j < TH && i >= 0 && i < TW && TG[j][i] !== '#', tW = (i, j) => tF(i, j) && TG[j][i] === '~';
  const mkArena3 = () => { const [c, x] = mk(TW * 16, TH * 16 + 6); R(x, 0, 0, TW * 16, TH * 16 + 6, '#10243c');
    for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) { const X = i * 16, Y = j * 16, v = hash(i, j, 601), ch = TG[j][i];
      if (tW(i, j)) { R(x, X, Y, 16, 16, '#3f9cf0'); for (let k = 0; k < 2; k++) { const px = X + 2 + ((hash(i, j, 610 + k) * 9) | 0), py = Y + 4 + k * 7; R(x, px, py, 4, 1, '#9fd8ff'); R(x, px + 4, py + 1, 2, 1, '#9fd8ff'); }
        if (!tW(i, j - 1)) { R(x, X, Y, 16, 3, '#1f5aa8'); R(x, X, Y + 3, 16, 1, '#bfe4ff'); } if (!tW(i - 1, j)) R(x, X, Y, 2, 16, '#dfe8f2'); if (!tW(i + 1, j)) R(x, X + 14, Y, 2, 16, '#dfe8f2'); if (!tW(i, j + 1)) { R(x, X, Y + 13, 16, 3, '#dfe8f2'); R(x, X, Y + 13, 16, 1, '#ffffff'); } }
      else if (tF(i, j)) {
        if (ch === 's' || ch === 'o' || ch === 't') { R(x, X, Y, 16, 16, (i + j) & 1 ? '#a4dcf6' : '#b4e4fa'); R(x, X, Y + 15, 16, 1, '#7cc0e8'); R(x, X + 15, Y, 1, 16, '#7cc0e8'); R(x, X, Y, 16, 1, '#d8f4ff');   // une dalle mouillée, qui brille
          for (let p = 0; p < 4; p++) P(x, X + 3 + p, Y + 6 - p, '#ffffff'); if (v > 0.5) for (let p = 0; p < 3; p++) P(x, X + 9 + p, Y + 12 - p, '#eafaff'); if (v < 0.2) { R(x, X + 5, Y + 9, 5, 1, '#7cc0e8'); R(x, X + 4, Y + 10, 7, 1, '#8cd0f0'); }
          if (ch === 't') { R(x, X + 1, Y + 3, 14, 11, '#e8483c'); for (let p = 2; p < 15; p += 4) R(x, X + p, Y + 3, 2, 11, '#ffffff'); R(x, X + 1, Y + 3, 14, 1, '#ffb0a8'); R(x, X + 1, Y + 13, 14, 1, '#a82828'); } }   // la serviette d'un nageur
        else if (j >= 14) { R(x, X, Y, 16, 16, v < 0.5 ? '#c89a5c' : '#c29456'); R(x, X, Y + 7, 16, 1, '#a07840'); R(x, X, Y + 15, 16, 1, '#a07840'); R(x, X, Y, 16, 1, '#deb478'); R(x, X, Y + 8, 16, 1, '#deb478'); R(x, X + ((i * 5) % 11) + 2, Y, 1, 7, '#a07840'); R(x, X + ((i * 7 + 3) % 11) + 2, Y + 8, 1, 7, '#a07840'); P(x, X + 3, Y + 3, '#8a6430'); P(x, X + 12, Y + 11, '#8a6430');   // le pont de bois, bien sec
          if (ch === 'M') { R(x, X + 1, Y + 2, 14, 14, '#c9e4f8'); R(x, X + 1, Y + 2, 14, 1, '#ffffff'); R(x, X + 3, Y + 8, 10, 8, '#ffffff'); } }
        else { R(x, X, Y, 16, 16, v < 0.5 ? '#dfe8f2' : '#d8e2ee'); R(x, X, Y + 15, 16, 1, '#b4c6dc'); R(x, X + 15, Y, 1, 16, '#b4c6dc'); P(x, X + 1, Y + 1, '#ffffff'); if (v > 0.7) P(x, X + 9, Y + 6, '#b4c6dc'); }   // l'estrade de Toji, en pierre claire
        if (!tF(i, j - 1)) { x.globalAlpha = 0.3; R(x, X, Y, 16, 3, '#10243c'); x.globalAlpha = 1; } }
      else if (tF(i, j + 1)) {   // un mur carrelé, vu de devant
        const up = j > 0 && tF(i, j - 1), y0 = j > 0 && !up ? Y - 8 : Y; R(x, X, y0, 16, Y + 9 - y0, '#eef4fb'); R(x, X, y0, 16, up ? 1 : 2, up ? '#9fb2c8' : '#ffffff'); for (let q = y0 + 7; q < Y + 9; q += 8) R(x, X, q, 16, 1, '#c4d2e4'); R(x, X + 7, y0, 1, Y + 9 - y0, '#c4d2e4'); R(x, X + 15, y0, 1, Y + 9 - y0, '#c4d2e4');
        R(x, X, Y + 9, 16, 4, '#3f86d8'); R(x, X, Y + 9, 16, 1, '#a8dcff'); R(x, X, Y + 13, 16, 3, '#8a9ab0'); }
      else { R(x, X, Y, 16, 16, v < 0.5 ? '#1c3450' : '#19304a'); if (v > 0.6) R(x, X + 3, Y + 7, 10, 1, '#22405e'); if (tF(i, j - 1)) R(x, X, Y, 16, 2, '#34587c'); if (tF(i - 1, j)) R(x, X, Y, 2, 16, '#34587c'); if (tF(i + 1, j)) R(x, X + 14, Y, 2, 16, '#34587c'); } }
    // le tapis bleu qui mène à Toji, son blason, la flèche peinte sur la bonne planche, les deux panneaux jaunes
    R(x, 10 * 16 + 2, 2 * 16, 12, 48, '#1f5aa8'); R(x, 10 * 16 + 3, 2 * 16, 10, 48, '#3f86d8'); R(x, 10 * 16 + 4, 2 * 16, 1, 48, '#a8dcff'); R(x, 10 * 16 + 11, 2 * 16, 1, 48, '#1f5aa8');
    { const X = 7 * 16 + 3, Y = 1 * 16 + 9; R(x, X, Y, 27, 5, K); R(x, X + 1, Y + 1, 25, 3, '#ffffff'); for (let p = 3; p < 24; p += 6) R(x, X + p, Y + 1, 3, 3, '#58a4f0'); R(x, X + 21, Y + 5, 4, 5, K); R(x, X + 22, Y + 5, 2, 4, '#8a9ab0'); }   // le plongeoir d'Owen
    disc(x, 168, 5, 9, K); disc(x, 168, 5, 8, '#3f86d8'); disc(x, 168, 4, 6, '#6ab4f8'); drop(x, 166, 1, '#ffffff', '#a8dcff');
    { const X = 9 * 16, Y = 14 * 16; for (const [px, py, w] of [[7, 2, 2], [6, 3, 4], [5, 4, 6], [4, 5, 8], [7, 6, 2], [7, 7, 2], [7, 8, 2], [7, 9, 2], [7, 10, 2], [7, 11, 2]]) R(x, X + px, Y + py, w, 1, '#3f86d8'); }
    for (const i of [1, 19]) { const X = i * 16, Y = 16 * 16; R(x, X + 2, Y + 14, 12, 2, '#8a6430'); for (let q = 0; q < 12; q++) { const w = 2 + ((q * 10 / 12) | 0); R(x, X + 8 - (w >> 1), Y + 1 + q, w, 1, '#ffd84a'); } R(x, X + 7, Y + 1, 2, 1, '#fff6b0'); R(x, X + 7, Y + 5, 2, 4, K); R(x, X + 7, Y + 10, 2, 2, K); R(x, X + 2, Y + 13, 12, 1, '#c89a18'); }
    return c; };
  const mkBuoy = () => { const [c, x] = mk(16, 24); R(x, 3, 20, 10, 3, '#4a6a8c'); R(x, 4, 19, 8, 2, '#8aa6c0'); R(x, 6, 3, 4, 17, '#dfe8f2'); R(x, 6, 3, 1, 17, '#ffffff'); R(x, 9, 3, 1, 17, '#a8b8cc'); disc(x, 8, 2, 2, '#3f86d8'); P(x, 7, 1, '#a8dcff');
    disc(x, 8, 12, 6, '#e8483c'); R(x, 7, 6, 3, 3, '#ffffff'); R(x, 7, 16, 3, 3, '#ffffff'); R(x, 2, 11, 3, 3, '#ffffff'); R(x, 12, 11, 3, 3, '#ffffff'); disc(x, 8, 12, 3, '#c9d6e6'); R(x, 7, 9, 3, 7, '#dfe8f2'); R(x, 7, 9, 1, 7, '#ffffff'); P(x, 4, 8, '#ff9a90'); P(x, 5, 7, '#ff9a90'); return outline(c); };   // un poteau et sa bouée de sauvetage
  for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) { const ch = TG[j][i], p = I(TX + i, TY + j); map[p] = INDOOR; solid[p] = ch === '#' || ch === '~' || ch === 'o' ? 1 : 0; slick[p] = ch === 's' ? 1 : 0; }
  const tAbs = (i, j) => [TX + i, TY + j]; for (const i of [1, 19]) solid[I(TX + i, TY + 16)] = 1;
  C.arena3 = { img: mkArena3(), px: TX * 16, py: TY * 16, x0: TX, x1: TX + TW - 1, y0: TY, y1: TY + TH - 1, mat: tAbs(10, 17), door: GYM3.door, out: GYM3.out, toji: tAbs(10, 1), owen: tAbs(8, 1), pool: tAbs(7, 1), t: [tAbs(4, 8), tAbs(14, 11), tAbs(12, 3)], obs: T_OBS.map(([i, j]) => tAbs(i, j)), obsImg: mkBuoy(), grid: TG };
  C.signs.push({ x: TX + 1, y: TY + 16, txt: ['ATTENTION, SOL MOUILLÉ ! Sur les dalles bleues, on glisse tout droit jusqu\'au prochain obstacle.', 'Le pont de bois est sec. Coincé ? Laisse-toi glisser jusqu\'ici et recommence.'] },
    { x: TX + 19, y: TY + 16, txt: ['Panneau jaune : les bouées arrêtent les glissades. Les nageurs aussi, mais eux, ils râlent.', 'La porte de Toji est tout en haut, au milieu. Un indice : pars de la planche marquée d\'une flèche bleue.'] });
  /* ===================== le Dojo des Cieux : trois salles d'élèves, chacune barrée par un disciple et son kata, puis le grand tatami de Kinku ===================== */
  const DX = 180, DY = 60, DW = 21, DG = []; for (let j = 0; j < 23; j++) { const row = []; for (let i = 0; i < DW; i++) { const pass = i === 10; row.push(j === 22 ? (pass ? 'M' : '#') : j >= 18 ? (i >= 3 && i <= 17 ? '.' : '#') : j === 17 ? (pass ? '.' : '#') : j >= 13 ? (i >= 3 && i <= 17 ? 't' : '#') : j === 12 ? (pass ? '.' : '#') : j >= 8 ? (i >= 3 && i <= 17 ? 't' : '#') : j === 7 ? (pass ? '.' : '#') : j >= 2 ? (i >= 2 && i <= 18 ? 'k' : '#') : '#'); } DG.push(row); }
  const DP = [[3, 18], [17, 18], [3, 13], [17, 13], [3, 8], [17, 8]], DH = DG.length, dF = (i, j) => j >= 0 && j < DH && i >= 0 && i < DW && DG[j][i] !== '#';
  const mkArena4 = () => { const [c, x] = mk(DW * 16, DH * 16 + 6); R(x, 0, 0, DW * 16, DH * 16 + 6, '#1c1218');
    for (let j = 0; j < DH; j++) for (let i = 0; i < DW; i++) { const X = i * 16, Y = j * 16, ch = DG[j][i], v = hash(i, j, 801);
      if (dF(i, j)) {
        if (ch === 't' || ch === 'k') { const A = ch === 'k' ? ['#d8ca84', '#c0b068', '#ece2a8', '#a02c28'] : ['#b8c078', '#a0a860', '#d0d898', '#2c4a3a']; R(x, X, Y, 16, 16, A[0]); for (let q = 1; q < 16; q += 3) R(x, X, Y + q, 16, 1, A[1]); if (v > 0.6) R(x, X + 4, Y + 5, 6, 1, A[2]); const vert = ((i >> 1) + (j >> 1)) & 1; if (vert && i % 2 === 0) R(x, X, Y, 2, 16, A[3]); if (!vert && j % 2 === 0) R(x, X, Y, 16, 2, A[3]); }
        else { R(x, X, Y, 16, 16, v < 0.5 ? '#b87c48' : '#b07444'); R(x, X, Y + 7, 16, 1, '#8c5630'); R(x, X, Y + 15, 16, 1, '#8c5630'); R(x, X, Y, 16, 1, '#d49c64'); R(x, X, Y + 8, 16, 1, '#d49c64'); R(x, X + ((i * 5) % 11) + 2, Y, 1, 7, '#8c5630'); R(x, X + ((i * 7 + 3) % 11) + 2, Y + 8, 1, 7, '#8c5630'); if (ch === 'M') { R(x, X + 1, Y + 2, 14, 14, '#c8382c'); R(x, X + 1, Y + 2, 14, 1, '#f87c5c'); R(x, X + 3, Y + 8, 10, 8, '#f2d368'); } }
        if (!dF(i, j - 1)) { x.globalAlpha = 0.3; R(x, X, Y, 16, 4, '#1c1218'); x.globalAlpha = 1; } }
      else if (dF(i, j + 1)) { R(x, X, Y - 8, 16, 24, '#f6ead0'); R(x, X, Y - 8, 16, 3, '#6a3420'); R(x, X, Y - 5, 16, 1, '#a8643c'); R(x, X, Y + 11, 16, 5, '#6a3420'); R(x, X, Y + 11, 16, 1, '#a8643c'); if (i & 1) { R(x, X + 1, Y - 3, 14, 13, '#fffdf2'); R(x, X + 7, Y - 3, 1, 13, '#d8bc8c'); R(x, X + 1, Y + 3, 14, 1, '#d8bc8c'); } else { R(x, X + 6, Y - 8, 4, 24, '#8c4428'); R(x, X + 6, Y - 8, 1, 24, '#b8683c'); } }
      else { R(x, X, Y, 16, 16, v < 0.5 ? '#3a2420' : '#34201c'); if (dF(i, j - 1)) R(x, X, Y, 16, 3, '#8c4428'); if (dF(i - 1, j)) R(x, X, Y, 3, 16, '#8c4428'); if (dF(i + 1, j)) R(x, X + 13, Y, 3, 16, '#8c4428'); } }
    for (const j of [17, 12, 7]) { const X = 160, Y = j * 16; R(x, X - 3, Y - 8, 3, 24, '#d8382c'); R(x, X + 16, Y - 8, 3, 24, '#d8382c'); R(x, X - 6, Y - 12, 28, 4, '#d8382c'); R(x, X - 6, Y - 12, 28, 1, '#f87c5c'); }
    // le cercle d'or, les bannières et le grand gong de Kinku
    { const cx = 168, cy = 72; for (let a = 0; a < 360; a += 1) { const u = a / 180 * Math.PI; R(x, cx + Math.cos(u) * 46, cy + Math.sin(u) * 30, 2, 1, '#c8382c'); R(x, cx + Math.cos(u) * 43, cy + Math.sin(u) * 28, 1, 1, '#f2b838'); } }
    for (const X of [52, 268]) { R(x, X - 1, 6, 18, 24, K); R(x, X, 7, 16, 22, '#c8283c'); R(x, X, 7, 16, 2, '#ffd84a'); R(x, X, 27, 16, 2, '#ffd84a'); zap(x, X + 5, 13, '#ffe98a'); }
    disc(x, 168, 16, 14, K); disc(x, 168, 16, 13, '#b8801c'); disc(x, 168, 15, 12, '#f2b838'); disc(x, 168, 15, 8, '#d89a24'); disc(x, 168, 15, 7, '#ffd860'); disc(x, 168, 15, 3, '#fff0a8'); R(x, 150, 0, 36, 3, '#d8382c');
    return c; };
  const mkDummy = () => { const [c, x] = mk(16, 28); R(x, 7, 6, 3, 21, '#8c5a38'); R(x, 2, 11, 12, 3, '#a8703f'); R(x, 2, 11, 12, 1, '#d49c64'); R(x, 4, 25, 8, 3, '#6a4028'); disc(x, 8, 5, 4, '#e8c888'); R(x, 6, 4, 1, 2, K); R(x, 10, 4, 1, 2, K); R(x, 6, 7, 5, 1, K); R(x, 4, 2, 9, 2, '#d8382c'); R(x, 5, 15, 7, 6, '#e8c888'); R(x, 5, 17, 7, 1, '#c8382c'); return outline(c); }, DUM = mkDummy();   // un mannequin d'entraînement
  for (let j = 0; j < DH; j++) for (let i = 0; i < DW; i++) { const p = I(DX + i, DY + j); map[p] = INDOOR; solid[p] = dF(i, j) ? 0 : 1; }
  const dAbs = (i, j) => [DX + i, DY + j]; for (const [i, j] of DP) { const [x, y] = dAbs(i, j); solid[I(x, y)] = 1; objs.push({ img: DUM, x: x * 16 - 1, y: y * 16 + 15 - 29, by: y * 16 + 15 }); }
  C.arena4 = { img: mkArena4(), px: DX * 16, py: DY * 16, x0: DX, x1: DX + DW - 1, y0: DY, y1: DY + DH - 1, mat: dAbs(10, 22), door: C.gym4.door, door2: C.gym4.door2, out: C.gym4.out, kinku: dAbs(10, 3), t: [dAbs(10, 17), dAbs(10, 12), dAbs(10, 7)], grid: DG };
  C.signs.push({ x: DX + 3, y: DY + 18, txt: ['Un mannequin d\'entraînement. Une étiquette : « Employé du mois ». Douze mois de suite.'] }, { x: DX + 17, y: DY + 18, txt: ['RÈGLE DU DOJO. Coup en haut : baisse-toi. Coup en bas : saute. Coup tout droit : pare.', 'Et regarde le POING, pas la bouche. Les disciples mentent beaucoup.'] },
    { x: DX + 3, y: DY + 13, txt: ['Un mannequin. Il a un pansement. Quelqu\'un lui a dessiné une moustache.'] }, { x: DX + 17, y: DY + 13, txt: ['Un mannequin. Il te salue. Enfin... il penche.'] }, { x: DX + 3, y: DY + 8, txt: ['Ce mannequin-là est ceinture noire. Les autres le respectent.'] }, { x: DX + 17, y: DY + 8, txt: ['« Ci-gît Robert, mannequin. Il a encaissé. » ... Ah non. Il est encore debout.'] });
  /* ===================== la cuisine de Merguez, le Repaire du Réveil (dans le volcan) et le Palais de Givre ===================== */
  const salle = (X0, Y0, G, T) => { const Wd = G[0].length, Hd = G.length, fl = (i, j) => j >= 0 && j < Hd && i >= 0 && i < Wd && G[j][i] !== '#', [c, x] = mk(Wd * 16, Hd * 16 + 6); R(x, 0, 0, Wd * 16, Hd * 16 + 6, T.noir);
    for (let j = 0; j < Hd; j++) for (let i = 0; i < Wd; i++) { const X = i * 16, Y = j * 16, ch = G[j][i];
      if (fl(i, j)) { T.sol(x, X, Y, ch, i, j); if (!fl(i, j - 1)) { x.globalAlpha = 0.3; R(x, X, Y, 16, 4, T.noir); x.globalAlpha = 1; } }
      else if (fl(i, j + 1)) T.mur(x, X, Y, i, j);
      else { R(x, X, Y, 16, 16, hash(i, j, 801) < 0.5 ? T.plein[0] : T.plein[1]); if (fl(i, j - 1)) R(x, X, Y, 16, 3, T.bord); if (fl(i - 1, j)) R(x, X, Y, 3, 16, T.bord); if (fl(i + 1, j)) R(x, X + 13, Y, 3, 16, T.bord); } }
    if (T.deco) T.deco(x);
    for (let j = 0; j < Hd; j++) for (let i = 0; i < Wd; i++) { const p = I(X0 + i, Y0 + j); map[p] = INDOOR; solid[p] = fl(i, j) ? 0 : 1; }
    return { img: c, px: X0 * 16, py: Y0 * 16, x0: X0, x1: X0 + Wd - 1, y0: Y0, y1: Y0 + Hd - 1, grid: G, abs: (i, j) => [X0 + i, Y0 + j] }; };
  const rangs = (Wd, L) => { const G = []; for (const [n, a, b, ch] of L) for (let k = 0; k < n; k++) { let r = ''; for (let i = 0; i < Wd; i++) r += i >= a && i <= b ? ch : '#'; G.push(r); } return G; };
  const dalle = (x, X, Y, a, b, d) => { R(x, X, Y, 16, 16, a); R(x, X, Y, 16, 1, b); R(x, X, Y, 1, 16, b); R(x, X + 1, Y + 15, 15, 1, d); R(x, X + 15, Y + 1, 1, 15, d); };
  // --- la cuisine : trois offices gardés par des cuistots, puis la grande salle et son chaudron ---
  { const G = rangs(21, [[2, 1, 0, '#'], [5, 2, 18, 'k'], [1, 10, 10, '.'], [4, 3, 17, 'c'], [1, 10, 10, '.'], [4, 3, 17, 'c'], [1, 10, 10, '.'], [4, 3, 17, 'c'], [1, 10, 10, 'M']]);
    const A = C.arena5 = salle(204, 60, G, { noir: '#1c1218', plein: ['#4a2c24', '#44281f'], bord: '#a8643c',
      sol(x, X, Y, ch, i, j) { if (ch === 'c') { dalle(x, X, Y, (i + j) & 1 ? '#f4eee4' : '#d8584c', (i + j) & 1 ? '#ffffff' : '#f08070', (i + j) & 1 ? '#d8cebc' : '#a83c34'); } else if (ch === 'k') { dalle(x, X, Y, (i + j) & 1 ? '#e8b074' : '#dca468', '#f8cc94', '#b47c48'); if (hash(i, j, 811) > 0.8) R(x, X + 5, Y + 6, 5, 1, '#b47c48'); }
        else { R(x, X, Y, 16, 16, '#b87c48'); R(x, X, Y + 7, 16, 1, '#8c5630'); R(x, X, Y + 15, 16, 1, '#8c5630'); R(x, X, Y, 16, 1, '#d49c64'); if (ch === 'M') { R(x, X + 1, Y + 2, 14, 14, '#d8382c'); R(x, X + 1, Y + 2, 14, 1, '#f87c5c'); R(x, X + 3, Y + 8, 10, 8, '#fff6e0'); } } },
      mur(x, X, Y, i, j) { R(x, X, Y - 8, 16, 24, '#fff8ec'); for (let q = 0; q < 2; q++) for (let p = 0; p < 2; p++) { R(x, X + p * 8, Y - 8 + q * 8, 8, 1, '#e0d4c0'); R(x, X + p * 8, Y - 8 + q * 8, 1, 8, '#e0d4c0'); } R(x, X, Y + 4, 16, 3, '#d8382c'); R(x, X, Y + 4, 16, 1, '#f87c5c'); R(x, X, Y + 11, 16, 5, '#8c5630'); R(x, X, Y + 11, 16, 1, '#d49c64'); if (i % 3 === 1) { R(x, X + 7, Y - 6, 1, 5, K); disc(x, X + 7, Y + 1, 3, '#4a4858'); P(x, X + 6, Y, '#9a98b0'); } },
      deco(x) { const cx = 168, cy = 22; ell(x, cx, cy + 10, 30, 14, '#2c2a36'); ell(x, cx - 1, cy + 8, 27, 12, '#4a4858'); R(x, cx - 32, cy - 6, 64, 7, '#2c2a36'); R(x, cx - 32, cy - 6, 64, 1, '#7c7a90'); ell(x, cx, cy - 4, 28, 4, '#c8742c'); ell(x, cx, cy - 4, 22, 3, '#e8a04c'); for (let k = 0; k < 6; k++) P(x, cx - 18 + k * 7, cy - 4 - (k & 1), '#fff0c0'); for (const X of [52, 268]) { R(x, X - 1, 6, 18, 24, K); R(x, X, 7, 16, 22, '#fff6e0'); R(x, X, 7, 16, 2, '#d8382c'); R(x, X, 27, 16, 2, '#d8382c'); R(x, X + 5, 12, 6, 2, K); R(x, X + 4, 15, 8, 6, '#c8742c'); R(x, X + 3, 21, 10, 2, K); }
        for (const j of [17, 12, 7]) { const X = 160, Y = j * 16; R(x, X - 3, Y - 8, 3, 24, '#8c5630'); R(x, X + 16, Y - 8, 3, 24, '#8c5630'); for (let k = 0; k < 7; k++) R(x, X - 6 + k * 4, Y - 12, 4, 5, k & 1 ? '#fff6e0' : '#d8382c'); } } });
    Object.assign(A, { mat: A.abs(10, 22), door: C.gym5.door, out: C.gym5.out, chef: A.abs(10, 3), t: [A.abs(10, 17), A.abs(10, 12), A.abs(10, 7)] });
    { const mkTab = () => { const [c, x] = mk(32, 24); R(x, 2, 14, 3, 9, '#6a3420'); R(x, 27, 14, 3, 9, '#6a3420'); R(x, 0, 5, 32, 13, '#f4eee4'); for (let q = 0; q < 8; q++) for (let p = 0; p < 2; p++) if ((q + p) & 1) R(x, q * 4, 5 + p * 5, 4, 5, '#d8584c'); R(x, 0, 15, 32, 3, '#d8cebc'); ell(x, 9, 9, 5, 3, '#ffffff'); ell(x, 9, 9, 3, 2, '#c8742c'); ell(x, 23, 9, 5, 3, '#ffffff'); ell(x, 23, 9, 3, 2, '#e8a04c'); R(x, 15, 2, 2, 7, '#3c7a4c'); R(x, 15, 0, 2, 2, '#c8a05c'); return outline(c); }, TAB = mkTab();
      for (const [i, j] of [[3, 5], [16, 5], [13, 10], [6, 15]]) { const [x, y] = A.abs(i, j); solid[I(x, y)] = solid[I(x + 1, y)] = 1; objs.push({ img: TAB, x: x * 16 - 1, y: y * 16 + 15 - 25, by: y * 16 + 15 }); } }
    const mkStove = () => { const [c, x] = mk(16, 28); R(x, 1, 10, 14, 17, '#8a8ea4'); R(x, 1, 10, 14, 2, '#c4c8dc'); R(x, 3, 16, 10, 8, '#33303c'); R(x, 4, 17, 8, 6, '#ff8a2c'); R(x, 6, 19, 4, 4, '#ffd84a'); R(x, 3, 4, 10, 6, '#4a4858'); R(x, 2, 3, 12, 2, '#2c2a36'); R(x, 0, 5, 3, 2, '#2c2a36'); R(x, 13, 5, 3, 2, '#2c2a36'); P(x, 5, 6, '#9a98b0'); return outline(c); }, ST = mkStove();
    for (const [i, j] of [[3, 18], [17, 18], [3, 13], [17, 13], [3, 8], [17, 8]]) { const [x, y] = A.abs(i, j); solid[I(x, y)] = 1; objs.push({ img: ST, x: x * 16 - 1, y: y * 16 + 15 - 29, by: y * 16 + 15, mist: [x * 16 + 8, y * 16 - 16] }); }
    C.signs.push({ x: A.x0 + 3, y: A.y0 + 18, txt: ['Une marmite mijote. Sur le couvercle : « NE PAS GOÛTER. Surtout toi, Owen. »'] }, { x: A.x0 + 17, y: A.y0 + 18, txt: ['RÈGLE DE LA CUISINE : on ne court pas, on ne crie pas, on ne met JAMAIS de chapelure sur le cassoulet.', '(Quelqu\'un a rayé « jamais » et écrit « toujours ». Puis quelqu\'un a rayé cette personne.)'] },
      { x: A.x0 + 3, y: A.y0 + 13, txt: ['Ça sent bon. Ça sent TRÈS bon. Ton ventre fait un bruit de Ronflex.'] }, { x: A.x0 + 17, y: A.y0 + 13, txt: ['Une casserole de sauce. Elle fait « blop ». Tu lui réponds « blop ». Vous vous comprenez.'] }, { x: A.x0 + 3, y: A.y0 + 8, txt: ['Des haricots trempent depuis hier. Ils ont l\'air détendus.'] }, { x: A.x0 + 17, y: A.y0 + 8, txt: ['Un four. À l\'intérieur, une couenne dore. Elle te fait de l\'œil.'] }); }
  // --- le Repaire du Réveil : trois cages, trois leviers, et tout en haut le plus gros réveil du monde ---
  { const G = rangs(25, [[3, 1, 0, '#'], [7, 4, 20, 'r'], [1, 12, 12, 'd'], [6, 2, 22, 'r'], [1, 12, 12, 'd'], [5, 2, 22, 'r'], [1, 12, 12, 'd'], [5, 8, 16, 'r'], [1, 12, 12, 'M']]);
    const A = C.repaire = salle(228, 60, G, { noir: '#0c0814', plein: ['#1c1428', '#181024'], bord: '#4a3470',
      sol(x, X, Y, ch, i, j) { const v = hash(i, j, 821); R(x, X, Y, 16, 16, v < 0.5 ? '#3a2c4c' : '#352848'); R(x, X, Y, 16, 1, '#4a3a60'); R(x, X, Y, 1, 16, '#2c2038'); if (v > 0.82) { R(x, X + 3, Y + 6, 7, 1, '#1c1428'); R(x, X + 8, Y + 7, 4, 1, '#1c1428'); P(x, X + 6, Y + 6, '#ff8a2c'); } if (ch === 'd') { R(x, X, Y, 2, 16, '#ffd84a'); R(x, X + 14, Y, 2, 16, '#ffd84a'); for (let k = 0; k < 16; k += 4) { R(x, X, Y + k, 2, 2, K); R(x, X + 14, Y + k + 2, 2, 2, K); } } if (ch === 'M') { R(x, X + 1, Y + 2, 14, 14, '#7a3a9c'); R(x, X + 1, Y + 2, 14, 1, '#b070d8'); } },
      mur(x, X, Y, i, j) { R(x, X, Y - 8, 16, 24, '#2c2038'); for (let k = 0; k < 4; k++) { const px = (hash(i, j, 830 + k) * 11) | 0, py = (hash(i, j, 840 + k) * 18) | 0; R(x, X + px, Y - 8 + py, 5, 3, k & 1 ? '#3c2c50' : '#241830'); } R(x, X, Y + 12, 16, 4, '#1c1428'); if (i % 4 === 2) { R(x, X + 6, Y - 8, 4, 24, '#6a6880'); R(x, X + 6, Y - 8, 1, 24, '#9a98b0'); R(x, X + 5, Y + 2, 6, 3, '#4a4858'); } if (i % 4 === 0) { R(x, X + 4, Y - 4, 8, 12, '#7a3a9c'); R(x, X + 4, Y - 4, 8, 1, '#b070d8'); R(x, X + 6, Y - 1, 1, 6, '#ffffff'); R(x, X + 7, Y - 1, 2, 1, '#ffffff'); R(x, X + 9, Y, 1, 2, '#ffffff'); R(x, X + 7, Y + 2, 2, 1, '#ffffff'); } },
      deco(x) { const cx = 200, cy = 26; disc(x, cx, cy, 25, K); disc(x, cx, cy, 24, '#c8a02c'); disc(x, cx, cy, 21, '#fff8dc'); for (let k = 0; k < 12; k++) { const a = k / 6 * Math.PI; R(x, Math.round(cx + Math.cos(a) * 18) - 1, Math.round(cy + Math.sin(a) * 18) - 1, 2, 2, K); } R(x, cx - 1, cy - 15, 2, 16, K); R(x, cx, cy - 1, 11, 2, '#d8382c'); disc(x, cx, cy, 2, K); for (const d of [-1, 1]) { disc(x, cx + d * 20, cy - 22, 8, K); disc(x, cx + d * 20, cy - 22, 7, '#f2b838'); disc(x, cx + d * 21, cy - 24, 3, '#fff0a8'); } R(x, cx - 2, cy - 31, 4, 6, K);
        for (const [i, j] of [[18, 12], [19, 12], [20, 12]]) { const X = i * 16, Y = j * 16; R(x, X, Y - 6, 16, 22, '#4a4858'); R(x, X, Y - 6, 16, 2, '#9a98b0'); R(x, X + 3, Y, 10, 6, '#120a16'); R(x, X + 4, Y + 1, 3, 2, i & 1 ? '#58e070' : '#ffd84a'); R(x, X + 9, Y + 1, 3, 2, '#e8483c'); R(x, X + 2, Y + 9, 12, 2, '#33303c'); } } });
    Object.assign(A, { mat: A.abs(12, 29), door: C.repDoor.door, out: C.repDoor.out, vv: A.abs(12, 5), portes: [A.abs(12, 23), A.abs(12, 17), A.abs(12, 10)],
      cages: [{ k: 'raikou', dex: 243, p: A.abs(4, 20), lev: A.abs(7, 20), g: A.abs(8, 20) }, { k: 'entei', dex: 244, p: A.abs(20, 20), lev: A.abs(17, 20), g: A.abs(16, 20) }, { k: 'suicune', dex: 245, p: A.abs(4, 14), lev: A.abs(7, 14), g: A.abs(8, 14) }] });
    for (const [i, j] of [[18, 12], [19, 12], [20, 12]]) { const [x, y] = A.abs(i, j); solid[I(x, y)] = 1; }
    const mkCaisse = k => { const [c, x] = mk(16, 18); R(x, 0, 3, 16, 15, k ? '#5c3a78' : '#8c6240'); R(x, 0, 3, 16, 4, k ? '#8c5cb0' : '#b88858'); R(x, 0, 7, 16, 1, k ? '#3a2250' : '#5a3a26'); R(x, 2, 9, 12, 7, k ? '#4a2c64' : '#74502f'); for (let q = 0; q < 7; q++) P(x, 3 + q * 1.6, 9 + q, k ? '#8c5cb0' : '#b88858'); if (k) { R(x, 6, 9, 1, 6, '#ffffff'); R(x, 7, 9, 3, 1, '#ffffff'); R(x, 10, 10, 1, 2, '#ffffff'); R(x, 7, 12, 3, 1, '#ffffff'); } return outline(c); };
    const mkCuve = (a, b, h) => { const [c, x] = mk(20, 38); R(x, 1, 32, 18, 6, '#4a4858'); R(x, 1, 32, 18, 1, '#9a98b0'); R(x, 1, 0, 18, 5, '#4a4858'); R(x, 1, 0, 18, 1, '#9a98b0'); R(x, 3, 5, 14, 27, a); R(x, 3, 5, 3, 27, b); for (const [p, q] of [[8, 12], [12, 18], [9, 24], [13, 9], [11, 28]]) { P(x, p, q, '#ffffff'); P(x, p + 1, q, h); } R(x, 15, 6, 1, 25, h); return outline(c); };
    const CA = [mkCaisse(0), mkCaisse(1)], mettre = (img, i, j, w = 1) => { const [x, y] = A.abs(i, j); for (let k = 0; k < w; k++) solid[I(x + k, y)] = 1; objs.push({ img, x: x * 16 + ((w * 16 - img.width) >> 1), y: y * 16 + 15 - img.height, by: y * 16 + 15 }); };
    for (const [i, j, k] of [[5, 9, 0], [6, 9, 1], [19, 9, 1], [20, 9, 0], [20, 8, 1], [21, 16, 0], [22, 16, 1], [22, 15, 0], [2, 16, 1], [3, 16, 0], [9, 18, 1], [15, 18, 0], [9, 22, 0], [15, 22, 1], [8, 24, 0], [16, 24, 1], [15, 24, 0], [8, 28, 1]]) mettre(CA[k], i, j);
    mettre(mkCuve('#c8a01c', '#ffe98a', '#fff6b0'), 7, 4); mettre(mkCuve('#c8481c', '#ff9a4c', '#ffd08a'), 17, 4); mettre(mkCuve('#2c84c8', '#8cd0ff', '#dff4ff'), 5, 4);
    C.signs.push({ x: A.x0 + 7, y: A.y0 + 4, txt: ['Une cuve jaune. Elle fait « bzzz ». Étiquette : « Énergie de Raikou. Ne pas lécher. Otto, c\'est pour toi. »'] }, { x: A.x0 + 17, y: A.y0 + 4, txt: ['Une cuve orange. Étiquette : « Énergie d\'Entei. Chaud devant. » Quelqu\'un y fait cuire un œuf.'] }, { x: A.x0 + 5, y: A.y0 + 4, txt: ['Une cuve bleue, presque pleine. Étiquette : « Énergie de Suicune. Servir frais. »'] });
    const mkBars = open => { const [c, x] = mk(48, 44); R(x, 0, 0, 48, 4, '#4a4858'); R(x, 0, 0, 48, 1, '#9a98b0'); R(x, 0, 40, 48, 4, '#33303c'); R(x, 0, 40, 48, 1, '#6a6880'); for (let k = 0; k < 9; k++) { if (open && k > 1 && k < 7) continue; R(x, 2 + k * 5, 4, 3, 36, '#6a6880'); R(x, 2 + k * 5, 4, 1, 36, '#b4b2c8'); } if (open) { R(x, 12, 4, 3, 10, '#6a6880'); R(x, 32, 4, 3, 7, '#6a6880'); } else { R(x, 19, 18, 10, 8, '#f2b838'); R(x, 22, 21, 4, 3, K); } return c; }, BAR = mkBars(false); C.cageOpen = mkBars(true);
    const mkLev = () => { const [c, x] = mk(16, 22); R(x, 3, 14, 10, 7, '#4a4858'); R(x, 3, 14, 10, 1, '#9a98b0'); R(x, 7, 4, 2, 11, '#c4c8dc'); disc(x, 8, 3, 3, '#e8483c'); P(x, 7, 2, '#ffb0a0'); return outline(c); }, LEV = mkLev();
    for (const g of A.cages) { const [x, y] = g.p; for (const dx of [-1, 1]) solid[I(x + dx, y)] = 1; for (const dx of [-1, 0, 1]) solid[I(x + dx, y - 1)] = 1; g.obj = { img: BAR, x: x * 16 - 16, y: y * 16 - 27, by: y * 16 + 17 }; objs.push(g.obj); const [lx, ly] = g.lev; solid[I(lx, ly)] = 1; objs.push({ img: LEV, x: lx * 16 - 1, y: ly * 16 + 15 - 23, by: ly * 16 + 15 }); } }
  // --- le Palais de Givre : un grand lac gelé, quatre écailles de dragon, et Drake tout au fond ---
  { const ICE_G = ['......o.......E', '.......o....o..', 'o..............', '...............', '.............E.', '..............o', '...........o...', 'ooE............', 'o........oo....', '.....E..o.o.o..'];
    const G = rangs(21, [[1, 1, 0, '#'], [5, 4, 16, 'p'], [1, 10, 10, 'd'], [10, 3, 17, 'g'], [1, 10, 10, 'd'], [4, 3, 17, 'p'], [1, 10, 10, 'M']]);
    const A = C.arena6 = salle(256, 60, G, { noir: '#0c1428', plein: ['#1c2c54', '#182648'], bord: '#7cc4f0',
      sol(x, X, Y, ch, i, j) { if (ch === 'g') { R(x, X, Y, 16, 16, (i + j) & 1 ? '#a8dcf6' : '#b6e4fa'); for (let p = 0; p < 5; p++) P(x, X + 3 + p, Y + 8 - p, '#ffffff'); if (hash(i, j, 851) > 0.6) { R(x, X + 4, Y + 11, 6, 1, '#78b8e0'); R(x, X + 9, Y + 12, 4, 1, '#78b8e0'); } }
        else { dalle(x, X, Y, (i + j) & 1 ? '#dcecfa' : '#c8dcf2', '#ffffff', '#9cb8dc'); if (ch === 'd') { R(x, X, Y, 16, 16, '#7cc4f0'); R(x, X, Y, 16, 2, '#eaf6ff'); R(x, X + 2, Y + 4, 12, 8, '#3c84c8'); } if (ch === 'M') { R(x, X + 1, Y + 2, 14, 14, '#2c5aa8'); R(x, X + 1, Y + 2, 14, 1, '#7cc4f0'); R(x, X + 7, Y + 5, 2, 8, '#ffffff'); R(x, X + 4, Y + 8, 8, 2, '#ffffff'); } } },
      mur(x, X, Y, i, j) { R(x, X, Y - 8, 16, 24, '#9cd0f4'); R(x, X, Y - 8, 16, 3, '#eaf6ff'); for (let k = 0; k < 3; k++) { const px = 2 + ((hash(i, j, 860 + k) * 11) | 0); R(x, X + px, Y - 4 + k * 5, 1, 6, '#ffffff'); } R(x, X, Y + 12, 16, 4, '#3c84c8'); R(x, X, Y + 12, 16, 1, '#7cc4f0'); if (i & 1) { for (let k = 0; k < 7; k++) R(x, X + 8 - Math.min(k, 3), Y - 8 + k * 3, Math.min(k, 3) * 2 + 1, 3, k < 4 ? '#eaf6ff' : '#bfeaff'); } },
      deco(x) { const cx = 168; for (const d of [-1, 1]) for (let k = 0; k < 3; k++) { const X = cx + d * (46 + k * 26), h = 26 - k * 5; for (let q = 0; q < h; q++) { const w = Math.max(1, Math.round((1 - Math.abs(q / h - 0.35)) * 5)); R(x, X - w, 14 + q - (h >> 1), w * 2, 1, q < h * 0.4 ? '#eaf6ff' : '#7cc4f0'); } } R(x, cx - 18, 4, 36, 10, K); R(x, cx - 17, 5, 34, 8, '#2c5aa8'); R(x, cx - 1, 6, 2, 6, '#ffffff'); R(x, cx - 6, 8, 12, 2, '#ffffff'); } });
    Object.assign(A, { mat: A.abs(10, 22), door: C.gym6.door, out: C.gym6.out, drake: A.abs(10, 2), t: [A.abs(10, 19), A.abs(10, 4)], ecailles: [] });
    const mkGlacon = () => { const [c, x] = mk(16, 20); [[7, 2], [6, 4], [5, 6], [4, 8], [3, 10], [3, 10], [2, 12], [2, 12], [2, 12], [1, 14], [1, 14], [1, 14], [2, 12]].forEach(([a, w], j) => { R(x, a, 4 + j, w, 1, '#7cc4f0'); R(x, a, 4 + j, w >> 1, 1, '#bfeaff'); P(x, a + (w >> 2), 4 + j, '#ffffff'); }); R(x, 2, 17, 12, 2, '#3c84c8'); return outline(c, '#1c3c78'); }, GL = mkGlacon();
    { const { mkAig, GLA } = C.deco5, G1 = mkAig(20, 30, [[5, 6, 18, -3], [15, 6, 20, 3], [10, 8, 29, 0]], GLA, '#1c4c88'), G2 = mkAig(16, 20, [[5, 5, 13, -2], [10, 6, 19, 1]], GLA, '#1c4c88');
      for (const [i, j, k] of [[4, 1, 0], [16, 1, 0], [5, 1, 1], [15, 1, 1], [4, 5, 1], [16, 5, 1], [3, 21, 0], [17, 21, 0], [17, 18, 1], [4, 21, 1]]) { const [x, y] = A.abs(i, j), im = k ? G2 : G1; solid[I(x, y)] = 1; objs.push({ img: im, x: x * 16 + ((16 - im.width) >> 1), y: y * 16 + 15 - im.height, by: y * 16 + 15 }); } }
    ICE_G.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const [x, y] = A.abs(3 + i, 7 + j); if (r[i] === 'o') { solid[I(x, y)] = 1; objs.push({ img: GL, x: x * 16 - 1, y: y * 16 + 15 - 21, by: y * 16 + 15 }); } else { slick[I(x, y)] = 1; if (r[i] === 'E') A.ecailles.push([x, y]); } } });
    { const [c, x] = mk(12, 12); [[4, 4], [2, 8], [1, 10], [1, 10], [2, 8], [3, 6], [4, 4], [5, 2]].forEach(([a, w], j) => { R(x, a, 1 + j, w, 1, '#3cc8a8'); R(x, a, 1 + j, w >> 1, 1, '#9ff0d8'); }); P(x, 4, 3, '#ffffff'); C.ecailleImg = outline(c, '#145c58'); }
    C.signs.push({ x: A.x0 + 3, y: A.y0 + 18, txt: ['« Le lac du Palais. Quatre écailles de dragon dorment sur la glace. Rapporte-les toutes, et la porte du fond s\'ouvrira. »', '« On glisse tout droit jusqu\'au prochain glaçon. Coincé ? Reviens au seuil et recommence. » Signé : Drake. Puis, plus bas : « large ».'] }); solid[I(A.x0 + 3, A.y0 + 18)] = 1; }
  // --- la Grotte Céleste, sous le temple : le hall de marbre, les canaux, puis la salle des conques ---
  { const Wd = 44, Hd = 38, G0 = Array.from({ length: Hd }, () => Array(Wd).fill('#')), cr = (x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) G0[y][x] = ch; }, el = (a, b, p, q, ch, sur) => { for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) if (((x - a) / p) ** 2 + ((y - b) / q) ** 2 <= 1 && (!sur || sur.includes(G0[y][x]))) G0[y][x] = ch; };
    cr(13, 31, 30, 36, 'm'); cr(22, 22, 37, 37, 'M'); cr(21, 23, 27, 29, 'm'); el(13, 22.5, 11, 4.6, 'r'); el(32, 22.5, 10, 4.6, 'r'); cr(10, 34, 19, 26, 'r'); for (const [x, k] of [[26, '1'], [29, '2'], [32, '3'], [35, '4']]) for (let y = 17; y <= 27; y++) if (G0[y][x] === 'r') G0[y][x] = k;
    cr(38, 39, 14, 19, 'r'); el(33, 10.5, 9, 4.4, 'r'); el(12, 10.5, 10, 4.4, 'r'); cr(8, 36, 7, 13, 'r'); cr(22, 22, 5, 6, 'm'); cr(18, 26, 7, 10, 'm'); cr(22, 22, 4, 4, 'D');
    el(9, 21.5, 4.2, 2.6, 'g', 'r'); el(16, 24.5, 4, 1.6, 'g', 'r'); el(34, 10.5, 4.6, 2.6, 'g', 'r'); el(8.5, 10.5, 4.6, 2.8, 'g', 'r');
    const G = G0.map(r => r.join('')), MA = (x, X, Y, i, j) => { dalle(x, X, Y, (i + j) & 1 ? '#d6e2f6' : '#c0d0ec', '#f2f7ff', '#94a6d0'); if (hash(i, j, 931) > 0.8) R(x, X + 4, Y + 7, 7, 1, '#a8b8dc'); };
    const A = C.grotteC = salle(282, 60, G, { noir: '#0c1234', plein: ['#1c2658', '#18204c'], bord: '#4a6cc0',
      sol(x, X, Y, ch, i, j) { if (ch === 'm' || ch === 'M' || ch === 'D') { MA(x, X, Y, i, j); if (i === 22 && ch === 'm') { R(x, X + 1, Y, 14, 16, '#3c6cc8'); R(x, X + 1, Y, 1, 16, '#f2c84a'); R(x, X + 14, Y, 1, 16, '#f2c84a'); } if (ch === 'M') { R(x, X + 1, Y + 2, 14, 14, '#3c6cc8'); R(x, X + 1, Y + 2, 14, 1, '#8cc4fa'); } if (ch === 'D') { R(x, X, Y, 16, 16, '#101838'); R(x, X, Y, 2, 16, '#f2c84a'); R(x, X + 14, Y, 2, 16, '#f2c84a'); } return; }
        const v = hash(i, j, 932); R(x, X, Y, 16, 16, v < 0.5 ? '#4a64a8' : '#4660a2'); for (let k = 0; k < 4; k++) { const px = hash(i, j, 933 + k) * 13 | 0, py = hash(i, j, 937 + k) * 14 | 0; R(x, X + px, Y + py, 3, 1, k & 1 ? '#6484c8' : '#344a88'); } if (v > 0.9) { R(x, X + 6, Y + 6, 2, 3, '#9fe8ff'); P(x, X + 6, Y + 6, '#ffffff'); }
        if (ch === 'g') { for (let k = 0; k < 5; k++) { const px = 1 + (hash(i, j, 941 + k) * 12 | 0), h = 3 + (hash(i, j, 946 + k) * 5 | 0), py = 4 + k * 2.6; R(x, X + px, Y + py - h + 3, 2, h, k & 1 ? '#8ce8ff' : '#b8a0ff'); R(x, X + px, Y + py - h + 3, 1, h, '#e8fdff'); } }
        if (ch >= '1' && ch <= '4') { R(x, X, Y, 16, 16, '#2c3c78'); R(x, X, Y, 2, 16, '#8c9cc8'); R(x, X + 14, Y, 2, 16, '#5c6ca0'); R(x, X + 5, Y + 5, 6, 1, '#4660a2'); } },
      mur(x, X, Y, i, j) { R(x, X, Y - 8, 16, 24, '#2c3c80'); for (let k = 0; k < 5; k++) { const px = hash(i, j, 951 + k) * 12 | 0, py = hash(i, j, 956 + k) * 19 | 0; R(x, X + px, Y - 8 + py, 5, 3, k & 1 ? '#3c50a0' : '#202c64'); } R(x, X, Y + 12, 16, 4, '#18204c'); const v = hash(i, j, 961); if (v > 0.6) for (let k = 0; k < 3; k++) { const h = 8 + k * 4 - (v * 5 | 0), q = X + 3 + k * 4; R(x, q, Y + 12 - h, 3, h, '#7cc8f4'); R(x, q, Y + 12 - h, 1, h, '#e8fdff'); } else if (v < 0.14) for (let q = 0; q < 24; q++) R(x, X + 5, Y - 8 + q, 5, 1, q % 5 < 2 ? '#ffffff' : '#8cd0ff'); } });
    Object.assign(A, { mat: A.abs(22, 37), door: C.templeExt.door, out: C.templeExt.out, porte: A.abs(22, 5), gongs: [[6, 25], [12, 19], [19, 19], [23, 24]].map(p => A.abs(...p)), conques: [[17, 8], [19, 7], [25, 7], [27, 8]].map(p => A.abs(...p)), harpe: A.abs(22, 11), canaux: [1, 2, 3, 4].map(k => { const L = []; G.forEach((r, j) => { for (let i = 0; i < Wd; i++) if (r[i] === String(k)) L.push(A.abs(i, j)); }); return L; }) });
    for (let j = 0; j < Hd; j++) for (let i = 0; i < Wd; i++) if (G[j][i] === 'g') map[I(A.x0 + i, A.y0 + j)] = 10;   // des éclats de cristal au sol : des Pokémon y vivent
    { const { mkAig, GLA } = C.deco5, VIO = ['#4a2c9c', '#7c5cd8', '#b8a0ff', '#ffffff'], P1 = [mkAig(20, 30, [[5, 6, 18, -3], [15, 6, 20, 3], [10, 8, 29, 0]], GLA, '#18306c'), mkAig(16, 20, [[5, 5, 13, -2], [10, 6, 19, 1]], VIO, '#24145c'), mkAig(20, 34, [[5, 6, 16, -3], [15, 6, 24, 3], [10, 8, 33, 0]], VIO, '#24145c')];
      for (const [i, j, k] of [[4, 22, 0], [8, 25, 1], [14, 19, 2], [21, 22, 1], [24, 19, 0], [28, 25, 1], [31, 19, 0], [34, 25, 2], [37, 24, 0], [40, 22, 1], [40, 10, 2], [30, 7, 0], [28, 13, 1], [15, 13, 0], [13, 7, 2], [4, 12, 1], [4, 9, 0], [37, 8, 1]]) { if (G[j][i] === '#') continue; const [x, y] = A.abs(i, j), im = P1[k]; solid[I(x, y)] = 1; objs.push({ img: im, x: x * 16 + ((16 - im.width) >> 1), y: y * 16 + 15 - im.height, by: y * 16 + 15, glow: [x * 16 + 8, y * 16 - 4] }); }
      const col = () => { const [c, x] = mk(16, 40); R(x, 2, 4, 12, 34, '#d0dcf2'); R(x, 2, 4, 3, 34, '#ffffff'); R(x, 11, 4, 3, 34, '#7c8cc0'); R(x, 0, 0, 16, 4, '#f2c84a'); R(x, 0, 36, 16, 4, '#a8b8dc'); return outline(c, '#1c2450'); }, CO = col(); for (const [i, j] of [[16, 34], [28, 34], [16, 31], [28, 31], [19, 36], [25, 36]]) { const [x, y] = A.abs(i, j); solid[I(x, y)] = 1; objs.push({ img: CO, x: x * 16 - 1, y: y * 16 + 15 - 41, by: y * 16 + 15 }); } }
    C.signs.push({ x: A.x0 + 19, y: A.y0 + 29, txt: ['Une fresque : un grand oiseau blanc chante au-dessus des îles. Tout le monde dort bien. Personne ne ronfle.', 'Dessous, une date. Puis l\'oiseau s\'arrête au milieu de sa chanson. Il dort, le bec ouvert. Autour, des petits bonshommes se grattent la tête.'] }, { x: A.x0 + 25, y: A.y0 + 29, txt: ['Gravé dans le marbre : « Quatre gongs, quatre canaux. Chaque gong parle à un canal ou deux. »', '« Celui qui les frappe tous repart mouillé. »'] }); solid[I(A.x0 + 19, A.y0 + 29)] = solid[I(A.x0 + 25, A.y0 + 29)] = 1; }
  // --- le Nid des Tempêtes : un lac rond, une île de marbre, et celui qui dort ---
  { const Wd = 25, Hd = 27, G0 = Array.from({ length: Hd }, () => Array(Wd).fill('#')); for (let y = 0; y < 21; y++) for (let x = 0; x < Wd; x++) { const r = Math.hypot((x - 12) / 11.4, (y - 11) / 9.4); if (r <= 1) G0[y][x] = r > 0.86 ? 'm' : Math.hypot((x - 12) / 4.6, (y - 10) / 3.6) <= 1 ? 'i' : 'w'; } for (let y = 12; y < 26; y++) for (let x = 11; x <= 13; x++) G0[y][x] = G0[y][x] === 'i' ? 'i' : 'm'; for (let y = 21; y < 26; y++) for (let x = 9; x <= 15; x++) G0[y][x] = 'm'; G0[26][12] = 'M';
    const G = G0.map(r => r.join('')), A = C.nid = salle(332, 60, G, { noir: '#080e2c', plein: ['#141c48', '#10183e'], bord: '#4a6cc0',
      sol(x, X, Y, ch, i, j) { if (ch === 'w') { R(x, X, Y, 16, 16, '#1c4ca8'); for (let k = 0; k < 3; k++) R(x, X + (hash(i, j, 971 + k) * 11 | 0), Y + 2 + k * 5, 5, 1, k & 1 ? '#3c84e0' : '#2c64c4'); return; } dalle(x, X, Y, ch === 'i' ? '#e6eefc' : (i + j) & 1 ? '#c8d6f0' : '#b4c6e8', '#ffffff', '#8c9ecc'); if (i === 12 && j > 13) { R(x, X + 1, Y, 14, 16, '#3c6cc8'); R(x, X + 1, Y, 1, 16, '#f2c84a'); R(x, X + 14, Y, 1, 16, '#f2c84a'); } },
      mur(x, X, Y, i, j) { R(x, X, Y - 8, 16, 24, '#24347c'); R(x, X, Y - 8, 16, 2, '#f2c84a'); R(x, X, Y + 12, 16, 4, '#141c48'); if (i % 2 === 0) { R(x, X + 3, Y - 6, 10, 20, '#d0dcf2'); R(x, X + 3, Y - 6, 3, 20, '#ffffff'); R(x, X + 10, Y - 6, 3, 20, '#7c8cc0'); } else for (let q = 0; q < 18; q++) R(x, X + 4, Y - 6 + q, 8, 1, q % 5 < 2 ? '#e8fdff' : '#6cb8f4'); },
      deco(x) { const cx = 200, cy = 168; for (const [r, q] of [[68, '#f2c84a'], [64, '#d0dcf2'], [40, '#8cc4fa']]) for (let a = 0; a < 720; a++) { const u = a / 360 * Math.PI, X = cx + Math.cos(u) * r, Y = cy + Math.sin(u) * r * 0.72; P(x, X, Y, q); P(x, X, Y + 1, q); } } });
    Object.assign(A, { mat: A.abs(12, 26), door: C.grotteC.abs(22, 4), out: C.grotteC.abs(22, 5), lugia: A.abs(12, 9) }); solid[I(...A.door)] = 0; for (let j = 0; j < Hd; j++) for (let i = 0; i < Wd; i++) if (G[j][i] === 'w') solid[I(A.x0 + i, A.y0 + j)] = 1; }
  if (CZ.salle7) CZ.salle7({ salle, E: { mk, R, P, ell, disc, hash, outline, objs, block, shadow, set, at, T: { VOID, GRASS, PATH, PLAZA, TALL, WATER, ICE, FLOWER, CLOUD, BRIDGE }, SIGN, LAMP, C } });   // l'Arène de MC RK9 (decor-rk9.js)
  if (CZ.salleL) CZ.salleL({ salle, E: { mk, R, P, ell, disc, hash, outline, objs, block, shadow, set, at, solid, I, map, T: { VOID, GRASS, PATH, PLAZA, TALL, WATER, ICE, FLOWER, CLOUD, BRIDGE }, SIGN, LAMP, C } });   // la Ligue Pokémon (decor-ligue.js)
  if (CZ.salle8 && C.ligue) CZ.salle8({ salle, E: { mk, R, P, ell, disc, hash, outline, objs, block, shadow, set, at, solid, I, map, T: { VOID, GRASS, PATH, PLAZA, TALL, WATER, ICE, FLOWER, CLOUD, BRIDGE }, SIGN, LAMP, C } });   // la 8e Arène, l'Arène d'Acier (decor-acier.js)
  if (CZ.salle9 && C.acier) CZ.salle9({ salle, E: { mk, R, P, ell, disc, hash, outline, objs, block, shadow, set, at, solid, I, map, T: { VOID, GRASS, PATH, PLAZA, TALL, WATER, ICE, FLOWER, CLOUD, BRIDGE }, SIGN, LAMP, C } });   // les nuages au-dessus de la 8e Arène et leurs deux grottes (decor-nues.js)
  if (CZ.salle10 && C.ligue) CZ.salle10({ salle, E: { mk, R, P, ell, disc, hash, outline, objs, block, shadow, set, at, solid, I, map, T: { VOID, GRASS, PATH, PLAZA, TALL, WATER, ICE, FLOWER, CLOUD, BRIDGE }, SIGN, LAMP, C, mkBuild, win, woodDoor, mkMail } });   // Val-Matin, la maison après le générique (decor-matin.js)
  if (CZ.salle11 && C.ligue) CZ.salle11({ salle, E: { mk, R, P, ell, disc, hash, outline, objs, block, shadow, set, at, solid, I, map, T: { VOID, GRASS, PATH, PLAZA, TALL, WATER, ICE, FLOWER, CLOUD, BRIDGE }, SIGN, LAMP, C } });   // les grottes de Latios et de Latias (decor-lati.js)
  if (CZ.salle12 && C.ligue) CZ.salle12({ salle, E: { mk, R, P, ell, disc, hash, outline, objs, block, shadow, set, at, solid, I, map, T: { VOID, GRASS, PATH, PLAZA, TALL, WATER, ICE, FLOWER, CLOUD, BRIDGE }, SIGN, LAMP, C } });   // les antres des légendaires (decor-antres.js)
  if (CZ.salle13 && C.ligue) CZ.salle13({ E: { mk, R, hash, objs, solid, I, map, T: { VOID, TALL }, SIGN, C } });   // les Terres Oubliées, après le générique (decor-oublies.js, lieux-oublies.js)
  C.rooms = [C.room, C.gymRoom, C.shopRoom, C.cave, C.arena2, C.cave2, C.arena3, C.arena4, C.arena5, C.repaire, C.arena6, C.grotteC, C.nid, ...C.zones, C.arena7, ...(C.ligue ? C.ligue.liste : [])];   // toujours ajouter à la fin : F.ex garde le numéro de la salle
  C.counter = (x, y) => C.room.counter(x, y) || (y === SY + 3 && x >= SX + 1 && x <= SX + 9);
  C.signs.push({ x: SX, y: SY + 5, txt: ['Un rayon de Potions. Les prix sont écrits très, très petit.'] }, { x: SX + 10, y: SY + 5, txt: ['Des Baies bien rangées. L\'une d\'elles a déjà été croquée.'] }, { x: GX + 13, y: GY + 12, txt: ['Un rocher sans signe doré. Gravé dessus : Max a été ici. Et dessous, plus petit : je crois.'] }, { x: GX + 4, y: GY + 14, txt: ['Un rocher. Il te regarde de travers. Enfin... autant qu\'un rocher le peut.'] },
    { x: GX + 11, y: GY + 10, txt: ['Salle de la Force. Trois rochers au signe doré, trois dalles dorées. Pousse chaque rocher sur une dalle, et la porte s\'ouvrira.', 'Un rocher coincé ? Sors de l\'Arène et reviens : tout se remet en place. Ici, même les rochers oublient où ils étaient.'] },
    { x: GX + 13, y: GY + 10, txt: ['Arène d\'Aubenuée. Salle 1 : la Force. Salle 2 : la Mémoire. Salle 3 : Max. Dans cet ordre. Enfin, on croit.'] },
    { x: GX + 11, y: GY + 6, txt: ['Salle de la Mémoire. Quatre cristaux, un seul ordre. Max le connaissait par cœur.', 'Aujourd\'hui, chacun de ses dresseurs n\'en garde qu\'un morceau. Bats-les : la défaite, ça rafraîchit la mémoire.'] },
    { x: GX + 13, y: GY + 6, txt: ['Gravé dans la pierre, presque effacé : "Après le ciel vient le soleil."'] });

  /* ===================== icônes du menu (16 × 16), dans l'ordre du menu du monde 3D ===================== */
  const icon = f => { const [c, x] = mk(14, 14); f(x); return outline(c); };
  const atop = (x, f) => { x.globalCompositeOperation = 'source-atop'; f(); x.globalCompositeOperation = 'source-over'; };
  C.menuIcons = [
    icon(x => { disc(x, 7, 7, 6, '#e8483c'); atop(x, () => { R(x, 0, 8, 14, 6, '#ffffff'); R(x, 0, 11, 14, 3, '#dcdcec'); R(x, 0, 6, 14, 2, K); R(x, 3, 3, 2, 1, '#ff9a90'); }); R(x, 5, 5, 4, 4, K); R(x, 6, 6, 2, 2, '#ffffff'); }),   // Équipe : une Ball
    icon(x => { R(x, 1, 1, 12, 12, '#e8483c'); R(x, 1, 1, 12, 1, '#ff8a80'); R(x, 11, 2, 2, 11, '#b02c34'); R(x, 1, 6, 12, 1, '#b02c34'); R(x, 2, 2, 3, 3, '#ffffff'); P(x, 3, 3, '#4a9bed'); P(x, 7, 3, '#f8d038'); P(x, 9, 3, '#58c690'); R(x, 3, 8, 8, 4, '#9fe8ff'); R(x, 3, 8, 8, 1, '#e8fbff'); }),   // Pokédex
    icon(x => { R(x, 5, 0, 4, 1, '#7a5236'); R(x, 4, 1, 1, 2, '#7a5236'); R(x, 9, 1, 1, 2, '#7a5236'); R(x, 2, 3, 10, 10, '#e0a040'); R(x, 2, 3, 10, 3, '#c9783a'); R(x, 2, 3, 10, 1, '#e89858'); R(x, 10, 6, 2, 7, '#b87828'); R(x, 4, 8, 6, 4, '#f6c868'); R(x, 4, 8, 6, 1, '#fff0b0'); R(x, 6, 5, 2, 2, '#fff8c0'); }),   // Sac
    icon(x => { R(x, 0, 2, 14, 10, '#f6eed8'); R(x, 4, 2, 1, 10, '#d2c49c'); R(x, 9, 2, 1, 10, '#d2c49c'); R(x, 1, 3, 3, 4, '#58c690'); R(x, 10, 7, 3, 4, '#4a9bed'); R(x, 5, 8, 3, 3, '#8fdca8'); for (const [i, j] of [[6, 4], [8, 4], [7, 5], [6, 6], [8, 6]]) P(x, i, j, '#e8483c'); for (const [i, j] of [[2, 9], [3, 10], [11, 4], [12, 5]]) P(x, i, j, '#7a5236'); }),   // Carte
    icon(x => { R(x, 0, 2, 14, 10, '#4a9bed'); R(x, 0, 2, 14, 2, '#2c4a9a'); R(x, 0, 11, 14, 1, '#2c6fd0'); R(x, 2, 5, 4, 5, '#ffffff'); R(x, 3, 6, 2, 2, '#ffd0a8'); R(x, 3, 5, 2, 1, '#34344e'); R(x, 3, 8, 2, 2, '#e8483c'); R(x, 8, 6, 4, 1, '#ffffff'); R(x, 8, 8, 4, 1, '#cfe6ff'); R(x, 8, 10, 3, 1, '#cfe6ff'); }),   // Carte de dresseur
    icon(x => { R(x, 6, 1, 3, 13, '#b7b3d2'); R(x, 1, 6, 13, 3, '#b7b3d2'); for (const [i, j] of [[2, 2], [10, 2], [2, 10], [10, 10]]) R(x, i, j, 3, 3, '#b7b3d2'); disc(x, 7, 7, 5, '#c9c6de'); disc(x, 7, 7, 4, '#e8e6f6'); disc(x, 7, 7, 2, '#6a6688'); P(x, 7, 7, K); }),   // Options
    icon(x => { R(x, 1, 1, 12, 12, '#4a7fd8'); R(x, 1, 1, 12, 1, '#7aa8f0'); R(x, 11, 2, 2, 11, '#2c5cc0'); R(x, 3, 1, 7, 4, '#e4e2f2'); R(x, 7, 2, 2, 2, '#4a7fd8'); R(x, 3, 8, 8, 5, '#ffffff'); R(x, 4, 10, 6, 1, '#b9d6ff'); }),   // Sauvegarder
    icon(x => { R(x, 1, 1, 12, 9, '#585e78'); R(x, 2, 2, 10, 7, '#9fe8ff'); R(x, 2, 2, 10, 2, '#e8fbff'); R(x, 4, 5, 2, 2, '#e8483c'); R(x, 8, 5, 2, 2, '#4a7fd8'); R(x, 6, 10, 2, 2, '#585e78'); R(x, 3, 12, 8, 2, '#8a90a8'); }),   // Boîte PC : un écran
    icon(x => { for (let j = 0; j < 6; j++) R(x, 6 - j, 1 + j, (j + 1) * 2, 1, j ? '#e8483c' : '#ff8a80'); R(x, 2, 7, 10, 6, '#fdf6e0'); R(x, 10, 7, 2, 6, '#e6dcc0'); R(x, 6, 9, 2, 4, '#7a5236'); R(x, 9, 9, 2, 2, '#4a9bed'); R(x, 3, 9, 2, 2, '#4a9bed'); }),   // Écran titre
    icon(x => { for (let i = 0; i < 7; i++) { R(x, i, 5 + (i >> 1), 1, 5, '#4a9bed'); R(x, 13 - i, 5 + (i >> 1), 1, 5, '#2c4a9a'); } [[6, 2], [4, 6], [2, 10], [0, 14], [2, 10], [4, 6], [6, 2]].forEach(([sx, w], j) => R(x, sx, 1 + j, w, 1, j < 3 ? '#e2fbff' : '#b8f0ff')); }),   // Monde 3D : un cube
    icon(x => { R(x, 1, 1, 11, 12, '#3f8fe8'); R(x, 1, 1, 2, 12, '#2456b0'); R(x, 3, 1, 9, 1, '#8dcdfb'); R(x, 2, 11, 10, 2, '#fdf6e0'); R(x, 2, 12, 10, 1, '#d8ceb0'); R(x, 5, 3, 5, 1, '#fff3c4'); R(x, 8, 4, 2, 2, '#fff3c4'); R(x, 6, 6, 3, 1, '#fff3c4'); R(x, 6, 7, 2, 1, '#fff3c4'); R(x, 6, 9, 2, 1, '#fff3c4'); }),   // Manuel : un livre avec un point d'interrogation
  ];

  /* ===================== ciel ===================== */
  const [sky, sg] = mk(C.W, C.H); const BANDS = ['#3f8fe8', '#4a9bed', '#57a8f2', '#66b5f6', '#78c1f9', '#8dcdfb', '#a4d9fd'];
  BANDS.forEach((col, i) => { const y = Math.round(i * C.H / BANDS.length), h = Math.ceil(C.H / BANDS.length); R(sg, 0, y, C.W, h, col); if (i) for (let x = 0; x < C.W; x++) { if ((x & 1) === 0) P(sg, x, y, BANDS[i - 1]); if ((x & 3) === 1) P(sg, x, y + 1, BANDS[i - 1]); if ((x & 3) === 3) P(sg, x, y - 1, col); } });
  C.sky = sky;
  const mkCloud = (w, seed, far) => { const h = 22, [c, x] = mk(w, h), n = Math.max(3, Math.round(w / 9)), pts = []; for (let i = 0; i < n; i++) { const f = i / (n - 1), r = Math.round(3 + 6 * Math.sin(Math.PI * (0.15 + 0.7 * f)) * (0.6 + 0.5 * hash(i, seed, 1))); pts.push([8 + f * (w - 16), 15 - r * 0.55, r]); }
    for (const [cx, cy, r] of pts) disc(x, cx, cy + 2, r, far ? '#8fbdee' : '#b4d6f6'); for (const [cx, cy, r] of pts) disc(x, cx, cy, r, far ? '#c4def8' : '#ffffff'); x.clearRect(0, 18, w, 8); for (let i = 4; i < w - 4; i++) if (hash(i, seed, 9) > 0.35) P(x, i, 17, far ? '#8fbdee' : '#b4d6f6'); return c; };
  C.clouds = [];
  for (let i = 0; i < 12; i++) C.clouds.push({ img: mkCloud(26 + ((hash(i, 1, 70) * 30) | 0), i + 3, true), x: hash(i, 2, 71) * 700, y: hash(i, 3, 72) * 300, f: 0.12, v: 2.5, sx: 700, sy: 300 });
  for (let i = 0; i < 9; i++) C.clouds.push({ img: mkCloud(46 + ((hash(i, 4, 73) * 50) | 0), i + 40, false), x: hash(i, 5, 74) * 900, y: hash(i, 6, 75) * 420, f: 0.38, v: 6, sx: 900, sy: 420 });
  C.cloudImgs = [mkCloud(60, 91, false), mkCloud(90, 92, false), mkCloud(40, 93, false), mkCloud(110, 94, false), mkCloud(34, 95, true), mkCloud(52, 96, true)];
})();
