// La cachette de Zygarde (post-game, demandée le 2026-12-15) : un très vieil arbre creux au fond du Marais, et derrière lui un petit bois que personne n'a dessiné sur la carte. La grotte (les Racines du Monde, decor-antres2.js) s'ouvre tout au bout.
// Chargé après decor-mewtwo.js et AVANT art.js. Le cache-cache du Petit Noyau et le film de l'arbre : oublies-zygarde.js.
'use strict';
(() => {
  const CZ = window.CZ = window.CZ || {}, N_ = 5 + CZ.SOLS.length;
  // l'herbe du bois : vert profond, un peu bleu
  CZ.SOLS.push({ g: '#3c8c6c', t: '#124434', a: '#2c7458', b: '#74c89c', p: ['#8c8468', '#5c5844', '#b4ac88', '#746c54'], l: ['#2c2c20', '#b8b490'], e: ['#84d8a4', '#1c5444'] });
  CZ.HERB.push([['#4cac7c', '#1c6c50', '#0c4434'], ['#a8f0b0', '#3c9c6c', '#1c6448'], '#0c3c30', '#0a3028']); CZ.EAU[N_] = ['#1c5468', '#3c8090', '#0c2c40', '#a8e4e0'];

  (CZ.oublies = CZ.oublies || []).push((O, E) => {
    const { C, solid, I, objs } = E, { P, disc, ell, hash } = C, LG = C.ligue, { im, vie } = LG.outils, { halo } = LG, pose = C.zpose, { grille, salle, signe, bois, occupe, TH } = O, N = C.antres, { racine, mousse, champi, EC, MO } = N;
    const { sin, cos, PI, min } = Math, MX = O.marais;
    TH.secret = { ...TH.marais, herbeN: N_ };

    /* ================= le très vieil arbre, au fond du Marais, derrière le Dojo ================= */
    const W = 104, H = 98, bosse = (x, ouvert) => {
      const t = (...a) => racine(x, ...a);
      t(52, 46, 14, 12, 12, 3, 1.2, 7); t(52, 46, 92, 10, 12, 3, 2.6, -7); t(52, 42, 46, 3, 13, 4, 0.6, 6); t(52, 38, 70, 4, 8, 3, 2, 4); t(26, 24, 5, 26, 6, 2, 1, 3); t(80, 22, 99, 28, 6, 2, 2, -3); t(47, 18, 30, 4, 5, 2, 1, 2); t(22, 18, 24, 5, 4, 2, 1, 2); t(84, 16, 80, 3, 4, 2, 2, 2);
      t(40, 78, 6, 95, 13, 5, 1, 4); t(64, 78, 98, 95, 13, 5, 2, -4); t(44, 80, 24, 96, 10, 5, 3, 3); t(60, 80, 80, 96, 10, 5, 1.4, -3);
      t(52, 96, 52, 34, 46, 24, 0, 0); for (const [a, b, s] of [[36, 41, 1], [43, 46, 2.2], [61, 58, 3.1], [69, 63, 0.4]]) t(a, 94, b, 40, 9, 5, s, 3);
      for (const [a, b, w] of [[8, 26, 9], [20, 15, 12], [34, 8, 9], [44, 5, 11], [66, 6, 9], [78, 14, 12], [90, 26, 9], [38, 44, 9], [60, 40, 10]]) { mousse(x, a, b, w, a); for (let q = 0; q < 2; q++) { const u = a + 2 + q * (w - 5), h = 6 + hash(a, q, 3201) * 12; for (let v = 0; v < h; v++) P(x, u + sin(v * 0.4 + a) * 1.2, b + 3 + v, v & 1 ? MO[2] : MO[3]); P(x, u, b + 3 + h, '#c8ff9c'); } }
      if (!ouvert) {   // fermé : deux racines serrées, et un gros œil qui dort, gravé dans l'écorce
        t(45, 96, 49, 62, 8, 6, 1, 2); t(59, 96, 55, 62, 8, 6, 2, -2);
        for (let i = -9; i <= 9; i++) { const k = Math.sqrt(1 - (i / 9.5) ** 2) * 4; P(x, 52 + i, 54 + k, EC[0]); P(x, 52 + i, 55 + k, EC[0]); P(x, 52 + i, 53 + k, EC[4]); } for (const s of [-6, 0, 6]) for (let q = 0; q < 3; q++) P(x, 52 + s + (s > 0 ? q : s < 0 ? -q : 0) * 0.5, 59 + q - Math.abs(s) * 0.2, EC[0]);
      } else {   // ouvert : l'œil est vert, et les racines se sont écartées
        for (let j = 64; j < 97; j++) { const k = Math.sqrt(Math.max(0, 1 - ((Math.max(0, 79 - j)) / 15) ** 2)) * 11; for (let i = -k; i < k; i++) P(x, 52 + i, j, Math.abs(i) > k - 1.6 ? EC[0] : j < 72 ? '#04100a' : j < 84 ? '#0a2418' : '#124030'); }
        t(40, 96, 40, 66, 7, 4, 1, 2); t(64, 96, 64, 66, 7, 4, 2, -2); t(41, 67, 63, 67, 5, 5, 1, -5);
        ell(x, 52, 53, 11, 6.5, EC[0]); ell(x, 52, 53, 9.5, 5, '#f4fff0'); disc(x, 52, 53, 4.4, '#2cb84c'); disc(x, 52, 53, 2.8, '#0c3418'); P(x, 50, 51, '#ffffff'); P(x, 51, 51, '#ffffff'); P(x, 50, 52, '#ffffff');
      } };
    const FERME = im(W, H, x => bosse(x, false), EC[0]), OUVERT = im(W, H, x => bosse(x, true), EC[0]);
    const porte = MX.abs(10, 46), arbre = { porte, devant: MX.abs(10, 47), ouvert: false, x: porte[0] * 16 + 8 - (FERME.width >> 1), y: porte[1] * 16 + 17 - FERME.height, w: FERME.width, h: FERME.height };
    // un arbre planté là par hasard (la côte) : on lui prend sa place
    for (let k = objs.length - 1; k >= 0; k--) { const o = objs[k]; if (o.nom && o.x < (porte[0] + 3) * 16 && o.x + 40 > (porte[0] - 2) * 16 && Math.abs(o.by - porte[1] * 16 - 15) < 20) { objs.splice(k, 1); } }
    occupe(MX, 8, 47, 5, 6); for (let j = 45; j <= 46; j++) for (let i = 9; i <= 11; i++) solid[I(...MX.abs(i, j))] = 1; MX.ombres.push([10.5 * 16, 47 * 16 - 1, 38, 6]);
    objs.push({ x: arbre.x, y: arbre.y, by: porte[1] * 16 + 15, get img() { return arbre.ouvert ? OUVERT : FERME; } });

    /* ================= le Bois Sans Nom : un sentier qui serpente dans la nuit, jusqu'à la grotte ================= */
    const G = grille(36, 38); G.ov(18, 31, 8, 5, 'c'); G.ov(10, 23, 8, 6, 'c'); G.ov(24, 18, 9, 6, 'c'); G.ov(18, 9, 12, 6.5, 'c');
    G.ch([[17, 37], [17, 29], [9, 29], [9, 21], [24, 21], [24, 13], [17, 13], [17, 9]], 2, 'p', 1); G.ov(26, 26, 4, 2.4, 'c', '#'); G.ov(5, 24, 2.6, 2, 'w', 'c'); G.ov(27, 8, 2, 1.6, 'w', 'c'); G.cv(16, 9, 19, 12, 'p', 'c');
    const r = salle('secret', 'Le Bois Sans Nom', 3154, 58, G, 'secret'), pt = r.abs(17, 8);
    { const g = N.facade5; objs.push({ img: g, x: pt[0] * 16 + 8 - 44, y: (pt[1] + 1) * 16 - 73, by: (pt[1] + 1) * 16 - 2 }); occupe(r, 15, 8, 5, 5); for (let j = -2; j <= 0; j++) for (let i = -2; i <= 2; i++) solid[I(pt[0] + i, pt[1] + j)] = 1; solid[I(...pt)] = 0; r.ombres.push([17.5 * 16, 9 * 16, 42, 4]); }
    Object.assign(N.racines, { door: pt, out: [pt[0], pt[1] + 1] });   // la grotte a déménagé : on y entre et on en sort par ici
    signe(r, 20, 10, ['LES RACINES DU MONDE. ZYGARDE veille en dessous.', '(En dessous, au crayon : « Bravo. Vraiment. Même moi, je ne retrouve plus cet endroit. Signé : V.V. »)']);
    for (const [i, j] of [[12, 32], [23, 30], [5, 20], [13, 24], [13, 19], [20, 24], [29, 20], [20, 16], [29, 15], [12, 11], [10, 7], [23, 11]]) { const p = r.abs(i, j); if (!'ck'.includes(r.g(i, j))) { console.error('champignon mal placé', i, j); continue; } pose(champi, p); solid[I(...p)] = 1; r.occ.add(i + ',' + j); }
    bois(r, ['gros', 'arbre2', 'saule', 'gros'], ['souche', 'roseaux', 'baies'], 0.8, 3210);
    O.zygarde = { bois: r, arbre, marais: MX };
  });
})();
