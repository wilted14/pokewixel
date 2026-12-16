// La dernière mise à jour : le petit message au lancement (jeu.js, majTick) et le récapitulatif, premier chapitre du Manuel (manuel.js).
// À CHAQUE PUBLICATION : changer « id » et « date », et réécrire les pages (28 lettres par ligne, outils/essai-manuel.js vérifie la hauteur). faire-depot.cjs prévient si on oublie.
// Une page = [titre, lignes...], comme dans le Manuel. Ne jamais dire où sont les cachettes. Parler d'un lieu seulement à qui y est déjà allé.
'use strict';
(() => {
  const C = window.C || (window.C = {});
  /* les retours limités : Mewtwo au Temple du Grand W et Lugia au Temple Céleste, un de plus de chaque par partie (F.ou.mw.r et F.lugr gardent l'id du dernier retour capturé). Pour en refaire un : nouvel id, nouvelle fin. */
  C.RETOUR = { id: 'noel-2026', fin: new Date(2027, 0, 1).getTime(), mot: '31 décembre' };
  C.retourOuvert = () => Date.now() < C.RETOUR.fin;
  /* le cadeau de Corvaux (jeu.js) : un Kraknoix chromatique, exceptionnel, à retirer plus tard. On ne l'annonce plus à qui l'a déjà reçu. */
  C.corvaux = F => !(F.dons && F.dons.corvaux);
  C.MAJ = { id: '2026-12-16x', date: '16 décembre',
    // en bref, dans le message du début : trois lignes au plus
    bref: F => [F.lg && F.lg.d && F.lg.d.fini ? 'ARCEUS t\'attend, TOUT EN HAUT du ciel !' : F.ligue ? 'Gagne la 2e LIGUE : un SECRET t\'attend...' : 'Évoli a DEUX NOUVELLES évolutions !', F.lg && F.lg.d && F.lg.d.fini ? 'La TOUR CÉLESTE, et trois mondes !' : C.seul ? 'ÉCHANGE tes Pokémon avec un ami !' : 'Les dresseurs ont des OBJETS !', ...(C.retourOuvert() ? ['MEWTWO et LUGIA sont de retour, jusqu\'au ' + C.RETOUR.mot + ' !'] : ['Les PIGMENTS changent de règle.'])],
    pages: F => { const temple = F.ligue && F.mai && F.mai.d, l2 = F.ligue && F.mai, l3 = F.lg && F.lg.d && F.lg.d.fini, ou = F.ou || {}, retour = C.retourOuvert(); return [
      ['Mise à jour du ' + C.MAJ.date, ...(l3 ? ['- La TOUR CÉLESTE !', '- ARCEUS, et trois mondes.'] : l2 ? ['- Un secret après la 2e LIGUE...', '- Maître WiWi est plus FORT.'] : ['- ÉCHANGE avec un ami !']), '- Deux NOUVEAUX Évolis.', ...(retour ? ['- MEWTWO et LUGIA !'] : []), '! Tourne la page !'],
      ...(l3 ? [['La Tour Céleste', '- Savane, à gauche : le GRAND ESCALATOR.', '- Quatre étages, quatre énigmes.', '- Des Pokémon jamais vus.', '! Plus FLUIDE, et ARCEUS a de plus belles couleurs.'],
        (ou.arc || {}).cap ? ['Arceus', 'Il te devait quelque chose : sa MÉGA-GEMME !', '- Elle est dans ton Sac.', '- Fais-la tenir à ARCEUS.', '! Puis MÉGA-ÉVOLUE, en combat.'] : ['Arceus', 'Il a TROIS visages !', '- Trois royaumes : X, Y et Z.', '- Choisis-en UN, pour toujours.', '- Il tient sa MÉGA-GEMME.', '! R relance la rencontre.']] : []),
      ...(ou.o && !l3 ? [['Le Grand Escalator', 'Tout à gauche de la SAVANE, dans les fleurs.', '- Il monte au PORTAIL DU CIEL.', '- La corde tombe après la 2e LIGUE.', '! Retiens bien l\'endroit.']] : []),
      ['En combat', '- RAPPEL et RAPPEL MAX : plus de brûlure, de poison, ni d\'autre statut !', '- ESCARMOUCHE : une seule fois, en arrivant.', '- Méga-METALI : Électrocanon.', '- Méga-RYULI : Vent Draconique.'],
      ...(l3 ? [['Évolia', 'La région des ÉVOLIS existe ! Et elle a besoin de toi.', '- Marche dehors : une stagiaire arrive en courant.', '- Cinq mondes jamais vus.', '! Il faut le jetpack.'],
        ['La troisième Ligue', 'Exceptionnelle, et terrible.', '- Le Maître : presque tout en Méga.', '- Un deuxième pigment au choix.', '- Une seule victoire possible.', '! Va voir Firmin, au Palais.']] : []),
      ['Deux nouveaux Évolis', 'Évoli évolue encore autrement !', '- Pierre Dragon : RYULI.', '- Pierre Métal : METALI.', '! En boutique, filtre « Pierres ».'],
      ...(F.ligue ? [['Au Palais', 'Chez le Maître, un rond de lumière te ramène dehors.', ...(l2 ? ['- La 2e Ligue : le Maître y est BEAUCOUP plus fort.'] : []), ...(F.arceus || l3 ? [] : ['- ARCEUS a quitté le Panthéon. Cherche-le PLUS HAUT...']), '- Les champions : UN seul combat.']] : []),
      ['Manette et téléphone', 'Range ton équipe et ta Boîte PC sans la souris !', '- Manette : Y, haut ou bas, A.', '- Téléphone : bouton « Ranger ».', '- Talent, nature, infos des attaques : tout marche.'],
      ...(C.seul ? [['Échanger avec un ami', 'L\'objet tenu part AVEC le Pokémon !', '- Même une Méga-Gemme.', '- Ou joins un objet de ton Sac.', '! Relancez le jeu tous les deux.']] : []),
      ...(l2 && !l3 ? [['La deuxième Ligue', 'Le Conseil veut sa revanche !', '- Nouveaux Pokémon, super chromatiques.', '- Beaucoup plus dure.', '- Au bout : un pigment unique.', '! Va voir Firmin, au Palais.']] : []),
      ...(C.seul ? [['Sauvegarde protégée', 'Rien n\'est perdu ! Mais refais ta copie : Télécharger, à l\'écran titre.', '- Les vieux fichiers : jusqu\'au 31 janvier.', '! Modifié = refusé.']] : []),
      ['Les super chromatiques', 'Dans l\'herbe, ils t\'attendent !', '- Tu le vois ? Il reste.', '- Tu t\'éloignes ? Il attend 10 minutes.', '! Après, il s\'en va.'],
      ...(C.corvaux(F) ? [['Un cadeau rare !', 'Corvaux, fan de K6, tout en violet, donne un KRAKNOIX chromatique !', '- À Aubenuée, à côté de l\'Arène de Max.', '! Vite : pas pour toujours !']] : []),
      ...(retour ? [temple ? ['Mewtwo est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ' !', '- Au même endroit : au fond du Temple du Grand W.', '- Tu l\'as déjà ? Tu peux en capturer un deuxième.', '- Il porte sa Méga-Gemme.', '! Un seul de plus par partie.']
        : ['Mewtwo est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ', un de plus à capturer !', '- Il porte sa Méga-Gemme.', '- Il faut d\'abord finir la Ligue.', '! Ensuite, lis le mot de Max, devant son Arène.'],
        F.lug ? ['Lugia est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ' !', '- Au même endroit : au fond du Temple Céleste.', '- Tu peux en capturer un deuxième.', '- Il porte sa Méga-Gemme.', '! Un seul de plus par partie.']
          : ['Lugia est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ', un de plus à capturer !', '- Il porte sa Méga-Gemme.', '- Le premier t\'attend déjà, dans l\'histoire.', '! Capture-le, et un autre viendra.']] : [])]; } };
  // l'icône : une petite feuille de journal, avec un point d'exclamation
  C.majIcone = (() => { let c = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = c.height = 16; const g = c.getContext('2d'), R = (x, y, w, h, q) => { g.fillStyle = q; g.fillRect(x, y, w, h); };
    R(2, 1, 12, 14, '#2c3a78'); R(3, 2, 10, 12, '#fdf9ee'); R(4, 3, 8, 2, '#3f8fe8'); R(4, 6, 3, 1, '#9aa6c0'); R(4, 8, 3, 1, '#9aa6c0'); R(4, 10, 3, 1, '#9aa6c0'); R(4, 12, 8, 1, '#9aa6c0'); R(9, 6, 2, 3, '#e8483c'); R(9, 10, 2, 1, '#e8483c'); return c; }; })();
})();
