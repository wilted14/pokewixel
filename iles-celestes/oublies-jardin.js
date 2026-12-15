// Le Jardin Qui Attend : un lieu calme, tout en haut du Safari, gardé pour un futur Pokémon. Pour l'instant, personne : ni combat, ni énigme, ni capture (demandé le 2026-12-15). Décor : decor-jardin.js.
// Acquis : F.ou.jq (1 : déjà venu). Quand le Pokémon sera choisi : le poser en jardin.centre, à la place du coussin vide.
'use strict';
C.OubliJardin = K => {
  const { g, O, E, F } = K, { say, ask, persist, hero, held, R, disc, W, H } = g, jardin = O.jardinQ, saf = O.saf5, { halo } = C.ligue, { mod } = window.CZ.kitAntres, hash = C.hash, { sin, cos, PI, abs, round } = Math, T = () => g.T, RO = jardin.RO, est = (p, x, y) => p[0] === x && p[1] === y;
  let scene = false, arme = false, derR = null, nC = 0, nP = 0;
  const entre = () => { C.sfx('vent'); g.flash(0.8); arme = false; K.X.finSafari(); g.warp(...jardin.quai, 3); persist(); };

  function accueil() { scene = true; held.length = 0; F.ou = F.ou || { b: 0 }; F.ou.jq = 1; persist(); g.regarde({ x: jardin.centre[0] * 16 + 8, y: jardin.hautA }); let t = 0; g.cine(dt => { t += dt; if (t < 2.6) return false;
    K.X.puis(() => say(['Un arbre immense. Il perd ses fleurs depuis mille ans. Il lui en reste toujours autant.', 'Au milieu du lac, un coussin. Dessus : personne.', 'Ce jardin attend quelqu\'un. Ce n\'est pas toi. Il est trop poli pour le dire.'], null, () => { g.regarde(null); scene = false; })); return true; }); }

  function tick(dt, r) { if (scene) return true; if (r !== derR) { derR = r; arme = false; } if (r !== saf && r !== jardin) return false; if (r === jardin && !E().jq && hero.mv <= 0) { accueil(); return true; }
    const la = r === saf ? abs(hero.tx - saf.arche[0]) <= 1 && hero.ty === saf.arche[1] : est(jardin.rond, hero.tx, hero.ty); if (!la) { arme = true; return false; } if (!arme || hero.mv > 0) return false; arme = false; held.length = 0;
    if (r === saf) { ask(['(Une arche couverte de fleurs. Au milieu d\'un volcan. Les fleurs ne sont même pas tièdes.)', 'Si tu passes, ta visite du SAFARI est finie. Entrer ?'], null, ['Entrer !', 'Pas encore'], s => { if (!s) entre(); }); return true; }
    ask(['(Une grande fleur de pierre. Elle sent le Safari. Un peu le fromage, aussi.)', 'Repartir au DOMAINE ?'], null, ['Oui', 'Rester ici'], s => { if (s) return; C.sfx('vent'); g.flash(0.6); g.warp(...O.domaine.abs(14, 24), 0); arme = false; persist(); }); return true; }

  function act(fx, fy, r) { if (r !== jardin) return false; const ch = r.g(fx - r.x0, fy - r.y0);
    if (est(jardin.centre, fx, fy)) { say([['(Un coussin tout neuf. Personne ne s\'est jamais assis dessus.)', '(Il y a une étiquette : « RÉSERVÉ ». Le nom n\'est pas encore écrit.)'], ['(Tu regardes le coussin. Le coussin attend. Il fait ça très bien.)']][nC++ & 1]); return true; }
    if (jardin.toiles.some(p => est(p, fx, fy))) { say([['(Un chevalet. La toile est toute blanche.)', '(L\'artiste attend le modèle. Le modèle est en retard.)'], ['(Encore une toile blanche. Dans un musée, ça vaudrait très cher.)']][nP++ & 1]); return true; }
    if (abs(fx - jardin.tronc[0]) < 4 && abs(fy - jardin.tronc[1]) < 2) { say(['(L\'écorce est tiède. L\'arbre sent la confiture et les vacances.)']); return true; }
    if (ch === 'w') { say(['L\'eau est rose. Non, c\'est l\'arbre qui se regarde dedans. Il se trouve très bien.']); return true; } return false; }

  function dessin(c, cx, cy, rm, list, { devant, lum }) { if (rm !== jardin) return; const t = T(), X0 = rm.x0 * 16 - cx, Y0 = rm.y0 * 16 - cy;
    // les deux cascades : l'eau du lac tombe de l'île
    for (const i of [13, 34]) { let j = 48; while (rm.g(i, j) !== 'w') j--; const X = X0 + i * 16, Y = Y0 + (j + 1) * 16 - 3; if (X > -40 && X < W + 8 && Y < H && Y > -110) list.push({ by: -800, fn: () => { for (let y = 0; y < 104; y += 2) { const k = y < 60 ? 1 : 1 - (y - 60) / 44; c.globalAlpha = 0.92 * k; R(c, X + 1 - y * 0.02, Y + y, 30 + y * 0.04, 2, '#7cd8e4'); for (let q = 0; q < 6; q++) { const u = mod(y * 0.045 - t * 2.4 + hash(q, i, 3380) * 3, 1); if (u < 0.55) R(c, X + 2 + q * 5, Y + y, u < 0.25 ? 3 : 2, 2, u < 0.25 ? '#ffffff' : '#b8f0f4'); } } c.globalAlpha = 0.9; R(c, X + 1, Y - 1, 30, 2, '#ffffff'); for (let q = 0; q < 8; q++) { const u = mod(t * 0.7 + q / 8, 1); c.globalAlpha = (1 - u) * 0.5; disc(c, X + 16 + (hash(q, 1, 3381) - 0.5) * 36, Y + 88 - u * 22, 4 + u * 5, '#ffffff'); } c.globalAlpha = 1; } }); }
    // le coussin brille un peu : la place est prête
    { const [x, y] = jardin.centre, X = x * 16 + 8 - cx, Y = y * 16 + 4 - cy; if (X > -40 && X < W + 40 && Y > -40 && Y < H + 40) { list.push({ by: -700, fn: () => lum(0.1 + 0.05 * sin(t * 1.8), () => C.ell(c, X, Y + 6, 34, 20, '#ffe0a0')) }); list.push({ by: y * 16 + 12, fn: () => { for (let q = 0; q < 6; q++) { const u = mod(t * 0.28 + q / 6, 1); c.globalAlpha = sin(u * PI) * 0.9; R(c, X + cos(q * 2.3 + t * 0.5) * 13, Y + 4 - u * 30, 1, 2, q & 1 ? '#ffffff' : '#ffe07c'); } c.globalAlpha = 1; } }); } }
    // les pétales dans le vent
    devant(() => { for (let i = 0; i < 34; i++) { const f = 0.75 + i % 3 * 0.2, x = mod(hash(i, 1, 3382) * 420 - cx * f - t * (13 + i % 5 * 4) + sin(t * 1.2 + i) * 9, 350) - 15, y = mod(hash(i, 2, 3382) * 250 - cy * f + t * (9 + i % 4 * 4), 205) - 12, k = sin(t * 3.2 + i * 1.7); c.globalAlpha = 0.92; R(c, round(x), round(y), k > 0.3 ? 3 : 2, k > -0.3 ? 2 : 1, RO[3 + i % 3]); if (i % 3 === 0) R(c, round(x) + 1, round(y) + 1, 1, 1, RO[2]); } c.globalAlpha = 1; }); }

  return { tick, act, dessin, mus: r => r === jardin ? 'oublies:jardin' : null, scene: () => scene, test: { entre } };
};
