// L'étage des échanges (demandé le 2026-12-16) : on y monte par l'escalier de n'importe quel Centre Pokémon. La machine à échanger, un grand frigo ouvert, et Gédéon Groisdanslefrigo devant.
// La même salle pour tous les Centres (comme en bas). Dialogues et lumières : etage.js. Écrans : echange.js. Chargé après decor-celebi.js et AVANT art.js.
'use strict';
(() => {
  const CZ = window.CZ = window.CZ || {};
  (CZ.oublies = CZ.oublies || []).push((O, E) => {
    const { C, solid, I, objs } = E, { mk, R, P, ell, disc } = C, { im, bloc, cyl } = C.ligue.outils, { salle, grille, dit } = O, { sin, cos, PI, abs, hypot, floor, sqrt } = Math, K = '#27254a', W = 15, H = 10, X0 = 3325, Y0 = 60;
    const G = grille(W, H); G.cv(0, 2, 14, 8, 'm');
    const BL = ['#1c3c74', '#2c5ca4', '#4484d0', '#70b0ec', '#b4dcfc', '#ffffff'], GR = ['#3c4464', '#6c7894', '#a4b0c8', '#d4dcec', '#f4f8ff'];
    const plante = (x, px, py) => { const L = [[8, -16, 5], [4, -13, 4], [12, -13, 4], [8, -21, 3]]; R(x, px + 3, py - 9, 10, 9, K); R(x, px + 4, py - 8, 8, 7, '#4484d0'); R(x, px + 4, py - 8, 8, 2, '#70b0ec'); for (const [a, b, r] of L) disc(x, px + a, py + b, r + 1, K); for (const [a, b, r] of L) { disc(x, px + a, py + b, r, '#3fae6a'); disc(x, px + a - 1, py + b - 1, Math.max(1, r - 2), '#7fdc9c'); } };
    const peint = () => { const [c, x] = mk(W * 16, H * 16), FW = W * 16, MX = 152, MY = 100;
      R(x, 0, 0, FW, H * 16, '#0c0c14');
      // le carrelage bleu pâle ; au milieu, deux flèches qui tournent : le signe de l'échange
      const teinte = (a, b) => { const dx = a - MX, dy = (b - MY) * 1.12, d = hypot(dx, dy); if (d > 31) return '#d4e6f8'; if (d < 17) return '#f4faff'; const an = (Math.atan2(dy, dx) + 2 * PI) % PI; return an > 2.55 ? '#f4faff' : (Math.atan2(dy, dx) > 0) ? '#f08a7c' : '#6ca8e8'; };
      for (let j = 2; j < 9; j++) for (let i = 0; i < W; i++) { const X = i * 16, Y = j * 16; R(x, X, Y, 16, 16, '#ecf4fc'); for (const [u, v] of [[1, 1], [9, 1], [1, 9], [9, 9]]) { const q = teinte(X + u + 3, Y + v + 3); R(x, X + u + 1, Y + v, 4, 6, q); R(x, X + u, Y + v + 1, 6, 4, q); R(x, X + u + 1, Y + v, 4, 1, '#ffffff'); R(x, X + u, Y + v + 1, 1, 3, '#ffffff'); R(x, X + u + 1, Y + v + 5, 4, 1, '#a8c4e0'); } }
      // le mur : lambris bleu, bande blanche, plinthe
      R(x, 0, 0, FW, 4, '#ffffff'); R(x, 0, 4, FW, 1, '#c4d0e4'); R(x, 0, 5, FW, 23, BL[2]); R(x, 0, 5, FW, 3, BL[3]); for (let i = 0; i < FW; i += 16) { R(x, i, 8, 1, 20, BL[1]); R(x, i + 1, 8, 1, 20, BL[3]); } R(x, 0, 26, FW, 2, BL[1]); R(x, 0, 28, FW, 4, BL[0]); R(x, 0, 28, FW, 1, BL[2]);
      // deux fenêtres sur la mer de nuages
      for (const a of [74, 166]) { R(x, a, 5, 34, 21, K); R(x, a + 1, 6, 32, 19, '#ffffff'); R(x, a + 2, 7, 30, 17, '#6cc0f4'); R(x, a + 2, 7, 30, 5, '#4ca4e8'); for (const [u, v, r] of [[8, 22, 5], [15, 20, 5], [23, 22, 5], [29, 21, 4], [4, 21, 4]]) disc(x, a + u + 1, v + 1, r, '#cfe8fc'); for (const [u, v, r] of [[8, 22, 4], [15, 20, 4], [23, 22, 4]]) disc(x, a + u, v, r, '#ffffff'); R(x, a + 2, 24, 30, 1, '#ffffff'); R(x, a + 1, 25, 32, 1, '#c4d0e4'); R(x, a + 16, 7, 2, 17, '#ffffff'); R(x, a - 1, 26, 36, 2, K); R(x, a, 26, 34, 1, '#f4f8ff'); }
      // l'affiche : deux Balls et deux flèches
      x.save(); x.translate(48, 0); R(x, 66, 4, 46, 23, K); R(x, 67, 5, 44, 21, '#fff6dc'); R(x, 67, 5, 44, 2, '#ffffff'); for (const [a, q] of [[76, '#e8443c'], [102, '#3f8fe8']]) { disc(x, a, 15, 6, K); disc(x, a, 15, 5, '#ffffff'); for (let j = -5; j < 0; j++) { const w = floor(sqrt(25 - j * j)); R(x, a - w, 15 + j, w * 2 + 1, 1, q); } R(x, a - 5, 15, 11, 1, K); disc(x, a, 15, 2, K); P(x, a, 15, '#ffffff'); }
      for (let k = 0; k < 4; k++) { R(x, 86 + k, 12 - (3 - k), 1, 1 + (3 - k) * 2, '#f08a3c'); R(x, 92 - k, 19 - (3 - k), 1, 1 + (3 - k) * 2, '#3fae6a'); } R(x, 85, 11, 6, 3, '#f08a3c'); for (let k = 0; k < 4; k++) R(x, 91 + k, 12 - (3 - k), 1, 1 + (3 - k) * 2, '#f08a3c'); R(x, 86, 9, 5, 7, '#fff6dc'); R(x, 85, 11, 6, 3, '#f08a3c'); R(x, 88, 18, 6, 3, '#3fae6a'); for (let k = 0; k < 4; k++) R(x, 87 - k, 19 - (3 - k), 1, 1 + (3 - k) * 2, '#3fae6a'); R(x, 89, 16, 5, 1, '#fff6dc'); R(x, 89, 22, 5, 1, '#fff6dc'); x.restore();
      plante(x, 224, 46); plante(x, 224, 142);
      // un tapis devant le frigo, plein de miettes
      x.save(); x.translate(-162, 0); R(x, 180, 46, 44, 22, '#a85a30'); R(x, 181, 47, 42, 20, '#e8803c'); R(x, 183, 49, 38, 16, '#f4a060'); for (const [a, b] of [[188, 53], [196, 60], [203, 51], [211, 62], [216, 55], [191, 63], [207, 57]]) { P(x, a, b, '#fff0c0'); P(x, a + 1, b, '#c07838'); } x.restore();
      // l'escalier qui redescend, en bas à gauche
      R(x, 30, 110, 20, 50, K); for (let k = 0; k < 7; k++) { const y = 112 + k * 5, q = ['#f4faff', '#dce8f4', '#c0d0e4', '#a0b0cc', '#7c8cb0', '#5c688c', '#3c4464'][k]; R(x, 32, y, 16, 5, q); R(x, 32, y, 16, 1, k < 4 ? '#ffffff' : '#8c9cc0'); R(x, 32, y + 4, 16, 1, k < 4 ? '#8c9cc0' : '#24284c'); R(x, 36, y, 8, 4, k < 4 ? '#4484d0' : '#2c4474'); }
      R(x, 32, 147, 16, 13, '#14142c');
      for (const a of [24, 48]) { R(x, a, 108, 8, 38, K); R(x, a + 1, 109, 6, 36, GR[3]); R(x, a + 1, 109, 2, 36, GR[4]); R(x, a + 5, 109, 2, 36, GR[2]); disc(x, a + 4, 109, 4, K); disc(x, a + 4, 109, 3, '#f8d038'); P(x, a + 3, 108, '#fff6c8'); }
      return c; };
    const r = salle('etage', 'L\'Étage des Échanges', X0, Y0, G, 'chalet', { peint }); r.th = 'manoir';
    const ferme = (i, j) => { solid[I(X0 + i, Y0 + j)] = 1; };
    for (let i = 0; i < W; i++) if (i !== 2) ferme(i, 9); ferme(2, 9); for (const [i, j] of [[14, 2], [1, 7], [1, 8], [3, 7], [3, 8], [14, 8]]) ferme(i, j);
    // la machine : deux socles à Ball reliés par un arc de verre, et son pupitre
    const MACH = im(112, 66, x => { const AR = (a, w, q) => { for (let t = 0; t <= 90; t++) { const u = t / 90 * PI, X = 56 - cos(u) * 40, Y = 36 - sin(u) * 27; disc(x, X, Y, w, q); } }; AR(0, 5, '#2c5ca4'); AR(0, 4, '#b4dcfc'); AR(0, 2, '#e8f8ff');
      for (const a of [2, 70]) { for (let j = 0; j < 14; j++) R(x, a + 2, 48 + j, 36, 1, j < 1 ? GR[4] : j < 5 ? GR[3] : j < 11 ? GR[2] : GR[1]); ell(x, a + 20, 48, 20, 7, GR[1]); ell(x, a + 20, 47, 19, 6, GR[3]); ell(x, a + 20, 47, 14, 4, a < 9 ? '#e8443c' : '#3f8fe8'); ell(x, a + 20, 46, 12, 3, a < 9 ? '#ff9a8c' : '#8cc4ff'); bloc(x, a + 14, 33, 13, 8, GR); R(x, a + 16, 41, 9, 2, '#f8d038'); R(x, a + 4, 55, 5, 3, '#58d878'); R(x, a + 31, 55, 5, 3, '#f8d038'); }
      bloc(x, 45, 38, 22, 26, GR); R(x, 47, 41, 18, 11, '#1c2c50'); R(x, 48, 42, 16, 9, '#2a5ea8'); R(x, 48, 42, 16, 2, '#58a0f0'); for (let k = 0; k < 3; k++) R(x, 48 + k * 6, 55, 4, 3, ['#e8443c', '#f8d038', '#58d878'][k]); });
    const [mx, my] = r.abs(6, 4); objs.push({ img: MACH, x: mx * 16 - 1, y: (my + 1) * 16 - MACH.height + 2, by: (my + 1) * 16 - 2 }); for (let i = 6; i <= 12; i++) { ferme(i, 4); ferme(i, 3); } r.machine = [mx * 16 + 56, (my + 1) * 16 - 28];
    // le grand frigo, ouvert : de la lumière, des étages, et presque plus rien dedans
    const FRIGO = im(54, 62, x => { bloc(x, 2, 2, 30, 58, ['#6c7894', '#a4b0c8', '#d4dcec', '#ecf2fa', '#ffffff']); R(x, 4, 4, 26, 52, '#5c6c8c'); R(x, 5, 5, 24, 50, '#fff8d8'); R(x, 5, 5, 24, 4, '#ffffff'); R(x, 7, 6, 20, 2, '#ffe894');
      for (const y of [20, 33, 46]) { R(x, 5, y, 24, 2, '#a8d4ec'); R(x, 5, y, 24, 1, '#e8fbff'); }
      R(x, 7, 12, 8, 8, '#f8d038'); R(x, 7, 12, 8, 1, '#fff0a0'); for (const [a, b] of [[9, 14], [12, 17], [10, 18]]) R(x, a, b, 2, 1, '#c98a10'); R(x, 18, 10, 4, 10, '#e8443c'); R(x, 19, 8, 2, 2, '#ffffff'); R(x, 18, 13, 4, 3, '#ffffff'); R(x, 24, 13, 3, 7, '#58b868');
      disc(x, 11, 29, 4, '#f08a3c'); R(x, 10, 24, 2, 2, '#3fae6a'); R(x, 17, 27, 10, 6, '#ff9cbc'); R(x, 17, 27, 10, 2, '#ffffff'); P(x, 22, 26, '#e8443c'); R(x, 8, 40, 5, 6, '#b4dcfc'); R(x, 8, 40, 5, 1, '#ffffff'); ell(x, 21, 44, 5, 2, '#a85a30'); ell(x, 21, 42, 5, 2, '#f4a060'); R(x, 6, 49, 10, 6, '#b4dcfc'); R(x, 18, 49, 10, 6, '#b4dcfc');
      // la porte grande ouverte, couverte d'aimants
      for (let a = 0; a < 18; a++) { const d = floor(a * 0.28); R(x, 33 + a, 3 + d, 1, 56, a < 2 ? '#a4b0c8' : a > 15 ? '#ffffff' : '#ecf2fa'); R(x, 33 + a, 3 + d, 1, 1, '#ffffff'); R(x, 33 + a, 58 + d, 1, 1, '#a4b0c8'); } for (const [a, b, q] of [[38, 14, '#e8443c'], [44, 20, '#3f8fe8'], [39, 28, '#f8d038'], [45, 36, '#58b868']]) { R(x, a, b, 3, 3, q); P(x, a, b, '#ffffff'); } R(x, 38, 40, 8, 9, '#fffdf0'); R(x, 39, 42, 6, 1, '#8a94b0'); R(x, 39, 44, 5, 1, '#8a94b0'); R(x, 39, 46, 6, 1, '#e8443c'); });
    const [fx, fy] = r.abs(1, 2); objs.push({ img: FRIGO, x: fx * 16 + 5, y: (fy + 1) * 16 - FRIGO.height + 3, by: (fy + 1) * 16 - 2 }); for (const i of [0, 1, 2, 3, 4]) ferme(i, 2); r.frigo = [fx * 16 + 22, (fy + 1) * 16 - 34]; r.gedeon = r.abs(2, 3);
    // la table des habitués, en bas à droite
    const TABLE = im(44, 30, x => { ell(x, 22, 25, 18, 4, 'rgba(40,60,100,.25)'); R(x, 19, 14, 6, 11, GR[1]); R(x, 20, 14, 2, 11, GR[3]); ell(x, 22, 12, 21, 9, BL[0]); ell(x, 22, 11, 20, 8, BL[3]); ell(x, 20, 10, 15, 5, BL[4]); R(x, 12, 5, 5, 6, '#ffffff'); R(x, 12, 5, 5, 2, '#a85a30'); R(x, 17, 7, 2, 2, '#ffffff'); ell(x, 28, 9, 6, 3, '#ffffff'); disc(x, 26, 7, 2, '#f4a060'); disc(x, 30, 7, 2, '#f4a060'); });
    { const [a, b] = r.abs(10, 7); objs.push({ img: TABLE, x: a * 16 + 1, y: (b + 1) * 16 - 27, by: (b + 1) * 16 - 3 }); for (const i of [10, 11, 12]) ferme(i, 7); }
    for (const [i, j] of [[6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4]]) dit(r, i, j, ['La MACHINE À ÉCHANGER. Un Pokémon part à gauche, un autre arrive à droite. Ou l\'inverse. Personne n\'a rien noté.', 'Pour l\'allumer, parle à Gédéon Groisdanslefrigo, devant le frigo.']);
    for (const [i, txt] of [[1, ['Le frigo de Gédéon. Il reste un bout de fromage, une orange, et beaucoup de regrets.']], [3, ['Un mot aimanté : « NE PAS TOUCHER. Signé : Gédéon ». En dessous : « Trop tard. Signé : Gédéon ».']]]) dit(r, i, 2, txt);
    for (const i of [10, 11, 12]) dit(r, i, 7, ['Deux croissants et un café froid. Enfin... un croissant et demi.']); dit(r, 14, 2, ['Une plante verte. Elle a été échangée contre une autre plante verte.']); dit(r, 14, 8, ['Une plante verte. Elle attend son échange depuis des mois.']);
    Object.assign(r, { door: [C.room.x0 + 1, C.room.mat[1] - 6], door2: C.room.x0 + 2, out: [C.room.x0 + 1, C.room.mat[1] - 5], mat: r.abs(2, 8) });
  });
})();
