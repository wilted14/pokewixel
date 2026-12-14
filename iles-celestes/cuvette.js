// La Cuvette aux Sombreros (derrière une faille de la Carrière des Titans) : le jeu des trois chapeaux. Cacnea se cache sous l'un d'eux, le chapelier mélange,
// il faut montrer le bon. Trois fois. Alors les trois cactus moustachus s'écartent, et on peut voir Cacturne dominant (dominants.js).
// Décor : decor-cuvette.js. acier.js appelle C.CuvetteInit et relaie tick, act, dessin, ou et mus. Acquis : F.ac.cz = { n : chapeaux trouvés, v : déjà venu }.
'use strict';
C.CuvetteInit = (g, X) => {
  const { say, ask, burst, persist, F, hero, held, text, R, ell, clamp, ease, solid, I } = g, { met, herbe } = X, Z = C.cuvette, { cuv } = Z, { halo, etoile4 } = C.ligue, IM = C.cuvIm, A = F.ac, B = A.cz = A.cz || { n: 0 }; B.n |= 0;
  const NOM = 'Chapelier Panama', ROND = [[4, 0.62], [6, 0.5], [8, 0.42]];   // à chaque manche : le nombre d'échanges, la durée de chacun
  const fini = () => B.n >= 3, centre = cuv.places[1];
  let etat = null, H = [0, 1, 2].map(s => ({ s, lev: 0, dx: 0, dy: 0 })), bon = 1, rate = 0, objet = 0, ouvK = fini() ? 1 : 0;   // etat : 'jeu' (il mélange), 'choix' (à toi), 'vu' (chapeaux levés) ; H[k].s : la place du chapeau k
  const sync = () => { cuv.garde.forEach(p => { solid[I(...p)] = fini() ? 0 : 1; }); cuv.range.forEach(p => { solid[I(...p)] = fini() ? 1 : 0; }); }; sync();
  const pose = () => { etat = null; H.forEach(h => { h.lev = h.dx = h.dy = 0; }); };
  const vers = (p, k, de) => { C.vue8 = [de[0] + (p[0] * 16 + 8 - de[0]) * k, de[1] + (p[1] * 16 + 8 - de[1]) * k]; };

  herbe('qz', cuv, [56, 58], [331, 328, 551, 449, 27], [332, 450, 228]);
  g.HID.push([...cuv.abs(21, 12), 'superbonbon', 1], [...cuv.abs(6, 8), 'rappel_max', 1]);

  /* ---------- le chapelier mélange ---------- */
  function joue() { held.length = 0; pose(); etat = 'jeu'; const [N, D0] = ROND[Math.min(2, B.n)], D = D0 + Math.min(0.3, rate * 0.08), de = [hero.x + 8, hero.y + 8]; let t = 0, n = -1, A1 = null, B1 = null, der = -1, cri = 0, fin = 0; bon = (Math.random() * 3) | 0;
    const pose2 = () => { if (!A1) return; const s = A1.s; A1.s = B1.s; B1.s = s; A1.dx = A1.dy = B1.dx = B1.dy = 0; A1 = B1 = null; };
    g.cine(dt => { t += dt; vers(centre, ease(clamp(t / 0.6)) * (fin ? 1 - ease(clamp((t - fin) / 0.5)) : 1), de);
      const lev = t < 0.7 ? 0 : t < 1.1 ? ease((t - 0.7) / 0.4) : t < 2.3 ? 1 : t < 2.6 ? 1 - ease((t - 2.3) / 0.3) : 0; if (!fin) H.forEach(h => { h.lev = lev; }); if (!cri && t > 1) { cri = 1; C.cry(331); } if (cri === 1 && t > 2.55) { cri = 2; C.sfx('pop'); }
      if (t < 3) return false;
      const u = (t - 3) / D, k = Math.floor(u); if (k < N) { if (k !== n) { pose2(); n = k; let q; do q = (Math.random() * 3) | 0; while (q === der); der = q; const L = H.filter(h => h.s !== q); [A1, B1] = Math.random() < 0.5 ? L : L.reverse(); C.sfx('tick'); }   // q : la place qui ne bouge pas, jamais la même deux fois de suite
        const v = ease(clamp((u - k) / 0.9)), e = (B1.s - A1.s) * 48, y = Math.sin(v * Math.PI) * 15; A1.dx = e * v; B1.dx = -e * v; A1.dy = y; B1.dy = -y; return false; }
      if (!fin) { pose2(); fin = t; C.sfx('pop'); } if (t < fin + 0.5) return false; C.vue8 = null; etat = 'choix'; return true; }); }

  /* ---------- on montre un chapeau ---------- */
  const RATES = [['Une chaussette. UNE. L\'autre est perdue depuis l\'été.', 'Ah, ma chaussette ! Merci. Mais ce n\'est pas Cacnea.'], ['Un sandwich.', 'Mon déjeuner ! Il est là depuis mardi. Ne le touche pas. Il bouge.'], ['Un canard en plastique.', 'Je n\'ai pas de baignoire. Je n\'ai jamais compris ce canard.'], ['Un chapeau. Sous le chapeau.', 'Et sous celui-là, un autre, encore plus petit. J\'ai arrêté de regarder.'], ['Un réveil. Il est midi.', 'Ici, il est TOUJOURS midi. Et il fait TOUJOURS nuit. Je dors très mal.']];
  const choisir = s => { held.length = 0; etat = 'vu'; const h = H.find(q => q.s === s), vrai = H[bon], ok = h === vrai; objet = (Math.random() * RATES.length) | 0; if (!rate && !ok) objet = 0; let t = 0, n = 0;
    g.cine(dt => { t += dt; h.lev = ease(clamp(t / 0.35)); if (!n && t > 0.25) { n = 1; if (ok) { C.cry(331); C.sfx('bravo'); burst(...cuv.places[s], '#5cc07c', '#ffe9a0'); } else C.sfx('couac'); } if (!ok && t > 1) { if (n === 1) { n = 2; C.cry(331); } vrai.lev = ease(clamp((t - 1) / 0.35)); } if (t < (ok ? 1.1 : 1.9)) return false; dit(ok); return true; }); };
  const dit = ok => { if (ok) { B.n++; rate = 0; persist(); if (fini()) return say(['ENCORE ?! Tu as des yeux de Ponchiot... Non. De Roucarnage. Voilà. Roucarnage.', 'Chapeaux trouvés : 3 sur 3 ! J\'ai perdu. Mes moustachus vont te laisser passer.'], NOM, ouvre);
      return say([B.n === 1 ? 'Cacnea ! Bon. C\'était l\'échauffement. J\'avais le soleil dans les yeux.' : 'ENCORE ?! Tu as triché ? Non ? C\'est encore pire.', 'Chapeaux trouvés : ' + B.n + ' sur 3. Je recommence, un peu plus vite. Regarde bien...'], NOM, joue); }
    rate++; const L = RATES[objet]; ask(['(' + L[0] + ')', L[1], 'Cacnea était juste là. Il te fait coucou.' + (rate > 1 ? ' Allez, je mélange moins vite.' : ''), 'Tu gardes tes chapeaux : ' + B.n + ' sur 3. On recommence ?'], NOM, ['Oui, mélange !', 'Plus tard'], k => { pose(); if (k === 0) joue(); }); };
  /* ---------- les trois moustachus s'écartent ---------- */
  const ouvre = () => { held.length = 0; pose(); let t = 0, n = -1; const de = [hero.x + 8, hero.y + 8], p = cuv.abs(13, 8); g.cine(dt => { t += dt; vers(p, ease(clamp(t / 0.9)) * (t > 4.2 ? 1 - ease(clamp((t - 4.2) / 0.8)) : 1), de); ouvK = clamp((t - 1.3) / 2.1); const q = Math.floor(ouvK * 6); if (q !== n && t > 1.3 && q < 6) { n = q; C.sfx('pop'); g.quake(0.25); }
    if (t < 5) return false; ouvK = 1; sync(); persist(); C.vue8 = null; C.sfx('grand'); say(['(Hop. Hop. Hop. Les trois cactus s\'écartent en se lissant la moustache.)', 'Voilà ! Le passage est au NORD, derrière moi. Mais doucement, hein. Là-haut, il y en a un qui dort sous le PLUS GRAND de mes chapeaux.', 'Je lui ai demandé de me le rendre. Une fois. Pas deux.'], NOM); return true; }); };

  met(cuv.abs(8, 14), { sh: 1, ch: 13, name: NOM, dir: 2, act: n => { if (fini()) return say([['Passe, passe. Les moustachus t\'aiment bien. Ils me l\'ont dit. Enfin, ils ont piqué dans ta direction.'], [F.dom && F.dom[332] ? 'Cacturne est parti avec toi ? Et avec mon chapeau ? ... Il lui allait mieux. Tant pis.' : 'Celui qui dort au nord, c\'est CACTURNE. Il se réveille la nuit. Ici, il fait toujours nuit. Tu vois le problème.']][(n.k = (n.k | 0) + 1) & 1 ? 0 : 1], n.name);
    if (etat === 'choix') return say(['Alors ? Cacnea est sous quel chapeau ? Va devant, et touche-le.'], n.name);
    ask(B.v ? ['Te revoilà ! Chapeaux trouvés : ' + B.n + ' sur 3. On joue ?'] : ['Bienvenue dans la CUVETTE ! Je vends des chapeaux. À des cactus. Les affaires sont très calmes.', 'Pour aller au nord, il faut JOUER. Cacnea se cache sous UN chapeau. Je mélange.', 'Toi, tu montres le bon.', 'Trouve-le TROIS fois, et mes trois moustachus s\'écartent. C\'est tout. Suis le chapeau des yeux !'], n.name, ['Je joue !', 'Plus tard'], k => { B.v = 1; persist(); if (k === 0) joue(); else say(['Comme tu veux. Les chapeaux ne vont nulle part. Les cactus non plus.'], n.name); }); } });
  met(cuv.abs(19, 16), { sh: 2, ch: 2, name: 'Touriste Crème', dir: 1, act: n => say([['J\'ai mis de la crème solaire. Puis j\'ai vu la lune. Je ne me suis pas laissé abattre. J\'ai mis de la crème lunaire.'], ['J\'ai joué aux chapeaux, hier. J\'ai gagné une chaussette. Juste une.']][(n.k = (n.k | 0) + 1) & 1 ? 0 : 1], n.name) });

  const sort = () => { if (etat) pose(); };   // on quitte la Cuvette : les chapeaux redescendent
  const tick = () => false;
  function act(fx, fy) { const s = cuv.places.findIndex(p => p[0] === fx && p[1] === fy); if (s >= 0) { if (etat === 'jeu' || etat === 'vu') return true; if (etat === 'choix') choisir(s); else say(fini() ? ['Un sombrero. Il n\'y a plus rien dessous. Il a l\'air un peu triste.'] : ['Trois sombreros, bien alignés. Celui-là vient d\'éternuer.', 'Parle au CHAPELIER, à gauche du tapis, pour jouer.']); return true; }
    if (!fini() && cuv.garde.some(p => p[0] === fx && p[1] === fy)) { say(['Un cactus à moustache. Il ne bouge pas. Il te regarde. Il a un chapeau magnifique.', '(Il n\'obéit qu\'au chapelier. Trouve Cacnea sous le bon chapeau : ' + B.n + ' sur 3.)']); return true; }
    if (fini() && cuv.range.some(p => p[0] === fx && p[1] === fy)) { say(['Le cactus lève son chapeau. Une seconde. Puis il redevient un cactus.']); return true; }
    if (cuv.g(fx - cuv.x0, fy - cuv.y0) === 'w') { say(['La lune est dans la mare. Tu tends la main. Elle se sauve.']); return true; } return false; }

  function dessin(c, cx, cy, rm, list, { sol, devant, lum }) { const t = g.T, W = 320, HH = 180, mod = (v, m) => ((v % m) + m) % m;
    for (const p of cuv.cases('w')) sol(p, (X, Y) => { const o = Math.sin(t * 1.4 + p[0] * 0.8 + p[1] * 0.5); if (o > 0.3) { c.globalAlpha = (o - 0.3) * 0.8; R(c, X + 3 + o * 4, Y + 7, 7, 1, '#c8d8ff'); c.globalAlpha = 1; } }, -900);
    /* les trois chapeaux */ H.forEach((h, k) => { const [px, py] = cuv.places[h.s], X = Math.round(px * 16 + 8 + h.dx - cx), Y = Math.round(py * 16 + 13 + h.dy - cy), up = Math.round(h.lev * 21); list.push({ by: py * 16 + 14 + h.dy, fn: () => { c.globalAlpha = 0.3; ell(c, X, Y + 1, 14 - up * 0.2, 4, '#1c1030'); c.globalAlpha = 1;
      if (h.lev > 0.04) { if (k === bon) { const im = C.petite(331, 0); if (im && im.width) { const hop = h.lev > 0.95 ? Math.abs(Math.sin(t * 7)) * 3 : 0; c.drawImage(im, X - 20, Y - 27 - Math.round(hop)); } } else if (etat === 'vu') c.drawImage(IM.objets[objet], X - 10, Y - 16); }
      c.drawImage(IM.chapeau, X - 17, Y - 18 - up); if (etat === 'choix') { const b = Math.sin(t * 4 + h.s) * 1.5; R(c, X - 1, Y - 31 + b, 3, 4, '#ffe9a0'); R(c, X - 3, Y - 27 + b, 7, 1, '#ffe9a0'); R(c, X - 2, Y - 26 + b, 5, 1, '#ffe9a0'); R(c, X, Y - 25 + b, 1, 1, '#ffe9a0'); } } }); });
    /* les trois moustachus : ils sautillent jusqu'à leur nouvelle place */ cuv.garde.forEach((a, k) => { const b = cuv.range[k], v = ease(clamp(ouvK * 1.4 - k * 0.2)), x = (a[0] + (b[0] - a[0]) * v) * 16 + 8, y = (a[1] + (b[1] - a[1]) * v) * 16 + 15, sau = v > 0 && v < 1 ? Math.abs(Math.sin(v * Math.PI * 3)) * 9 : 0, X = Math.round(x - cx), Y = Math.round(y - cy), w = Math.sin(t * 1.6 + k * 2) > 0.94 ? 1 : 0; list.push({ by: y, fn: () => { c.globalAlpha = 0.3; ell(c, X, Y, 9, 3, '#1c1030'); c.globalAlpha = 1; c.drawImage(IM.garde[k], X - 16, Math.round(Y - 42 - sau - w)); } }); });
    if (!(F.dom && F.dom[332])) sol(cuv.lit, (X, Y) => lum(0.1 + 0.03 * Math.sin(t * 2), () => ell(c, X + 8, Y + 4, 40, 18, '#ffb43c')), -900);
    /* le ciel ne dort pas : des lucioles, et le sable qui glisse */ devant(() => { for (let i = 0; i < 16; i++) { const s = Math.sin(t * 1.5 + i * 2.1); if (s < 0.1) continue; const x = mod(g.hash(i, 1, 881) * 420 + Math.sin(t * 0.5 + i) * 14 - cx, 420) - 40, y = mod(g.hash(i, 2, 881) * 300 + Math.cos(t * 0.4 + i) * 9 - cy, 300) - 40; c.globalAlpha = s * 0.9; R(c, Math.round(x), Math.round(y), 2, 2, i % 3 ? '#ffe07a' : '#c8ffd8'); } c.globalAlpha = 1; });
    if (!fini() && (B.v || etat) && hero.ty < cuv.y0 + 20) devant(() => { const s = etat === 'choix' ? 'Touche le bon chapeau !  ' + B.n + ' / 3' : 'Chapeaux trouvés : ' + B.n + ' / 3', w = s.length * 8 + 12, x = (W - w) >> 1; R(c, x, HH - 20, w, 15, '#2c1a48'); R(c, x + 1, HH - 19, w - 2, 13, '#fff6e0'); text(c, s, x + 6, HH - 18, '#6c1c2c'); }); }

  return { tick, act, sort, dessin, ou: () => C.acier.carr.abs(6, 43), mus: () => 'cuvette', test: { ouvert: () => { ouvK = 1; sync(); }, B, H, get bon() { return bon; }, get etat() { return etat; }, joue, sync, cuv } };
};
