// Les personnages (2026-12-16) en plus beau, à partir de leurs dessins actuels (jamais redessinés au hasard : mêmes habits, même visage).
// Chaque image de 18 × 26 devient une image de 18 × 30 : corps un peu plus long, contour coloré, lumière venue de la gauche, ombre sous la tête, reflets, respiration et pas rebondis.
'use strict';
window.BeauPersos = () => {
  const C = window.C, { mk } = C, W = 18, H0 = 26, cl = v => v < 0 ? 0 : v > 1 ? 1 : v, lum = (r, g, b) => r * 0.3 + g * 0.59 + b * 0.11;
  const peau = (r, g, b) => r > 150 && r > g + 12 && g > b + 6 && g > 90 && r - b < 130 && r - b > 30;
  // à = [tronc, jambes] : combien de lignes on ajoute ; souffle : la tête descend d'un pixel
  function refait(src, sx, sy, plus) { const [k, x] = mk(W, H0); x.drawImage(src, sx, sy, W, H0, 0, 0, W, H0); const D = x.getImageData(0, 0, W, H0).data, A = (u, v) => u >= 0 && v >= 0 && u < W && v < H0 && D[(v * W + u) * 4 + 3] > 127;
    let haut = 0; while (haut < H0 && ![...Array(W)].some((_, u) => A(u, haut))) haut++; const tete = haut + Math.round((H0 - haut) * 0.6), O = new Uint8ClampedArray(D);
    for (let v = 0; v < H0; v++) { let g = W, d = -1; for (let u = 0; u < W; u++) if (A(u, v)) { g = Math.min(g, u); d = u; } for (let u = g; u <= d; u++) { if (!A(u, v)) continue; const i = (v * W + u) * 4; let r = D[i], e = D[i + 1], b = D[i + 2]; const l = lum(r, e, b), bord = !A(u - 1, v) || !A(u + 1, v) || !A(u, v - 1) || !A(u, v + 1);
        if (l < 62 && bord) { // le contour prend la couleur de ce qu'il entoure
          let R = 0, G = 0, B = 0, n = 0; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) { if (!A(u + a, v + c)) continue; const j = ((v + c) * W + u + a) * 4, m = lum(D[j], D[j + 1], D[j + 2]); if (m > 62) { R += D[j]; G += D[j + 1]; B += D[j + 2]; n++; } }
          if (n) { const q = (!A(u, v - 1) || !A(u - 1, v)) && v < tete ? 0.42 : 0.3; r = R / n * q + 8; e = G / n * q * 0.82 + 4; b = B / n * q + 26; } else { r = r * 0.8 + 10; e = e * 0.8 + 8; b = b * 0.9 + 22; } O[i] = r; O[i + 1] = e; O[i + 2] = b; continue; }
        const som = (a, c) => { if (!A(u + a, v + c)) return true; const j = ((v + c) * W + u + a) * 4; return lum(D[j], D[j + 1], D[j + 2]) < 62; }, w = (u - g) / Math.max(1, d - g); let f = 1.08 - 0.2 * cl((w - 0.45) / 0.55), froid = 0.07 * cl((w - 0.5) / 0.5);
        if (l < 62) { f = 1.12; if (som(0, -1) && !som(-1, 0) && v < tete) f = 1.3; } else { if (som(0, -1) && w < 0.72) f += 0.1; if (som(-1, 0) && w < 0.5) f += 0.07; if (som(0, 1)) { f -= 0.1; froid += 0.05; } if (som(1, 0) && w > 0.5) { f -= 0.08; froid += 0.04; } }
        if (v >= tete && v < tete + 2 && l > 62) { f *= v === tete ? 0.8 : 0.92; froid += 0.07; } if (peau(r, e, b)) { f = 1 + (f - 1) * 0.6; froid *= 0.4; } if (v > H0 - 4) f *= 0.93;
        O[i] = Math.min(255, r * f * (1 - froid) + (f > 1.05 ? 6 : 0)); O[i + 1] = Math.min(255, e * f * (1 - froid * 0.6) + (f > 1.05 ? 4 : 0)); O[i + 2] = Math.min(255, b * f * (1 + froid)); } }
    const lignes = []; for (let v = haut; v < H0; v++) { lignes.push(v); if (plus && v === tete + 2) lignes.push(v); if (plus && v === H0 - 5) lignes.push(v); if (plus && v === H0 - 4) lignes.push(v); }
    return { O, lignes, tete, haut }; }
  const pose = (S, mode) => { let L = S.lignes; const pied = 30; if (mode === 1) { const i = L.findIndex((v, n) => n && L[n - 1] === v); if (i > 0) L = L.filter((_, n) => n !== i); } else if (mode === 2) { const i = L.indexOf(S.tete + 1); L = [...L.slice(0, i), S.tete + 1, ...L.slice(i)]; }   // 1 : souffle, 2 : le haut du pas
    const [c, x] = mk(W, pied), I = x.createImageData(W, pied), y0 = pied - L.length; L.forEach((v, n) => { if (y0 + n >= 0) I.data.set(S.O.subarray(v * W * 4, (v + 1) * W * 4), (y0 + n) * W * 4); }); x.putImageData(I, 0, 0); return c; };
  const M = new Map(), de = (src, sx, sy, plus, mode) => { let m = M.get(src); if (!m) M.set(src, m = {}); const k = sx + '_' + sy + '_' + plus; let e = m[k]; if (!e) e = m[k] = { S: refait(src, sx, sy, plus), p: [] }; return e.p[mode] || (e.p[mode] = pose(e.S, mode)); };
  return { de, refait, pose };
};
