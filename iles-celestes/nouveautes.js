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
  C.MAJ = { id: '2026-12-16j', date: '16 décembre',
    // en bref, dans le message du début : trois lignes au plus
    bref: F => [F.ligue ? 'Une DEUXIÈME LIGUE t\'attend !' : 'Les dresseurs ont des OBJETS !', 'Tout est plus BEAU, avec le JOUR et la NUIT !', ...(C.retourOuvert() ? ['MEWTWO et LUGIA sont de retour, jusqu\'au ' + C.RETOUR.mot + ' !'] : ['Les PIGMENTS changent de règle.'])],
    pages: F => { const temple = F.ligue && F.mai && F.mai.d, l2 = F.ligue && F.mai, ou = F.ou || {}, retour = C.retourOuvert(); return [
      ['Mise à jour du ' + C.MAJ.date, ...(l2 ? ['- Une DEUXIÈME LIGUE !'] : []), '- Dresseurs : des OBJETS !', '- Ton TEMPS DE JEU.', '- Le JOUR et la NUIT.', ...(retour ? ['- MEWTWO et LUGIA !'] : []), '! Tourne la page !'],
      ...(l2 ? [['La deuxième Ligue', 'Le Conseil veut sa revanche !', '- Nouveaux Pokémon, super chromatiques.', '- Beaucoup plus dure.', '- Une seule victoire possible.', '! Va voir Firmin, au Palais.']] : []),
      ...(ou.o ? [['Un nouveau dominant', 'CARMADURA garde un coin des Terres Oubliées !', '- Il méga-évolue en plein combat.', '- Capturé, il donne sa Méga-Gemme.', '! R relance la rencontre.']] : []),
      ['Dresseurs équipés', 'Leurs Pokémon tiennent des objets !', '- Ceinture Force, Restes, baies...', '- Les champions, la Ligue, et d\'autres.', '! À toi d\'en donner aussi.'],
      ['Le Statator d\'en face', 'Tu joues un super chromatique ?', '- En face : STATATOR !', '- Leur Pokémon passe à ' + C.statX + '.', '! Seulement de grands dresseurs.'],
      ...(C.tempsJeu && C.tempsJeu() ? [['Ton temps de jeu', 'Il s\'affiche en haut du Menu.', '- Et sur ta Carte de dresseur.', '! Chaque sauvegarde a le sien.']] : []),
      ['Un jeu plus beau', 'Tout a été redessiné :', '- l\'herbe, les chemins, l\'eau,', '- les arbres, les ombres,', '- et tous les personnages !'],
      ['Le jour et la nuit', 'L\'horloge est sous Menu et Carte.', '- Une journée : 12 minutes.', '- La nuit, les fenêtres s\'allument.', '! L\'heure est gardée dans ta partie.'],
      ['Qui sort la nuit ?', '- Le jour : oiseaux, papillons.', '- La nuit : hiboux, fantômes.', '- Safari et grottes : rien ne change.', '! Même chance de chromatique.'],
      ...(ou.o ? [['L\'histoire de Celebi', 'Au Jardin Qui Attend, une dame attend.', '- Trois énigmes, un grand sablier.', '! Pas de chrono : prends ton temps.'],
        ['Méga-Celebi', 'Tu la verras méga-évoluer !', '- Capture-la : elle te suit en Méga.', '- Ou normale : tu choisis.', '! R relance la rencontre.'],
        ['Pokémon nouveaux', '21 espèces jamais vues à l\'état sauvage !', '- Dans les herbes de la nouvelle histoire.', '! Le Pokédex les attend.']] : []),
      ...(ou.o ? [['Le Safari', 'Capture : chance DOUBLÉE !', '- Bien plus de Pokémon.', '- Neuf nouveaux cachés.', '- Chacun donne une Méga-Gemme.', '- Entrée : 2 000 ₽ seulement.', '! Herbes : starters en 1re forme.']] : []),
      ...(C.seul ? [['Ta sauvegarde', 'Elle vit dans le navigateur. Historique effacé : elle est perdue !', '- Écran titre, Sauvegardes : Télécharger.', '- Pour la remettre : Charger.', '! Une copie : pas de perte.']] : []),
      ...(C.corvaux(F) ? [['Un cadeau rare !', 'Corvaux, fan de K6, tout en violet, donne un KRAKNOIX chromatique !', '- À Aubenuée, à côté de l\'Arène de Max.', '! Vite : pas pour toujours !']] : []),
      ...(retour ? [temple ? ['Mewtwo est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ' !', '- Au même endroit : au fond du Temple du Grand W.', '- Tu l\'as déjà ? Tu peux en capturer un deuxième.', '- Il porte sa Méga-Gemme.', '! Un seul de plus par partie.']
        : ['Mewtwo est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ', un de plus à capturer !', '- Il porte sa Méga-Gemme.', '- Il faut d\'abord finir la Ligue.', '! Ensuite, lis le mot de Max, devant son Arène.'],
        F.lug ? ['Lugia est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ' !', '- Au même endroit : au fond du Temple Céleste.', '- Tu peux en capturer un deuxième.', '- Il porte sa Méga-Gemme.', '! Un seul de plus par partie.']
          : ['Lugia est de retour', 'Jusqu\'au ' + C.RETOUR.mot + ', un de plus à capturer !', '- Il porte sa Méga-Gemme.', '- Le premier t\'attend déjà, dans l\'histoire.', '! Capture-le, et un autre viendra.']] : [])]; } };
  // l'icône : une petite feuille de journal, avec un point d'exclamation
  C.majIcone = (() => { let c = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = c.height = 16; const g = c.getContext('2d'), R = (x, y, w, h, q) => { g.fillStyle = q; g.fillRect(x, y, w, h); };
    R(2, 1, 12, 14, '#2c3a78'); R(3, 2, 10, 12, '#fdf9ee'); R(4, 3, 8, 2, '#3f8fe8'); R(4, 6, 3, 1, '#9aa6c0'); R(4, 8, 3, 1, '#9aa6c0'); R(4, 10, 3, 1, '#9aa6c0'); R(4, 12, 8, 1, '#9aa6c0'); R(9, 6, 2, 3, '#e8483c'); R(9, 10, 2, 1, '#e8483c'); return c; }; })();
})();
