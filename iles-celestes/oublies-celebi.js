// L'histoire de Celebi (demandée le 2026-12-16) : la Gardienne Hortense, Éloi venu d'il y a cent ans, les Adeptes du Sablier, et Celebi qui méga-évolue pour nous sauver.
// Trois énigmes, une règle chacune : les cloches des saisons (chaque passage s'ouvre à SA saison), l'écho (une dalle pour toi, une pour lui), l'Horloge-Fleur (quatre heures).
// Trois combats seulement (demande : pas beaucoup d'adeptes) : Minute, Seconde, et le Grand Sablier Horace. Puis le film : Méga-Celebi, Faille du Temps, un monde parallèle.
// Après : Celebi sur son coussin, les toiles se peignent, et le combat contre MÉGA-CELEBI (déjà en Méga, R pour relancer). Capturée, elle suit en Méga ou en normale : au choix (Hortense).
// Acquis : F.ou.cb { h : Hortense a parlé (l'arbre est ouvert) · a : déjà venu au Bois · s : saison (0 printemps, 1 été, 2 automne, 3 hiver) · p : porte de l'écho ouverte · hr : l'heure de l'aiguille · o : horloge réglée
//   · f : film fini (Celebi sauvée) · r : retour au jardin vu · n : elle suit en forme normale } ; combats : F.t.cb1, cb2, cb3 ; capturée : F.zal[251]. Décor : decor-celebi.js.
'use strict';
C.OubliCelebi = K => {
  const { g, O, E, F, pass, soigne, G, V, tour: tourDe } = K, { CB, ent, montre, sync5, say, ask, scn, burst, persist, hero, held, text, R, P, disc, ell, ease, clamp, W, H, solid, I, npcs } = g, bois = O.celebi, jardin = O.jardinQ, { halo, etoile4, mix } = C.ligue, { mod } = window.CZ.kitAntres, hash = C.hash, { sin, cos, PI, floor, round, min, max, abs, hypot, random } = Math, T = () => g.T;
  const Z = F.zal = F.zal || {}, DEX = 251, NEUF = { h: 0, a: 0, s: 1, p: 0, hr: 12, o: 0, f: 0, r: 0, n: 0 }, a = () => ({ ...NEUF, ...(E().cb || {}) }), ecrit = () => { F.ou = F.ou || { b: 0 }; return F.ou.cb = F.ou.cb || { ...NEUF }; };
  const est = (p, x, y) => p[0] === x && p[1] === y, dans = (z, x, y) => x >= bois.x0 + z[0] && y >= bois.y0 + z[1] && x <= bois.x0 + z[2] && y <= bois.y0 + z[3], zone = () => { const x = hero.tx, y = hero.ty; return g.roomOf() !== bois ? null : dans(bois.zones.a, x, y) ? 'a' : dans(bois.zones.b, x, y) ? 'b' : dans(bois.zones.c, x, y) ? 'c' : null; };
  const battu = k => !!(F.t && F.t['cb' + k]), clamp2 = (v, p, q) => max(p, min(q, v)), niv = d => clamp2(C.capLv() + d, 74, 100);
  const SAI = [{ n: 'PRINTEMPS', q: '#ffd0e4', k: 0.07 }, { n: 'ÉTÉ', q: '#ffe890', k: 0.07 }, { n: 'AUTOMNE', q: '#ff9c4c', k: 0.11 }, { n: 'HIVER', q: '#d8ecff', k: 0.2 }];
  let scene = false, film = null, arme = false, armeJ = false, dern = null, dSai = -9, chute = 0, hv = a().hr, fini4 = 0, dalleT = 0, pied = null;
  for (const p of [bois.arrivee, ...bois.dalles]) if (solid[I(...p)]) console.error('Celebi : case bouchée', p);

  /* ================= les passages : ouverts ou fermés selon la saison, l'écho, l'horloge ================= */
  const ouvert = { fleur: () => a().s === 0, riviere: () => a().s === 3, lianes: () => a().s === 2, echo: () => !!a().p, petales: () => !!a().o };
  const sync = () => { for (const k in bois.passe) for (const p of bois.passe[k]) solid[I(...p)] = ouvert[k]() ? 0 : 1; }; sync();
  const vise = (x, y, v) => g.regarde({ x, y: round(max(bois.y0 * 16, y - 90)), v });

  /* ================= les gens ================= */
  soigne('celebi', 51, 41, 1, ['Ici, il neige en plein été. Mes lunettes de soleil servent TOUJOURS.', 'Donne-moi tes Pokémon.'], ['Comme neufs ! Les adeptes aiment les types Sol et Acier. L\'eau et le feu les font fuir.']);
  // les Pokémon sauvages des trois zones (demandés le 2026-12-16) : jamais vus ailleurs à l'état sauvage. vérifié avec C.tables() (TOUTES les zones, pas seulement ZONE_T, qui oublie celles des Îles). Allée des Saisons : fleurs, coton, cerf d'hiver ; l'Écho : ceux qui crient ou qui copient ; l'Horloge : la nuit, Natu qui voit l'avenir, Flagadoss qui prend son temps
  const parZ = z => ({ cases: ch => bois.cases(ch).filter(([x, y]) => dans(bois.zones[z], x, y)) });
  K.zone('cba', parZ('a'), [80, 83], [[191, 9], [50, 8], [287, 8], [182, 4], [547, 4], [217, 3], [212, 2], [899, 2]], 6);
  K.zone('cbb', parZ('b'), [82, 85], [[293, 9], [439, 9], [42, 8], [294, 5], [122, 4], [65, 2]], 6);
  K.zone('cbc', parZ('c'), [84, 87], [[177, 9], [453, 8], [80, 6], [430, 4], [981, 3], [461, 2], [475, 2]], 6);
  const HOR = G('jardinQ', 21, 25, 0, 2, 15, 'Gardienne Hortense', n => hortense(n));
  if (solid[I(HOR.tx, HOR.ty)]) console.error('Celebi : Hortense dans un mur');
  function hortense(n) { const s = a();
    if (!s.h) return scn([[n.name, 'Tu as vu le coussin ? Il est à elle. À CELEBI.', 'Tous les mille ans, elle revient dormir ici. Une seule nuit. C\'est pour ça que l\'arbre ne perd jamais ses fleurs.', 'Je l\'attends depuis soixante ans. Ma mère l\'attendait avant moi.'],
      [n.name, 'Mais cette fois, elle est en retard. Celebi n\'est JAMAIS en retard. Elle EST le temps.', 'Hier, des gens en robe couleur sable sont passés. Avec des sabliers. Ils l\'appellent « la Clé du Temps ».', 'Ils veulent la garder. Pour toujours.']], () => ouvreArbre(n));
    if (Z[DEX]) return ask([...tourDe(n, [['Elle a choisi de voyager avec toi. Le coussin attendra. Il a l\'habitude.'], ['Une Méga qui reste en Méga en se promenant... Ma mère n\'aurait jamais cru ça.']]), 'Comment Celebi te suit-elle ? (Elle doit tenir sa Celebite pour la forme Méga.)'], n.name, ['En Méga', 'Normale', 'Rien changer'], c => { if (c === 2) return; ecrit().n = c; persist(); say([c ? '(Celebi redevient toute petite. Elle a l\'air contente. Elle aime aussi être petite.)' : '(Celebi déploie ses grandes ailes. Les fleurs du jardin se tournent vers elle.)']); });
    if (s.f) return say(tourDe(n, [['Elle est revenue. Sur son coussin. Exactement comme maman me l\'avait dit.', 'Elle te regarde. Je crois qu\'elle veut voir ce que tu vaux. Parle-lui.'], ['Soixante ans d\'attente. Et elle arrive avec quelqu\'un. C\'est très bien, comme ça.']]), n.name);
    say(tourDe(n, [['L\'arbre est ouvert. Le Bois du Temps est derrière l\'écorce.', 'Ramène-la. Et dis-lui que le coussin est toujours là.'], ['Les Adeptes du Sablier... Ils ont peur du temps qui passe. Celebi, elle, n\'a jamais eu peur.']]), n.name); }
  function ouvreArbre(n) { scene = true; held.length = 0; let t = 0, m = 0; const [x, y] = jardin.tronc; g.regarde({ x: x * 16 + 8, y: y * 16 - 30, v: 1.4 });
    g.cine(dt => { t += dt; if (!m && t > 0.4) { m = 1; C.sfx('door'); g.quake(1.2); } if (m === 1 && t > 1.6) { m = 2; C.sfx('grand'); burst(x, y + 1, '#7cf0b0', '#ffffff'); ecrit().h = 1; persist(); } if (t < 2.4) return false;
      K.X.puis(() => scn([[null, '(L\'arbre tremble. Dans son tronc, les racines s\'écartent. Une porte s\'ouvre, toute ronde.)'], [n.name, 'L\'arbre t\'a choisi. Va. Trouve-la.', 'Et... dis-lui que le coussin est toujours là.']], () => { g.regarde(null); scene = false; })); return true; }); }

  const ELOI = G('celebi', 44, 46, 0, 3, 0, 'Éloi', n => { const s = a(); if (s.f) return say(['(Éloi n\'est plus là. Il a laissé un caillou en forme de cœur. Et un mot : « Je rentre goûter ». )']);
    say(n.k ? tourDe(n, [['Le printemps ouvre les fleurs. L\'hiver gèle l\'eau. L\'automne fait tomber les feuilles.', 'Et l\'été... l\'été, tout le monde est en vacances.'], ['Celebi est partie quand l\'horloge a sonné QUATRE coups. C\'était l\'heure du goûter. Je n\'ai pas eu mon goûter.'], ['Chez moi, en 1926, il n\'y a pas de Méga-Évolution. Il y a des chaussettes en laine. C\'est déjà pas mal.']]) :
      (n.k = 1, ['Tu viens de quelle année, toi ? Moi, de 1926.', 'Il y a eu un grand feu dans ma forêt. Celebi m\'a pris dans sa lumière. Et je me suis réveillé ICI.', 'Les gens aux sabliers l\'ont attrapée sous mes yeux. Ils l\'ont emmenée tout en haut, au Cœur du Bois.', 'Il faut traverser l\'Allée des Saisons. Les cloches font tourner les saisons. Moi, je suis resté coincé en été. Coup de soleil.']), n.name); });
  montre(ELOI, () => !a().f);

  /* ================= les trois adeptes ================= */
  const SAB = { tint: 'sablier' }, M = { mega: 1 };
  const AD = [['celebi', 4, 39, 2, 3, 2, 9, 'Adepte Minute', [[344, -2], [530, -2], [437, -1]], 15000, ['Halte ! Je suis l\'Adepte MINUTE.', 'Le Grand Sablier a dit : personne ne passe. Pas une minute de plus !'], 'Une minute de silence pour moi.', [['Le Grand Sablier Horace veut garder Celebi pour toujours. Il dit qu\'il a raté sa vie. Il veut la recommencer.'], ['J\'ai demandé à recommencer la mienne aussi. Il m\'a dit : « Prends un ticket. »']]],
    ['celebi', 22, 22, 2, 3, 3, 4, 'Adepte Seconde', [[178, -2], [563, -1], [623, -1]], 15600, ['Je suis l\'Adepte SECONDE. Toujours une seconde après Minute.', 'Attends une seconde ! Tu ne passeras pas !'], 'Ça n\'a même pas duré une seconde.', [['Le Chef a arrêté l\'Horloge-Fleur à l\'heure où Celebi est partie. QUATRE heures pile. Il en est très fier.'], ['L\'écho me copie depuis ce matin. Je lui ai tiré la langue. Il me l\'a tirée cinq secondes plus tard.']]],
    ['celebi', 44, 7, 0, 0, 3, 11, 'Grand Sablier Horace', [[437, 0], [344, 0], [178, 1], [563, 1], [530, 1], [445, 2, M]], 30000, ['Te voilà au Cœur du Bois. Bravo.', 'Je suis HORACE, le Grand Sablier.', 'Avec Celebi, je retournerai au jour où j\'ai tout raté. Mon train. Mon examen. Ma tarte aux pommes.', 'Cette fois, je ne raterai RIEN. Écarte-toi !'], 'Non... Le temps n\'est pas à moi ?', [['...']]]];
  const A = AD.map(([c, i, j, dir, vue, sh, ch, nom, team, money, avant, lose, apres], k) => { const n = V(c, i, j, dir, sh, ch, nom, 'cb' + (k + 1), [], money, avant, lose, ...apres), t = n.tr; Object.assign(n, SAB); t.sight = vue; t.potion = k === 2 ? 2 : 1; t.sup = 1; if (solid[I(n.tx, n.ty)]) console.error('Celebi : adepte dans un mur', nom);
    Object.defineProperty(t, 'team', { configurable: true, get: () => team.map(([d, e, o]) => o ? [d, niv(e), undefined, { ...o }] : [d, niv(e)]) }); team.forEach(([d]) => CB.preload(d, false));
    if (k === 2) { t.megaLine = ['Carchacrok ! Le sable ne s\'arrête JAMAIS !']; t.won = () => { persist(); K.X.puis(finale); }; } return n; });
  const CHEF = A[2]; CHEF.act = n => { if (!battu(3)) { if (C.music) C.music.battle('dresseur:oublies'); return say(n.tr.before, n.name, () => g.fight(n)); } if (!a().f) return finale(); };
  montre(CHEF, () => !a().f); sync5();
  // les six adeptes du film : jamais sur la carte, on les dessine à la main (C.figPnj)
  const FIG = [[0, 14, 'Adepte Lundi'], [1, 3, 'Adepte Mardi'], [2, 7, 'Adepte Jeudi'], [0, 12, 'Adepte Dimanche'], [1, 8, 'Adepte Midi'], [3, 13, 'Adepte Minuit']].map(([sh, ch, name]) => ({ sh, ch, name, tint: 'sablier' }));   // jamais posés sur la carte
  const CRIS = ['Je vais être en retard !', 'Quelqu\'un a vu mes clés ?!', 'Un monde avec QUE des lundis ?!', 'Maman ! Je rentre... en quelle année ?', 'J\'avais dentiste ! ... Tant mieux.', 'Adieu, ma tarte aux pommes !'];

  /* ================= les cloches ================= */
  function cloche() { const s = (a().s + 1) % 4; ecrit().s = s; persist(); sync(); C.sfx('tick'); g.flash(0.45); dSai = T(); if (s === 2) chute = T();
    say(['DING ! ... C\'est ' + (s ? 'l\'' : 'le ') + SAI[s].n + ' !', ['(Les fleurs se réveillent. Une abeille dit bonjour à tout le monde.)', '(Il fait chaud. Même les nuages ont mis de la crème solaire.)', '(Les feuilles tombent. Toutes. En même temps. C\'est très organisé.)', '(Il neige. La rivière se fige. Quelque part, un Pokémon éternue.)'][s]]); }

  /* ================= l'Horloge-Fleur ================= */
  const MOT = { 1: 'Une heure. Les fleurs bâillent.', 7: 'Sept heures. Une fleur fait semblant de dormir encore.', 12: 'Midi pile. Toutes les fleurs regardent le soleil.' };
  function levier() { if (a().o) return say(['(L\'aiguille ne bouge plus. Quatre heures, pour toujours. C\'est l\'heure du goûter éternel.)']); const h = a().hr % 12 + 1; ecrit().hr = h; persist(); C.sfx('click');
    if (h !== 4) return say(['(Clac ! L\'aiguille avance : ' + h + (h > 1 ? ' heures' : ' heure') + '.)', ...(MOT[h] ? ['(' + MOT[h] + ')'] : [])]);
    scene = true; held.length = 0; let t = 0, k = 0; g.regarde({ x: bois.horloge.x + 70, y: bois.horloge.y, v: 1.3 });
    g.cine(dt => { t += dt; if (k < 4 && t > 0.8 + k * 0.55) { k++; C.sfx('heal'); g.quake(0.3); fini4 = T(); } if (t > 3.3 && !a().o) { ecrit().o = 1; persist(); sync(); C.sfx('grand'); burst(...bois.abs(33, 8), '#ffb4d8', '#ffffff'); } if (t < 4.6) return false;
      K.X.puis(() => say(['DONG. DONG. DONG. DONG. Quatre heures !', '(Les pétales de l\'horloge s\'envolent. Ils se posent dans le vide... et forment un PONT jusqu\'au Cœur du Bois !)'], null, () => { g.regarde(null); scene = false; })); return true; }); }

  /* ================= l'écho : il refait tes pas, cinq secondes après ================= */
  const HIST = []; let echo = null;
  function suitEcho() { const z = zone(); if (z !== 'b' || a().p) { HIST.length = 0; echo = null; return false; } const t = T(); HIST.push([t, hero.x, hero.y, hero.dir, hero.tx, hero.ty]); while (HIST.length > 2 && HIST[1][0] <= t - 5) HIST.shift(); echo = HIST[0][0] <= t - 5 ? HIST[0] : null;
    const D = bois.dalles, sur = (x, y) => D.findIndex(p => est(p, x, y)), mo = hero.mv > 0 ? -1 : sur(hero.tx, hero.ty), lui = echo ? sur(echo[4], echo[5]) : -1;
    pied = [mo, lui]; if (mo >= 0 && lui >= 0 && mo !== lui) { ecrit().p = 1; persist(); sync(); HIST.length = 0; echo = null; scene = true; held.length = 0; C.sfx('grand'); g.quake(0.8); burst(...bois.abs(25, 19), '#7cf0ec', '#ffffff');
      let t0 = 0; g.cine(dt => { t0 += dt; if (t0 < 1) return false; K.X.puis(() => say(['(Ton écho te fait un petit signe. Puis il s\'efface, très poli.)', 'La porte de l\'écho s\'ouvre ! Le pont monte vers le Bois de l\'Horloge.'], null, () => { scene = false; })); return true; }); return true; } return false; }

  /* ================= le grand film : Méga-Celebi et la Faille du Temps ================= */
  const SX = () => bois.sablier[0] * 16 + 8, SY = () => (bois.sablier[1] + 1) * 16 + 14, HX = () => hero.x + 8, HY = () => hero.y + 14;
  function phase(ph, dur, ev, next) { film = { ph, t: 0, dur, ev: ev || {} }; for (const w of g.wilds) if (w.zone === 'cbc' && !w.shiny) { w.out = 0; w.gone = ph === 'depart' ? 6 : 60; }   /* les sauvages se cachent pendant le film */ let fait = {}; g.cine(dt => { film.t += dt; for (const k in film.ev) if (!fait[k] && film.t >= +k) { fait[k] = 1; film.ev[k](); } if (film.t < dur) return false; film.t = dur; K.X.puis(next); return true; }); }
  function finale() { if (scene) return; scene = true; held.length = 0; hero.dir = 3; CHEF.x = CHEF.y = -9999; C.fadeTo && C.fadeTo(1); vise(SX(), SY() - 10, 1.2); if (C.music) C.music.battle('oublies:celebi-fin');
    scn([['Grand Sablier Horace', 'Tu as gagné. Mais le temps, LUI, est de mon côté.', 'ADEPTES ! À MOI !']], () =>
      phase('arrive', 2.2, { 0: () => C.sfx('flee') }, () => scn([['Grand Sablier Horace', 'Retournez le grand sablier. On remonte le temps jusqu\'AVANT ta naissance.', 'Comme ça, tu ne nous auras jamais battus. Logique.'], ['Adepte Lundi', 'Chef... Ça marche vraiment, ça ?'], ['Grand Sablier Horace', 'Bien sûr ! ... Enfin, on va voir.']], () =>
        phase('sablier', 6.6, { 0.4: () => { C.sfx('crit'); g.quake(0.6); }, 1.4: () => { C.sfx('crit'); g.quake(0.8); }, 2.4: () => C.sfx('vent'), 3.6: () => { C.sfx('grand'); g.flash(1); g.quake(1.6); burst(bois.sablier[0], bois.sablier[1], '#7cf0b0', '#ffffff'); } }, () => scn([[null, '(CRAC ! Le sablier éclate. Une petite lumière verte s\'envole.)', '(CELEBI ! Elle est libre. Elle se place devant toi. Elle te protège.)'], ['Grand Sablier Horace', 'Attrapez-la ! Vite ! Avant qu\'elle...'], [null, '(Celebi ferme les yeux. Une pierre brille sur son front.)']], () =>
          phase('mega', 7.4, { 0.2: () => C.sfx('vent'), 1.2: () => C.sfx('levelup'), 4: () => { C.sfx('grand'); g.flash(1); g.quake(2); }, 4.4: () => C.cry && C.cry(DEX) }, () => scn([[null, '(MÉGA-CELEBI ! Ses ailes s\'ouvrent. Elles ont la couleur de toutes les saisons en même temps.)'], ['Grand Sablier Horace', '... Ah. Ça, ce n\'était pas prévu.'], [null, 'MÉGA-CELEBI utilise FAILLE DU TEMPS !']], () =>
            phase('faille', 12.6, { 0: () => { C.sfx('door'); g.quake(1.4); }, 1.5: () => C.sfx('vent'), 4: () => C.sfx('vent'), 7: () => C.sfx('vent'), 9.6: () => { C.sfx('crit'); g.quake(1); }, 11.6: () => { C.sfx('click'); g.flash(0.6); } }, () => scn([[null, '(Le ciel se referme. Clic. Comme une montre qu\'on ferme.)', '(Les Adeptes du Sablier sont partis dans un monde parallèle. Un monde où il est toujours lundi matin.)']], () =>
              phase('depart', 4.2, { 0.6: () => { C.sfx('heal'); g.flash(0.8); }, 2: () => C.sfx('vent') }, () => { film = null; ecrit().f = 1; persist(); sync5(); g.regarde(null);
                scn([[null, '(Celebi tourne trois fois autour de toi. Ça sent la forêt après la pluie.)', '(Puis elle file vers le Jardin Qui Attend. Vers son coussin.)'], [null, 'Retourne au jardin par la grande fleur de pierre, en bas du Bois.']], () => { scene = false; }); })))))))))); }

  /* ================= le retour au jardin : Éloi rentre chez lui, les toiles se peignent ================= */
  let peintK = a().r ? 1 : 0, eloiK = 0;
  function retour() { scene = true; held.length = 0; const [x, y] = jardin.centre; g.regarde({ x: x * 16 + 8, y: y * 16 - 10, v: 1.2 });
    scn([[null, '(Celebi est sur son coussin. Enfin. Le jardin tout entier soupire.)'], ['Gardienne Hortense', 'Soixante ans... Elle est EXACTEMENT comme maman me l\'avait dit.'], ['Éloi', 'Celebi ! Tu me ramènes chez moi ? Ma mère doit être très inquiète. Depuis cent ans.'], [null, '(Celebi touche le front d\'Éloi. Il devient tout lumineux.)'], ['Éloi', 'Merci ! Et merci à toi aussi ! Je raconterai tout... il y a cent ans !']], () => {
      let t = 0, m = 0; g.cine(dt => { t += dt; eloiK = clamp(t / 1.6); if (!m && t > 0.2) { m = 1; C.sfx('heal'); } if (m === 1 && t > 1.6) { m = 2; C.sfx('grand'); g.flash(0.7); burst(HOR.tx + 1, HOR.ty, '#ffe07c', '#ffffff'); } if (t > 2 && t < 4.2) peintK = clamp((t - 2) / 2); if (m === 2 && t > 2.1) { m = 3; C.sfx('pop'); } if (t < 4.6) return false; peintK = 1; ecrit().r = 1; persist();
        K.X.puis(() => scn([['Gardienne Hortense', 'Regarde les toiles ! Elles se sont peintes toutes seules.', 'Celebi... et Méga-Celebi. Pour ne jamais oublier.', 'Elle te regarde. Je crois qu\'elle veut voir ce que tu vaux. Parle-lui.']], () => { g.regarde(null); scene = false; })); return true; }); }); }

  /* ================= MÉGA-CELEBI : le combat, sur son coussin ================= */
  const LV = () => clamp2(C.capLv() + 3, 80, 96), MOVES = ['Psyko', 'Éclat Magique', 'Giga-Sangsue', 'Tempête Verte'], GEM = () => C.MEGA[DEX].gem;
  function defi() { for (const v of [0, 1, 2]) for (const dos of [false, true]) CB.sprite('d' + DEX, dos, v); const lv = LV();
    ask([...tourDe(CEL, [['(Celebi te regarde. Elle sourit. Puis ses yeux s\'allument : elle veut voir ce que tu vaux.)'], ['(Celebi tourne autour de toi en riant. Elle a l\'air d\'attendre quelque chose.)']]), 'Affronter MÉGA-CELEBI (N.' + lv + ') ?'], null, ['Oui', 'Pas encore'], s => { if (s) return;
      g.enc('legendaire', () => CB.boss({ dex: DEX, mk: DEX, lv, name: 'Celebi', hp: 1.5, music: 'legendaire:celebi', capt: 45, item: 'mega:' + DEX, evo: 1, moves: MOVES }, res => { g.fade(1); held.length = 0; g.suivants(); persist();
        if (res === 'capture') { Z[DEX] = 1; C.sfx('bravo'); g.flash(0.6); burst(...jardin.centre, '#7cf0b0', '#ffffff'); sync5(); persist(); return scn([[null, 'CELEBI a choisi de voyager avec toi !', 'Elle tient déjà la ' + GEM() + '. En combat, elle peut MÉGA-ÉVOLUER. Et en promenade, elle te suit en Méga !'], ['Gardienne Hortense', 'Si tu la préfères toute petite, viens me voir. Je sais lui parler.']]); }
        if (res === 'ko') return say(['(Tu te réveilles sur l\'herbe. Celebi a posé une fleur sur chacun de tes Pokémon. Ils sont soignés.)', 'Celebi t\'attend sur son coussin. Reviens quand tu veux.'], null, () => CB.heal());
        if (res === 'victoire') say(['(Celebi se relève et redevient toute petite. Elle se rassoit sur son coussin. Elle ne part pas : tu pourras revenir.)']); })); }); }
  CB.preload(DEX, false); const CEL = montre(ent(...jardin.centre, { boss: DEX, spr: DEX, halo: '#7cf0b0', awake: true, name: 'Celebi', act: defi }), () => !!a().f && !Z[DEX]);

  /* ================= le fil des pas ================= */
  function tick(dt, r) { if (scene) return true; if (r !== dern) { dern = r; arme = false; armeJ = false; HIST.length = 0; if (r === bois) { sync(); CB.sprite(DEX, false, false); CB.sprite('d' + DEX, false, 0); }   /* les images du film se chargent dès l'entrée */ }
    if (r === jardin) { if (a().f && !a().r && hero.mv <= 0) { retour(); return true; } return false; }
    if (r !== bois) return false; if (!a().a && hero.mv <= 0) { ecrit().a = 1; persist(); scene = true; say(['(Le temps, ici, ne coule pas pareil. Une feuille tombe. Elle remonte. Elle hésite.)', '(Quelque part, tout en haut, une petite voix appelle à l\'aide.)'], null, () => { scene = false; }); return true; }
    if (suitEcho()) return true;
    if (!est(bois.rond, hero.tx, hero.ty)) { arme = true; return false; } if (!arme || hero.mv > 0) return false; arme = false; held.length = 0;
    ask(['(La grande fleur de pierre. Elle sent le jardin. Et un peu la confiture.)', 'Retourner au JARDIN QUI ATTEND ?'], null, ['Oui', 'Rester ici'], s => { if (s) return; C.sfx('vent'); g.flash(0.6); g.warp(jardin.tronc[0], jardin.tronc[1] + 1, 0); persist(); }); return true; }
  function act(fx, fy, r) {
    if (r === jardin) { const [tx, ty] = jardin.tronc; if (a().h && abs(fx - tx) < 2 && fy === ty) { ask(['(La porte de racines est ouverte. Dedans, on entend des cloches.)', 'Entrer dans le BOIS DU TEMPS ?'], null, ['Entrer', 'Pas encore'], s => { if (s) return; C.sfx('vent'); g.flash(0.7); g.warp(...bois.arrivee, 3); persist(); }); return true; }
      if (a().f && jardin.toiles.some(p => est(p, fx, fy))) { const k = jardin.toiles.findIndex(p => est(p, fx, fy)); say([k ? '(MÉGA-CELEBI. La peinture est encore fraîche. Elle brille un peu.)' : '(CELEBI, peinte d\'un seul coup de pinceau. Personne ne tenait le pinceau.)']); return true; }
      if (a().f && !Z[DEX] && est(jardin.centre, fx, fy)) { defi(); return true; }   /* elle est assise sur le coussin : sans cette ligne, le Jardin répondait « un coussin tout neuf » et le combat ne se lançait jamais */
      if (Z[DEX] && est(jardin.centre, fx, fy)) { say(['(Le coussin garde la forme de Celebi. Il attendra encore mille ans. Il a l\'habitude.)']); return true; } return false; }
    if (r !== bois) return false; const k = bois.cloches.findIndex(p => est(p, fx, fy)); if (k >= 0) { cloche(); return true; }
    if (est(bois.horloge.levier, fx, fy)) { levier(); return true; }
    const sur = L => L.some(p => est(p, fx, fy)), P_ = bois.passe;
    if (sur(P_.fleur) && !ouvert.fleur()) { say(['(Un bouton de fleur géant, tout fermé. Il dort. Il attend le PRINTEMPS.)']); return true; }
    if (sur(P_.riviere) && !ouvert.riviere()) { say(['(L\'eau court trop vite pour nager. Si seulement elle pouvait GELER...)']); return true; }
    if (sur(P_.lianes) && !ouvert.lianes()) { say(['(Un rideau de feuilles très épaisses. Derrière, un pont de lianes. En AUTOMNE, les feuilles tombent.)']); return true; }
    if (sur(P_.echo) && !ouvert.echo()) { say(['(Une porte d\'eau claire. Elle ne s\'ouvre que si les DEUX dalles sont pressées en même temps.)']); return true; }
    if (sur(P_.petales) && !ouvert.petales()) { say(['(Le vide. De l\'autre côté, un grand sablier. Il manque un pont.)']); return true; }
    if (Math.abs(fx - bois.sablier[0]) <= 2 && fy >= bois.sablier[1] - 2 && fy <= bois.sablier[1] + 1) { say(a().f ? ['(Le grand sablier est en morceaux. Le sable coule vers le haut. Il a perdu le sens du temps.)'] : ['(Dans le grand sablier, une petite lumière verte. Elle frappe contre le verre. Tout doucement.)']); return true; }
    return false; }
  const ko = (nom, r) => { if (r !== bois) return false; CB.heal(); arme = false; g.warp(...bois.arrivee, 3); say(['(Tu te réveilles près de la grande fleur. L\'infirmière t\'a soigné. Elle a mis ses lunettes de soleil.)', 'Tes Pokémon sont soignés ! Reviens plus fort.'], 'Infirmière Saison'); return true; };
  const mus = r => r === bois ? 'oublies:celebi' : null;

  /* ================= ce qui bouge ================= */
  const silh = (() => { const M_ = new Map(); return (im, col) => { const w = im && (im.naturalWidth || im.width), h = im && (im.naturalHeight || im.height); if (!w || !h) return null; const k = col + w + 'x' + h + (im.src || ''); if (M_.has(k)) return M_.get(k); const [c, x] = C.mk(w, h); x.drawImage(im, 0, 0, w, h); x.globalCompositeOperation = 'source-in'; R(x, 0, 0, w, h, col); M_.set(k, c); return c; }; })();
  const pret = im => im && (im.complete !== false) && (im.naturalWidth || im.width);
  const dessineMon = (c, im, x, y, k, a0 = 1) => { if (!pret(im)) return; const w = (im.naturalWidth || im.width) * k, h = (im.naturalHeight || im.height) * k; c.globalAlpha = a0; c.drawImage(im, round(x - w / 2), round(y - h), round(w), round(h)); c.globalAlpha = 1; };
  const gros = (c, t, x, y, k, col, b = '#0c3c34') => { c.save(); c.translate(x, y); c.scale(k, k); for (const [u, v] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) text(c, t, -t.length * 4 + u, -4 + v, b); text(c, t, -t.length * 4, -4, col); c.restore(); };
  const bulle = (c, s, x, y) => { const w = s.length * 8 + 8, X = round(clamp2(x - w / 2, 2, W - w - 2)); R(c, X - 1, y - 1, w + 2, 14, '#2c3c3c'); R(c, X, y, w, 12, '#fffdf4'); text(c, s, X + 4, y + 2, '#2c3c3c'); };
  const compteur = (c, devant, s, p, q) => devant(() => { const w = s.length * 8 + 12, x = (320 - w) >> 1; R(c, x, 160, w, 15, p); R(c, x + 1, 161, w - 2, 13, '#fffaf4'); text(c, s, x + 6, 162, q); });
  const anneau = (c, x, y, rx, ry, t, col, n = 24) => { for (let q = 0; q < n; q++) { const u = q / n * 2 * PI + t; R(c, round(x + cos(u) * rx) - 1, round(y + sin(u) * ry) - 1, 2, 2, q % 3 ? col : '#ffffff'); } };
  const pos = k => { const u = k / 6 * 2 * PI + PI / 2 + 0.25; return [HX() + cos(u) * 54, HY() + sin(u) * 30]; };
  const fig = (c, n, x, y, s = 1, rot = 0, al = 1) => { c.save(); c.globalAlpha = al; c.translate(round(x), round(y)); if (rot) c.rotate(rot); c.scale(s, s); C.figPnj(c, n, -9, -26); c.restore(); };

  function sablier(c, cx, cy, list, t) { const X = SX() - cx, Y = SY() - cy; if (X < -60 || X > W + 60 || Y < -100 || Y > H + 40) return; const f = a().f, ph = film && film.ph, ft = film ? film.t : 0, casse = f || ph && ph !== 'arrive' && !(ph === 'sablier' && ft < 3.6);
    list.push({ by: SY() - 1, fn: () => { const OR = ['#6c4414', '#b07c24', '#e4b440', '#ffe07c'];
      halo(c, X, Y - 30, 26, '#7cf0b0', casse ? 0.05 : 0.12 + 0.04 * sin(t * 2)); c.globalAlpha = 0.3; ell(c, X, Y + 3, 22, 4, '#2c2c4c'); c.globalAlpha = 1; R(c, X - 24, Y - 4, 48, 7, OR[0]); R(c, X - 23, Y - 4, 46, 5, OR[2]); R(c, X - 23, Y - 4, 46, 1, OR[3]);
      if (casse) { for (let q = 0; q < 9; q++) { const a0 = X - 18 + hash(q, 1, 3450) * 36, b0 = Y - 6 - hash(q, 2, 3450) * 8; R(c, a0, b0, 3 + (q & 1) * 2, 2, q & 1 ? '#c8f4ff' : '#ffffff'); } ell(c, X, Y - 6, 14, 4, '#e8c878'); ell(c, X, Y - 7, 10, 3, '#fff0b8'); R(c, X - 21, Y - 22, 3, 18, OR[1]); R(c, X + 18, Y - 14, 3, 10, OR[1]); return; }
      for (let j = 0; j < 46; j++) { const v = abs(j - 23) / 23, w = round(2 + 11 * v ** 0.8), y = Y - 51 + j; c.globalAlpha = 0.55; R(c, X - w, y, w * 2, 1, '#d4f4ff'); c.globalAlpha = 1; if (j > 31) { const s2 = max(1, w - 1); R(c, X - s2, y, s2 * 2, 1, j > 40 ? '#c8a050' : '#ecc870'); } if (j < 9 && j > 1) { const s2 = max(1, w - 2); R(c, X - s2, y, s2 * 2, 1, '#ecc870'); } R(c, X - w - 1, y, 1, 1, '#3c6c8c'); R(c, X + w, y, 1, 1, '#3c6c8c'); P(c, X - w + 1, y, '#ffffff'); }
      for (let q = 0; q < 3; q++) R(c, X, Y - 27 + ((t * 24 + q * 5) % 14), 1, 2, '#e0b850');
      for (const s of [-1, 1]) { R(c, X + s * 16 - 2, Y - 54, 4, 52, OR[0]); R(c, X + s * 16 - 1, Y - 54, 2, 52, OR[2]); P(c, X + s * 16 - 1, Y - 54, OR[3]); }
      R(c, X - 20, Y - 59, 40, 6, OR[0]); R(c, X - 19, Y - 59, 38, 4, OR[2]); R(c, X - 19, Y - 59, 38, 1, OR[3]); disc(c, X, Y - 61, 3, OR[1]); disc(c, X, Y - 62, 2, OR[3]);
      // Celebi dans le verre : une petite lumière verte qui frappe
      const im = CB.sprite(DEX, false, false), b = round(sin(t * 3) * 1.5); if (ph !== 'sablier' || ft < 2.4) { const s = silh(im, '#9cffc8'); if (s) { halo(c, X, Y - 38, 11, '#7cf0b0', 0.35); dessineMon(c, s, X, Y - 30 + b, 0.2, 0.5); dessineMon(c, im, X, Y - 30 + b, 0.2, 0.85); } }
      else { const u = clamp((ft - 2.4) / 1.2); halo(c, X, Y - 36, 8 + u * 18, '#9cffc8', 0.3 + u * 0.4); }
      // les fissures
      if (ph === 'sablier') { const n = clamp(ft / 3.4) * 7; for (let q = 0; q < n; q++) { let x = X - 7 + hash(q, 1, 3451) * 14, y = Y - 48 + hash(q, 2, 3451) * 36; for (let s = 0; s < 6; s++) { const nx = x + (hash(q, s, 3452) - 0.5) * 8, ny = y + 3; R(c, round(min(x, nx)), round(y), max(1, round(abs(nx - x))), 1, '#ffffff'); x = nx; y = ny; } } } } }); }

  function dessFilm(c, cx, cy, list, devant, t) { const f = film, ph = f.ph, ft = f.t, X = SX() - cx, Y = SY() - cy, hx = HX() - cx, hy = HY() - cy, imN = CB.sprite(DEX, false, false), imM = CB.sprite('d' + DEX, false, 0);
    // les adeptes : ils arrivent en courant, ils forment un cercle, puis la faille les aspire un par un
    const fx = hx, fy = hy - 92;
    if (ph !== 'depart') FIG.forEach((n, k) => { const [px, py] = pos(k), x1 = px - cx, y1 = py - cy; let x = x1, y = y1, s = 1, r0 = 0, al = 1, cri = null;
      if (ph === 'arrive') { const u = ease(clamp((ft - k * 0.15) / 1.4)), w = k / 6 * 2 * PI + PI / 2 + 0.25; x = x1 + cos(w) * 220 * (1 - u); y = y1 + sin(w) * 140 * (1 - u) - abs(sin(ft * 14 + k)) * 3 * (1 - u); }
      if (ph === 'faille') { const d0 = 1.6 + k * 1.25, u = clamp((ft - d0) / 1.1); if (ft > d0 - 0.1 && ft < d0 + 1.15) cri = CRIS[k]; if (u >= 1) return; const e = u * u; x = x1 + (fx - x1) * e + sin(u * 9) * 10 * u; y = y1 + (fy - y1) * e - sin(u * PI) * 14; s = 1 - e * 0.85; r0 = u * 9; al = 1 - max(0, u - 0.85) * 6; if (cri) devant(() => bulle(c, cri, W / 2, 150)); }
      list.push({ by: (ph === 'faille' && ft > 1.6 + k * 1.25 ? 8.5e6 : y + cy), fn: () => { if (s > 0.98 && !r0) { c.globalAlpha = 0.3; ell(c, x, y, 7, 2.5, '#102c34'); c.globalAlpha = 1; } fig(c, n, x, y, s, r0, al); } }); });
    // Horace : à droite du sablier ; aspiré en dernier
    { let x = X + 46, y = Y + 18, s = 1, r0 = 0, al = 1; if (ph === 'faille') { const d0 = 9.2, u = clamp((ft - d0) / 1.3); if (ft > 9.1 && ft < 11.4) devant(() => bulle(c, 'NON ! Pas un monde PARALLÈLE !', W / 2, 150)); if (u >= 1) x = -999; else { const e = u * u; x = x + (fx - x) * e; y = y + (fy - y) * e; s = 1 - e * 0.85; r0 = -u * 11; al = 1 - max(0, u - 0.85) * 6; } } else if (ph === 'depart') x = -999;
      if (x > -900) list.push({ by: y + cy + (ph === 'faille' && ft > 9.2 ? 8.5e6 : 0), fn: () => fig(c, CHEF, x, y, s, r0, al) }); }
    // Celebi : sort du sablier, méga-évolue, ouvre la faille, puis redevient petite et s'envole
    const cxC = hx, cyC = hy - 34; let cel = null;
    if (ph === 'sablier' && ft >= 3.6) { const u = ease(clamp((ft - 3.6) / 2)); cel = { x: X + (cxC - X) * u, y: Y - 30 + (cyC - Y + 30) * u - sin(u * PI) * 30, im: imN, k: 0.5, rot: (1 - u) * 6 }; }
    if (ph === 'arrive') return;
    if (ph === 'mega') { cel = { x: cxC, y: cyC + sin(t * 2) * 2, im: ft < 4 ? imN : imM, k: ft < 4 ? 0.5 : 0.62 + (1 - clamp((ft - 4) / 0.8)) * 0.25 }; }
    if (ph === 'faille') cel = { x: cxC, y: cyC - 8 + sin(t * 2) * 2, im: imM, k: 0.62 };
    if (ph === 'depart') { const u = clamp(ft / 1.2), v = clamp((ft - 2) / 2.2); cel = { x: cxC + v * v * 260, y: cyC + sin(t * 3) * 2 - v * 140 + sin(v * PI) * 20, im: ft < 0.6 ? imM : imN, k: ft < 0.6 ? 0.62 : 0.5 }; if (v > 0) for (let q = 0; q < 6; q++) list.push({ by: 9e6 - 1, fn: () => { const w = q / 6; c.globalAlpha = (1 - w) * 0.7; R(c, cel.x - w * 40 * v - 2, cel.y - 20 + w * 18 * v + sin(t * 9 + q) * 3, 3, 2, q & 1 ? '#7cf0b0' : '#ffffff'); c.globalAlpha = 1; } }); }
    if (cel) list.push({ by: 9e6, fn: () => { const { x, y, im, k } = cel;
      if (ph === 'mega') { // la colonne de lumière, les anneaux, la silhouette qui change de plus en plus vite
        const u = clamp(ft / 4), v = clamp((ft - 4) / 3); c.save(); c.globalCompositeOperation = 'lighter'; for (const [l, q] of [[26, 0.1], [16, 0.14], [7, 0.22]]) { c.globalAlpha = q * (ft < 4 ? u : 1 - v); R(c, x - l, 0, l * 2, y + 6, '#9cfff0'); } c.restore(); c.globalAlpha = 1;
        if (ft < 4.6) { anneau(c, x, y - 24, 30 * (1 - u * 0.4) + 6, 10, t * 3, '#7cf0ec'); anneau(c, x, y - 34, 22 * (1 - u * 0.3) + 4, 7, -t * 4, '#ffe07c', 18); }
        if (ft < 4) { const per = 0.5 - u * 0.42, alt = floor(ft / max(0.06, per)) & 1, s = silh(alt ? imM : imN, '#ffffff'); halo(c, x, y - 24, 18 + u * 12, '#bcfff0', 0.2 + u * 0.25); if (s) dessineMon(c, s, x, y, alt ? 0.62 : 0.5); return; }
        halo(c, x, y - 30, 30, '#bcfff0', 0.16 * (1 - v) + 0.06); const ou = ease(clamp((ft - 4) / 0.9)); c.save(); c.translate(x, y); c.scale(0.7 + 0.3 * ou, 1); dessineMon(c, im, 0, 0, k); c.restore();
        if (ft > 4 && ft < 4.4) { const s = silh(im, '#ffffff'); if (s) dessineMon(c, s, x, y, k, 1 - (ft - 4) / 0.4); }
        anneau(c, x, y - 30, 36, 9, t * 1.4, '#7cf0ec', 30); for (let q = 0; q < 8; q++) { const w = q / 8 * 2 * PI + t; if (sin(t * 3 + q) > 0.6) etoile4(c, round(x + cos(w) * 40), round(y - 40 + sin(w) * 26), 2, '#ffffff'); }
        if (ft > 4.3) devant(() => { const al = clamp((ft - 4.3) / 0.4) * clamp((7.2 - ft) / 0.5); c.globalAlpha = al; gros(c, 'MÉGA-CELEBI', W / 2, 30, 2, '#d8fff0'); c.globalAlpha = 1; }); return; }
      halo(c, x, y - 24, 18, '#9cfff0', 0.14); if (im === imM) anneau(c, x, y - 30, 36, 9, t * 1.4, '#7cf0ec', 30); dessineMon(c, im, x, y, k); } });
    // la Faille du Temps : le ciel se déchire au-dessus de toi
    if (ph === 'faille') { const o = ease(clamp(ft / 1.4)) * (1 - ease(clamp((ft - 10.6) / 1)) ), w = 150 * o, hh = 44 * o; if (w > 1) list.push({ by: 8e6, fn: () => { c.save(); c.beginPath(); for (let q = 0; q <= 24; q++) { const u = q / 24, xx = fx - w / 2 + u * w, j = (hash(q, 1, 3460) - 0.5) * 6 * o; c[q ? 'lineTo' : 'moveTo'](xx, fy - sin(u * PI) * hh / 2 + j); } for (let q = 24; q >= 0; q--) { const u = q / 24, xx = fx - w / 2 + u * w, j = (hash(q, 2, 3460) - 0.5) * 6 * o; c.lineTo(xx, fy + sin(u * PI) * hh / 2 + j); } c.closePath(); c.save(); c.clip();
      R(c, fx - w / 2 - 4, fy - hh, w + 8, hh * 2, '#14082c'); c.globalCompositeOperation = 'lighter'; for (let b = 0; b < 3; b++) for (let q = 0; q < 40; q++) { const s = mod(q / 40 + t * 0.3, 1), u = b * 2.09 + s * 6 - t * 2, rr = s * 80; c.globalAlpha = 0.6 * (1 - s); R(c, fx + cos(u) * rr, fy + sin(u) * rr * 0.4, 3, 3, ['#7cf0ec', '#ff9cd8', '#ffe07c'][b]); }
      for (let q = 0; q < 4; q++) { const s = mod(t * 0.25 + q / 4, 1), rr = 4 + s * 26, xx = fx + (q - 1.5) * 30 * o; c.globalAlpha = 0.7 * (1 - s); c.strokeStyle = '#d8fff8'; c.lineWidth = 1; c.beginPath(); c.arc(xx, fy, rr, 0, 7); c.stroke(); c.beginPath(); c.moveTo(xx, fy); c.lineTo(xx + cos(t * 3 + q) * rr * 0.8, fy + sin(t * 3 + q) * rr * 0.8); c.stroke(); } c.restore(); c.restore(); c.globalAlpha = 1;
      c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.9; c.strokeStyle = '#bcfff8'; c.lineWidth = 2; c.stroke(); c.restore(); c.restore(); halo(c, fx, fy, w * 0.4, '#9cfff0', 0.1); } });
      if (ft > 0.1 && ft < 1.45) devant(() => { c.globalAlpha = clamp((ft - 0.1) / 0.3) * clamp((1.45 - ft) / 0.25); gros(c, 'FAILLE DU TEMPS', W / 2, 12, 1.6, '#ffe8fc', '#3c0c5c'); c.globalAlpha = 1; }); }
    devant(() => { if (ph === 'sablier' && ft > 3.5 && ft < 4) { c.globalAlpha = 1 - (ft - 3.5) / 0.5; R(c, 0, 0, W, H, '#ffffff'); c.globalAlpha = 1; } }); }

  function dessin(c, cx, cy, rm, list, D) { const { devant, lum } = D, t = T();
    if (rm === jardin) { const [x, y] = jardin.tronc;
      if (a().h) { const X = x * 16 + 8 - cx, Y = (y + 1) * 16 - cy; list.push({ by: (y + 1) * 16 - 2, fn: () => { halo(c, X, Y - 12, 18, '#7cf0b0', 0.2 + 0.06 * sin(t * 2)); ell(c, X, Y - 10, 11, 14, '#2c1820'); ell(c, X, Y - 10, 9, 12, '#14301c'); for (let q = 0; q < 6; q++) { const u = mod(t * 0.5 + q / 6, 1); c.globalAlpha = sin(u * PI); R(c, X - 6 + hash(q, 1, 3470) * 12, Y - 4 - u * 20, 2, 2, q & 1 ? '#bcffd8' : '#ffffff'); } c.globalAlpha = 1; R(c, X - 12, Y - 1, 24, 2, '#54303c'); } }); }
      // les deux toiles, peintes toutes seules
      const pk = a().r ? 1 : peintK; if (pk > 0) jardin.toiles.forEach((p, k) => { const X = p[0] * 16 - 2 - cx, Y = p[1] * 16 - 13 - cy; if (X < -40 || X > W + 40 || Y < -40 || Y > H + 40) return; list.push({ by: p[1] * 16 + 15.5, fn: () => { c.save(); c.beginPath(); c.rect(X, Y, 20, round(15 * pk)); c.clip(); for (let q = 0; q < 15; q++) R(c, X, Y + q, 20, 1, mix(k ? '#3c2c6c' : '#8cd8f0', k ? '#7c5cc8' : '#e0fce8', q / 14)); R(c, X, Y + 12, 20, 3, k ? '#4c3c8c' : '#7cc890');
        const im = k ? CB.sprite('d' + DEX, false, 0) : CB.sprite(DEX, false, false); if (pret(im)) { const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, s = min(18 / w, 14 / h) * (k ? 1 : 1.5); c.drawImage(im, round(X + 10 - w * s / 2), round(Y + 14 - h * s), round(w * s), round(h * s)); } c.restore(); } }); });
      if (eloiK > 0 && eloiK < 1 && HOR) { const X = (HOR.tx + 1) * 16 + 8 - cx, Y = HOR.ty * 16 - cy; list.push({ by: 8e6, fn: () => { halo(c, X, Y, 20 + eloiK * 20, '#ffe07c', 0.4 * sin(eloiK * PI)); } }); }
      if (a().f && !a().r) { const X = (HOR.tx + 1) * 16 - cx, Y = HOR.ty * 16 - cy, E1 = ELOI; if (E1 && eloiK < 1) list.push({ by: HOR.ty * 16 + 17, fn: () => fig(c, E1, X + 9, Y + 16, 1, 0, 1 - eloiK) }); }
      return; }
    if (rm !== bois) return; const s = a(), z = zone();
    // les saisons : une teinte, et ce qui tombe du ciel
    const sa = SAI[s.s], ch = clamp((t - dSai) / 0.8);
    devant(() => { c.globalAlpha = sa.k * ch; R(c, 0, 0, W, H, sa.q); c.globalAlpha = 1; const N = s.s === 3 ? 46 : 28; for (let i = 0; i < N; i++) { const h1 = hash(i, 1, 3480), h2 = hash(i, 2, 3480);
      if (s.s === 3) { const x = mod(h1 * 420 - cx * 0.9 + sin(t + i) * 8, 360) - 20, y = mod(h2 * 260 - cy * 0.9 + t * (18 + i % 4 * 6), 220) - 20; c.globalAlpha = 0.85; R(c, x, y, i % 3 ? 1 : 2, i % 3 ? 1 : 2, '#ffffff'); }
      else if (s.s === 2) { const x = mod(h1 * 420 - cx * 0.9 + sin(t * 1.3 + i) * 14, 360) - 20, y = mod(h2 * 260 - cy * 0.9 + t * (14 + i % 3 * 5), 220) - 20; c.globalAlpha = 0.9; const k = sin(t * 4 + i) > 0; R(c, x, y, k ? 3 : 2, k ? 2 : 3, ['#e87c2c', '#c8501c', '#f4b440'][i % 3]); }
      else if (s.s === 0) { const x = mod(h1 * 420 - cx * 0.9 - t * (12 + i % 4 * 4) + sin(t * 1.2 + i) * 9, 360) - 20, y = mod(h2 * 260 - cy * 0.9 + t * (8 + i % 4 * 3), 220) - 20; c.globalAlpha = 0.9; R(c, x, y, sin(t * 3 + i) > 0 ? 3 : 2, 2, i & 1 ? '#ffb4d8' : '#ffffff'); }
      else { const x = mod(h1 * 420 - cx * 0.9 + sin(t * 0.5 + i) * 20, 360) - 20, y = mod(h2 * 260 - cy * 0.9 - t * 3, 220) - 20; c.globalAlpha = 0.4 + 0.4 * sin(t * 2 + i); R(c, x, y, 1, 1, '#fff4b0'); } } c.globalAlpha = 1;
      // l'automne qui vient de tomber : une pluie de feuilles sur le rideau
      if (s.s === 2 && t - chute < 2.2) { const [gx, gy] = bois.passe.lianes[0], X = gx * 16 - cx, Y = gy * 16 - cy; for (let q = 0; q < 40; q++) { const u = clamp((t - chute) / 2.2 - hash(q, 3, 3481) * 0.3); if (u <= 0 || u >= 1) continue; c.globalAlpha = 1 - u; R(c, X + hash(q, 1, 3481) * 48 + sin(u * 9 + q) * 6, Y - 40 + hash(q, 2, 3481) * 40 + u * 60, 3, 2, ['#e87c2c', '#c8501c', '#f4b440', '#3c8c48'][q % 4]); } c.globalAlpha = 1; } });
    const rect = L => { const [a0, b0] = L[0], [a1, b1] = L[L.length - 1]; return [a0 * 16 - cx, b0 * 16 - cy, (a1 - a0 + 1) * 16, (b1 - b0 + 1) * 16]; };
    // la fleur (printemps) : un bouton qui dort, ou une fleur immense dont les pétales font un pont
    { const [X, Y, w, h] = rect(bois.passe.fleur); if (X > -80 && X < W + 80 && Y > -80 && Y < H + 80) { if (s.s === 0) list.push({ by: -250, fn: () => { const mx = X + w / 2, my = Y + h / 2; for (let q = 0; q < 6; q++) { const u = q / 6 * 2 * PI + 0.3; ell(c, mx + cos(u) * 18, my + sin(u) * 10, 17, 10, '#c84c88'); ell(c, mx + cos(u) * 18, my + sin(u) * 10 - 1, 15, 8.5, q & 1 ? '#ff9cc8' : '#ffb4d8'); ell(c, mx + cos(u) * 14, my + sin(u) * 8 - 2, 7, 3, '#ffe0ee'); } disc(c, mx, my, 7, '#f0a83c'); disc(c, mx, my - 1, 5, '#ffe07c'); for (let q = 0; q < 5; q++) P(c, mx - 3 + q * 1.5, my - 2 + (q & 1), '#c87c1c'); } });
      else list.push({ by: Y + h + 30, fn: () => { const mx = X + w / 2, my = Y + h + 20; R(c, mx - 1, my - 30, 3, 34, '#3c8c48'); R(c, mx, my - 30, 1, 34, '#7cd07c'); ell(c, mx - 7, my - 14, 6, 3, '#4cac5c'); ell(c, mx + 7, my - 20, 6, 3, '#4cac5c'); const b = sin(t * 1.5) * 1.2; ell(c, mx, my - 40 + b, 9, 13, '#2c7c48'); ell(c, mx, my - 41 + b, 8, 12, '#5cbc6c'); ell(c, mx - 2, my - 44 + b, 3, 6, '#9ce49c'); ell(c, mx, my - 52 + b, 3.4, 3, '#ff9cc8'); if (s.s === 3) { ell(c, mx, my - 50 + b, 8, 4, '#ffffff'); } if (mod(t, 3) < 1.6) text(c, 'z', mx + 9, my - 62 + b - mod(t, 3) * 4, '#ffffff'); } }); } }
    // la rivière gelée (hiver)
    if (s.s === 3) list.push({ by: -260, fn: () => { for (let j = 35; j < 50; j++) for (const i of [24, 25]) { if (bois.g(i, j) !== 'w') continue; const X = (bois.x0 + i) * 16 - cx, Y = (bois.y0 + j) * 16 - cy; if (X < -16 || X > W || Y < -16 || Y > H) continue; R(c, X, Y, 16, 16, '#cfeaf8'); R(c, X + 1, Y + 1, 14, 14, '#e8f8ff'); if (hash(i, j, 3482) > 0.5) { R(c, X + 3, Y + 5, 6, 1, '#a8d4ec'); R(c, X + 8, Y + 6, 4, 1, '#a8d4ec'); } P(c, X + 4 + (j & 3) * 2, Y + 3, '#ffffff'); } } });
    // le pont de lianes, et son rideau de feuilles (sauf en automne)
    { const [X, Y, w, h] = rect(bois.passe.lianes); if (X > -80 && X < W + 80 && Y > -90 && Y < H + 60) { list.push({ by: -250, fn: () => { for (let q = 0; q < w; q += 5) { R(c, X + q, Y + 4, 4, h - 8, '#a87c54'); R(c, X + q, Y + 4, 4, 1, '#d8b088'); } R(c, X, Y + 3, w, 1, '#6c8c3c'); R(c, X, Y + h - 4, w, 1, '#6c8c3c'); } });
      if (s.s !== 2) list.push({ by: Y + cy + h + 2, fn: () => { const P_ = s.s === 0 ? ['#2c6c3c', '#4cac5c', '#ffb4d8', '#ffffff'] : s.s === 3 ? ['#5c7c8c', '#a8c4d0', '#ffffff', '#ffffff'] : ['#1c5c2c', '#3c8c3c', '#6cc45c', '#a8e48c']; for (let q = 0; q < 70; q++) { const a0 = X - 4 + hash(q, 1, 3483) * (w + 8), b0 = Y - 34 + hash(q, 2, 3483) * (h + 34), k = hash(q, 3, 3483); disc(c, a0, b0 + sin(t * 1.4 + q) * 0.6, 4 + k * 3, P_[k > 0.85 ? 3 : k > 0.6 ? 2 : k > 0.3 ? 1 : 0]); } } }); } }
    // les dalles et la porte de l'écho, l'écho lui-même
    if (!s.p) { const [X, Y, w, h] = rect(bois.passe.echo); list.push({ by: Y + cy + h - 1, fn: () => { c.save(); c.globalCompositeOperation = 'lighter'; for (let q = 0; q < 26; q++) { c.globalAlpha = 0.18 + 0.1 * sin(t * 3 + q * 0.6); R(c, X + 1, Y + h - q, w - 2, 1, '#5ce0f0'); } c.restore(); c.globalAlpha = 1; R(c, X - 2, Y - 12, 3, h + 12, '#3c8c9c'); R(c, X + w - 1, Y - 12, 3, h + 12, '#3c8c9c'); R(c, X - 2, Y - 13, w + 4, 3, '#7cd8e8'); disc(c, X + w / 2, Y - 2, 5, '#e8fcff'); R(c, X + w / 2, Y - 6, 1, 4, '#3c8c9c'); R(c, X + w / 2, Y - 2, 3, 1, '#3c8c9c'); } });
      bois.dalles.forEach((p, k) => { const on = pied && (pied[0] === k || pied[1] === k); if (!on) return; const X = p[0] * 16 + 8 - cx, Y = p[1] * 16 + 8 - cy; list.push({ by: -240, fn: () => lum(0.25 + 0.08 * sin(t * 6), () => ell(c, X, Y, 12, 9, '#7cf0ff')) }); });
      if (echo && z === 'b') { const [, x, y, d] = echo, im = C.heroF[d] && C.heroF[d][0]; if (im) list.push({ by: y + 16, fn: () => { const s2 = silh(im, '#7ce8ff'); c.globalAlpha = 0.5; c.drawImage(s2 || im, round(x - cx) - ((im.width - 16) >> 1), round(y - cy) + 16 - im.height); c.globalAlpha = 0.35; c.drawImage(im, round(x - cx) - ((im.width - 16) >> 1), round(y - cy) + 16 - im.height); c.globalAlpha = 1; } }); } }
    // l'aiguille de l'Horloge-Fleur, et le pont de pétales
    { const h = s.hr, cible = (h % 12) / 12 * 2 * PI; hv = hv + ((cible - hv + 3 * PI) % (2 * PI) - PI) * 0.15; const X = bois.horloge.x - cx, Y = bois.horloge.y - cy; if (X > -80 && X < W + 80 && Y > -60 && Y < H + 60) list.push({ by: -590, fn: () => { const u = hv - PI / 2, L = 34; for (let q = 0; q < L; q++) { const x = X + cos(u) * q, y = Y + sin(u) * q * bois.horloge.K; R(c, round(x) - 1, round(y) - 1, 3, 3, '#5c3c14'); } for (let q = 0; q < L; q++) { const x = X + cos(u) * q, y = Y + sin(u) * q * bois.horloge.K; P(c, round(x), round(y) - 1, q > L - 6 ? '#ffffff' : '#ffe07c'); } disc(c, X, Y - 1, 3, '#e4b440'); if (t - fini4 < 0.5) lum(0.4 * (1 - (t - fini4) / 0.5), () => ell(c, X, Y, 60, 38, '#ffe07c')); } }); }
    if (s.o) { const [X, Y, w, h] = rect(bois.passe.petales); if (X > -80 && X < W + 80) list.push({ by: -250, fn: () => { for (let q = 0; q < 60; q++) { const a0 = X + hash(q, 1, 3484) * w, b0 = Y + 2 + hash(q, 2, 3484) * (h - 4), k = hash(q, 3, 3484); ell(c, a0, b0 + sin(t * 2 + q) * 0.8, 4 + k * 2, 2.6, k > 0.7 ? '#ffffff' : k > 0.35 ? '#ffb4d8' : '#e8a0ff'); } halo(c, X + w / 2, Y + h / 2, 30, '#ffd0e4', 0.12); } }); }
    sablier(c, cx, cy, list, t);
    if (film) dessFilm(c, cx, cy, list, devant, t);
    // les compteurs
    if (!scene && !film) { if (z === 'a') compteur(c, devant, 'Saison : ' + SAI[s.s].n, '#5c3c54', ['#c8508c', '#c88c1c', '#c0501c', '#3c7cb8'][s.s]); else if (z === 'b' && !s.p) compteur(c, devant, 'Dalles : ' + (pied ? (pied[0] >= 0 ? 1 : 0) + (pied[1] >= 0 && pied[1] !== pied[0] ? 1 : 0) : 0) + ' / 2', '#1c5c6c', '#1c8c9c'); else if (z === 'c' && !s.o && hero.tx - bois.x0 < 32) compteur(c, devant, 'Aiguille : ' + s.hr + (s.hr > 1 ? ' heures' : ' heure'), '#3c3c7c', '#5c4cb8'); } }

  return { tick, act, ko, mus, dessin, scene: () => scene || !!film, test: { a, ecrit, A, FIG, sync, cloche, levier, finale, retour, defi, CEL, HOR, ELOI, get film() { return film; }, get echo() { return echo; }, get pied() { return pied; }, HIST } };
};
