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
  C.MAJ = { id: '2026-12-16a', date: '16 décembre',
    // en bref, dans le message du début : trois lignes au plus
    bref: F => [...(C.seul ? ['TÉLÉCHARGE ta sauvegarde : écran titre !'] : []), (F.ou || {}).o ? 'SAFARI : 9 nouveaux cachés, 9 Méga !' : C.corvaux(F) ? 'CADEAU : un KRAKNOIX chromatique t\'attend !' : 'Petites images plus nettes !', ...(C.retourOuvert() ? ['MEWTWO et LUGIA sont de retour, jusqu\'au ' + C.RETOUR.mot + ' !'] : ['Les PIGMENTS changent de règle.'])],
    pages: F => { const temple = F.ligue && F.mai && F.mai.d, ou = F.ou || {}, retour = C.retourOuvert(); return [
      ['Mise à jour du ' + C.MAJ.date, ...(ou.o ? ['- Safari : 9 cachés de plus !', '- 9 nouvelles Méga !', '- Safari : 2 000 ₽ l\'entrée.'] : []), '- Petites images plus nettes.', ...(C.corvaux(F) ? ['- CADEAU : un Kraknoix !'] : []), ...(retour ? ['- MEWTWO et LUGIA !'] : []), '! Tourne la page !'],
      ...(ou.o ? [['Le Safari', 'Neuf nouveaux cachés, sur les étages 1, 2 et 3.', '- Un détail les trahit.', '- Chacun donne une Méga-Gemme.', '- Entrée : 2 000 ₽ seulement.', '! Herbes : starters en 1re forme.']] : []),
      ['Petites images', 'Les Pokémon récents sont plus nets.', '- Dans l\'herbe et derrière toi.', '- Dans l\'équipe et la Boîte.'],
      ...(C.seul ? [['Ta sauvegarde', 'Elle vit dans le navigateur. Historique effacé : elle est perdue !', '- Écran titre, Sauvegardes : Télécharger.', '- Pour la remettre : Charger.', '! Une copie : pas de perte.']] : []),
      ...(C.corvaux(F) ? [['Un cadeau rare !', 'Corvaux, fan de K6, tout en violet, donne un KRAKNOIX chromatique !', '- À Aubenuée, à côté de l\'Arène de Max.', '! Vite : pas pour toujours !']] : []),
      ...(ou.o ? [['Les Rois du Safari', 'Ils se BATTENT et méga-évoluent !', '- Le chrono tourne toujours.', '- Chromatique : 100 % de capture !', '! Capture finie à zéro : elle compte.']] : []),
      ...(retour ? [temple ? ['Mewtwo est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ' !', '- Au même endroit : au fond du Temple du Grand W.', '- Tu l\'as déjà ? Tu peux en capturer un deuxième.', '- Il porte sa Méga-Gemme.', '! Un seul de plus par partie.']
        : ['Mewtwo est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ', un de plus à capturer !', '- Il porte sa Méga-Gemme.', '- Il faut d\'abord finir la Ligue.', '! Ensuite, lis le mot de Max, devant son Arène.'],
        F.lug ? ['Lugia est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ' !', '- Au même endroit : au fond du Temple Céleste.', '- Tu peux en capturer un deuxième.', '- Il porte sa Méga-Gemme.', '! Un seul de plus par partie.']
          : ['Lugia est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ', un de plus à capturer !', '- Il porte sa Méga-Gemme.', '- Le premier t\'attend déjà, dans l\'histoire.', '! Capture-le, et un autre viendra.']] : []),
      ['Les chromatiques', 'Un chromatique simple a les stats d\'un normal (x1).', '- En face : plus de K.O. d\'un coup.', '! Super chroma : toujours x1,5.'],
      ['Les Pigments', 'Ils ne marchent plus que sur un chromatique.', '- Chromatique simple : oui.', '- Super chroma : oui.', '- Pokémon normal : non.', '! Déjà peint ? Il garde ses couleurs.'],
      ['Sexe et natures', 'Chaque Pokémon a un sexe et une nature.', '- +10 % sur une stat, -10 % sur une autre.', '- Tes anciens : nature neutre.', '! Change-la : fiche, page Statistiques.'],
      ['La Boîte PC', 'Ranger un Pokémon ne lui rend plus sa vie.', '- Il ressort comme il est entré.', '- Au Centre Pokémon, l\'infirmière soigne l\'équipe ET la Boîte.'],
      ...(ou.o ? [['Au Safari, étage 5', 'L\'escalier doré a disparu.', '- À sa place : une arche en fleurs. Elle mène à un jardin.', '- HO-OH : passe par la colonne dorée du Ciel Perdu.']] : [])]; } };
  // l'icône : une petite feuille de journal, avec un point d'exclamation
  C.majIcone = (() => { let c = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = c.height = 16; const g = c.getContext('2d'), R = (x, y, w, h, q) => { g.fillStyle = q; g.fillRect(x, y, w, h); };
    R(2, 1, 12, 14, '#2c3a78'); R(3, 2, 10, 12, '#fdf9ee'); R(4, 3, 8, 2, '#3f8fe8'); R(4, 6, 3, 1, '#9aa6c0'); R(4, 8, 3, 1, '#9aa6c0'); R(4, 10, 3, 1, '#9aa6c0'); R(4, 12, 8, 1, '#9aa6c0'); R(9, 6, 2, 3, '#e8483c'); R(9, 10, 2, 1, '#e8483c'); return c; }; })();
})();
