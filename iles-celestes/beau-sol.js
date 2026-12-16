// Les sols de tout le jeu en plus beau (2026-12-16). Chargé avant art.js, qui appelle ces peintres (window.BEAU). La suite est dans beau-persos.js et beau-monde.js, chargés en dernier.
// Chaque région garde SES couleurs (C.SOL) : on en tire six tons, des pierres toutes différentes, une eau profonde au milieu, de l'herbe qui déborde.
'use strict';
(() => {
  const B = window.BEAU = { on: true }, { sin, floor, round, min, max, abs, sqrt } = Math;
  const hash = B.hash = (x, y, s = 0) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1442695041); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const hx = B.hx = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)), cl = B.cl = v => v < 0 ? 0 : v > 1 ? 1 : v, mel = B.mel = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k], rgb = B.rgb = v => 'rgb(' + round(v[0]) + ',' + round(v[1]) + ',' + round(v[2]) + ')';
  const bruit = B.bruit = (x, y, s) => { const i = floor(x), j = floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const a = hash(i, j, s), b = hash(i + 1, j, s), c = hash(i, j + 1, s), d = hash(i + 1, j + 1, s); return (a + (b - a) * f) * (1 - g) + (c + (d - c) * f) * g; };
  const ton = B.ton = (x, y) => { const q = y + hash(x, floor(y / 4), 7) * 4 - 2, n = bruit(x / 46, q / 34, 3) * 0.62 + bruit(x / 15, q / 12, 4) * 0.38; return cl((n - 0.24) / 0.52) * 3.3 + 1.6; };
  const G = 1, TP = 2, TL = 3, WA = 4, PZ = 6, FL = 7, BR = 8, VI = 0, vert = t => t === G || t === TL || t === FL;

  /* ---------- les couleurs d'une région ---------- */
  const PAL = {}, VERTS = new Set([0, 1, 2, 3, 5, 7, 9, 10, 14]);   // là où des touffes poussent ; les autres sols (sable, tôle, chocolat, linge...) restent lisses
  const pal = B.pal = b => { if (PAL[b]) return PAL[b]; const Q = window.C.SOL[b]; let h, p, j, u, m;
    if (!Q) { h = ['#2f9270', '#3fa876', '#54bc7c', '#6ccc82', '#8ad98a', '#aee69a'].map(hx); p = ['#e9dcc6', '#f1e6d2', '#e2d6c6', '#eedcc8', '#e6dccf'].map(hx); j = hx('#bda98c'); u = hx('#9fb583'); m = hx('#c9b799'); }
    else { const g = hx(Q.g), a = hx(Q.a), c = hx(Q.b), n = hx('#1c1c50'), [pa, pj, pl, pm] = Q.p.map(hx); h = [mel(a, n, 0.26), mel(a, n, 0.08), mel(a, g, 0.5), g, mel(g, c, 0.5), mel(g, c, 0.95)]; p = [pa, mel(pa, pl, 0.5), mel(pa, pm, 0.5), mel(pa, pl, 0.25), mel(pa, pm, 0.25)]; j = pj; u = mel(pj, a, 0.55); m = mel(pa, pj, 0.5); }
    const e = window.CZ.EAU[b], lave = b === 4, eau = e ? { base: hx(e[0]), clair: hx(e[1]), fond: hx(e[2]) } : lave ? { base: hx('#f0641c'), clair: hx('#c8401c'), fond: hx('#ffb83c') } : { base: hx('#4aa0e4'), clair: hx('#5cc8e8'), fond: hx('#2a78d0') };
    const f = VERTS.has(b) || b > 27; return PAL[b] = { h, p, j, u, m, eau, lave, vif: f, b }; };

  const T16 = (() => { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d', { willReadFrequently: true }), D = x.createImageData(16, 16); return { c, x, D }; })();
  const pose = (c, x, y) => { T16.x.putImageData(T16.D, 0, 0); c.drawImage(T16.c, x * 16, y * 16); };
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, px = (c, x, y, col) => { c.fillStyle = col; c.fillRect(x, y, 1, 1); };

  /* ---------- l'herbe (ou le sable, la neige...) : six tons qui coulent d'une case à l'autre ---------- */
  B.herbe = (c, x, y, tall, b) => { const H = pal(b).h, d = T16.D.data; for (let v = 0, i = 0; v < 16; v++) for (let u = 0; u < 16; u++, i += 4) { const wx = x * 16 + u, wy = y * 16 + v, k = floor(ton(wx, wy) + (hash(wx, wy, 5) - 0.5) * 0.34), q = H[max(0, min(5, tall ? k - 2 : k))]; d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; d[i + 3] = 255; } pose(c, x, y); };

  /* ---------- le chemin : pavés tous différents, l'herbe déborde sur les bords ---------- */
  B.chemin = (c, x, y, b, at) => { const A = pal(b), H = A.h, d = T16.D.data, N = vert(at(x, y - 1)), S = vert(at(x, y + 1)), O = vert(at(x - 1, y)), E = vert(at(x + 1, y)), f = O && E || N && S ? 0.35 : 1, lg = (a, s) => (1.2 + bruit(a / 5, s, 21) * 4.6 + hash(a, s, 22) * 1.6) * f;
    for (let v = 0, i = 0; v < 16; v++) for (let u = 0; u < 16; u++, i += 4) { const wx = x * 16 + u, wy = y * 16 + v; let e = 99; if (N) e = min(e, v - lg(wx, y)); if (S) e = min(e, 15 - v - lg(wx, y + 50) * 1.15); if (O) e = min(e, u - lg(wy, x + 90) * 0.8); if (E) e = min(e, 15 - u - lg(wy, x + 140) * 0.8); let q, l = 1;
      if (e < 0) q = H[max(0, min(5, floor(ton(wx, wy) + (e > -1.2 ? -1.3 : 0))))];
      else { const li = wy >> 3, dec = (li & 1) * 8, k = floor((wx + dec) / 16), b0 = k * 16 - dec + floor(hash(k, li, 31) * 5), b1 = (k + 1) * 16 - dec + floor(hash(k + 1, li, 31) * 5), av = wx < b0, ki = av ? k - 1 : k, a0 = av ? (k - 1) * 16 - dec + floor(hash(k - 1, li, 31) * 5) : b0, a1 = av ? b0 : b1, r = wy & 7, g = wx - a0, g2 = a1 - 1 - wx;
        q = A.p[floor(hash(ki, li, 32) * 5)]; l = 0.955 + hash(ki, li, 33) * 0.07 + (bruit(wx / 5, wy / 4, 34) - 0.5) * 0.05; if (r === 7 || g2 === 0) { q = A.vif && (hash(wx, wy, 35) > 0.8 || e < 5 && hash(wx >> 1, wy >> 1, 36) > 0.45) ? A.u : A.j; l = 1; } else if (r === 0 || g === 0) l *= 1.055; else if (r === 6 || g2 === 1) l *= 0.94; if ((g === 0 || g2 === 1) && (r === 0 || r === 6)) { q = A.m; l = 1; } if (e < 2.2) l *= 0.86; }
      d[i] = min(255, q[0] * l); d[i + 1] = min(255, q[1] * l); d[i + 2] = min(255, q[2] * l); d[i + 3] = 255; } pose(c, x, y); };

  /* ---------- l'eau (ou la lave, le chocolat...) : claire au bord, profonde au milieu ---------- */
  B.eau = (c, x, y, b, at) => { const A = pal(b), E = A.eau, d = T16.D.data, w = t => t === WA || t === BR, rive = []; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (!w(at(x + i, y + j))) rive.push([i * 16, j * 16]);
    for (let v = 0, i = 0; v < 16; v++) for (let u = 0; u < 16; u++, i += 4) { let m = 16; for (const [a, e] of rive) { const dx = u < a ? a - u : u > a + 15 ? u - a - 15 : 0, dy = v < e ? e - v : v > e + 15 ? v - e - 15 : 0; m = min(m, sqrt(dx * dx + dy * dy)); } const wx = x * 16 + u, wy = y * 16 + v, k = floor((cl((m - 4) / 10) * 0.8 + bruit(wx / 8, wy / 5, 51) * 0.35) * 5) / 5, q = k < 0.5 ? mel(E.clair, E.base, k * 2) : mel(E.base, E.fond, (k - 0.5) * 1.5); d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; d[i + 3] = 255; } pose(c, x, y);
    // des nénuphars, loin du bord, dans les mares des îles vertes et des marais
    if ((b === 0 || b === 9 || b > 27) && !(window.CZ.RIVE && window.CZ.RIVE[b]) && !rive.length && hash(x, y, 320) > 0.45) { const X = x * 16 + 2 + floor(hash(x, y, 322) * 7), Y = y * 16 + 5 + floor(hash(x, y, 323) * 5); R(c, X, Y + 1, 7, 3, '#2c7c54'); R(c, X + 1, Y, 5, 1, '#8ccc6c'); R(c, X, Y + 1, 5, 2, '#4ca85c'); px(c, X + 4, Y + 1, '#226650'); if (hash(x, y, 321) > 0.5) { R(c, X + 2, Y - 1, 3, 2, '#f7b4dc'); px(c, X + 3, Y - 2, '#ffffff'); } } };

  /* ---------- un grain doux posé sur ce qui garde son dessin : places, ponts, falaises, marches, glace ---------- */
  B.grain = (c, x, y, f = 1, dalle = true) => { const d = T16.D.data, t = dalle ? (hash(x, y, 41) - 0.5) * 0.07 : 0; for (let v = 0, i = 0; v < 16; v++) for (let u = 0; u < 16; u++, i += 4) { const wx = x * 16 + u, wy = y * 16 + v, k = (t + (floor(bruit(wx / 7, wy / 6, 42) * 5) / 5 - 0.45) * 0.13 + (bruit(wx / 40, wy / 34, 44) - 0.5) * 0.1) * f, n = k < 0; d[i] = n ? 24 : 255; d[i + 1] = n ? 24 : 250; d[i + 2] = n ? 78 : 226; d[i + 3] = min(90, abs(k) * 255 * (n ? 1.2 : 1.6)); } pose(c, x, y); };

  /* ---------- finir une case : touffes, fleurs, cailloux, et l'herbe qui pend au bord de l'île ---------- */
  const brins = (c, b, a, e) => { const H = pal(b).h, n = floor(ton(a, e)), k = i => rgb(H[max(0, min(5, n + i))]); R(c, a - 1, e, 4, 1, k(-2)); R(c, a - 1, e - 2, 1, 2, k(-1)); R(c, a, e - 4, 1, 4, k(1)); R(c, a + 1, e - 3, 1, 3, k(-1)); R(c, a + 2, e - 4, 1, 3, k(1)); px(c, a - 2, e - 3, k(1)); px(c, a + 3, e - 5, k(1)); };
  B.liane = (c, b, a, y0, L, s) => { const H = pal(b).h; for (let q = 0; q < L; q++) { const x = a + round(sin(q * 0.32 + a) * 1.2); px(c, x, y0 + q, rgb(H[q & 1])); if (q % 3 === 1) { const z = q % 6 < 3 ? 1 : -1; R(c, min(x + z, x + z * 2), y0 + q, 2, 1, rgb(H[3])); px(c, x + z, y0 + q + 1, rgb(H[1])); } } if (s > 0.6) { const f = b === 1 ? ['#e8542c', '#ffb468'] : ['#f7b4dc', '#ffffff']; px(c, a, y0 + L, f[0]); px(c, a + 1, y0 + L, f[1]); } };
  B.fin = (c, x, y, t, b, at, dansSalle) => { if (!vert(t)) return; const A = pal(b), X = x * 16, Y = y * 16, sud = at(x, y + 1) === VI, bord = sud || at(x, y - 1) === VI || at(x - 1, y) === VI || at(x + 1, y) === VI;
    if (sud) for (let p = 0; p < 16; p++) { if ((p < 2 && at(x - 1, y) === VI) || (p > 13 && at(x + 1, y) === VI)) continue; const h = floor(hash(X + p, y, 110) * 4); R(c, X + p, Y + 11 + floor(hash(X + p, y, 111) * 2), 1, 2, rgb(A.h[3])); R(c, X + p, Y + 13, 1, 2, rgb(A.h[2])); R(c, X + p, Y + 15, 1, 1 + h, rgb(A.h[h > 1 ? 1 : 0])); }
    if (t === TL) return;
    if (A.vif) for (let k = 0; k < 2; k++) if (hash(x, y, 60 + k) > 0.45) brins(c, b, X + 3 + floor(hash(x, y, 62 + k) * 10), Y + 6 + floor(hash(x, y, 64 + k) * 7));
    if (sud && dansSalle && A.vif) B.lianes(c, x, y, b);
    if (bord || t !== G) return; const fam = bruit(x / 3.2, y / 3.2, 70);
    if ((b === 0 || b === 5 || b === 10) && fam > 0.58) { const col = [['#ffffff', '#f2d254'], ['#ffd84a', '#e08a1c'], ['#f7b4dc', '#ffe9f4'], ['#b9a4f8', '#f6e8ff']][floor(hash(floor(x / 4), floor(y / 4), 71) * 4)]; for (let k = 0; k < 3; k++) if (hash(x, y, 72 + k) > 0.3) { const a = X + 2 + floor(hash(x, y, 76 + k) * 12), e = Y + 3 + floor(hash(x, y, 80 + k) * 10); px(c, a, e + 2, rgb(A.h[0])); for (const [u, v] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) px(c, a + u, e + v, col[0]); px(c, a, e, col[1]); } }
    else if (A.vif && hash(x, y, 90) > 0.9) { const a = X + 4 + floor(hash(x, y, 91) * 7), e = Y + 7 + floor(hash(x, y, 92) * 5), n = b === 3; R(c, a, e + 1, 5, 2, '#7d8a94'); R(c, a + 1, e, 3, 1, n ? '#ffffff' : '#b7c2c6'); R(c, a, e + 1, 2, 1, n ? '#ffffff' : '#d6dedc'); R(c, a, e + 3, 5, 1, rgb(A.h[0])); }
    else if (b === 3 && hash(x, y, 93) > 0.7) { const a = X + 3 + floor(hash(x, y, 94) * 9), e = Y + 4 + floor(hash(x, y, 95) * 8); px(c, a, e, '#ffffff'); px(c, a + 2, e + 1, '#a8d8ff'); } };
  B.lianes = (c, x, y, b, dx = 0, dy = 0) => { for (let k = 0; k < 3; k++) if (hash(x, y, 100 + k) >= 0.5) B.liane(c, b, x * 16 + 2 + floor(hash(x, y, 103 + k) * 12) + dx, y * 16 + 16 + dy, 5 + floor(hash(x, y, 106 + k) ** 2 * 24), hash(x, y, 109 + k)); };

})();
