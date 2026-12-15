// Val-Matin : le réveil après le générique, Maman, le Carnet du Matin de la Professeure Rosée, le Nuage-Taxi, les Pokémon qu'on ne trouve nulle part ailleurs, et Ho-Oh.
// Décors : decor-matin.js. ligue.js appelle C.MatinInit et relaie tick, act, porte, dessin, ko et mus. Acquis : F.mai (d : réveil vu · s : sac reçu · c : Carnet reçu · r : ronces ouvertes · p : cadeaux du Carnet · ho : Ho-Oh).
'use strict';
C.MatinInit = (g, X) => {
  const { npcs, wilds, ZT, ZONE_T, ent, pk, montre, sync5, say, ask, scn, burst, wildX, warp, persist, NOM, CB, F, hero, held, followers, text, hash, R, P, disc, ell, ease, clamp, W, H, solid, I } = g, { met, puis, panth, L, WN } = X, { chambre, salon, val } = C.valmatin, { etoile4 } = C.ligue, { sin, cos, PI, round, floor, max, min } = Math;
  const K = () => F.mai || {}, MA = 'Maman', T = () => g.T, tour = (n, L2) => L2[(n.k = (n.k | 0) + 1, n.k - 1) % L2.length], v = (i, j) => val.abs(i, j);
  let noir = 0, paup = 0, dodo = false, scene = false;

  /* ---------- le réveil ---------- */
  const bonjour = [
    ['Te revoilà ! Assieds-toi. Non, pas sur le chat. On n\'a pas de chat ? Alors assieds-toi.', 'Donne-moi tes Pokémon, je leur fais un bisou et une soupe.'],
    ['Tu as mangé ? Tu as bu ? Tu as mis tes chaussettes ? Dans quel ordre ?', 'Allez, tes Pokémon. À table.'],
    ['Le Maître de la Ligue qui rentre avec de la boue partout. Magnifique.', 'Laisse-moi soigner ta petite troupe.']];
  const revoir = [
    ['Et voilà ! Tout le monde a le ventre plein. Même celui qui n\'a pas de ventre.', 'File ! Dehors, il y a encore plein de choses à faire.'],
    ['Ils sont tout neufs. Ne rentre pas trop tard. Enfin, ici, il est toujours tôt.']];
  const mere = met(chambre.abs(4, 5), { sh: 0, ch: 0, tint: 'maman', name: MA, dir: 1, cure: true, hello: bonjour[0], bye: revoir[0] });
  let nb = 0; Object.defineProperty(mere, 'hello', { get: () => bonjour[nb % 3] }); Object.defineProperty(mere, 'bye', { get: () => revoir[nb++ % 2] });
  // dans la chambre avant le réveil, à la cuisine ensuite
  const range = () => { const p = K().d ? salon.abs(5, 5) : chambre.abs(4, 5); Object.assign(mere, { tx: p[0], ty: p[1], x: p[0] * 16, y: p[1] * 16, mv: 0, dir: K().d ? 0 : 1 }); }; range();
  const levee = () => { dodo = false; hero.porte = false; followers.forEach(f => { f.pop = 0.4; }); C.sfx('pop'); burst(hero.tx, hero.ty, '#fff6bc', '#8cc4fa'); };

  function reveil() {
    if (!F.mai) F.mai = { p: 0 }; scene = true; noir = 1; paup = 0; dodo = true; range(); held.length = 0; CB.heal(); warp(...chambre.abs(3, 5), 2); hero.porte = true; g.fade(0);
    const N = NOM();
    puis(() => scn([['Une voix', '« ' + N + '... »', '« ' + N + ' ! Réveille-toi ! »'], [null, '(Cinq minutes. Encore cinq petites minutes.)'], ['Une voix', '« Tu as déjà dit ça il y a trois heures. »']], () => {
      let t = 0; g.cine(dt => { t += dt; noir = 0; paup = t < 0.7 ? 1 - ease(t / 0.7) * 0.5 : t < 1.2 ? 0.5 + ease((t - 0.7) / 0.5) * 0.5 : t < 2.2 ? 1 - ease(t - 1.2) : 0; if (t < 2.9) return false; puis(debout); return true; }); }));
  }
  function debout() {
    const N = NOM();
    scn([[MA, 'Ah ! Enfin ! Bonjour, mon cœur !']], () => ask(['Alors ? Tu as bien dormi ?'], MA, ['Comme un Ronflex !', 'Euh... où suis-je ?'], s => scn([[MA,
      ...(s ? ['Comment ça, où ? Dans ta chambre ! Dans TON lit ! Avec TA chaussette sur la lampe !', 'On est à VAL-MATIN, sur la Grande Terre. J\'ai déménagé pendant ton voyage. Je t\'ai laissé un mot. Sur l\'ancienne maison.']
        : ['Ça, j\'ai entendu ! Tu as ronflé si fort que la voisine a appelé. Elle habite de l\'autre côté de la MER.', 'Elle a demandé si on avait un Lugia.']),
      'Cette nuit, un nuage t\'a déposé dans le jardin. Tout doucement. Comme une tartine, mais du bon côté.', 'Et tu parlais, dans ton sommeil ! Des îles dans le ciel. Un monsieur en armure. Du cassoulet.']], () => {
      levee();
      scn([[null, '(Sur la table de nuit, huit badges brillent. Ton équipe s\'étire au pied du lit.)', '(Ce n\'était pas un rêve.)'],
        [MA, 'Maître de la Ligue des Îles Célestes... Mon enfant. Je l\'ai dit à tout le village. Deux fois.', 'Mais ici, ' + N + ', personne ne connaît les Îles. Ici, c\'est un NOUVEL endroit. Et il est grand. Très grand.', 'Beaucoup de choses t\'attendent dehors. Des choses IMPORTANTES à faire !', 'Et c\'est plein de Pokémon que tu n\'as JAMAIS vus ! Il y en a un qui a mangé mes tulipes. Attrape-le. S\'il te plaît.', 'La Professeure Rosée veut te voir. Elle est sur la PLACE, juste en bas de la maison.', 'Tiens. Je t\'ai préparé un sac. Avec des Balls, des soins, et un pull.']], () => {
        if (!F.mai.s) { F.mai.s = 1; CB.give('hyperball', 20); CB.give('guerison', 3); CB.give('rappel_max', 2); } C.sfx('heal'); persist();
        scn([[null, 'Tu reçois 20 Hyper Balls, 3 Guérisons et 2 Rappels Max !', '(Et un pull. Il gratte. Tu le laisses sur la chaise. Discrètement.)'], [MA, 'Je descends, ma soupe fait « blop ». Si tes Pokémon ont mal quelque part, viens me voir : je soigne tout.', 'Et mets tes chaussures !']], () => {
          F.mai.d = 1; scene = false; g.fade(1); range(); C.sfx('door'); persist(); });
      });
    })));
  }

  /* ---------- les Pokémon sauvages : aucun ne vit dans les Îles ---------- */
  const ESP = new Set(), ANC = new Set([3, 154, 254, 389, 497, 652, 724, 6, 157, 257, 392, 500, 655, 9, 160, 260, 395, 503, 658]);   // ANC : les starters d'avant (2026-12-15, ils ne vivent plus qu'au Safari) ; ceux déjà attrapés comptent toujours dans le Carnet
  const zone = (z, ok, lv, com, rar) => {
    ZT[z] = val.cases('h').filter(([x, y]) => ok(x - val.x0, y - val.y0)); C.ZLV[z] = lv; if (!ZT[z].length) console.error('Val-Matin : zone vide', z);
    const bon = d => { const o = C.spec(d); if (!o) console.error('Val-Matin : espèce absente', d); return o; }, a = com.filter(bon), b = rar.filter(bon);
    ZONE_T[z] = [...a.map(d => [d, 10]), ...b.map(d => [d, 3])]; a.concat(b).forEach(d => ESP.add(d));
    a.concat(b.slice(0, 1)).slice(0, 5).forEach((dex, i) => wilds.push(ent(0, 0, { dex, name: C.DEX[dex][0], wild: true, wait: 0.5 + i * 0.3, gone: 0, zone: z, life: 0, out: 0, pop: 0, shiny: false })));
  };
  zone('va', (i, j) => i < 20 && j < 24, [70, 73], [12, 15, 168, 47, 49, 455], [670, 465, 545, 398, 678, 352, 331]);            // le Bois des Câlins
  zone('vb', (i, j) => i > 36 && j > 16 && j < 34, [71, 74], [31, 34, 508, 663, 916, 930], [68, 560, 431, 783, 970, 952]);     // le Pré des Bâillements
  zone('vc', (i, j) => i > 36 && j < 16, [73, 76], [28, 51, 464, 232, 450], [248, 612, 980]);                                // la Colline qui Gratte
  zone('vd', (i, j) => j > 34, [72, 75], [91, 87, 224, 222, 319, 211], [119, 171, 230, 689, 748, 768]);                        // la plage
  for (const [i, j, id, q] of [[4, 22, 'superbonbon', 1], [51, 32, 'rappel_max', 1], [49, 3, 'superbonbon', 2], [33, 46, 'hyperball', 10], [18, 40, 'guerison', 2], [13, 4, 'masterball', 1], [33, 6, 'potionmax', 3]]) {
    const p = v(i, j); if (solid[I(...p)] || !'cskPmp'.includes(val.g(i, j))) console.error('objet caché mal placé', i, j, val.g(i, j)); else g.HID.push([...p, id, q]); }

  /* ---------- le Carnet du Matin ---------- */
  const RO = 'Professeure Rosée', BUT = 8, PAL = [[4, 'superbonbon', 3, '3 Super Bonbons'], [16, 'rappel_max', 5, '5 Rappels Max'], [24, 'masterball', 1, 'une Master Ball']];
  let cle = '', compte = 0;
  const combien = () => { const k = CB.team.map(m => m.dex).join() + '|' + C.pc.length; if (k !== cle) { cle = k; compte = new Set(CB.team.concat(C.pc).map(m => m.dex).filter(d => ESP.has(d) || ANC.has(d))).size; } return compte; };
  const ronces = () => val.ronces.forEach(p => { solid[I(...p)] = K().r ? 0 : 1; }); ronces();
  function carnet(n) {
    if (!F.mai) F.mai = { p: 0, d: 1 }; const c = combien(), M = F.mai;
    if (!M.c) { M.c = 1; persist(); return scn([[RO, 'Oh ! OH ! Tu es la personne qui est tombée du ciel ! J\'ai pris des notes. Et une photo. Pardon.', 'Je suis la Professeure Rosée. J\'étudie les Pokémon du matin. Donc tous. Ici, il est toujours le matin.', 'J\'ai un carnet à remplir. Le CARNET DU MATIN. Il est vide. J\'ai peur des hautes herbes.', 'Attrape 8 espèces DIFFÉRENTES autour du village, et il se passera quelque chose d\'extraordinaire.', 'Le Bois est à l\'OUEST. Le Pré et la Colline sont à l\'EST, après le pont. La plage est au SUD.'], [null, 'Tu as reçu le CARNET DU MATIN ! Il se remplit tout seul. C\'est très pratique.', 'Espèces dans le Carnet : ' + c + ' sur ' + BUT + '.']], () => C.sfx('heal')); }
    const p = PAL.findIndex(([q], i) => c >= q && !(M.p & (1 << i)));
    if (p >= 0) { const [, id, k, nom] = PAL[p]; M.p |= 1 << p; CB.give(id, k); C.sfx('heal'); persist(); return say([c + ' espèces ! Mon carnet a des pages PLEINES ! Il pèse enfin quelque chose !', 'Tiens, c\'est pour toi : ' + nom + ' !'], n.name); }
    if (c >= BUT && !M.r) return scn([[RO, 'Huit espèces ! HUIT ! Regarde ! Le carnet BRILLE ! Il n\'est pas censé briller, il est en papier !', 'C\'est la légende du village. Quand Lugia ferme les yeux, la nuit tombe. Et pour que le matin revienne...', '... il faut que quelqu\'un d\'autre ouvre ses ailes.'], [null, '(Au loin, au nord du Bois, les ronces s\'écartent dans un grand « SCRITCH ».)'], [RO, 'La Clairière de l\'Aube est ouverte ! Prends le chemin du Bois, à l\'ouest, puis tout droit au NORD !', 'Va voir ! Moi, je reste ici. Il y a des hautes herbes.']], () => { M.r = 1; ronces(); sync5(); C.sfx('bravo'); g.quake(0.8); g.flash(0.4); persist(); });
    say(c < BUT ? ['Espèces dans le Carnet du Matin : ' + c + ' sur ' + BUT + '.', tour(n, ['Le Bois est à l\'ouest, le Pré et la Colline à l\'est, la plage au sud. Les hautes herbes sont partout. Hélas.', 'Les Pokémon rares sortent moins souvent. Change d\'herbes, reviens, attends. Moi, j\'attends depuis vingt ans.'])]
      : !M.ho ? ['Espèces dans le Carnet du Matin : ' + c + '.', 'La Clairière de l\'Aube est ouverte : le Bois à l\'ouest, puis tout droit au nord. Quelqu\'un t\'y attend. Il brille.']
        : ['Espèces dans le Carnet du Matin : ' + Math.min(c, ESP.size) + ' sur ' + ESP.size + '.', 'Ho-Oh te suit ! C\'est dans mon carnet ! Page une ! J\'ai déplacé ma liste de courses !'], n.name);
  }
  met(v(29, 23), { sh: 0, ch: 1, tint: 'rosee', name: RO, dir: 0, act: carnet });
  montre(pk(...val.clairiere, 250, 'Ho-Oh', () => scn([[null, '(Il est posé au centre du soleil de pierre. Ses plumes ont toutes les couleurs du matin.)', '(Lugia avait endormi les souvenirs. Lui, il les réveille. Ce matin, c\'était toi.)', '(HO-OH déploie ses ailes. Il veut voir si tu as vraiment les yeux ouverts !)']], () => wildX(250, { lv: 80, music: 'legendaire', reset: 1 }, res => {
    if (res === 'capture') { F.mai.ho = 1; C.sfx('bravo'); g.flash(0.6); sync5(); persist(); say(['Ho-Oh a choisi de voyager avec toi !', 'Un arc-en-ciel traverse tout le ciel de Val-Matin. Au loin, Maman crie : « C\'est TOI qui as fait ça ?! »']); }
    else if (res === 'victoire') say(['(Ho-Oh se relève dans un tourbillon d\'or. Il reste là : tu pourras retenter ta chance.)']); })), { big: 1.5 }), () => K().r && !K().ho);

  /* ---------- les gens de Val-Matin ---------- */
  met(v(21, 26), { sh: 0, ch: 10, name: 'Épicière Câpre', dir: 0, act: n => ask(['Bonjour ! Tout est frais. Même les Potions. Surtout les Potions.', 'Tu veux voir quoi ?'], n.name, ['Les Balls', 'Les soins', 'CT et objets', 'Le STATATOR', 'Rien, merci'], s => { if (s < 4) CB.shop(['balls', 'soins', 'ct', 'stator'][s], () => { persist(); say(['Merci ! Reviens ce matin. Enfin, quand tu veux. C\'est pareil.'], n.name); }); }) });
  const bavard = (i, j, sh, ch, dir, name, L2) => met(v(i, j), { sh, ch, name, dir, act: n => say(tour(n, L2()), n.name) });
  bavard(24, 21, 1, 13, 0, 'Pépita', () => [['C\'est TOI qui arrives du nuage ?', 'Moi aussi je veux tomber d\'un nuage. Maman dit « après le goûter ».'], ['J\'ai vu un Pokémon dans le Pré. Il était orange. Ou bleu. Il avait des dents. Ou un bec.'], ['Plus tard, je serai Maître de la Ligue. Ou un Keunotor. J\'hésite.']]);
  bavard(22, 41, 1, 9, 0, 'Mamie Transat', () => [['Je suis venue pour deux jours. C\'était il y a onze ans. Le sable, ça retient.'], ['Moi, je ne soigne personne. Je BRONZE. C\'est un métier aussi.'], ['Un Crustabri m\'a pincé l\'orteil. On est amis, maintenant. Il a mon orteil.']]);
  bavard(31, 42, 1, 5, 2, 'Capitaine Bigorneau', () => [['Voici mon bateau : « LA SIESTE ». Il va partout. Enfin, il ira partout.', 'De l\'autre côté de la mer, il y a des villes. Des volcans. Une région ENTIÈRE. Et une boulangerie, paraît-il.', 'On part dès que le moteur est réparé. Et dès que j\'ai trouvé le moteur.'], ['Garde tes chaussures, ' + NOM() + '. Un de ces matins, je crierai : « ON LARGUE LES AMARRES ! »', 'Et toi, tu sauras que l\'aventure recommence.']]);
  bavard(28, 6, 0, 14, 1, 'Garde Barrière', () => [['La Route du Grand Départ est fermée. Elle mène aux grandes villes du nord.', 'Les travaux sont en retard. Mais le retard est en avance. Donc on est à l\'heure.'], ['Maître de la Ligue, hein ? Chez nous aussi, il y a des Arènes. Et des champions. Et ils ne dorment pas, eux.', 'Entraîne-toi. Quand la barrière se lèvera, ton nom sera le premier sur ma liste.']]);

  /* ---------- le Nuage-Taxi : entre Val-Matin et les Îles ---------- */
  const PIL = 'Pilote Cumulo'; let nuage = 0;
  const vole = (p, dir, apres) => { let k = 0; C.sfx('jetOn'); held.length = 0; let t = 0; nuage = 0.01; g.cine(dt => { t += dt; if (t < 1.3) { nuage = t; return false; } if (nuage > 0 && !k) { k = 1; warp(...p, dir); g.fade(0); C.sfx('jetOff'); persist(); } nuage = max(0, 2.6 - t); if (t < 2.6) return false; nuage = 0; if (apres) puis(apres); return true; }); };
  met(v(9, 26), { sh: 1, ch: 15, name: PIL, dir: 2, act: n => ask(['Nuage-Taxi, bonjour ! Il est doux, il est propre, il a peur du vide. On fait avec.', 'On va où ?'], n.name, ['Aubenuée', 'La Ligue', 'Je reste ici'], s => { if (s === 0) { vole([7, 30], 2); C.sfx('vent'); } if (s === 1) vole(C.ligue.hall.abs(6, 7), 3); }) });
  const pil = met([50, 26], { sh: 1, ch: 15, name: PIL, dir: 0, act: n => K().d
    ? ask(['Nuage-Taxi ! Direction la Grande Terre, tout en bas. On y va ?', 'Je préviens : il chantonne en descendant.'], n.name, ['Val-Matin', 'Je reste ici'], s => { if (!s) vole(v(9, 27), 0); })
    : ask(['Maître ! MAÎTRE ! Je vous cherche partout ! Le Maître WiWi a un FILM à vous montrer. Votre film !', 'Il est au Panthéon. Il a fait du pop-corn. Je vous y dépose ?'], n.name, ['Oui, au Panthéon !', 'Plus tard'], s => { if (!s) vole(panth.abs(9, 10), 3, () => C.gen.film()); }) });
  npcs.splice(npcs.indexOf(pil), 1); montre(pil, () => F.ligue && L.ph);   // seulement pour les Maîtres

  /* ---------- les dresseurs : peu nombreux, jamais dans le passage ---------- */
  const seul = (id, i, j, sh, ch, dir, nom, team, money, before, lose, after) => { const p = v(i, j); if (solid[I(...p)] || !'cms'.includes(val.g(i, j))) console.error('dresseur mal placé', nom, val.g(i, j));
    npcs.push(ent(...p, { sh, ch, name: nom, dir, tr: { id, sight: 3, team, money, before, lose, after, music: 'dresseur:matin', won: () => { C.sfx('heal'); persist(); say(after[0], nom); } } })); };
  seul('maA', 8, 19, 0, 6, 0, 'Bûcheron Pantoufle', [[508, 74], [15, 74], [464, 75]], 9800, ['Chut. Les arbres dorment. Je les coupe avec douceur.', 'Enfin, je n\'en ai jamais coupé un seul. Je n\'ose pas. Bats-toi, ça me changera les idées !'], 'Timber. Tout doucement.', [['Les arbres du Bois font des câlins. Reste immobile. Voilà. Non, ça, c\'est juste un arbre.'], ['Tout droit au nord, il y a une clairière. Les ronces n\'aiment pas les inconnus. Moi non plus, mais je le cache mieux.']]);
  seul('maB', 47, 25, 1, 12, 1, 'Gamin Croquette', [[663, 74], [916, 74], [6, 76]], 9800, ['Tu as vraiment HUIT badges ? Moi j\'en ai neuf. J\'ai fait le neuvième en pâte à sel !'], 'Mon badge s\'est émietté...', [['Dans le Pré, il y a des Pokémon de départ. Oui, des VRAIS. Ils se cachent. Il faut être patient. Ou très bruyant.'], ['Je refais un badge. Celui-là sera en pâte à crêpe.']]);
  seul('maC', 49, 8, 0, 5, 1, 'Géologue Gravier', [[51, 75], [450, 75], [248, 77]], 11200, ['Tu entends ? Scritch, scritch. La Colline se gratte !', 'C\'est un Hippodocus. Ou une ampoule au pied. Voyons ça !'], 'Pierre qui roule... m\'a roulé dessus.', [['Un Tyranocif vit ici. Il est rare. Il est grognon. C\'est mon héros.'], ['J\'ai un caillou porte-bonheur. Tout le monde me dit que c\'est un Racaillou. Il ne m\'a rien dit, lui.']]);
  seul('maD', 25, 39, 1, 3, 0, 'Pêcheur Épuisette', [[91, 74], [319, 75], [9, 76]], 9800, ['CHUUUT ! Tu vas faire fuir les poissons ! Comment ça, je pêche dans le sable ?', 'C\'est une technique. Elle est secrète. Même pour moi.'], 'Ça a mordu. C\'était moi.', [['Les hautes herbes poussent même dans le sable. Le sable ne comprend pas non plus.'], ['Le bateau du Capitaine ne coule jamais. Il ne navigue jamais, non plus. C\'est lié.']]);

  /* ---------- le fil des images ---------- */
  let dern = 0, bn = 0, pret = false;
  function tick(dt, r) {
    if (bn > 0) bn -= dt; if (!scene && F.mai && !F.mai.d && r === chambre) { reveil(); return true; }
    const n = combien(); if (r === val && K().c) { if (!pret) { pret = true; dern = n; } else if (n > dern) { const dern0 = dern; dern = n; bn = 3.6; C.sfx('heal'); if (n >= BUT && dern0 < BUT && !K().r) { held.length = 0; say(['Le Carnet du Matin se met à BRILLER ! 8 espèces, c\'est gagné !', 'Montre-le vite à la Professeure Rosée, sur la place !']); } } else dern = n; }
    return false;
  }
  function act(fx, fy, r) {
    if (r !== val) return false; const i = fx - r.x0, j = fy - r.y0, ch = r.g(i, j);
    if (ch === 'g' && !K().r) { say(['Des ronces. Elles te regardent. Elles ont des épines et des principes.', K().c ? 'Espèces dans le Carnet du Matin : ' + combien() + ' sur ' + BUT + '. À ' + BUT + ', montre-le à la Professeure Rosée.' : 'La Professeure Rosée, sur la place, sait sûrement comment les ouvrir.']); return true; }
    if (i >= 34 && i <= 38 && j > 43) { say(['LA SIESTE. Un bon bateau. Il ronfle un peu.']); return true; }
    if (ch === 'w') { say([j > 42 ? 'La mer. Elle fait « fchhh ». Elle a beaucoup de conversation.' : 'La rivière. Elle est pressée. Elle a rendez-vous avec la mer.']); return true; }
    if (i >= 6 && i <= 8 && (j === 25 || j === 26)) { say(['Le nuage ouvre un œil. « Mmh ? C\'est pour aller où ? »', '(Parle plutôt au pilote. Le nuage, lui, dort au volant.)']); return true; } return false;
  }
  const porte = () => null, mus = r => r === val ? 'val-matin' : 'maison';
  // perdu : Maman te récupère à la maison
  function ko(nom) { CB.heal(); warp(...salon.abs(6, 6), 1); say(['On a sonné à la porte. C\'était un Keunotor. Il te portait sur son dos. Je lui ai donné une pomme.', (nom ? nom + ' te fait dire que c\'était un beau combat. ' : '') + 'Tes Pokémon ont mangé leur soupe. Tout va bien, mon cœur.'], MA); }

  /* ---------- le dessin de ce qui bouge ---------- */
  const mod = (a, m) => ((a % m) + m) % m;
  function dort(c, cx, cy, list, devant, t) { const o = chambre.lit, X = o.x - cx, Y = o.y - cy;
    list.push({ by: o.by + 1, fn: () => { const hf = C.heroF[0][0], b = sin(t * 1.8) > 0 ? 1 : 0, hx = X + 19 - (hf.width >> 1); c.drawImage(hf, 0, 0, hf.width, 17, hx, Y + 13, hf.width, 17); c.drawImage(o.img, 0, 29, o.img.width, 33, X, Y + 29 - b, o.img.width, 33 + b); } });
    if (paup > 0.05) devant(() => { for (let k = 0; k < 3; k++) { const u = mod(t * 0.4 + k / 3, 1), z = X + 30 + u * 14 + sin(t * 2 + k) * 2, w = Y + 10 - u * 22; c.globalAlpha = 1 - u; R(c, z, w, 5, 1, '#ffffff'); P(c, z + 3, w + 1, '#ffffff'); P(c, z + 2, w + 2, '#ffffff'); P(c, z + 1, w + 3, '#ffffff'); R(c, z, w + 4, 5, 1, '#ffffff'); c.globalAlpha = 1; } }); }
  const paupieres = c => { if (noir > 0) { c.globalAlpha = noir; R(c, 0, 0, W, H, '#05050f'); c.globalAlpha = 1; } else if (paup > 0) { const h = Math.ceil(paup * 92); for (let x = 0; x < W; x += 4) { const k = ((x - 160) / 160) ** 2 * 26 * (1 - paup); R(c, x, 0, 4, h + k, '#05050f'); R(c, x, H - h - k, 4, h + k + 1, '#05050f'); } } };
  const brume = c => { const k = ease(clamp(nuage / 1.1)); for (let q = 0; q < 26; q++) disc(c, hash(q, 1, 1101) * W, H + 40 - k * (H + 60) + hash(q, 2, 1101) * 60 + (q % 5) * 34 * k, 26 + hash(q, 3, 1101) * 22, q & 1 ? '#ffffff' : '#e8f0ff'); if (nuage > 1) { c.globalAlpha = min(1, (nuage - 1) * 5); R(c, 0, 0, W, H, '#ffffff'); c.globalAlpha = 1; } };
  const ronce = (c, X, Y, k) => { if (X < -30 || X > W + 10 || Y < -30 || Y > H + 20) return; ell(c, X + 8, Y + 13, 9, 4, '#215034');
    for (let q = 0; q < 5; q++) { const s = q & 1 ? 1 : -1; for (let z = 0; z < 20; z++) { const u = z / 20 * 3.2, x = X + 8 + s * sin(u) * (5 + q) - s * 2, y = Y + 14 - z * (0.7 + (q % 3) * 0.12); R(c, x, y, 2, 2, z & 1 ? '#3c6c38' : '#5c9448'); if (z % 5 === 2) P(c, x + (s > 0 ? 2 : -1), y, '#f4e8c0'); } if (q < 2) { const fx = X + 4 + q * 8, fy = Y + 2 + q * 5 - (k & 1); disc(c, fx, fy, 2, '#c83c6c'); P(c, fx - 1, fy - 1, '#ffb4cc'); } } };
  function dessin(c, cx, cy, rm, list, { sol, devant, lum }) {
    const t = T(), X0 = rm.x0 * 16 - cx, Y0 = rm.y0 * 16 - cy;
    if (rm === chambre) { if (dodo) dort(c, cx, cy, list, devant, t); list.push({ by: 1.8e9, fn: () => paupieres(c) }); }
    if (rm !== val) { devant(() => { for (let i = 0; i < 12; i++) { const u = mod(t * 0.06 + i / 12, 1); c.globalAlpha = max(0, sin(u * PI) * 0.8); P(c, X0 + 60 + hash(i, 1, 1102) * 90 - u * 30, Y0 + 50 + hash(i, 2, 1102) * 70 + sin(t + i) * 5, '#fff6c0'); c.globalAlpha = 1; } }); return; }
    const x1 = max(0, floor(-X0 / 16)), x2 = min(55, x1 + 21), y1 = max(0, floor(-Y0 / 16)), y2 = min(47, y1 + 12);
    list.push({ by: 2, fn: () => {
      for (let j = y1; j <= y2; j++) for (let i = x1; i <= x2; i++) { if (val.g(i, j) !== 'w') continue; const X = X0 + i * 16, Y = Y0 + j * 16, h = hash(i, j, 1103);
        if (j < 42) { const u = mod(t * 1.1 + h, 1); R(c, X + 3 + h * 9, Y + u * 12, 1, 4, '#dcf6ff'); R(c, X + 3 + mod(h * 70, 10), Y + mod(u + 0.5, 1) * 12, 1, 4, '#a8e6ff'); }   // la rivière descend
        else { const o = sin(t * 1.3 + i * 0.7 + j * 1.1); if (o > 0.35) { c.globalAlpha = (o - 0.35) * 1.3; R(c, X + 2 + o * 5, Y + 6, 7, 1, '#ffffff'); c.globalAlpha = 1; } } }
      const Yb = Y0 + 43 * 16; if (Yb > -20 && Yb < H + 20) { const m = 3 + sin(t * 1.1) * 4; for (let x = 0; x < W; x += 2) { const i = floor((x - X0) / 16), q = val.g(i, 42); if (q !== 's') continue; const y = Yb - m + sin(x * 0.06 + t * 0.6) * 2.4 + sin((x - X0) * 0.13) * 2; c.globalAlpha = 0.55; R(c, x, y + 2, 2, max(1, Yb - y - 1), '#a0e4fa'); c.globalAlpha = 0.95; R(c, x, y, 2, 2, '#ffffff'); c.globalAlpha = 1; } } } });   // les vagues montent sur le sable
    if (!K().r) val.ronces.forEach((p, k) => list.push({ by: p[1] * 16 + 15, fn: () => ronce(c, p[0] * 16 - cx, p[1] * 16 - cy, k) }));
    else if (!K().ho) sol(val.clairiere, (X, Y) => { lum(0.16 + 0.05 * sin(t * 2), () => { disc(c, X + 8, Y, 34, '#ffc85c'); disc(c, X + 8, Y, 19, '#fff0b0'); }); for (let q = 0; q < 8; q++) { const a = t * 0.9 + q * 0.785; etoile4(c, X + 8 + cos(a) * 34, Y + 2 + sin(a) * 18, 1, ['#ff7c6c', '#ffd84a', '#8cf08c', '#8cc4fa'][q & 3]); } }, -10);
    if (K().ho) list.push({ by: 1e8, fn: () => { const X = X0 + 160, Y = Y0 + 128; if (Y < -60 || X < -220) return; ['#ff6c5c', '#ffa84a', '#ffe05c', '#8cdc6c', '#6cb4fa', '#a88cf0'].forEach((q, i) => { c.globalAlpha = 0.3; for (let a = 0; a < 150; a++) { const u = PI + a / 150 * PI; R(c, X + cos(u) * (130 - i * 3), Y + sin(u) * (100 - i * 3), 3, 3, q); } c.globalAlpha = 1; }); } });
    devant(() => { // les rayons du matin, les pétales, les papillons, les oiseaux
      lum(0.05, () => { for (let i = 0; i < 4; i++) { const b = mod(i * 110 - cx * 0.3 + sin(t * 0.2 + i) * 10, 440) - 60; for (let q = 0; q < H; q += 3) R(c, b + q * 0.5, q, 30 + i * 6, 3, '#ffe9a0'); } });
      for (let i = 0; i < 14; i++) { const x = mod(hash(i, 1, 1105) * 420 + t * (14 + i % 4 * 5) - cx * 0.9, 420) - 40, y = mod(hash(i, 2, 1105) * 240 + t * 11 + sin(t * 1.4 + i) * 8 - cy * 0.9, 240) - 30; R(c, x, y, sin(t * 4 + i) > 0 ? 3 : 2, 2, i % 3 ? '#ffc4d8' : '#fff0f6'); }
      for (let i = 0; i < 4; i++) { const x = mod(hash(i, 3, 1105) * 500 + sin(t * 0.5 + i * 2) * 40 - cx, 500) - 60, y = mod(hash(i, 4, 1105) * 320 + cos(t * 0.7 + i) * 24 - cy, 320) - 60, o = sin(t * 14 + i) > 0, q = ['#ffe07c', '#8cc4ff', '#ffffff', '#ff9cc0'][i]; R(c, x - (o ? 3 : 1), y, o ? 3 : 1, 3, q); R(c, x + 1, y, o ? 3 : 1, 3, q); R(c, x, y, 1, 4, '#33305c'); }
      const u = mod(t * 0.05, 1); for (let i = 0; i < 4; i++) { const x = -40 + u * 420 - i * 13, y = 26 + i * 6 * (i & 1 ? 1 : -0.4) + sin(t * 2 + i) * 2, o = sin(t * 9 + i) > 0 ? -2 : 1; R(c, x - 3, y + o, 3, 1, '#4c5c94'); R(c, x, y, 2, 1, '#4c5c94'); R(c, x + 2, y + o, 3, 1, '#4c5c94'); } });
    if (bn > 0) list.push({ by: 1e9, fn: () => { const s = 'Carnet du Matin : ' + combien() + (K().r || combien() > BUT ? ' espèces' : ' / ' + BUT), w = s.length * 8 + 22, x = (W - w) >> 1, k = clamp(min(bn, 3.6 - bn) * 3), y = round(-24 + 34 * ease(k)); R(c, x, y, w, 19, '#8c5430'); R(c, x + 1, y + 1, w - 2, 17, '#fff8e4'); R(c, x + 1, y + 16, w - 2, 2, '#f07488'); text(c, s, x + 11, y + 5, '#5c3410'); } });
  }

  C.matin = { voile: c => { if (nuage > 0) brume(c); }, reveil, carnet: combien, ESP, ronces, range };
  return { tick, act, porte, ko, mus, dessin, scene: () => scene || nuage > 0 };
};
