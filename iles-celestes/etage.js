// L'étage des échanges : Gédéon Groisdanslefrigo, ses deux habitués, et la machine qui s'allume. Décor : decor-etage.js. Écrans : echange.js.
// Acquis : F.ech (echange.js), F.ech.vu : déjà présenté.
'use strict';
C.OubliEtage = K => {
  const { g, O } = K, { say, ask, persist, hero, npcs, ent, R, disc, CB } = g, r = O.etage, X = C.echange, { sin, cos, PI, round, abs } = Math, T = () => g.T, QUI = 'Gédéon Groisdanslefrigo'; if (!r) return {};
  const MENU = () => ask(['Alors, on échange ?'], 'Gédéon', ['Créer un code', 'J\'ai un code', 'Comment ?', 'Plus tard'], s => s === 3 ? say(['Reviens quand tu veux. Je ne bouge pas. Le frigo non plus.'], QUI) : s === 2 ? aide() : lance(s ? 'code' : 'cree'));
  const aide = () => say(['C\'est facile. Toi et ton ami, vous montez tous les deux ici, chacun dans son jeu.', 'L\'un choisit « Créer un code ». Il obtient six signes. Il les envoie à l\'autre.', 'L\'autre choisit « J\'ai un code » et les tape. Et hop, vous êtes face à face !', 'Chacun pose un Pokémon sur la table. Si vous dites « Échanger ! » tous les deux, c\'est parti.', 'Et si Internet coupe, pas de panique : RIEN ne se perd. L\'échange se finit tout seul, plus tard.', 'L\'OBJET que tient ton Pokémon part AVEC lui. Même une MÉGA-GEMME ! Alors regarde bien avant de dire oui.', 'S\'il ne tient rien, tu peux joindre un objet de ton Sac. J\'ai déjà envoyé un sandwich comme ça.'], QUI, MENU);
  const lance = mode => X.lance(mode, q => {
    if (C.onOrder) C.onOrder(); else persist();
    const t = { recu: ['Bel échange ! J\'ai presque versé une larme. C\'était l\'oignon.', 'Prends-en soin. Il a vu l\'intérieur d\'un tuyau, ça marque.'], rendu: ['L\'échange est annulé. Chacun garde le sien. On recommence quand tu veux.'], laisse: ['Va te promener. L\'échange se finira tout seul dès que ton ami revient.', 'Ton Pokémon attend dans la machine. Il est au frais. Elle est branchée sur le frigo.'] }[q]; if (t) say(t, QUI);
  });
  function parle() {
    if (!C.seul) return say(['La machine est en panne ici. Elle marche dans POKEWIXEL, le jeu tout seul.', 'En attendant, tu veux un yaourt ? Il est de l\'an dernier. Ou de celui d\'avant.'], QUI); const d = X.D();
    if (d.p) return ask(['Ton échange avec ' + d.p.nom + ' n\'est pas fini ! Ton ' + CB.nomDe(d.p.mien) + ' est dans la machine.', 'On va voir si ' + d.p.nom + ' est là ?'], QUI, ['On va voir', 'Plus tard'], s => { if (!s) lance('reprend'); });
    if (!d.vu) { d.vu = 1; persist(); return say(['(Il a la tête dans le frigo. Il mâche. Il se retourne.)', 'Mmmh ? Oh ! Un client ! Bonjour. Je suis GÉDÉON GROISDANSLEFRIGO.', 'Oui, encore un Gédéon. On est une grande famille. Celui d\'en bas rachète des Pokémon. Moi, je les ÉCHANGE.', 'Avec un AMI À TOI. Un vrai. Qui joue au même jeu, chez lui, loin, n\'importe où !'], QUI, aide); }
    MENU();
  }
  const la = (i, j, o) => ent(...r.abs(i, j), o), ge = r.ge = la(2, 3, { sh: 0, ch: 9, dir: 3, name: QUI }); ge.act = () => { ge.dir = [3, 2, 1, 0][hero.dir]; parle(); };
  npcs.push(ge, la(9, 7, { sh: 2, ch: 3, dir: 2, name: 'Zélie', talk: [['Avec mon frère, on s\'échange le même Magicarpe depuis trois ans.', 'Aujourd\'hui, c\'est mon tour. Je suis tellement contente !'], ['Il est revenu plus lourd. Je crois que Gédéon lui donne à manger.']] }),
    la(13, 7, { sh: 2, ch: 4, dir: 1, name: 'Côme', talk: [['J\'ai échangé un Pokémon avec quelqu\'un de très loin. Il m\'a écrit « merci » avec trois M.', 'Depuis, j\'apprends à dire « mmmerci ».'], ['Le croissant entamé ? C\'est Gédéon. Il dit qu\'il l\'a échangé contre du vide.']] }));
  return {
    dessin(c, cx, cy, rm, list, { lum }) {
      if (rm !== r) return; const t = T(), X0 = r.machine[0] - cx, Y0 = r.machine[1] - cy, vif = !!(X.lien && X.lien.s), A = r.frigo[0] - cx, B = r.frigo[1] - cy;
      // des points de lumière courent dans l'arc de verre ; plus vite quand un salon est ouvert
      list.push({ by: r.machine[1] + 27, fn: () => { for (let q = 0; q < 6; q++) for (const d of [0, 1]) { const u = (t * (vif ? 0.7 : 0.22) + q / 6 + d * 0.08) % 1, a = (d ? u : 1 - u) * PI; R(c, round(X0 - cos(a) * 40) - 1, round(Y0 - 1 - sin(a) * 27) - 1, 2, 2, d ? '#f08a3c' : '#3fae6a'); } if (sin(t * 4) > 0) R(c, X0 - 4, Y0 + 7, 8, 1, '#bfe6ff'); } });
      list.push({ by: -700, fn: () => lum(0.2 + 0.05 * sin(t * 2), () => { C.ell(c, X0 - 35, Y0 + 20, 26, 12, '#ff8c7c'); C.ell(c, X0 + 35, Y0 + 20, 26, 12, '#7cb8ff'); C.ell(c, A, B + 46, 26, 12, '#fff0a8'); }) });
      // un peu d'air froid sort du frigo, et des miettes volent quand Gédéon mange
      list.push({ by: r.frigo[1] + 34, fn: () => { for (let q = 0; q < 6; q++) { const u = (t * 0.35 + q / 6) % 1; c.globalAlpha = sin(u * PI) * 0.35; disc(c, A - 8 + q * 4, B + 14 + u * 26, 2 + u * 4, '#ffffff'); } c.globalAlpha = 1; } });
      if (ge.dir === 3) list.push({ by: ge.y + 17, fn: () => { if (sin(t * 9) < 0.1) return; const x = ge.x - cx, y = ge.y - cy; R(c, x + 1, y - 5 + (t * 20 | 0) % 7, 1, 1, '#f4a060'); R(c, x + 14, y - 4 + (t * 17 | 0) % 7, 1, 1, '#ffe07c'); } });
    },
    tick: () => { if (ge.dir !== 3 && abs(hero.tx - ge.tx) + abs(hero.ty - ge.ty) > 2) ge.dir = 3; return false; },
    mus: q => q === r ? 'centre' : null, test: { parle, aide }
  };
};
