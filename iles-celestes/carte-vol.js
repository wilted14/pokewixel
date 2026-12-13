// La mini-carte transparente (Tab) et le voyage avec l'attaque Vol. jeu.js appelle C.CarteVol une fois prêt ;
// la carte est un « menu » à part (menu.carte) : pendant qu'elle est ouverte, tout le reste attend.
'use strict';
C.CarteVol = g => {
  const { CB, F, hero, held, followers, text, R, P, disc, ease, clamp, W, H, npcs, burst, warp, persist, freeAt, rbox } = g, PX = 12, PY = 22, PW = 296, PH = 92, BY = 118, SX = 16, SY = 64, WW = C.OW * 16 - 2 * SX, WH = 848, K = PH / WH, K2 = PW / WW;
  // les lieux où l'on peut se poser : [nom, case d'arrivée, ce qu'on y trouve, « déjà visité » pour une partie d'avant la CS Vol]
  const org = b => !!(F.org & b), L = [
    ['Aubenuée', 47, 27, 'Centre, Boutique, Arène', () => true],
    ['Île de Cristal', 67, 10, 'L\'Antre de Cristal', () => F.badge2],
    ['Île des Foudres', 92, 12, 'Arène de K6, et un étal', () => F.badge2],
    ['Île des Brumes', 87, 30, 'La Grotte des Brumes', () => F.badge3],
    ['Île-Cascade', 98, 48, 'L\'Arène de Toji', () => F.badge3],
    ['Halte des Alizés', 135, 30, 'Centre et Boutique', () => F.badge4],
    ['Refuge du Bois', 199, 35, 'Centre, étal et nouilles', () => F.badge4],
    ['Dojo des Cieux', 208, 11, 'Arène de Kinku, un étal', () => F.badge4],
    ['Île-Marmite', 249, 39, 'Centre et Boutique', () => F.badge5],
    ['Table de Merguez', 267, 51, 'L\'Arène de Merguez', () => F.badge5],
    ['Cimes de Givre', 291, 21, 'Centre et Boutique', () => F.badge6],
    ['Palais de Givre', 300, 12, 'L\'Arène de Drake', () => F.badge6],
    ['Halte des Hélices', 334, 16, 'L\'entrée du Grand Ciel', () => org(2)],
    ['Relais Céleste', 352, 46, 'Centre et étal', () => org(2)],
    ['Anneaux de Zéphyr', 374, 11, 'Les six anneaux', () => org(4)],
    ['Temple Céleste', 428, 32, 'Lugia, et un étal', () => F.lug || F.badge7],
    ['Portail de la Nuit', 444, 25, 'MC RK9, 8e Arène, Ligue', () => F.badge7],
    ['Grotte de Saphir', 341, 9, 'Le nid de Latios', () => false],
    ['Grotte de Rubis', 339, 54, 'Le nid de Latias', () => false],
    ['Grotte du Tonnerre', 103, 9, 'L\'antre de Raikou', () => false],
    ['Antre des Braises', 280, 24, 'L\'antre d\'Entei', () => false],
    ['Source de l\'Aurore', 91, 54, 'L\'antre de Suicune', () => false],
    ['Forge Profonde', 259, 55, 'L\'antre de Heatran', () => false],
    ['Racines du Monde', 430, 50, 'L\'antre de Zygarde', () => false],
    ['Nid de l\'Orage', 417, 47, 'L\'antre de Zeraora', () => false]].map(([n, x, y, d, v], i) => ({ n, x, y, d, v, i }));
  // F.vl : les lieux déjà visités. Une partie d'avant : on les devine avec les badges et le dernier Centre visité.
  if (!F.vl) { F.vl = {}; for (const p of L) if (p.v() || Object.values(F.ex || {}).some(e => Math.abs(e[0] - p.x) < 9 && Math.abs(e[1] - p.y) < 9)) F.vl[p.i] = 1; }
  const vu = p => !!F.vl[p.i], dehors = () => !g.roomOf(), cs = () => CB.bag.some(b => b.id === 'ct:Vol' && b.q > 0), sait = m => m.moves.some(v => v.n === 'Vol'), oiseau = () => CB.team.find(sait);
  const ici = () => { const r = g.roomOf(); return r ? r.out : [hero.tx, hero.ty]; }, loin = (p, q) => Math.hypot(p.x - q[0], p.y - q[1]);
  function tick() { if (hero.ty >= C.OH) return; for (const p of L) if (!F.vl[p.i] && Math.abs(p.x - hero.tx) < 8 && Math.abs(p.y - hero.ty) < 6) { F.vl[p.i] = 1; persist(); } }

  /* ---------- l'image des îles sans le ciel : on voit le jeu au travers ---------- */
  let MIP = null; const moitie = a => { const [c, x] = C.mk(a.width >> 1, a.height >> 1); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, c.width, c.height); return c; };
  function iles() { if (MIP) return MIP; const a = moitie(C.mapShot().img); try { const x = a.getContext('2d'), D = x.getImageData(0, 0, a.width, a.height), d = D.data; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 169) + Math.abs(d[i + 1] - 216) + Math.abs(d[i + 2] - 251) < 14) d[i + 3] = 0; x.putImageData(D, 0, 0); } catch (e) { /* image protégée (jeu ouvert en fichier) : le ciel reste */ } const b = moitie(a), c = moitie(b); return MIP = [[a, 2], [b, 4], [c, 8]]; }
  const image = k => { const q = k * C.scale(); return iles()[q > 0.3 ? 0 : q > 0.16 ? 1 : 2]; };

  /* ---------- ouvrir, choisir, valider ---------- */
  let M = null; const [OV, o] = C.mk(W, H), touche = () => document.body.classList.contains('tactile') ? 'A' : C.nomTouche('act');
  const ouvre = () => { const q = ici(), L2 = L.filter(vu); let s = L2[0]; for (const p of L2) if (loin(p, q) < loin(s, q)) s = p; M = { carte: true, t: 0, sel: s.i, ox: null, non: 0 }; C.sfx('menu'); held.length = 0; return M; };
  // la flèche va vers le lieu le plus proche de ce côté-là ; au bout de la carte, on repart de l'autre bout
  function move(d) { const a = L[M.sel], D = [[0, 1], [-1, 0], [1, 0], [0, -1]][d], L2 = L.filter(p => vu(p) && p !== a); let m = null, best = 1e9; for (const p of L2) { const al = (p.x - a.x) * D[0] + (p.y - a.y) * D[1], ac = Math.abs((p.x - a.x) * D[1]) + Math.abs((p.y - a.y) * D[0]); if (al <= 0 || (d === 0 || d === 3) && ac > 34) continue; const c = d === 0 || d === 3 ? al + ac * 1.6 : al + ac * 0.15; if (c < best) { best = c; m = p; } }
    if (!m && (d === 1 || d === 2)) for (const p of L2) if (!m || (d === 2 ? p.x < m.x : p.x > m.x)) m = p; if (m) { M.sel = m.i; M.non = 0; C.sfx('tick'); } }
  const etat = () => { const p = L[M.sel], m = oiseau(); if (g.roomOf() && g.roomOf().matin) return [0, 'Trop loin ! Prends le Nuage-Taxi.']; if (!dehors()) return [0, 'Sors d\'abord dehors pour t\'envoler.']; if (loin(p, [hero.tx, hero.ty]) < 4) return [0, 'Tu y es déjà !']; if (m) return [1, p.d]; if (cs()) return [0, 'Sac : apprends Vol à un Pokémon.']; return [0, F.badge ? 'CS Vol : demande à une infirmière.' : 'CS Vol : gagne le badge de Max.']; };
  function ok() { const [k] = etat(); if (!k) { C.sfx('bump'); M.non = 0.5; return false; } const p = L[M.sel], m = oiseau(); M = null; g.ferme(); vole(p, m); return true; }
  // un clic : sur un lieu pour le choisir (deux fois pour y aller), sur « Voler », ou à côté pour fermer
  function clic(x, y) { if (y >= 152) { if (x >= 250) ok(); return true; } const V = L.filter(vu); let m = null, best = 13; if (y >= PY && y < PY + PH) for (const p of V) { const q = sur(p); const d = Math.hypot(q[0] - x, q[1] - y); if (d < best) { best = d; m = p; } } else if (y >= BY - 2) { best = 24; for (const p of V) { const q = bas(p), d = Math.hypot(q[0] - x, q[1] - y); if (d < best) { best = d; m = p; } } }
    else { M = null; g.ferme(); C.sfx('menuClose'); return true; } if (!m) return true; if (m.i === M.sel) ok(); else { M.sel = m.i; M.non = 0; C.sfx('tick'); } return true; }

  /* ---------- le dessin ---------- */
  const px = p => [(p.x * 16 + 8 - SX), (p.y * 16 + 8 - SY)], sur = p => { const q = px(p); return [Math.round(PX + q[0] * K - M.ox), Math.round(PY + q[1] * K)]; }, bas = p => { const q = px(p); return [Math.round(PX + q[0] * K2), Math.round(BY + q[1] * K2)]; };
  function update(dt) { M.t += dt; if (M.non > 0) M.non -= dt; const goal = clamp(px(L[M.sel])[0] * K - PW / 2, 0, WW * K - PW); M.ox = M.ox == null ? goal : M.ox + (goal - M.ox) * (1 - Math.exp(-dt * 9)); }
  function draw(c) { if (!M) return; if (M.ox == null) update(0); const k = ease(clamp(M.t / 0.18)), p = L[M.sel], here = ici(), T = M.t, HI = C.hi; HI.length = 0;
    c.globalAlpha = 0.42 * k; R(c, 0, 0, W, H, '#0c1844'); c.globalAlpha = 0.3 * k; rbox(c, PX - 3, PY - 3, PW + 6, PH + 6, '#0c1844'); rbox(c, PX - 3, BY - 2, PW + 6, 35, '#0c1844'); c.globalAlpha = 1;
    { const [im, z] = image(K), w = Math.min(PW / K, WW); HI.push([im, (SX + M.ox / K) / z, SY / z, w / z, WH / z, PX, PY, w * K, PH, 1, 0.86 * k]); } { const [im, z] = image(K2); HI.push([im, SX / z, SY / z, WW / z, WH / z, PX, BY, PW, WH * K2, 1, 0.8 * k]); }
    o.clearRect(0, 0, W, H); const B = (x, y, w, h, col) => { R(o, x + 1, y, w - 2, 1, col); R(o, x + 1, y + h - 1, w - 2, 1, col); R(o, x, y + 1, 1, h - 2, col); R(o, x + w - 1, y + 1, 1, h - 2, col); };
    B(PX - 3, PY - 3, PW + 6, PH + 6, '#bfe0ff'); B(PX - 3, BY - 2, PW + 6, 35, '#8fb8ec');
    // le haut : où l'on est
    { let s = L[0]; for (const q of L) if (loin(q, here) < loin(s, here)) s = q; const lieu = g.roomOf() && g.roomOf().matin ? 'Val-Matin' : loin(s, here) < 12 ? s.n : 'en route', t = (lieu.length > 16 ? '' : 'Ici : ') + lieu, w = t.length * 8 + 12; rbox(o, PX - 3, 3, w, 14, '#27356b'); rbox(o, PX - 2, 4, w - 2, 12, '#fdfaf0'); text(o, t, PX + 3, 6, '#c0392c'); const f = 'Tab : fermer', u = f.length * 8 + 10; rbox(o, PX + PW + 3 - u, 3, u, 14, '#27356b'); text(o, f, PX + PW + 8 - u, 6, '#dcecff'); }
    // les lieux : or = on peut y aller, gris = pas encore visité
    const pt = (q, v, on, r) => { disc(o, q[0], q[1], r + 1, '#1c2450'); disc(o, q[0], q[1], r, v ? on ? '#ffd83c' : '#ffffff' : '#7c88a8'); if (r > 1 && v) P(o, q[0] - 1, q[1] - 1, on ? '#ffffff' : '#bfe0ff'); };
    for (const q of L) { const s = sur(q); if (s[0] > PX + 3 && s[0] < PX + PW - 3) pt(s, vu(q), q === p, vu(q) ? 3 : 2); const b = bas(q); R(o, b[0] - 1, b[1] - 1, 3, 3, '#1c2450'); P(o, b[0], b[1], vu(q) ? q === p ? '#ffd83c' : '#ffffff' : '#7c88a8'); }
    { const x = Math.round(PX + M.ox * K2 / K), w = Math.round(PW * K2 / K); B(x, BY - 1, Math.min(w, PX + PW - x), 33, '#ffd83c'); }
    const h = { x: here[0], y: here[1] }, s = sur(h), b = bas(h), bat = Math.sin(T * 7) > 0, hf = C.heroF && C.heroF[0][0]; if (s[0] > PX - 2 && s[0] < PX + PW + 2) { o.globalAlpha = 0.9; disc(o, s[0], s[1], bat ? 5 : 4, '#e8483c'); o.globalAlpha = 1; if (hf) o.drawImage(hf, s[0] - (hf.width >> 1), s[1] + 3 - hf.height - (bat ? 1 : 0)); } disc(o, b[0], b[1], bat ? 3 : 2, '#1c2450'); disc(o, b[0], b[1], bat ? 2 : 1, '#ff5a4a');
    // le lieu choisi : un cercle et son nom
    { const q = sur(p), r = 7 + (bat ? 1 : 0); for (let a = 0; a < 20; a++) { const u = a / 20 * 6.283 + T; P(o, Math.round(q[0] + Math.cos(u) * r), Math.round(q[1] + Math.sin(u) * r), a & 1 ? '#1c2450' : '#ffd83c'); } const w = p.n.length * 8 + 10, x = clamp(q[0] - (w >> 1), PX, PX + PW - w), y = q[1] - 38 > PY ? q[1] - 36 : q[1] + 12; rbox(o, x, y, w, 14, '#27356b'); rbox(o, x + 1, y + 1, w - 2, 12, '#fff8d8'); text(o, p.n, x + 5, y + 3, '#27356b'); }
    // le bas : ce qu'on y trouve, et le bouton
    const [can, t] = etat(), dx = M.non > 0 ? Math.round(Math.sin(M.non * 50) * 2) : 0; rbox(o, PX - 3, 153, PW + 6, 25, '#27356b'); rbox(o, PX - 2, 154, PW + 4, 23, '#fdfaf0'); if (can) { const m = oiseau(); text(o, t, PX + 3, 156, '#303850'); text(o, 'Avec ' + (m.nick || m.name), PX + 3, 166, '#2c6cd8'); const l = 'Voler ' + touche(), u = l.length * 8 + 10, X = PX + PW - u; rbox(o, X, 157, u, 17, '#a86a10'); rbox(o, X + 1, 158, u - 2, 14, bat ? '#ffe07a' : '#ffd24a'); text(o, l, X + 5, 161, '#5a3400'); } else { text(o, p.n, PX + 3, 156, '#2c4a9a'); text(o, t.length > 37 ? t.slice(0, 37) : t, PX + 3 + dx, 166, '#c0392c'); }
    HI.push([OV, 0, 0, W, H, 0, 0, W, H, 0, k]); }

  /* ---------- le vol : le Pokémon descend, attrape le héros, et repart dans les nuages ---------- */
  let V = null; const place = p => { for (let r = 0; r < 4; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (Math.max(Math.abs(i), Math.abs(j)) === r && freeAt(p.x + i, p.y + j) && C.at(p.x + i, p.y + j) !== C.VOID) return [p.x + i, p.y + j]; return [p.x, p.y]; };
  function vole(p, m) { held.length = 0; hero.mv = 0; hero.sl = null; hero.glide = false; hero.x = hero.tx * 16; hero.y = hero.ty * 16; hero.dir = 0; let t = 0, ph = 0, but = null; V = { m, y: -150, h: 0, a: 0 }; CB.sprite(m.dex, false, m.shiny); C.sfx('pop'); if (C.cry) C.cry(m.dex);
    g.cine(dt => { t += dt;
      if (ph === 0) { const k = clamp(t / 0.75); V.y = -150 * (1 - ease(k)); if (k >= 1) { ph = 1; t = 0; hero.porte = true; followers.forEach(f => { f.on = false; }); burst(hero.tx, hero.ty, '#ffffff', '#cfe6ff'); C.sfx('vent'); } }
      else if (ph === 1) { V.h = t * t * 170; if (t > 1.15) { but = place(p); warp(but[0], but[1], 0); followers.forEach(f => { f.on = false; }); V.h = 190; ph = 2; t = 0; } }
      else if (ph === 2) { const k = clamp(t / 1.1); V.h = 190 * (1 - ease(k)); if (k >= 1) { ph = 3; t = 0; hero.porte = false; C.sfx('bump'); burst(hero.tx, hero.ty, '#ffffff', '#d8e8ff'); followers.forEach(f => { f.on = true; f.pop = 0.4; }); F.vl[p.i] = 1; persist(); } }
      else { V.y = -t * t * 420; if (t > 0.62) { V = null; hero.porte = false; return true; } }
      return false; }); }
  function dessin(c, cx, cy) { if (!V) return; const T = performance.now() / 1000, im = CB.sprite(V.m.dex, false, V.m.shiny), X = Math.round(hero.x - cx) + 8, Y = Math.round(hero.y - cy - V.h), bat = Math.round(Math.sin(T * 11) * 2), w = im && (im.naturalWidth || im.width); if (V.h < 120) { c.globalAlpha = 0.28 * (1 - V.h / 120); disc(c, X, Math.round(hero.y - cy) + 14, 5, '#16203f'); R(c, X - 9, Math.round(hero.y - cy) + 13, 19, 3, '#16203f'); c.globalAlpha = 1; }
    if (hero.porte) { const hf = C.heroF[0][0]; c.drawImage(hf, X - (hf.width >> 1), Y + 16 - hf.height); for (let i = 0; i < 7; i++) { const u = (T * 1.7 + i / 7) % 1; c.globalAlpha = (1 - u) * 0.7; R(c, X - 30 + ((i * 37) % 61), Y - 20 + u * 60, 1, 7, '#ffffff'); } c.globalAlpha = 1; }
    if (!w) return; const b = boite(im, V.m.dex + '-' + V.m.shiny), by = Y + 16 - 18 + V.y + bat; c.drawImage(im, X - Math.round((b[0] + b[1]) / 2), Math.round(by - b[2])); }
  const BOX = {}; function boite(im, cle) { if (BOX[cle]) return BOX[cle]; const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height; let r = [0, w, h]; try { const [c, x] = C.mk(w, h); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, w, h).data; let x0 = w, x1 = 0, y1 = 0; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 40) { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y1 = j; } if (x1) r = [x0, x1, y1]; } catch (e) { r = [0, w, Math.round(h * 0.85)]; } return BOX[cle] = r; }
  // l'infirmière donne la CS, une seule fois, après le badge de Max
  const cadeau = say => { if (!F.badge || cs()) return false; CB.give('ct:Vol'); F.cs = 1; persist(); C.sfx('heal'); say(['Au fait ! Un facteur a laissé un paquet pour toi. Il était pressé. Il volait.', 'Tu reçois la CS Vol !', 'Ouvre ton Sac et apprends-la à un Pokémon qui sait voler.', 'Ensuite, appuie sur Tab, choisis un lieu, et envole-toi !']); return true; };
  return { ouvre, move, ok, clic, update, draw, tick, dessin, cadeau, LIEUX: L, get M() { return M; }, oublie() { M = null; } };
};
