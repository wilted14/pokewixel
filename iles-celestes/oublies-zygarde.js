// Zygarde bien caché (post-game, demandé le 2026-12-15). Après la fin de l'histoire des Terres Oubliées, le Petit Noyau, un caillou vert avec un œil, joue à cache-cache dans cinq régions.
// On le trouve cinq fois (il dit toujours où aller ensuite, et un « froid / chaud » aide), puis il ouvre le très vieil arbre du Marais. Derrière : le Bois Sans Nom et la grotte, avec son labyrinthe et le combat (antres2.js). Décors : decor-zygarde.js.
// Acquis : F.ou.zg (0 à 5 : cachettes trouvées ; 6 : l'arbre est ouvert). Zygarde déjà capturé (F.zal[718]) : l'arbre est ouvert d'office.
'use strict';
C.OubliZygarde = K => {
  const { g, O, E, F, pass } = K, { burst, say, persist, hero, held, text, R, disc, ell, ease, clamp, W, H, solid, I } = g, { bois, arbre, marais } = O.zygarde, { halo } = C.ligue, { sin, cos, PI, floor, round, abs, hypot } = Math, T = () => g.T, hash = C.hash, mod = (v, m) => ((v % m) + m) % m;
  const Z = F.zal = F.zal || {}, NB = 5, N = () => E().zg | 0, pris = () => !!Z[718], ouvert = () => N() > NB || pris(), actif = () => K.fini() && !ouvert();
  C.zygOuvert = ouvert;
  // les cachettes : [le lieu, la case, ce qu'il dit quand on le trouve, son indice pour la suite]
  const CA = [['gare', 8, 9], ['savane', 50, 29], ['desert', 43, 39], ['volcan', 9, 24], ['domaine', 36, 32], ['marais', 12, 47]].map(([c, i, j]) => ({ c, r: O[c], p: O[c].abs(i, j) }));
  const INDICE = [null, 'Je file dans la SAVANE. Je monte dans une voiture qui ne roule plus. Vroum. Enfin non.', 'J\'ai soif ! Je file au DÉSERT. Il y a UN seul bassin. Je me mets juste au bord, au SUD.', 'J\'ai froid ! Je file au MONT BOUM. Je me colle à un tout petit volcan. Un bébé.', 'J\'ai chaud ! Je file au DOMAINE, là où les gens jettent des pièces dans l\'eau.', 'Viens chez moi ! Au fond du MARAIS, derrière le Dojo, il y a un TRÈS vieil arbre. Je t\'attends dessous.'];
  const TROUVE = [['(Un caillou vert. ... Il a un ŒIL. L\'œil te regarde. Puis il regarde ailleurs, l\'air de rien.)'], ['(Le caillou fait semblant de conduire. Il a mis sa ceinture.)'], ['(Le caillou a les pieds dans l\'eau. Il n\'a pas de pieds. Il a l\'air bien quand même.)'], ['(Le petit volcan a un ami. L\'ami est vert. L\'ami transpire.)'], ['(Un caillou vert compte les pièces de la fontaine. Il en est à six. Il recommence.)']];
  const DIT = [['TROUVÉ ?! Personne ne regarde JAMAIS les cailloux ! Moi, c\'est PETIT NOYAU.', 'On joue à CACHE-CACHE ? Je me cache, tu me trouves. CINQ fois. Si tu gagnes, je te montre ma maison. Elle est SECRÈTE.'], ['Encore toi ! Je n\'avais même pas démarré !'], ['Tu joues bien à ce jeu. Moi, je joue bien au caillou.'], ['Oh non ! Je faisais pourtant TRÈS bien le volcan !'], ['CINQ fois ! Tu as gagné ! Je n\'ai jamais perdu contre quelqu\'un qui a des jambes.']];
  const ecrit = v => { F.ou = F.ou || { b: 0 }; F.ou.zg = v; persist(); };
  let film = null;

  /* ---------- les cases, et l'arbre ---------- */
  const bloque = () => { CA.forEach((q, k) => { solid[I(...q.p)] = actif() && N() === k || film && film.k === k ? 1 : 0; }); arbre.ouvert = ouvert(); solid[I(...arbre.porte)] = ouvert() ? 0 : 1; };
  const PN = bois.abs(20, 13); bloque();
  const sync = () => { bloque(); solid[I(...PN)] = pris() ? 0 : 1; }; sync();
  pass('marais', [10, 46, 10, 46], ['secret', 17, 35, 3], { si: ouvert, non: ['(L\'arbre est fermé.)'] }); pass('secret', [17, 37, 18, 37], ['marais', 10, 47, 0]);
  for (const [i, j, id, q] of [[5, 27, 'hyperball', 10], [27, 26, 'superbonbon', 2], [11, 8, 'guerison', 3]]) { const p = bois.abs(i, j); if (solid[I(...p)]) console.error('objet caché mal placé', 'secret', i, j); else g.HID.push([...p, id, q]); }
  // une partie d'avant, rangée dans la grotte sans avoir fini l'histoire : on la repose devant l'ancienne entrée
  C.zygGarde = () => { if (E().o && (pris() || K.fini() && ouvert())) return false;   /* le chemin est ouvert pour de vrai */ g.warp(430, 51, 0); say(['(Tu ressors de la vieille grotte. Elle a l\'air de vouloir déménager. Elle fait ses cartons.)']); return true; };
  { const n = C.rooms.indexOf(C.antres.racines); if (F.ex && F.ex[n]) delete F.ex[n]; }

  /* ---------- trouvé ! il saute, il parle, puis il file comme une comète ---------- */
  function trouve(k) { held.length = 0; film = { k, t: 0, p: 0 }; C.sfx('pop'); burst(...CA[k].p, '#7cff6c', '#ffffff'); const n = k + 1;
    say(TROUVE[k], null, () => say(DIT[k], 'Petit Noyau', () => say(['Cachettes trouvées : ' + n + ' sur 5.' + (n === NB ? ' GAGNÉ !' : ''), INDICE[n]], 'Petit Noyau', () => { film.p = 1; film.t = 0; C.sfx('vent'); ecrit(n); C.sfx('note' + n); g.cine(dt => { film.t += dt; if (film.t < 1) return false; film = null; sync(); return true; }); }))); return true; }
  // l'arbre : il ouvre l'œil, puis la porte
  function ouvre() { held.length = 0; film = { k: 5, t: 0, p: 2 }; const s = { m: 0 };
    say(['Te voilà ! Regarde bien. C\'est mon moment préféré.', '(Petit Noyau frappe trois fois sur le tronc. Toc. Toc. TOC.)'], 'Petit Noyau', () => { g.regarde({ x: arbre.porte[0] * 16 + 8, y: arbre.porte[1] * 16 - 22 }); g.cine(dt => { film.t += dt; const t = film.t; if (t > 0.3 * (s.m + 1) && s.m < 3) { s.m++; C.sfx('tick'); g.quake(0.2); }
      if (t > 1.6 && s.m === 3) { s.m = 4; ecrit(NB + 1); bloque(); C.sfx('grand'); g.flash(0.6); g.quake(1.2); burst(...arbre.porte, '#7cff6c', '#e8ffd0'); } if (t > 2.6 && s.m === 4) { s.m = 5; C.sfx('pop'); } if (t < 3.6) return false; film = null; sync();
      K.X.puis(() => say(['(L\'arbre ouvre un œil. Vert. Puis il ouvre la bouche. Non. C\'est une PORTE.)', '(Petit Noyau a sauté dedans. Le passage sent la mousse et le secret.)'], null, () => g.regarde(null))); return true; }); }); return true; }

  /* ---------- le fil des images ---------- */
  const ici = r => { const k = N(); return actif() && k <= NB && CA[k].r === r ? CA[k] : null; };
  let avant = -1; function tick(dt, r) { if (r === bois && C.zygGarde()) return true; const v = (K.fini() ? 10 : 0) + N() + (pris() ? 100 : 0); if (v !== avant && !film) { avant = v; sync(); } return !!film; }
  function act(fx, fy, r) { const est = p => p[0] === fx && p[1] === fy;
    if (r === bois) { if (!pris() && est(PN)) { say([['Ma maison ! Zygarde, c\'est MOI. Enfin, un morceau. Les autres se sont perdus dedans.', 'Il fait tout noir. Retrouve les DIX cellules vertes, et je redeviens GRAND. Très grand.'], ['Personne n\'est jamais venu jusqu\'ici. Même les moustiques ne connaissent pas.', 'Un conseil ? Emporte de la GLACE. Je dis ça contre moi. Je suis honnête.']][(act.n = (act.n | 0) + 1) & 1 ? 0 : 1], 'Petit Noyau'); return true; } if (r.g(fx - r.x0, fy - r.y0) === 'w') { say(['Une mare toute noire. Dedans, des étoiles. Au-dessus, il n\'y en a pas.']); return true; } return false; }
    const q = ici(r); if (q && est(q.p)) return N() < NB ? trouve(N()) : ouvre();
    const d = N() && actif() ? CA[N() - 1] : null; if (d && d.r === r && est(d.p)) { say(['(Petit Noyau a laissé une flaque verte. Elle parle.)', '« ' + INDICE[N()] + ' »', 'Cachettes trouvées : ' + N() + ' sur 5.']); return true; }
    if (r === marais && !ouvert() && abs(fx - arbre.porte[0]) <= 1 && fy === arbre.porte[1]) { if (actif() && N() === NB) return ouvre(); say(['(Un TRÈS vieil arbre. Sur le tronc, un œil fermé est gravé dans l\'écorce.)', '(Tu frappes. Rien. Tu as l\'impression qu\'il fait semblant de dormir.)']); return true; }
    return false; }
  const mus = r => r === bois ? 'antre-racines' : null;

  /* ---------- le dessin ---------- */
  // Petit Noyau : o = l'œil ouvert (0 à 1), caillou = il se fait passer pour une pierre
  const noyau = (c, X, Y, o, t, caillou) => { const b = round(caillou ? 0 : abs(sin(t * 4)) * -2), y = Y + b, p = caillou ? ['#0c2c1c', '#2c6444', '#4c8c5c', '#84bc84'] : ['#0c3418', '#1c9040', '#3cd060', '#b0ffa0'];
    c.globalAlpha = 0.28; ell(c, X + 8, Y + 14, 7, 2.5, '#04140c'); c.globalAlpha = 1; ell(c, X + 8, y + 9, 7.5, 6, p[0]); ell(c, X + 8, y + 9, 6.5, 5, p[1]); ell(c, X + 7, y + 8, 5, 3.6, p[2]); R(c, X + 4, y + 5, 3, 1, p[3]); R(c, X + 3, y + 6, 1, 1, p[3]);
    if (o > 0.05) { const h = Math.max(1, round(7 * o)); R(c, X + 5, y + 8 - (h >> 1), 7, h, '#ffffff'); R(c, X + 6, y + 7 - (h >> 1), 5, 1, '#ffffff'); if (h > 3) { const u = clamp((hero.x - X0(X)) / 80 + 0.5) * 2 | 0; R(c, X + 6 + u, y + 6, 3, Math.min(4, h - 1), '#102c14'); R(c, X + 6 + u, y + 6, 1, 1, '#ffffff'); } } else R(c, X + 5, y + 8, 7, 1, p[0]);
    if (!caillou) { R(c, X + 7, y + 1, 1, 3, '#1c9040'); ell(c, X + 5, y + 1, 2.4, 1.3, '#7cf06c'); ell(c, X + 10, y, 2.4, 1.3, '#3cd060'); } };
  let camX = 0; const X0 = X => X + camX;
  const flaque = (c, X, Y, t) => { c.globalAlpha = 0.75; ell(c, X + 8, Y + 10, 7 + sin(t * 2) * 0.6, 3.4, '#1c9040'); ell(c, X + 7, Y + 9, 5, 2, '#7cf06c'); c.globalAlpha = 1; R(c, X + 5, Y + 8, 2, 1, '#ffffff'); halo(c, X + 8, Y + 9, 9, '#6cff5c', 0.12 + 0.05 * sin(t * 3)); };
  function dessin(c, cx, cy, rm, list, { devant, lum }) { const t = T(); camX = cx; const mets = (p, f, d = 15) => { const X = p[0] * 16 - cx, Y = p[1] * 16 - cy; if (X > -60 && X < W + 40 && Y > -60 && Y < H + 60) list.push({ by: p[1] * 16 + d, fn: () => f(X, Y) }); };
    const f = film && CA[film.k].r === rm ? film : null, q = f ? null : ici(rm);
    if (q) { const dort = N() < NB, u = mod(t + 1.2, 3.6), o = dort ? (u < 0.9 ? Math.min(1, u * 8, (0.9 - u) * 8) : 0) : 1; mets(q.p, (X, Y) => { noyau(c, X, Y, o, t, dort); if (dort) for (let s = 0; s < 3; s++) { const v = mod(t * 0.4 + s / 3, 1); c.globalAlpha = sin(v * PI) * 0.9; R(c, X + 3 + s * 4 + round(sin(t * 2 + s * 2) * 2), Y + 4 - v * 22, 1, 2, s & 1 ? '#e8ffd0' : '#7cff6c'); } c.globalAlpha = 1; }); }
    if (f) mets(CA[f.k].p, (X, Y) => { if (f.p === 0) { halo(c, X + 8, Y + 8, 14, '#6cff5c', 0.2); return noyau(c, X, Y, 1, t, false); }
      if (f.p === 1) { const u = ease(clamp(f.t)), x = X + u * u * 210, y = Y - u * 150 - sin(clamp(f.t * 3) * PI) * 10; for (let s = 9; s > 0; s--) { const v = Math.max(0, u - s * 0.025); halo(c, X + v * v * 210 + 8, Y - v * 150 + 8, 9 - s * 0.7, s & 1 ? '#7cff6c' : '#e8ffd0', 0.2); } return noyau(c, x, y, 1, t, false); }
      const v = clamp((f.t - 2.6) / 0.7), px = arbre.porte[0] * 16 - cx; if (v < 1) noyau(c, X + (px - X) * v, Y - 16 * v - sin(v * PI) * 16, 1, t, false); }, 17);
    const d = !f && N() && actif() ? CA[N() - 1] : null; if (d && d.r === rm) mets(d.p, (X, Y) => flaque(c, X, Y, t), 0);
    if (rm === marais && ouvert()) mets(arbre.porte, (X, Y) => { halo(c, X + 8, Y + 4, 13, '#6cff5c', 0.1 + 0.04 * sin(t * 2)); halo(c, X + 8, Y - 29, 8, '#a8ff8c', 0.12 + 0.05 * sin(t * 2.6)); for (let s = 0; s < 5; s++) { const u = mod(t * 0.35 + s / 5, 1); c.globalAlpha = sin(u * PI); R(c, X + 2 + s * 3 + sin(t + s) * 3, Y + 10 - u * 34, 1, 1, s & 1 ? '#e8ffd0' : '#7cff6c'); } c.globalAlpha = 1; }, 16);
    // froid, tiède, chaud : seulement quand la partie de cache-cache a commencé
    if (q && N() > 0 && N() < NB) { const l = hypot(hero.tx - q.p[0], hero.ty - q.p[1]), [m, col] = l > 34 ? ['froid', '#2c64b4'] : l > 20 ? ['tiède', '#2c8c5c'] : l > 9 ? ['chaud', '#c4701c'] : ['BRÛLANT !', '#c42c2c'], s = 'Cache-cache : ' + N() + ' / 5 - ' + m, w = s.length * 8 + 12, x = (W - w) >> 1; devant(() => { R(c, x, 160, w, 15, '#0e2c1a'); R(c, x + 1, 161, w - 2, 13, '#fffaf4'); text(c, s, x + 6, 162, col); }); }
    if (rm === bois) { if (!pris()) mets(PN, (X, Y) => { halo(c, X + 8, Y + 8, 13, '#6cff5c', 0.14); noyau(c, X, Y, floor(t * 1.1) % 5 ? 1 : 0, t, false); });
      devant(() => { c.globalAlpha = 0.3; R(c, 0, 0, W, H, '#04102c'); c.globalAlpha = 1; for (let i = 0; i < 26; i++) { const x = mod(hash(i, 1, 3220) * 420 - cx + sin(t * 0.6 + i) * 16, 350) - 15, y = mod(hash(i, 2, 3220) * 260 - cy + cos(t * 0.5 + i * 2) * 11, 210) - 15, k = 0.5 + 0.5 * sin(t * 1.9 + i * 1.7); if (i % 4 === 0) halo(c, round(x), round(y), 4, '#7cff6c', 0.22 * k); c.globalAlpha = k; R(c, x, y, i % 3 ? 1 : 2, 1, i % 3 ? '#a8ff8c' : '#ffffff'); } c.globalAlpha = 1; }); } }

  return { tick, act, mus, dessin, scene: () => !!film, test: { CA, trouve, ouvre, ouvert, actif, sync, N, PN, get film() { return null; } } };
};
