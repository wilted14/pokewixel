// Le Manuel du menu (2026-12-13) : un petit guide pour savoir où cliquer, qui vend quoi et où aller.
// Ici, seulement les textes et les petits dessins ; l'écran (liste des chapitres, pages, flèches) est dans combat.js (manuelScreen, drawManuel).
// Une page = un titre et des lignes. Une ligne qui commence par « - » a une puce, par « ! » est un conseil (fond jaune). { f, h } : un dessin de h pixels de haut.
// Place : 28 lettres par ligne, une page ne doit pas dépasser la hauteur (outils/essai-manuel.js le vérifie).
'use strict';
C.MANUEL = u => {
  const { g, text, rbox, R, ITEM } = u, F = C.flags || {}, doigt = document.body.classList.contains('tactile'), k = a => C.nomTouche(a), px = id => ITEM[id].price + ' ₽';
  const clic = doigt ? 'Touche' : 'Clique sur', carte = doigt ? 'le bouton Carte' : 'Tab';
  /* ---------- les petits dessins ---------- */
  const carton = (y, h) => { rbox(40, y, 240, h, '#9fc0ea'); rbox(41, y + 1, 238, h - 2, '#eaf3ff'); };
  // une personne du jeu, avec son nom et l'endroit où elle se tient
  const pnj = (nom, ou, montre) => ({ h: 34, f: y => { carton(y, 34); C.figPnj && C.figPnj(g, nom, 48, y + 4); text(g, montre || nom, 74, y + 5, '#8a5a00'); text(g, ou, 74, y + 18, '#303850'); } });
  // le haut de la boutique, avec un doigt qui montre le filtre
  const filtre = { h: 36, f: (y, t) => { carton(y, 36); const x = 60, w = 160, on = Math.sin(t * 5) > 0; rbox(x - 2, y + 4, w + 4, 22, on ? '#e8483c' : '#f8d038'); rbox(x, y + 6, w, 18, '#2456b0'); rbox(x + 1, y + 7, w - 2, 16, '#fdf9ee'); const s = 'Balls malignes'; text(g, s, x + ((w - s.length * 8) >> 1), y + 9, '#8a5a00');
    for (let j = 0; j < 4; j++) { R(g, x + 5 + j, y + 14 - j, 1, 2 + j * 2, '#e8483c'); R(g, x + w - 6 - j, y + 14 - j, 1, 2 + j * 2, '#e8483c'); }
    const a = x + w + 8 + (on ? 0 : 2); for (let j = 0; j < 6; j++) R(g, a + j, y + 14 - j, 1, 2 + j * 2, '#e8483c'); R(g, a + 6, y + 12, 18, 6, '#e8483c'); } };
  // les trois comptoirs de la boutique
  const rayons = { h: 34, f: y => { carton(y, 34); [['pokeball', 'Balls'], ['potion', 'Soins'], ['ct:Surf', 'CT']].forEach(([id, n], i) => { const cx = 80 + i * 80; g.drawImage(ITEM[id].ic, cx - 8, y + 2); text(g, n, cx - n.length * 4, y + 19, '#303850'); if (i) R(g, 40 + i * 80, y + 4, 1, 26, '#9fc0ea'); }); } };
  const balls = L => ({ h: L.length * 17, f: y => L.forEach(([id, t], i) => { g.drawImage(ITEM[id].ic, 43, y + i * 17 - 1); text(g, ITEM[id].n, 63, y + i * 17 + 1, '#303850'); text(g, t, 278 - t.length * 8, y + i * 17 + 1, '#2c4a9a'); }) });
  const mega = { h: 22, f: (y, t) => { const x = 114, RB = ['#ff5a6a', '#ffb040', '#ffe860', '#6fe08a', '#5ac8ff', '#b07cff']; rbox(x, y + 2, 92, 17, '#27254a'); for (let p = 0; p < 88; p++) R(g, x + 2 + p, y + 4, 1, 13, RB[(((p + t * 40) / 15) | 0) % 6]); text(g, 'MÉGA !', x + 22, y + 5, '#ffffff', '#27254a'); } };

  /* ---------- où aller : la prochaine étape, d'après les badges ---------- */
  const ETAPES = [["L'Arène de Max", 'À Aubenuée, au nord-ouest de la fontaine.'], ["L'Arène de K6", "Sur l'Île des Foudres, au nord-est d'Aubenuée."], ["L'Arène de Toji", "Sur l'Île-Cascade, au sud de l'Île des Brumes."], ["L'Arène de Kinku", "Au Dojo des Cieux, en haut du Mont Kiaï."], ["L'Arène de Merguez", "Sur l'Île-Marmite, au sud du volcan."], ["L'Arène de Drake", 'Au Palais de Givre, dans les Cimes de Givre.'], ["L'Arène de MC RK9", 'Au Portail de la Nuit, au bout du Grand Ciel.'], ["L'Arène de Brandish", 'Dans la Carrière des Titans. Escalier près du Portail de la Nuit.'], ['La Ligue Pokémon', 'Soigne-toi et fais tes achats avant : on ne redescend pas !']];
  let nb = 0; while (nb < 8 && F['badge' + (nb ? nb + 1 : '')]) nb++;
  const ou = F.ou || {}, cv = b => !!((ou.b | 0) & b);
  const but = F.ligue ? (ou.fin ? ['Tu as fini l\'histoire !', 'Il reste la Tour de Combat, les cinq Rois du Safari, dix légendaires et les Pokémon dominants.'] : !ou.o ? ['Le grand rond d\'Aubenuée', 'Sur la première île, tout à gauche. Marche dessus, puis prends le pont à GAUCHE.'] : !cv(1) ? ['La Serre de Menthe', 'Terres Oubliées : au nord-ouest de la Savane. Elle garde la Fourchette.'] : !cv(2) ? ['Le Dojo de Brook', 'Dans le Marais, au sud de la Savane. Il garde le Couteau.'] : !cv(4) ? ['Le Fort des deux champions', 'Au Mont Boum, derrière le Désert. Merguez et Drake ont les derniers couverts.'] : ['Le Manoir de l\'Hôte', 'Au Domaine, derrière la grande grille. Soigne-toi avant d\'entrer.']) : nb === 6 && !F.lug ? ['Le Temple Céleste', 'Au bout du Grand Ciel. Attrape le géant qui y ronfle : il ouvre le portail vers la 7e Arène.'] : ETAPES[nb];

  const M4 = ['up', 'left', 'down', 'right'].map(k), marche = M4.join(M4.every(t => t.length === 1) ? '' : ' ');
  return [
    { n: 'Dernière mise à jour', d: 'Ce qui a changé le ' + C.MAJ.date + '.', ic: 'maj', maj: 1, P: C.MAJ.pages(F) },
    { n: 'Les touches', d: 'Marcher, parler, ouvrir le menu.', ic: 'ctrl', P: [
      ...(doigt ? [['La croix', 'Tu la veux plus grande ?', '- Va dans Menu, puis Options.', '- Touche « Taille de la croix ».', '! Normale, Grande ou Géante.'], ['Avec les doigts', '- Croix : marcher.', '- A : parler et valider.', '- B : revenir en arrière.', '- B gardé enfoncé : courir.', '- Petits boutons : Menu, Carte', '! Dans les listes, touche la ligne voulue.'], ['Ranger son équipe', '- Glisse un Pokémon à sa place.', '- Ou touche « Ranger », puis sa nouvelle place.', '- Marche aussi dans la Boîte PC.', '! « Infos » : lire une attaque.']]
        : [['Au clavier', '- Marcher : flèches ou ' + marche, '- Parler, valider : ' + k('act') + ' ou Entrée', '- Courir : garde ' + k('run') + ' enfoncé', '- Menu et retour : Échap'],
          ['Raccourcis', '- Sac : ' + k('bag'), '- Équipe : ' + k('team'), '- Carte : Tab', '- Les changer : Options', '! À la souris, tout se clique : lignes, onglets, flèches.']]),
      ['Avec une manette', '- A : parler et valider', '- B : retour, ou courir', '- Y : Sac', '- L : Équipe', '- Start : Menu', '- Select : Carte'],
      ['Manette : l\'équipe', '- Y : prendre un Pokémon. Haut, bas, puis A.', '- A : sa fiche. Droite : la page Talent, puis A.', '- Pareil dans la Boîte PC.', '! L et R tournent les pages.'],
      ['Manette : en combat', '- Y sur une attaque : ce qu\'elle fait.', '- Y au menu : types et talents.', '- X face à un légendaire : recommencer la rencontre.']] },
    { n: 'Soigner ses Pokémon', d: 'C\'est gratuit, au Centre Pokémon.', ic: 'potion', P: [
      ['Au Centre', pnj('Infirmière Iluna', 'Centre, au comptoir'), 'Le Centre a un toit rouge. Parle à l\'infirmière : elle soigne tout, gratuitement.', '! Tous K.O. ? Tu reviens au Centre, déjà soigné.'],
      ['Où sont les Centres', '- Aubenuée', '- Halte des Alizés', '- Refuge du Bois', '- Île-Marmite', '- Cimes de Givre', '- Relais Céleste'],
      ['Sur la route', 'Des soigneurs attendent aussi sur les îles et près des Arènes.', 'Tu les reconnais à leurs lunettes de soleil.', '! Eux aussi, c\'est gratuit !']] },
    { n: 'Acheter des Balls', d: 'Et trouver les Balls normales.', ic: 'pokeball', P: [
      ['À la Boutique', pnj('Vendeuse Marine', 'Boutique, à gauche'), 'La Boutique a un toit bleu. Les Balls sont au comptoir de gauche.'],
      ['Où est la Poké Ball ?', filtre, 'Il ne reste que des Chrono ou des Rapide Balls ? Un filtre cache les autres.', '! ' + clic + ' son nom, tout en haut : choisis « Tout ».'],
      ['Laquelle choisir ?', balls([['pokeball', px('pokeball')], ['superball', px('superball')], ['hyperball', px('hyperball')]]), 'La plus chère attrape mieux.', '! Les trois sont dans le filtre « Simples ».'],
      ['Où sont les Boutiques', '- Aubenuée', '- Halte des Alizés', '- Île-Marmite', '- Cimes de Givre', '! Le toit est bleu, et les trois comptoirs sont partout les mêmes.'],
      ['Les petits étals', 'Un seul marchand, mais il vend tout :', '- Île des Foudres', '- Refuge du Bois', '- Dojo des Cieux', '- Relais Céleste', '- Temple Céleste']] },
    { n: 'Acheter des soins', d: 'Potions, Rappels et Baies.', ic: 'potion', P: [
      ['À la Boutique', pnj('Herboriste Flora', 'Boutique, au milieu'), '- Potion : rend des PV', '- Rappel : ranime un K.O.', '- Élixir : rend des PP', '- Guérison : soigne tout'],
      ['Trouver plus vite', 'Le rayon est long. Sers-toi du filtre, tout en haut :', '- PV, Statut, Rappels', '- PP, Boosts, Baies', '! Pour t\'en servir : Menu, Sac, puis l\'onglet Soins.'],
      ...(ou.o ? [['Les Super Bonbons', 'Un bonbon, c\'est un niveau de plus !', '- Dans les magasins des Terres Oubliées.', '- 10 000 ₽ pièce.', '! Pour en donner un : Menu, Sac, onglet Bonbons.']] : [])] },
    { n: 'Ranger ton Sac', d: 'Les sept poches.', ic: 'pc_portable', P: [
      ['Les poches', '- Balls, Soins, Combat', '- Bonbons, Méga, CT, Objets', 'Gauche et droite : changer de poche.', '! Combat : les objets à faire tenir, et les boosts.'],
      ['Une longue liste ?', '- Garde haut ou bas enfoncé.', '- Ou tire la liste avec le doigt ou la souris.', '- La molette marche aussi.']] },
    { n: 'CT, pierres, objets', d: 'Le comptoir de droite.', ic: 'ct:Surf', P: [
      ['Acheter une CT', pnj('Vendeur Marius', 'Boutique, à droite'), 'Une CT apprend une attaque. Elle sert autant de fois que tu veux !', '! Filtre « Équipe » : les CT utiles à ton équipe.'],
      ['Qui peut l\'apprendre ?', 'Dans le Sac, onglet CT, ton équipe est sous la liste.', '- Oui : il peut l\'apprendre.', '- Déjà : il la connaît.', '- Non : il ne peut pas.', '! Coche verte : utile à ton équipe.'],
      ['Utiliser une CT', '- Ouvre le Menu, puis le Sac.', '- Va sur l\'onglet CT.', '- Choisis la CT, puis le Pokémon.', '! Attaque oubliée ? Ta CT est toujours dans le Sac.'],
      ['Les neuf Évolis', 'Évoli a deux NOUVELLES évolutions !', '- Pierre Dragon : RYULI.', '- Pierre Métal : METALI.', '! Ses pierres sont en boutique, filtre « Pierres ».'],
      ['Leurs attaques uniques', 'Seulement en MÉGA. Elles prennent la place d\'une attaque.', '- METALI : Électrocanon.', 'Il peut paralyser.', '- RYULI : Vent Draconique.', 'La Vitesse d\'en face baisse.'],
      ['Au même comptoir', rayons, '- Filtre « Pierres » : pour faire évoluer.', '- Filtre « À tenir » : des objets à donner à tes Pokémon.']] },
    { n: 'Le Statator', d: 'Stats ' + window.C.statX + '. 10 achats maximum !', ic: 'statator', P: [
      ['À quoi ça sert ?', 'Toutes les stats d\'un Pokémon font ' + window.C.statX + '. Pour toujours !', 'Aussi fort qu\'un super chroma.', '- Il garde son objet tenu.', '! Un seul par Pokémon.'],
      ['Super, dans l\'herbe', 'Un super chroma sauvage t\'attend.', '- Tu le vois ? Il reste.', '- Tu t\'éloignes ? Il attend 10 minutes.', '! Après, il s\'en va.'],
      ['La force des couleurs', '- Super chroma : stats ' + window.C.statX + '.', '- Chromatique : stats ' + window.C.shinyX + ', comme un Pokémon normal.', '! Le super chroma est le plus fort.'],
      ['Pour quels Pokémon ?', '- Oui : les normaux.', '- Oui : les légendaires.', '- Oui : les fabuleux.', '- Non : les chromatiques.', '- Non : les super chroma.'],
      ['En acheter un', pnj('Docteur Biscoteau', 'Boutique, stand doré'), '- 130 000 ₽ pièce.', '- 10 achats maximum dans toute la partie !', '! Les petits étals en vendent.'],
      ['Le donner', '- Ouvre le Menu, puis le Sac.', '- Va sur l\'onglet Objets.', '- Choisis le Statator, puis le Pokémon.', 'Une flèche verte le montre.', '! C\'est définitif. Choisis bien !'],
      ['En face aussi !', 'Ton Pokémon a des stats ' + window.C.statX + ' ?', '- De grands dresseurs sortent un Statator, en plein combat.', '! Une flèche verte le montre.']] },
    { n: 'Les Pigments', d: 'Choisis la couleur de tes Pokémon.', ic: 'pigment', P: [
      ['À quoi ça sert ?', 'Il rend un chromatique super chroma.', '- Pokémon normal : non !', '- Sa couleur est tirée au hasard, parmi 12.', '- Ses stats font ' + window.C.statX + '.', '! Les doublons sont rares.'],
      ['Les 12 couleurs', '- Dix Types, de I à X.', '- L\'Éclat et l\'Ombre : 3 % chacune.', 'Les super chroma sauvages ont les mêmes couleurs.', '! Éclat et Ombre, dans la nature : 2 % chacune.'],
      ['L\'Éclat et l\'Ombre', 'Leur style change selon le Pokémon.', '- Éclat : nacre, glacier ou opale.', '- Ombre : braise ou noir et blanc.', '! Une famille, un seul style.'],
      ['Les reconnaître', 'Un signe suit le nom du Pokémon.', '- Étoile rouge : super chroma.', '- Losange nacré, bleu et rose : Éclat.', '- Lune sombre et braise : Ombre.'],
      ['En acheter un', pnj('Coloriste Iris', 'Boutique, tapis violet'), '- 50 000 ₽ pièce.', '- 80 000 ₽ après la Ligue.', '! Autant que tu veux.'],
      ['L\'utiliser', '- Ouvre le Menu, puis le Sac.', '- Va sur l\'onglet Objets.', '- Choisis le Pigment, puis le Pokémon.', '- Puis : Tirer une couleur.'],
      ['Changer de couleur', '- Ouvre la fiche du Pokémon.', '- Bouton Couleurs, sous son image.', '- Un cadenas : pas encore débloquée.', '! Une couleur débloquée l\'est pour toujours.']] },
    { n: 'Réapprendre', d: 'Retrouver une attaque oubliée.', ic: 'elixir', P: [
      ['Voir Mémoria', pnj('Mémoria', 'Centre, à droite'), 'Elle est dans tous les Centres Pokémon, et c\'est gratuit !', 'Elle rend les attaques oubliées.'],
      ['Toutes les attaques', 'Un Pokémon peut retrouver toutes celles de son espèce.', '- Même sa signature.', '- Sa fiche, page Attaques : bouton Changer.', '! Il faut le bon niveau.'],
      ['Les étoiles', 'Dans la liste de Mémoria, une étoile montre une attaque signature.', 'Une petite gemme : un cadeau de sa Méga.', '! Pour une CT, pas besoin d\'elle : ouvre ton Sac.']] },
    { n: 'Vendre des Pokémon', d: 'Gagner de l\'argent.', ic: 'masterball', P: [
      ['Le revendeur', pnj('Revendeur Gédéon', 'Boutique, à droite'), 'Il achète les Pokémon de ta Boîte PC, jamais ceux de ton équipe.', '- Coche, puis « Vendre la sélection », deux fois.'],
      ['Ce qui vaut cher', '- Un Pokémon évolué, et de haut niveau.', '- Un rare, ou un légendaire.', '- Un chromatique, surtout super.', '! Éclat et Ombre : une fortune.'],
      ['Les plus chers', 'L\'Éclat et l\'Ombre valent une fortune ! En plus du prix :', '- Attrapé ainsi : 800 000 ₽.', '- Par un pigment : 400 000 ₽.', '! Une vente ne s\'annule pas.'],
      ['Et en acheter ?', 'Personne ne vend de Pokémon ici.', 'Il faut les attraper : marche dans les hautes herbes.', '! Rares et chromatiques : ils se vendent très cher. Réfléchis bien !']] },
    { n: 'Attraper', d: 'Les bons gestes.', ic: 'superball', P: [
      ['Pas à pas', '- Fais baisser ses PV.', '- Endors-le si tu peux.', '- Choisis Sac, onglet Balls.', '- Le pourcentage vert montre tes chances.'],
      ['La CT Faux-Chage', 'Elle laisse toujours 1 PV. Parfait pour attraper !', '- Boutique, comptoir des CT.', '- 1 500 ₽, pour toujours.', '! Ceux des dresseurs ne s\'attrapent pas.'],
      ['Le bouton Reset', 'Contre un légendaire, le bouton Reset recommence la rencontre.', 'Utile si tu l\'as mis K.O. trop vite, ou pour chercher un chromatique.'],
      ['Compter les rencontres', '- R : recommencer la rencontre.', '- E : voir ou cacher le numéro.', 'Il est en haut, à gauche.', '! Après ta première attaque, E sert à valider.']] },
    { n: 'Le jour et la nuit', d: 'L\'heure change les Pokémon.', ic: 'maj', P: [
      ['L\'horloge', 'Elle est sous les boutons Menu et Carte.', '- Une journée : 12 minutes.', '- Soleil : le jour.', '- Soleil orange : le soir.', '- Lune : la nuit.'],
      ['Qui sort, et quand ?', 'Dans les hautes herbes :', '- Le jour : les oiseaux, les papillons, les fleurs.', '- La nuit : les hiboux, les chats, les fantômes.', '! Les niveaux ne changent pas.'],
      ['Ceux qui s\'en moquent', 'Pas d\'horaires pour eux :', '- dans les grottes,', '- au Safari,', '- les légendaires.', '! Certains Pokémon évoluent le jour, ou la nuit.']] },
    ...(window.C.seul ? [{ n: 'Échanger avec un ami', d: 'Avec un code, par Internet.', ic: 'pc_portable', P: [
      ['Où aller ?', pnj('Gédéon Groisdanslefrigo', 'Centre, à l\'étage'), '- L\'escalier est à gauche.', '- Ton ami y va aussi, dans son jeu.'],
      ['Se retrouver', '- L\'un : Créer un code.', '- Il envoie les six signes.', '- L\'autre : J\'ai un code.', '! Gardez le jeu ouvert tous les deux.'],
      ['Échanger', '- Choisir : celui que tu donnes.', '- Voir : celui de ton ami.', '- Échanger : il faut deux oui.', '! Tu changes d\'avis ? Annule.'],
      ['Les règles', '- Pas plus fort que tes badges.', '- Garde un Pokémon en forme avec toi.', '- L\'objet tenu part AVEC lui, même une Méga-Gemme !', '- Tu peux joindre un objet du Sac.'],
      ['Et si ça coupe ?', 'Rien ne se perd !', '- L\'échange se finit tout seul quand vous rejouez.', '- Ou va voir Gédéon.', '! Ne recharge pas une vieille copie.']] }] : []),
    { n: 'Équipe et Boîte PC', d: 'Ranger, échanger, équiper.', ic: 'pc_portable', P: [
      ['Ton équipe', '- 6 Pokémon au maximum.', '- Glisse une ligne pour changer l\'ordre.', '- Valide un Pokémon pour voir sa fiche.', '- Bouton Suivre : il marche derrière toi.'],
      ['La Boîte PC', 'Les Pokémon en trop vont dans la Boîte.', 'Elle s\'ouvre partout : Menu, puis Boîte PC.', '- Elle ne soigne pas.', '! Le Pokémon offert par un champion t\'y attend.'],
      ['Sexe et nature', 'Mâle, femelle, ou sans sexe.', '- Nature : +10 % sur une stat, -10 % sur une autre.', '- Fiche, Statistiques, bouton Nature.', '! Change-la quand tu veux.'],
      ['Donner un surnom', '- Menu, puis Équipe.', '- Choisis un Pokémon.', '- Bouton Surnom, en bas.', '! Nom vide : il reprend son vrai nom.'],
      ['Donner un objet', '- Menu, puis Équipe.', '- Choisis un Pokémon.', '- Bouton Objet, en bas.', '! Un objet revient toujours après le combat.'],
      ['Les objets adverses', 'Certains dresseurs en donnent aussi !', '- Ceinture Force : survit à un gros coup. Touche-le d\'abord un peu.', '- Restes, baies : il se soigne.'],
      ['Il ne monte plus ?', 'Chaque Arène gagnée fait monter la limite de niveau.', 'Ta limite : niveau ' + C.capLv() + '.', ...(C.capLv() < 100 ? ['! ' + (nb < 8 ? 'Gagne le prochain badge pour aller plus haut.' : !F.ligue ? 'Bats la Ligue pour aller plus haut.' : !ou.o || C.capLv() < 90 ? 'Bats le prochain champion des Terres Oubliées.' : 'Finis l\'histoire des Terres Oubliées.')] : [])]] },
    { n: 'Méga-Évolution', d: 'La gemme et le bouton.', ic: 'megaball', P: [
      ['Comment faire', '- Trouve la Méga-Gemme de ton Pokémon.', '- Donne-la-lui : Équipe, sa fiche, bouton Objet.', '- En combat : Attaque, puis ce bouton.', mega],
      ['Trouver les gemmes', 'Des personnes les donnent, un peu partout.', 'Parle à tout le monde ! Quand une gemme est donnée, on te dit souvent où chercher la suite.', '! Une seule Méga par combat.'],
      ['Un nouveau type', 'Iguolta est Électrik. Sa Méga devient aussi Feu !', '- Avec la gemme, il apprend des attaques Feu.', '- Par CT, ou chez Mémoria.', '! Pareil pour toutes les Méga qui gagnent un type.'],
      ['Les revoir en grand', '- Menu, puis Pokédex.', '- Première ligne : Méga-Évolutions.', '- Valide une Méga : elle prend tout l\'écran.', '! En gris : pas capturée. Une ombre : jamais croisée.'],
      ...(ou.o ? [['Aux Terres Oubliées', '- Bats un dresseur à Méga : il donne sa gemme.', '- Un champion offre un Pokémon sur trois.', '! Déjà battu ? Retourne lui parler.']] : [])] },
    { n: 'Carte et voyage', d: 'Se repérer et voler.', ic: 'ct:Vol', P: [
      ['La carte', '- Ouvre-la avec ' + carte + '.', '- Le rond rouge, c\'est toi.', '- En blanc : les lieux déjà visités.', '! Choisis un lieu : la carte dit ce qu\'on y trouve.'],
      ...(ou.o ? [['Les Terres Oubliées', 'La carte a une DEUXIÈME page !', '- Va au bout, à GAUCHE.', '- Ou touche « < Terres Oubliées ».', '! Avec un « ? » : pas encore visité.']] : []),
      ['Voler', 'Pas besoin de CS ni de badge !', '- Va dehors et ouvre la carte.', '- Choisis un lieu déjà visité.', '- Valide : tu t\'envoles !', '! Pas de Pokémon Vol ? Bekipan te porte.'],
      ...(F.jet ? [['Le jetpack', doigt ? 'Touche le bouton Jet pour décoller.' : 'Touche ' + k('jet') + ' : décoller, et se poser.', 'Il sert à passer d\'île en île dans le Grand Ciel.']] : [])] },
    ...(ou.o ? [{ n: 'Safari et légendes', d: 'À faire aux Terres Oubliées.', ic: 'safariball', P: [
      ['Les maisons', 'Une porte ? Entre !', '- Dedans, quelqu\'un a un cadeau.', '- L\'Hôtel soigne, à la réception.', '! L\'Usine s\'ouvre par le sud.'],
      ['Le Safari', '- 50 Safari Balls et 10 minutes.', '- APPÂT : la prochaine Ball compte double.', '- BLAGUE : +25 %, trois fois au plus. Et il ne s\'enfuit pas.'],
      ['Les étages du Safari', 'Plus tu montes :', '- plus il y a de STARTERS. Ils ne vivent QU\'ICI !', '- plus il y a de chromatiques, à partir de l\'étage 3.', '! Le meilleur est à l\'étage 5.'],
      ['Les étages', '- Il y en a cinq.', '- Les champions ouvrent les suivants.', '! Sur chacun, un ROI garde une Méga-Gemme.'],
      ['Les Rois', 'Ils se BATTENT et méga-évoluent.', '- Le chrono tourne toujours.', '- R relance. Chromatique : 100 % !', '! Sa Méga-Gemme est à toi.'],
      ['Les cachés du Safari', 'Des gens se déguisent !', '- Seize en tout, du 1er au 5e étage.', '- Un détail les trahit.', '! Chacun donne une Méga-Gemme.'],
      ['Les introuvables', 'Une ÉTOILE D\'OR brille au-dessus de l\'herbe ?', '- Un starter, en 1re forme.', '- Plus tu montes, plus c\'est rare.', '! Les plus rares : étage 5.'],
      ['Trois légendaires', 'Ils ont chacun leur Méga-Gemme.', '- REGIELEKI : ouest de la Gare.', '- LUNALA : nord du Marais.', '- KORAIDON : milieu du Désert.', '! Une énigme, puis le combat.'],
      ...(ou.fin ? [['Le grand absent', 'ZYGARDE a déménagé.', '- Sa grotte n\'est plus au Grand Ciel.', '- Il est très bien caché.', '! Lis le panneau, devant son ancienne grotte.']] : []),
      ['Le Ciel Perdu', 'Il faut le jetpack !', '- Domaine, au sud-ouest : la PISTE D\'ENVOL.', '- Au nord : MEW.', '- À l\'ouest : RUGIT-LUNE.', '- À l\'est : FULGURIS.'],
      ['La Tour du Soleil', 'Tout en haut habite HO-OH.', '- Vole dans la colonne dorée, au milieu du Ciel Perdu.', '- Il faut le jetpack.', '! Reste dans le rond de soleil.'],
      ['Sur la terre aussi', '- REGIDRAGO : Crypte du Dragon, au Mont Boum.', '- KRAKOS : Dojo du Poulpe, dans la Savane.', '! Chacun a sa Méga-Gemme.'],
      ['La Tour de Combat', ou.fin ? 'Elle est ouverte, à l\'est du Domaine.' : 'Elle ouvre à la toute fin de l\'histoire.', '- Cinquante étages, puis sans fin.', '- Un soin tous les 5 étages.', '- Échange tes Jetons à l\'entrée.']] }] : []),
    ...(F.ligue && F.mai ? [{ n: 'La deuxième Ligue', d: 'Le Conseil veut sa revanche.', ic: 'masterball', P: [
      ['La lettre', 'Le Conseil t\'a écrit !', '- Va au Palais, dans le hall.', '- Parle à Firmin, le majordome.', '! Soigne-toi et fais tes achats avant.'],
      ['Les règles', '- Cinq maîtres, dans l\'ordre.', '- La porte s\'ouvre quand tu gagnes.', '- Pas de retour en arrière.', '- Une défaite : on recommence.', '! Elle ne se gagne qu\'UNE fois.'],
      ['Pour y arriver', 'Plus forts, plus malins.', '- Trois super chromatiques chacun.', '- Donne un objet à tous les tiens.', '! Emporte Guérisons et Rappels.'],
      ['Le cadeau', 'Un pigment unique, au choix :', '- l\'Éclat, ou l\'Ombre.', '- Pour un chromatique.', '- Firmin le garde, au besoin.', '! Un seul dans tout le jeu.'],
      ['Sortir du Palais', 'Chez le Maître et au Panthéon :', '- un rond de lumière, au sol.', '- Marche dessus : te voilà dehors.', '! Éteint pendant une Ligue.']] }] : []),
    ...(F.lg && F.lg.d && F.lg.d.fini ? [{ n: 'La troisième Ligue', d: 'La dernière, la plus dure.', ic: 'masterball', P: [
      ['Encore une !', 'Firmin ouvre les portes une dernière fois.', '- Plus dure que la deuxième.', '- Une seule victoire possible.', '! Va le voir, dans le hall.'],
      ['Ce qui change', '- Le Maître joue presque tout en MÉGA.', '- Leurs équipes sont au complet.', '- Une défaite : on recommence.', '! Prépare six Pokémon solides.'],
      ['Les cadeaux', '- Un pigment : l\'Éclat, ou l\'Ombre.', '- Des Super Bonbons.', '- 150 000 ₽.', '! Une troisième photo, aussi.']] },
    { n: 'Évolia', d: 'La région des Évolis.', ic: 'masterball', P: [
      ['Y aller', (ou.ev || {}).a ? 'Tu connais le chemin !' : 'Marche dehors : une stagiaire te cherche partout !', '- Domaine, au sud-ouest : la PISTE D\'ENVOL.', '- Choisis ÉVOLIA.', '! Il faut le jetpack.'],
      ['Les neuf lanternes', 'Elles sont éteintes. Une lanterne, une MÉGA à battre.', '- Cinq mondes, autour du Val.', '- Les arches y mènent.', '! Dans l\'ordre que tu veux.'],
      ['Les cinq énigmes', 'Chaque monde a la sienne.', '- Elle ouvre le nord du monde.', '- Un compteur, en bas, te guide.', '! Lis le panneau de l\'arche.'],
      ['Jamais les mains vides', 'Chaque Méga battue t\'offre :', '- un Évoli déjà évolué (Boîte PC),', '- deux Super Bonbons,', '- et souvent une pierre.', '! Parfois, il est chromatique !'],
      ['Une seule Méga', 'Neuf lanternes allumées ?', '- UNE Méga part avec toi.', '- Les autres rentrent.', '- R relance la rencontre.', '! C\'est définitif. Choisis bien !'],
      ['Et après ?', '- Les autres t\'accordent UNE revanche, chez elles.', '- Battue, elle part pour toujours.', '! La carte a une page ÉVOLIA : vole où tu veux.']] },
    { n: 'La Tour Céleste', d: 'Tout en haut du ciel.', ic: 'masterball', P: [
      ['Y aller', (ou.arc || {}).a ? 'Tes ailes connaissent le chemin !' : 'Le PORTAIL DU CIEL est ouvert !', '- Tout à gauche de la SAVANE.', '- Prends le GRAND ESCALATOR.', '! ANGÈLE t\'attend en haut.'],
      ['Les quatre étages', '- 1 : le rayon, au CRISTAL.', '- 2 : chaque étoile, UNE fois.', '- 3 : le pont va briller.', '- 4 : pousse les deux astres.', '! Lis les panneaux.'],
      ...((ou.arc || {}).v ? [['Les trois royaumes', 'Au Sommet, parle à celui que tu veux suivre.', '- X, le feu. Y, le jardin. Z, le noir.', '- Trois VEILLEURS, trois sceaux.', '- Puis le trône, au nord.'],
      ['Un seul Arceus', 'Choisis bien : X, Y ou Z, c\'est pour toujours.', '- Il tient sa MÉGA-GEMME.', '- R relance la rencontre.', '- Tu perds ? Il t\'attend.', '! Après, les trois mondes rouvrent.']] : [])] }] : []),
    ...(F.ligue && F.mai && F.mai.d ? [{ n: 'Le mot de Max', d: 'Un temple, un grand W.', ic: 'masterball', P: [
      ['Le mot de Max', 'Un mot est posé devant son Arène, à Aubenuée.', '- Lis-le.', '- Puis va tout en bas d\'Aubenuée : un portail violet.', '! Il tourne. Saute dedans.'],
      ['Les 8 adeptes', 'Ils sont bien cachés. Enfin, ils croient.', '- 3 dans les Jardins.', '- 4 dans la Nef.', '- Le dernier devant l\'autel.', '! Les Pokémon rares aiment les herbes violettes.'],
      ['La Grande Porte', 'Elle est tout au fond.', '- Frappe. Écoute.', '- Il demande du PAPIER.', '! Pas assez épais ? Plie.'],
      ['Le Grand W', 'Il méga-évolue en plein combat.', '- R relance la rencontre.', '- Tu peux le capturer : il a sa Méga-Gemme.']] }] : []),
    ...((F.ou || {}).cb ? [{ n: 'Le Bois du Temps', d: 'Celebi et le grand sablier.', ic: 'masterball', P: [
      ['Le Bois du Temps', 'Derrière l\'arbre du Jardin Qui Attend.', '- Hortense ouvre la porte.', '- Pas de chrono, ici.', '! Une infirmière, près de l\'entrée.'],
      ['Les saisons', 'Une cloche change la saison.', '- Chaque passage a SA saison.', '- Une cloche sur chaque île.', '! Lis les panneaux.'],
      ['L\'écho', 'Ton écho refait tes pas, 5 secondes après.', '- Deux dalles, en même temps.', '! Une pour toi, une pour lui.'],
      ['L\'Horloge-Fleur', 'Le levier fait avancer l\'aiguille.', '- Quelle heure ? Celle où Celebi est partie.', '! Éloi s\'en souvient.'],
      ['Méga-Celebi', 'Au combat, elle est déjà en Méga.', '- R relance la rencontre.', '- Elle porte sa Méga-Gemme.', '- Elle te suit en Méga.', '! Normale ? Parle à Hortense.'],
      ['Les herbes du Bois', 'Des Pokémon jamais vus ailleurs !', '- Pas les mêmes dans les trois parties du Bois.']] }] : []),
    { n: C.seul ? 'Options, sauvegardes' : 'Les Options', d: C.seul ? 'Réglages, trois parties.' : 'Sons, texte, touches.', ic: C.seul ? 'sauve' : 'ctrl', P: [
      ['Les Options', '- Ouvre le Menu, puis Options.', '- Sons et Musique : le volume.', '- Vitesse du texte.', doigt ? '- Taille de la croix.' : '- Les touches du clavier.', '! ' + (C.seul ? 'Elles sont aussi sur l\'écran titre.' : 'Les réglages restent, même si tu quittes.')],
      ...(C.seul ? [['Ta partie', 'Le jeu garde ta partie tout seul, à chaque étape.', '- Menu, Sauver : au cas où.', '- Menu, Titre : pour sortir.'],
        ['Trois sauvegardes', 'Écran titre, bouton Sauvegardes : il y a trois places.', '- Case vide : nouvelle partie.', '- Case pleine : continuer.', '! Chacun la sienne : rien ne se mélange.'],
        ['Garder sa partie', 'Historique effacé : la partie est perdue !', '- Télécharger : une copie.', '- Charger : elle revient.', '! Un fichier modifié est refusé.']] : [])] },
    { n: 'Où aller ?', d: 'Ta prochaine étape.', ic: 'carte', P: [
      [F.ligue ? 'Bravo !' : 'Ta prochaine étape', ...(nb < 8 ? ['Badges : ' + nb + ' sur 8'] : []), '! ' + but[0], but[1]],
      ['Pour t\'amuser', '- Les Pokémon dominants : une aura les entoure.', '- Les grottes des légendaires.', '- Les énigmes des îles.', '! Perdu ? Lis les panneaux et parle aux gens.']] },
  ];
};
