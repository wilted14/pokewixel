// Maquette « Îles Célestes » — combats 2D à l'ancienne (déroulé des jeux de la 3e génération) :
// Attaque / Sac / Pokémon / Fuite, sprites de face et de dos, barres de PV, capture, expérience.
// L'interface est dessinée par ce code ; les sprites des Pokémon viennent du dépôt PokeAPI, déjà utilisé par le jeu.
'use strict';
C.Combat = ui => {
  const { g, text, box, wrap, ico, img, ok } = ui, { W, H, R, P, ell, disc, mk, outline } = C;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k), easeOut = k => 1 - (1 - k) * (1 - k), rnd = Math.random;
  const SPR = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
  const BR = C.BR = (() => { try { return window.parent !== window && window.parent.__celeste || null; } catch (e) { return null; } })();   // le jeu 3D, quand cette page tourne dedans
  // les réglages, partagés avec le monde 3D (même mémoire du navigateur) : volume des sons, vitesse du texte, touches
  const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } }, lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const OPT = C.opt = (o => ({ sfx: o.sfx >= 0 && o.sfx <= 100 ? +o.sfx : 90, music: o.music >= 0 && o.music <= 100 ? +o.music : 70, text: [0.5, 1, 2.2].includes(o.text) ? o.text : 1 }))(lsGet('pokewiwi-options'));
  const setOpt = (k, v) => { OPT[k] = v; if (BR && BR.opt) BR.opt(k, v); else { const o = lsGet('pokewiwi-options'); o[k] = v; lsSet('pokewiwi-options', o); } };
  const KDEF = { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD', run: 'ShiftLeft', jump: 'Space', act: 'KeyE', bag: 'KeyI', team: 'KeyP', map: 'KeyC', dex: 'KeyX', lots: 'KeyL', cap: 'KeyT', ball: 'KeyB', comp: 'KeyV', time: 'KeyH', mute: 'KeyM' };   // les mêmes actions et les mêmes touches de départ que le monde 3D
  const KEYS = C.keys = BR && BR.keys ? BR.keys : (() => { const bind = Object.assign({}, KDEF, lsGet('pokewiwi-touches')); for (const a in bind) if (!(a in KDEF)) delete bind[a];
    return { bind, set(a, code) { const other = Object.keys(bind).find(k => bind[k] === code), old = bind[a]; if (other === a) return null; bind[a] = code; if (other) bind[other] = old; lsSet('pokewiwi-touches', bind); return other || null; }, reset() { Object.assign(bind, KDEF); lsSet('pokewiwi-touches', bind); } }; })();
  const KEY_ACTS = [['up', 'Avancer'], ['down', 'Reculer'], ['left', 'Gauche'], ['right', 'Droite'], ['run', 'Courir'], ['act', 'Valider / parler'], ['bag', 'Ouvrir le sac'], ['team', "Ouvrir l'équipe"]], K_RESERVED = new Set(['Escape', 'Tab', 'Enter', 'NumpadEnter', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'F5', 'F11', 'F12', 'MetaLeft', 'MetaRight']);
  C.keyAct = code => { const b = KEYS.bind; for (const [a] of KEY_ACTS) if (b[a] === code) return a; return code === 'ShiftRight' && b.run === 'ShiftLeft' ? 'run' : null; };   // l'action liée à une touche, parmi celles qui servent ici
  const KN = { Mouse1: 'Clic molette', Mouse2: 'Clic droit', Mouse3: 'Souris arrière', Mouse4: 'Souris avant', Space: 'Espace', ShiftLeft: 'Maj', ShiftRight: 'Maj droite', ControlLeft: 'Ctrl', ControlRight: 'Ctrl droite', AltLeft: 'Alt', AltRight: 'Alt Gr', CapsLock: 'Verr. Maj', Backspace: 'Retour', Delete: 'Suppr', Insert: 'Inser' }, AZ = { KeyQ: 'A', KeyW: 'Z', KeyA: 'Q', KeyZ: 'W', Semicolon: 'M', KeyM: ',' };
  let KLAY = null; try { navigator.keyboard.getLayoutMap().then(m => { KLAY = m; }).catch(() => { }); } catch (e) { }
  const keyName = C.keyName = code => { if (BR && BR.keys && BR.keys.name) return BR.keys.name(code); if (!code) return '-'; if (KN[code]) return KN[code]; const l = KLAY && KLAY.get(code); if (l && l.trim()) return l.toUpperCase(); if (/^fr/i.test(navigator.language || '') && !KLAY && AZ[code]) return AZ[code]; if (/^Key[A-Z]$/.test(code)) return code.slice(3); if (/^Digit\d$/.test(code)) return code.slice(5); return code; };
  // « super chromatique » (1 sur 1024, shiny = 2) : l'image normale, repeinte. Huit styles différents ; chaque espèce a toujours le sien (de face, de dos et en icône)
  // un style reçoit teinte, saturation, lumière, hauteur dans l'image (0 en haut, 1 en bas) et « gris ? », et rend teinte, saturation, lumière
  const SUP = [(h, s, l, v, n) => n ? [0.6, l > 0.82 ? 0.45 : 0.5, l] : [h + 0.5, s * 1.15, l],   // 0 : couleurs opposées, blancs bleutés
    (h, s, l, v, n) => n ? [0.77, 0.5, l * 0.96] : [h + 0.36, s * 1.15, l],   // 1 : améthyste
    (h, s, l, v, n) => n ? [0.43, 0.5, l * 0.96] : [h - 0.28, s * 1.1, l],   // 2 : jade
    (h, s, l, v, n) => n ? [0.125, 0.9, l * 0.86] : [0.7, 0.26, 0.1 + l * 0.42],   // 3 : or et nuit
    (h, s, l, v, n) => n ? [0.93, 0.65, 0.12 + l * 0.82] : [h + 0.62, s * 1.1, 0.08 + l * 0.92],   // 4 : rose givré
    (h, s, l, v, n) => n ? [0.65, 0.5, 0.08 + l * 0.42] : [h + 0.44, Math.max(0.75, s * 1.2), 0.06 + l * 0.94],   // 5 : nuit étoilée, les blancs deviennent bleu profond
    (h, s, l, v, n) => [0.46 + v * 0.5, n ? 0.6 : 0.8, l],   // 6 : aurore, un dégradé turquoise, violet, rose de haut en bas
    (h, s, l, v, n) => n ? [0.02, 0.28, 0.08 + l * 0.34] : [0.015 + l * 0.1, 1, 0.05 + l * 0.9]];   // 7 : braise sur roche noire
  const supOf = key => { let d = +String(key).replace(/\D/g, '') || 0; for (const b in MEGA) if (String(MEGA[b].spr) === String(key).slice(1)) { d = MEGA[b].d || +b || d; break; } const ty = ((DEX[d] || [])[1]) || [], i = (Math.imul(d, 2654435761) >>> 0) % 8, no = { 1: ['Poison'], 2: ['Plante', 'Insecte'], 3: ['Ténèbres', 'Spectre'], 4: ['Fée'], 7: ['Feu', 'Combat'] }[i]; return SUP[no && no.some(t => ty.includes(t)) ? (d & 1 ? 0 : 6) : i]; };   /* une Méga garde le style de son espèce ; pas de vert sur un Plante, pas de feu sur un Feu */
  const supers = {}, supIm = C.supIm = (src, key, alt) => { if (supers[key]) return supers[key]; const c = supers[key] = document.createElement('canvas'); c.width = c.height = 0;
    const go = im => { const done = () => { if (!im.naturalWidth) { if (alt) { const a = alt(); alt = null; go(a); } return; } const w = im.naturalWidth, h = im.naturalHeight; c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
        try { const d = x.getImageData(0, 0, w, h), p = d.data, sty = supOf(key); let y0 = h, y1 = 0; for (let i = 3; i < p.length; i += 4) if (p[i]) { const y = (i >> 2) / w | 0; if (y < y0) y0 = y; if (y > y1) y1 = y; } for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; const r = p[i] / 255, gg = p[i + 1] / 255, b = p[i + 2] / 255, mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), dl = mx - mn; let l = (mx + mn) / 2, hh = 0, s = 0;
            if (dl > 0.001) { s = dl / (1 - Math.abs(2 * l - 1)); hh = mx === r ? ((gg - b) / dl + 6) % 6 : mx === gg ? (b - r) / dl + 2 : (r - gg) / dl + 4; hh /= 6; }
            if (l < 0.13) continue;   // les contours restent sombres
            { const o = sty(hh, s, l, (((i >> 2) / w | 0) - y0) / Math.max(1, y1 - y0), s < 0.2); hh = ((o[0] % 1) + 1) % 1; s = Math.min(1, o[1]); l = Math.max(0, Math.min(0.97, o[2])); }
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s, pp = 2 * l - q, f = t => { t = (t % 1 + 1) % 1; return t < 1 / 6 ? pp + (q - pp) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? pp + (q - pp) * (2 / 3 - t) * 6 : pp; };
            p[i] = Math.round(f(hh + 1 / 3) * 255); p[i + 1] = Math.round(f(hh) * 255); p[i + 2] = Math.round(f(hh - 1 / 3) * 255); } x.putImageData(d, 0, 0); } catch (e) { }
        c.naturalWidth = w; c.naturalHeight = h; c.complete = true; };
      if (im.complete) done(); else { im.addEventListener('load', done); im.addEventListener('error', done); } }; go(src); return c; };
  // Méga-Évolutions inventées pour le jeu : aucune image toute faite. On part du dessin de l'espèce, on change ses couleurs,
  // puis on redessine par-dessus, pixel par pixel (une lettre = une couleur de pal, « _ » efface, « . » ne touche à rien).
  // petits outils de dessin pour les Méga inventées : trait, polygone plein bordé de noir, éclair, arc électrique (derrière le Pokémon)
  const KIT = (px, back) => { const ln = (x0, y0, x1, y1, f) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) f(Math.round(x0 + (x1 - x0) * i / (n || 1)), Math.round(y0 + (y1 - y0) * i / (n || 1))); };
    const poly = (pts, ch, out = '#', paint = px) => { const ys = pts.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), on = new Set(); for (let y = y0; y <= y1; y++) { const xs = []; for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if ((ay <= y + 0.5 && by > y + 0.5) || (by <= y + 0.5 && ay > y + 0.5)) xs.push(ax + (y + 0.5 - ay) * (bx - ax) / (by - ay)); } xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) on.add(x + ',' + y); }
      for (let i = 0; i < pts.length; i++) ln(pts[i][0], pts[i][1], pts[(i + 1) % pts.length][0], pts[(i + 1) % pts.length][1], (x, y) => on.add(x + ',' + y));
      const has = (x, y) => on.has(x + ',' + y); for (const k of on) { const [x, y] = k.split(',').map(Number), edge = !has(x - 1, y) || !has(x + 1, y) || !has(x, y - 1) || !has(x, y + 1); paint(x, y, edge && out ? out : typeof ch === 'function' ? ch(x, y) : ch); } };
    const bolt = (pts, core, side) => { for (let i = 0; i + 1 < pts.length; i++) ln(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], (x, y) => { px(x + 1, y, side); px(x, y + 1, side); }); for (let i = 0; i + 1 < pts.length; i++) ln(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], (x, y) => px(x, y, core)); };
    const arc = pts => { for (let i = 0; i + 1 < pts.length; i++) ln(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], (x, y) => { back(x, y, 'C'); back(x + 1, y, 'c'); }); for (let i = 0; i + 1 < pts.length; i++) ln(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], (x, y) => back(x, y, 'W')); };
    return { ln, poly, bolt, arc }; };
  const MADE = { m55: { dex: 55, swap: { a4c5ff: '8fd0ff', '8bacd5': '3f6fd0', '7b7bb4': '2b2f86', '31526a': '101a4a' },   // un corps bien plus sombre
    pal: { '#': '101010', D: '101a4a', B: '3f6fd0', L: '8fd0ff', S: '2b2f86', C: '7ff6ff', c: '2fb4ee', W: 'ffffff', r: 'de1818', R: '8b0000', p: 'ff8a9a' },
    draw(row, px, back, rear) {
      // l'aura : des flammes d'eau qui montent du sol, derrière lui (back ne peint que là où il n'y a rien)
      const flame = (x, yb, h, wid, ph) => { for (let k = 0; k <= h; k++) { const t = k / h, Y = yb - k, w = Math.max(1, Math.round(wid * (1 - Math.pow(t, 1.4)))), cx = x + Math.round(Math.sin(k * 0.42 + ph) * 1.6 * t), L = cx - (w >> 1); for (let j = 0; j < w; j++) back(L + j, Y, w >= 3 && (j === 0 || j === w - 1) ? 'c' : w >= 5 && j === (w >> 1) && t < 0.55 ? 'W' : 'C'); } };
      if (!rear) { flame(20, 79, 11, 5, 0.5); flame(29, 79, 20, 7, 2.2); flame(46, 79, 16, 7, 4); flame(60, 79, 12, 5, 1.2); flame(68, 79, 19, 7, 5.2); flame(77, 79, 10, 5, 3); }
      // une lame : base (x0, yb), longueur, pente vers l'arrière, largeur selon la hauteur ; pointe lumineuse
      const blade = (x0, yb, len, sl, W, col, edge) => { let top = x0; for (let k = 0; k < len; k++) { const Y = yb - k, w = W(k), L = x0 + Math.floor(k * sl), tip = k >= len - 3; top = L; px(L - 1, Y, 'D'); for (let j = 0; j < w; j++) px(L + j, Y, tip ? (k === len - 1 ? 'W' : 'C') : j === 0 && (edge || w > 2) ? (edge || 'L') : j === w - 1 && w > 2 ? 'S' : col); px(L + w, Y, '#'); } px(top, yb - len, 'D'); };
      if (rear) {   // de dos : la même aura, la même couronne de cinq lames (penchées vers l'arrière), le trident au bout de la queue, la lame du bras
        flame(17, 75, 8, 5, 3.3); flame(24, 75, 12, 5, 0.5); flame(33, 75, 19, 7, 2.2); flame(44, 75, 14, 7, 4); flame(64, 75, 12, 5, 1.2); flame(70, 75, 19, 7, 5.2); flame(77, 75, 10, 5, 3);
        for (let Y = 19; Y <= 26; Y++) for (let X = 37; X <= 58; X++) px(X, Y, '_');
        blade(38, 27, 7, -0.55, k => k < 3 ? 2 : 1, 'S'); blade(41, 27, 13, -0.4, k => k < 5 ? 3 : k < 10 ? 2 : 1, 'B'); blade(45, 27, 19, -0.25, k => k < 8 ? 4 : k < 13 ? 3 : k < 16 ? 2 : 1, 'B'); blade(50, 27, 13, -0.1, k => k < 5 ? 3 : k < 10 ? 2 : 1, 'B'); blade(54, 27, 8, 0.1, k => k < 4 ? 2 : 1, 'B'); px(57, 26, 'D');
        px(24, 13, 'D'); row(23, 14, 'DW#'); row(23, 15, 'DC#'); row(23, 16, 'DC#'); row(17, 17, 'D.....DC#.....D'); row(16, 18, 'DW#...DCB#...DW#'); row(16, 19, 'DC#...DBB#...DC#'); row(16, 20, 'DCB#..DBB#..DCB#'); row(16, 21, 'DBB#..DBB#..DBB#'); row(17, 22, 'DBBDDDBBDDDBB#');
        row(18, 23, 'DLBBBBBBBBB#'); row(19, 24, 'DLBBBBBBB#'); row(20, 25, 'DLBBBBB#'); row(21, 26, 'DBBBB#'); row(22, 27, 'DBBB#'); for (let Y = 28; Y <= 34; Y++) row(23, Y, 'DB#');
        blade(60, 46, 12, 0.5, k => Math.max(1, 6 - (k >> 1)), 'B', 'C'); return; }
      // la couronne : les petites pointes de la tête laissent la place à cinq longues lames
      for (let Y = 16; Y <= 24; Y++) for (let X = 36; X <= 54; X++) px(X, Y, '_');
      blade(55, 26, 9, 1, k => k < 4 ? 2 : 1, 'B'); blade(50, 24, 13, 0.8, k => k < 5 ? 3 : k < 10 ? 2 : 1, 'B'); blade(45, 24, 19, 0.5, k => k < 8 ? 4 : k < 13 ? 3 : k < 16 ? 2 : 1, 'B'); blade(41, 24, 14, 0.3, k => k < 6 ? 3 : k < 11 ? 2 : 1, 'B'); blade(37, 24, 8, 0.12, k => k < 4 ? 2 : 1, 'S');
      // la gemme du front, devenue énorme
      row(38, 31, 'LLL'); row(38, 32, 'BBB'); row(39, 33, 'BB'); row(39, 28, 'R'); row(38, 29, 'RrR'); row(37, 30, 'RrWrR'); row(37, 31, 'RprrR'); row(38, 32, 'RrR'); row(39, 33, 'R');
      // les yeux brillent et laissent une traînée de lumière
      px(36, 33, 'C'); px(36, 34, 'W'); px(45, 33, 'C'); px(43, 34, 'W'); px(44, 34, 'C'); px(45, 34, 'W'); px(44, 35, 'W'); px(45, 35, 'C'); px(42, 35, 'C'); row(46, 32, 'CC'); row(48, 31, 'Cc'); row(50, 30, 'c');
      // la queue finit en grand trident
      px(72, 13, 'D'); row(71, 14, 'DW#'); row(71, 15, 'DC#'); row(71, 16, 'DC#'); row(65, 17, 'D.....DC#.....D'); row(64, 18, 'DW#...DCB#...DW#'); row(64, 19, 'DC#...DBB#...DC#'); row(64, 20, 'DCB#..DBB#..DCB#'); row(64, 21, 'DBB#..DBB#..DBB#'); row(65, 22, 'DBBDDDBBDDDBB#');
      row(66, 23, 'DLBBBBBBBBB#'); row(67, 24, 'DLBBBBBBB#'); row(68, 25, 'DLBBBBB#'); row(69, 26, 'DBBBB#'); row(70, 27, 'DBBB#'); for (let Y = 28; Y <= 33; Y++) row(71, Y, 'DB#');
      // une lame d'eau sur chaque bras
      blade(56, 39, 12, 0.55, k => Math.max(1, 6 - (k >> 1)), 'B', 'C'); blade(20, 39, 11, 0.5, k => Math.max(1, 5 - (k >> 1)), 'B', 'C'); } },
    // Méga-Libégon, pour K6 : un dragon d'orage. Corps bleu nuit, ailes jaunes traversées d'un éclair, couronne et queue en éclair, arcs électriques autour
    m330: { dex: 330, regionsBack: [{ seeds: [[33, 30], [71, 32]], over: ['b4de73', '8ba452', 'deff8b', '83bd62'], swap: { b4de73: 'ffe14a', '8ba452': 'f2a516', deff8b: 'fff6b0', '83bd62': 'e8b830' } }], regions: [{ seeds: [[20, 30], [16, 27], [65, 30], [60, 36], [55, 42]], over: ['b4de73', '8ba452', 'deff8b', '83bd62'], swap: { b4de73: 'ffe14a', '8ba452': 'f2a516', deff8b: 'fff6b0', '83bd62': 'e8b830' } }],
      swap: { b4de73: '3a4f9e', '8ba452': '2a3878', deff8b: '6d86d6', '83bd62': '34489a', '526220': '121a44', '94d59c': 'f2d43c', '6aa473': 'c08a10', '315a5a': '4a2c06', '5a7b52': '7a5a10', de6273: '6ff2ff', cd394a: '2fb4ee', '832939': '1a3a8a', ffa4b4: 'e0fbff' },
      pal: { '#': '101010', N: '121a44', f: '1a3a8a', B: '3a4f9e', Y: 'ffe14a', A: 'f2a516', C: '6ff2ff', c: '2fb4ee', W: 'ffffff', G: 'f2d43c', O: 'c08a10' },
      draw(row, px, back, rear) { const { poly, bolt, arc } = KIT(px, back);
        if (rear) {   // de dos : ailes jaunes (regionsBack) traversées d'un éclair, crête en éclair, arcs électriques, et la queue qui finit en grand éclair
          arc([[88, 30], [92, 33], [89, 35], [94, 38]]); arc([[72, 9], [77, 11], [75, 14], [81, 16]]); arc([[31, 5], [27, 8], [30, 10], [26, 14]]); arc([[88, 52], [92, 55], [89, 57], [94, 61]]);
          // les trois palmes de la queue s'effacent ; le coin d'aile qu'elles cachaient est redessiné
          [[27, 25, 26], [28, 24, 26], [29, 23, 26], [30, 22, 26], [31, 21, 26], [32, 20, 26], [33, 20, 26], [34, 20, 31], [35, 20, 31], [36, 20, 30], [37, 20, 29], [38, 20, 28], [39, 20, 27], [40, 20, 26], [41, 20, 27], [42, 21, 28], [43, 21, 29], [44, 22, 30], [45, 23, 31], [46, 24, 31], [47, 26, 31]].forEach(([Y, a, b]) => { for (let X = a; X <= b; X++) px(X, Y, '_'); });
          row(24, 28, 'fcY'); row(25, 29, 'fc'); row(26, 30, 'fc'); for (let Y = 31; Y <= 37; Y++) { px(26, Y, 'f'); px(27, Y, 'c'); } row(28, 34, 'YYYY'); row(28, 35, 'YYYY'); row(28, 36, 'YYY'); row(28, 37, 'YY'); row(27, 38, 'fc'); px(27, 39, 'f');
          bolt([[25, 24], [32, 29], [29, 31], [38, 37], [35, 38], [43, 43]], 'N', 'A'); bolt([[80, 25], [70, 30], [73, 32], [62, 37], [65, 38], [57, 43]], 'N', 'A');
          poly([[59, 20], [63, 9], [59, 11], [60, 3], [52, 16], [56, 15], [54, 21]], (x, y) => y < 9 ? 'W' : 'Y');
          poly([[6, 14], [13, 27], [9, 27], [20, 43], [17, 31], [22, 31], [14, 15]], (x, y) => y < 22 ? 'W' : 'Y'); return; }
        arc([[11, 20], [7, 24], [10, 26], [5, 31]]); arc([[79, 18], [84, 20], [82, 23], [88, 25]]); arc([[86, 50], [90, 53], [87, 55], [92, 59]]);   /* rien sous ses pieds : le dessin se pose sur son socle */ arc([[9, 46], [5, 50], [8, 51], [4, 56]]);
        bolt([[17, 27], [25, 31], [21, 33], [31, 39], [27, 40], [35, 45]], 'N', 'A'); bolt([[73, 25], [64, 30], [68, 32], [57, 38], [61, 39], [52, 44]], 'N', 'A');
        poly([[37, 20], [33, 9], [37, 11], [36, 2], [44, 16], [40, 15], [42, 21]], (x, y) => y < 8 ? 'W' : 'Y');
        for (let Y = 37; Y <= 51; Y++) for (let X = 62; X <= 77; X++) px(X, Y, '_');
        poly([[90, 30], [82, 42], [87, 42], [73, 56], [77, 46], [71, 46], [82, 31]], (x, y) => y < 38 ? 'W' : 'Y'); } },
    // Méga-Mewtwo V, pour Max : Mewtwo devenu ombre. Corps noir violacé, couronne en V, ailes d'ombre en V, ventre et queue d'un bleu spectral, une sphère de vide dans la main
    m150: { dex: 150, swap: { ded5e6: '3c3658', b4acc5: '2b2742', '837b9c': '1d1a2f', '393952': '0d0b18', eee6ee: '5e5886', ffffff: 'a8a2d8', '6a319c': '1fb8c8', '9441bd': '4fe6e6', b44aee: 'c8fff8', '392052': '0a4a5a' },
      pal: { '#': '0d0b18', K: '0d0b18', B: '3c3658', C: '4fe6e6', c: '1fb8c8', T: '0a4a5a', W: 'ffffff', M: 'ff3fa4', m: 'b0186a', P: 'ff9ad0', V: '4a1f7a', v: '2c1050', U: '7a3ab8' },
      draw(row, px, back, rear) { const { poly, ln } = KIT(px, back);
        if (rear) {   // de dos : les mêmes ailes d'ombre en V, les deux grandes cornes à liseré bleu, la sphère de vide au bout de la main
          poly([[52, 42], [91, 6], [81, 24], [88, 23], [73, 37], [79, 37], [62, 49]], (x, y) => (x + y) % 8 === 0 ? 'M' : (x + y) % 8 === 1 ? 'U' : 'V', 'v', back);
          poly([[42, 42], [5, 6], [14, 24], [7, 23], [22, 37], [16, 37], [32, 49]], (x, y) => (x - y + 96) % 8 === 0 ? 'M' : (x - y + 96) % 8 === 1 ? 'U' : 'V', 'v', back);
          for (let Y = 16; Y <= 19; Y++) for (let X = 39; X <= 57; X++) px(X, Y, '_');
          poly([[41, 24], [30, 5], [49, 20]], 'B'); poly([[47, 20], [66, 5], [55, 25]], 'B');
          ln(31, 7, 42, 22, (x, y) => { px(x + 1, y, 'C'); px(x + 2, y, 'c'); }); ln(65, 7, 54, 22, (x, y) => { px(x - 1, y, 'C'); px(x - 2, y, 'c'); });
          for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const r = Math.hypot(x, y); if (r <= 7.2) back(84 + x, 49 + y, r > 6.2 ? 'T' : r > 5.2 ? 'C' : r > 4.4 ? 'M' : 'K'); } back(82, 47, 'W'); back(83, 46, 'P');
          ln(43, 39, 47, 46, (x, y) => px(x, y, 'M')); ln(51, 39, 47, 46, (x, y) => px(x, y, 'M')); return; }
        poly([[50, 46], [93, 4], [82, 24], [90, 22], [74, 40], [80, 39], [62, 52]], (x, y) => (x + y) % 8 === 0 ? 'M' : (x + y) % 8 === 1 ? 'U' : 'V', 'v', back);
        poly([[40, 44], [3, 8], [12, 27], [4, 26], [20, 40], [14, 40], [30, 52]], (x, y) => (x - y + 96) % 8 === 0 ? 'M' : (x - y + 96) % 8 === 1 ? 'U' : 'V', 'v', back);
        poly([[39, 25], [27, 5], [48, 20]], 'B'); poly([[45, 20], [65, 5], [53, 26]], 'B');   /* pointes à y = 4 au moins : en combat, le haut de l'image est coupé */
        ln(28, 7, 41, 22, (x, y) => { px(x + 1, y, 'C'); px(x + 2, y, 'c'); }); ln(63, 7, 50, 23, (x, y) => { px(x - 1, y, 'C'); px(x - 2, y, 'c'); });
        row(44, 20, 'KMMK'); row(44, 21, 'MPMm'); row(45, 22, 'Mm');   /* le joyau au milieu de la tête (x = 46) */
        for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const r = Math.hypot(x, y); if (r <= 7.2) back(10 + x, 52 + y, r > 6.2 ? 'T' : r > 5.2 ? 'C' : r > 4.4 ? 'M' : 'K'); } back(8, 50, 'W'); back(9, 49, 'P');
        row(44, 40, 'M...M'); row(44, 41, 'M...M'); row(45, 42, 'M.M'); row(45, 43, 'MPM'); row(46, 44, 'M'); } },
    // Méga-Pohmarmotte, pour Kinku : le Maître du Tonnerre. Crinière dressée, couronne de tambours d'orage dans le dos, poings de foudre, ceinture noire et queue en éclair
    m923: { dex: 923, swap: { f89a0e: 'ffae1c', d97e07: 'f2780c', c46521: 'd2431a', '703912': '5a1210', f5e1b1: 'ffffff', cdb894: 'bfe6ff', '7e7247': '2f6fc0', f7d43c: 'fff04a', d9ae41: 'ffc800', '007573': '35f0ff', f2f2f2: 'ffffff', ae6c0b: 'd2551a', f6a200: 'ffb41e', '7c4804': '6a1812', ccb095: 'bfe6ff', fdebba: 'ffffff', '716355': '2f6fc0' },
      pal: { '#': '14101c', o: 'ffae1c', q: 'f2780c', r: 'd2431a', b: '5a1210', Y: 'ffe14a', G: 'e8a012', g: '9a5a08', W: 'ffffff', w: 'fff6c0', s: 'bfe6ff', C: '6ff6ff', c: '1fb4f0', B: '1f5cc0', K: '2a2638', k: '4c4666', R: 'e8283c', u: 'd2551a' },
      draw(row, px, back, rear) { const { ln, poly, bolt } = KIT(px, back), CX = 48, CY = 46;
        // une mèche : large à la base, pointue au bout, un reflet clair d'un côté ; la pointe est blanche, comme chauffée par la foudre
        const lock = (bx, by, w, tx, ty, put = px) => { const n = Math.hypot(tx - bx, ty - by), nx = -(ty - by) / n, ny = (tx - bx) / n, P1 = [Math.round(bx + nx * w), Math.round(by + ny * w)], P2 = [Math.round(bx - nx * w), Math.round(by - ny * w)], mx = (bx + tx) / 2 + nx * w * 0.5, my = (by + ty) / 2 + ny * w * 0.5;
          poly([P1, [Math.round(mx + nx * w * 0.35), Math.round(my + ny * w * 0.35)], [tx, ty], [Math.round(mx - nx * w * 1.1), Math.round(my - ny * w * 1.1)], P2], (x, y) => { const k = ((x - bx) * (tx - bx) + (y - by) * (ty - by)) / n / n, sd = (x - bx) * nx + (y - by) * ny; return k > 0.8 ? 'W' : k > 0.6 ? (sd > 0 ? 'w' : 'Y') : k > 0.3 ? (sd > 0.5 ? 'Y' : 'o') : sd > 1 ? 'o' : 'q'; }, 'b', put); ln(P1[0], P1[1], P2[0], P2[1], (x, y) => put(x, y, 'o')); };
        const drum = (x0, y0, put) => { for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const r = Math.hypot(x, y); if (r <= 6.7) put(x0 + x, y0 + y, r > 5.6 ? '#' : r > 4.2 ? (x + y < 0 ? 'Y' : 'G') : r > 3.4 ? 'g' : x + y < -1 ? 'W' : 'w'); } for (const [x, y] of [[1, -3], [0, -2], [-1, -1], [0, -1], [1, -1], [1, 0], [0, 1], [-1, 2]]) put(x0 + x, y0 + y, 'R'); };
        const halo = (put, skip) => { for (let a = -118; a <= 118; a += 0.5) { const t = a * Math.PI / 180, sx = Math.sin(t), cy = -Math.cos(t); for (const [r, ch] of [[38.6, '#'], [41.4, '#'], [39.4, 'G'], [40.5, 'Y']]) put(Math.round(CX + sx * r), Math.round(CY + cy * r), ch); }
          for (const a of [-98, -64, -31, 31, 64, 98]) { if (skip === a) continue; const t = a * Math.PI / 180; drum(Math.round(CX + Math.sin(t) * 40), Math.round(CY - Math.cos(t) * 40), put); } };
        const spark = (pts, put) => { for (let i = 0; i + 1 < pts.length; i++) ln(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], (x, y) => { put(x + 1, y, 'c'); put(x, y, 'C'); }); for (const [x, y] of pts) put(x, y, 'W'); };
        // un poing de foudre : grosse patte blanche, trois doigts serrés, un pouce, un halo bleu
        const fist = (x0, y0, r, fl) => { const B = [[0, 0, r], [-r * 0.62, r * 0.62, r * 0.42], [0, r * 0.82, r * 0.44], [r * 0.62, r * 0.62, r * 0.42], [fl * r * 0.85, -r * 0.1, r * 0.4]], D = (x, y) => Math.min(...B.map(([cx, cy, cr]) => Math.hypot(x - cx, y - cy) - cr)), m = r + 6;
          for (let y = -m; y <= m; y++) for (let x = -m; x <= m; x++) { const d = D(x, y); if (d > 1.6 && d <= 2.6) { if ((x * 3 + y * 5 + 99) % 4) px(x0 + x, y0 + y, 'C'); } else if (d > 0.5 && d <= 1.6) px(x0 + x, y0 + y, 'B'); else if (d <= 0.5) px(x0 + x, y0 + y, x * fl + y * 1.3 > r * 0.75 ? 's' : 'W'); }
          const q = Math.round(r * 0.32); for (const k of [-q, q]) for (let y = Math.round(r * 0.55); y <= Math.round(r * 1.1); y++) px(x0 + k, y0 + y, 'B'); for (let x = -q - 1; x <= q + 1; x++) if (x & 1) px(x0 + x, y0 + Math.round(r * 0.35), 'c'); };
        const sash = (pts, tip) => { poly(pts, (x, y) => (x + y) % 5 ? 'K' : 'k'); for (const [x, y, w] of tip) for (let i = 0; i < w; i++) px(x + i, y, 'Y'); };
        const belt = (x0, x1, y0) => { const m = (x0 + x1) / 2, h = (x1 - x0) / 2; for (let x = x0; x <= x1; x++) { const y = y0 + Math.round(2 * (1 - ((x - m) / h) ** 2)); px(x, y - 1, '#'); px(x, y, 'k'); px(x, y + 1, 'K'); px(x, y + 2, 'K'); px(x, y + 3, '#'); } };
        const tailC = (x, y, e) => e < 10 ? 'W' : e < 20 ? 'w' : (x + y * 2) % 9 < 4 ? 'Y' : 'G';
        if (rear) {   // de dos : la même couronne de tambours, la même crinière (elle coule jusqu'au milieu du dos), les mêmes poings, la ceinture et la queue en éclair
          for (let y = 55; y <= 71; y++) for (let x = 33; x <= 44; x++) px(x, y, 'u');
          halo(back);
          lock(38, 33, 5, 21, 27, back); lock(37, 41, 5, 17, 42, back); lock(56, 33, 5, 73, 27, back); lock(57, 41, 5, 77, 42, back);
          lock(42, 25, 3, 32, 10); lock(52, 25, 3, 62, 10); lock(44, 26, 4, 40, 7); lock(51, 26, 4, 55, 7); lock(47, 28, 5, 48, 5);
          belt(33, 59, 64);
          lock(39, 40, 4, 33, 55); lock(55, 40, 4, 61, 55); lock(42, 40, 4, 40, 61); lock(52, 40, 4, 54, 61); lock(47, 38, 6, 47, 66);
          poly([[47, 67], [38, 64], [39, 69], [27, 68], [30, 73], [6, 74], [25, 84], [24, 79], [37, 79], [36, 74], [47, 75]], (x, y) => tailC(x, y, x - 6));
          fist(27, 61, 8, -1); fist(67, 61, 7, 1);
          spark([[80, 54], [76, 57], [79, 60], [75, 63]], px); spark([[16, 54], [19, 57], [16, 59], [19, 62]], px); spark([[70, 73], [67, 76], [70, 78], [66, 81]], px); return; }
        // la queue d'origine s'efface, la couronne passe derrière
        const off = y => y < 55 ? 62 : y === 55 ? 63 : y === 56 ? 64 : y === 57 ? 65 : 99; for (let y = 42; y <= 57; y++) for (let x = off(y); x <= 76; x++) px(x, y, '_');
        const bk = (x, y, ch) => y >= 42 && y <= 57 && x >= off(y) && x <= 76 ? px(x, y, ch) : back(x, y, ch);
        halo(bk);
        // la crinière : des mèches de chaque côté du cou, puis cinq lames dressées entre les oreilles
        lock(40, 35, 5, 22, 28, bk); lock(39, 43, 5, 17, 43, bk); lock(58, 34, 5, 76, 27, bk); lock(60, 43, 5, 80, 42, bk);
        lock(43, 27, 3, 33, 11); lock(54, 27, 3, 65, 11); lock(45, 28, 4, 41, 7); lock(53, 28, 4, 58, 7); lock(49, 30, 5, 50, 5);
        // la queue : un grand éclair couché
        poly([[60, 61], [75, 59], [73, 64], [85, 62], [83, 67], [95, 67], [79, 79], [81, 73], [68, 76], [71, 70], [60, 70]], (x, y) => tailC(x, y, 95 - x));
        // l'éclair du ventre, la ceinture noire
        poly([[49, 53], [42, 60], [46, 60], [42, 66], [51, 58], [47, 58], [52, 53]], 'w', 'Y');
        belt(35, 57, 65);
        poly([[44, 70], [47, 71], [43, 79], [39, 77]], 'K'); poly([[47, 71], [50, 70], [53, 78], [49, 79]], 'K'); row(41, 76, 'YYY'); row(49, 76, 'YYY');
        poly([[43, 66], [50, 66], [50, 71], [43, 71]], 'k'); row(45, 68, 'YYYY');
        fist(28, 62, 7, 1); fist(66, 64, 8, 1);
        spark([[15, 56], [19, 59], [17, 62], [21, 65]], px); spark([[24, 74], [27, 77], [25, 79], [29, 82]], px); spark([[70, 52], [74, 54], [72, 56], [77, 57]], px);
        // les yeux brillent
        row(38, 35, '##'); row(39, 36, '###'); row(40, 37, '###'); row(40, 38, '#CW'); row(40, 39, '#WC'); row(41, 40, '##'); row(52, 35, '##'); row(50, 36, '###'); row(48, 37, '####'); row(48, 38, 'WC#'); row(48, 39, 'CW#'); row(48, 40, '##');
        row(53, 38, 'CCc'); row(55, 37, 'CCc'); row(58, 36, 'Cc'); row(37, 38, 'CC'); row(35, 37, 'cC');
      } } };
  const madeIms = {}, madeIm = (id, back) => { const key = id + (back ? 'b' : 'f'); if (madeIms[key]) return madeIms[key]; const A = MADE[id], c = madeIms[key] = document.createElement('canvas'); c.width = c.height = 0; const src = sprite(A.dex, back, false);
    const done = () => { const w = src.naturalWidth, h = src.naturalHeight; if (!w) return; c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(src, 0, 0);
      try { const d = x.getImageData(0, 0, w, h), p = d.data, put = (i, s) => { p[i] = parseInt(s.slice(0, 2), 16); p[i + 1] = parseInt(s.slice(2, 4), 16); p[i + 2] = parseInt(s.slice(4, 6), 16); p[i + 3] = 255; };
        const hx = i => ((1 << 24) | (p[i] << 16) | (p[i + 1] << 8) | p[i + 2]).toString(16).slice(1), reg = new Int8Array(w * h).fill(-1);
        const RG = (back ? A.regionsBack : A.regions) || []; RG.forEach((Rg, ri) => { const st = Rg.seeds.map(([X, Y]) => Y * w + X); while (st.length) { const q = st.pop(); if (reg[q] >= 0 || !p[q * 4 + 3] || !Rg.over.includes(hx(q * 4))) continue; reg[q] = ri; const X = q % w, Y = (q / w) | 0; if (X > 0) st.push(q - 1); if (X < w - 1) st.push(q + 1); if (Y > 0) st.push(q - w); if (Y < h - 1) st.push(q + w); } });
        for (let q = 0; q < w * h; q++) { const i = q * 4; if (!p[i + 3]) continue; const s = (reg[q] >= 0 ? RG[reg[q]].swap : A.swap)[hx(i)]; if (s) put(i, s); }
        if (w === 96 && h === 96) { const px = (X, Y, ch) => { if (X < 0 || Y < 0 || X >= w || Y >= h) return; const i = (Y * w + X) * 4; if (ch === '_') p[i + 3] = 0; else put(i, A.pal[ch]); }, full = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) full[i] = p[i * 4 + 3] ? 1 : 0;
          A.draw((X, Y, s) => { for (let i = 0; i < s.length; i++) if (s[i] !== '.') px(X + i, Y, s[i]); }, px, (X, Y, ch) => { if (X >= 0 && Y >= 0 && X < w && Y < h && !full[Y * w + X]) px(X, Y, ch); }, back); }   // le dernier argument dit « de dos » : chaque Méga a alors son dessin de dos, avec les mêmes ailes, lames et éclairs que de face
        x.putImageData(d, 0, 0); } catch (e) { }
      c.naturalWidth = w; c.naturalHeight = h; c.complete = true; c.dispatchEvent(new Event('load')); };
    if (src.complete) done(); else { src.addEventListener('load', done); src.addEventListener('error', done); } return c; };
  const sprites = {}, sprite = (dex, back, shiny) => { if (shiny === 2) return supIm(sprite(dex, back, false), (back ? 'b' : 'f') + dex, back ? () => sprite(dex, false, false) : null); if (MADE[dex]) return madeIm(dex, back); const k = (back ? 'b' : 'f') + (shiny ? 's' : '') + dex; return sprites[k] || (sprites[k] = img(SPR + (back ? 'back/' : '') + (shiny ? 'shiny/' : '') + dex + '.png')); };
  const SEQ = { shiny: [1568, 2093, 2637, 3136, 2637, 3136, 4186, 3136, 4186, 5274], shinyFar: [2093, 2637, 3136, 4186], tick: [1319], door: [330, 247], heal: [659, 784, 1047, 784, 1047, 1319, 1568], pop: [784, 1175] };
  /* petits bruitages façon jeux Pokémon, fabriqués par le code : une voix (carrée, triangle...) qui glisse, ou un souffle filtré (herbe, lancer, coups) */
  const tone = (A, o, type, f0, f1, t, dur, v) => { const s = A.createOscillator(), g = A.createGain(); s.type = type; s.frequency.setValueAtTime(f0, t); if (f1 !== f0) s.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(0.008, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0003, t + dur); s.connect(g); g.connect(o); s.start(t); s.stop(t + dur + 0.02); };
  const hiss = (A, o, f0, f1, q, t, dur, v, att = 0.004) => { const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = C.synth.noise(A); s.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v * 0.4, t + att); g.gain.exponentialRampToValueAtTime(0.0003, t + dur); s.connect(f); f.connect(g); g.connect(o); s.start(t, Math.random() * 0.9); s.stop(t + dur + 0.02); };
  const seqT = (A, o, t, L, dt, dur, v, type = 'square') => L.forEach((f, i) => tone(A, o, type, f, f, t + i * dt, i === L.length - 1 ? dur * 2.5 : dur, v));
  const FX = {
    grass: (A, o, t, v) => { const b = STEPS.length ? STEPS[lastStep = (lastStep + 1 + ((Math.random() * Math.max(1, STEPS.length - 1)) | 0)) % STEPS.length] : null;   // un vrai pas dans l'herbe, comme dans le monde 3D
      if (b) { const s = A.createBufferSource(), lp = A.createBiquadFilter(), g = A.createGain(); s.buffer = b; s.playbackRate.value = 0.96 * (0.94 + Math.random() * 0.12); lp.type = 'lowpass'; lp.frequency.value = 3000; lp.Q.value = 0.4; g.gain.value = 0.22 * v * (0.88 + Math.random() * 0.24); s.connect(lp); lp.connect(g); g.connect(o); s.start(t); }
      const f1 = 2200 * (0.9 + Math.random() * 0.2), f2 = 1400 * (0.9 + Math.random() * 0.2); hiss(A, o, f1, f1 * 0.8, 0.5, t, 0.14, (b ? 0.07 : 0.2) * v); hiss(A, o, f2, f2 * 0.8, 0.6, t + 0.02, 0.09, (b ? 0.05 : 0.14) * v); },   // + léger froissement des hautes herbes (doux : filtré bas, à peine audible)
    bump: (A, o, t, v) => tone(A, o, 'square', 120, 70, t, 0.09, 0.07 * v),   // on se cogne
    menu: (A, o, t, v) => seqT(A, o, t, [988, 1319], 0.05, 0.05, 0.04 * v), menuClose: (A, o, t, v) => seqT(A, o, t, [1319, 988], 0.05, 0.05, 0.04 * v),
    sel: (A, o, t, v) => tone(A, o, 'square', 1760, 1760, t, 0.045, 0.035 * v),   // on valide un choix
    throw: (A, o, t, v) => hiss(A, o, 500, 3200, 2, t, 0.34, 0.9 * v, 0.14),   // la Ball fend l'air
    ballOpen: (A, o, t, v) => { hiss(A, o, 1200, 6500, 1.2, t, 0.36, 0.7 * v); tone(A, o, 'triangle', 400, 1700, t, 0.3, 0.1 * v); },   // la Ball s'ouvre, le Pokémon sort
    absorb: (A, o, t, v) => { tone(A, o, 'triangle', 1800, 280, t, 0.42, 0.1 * v); hiss(A, o, 5200, 800, 1.5, t, 0.42, 0.5 * v, 0.02); },   // rayon rouge : il rentre dans la Ball
    click: (A, o, t, v) => { tone(A, o, 'square', 1500, 1500, t, 0.03, 0.06 * v); hiss(A, o, 3000, 3000, 2, t, 0.04, 0.8 * v, 0.002); },
    wobble: (A, o, t, v) => { tone(A, o, 'triangle', 700, 340, t, 0.07, 0.14 * v); hiss(A, o, 2500, 2500, 3, t, 0.03, 0.7 * v, 0.002); tone(A, o, 'triangle', 600, 300, t + 0.13, 0.07, 0.1 * v); },   // la Ball remue
    caught: (A, o, t, v) => { FX.click(A, o, t, v); seqT(A, o, t + 0.16, [1047, 1319, 1568, 2093], 0.09, 0.09, 0.045 * v); },
    breakfree: (A, o, t, v) => { hiss(A, o, 800, 4200, 0.8, t, 0.26, 1 * v, 0.003); tone(A, o, 'square', 300, 900, t, 0.15, 0.05 * v); },
    flee: (A, o, t, v) => { for (let i = 0; i < 3; i++) hiss(A, o, 2600 - i * 500, 900 - i * 150, 1.6, t + i * 0.11, 0.1, 0.9 * v); },   // fuite : trois pas rapides
    hit: (A, o, t, v) => { hiss(A, o, 1400, 300, 0.7, t, 0.16, 1.3 * v, 0.002); tone(A, o, 'square', 160, 60, t, 0.12, 0.08 * v); },
    hitWeak: (A, o, t, v) => hiss(A, o, 2200, 900, 1.2, t, 0.09, 0.9 * v, 0.002),   // pas très efficace : un petit coup sec
    hitSuper: (A, o, t, v) => { hiss(A, o, 1000, 150, 0.6, t, 0.32, 1.5 * v, 0.002); tone(A, o, 'square', 140, 45, t, 0.26, 0.1 * v); hiss(A, o, 4200, 1500, 1, t + 0.05, 0.2, 0.7 * v); },   // super efficace : gros impact
    crit: (A, o, t, v) => tone(A, o, 'sawtooth', 2600, 600, t, 0.13, 0.035 * v),
    faint: (A, o, t, v) => tone(A, o, 'square', 700, 70, t, 0.7, 0.05 * v),   // il tombe K.O.
    levelup: (A, o, t, v) => { seqT(A, o, t, [784, 988, 1175, 1568], 0.08, 0.08, 0.045 * v); seqT(A, o, t, [392, 494, 587, 784], 0.08, 0.08, 0.06 * v, 'triangle'); },
    statDown: (A, o, t, v) => { for (let i = 0; i < 4; i++) tone(A, o, 'square', 1300 - i * 230, 1050 - i * 230, t + i * 0.07, 0.07, 0.035 * v); },
    statUp: (A, o, t, v) => { for (let i = 0; i < 4; i++) tone(A, o, 'square', 610 + i * 230, 860 + i * 230, t + i * 0.07, 0.07, 0.035 * v); },
    potion: (A, o, t, v) => seqT(A, o, t, [1319, 1568, 2093, 2637], 0.06, 0.07, 0.07 * v, 'sine'),   // soin : petites étincelles
    buy: (A, o, t, v) => seqT(A, o, t, [1976, 2637], 0.07, 0.07, 0.04 * v) };   // ka-ching
  const STEPS = []; let lastStep = 0, stepsAsked = false;   // les pas dans l'herbe (assets/audio/pas, Kenney « Impact Sounds », CC0)
  const loadSteps = A => { if (stepsAsked) return; stepsAsked = true; for (let i = 0; i < 5; i++) fetch('../assets/audio/pas/herbe' + i + '.ogg').then(r => r.arrayBuffer()).then(a => A.decodeAudioData(a)).then(b => { STEPS.push(b); }).catch(() => { }); };
  let AC = null; const sfx = C.sfx = (name, X) => { try { if (!X) { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); loadSteps(AC); } const A = X || AC, vol = (BR && BR.volume ? BR.volume() : 1) * (name === 'shinyFar' ? 0.5 : 1) * (X ? 90 : OPT.sfx) / 90, t0 = A.currentTime + 0.02;
      if (FX[name]) { if (vol > 0) FX[name](A, A.destination, t0, vol); C.sfxLog = (C.sfxLog || []).concat(name).slice(-30); return; }
      if (name === 'next') { const o = AC.createOscillator(), gn = AC.createGain(); o.type = 'square'; o.frequency.setValueAtTime(1397, t0); o.frequency.setValueAtTime(1047, t0 + 0.035); gn.gain.setValueAtTime(0.0001, t0); gn.gain.linearRampToValueAtTime(0.05 * vol, t0 + 0.005); gn.gain.setValueAtTime(0.05 * vol, t0 + 0.05); gn.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.1); o.connect(gn); gn.connect(AC.destination); o.start(t0); o.stop(t0 + 0.11); C.sfxN = (C.sfxN | 0) + 1; return; }   /* le petit « bip » quand on passe une phrase */
      (SEQ[name] || SEQ.shiny).forEach((f, i) => { const o = AC.createOscillator(), gn = AC.createGain(), t = t0 + i * (name === 'heal' ? 0.14 : 0.075); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.setValueAtTime(f, t); gn.gain.setValueAtTime(0.0001, t); gn.gain.linearRampToValueAtTime(0.1 * vol, t + 0.012); gn.gain.exponentialRampToValueAtTime(0.0006, t + 0.38); o.connect(gn); gn.connect(AC.destination); o.start(t); o.stop(t + 0.4); }); } catch (e) { } };
  /* le cri de chaque Pokémon : fabriqué par ce code à partir de son numéro, donc toujours le même pour une espèce et différent d'une espèce à l'autre.
     Grave et long pour les costauds, aigu et bref pour les petits ; low : plus grave et traînant (K.O.). Deux voix carrées qui glissent, plus un souffle. */
  const cry = C.cry = (dex, low, X) => { try { if (!X) { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } const A = X || AC, d = DEX[dex] || DEX[25], SY = C.synth;
      let s = (Math.imul(dex | 0, 2654435761) ^ 0x5bd1e995) >>> 0; const r = () => { s = (Math.imul(s ^ (s >>> 15), 2246822507) + 0x9e3779b9) >>> 0; return (s >>> 8) / 16777216; };
      const leg = d[3] <= 3, big = clamp((d[2].reduce((a, b) => a + b, 0) - 200) / 480, 0, 1), vol = (BR && BR.volume ? BR.volume() : 1) * (X ? 90 : OPT.sfx) / 90 * 0.15, slow = (low ? 1.4 : 1) * (leg ? 1.8 : 1);
      let out = A.destination; if (leg) { const inp = A.createGain(), dl = A.createDelay(1), fb = A.createGain(), wet = A.createGain(); dl.delayTime.value = 0.19; fb.gain.value = 0.4; wet.gain.value = 0.6; inp.connect(A.destination); inp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(A.destination); out = inp; }   // les légendaires résonnent
      const f0 = (1150 - 800 * big) * (0.8 + r() * 0.45) * (low ? 0.7 : 1) * (leg ? 0.72 : 1), n = (leg ? 3 : 2) + ((r() * 3) | 0), duty = [0.125, 0.25, 0.5][(r() * 3) | 0], harm = [1.5, 2, 0.5, 1.25, 0.75][(r() * 5) | 0]; let t = A.currentTime + 0.03; const t0 = t;
      for (let i = 0; i < n; i++) { const dur = (0.07 + r() * 0.16 + big * 0.1) * slow, a = f0 * (0.6 + r() * 0.9), b = a * (0.55 + r()), vib = r() < 0.4 ? 18 + r() * 30 : 0;
        for (const [mul, v, dl] of leg ? [[1, 1, 0], [harm, 0.45, 0.012], [0.5, 0.75, 0.02]] : [[1, 1, 0], [harm, 0.45, 0.012]]) { const o = A.createOscillator(), gn = A.createGain(), ts = t + dl; if (SY) o.setPeriodicWave(SY.pulse(A, duty)); else o.type = 'square';
          o.frequency.setValueAtTime(a * mul, ts); o.frequency.exponentialRampToValueAtTime(Math.max(40, b * mul), ts + dur);
          if (vib) { const l = A.createOscillator(), lg = A.createGain(); l.frequency.value = vib; lg.gain.value = a * mul * 0.06; l.connect(lg); lg.connect(o.frequency); l.start(ts); l.stop(ts + dur + 0.1); }
          gn.gain.setValueAtTime(0.0001, ts); gn.gain.linearRampToValueAtTime(vol * v, ts + 0.008); gn.gain.setValueAtTime(vol * v, ts + dur * 0.7); gn.gain.exponentialRampToValueAtTime(0.0002, ts + dur + 0.04); o.connect(gn); gn.connect(out); o.start(ts); o.stop(ts + dur + 0.06); }
        t += dur * (0.75 + r() * 0.3); }
      if (SY && r() < 0.75) { const src = A.createBufferSource(), f = A.createBiquadFilter(), gn = A.createGain(), len = Math.min(0.35, (t - t0) * (0.4 + r() * 0.5)), ts = t - len; src.buffer = SY.noise(A); f.type = 'bandpass'; f.frequency.value = (2600 - 1800 * big) * (0.7 + r() * 0.6); f.Q.value = 1.2;
        gn.gain.setValueAtTime(0.0001, ts); gn.gain.linearRampToValueAtTime(vol * 2.2, ts + 0.02); gn.gain.exponentialRampToValueAtTime(0.0002, ts + len + 0.05); src.connect(f); f.connect(gn); gn.connect(A.destination); src.start(ts, r() * 0.4, len + 0.08); }
      C.cries = (C.cries || []).concat([[dex, !!low, +(t - t0).toFixed(2)]]).slice(-12); return t - t0; } catch (e) { return 0; } };
  let TAL = null; C.talReady = import('../js/data/talents.js').then(mod => { TAL = mod; for (const m of team.concat(pc)) ab(m); }).catch(() => { });
  const talents = dex => { const t = TAL && TAL.DEX_TALENTS[dex]; if (!t) return []; return t.h && !t.n.includes(t.h) ? [...t.n, t.h] : t.n.slice(); };
  const hiddenT = (dex, id) => { const t = TAL && TAL.DEX_TALENTS[dex]; return !!t && t.h === id && !t.n.includes(id); }, TLOC = { disguise: 'Déguisement', 'mega-launcher': 'Méga Blaster', dragonize: 'Peau Dragon', 'mega-sol': 'Méga Soleil' }, tname = id => TLOC[id] || (TAL && TAL.TALENTS[id] ? TAL.TALENTS[id].name : '...');   // TLOC : les talents que le jeu en relief ne connaît pas
  const ab = C.ab = m => { if (m.mega) return m.ab; if (m.ab && (!TAL || talents(m.dex).includes(m.ab))) return m.ab; const t = TAL && TAL.DEX_TALENTS[m.dex]; if (!t || !t.n.length) return m.ab || null; m.ab = t.h && !t.n.includes(t.h) && Math.random() < 0.05 ? t.h : t.n[(Math.random() * t.n.length) | 0]; return m.ab; };
  // ce que chaque talent fait dans les combats des Îles Célestes (les autres n'ont pas encore d'effet ici)
  const AB = { overgrow: 'Au tiers de ses PV, ses attaques Plante font x1,5.', blaze: 'Au tiers de ses PV, ses attaques Feu font x1,5.', torrent: 'Au tiers de ses PV, ses attaques Eau font x1,5.', swarm: 'Au tiers de ses PV, ses attaques Insecte font x1,5.',
    intimidate: "À son entrée, l'Attaque de l'adversaire baisse.", levitate: 'Les attaques Sol ne le touchent pas.', 'water-absorb': 'Les attaques Eau le soignent au lieu de le blesser.', 'volt-absorb': 'Les attaques Électrik le soignent au lieu de le blesser.',
    'lightning-rod': 'Les attaques Électrik ne le touchent pas.', 'motor-drive': 'Les attaques Électrik ne le touchent pas.', 'flash-fire': 'Les attaques Feu ne le touchent pas.', 'sap-sipper': 'Les attaques Plante ne le touchent pas.', 'storm-drain': 'Les attaques Eau ne le touchent pas.',
    'thick-fat': 'Les attaques Feu et Glace lui font moitié moins mal.', sturdy: 'Avec tous ses PV, il survit à un coup fatal avec 1 PV.', 'shell-armor': 'Il ne subit jamais de coup critique.', 'battle-armor': 'Il ne subit jamais de coup critique.',
    sniper: 'Ses coups critiques font x3 au lieu de x2.', 'super-luck': 'Ses coups critiques sont deux fois plus fréquents.', technician: 'Ses attaques de puissance 60 ou moins font x1,5.', adaptability: 'Le bonus de son propre type passe à x2.',
    hustle: 'Attaques physiques x1,5, mais un peu moins précises.', 'huge-power': 'Ses attaques physiques sont doublées.', 'pure-power': 'Ses attaques physiques sont doublées.', 'tinted-lens': 'Ses attaques peu efficaces font quand même x2.',
    drizzle: 'En arrivant, il fait tomber la pluie 5 tours : attaques Eau x1,5 et attaques Feu x0,5.',
    drought: 'En arrivant, il fait briller le soleil 5 tours : attaques Feu x1,5 et attaques Eau x0,5.',
    'sand-stream': 'En arrivant, il lève une tempête de sable 5 tours : elle blesse tout le monde sauf les types Roche, Sol et Acier.', 'snow-warning': 'En arrivant, il fait neiger 5 tours : la Défense des Pokémon Glace fait x1,5.',
    'sand-rush': 'Sa Vitesse double dans la tempête de sable, qui ne le blesse pas.', 'slush-rush': 'Sa Vitesse double sous la neige.', 'sand-veil': 'Dans la tempête de sable, il est plus dur à toucher et le sable ne le blesse pas.', 'snow-cloak': 'Sous la neige, il est plus dur à toucher.',
    'sand-force': 'Dans la tempête de sable, ses attaques Roche, Sol et Acier font x1,3. Le sable ne le blesse pas.', 'ice-body': 'Sous la neige, il récupère un peu de PV à chaque tour.', 'rain-dish': 'Sous la pluie, il récupère un peu de PV à chaque tour.',
    'solar-power': 'Au soleil, ses attaques spéciales font x1,5, mais il perd un peu de PV à chaque tour.', overcoat: 'La tempête de sable et les poudres ne lui font rien.', 'mega-sol': 'Ses attaques agissent comme en plein soleil : Feu x1,5, Eau x0,5.', 'tough-claws': 'Ses attaques physiques font x1,3.', 'iron-fist': 'Ses coups de poing font x1,2.',
    'mega-launcher': 'Les attaques « vibration » et « sphère » (Vibrobscur, Aurasphère, Draco-Choc, Vibraqua) font x1,5.', 'swift-swim': 'Sa Vitesse double sous la pluie.', chlorophyll: 'Sa Vitesse double en plein soleil.', 'strong-jaw': 'Ses morsures (Morsure, Mâchouille, Crocs…) font x1,5.', 'quick-feet': 'Avec un statut (brûlé, paralysé…), sa Vitesse fait x1,5.', 'no-guard': 'Ses attaques et celles qui le visent touchent toujours.',
    'mold-breaker': "Ses attaques ignorent les talents de l'adversaire.", 'magic-bounce': "Il renvoie les attaques de statut à l'envoyeur.", pixilate: 'Ses attaques Normal deviennent Fée et font x1,2.', dragonize: 'Ses attaques Normal deviennent Dragon et font x1,2.',
    bulletproof: 'Les attaques « balle » et « bombe » ne lui font rien.', protean: "Il prend le type de l'attaque qu'il lance : bonus de type sur toutes ses attaques.",
    pressure: "Les attaques qu'il subit coûtent 1 PP de plus.", 'clear-body': 'Ses statistiques ne peuvent pas baisser.', 'white-smoke': 'Ses statistiques ne peuvent pas baisser.', 'full-metal-body': 'Ses statistiques ne peuvent pas baisser.',
    'hyper-cutter': 'Son Attaque ne peut pas baisser.', 'big-pecks': 'Sa Défense ne peut pas baisser.', 'run-away': 'Il réussit toujours à fuir les Pokémon sauvages.', 'speed-boost': 'Sa Vitesse augmente à chaque fin de tour.',
    moxie: 'Quand il met un ennemi K.O., son Attaque monte.', regenerator: 'Il récupère 1/3 de ses PV en quittant le combat.', filter: 'Les attaques super efficaces lui font moins mal.', 'solid-rock': 'Les attaques super efficaces lui font moins mal.',
    multiscale: 'Avec tous ses PV, il subit moitié moins de dégâts.', defiant: 'Si une statistique baisse, son Attaque monte beaucoup.', scrappy: 'Ses attaques Normal et Combat touchent les Spectre.', unnerve: "L'adversaire ne peut plus manger ses Baies.", 'magic-guard': "L'Orbe Vie ne lui coûte plus de PV.", disguise: 'Son déguisement encaisse le premier coup à sa place.',
    static: 'Qui le frappe au corps à corps peut être paralysé.', 'flame-body': 'Qui le frappe au corps à corps peut être brûlé.', 'poison-point': 'Qui le frappe au corps à corps peut être empoisonné.', limber: 'Il ne peut pas être paralysé.', insomnia: 'Il ne peut pas s\'endormir.', 'vital-spirit': 'Il ne peut pas s\'endormir.',
    immunity: 'Il ne peut pas être empoisonné.', 'water-veil': 'Il ne peut pas être brûlé.', 'magma-armor': 'Il ne peut pas être gelé.', 'own-tempo': 'Il ne peut pas être confus.', 'inner-focus': "Il n'a jamais peur.", 'shield-dust': 'Les effets en plus des attaques ne le touchent pas.', guts: 'Avec un problème de statut, son Attaque fait x1,5 (même brûlé).' };
  for (const [k, v] of Object.entries({ filter: 'Les attaques super efficaces lui font x0,75.', intimidate: "En arrivant, il baisse l'Attaque de l'adversaire.", levitate: 'Il flotte : les attaques Sol ne le touchent pas.', 'lightning-rod': 'Il attire les attaques Électrik : elles ne lui font rien.' })) if (!AB[k]) AB[k] = v;
  const ATE = { pixilate: 'Fée', dragonize: 'Dragon' }, PULSE = new Set(['Vibrobscur', 'Aurasphère', 'Draco-Choc', 'Vibraqua', 'Onde Originelle']),
    BALL = new Set(["Ball'Ombre", 'Bombe Beurk', 'Éco-Sphère', 'Boule Élek', 'Balle Graine', 'Canon Graine', 'Gyroballe', "Ball'Météo", 'Élecanon', 'Octazooka', "Ball'Brume", 'Boule Roc', 'Bec-Canon', 'Boule Pollen', 'Bombe Acide', 'Aurasphère', 'Exploforce', 'Bomb-Beurk']);
  const IMM = { levitate: 'Sol', 'water-absorb': 'Eau', 'storm-drain': 'Eau', 'volt-absorb': 'Électrik', 'lightning-rod': 'Électrik', 'motor-drive': 'Électrik', 'flash-fire': 'Feu', 'sap-sipper': 'Plante' }, PINCH = { overgrow: 'Plante', blaze: 'Feu', torrent: 'Eau', swarm: 'Insecte' };
  const CHOICE = { bandeau_choix: 1, lunettes_choix: 1, mouchoir_choix: 1 };
  const spriteOf = (mon, back) => { const d = mon.mega ? MEGA[mon.mega.k || mon.dex].spr : mon.busted ? 10143 : mon.dex, im = sprite(d, back, mon.shiny);   /* 10143 : Mimiqui au déguisement cassé */ return back && im.complete && !im.naturalWidth ? sprite(d, false, mon.shiny) : im; };   // pas d'image de dos : celle de face
  // contour réel du dessin dans son image (pour poser les pieds sur le socle) et copie toute blanche (éclairs)
  const boxes = new Map(), bbox = im => { if (boxes.has(im)) return boxes.get(im); let b = { x0: 0, y0: 0, x1: im.naturalWidth, y1: im.naturalHeight };
    try { const [c, x] = mk(im.naturalWidth, im.naturalHeight); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
      for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) if (d[(j * c.width + i) * 4 + 3] > 20) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
      if (x1 >= x0) b = { x0, y0, x1: x1 + 1, y1: y1 + 1 }; } catch (e) { }
    boxes.set(im, b); return b; };
  const whites = new Map(), whiteOf = im => { if (whites.has(im)) return whites.get(im); const [c, x] = mk(im.naturalWidth, im.naturalHeight); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); whites.set(im, c); return c; };

  /* ---------- données : types, attaques, Pokémon ---------- */
  const TC = { Normal: '#a8a878', Feu: '#f08030', Eau: '#6890f0', Plante: '#58b850', 'Électrik': '#e8b820', Glace: '#78c8c8', Combat: '#c03028', Poison: '#a040a0', Sol: '#c8a048', Vol: '#8f7ae8', Psy: '#f85888', Insecte: '#98a820', Roche: '#b8a038', Spectre: '#705898', Dragon: '#7038f8', 'Ténèbres': '#705848', Acier: '#8a8aa8', 'Fée': '#e87a9c' };
  // pour chaque type d'attaque : [super efficace contre, peu efficace contre, sans effet sur]
  const CH = { Normal: ['', 'Roche Acier', 'Spectre'], Feu: ['Plante Glace Insecte Acier', 'Feu Eau Roche Dragon', ''], Eau: ['Feu Sol Roche', 'Eau Plante Dragon', ''], Plante: ['Eau Sol Roche', 'Feu Plante Poison Vol Insecte Dragon Acier', ''],
    'Électrik': ['Eau Vol', 'Électrik Plante Dragon', 'Sol'], Glace: ['Plante Sol Vol Dragon', 'Feu Eau Glace Acier', ''], Combat: ['Normal Glace Roche Ténèbres Acier', 'Poison Vol Psy Insecte Fée', 'Spectre'], Poison: ['Plante Fée', 'Poison Sol Roche Spectre', 'Acier'],
    Sol: ['Feu Électrik Poison Roche Acier', 'Plante Insecte', 'Vol'], Vol: ['Plante Combat Insecte', 'Électrik Roche Acier', ''], Psy: ['Combat Poison', 'Psy Acier', 'Ténèbres'], Insecte: ['Plante Psy Ténèbres', 'Feu Combat Poison Vol Spectre Acier Fée', ''],
    Roche: ['Feu Glace Vol Insecte', 'Combat Sol Acier', ''], Spectre: ['Psy Spectre', 'Ténèbres', 'Normal'], Dragon: ['Dragon', 'Acier', 'Fée'], 'Ténèbres': ['Psy Spectre', 'Combat Ténèbres Fée', ''], Acier: ['Glace Roche Fée', 'Feu Eau Électrik Acier', ''], 'Fée': ['Combat Dragon Ténèbres', 'Feu Poison Acier', ''] };
  for (const k in CH) CH[k] = CH[k].map(s => s.split(' '));
  const LIGHT = ['Normal', 'Électrik', 'Glace', 'Sol', 'Roche', 'Insecte', 'Acier'];
  const eff = (t, types) => types.reduce((m, d) => m * (CH[t][2].includes(d) ? 0 : CH[t][0].includes(d) ? 2 : CH[t][1].includes(d) ? 0.5 : 1), 1);
  // attaque : [type, P physique / S spéciale / E effet, puissance, précision (0 = ne rate jamais), PP, options]
  const MOVES = {
    'Éclair': ['Électrik', 'S', 40, 100, 30], 'Étincelle': ['Électrik', 'P', 65, 100, 20], 'Vive-Attaque': ['Normal', 'P', 40, 100, 30, { prio: 1 }], 'Queue de Fer': ['Acier', 'P', 100, 75, 15],
    'Charge': ['Normal', 'P', 40, 100, 35], 'Morsure': ['Ténèbres', 'P', 60, 100, 25], 'Mimi-Queue': ['Normal', 'E', 0, 100, 30, { stat: 'def' }], 'Météores': ['Normal', 'S', 60, 0, 20],
    'Forte-Paume': ['Combat', 'P', 60, 100, 10], 'Griffe Acier': ['Acier', 'P', 50, 95, 35], 'Aurasphère': ['Combat', 'S', 80, 0, 20], 'Close Combat': ['Combat', 'P', 120, 100, 5],
    'Bombe Aimant': ['Acier', 'P', 60, 0, 20], 'Luminocanon': ['Acier', 'S', 80, 100, 10], "Coup d'Jus": ['Électrik', 'S', 80, 100, 15], 'Crocs Éclair': ['Électrik', 'P', 65, 95, 15], 'Poing-Éclair': ['Électrik', 'P', 75, 100, 15],
    'Draco-Souffle': ['Dragon', 'S', 60, 100, 20], 'Aéropique': ['Vol', 'P', 60, 0, 20], 'Rugissement': ['Normal', 'E', 0, 100, 40, { stat: 'atk' }], 'Éclat Magique': ['Fée', 'S', 80, 100, 10],
    'Picpic': ['Vol', 'P', 35, 100, 35], 'Cru-Ailes': ['Vol', 'P', 60, 100, 35], 'Vent Féérique': ['Fée', 'S', 40, 100, 30], 'Méga-Sangsue': ['Plante', 'S', 40, 100, 15], "Tranch'Herbe": ['Plante', 'P', 55, 95, 25],
    'Étonnement': ['Spectre', 'P', 30, 100, 15], 'Tornade': ['Vol', 'S', 40, 100, 35], 'Représailles': ['Ténèbres', 'P', 50, 100, 10], "Ball'Ombre": ['Spectre', 'S', 80, 100, 15], "Lame d'Air": ['Vol', 'S', 75, 95, 15], "Écras'Face": ['Normal', 'P', 40, 100, 35], 'Lutte': ['Normal', 'P', 50, 0, 1],
    'Pistolet à O': ['Eau', 'S', 40, 100, 25], "Bulles d'O": ['Eau', 'S', 65, 100, 20], 'Hydroqueue': ['Eau', 'P', 90, 90, 10], 'Choc Mental': ['Psy', 'S', 50, 100, 25], 'Rafale Psy': ['Psy', 'S', 65, 100, 20], 'Extrasenseur': ['Psy', 'S', 80, 100, 20],
    'Feinte': ['Ténèbres', 'P', 60, 0, 20], 'Poursuite': ['Ténèbres', 'P', 40, 100, 20], 'Acide': ['Poison', 'S', 40, 100, 30], 'Bomb-Beurk': ['Poison', 'S', 90, 100, 10], 'Piqûre': ['Insecte', 'P', 60, 100, 20], 'Vent Argenté': ['Insecte', 'S', 60, 100, 5], 'Bourdon': ['Insecte', 'S', 90, 100, 10],
    'Ouragan': ['Dragon', 'S', 40, 100, 20], 'Draco-Griffe': ['Dragon', 'P', 80, 100, 15], "Aile d'Acier": ['Acier', 'P', 70, 90, 25], 'Plaquage': ['Normal', 'P', 85, 100, 15], 'Giga-Sangsue': ['Plante', 'S', 75, 100, 10], 'Feuille Magik': ['Plante', 'S', 60, 0, 20], 'Bec Vrille': ['Vol', 'P', 80, 100, 20],
    'Onde de Choc': ['Électrik', 'S', 60, 0, 20], 'Roulade': ['Roche', 'P', 30, 90, 20], "Ball'Météo": ['Normal', 'S', 50, 100, 10], 'Poudreuse': ['Glace', 'S', 40, 100, 25], 'Flammèche': ['Feu', 'S', 40, 100, 25], 'Jackpot': ['Normal', 'P', 40, 100, 20], 'Coup de Boule': ['Normal', 'P', 70, 100, 15],
    'Jet-Pierres': ['Roche', 'P', 50, 90, 15], 'Éboulement': ['Roche', 'P', 75, 90, 10], 'Piétisol': ['Sol', 'P', 60, 100, 20], 'Séisme': ['Sol', 'P', 100, 100, 10], 'Psyko': ['Psy', 'S', 90, 100, 10], 'Tonnerre': ['Électrik', 'S', 90, 100, 15], 'Lance-Flammes': ['Feu', 'S', 90, 100, 15], 'Laser Glace': ['Glace', 'S', 90, 100, 10], 'Surf': ['Eau', 'S', 90, 100, 15],
    'Écume': ['Eau', 'S', 40, 100, 30], 'Vibraqua': ['Eau', 'S', 60, 100, 20], 'Cascade': ['Eau', 'P', 80, 100, 15], 'Ombre Portée': ['Spectre', 'P', 40, 100, 30, { prio: 1 }], 'Griffe Ombre': ['Spectre', 'P', 70, 100, 15], 'Câlinerie': ['Fée', 'P', 90, 90, 10], 'Aqua-Jet': ['Eau', 'P', 40, 100, 20, { prio: 1 }], 'Sheauriken': ['Eau', 'S', 45, 100, 20, { prio: 1 }], "Aria de l'Écume": ['Eau', 'S', 90, 100, 10],
    'Voix Enjôleuse': ['Fée', 'S', 40, 0, 15], 'Vent Glace': ['Glace', 'S', 55, 95, 15], 'Pouvoir Antique': ['Roche', 'S', 60, 100, 5], 'Mâchouille': ['Ténèbres', 'P', 80, 100, 15], 'Vibrobscur': ['Ténèbres', 'S', 80, 100, 15], 'Direct Toxik': ['Poison', 'P', 80, 100, 20],
    'Marto-Poing': ['Combat', 'P', 100, 90, 10], 'Tir de Boue': ['Sol', 'S', 55, 95, 15],
  };
  // effets en plus des dégâts, repris du jeu 3D : un statut (ail) avec sa chance en % (p), la peur (fl, en %) ; et quelques attaques de statut
  const SEC = { 'Éclair': { ail: 'PAR', p: 10 }, 'Étincelle': { ail: 'PAR', p: 30 }, 'Morsure': { fl: 30 }, 'Forte-Paume': { ail: 'PAR', p: 30 }, "Coup d'Jus": { ail: 'PAR', p: 30 }, 'Crocs Éclair': { ail: 'PAR', p: 10, fl: 10 }, 'Draco-Souffle': { ail: 'PAR', p: 30 }, 'Étonnement': { fl: 30 },
    "Lame d'Air": { fl: 30 }, 'Choc Mental': { ail: 'CNF', p: 10 }, 'Rafale Psy': { ail: 'CNF', p: 10 }, 'Extrasenseur': { fl: 10 }, 'Ouragan': { fl: 20 }, 'Plaquage': { ail: 'PAR', p: 30 }, 'Poudreuse': { ail: 'GEL', p: 10 }, 'Flammèche': { ail: 'BRN', p: 10 }, 'Éboulement': { fl: 30 },
    'Tonnerre': { ail: 'PAR', p: 10 }, 'Lance-Flammes': { ail: 'BRN', p: 10 }, 'Laser Glace': { ail: 'GEL', p: 10 }, 'Vibraqua': { ail: 'CNF', p: 20 }, 'Cascade': { fl: 20 }, 'Vibrobscur': { fl: 20 }, 'Direct Toxik': { ail: 'PSN', p: 30 }, 'Poing-Éclair': { ail: 'PAR', p: 10 }, 'Bomb-Beurk': { ail: 'PSN', p: 30 }, 'Coup de Boule': { fl: 30 } };
  for (const n in SEC) if (MOVES[n]) MOVES[n][5] = Object.assign({}, MOVES[n][5], SEC[n]);
  // sx : stats changées [stat, crans], sp : chance en %, sf : c'est le lanceur qui change ; dr : PV volés (en % des dégâts), négatif = contrecoup
  const MOVE_FX = {"Queue de Fer":{"sx":[["def",-1]],"sp":30},"Griffe Acier":{"sx":[["atk",1]],"sp":10,"sf":1},"Close Combat":{"sx":[["def",-1],["spd",-1]],"sp":100,"sf":1},"Luminocanon":{"sx":[["spd",-1]],"sp":10},"Méga-Sangsue":{"dr":50},"Ball'Ombre":{"sx":[["spd",-1]],"sp":20},"Bulles d'O":{"sx":[["spe",-1]],"sp":10},"Acide":{"sx":[["spd",-1]],"sp":10},"Vent Argenté":{"sx":[["atk",1],["def",1],["spa",1],["spd",1],["spe",1]],"sp":10,"sf":1},"Bourdon":{"sx":[["spd",-1]],"sp":10},"Giga-Sangsue":{"dr":50},"Piétisol":{"sx":[["spe",-1]],"sp":100},"Psyko":{"sx":[["spd",-1]],"sp":10},"Câlinerie":{"sx":[["atk",-1]],"sp":10},"Vent Glace":{"sx":[["spe",-1]],"sp":100},"Pouvoir Antique":{"sx":[["atk",1],["def",1],["spa",1],["spd",1],["spe",1]],"sp":10,"sf":1},"Mâchouille":{"sx":[["def",-1]],"sp":20},"Marto-Poing":{"sx":[["spe",-1]],"sp":100,"sf":1},"Tir de Boue":{"sx":[["spe",-1]],"sp":100}};
  for (const n in MOVE_FX) if (MOVES[n]) MOVES[n][5] = Object.assign({}, MOVES[n][5], MOVE_FX[n]);
  Object.assign(MOVES, { 'Cage Éclair': ['Électrik', 'E', 0, 90, 20, { ail: 'PAR' }], 'Onde Folie': ['Spectre', 'E', 0, 100, 10, { ail: 'CNF' }], 'Ultrason': ['Normal', 'E', 0, 55, 20, { ail: 'CNF' }], 'Toxik': ['Poison', 'E', 0, 90, 10, { ail: 'PSN', tox: 1 }],
    'Feu Follet': ['Feu', 'E', 0, 85, 15, { ail: 'BRN' }], 'Hypnose': ['Psy', 'E', 0, 60, 20, { ail: 'SLP' }], 'Poudre Dodo': ['Plante', 'E', 0, 75, 15, { ail: 'SLP' }], 'Para-Spore': ['Plante', 'E', 0, 75, 30, { ail: 'PAR' }] });
  // Pokémon : [nom, types, stats de base (PV, Att, Déf, Att Spé, Déf Spé, Vit), taux de capture, expérience de base, attaques]
  const DEX = {
    25: ['Pikachu', ['Électrik'], [35, 55, 40, 50, 50, 90], 190, 112, ['Éclair', 'Vive-Attaque', 'Étincelle', 'Queue de Fer']],
    133: ['Évoli', ['Normal'], [55, 55, 50, 45, 65, 55], 45, 65, ['Charge', 'Vive-Attaque', 'Morsure', 'Mimi-Queue']],
    448: ['Lucario', ['Combat', 'Acier'], [70, 110, 70, 115, 70, 90], 45, 184, ['Forte-Paume', 'Griffe Acier', 'Aurasphère', 'Close Combat']],
    334: ['Altaria', ['Dragon', 'Vol'], [75, 70, 90, 70, 105, 80], 45, 172, ['Draco-Souffle', 'Aéropique', 'Rugissement', 'Éclat Magique']],
    333: ['Tylton', ['Normal', 'Vol'], [45, 40, 60, 40, 75, 50], 255, 62, ['Picpic', 'Rugissement', 'Vent Féérique', 'Cru-Ailes']],
    546: ['Doudouvet', ['Plante', 'Fée'], [40, 27, 60, 37, 50, 66], 190, 56, ['Méga-Sangsue', 'Vent Féérique', "Tranch'Herbe", 'Mimi-Queue']],
    187: ['Granivol', ['Plante', 'Vol'], [35, 35, 40, 35, 55, 50], 255, 50, ['Charge', "Tranch'Herbe", 'Vent Féérique', 'Mimi-Queue']],
    425: ['Baudrive', ['Spectre', 'Vol'], [90, 50, 34, 60, 44, 70], 125, 70, ['Étonnement', 'Tornade', 'Représailles', "Ball'Ombre"]],
    468: ['Togekiss', ['Fée', 'Vol'], [85, 50, 95, 120, 115, 80], 30, 245, ["Lame d'Air", 'Éclat Magique', 'Aurasphère', 'Météores']],
    35: ['Mélofée', ['Fée'], [70, 45, 48, 60, 65, 35], 150, 113, ["Écras'Face", 'Vent Féérique', 'Rugissement', 'Météores']],
    16: ['Roucool', ['Normal', 'Vol'], [40, 45, 40, 35, 35, 56], 255, 50, ['Charge', 'Tornade', 'Vive-Attaque', 'Cru-Ailes']],
    21: ['Piafabec', ['Normal', 'Vol'], [40, 60, 30, 31, 31, 70], 255, 52, ['Picpic', 'Rugissement', 'Poursuite', 'Aéropique']],
    12: ['Papilusion', ['Insecte', 'Vol'], [60, 45, 50, 90, 80, 70], 45, 178, ['Tornade', 'Choc Mental', 'Vent Argenté', 'Bourdon']],
    39: ['Rondoudou', ['Normal', 'Fée'], [115, 45, 20, 45, 25, 20], 170, 95, ["Écras'Face", 'Roulade', 'Vent Féérique', 'Plaquage']],
    43: ['Mystherbe', ['Plante', 'Poison'], [45, 50, 55, 75, 65, 30], 255, 64, ['Acide', 'Méga-Sangsue', 'Feuille Magik', 'Giga-Sangsue']],
    147: ['Minidraco', ['Dragon'], [41, 64, 45, 50, 50, 50], 45, 60, ['Ouragan', 'Plaquage', 'Draco-Souffle', 'Hydroqueue']],
    175: ['Togepi', ['Fée'], [35, 20, 65, 40, 65, 20], 190, 49, ['Rugissement', 'Vent Féérique', 'Météores', 'Extrasenseur']],
    176: ['Togetic', ['Fée', 'Vol'], [55, 40, 85, 80, 105, 40], 75, 142, ['Vent Féérique', 'Météores', "Lame d'Air", 'Éclat Magique']],
    179: ['Wattouat', ['Électrik'], [55, 40, 40, 65, 45, 35], 235, 56, ['Charge', 'Rugissement', 'Éclair', 'Onde de Choc']],
    183: ['Marill', ['Eau', 'Fée'], [70, 20, 50, 20, 50, 40], 190, 88, ['Charge', 'Pistolet à O', 'Roulade', "Bulles d'O"]],
    188: ['Floravol', ['Plante', 'Vol'], [55, 45, 50, 45, 65, 80], 120, 119, ['Vent Féérique', 'Méga-Sangsue', 'Aéropique', 'Feuille Magik']],
    189: ['Cotovol', ['Plante', 'Vol'], [75, 55, 70, 55, 95, 110], 45, 207, ['Giga-Sangsue', 'Aéropique', 'Vent Féérique', 'Feuille Magik']],
    193: ['Yanma', ['Insecte', 'Vol'], [65, 65, 45, 75, 45, 95], 75, 78, ['Vive-Attaque', 'Piqûre', 'Cru-Ailes', 'Vent Argenté']],
    198: ['Cornèbre', ['Ténèbres', 'Vol'], [60, 85, 42, 85, 42, 91], 30, 81, ['Picpic', 'Poursuite', 'Feinte', 'Cru-Ailes']],
    200: ['Feuforêve', ['Spectre'], [60, 60, 60, 85, 85, 85], 45, 87, ['Étonnement', 'Choc Mental', 'Rafale Psy', "Ball'Ombre"]],
    227: ['Airmure', ['Acier', 'Vol'], [65, 80, 140, 40, 70, 70], 25, 163, ['Picpic', 'Aéropique', "Aile d'Acier", 'Bec Vrille']],
    276: ['Nirondelle', ['Normal', 'Vol'], [40, 55, 30, 30, 30, 85], 200, 54, ['Picpic', 'Vive-Attaque', 'Cru-Ailes', 'Aéropique']],
    278: ['Goélise', ['Eau', 'Vol'], [40, 30, 30, 55, 30, 85], 190, 54, ['Pistolet à O', 'Cru-Ailes', 'Vive-Attaque', "Bulles d'O"]],
    280: ['Tarsal', ['Psy', 'Fée'], [28, 25, 25, 45, 35, 40], 235, 40, ['Rugissement', 'Choc Mental', 'Vent Féérique', 'Feuille Magik']],
    298: ['Azurill', ['Normal', 'Fée'], [50, 20, 40, 20, 40, 20], 150, 38, ['Charge', 'Pistolet à O', 'Mimi-Queue', 'Vent Féérique']],
    300: ['Skitty', ['Normal'], [50, 45, 45, 35, 35, 50], 255, 52, ['Charge', 'Mimi-Queue', 'Jackpot', 'Feinte']],
    315: ['Rosélia', ['Plante', 'Poison'], [50, 60, 45, 100, 80, 65], 150, 140, ['Méga-Sangsue', 'Acide', 'Feuille Magik', 'Bomb-Beurk']],
    351: ['Morphéo', ['Normal'], [70, 70, 70, 70, 70, 70], 45, 147, ["Ball'Météo", 'Pistolet à O', 'Flammèche', 'Poudreuse']],
    357: ['Tropius', ['Plante', 'Vol'], [99, 68, 83, 72, 87, 51], 200, 161, ['Tornade', 'Feuille Magik', 'Plaquage', "Lame d'Air"]],
    358: ['Éoko', ['Psy'], [75, 50, 80, 95, 90, 65], 45, 159, ['Étonnement', 'Choc Mental', 'Rafale Psy', 'Extrasenseur']],
    371: ['Draby', ['Dragon'], [45, 75, 60, 40, 30, 50], 45, 60, ['Morsure', 'Coup de Boule', 'Draco-Souffle', 'Draco-Griffe']],
    396: ['Étourmi', ['Normal', 'Vol'], [40, 55, 30, 30, 30, 60], 255, 49, ['Charge', 'Rugissement', 'Vive-Attaque', 'Cru-Ailes']],
    415: ['Apitrini', ['Insecte', 'Vol'], [30, 30, 42, 30, 42, 70], 120, 49, ['Tornade', 'Piqûre', 'Charge', 'Bourdon']],
    417: ['Pachirisu', ['Électrik'], [60, 45, 70, 45, 90, 95], 200, 142, ['Vive-Attaque', 'Étincelle', 'Météores', 'Onde de Choc']],
    427: ['Laporeille', ['Normal'], [55, 66, 44, 44, 56, 85], 190, 70, ["Écras'Face", 'Vive-Attaque', 'Mimi-Queue', 'Feinte']],
    433: ['Korillon', ['Psy'], [45, 30, 50, 65, 50, 45], 120, 57, ['Étonnement', 'Choc Mental', 'Rugissement', 'Extrasenseur']],
    519: ['Poichigeon', ['Normal', 'Vol'], [50, 55, 50, 36, 30, 43], 255, 53, ['Tornade', 'Rugissement', 'Vive-Attaque', 'Aéropique']],
    527: ['Chovsourir', ['Psy', 'Vol'], [65, 45, 43, 55, 43, 72], 190, 65, ['Choc Mental', 'Tornade', 'Aéropique', 'Rafale Psy']],
    572: ['Chinchidou', ['Normal'], [55, 50, 40, 40, 40, 75], 255, 60, ["Écras'Face", 'Mimi-Queue', 'Jackpot', 'Météores']],
    580: ['Couaneton', ['Eau', 'Vol'], [62, 44, 50, 44, 50, 55], 190, 61, ['Pistolet à O', 'Cru-Ailes', "Bulles d'O", 'Aéropique']],
    // les Pokémon des dresseurs (pas dans les hautes herbes)
    19: ['Rattata', ['Normal'], [30, 56, 35, 25, 35, 72], 255, 51, ['Charge', 'Vive-Attaque', 'Morsure', 'Mimi-Queue']],
    27: ['Sabelette', ['Sol'], [50, 75, 85, 20, 30, 40], 255, 60, ['Charge', 'Piétisol', 'Roulade', 'Météores']],
    41: ['Nosferapti', ['Poison', 'Vol'], [40, 45, 35, 30, 40, 55], 255, 49, ['Étonnement', 'Morsure', 'Cru-Ailes', 'Acide']],
    66: ['Machoc', ['Combat'], [70, 80, 50, 35, 35, 35], 180, 61, ['Charge', 'Forte-Paume', 'Représailles', 'Coup de Boule']],
    74: ['Racaillou', ['Roche', 'Sol'], [40, 80, 100, 30, 30, 20], 255, 60, ['Charge', 'Jet-Pierres', 'Roulade', 'Piétisol']],
    95: ['Onix', ['Roche', 'Sol'], [35, 45, 160, 30, 45, 70], 45, 77, ['Charge', 'Jet-Pierres', 'Piétisol', 'Éboulement']],
    111: ['Rhinocorne', ['Sol', 'Roche'], [80, 85, 95, 30, 30, 25], 120, 69, ['Charge', 'Piétisol', 'Jet-Pierres', 'Coup de Boule']],
    150: ['Mewtwo', ['Psy'], [106, 110, 90, 154, 90, 130], 3, 340, ['Choc Mental', 'Météores', 'Rafale Psy', 'Psyko']],
    587: ['Emolga', ['Électrik', 'Vol'], [55, 75, 60, 75, 60, 103], 200, 150, ['Éclair', 'Vive-Attaque', 'Étincelle', 'Aéropique']],
    282: ['Gardevoir', ['Psy', 'Fée'], [68, 65, 65, 125, 115, 80], 45, 233, ['Choc Mental', 'Vent Féérique', 'Rafale Psy', 'Éclat Magique']],
    381: ['Latios', ['Dragon', 'Psy'], [80, 90, 80, 130, 110, 110], 3, 270, ['Draco-Souffle', 'Choc Mental', 'Rafale Psy', 'Draco-Griffe']],
    302: ['Ténéfix', ['Ténèbres', 'Spectre'], [50, 75, 75, 65, 65, 50], 45, 133, ['Étonnement', 'Poursuite', 'Feinte', 'Représailles']],
    304: ['Galekid', ['Acier', 'Roche'], [50, 70, 100, 40, 40, 30], 180, 66, ['Charge', 'Griffe Acier', 'Jet-Pierres', 'Coup de Boule']],
    299: ['Tarinor', ['Roche'], [30, 45, 135, 45, 90, 30], 255, 75, ['Charge', 'Jet-Pierres', 'Roulade', 'Éboulement']],
    703: ['Strassie', ['Roche', 'Fée'], [50, 50, 150, 50, 150, 50], 60, 100, ['Charge', 'Jet-Pierres', 'Vent Féérique', 'Éclat Magique']],
    81: ['Magnéti', ['Électrik', 'Acier'], [25, 35, 70, 95, 55, 45], 190, 65, ['Charge', 'Éclair', 'Onde de Choc', 'Bombe Aimant']],
    82: ['Magnéton', ['Électrik', 'Acier'], [50, 60, 95, 120, 70, 70], 60, 163, ['Éclair', 'Onde de Choc', 'Bombe Aimant', 'Luminocanon']],
    462: ['Magnézone', ['Électrik', 'Acier'], [70, 70, 115, 130, 90, 60], 30, 241, ['Onde de Choc', 'Bombe Aimant', 'Luminocanon', "Coup d'Jus"]],
    100: ['Voltorbe', ['Électrik'], [40, 30, 50, 55, 55, 100], 190, 66, ['Charge', 'Éclair', 'Onde de Choc', 'Météores']],
    309: ['Dynavolt', ['Électrik'], [40, 45, 40, 65, 40, 65], 120, 59, ['Charge', 'Éclair', 'Morsure', 'Étincelle']],
    310: ['Élecsprint', ['Électrik'], [70, 75, 60, 105, 60, 105], 45, 166, ['Morsure', 'Étincelle', 'Onde de Choc', "Coup d'Jus"]],
    403: ['Lixy', ['Électrik'], [45, 65, 34, 40, 34, 45], 235, 53, ['Charge', 'Morsure', 'Étincelle', 'Rugissement']],
    404: ['Luxio', ['Électrik'], [60, 85, 49, 60, 49, 60], 120, 127, ['Morsure', 'Étincelle', 'Vive-Attaque', 'Crocs Éclair']],
    239: ['Élekid', ['Électrik'], [45, 63, 37, 65, 55, 95], 45, 72, ['Vive-Attaque', 'Éclair', 'Étincelle', 'Météores']],
    125: ['Élektek', ['Électrik'], [65, 83, 57, 95, 85, 105], 45, 172, ['Vive-Attaque', 'Étincelle', 'Onde de Choc', 'Poing-Éclair']],
    180: ['Lainergie', ['Électrik'], [70, 55, 55, 80, 60, 45], 120, 128, ['Charge', 'Éclair', 'Onde de Choc', 'Plaquage']],
    479: ['Motisma', ['Électrik', 'Spectre'], [50, 50, 77, 95, 77, 91], 45, 154, ['Étonnement', 'Éclair', 'Onde de Choc', "Ball'Ombre"]],
    145: ['Électhor', ['Électrik', 'Vol'], [90, 90, 85, 125, 90, 100], 3, 261, ['Picpic', 'Aéropique', 'Onde de Choc', "Coup d'Jus"]],
    // la Grotte des Brumes et l'Île-Cascade
    54: ['Psykokwak', ['Eau'], [50, 52, 48, 65, 50, 55], 190, 64, ['Pistolet à O', 'Choc Mental', "Bulles d'O", 'Rafale Psy']],
    55: ['Akwakwak', ['Eau'], [80, 82, 78, 95, 80, 85], 75, 175, ["Bulles d'O", 'Rafale Psy', 'Vibraqua', 'Extrasenseur']],
    120: ['Stari', ['Eau'], [30, 45, 55, 70, 55, 85], 225, 68, ['Pistolet à O', 'Météores', "Bulles d'O", 'Rafale Psy']],
    121: ['Staross', ['Eau', 'Psy'], [60, 75, 85, 100, 85, 115], 60, 182, ["Bulles d'O", 'Météores', 'Rafale Psy', 'Extrasenseur']],
    170: ['Loupio', ['Eau', 'Électrik'], [75, 38, 38, 56, 56, 67], 190, 66, ['Écume', 'Éclair', "Bulles d'O", 'Onde de Choc']],
    171: ['Lanturn', ['Eau', 'Électrik'], [125, 58, 58, 76, 76, 67], 75, 161, ["Bulles d'O", 'Éclair', 'Onde de Choc', 'Vibraqua']],
    72: ['Tentacool', ['Eau', 'Poison'], [40, 40, 35, 50, 100, 70], 190, 67, ['Acide', 'Pistolet à O', "Bulles d'O", 'Direct Toxik']],
    73: ['Tentacruel', ['Eau', 'Poison'], [80, 70, 65, 80, 120, 100], 60, 180, ["Bulles d'O", 'Acide', 'Direct Toxik', 'Bomb-Beurk']],
    363: ['Obalie', ['Glace', 'Eau'], [70, 40, 50, 55, 50, 25], 255, 58, ['Poudreuse', 'Pistolet à O', 'Roulade', 'Vent Glace']],
    349: ['Barpau', ['Eau'], [20, 15, 20, 10, 55, 80], 255, 40, ['Charge', 'Écume', 'Pistolet à O', 'Vibraqua']],
    184: ['Azumarill', ['Eau', 'Fée'], [100, 50, 80, 60, 80, 50], 75, 189, ['Écume', 'Vent Féérique', 'Aqua-Jet', "Bulles d'O"]],
    131: ['Lokhlass', ['Eau', 'Glace'], [130, 85, 80, 85, 95, 60], 45, 187, ["Bulles d'O", 'Vent Glace', 'Plaquage', 'Laser Glace']],
    279: ['Bekipan', ['Eau', 'Vol'], [60, 50, 100, 95, 70, 65], 45, 154, ['Pistolet à O', 'Cru-Ailes', "Bulles d'O", "Lame d'Air"]],
    270: ['Nénupiot', ['Eau', 'Plante'], [40, 30, 30, 40, 50, 30], 255, 44, ['Écume', 'Méga-Sangsue', "Bulles d'O", 'Feuille Magik']],
    271: ['Lombre', ['Eau', 'Plante'], [60, 50, 50, 60, 70, 50], 120, 119, ["Bulles d'O", 'Méga-Sangsue', 'Feinte', 'Giga-Sangsue']],
    60: ['Ptitard', ['Eau'], [40, 50, 40, 40, 40, 90], 255, 60, ['Écume', 'Pistolet à O', "Bulles d'O", 'Plaquage']],
    61: ['Têtarte', ['Eau'], [65, 65, 65, 50, 50, 90], 120, 135, ["Bulles d'O", 'Tir de Boue', 'Plaquage', 'Cascade']],
    194: ['Axoloto', ['Eau', 'Sol'], [55, 45, 45, 25, 25, 15], 255, 42, ['Pistolet à O', 'Tir de Boue', 'Piétisol', "Bulles d'O"]],
    195: ['Maraiste', ['Eau', 'Sol'], [95, 85, 85, 65, 65, 35], 90, 151, ["Bulles d'O", 'Tir de Boue', 'Piétisol', 'Plaquage']],
    418: ['Mustébouée', ['Eau'], [55, 65, 35, 60, 30, 85], 190, 66, ['Vive-Attaque', 'Pistolet à O', 'Aqua-Jet', 'Poursuite']],
    419: ['Mustéflott', ['Eau'], [85, 105, 55, 85, 50, 115], 75, 173, ['Aqua-Jet', 'Vive-Attaque', 'Morsure', 'Cascade']],
    318: ['Carvanha', ['Eau', 'Ténèbres'], [45, 90, 20, 65, 20, 65], 225, 61, ['Morsure', 'Pistolet à O', 'Aqua-Jet', 'Feinte']],
    319: ['Sharpedo', ['Eau', 'Ténèbres'], [70, 120, 40, 95, 40, 95], 60, 161, ['Aqua-Jet', 'Morsure', 'Feinte', 'Mâchouille']],
    453: ['Cradopaud', ['Poison', 'Combat'], [48, 61, 40, 61, 40, 50], 140, 60, ['Acide', 'Poursuite', 'Feinte', 'Forte-Paume']],
    454: ['Coatox', ['Poison', 'Combat'], [83, 106, 65, 86, 65, 85], 75, 172, ['Feinte', 'Forte-Paume', 'Acide', 'Direct Toxik']],
    42: ['Nosferalto', ['Poison', 'Vol'], [75, 80, 70, 65, 75, 90], 90, 159, ['Morsure', 'Cru-Ailes', 'Acide', 'Aéropique']],
    118: ['Poissirène', ['Eau'], [45, 67, 60, 35, 50, 63], 225, 64, ['Picpic', 'Pistolet à O', 'Coup de Boule', 'Cascade']],
    119: ['Poissoroy', ['Eau'], [80, 92, 65, 65, 80, 68], 60, 158, ['Picpic', 'Coup de Boule', 'Cascade', 'Bec Vrille']],
    116: ['Hypotrempe', ['Eau'], [30, 40, 70, 70, 25, 60], 225, 59, ['Écume', 'Pistolet à O', 'Ouragan', "Bulles d'O"]],
    117: ['Hypocéan', ['Eau'], [55, 65, 95, 95, 45, 85], 75, 154, ["Bulles d'O", 'Ouragan', 'Draco-Souffle', 'Vibraqua']],
    129: ['Magicarpe', ['Eau'], [20, 10, 55, 15, 20, 80], 255, 40, ['Charge', 'Écume']],
    339: ['Barloche', ['Eau', 'Sol'], [50, 48, 43, 46, 41, 60], 190, 58, ['Tir de Boue', 'Pistolet à O', 'Piétisol', "Bulles d'O"]],
    340: ['Barbicha', ['Eau', 'Sol'], [110, 78, 73, 76, 71, 60], 75, 164, ["Bulles d'O", 'Tir de Boue', 'Piétisol', 'Cascade']],
    730: ['Oratoria', ['Eau', 'Fée'], [80, 74, 74, 126, 116, 60], 45, 239, ['Voix Enjôleuse', "Bulles d'O", 'Vent Glace', "Aria de l'Écume"]],
    130: ['Léviator', ['Eau', 'Vol'], [95, 125, 79, 60, 100, 81], 45, 189, ['Morsure', 'Aqua-Jet', 'Aéropique', 'Mâchouille']],
    658: ['Amphinobi', ['Eau', 'Ténèbres'], [72, 95, 67, 103, 71, 122], 45, 239, ['Sheauriken', 'Feinte', 'Vibraqua', 'Vibrobscur']],
    395: ['Pingoléon', ['Eau', 'Acier'], [84, 86, 88, 111, 101, 60], 45, 239, ["Bulles d'O", 'Griffe Acier', 'Vent Glace', 'Luminocanon']],
    330: ['Libégon', ['Sol', 'Dragon'], [80, 100, 80, 80, 80, 100], 45, 260, ['Draco-Griffe', 'Séisme', 'Ouragan', 'Piétisol']],
    778: ['Mimiqui', ['Spectre', 'Fée'], [55, 90, 80, 50, 105, 96], 45, 167, ['Étonnement', 'Ombre Portée', 'Griffe Ombre', 'Câlinerie']],
    748: ['Prédastérie', ['Poison', 'Eau'], [50, 63, 152, 53, 142, 35], 75, 173, ['Acide', "Bulles d'O", 'Direct Toxik', 'Bomb-Beurk']],
    260: ['Laggron', ['Eau', 'Sol'], [100, 110, 90, 85, 90, 60], 45, 241, ['Tir de Boue', 'Piétisol', 'Cascade', 'Marto-Poing']],
    382: ['Kyogre', ['Eau'], [100, 100, 90, 150, 140, 90], 3, 302, ['Écume', 'Vibraqua', 'Vent Glace', 'Pouvoir Antique']],
    431: ['Chaglam', ['Normal'], [49, 55, 42, 42, 37, 85], 190, 62, ['Charge', 'Vive-Attaque', 'Feinte', 'Coup de Boule']],
  };
  // les CT ajoutées le 2026-12-12 : mêmes règles que dans les données des espèces
  Object.assign(MOVES, {
    'Façade': ['Normal', 'P', 70, 100, 20, { vp: 'facade' }], 'Triplattaque': ['Normal', 'S', 80, 100, 10, { tri: 20 }], 'Mégaphone': ['Normal', 'S', 90, 100, 10, {}], 'Ultralaser': ['Normal', 'S', 150, 90, 5, { rech: 1 }], 'Giga Impact': ['Normal', 'P', 150, 90, 5, { rech: 1 }],
    'Nitrocharge': ['Feu', 'P', 50, 100, 20, { sx: [['spe', 1]], sp: 100, sf: 1 }], 'Crocs Feu': ['Feu', 'P', 65, 95, 15, { ail: 'BRN', p: 10, fl: 10 }], 'Poing Feu': ['Feu', 'P', 75, 100, 15, { ail: 'BRN', p: 10 }], 'Déflagration': ['Feu', 'S', 110, 85, 5, { ail: 'BRN', p: 10 }], 'Surchauffe': ['Feu', 'S', 130, 90, 5, { sx: [['spa', -2]], sp: 100, sf: 1 }],
    'Saumure': ['Eau', 'S', 65, 100, 10, { vp: 'brine' }], 'Aqua-Brèche': ['Eau', 'P', 85, 100, 10, { sx: [['def', -1]], sp: 20 }], 'Hydrocanon': ['Eau', 'S', 110, 80, 5, {}],
    'Balle Graine': ['Plante', 'P', 25, 100, 30, { hits: [2, 5] }], 'Éco-Sphère': ['Plante', 'S', 90, 100, 10, { sx: [['spd', -1]], sp: 10 }], 'Lance-Soleil': ['Plante', 'S', 120, 100, 10, { chg: ['absorbe la lumière du soleil !'] }],
    'Change Éclair': ['Électrik', 'S', 70, 100, 20, { pv: 1 }], 'Poing Éclair': ['Électrik', 'P', 75, 100, 15, { ail: 'PAR', p: 10 }], 'Éclair Fou': ['Électrik', 'P', 90, 100, 15, { dr: -25 }], 'Fatal-Foudre': ['Électrik', 'S', 110, 70, 10, { ail: 'PAR', p: 30, wa: 'rain' }],
    'Avalanche': ['Glace', 'P', 60, 100, 10, { prio: -4, vp: 'late' }], 'Crocs Givre': ['Glace', 'P', 65, 95, 15, { ail: 'GEL', p: 10, fl: 10 }], 'Poing Glace': ['Glace', 'P', 75, 100, 15, { ail: 'GEL', p: 10 }], 'Blizzard': ['Glace', 'S', 110, 70, 5, { ail: 'GEL', p: 10, wa: 'snow' }],
    'Balayette': ['Combat', 'P', 65, 100, 20, { sx: [['spe', -1]], sp: 100 }], 'Casse-Brique': ['Combat', 'P', 75, 100, 15, {}], 'Vampi-Poing': ['Combat', 'P', 75, 100, 10, { dr: 50 }], 'Dynamo-Poing': ['Combat', 'P', 100, 50, 5, { ail: 'CNF', p: 100 }],
    'Choc Venin': ['Poison', 'S', 65, 100, 10, { vp: 'venoshock' }], 'Détritus': ['Poison', 'S', 65, 100, 20, { ail: 'PSN', p: 30 }], 'Poison Croix': ['Poison', 'P', 70, 100, 20, { ail: 'PSN', p: 10, crit: 1 }],
    'Tunnel': ['Sol', 'P', 80, 100, 10, { chg: ["s'enfonce dans le sol !", 1] }], 'Telluriforce': ['Sol', 'S', 90, 100, 10, { sx: [['spd', -1]], sp: 10 }],
    'Acrobatie': ['Vol', 'P', 55, 100, 15, { vp: 'acro' }], 'Vol': ['Vol', 'P', 90, 95, 15, { chg: ["s'envole très haut !", 1] }], 'Vent Violent': ['Vol', 'S', 110, 70, 10, { ail: 'CNF', p: 30, wa: 'rain' }],
    'Choc Psy': ['Psy', 'S', 80, 100, 10, {}], "Psykoud'Boul": ['Psy', 'P', 80, 90, 15, { fl: 20 }],
    'Demi-Tour': ['Insecte', 'P', 70, 100, 20, { pv: 1 }], 'Plaie Croix': ['Insecte', 'P', 80, 100, 15, {}], 'Vampirisme': ['Insecte', 'P', 80, 100, 10, { dr: 50 }],
    'Tomberoche': ['Roche', 'P', 60, 95, 15, { sx: [['spe', -1]], sp: 100 }], 'Rayon Gemme': ['Roche', 'S', 80, 100, 20, {}], 'Lame de Roc': ['Roche', 'P', 100, 80, 5, { crit: 1 }],
    'Châtiment': ['Spectre', 'S', 65, 100, 10, { vp: 'hex' }], 'Draco-Queue': ['Dragon', 'P', 60, 90, 10, { prio: -6, sw: 1 }], 'Draco-Choc': ['Dragon', 'S', 85, 100, 10, {}], 'Colère': ['Dragon', 'P', 120, 100, 10, { ramp: 1 }],
    'Sabotage': ['Ténèbres', 'P', 65, 100, 20, { vp: 'item' }], 'Tricherie': ['Ténèbres', 'P', 95, 100, 15, {}], 'Tête de Fer': ['Acier', 'P', 80, 100, 15, { fl: 30 }], 'Pouvoir Lunaire': ['Fée', 'S', 95, 100, 15, { sx: [['spa', -1]], sp: 30 }],
    'Danse Lames': ['Normal', 'E', 0, 0, 20, { up: [['atk', 2]] }], 'Gonflette': ['Combat', 'E', 0, 0, 20, { up: [['atk', 1], ['def', 1]] }], 'Plénitude': ['Psy', 'E', 0, 0, 20, { up: [['spa', 1], ['spd', 1]] }], 'Danse Draco': ['Dragon', 'E', 0, 0, 20, { up: [['atk', 1], ['spe', 1]] }], 'Machination': ['Ténèbres', 'E', 0, 0, 20, { up: [['spa', 2]] }],
    'Hâte': ['Psy', 'E', 0, 0, 30, { up: [['spe', 2]] }], 'Mur de Fer': ['Acier', 'E', 0, 0, 15, { up: [['def', 2]] }], 'Toxik': ['Poison', 'E', 0, 90, 10, { ail: 'PSN', p: 100, tox: 1 }], 'Cage Éclair': ['Électrik', 'E', 0, 90, 20, { ail: 'PAR', p: 100 }], 'Feu Follet': ['Feu', 'E', 0, 85, 15, { ail: 'BRN', p: 100 }], 'Repos': ['Psy', 'E', 0, 0, 5, { rest: 1 }],
    'Danse Pluie': ['Eau', 'E', 0, 0, 5, { wth: 'rain' }], 'Zénith': ['Feu', 'E', 0, 0, 5, { wth: 'sun' }], 'Tempête de Sable': ['Roche', 'E', 0, 0, 10, { wth: 'sand' }], 'Chute de Neige': ['Glace', 'E', 0, 0, 10, { wth: 'snow' }] });
  C.DEX = DEX; for (const d in DEX) for (const n of DEX[d][5]) if (!MOVES[n]) console.error('attaque inconnue : ' + n + ' (' + DEX[d][0] + ')');
  const WILD_LV = {}; [[7, [334, 12, 176, 315, 200, 198, 587, 147, 371, 351, 358, 357]], [9, [468, 189, 227]], [5, [35, 39, 425, 183, 278, 580, 415, 427, 433, 527, 280, 175, 188, 417, 193]], [16, [41, 74, 299, 304]], [18, [302, 703, 328]], [19, [95]], [22, [81, 100, 309, 403]], [23, [404, 239, 180]], [24, [82, 310]], [25, [125]], [27, [54, 120, 170, 72]], [28, [363, 349]], [29, [184, 55]], [30, [131]], [31, [270, 60, 194, 418]], [32, [279, 271, 61, 195, 419]], [33, [77, 84, 507, 234, 203, 192, 421, 402, 166, 929, 400, 339, 341, 129, 284]], [34, [128, 241, 667, 735, 743, 922, 927, 178, 657, 79, 168, 456]], [35, [83, 115, 820, 407, 123, 127, 186, 469, 340]], [36, [78, 133, 214, 113, 845]], [36, [66, 56, 236, 296, 307, 273, 759, 674, 590]], [37, [57, 619, 532, 274, 739, 585, 286]], [38, [67, 525, 447, 297, 207, 533, 744, 538, 539, 308]], [39, [620, 701, 870, 675, 361, 613, 459]], [40, [448, 923, 872, 215, 627]]].forEach(([l, ds]) => ds.forEach(d => { WILD_LV[d] = l; }));
  const wildLv = dex => (WILD_LV[dex] || 3) + ((rnd() * 3) | 0);   // une première route : niveaux 3 à 11 selon la rareté
  const SUPER_X = 1.5;   // un super chromatique a toutes ses statistiques x1,5
  const calc = m => { const b = m.base, k = m.shiny === 2 ? SUPER_X : 1, f = v => Math.floor((Math.floor((2 * v + 31) * m.lv / 100) + 5) * k); m.max = Math.floor((Math.floor((2 * b[0] + 31) * m.lv / 100) + m.lv + 10) * k); m.atk = f(b[1]); m.def = f(b[2]); m.spa = f(b[3]); m.spd = f(b[4]); m.spe = f(b[5]); };
  // dans le jeu, les espèces et leurs attaques par niveau viennent du Pokédex du monde 3D ; la table ci-dessus sert de secours
  const LEARN = {}, short = n => n.length > 13 ? n.slice(0, 12) + '.' : n;
  const addMove = v => { const n = v.n.replace(/’/g, "'"); if (!MOVES[n]) MOVES[n] = [v.type, v.cat, v.pow, v.acc, v.pp, v.ex || {}]; else if (v.ex) { const e = MOVES[n][5] || (MOVES[n][5] = {}); for (const k in v.ex) if (!(k in e) && !(k === 'dn' && !e.stat)) e[k] = v.ex[k]; if (e.sx && v.ex.sf) e.sf = 1; } return n; };   /* une seule apostrophe (droite) dans les noms ; une attaque déjà écrite ici reçoit les règles spéciales des données */
  const EVO = {};   // les évolutions de chaque espèce (Pokédex 3D) : { to, level, item, cond, gender }
  const spec = dex => { if (BR && !LEARN[dex]) { const s = BR.species(dex); EVO[dex] = s && s.evo || []; LEARN[dex] = s ? s.learn.filter(e => TC[e[1].type]).map(([l, v]) => [l, addMove(v)]) : []; if (s && !DEX[dex]) DEX[dex] = [s.name, s.types.filter(t => TC[t]), s.stats, s.rate, s.exp, []]; } return DEX[dex]; };
  const movesAt = (dex, lv) => { const d = spec(dex), L = LEARN[dex]; let ns = [];
    if (L && L.length) { for (const [l, n] of L) if (l <= lv && !ns.includes(n)) ns.push(n); ns = ns.slice(-4); if (!ns.some(n => MOVES[n][1] !== 'E')) { const dmg = L.map(e => e[1]).find(n => MOVES[n][1] !== 'E'); ns = [dmg || 'Charge', ...ns].slice(0, 4); } }
    else ns = lv < 12 ? d[5].slice(0, 2) : d[5].slice();
    if (!ns.length) ns = ['Charge']; return ns.map(n => ({ n, pp: MOVES[n][4] })); };
  const mkMon = (dex, lv, shiny = false, nick = null) => { const d = spec(dex), m = { dex, shiny, nick, name: (nick || d[0]).slice(0, 10), types: d[1], base: d[2], rate: d[3], bexp: d[4], lv, moves: movesAt(dex, lv), exp: lv ** 3 }; calc(m); m.hp = m.max; return m; };
  // Méga-Évolution : avec sa Méga-Gemme, une fois par combat ; l'image, les types, les statistiques et le talent changent, puis tout redevient normal à la fin du combat
  const MEGA = C.MEGA = { 359: { n: 'Méga-Absol', spr: 10057, types: ['Ténèbres'], base: [65, 150, 60, 115, 60, 115], ab: 'magic-bounce', gem: 'Absolite' },
    130: { n: 'Méga-Léviator', spr: 10041, types: ['Eau', 'Ténèbres'], base: [95, 155, 109, 70, 130, 81], ab: 'mold-breaker', gem: 'Léviatorite' },
    319: { n: 'Méga-Sharpedo', spr: 10070, types: ['Eau', 'Ténèbres'], base: [70, 140, 70, 110, 65, 105], ab: 'strong-jaw', gem: 'Sharpedite' },
    80: { n: 'Méga-Flagadoss', spr: 10071, types: ['Eau', 'Psy'], base: [95, 75, 180, 130, 80, 30], ab: 'shell-armor', gem: 'Flagadossite' }, 448: { n: 'Méga-Lucario', spr: 10059, types: ['Combat', 'Acier'], base: [70, 145, 88, 140, 70, 112], ab: 'adaptability', gem: 'Lucarite' }, 282: { n: 'Méga-Gardevoir', spr: 10051, types: ['Psy', 'Fée'], base: [68, 85, 65, 165, 135, 100], ab: 'pixilate', gem: 'Gardevoirite' },
    334: { n: 'Méga-Altaria', spr: 10067, types: ['Dragon', 'Fée'], base: [75, 110, 110, 110, 105, 80], ab: 'pixilate', gem: 'Altarite' }, 381: { n: 'Méga-Latios', spr: 10063, types: ['Dragon', 'Psy'], base: [80, 130, 100, 160, 120, 110], ab: 'levitate', gem: 'Latiosite' },
    382: { n: 'Primo-Kyogre', spr: 10077, types: ['Eau'], base: [100, 150, 90, 165, 150, 90], ab: 'drizzle', gem: 'Gemme Bleue' }, 260: { n: 'Méga-Laggron', spr: 10064, types: ['Eau', 'Sol'], base: [100, 150, 110, 95, 110, 70], ab: 'torrent', gem: 'Laggronite' },
    330: { n: 'Méga-Libégon', spr: 'm330', types: ['Dragon', 'Électrik'], base: [80, 130, 95, 105, 85, 125], ab: 'speed-boost', gem: 'Libégonite' },   // inventée pour K6
    150: { n: 'Méga-Mewtwo V', spr: 'm150', types: ['Psy', 'Spectre'], base: [106, 150, 95, 165, 100, 140], ab: 'pressure', gem: 'Mewtwoïte V' },   // inventée pour Max
    // les Méga officielles, pour les starters et les Pokémon des îles ; leurs gemmes sont cachées chez des habitants (jeu.js, GEMMES)
    3: { n: 'Méga-Florizarre', spr: 10033, types: ['Plante', 'Poison'], base: [80, 100, 123, 122, 120, 80], ab: 'thick-fat', gem: 'Florizarrite' },
    '6x': { d: 6, n: 'Méga-Dracaufeu X', spr: 10034, types: ['Feu', 'Dragon'], base: [78, 130, 111, 130, 85, 100], ab: 'tough-claws', gem: 'Dracaufite X' },
    '6y': { d: 6, n: 'Méga-Dracaufeu Y', spr: 10035, types: ['Feu', 'Vol'], base: [78, 104, 78, 159, 115, 100], ab: 'drought', gem: 'Dracaufite Y' },
    9: { n: 'Méga-Tortank', spr: 10036, types: ['Eau'], base: [79, 103, 120, 135, 115, 78], ab: 'mega-launcher', gem: 'Tortankite' },
    154: { n: 'Méga-Méganium', spr: 10282, types: ['Plante', 'Fée'], base: [80, 92, 115, 143, 115, 80], ab: 'mega-sol', gem: 'Méganiumite' },
    160: { n: 'Méga-Aligatueur', spr: 10283, types: ['Eau', 'Dragon'], base: [85, 160, 125, 89, 93, 78], ab: 'dragonize', gem: 'Aligatueurite' },
    254: { n: 'Méga-Jungko', spr: 10065, types: ['Plante', 'Dragon'], base: [70, 110, 75, 145, 85, 145], ab: 'lightning-rod', gem: 'Jungkite' },
    257: { n: 'Méga-Braségali', spr: 10050, types: ['Feu', 'Combat'], base: [80, 160, 80, 130, 80, 100], ab: 'speed-boost', gem: 'Braségalite' },
    500: { n: 'Méga-Roitiflam', spr: 10286, types: ['Feu', 'Combat'], base: [110, 148, 75, 110, 110, 75], ab: 'mold-breaker', gem: 'Roitiflamite' },
    652: { n: 'Méga-Blindépique', spr: 10292, types: ['Plante', 'Combat'], base: [88, 137, 172, 74, 115, 44], ab: 'bulletproof', gem: 'Blindépiquite' },
    655: { n: 'Méga-Goupelin', spr: 10293, types: ['Feu', 'Psy'], base: [75, 69, 72, 159, 125, 134], ab: 'levitate', gem: 'Goupelinite' },
    658: { n: 'Méga-Amphinobi', spr: 10294, types: ['Eau', 'Ténèbres'], base: [72, 125, 77, 133, 81, 142], ab: 'protean', gem: 'Amphinobite' },
    18: { n: 'Méga-Roucarnage', spr: 10073, types: ['Normal', 'Vol'], base: [83, 80, 80, 135, 80, 121], ab: 'no-guard', gem: 'Roucarnite' },
    181: { n: 'Méga-Pharamp', spr: 10045, types: ['Électrik', 'Dragon'], base: [90, 95, 105, 165, 110, 45], ab: 'mold-breaker', gem: 'Pharampite' },
    306: { n: 'Méga-Galeking', spr: 10053, types: ['Acier'], base: [70, 140, 230, 60, 80, 50], ab: 'filter', gem: 'Galekingite' },
    310: { n: 'Méga-Élecsprint', spr: 10055, types: ['Électrik'], base: [70, 75, 80, 135, 80, 135], ab: 'intimidate', gem: 'Élecsprintite' },
    302: { n: 'Méga-Ténéfix', spr: 10066, types: ['Ténèbres', 'Spectre'], base: [50, 85, 125, 85, 115, 20], ab: 'magic-bounce', gem: 'Ténéfixite' },
    55: { n: 'Méga-Akwakwak', spr: 'm55', types: ['Eau', 'Psy'], base: [80, 92, 88, 135, 100, 105], ab: 'tinted-lens', gem: 'Akwakwakite' },
    923: { n: 'Méga-Pohmarmotte', spr: 'm923', types: ['Électrik', 'Combat'], base: [70, 155, 90, 90, 80, 125], ab: 'iron-fist', gem: 'Pohmarmottite' },   // inventée pour Kinku
    308: { n: 'Méga-Charmina', spr: 10054, types: ['Combat', 'Psy'], base: [60, 100, 85, 80, 85, 100], ab: 'pure-power', gem: 'Charminite' }, 214: { n: 'Méga-Scarhino', spr: 10047, types: ['Insecte', 'Combat'], base: [80, 185, 115, 40, 105, 75], ab: 'skill-link', gem: 'Scarhinoïte' }, 475: { n: 'Méga-Gallame', spr: 10068, types: ['Psy', 'Combat'], base: [68, 165, 95, 65, 115, 110], ab: 'inner-focus', gem: 'Gallamite' } };   // inventée pour le jeu, à la demande de son créateur : le champion Toji en fait son atout
  const MEGA_FOE = 0.35;   // la Méga d'un champion en garde un peu moins encore (champions adoucis le 2026-12-12)
  const MEGA_K = 0.5;   // une Méga ne garde que la moitié de son bonus de stats (trop fortes sinon)
  const megaKey = m => { const k = m.item && m.item.startsWith('mega:') ? m.item.slice(5) : null, G = k && MEGA[k]; return G && +(G.d || k) === m.dex ? k : null; };
  const megaOn = m => { const k = megaKey(m) || m.dex, G = MEGA[k]; if (!G || m.mega) return; m.mega = { base: m.base, types: m.types, ab: m.ab, k }; m.base = G.base.map((v, i) => Math.round(m.mega.base[i] + (v - m.mega.base[i]) * (m.megaFoe ? MEGA_FOE : MEGA_K))); m.types = G.types; m.ab = G.ab; const hp = m.hp; calc(m); m.hp = Math.min(m.max, hp); };
  // le nom de l'espèce, pour les gemmes de Pokémon que la table de secours ne connaît pas
  const MEGA_OF = { 359: 'Absol', 130: 'Léviator', 319: 'Sharpedo', 80: 'Flagadoss', 3: 'Florizarre', 6: 'Dracaufeu', 9: 'Tortank', 154: 'Méganium', 160: 'Aligatueur', 254: 'Jungko', 257: 'Braségali', 260: 'Laggron', 500: 'Roitiflam', 652: 'Blindépique', 655: 'Goupelin', 658: 'Amphinobi', 18: 'Roucarnage', 181: 'Pharamp', 306: 'Galeking', 310: 'Élecsprint', 302: 'Ténéfix', 923: 'Pohmarmotte', 308: 'Charmina', 214: 'Scarhino', 475: 'Gallame', 55: 'Akwakwak', 150: 'Mewtwo', 330: 'Libégon' };
  const megaOff = m => { const o = m.mega; if (!o) return; m.base = o.base; m.types = o.types; m.ab = o.ab; m.mega = null; const hp = m.hp; calc(m); m.hp = Math.min(m.max, hp); };
  const canMega = m => !!(!m.mega && megaKey(m));
  // un boss : un seul Pokémon, déjà méga-évolué, avec plus de PV ; on ne peut pas le capturer
  const wildMon = (dex, shiny, X) => { X = X || {}; const m = mkMon(dex, X.lv || wildLv(dex) + (X.giant ? 3 : 0), shiny, X.nick || null); if (X.giant) m.giant = 1; if (X.moves) { const L = X.moves.filter(n => MOVES[n]); if (L.length) m.moves = L.map(n => ({ n, pp: MOVES[n][4] })); } return m; };   // X : un sauvage pas comme les autres (niveau choisi, surnom, géant de la prairie : 5 niveaux de plus)
  const bossMon = b => { const m = mkMon(b.dex, b.lv); if (b.moves) m.moves = b.moves.map(n => ({ n, pp: MOVES[n][4] })); if (b.mega) megaOn(m); if (b.name) m.name = b.name; m.max = Math.round(m.max * (b.hp || 1)); m.hp = m.max; return m; };

  /* ---------- petites images dessinées ici ---------- */
  const icon = f => { const [c, x] = mk(14, 14); f(x); return outline(c); }, atop = (x, f) => { x.globalCompositeOperation = 'source-atop'; f(); x.globalCompositeOperation = 'source-over'; };
  const ballIcon = top => icon(x => { disc(x, 7, 7, 6, top); atop(x, () => { R(x, 0, 8, 14, 6, '#ffffff'); R(x, 0, 11, 14, 3, '#dcdcec'); R(x, 0, 6, 14, 2, '#27254a'); R(x, 3, 3, 2, 1, '#ffffff'); }); R(x, 5, 5, 4, 4, '#27254a'); R(x, 6, 6, 2, 2, '#ffffff'); });
  const potIcon = col => icon(x => { R(x, 5, 0, 4, 2, '#e4e2f2'); R(x, 6, 2, 2, 2, '#b7b3d2'); R(x, 3, 4, 8, 9, '#f4f4ff'); R(x, 3, 7, 8, 5, col); R(x, 3, 7, 8, 1, '#ffffff'); R(x, 9, 4, 2, 9, '#c9c6de'); R(x, 4, 5, 1, 2, '#ffffff'); });
  const berryIcon = col => icon(x => { disc(x, 7, 8, 5, col); R(x, 6, 1, 2, 3, '#3fa860'); R(x, 8, 2, 3, 1, '#58c878'); R(x, 4, 6, 2, 2, '#ffffff'); }), discIcon = col => icon(x => { disc(x, 7, 7, 6, '#e8ecf4'); disc(x, 7, 7, 4, col); disc(x, 7, 7, 1, '#ffffff'); R(x, 3, 3, 2, 1, '#ffffff'); });
  const reviveIcon = icon(x => { [2, 4, 6, 8, 10, 12, 12, 10, 8, 6, 4, 2].forEach((w, j) => R(x, 7 - w / 2, 1 + j, w, 1, j < 5 ? '#ffe98a' : '#f8c838')); R(x, 5, 4, 2, 2, '#ffffff'); });
  // les objets du jeu 3D, aux mêmes prix : soins, Rappel, Baies, toutes les Balls, et les CT
  const ITEM = { potion: { n: 'Potion', heal: 20, price: 150, d: 'Rend 20 PV à un Pokémon.', ic: potIcon('#b070e8') }, superpotion: { n: 'Super Potion', heal: 60, price: 350, d: 'Rend 60 PV à un Pokémon.', ic: potIcon('#f0a038') },
    hyperpotion: { n: 'Hyper Potion', heal: 120, price: 600, d: 'Rend 120 PV à un Pokémon.', ic: potIcon('#f06088') }, potionmax: { n: 'Potion Max', heal: 9999, price: 1250, d: 'Rend tous ses PV à un Pokémon.', ic: potIcon('#58c8f0') },
    rappel: { n: 'Rappel', g: 'un ', revive: 1, price: 750, d: 'Ranime un Pokémon K.O. avec la moitié de ses PV.', ic: reviveIcon },
    oran: { n: 'Baie Oran', heal: 10, price: 30, d: 'Une baie bleue : rend 10 PV.', ic: berryIcon('#4a7fd8') }, sitrus: { n: 'Baie Sitrus', heal: 30, price: 80, d: 'Une baie rare : rend 30 PV.', ic: berryIcon('#f8d038') },
    framby: { n: 'Baie Framby', bait: 1.5, price: 40, d: 'À lancer à un Pokémon sauvage : il se laisse attraper plus facilement.', ic: berryIcon('#f06088') } };
  /* les bonbons : pas en vente, seulement cachés à quelques endroits (HID dans jeu.js) ou laissés par un Pokémon géant */
  const candyIcon = (a, b) => icon(x => { R(x, 0, 4, 3, 6, b); R(x, 11, 4, 3, 6, b); R(x, 1, 5, 1, 4, '#ffffff'); R(x, 12, 5, 1, 4, '#ffffff'); disc(x, 7, 7, 4, a); R(x, 5, 4, 2, 2, '#ffffff'); R(x, 8, 8, 2, 2, b); });
  ITEM.superbonbon = { n: 'Super Bonbon', candy: 'lv', price: 0, d: 'Un bonbon très rare : le Pokémon gagne un niveau.', ic: candyIcon('#4a9bed', '#e8483c') };
  ITEM.bonbon_l = { n: 'Bonbon Exp. L', candy: 3000, price: 0, d: "Donne 3000 points d'Exp. à un Pokémon.", ic: candyIcon('#b070e8', '#6a3ab8') };
  ITEM.bonbon_xl = { n: 'Bonbon Exp. XL', candy: 10000, price: 0, d: "Le plus rare : donne 10000 points d'Exp. à un Pokémon.", ic: candyIcon('#f8c838', '#c07010') };
  const owned = dex => team.some(m => m.dex === dex) || pc.some(m => m.dex === dex);
  const BALLS = [['pokeball', 'Poké Ball', '#e8483c', 200, 1, 'La Ball classique.'], ['superball', 'Super Ball', '#4a7fd8', 600, 1.5, 'Plus efficace (x1,5).'], ['hyperball', 'Hyper Ball', '#f8c838', 1200, 2, 'Très efficace (x2).'], ['honorball', 'Honor Ball', '#bfe6ff', 300, 1, 'Élégante, efficacité normale.'],
    ['filetball', 'Filet Ball', '#2fd0d0', 1000, f => f.types.includes('Eau') || f.types.includes('Insecte') ? 3 : 1, 'Pokémon Eau ou Insecte : x3.'], ['scubaball', 'Scuba Ball', '#3cb4ff', 1000, f => f.types.includes('Eau') ? 3.5 : 1, 'Pokémon Eau : x3,5.'],
    ['rapideball', 'Rapide Ball', '#ffd23f', 1000, (f, t) => t === 1 ? 5 : 1, 'Au tout premier tour : x5.'], ['chronoball', 'Chrono Ball', '#e8443a', 1000, (f, t) => Math.min(4, 1 + 0.5 * (t - 1)), 'Plus forte à chaque tour.'],
    ['niveauball', 'Niveau Ball', '#f2c230', 1000, f => f.lv < 20 ? 4 : f.lv < 30 ? 2 : 1, 'Pokémon de bas niveau : x4.'], ['safariball', 'Safari Ball', '#7cbf4a', 1000, 1.2, 'Pour les jardins (x1,2).'], ['soinball', 'Soin Ball', '#c9a6ff', 800, 1.2, 'Douce et apaisante (x1,2).'],
    ['luxeball', 'Luxe Ball', '#ffc93c', 1500, 1.2, 'Luxueuse (x1,2).'], ['bisball', 'Bis Ball', '#e0443a', 1500, f => owned(f.dex) ? 3.5 : 1, 'Espèce déjà capturée : x3,5.'], ['loveball', 'Love Ball', '#ff8fc8', 1500, f => f.types.includes('Fée') ? 3 : 1, 'Pokémon Fée : x3.'],
    ['memoireball', 'Mémoire Ball', '#ff5a4a', 2000, 1.5, 'Pour les grands moments.'], ['ultraball', 'Ultra Ball', '#57d0ff', 5000, f => f.rate <= 3 ? 5 : 0.3, 'Légendaires : x5. Faible sinon.'], ['masterball', 'Master Ball', '#a35cff', 50000, 999, 'Capture à coup sûr !']];
  for (const [id, n, col, price, ball, d] of BALLS) ITEM[id] = { n, ball, price, d, ic: ballIcon(col) };
  const TMS = ['Éboulement', 'Piétisol', 'Séisme', 'Onde de Choc', 'Tonnerre', 'Lance-Flammes', 'Surf', 'Laser Glace', 'Giga-Sangsue', 'Aéropique', "Lame d'Air", 'Psyko', "Ball'Ombre", 'Feinte', 'Bourdon', 'Bomb-Beurk', 'Draco-Griffe', "Aile d'Acier", 'Plaquage', 'Éclat Magique', 'Aurasphère', 'Close Combat',
    'Façade', 'Triplattaque', 'Mégaphone', 'Ultralaser', 'Giga Impact', 'Nitrocharge', 'Crocs Feu', 'Poing Feu', 'Déflagration', 'Surchauffe', 'Saumure', 'Aqua-Brèche', 'Hydrocanon', 'Balle Graine', 'Éco-Sphère', 'Lance-Soleil', 'Change Éclair', 'Poing Éclair', 'Éclair Fou', 'Fatal-Foudre', 'Avalanche', 'Crocs Givre', 'Poing Glace', 'Blizzard', 'Balayette', 'Casse-Brique', 'Vampi-Poing', 'Dynamo-Poing', 'Choc Venin', 'Détritus', 'Poison Croix', 'Tunnel', 'Telluriforce', 'Acrobatie', 'Vol', 'Vent Violent', 'Choc Psy', "Psykoud'Boul", 'Demi-Tour', 'Plaie Croix', 'Vampirisme', 'Tomberoche', 'Rayon Gemme', 'Lame de Roc', 'Châtiment', 'Draco-Queue', 'Draco-Choc', 'Colère', 'Sabotage', 'Tricherie', 'Tête de Fer', 'Pouvoir Lunaire', 'Danse Lames', 'Gonflette', 'Plénitude', 'Danse Draco', 'Machination', 'Hâte', 'Mur de Fer', 'Toxik', 'Cage Éclair', 'Feu Follet', 'Repos', 'Danse Pluie', 'Zénith', 'Tempête de Sable', 'Chute de Neige', 'Cascade', 'Griffe Ombre', 'Vibrobscur', 'Mâchouille', 'Luminocanon', 'Câlinerie', 'Direct Toxik'], TM_RARE = ['Close Combat'];   // Close Combat : jamais en vente, c'est le cadeau de Kinku
  for (const n of TMS) { const m = MOVES[n]; ITEM['ct:' + n] = { n: 'CT ' + n, tm: n, price: !m[2] ? 2500 : m[2] <= 60 ? 1500 : m[2] <= 75 ? 2000 : m[2] <= 80 ? 2500 : m[2] <= 90 ? 3500 : m[2] <= 110 ? 5000 : 7500, d: m[0] + (m[2] ? ' - puissance ' + m[2] + '.' : ' - effet.'), ic: discIcon(TC[m[0]]) }; }
  const hIcon = (k, col) => icon(x => { const W_ = '#ffffff';
    if (k === 'apple') { disc(x, 7, 8, 5, '#e8483c'); disc(x, 12, 8, 2, '#fbe8c0'); R(x, 6, 1, 2, 3, '#7a5236'); R(x, 8, 2, 3, 1, '#58c878'); R(x, 4, 6, 2, 2, '#ff9a90'); }
    else if (k === 'orb') { disc(x, 7, 7, 6, col); x.globalAlpha = 0.4; disc(x, 6, 6, 3, W_); x.globalAlpha = 1; R(x, 4, 4, 2, 2, W_); }
    else if (k === 'band') { R(x, 1, 5, 10, 4, col); x.globalAlpha = 0.5; R(x, 1, 5, 10, 1, W_); x.globalAlpha = 1; R(x, 10, 4, 3, 6, col); R(x, 11, 10, 2, 3, col); R(x, 9, 10, 1, 2, col); }
    else if (k === 'glasses') { disc(x, 4, 7, 3, '#27254a'); disc(x, 4, 7, 2, col); disc(x, 10, 7, 3, '#27254a'); disc(x, 10, 7, 2, col); R(x, 6, 6, 2, 1, '#27254a'); P(x, 3, 6, W_); P(x, 9, 6, W_); }
    else if (k === 'scarf') { R(x, 1, 3, 12, 4, col); R(x, 8, 7, 4, 6, col); R(x, 1, 3, 12, 1, W_); R(x, 9, 11, 1, 2, W_); }
    else if (k === 'belt') { R(x, 0, 5, 14, 4, col); R(x, 5, 3, 5, 8, '#f8d038'); R(x, 6, 5, 3, 4, col); }
    else if (k === 'vest') { R(x, 2, 2, 10, 11, col); R(x, 0, 3, 2, 5, col); R(x, 12, 3, 2, 5, col); R(x, 5, 2, 4, 3, '#27254a'); R(x, 6, 5, 2, 7, '#f8d038'); }
    else if (k === 'helmet') { for (let j = 0; j <= 5; j++) { const w = Math.round(Math.sqrt(36 - j * j)); R(x, 7 - w, 10 - j, w * 2 + 1, 1, j > 3 ? '#c8ccdc' : '#9aa0b8'); } R(x, 0, 10, 14, 2, '#6c728a'); for (const p of [3, 7, 11]) R(x, p, p === 7 ? 1 : 3, 1, 3, '#6c728a'); }
    else if (k === 'herb') { ell(x, 4, 7, 2, 4, col); ell(x, 10, 7, 2, 4, col); ell(x, 7, 5, 2, 4, col); R(x, 7, 9, 1, 5, '#3fa860'); }
    else if (k === 'bell') { ell(x, 7, 6, 5, 5, '#f8d038'); R(x, 2, 7, 11, 4, '#f8d038'); R(x, 1, 10, 13, 2, '#d8a820'); R(x, 6, 12, 2, 2, '#a87818'); R(x, 4, 4, 2, 2, W_); }
    else if (k === 'egg') { ell(x, 7, 8, 5, 6, '#fff6e0'); R(x, 4, 6, 2, 2, '#e8483c'); R(x, 9, 9, 2, 2, '#e8483c'); R(x, 6, 11, 2, 1, '#e8483c'); R(x, 5, 3, 2, 1, W_); }
    else { for (let j = 0; j < 7; j++) { const w = j < 4 ? j : 6 - j; R(x, 7 - w * 2, 1 + j * 2, w * 4 + 1, 2, col); } R(x, 6, 3, 2, 2, W_); } });   // sinon : un cristal à la couleur du type
  const HELD = [['restes', 'Restes', 4000, 'Rend 1/16 de ses PV à chaque fin de tour.', 'apple'], ['orbe_vie', 'Orbe Vie', 4000, 'Attaques x1,3, mais chaque coup lui coûte 1/10 de ses PV.', 'orb', '#e8483c'],
    ['bandeau_choix', 'Bandeau Choix', 4000, 'Attaques physiques x1,5, mais bloqué sur la première attaque choisie.', 'band', '#e8483c'], ['lunettes_choix', 'Lunettes Choix', 4000, 'Attaques spéciales x1,5, mais bloqué sur la première attaque choisie.', 'glasses', '#4a7fd8'],
    ['mouchoir_choix', 'Mouchoir Choix', 4000, 'Vitesse x1,5, mais bloqué sur la première attaque choisie.', 'scarf', '#58c690'], ['ceinture_force', 'Ceinture Force', 2500, 'Avec tous ses PV, survit à un coup fatal avec 1 PV (une fois).', 'belt', '#f0a038'],
    ['veste_combat', 'Veste de Combat', 3500, "Défense Spé. x1,5, mais pas d'attaques de statut.", 'vest', '#4a7fd8'], ['casque_brut', 'Casque Brut', 3000, 'Qui le frappe au corps à corps perd 1/6 de ses PV.', 'helmet'],
    ['herbe_blanche', 'Herbe Blanche', 1500, 'Annule une baisse de statistique (une fois).', 'herb', '#f6f6ff'], ['grelot_coque', 'Grelot Coque', 2500, "Rend 1/8 des dégâts qu'il inflige.", 'bell'],
    ['ceinture_pro', 'Ceinture Pro', 3000, 'Attaques super efficaces +20%.', 'belt', '#3a3a5c'], ['bandeau_muscle', 'Bandeau Muscle', 1500, 'Attaques physiques +10%.', 'band', '#f0a038'], ['lunettes_sages', 'Lunettes Sages', 1500, 'Attaques spéciales +10%.', 'glasses', '#3a3a5c'],
    ['lentilscope', 'Lentilscope', 2000, 'Coups critiques deux fois plus fréquents.', 'glasses', '#f8d038'], ['oeuf_chance', 'Oeuf Chance', 3000, "Points d'Exp. gagnés x1,5.", 'egg']];
  for (const [id, n, price, d, k, col] of HELD) ITEM[id] = { n, price, d: 'À tenir. ' + d, hd: d, hold: true, ic: hIcon(k, col) };
  for (const [t, n] of [['Feu', 'Charbon'], ['Eau', 'Eau Mystique'], ['Plante', 'Graine Miracle'], ['Électrik', 'Aimant'], ['Glace', 'Glace Éternelle'], ['Combat', 'Ceinture Noire'], ['Poison', 'Pic Venin'], ['Sol', 'Sable Doux'], ['Vol', 'Bec Pointu'], ['Psy', 'Cuillère Tordue'], ['Insecte', 'Poudre Argentée'], ['Roche', 'Pierre Dure'], ['Spectre', 'Rune Sort'], ['Dragon', 'Croc Dragon'], ['Ténèbres', 'Lunettes Noires'], ['Acier', 'Peau Métal'], ['Normal', 'Mouchoir Soie'], ['Fée', 'Plume Enchantée']])
    ITEM['boost:' + t] = { n, price: 1000, d: 'À tenir. Attaques ' + t + ' +20%.', hd: 'Ses attaques ' + t + ' font +20%.', hold: true, ic: hIcon('gem', TC[t]) };
  Object.assign(ITEM, { total_soin: { n: 'Total Soin', g: 'un ', cure: 1, price: 300, d: 'Soigne tous les problèmes de statut (et la confusion en combat).', ic: potIcon('#f8d038') }, guerison: { n: 'Guérison', cure: 1, heal: 9999, price: 1500, d: 'Rend tous ses PV et soigne tous ses problèmes de statut.', ic: potIcon('#3fbf6a') },
    prine: { n: 'Baie Prine', price: 200, hold: true, d: 'À tenir. Soigne un problème de statut ou la confusion, une fois.', hd: 'Elle le soigne d\'un problème de statut ou de la confusion, une fois.', ic: berryIcon('#f0a038') } });
  // --- objets ajoutés le 2026-12-12 : boissons, baies, élixirs et boosts de combat ---
  Object.assign(ITEM, { eau_fraiche: { n: 'Eau Fraîche', g: "de l'", heal: 30, price: 120, d: 'Rend 30 PV à un Pokémon.', ic: potIcon('#8fdcff') }, soda_cool: { n: 'Soda Cool', g: 'un ', heal: 50, price: 250, d: 'Rend 50 PV à un Pokémon. Ça pique le nez.', ic: potIcon('#e8483c') }, limonade: { n: 'Limonade', heal: 70, price: 380, d: 'Rend 70 PV à un Pokémon.', ic: potIcon('#f8e060') }, lait_meumeu: { n: 'Lait Meumeu', g: 'un ', heal: 100, price: 500, d: 'Rend 100 PV à un Pokémon.', ic: potIcon('#ffffff') },
    rappel_max: { n: 'Rappel Max', g: 'un ', revive: 2, price: 3000, d: 'Ranime un Pokémon K.O. avec tous ses PV.', ic: icon(x => { x.drawImage(reviveIcon, 0, 0); R(x, 6, 5, 2, 5, '#e8483c'); R(x, 4, 7, 6, 1, '#e8483c'); }) },
    elixir: { n: 'Élixir', g: 'un ', pp: 10, price: 800, d: 'Rend 10 PP à chaque attaque.', ic: potIcon('#4a9bed') }, elixir_max: { n: 'Max Élixir', g: 'un ', pp: 99, price: 2000, d: 'Rend tous les PP de toutes les attaques.', ic: potIcon('#2c4a9a') }, framby_or: { n: 'Baie Framby Or', bait: 2.5, price: 400, d: 'À lancer : il se laisse attraper BEAUCOUP plus facilement.', ic: berryIcon('#ffc93c') } });
  for (const [id, n, st, t, col] of [['ceriz', 'Ceriz', 'PAR', 'de la paralysie', '#e8483c'], ['maron', 'Maron', 'SLP', 'du sommeil', '#5aa0e8'], ['pecha', 'Pêcha', 'PSN', 'du poison', '#ff9cc4'], ['fraive', 'Fraive', 'BRN', "d'une brûlure", '#6fd0f0'], ['willia', 'Willia', 'GEL', 'du gel', '#f0d060']]) ITEM[id] = { n: 'Baie ' + n, cure: st, fix: st, price: 60, hold: true, d: 'Soigne ' + t + '.', hd: 'Elle le soigne ' + t + ', une fois.', ic: berryIcon(col) };
  ITEM.kika = { n: 'Baie Kika', fix: 'CNF', price: 60, hold: true, d: 'À tenir. Soigne la confusion, une fois.', hd: 'Elle le soigne de la confusion, une fois.', ic: berryIcon('#58c690') };
  for (const [id, n, st, t, col] of [['lichii', 'Lichii', 'atk', 'son Attaque', '#f05a8a'], ['lingan', 'Lingan', 'def', 'sa Défense', '#d8a060'], ['pitaye', 'Pitaye', 'spa', 'son Att. Spé', '#b070e8'], ['abriko', 'Abriko', 'spd', 'sa Déf. Spé', '#f0a038'], ['sailak', 'Sailak', 'spe', 'sa Vitesse', '#7cd0c0']]) ITEM[id] = { n: 'Baie ' + n, pinch: st, price: 600, hold: true, d: 'À tenir. Au quart de ses PV, monte ' + t + '.', hd: 'Au quart de ses PV, il la mange : ' + t + ' monte.', ic: berryIcon(col) };
  for (const [t, n] of [['Feu', 'Chocco'], ['Eau', 'Pocpoc'], ['Électrik', 'Parma'], ['Plante', 'Ratam'], ['Glace', 'Nanone'], ['Combat', 'Pomroz'], ['Poison', 'Kébia'], ['Sol', 'Jouca'], ['Vol', 'Cobaba'], ['Psy', 'Yapap'], ['Insecte', 'Panga'], ['Roche', 'Charti'], ['Spectre', 'Sédra'], ['Dragon', 'Fraigo'], ['Ténèbres', 'Lampou'], ['Acier', 'Babiri'], ['Fée', 'Selro']]) ITEM['res:' + t] = { n: 'Baie ' + n, res: t, price: 500, hold: true, d: 'À tenir. Divise par 2 un coup ' + t + ' super efficace.', hd: 'Divise par 2 un coup ' + t + ' super efficace, une fois.', ic: berryIcon(TC[t]) };
  for (const [id, n, st] of [['x_atk', 'Attaque +', 'atk'], ['x_def', 'Défense +', 'def'], ['x_spa', 'Att. Spé +', 'spa'], ['x_spd', 'Déf. Spé +', 'spd'], ['x_spe', 'Vitesse +', 'spe']]) ITEM[id] = { n, g: "l'objet ", x: st, price: 500, d: 'En combat : ' + n.slice(0, -2) + ' monte beaucoup, jusqu\'à la fin.', ic: hIcon('vest', { atk: '#e8483c', def: '#4a7fd8', spa: '#b070e8', spd: '#f0a038', spe: '#58c690' }[st]) };
  Object.assign(ITEM.oran, { hold: true, hd: 'À la moitié de ses PV, il la mange et récupère 10 PV.' }); Object.assign(ITEM.sitrus, { hold: true, hd: 'À la moitié de ses PV, il la mange et récupère 1/4 de ses PV.' });
  const HELD_IDS = HELD.map(h => h[0]).concat(Object.keys(ITEM).filter(k => k.startsWith('boost:')));
  const megaIcon = icon(x => { disc(x, 7, 7, 6, '#f6faff'); atop(x, () => { R(x, 0, 0, 5, 14, '#ff6a8a'); R(x, 5, 0, 4, 14, '#5ac8ff'); R(x, 9, 0, 5, 14, '#ffd84a'); R(x, 6, 2, 2, 10, '#ffffff'); R(x, 3, 3, 2, 2, '#ffffff'); }); });
  for (const d in MEGA) { const of = MEGA_OF[MEGA[d].d || d] || (DEX[d] ? DEX[d][0] : '?'); ITEM['mega:' + d] = { n: MEGA[d].gem, price: 0, d: 'À tenir. Méga-Gemme de ' + of + '.', hd: 'Avec elle, ' + of + ' peut méga-évoluer en ' + MEGA[d].n + ', une fois par combat.', hold: true, ic: megaIcon }; }
  ITEM.orbe_ether = { n: "Orbe d'Éther", price: 0, d: "Laissé par Méga-Latios. Il ouvre la route de l'Île des Foudres.", key: true, ic: hIcon('orb', '#7fdcff') };
  // le PC portable : la Boîte PC dans le sac, partout (sauf en combat)
  ITEM.pc_portable = { n: 'PC portable', price: 0, key: true, pc: true, d: 'Dépose et reprends tes Pokémon, partout.', ic: icon(x => { R(x, 2, 2, 10, 7, '#27254a'); R(x, 3, 3, 8, 5, '#4a9bed'); R(x, 3, 3, 8, 1, '#8dcdfb'); R(x, 4, 5, 3, 1, '#ffffff'); R(x, 1, 9, 12, 2, '#9aa4bc'); R(x, 1, 11, 12, 1, '#5a6480'); R(x, 6, 9, 2, 1, '#dcdcec'); }) };
  ITEM.larme_kyogre = { n: 'Larme de Kyogre', price: 0, d: 'Laissée par Primo-Kyogre. Elle a dissipé la brume de la Cascade des Nuages.', key: true, ic: hIcon('orb', '#4a94e8') };
  // les problèmes de statut, comme dans les jeux : ils restent après le combat, jusqu'au Centre Pokémon ou à un Total Soin
  const STA = { PAR: ['PAR', '#d8a818', ' est paralysé ! Il aura du mal à attaquer !'], BRN: ['BRU', '#e8603c', ' est brûlé !'], PSN: ['PSN', '#a050c8', ' est empoisonné !'], SLP: ['SOM', '#8a8aa8', " s'endort !"], GEL: ['GEL', '#4aa8e0', ' est gelé !'] };
  const STA_T = { BRN: ['Feu'], PAR: ['Électrik'], PSN: ['Poison', 'Acier'], GEL: ['Glace'] }, STA_AB = { BRN: ['water-veil', 'water-bubble'], PAR: ['limber'], PSN: ['immunity'], SLP: ['insomnia', 'vital-spirit', 'sweet-veil'], GEL: ['magma-armor'], CNF: ['own-tempo'] }, CONTACT_AB = { static: 'PAR', 'flame-body': 'BRN', 'poison-point': 'PSN' };
  const canSta = (S, k) => { const m = S.mon; return m.hp > 0 && !(STA_AB[k] || []).includes(m.ab) && (k === 'CNF' ? !(S.cnf > 0) : !m.status && !(STA_T[k] || []).some(t => m.types.includes(t))); };
  const SHOPS = { balls: BALLS.map(b => b[0]).concat('framby', 'framby_or'), soins: ['potion', 'superpotion', 'hyperpotion', 'potionmax', 'eau_fraiche', 'soda_cool', 'limonade', 'lait_meumeu', 'total_soin', 'guerison', 'rappel', 'rappel_max', 'elixir', 'elixir_max', 'x_atk', 'x_def', 'x_spa', 'x_spd', 'x_spe', 'oran', 'sitrus', 'prine', 'ceriz', 'maron', 'pecha', 'fraive', 'willia', 'kika', 'lichii', 'lingan', 'pitaye', 'abriko', 'sailak', 'framby', 'framby_or'].concat(Object.keys(ITEM).filter(k => k.startsWith('res:'))), ct: TMS.filter(n => !TM_RARE.includes(n)).map(n => 'ct:' + n).concat(HELD_IDS) };
  /* ---------- l'aventure des Îles Célestes : elle repart de zéro, avec UN Pokémon au niveau 10 et un petit sac ---------- */
  const SAVE = BR && BR.state && BR.state.team && BR.state.team.length ? BR.state : null, ST = BR && BR.start;
  const load = s => { const m = mkMon(s.dex, s.lv, s.shiny === 2 ? 2 : !!s.shiny, s.nick || null); m.exp = Math.max(m.exp, s.exp | 0); m.hp = clamp(s.hp | 0, 0, m.max); const seen = {}, mv = (s.moves || []).map(v => [String(v[0]).replace(/’/g, "'"), v[1]]).filter(v => MOVES[v[0]] && !seen[v[0]] && (seen[v[0]] = 1)).map(v => ({ n: v[0], pp: Math.min(v[1], MOVES[v[0]][4]) })); if (mv.length) m.moves = mv; if (s.ab) m.ab = s.ab; if (s.item && ITEM[s.item] && ITEM[s.item].hold) m.item = s.item; if (STA[s.st] && m.hp > 0) { m.status = s.st; m.tox = !!s.tox; m.sleep = s.zz | 0; } return m; };
  const DEMO = !BR && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);   // la maquette ouverte seule, sur l'ordinateur : pour essayer vite
  const team = C.team = SAVE ? SAVE.team.map(load) : DEMO ? [mkMon(150, 100), mkMon(25, 10)].concat(/[?&](k6|toji|flots)\b/.test(location.search) ? [Object.assign(mkMon(448, 36), { item: 'mega:448' })] : []) : [ST ? mkMon(ST.dex, 10, !!ST.shiny, ST.nick) : mkMon(25, 10)];   // en démo : un Mewtwo niveau 100 en tête d'équipe
  const pc = C.pc = SAVE && SAVE.box ? SAVE.box.map(load) : [];   // les Pokémon attrapés quand l'équipe est pleine
  const bag = C.bag = (SAVE && SAVE.bag || [['potion', 3], ['pokeball', 5]]).filter(e => ITEM[e[0]]).map(([id, q]) => ({ ...ITEM[id], id, q }));
  if (!bag.some(b => b.id === 'pc_portable')) bag.push({ ...ITEM.pc_portable, id: 'pc_portable', q: 1 });   // tout le monde l'a, même les anciennes parties
  C.follow = SAVE && SAVE.follow != null ? team[SAVE.follow] || null : team[0];   // le Pokémon sorti de sa Ball, qui suit le héros (aucun : null)
  C.snapshot = () => { const ser = m => ({ dex: m.dex, shiny: m.shiny, nick: m.nick, lv: m.lv, exp: m.exp, hp: m.hp, moves: m.moves.map(v => [v.n, v.pp]), ab: m.ab || null, item: m.item || null, st: m.status || null, tox: m.tox ? 1 : 0, zz: m.sleep | 0 }); return { v: 1, team: team.map(ser), box: pc.map(ser), bag: bag.filter(it => it.q > 0).map(it => [it.id, it.q]), follow: team.indexOf(C.follow), money: C.money, flags: C.flags }; };
  C.money = SAVE && SAVE.money != null ? SAVE.money | 0 : 3000; C.flags = Object.assign({ t: {} }, SAVE && SAVE.flags); if (!C.flags.cadeau4000) { C.flags.cadeau4000 = 1; C.money += 4000; }   // un cadeau de 4000 ₽, une seule fois par partie   // l'argent, et ce qui est déjà arrivé (histoire, dresseurs battus, badge)
  const give = (id, q = 1) => { const it = bag.find(b => b.id === id); if (it) it.q += q; else if (ITEM[id]) bag.push({ ...ITEM[id], id, q }); };
  const applyItem = (it, m) => { it.q--; if (it.pp) { for (const v of m.moves) v.pp = Math.min(MOVES[v.n][4], v.pp + it.pp); return m.name + ' retrouve des PP !'; } if (it.revive) { m.hp = it.revive === 2 ? m.max : Math.max(1, m.max >> 1); return m.name + ' est ranimé !'; } if (it.cure) { m.status = null; m.tox = false; m.sleep = 0; if (B && B.me && B.me.mon === m) B.me.cnf = 0; } if (!it.heal) return m.name + ' est guéri !'; const to = Math.min(m.max, m.hp + it.heal), gain = to - m.hp; m.hp = to; return gain ? m.name + ' récupère ' + gain + ' PV' + (it.cure ? ' et il est guéri !' : '.') : m.name + ' est guéri !'; };
  const heal = () => { for (const m of team) { m.hp = m.max; m.status = null; m.tox = false; m.sleep = 0; for (const v of m.moves) v.pp = MOVES[v.n][4]; } };
  for (const m of team) { sprite(m.dex, false, m.shiny); sprite(m.dex, true, m.shiny); }   // chargés d'avance ; ceux des sauvages le sont quand ils sortent des herbes
  // le héros vu de dos : quatre images tirées de son modèle 3D (repos, bras armé, bras levé, lancer), casquette noire et jaune
  const HERO_IM = img('dresseurs/heros-dos.png'); let heroFr = null;
  // le héros de dos : 4 images de 96×84 rendues depuis le modèle 3D du héros, tourné vers l'adversaire
  // (repos, bras armé, bras levé, bras tendu). La Ball tenue en main est dessinée ici, sur les images 1 et 2.
  const K = '#27254a', HAND = [null, [50, 29], [58, 19], null];
  const skinFrames = sk => HAND.map((h, i) => { const [c, x] = mk(96, 84); x.imageSmoothingEnabled = false; x.drawImage(sk.im, sk.x + 18, sk.y + 78, 18, 26, 21, 6, 54, 78);
    const b = [null, [74, 40], [70, 22], null][i]; if (b) { const [bx, by] = b; disc(x, bx, by, 3, K); R(x, bx - 2, by - 1, 5, 1, '#e8483c'); R(x, bx - 2, by, 5, 1, K); R(x, bx, by, 1, 1, '#ffffff'); R(x, bx - 2, by + 1, 5, 1, '#ffffff'); }
    return outline(c); });
  const heroFrames = () => { if (C.heroSkin) { if (!heroFr) heroFr = skinFrames(C.heroSkin); return heroFr; } if (!heroFr && ok(HERO_IM)) heroFr = HAND.map((h, i) => { const [c, x] = mk(96, 84); x.drawImage(HERO_IM, i * 96, 0, 96, 84, 0, 0, 96, 84);
    if (h) { const [bx, by] = h; disc(x, bx, by, 3, K); R(x, bx - 1, by - 2, 3, 1, '#e8483c'); R(x, bx - 2, by - 1, 5, 1, '#e8483c'); R(x, bx - 2, by, 5, 1, K); R(x, bx, by, 1, 1, '#ffffff'); R(x, bx - 2, by + 1, 5, 1, '#ffffff'); R(x, bx - 1, by + 2, 3, 1, '#dcdcec'); R(x, bx - 1, by - 2, 1, 1, '#ff9a8c'); }
    return outline(c); }); return heroFr; };
  C.heroFrames = heroFrames;
  // les Poké Balls du dresseur adverse : une par Pokémon, grise seulement une fois qu'il est tombé (pas avant que sa barre de PV soit vide)
  const partyBalls = (x, y, mons) => { g.globalAlpha = 0.55; rbox(x - 3, y - 2, mons.length * 9 + 4, 11, '#27254a'); g.globalAlpha = 1;
    mons.forEach((m, i) => { const cx = x + 3 + i * 9, cy = y + 3, on = m.hp > 0 || (B.foe.mon === m && B.foe.k > 0); disc(g, cx, cy, 3, K); R(g, cx - 1, cy - 2, 3, 1, on ? '#e8483c' : '#6c6c80'); R(g, cx - 2, cy - 1, 5, 1, on ? '#e8483c' : '#6c6c80'); R(g, cx - 2, cy, 5, 1, on ? K : '#4c4c5c'); R(g, cx - 2, cy + 1, 5, 1, on ? '#ffffff' : '#9a9aae'); R(g, cx - 1, cy + 2, 3, 1, on ? '#dcdcec' : '#8a8a9e'); if (on) R(g, cx, cy, 1, 1, '#ffffff'); }); };
  const [bgC, bg] = mk(W, 136);
  { const cols = ['#9fd2fb', '#aedafc', '#bde2fd', '#cdeafd', '#dcf1fe', '#eaf7ff', '#f6fbff']; cols.forEach((c, i) => { const y = Math.round(i * 136 / cols.length); R(bg, 0, y, W, Math.ceil(136 / cols.length), c); }); for (let y = 0; y < 136; y += 3) { bg.globalAlpha = 0.16; R(bg, 0, y, W, 1, '#ffffff'); } bg.globalAlpha = 0.75;
    bg.drawImage(C.cloudImgs[1], 14, 18); bg.drawImage(C.cloudImgs[0], 130, 6); bg.drawImage(C.cloudImgs[5], 250, 30); bg.drawImage(C.cloudImgs[4], 96, 50); bg.globalAlpha = 1; }
  // dans l'Antre de Cristal : un fond de grotte, des pointes de quartz, des socles de pierre
  const [bgV, bv] = mk(W, 136), hsh = C.hash, CAVE = () => !!(C.inCave && C.inCave());
  { ['#141033', '#1a1540', '#211b4e', '#28215c', '#30286a', '#382f76', '#403682'].forEach((c, i) => R(bv, 0, Math.round(i * 136 / 7), W, 20, c));
    for (let i = 0; i < 44; i++) P(bv, (hsh(i, 7, 405) * W) | 0, (hsh(i, 8, 406) * 110) | 0, i % 3 ? '#6f8fe0' : '#ffffff');
    for (let i = 0; i < 30; i++) { const far = i < 16, x = (hsh(i, 1, 401) * W) | 0, h = (far ? 12 : 22) + ((hsh(i, 2, 402) * (far ? 26 : 44)) | 0), w = (far ? 5 : 9) + ((hsh(i, 3, 403) * 6) | 0), y0 = far ? 84 + ((hsh(i, 4, 404) * 14) | 0) : 112 + ((hsh(i, 4, 404) * 30) | 0);
      for (let j = 0; j < h; j++) { const k = Math.min(w, 1 + j), x0 = x - (k >> 1); R(bv, x0, y0 - h + j, k, 1, far ? '#34428c' : '#4f7fd0'); R(bv, x0, y0 - h + j, Math.max(1, k >> 2), 1, far ? '#4a5eb0' : '#9fe0ff'); if (k > 3) R(bv, x0 + k - 1, y0 - h + j, 1, 1, far ? '#28326e' : '#2f58a8'); } }
    R(bv, 0, 96, W, 40, '#2c2560'); R(bv, 0, 96, W, 1, '#4a4290'); for (let i = 0; i < 60; i++) R(bv, (hsh(i, 5, 407) * W) | 0, 98 + ((hsh(i, 6, 408) * 36) | 0), 3 + (i & 3), 1, i % 4 ? '#352d70' : '#4a4290'); }
  const [bgK, bk] = mk(W, 136), VOLT = () => !!(C.inArena2 && C.inArena2());
  { ['#1a1c30', '#202338', '#272a42', '#2e324c', '#363a56'].forEach((c, i) => R(bk, 0, i * 20, W, 20, c));
    for (let x = 0; x < W; x += 32) { R(bk, x, 0, 1, 96, '#14162a'); R(bk, x + 1, 0, 1, 96, '#3c4260'); for (const y of [10, 50, 86]) { P(bk, x + 5, y, '#565e7c'); P(bk, x + 27, y, '#565e7c'); } }
    R(bk, 0, 30, W, 3, '#14162a'); R(bk, 0, 31, W, 1, '#ffd84a'); for (let x = 2; x < W; x += 8) R(bk, x, 31, 4, 1, '#27254a');
    for (const [x, h] of [[26, 44], [70, 34], [250, 34], [296, 46]]) { R(bk, x - 2, 96 - h, 5, h, '#14162a'); R(bk, x - 1, 96 - h, 3, h, '#8a92b0'); R(bk, x - 1, 96 - h, 1, h, '#c9cee0'); for (let k = 0; k * 7 + 8 < h; k++) { R(bk, x - 4, 96 - h + 6 + k * 7, 9, 3, '#14162a'); R(bk, x - 3, 96 - h + 7 + k * 7, 7, 1, '#f0b060'); } R(bk, x - 4, 96 - h - 7, 9, 9, '#14162a'); R(bk, x - 3, 96 - h - 6, 7, 7, '#ffd84a'); R(bk, x - 2, 96 - h - 5, 3, 3, '#fff6b0'); }
    for (const x of [150, 170]) { R(bk, x - 1, 40, 3, 56, '#14162a'); R(bk, x, 40, 1, 56, '#565e7c'); } R(bk, 140, 44, 41, 22, '#14162a'); R(bk, 141, 45, 39, 20, '#3c4260'); for (let p = 0; p < 9; p++) R(bk, 144 + p * 4, 48, 2, 14, '#202338');
    R(bk, 0, 96, W, 40, '#454c68'); R(bk, 0, 96, W, 1, '#7a84a4'); R(bk, 0, 97, W, 2, '#ffd84a'); for (let x = 0; x < W; x += 12) R(bk, x, 97, 6, 2, '#27254a'); for (let y = 108; y < 136; y += 12) R(bk, 0, y, W, 1, '#383e58'); for (let i = 0; i < 14; i++) R(bk, (hsh(i, 5, 417) * W) | 0, 100, 1, 36, '#383e58'); }
  const [bgB, bb] = mk(W, 136), BRUME = () => !!(C.inCave2 && C.inCave2());
  { ['#0e1c2c', '#12263a', '#163048', '#1a3a56', '#1e4464', '#224e72', '#265880'].forEach((c, i) => R(bb, 0, Math.round(i * 136 / 7), W, 20, c));
    for (let i = 0; i < 26; i++) { const x = (hsh(i, 1, 443) * W) | 0, h = 8 + ((hsh(i, 2, 444) * 24) | 0), w = 5 + ((hsh(i, 3, 445) * 7) | 0); for (let j = 0; j < h; j++) { const k = Math.max(1, Math.round(w * (1 - j / h))); R(bb, x - (k >> 1), j, k, 1, '#2a4a66'); P(bb, x - (k >> 1), j, '#44709a'); } }
    for (const [x, w] of [[36, 14], [116, 8], [202, 18], [280, 10]]) { R(bb, x - 1, 0, w + 2, 96, '#1c3c70'); R(bb, x, 0, w, 96, '#4a94e8'); R(bb, x + 1, 0, 2, 96, '#8cc8ff'); R(bb, x + w - 3, 0, 1, 96, '#2c64b8'); for (let i = 0; i < 16; i++) R(bb, x + 1 + ((hsh(i, x, 441) * (w - 2)) | 0), (hsh(i, x, 442) * 88) | 0, 1, 6, '#e6f6ff'); ell(bb, x + (w >> 1), 95, w, 3, '#e6f6ff'); ell(bb, x + (w >> 1), 94, w - 3, 2, '#ffffff'); }
    R(bb, 0, 96, W, 40, '#2e5068'); R(bb, 0, 96, W, 1, '#5a8aa4'); for (let i = 0; i < 60; i++) R(bb, (hsh(i, 5, 447) * W) | 0, 99 + ((hsh(i, 6, 448) * 35) | 0), 3 + (i & 3), 1, i % 4 ? '#3a6480' : '#7fb8f0');
    bb.globalAlpha = 0.16; for (const [y, h] of [[70, 6], [80, 5], [88, 6]]) for (let x = -20; x < W; x += 46) ell(bb, x + ((y * 7) % 40), y, 30, h, '#d8f0fa'); bb.globalAlpha = 1; }
  const [bgT, bt] = mk(W, 136), FLOT = () => !!(C.inArena3 && C.inArena3());
  { R(bt, 0, 0, W, 96, '#e6eef8'); for (let x = 15; x < W; x += 16) R(bt, x, 0, 1, 96, '#c4d2e4'); for (let y = 15; y < 96; y += 16) R(bt, 0, y, W, 1, '#c4d2e4');
    for (const x of [22, 124, 226]) { R(bt, x - 2, 8, 76, 48, '#27254a'); R(bt, x, 10, 72, 44, '#6a86ac'); R(bt, x, 10, 72, 14, '#4a648c'); R(bt, x, 24, 72, 10, '#587498'); ell(bt, x + 20, 46, 18, 5, '#9fb4d0'); ell(bt, x + 54, 40, 15, 4, '#8aa2c4'); ell(bt, x + 40, 50, 26, 4, '#b4c6dc'); R(bt, x + 35, 10, 2, 44, '#27254a'); R(bt, x, 31, 72, 1, '#27254a'); R(bt, x - 3, 56, 78, 2, '#8a9ab0');
      for (let i = 0; i < 12; i++) { const px = x + 2 + ((hsh(i, x, 451) * 68) | 0), py = 12 + ((hsh(i, x, 452) * 36) | 0); R(bt, px, py, 1, 3, '#cfe0f4'); } }
    R(bt, 0, 62, W, 6, '#3f86d8'); R(bt, 0, 62, W, 1, '#a8dcff'); R(bt, 0, 67, W, 1, '#1f4a8c'); for (let x = 3; x < W; x += 8) { R(bt, x, 65, 2, 1, '#ffffff'); R(bt, x + 2, 64, 2, 1, '#ffffff'); }
    R(bt, 0, 74, W, 3, '#dfe8f2'); R(bt, 0, 74, W, 1, '#ffffff'); R(bt, 0, 77, W, 19, '#3f9cf0'); R(bt, 0, 77, W, 2, '#1f5aa8'); for (let i = 0; i < 40; i++) { const px = (hsh(i, 5, 453) * W) | 0, py = 81 + ((hsh(i, 6, 454) * 13) | 0); R(bt, px, py, 5, 1, '#9fd8ff'); R(bt, px + 5, py + 1, 2, 1, '#9fd8ff'); }
    for (let x = 30; x < W; x += 86) { R(bt, x, 77, 3, 19, '#ffffff'); for (let y = 79; y < 96; y += 6) R(bt, x, y, 3, 3, '#e8483c'); }
    R(bt, 0, 96, W, 40, '#a4dcf6'); R(bt, 0, 96, W, 2, '#ffffff'); for (let x = 12; x < W; x += 24) R(bt, x, 98, 1, 38, '#7cc0e8'); for (const y of [109, 122]) R(bt, 0, y, W, 1, '#7cc0e8'); for (let i = 0; i < 18; i++) { const px = (hsh(i, 5, 455) * W) | 0, py = 100 + ((hsh(i, 6, 456) * 32) | 0); for (let p = 0; p < 4; p++) P(bt, px + p, py - p, '#ffffff'); } }
  const [bgD, bd] = mk(W, 136), DOJO = () => !!(C.inArena4 && C.inArena4()), MONT = () => (C.montZone && C.montZone()) | 0;
  { R(bd, 0, 0, W, 96, '#e8d8b4'); R(bd, 0, 0, W, 10, '#4a2418'); R(bd, 0, 10, W, 2, '#8a4a2c'); R(bd, 0, 84, W, 12, '#6a3520'); R(bd, 0, 84, W, 1, '#a8643c');
    for (let x = 0; x < W; x += 80) { R(bd, x, 10, 7, 86, '#4a2418'); R(bd, x + 1, 10, 2, 86, '#8a4a2c'); for (let px = x + 12; px < x + 76; px += 16) for (let y = 18; y < 80; y += 16) { R(bd, px, y, 14, 14, '#fffaf0'); R(bd, px, y + 12, 14, 2, '#f0e4cc'); } }   // les panneaux de papier
    for (const [x, w] of [[36, 22], [262, 22]]) { R(bd, x - 1, 12, w + 2, 66, '#27254a'); R(bd, x, 13, w, 64, '#c8283c'); R(bd, x, 13, 2, 64, '#f06a5a'); R(bd, x, 13, w, 4, '#ffd84a'); R(bd, x, 73, w, 4, '#ffd84a'); disc(bd, x + 11, 36, 7, '#fff6e0'); [[3, 3], [2, 3], [1, 3], [0, 6], [3, 3], [2, 3], [1, 2], [0, 1]].forEach(([a, k], j) => R(bd, x + 8 + a, 32 + j, k, 1, '#c8283c')); for (let y = 50; y < 68; y += 6) { R(bd, x + 6, y, 10, 2, '#fff6e0'); R(bd, x + 10, y - 2, 2, 5, '#fff6e0'); } }
    disc(bd, 160, 46, 27, '#27254a'); disc(bd, 160, 46, 26, '#b8801c'); disc(bd, 160, 45, 24, '#f2b838'); disc(bd, 160, 45, 17, '#d89a24'); disc(bd, 160, 45, 15, '#ffd860'); disc(bd, 160, 45, 6, '#fff0a8'); disc(bd, 160, 45, 4, '#e8a828'); R(bd, 130, 12, 2, 18, '#c8283c'); R(bd, 188, 12, 2, 18, '#c8283c'); R(bd, 126, 10, 68, 5, '#c8283c'); R(bd, 126, 10, 68, 1, '#f06a5a');   // le grand gong
    R(bd, 0, 96, W, 40, '#c8b464'); R(bd, 0, 96, W, 2, '#e8d890'); for (let x = -20; x < W; x += 68) { R(bd, x, 98, 3, 38, '#2c4a3a'); } for (const y of [111]) R(bd, 0, y, W, 3, '#2c4a3a'); for (let i = 0; i < 150; i++) R(bd, (hsh(i, 5, 701) * W) | 0, 99 + ((hsh(i, 6, 702) * 36) | 0), 4, 1, i & 1 ? '#b8a250' : '#d8c67c'); }
  const bgOut = [1, 2, 3].map(z => { const [c, x] = mk(W, 136), SKY = z === 3 ? ['#5f9ae0', '#7cb2ec', '#9cc8f4', '#bedcf9', '#dceefc'] : ['#f0a868', '#f4bc7c', '#f8d098', '#fce2b8', '#fff0d4']; SKY.forEach((q, i) => R(x, 0, i * 20, W, 21, q));
    const pk = (cx, top, h, k, col, dk, snow) => { for (let j = 0; j < h; j++) { const w = Math.round(j * k + 4 * Math.abs(Math.sin(j * 0.31 + cx))); R(x, cx - w, top + j, w, 1, col); R(x, cx, top + j, w, 1, dk); if (j < snow + 5 * Math.sin(j)) { R(x, cx - w, top + j, w, 1, '#ffffff'); R(x, cx, top + j, w, 1, '#cfdff2'); } } };
    pk(60, 24, 72, 1.1, z === 3 ? '#8aa4cc' : '#c88a6c', z === 3 ? '#6e8ab8' : '#a86e5c', 18); pk(262, 14, 82, 1.2, z === 3 ? '#7c98c4' : '#b87c64', z === 3 ? '#627fb0' : '#986050', 24); pk(160, 38, 58, 1.5, z === 3 ? '#9cb4d8' : '#d89c78', z === 3 ? '#809cc8' : '#b88064', 10);
    if (z < 3) for (let i = 0; i < 26; i++) { const tx = (i * 13 + hsh(i, 1, 711) * 9) | 0, r = 7 + ((hsh(i, 2, 712) * 5) | 0), ty = 88 - ((hsh(i, 3, 713) * 8) | 0), P3 = [['#e85a34', '#b03420', '#ff9a5c'], ['#f2a832', '#c07818', '#ffd670'], ['#c83a3a', '#8c2230', '#f07060']][i % 3]; R(x, tx - 1, ty, 3, 12, '#5a3626'); disc(x, tx, ty - 2, r, P3[1]); disc(x, tx - 1, ty - 4, r - 2, P3[0]); disc(x, tx - 2, ty - 6, Math.max(2, r - 5), P3[2]); }
    const G = z === 1 ? ['#d8b858', '#f0dc88', '#b89440'] : z === 2 ? ['#b8a890', '#d8ccb4', '#948268'] : ['#e4eef9', '#ffffff', '#c2d4ea']; R(x, 0, 96, W, 40, G[0]); R(x, 0, 96, W, 2, G[1]); for (let i = 0; i < 90; i++) R(x, (hsh(i, 5, 721 + z) * W) | 0, 99 + ((hsh(i, 6, 731) * 36) | 0), 2 + (i & 3), 1, i % 3 ? G[2] : G[1]); return c; });
  const PLAT = [null, ['#a07c34', '#e0c468', '#f4e08c', '#e8703c'], ['#7c6c54', '#c4b498', '#dccfb4', '#a08c70'], ['#a4bcd8', '#f0f6fd', '#ffffff', '#b8d0ec']];
  const bgNow = () => DOJO() ? bgD : MONT() ? bgOut[MONT() - 1] : FLOT() ? bgT : BRUME() ? bgB : VOLT() ? bgK : CAVE() ? bgV : bgC;
  /* les plateformes de combat : des îlots qui flottent. Dessous, de la roche en pointe ; autour, un cercle de lumière qui tourne et des éclats qui montent ; dessus, un décor vivant selon le lieu */
  const PTH = { ciel: { r: ['#4a3c66', '#6e5c8e', '#9a8cba'], t: ['#2f8f6a', '#58c690', '#8ce8b4'], a: '#fff6a8', d: 1, deco: 'herbe' }, cave: { r: ['#120e30', '#2a2460', '#463e92'], t: ['#231d50', '#5a52a0', '#7a72c4'], a: '#9fe8ff', d: 1, deco: 'cristal' },
    volt: { r: ['#10121e', '#262a44', '#444c70'], t: ['#23263c', '#6c7696', '#8c96b6'], a: '#ffd84a', d: 0.4, deco: 'lampes' }, brume: { r: ['#0c1826', '#1e3a52', '#34607c'], t: ['#16283a', '#3e6a84', '#5a8aa4'], a: '#bfe4ff', d: 1, deco: 'ondes' },
    flot: { r: ['#1c466c', '#2c6494', '#5a9ccc'], t: ['#2c6aa8', '#4a94d8', '#7cbcf0'], a: '#ffffff', d: 0.4, deco: 'pluie' }, dojo: { r: ['#3a2014', '#6a3a22', '#94583a'], t: ['#2c4a3a', '#d8c67c', '#e8dc9c'], a: '#ffd84a', d: 0.4, deco: 'tatami' },
    mont1: { r: ['#4a3024', '#74503a', '#a07a58'], t: ['#8c4a1c', '#e0bc62', '#f6dc90'], a: '#ffb45c', d: 1, deco: 'feuilles' }, mont2: { r: ['#3c3830', '#625c50', '#8c8474'], t: ['#6c6454', '#b8ac94', '#d8ceb8'], a: '#f0e8d6', d: 1, deco: 'cailloux' }, mont3: { r: ['#4c5878', '#6c7a9c', '#9cacc8'], t: ['#8ca4c4', '#e8f0fa', '#ffffff'], a: '#dffaff', d: 1, deco: 'neige' },
    volcan: { r: ['#1c1210', '#3a2620', '#5c4038'], t: ['#2c1c18', '#5a4640', '#7a645c'], a: '#ff9a3c', d: 1, deco: 'lave' }, cuisine: { r: ['#3a2014', '#6a3a22', '#94583a'], t: ['#7a1f0f', '#d8d0c4', '#f4eee4'], a: '#ffb040', d: 0.4, deco: 'damier' }, repaire: { r: ['#160c26', '#30184c', '#4c2a74'], t: ['#22123a', '#4a3470', '#6a5098'], a: '#d070ff', d: 0.4, deco: 'lampes' },
    givre: { r: ['#3c5884', '#5c80b4', '#8cb4e0'], t: ['#6c9ccc', '#b6e4fa', '#e8f8ff'], a: '#ffffff', d: 1, deco: 'neige' }, palais: { r: ['#2c3c6c', '#4c64a0', '#7c9cd4'], t: ['#4c7cb4', '#a8dcf6', '#dff4ff'], a: '#9fe8ff', d: 0.4, deco: 'cristal' } };
  const platKind = () => (C.platKind && C.platKind()) || (DOJO() ? 'dojo' : MONT() ? 'mont' + MONT() : FLOT() ? 'flot' : BRUME() ? 'brume' : VOLT() ? 'volt' : CAVE() ? 'cave' : 'ciel');
  const plat = (cx, cy, rx, ry) => { const Q = PTH[platKind()] || PTH.ciel, t = time, sd = cx > 160 ? 3 : 11, D = Math.round((ry + 3) * Q.d) + (Q.d < 1 ? 2 : 0), rim = (a, ix = 3, iy = 2) => [Math.round(cx + Math.cos(a) * (rx - ix)), Math.round(cy + Math.sin(a) * (ry - iy))], lit = f => { g.globalCompositeOperation = 'lighter'; f(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
    lit(() => { g.globalAlpha = 0.14 + 0.07 * Math.sin(t * 2 + sd); ell(g, cx, cy + 2, rx + 9, ry + 7, Q.a); for (let q = 0; q < 48; q++) { const w = Math.round((rx - 6) * (1 - q / 70) + Math.sin(t * 1.3 + q * 0.2) * 1.5); g.globalAlpha = 0.085 * (1 - q / 48) ** 1.5 * (0.8 + 0.2 * Math.sin(t * 2 + sd)); R(g, cx - w, cy - q, w * 2, 1, Q.a); } });   // une colonne de lumière monte de l'îlot
    orbs(cx, cy, rx, ry, Q, sd, false);
    if (Q.d === 1) for (const [sx, sy, r, ph] of [[-rx - 14, 4, 7, 0], [rx + 12, -3, 5, 2.1], [-rx - 4, 14, 2, 4]]) { const X = cx + sx, y = cy + sy + Math.round(Math.sin(t * 1.3 + ph + sd) * 3); for (let dx = -r; dx <= r; dx++) { const u = 1 - (dx / r) ** 2, d = Math.round(r * 1.3 * u ** 0.8); R(g, X + dx, y, 1, d + 1, dx < 0 ? Q.r[1] : Q.r[0]); } ell(g, X, y, r, Math.max(1, r >> 1), Q.t[0]); ell(g, X, y - 1, r - 1, Math.max(1, (r >> 1) - 1), Q.t[1]); if (r > 3) { R(g, X - 1, y - 5, 1, 4, Q.r[0]); disc(g, X - 1, y - 7, 3, Q.t[0]); disc(g, X - 2, y - 8, 2, Q.t[2]); if (Math.sin(t * 3 + ph) > 0.5) P(g, X - 2, y - 9, '#ffffff'); } }   // des cailloux qui flottent à côté
    for (let dx = -rx; dx <= rx; dx++) { const u = 1 - (dx / rx) ** 2; if (u <= 0) continue; const ye = Math.round(ry * Math.sqrt(u)), d = Q.d < 1 ? D : Math.round(D * u ** 0.75 * (0.65 + 0.35 * hsh(dx + 80, sd, 61))), x = cx + dx, col = dx < -rx * 0.4 ? Q.r[2] : dx < rx * 0.25 ? Q.r[1] : Q.r[0];
      R(g, x, cy, 1, ye + d, col); if (d > 4) P(g, x, cy + ye + ((d * 0.45) | 0), Q.r[0]); P(g, x, cy + ye + d - 1, Q.r[0]); if (hsh(dx + 80, sd, 62) > 0.84) R(g, x, cy + ye + 1, 1, Math.min(d, 3), Q.r[2]); }
    if (Q.deco === 'herbe') { const dx = -Math.round(rx * 0.52), x0 = cx + dx, y0 = cy + Math.round(ry * Math.sqrt(1 - (dx / rx) ** 2)); for (let q = 0; q < D + 9; q++) { const v = (((q - t * 46 + sd) % 9) + 9) % 9, k = q / (D + 9); g.globalAlpha = 1 - k * 0.6; R(g, x0, y0 + q, 2, 1, v < 2 ? '#ffffff' : v < 5 ? '#bfe4ff' : '#62bdf4'); } g.globalAlpha = 0.6; for (let i = 0; i < 3; i++) ell(g, x0 + 1 + Math.round(Math.sin(t * 3 + i * 2) * 3), y0 + D + 8 + (i & 1), 2, 1, '#ffffff'); g.globalAlpha = 1; }   // un filet d'eau tombe de l'îlot
    ell(g, cx, cy + 3, rx, ry, Q.r[0]); ell(g, cx, cy + 2, rx, ry, Q.t[0]); ell(g, cx, cy, rx, ry, Q.t[0]); ell(g, cx, cy - 1, rx - 2, ry - 1, Q.t[1]); ell(g, cx - 2, cy - 2, rx - 9, ry - 4, Q.t[2]);
    const K = Q.deco;
    if (K === 'herbe' || K === 'feuilles') { const c0 = K === 'herbe' ? ['#2f8f6a', '#b8f6d0'] : ['#b8682c', '#ffd08a']; for (let i = 0; i < 18; i++) { const [bx, by] = rim(i / 18 * 6.283 + 0.2), sw = Math.round(Math.sin(t * 2.2 + i * 1.3)); R(g, bx, by - 2, 1, 3, c0[0]); P(g, bx + sw, by - 3, c0[1]); if (i % 4 === 1) { const on = Math.sin(t * 3 + i) > 0.2; P(g, bx + 1 + sw, by - 4, K === 'herbe' ? (i % 8 === 1 ? '#ff9cc4' : '#ffffff') : '#e8542c'); if (on) P(g, bx + 1 + sw, by - 5, '#fffbe0'); } } }
    else if (K === 'cristal') for (let i = 0; i < 7; i++) { const [bx, by] = rim(i / 7 * 6.283 + 0.5, 4, 2), h = 5 + (i % 3) * 2; R(g, bx - 1, by - h + 2, 3, h - 1, Q.t[2]); R(g, bx, by - h, 1, h + 1, '#e6fbff'); P(g, bx + 1, by - h + 3, Q.r[1]); if (Math.sin(t * 3 + i * 2.3) > 0.72) lit(() => { g.globalAlpha = 0.9; R(g, bx - 2, by - h, 5, 1, '#ffffff'); R(g, bx, by - h - 2, 1, 5, '#ffffff'); }); }
    else if (K === 'lampes') { for (let i = 0; i < 20; i++) { const [bx, by] = rim(i / 20 * 6.283, 1, 0), on = (((i - ((t * 10) | 0)) % 10) + 10) % 10 < 2; P(g, bx, by, on ? '#ffffff' : Q.r[0]); if (on) lit(() => { g.globalAlpha = 0.5; disc(g, bx, by, 2, Q.a); }); } if (hsh((t * 7) | 0, sd, 65) > 0.72) { let px = cx - rx + 8, py = cy; for (let q = 0; q < 6; q++) { const nx = px + ((rx * 2 - 16) / 6 | 0), ny = cy + Math.round((hsh(q, (t * 7) | 0, 66) - 0.5) * (ry - 2)); R(g, px, Math.min(py, ny), nx - px, 1, Q.a); R(g, nx, Math.min(py, ny), 1, Math.abs(ny - py) + 1, '#ffffff'); px = nx; py = ny; } } }
    else if (K === 'ondes' || K === 'pluie') { for (let i = 0; i < 2; i++) { const k = (t * 0.45 + i * 0.5) % 1; g.globalAlpha = (1 - k) * 0.9; for (let q = 0; q < 26; q++) { const a = q / 26 * 6.283; P(g, cx + Math.cos(a) * (rx - 4) * k, cy - 1 + Math.sin(a) * (ry - 2) * k, '#ffffff'); } } g.globalAlpha = 1;
      if (K === 'pluie') for (let i = 0; i < 5; i++) { const ph = (t * 1.6 + hsh(i, sd, 67) * 3) % 1, n = Math.floor(t * 1.6 + hsh(i, sd, 67) * 3), x = cx + Math.round((hsh(i, n, 68) - 0.5) * (rx * 1.5)), y = cy - 1 + Math.round((hsh(i, n, 69) - 0.5) * (ry * 1.1)); if (ph < 0.4) { const w = 1 + Math.round(ph * 8); R(g, x - w, y, 1, 1, '#ffffff'); R(g, x + w, y, 1, 1, '#ffffff'); P(g, x, y - 2 + Math.round(ph * 4), '#dff2ff'); } } }
    else if (K === 'cailloux') for (let i = 0; i < 5; i++) { const [bx, by] = rim(i / 5 * 6.283 + 0.9, 6, 3); ell(g, bx, by, 3, 2, Q.r[1]); ell(g, bx, by - 1, 2, 1, Q.t[2]); if (i % 2 === 0) { ell(g, bx, by - 3, 2, 1, Q.r[2]); P(g, bx, by - 5, Q.t[2]); } }
    else if (K === 'neige') { for (let i = 0; i < 6; i++) { const [bx, by] = rim(i / 6 * 6.283 + 0.3, 5, 2); ell(g, bx, by - 1, 4, 2, '#ffffff'); P(g, bx + 2, by, Q.r[2]); } for (let i = 0; i < 6; i++) if (Math.sin(t * 4 + i * 1.9) > 0.6) { const x = cx + Math.round((hsh(i, sd, 70) - 0.5) * rx * 1.5), y = cy - 1 + Math.round((hsh(i, sd, 71) - 0.5) * ry); R(g, x - 1, y, 3, 1, '#ffffff'); R(g, x, y - 1, 1, 3, '#ffffff'); } }
    else if (K === 'tatami' || K === 'damier') { g.save(); g.beginPath(); g.ellipse(cx, cy - 1, rx - 3, ry - 2, 0, 0, 6.283); g.clip(); if (K === 'tatami') for (let y = -ry; y < ry; y += 3) R(g, cx - rx, cy + y, rx * 2, 1, '#c0b068'); else for (let y = -ry; y < ry; y += 4) for (let x = -rx; x < rx; x += 8) R(g, cx + x + ((y / 4) & 1) * 4, cy + y, 4, 4, '#c8382c'); g.restore(); for (let q = 0; q < 44; q++) { const a = q / 44 * 6.283; P(g, cx + Math.cos(a) * (rx - 5), cy - 1 + Math.sin(a) * (ry - 3), q & 1 ? '#f2b838' : '#c8382c'); } }
    else if (K === 'lave') { const gl = 0.55 + 0.45 * Math.sin(t * 2.4 + sd); for (let i = 0; i < 5; i++) { let [px, py] = rim(i / 5 * 6.283 + 0.4, 2, 1); for (let q = 0; q < 5; q++) { const nx = px + Math.round((cx - px) * 0.3 + (hsh(i, q, 72) - 0.5) * 5), ny = py + Math.round((cy - 1 - py) * 0.3 + (hsh(i, q, 73) - 0.5) * 2); R(g, Math.min(px, nx), Math.min(py, ny), Math.abs(nx - px) + 1, Math.abs(ny - py) + 1, gl > 0.6 ? '#ffd84a' : '#ff7a1c'); px = nx; py = ny; } } lit(() => { g.globalAlpha = 0.25 * gl; ell(g, cx, cy - 1, rx - 6, ry - 3, '#ff5a10'); }); for (let i = 0; i < 4; i++) { const u = (t * 0.6 + hsh(i, sd, 74)) % 1, x = cx + Math.round((hsh(i, sd, 75) - 0.5) * rx * 1.4); g.globalAlpha = 1 - u; disc(g, x, cy - 2 - Math.round(u * 9), 1 + (u < 0.3), '#ffb040'); } g.globalAlpha = 1; }
    // le cercle de lumière qui tourne, et les éclats qui montent
    for (let q = 0; q < 36; q += 2) { const a = q / 36 * 6.283 + t * 0.5 * (sd === 3 ? 1 : -1), x = Math.round(cx + Math.cos(a) * (rx + 4)), y = Math.round(cy + 1 + Math.sin(a) * (ry + 3)); if (Math.sin(a) > 0.05) continue; g.globalAlpha = 0.6 + 0.4 * Math.sin(a * 2 + t * 3); R(g, x - 1, y, 3, 1, Q.a); P(g, x, y, '#ffffff'); } g.globalAlpha = 1;
    const leaf = K === 'feuilles', snow = K === 'neige';
    for (let i = 0; i < 11; i++) { const u = (t * (leaf || snow ? 0.22 : 0.3) + hsh(i, sd, 63)) % 1, x = cx + Math.round((hsh(i, sd, 64) - 0.5) * 2 * (rx - 5) + Math.sin(t * 1.7 + i) * 3), y = leaf || snow ? cy - 34 + Math.round(u * 34) : cy - 3 - Math.round(u * 32), al = Math.sin(u * Math.PI); g.globalAlpha = al;
      if (leaf) { const f = Math.sin(t * 5 + i) > 0; R(g, x, y, f ? 3 : 2, f ? 1 : 2, ['#e8542c', '#f0a03c', '#c83a30'][i % 3]); } else if (snow) R(g, x, y, 1 + (i % 3 === 0), 1 + (i % 3 === 0), '#ffffff'); else { P(g, x, y, '#ffffff'); if (al > 0.5) { R(g, x - 1, y, 3, 1, Q.a); R(g, x, y - 1, 1, 3, Q.a); P(g, x, y, '#ffffff'); } if (al > 0.9 && i % 3 === 0) { R(g, x - 2, y, 5, 1, Q.a); R(g, x, y - 2, 1, 5, Q.a); P(g, x, y, '#ffffff'); } } } g.globalAlpha = 1; };
  // trois orbes tournent autour de l'îlot, avec une traîne ; elles passent derrière le Pokémon, puis devant
  const orbs = (cx, cy, rx, ry, Q, sd, front) => { for (let i = 0; i < 3; i++) for (let k = 4; k >= 0; k--) { const a = time * 0.9 * (sd === 3 ? 1 : -1) + i * 2.094 - k * 0.13 * (sd === 3 ? 1 : -1); if ((Math.sin(a) > 0) !== front) continue; const x = Math.round(cx + Math.cos(a) * (rx + 9)), y = Math.round(cy - 3 + Math.sin(a) * (ry + 6) + Math.sin(time * 2 + i) * 2); g.globalAlpha = (1 - k / 5) * 0.9; if (k) P(g, x, y, Q.a); else { g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.35; disc(g, x, y, 4, Q.a); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; disc(g, x, y, 1, Q.a); P(g, x, y, '#ffffff'); } } g.globalAlpha = 1; };
  // ce qui passe devant le Pokémon : le bord avant du cercle, les orbes de devant, quelques brins au premier plan
  const platF = (cx, cy, rx, ry) => { const Q = PTH[platKind()] || PTH.ciel, t = time, sd = cx > 160 ? 3 : 11;
    for (let q = 0; q < 36; q += 2) { const a = q / 36 * 6.283 + t * 0.5 * (sd === 3 ? 1 : -1); if (Math.sin(a) <= 0.05) continue; const x = Math.round(cx + Math.cos(a) * (rx + 4)), y = Math.round(cy + 1 + Math.sin(a) * (ry + 3)); g.globalAlpha = 0.6 + 0.4 * Math.sin(a * 2 + t * 3); R(g, x - 1, y, 3, 1, '#ffffff'); P(g, x - 1, y, Q.a); } g.globalAlpha = 1;
    if (Q.deco === 'herbe' || Q.deco === 'feuilles') { const c0 = Q.deco === 'herbe' ? ['#2f8f6a', '#b8f6d0', '#58c690'] : ['#b8682c', '#ffd08a', '#e0a04c']; for (let i = 0; i < 9; i++) { const a = 0.35 + i / 8 * 2.44, bx = Math.round(cx + Math.cos(a) * (rx - 2)), by = Math.round(cy + Math.sin(a) * (ry - 1)), sw = Math.round(Math.sin(t * 2.2 + i * 1.7)); R(g, bx, by - 2, 1, 4, c0[0]); R(g, bx + 1, by - 1, 1, 3, c0[2]); P(g, bx + sw, by - 3, c0[1]); P(g, bx - 1 + sw, by - 2, c0[2]); } }
    orbs(cx, cy, rx, ry, Q, sd, true); };
  const ctext = (t, bx, by, bw, bh, col, sh) => text(g, t, bx + ((bw - t.length * 8 + 1) >> 1), by + ((bh - 7) >> 1) - 2, col, sh);   // au milieu de la case, en large comme en haut
  const rbox = (x, y, w, h, col) => { R(g, x + 1, y, w - 2, h, col); R(g, x, y + 1, w, h - 2, col); };
  const star = (x, y, red) => { const a = red ? '#b8141f' : '#e8a820', b = red ? '#ff4a4a' : '#ffd84a'; R(g, x + 2, y, 1, 5, a); R(g, x, y + 2, 5, 1, a); R(g, x + 1, y + 1, 3, 3, b); P(g, x + 2, y + 2, red ? '#ffd0d0' : '#ffffff'); };   // étoile jaune : chromatique ; étoile rouge : super chromatique
  const tri = (x, y, col = '#e8483c') => { for (let j = 0; j < 4; j++) R(g, x + j, y + j, 1, 7 - j * 2, col); };

  /* ---------- état ---------- */
  const FOE = { cx: 236, foot: 80, s: 1 }, ME = { cx: 92, foot: 136, s: 1 };
  let B = null, script = null, onEnd = null, DT = 1 / 60, time = 0, hits = [];
  const IN = { act: false, back: false, dir: null, click: false }, fx = [];
  const side = (mon, mine) => ({ mon, mine, pos: mine ? ME : FOE, k: mine ? 0 : 1, white: 0, dx: 0, dy: 0, hide: false, clip: false, hp: mon ? mon.hp : 0, boxK: 0, st: { atk: 0, def: 0, spe: 0, spa: 0, spd: 0 }, in: false, done: false, cnf: 0, flinch: false, acted: false, toxN: 0, rech: false, chg: null, away: false, ramp: 0, rampMv: null, trap: 0, trapN: '', prot: false, protN: 0, out: false, outLoud: false, pivot: false, swapped: false });
  /* la météo : pluie (Eau x1,5, Feu x0,5), soleil (Feu x1,5, Eau x0,5), tempête de sable (1/16 des PV à chaque tour sauf Roche, Sol, Acier ; Défense Spéciale des Roche x1,5),
     neige (Défense des Glace x1,5). Une seule à la fois. B.wBase : celle du lieu, qui revient quand l'autre s'arrête. B.wt : les tours restants (0 = elle dure). */
  const WX = { rain: { n: 'Pluie', on: 'Il commence à pleuvoir !', off: "La pluie s'arrête.", back: 'La pluie revient.', c: '#3f8fe8', d: ['Attaques Eau x1,5.', 'Attaques Feu x0,5.', 'Fatal-Foudre et Vent Violent', 'ne ratent jamais.'] },
    sun: { n: 'Soleil', on: 'Le soleil brille fort !', off: "Le soleil s'affaiblit.", back: 'Le soleil revient.', c: '#f0a020', d: ['Attaques Feu x1,5.', 'Attaques Eau x0,5.', 'Lance-Soleil part tout de suite.', 'Synthèse et Aurore soignent plus.'] },
    sand: { n: 'Sable', on: 'Une tempête de sable se lève !', off: 'La tempête de sable se calme.', back: 'La tempête de sable revient.', c: '#b8863c', d: ['Blesse tout le monde à chaque', 'tour, sauf Roche, Sol et Acier.', 'Défense Spéciale des Roche x1,5.'] },
    snow: { n: 'Neige', on: 'Il commence à neiger !', off: "La neige s'arrête.", back: 'La neige revient.', c: '#6fb8d8', d: ['Défense des types Glace x1,5.', 'Blizzard ne rate jamais.'] } },
    WX_AB = { drizzle: ['rain', 'la pluie se met à tomber !'], drought: ['sun', 'le soleil brille fort !'], 'sand-stream': ['sand', 'une tempête de sable se lève !'], 'snow-warning': ['snow', 'il se met à neiger !'] },
    wxNow = () => !B ? null : B.rain ? 'rain' : B.sun ? 'sun' : B.sand ? 'sand' : B.snow ? 'snow' : null,
    wxSet = (k, t) => { B.rain = k === 'rain' ? 1 : 0; B.sun = k === 'sun' ? 1 : 0; B.sand = k === 'sand' ? 1 : 0; B.snow = k === 'snow' ? 1 : 0; B.wt = k ? t || 0 : 0; },
    sandSafe = m => m.types.some(t => t === 'Roche' || t === 'Sol' || t === 'Acier') || /^(sand-rush|sand-veil|sand-force|overcoat|magic-guard)$/.test(m.ab || '');
  const stage = v => v >= 0 ? (2 + v) / 2 : 2 / (2 - v), spd = S => S.mon.spe * stage(S.st.spe || 0) * (B && B.rain && S.mon.ab === 'swift-swim' ? 2 : 1) * (B && B.sun && S.mon.ab === 'chlorophyll' ? 2 : 1) * (B && B.sand && S.mon.ab === 'sand-rush' ? 2 : 1) * (B && B.snow && S.mon.ab === 'slush-rush' ? 2 : 1) * (S.mon.item === 'mouchoir_choix' ? 1.5 : 1) * (S.mon.ab === 'quick-feet' && S.mon.status ? 1.5 : S.mon.status === 'PAR' ? 0.5 : 1);
  const abOf = (S, txt) => tname(S.mon.ab) + ' de ' + who(S) + (txt ? ' : ' + txt : ' !');
  // une statistique baisse (ou pas : talents qui l'empêchent, Herbe Blanche qui l'annule, Acharné qui répond)
  // ce que fait une attaque, en clair (d'après ses données : c'est exactement ce que le combat applique)
  const AIL_V = { PAR: 'paralyser', BRN: 'brûler', PSN: 'empoisonner', SLP: 'endormir', GEL: 'geler', CNF: 'rendre confus' }, STAT_L = { atk: "l'Attaque", def: 'la Défense', spa: "l'Attaque Spé.", spd: 'la Défense Spé.', spe: 'la Vitesse' };
  C.MOVES = MOVES; C.spec = spec; C.LEARN = LEARN; C.EVO = EVO; const moveDesc = C.moveDesc = n => { const M_ = MOVES[n]; if (!M_) return ''; const [, cat, pow, acc, , ex0] = M_, ex = ex0 || {}, out = [], de = v => /^[aeéiou]/i.test(v) ? "d'" + v : 'de ' + v, verb = ex.ail ? (ex.tox ? 'empoisonner gravement' : AIL_V[ex.ail]) : null;
    if (cat === 'E') { if (verb) out.push('Tente ' + de(verb) + " l'ennemi."); else if (ex.up) { const U = ex.up.filter(([, v]) => v > 0), Dn = ex.up.filter(([, v]) => v < 0); out.push('Fait monter ' + (U.some(([, v]) => v > 1) ? 'beaucoup ' : '') + U.map(([k]) => STAT_L[k]).join(' et ') + ' du lanceur.'); if (Dn.length) out.push('Baisse ' + Dn.map(([k]) => STAT_L[k]).join(' et ') + ' du lanceur.'); }
      else if (ex.heal) out.push('Rend ' + (ex.heal >= 50 ? 'la moitié' : 'un quart') + ' de ses PV au lanceur.'); else if (ex.rest) out.push('Le lanceur dort deux tours et récupère tous ses PV.'); else if (ex.prot) out.push('Protège de toutes les attaques ce tour-ci. Marche moins bien deux fois de suite.');
      else if (ex.sw) out.push("Chasse l'ennemi : un autre Pokémon du dresseur le remplace. Un Pokémon sauvage s'enfuit."); else if (ex.wth) out.push(({ rain: 'Fait pleuvoir 5 tours : attaques Eau x1,5, attaques Feu x0,5.', sun: 'Fait briller le soleil 5 tours : attaques Feu x1,5, attaques Eau x0,5.', sand: 'Lève une tempête de sable 5 tours : elle blesse tout le monde à chaque tour, sauf les types Roche, Sol et Acier.', snow: 'Fait neiger 5 tours : la Défense des types Glace fait x1,5.' })[ex.wth]);
      else if (ex.stat) out.push('Baisse ' + (ex.dn && ex.dn[0][1] < -1 ? 'beaucoup ' : '') + (ex.dn ? ex.dn.map(([k]) => STAT_L[k]).join(' et ') : STAT_L[ex.stat] || 'une stat') + " de l'ennemi."); else out.push('Attaque de statut.'); if (ex.pw) out.push('Sans effet sur le type Plante.'); }
    else { out.push(ex.fx ? (ex.fx === 'lvl' ? "Enlève autant de PV que le niveau du lanceur." : ex.fx === 'half' ? "Enlève la moitié des PV de l'ennemi." : 'Enlève toujours ' + ex.fx + ' PV.') : 'Attaque ' + (cat === 'P' ? 'physique' : 'spéciale') + ' de puissance ' + pow + '.');
      if (ex.hits) out.push(ex.hits[0] === ex.hits[1] ? 'Frappe ' + ex.hits[0] + ' fois.' : 'Frappe de ' + ex.hits[0] + ' à ' + ex.hits[1] + ' fois.'); if (ex.crit) out.push(ex.crit >= 3 ? 'Toujours un coup critique.' : 'Coups critiques fréquents.');
      if (ex.chg) out.push(ex.chg[1] ? "Tour 1 : hors d'atteinte. Tour 2 : frappe." : 'Tour 1 : se prépare. Tour 2 : frappe.'); if (ex.rech) out.push('Le lanceur se repose au tour suivant.'); if (ex.ramp) out.push('Attaque 2 ou 3 tours de suite, puis rend le lanceur confus.');
      if (ex.trap) out.push("Piège l'ennemi et le blesse 4 ou 5 tours."); if (ex.sw) out.push("Chasse l'ennemi : un autre le remplace. Un Pokémon sauvage s'enfuit."); if (ex.pv) out.push('Le lanceur revient ensuite : tu envoies un autre Pokémon.'); if (ex.crash) out.push('Raté, le lanceur se blesse.'); if (ex.fs) out.push("Laisse toujours 1 PV à l'ennemi.");
      if (ex.fut) out.push('Frappe deux tours plus tard.'); if (ex.tri) out.push(ex.tri + ' % de chances de paralyser, brûler ou geler.');
      if (ex.vp) { const T_ = { facade: 'Double si le lanceur a un problème de statut.', hex: "Double si l'ennemi a un problème de statut.", brine: "Double si l'ennemi a perdu la moitié de ses PV.", venoshock: "Double si l'ennemi est empoisonné.", acro: "Double si le lanceur ne tient pas d'objet.", late: "Double si l'ennemi a déjà attaqué ce tour.", full: 'Plus le lanceur a de PV, plus elle est forte.', eball: "Plus le lanceur est rapide face à l'ennemi, plus elle est forte.", gyro: "Plus le lanceur est lent face à l'ennemi, plus elle est forte.", flail: 'Moins le lanceur a de PV, plus elle est forte.', wring: "Plus l'ennemi a de PV, plus elle est forte.", item: "Plus forte si l'ennemi tient un objet.", wball: 'Double et change de type selon la météo.' }[ex.vp]; if (T_) out.push(T_); } if (verb) out.push((ex.p || 100) >= 100 ? 'Peut toujours ' + verb + '.' : ex.p + ' % de chances ' + de(verb) + '.'); if (ex.fl) out.push(ex.fl + " % de chances d'apeurer.");
      if (ex.sx) { const up = ex.sx[0][1] > 0, big = Math.abs(ex.sx[0][1]) > 1, names = ex.sx.length >= 5 ? 'toutes les stats' : ex.sx.map(([k]) => STAT_L[k]).join(' et '), whom = ex.sf ? ' du lanceur' : " de l'ennemi", verb = (up ? 'monter' : 'baisser') + (big ? ' beaucoup' : '');
        out.push((ex.sp || 100) >= 100 ? (up ? 'Fait ' : 'Fait ') + verb + ' ' + names + whom + '.' : ex.sp + ' % de chances de faire ' + verb + ' ' + names + whom + '.'); }
      if (ex.dr > 0) out.push('Vole ' + (ex.dr === 50 ? 'la moitié' : ex.dr === 75 ? 'les trois quarts' : ex.dr + ' %') + ' des dégâts en PV.'); if (ex.dr < 0) out.push('Le lanceur subit ' + (-ex.dr === 25 ? 'un quart' : -ex.dr === 50 ? 'la moitié' : 'un tiers') + ' des dégâts.'); }
    if (ex.wa) out.push(ex.wa === 'rain' ? 'Ne rate jamais sous la pluie.' : 'Ne rate jamais sous la neige.'); if (ex.wh) out.push('Soigne plus au soleil, moins sous une autre météo.'); if (ex.prio > 0) out.push('Frappe toujours en premier.'); if (ex.prio < 0) out.push('Frappe toujours en dernier.'); out.push(!acc ? 'Ne rate jamais.' : acc < 100 ? 'Précision : ' + acc + ' %.' : 'Précision : 100 %.'); return out.join(' '); };
  // la bulle d'aide : un cadre clair avec le nom, le type et la description
  const moveTip = (n, x, y, w, down) => { const M_ = MOVES[n]; if (!M_) return; const L = wrap(moveDesc(n), Math.floor((w - 10) / 8)).slice(0, 6), h = 21 + L.length * 10, ty = M_[0], tw = ty.length * 8 + 6, Y = down ? Math.min(y, 178 - h) : Math.max(2, y - h);
    rbox(x, Y, w, h, '#27254a'); rbox(x + 1, Y + 1, w - 2, h - 2, '#fffdf2'); R(g, x + 2, Y + 2, w - 4, 13, '#eef4fc'); text(g, n.slice(0, Math.floor((w - tw - 14) / 8)), x + 5, Y + 4, '#2c4a9a');
    rbox(x + w - tw - 5, Y + 3, tw, 11, TC[ty]); ctext(ty, x + w - tw - 5, Y + 3, tw, 11, LIGHT.includes(ty) ? '#27254a' : '#ffffff'); L.forEach((l, i) => text(g, l, x + 5, Y + 17 + i * 10, '#303850')); };
  const STAT_C = { atk: "L'Attaque", def: 'La Défense', spa: "L'Attaque Spé.", spd: 'La Défense Spé.', spe: 'La Vitesse' };
  function* shift(S, stat, n, self) { const a = S.mon.ab;
    if (n < 0 && !self && (a === 'clear-body' || a === 'white-smoke' || a === 'full-metal-body' || (stat === 'atk' && a === 'hyper-cutter') || (stat === 'def' && a === 'big-pecks'))) { yield* say(abOf(S, 'la baisse est empêchée !')); return; }
    const v = S.st[stat] || 0, nv = clamp(v + n, -6, 6); if (nv === v) { yield* say(STAT_C[stat] + ' de ' + who(S) + (n > 0 ? ' ne peut plus monter !' : ' ne peut plus baisser !')); return; }
    S.st[stat] = nv; sfx(n > 0 ? 'statUp' : 'statDown'); yield* tween(0.5, k => { S.white = Math.sin(k * Math.PI) * 0.6; S.dy = Math.sin(k * Math.PI * 3) * 1.5; }); S.white = S.dy = 0;
    yield* say(STAT_C[stat] + ' de ' + who(S) + (n > 1 ? ' monte beaucoup !' : n > 0 ? ' monte !' : n < -1 ? ' baisse beaucoup !' : ' baisse !'));
    if (n < 0 && S.mon.item === 'herbe_blanche') { S.st[stat] = v; S.mon.item = null; yield* say(who(S) + ' utilise son Herbe Blanche : la baisse est annulée !'); } }
  function* lower(S, stat) { const a = S.mon.ab; if (a === 'clear-body' || a === 'white-smoke' || a === 'full-metal-body' || (stat === 'atk' && a === 'hyper-cutter') || (stat === 'def' && a === 'big-pecks')) { yield* say(abOf(S, 'la baisse est empêchée !')); return; }
    if (S.st[stat] <= -6) { yield* say("Mais cela n'a aucun effet !"); return; } S.st[stat]--; sfx('statDown');
    yield* tween(0.5, k => { S.white = Math.sin(k * Math.PI) * 0.6; S.dy = Math.sin(k * Math.PI * 3) * 1.5; }); S.white = S.dy = 0; yield* say((stat === 'atk' ? "L'Attaque de " : stat === 'def' ? 'La Défense de ' : 'La Vitesse de ') + who(S) + ' baisse !');
    if (S.mon.item === 'herbe_blanche') { S.st[stat]++; S.mon.item = null; yield* say(who(S) + ' utilise son Herbe Blanche : la baisse est annulée !'); }
    else if (a === 'defiant' && S.st.atk < 6) { S.st.atk = Math.min(6, S.st.atk + 2); sfx('statUp'); yield* say(abOf(S, 'son Attaque monte beaucoup !')); } }
  // une Baie tenue : mangée à la moitié des PV
  function* berry(S, O) { const m = S.mon; { const p = m.hp > 0 && m.hp <= m.max / 4 && m.item && ITEM[m.item] && ITEM[m.item].pinch; if (p && !(O && O.mon && O.mon.hp > 0 && O.mon.ab === 'unnerve')) { const n = ITEM[m.item].n; m.item = null; sfx('potion'); yield* say(who(S) + ' mange sa ' + n + ' !', 0.3); yield* shift(S, p, 1, true); return; } } if (m.hp <= 0 || m.hp > m.max / 2 || !(m.item === 'oran' || m.item === 'sitrus') || (O && O.mon && O.mon.hp > 0 && O.mon.ab === 'unnerve')) return;
    const n = ITEM[m.item].n, gain = m.item === 'oran' ? 10 : Math.floor(m.max / 4); m.item = null; m.hp = Math.min(m.max, m.hp + gain); sfx('potion'); yield* hpTo(S, m.hp); yield* say(who(S) + ' mange sa ' + n + ' et récupère des PV !'); }
  // les talents qui agissent à l'entrée (Intimidation), une fois les deux Pokémon sur le terrain
  function* entries() { for (const [S, O] of [[B.me, B.foe], [B.foe, B.me]]) { if (!S || !O || !S.in || !O.in || S.done || S.mon.hp <= 0 || O.mon.hp <= 0) continue; S.done = true; if (S.mon.ab === 'intimidate') { yield* say(abOf(S), 0.3); yield* lower(O, 'atk'); } { const w = WX_AB[S.mon.ab]; if (w && wxNow() !== w[0]) { wxSet(w[0], 5); sfx('statUp'); yield* say(abOf(S, w[1]), 0.3); } } } }
  const who = S => S.mon.name + (S.mine || B.boss ? '' : B.T ? ' ennemi' : S.mon.giant ? ' costaud' : ' sauvage');
  const burst = (x, y, col, n) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd(), v = 30 + rnd() * 50; fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.25 + rnd() * 0.3, col: i % 3 ? col : '#ffffff', s: 2 + (i & 1) }); } };
  const mid = S => ({ x: S.pos.cx, y: S.pos.foot - 28 * S.pos.s });

  /* ---------- briques du déroulé (chaque « yield » attend une image) ---------- */
  function* wait(t) { while ((t -= DT) > 0) yield; }
  function* tween(t, f) { let k = 0; while (k < 1) { k = Math.min(1, k + DT / t); f(k); yield; } }
  function* say(s, auto) { const L = wrap(s, 36); for (let i = 0; i < L.length; i += 2) { const m = B.msg = { lines: L.slice(i, i + 2), n: 0 }, len = m.lines.join('').length; yield; while (m.n < len) { m.n += DT * 55 * OPT.text; if (IN.act) m.n = len; yield; } if (auto) yield* wait(auto); else { m.arrow = true; while (!IN.act) yield; m.arrow = false; sfx('next'); yield; } } }
  function* pick(m, slot = 'menu') { B[slot] = m; yield; for (;;) { if (IN.dir != null) { m.move(IN.dir); m.note = null; } if (IN.act) { sfx('sel'); return m.sel; } if (IN.back && m.back) return -1; yield; } }
  const grid = n => function (d) { const s = this.sel ^ (d === 1 || d === 2 ? 1 : 2); if (s < n) this.sel = s; }, list = n => function (d) { if (d === 3) this.sel = (this.sel + n - 1) % n; else if (d === 0) this.sel = (this.sel + 1) % n; };
  function* hpTo(S, to) { const from = S.hp; yield* tween(clamp(Math.abs(from - to) / S.mon.max, 0.18, 1) * 0.9, k => { S.hp = lerp(from, to, k); }); S.hp = to; }

  function* partyScreen(title, canBack, valid, note, sel0) { const s = { kind: 'party', title, note, sel: sel0 != null ? sel0 : Math.max(0, B.cur || 0), move: list(team.length + (canBack ? 1 : 0)), back: canBack, canBack };
    for (;;) { const i = yield* pick(s, 'screen'); if (i < 0 || i === team.length) { B.screen = null; return -1; } const err = valid ? valid(i) : null; if (err) { s.note = err; continue; } B.screen = null; return i; } }
  /* le sac a quatre poches (Balls, Soins, Objets, CT) : gauche et droite, ou un clic sur l'onglet, changent de poche.
     En combat il s'ouvre sur les Balls face à un Pokémon sauvage, sur les Soins face à un dresseur ; il se souvient ensuite de la poche. */
  const BAG_T = ['Balls', 'Soins', 'Objets', 'CT'], bagCat = it => it.ball || it.bait ? 0 : it.tm ? 3 : it.heal || it.cure || it.revive || it.pp || it.x ? 1 : 2; let bagTab = 1;
  function* bagScreen(inBattle, note, sel = 0) { for (let i = bag.length - 1; i >= 0; i--) if (bag[i].q <= 0) bag.splice(i, 1);
    const s = { kind: 'bag', _s: 0, top: 0, note, back: true, L: [], cat: inBattle ? (B.bagTab != null ? B.bagTab : B.T || B.boss ? 1 : 0) : bagTab,
      fill() { this.L = bag.filter(it => it.q > 0 && bagCat(it) === this.cat); if (this._s > this.L.length) this._s = this.L.length; },
      get sel() { return this._s; }, set sel(v) { if (v >= 100) { if (this.cat !== v - 100) { this.cat = v - 100; this._s = 0; this.top = 0; this.fill(); sfx('tick'); } } else this._s = v; },
      move(d) { if (d === 1 || d === 2) this.sel = 100 + (this.cat + (d === 2 ? 1 : 3)) % 4; else list(this.L.length + 1).call(this, d); } };
    s.fill(); s._s = Math.min(inBattle && B.lastIt ? Math.max(0, s.L.indexOf(B.lastIt)) : sel, s.L.length);
    for (;;) { s.fill(); const i = yield* pick(s, 'screen'); if (inBattle) B.bagTab = s.cat; else bagTab = s.cat; if (i < 0 || i >= s.L.length) { B.screen = null; return null; } const it = s.L[i];
      if (it.ball || it.bait) { if (!inBattle) { s.note = 'À utiliser en combat, pas ici.'; continue; } if (B.T) { s.note = it.ball ? "On ne capture pas le Pokémon d'un dresseur !" : 'Garde-la pour un Pokémon sauvage.'; continue; } B.screen = null; return { k: it.ball ? 'ball' : 'bait', it }; }
      if (it.pc) { if (inBattle) { s.note = 'Pas en plein combat !'; continue; } sfx('pop'); yield* pcScreen(); continue; }
      if (it.key) { s.note = it.d; continue; }
      if (it.candy) { if (inBattle) { s.note = 'Pas en plein combat !'; continue; } const t = yield* partyScreen('Qui mange le bonbon ?', true, j => team[j].hp <= 0 ? "Il est K.O. : ranime-le d'abord." : team[j].lv >= 100 ? 'Il est déjà au niveau 100.' : null); if (t >= 0) { B.screen = null; return { k: 'candy', it, t, i }; } continue; }
      if (it.hold && !it.heal) { s.note = 'Objet à tenir : donne-le depuis la fiche du Pokémon (menu Équipe, bouton Objet).'; continue; }
      if (it.tm) { if (inBattle) { s.note = 'Pas en plein combat !'; continue; } const t = yield* partyScreen('Qui apprend la CT ?', true, j => team[j].moves.some(v => v.n === it.tm) ? 'Il connaît déjà cette attaque.' : null); if (t >= 0) { B.screen = null; return { k: 'tm', it, t, i }; } continue; }
      if (it.x) { if (!inBattle) { s.note = 'À utiliser en combat, pas ici.'; continue; } B.screen = null; return { k: 'boost', it }; }
      const t = yield* partyScreen('Sur quel Pokémon ?', true, j => { const m = team[j]; if (it.pp) return m.hp <= 0 ? 'Il est K.O. : sans effet.' : m.moves.every(v => v.pp >= MOVES[v.n][4]) ? 'Ses PP sont déjà au maximum.' : null; if (typeof it.cure === 'string') return m.hp <= 0 ? 'Il est K.O. : sans effet.' : m.status === it.cure ? null : "Il n'a pas ce problème."; const sick = !!m.status || (inBattle && j === B.cur && B.me && B.me.cnf > 0); if (it.revive) return m.hp > 0 ? "Il n'est pas K.O." : null; if (m.hp <= 0) return 'Il est K.O. : sans effet.'; if (it.cure && (sick || !it.heal)) return sick ? null : "Il n'a aucun problème de statut."; return m.hp >= m.max ? 'Ses PV sont déjà au maximum.' : null; });
      if (t >= 0) { B.screen = null; return { k: 'item', it, t, i }; } } }
  /* ---------- la boutique et ses filtres : gauche / droite, ou la liste « Choisir un filtre » ---------- */
  const isBerry = it => /^Baie /.test(it.n), teamCan = n => team.filter(m => canTM(m.dex, n) && !m.moves.some(v => v.n === n)), has = id => bag.some(b => b.id === id && b.q > 0);
  const FILT = { balls: [['Tout', 'Toutes les Balls', () => 1], ['Simples', 'Balls classiques', (it, id) => /^(poke|super|hyper|honor)ball$/.test(id)], ['Par type', 'Balls par type', (it, id) => /^(filet|scuba|love)ball$/.test(id)], ['Malignes', 'Balls malignes', (it, id) => /^(rapide|chrono|niveau|bis)ball$/.test(id)], ['Rares', 'Balls rares', (it, id) => /^(safari|soin|luxe|memoire|ultra|master)ball$/.test(id)], ['Baies', 'Baies à lancer', it => it.bait]],
    soins: [['Tout', 'Tous les soins', () => 1], ['PV', 'Rendre des PV', it => it.heal && !isBerry(it)], ['Statut', 'Soigner un statut', it => it.cure], ['Rappels', 'Ranimer', it => it.revive], ['PP', 'Rendre des PP', it => it.pp], ['Boosts', 'Boosts de combat', it => it.x], ['Baies', 'Toutes les Baies', isBerry], ['B. soin', 'Baies de soin', it => isBerry(it) && (it.heal || it.cure || it.fix)], ['B. force', 'Baies de force', it => it.pinch], ['B. type', 'Baies anti-type', it => it.res]],
    ct: [['Tout', 'Tout le rayon', () => 1], ['Équipe', 'CT de mon équipe', (it, id) => it.tm && !has(id) && teamCan(it.tm).length], ['Physique', 'CT physiques', it => it.tm && MOVES[it.tm][1] === 'P'], ['Spéciale', 'CT spéciales', it => it.tm && MOVES[it.tm][1] === 'S'], ['Statut', 'CT de statut', it => it.tm && MOVES[it.tm][1] === 'E'], ['À tenir', 'Objets à tenir', (it, id) => it.hold && !id.startsWith('boost:')], ['Boosts', 'Boosts de type', (it, id) => id.startsWith('boost:')]].concat(Object.keys(TC).filter(t => TMS.some(n => MOVES[n][0] === t)).map(t => [t, 'CT ' + t, it => it.tm && MOVES[it.tm][0] === t, t])) };
  const shopF = { balls: 0, soins: 0, ct: 0 };
  function* shopScreen(kind) { const FL = FILT[kind], fill = f => SHOPS[kind].filter(id => FL[f][2](ITEM[id], id)), turn = k => { shopF[kind] = (shopF[kind] + k + FL.length) % FL.length; s.load(); sfx('tick'); };
    const s = { kind: 'shop', L: [], _s: 1, top: 0, back: true, load() { this.f = FL[shopF[kind]]; this.L = fill(shopF[kind]); this._s = this.L.length ? 1 : 0; this.top = 0; this.note = null; },
      get sel() { return this._s; }, set sel(v) { if (v === 100) turn(-1); else if (v === 101) turn(1); else this._s = v; },
      move(d) { if (d === 1 || d === 2) turn(d === 2 ? 1 : -1); else list(this.L.length + 2).call(this, d); } }; s.load();
    for (;;) { const i = yield* pick(s, 'screen'); if (i < 0 || i === s.L.length + 1) { B.screen = null; return; }
      if (i === 0) { const c = { kind: 'filt', FL, sel: shopF[kind], back: true, N: FL.map((f, j) => fill(j).length), move(d) { const n = FL.length, t = this.sel + (d === 0 ? 3 : d === 3 ? -3 : d === 2 ? 1 : -1); if (t >= 0 && t < n) this.sel = t; } }, j = yield* pick(c, 'screen'); if (j >= 0) { shopF[kind] = j; s.load(); } continue; }
      const id = s.L[i - 1], it = ITEM[id];
      if (it.tm && has(id)) { s.note = 'Tu as déjà cette CT.'; continue; } if (C.money < it.price) { s.note = "Tu n'as pas assez d'argent !"; continue; }
      C.money -= it.price; give(id); sfx('buy'); s.note = it.tm ? it.n + ' : achetée !' : 'Acheté : ' + it.n + '. Tu en as ' + bag.find(b => b.id === id).q + '.'; } }

  // ce que vaut un Pokémon chez le revendeur : rareté (taux de capture), niveau, forme évoluée (expérience de base), chromatique
  const monPrice = C.monPrice = m => { const r = m.rate || 255, b = (m.mega ? m.mega.base : m.base) || [], bst = b.reduce((a, v) => a + v, 0) || 300, base = r <= 3 ? 2500 : 150 + (255 - r) * 2.6, st = Math.max(1, Math.pow(bst / 260, 1.6));   /* le prix suit l'espèce : plus elle est rare à capturer et plus elle est forte, plus elle vaut cher (2026-12-12) */
    return Math.round(base * (1 + m.lv / 40) * st * (m.shiny === 2 ? 8 : m.shiny ? 5 : 1) / 10) * 10; };   /* chromatique x5, super chromatique x8 (baissé le 2026-12-12 : c'était trop cher) */
  // le revendeur : on coche des Pokémon de la Boîte, puis « Vendre la sélection » (deux fois, pour confirmer)
  function* sellScreen() { shScan(); const P = new Set(), s = { kind: 'sell', P, sel: pc.length ? 1 : 0, top: 0, back: true, move(d) { list(pc.length + 2).call(this, d); this.ok = false; } };
    for (;;) { const i = yield* pick(s, 'screen'), n = pc.length; if (i < 0 || i === n + 1) { B.screen = null; return; }
      if (i === 0) { const L = pc.filter(m => P.has(m)); if (!L.length) { s.note = n ? "Choisis d'abord des Pokémon dans la liste." : 'Ta Boîte PC est vide.'; continue; }
        const tot = L.reduce((a, m) => a + monPrice(m), 0);
        if (!s.ok) { s.ok = true; sfx('sel'); s.note = L.some(m => m.shiny || m.rate <= 3) ? 'Attention, Pokémon rare ! Revalide pour vendre.' : 'Vendre pour ' + tot + ' ₽ ? Revalide pour confirmer.'; continue; }
        s.ok = false; let back = 0; for (const m of L) { if (m.item) { give(m.item); back++; } pc.splice(pc.indexOf(m), 1); P.delete(m); } C.money += tot; sfx('buy');
        s.note = back ? 'Vendu : +' + tot + ' ₽. Objets tenus rendus au sac.' : 'Marché conclu ! Tu gagnes ' + tot + ' ₽.'; s.sel = 0; continue; }
      const m = pc[i - 1]; s.ok = false; if (P.has(m)) P.delete(m); else P.add(m); sfx('tick'); s.note = null; } }

  const relearnable = C.relearnable = m => { const d = spec(m.dex), src = LEARN[m.dex] && LEARN[m.dex].length ? LEARN[m.dex] : ((d && d[5]) || []).map(n => [1, n]), L = []; for (const [l, n] of src) if (l <= m.lv && MOVES[n] && !L.includes(n) && !m.moves.some(v => v.n === n)) L.push(n); return L; };
  function* relearnScreen() { let note = null, sel0 = 0;
    for (;;) { const t = yield* partyScreen('Qui se souvient ?', true, j => relearnable(team[j]).length ? null : "Il n'a rien à réapprendre.", note, sel0); if (t < 0 || t >= team.length) { B.screen = null; return; } const m = team[t]; sel0 = t; note = null;
      for (;;) { const L = relearnable(m); if (!L.length) break; const i = yield* pick({ kind: 'relearn', mon: m, L, sel: 0, top: 0, back: true, move: list(L.length + 1) }, 'screen'); B.screen = null; if (i < 0 || i >= L.length) break;
        const n = L[i]; let k = m.moves.length < 4 ? m.moves.length : -1; if (k < 0) { k = yield* pick({ kind: 'forget', mon: m, nw: n, sel: 0, move: list(5), back: true }, 'screen'); B.screen = null; }
        if (k < 0 || k === 4) continue; m.moves[k] = { n, pp: MOVES[n][4] }; sfx('heal'); note = m.name + ' se souvient de ' + n + ' !'; break; } } }

  function* sendOut(i, first) { const M = B.me, m = team[i]; B.cur = i; B.lastMove = 0; B.lock = null; ab(m); Object.assign(M, side(m, true)); yield* say(m.name + ' ! Go !', 0.2);
    if (first) { B.heroF = 1; yield* wait(0.24); B.heroF = 2; yield* wait(0.13); B.heroF = 3; yield* wait(0.22); yield* tween(0.45, k => { B.heroX = -150 * ease(k); }); B.heroShow = false; }
    const b = B.ball = { x: 0, y: 0, ic: ITEM.pokeball.ic, tilt: 0 }; sfx('throw'); yield* tween(0.32, k => { b.x = lerp(20, ME.cx, k); b.y = lerp(120, ME.foot - 24, k) - Math.sin(k * Math.PI) * 26; b.tilt = Math.sin(k * 14) * 0.5; }); B.ball = null; burst(ME.cx, ME.foot - 24, '#ffffff', 12); sfx('ballOpen'); cry(m.dex);
    yield* tween(0.3, k => { M.k = easeOut(k); M.white = 1 - k; }); M.white = 0; if (m.shiny) yield* shine(M); yield* tween(0.2, k => { M.boxK = k; }); M.in = true; yield* entries(); }
  function* recall() { const M = B.me; { const m = M.mon; if (m.ab === 'regenerator' && m.hp > 0) m.hp = Math.min(m.max, m.hp + Math.floor(m.max / 3)); } yield* say(M.mon.name + ', reviens !', 0.25); sfx('absorb'); yield* tween(0.25, k => { M.k = 1 - k; M.white = k; }); yield* tween(0.15, k => { M.boxK = 1 - k; }); }
  function* shine(S) { const O = mid(S), sup = S.mon && S.mon.shiny === 2; sfx('shiny'); for (let r = 0; r < 3; r++) { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + r * 0.3; fx.push({ x: O.x + Math.cos(a) * 6, y: O.y + Math.sin(a) * 6, vx: Math.cos(a) * 62, vy: Math.sin(a) * 46, life: 0.55, col: sup ? (i & 1 ? '#ff5a6a' : '#8fd8ff') : i & 1 ? '#ffe98a' : '#ffffff', s: 1, star: true }); } yield* tween(0.34, k => { S.white = 0.75 * (1 - k); }); } S.white = 0; yield* wait(0.15); }
  function* megaEvo(S) { const m = S.mon, G = MEGA[megaKey(m) || m.dex], O = mid(S), old = who(S); if (!G || m.mega) return; const RB = ['#ff5a6a', '#ffb040', '#ffe860', '#6fe08a', '#5ac8ff', '#b07cff'];
    yield* say(S.mine ? 'La ' + G.gem + ' de ' + m.name + ' réagit à ton Méga-Bracelet !' : 'La Méga-Gemme ' + (/^[AEIOUYÉÈÊaeiouy]/.test(old) ? "d'" : 'de ') + old + ' se met à briller !', 0.5); sfx('shiny');
    yield* tween(1, k => { S.white = k; if (rnd() < 0.7) { const a = rnd() * Math.PI * 2, r = 40 * (1 - k) + 8; fx.push({ x: O.x + Math.cos(a) * r, y: O.y + Math.sin(a) * r, vx: -Math.cos(a) * 45, vy: -Math.sin(a) * 45, life: 0.3, col: RB[(rnd() * 6) | 0], s: 2 }); } });
    megaOn(m); S.hp = m.hp; B.flash = 0.2; B.shake = 0.3; cry(m.dex); for (let i = 0; i < 6; i++) burst(O.x, O.y, RB[i], 6);
    yield* tween(0.5, k => { S.white = 1 - k; }); S.white = 0; sfx('statUp'); yield* say(old + ' méga-évolue en ' + G.n + ' !'); S.done = false; yield* entries(); }
  // le cadeau de Max : un Pokémon au choix, qui arrive avec sa Méga-Gemme
  function* giftScreen(L, lv, who) { const s = { kind: 'gift', L, who, sel: 1, ok: -1, move(d) { const n = L.length; if (d === 1) this.sel = (this.sel + n - 1) % n; else if (d === 2) this.sel = (this.sel + 1) % n; else return; this.ok = -1; sfx('tick'); } };
    for (const d of L) { spec(d); sprite(d, false, false); sprite(MEGA[d].spr, false, false); }
    for (;;) { const i = yield* pick(s, 'screen'); if (i < 0 || i >= L.length) continue; if (s.ok !== i) { s.ok = i; cry(L[i]); continue; } break; }
    const d = L[s.sel], m = mkMon(d, lv || 15); m.item = 'mega:' + d; ab(m); dexMark(d, 2); let out = null; if (team.length >= 6) { out = team.pop(); pc.push(out); } team.push(m); sfx('heal'); B.screen = null; return { m, out }; }
  function* faint(S) { yield* wait(0.25); cry(S.mon.dex, true); S.clip = true; yield* wait(0.3); sfx('faint'); yield* tween(0.45, k => { S.dy = k * k * 90 * S.pos.s; }); S.k = 0; yield* say(who(S) + ' est K.O. !'); if (S.mine) yield* tween(0.15, k => { S.boxK = 1 - k; }); }

  function* inflict(S, k, loud, tox) { const m = S.mon;
    if (!canSta(S, k)) { if (loud && m.hp > 0) yield* say((STA_AB[k] || []).includes(m.ab) ? abOf(S, 'il est protégé !') : 'Mais cela échoue !'); return; }
    sfx('statDown'); yield* tween(0.45, q => { S.white = Math.sin(q * Math.PI) * 0.5; S.dy = Math.sin(q * Math.PI * 4) * 1.5; }); S.white = S.dy = 0;
    if (k === 'CNF') { S.cnf = 2 + ((rnd() * 4) | 0); yield* say(who(S) + ' devient confus !'); }
    else { m.status = k; m.tox = !!tox && k === 'PSN'; S.toxN = 0; if (k === 'SLP') m.sleep = 2 + ((rnd() * 3) | 0); yield* say(who(S) + (m.tox ? ' est gravement empoisonné !' : STA[k][2])); }
    yield* lum(S); }
  function* lum(S) { const m = S.mon, fx1 = m.item && ITEM[m.item] && ITEM[m.item].fix; if (fx1 && m.hp > 0 && (fx1 === 'CNF' ? S.cnf > 0 : m.status === fx1)) { const n = ITEM[m.item].n; m.item = null; if (fx1 === 'CNF') S.cnf = 0; else { m.status = null; m.tox = false; m.sleep = 0; } sfx('potion'); yield* say(who(S) + ' mange sa ' + n + ' : il est guéri !'); return; } if (m.item !== 'prine' || m.hp <= 0 || !(m.status || S.cnf > 0)) return; m.item = null; m.status = null; m.tox = false; m.sleep = 0; S.cnf = 0; sfx('potion'); yield* say(who(S) + ' mange sa Baie Prine : il est guéri !'); }
  // avant d'attaquer : sommeil (1 à 3 tours), gel (20 % de chances de dégeler), peur, confusion (2 à 5 tours, 1 chance sur 3 de se frapper), paralysie (1 chance sur 4 de rester bloqué)
  function* canAct(A) { const m = A.mon; A.acted = true;
    if (m.status === 'SLP') { if (--m.sleep > 0) { yield* say(who(A) + ' dort profondément...'); return false; } m.status = null; m.sleep = 0; yield* say(who(A) + ' se réveille !'); }
    if (m.status === 'GEL') { if (rnd() >= 0.2) { yield* say(who(A) + ' est gelé ! Il ne peut pas bouger !'); return false; } m.status = null; yield* say(who(A) + ' dégèle !'); }
    if (A.flinch) { yield* say(who(A) + " a peur ! Il n'attaque pas !"); return false; }
    if (A.cnf > 0) { if (--A.cnf <= 0) yield* say(who(A) + " n'est plus confus !");
      else { yield* say(who(A) + ' est confus...'); if (rnd() < 1 / 3) { const dmg = Math.max(1, Math.floor(Math.floor(Math.floor(2 * m.lv / 5 + 2) * 40 * m.atk * stage(A.st.atk) / (m.def * stage(A.st.def))) / 50) + 2);
        sfx('hit'); B.shake = 0.14; yield* tween(0.4, q => { A.hide = ((q * 8) | 0) % 2 === 0; }); A.hide = false; m.hp = Math.max(0, m.hp - dmg); yield* hpTo(A, m.hp); yield* say('Il se blesse dans sa confusion !'); return false; } } }
    if (m.status === 'PAR' && rnd() < 0.25) { yield* say(who(A) + ' est paralysé ! Il ne peut pas attaquer !'); return false; }
    return true; }
  // la puissance qui dépend de la situation (Façade, Châtiment, Éruption…)
  const varPow = (p, ex, A, D) => { const a = A.mon, d = D.mon; switch (ex.vp) {
    case 'facade': return a.status ? p * 2 : p; case 'hex': return d.status ? p * 2 : p; case 'brine': return d.hp <= d.max / 2 ? p * 2 : p; case 'venoshock': return d.status === 'PSN' ? p * 2 : p; case 'acro': return a.item ? p : p * 2; case 'late': return D.acted ? p * 2 : p;
    case 'full': return Math.max(1, Math.floor(p * a.hp / a.max)); case 'eball': { const r = spd(A) / Math.max(1, spd(D)); return r >= 4 ? 150 : r >= 3 ? 120 : r >= 2 ? 80 : r >= 1 ? 60 : 40; } case 'gyro': return Math.min(150, Math.max(1, Math.floor(25 * spd(D) / Math.max(1, spd(A)))));
    case 'flail': { const r = a.hp / a.max; return r < 0.05 ? 200 : r < 0.1 ? 150 : r < 0.2 ? 100 : r < 0.35 ? 80 : r < 0.7 ? 40 : 20; } case 'wring': return Math.max(1, Math.floor(120 * d.hp / d.max)); case 'flat60': return 60; case 'flat80': return 80; case 'item': return d.item ? Math.floor(p * 1.5) : p; case 'wball': return wxNow() ? p * 2 : p; } return p; };
  function* crash(A) { const a = A.mon; if (a.hp <= 0 || a.ab === 'magic-guard') return; sfx('hit'); B.shake = 0.2; a.hp = Math.max(0, a.hp - Math.max(1, a.max >> 1)); yield* hpTo(A, a.hp); yield* say(who(A) + " s'écrase au sol et se blesse !"); }
  /* une attaque entière : PP, annonce, puis ses règles — préparation (Vol, Lance-Soleil), Abri, coups multiples, repos (Ultralaser), fureur (Colère), piège (Ligotage), éjection (Draco-Queue), retour (Demi-Tour).
     Chaque coup est joué par strike() ; ce qui change de Pokémon (éjection, retour) est noté ici et joué par le combat juste après. */
  function* attack(A, D, mv) { const [, cat, , , , ex0] = MOVES[mv.n], ex = ex0 || {}, a = A.mon, free = !!A.chg || (A.ramp > 0 && A.rampMv === mv);
    if (!free) { if (mv.pp > 0) mv.pp--; if (mv.pp > 0 && a.ab !== 'mold-breaker' && D.mon.ab === 'pressure') mv.pp--; } if (A.mine && CHOICE[a.item] && !B.lock) B.lock = mv.n; if (!ex.prot) A.protN = 0;
    yield* say(who(A) + ' utilise ' + mv.n + ' !', 0.35);
    if (ex.chg && cat !== 'E' && !A.chg && !(B.sun && /^(Lance-Soleil|Lame Solaire)$/.test(mv.n))) { A.chg = { mv }; yield* tween(0.3, k => { A.dy = -Math.sin(k * Math.PI) * 6; }); A.dy = 0; if (ex.chg[1]) { sfx('flee'); yield* tween(0.25, k => { A.dy = -46 * k; A.white = k; }); A.dy = A.white = 0; A.away = true; A.hide = true; } yield* say(who(A) + ' ' + ex.chg[0]); if (ex.chg[2]) yield* shift(A, ex.chg[2], 1, true); return; }
    if (A.chg) { A.chg = null; if (A.away) { A.away = false; A.hide = false; } }
    if ((cat !== 'E' || ex.ail || ex.stat || ex.sw) && (D.away || D.prot)) { if (D.prot) { sfx('bump'); yield* tween(0.25, k => { D.white = Math.sin(k * Math.PI) * 0.7; }); D.white = 0; } yield* say(D.away ? who(D) + " est hors d'atteinte !" : who(D) + ' se protège !'); A.ramp = 0; A.rampMv = null; if (ex.crash) yield* crash(A); return; }
    let r;
    if (cat !== 'E' && ex.hits) { const [lo, hi] = ex.hits, q = rnd(), n = a.ab === 'skill-link' ? hi : lo === hi ? lo : hi === 5 && lo === 2 ? (q < 0.35 ? 2 : q < 0.7 ? 3 : q < 0.85 ? 4 : 5) : lo + ((q * (hi - lo + 1)) | 0); let c = 0;
      for (let i = 0; i < n; i++) { r = yield* strike(A, D, mv, { sub: i > 0, more: i < n - 1, k: i + 1 }); if (r !== 'hit') break; c++; if (D.mon.hp <= 0 || A.mon.hp <= 0) break; } if (c > 0) { yield* say(c > 1 ? 'Touché ' + c + ' fois !' : 'Touché 1 fois !'); r = 'hit'; } }
    else r = yield* strike(A, D, mv, {});
    if (r === 'hit') { if (ex.rech && a.hp > 0) A.rech = true;
      if (ex.ramp && a.hp > 0) { if (A.ramp > 0 && A.rampMv === mv) { if (--A.ramp === 0) { A.rampMv = null; yield* say(who(A) + ' est épuisé par sa fureur...', 0.3); yield* inflict(A, 'CNF', false); } } else { A.ramp = 1 + (rnd() < 0.5 ? 1 : 0); A.rampMv = mv; } }
      if (ex.trap && D.mon.hp > 0 && !D.trap) { D.trap = 4 + (rnd() < 0.5 ? 1 : 0); D.trapN = mv.n; yield* say(who(D) + ' est piégé par ' + mv.n + ' !'); }
      if (ex.sw && D.mon.hp > 0) D.out = true; if (ex.pv && a.hp > 0) A.pivot = true; }
    else { if (ex.ramp) { A.ramp = 0; A.rampMv = null; } if (ex.crash && (r === 'miss' || r === 'none')) yield* crash(A); } }
  function* strike(A, D, mv, O) { const [type0, cat, pow0, acc, , ex0] = MOVES[mv.n], ex = ex0 || {}, a = A.mon, d = D.mon, dir = A.mine ? 1 : -1, ate = cat !== 'E' && type0 === 'Normal' && ATE[a.ab], type = ate || (ex.vp === 'wball' && wxNow() ? ({ rain: 'Eau', sun: 'Feu', sand: 'Roche', snow: 'Glace' })[wxNow()] : type0), dab = a.ab === 'mold-breaker' ? null : d.ab, pow = cat === 'E' ? pow0 : varPow(pow0, ex, A, D) * (ex.inc ? O.k || 1 : 1);
    const accW = ex.wa && wxNow() === ex.wa ? 0 : ex.wa === 'rain' && B.sun ? 50 : acc;   // Fatal-Foudre et Vent Violent sous la pluie, Blizzard sous la neige : jamais ratés
    if (!O.sub && accW && a.ab !== 'no-guard' && d.ab !== 'no-guard' && rnd() * 100 >= accW * (cat === 'P' && a.ab === 'hustle' ? 0.8 : 1) * ((B.sand && d.ab === 'sand-veil') || (B.snow && d.ab === 'snow-cloak') ? 0.8 : 1)) { yield* say('Mais ' + who(A) + ' rate sa cible !'); return 'miss'; }
    if (cat === 'E') { yield* tween(0.3, k => { A.dy = -Math.sin(k * Math.PI) * 6; }); A.dy = 0;
      if (ex.up) { for (const [k, v] of ex.up) yield* shift(A, k, v, true); return 'sta'; }   // Danse Lames, Hâte… : le lanceur se renforce
      if (ex.heal || ex.rest) { if (a.hp >= a.max || (ex.rest && (STA_AB.SLP || []).includes(a.ab))) { yield* say('Mais cela échoue !'); return 'sta'; } if (ex.rest) { a.status = 'SLP'; a.tox = false; a.sleep = 3; A.toxN = 0; a.hp = a.max; } else a.hp = Math.min(a.max, a.hp + Math.max(1, Math.floor(a.max * (ex.wh ? (B.sun ? 66 : wxNow() ? 25 : 50) : ex.heal) / 100))); sfx('potion'); yield* hpTo(A, a.hp); yield* say(ex.rest ? who(A) + " s'endort et récupère tous ses PV !" : who(A) + ' récupère des PV !'); return 'sta'; }
      if (ex.prot) { if (rnd() < Math.pow(1 / 3, A.protN || 0)) { A.prot = true; A.protN = (A.protN || 0) + 1; sfx('statUp'); yield* say(who(A) + ' se met à l\'abri !'); } else { A.protN = 0; yield* say('Mais cela échoue !'); } return 'sta'; }
      if (ex.wth) { if (wxNow() === ex.wth) { yield* say('Mais cela échoue !'); return 'sta'; } wxSet(ex.wth, 5); sfx('statUp'); yield* say(WX[ex.wth].on); return 'sta'; }
      if (ex.sw) { D.out = true; D.outLoud = true; return 'sta'; }   // Hurlement, Cyclone : le combat joue l'éjection juste après
      if (dab === 'magic-bounce' && !A.bounced) { yield* say(abOf(D, 'il renvoie ' + mv.n + ' !')); A.bounced = true; try { if (ex.ail) yield* inflict(A, ex.ail, true, ex.tox); else if (ex.dn) for (const [k, v] of ex.dn) yield* shift(A, k, v, false); else yield* lower(A, ex.stat); } finally { A.bounced = false; } return 'sta'; }
      if (ex.pw && (d.types.includes('Plante') || dab === 'overcoat')) { yield* say("Cela n'a aucun effet sur " + who(D) + '...'); return 'none'; }   // les poudres ne touchent pas le type Plante
      if (ex.ail) { if (type === 'Électrik' && eff(type, d.types) === 0) yield* say("Cela n'a aucun effet sur " + who(D) + '...'); else yield* inflict(D, ex.ail, true, ex.tox); return 'sta'; }
      if (ex.dn && !(ex.dn.length === 1 && ex.dn[0][1] === -1)) { for (const [k, v] of ex.dn) { if (d.hp <= 0) break; yield* shift(D, k, v, false); } return 'sta'; }   // Grincement (-2), Chatouille (deux stats)
      yield* lower(D, ex.stat); return 'sta'; }
    if (ex.fut) { if (D.fut) { yield* say('Mais cela échoue !'); return 'fail'; } D.fut = { t: 3, n: mv.n, type, pow, lv: a.lv, spa: a.spa * stage(A.st.spa || 0), stab: a.types.includes(type) ? 1.5 : 1 }; yield* tween(0.3, k => { A.white = Math.sin(k * Math.PI) * 0.7; }); A.white = 0; yield* say(who(A) + ' prévoit une attaque !'); return 'sta'; }   // Prescience : elle tombera dans deux tours
    const e = mv.n === 'Lutte' ? 1 : eff(type, a.ab === 'scrappy' && (type === 'Normal' || type === 'Combat') ? d.types.filter(t => t !== 'Spectre') : d.types), T = mid(D);
    if (cat === 'P') yield* tween(0.14, k => { A.dx = dir * 14 * k; A.dy = -dir * 7 * k; });
    else { A.white = 0.8; const O = mid(A); for (let i = 0; i < 7; i++) fx.push({ x: O.x + (rnd() - 0.5) * 14, y: O.y + (rnd() - 0.5) * 14, vx: (T.x - O.x) / 0.3, vy: (T.y - O.y) / 0.3, life: 0.3 + i * 0.015, col: i & 1 ? TC[type] : '#ffffff', s: 3 }); yield* wait(0.3); A.white = 0; }
    if (e === 0) { A.dx = A.dy = 0; yield* say("Cela n'a aucun effet sur " + who(D) + '...'); return 'none'; }
    if (dab === 'bulletproof' && BALL.has(mv.n)) { A.dx = A.dy = 0; yield* say(abOf(D, "l'attaque n'a aucun effet !")); return 'none'; }
    if (IMM[dab] === type) { A.dx = A.dy = 0; if ((dab === 'water-absorb' || dab === 'volt-absorb') && d.hp < d.max) { d.hp = Math.min(d.max, d.hp + (d.max >> 2)); yield* hpTo(D, d.hp); yield* say(abOf(D, 'il récupère des PV !')); } else yield* say(abOf(D, "l'attaque n'a aucun effet !")); return 'none'; }
    if (dab === 'disguise' && !d.busted) { d.busted = 1; A.dx = A.dy = 0; burst(T.x, T.y, '#f4e6b0', 12); sfx('hit'); B.shake = 0.14; yield* tween(0.3, k => { D.white = Math.sin(k * Math.PI) * 0.7; }); D.white = 0; yield* say(abOf(D, 'il encaisse le coup à sa place !')); return 'hit'; }
    const crit = dab !== 'shell-armor' && dab !== 'battle-armor' && rnd() < (ex.fx ? 0 : ex.crit >= 3 ? 1 : (a.ab === 'super-luck' || a.item === 'lentilscope' ? 1 / 8 : 1 / 16) * (ex.crit ? 2 : 1)), atk = cat === 'P' ? a.atk * stage(A.st.atk) : a.spa * stage(A.st.spa || 0), def = cat === 'P' ? d.def * stage(D.st.def) * (B.snow && d.types.includes('Glace') ? 1.5 : 1) : d.spd * stage(D.st.spd || 0) * (d.item === 'veste_combat' ? 1.5 : 1) * (B.sand && d.types.includes('Roche') ? 1.5 : 1);
    let mod = 1; if (B.sand && a.ab === 'sand-force' && (type === 'Roche' || type === 'Sol' || type === 'Acier')) mod *= 1.3; if (B.sun && a.ab === 'solar-power' && cat === 'S') mod *= 1.5; const it = a.item; if (B.rain) { if (type === 'Eau') mod *= 1.5; else if (type === 'Feu') mod *= 0.5; } if (PINCH[a.ab] === type && a.hp <= a.max / 3) mod *= 1.5; if (a.ab === 'technician' && pow <= 60) mod *= 1.5; if (cat === 'P' && a.ab === 'hustle') mod *= 1.5; if (cat === 'P' && (a.ab === 'huge-power' || a.ab === 'pure-power')) mod *= 2; if (a.ab === 'tinted-lens' && e < 1) mod *= 2; if (cat === 'P' && a.status === 'BRN' && a.ab !== 'guts' && ex.vp !== 'facade') mod *= 0.5; if (cat === 'P' && a.status && a.ab === 'guts') mod *= 1.5;
    if (dab === 'thick-fat' && (type === 'Feu' || type === 'Glace')) mod *= 0.5; if ((dab === 'filter' || dab === 'solid-rock') && e > 1) mod *= 0.75; if (dab === 'multiscale' && d.hp === d.max) mod *= 0.5;
    if (ate) mod *= 1.2; if (cat === 'P' && a.ab === 'tough-claws') mod *= 1.3; if (a.ab === 'iron-fist' && /poing|punch|pugilat|double décharge/i.test(mv.n)) mod *= 1.2; if (a.ab === 'strong-jaw' && /^(Morsure|Mâchouille|Crocs |Crochet Venin|Psycho-Croc|Croc de Mort|Branchicrok)/.test(mv.n)) mod *= 1.5; if (a.ab === 'mega-launcher' && PULSE.has(mv.n)) mod *= 1.5; if (B.sun || a.ab === 'mega-sol') { if (type === 'Feu') mod *= 1.5; else if (type === 'Eau') mod *= 0.5; }
    if (it === 'orbe_vie') mod *= 1.3; if ((it === 'bandeau_choix' && cat === 'P') || (it === 'lunettes_choix' && cat === 'S')) mod *= 1.5; if ((it === 'bandeau_muscle' && cat === 'P') || (it === 'lunettes_sages' && cat === 'S')) mod *= 1.1; if (it === 'ceinture_pro' && e > 1) mod *= 1.2; if (it === 'boost:' + type) mod *= 1.2; let resB = null; if (e > 1 && d.item === 'res:' + type) { mod *= 0.5; resB = who(D) + ' mange sa ' + ITEM[d.item].n + ' : le coup est affaibli !'; d.item = null; }
    let dmg = Math.max(1, Math.floor((Math.floor(Math.floor(Math.floor(2 * a.lv / 5 + 2) * pow * atk / def) / 50) + 2) * ((a.types.includes(type) || a.ab === 'protean') && mv.n !== 'Lutte' ? (a.ab === 'adaptability' ? 2 : 1.5) : 1) * e * (crit ? (a.ab === 'sniper' ? 3 : 2) : 1) * mod * (0.85 + rnd() * 0.15)));
    if (ex.fx) dmg = ex.fx === 'lvl' ? a.lv : ex.fx === 'half' ? Math.max(1, d.hp >> 1) : ex.fx;   // dégâts fixes : Frappe Atlas, Croc Fatal
    if (ex.fs && dmg >= d.hp) dmg = Math.max(0, d.hp - 1);   // Faux-Chage laisse toujours 1 PV
    let hold1 = null; if (dmg >= d.hp && d.hp === d.max && d.max > 1) { if (d.ab === 'sturdy') { dmg = d.hp - 1; hold1 = abOf(D, 'il tient bon !'); } else if (d.item === 'ceinture_force') { dmg = d.hp - 1; d.item = null; hold1 = who(D) + ' tient bon grâce à sa Ceinture Force !'; } }
    if (resB) { sfx('potion'); yield* say(resB, 0.3); }
    burst(T.x, T.y, TC[type], 14); sfx(e > 1 ? 'hitSuper' : e < 1 ? 'hitWeak' : 'hit'); if (crit) sfx('crit'); B.shake = e > 1 || crit ? 0.3 : 0.14; B.flash = e > 1 ? 0.12 : 0;
    if (cat === 'P') yield* tween(0.12, k => { A.dx = dir * 14 * (1 - k); A.dy = -dir * 7 * (1 - k); }); A.dx = A.dy = 0;
    yield* tween(0.4, k => { D.hide = ((k * 8) | 0) % 2 === 0; }); D.hide = false;
    const dealt = Math.min(dmg, d.hp); d.hp = Math.max(0, d.hp - dmg); yield* hpTo(D, d.hp);
    if (crit) yield* say('Coup critique !'); if (!ex.fx && !(O.more && d.hp > 0)) { if (e > 1) yield* say("C'est super efficace !"); else if (e < 1) yield* say("Ce n'est pas très efficace..."); } if (hold1) yield* say(hold1);
    { const o = ex || {}; if (d.hp > 0 && type === 'Feu' && d.status === 'GEL') { d.status = null; yield* say(who(D) + ' dégèle !'); }
      if (d.hp > 0 && d.ab !== 'shield-dust') { if (o.ail && rnd() * 100 < (o.p || 100)) yield* inflict(D, o.ail, false, o.tox); if (o.fl && !D.acted && d.ab !== 'inner-focus' && rnd() * 100 < o.fl) D.flinch = true; if (o.tri && rnd() * 100 < o.tri) yield* inflict(D, ['PAR', 'BRN', 'GEL'][(rnd() * 3) | 0], false); }
      if (o.sx && !o.sf && d.hp > 0 && d.ab !== 'shield-dust' && rnd() * 100 < (o.sp || 100)) for (const [k, v] of o.sx) { if (d.hp <= 0) break; yield* shift(D, k, v, false); }
      if (o.dr > 0 && a.hp > 0 && a.hp < a.max) { a.hp = Math.min(a.max, a.hp + Math.max(1, Math.floor(dealt * o.dr / 100))); yield* hpTo(A, a.hp); yield* say("L'énergie de " + who(D) + ' est drainée !'); }
      if (o.dr < 0 && a.hp > 0 && a.ab !== 'rock-head' && a.ab !== 'magic-guard') { a.hp = Math.max(0, a.hp - Math.max(1, Math.floor(dealt * -o.dr / 100))); yield* hpTo(A, a.hp); yield* say(who(A) + ' est blessé par le contrecoup !'); }
      if (o.sx && o.sf && a.hp > 0 && rnd() * 100 < (o.sp || 100)) for (const [k, v] of o.sx) yield* shift(A, k, v, true);
      const ca = CONTACT_AB[d.ab]; if (cat === 'P' && ca && a.hp > 0 && canSta(A, ca) && rnd() < 0.3) { yield* say(abOf(D), 0.3); yield* inflict(A, ca, false); } }
    if (it === 'grelot_coque' && a.hp > 0 && a.hp < a.max) { a.hp = Math.min(a.max, a.hp + Math.max(1, dmg >> 3)); yield* hpTo(A, a.hp); yield* say(who(A) + ' récupère des PV grâce au Grelot Coque.'); }
    if (cat === 'P' && d.item === 'casque_brut' && a.hp > 0 && a.ab !== 'magic-guard') { a.hp = Math.max(0, a.hp - Math.max(1, Math.floor(a.max / 6))); yield* hpTo(A, a.hp); yield* say(who(A) + ' est blessé par le Casque Brut !'); }
    if (it === 'orbe_vie' && !O.sub && a.hp > 0 && a.ab !== 'magic-guard') { a.hp = Math.max(0, a.hp - Math.max(1, Math.floor(a.max / 10))); yield* hpTo(A, a.hp); yield* say(who(A) + " perd des PV à cause de l'Orbe Vie."); }
    if (mv.n === 'Lutte' && a.hp > 0) { a.hp = Math.max(0, a.hp - Math.max(1, a.max >> 2)); yield* hpTo(A, a.hp); yield* say(who(A) + ' se blesse en contrecoup !'); }
    yield* berry(D, A); yield* berry(A, D); if (d.hp <= 0 && a.ab === 'moxie' && a.hp > 0 && A.st.atk < 6) { A.st.atk++; sfx('statUp'); yield* say(abOf(A, 'son Attaque monte !')); } return 'hit'; }

  // la chance qu'une secousse tienne ; il en faut 3 de suite pour attraper le Pokémon
  const shakeP = (it, f) => { const mult = (typeof it.ball === 'function' ? it.ball(f, B.turn || 1) : it.ball) * (B.bait || 1) * ({ SLP: 2.5, GEL: 2.5, PAR: 1.5, BRN: 1.5, PSN: 1.5 }[f.status] || 1), a = Math.min(255, ((3 * f.max - 2 * f.hp) * f.rate * mult) / (3 * f.max)); return a >= 255 ? 1 : Math.pow(a / 255, 0.25); };
  // la chance de capture affichée sur les Balls (en %), seulement face à un Pokémon sauvage qu'on peut attraper
  const catchPct = it => { if (!it || !it.ball || !B || B.solo || B.T || B.boss || !B.foe || !B.foe.mon || B.foe.mon.hp <= 0) return null; const c = Math.pow(shakeP(it, B.foe.mon), 3) * 100; return c >= 99.5 ? 100 : c < 1 ? (c > 0 ? 1 : 0) : Math.round(c); };
  function* throwBall(it) { const F = B.foe, f = F.mon, top = FOE.foot - 46, b = B.ball = { x: 30, y: 118, ic: it.ic, tilt: 0 }; yield* say('Tu lances une ' + it.n + ' !', 0.15); sfx('throw');
    yield* tween(0.5, k => { b.x = lerp(30, FOE.cx, k); b.y = lerp(118, top, k) - Math.sin(k * Math.PI) * 40; b.tilt = Math.sin(k * 16) * 0.5; }); b.tilt = 0; burst(FOE.cx, top + 8, '#ffffff', 10); sfx('absorb');
    yield* tween(0.3, k => { F.k = 1 - k; F.white = k; }); F.k = 0;
    yield* tween(0.3, k => { b.y = lerp(top, FOE.foot - 8, k * k); }); sfx('click'); yield* tween(0.22, k => { b.y = FOE.foot - 8 - Math.sin(k * Math.PI) * 7; });
    const p = shakeP(it, f); let caught = true;
    for (let i = 0; i < 3; i++) { yield* wait(0.5); sfx('wobble'); yield* tween(0.35, k => { b.tilt = Math.sin(k * Math.PI * 2); }); b.tilt = 0; if (rnd() > p) { caught = false; break; } }
    if (caught) { yield* wait(0.45); b.dark = true; sfx('caught'); if (C.music) C.music.battle('capture');   /* attrapé : l'air de fête */ for (let i = 0; i < 3; i++) fx.push({ x: b.x, y: b.y - 4, vx: (i - 1) * 34, vy: -46, life: 0.5, col: '#ffe98a', s: 3 }); yield* wait(0.3);
      dexMark(f.dex, 2); shMark(f.dex, f.shiny === 2 ? 2 : f.shiny ? 1 : 0); yield* say('Et hop ! ' + f.name + ' est attrapé !'); if (team.length < 6) { team.push(f); yield* say(f.name + ' rejoint ton équipe !'); } else { pc.push(f); yield* say(f.name + ' est envoyé dans une Boîte du PC.'); } return true; }
    B.ball = null; burst(FOE.cx, FOE.foot - 26, '#ffffff', 14); sfx('breakfree'); yield* tween(0.25, k => { F.k = k; F.white = 1 - k; }); F.k = 1; F.white = 0; yield* say('Oh non ! ' + f.name + " s'est libéré !"); return false; }

  function* gainExp() { const F = B.foe.mon, base = F.bexp * F.lv / 7 * 1.5, M0 = B.me.mon;
    if (M0.hp > 0) yield* addExp(M0, Math.floor(base * (M0.item === 'oeuf_chance' ? 1.5 : 1)), true);
    let said = false; for (const m of team) { if (m === M0 || m.hp <= 0 || m.lv >= 100) continue;   // Multi Exp : les autres Pokémon de l'équipe gagnent la moitié
      if (!said) { said = true; yield* say("Les autres Pokémon de l'équipe gagnent aussi de l'Exp. grâce au Multi Exp !"); } yield* addExp(m, Math.max(1, Math.floor(base / 2 * (m.item === 'oeuf_chance' ? 1.5 : 1))), false); } }
  function* addExp(m, gain, front) { if (front) yield* say(m.name + ' gagne ' + gain + " points d'Exp. !");
    while (gain > 0 && m.lv < 100) { const next = (m.lv + 1) ** 3, step = Math.min(gain, next - m.exp), from = m.exp; if (front) yield* tween(clamp(step / (next - m.lv ** 3), 0.12, 1) * 0.9, k => { m.exp = Math.round(lerp(from, from + step, k)); }); m.exp = from + step; gain -= step;
      if (m.exp >= next) { const old = m.max; m.lv++; m.lvUp = 1; calc(m); m.hp += m.max - old; if (front) { B.me.hp = m.hp; const O = mid(B.me); burst(O.x, O.y, '#ffe98a', 18); } sfx('levelup'); yield* say(m.name + ' monte au niveau ' + m.lv + ' !'); yield* learn(m); } } }
  function* learn(m, evo) { for (const [l, n] of LEARN[m.dex] || []) { if ((l !== m.lv && !(evo && l === 0)) || !MOVES[n] || m.moves.some(v => v.n === n)) continue;   // evo : juste après une évolution, les attaques « niveau 0 » du Pokédex (celles qu'on apprend en évoluant)
      if (m.moves.length < 4) { m.moves.push({ n, pp: MOVES[n][4] }); yield* say(m.name + ' apprend ' + n + ' !'); continue; }
      yield* say(m.name + ' veut apprendre ' + n + ". Mais 4 attaques, c'est le maximum !");
      const i = yield* pick({ kind: 'forget', mon: m, nw: n, sel: 0, move: list(5), back: true }, 'screen'); B.screen = null;
      if (i < 0 || i === 4) { yield* say(m.name + " n'apprend pas " + n + '.'); continue; }
      const old = m.moves[i].n; m.moves[i] = { n, pp: MOVES[n][4] }; yield* say('1, 2 et... hop ! ' + m.name + ' oublie ' + old + ' et apprend ' + n + ' !'); } }

  /* ---------- l'évolution : à la fin d'un combat, un Pokémon qui a pris un niveau évolue (Échap l'en empêche, comme dans les vrais jeux) ---------- */
  // par niveau seulement (les pierres et le reste viendront plus tard) ; « jour » : de 6 h à 19 h à l'horloge de l'ordinateur
  const evoOf = m => { spec(m.dex); const h = new Date().getHours(), day = h >= 6 && h < 19;
    for (const e of EVO[m.dex] || []) { if (!e.level || e.item || e.gender || m.lv < e.level) continue; if ((e.cond === 'jour' && !day) || (e.cond === 'nuit' && day)) continue; if (spec(e.to)) return e.to; } return 0; };
  C.evoOf = evoOf;
  function* evolve(m) { const to = evoOf(m); if (!to) return false; megaOff(m); const s = { kind: 'evo', m, from: m.dex, to, show: 'from', white: 0, flash: 0, parts: [] }, old = m.name;
    sprite(to, false, m.shiny); sprite(to, true, m.shiny); B.menu = null; B.screen = s; IN.back = false; cry(m.dex);
    yield* say('Quoi ? ' + old + ' évolue !');
    yield* tween(0.8, k => { s.white = k; });   // il se met à briller
    let t = 0, ph = 0, stop = false; const T = 3.4; sfx('shiny');
    while (t < T) { t += DT; ph += DT * (1.4 + 7 * t / T); s.show = (ph * 2 | 0) % 2 ? 'to' : 'from'; if (Math.random() < 0.5) s.parts.push({ a: Math.random() * Math.PI * 2, r: 70, life: 0.7 });
      if (IN.back) { stop = true; break; } yield; }
    if (stop) { IN.back = false; s.show = 'from'; yield* tween(0.4, k => { s.white = 1 - k; }); s.white = 0; yield* say('Hein ? ' + old + " n'a pas évolué !"); B.screen = null; return false; }
    s.show = 'to'; s.flash = 1; sfx('statUp'); for (let i = 0; i < 40; i++) s.parts.push({ a: Math.random() * Math.PI * 2, r: 4, out: 60 + Math.random() * 60, life: 0.8 });
    const D = spec(to), hp0 = m.max, sh = m.shiny === 2 ? 2 : m.shiny ? 1 : 0; shMark(m.dex, sh); shMark(to, sh); m.dex = to; if (!m.nick) m.name = D[0].slice(0, 10); m.types = D[1]; m.base = D[2]; m.rate = D[3]; m.bexp = D[4]; calc(m); if (m.hp > 0) m.hp = Math.min(m.max, m.hp + m.max - hp0); ab(m); dexMark(to, 2);
    yield* tween(0.7, k => { s.flash = 1 - k; s.white = 1 - k; }); s.flash = s.white = 0; cry(to); if (C.music) C.music.battle('capture');   // l'air de fête
    yield* say('Félicitations ! ' + old + ' a évolué en ' + D[0] + ' !'); yield* learn(m, true); B.screen = null; return true; }
  function* evolveAll() { if (!B || B.solo || !team.some(m => m.hp > 0)) return; for (const m of team.slice()) if (m.lvUp) { m.lvUp = 0; yield* evolve(m); } }
  function drawEvo(s) { R(g, 0, 0, W, 134, '#101a40');
    for (let i = 0; i < 26; i++) { const x = (hsh(i, 7, 501) * W + time * 14 * (1 + (i % 3))) % W; g.globalAlpha = 0.18 + 0.12 * (i % 2); R(g, x | 0, 0, 1 + (i % 2), 134, '#5a78d8'); } g.globalAlpha = 1;
    const cx = 160, cy = 64; for (let i = s.parts.length - 1; i >= 0; i--) { const p = s.parts[i]; p.life -= DT; if (p.life <= 0) { s.parts.splice(i, 1); continue; } if (p.out) p.r += p.out * DT; else p.r = Math.max(4, p.r - 95 * DT);
      g.globalAlpha = Math.min(1, p.life * 2); R(g, Math.round(cx + Math.cos(p.a) * p.r), Math.round(cy + Math.sin(p.a) * p.r * 0.8), 2, 2, ['#ffffff', '#ffe98a', '#9fd8ff'][i % 3]); } g.globalAlpha = 1;
    const im = sprite(s.show === 'to' ? s.to : s.from, false, s.m.shiny); if (ok(im)) { hiSprite(im, 112, 14, 96, 96); if (s.white > 0.5) hiSprite(whiteOf(im), 112, 14, 96, 96); }
    if (s.flash > 0) { g.globalAlpha = s.flash; R(g, 0, 0, W, 134, '#ffffff'); g.globalAlpha = 1; } }

  function* choose() { const M = B.me, m = M.mon; let sel = B.lastAct === 1 && !(B.lastIt && B.lastIt.q > 0) ? 0 : B.lastAct || 0;   // la dernière action choisie ; si l'objet est épuisé, retour sur Attaque : on ne lance jamais une autre Ball sans le vouloir

    for (;;) { B.msg = { lines: wrap('Que doit faire ' + m.name + ' ?', 19), n: 99 };
      const a = yield* pick({ kind: 'act', sel, move: grid(4) }); sel = a;
      if (a === 0) { if (m.moves.every(v => v.pp <= 0)) { B.menu = null; return { k: 'move', mv: { n: 'Lutte', pp: 1 } }; }
        const cm = canMega(m) && !B.megaUsed, nm = m.moves.length; let i = B.lastMove || 0;
        for (;;) { i = yield* pick({ kind: 'moves', sel: i, mega: cm, move: cm ? function (d) { if (this.sel === 4) { if (d === 0) this.sel = 0; } else if (d === 3 && this.sel < 2) this.sel = 4; else grid(nm).call(this, d); } : grid(nm), back: true }); if (i !== 4) break; B.megaGo = !B.megaGo; sfx(B.megaGo ? 'statUp' : 'tick'); i = 4; }
        if (i >= 0) { B.menu = null; if (m.moves[i].pp <= 0) { yield* say("Il n'y a plus de PP pour cette attaque !"); continue; }
          if (CHOICE[m.item] && B.lock && m.moves[i].n !== B.lock && m.moves.some(v => v.n === B.lock)) { yield* say(m.name + ' est bloqué sur ' + B.lock + ' à cause de son ' + ITEM[m.item].n + ' !'); continue; }
          if (m.item === 'veste_combat' && MOVES[m.moves[i].n][1] === 'E') { yield* say('La Veste de Combat empêche les attaques de statut !'); continue; } B.lastMove = i; B.lastAct = 0; return { k: 'move', mv: m.moves[i], mega: cm && !!B.megaGo }; } B.megaGo = false; }
      else if (a === 1) { B.menu = null; const it = yield* bagScreen(true); if (it) { B.lastAct = 1; B.lastIt = it.it; return it; } }
      else if (a === 2) { B.menu = null; const i = yield* partyScreen('Choisis un Pokémon.', true, j => j === B.cur ? 'Il est déjà au combat !' : team[j].hp <= 0 ? 'Il est K.O. !' : null); if (i >= 0) { B.lastAct = 0; return { k: 'switch', i }; } }
      else { B.menu = null; B.lastAct = 3; return { k: 'run' }; } } }

  // un combat : contre un Pokémon sauvage (dex, shiny), ou contre un dresseur T = { name, team: [[dex, niveau, attaques]], money, lose, potion, spr }
  function* battle(dex, shiny, T, boss, X) { const foes = T ? T.team.map(([d, l, mv, o]) => { const m = mkMon(d, l); m.name = spec(d)[0].slice(0, 12);   /* chez un dresseur, le nom entier (Prédastérie) : la boîte de PV sait le serrer */ if (mv) m.moves = mv.map(n => ({ n, pp: MOVES[n][4] })); if (o && o.mega) m.megaFoe = true; if (o && o.ab) m.ab = o.ab; return m; }) : [boss ? bossMon(boss) : wildMon(dex, shiny, X)]; dexMark(foes[0].dex, 1); for (const m of foes.concat(team)) ab(m); let fi = 0, pots = T && T.potion || 0;
    const F = B.foe = side(foes[0], false), M = B.me = side(null, true); B.T = T || null; B.boss = boss || null; B.megaUsed = false; B.megaGo = false; B.foeMega = !!boss; wxSet((boss && boss.rain) || (T && T.rain) || (C.rainy && C.rainy()) ? 'rain' : null, 0); B.wBase = wxNow(); B.foes = T ? foes : null; B.turn = 0; B.bait = 1; B.slide = 0; B.heroX = 0; B.heroF = 0; B.heroShow = true; B.msg = { lines: [], n: 0 };
    function* foeIn(drag) { yield* say(drag ? F.mon.name + ' ennemi est traîné au combat !' : T.name + ' envoie ' + F.mon.name + ' !', 0.3); burst(FOE.cx, FOE.foot - 24, '#ffffff', 12); cry(F.mon.dex); yield* tween(0.3, k => { F.k = easeOut(k); F.white = 1 - k; }); F.white = 0; yield* tween(0.2, k => { F.boxK = k; }); F.in = true; yield* entries(); if (F.mon.megaFoe && !B.foeMega) { B.foeMega = true; yield* megaEvo(F); } }
    if (T) { F.k = 0; B.tr = { x: 0, on: true }; for (const m of foes) sprite(m.dex, false, false); yield* tween(0.9, k => { B.slide = easeOut(k); }); yield* say(T.name + ' veut se battre !'); yield* tween(0.4, k => { B.tr.x = 130 * ease(k); }); B.tr.on = false; yield* foeIn(); }
    else { yield* tween(0.9, k => { B.slide = easeOut(k); }); cry(F.mon.dex); yield* tween(0.2, k => { F.boxK = k; }); if (shiny) yield* shine(F); yield* say(boss ? F.mon.name + ' se dresse devant toi !' : F.mon.giant ? 'Un ' + F.mon.name + ' costaud sort des herbes !' : 'Un ' + F.mon.name + ' sauvage apparaît !'); if (shiny) yield* say(shiny === 2 ? 'Ses couleurs sont incroyables... C\'est un SUPER chromatique !' : 'Il scintille... C\'est un Pokémon chromatique !'); F.in = true; }
    if (B.rain) yield* say(boss ? 'Un déluge céleste s\'abat sur la grotte !' : 'Une pluie céleste tombe sur le terrain !', 0.3);
    yield* sendOut(team.findIndex(m => m.hp > 0), true);
    const prio = mv => !mv || mv.rech ? 0 : mv.potion ? 9 : (MOVES[mv.n][5] || {}).prio || 0;
    // ce que vaut une attaque de statut pour l'adversaire, et la puissance « utile » d'une attaque à règle spéciale
    const scE = ex => ex.up ? (F.mon.hp > F.mon.max * 0.5 && ex.up.some(([k, v]) => v > 0 && (F.st[k] | 0) < 2) ? 30 : 0) : ex.heal || ex.rest ? (F.mon.hp < F.mon.max * (ex.rest ? 0.3 : 0.45) ? 75 : 0) : ex.prot ? (F.protN ? 0 : 8) : ex.sw ? 0 : ex.wth ? (wxNow() === ex.wth ? 0 : 15) : ex.dn ? (ex.dn.some(([k]) => (M.st[k] | 0) > -2) ? 22 : 0) : ((M.st[ex.stat] | 0) > -2 ? 20 : 0);
    const scP = (pow, ex) => { ex = ex || {}; return ex.fx ? 55 : ex.fut ? (M.fut ? 0 : pow * 0.5) : (pow <= 1 && ex.vp ? 60 : pow) * (ex.hits ? (ex.hits[0] + ex.hits[1]) / 2 : 1) * (ex.chg || ex.rech ? 0.55 : 1); };
    // un Pokémon bloqué avant d'attaquer (sommeil, peur…) : sa préparation et sa fureur s'arrêtent
    const unlock = S => { if (S.chg) { S.chg = null; if (S.away) { S.away = false; S.hide = false; } } S.ramp = 0; S.rampMv = null; };
    /* après une attaque : l'éjection (Draco-Queue, Hurlement, Cyclone) et le retour (Demi-Tour, Change Éclair).
       Chez un dresseur, un autre de ses Pokémon encore debout prend la place ; un Pokémon sauvage est chassé et le combat s'arrête. */
    function* after(A, D) {
      if (D.out) { const loud = D.outLoud; D.out = D.outLoud = false;
        if (D.mon.hp > 0) {
          if (D.mon.ab === 'suction-cups') yield* say(abOf(D, 'il reste accroché au sol !'));
          else if (D.mine) { const L = team.map((m, j) => j).filter(j => j !== B.cur && team[j].hp > 0); if (!L.length) { if (loud) yield* say('Mais cela échoue !'); }
            else { yield* say(D.mon.name + ' est éjecté du combat !', 0.3); sfx('flee'); yield* tween(0.25, k => { M.dx = -70 * k; M.white = k; }); M.k = 0; M.dx = M.white = 0; yield* tween(0.15, k => { M.boxK = 1 - k; }); yield* sendOut(L[(rnd() * L.length) | 0]); M.swapped = true; } }
          else if (T) { const L = []; for (let j = fi + 1; j < foes.length; j++) if (foes[j].hp > 0) L.push(j); if (!L.length) { if (loud) yield* say('Mais cela échoue !'); }
            else { const j = L[(rnd() * L.length) | 0]; yield* say(who(F) + ' est éjecté du combat !', 0.3); sfx('flee'); yield* tween(0.25, k => { F.dx = 70 * k; F.white = k; }); F.k = 0; F.dx = F.white = 0; yield* tween(0.15, k => { F.boxK = 1 - k; }); [foes[fi], foes[j]] = [foes[j], foes[fi]]; dexMark(foes[fi].dex, 1); Object.assign(F, side(foes[fi], false)); F.k = 0; yield* foeIn(true); F.swapped = true; } }
          else if (boss) { if (loud) yield* say('Mais cela échoue !'); }
          else { yield* say(who(F) + ' est projeté au loin !', 0.3); sfx('flee'); yield* tween(0.3, k => { F.dx = 90 * k; F.white = k; }); F.k = 0; yield* say('Le combat est terminé.'); B.ended = 'fuite'; } } }
      if (A.pivot) { A.pivot = false; if (A.mine && !B.ended && A.mon.hp > 0 && D.mon.hp > 0 && team.some((m, j) => j !== B.cur && m.hp > 0)) { const i = yield* partyScreen('Qui envoyer à sa place ?', true, j => j === B.cur ? 'Il est déjà au combat !' : team[j].hp <= 0 ? 'Il est K.O. !' : null); if (i >= 0) { yield* recall(); yield* sendOut(i); M.swapped = true; } } } }
    // l'adversaire : un sauvage attaque au hasard ; un dresseur choisit l'attaque qui fera le plus mal, et soigne son dernier Pokémon s'il a une Potion
    const foeMove = () => { if (F.rech) return { rech: 1 }; if (F.chg) return F.chg.mv; if (F.ramp > 0 && F.rampMv) return F.rampMv; const f = F.mon, d = M.mon, l = f.moves.filter(v => v.pp > 0); if (!l.length) return { n: 'Lutte', pp: 1 }; if (!T && !boss) return l[(rnd() * l.length) | 0];
      if (pots > 0 && fi === foes.length - 1 && f.hp < f.max * 0.3) { pots--; return { potion: 60 }; }
      let best = l[0], bs = -1; for (const v of l) { const [ty, cat, pow, acc, , ex] = MOVES[v.n]; let sc = cat === 'E' ? (ex.ail ? (canSta(M, ex.ail) && !(ty === 'Électrik' && eff(ty, d.types) === 0) ? { SLP: 80, GEL: 80, PAR: 65, BRN: 60, PSN: 55, CNF: 50 }[ex.ail] * (acc || 100) / 100 * (d.hp > d.max / 3 ? 1 : 0.3) : 0) : scE(ex || {})) :   /* un statut vaut un bon coup, tant que la cible n'en a pas et n'est pas presque K.O. */ scP(pow, ex) * eff(ty, d.types) * (f.types.includes(ty) ? 1.5 : 1) * (acc || 100) / 100 * (cat === 'P' ? f.atk / d.def : f.spa / d.spd); sc *= 0.8 + rnd() * 0.4; if (sc > bs) { bs = sc; best = v; } } return best; };
    function* foeTurn(fm) { if (fm.rech) { F.rech = false; yield* say(who(F) + ' doit se reposer !'); } else if (fm.potion) { const f = F.mon, to = Math.min(f.max, f.hp + fm.potion); yield* say(T.name + ' utilise une Super Potion !', 0.4); f.hp = to; sfx('potion'); yield* hpTo(F, to); yield* say(f.name + ' ennemi récupère des PV.'); } else if (yield* canAct(F)) { yield* attack(F, M, fm); yield* after(F, M); } else unlock(F); }
    for (let tries = 0; ;) { const a = M.rech ? { k: 'move', rech: 1 } : M.chg ? { k: 'move', mv: M.chg.mv } : M.ramp > 0 && M.rampMv ? { k: 'move', mv: M.rampMv } : yield* choose();   /* repos, préparation ou fureur : pas de choix ce tour-ci */ let foeActs = true; B.turn++;
      if (a.k === 'run') { if (T) { foeActs = false; yield* say('On ne tourne pas le dos à un dresseur !'); } else { tries++; if (M.mon.ab === 'run-away' || spd(M) >= spd(F) || rnd() < 0.45 + 0.2 * tries) { sfx('flee'); yield* say('Tu prends la fuite !'); return 'fuite'; } yield* say('Impossible de fuir !'); } }
      else if (a.k === 'switch') { yield* recall(); yield* sendOut(a.i); }
      else if (a.k === 'item') { const m = team[a.t]; yield* say('Tu utilises ' + (a.it.g || 'une ') + a.it.n + '.', 0.4); const msg = applyItem(a.it, m); sfx('potion'); if (a.t === B.cur) yield* hpTo(M, m.hp); yield* say(msg); }
      else if (a.k === 'boost') { a.it.q--; yield* say('Tu utilises ' + (a.it.g || 'une ') + a.it.n + '.', 0.4); yield* shift(M, a.it.x, 2, true); }
      else if (a.k === 'bait') { a.it.q--; B.bait = a.it.bait; yield* say('Tu lances une ' + a.it.n + ' à ' + F.mon.name + '.', 0.4); yield* tween(0.5, k => { F.dy = -Math.abs(Math.sin(k * Math.PI * 2)) * 5; }); F.dy = 0; yield* say(F.mon.name + ' se régale ! Il sera plus facile à attraper.'); }
      else if (a.k === 'ball') { if (boss) { yield* say('Tu lances une ' + a.it.n + '...', 0.3); sfx('door'); yield* say("Son aura la repousse ! Impossible de le capturer... pour l'instant."); } else { a.it.q--; if (yield* throwBall(a.it)) return 'capture'; } }
      else { if (a.mega && canMega(M.mon)) { B.megaUsed = true; B.megaGo = false; yield* megaEvo(M); } const fm = foeMove(), first = prio(a.mv) !== prio(fm) ? prio(a.mv) > prio(fm) : spd(M) !== spd(F) ? spd(M) > spd(F) : rnd() < 0.5; foeActs = false;
        for (const [A, D, mv] of first ? [[M, F, a.mv], [F, M, fm]] : [[F, M, fm], [M, F, a.mv]]) { if (A.mon.hp <= 0 || A.swapped) continue;   /* un Pokémon qui vient d'arriver de force n'attaque pas ce tour-ci */ if (A === F) yield* foeTurn(mv); else if (a.rech) { M.rech = false; yield* say(who(M) + ' doit se reposer !'); } else if (yield* canAct(A)) { yield* attack(A, D, mv); yield* after(A, D); } else unlock(A); if (B.ended) break; const dK = D.mon.hp <= 0, aK = A.mon.hp <= 0; if (dK) yield* faint(D); if (aK) yield* faint(A); if (dK || aK) break; } }
      if (foeActs && F.mon.hp > 0) { yield* foeTurn(foeMove()); if (M.mon.hp <= 0) yield* faint(M); if (F.mon.hp <= 0) yield* faint(F); }
      if (B.ended) return B.ended;   // un Pokémon sauvage chassé par Draco-Queue, Hurlement ou Cyclone
      for (const S of [M, F]) { const m = S.mon; if (!m || m.hp <= 0) continue;   // fin du tour : Restes, Turbo
        if (m.item === 'restes' && m.hp < m.max) { m.hp = Math.min(m.max, m.hp + Math.max(1, m.max >> 4)); sfx('potion'); yield* hpTo(S, m.hp); yield* say(who(S) + ' récupère un peu de PV grâce aux Restes.'); }
        if (B.sand && !S.away && !sandSafe(m)) { sfx('hit'); yield* tween(0.3, q => { S.hide = ((q * 6) | 0) % 2 === 0; }); S.hide = false; m.hp = Math.max(0, m.hp - Math.max(1, m.max >> 4)); yield* hpTo(S, m.hp); yield* say(who(S) + ' est fouetté par la tempête de sable !'); if (m.hp <= 0) { yield* faint(S); continue; } yield* berry(S); }
        if (((B.rain && m.ab === 'rain-dish') || (B.snow && m.ab === 'ice-body')) && m.hp < m.max) { m.hp = Math.min(m.max, m.hp + Math.max(1, m.max >> 4)); sfx('potion'); yield* hpTo(S, m.hp); yield* say(abOf(S, 'il récupère un peu de PV !')); }
        if (B.sun && m.ab === 'solar-power') { sfx('hit'); m.hp = Math.max(0, m.hp - Math.max(1, m.max >> 3)); yield* hpTo(S, m.hp); yield* say(abOf(S, 'le soleil le fatigue !')); if (m.hp <= 0) { yield* faint(S); continue; } }
        if ((m.status === 'BRN' || m.status === 'PSN') && m.ab !== 'magic-guard') { const n = m.status === 'BRN' ? Math.max(1, m.max >> 4) : m.tox ? Math.max(1, Math.floor(m.max * Math.min(15, S.toxN = (S.toxN | 0) + 1) / 16)) : Math.max(1, m.max >> 3);
          sfx('hit'); yield* tween(0.3, q => { S.hide = ((q * 6) | 0) % 2 === 0; }); S.hide = false; m.hp = Math.max(0, m.hp - n); yield* hpTo(S, m.hp); yield* say(who(S) + (m.status === 'BRN' ? ' souffre de sa brûlure !' : ' souffre du poison !')); if (m.hp <= 0) { yield* faint(S); continue; } yield* berry(S); }
        if (S.trap > 0 && m.ab !== 'magic-guard') { sfx('hit'); yield* tween(0.3, q => { S.hide = ((q * 6) | 0) % 2 === 0; }); S.hide = false; m.hp = Math.max(0, m.hp - Math.max(1, m.max >> 3)); yield* hpTo(S, m.hp); yield* say(who(S) + ' est blessé par ' + S.trapN + ' !'); if (m.hp <= 0) { yield* faint(S); continue; } if (--S.trap === 0) yield* say(who(S) + ' est libéré de ' + S.trapN + ' !'); }
        if (S.fut && --S.fut.t <= 0) { const q = S.fut, e = eff(q.type, m.types), T_ = mid(S); S.fut = null; yield* say(who(S) + " subit l'attaque " + q.n + ' !', 0.3);
          if (e === 0) yield* say("Cela n'a aucun effet sur " + who(S) + '...'); else { const dmg = Math.max(1, Math.floor((Math.floor(Math.floor(2 * q.lv / 5 + 2) * q.pow * q.spa / (m.spd * stage(S.st.spd || 0))) / 50 + 2) * q.stab * e * (0.85 + rnd() * 0.15))); burst(T_.x, T_.y, TC[q.type], 14); sfx('hit'); B.shake = 0.2; yield* tween(0.4, k => { S.hide = ((k * 8) | 0) % 2 === 0; }); S.hide = false; m.hp = Math.max(0, m.hp - dmg); yield* hpTo(S, m.hp); if (e > 1) yield* say("C'est super efficace !"); else if (e < 1) yield* say("Ce n'est pas très efficace..."); if (m.hp <= 0) { yield* faint(S); continue; } } }
        if (m.ab === 'speed-boost' && (S.st.spe | 0) < 6) { S.st.spe = (S.st.spe | 0) + 1; sfx('statUp'); yield* say(abOf(S, 'sa Vitesse augmente !')); } }
      M.flinch = F.flinch = false; M.acted = F.acted = false; M.prot = F.prot = false; M.swapped = F.swapped = false;   // la peur et l'abri ne durent qu'un tour
      for (const S of [M, F]) if (S.away && S.mon.hp > 0) S.hide = true;   // toujours en l'air, sous terre ou sous l'eau
      if (B.wt > 0 && --B.wt === 0) { const k = wxNow(); wxSet(B.wBase, 0); if (k) yield* say(WX[k].off); if (B.wBase) yield* say(WX[B.wBase].back); }
      if (F.mon.hp <= 0) { if (!T && C.music) C.music.battle('victoire:sauvage');   /* un Pokémon sauvage battu : le petit air de victoire */ yield* gainExp();
        if (++fi < foes.length) { dexMark(foes[fi].dex, 1);
          if (M.mon.hp > 0 && team.some((m, j) => j !== B.cur && m.hp > 0)) { yield* say(T.name + ' va envoyer ' + foes[fi].name + ' !'); B.msg = { lines: wrap('Veux-tu changer de Pokémon ?', 26), n: 99 };
            const yn = yield* pick({ kind: 'yn', sel: 0, move: list(2), back: true }); B.menu = null;
            if (yn === 0) { const i = yield* partyScreen('Qui envoyer au combat ?', true, j => j === B.cur ? 'Il est déjà au combat !' : team[j].hp <= 0 ? 'Il est K.O. !' : null); if (i >= 0) { yield* recall(); yield* sendOut(i); } } }
          Object.assign(F, side(foes[fi], false)); F.k = 0; yield* foeIn(); }
        else { if (T) { B.tr.on = true; yield* tween(0.4, k => { B.tr.x = 130 * (1 - ease(k)); }); if (C.music) C.music.battle('victoire'); yield* say('Tu as battu ' + T.name + ' !'); if (T.lose) yield* say(T.name + ' : ' + T.lose); C.money += T.money; yield* say('Tu gagnes ' + T.money + ' ₽ !'); } return 'victoire'; } }
      if (M.mon.hp <= 0) { if (team.every(m => m.hp <= 0)) { yield* say("Tu n'as plus de Pokémon en forme..."); if (T) yield* say(T.name + ' remporte le combat.'); yield* say('Tout devient blanc... Quand tu rouvres les yeux, tes Pokémon sont soignés.'); heal(); return 'ko'; }
        const i = yield* partyScreen('Qui envoyer au combat ?', false, j => team[j].hp <= 0 ? 'Il est K.O. !' : null); yield* sendOut(i); } } }
  // hors combat : les mêmes écrans, ouverts depuis le menu
  function* soloTeam() { let sel = 0; for (;;) { const j = yield* partyScreen('Ton équipe', true, null, 'Valide pour voir sa fiche.', sel); if (j < 0) return; sel = j; yield* ficheScreen(team[j], 'team'); } }
  /* ---------- la fiche d'un Pokémon : son image (chromatique ou non), son profil, son talent (à changer), son objet tenu (à donner ou reprendre), ses forces et ses attaques ---------- */
  const PAGES = ['Profil', 'Talent', 'Objet tenu', 'Statistiques', 'Attaques'];
  function* ficheScreen(m, from) { ab(m); cry(m.dex);
    const s = { kind: 'fiche', m, from, page: 3, _s: 0, back: true, get sel() { return this._s; }, set sel(v) { if (v >= 100) { this.page = v - 100; sfx('tick'); } else this._s = v; },
      move(d) { if (d === 1 || d === 2) { this.page = (this.page + (d === 2 ? 1 : PAGES.length - 1)) % PAGES.length; sfx('tick'); } else this._s = (this._s + (d === 0 ? 1 : 3)) % 4; } };
    for (;;) { const i = yield* pick(s, 'screen'); if (i < 0 || i === 3) { B.screen = null; return null; } if (i >= 100) continue;
      if (i === 0) { if (from === 'pc') { B.screen = null; return 'take'; } if (C.follow === m) { C.follow = null; sfx('door'); s.note = m.name + ' rentre se reposer.'; } else { C.follow = m; sfx('pop'); s.note = m.name + ' te suit !'; } }
      else if (i === 1) { const L = talents(m.dex); s.page = 1; if (!L.length) s.note = 'Les talents ne sont pas encore chargés.'; else if (L.length < 2) s.note = "Son espèce n'a qu'un seul talent."; else { m.ab = L[(L.indexOf(ab(m)) + 1) % L.length]; sfx('pop'); s.note = m.name + ' a maintenant le talent ' + tname(m.ab) + ' !'; } }
      else { yield* holdScreen(m); s.page = 2; } } }
  function* holdScreen(m) { const L = () => bag.filter(it => it.hold && it.q > 0), s = { kind: 'hold', m, sel: 0, top: 0, back: true, move(d) { list(L().length + 2).call(this, d); } };
    for (;;) { const items = L(), i = yield* pick(s, 'screen'); if (i < 0 || i === items.length + 1) return;
      if (i === items.length) { if (!m.item) { s.note = m.name + ' ne tient rien.'; continue; } give(m.item); s.note = 'Tu reprends : ' + ITEM[m.item].n + '.'; m.item = null; sfx('door'); continue; }
      const it = items[i]; if (m.item) give(m.item); it.q--; m.item = it.id; sfx('pop'); s.note = m.name + ' tient maintenant : ' + it.n + ' !'; for (let k = bag.length - 1; k >= 0; k--) if (bag[k].q <= 0) bag.splice(k, 1); s.sel = Math.min(s.sel, L().length + 1); } }
  // les options : volume des sons, vitesse du texte, et les touches (on valide une ligne, puis on appuie sur la touche voulue)
  const TEXT_V = [[0.5, 'Lente'], [1, 'Normale'], [2.2, 'Rapide']], textStep = d => { const i = Math.max(0, TEXT_V.findIndex(e => e[0] === OPT.text)); setOpt('text', TEXT_V[(i + d + 3) % 3][0]); sfx('tick'); };
  function* capture() { IN.key = null; B.capture = true; yield; while (!IN.key) yield; B.capture = false; const k = IN.key; IN.key = null; return k === 'Escape' ? null : k; }
  const volAt = (key, bx) => { const v = clamp(Math.round((bx - GX) / GW * 20) * 5, 0, 100); if (v !== OPT[key]) { setOpt(key, v); if (key === 'music') sfx('tick'); } };
  const volStep = (key, d) => { setOpt(key, clamp(OPT[key] + d, 0, 100)); sfx(key === 'sfx' ? 'pop' : 'tick'); };
  function* optScreen() { const N = KEY_ACTS.length + 5, s = { kind: 'opts', sel: 0, top: 0, back: true, move(d) { if (d === 0 || d === 3) list(N).call(this, d); else if (this.sel === 0) { setOpt('sfx', clamp(OPT.sfx + (d === 2 ? 5 : -5), 0, 100)); sfx('tick'); } else if (this.sel === 1) setOpt('music', clamp(OPT.music + (d === 2 ? 5 : -5), 0, 100)); else if (this.sel === 2) textStep(d === 2 ? 1 : -1); } };
    for (;;) { const i = yield* pick(s, 'screen'); if (i < 0 || i === N - 1) { B.screen = null; return; }
      if (i === 0) { setOpt('sfx', OPT.sfx >= 100 ? 0 : OPT.sfx + 5); sfx('pop'); } else if (i === 1) setOpt('music', OPT.music >= 100 ? 0 : OPT.music + 5); else if (i === 2) textStep(1);
      else if (i === N - 2) { KEYS.reset(); sfx('pop'); s.note = 'Les touches sont revenues comme au départ.'; }
      else { const [a, label] = KEY_ACTS[i - 3]; s.note = 'Touche ou bouton de la souris ? (Échap : annuler)'; const code = yield* capture();
        if (!code) s.note = 'Annulé : la touche ne change pas.'; else if (K_RESERVED.has(code)) s.note = 'Cette touche est réservée. Choisis-en une autre.';
        else { const other = KEYS.set(a, code), o = other && KEY_ACTS.find(e => e[0] === other); sfx('pop'); s.note = label + ' : touche ' + keyName(code) + '.' + (o ? ' ' + o[1] + ' prend ' + keyName(KEYS.bind[other]) + '.' : ''); } } } }
  /* ---------- les pages du menu : Pokédex, Boîte PC, Carte, Carte de dresseur ---------- */
  // le Pokédex retient ce qu'on a vu (1) et attrapé (2) là-haut ; ce qui est dans l'équipe ou la Boîte compte comme attrapé
  const DX = () => C.flags.dex || (C.flags.dex = {}), dexMark = (dex, v) => { const d = DX(); if ((d[dex] | 0) < v) d[dex] = v; }, dexState = dex => owned(dex) ? 2 : DX()[dex] | 0;
  // les couleurs rares déjà eues (1 : chromatique, 2 : super chromatique, 3 : les deux) ; on note à la capture, à l'évolution, et en regardant l'équipe et la Boîte
  const SH = () => C.flags.dexs || (C.flags.dexs = {}), shMark = (dex, sh) => { if (sh) { const d = SH(), b = sh === 2 ? 2 : 1; if (((d[dex] | 0) & b) === 0) d[dex] = (d[dex] | 0) | b; } }, shScan = () => { for (const m of team.concat(pc)) shMark(m.dex, m.shiny === 2 ? 2 : m.shiny ? 1 : 0); }, shCount = () => { let a = 0, b = 0; for (const k in SH()) { if (SH()[k] & 1) a++; if (SH()[k] & 2) b++; } return [a, b]; };
  const dexIds = () => [...new Set(Object.keys(DEX).concat(Object.keys(DX())).map(Number))].filter(d => spec(d)).sort((a, b) => a - b);
  // quelles CT un Pokémon peut apprendre : celles de ses types, les CT de type Normal, et celles des types voisins des siens
  const AFF = { Normal: ['Électrik', 'Spectre', 'Glace', 'Eau'], Feu: ['Sol', 'Dragon', 'Combat'], Eau: ['Glace', 'Sol'], Plante: ['Poison', 'Sol'], 'Électrik': ['Acier'], Glace: ['Eau'], Combat: ['Roche', 'Sol'], Poison: ['Ténèbres', 'Plante', 'Spectre'], Sol: ['Roche'], Vol: ['Acier', 'Insecte'],
    Psy: ['Fée', 'Spectre', 'Électrik'], Insecte: ['Vol', 'Poison', 'Plante'], Roche: ['Sol', 'Acier'], Spectre: ['Ténèbres', 'Poison', 'Psy'], Dragon: ['Feu', 'Eau', 'Électrik', 'Vol', 'Sol'], 'Ténèbres': ['Spectre', 'Poison'], Acier: ['Roche', 'Électrik'], 'Fée': ['Psy', 'Plante'] };
  const canTM = C.canTM = (dex, n) => { const t = MOVES[n][0], ty = (spec(dex) || [0, []])[1]; return t === 'Normal' || ty.includes(t) || ty.some(y => (AFF[y] || []).includes(t)); };
  function* dexScreen() { shScan(); const ids = dexIds(), s = { kind: 'dex', ids, sel: 0, top: 0, back: true, move: list(ids.length) };
    for (;;) { const i = yield* pick(s, 'screen'); if (i < 0) { B.screen = null; return; } const d = ids[i], st = dexState(d); if (!st) { s.note = 'Pokémon encore inconnu. Cherche-le dans les hautes herbes !'; continue; } cry(d);
      const mv = LEARN[d] && LEARN[d].length ? LEARN[d].map(([l, n]) => 'N.' + l + ' ' + short(n)) : spec(d)[5].map(n => short(n)), ct = TMS.filter(n => canTM(d, n)).map(n => 'CT ' + short(n));
      const p = { kind: 'dexinfo', dex: d, st, page: 0, off: 0, mv, ct, back: true, view: 0, sh: SH()[d] | 0, _s: 0, get sel() { return this._s; }, set sel(v) { if (v >= 100) { if (this.view !== v - 100) { this.view = v - 100; sfx('tick'); } } else this._s = v; }, move(k) { if (!this.page && (k === 0 || k === 3)) { this.view = (this.view + (k === 0 ? 1 : 2)) % 3; sfx('tick'); return; } const n = this.page === 1 ? mv.length : this.page === 2 ? ct.length : 0; if (k === 1 || k === 2) { this.page = (this.page + (k === 2 ? 1 : 2)) % 3; this.off = 0; sfx('tick'); } else this.off = clamp(this.off + (k === 0 ? 1 : -1), 0, Math.max(0, n - 6)); } };
      for (;;) { const r = yield* pick(p, 'screen'); if (r < 0) break; p.move(2); } } }
  function* pcScreen() { const s = { kind: 'pc', sel: 0, top: 0, back: true, move(d) { list(pc.length + 1).call(this, d); } };
    for (;;) { const i = yield* pick(s, 'screen'); if (i < 0) { B.screen = null; return; }
      if (i === 0) { if (team.length < 2) { s.note = 'Garde au moins un Pokémon avec toi.'; continue; } const j = yield* partyScreen('Qui déposer dans la Boîte ?', true); if (j >= 0) { const m = team.splice(j, 1)[0]; if (C.follow === m) C.follow = null; m.hp = m.max; pc.push(m); sfx('door'); s.note = m.name + ' part se reposer dans la Boîte.'; } continue; }
      const m = pc[i - 1]; if ((yield* ficheScreen(m, 'pc')) !== 'take') continue; if (team.length < 6) { pc.splice(i - 1, 1); team.push(m); sfx('pop'); s.note = m.name + ' est avec toi !'; s.sel = Math.min(s.sel, pc.length); }
      else { const j = yield* partyScreen('Équipe pleine : échanger qui ?', true); if (j >= 0) { const o = team[j]; if (C.follow === o) C.follow = null; team[j] = m; o.hp = o.max; pc[i - 1] = o; sfx('pop'); s.note = m.name + ' prend la place de ' + o.name + '.'; } } } }
  // la carte : on passe d'un lieu à l'autre, la carte glisse jusqu'à lui et son nom s'affiche dessous
  const PLACES = [['Tu es ici', 0, 0, 'Gauche / droite : autre lieu'], ['Aubenuée', 37.5, 31, 'Première des Îles Célestes.'], ['Centre Pokémon', 47.5, 23.5, 'Soins gratuits, jour et nuit'], ["Arène d'Aubenuée", 27.5, 23.5, "Champion : Max, l'amnésique."], ['Boutique', 47.5, 35, 'Balls, Potions, Baies et CT.'],
    ['Temple des Vents', 37.5, 12, 'Ses portes restent closes...'], ['Jardin des Nuées', 67.5, 30.5, 'Pokémon sauvages en liberté.'], ['Île de Cristal', 67.5, 10.5, "L'Antre de Cristal s'y cache."], ['Île des Foudres', 92, 12.5, "L'Arène de K6, sous l'orage."], ['Île des Brumes', 92, 29, "On y entend gronder l'eau."], ['Île-Cascade', 93, 45, "L'Arène de Toji, sous la pluie"], ["Îlot de l'Arrivée", 8.5, 30.5, "Là où le portail t'a déposé."], ['Îlot du Sud', 37.5, 49.5, 'Un coin tranquille, au sud.'], ['Prairie des Alizés', 127, 37, 'Hautes herbes à perte de vue.'], ['Halte des Alizés', 140, 30.5, 'Un Centre et une Boutique.'], ['Bois Murmure', 200, 42, 'Ici, les arbres racontent tout.'], ['Refuge du Bois', 199.5, 33, 'Un Centre et des nouilles.'], ['Mont Kiaï', 206, 21, 'Trois sceaux, trois épreuves.'], ['Dojo des Cieux', 208.5, 9, 'Champion : Kinku. Salue !']];
  function* mapScreen() { const n = PLACES.length, s = { kind: 'map', sel: 0, z: 1, ox: null, oy: null, back: true, move(d) { this.sel = (this.sel + (d === 0 || d === 2 ? 1 : n - 1)) % n; this.hand = false; sfx('tick'); } };
    for (;;) { const i = yield* pick(s, 'screen'); if (i < 0) { B.screen = null; return; } s.z = (s.z + 1) % 3; } }
  function* pageScreen(kind) { yield* pick({ kind, sel: 0, back: true, move() { } }, 'screen'); B.screen = null; }
  function* soloBag() { let note = null, sel = 0; for (;;) { const a = yield* bagScreen(false, note, sel); if (!a) return; const m = team[a.t]; sel = a.i;
      if (a.k === 'candy') { const lv0 = m.lv, nm = m.name; a.it.q--; sfx('potion'); yield* addExp(m, a.it.candy === 'lv' ? (m.lv + 1) ** 3 - m.exp : a.it.candy, false); if (m.lvUp) { m.lvUp = 0; yield* evolve(m); if (C.music) C.music.battle(null); } B.msg = null;
        note = m.lv > lv0 ? m.name + ' est au niveau ' + m.lv + ' !' : nm + " gagne de l'Exp. !"; }
      else if (a.k === 'tm' && !canTM(m.dex, a.it.tm)) note = m.name + ' ne peut pas apprendre ' + a.it.tm + '.';
      else if (a.k === 'tm') { const n = a.it.tm; let i = m.moves.length < 4 ? m.moves.length : -1;
        if (i < 0) { i = yield* pick({ kind: 'forget', mon: m, nw: n, sel: 0, move: list(5), back: true }, 'screen'); B.screen = null; }
        if (i < 0 || i === 4) note = m.name + " n'apprend pas " + n + '.'; else { m.moves[i] = { n, pp: MOVES[n][4] }; sfx('heal'); note = m.name + ' apprend ' + n + ' !'; } }
      else { note = applyItem(a.it, m); sfx('potion'); } } }

  /* ---------- dessin ---------- */
  const drawSpr = (S) => { const im = S.mon ? spriteOf(S.mon, S.mine) : null, { cx, foot, s } = S.pos; if (!im || S.hide || S.k <= 0) return; if (!ok(im)) { disc(g, cx, foot - 16 * s, 10 * s, '#ffffff'); return; }
    const b = bbox(im), z = s * S.k, w = im.naturalWidth * z, h = im.naturalHeight * z, ft = S.mine ? Math.max(foot, 42 + (b.y1 - b.y0) * s) : foot, x = Math.round(cx - (b.x0 + b.x1) / 2 * z + S.dx), y = Math.round(ft - b.y1 * z + S.dy);
    g.save(); if (S.clip) { g.beginPath(); g.rect(0, 0, W, ft); g.clip(); } g.drawImage(im, x, y, w, h); if (S.white > 0) { g.globalAlpha = clamp(S.white); g.drawImage(whiteOf(im), x, y, w, h); } g.restore(); };
  const bar = (x, y, w, k) => { R(g, x - 1, y - 1, w + 2, 6, '#27254a'); R(g, x, y, w, 4, '#56607a'); const f = Math.round(w * clamp(k)); if (f > 0) { const c = k > 0.5 ? ['#58d080', '#a8f0b8'] : k > 0.2 ? ['#f0b828', '#ffe488'] : ['#f05848', '#ff9a90']; R(g, x, y, f, 4, c[0]); R(g, x, y, f, 1, c[1]); } };
  const stTag = (st, x, y) => { const t = STA[st]; if (!t) return; rbox(x, y, 28, 10, t[1]); text(g, t[0], x + 2, y - 1, '#ffffff'); };
  function hpBox(S, x, y) { const m = S.mon, mine = S.mine, w = 132, h = mine ? 40 : 28; x += Math.round((1 - S.boxK) * (mine ? 150 : -150));
    rbox(x, y + 2, w, h, 'rgba(16,26,64,.28)'); rbox(x, y, w, h, '#27356b'); rbox(x + 1, y + 1, w - 2, h - 2, '#f2d368'); rbox(x + 2, y + 2, w - 4, h - 4, '#fdf9ee');
    const lv = ((m.name.length + 4) * 8 > w - 8 ? 'N' : 'N.') + m.lv, pad = (m.name.length + lv.length) * 8 > w - 16 ? 4 : 7;   /* un nom très long (Primo-Kyogre) : le niveau perd son point */   /* un nom long (Méga-Latios) : on serre les marges */ text(g, m.name, x + pad, y + 3, '#303850'); if (m.shiny) star(x + pad + 2 + m.name.length * 8, y + 6, m.shiny === 2); text(g, lv, x + w - pad - lv.length * 8, y + 3, '#2c4a9a');
    rbox(x + 6, y + 15, 20, 10, '#3a4470'); text(g, 'P', x + 8, y + 14, '#ffd84a'); text(g, 'V', x + 16, y + 14, '#ffd84a'); bar(x + 30, y + 18, w - 40, S.hp / m.max); if (m.hp > 0 && (mine || !B.foeTip)) stTag(m.status, mine ? x + 7 : x + w - 32, mine ? y + 25 : y + h + 1);
    if (mine) { const t = Math.round(S.hp) + '/' + m.max; text(g, t, x + w - 8 - t.length * 8, y + 23, '#303850'); const a = m.lv ** 3, k = (m.exp - a) / ((m.lv + 1) ** 3 - a); R(g, x + 7, y + 35, w - 14, 2, '#b9c4dc'); R(g, x + 7, y + 35, Math.round((w - 14) * clamp(k)), 2, '#4a9bed'); } }
  function foeInfo(S, x, y) { const m = S.mon; if (!m) return; x += Math.round((1 - S.boxK) * (S.mine ? 150 : -150));
    const types = m.types || [], tw = types.map(t => t.length * 8 + 6), tal = m.ab ? tname(m.ab) : '', it = m.item && ITEM[m.item], st = !S.mine && m.hp > 0 && STA[m.status];
    const w = Math.min(200, Math.max(tw.reduce((a, v) => a + v + 3, 0) + (st ? 31 : 0), tal ? 65 + tal.length * 8 : 0, it ? 18 + it.n.length * 8 : 0) + 9), h = 17 + (tal ? 12 : 0) + (it ? 15 : 0);
    if (S.mine) { x += 132 - w; y -= h + 2; }   /* la mienne : au-dessus de ma barre, calée à droite */ rbox(x, y + 1, w, h, 'rgba(16,26,64,.25)'); rbox(x, y, w, h, '#27356b'); rbox(x + 1, y + 1, w - 2, h - 2, '#eef4fc');
    let px = x + 4; types.forEach((t, i) => { rbox(px, y + 3, tw[i], 12, '#27254a'); rbox(px + 1, y + 4, tw[i] - 2, 10, TC[t]); ctext(t, px, y + 3, tw[i], 12, LIGHT.includes(t) ? '#27254a' : '#ffffff'); px += tw[i] + 3; });
    if (st) stTag(m.status, px, y + 4);
    let ly = y + 17; if (tal) { text(g, 'Talent', x + 5, ly, '#7a88a8'); text(g, tal.slice(0, Math.floor((w - 65) / 8)), x + 61, ly, '#6a3ab8'); ly += 12; }
    if (it) { if (it.ic) g.drawImage(it.ic, x + 4, ly - 1); text(g, it.n.slice(0, Math.floor((w - 24) / 8)), x + 21, ly + 1, '#8a5a00'); } }
  const drawBall = b => { const x = Math.round(b.x + b.tilt * 5), y = Math.round(b.y); g.drawImage(b.ic, x - 8, y - 8); if (b.dark) { g.globalAlpha = 0.35; disc(g, x, y, 6, '#101a40'); g.globalAlpha = 1; } };
  function frame(title, right) { g.globalAlpha = 0.55; R(g, 0, 0, W, H, '#101a40'); g.globalAlpha = 1; const X = 34, Y = 6, w = 252, h = 168;
    rbox(X, Y, w, h, '#27356b'); rbox(X + 1, Y + 1, w - 2, h - 2, '#f2d368'); rbox(X + 2, Y + 2, w - 4, h - 4, '#fdf9ee'); R(g, X + 3, Y + 3, w - 6, 24, '#3f8fe8'); R(g, X + 3, Y + 3, w - 6, 1, '#8dcdfb'); R(g, X + 3, Y + 15, w - 6, 10, '#4a9bed'); R(g, X + 3, Y + 25, w - 6, 2, '#2c6fd0'); R(g, X + 3, Y + 27, w - 6, 1, '#f2d368');
    text(g, title, X + 10, Y + 8, '#ffffff', '#2456b0'); if (right) { const on = right.on, rw = right.t.length * 8 + 12, rx = X + w - 8 - rw; rbox(rx, Y + 7, rw, 16, on ? '#f8d038' : '#2456b0'); rbox(rx + 1, Y + 8, rw - 2, 14, on ? '#fff8dc' : '#3f8fe8'); text(g, right.t, rx + 6, Y + 9, on ? '#8a5a00' : '#ffffff'); hits.push([rx, Y + 7, rw, 16, right.i]); } }
  const row = (x, y, w, h, on) => { rbox(x, y, w, h, on ? '#c98a10' : '#9fc0ea'); rbox(x + 1, y + 1, w - 2, h - 2, on ? '#f8d038' : '#f6faff'); if (on) rbox(x + 2, y + 2, w - 4, h - 4, '#fff8dc'); };
  function drawParty(s) { frame(s.title, s.canBack ? { t: 'Retour', on: s.sel === team.length, i: team.length } : null);
    const d = s.drag && s.drag.on ? s.drag : null, ord = team.map((_, i) => i).filter(i => !d || i !== d.i).concat(d ? [d.i] : []);   // la ligne qu'on glisse est dessinée en dernier, par-dessus
    ord.forEach(i => { const m = team[i], y = !d ? 37 + i * 21 : i === d.i ? clamp(37 + i * 21 + d.dy, 33, 41 + (team.length - 1) * 21) : 37 + (i > d.i && i <= d.to ? i - 1 : i < d.i && i >= d.to ? i + 1 : i) * 21, on = s.sel === i || (d && d.i === i), ko = m.hp <= 0; if (d && d.i === i) { R(g, 42, y + 3, 240, 20, 'rgba(20,24,60,0.35)'); } row(40, y, 240, 20, on); if (B.cur === i && !B.solo) R(g, 41, y + 1, 3, 18, '#4a9bed'); if (B.solo && C.follow === m) { R(g, 41, y + 1, 3, 18, '#3fbf6a'); R(g, 222, y + 2, 5, 5, '#3fbf6a'); R(g, 223, y + 3, 3, 3, '#c8ffd8'); } const ic = m.shiny === 2 ? supIm(ico(m.dex), 'i' + m.dex) : ico(m.dex), up = on && Math.sin(time * 9) > 0 ? 1 : 0, fr = sprite(m.dex, false, m.shiny); g.globalAlpha = ko ? 0.45 : 1; if (ok(ic)) g.drawImage(ic, 44, y - 10 - up); else if (ic.complete && ok(fr)) g.drawImage(fr, 0, 0, fr.naturalWidth, fr.naturalHeight, 50, y - 4 - up, 28, 28); g.globalAlpha = 1;
      text(g, m.name, 86, y, ko ? '#8a8aa0' : '#303850'); if (m.shiny) star(88 + m.name.length * 8, y + 3, m.shiny === 2); const lv = 'N.' + m.lv; text(g, lv, 172, y, '#2c4a9a'); bar(88, y + 13, 86, m.hp / m.max); const t = ko ? 'K.O.' : m.hp + '/' + m.max; text(g, t, 274 - t.length * 8, y + 7, ko ? '#e8483c' : '#303850'); if (!ko) stTag(m.status, 180, y + 10); hits.push([40, y, 240, 20, i]); });
    for (let i = team.length; i < 6; i++) { const y = 37 + i * 21; rbox(40, y, 240, 20, '#dfe7f4'); rbox(41, y + 1, 238, 18, '#f3f6fb'); R(g, 150, y + 9, 20, 2, '#d3dcec'); }
    if (s.note) { rbox(40, 164 - 2, 240, 11, '#fff3c4'); text(g, s.note.slice(0, 29), 44, 162, '#8a5a00'); } else if (B.solo && team.length > 1) text(g, 'Glisse à la souris pour ranger.', 44, 161, '#9aa6c0'); }
  // liste à cinq lignes visibles qui défile (sac, boutique) : barre à droite, cliquable pour monter ou descendre
  function listRows(s, n, f) { s.listN = n; const top = s.top = clamp(s.top | 0, Math.max(0, s.sel - 4), Math.max(0, Math.min(s.sel, n - 5)));
    for (let i = top; i < Math.min(n, top + 5); i++) { const y = 38 + (i - top) * 20, on = s.sel === i; row(40, y, 230, 19, on); hits.push([40, y, 230, 19, i]); f(i, y, on); }
    if (n > 5) { rbox(274, 38, 6, 99, '#c8d6ee'); const th = Math.max(14, Math.round(99 * 5 / n)), ty = 38 + Math.round((99 - th) * top / (n - 5)); rbox(274, ty, 6, th, '#4a7fd8'); if (top > 0) hits.push([270, 36, 12, 50, top - 1, 1]); if (top + 5 < n) hits.push([270, 88, 12, 50, top + 5, 1]); } }
  const notes = (L, warm) => { rbox(40, 142, 240, 28, warm ? '#fff3c4' : '#e0ebfa'); L.slice(0, 2).forEach((l, i) => text(g, l, 46, 144 + i * 12, warm ? '#8a5a00' : '#303850')); };
  function drawBag(s) { frame('', null); const mo = C.money + ' ₽'; text(g, mo, 276 - mo.length * 8, 14, '#fff6c0', '#2456b0');
    { let x = 40; BAG_T.forEach((t, c) => { const on = c === s.cat, w = t.length * 8 + 5, y = on ? 11 : 14, h = on ? 22 : 17; rbox(x, y, w, h, on ? '#c98a10' : '#2456b0'); rbox(x + 1, y + 1, w - 2, h - 1, on ? '#fdf9ee' : '#3f8fe8'); text(g, t, x + 3, y + (on ? 5 : 3), on ? '#8a5a00' : '#ffffff'); hits.push([x, 9, w, 24, 100 + c, 1]); x += w + 2; }); }   // les onglets des poches
    listRows(s, s.L.length + 1, (i, y, on) => { const it = s.L[i]; if (!it) { text(g, 'Retour', 66, y + 3, on ? '#8a5a00' : '#303850'); return; }
      g.drawImage(it.ic, 46, y + 1); text(g, it.n, 68, y + 3, on ? '#8a5a00' : '#303850'); const q = it.tm ? 'CT' : 'x' + it.q; text(g, q, 262 - q.length * 8, y + 3, '#2c4a9a');
      const pc = catchPct(it); if (pc != null) { const t = pc + '%', w = t.length * 8 + 6, x = 254 - q.length * 8 - w; rbox(x, y + 3, w, 13, '#27254a'); rbox(x + 1, y + 4, w - 2, 11, pc >= 60 ? '#4caf50' : pc >= 25 ? '#f0a020' : '#e8483c'); text(g, t, x + 3, y + 4, '#ffffff'); } });   // la pastille : verte, orange ou rouge
    const it = s.L[s.sel], pc = catchPct(it); notes(wrap(s.note || (!s.L.length ? 'Cette poche est vide. Gauche et droite : changer de poche.' : pc != null ? 'Chance de capture : ' + pc + ' %. ' + (pc >= 100 ? 'Attrapé à coup sûr !' : 'Affaiblis-le ou endors-le pour monter.') : it ? it.d : 'Fermer le sac.'), 28), !!s.note); }
  function drawRelearn(s) { frame(s.mon.name.slice(0, 10) + ' se souvient', null);
    listRows(s, s.L.length + 1, (i, y, on) => { const c = on ? '#8a5a00' : '#303850'; if (i === s.L.length) { text(g, 'Retour', 46, y + 3, c); return; } const n = s.L[i], t = MOVES[n][0], tw = t.length * 8 + 6;
      text(g, n.slice(0, 18), 46, y + 3, c); rbox(266 - tw, y + 3, tw, 13, '#27254a'); rbox(267 - tw, y + 4, tw - 2, 11, TC[t]); ctext(t, 266 - tw, y + 3, tw, 13, LIGHT.includes(t) ? '#27254a' : '#ffffff'); });
    const n = s.L[s.sel]; if (!n) return notes(['Fermer.', 'Ses attaques ne changent pas.']); const [, cat, pw, ac, pp] = MOVES[n];
    notes([(cat === 'P' ? 'Physique' : cat === 'S' ? 'Spéciale' : 'Statut') + (pw ? ', puissance ' + pw : ''), (ac ? 'Précision ' + ac + ' %' : 'Ne rate jamais') + ', PP ' + pp]); }
  function drawSell(s) { frame('Revendeur', null); const mo = C.money + ' ₽'; text(g, mo, 276 - mo.length * 8, 14, '#fff6c0', '#2456b0'); const P = s.P, L = pc.filter(m => P.has(m)), tot = L.reduce((a, m) => a + monPrice(m), 0);
    listRows(s, pc.length + 2, (i, y, on) => { const c = on ? '#8a5a00' : '#303850';
      if (i === 0) { const t = 'Vendre la sélection'; text(g, t, 46, y + 3, L.length ? (s.ok ? '#c8202c' : c) : '#8a8aa0'); if (L.length) { const p = tot + ' ₽'; text(g, p, 264 - p.length * 8, y + 3, '#1f8a3a'); } return; }
      if (i === pc.length + 1) { text(g, 'Retour', 46, y + 3, c); return; }
      const m = pc[i - 1], ck = P.has(m), ic = m.shiny === 2 ? supIm(ico(m.dex), 'i' + m.dex) : ico(m.dex);
      rbox(44, y + 4, 11, 11, '#27254a'); rbox(45, y + 5, 9, 9, ck ? '#58c878' : '#ffffff'); if (ck) { R(g, 47, y + 9, 2, 2, '#ffffff'); R(g, 49, y + 10, 2, 2, '#ffffff'); R(g, 51, y + 7, 1, 3, '#ffffff'); R(g, 50, y + 9, 2, 1, '#ffffff'); }
      if (ok(ic)) g.drawImage(ic, 54, y - 11); text(g, m.name, 92, y + 3, c); if (m.shiny) star(94 + m.name.length * 8, y + 6, m.shiny === 2);
      const p = monPrice(m) + ' ₽'; text(g, p, 264 - p.length * 8, y + 3, '#2c4a9a'); });
    notes(s.note ? wrap(s.note, 28) : !pc.length ? ['Ta Boîte PC est vide.', "Ton équipe, je n'y touche pas !"] : s.sel === 0 ? ['Sélection : ' + L.length + ' Pokémon', 'Total : ' + tot + ' ₽'] : s.sel > pc.length ? ['Quitter le revendeur.', "Ton équipe, je n'y touche pas !"]
      : [pc[s.sel - 1].name + ' N.' + pc[s.sel - 1].lv + ' : ' + monPrice(pc[s.sel - 1]) + ' ₽', P.has(pc[s.sel - 1]) ? 'Valide : le retirer du lot.' : 'Valide : ajouter au lot.'], !!s.note); }
  function drawShop(s) { frame('', null); const mo = C.money + ' ₽'; text(g, mo, 276 - mo.length * 8, 14, '#fff6c0', '#2456b0'); const f = s.f, tw = 160;
    rbox(40, 11, tw, 18, '#2456b0'); rbox(41, 12, tw - 2, 16, '#fdf9ee'); if (f[3]) rbox(56, 14, tw - 32, 12, TC[f[3]]); const tc = f[3] ? (LIGHT.includes(f[3]) ? '#27254a' : '#ffffff') : '#8a5a00'; text(g, f[1], 40 + ((tw - f[1].length * 8) >> 1), 14, tc);
    for (let j = 0; j < 4; j++) { R(g, 45 + j, 19 - j, 1, 2 + j * 2, '#e8483c'); R(g, 40 + tw - 6 - j, 19 - j, 1, 2 + j * 2, '#e8483c'); } hits.push([40, 9, 22, 22, 100, 1], [40 + tw - 22, 9, 22, 22, 101, 1], [62, 9, tw - 44, 22, 0]);   // les flèches changent de filtre, le nom ouvre la grille
    listRows(s, s.L.length + 2, (i, y, on) => { if (!i) { for (let k = 0; k < 3; k++) R(g, 48 + k * 2, y + 5 + k * 3, 10 - k * 4, 2, '#4a7fd8'); text(g, 'Choisir un filtre...', 68, y + 3, on ? '#8a5a00' : '#2c4a9a'); return; } const id = s.L[i - 1], it = ITEM[id]; if (!it) { text(g, 'Retour', 68, y + 3, on ? '#8a5a00' : '#303850'); return; }
      const own = it.tm && has(id), p = own ? 'acquise' : it.price + ' ₽'; g.drawImage(it.ic, 46, y + 1); text(g, it.n.slice(0, 24 - p.length), 68, y + 3, own ? '#8a8aa0' : on ? '#8a5a00' : '#303850'); text(g, p, 264 - p.length * 8, y + 3, own ? '#8a8aa0' : C.money < it.price ? '#e8483c' : '#2c4a9a'); });
    const id = s.L[s.sel - 1], it = ITEM[id], own = bag.find(b => b.id === id); let L = null;
    if (it) { const w = wrap(it.hold && it.hd && !it.heal ? it.hd : it.d, 28); L = w.length > 1 ? w : [w[0], 'Dans ton sac : x' + (own ? own.q : 0)]; if (it.tm) { const T = teamCan(it.tm), kn = team.some(m => m.moves.some(v => v.n === it.tm)); L = [it.d, T.length ? ('Pour ' + T.map(m => m.name).join(', ')).slice(0, 28) : kn ? 'Déjà connue dans ton équipe.' : 'Personne dans ton équipe.']; } }
    notes(s.note ? wrap(s.note, 28) : L || (s.sel ? ['Quitter la boutique.'] : [s.L.length + ' articles dans ce filtre.', 'Gauche / droite : en changer.']), !!s.note); }
  // la grille des filtres : trois colonnes, la couleur du type quand c'en est un
  function drawFilt(s) { frame('Quel filtre ?', { t: 'Retour', on: false, i: -1 }); s.FL.forEach((f, i) => { const x = 40 + (i % 3) * 80, y = 36 + ((i / 3) | 0) * 15, on = s.sel === i, t = f[3]; rbox(x, y, 78, 14, on ? '#c98a10' : '#27254a'); rbox(x + (on ? 2 : 1), y + (on ? 2 : 1), on ? 74 : 76, on ? 10 : 12, t ? TC[t] : on ? '#fff8dc' : '#f6faff');
      ctext(f[0], x, y, 78, 14, t ? (LIGHT.includes(t) ? '#27254a' : '#ffffff') : s.N[i] ? on ? '#8a5a00' : '#303850' : '#9aa4bc'); hits.push([x, y, 78, 14, i]); }); }

  // une jauge de volume : bouton −, barre graduée qu'on clique ou fait glisser, bouton +, et le pourcentage
  const GX = 120, GW = 84;
  const gauge = (s, key, y, on) => { const v = OPT[key], k = v / 100, fill = Math.round(GW * k), cy = y + 6;
    for (const [bx, t] of [[GX - 16, '-'], [GX + GW + 4, '+']]) { rbox(bx, y + 3, 12, 13, on ? '#c98a10' : '#7d8cae'); rbox(bx + 1, y + 4, 10, 11, on ? '#fff3c4' : '#eef4fc'); R(g, bx + 3, y + 9, 6, 2, '#303850'); if (t === '+') R(g, bx + 5, y + 7, 2, 6, '#303850'); }
    rbox(GX - 1, cy, GW + 2, 8, '#27254a'); R(g, GX, cy + 1, GW, 6, '#c8d2e4'); R(g, GX, cy + 1, GW, 1, '#a8b4cc');
    if (fill > 0) { R(g, GX, cy + 1, fill, 6, key === 'music' ? '#4a9bed' : '#58c878'); R(g, GX, cy + 1, fill, 2, key === 'music' ? '#8dcdfb' : '#a8f0b8'); }
    for (let t = 1; t < 4; t++) R(g, GX + Math.round(GW * t / 4), cy + 5, 1, 2, '#7d8cae');
    const kx = GX + fill - 3; rbox(kx, y + 2, 7, 15, '#27254a'); rbox(kx + 1, y + 3, 5, 13, on ? '#f8d038' : '#ffffff'); R(g, kx + 2, y + 5, 3, 1, on ? '#fff8dc' : '#e6eef8');
    const t = v + ' %'; text(g, t, 266 - t.length * 8, y + 5, '#2c4a9a'); (s.gauges || (s.gauges = {}))[key] = y; };
  function drawOpts(s) { frame('Options', null); const N = KEY_ACTS.length + 5; s.gauges = {};
    listRows(s, N, (i, y, on) => { let l, v = ''; if (i === 0 || i === 1) { text(g, i ? 'Musique' : 'Sons', 46, y + 5, on ? '#8a5a00' : '#303850'); gauge(s, i ? 'music' : 'sfx', y, on); return; } else if (i === 2) { l = 'Vitesse du texte'; v = (TEXT_V.find(e => e[0] === OPT.text) || TEXT_V[1])[1]; } else if (i === N - 2) l = 'Touches par défaut'; else if (i === N - 1) l = 'Retour'; else { const a = KEY_ACTS[i - 3]; l = a[1]; v = B.capture && on ? '...' : keyName(KEYS.bind[a[0]]); }
      text(g, l, 46, y + 3, on ? '#8a5a00' : '#303850'); if (v) text(g, v, 264 - v.length * 8, y + 3, '#2c4a9a'); });
    notes(wrap(s.note || (s.sel < 3 ? (s.sel < 2 ? (C.seul ? 'Gauche / droite, ou glisse la jauge à la souris.' : 'Gauche / droite, ou la souris. Partagé avec le monde 3D.') : C.seul ? 'Gauche ou droite : régler.' : 'Gauche ou droite : régler. Réglage partagé avec le monde 3D.') : s.sel < N - 2 ? 'Valide, puis appuie sur la touche voulue. Flèches et Entrée marchent toujours.' : s.sel === N - 2 ? 'Remet toutes les touches comme au début du jeu.' : 'Fermer les options.'), 28), !!s.note); }
  const pill = (ty, x, y) => { rbox(x, y, 70, 15, '#27254a'); rbox(x + 1, y + 1, 68, 13, TC[ty]); const pale = LIGHT.includes(ty); ctext(ty, x, y, 70, 15, pale ? '#27254a' : '#ffffff', pale ? null : 'rgba(0,0,0,.4)'); };
  function drawForget(s) { frame('Oublier laquelle ?', null); const mv = s.mon.moves;
    for (let i = 0; i < 5; i++) { const y = 38 + i * 20, on = s.sel === i, v = mv[i]; row(40, y, 240, 19, on); hits.push([40, y, 240, 19, i]); if (!v) { text(g, 'Ne rien oublier', 46, y + 3, on ? '#8a5a00' : '#303850'); continue; }
      const d = MOVES[v.n], pw = d[2] ? 'P.' + d[2] : '-'; text(g, short(v.n), 46, y + 3, on ? '#8a5a00' : '#303850'); pill(d[0], 158, y + 2); text(g, pw, 274 - pw.length * 8, y + 3, '#2c4a9a'); }
    const d = MOVES[s.nw]; rbox(40, 142, 240, 28, '#fff3c4'); text(g, 'Nouvelle : ' + short(s.nw), 46, 144, '#8a5a00'); text(g, d[0] + (d[2] ? ' - puissance ' + d[2] : ' - effet'), 46, 156, '#8a5a00'); }
  const mball = (cx, cy) => { disc(g, cx, cy, 3, K); R(g, cx - 1, cy - 2, 3, 1, '#e8483c'); R(g, cx - 2, cy - 1, 5, 1, '#e8483c'); R(g, cx - 2, cy, 5, 1, K); R(g, cx - 2, cy + 1, 5, 1, '#ffffff'); R(g, cx - 1, cy + 2, 3, 1, '#dcdcec'); R(g, cx, cy, 1, 1, '#ffffff'); };
  const BACK = { t: 'Retour', on: false, i: -1 }, dexCount = () => { let seen = 0, got = 0; for (const d of dexIds()) { const st = dexState(d); if (st) seen++; if (st === 2) got++; } return [seen, got]; };
  function drawDex(s) { frame('Pokédex', BACK); const ids = s.ids, [seen, got] = dexCount();
    listRows(s, ids.length, (i, y, on) => { const d = ids[i], st = dexState(d); text(g, 'N.' + String(d).padStart(3, '0'), 46, y + 3, '#2c4a9a'); text(g, st ? spec(d)[0] : '- - - - -', 104, y + 3, st ? (on ? '#8a5a00' : '#303850') : '#9aa4bc'); const sh = SH()[d] | 0; if (sh & 1) star(232, y + 7, false); if (sh & 2) star(241, y + 7, true); if (st === 2) mball(258, y + 9); else if (st) text(g, 'vu', 246, y + 3, '#7a88a8'); });
    notes(s.note ? wrap(s.note, 28) : ['Vus : ' + seen + '   Attrapés : ' + got, '  Chroma : ' + shCount()[0] + '   Super : ' + shCount()[1]], !!s.note); if (!s.note) { star(48, 159, false); const x = 46 + (13 + String(shCount()[0]).length) * 8; star(x - 6, 159, true); } }
  const STAT_N = ['PV', 'Attaque', 'Défense', 'Att. Spé', 'Déf. Spé', 'Vitesse'];
  function drawDexInfo(p) { const d = spec(p.dex), got = p.st === 2, X = 124; frame('N.' + String(p.dex).padStart(3, '0') + ' ' + d[0], BACK);
    rbox(40, 36, 78, 102, '#9fc0ea'); rbox(41, 37, 76, 100, '#eef5ff'); { const v = p.view, no = v && !(p.sh & v), im = sprite(p.dex, false, v === 2 ? 2 : v === 1), im1 = v === 1 && !ok(im) ? sprite(p.dex, false, false) : im; hiSprite(no ? sombre(sprite(p.dex, false, false), p.dex) : im1, 43, 40, 72, 62); if (no) text(g, '?', 108, 40, '#7a88a8'); else if (v) star(109, 41, v === 2); } d[1].forEach((t, i) => pill(t, 44, 104 + i * 16));
    rbox(X - 3, 36, 160, 13, p.sel === 0 ? '#c8dcf8' : '#dfe9f8'); text(g, ['Forces', 'Attaques', 'CT compatibles'][p.page], X, 37, '#2c4a9a'); text(g, (p.page + 1) + '/3', 252, 37, '#7a88a8'); hits.push([X - 3, 36, 160, 13, 0]);
    if (!got) { text(g, 'Pas encore attrapé.', X, 60, '#303850'); text(g, 'Attrape-le pour', X, 80, '#7a88a8'); text(g, 'lire sa fiche.', X, 92, '#7a88a8'); }
    else if (p.page === 0) d[2].forEach((v, i) => { const y = 53 + i * 14, t = String(v); text(g, STAT_N[i], X, y, '#303850'); bar(X + 72, y + 3, 44, v / 150); text(g, t, 274 - t.length * 8, y, '#2c4a9a'); });
    else { const L = p.page === 1 ? p.mv : p.ct; if (!L.length) text(g, 'Aucune.', X, 56, '#7a88a8'); L.slice(p.off, p.off + 6).forEach((n, i) => text(g, n, X, 53 + i * 14, '#303850'));
      if (L.length > 6) { rbox(276, 53, 4, 82, '#c8d6ee'); const th = Math.max(10, Math.round(82 * 6 / L.length)); rbox(276, 53 + Math.round((82 - th) * p.off / (L.length - 6)), 4, th, '#4a7fd8'); } }
    notes(['', p.view && !(p.sh & p.view) ? (p.view === 2 ? 'Pas encore eu en super chroma' : 'Pas encore eu en chromatique') : got && p.page ? 'Haut / bas : faire défiler' : 'Gauche / droite : autre page'], false);
    let bx = 43; ['Normal', 'Chroma', 'Super chroma'].forEach((t, i) => { const w = t.length * 8 + (i ? 14 : 8), on = p.view === i, has = !i || (p.sh & i); rbox(bx, 143, w, 13, on ? '#c98a10' : '#7f9cc8'); rbox(bx + 1, 144, w - 2, 11, on ? '#fff8dc' : has ? '#ffffff' : '#d8e0ee'); if (i) star(bx + 4, 147, i === 2); text(g, t, bx + (i ? 11 : 4), 144, on ? '#8a5a00' : has ? '#303850' : '#9aa4bc'); hits.push([bx, 142, w, 14, 100 + i, 1]); bx += w + 3; }); }
  // la silhouette d'un Pokémon qu'on n'a pas encore eu dans cette couleur
  const ombres = {}, sombre = (im, d) => { if (ombres[d] || !ok(im)) return ombres[d] || im; const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#4a587c'; x.fillRect(0, 0, w, h); c.naturalWidth = w; c.naturalHeight = h; c.complete = true; return ombres[d] = c; };
  function drawPc(s) { frame('Boîte PC', BACK);
    listRows(s, pc.length + 1, (i, y, on) => { if (!i) { text(g, 'Déposer un Pokémon', 46, y + 3, on ? '#8a5a00' : '#303850'); return; } const m = pc[i - 1], ic = m.shiny === 2 ? supIm(ico(m.dex), 'i' + m.dex) : ico(m.dex); if (ok(ic)) g.drawImage(ic, 44, y - 11); text(g, m.name, 86, y + 3, on ? '#8a5a00' : '#303850'); if (m.shiny) star(88 + m.name.length * 8, y + 6, m.shiny === 2); const lv = 'N.' + m.lv; text(g, lv, 262 - lv.length * 8, y + 3, '#2c4a9a'); });
    notes(s.note ? wrap(s.note, 28) : [pc.length ? 'Valide : voir sa fiche.' : 'La Boîte est vide.', 'Équipe ' + team.length + '/6   Boîte ' + pc.length], !!s.note); }
  // la carte : la vraie image des îles, réduite en douceur et dessinée à la résolution de l'écran (C.hi), donc nette ; trois zooms, avec E ou la molette
  let MIPS = null; const mips = img => { if (MIPS && MIPS[0] === img) return MIPS; const half = a => { const [c, x] = C.mk(a.width >> 1, a.height >> 1); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, c.width, c.height); return c; }, b = half(img); return MIPS = [img, b, half(b)]; };
  const [mapOv, mo] = C.mk(236, 100), SKYC = '#a9d8fb';
  function drawMap(s) { frame('Carte des Îles', BACK); const mp = C.mapShot && C.mapShot(); rbox(40, 36, 240, 104, '#27356b'); R(g, 41, 37, 238, 102, SKYC); if (!mp) return;
    const VX = 42, VY = 38, VW = 236, VH = 100, SX = 16, SY = 64, WW = C.MW * 16 - 2 * SX, WH = 848, K = [VW / WW, 0.125, 0.25], pos = i => i ? [PLACES[i][1] * 16, PLACES[i][2] * 16] : mp.hero, here = pos(s.sel);
    if (s.k == null) s.k = K[s.z]; const k0 = s.k; s.k = Math.abs(K[s.z] - s.k) < 0.0008 ? K[s.z] : s.k + (K[s.z] - s.k) * Math.min(1, DT * 9); const k = s.k;
    if (k !== k0 && s.ox != null) { s.ox = (s.ox + VW / 2) * k / k0 - VW / 2; s.oy = (s.oy + VH / 2) * k / k0 - VH / 2; }   // le zoom garde le milieu de la vue
    const lim = (w, v) => w > v ? [0, w - v] : [(w - v) / 2, (w - v) / 2], [nX, maxX] = lim(WW * k, VW), [nY, maxY] = lim(WH * k, VH), go = (o, goal, a, b) => s.hand ? clamp(o, a, b) : o == null || Math.abs(goal - o) < 0.2 ? goal : clamp(o + (goal - o) * Math.min(1, DT * 7), a, b);
    s.ox = go(s.ox, clamp((here[0] - SX) * k - VW / 2, nX, maxX), nX, maxX); s.oy = go(s.oy, clamp((here[1] - SY) * k - VH / 2, nY, maxY), nY, maxY); const ox = s.ox, oy = s.oy; s.view = { VX, VY, VW, VH, nX, nY, maxX, maxY, at: null };
    const M3 = mips(mp.img), q0 = k * (C.scale ? C.scale() : 4), m = q0 > 0.55 ? 0 : q0 > 0.28 ? 1 : 2, im = M3[m], z = 1 / (1 << m), x0 = Math.max(0, SX + ox / k), y0 = Math.max(0, SY + oy / k), x1 = Math.min(mp.img.width, SX + (ox + VW) / k), y1 = Math.min(mp.img.height, SY + (oy + VH) / k);
    C.hi.push([im, x0 * z, y0 * z, (x1 - x0) * z, (y1 - y0) * z, VX + (x0 - SX) * k - ox, VY + (y0 - SY) * k - oy, (x1 - x0) * k, (y1 - y0) * k, 1]);
    const o = mo, at = p => [Math.round((p[0] - SX) * k - ox), Math.round((p[1] - SY) * k - oy)], inV = q => q[1] > 3 && q[1] < VH - 3 && q[0] > 3 && q[0] < VW - 3; s.view.at = p => { const q = at(p); return [q[0] + VX, q[1] + VY]; }; o.clearRect(0, 0, VW, VH);
    for (let i = 1; i < PLACES.length; i++) { const q = at(pos(i)); if (!inV(q)) continue; if (s.z) { disc(o, q[0], q[1], 2, '#27254a'); disc(o, q[0], q[1], 1, i === s.sel ? '#ffd84a' : '#ffffff'); } else { R(o, q[0] - 1, q[1] - 1, 3, 3, '#27254a'); P(o, q[0], q[1], i === s.sel ? '#ffd84a' : '#ffffff'); } }
    const hq = at(mp.hero), big = Math.sin(time * 7) > 0, hf = C.heroF && C.heroF[0][0]; if (inV(hq)) { if (hf && s.z) { o.globalAlpha = 0.35; R(o, hq[0] - 4, hq[1] + 1, 9, 2, '#16203f'); o.globalAlpha = 1; o.drawImage(hf, hq[0] - (hf.width >> 1), hq[1] + 2 - hf.height - (big ? 1 : 0)); } else { disc(o, hq[0], hq[1], big ? 4 : 3, '#27254a'); disc(o, hq[0], hq[1], big ? 3 : 2, '#e8483c'); P(o, hq[0] - 1, hq[1] - 1, '#ffffff'); } }
    if (s.sel) { const q = at(here), r = 6 + (big ? 1 : 0); for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2; P(o, q[0] + Math.round(Math.cos(an) * r), q[1] + Math.round(Math.sin(an) * r), a & 1 ? '#27254a' : '#ffd84a'); } }
    if (ox > nX + 0.5) triH(3, (VH >> 1) - 3, true, o); if (ox < maxX - 0.5) triH(VW - 7, (VH >> 1) - 3, false, o); if (oy > nY + 0.5) tri2(VW - 10, 3, true, o); if (oy < maxY - 0.5) tri2(VW - 10, VH - 8, false, o);
    C.hi.push([mapOv, 0, 0, VW, VH, VX, VY, VW, VH]);
    rbox(40, 142, 240, 28, '#e0ebfa'); text(g, PLACES[s.sel][0], 46, 144, '#2c4a9a'); text(g, s.sel ? PLACES[s.sel][3] : 'E ou molette : zoomer', 46, 156, '#303850'); const nb = (s.sel + 1) + '/' + PLACES.length; text(g, nb, 274 - nb.length * 8, 144, '#7a88a8'); }
  const triH = (x, y, left, o = g) => { for (let j = 0; j < 4; j++) { const h = left ? j * 2 + 1 : 7 - j * 2; R(o, x + j, y + ((7 - h) >> 1), 1, h, '#27254a'); } };
  const tri2 = (x, y, up, o = g) => { for (let j = 0; j < 4; j++) { const w = up ? j * 2 + 1 : 7 - j * 2; R(o, x + ((7 - w) >> 1), y + j, w, 1, '#27254a'); } };
  function drawCard() { frame('Carte de dresseur', BACK); const F = C.flags, [seen, got] = dexCount(), sh = team.concat(pc).filter(m => m.shiny).length;
    rbox(40, 36, 240, 102, '#27356b'); rbox(41, 37, 238, 100, '#4a9bed'); R(g, 42, 38, 236, 13, '#2c6fd0'); R(g, 42, 51, 236, 1, '#8dcdfb'); text(g, 'ÎLES CÉLESTES', 48, 39, '#ffffff', '#16306e'); if (C.heroName) text(g, C.heroName, 272 - C.heroName.length * 8, 39, '#fff6c0', '#16306e');
    rbox(46, 56, 58, 76, '#ffffff'); rbox(47, 57, 56, 74, '#dff0ff'); const hf = C.heroF && C.heroF[0][0]; if (hf) g.drawImage(hf, 0, 0, hf.width, hf.height, 75 - Math.round(hf.width * 1.5), 94 - Math.round(hf.height * 1.5), hf.width * 3, hf.height * 3);
    [['Argent', C.money + ' ₽'], ['Badges', (F.badge ? 1 : 0) + (F.badge2 ? 1 : 0) + (F.badge3 ? 1 : 0) + (F.badge4 ? 1 : 0) + ' / 8'], ['Dresseurs', String(Object.keys(F.t).length)], ['Pokédex', got + ' sur ' + seen + ' vus'], ['Chromatiques', String(sh)]].forEach(([a, b], i) => { const y = 57 + i * 15; text(g, a, 112, y, '#e6f4ff', '#2456b0'); text(g, b, 274 - b.length * 8, y, '#ffffff', '#2456b0'); });
    const BY = 77, BX = i => 174 + i * 15;   /* sur la ligne « Badges », du premier au dernier gagné */
    if (F.badge) { const x = BX(0); disc(g, x, BY, 6, '#27254a'); disc(g, x, BY, 5, '#f2b838'); disc(g, x, BY, 3, '#ffe07a'); P(g, x - 2, BY - 2, '#ffffff'); }
    if (F.badge2) { const x = BX(1); disc(g, x, BY, 6, '#27254a'); disc(g, x, BY, 5, '#ffd84a'); [[2, 2], [1, 2], [0, 4], [2, 2], [1, 2], [0, 1]].forEach(([a, w], j) => R(g, x - 2 + a, BY - 3 + j, w, 1, '#27254a')); }
    if (F.badge3) { const x = BX(2); disc(g, x, BY, 6, '#27254a'); disc(g, x, BY, 5, '#3f86d8'); disc(g, x, BY - 1, 3, '#6ab4f8'); [[2, 1], [2, 1], [1, 3], [0, 5], [0, 5], [1, 3]].forEach(([a, w], j) => R(g, x - 2 + a, BY - 3 + j, w, 1, '#ffffff')); }
    if (F.badge4) { const x = BX(3); disc(g, x, BY, 6, '#27254a'); disc(g, x, BY, 5, '#e8483c'); disc(g, x, BY - 1, 3, '#ff8a6a'); R(g, x - 3, BY - 2, 7, 4, '#fff6c0'); for (let i = 0; i < 3; i++) R(g, x - 1 + i * 2, BY - 2, 1, 2, '#c89a18'); R(g, x - 2, BY + 2, 5, 2, '#ffd84a'); }
    notes(F.badge4 ? ['Quatre badges, et le Kiaï !', 'La moitié du chemin est faite.'] : F.badge3 ? ['Souvenir, Déclic et Reflet !', 'Prochain défi : Kinku.'] : F.badge2 ? ['Badges Souvenir et Déclic !', 'Prochain défi : Toji.'] : F.badge ? ['Badge Souvenir obtenu !', 'Max a retrouvé un souvenir.'] : ['Aucun badge pour l\'instant.', 'Max attend dans son Arène.'], false); }
  /* le rectangle vraiment dessiné d'une image (sans le vide transparent autour), calculé une fois par image */
  const TRIM = new WeakMap(), trim = im => { let r = TRIM.get(im); if (r) return r; const W_ = im.naturalWidth || im.width, H_ = im.naturalHeight || im.height; r = [0, 0, W_, H_]; try { const c = document.createElement('canvas'); c.width = W_; c.height = H_; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, W_, H_).data; let x0 = W_, y0 = H_, x1 = -1, y1 = -1; for (let y = 0; y < H_; y++) for (let i = 0; i < W_; i++) if (d[(y * W_ + i) * 4 + 3] > 20) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (x1 >= x0) r = [x0, y0, x1 - x0 + 1, y1 - y0 + 1]; } catch (e) { } TRIM.set(im, r); return r; };
  /* la fiche, en plein écran : à gauche le Pokémon (nom, niveau, grande image, objet tenu) ; à droite des onglets et la page choisie
     (statistiques sur des lignes alternées, talent et son effet dessous) ; en bas les actions */
  const FT = [['#4caa58', '#2e7a3a'], ['#e0a020', '#9a6a08'], ['#e06890', '#a83a60'], ['#e04848', '#a02828'], ['#8a5ad8', '#5a34a0']];
  const tabIcon = (i, x, y, c, bg) => { if (i === 0) { R(g, x, y, 12, 10, c); R(g, x + 1, y + 1, 10, 8, bg); disc(g, x + 4, y + 4, 2, c); R(g, x + 7, y + 3, 3, 1, c); R(g, x + 7, y + 6, 3, 1, c); R(g, x + 2, y + 7, 4, 1, c); }
    else if (i === 1) { R(g, x + 5, y, 2, 10, c); R(g, x + 1, y + 4, 10, 2, c); R(g, x + 3, y + 2, 6, 6, c); P(g, x + 5, y + 4, bg); }
    else if (i === 2) { R(g, x + 4, y, 4, 1, c); R(g, x + 3, y + 1, 1, 2, c); R(g, x + 8, y + 1, 1, 2, c); R(g, x + 1, y + 3, 10, 7, c); R(g, x + 2, y + 5, 8, 1, bg); }
    else if (i === 3) { R(g, x + 1, y + 6, 2, 4, c); R(g, x + 5, y + 2, 2, 8, c); R(g, x + 9, y + 4, 2, 6, c); R(g, x, y + 9, 12, 1, c); }
    else { [[6, 0, 3], [4, 2, 3], [2, 4, 6], [5, 5, 3], [4, 7, 2], [3, 9, 1]].forEach(([u, v, w]) => R(g, x + u, y + v, w, 1, c)); R(g, x + 6, y + 1, 2, 1, c); R(g, x + 3, y + 8, 2, 1, c); } };
  function drawFiche(s) { const m = s.m, d = spec(m.dex), sh = m.shiny, X = 124, RW = 194;
    R(g, 0, 0, W, H, '#5b80d8');
    // le titre de la page, en haut
    R(g, 0, 0, W, 16, '#2c6fd0'); R(g, 0, 0, W, 1, '#8dcdfb'); R(g, 0, 8, W, 7, '#3f8fe8'); R(g, 0, 15, W, 1, '#16306e');
    text(g, PAGES[s.page].toUpperCase(), 6, 4, '#ffffff', '#16306e'); const pn = (s.page + 1) + '/' + PAGES.length; text(g, pn, 314 - pn.length * 8, 4, '#dceeff', '#16306e');
    // à gauche : le Pokémon
    R(g, 0, 16, 120, 148, '#dfe7f2'); for (let y = 18; y < 164; y += 3) R(g, 0, y, 120, 1, '#d2dcec'); R(g, 120, 16, 2, 148, '#27356b');
    rbox(3, 19, 114, 30, '#9a6a08'); rbox(4, 20, 112, 28, '#f8b838'); R(g, 5, 21, 110, 12, '#ffd060'); g.drawImage((ITEM.pokeball || {}).ic, 7, 20);
    text(g, m.name.slice(0, 11), 24, 23, '#ffffff', '#9a6a08'); R(g, 5, 34, 110, 13, '#fdf9ee'); text(g, 'N.' + m.lv, 10, 37, '#303850');
    if (sh) { star(98, 38, sh === 2); if (sh === 2) star(90, 38, true); }
    rbox(3, 51, 114, 78, sh === 2 ? '#b8141f' : sh ? '#d89818' : '#9fc0ea'); rbox(4, 52, 112, 76, sh === 2 ? '#eef3ff' : sh ? '#fff6d8' : '#f4f8ff'); for (let y = 54; y < 127; y += 4) R(g, 5, y, 110, 1, sh ? '#f6eac0' : '#e6eefa');
    hiSprite(sprite(m.dex, false, sh), 8, 54, 104, 72, Math.sin(time * 3) > 0.6 ? 1 : 0);
    const it = m.item && ITEM[m.item], oon = s.sel === 2; R(g, 3, 132, 114, 14, oon ? '#f8d038' : '#f8b838'); R(g, 3, 132, 114, 1, '#ffe08a'); text(g, 'Objet', 8, 135, '#7a4a00');
    R(g, 3, 146, 114, 17, '#fdf9ee'); R(g, 3, 162, 114, 1, '#c9d2e6'); if (it) { g.drawImage(it.ic, 6, 147); text(g, it.n.slice(0, 11), 23, 151, '#303850'); } else text(g, 'Aucun', 8, 151, '#303850'); hits.push([3, 132, 114, 31, 2]);
    // les onglets
    const tx0 = 134; R(g, X, 21, 4, 1, '#fdf9ee'); R(g, X + 1, 20, 3, 3, '#fdf9ee'); R(g, X + 2, 19, 2, 5, '#fdf9ee'); hits.push([X - 2, 17, 10, 16, 100 + (s.page + PAGES.length - 1) % PAGES.length, 1]);
    R(g, 310, 19, 2, 5, '#fdf9ee'); R(g, 310, 20, 3, 3, '#fdf9ee'); R(g, 310, 21, 4, 1, '#fdf9ee'); hits.push([306, 17, 12, 16, 100 + (s.page + 1) % PAGES.length, 1]);
    PAGES.forEach((p, i) => { const x = tx0 + i * 34, on = i === s.page, [c1, c2] = FT[i], y = on ? 17 : 19, h = on ? 17 : 14;
      rbox(x, y, 30, h, '#16306e'); rbox(x + 1, y + 1, 28, h - 1, on ? '#fdf9ee' : c1); if (!on) R(g, x + 2, y + 2, 26, 1, 'rgba(255,255,255,.35)'); tabIcon(i, x + 9, y + (on ? 4 : 3), on ? c1 : '#ffffff', on ? '#fdf9ee' : c1); hits.push([x, 17, 30, 17, 100 + i, 1]); });
    R(g, 122, 34, 198, 130, '#5b80d8');
    const lab = (t, x, y) => text(g, t, x, y, '#ffffff', '#27356b'), val = (t, y, col = '#303850', x0 = 196) => { rbox(x0, y, 316 - x0, 13, '#fdf9ee'); text(g, t, 312 - t.length * 8, y + 1, col); };
    const box = (y, h) => { rbox(X - 2, y, RW + 2, h, '#27356b'); rbox(X - 1, y + 1, RW, h - 2, '#fdf9ee'); }, para = (t, y, n) => wrap(t, 23).slice(0, n).forEach((l, i) => text(g, l, X + 3, y + i * 11, '#303850'));
    const stripe = (y, h, i) => R(g, 122, y, 198, h, i % 2 ? '#5b80d8' : '#6d90e2');
    if (s.page === 3) { const sup = sh === 2, vc = sup ? '#c8202c' : '#303850', pv = m.hp + '/' + m.max;
      lab('PV', X + 6, 37); if (sup) { star(X + 30, 38, true); text(g, 'x1,5', X + 40, 37, '#ffd0d0', '#27356b'); } val(pv, 36, vc, 196);
      R(g, 206, 51, 106, 6, '#27254a'); R(g, 207, 52, 104, 4, '#3a4058'); const r = m.hp / m.max, bw = Math.round(104 * r); R(g, 207, 52, bw, 4, r > 0.5 ? '#58d070' : r > 0.2 ? '#f8c038' : '#f05040'); R(g, 207, 52, bw, 1, r > 0.5 ? '#a8f0b8' : r > 0.2 ? '#ffe890' : '#ffa090');
      R(g, 197, 51, 8, 6, '#c8402c'); P(g, 199, 53, '#ffe0a0'); P(g, 201, 53, '#ffe0a0');
      [['Attaque', m.atk], ['Défense', m.def], ['Atq. Spé.', m.spa], ['Déf. Spé.', m.spd], ['Vitesse', m.spe]].forEach(([l, v], i) => { const y = 59 + i * 12; stripe(y, 12, i); lab(l, X + 6, y); const t = String(v); R(g, 236, y + 1, 76, 10, i % 2 ? '#f4eedc' : '#fdf9ee'); ctext(t, 236, y + 1, 76, 10, vc); });
      const a = ab(m), ton = s.sel === 1; R(g, 122, 119, 198, 15, '#27356b'); R(g, 123, 120, 66, 13, ton ? '#f8d038' : '#3f8fe8'); ctext('Talent', 123, 120, 66, 13, ton ? '#7a4a00' : '#ffffff', ton ? null : '#16306e');
      R(g, 190, 120, 129, 13, '#fdf9ee'); const tn = tname(a).slice(0, 15); ctext(tn, 190, 120, 129, 13, '#303850'); hits.push([122, 119, 198, 15, 1]);
      R(g, 122, 134, 198, 30, '#fdf9ee'); wrap(AB[a] || "Pas encore d'effet en combat dans les Îles Célestes.", 24).slice(0, 3).forEach((l, i) => text(g, l, X, 135 + i * 9, '#303850')); }
    else if (s.page === 0) { const nx = (m.lv + 1) ** 3, b0 = m.lv ** 3;
      [['Pokédex', 'N.' + String(m.dex).padStart(3, '0')], ['Espèce', d[0]], ['Type', ''], ['Niveau', String(m.lv)], ['Exp.', ''], ['Encore', m.lv >= 100 ? 'Maximum' : (nx - m.exp) + ' pts'], ['Couleurs', sh === 2 ? 'Super chroma' : sh ? 'Chromatique' : 'Normales'], ['Où', s.from === 'pc' ? 'Boîte PC' : C.follow === m ? 'Te suit' : 'Dans sa Ball']].forEach(([l, v], i) => {
        const y = 36 + i * 16; stripe(y, 16, i); lab(l, X + 4, y + 2); if (v) val(v.slice(0, 14), y + 1, i === 6 && sh ? (sh === 2 ? '#c8202c' : '#b07800') : '#303850'); });
      d[1].forEach((t, i) => { const w = 68, x = 316 - (d[1].length - i) * (w + 2); rbox(x, 69, w, 13, '#27254a'); rbox(x + 1, 70, w - 2, 11, TC[t]); const pale = LIGHT.includes(t), tt = t; ctext(tt, x, 69, w, 13, pale ? '#27254a' : '#ffffff'); });
      bar(200, 106, 112, m.lv >= 100 ? 1 : (m.exp - b0) / (nx - b0)); }
    else if (s.page === 1) { const a = ab(m), L = talents(m.dex), hid = a && hiddenT(m.dex, a), o = L.filter(t => t !== a);
      lab('Talent', X + 4, 38); val(tname(a).slice(0, 13), 37); if (hid) text(g, '(talent caché)', X + 4, 54, '#fff3c4', '#27356b');
      box(66, 56); para(AB[a] || "Pas encore d'effet en combat dans les Îles Célestes.", 70, 4);
      if (o.length) { lab('Autres talents', X + 4, 128); text(g, o.map(tname).join(', ').slice(0, 24), X, 142, '#e6f0ff', '#27356b'); } else text(g, 'Son seul talent.', X + 4, 134, '#e6f0ff', '#27356b');
      if (L.length > 1) text(g, 'Bouton Talent : changer', X, 152, '#dceeff', '#27356b'); }
    else if (s.page === 2) { lab('Objet tenu', X + 4, 38); if (it) { rbox(X - 2, 52, RW + 2, 20, '#fdf9ee'); g.drawImage(it.ic, X + 2, 54); text(g, it.n.slice(0, 20), X + 20, 56, '#2c4a9a'); box(76, 62); para(it.hd || it.d, 80, 5); }
      else { val('Aucun', 37); box(58, 40); para('Bouton Objet : donne-lui un objet de ton sac.', 62, 3); } }
    else m.moves.forEach((v, i) => { const mv = MOVES[v.n], y = 36 + i * 32, pp = v.pp + '/' + mv[4], t = mv[0], w = t.length * 8 + 8, pale = LIGHT.includes(t);
      stripe(y, 32, i); text(g, v.n.slice(0, 18), X + 4, y + 3, '#ffffff', '#27356b');
      rbox(X + 4, y + 16, w, 13, '#27254a'); rbox(X + 5, y + 17, w - 2, 11, TC[t]); ctext(t, X + 4, y + 16, w, 13, pale ? '#27254a' : '#ffffff');
      const cat = (mv[1] === 'P' ? 'Phys.' : mv[1] === 'S' ? 'Spé.' : 'Statut') + (mv[2] ? ' ' + mv[2] : ''); text(g, cat, X + w + 8, y + 17, '#e6f0ff', '#27356b'); const pw = pp.length * 8 + 6; R(g, 316 - pw, y + 3, pw, 12, '#fdf9ee'); text(g, pp, 313 - pp.length * 8, y + 3, '#303850');
      if (v.n.length <= 13) text(g, 'PP', 316 - pw - 20, y + 3, '#dceeff', '#27356b');
      // la précision : une petite cible et le pourcentage (« Sûr » : l'attaque ne rate jamais)
      { const ac = mv[3] ? mv[3] + '%' : 'Sûr', aw = ac.length * 8 + 6, end = X + w + 8 + cat.length * 8 + 3; let iw = 9, x0 = 316 - aw - iw; if (x0 < end) { iw = 0; x0 = 316 - aw; }
        rbox(x0, y + 16, aw + iw, 13, '#27254a'); rbox(x0 + 1, y + 17, aw + iw - 2, 11, '#e4f7ea');
        if (iw) { const cx = x0 + 3, cy = y + 20; R(g, cx + 1, cy, 3, 1, '#c8202c'); R(g, cx + 1, cy + 4, 3, 1, '#c8202c'); R(g, cx, cy + 1, 1, 3, '#c8202c'); R(g, cx + 4, cy + 1, 1, 3, '#c8202c'); R(g, cx + 2, cy + 2, 1, 1, '#c8202c'); }
        text(g, ac, x0 + iw + 3, y + 17, '#1f6a3a'); } });
    // les actions, en bas
    R(g, 0, 164, W, 16, '#27356b'); const acts = [s.from === 'pc' ? 'Prendre' : C.follow === m ? 'Rentrer' : 'Suivre', 'Talent', 'Objet', 'Retour'];
    acts.forEach((t, i) => { const x = 3 + i * 79, on = s.sel === i; rbox(x, 165, 77, 14, on ? '#c98a10' : '#16306e'); rbox(x + 1, 166, 75, 12, on ? '#f8d038' : '#3f8fe8'); ctext(t, x, 165, 77, 14, on ? '#7a4a00' : '#ffffff', on ? null : '#16306e'); hits.push([x, 165, 77, 14, i]); });
    if (s.page === 4 && s.tip != null && m.moves[s.tip] && !s.note) { const i = s.tip, n = m.moves[i].n; moveTip(n, 124, i < 2 ? 36 + (i + 1) * 32 : 36 + i * 32, 194, i < 2); }
    if (s.note) { const L = wrap(s.note, 23).slice(0, 3); rbox(X - 2, 118, RW + 2, 44, '#27254a'); rbox(X - 1, 119, RW, 42, '#fff3c4'); L.forEach((l, i) => text(g, l, X + 3, 124 + i * 12, '#8a5a00')); } }
  function drawHold(s) { const m = s.m, items = bag.filter(it => it.hold && it.q > 0), n = items.length + 2; frame('Objet de ' + m.name, null);
    listRows(s, n, (i, y, on) => { const c = on ? '#8a5a00' : '#303850'; if (i === items.length) { text(g, m.item ? "Reprendre l'objet" : 'Ne rien tenir', 46, y + 3, c); return; } if (i === n - 1) { text(g, 'Retour', 46, y + 3, c); return; } const it = items[i]; g.drawImage(it.ic, 46, y + 1); text(g, it.n, 68, y + 3, c); const q = 'x' + it.q; text(g, q, 262 - q.length * 8, y + 3, '#2c4a9a'); });
    const it = items[s.sel], cur = m.item && ITEM[m.item]; notes(s.note ? wrap(s.note, 28) : it ? wrap(it.hd || it.d, 28) : [cur ? 'Il tient : ' + cur.n : 'Il ne tient rien.', items.length ? '' : 'Marius vend des objets à tenir.'], !!s.note); }
  function drawGift(s) { frame('Le cadeau de ' + (s.who || 'Max'), null); const L = s.L;
    L.forEach((d, i) => { const x = 42 + i * 80, on = s.sel === i, D = spec(d); row(x, 38, 76, 100, on); hiSprite(sprite(on && s.ok === i ? MEGA[d].spr : d, false, false), x + 8, 40, 60, 52); text(g, D[0], x + ((76 - D[0].length * 8) >> 1), 94, on ? '#8a5a00' : '#303850'); D[1].forEach((t, j) => pill(t, x + 5, 107 + j * 15)); hits.push([x, 38, 76, 100, i]); });
    const d = L[s.sel]; notes(s.ok === s.sel ? ['Il devient ' + MEGA[d].n + ' !', "Valide encore pour l'avoir."] : [(s.who && s.who !== 'Max' ? 'Lequel choisis-tu ? Un seul !' : 'Lequel te suivra ? Un seul !'), 'Sa gemme : ' + MEGA[d].gem + '.'], s.ok === s.sel); }
  const drawScreen = s => (s.kind === 'evo' ? drawEvo : s.kind === 'gift' ? drawGift : s.kind === 'fiche' ? drawFiche : s.kind === 'hold' ? drawHold : s.kind === 'dex' ? drawDex : s.kind === 'dexinfo' ? drawDexInfo : s.kind === 'pc' ? drawPc : s.kind === 'map' ? drawMap : s.kind === 'card' ? drawCard : s.kind === 'bag' ? drawBag : s.kind === 'shop' ? drawShop : s.kind === 'filt' ? drawFilt : s.kind === 'sell' ? drawSell : s.kind === 'relearn' ? drawRelearn : s.kind === 'opts' ? drawOpts : s.kind === 'forget' ? drawForget : drawParty)(s);
  const HI = C.hi = [];   // images à poser par-dessus, à la pleine résolution de l'écran (jeu.js, present)
  const hiSprite = (im, x, y, w, h, up) => { if (!ok(im)) return; const [bx, by, bw, bh] = trim(im), k = Math.min(w / bw, h / bh), dw = bw * k, dh = bh * k; HI.push([im, bx, by, bw, bh, x + (w - dw) / 2, y + h - dh - (up || 0), dw, dh]); };
  function drawMsg() {
    R(g, 0, 134, W, 46, '#27356b'); box(g, 4, 136, 312, 42); const m = B.msg;
    if (m && !(B.menu && B.menu.kind === 'moves')) { let left = Math.floor(m.n); m.lines.forEach((l, i) => { if (left <= 0) return; text(g, l.slice(0, left), 12, 141 + i * 14, '#303850', '#c8d4e8'); left -= l.length; }); if (m.arrow && Math.sin(time * 8) > 0) for (let j = 0; j < 4; j++) R(g, 298 + j, 166 + j, 7 - j * 2, 1, '#e8483c'); } }
  function draw() { hits = []; HI.length = 0; if (!B) return; if (B.solo) { if (B.screen) drawScreen(B.screen); if (B.msg && (!B.screen || B.screen.kind === 'evo')) drawMsg(); return; }   /* hors combat, un bonbon peut faire monter de niveau et évoluer : il faut la boîte de texte */
    const sx = B.shake > 0 ? Math.round(Math.sin(time * 70) * 2) : 0; g.save(); g.translate(sx, 0);
    g.drawImage(bgNow(), 0, 0); const fx_ = Math.round(lerp(-90, FOE.cx, B.slide)), mx = Math.round(lerp(420, ME.cx, B.slide));
    plat(fx_, FOE.foot - 6, 56, 11); g.save(); g.translate(fx_ - FOE.cx, 0); drawSpr(B.foe); g.restore(); platF(fx_, FOE.foot - 6, 56, 11);
    { const sp = B.T && B.T.spr; if (B.tr && B.tr.on && sp && ok(sp.im)) g.drawImage(sp.im, sp.sx, sp.sy, 64, 64, Math.round(fx_ - 32 + B.tr.x), FOE.foot - 58, 64, 64); }   // le dresseur adverse, de face
    plat(mx, 127, 62, 12); if (B.heroShow) { const hf = heroFrames(); if (hf) g.drawImage(hf[B.heroF | 0], Math.round(mx - 35 + B.heroX), 53); } if (B.me.mon) drawSpr(B.me); platF(mx, 127, 62, 12);
    if (B.ball) drawBall(B.ball);
    for (const p of fx) { g.globalAlpha = clamp(p.life * 5); if (p.star) { const x = Math.round(p.x), y = Math.round(p.y); R(g, x - 2, y, 5, 1, p.col); R(g, x, y - 2, 1, 5, p.col); P(g, x, y, '#ffffff'); } else R(g, p.x, p.y, p.s, p.s, p.col); } g.globalAlpha = 1;
    if (B.rain) { g.globalAlpha = 0.24; R(g, 0, 0, W, 136, '#1c3a66'); g.globalAlpha = 0.85; for (let i = 0; i < 72; i++) { const y = ((hsh(i, 1, 430) * 150 + time * (170 + hsh(i, 2, 431) * 90)) % 150) - 8, x = Math.round((((hsh(i, 3, 432) * 380 - y * 0.35) % 380) + 380) % 380 - 30); R(g, x, Math.round(y), 1, 3, '#e4f4ff'); R(g, x - 1, Math.round(y) + 3, 1, 2, '#e4f4ff'); } g.globalAlpha = 1; }   // la pluie
    if (B.sun) { g.globalAlpha = 0.1 + 0.03 * Math.sin(time * 2); R(g, 0, 0, W, 136, '#ffd860'); g.globalAlpha = 0.13 + 0.05 * Math.sin(time * 1.3); g.fillStyle = '#fff6c0'; for (let k = 0; k < 4; k++) { const x = 306 - k * 66 + Math.sin(time * 0.5 + k) * 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 26, 0); g.lineTo(x - 92, 136); g.lineTo(x - 136, 136); g.fill(); } g.globalAlpha = 0.55; disc(g, 308, 4, 22 + Math.sin(time * 2) * 1.5, '#fff2a8'); g.globalAlpha = 0.9; disc(g, 308, 4, 14, '#fffbe0'); g.globalAlpha = 1; }   // le grand soleil : une lumière dorée et de grands rayons
    if (B.sand) { g.globalAlpha = 0.34; R(g, 0, 0, W, 136, '#b88a44'); g.globalAlpha = 0.16; for (let k = 0; k < 3; k++) { const y = 18 + k * 42 + Math.sin(time * 0.9 + k * 2) * 8; R(g, 0, Math.round(y), W, 14, '#e8cc88'); } g.globalAlpha = 0.9; for (let i = 0; i < 90; i++) { const x = ((hsh(i, 1, 440) * 380 + time * (230 + hsh(i, 2, 441) * 150)) % 380) - 30, y = Math.round((((hsh(i, 3, 442) * 150 + x * 0.14 + Math.sin(time * 3 + i) * 2) % 136) + 136) % 136), big = i % 5 === 0; R(g, Math.round(x), y, big ? 2 : 3 + (i % 4), big ? 2 : 1, i % 3 === 0 ? '#fff4c8' : i % 3 === 1 ? '#f0cc7c' : '#6e4a1c'); } g.globalAlpha = 1; }   // la tempête de sable : des grains qui filent de gauche à droite
    if (B.snow) { g.globalAlpha = 0.26; R(g, 0, 0, W, 136, '#7088ac'); g.globalAlpha = 0.95; for (let i = 0; i < 80; i++) { const y = ((hsh(i, 1, 450) * 150 + time * (20 + hsh(i, 2, 451) * 26)) % 150) - 8, x = Math.round((((hsh(i, 3, 452) * 340 + Math.sin(time * 1.3 + i * 1.7) * 7) % 340) + 340) % 340 - 10), s = i % 3 === 0 ? 1 : 2; R(g, x, Math.round(y), s, s, '#ffffff'); if (i % 9 === 0) { R(g, x - 1, Math.round(y) + 1, 4, 1, '#ffffff'); R(g, x + 1, Math.round(y) - 1, 1, 4, '#ffffff'); } } g.globalAlpha = 1; }   // la neige : des flocons lents qui se balancent
    if (B.flash > 0) { g.globalAlpha = 0.5; R(g, 0, 0, W, 136, '#ffffff'); g.globalAlpha = 1; }
    g.restore();
    if (B.foes) partyBalls(13, 40, B.foes);
    { const k = wxNow(), X = WX[k]; if (X && B.foe.boxK > 0) { const t = X.n + (B.wt > 0 ? ' ' + B.wt : ''), w = t.length * 8 + 8, x = 144; rbox(x, 3, w, 14, '#27254a'); rbox(x + 1, 4, w - 2, 12, X.c); text(g, t, x + 4, 4, '#ffffff'); B.wxBox = [x, 3, w, 14];   /* le panneau de météo : son nom et les tours restants ; la souris dessus explique ses effets */ } else B.wxBox = null; }
    if (B.foe.boxK > 0) { hpBox(B.foe, 8, 8); if (B.foeTip) foeInfo(B.foe, 8, 38); } if (B.me.mon && B.me.boxK > 0) { hpBox(B.me, 180, 90); if (B.meTip) foeInfo(B.me, 180, 90); }
    if (B.wxTip && B.wxBox && wxNow()) { const L = WX[wxNow()].d, tw = Math.max(...L.map(l => l.length)) * 8 + 10, th = L.length * 12 + 6, tx = Math.max(4, Math.min(B.wxBox[0], W - tw - 4)); rbox(tx, 20, tw, th, 'rgba(16,26,64,.25)'); rbox(tx, 19, tw, th, '#27356b'); rbox(tx + 1, 20, tw - 2, th - 2, '#eef4fc'); L.forEach((l, i) => text(g, l, tx + 5, 22 + i * 12, '#303850')); }
    drawMsg();
    const mn = B.menu;
    if (mn && mn.kind === 'act') { box(g, 172, 136, 144, 42); ['Attaque', 'Sac', 'Pokémon', 'Fuite'].forEach((s, i) => { const x = 190 + (i & 1) * 72, y = 141 + (i >> 1) * 14; if (mn.sel === i) tri(x - 9, y + 3); text(g, s, x, y, '#303850', '#c8d4e8'); hits.push([x - 12, y, 70, 14, i]); }); }
    if (mn && mn.kind === 'yn') { box(g, 244, 136, 72, 42); ['Oui', 'Non'].forEach((s, i) => { const x = 266, y = 141 + i * 14; if (mn.sel === i) tri(x - 9, y + 3); text(g, s, x, y, '#303850', '#c8d4e8'); hits.push([x - 12, y, 56, 14, i]); }); }
    if (mn && mn.kind === 'moves') { const mv = B.me.mon.moves; box(g, 4, 136, 236, 42); box(g, 242, 136, 74, 42);
      rbox(246, 164, 66, 10, '#9fc0ea'); rbox(247, 165, 64, 8, '#f6faff'); for (let j = 0; j < 3; j++) R(g, 252 - j, 167 + j, 1, 5 - j * 2, '#e8483c'); text(g, 'Retour', 257, 163, '#2c4a9a'); hits.push([244, 163, 70, 13, -1]);
      mv.forEach((v, i) => { const x = 18 + (i & 1) * 114, y = 141 + (i >> 1) * 14; if (mn.sel === i) tri(x - 9, y + 3); text(g, short(v.n), x, y, v.pp > 0 ? '#303850' : '#a0a0b8', '#c8d4e8'); hits.push([x - 12, y, 112, 14, i]); });
      if (B.tip != null && mv[B.tip]) moveTip(mv[B.tip].n, 4, 135, 236);
      if (mn.mega) { const on = !!B.megaGo, hot = mn.sel === 4, RB = ['#ff5a6a', '#ffb040', '#ffe860', '#6fe08a', '#5ac8ff', '#b07cff']; rbox(4, 118, 92, 17, hot ? '#f8d038' : '#27254a'); rbox(5, 119, 90, 15, '#27356b');
        if (on) for (let p = 0; p < 88; p++) R(g, 6 + p, 120, 1, 13, RB[(((p + time * 40) / 15) | 0) % 6]); else rbox(6, 120, 88, 13, hot ? '#4a66c0' : '#34448a'); g.drawImage(megaIcon, 8, 119); text(g, on ? 'MÉGA !' : 'MÉGA', 28, 121, '#ffffff', on ? '#27254a' : '#1c2450'); if (hot) tri(84, 123, '#ffffff'); hits.push([4, 118, 92, 17, 4]); }
      const v = mv[Math.min(mn.sel, mv.length - 1)], ty = MOVES[v.n][0]; pill(ty, 244, 137); const pp = 'PP ' + v.pp + '/' + MOVES[v.n][4]; text(g, pp, 247, 152, v.pp > 0 ? '#303850' : '#e8483c'); }
    if (B.screen) drawScreen(B.screen); }

  function update(dt, act) { DT = dt; time += dt; IN.act = act || IN.click; IN.click = false;
    for (let i = fx.length - 1; i >= 0; i--) { const p = fx[i]; p.x += p.vx * dt; p.y += p.vy * dt; if ((p.life -= dt) <= 0) fx.splice(i, 1); } if (B) { if (B.shake > 0) B.shake -= dt; if (B.flash > 0) B.flash -= dt; }
    if (script) { const r = script.next(); if (r.done) { for (const m of team.concat(pc)) { megaOff(m); m.busted = 0; } const cb = onEnd; script = null; B = null; onEnd = null; fx.length = 0; if (C.music) C.music.battle(null); cb && cb(r.value); } }
    IN.act = IN.back = false; IN.dir = null; }
  const begin = (gen, state, cb) => { B = state; onEnd = cb; IN.act = IN.back = IN.click = false; IN.dir = null; script = state.solo ? gen : (function* () { const r = yield* gen; if (r !== 'ko') yield* evolveAll(); return r; })(); script.next(); };
  return { team, bag, pc, heal, sprite, update, draw, get active() { return !!script; }, get full() { return !!B && !B.solo; }, get state() { return B; }, get choosing() { return !!(B && (B.screen || B.menu)); },
    options(cb) { begin(optScreen(), { solo: true, cur: -1 }, cb); }, dex(cb) { begin(dexScreen(), { solo: true, cur: -1 }, cb); }, pcBox(cb) { begin(pcScreen(), { solo: true, cur: -1 }, cb); }, map(cb) { begin(mapScreen(), { solo: true, cur: -1 }, cb); }, card(cb) { begin(pageScreen('card'), { solo: true, cur: -1 }, cb); },
    wheel(d) { const s = B && !B.capture && B.screen; if (!s) return; if (s.kind === 'map') { const z = clamp(s.z + (d === 0 ? -1 : 1), 0, 2); if (z !== s.z) { s.z = z; sfx('tick'); } return; } if (s.listN > 5) { const t = clamp((s.top | 0) + (d === 0 ? 1 : -1), 0, s.listN - 5), r = IN.mx >= 40 && IN.mx < 270 && IN.my >= 38 && IN.my < 138 ? Math.floor((IN.my - 38) / 20) : -1; if (t !== (s.top | 0)) sfx('tick'); s.top = t; s.sel = r >= 0 ? t + r : clamp(s.sel, t, t + 4); s.note = null; } else IN.dir = d; },   // la molette fait défiler les listes (boutique, sac, options, Pokédex, Boîte)
    get capturing() { return !!(B && B.capture); }, key(code) { IN.key = code; },
    hover(bx, by) { IN.mx = bx; IN.my = by; if (B) { B.tip = null; B.wxTip = !B.screen && !!B.wxBox && bx >= B.wxBox[0] && bx < B.wxBox[0] + B.wxBox[2] && by >= B.wxBox[1] && by < B.wxBox[1] + B.wxBox[3]; B.meTip = !B.screen && !!(B.me && B.me.mon) && bx >= 180 && bx < 312 && by >= 90 && by < 106;   /* la souris sur le NOM de mon Pokémon seulement (pas sur le Pokémon lui-même) : ses types, son talent, son objet */ B.foeTip = !B.meTip && !B.screen && ((bx >= 8 && bx < 140 && by >= 8 && by < 38) || (bx >= 180 && bx < 310 && by >= 10 && by < 100));   /* la souris sur la barre de PV ou sur l'adversaire : ses types, son talent, son objet */ const mm = B.menu; if (mm && mm.kind === 'moves' && !B.screen) for (let i = 0; i < 4; i++) { const x = 18 + (i & 1) * 114, y = 141 + (i >> 1) * 14; if (bx >= x - 12 && bx < x + 100 && by >= y && by < y + 14) B.tip = i; }
        const sc = B.screen; if (sc && sc.kind === 'fiche') { sc.tip = null; if (sc.page === 4 && bx >= 122 && bx < 320) for (let i = 0; i < sc.m.moves.length; i++) if (by >= 36 + i * 32 && by < 68 + i * 32) sc.tip = i; } }
      const m = B && !B.capture && (B.screen || B.menu); if (m) for (const [x, y, w, h, i, only] of hits) if (i >= 0 && !only && bx >= x && bx < x + w && by >= y && by < y + h) m.sel = i; },
    wildBase: dex => WILD_LV[dex] || 0,
    start(dex, cb, shiny, X) { if (C.music) C.music.battle(X && X.music || 'sauvage'); begin(battle(dex, shiny === 2 ? 2 : !!shiny, null, null, X), { cur: 0 }, cb); }, trainer(T, cb) { if (C.music) C.music.battle(T.music || 'dresseur'); begin(battle(0, false, T), { cur: 0 }, cb); },
    boss(b, cb) { if (C.music) C.music.battle(b.music || 'sauvage'); begin(battle(0, false, null, b), { cur: 0 }, cb); }, gift(L, cb, lv, who) { begin(giftScreen(L, lv, who), { solo: true, cur: -1 }, cb); }, megaOf: m => m.mega ? MEGA[m.mega.k || m.dex] : null, sell(cb) { begin(sellScreen(), { solo: true, cur: -1 }, cb); }, relearn(cb) { begin(relearnScreen(), { solo: true, cur: -1 }, cb); }, shop(kind, cb) { begin(shopScreen(kind), { solo: true, cur: -1 }, cb); }, give, preload(dex, shiny) { sprite(dex, false, shiny); sprite(dex, true, shiny); }, open(kind, cb) { begin(kind === 'bag' ? soloBag() : soloTeam(), { solo: true, cur: -1 }, cb); },
    dir(d) { IN.dir = d; }, back() { IN.back = true; },
    // glisser une ligne de l'écran Équipe (hors combat) : on appuie, on déplace, on lâche ; un simple clic valide comme avant
    press(bx, by) { const s = B && B.solo && !B.capture && B.screen;
      if (s && s.kind === 'opts' && s.gauges) for (const key of ['sfx', 'music']) { const y = s.gauges[key]; if (y == null || by < y || by >= y + 19) continue; s.sel = key === 'sfx' ? 0 : 1; s.note = null;
        if (bx >= GX - 16 && bx < GX - 3) { volStep(key, -5); return true; } if (bx >= GX + GW + 4 && bx < GX + GW + 17) { volStep(key, 5); return true; }
        if (bx >= GX - 4 && bx < GX + GW + 4) { s.slide = key; volAt(key, bx); return true; } }
      if (s && s.kind === 'map' && s.view) { const v = s.view; if (bx < v.VX || bx >= v.VX + v.VW || by < v.VY || by >= v.VY + v.VH) return false; s.pan = { x: bx, y: by, ox: s.ox, oy: s.oy, on: false }; return true; }
      if (!s || s.kind !== 'party') return false; for (let i = 0; i < team.length; i++) { const y = 37 + i * 21; if (bx >= 40 && bx < 280 && by >= y && by < y + 20) { s.drag = { i, to: i, y0: by, dy: 0, on: false }; s.sel = i; s.note = null; return true; } } return false; },
    dragMove(bx, by) { const s = B && B.screen, p = s && s.pan; if (s && s.slide) { volAt(s.slide, bx); return true; } if (p) { const dx = bx - p.x, dy = by - p.y; if (!p.on && Math.hypot(dx, dy) > 2) { p.on = true; s.hand = true; } if (p.on) { s.ox = clamp(p.ox - dx, s.view.nX, s.view.maxX); s.oy = clamp(p.oy - dy, s.view.nY, s.view.maxY); } return true; }
      const d = s && s.drag; if (!d) return false; d.dy = by - d.y0; if (!d.on && Math.abs(d.dy) > 3 && team.length > 1) { d.on = true; sfx('sel'); }
      if (d.on) { const cy = 47 + d.i * 21 + d.dy; let to = 0; for (let k = 0; k < team.length; k++) if (k !== d.i && 47 + k * 21 < cy) to++; if (to !== d.to) { d.to = to; sfx('tick'); } } return true; },
    release() { const s = B && B.screen, p = s && s.pan; if (s && s.slide) { if (s.slide === 'sfx') sfx('pop'); s.slide = null; return true; } if (p) { s.pan = null; if (!p.on && s.view && s.view.at) { let best = -1, bd = 7; for (let i = 1; i < PLACES.length; i++) { const q = s.view.at([PLACES[i][1] * 16, PLACES[i][2] * 16]), dd = Math.hypot(q[0] - p.x, q[1] - p.y); if (dd < bd) { bd = dd; best = i; } } if (best > 0 && best !== s.sel) { s.sel = best; sfx('tick'); } } return true; }
      const d = s && s.drag; if (!d) return false; s.drag = null; if (!d.on) { s.sel = d.i; IN.click = true; return true; }
      if (d.to !== d.i) { const [m] = team.splice(d.i, 1); team.splice(d.to, 0, m); s.sel = d.to; sfx('pop'); s.note = d.to === 0 ? m.name + ' passe en tête !' : m.name + ' : place ' + (d.to + 1) + '.'; if (C.onOrder) C.onOrder(); } return true; },
    click(bx, by) { if (B && B.capture) return true; if (this.press(bx, by)) return true; const m = B && (B.screen || B.menu); if (m) for (const [x, y, w, h, i, only] of hits) if (bx >= x && bx < x + w && by >= y && by < y + h) { if (i < 0) { IN.back = true; return true; } m.sel = i; m.note = null; if (!only) IN.click = true; return true; } if (m && m.back && B.screen && (bx < 34 || bx > 286 || by < 6 || by > 174)) { IN.back = true; return true; } return false; } };
};
