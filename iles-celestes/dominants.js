// Les Pokémon dominants : des Pokémon normaux, costauds, postés au bout des îles (trois par zone).
// Ils méga-évoluent en plein combat, la touche R relance la rencontre, et on reçoit leur Méga-Gemme à la capture.
// Leur image est celle du jeu, entourée d'une aura. Quand une image de Méga est fournie, la ranger dans mega-images/
// (128-face.png, 128-dos.png, et les chromatiques 128-face-s.png, 128-face-ss.png, pareil de dos) puis ajouter son numéro dans IMAGES : elle remplace l'image normale pendant la Méga.
'use strict';
(() => {
  const { sin, cos, PI, floor, round } = Math, mod = (v, m) => ((v % m) + m) % m, has = (i, s) => { const v = sin(i * 127.1 + s * 311.7) * 43758.5453; return v - floor(v); };
  // dex, case, niveau, aura, couleurs [sombre, vive, claire], types en Méga (null : les mêmes), bonus [PV, Att, Déf, AttSpé, DéfSpé, Vit], talent en Méga
  const L = [
    { dex: 128, p: [132, 16], lv: 30, aura: 'roche', col: ['#7c3c14', '#ff9a3c', '#ffe8b0'], types: ['Normal', 'Sol'], plus: [0, 40, 25, 0, 15, 20], ab: 'sand-force' },
    { dex: 335, p: [117, 40], lv: 30, aura: 'lames', col: ['#8c1430', '#ff4c6c', '#ffd8e0'], types: null, plus: [0, 45, 15, 0, 15, 25], ab: 'tough-claws' },
    { dex: 405, p: [138, 52], lv: 31, aura: 'foudre', col: ['#1c50b4', '#ffe04c', '#fffbd8'], types: ['Électrik', 'Ténèbres'], plus: [0, 40, 15, 20, 15, 10], ab: 'strong-jaw' },
    { dex: 275, p: [206, 54], lv: 36, aura: 'feuilles', col: ['#1c6434', '#6ce070', '#e8ffc8'], types: null, plus: [0, 35, 15, 25, 15, 10], ab: 'chlorophyll' },
    { dex: 286, p: [178, 43], lv: 36, aura: 'spores', col: ['#5c2c8c', '#b4f05c', '#f8ffd0'], types: null, plus: [0, 40, 25, 0, 20, 15], ab: 'iron-fist' },
    { dex: 217, p: [192, 28], lv: 37, aura: 'rage', col: ['#6c1c14', '#ffb43c', '#fff4c0'], types: ['Normal', 'Combat'], plus: [0, 40, 30, 0, 20, 10], ab: 'no-guard' },
    // Île de Cristal et Île des Foudres (après Max)
    { dex: 135, p: [64, 14], lv: 22, aura: 'foudre', col: ['#a86c10', '#ffe04c', '#fffbd8'], types: null, plus: [0, 0, 15, 35, 15, 35], ab: 'volt-absorb' },
    { dex: 462, p: [105, 10], lv: 23, aura: 'foudre', col: ['#34508c', '#8cd4ff', '#f0fcff'], types: null, plus: [0, 0, 35, 40, 25, 0], ab: 'levitate' },
    { dex: 466, p: [86, 16], lv: 24, aura: 'foudre', col: ['#8c5c00', '#ffd020', '#fff8c8'], types: ['Électrik', 'Combat'], plus: [0, 45, 20, 0, 15, 20], ab: 'iron-fist' },
    // Île des Brumes et Île-Cascade (après K6)
    { dex: 426, p: [82, 42], lv: 29, aura: 'spores', col: ['#4c2c84', '#b48cf0', '#f4e8ff'], types: null, plus: [0, 0, 30, 35, 25, 10], ab: 'levitate' },
    { dex: 169, p: [94, 29], lv: 30, aura: 'lames', col: ['#3c1c6c', '#38c8c8', '#d8ffff'], types: null, plus: [0, 40, 15, 0, 15, 30], ab: 'infiltrator' },
    { dex: 468, p: [88, 54], lv: 31, aura: 'feuilles', col: ['#4878c8', '#b8d8ff', '#ffffff'], types: null, plus: [0, 0, 25, 35, 20, 20], ab: 'serene-grace' },
    // Île-Marmite et Volcan Ronfleur (après Kinku)
    { dex: 78, p: [243, 30], lv: 41, aura: 'rage', col: ['#b83010', '#ff8c24', '#ffe878'], types: ['Feu', 'Vol'], plus: [0, 35, 15, 15, 15, 20], ab: 'flash-fire' },
    { dex: 76, p: [274, 46], lv: 42, aura: 'roche', col: ['#4c4818', '#c89c3c', '#fff0b8'], types: null, plus: [0, 40, 40, 0, 20, 0], ab: 'solid-rock' },
    { dex: 467, p: [273, 32], lv: 43, aura: 'rage', col: ['#8c1410', '#ff5c20', '#ffd848'], types: null, plus: [0, 10, 25, 45, 15, 5], ab: 'flame-body' },
    // Cimes de Givre (après Merguez)
    { dex: 461, p: [288, 8], lv: 46, aura: 'lames', col: ['#24245c', '#f0508c', '#e0fcff'], types: null, plus: [0, 45, 15, 0, 15, 25], ab: 'tough-claws' },
    { dex: 365, p: [311, 19], lv: 47, aura: 'spores', col: ['#1c4c8c', '#8cd0f8', '#ffffff'], types: null, plus: [0, 10, 35, 30, 25, 0], ab: 'thick-fat' },
    { dex: 473, p: [314, 8], lv: 48, aura: 'roche', col: ['#3c2418', '#9cdcf8', '#ffffff'], types: null, plus: [0, 45, 35, 0, 20, 0], ab: 'thick-fat' },
    // Le Cimetière Qui Danse (avant MC RK9)
    { dex: 571, p: [693, 79], lv: 53, aura: 'rage', col: ['#3c0c1c', '#e0204c', '#58f0d8'], types: null, plus: [0, 30, 15, 30, 10, 15], ab: 'tough-claws' },
    { dex: 429, p: [645, 97], lv: 54, aura: 'spores', col: ['#3c1c64', '#c060d8', '#ffd8ff'], types: ['Spectre', 'Fée'], plus: [0, 0, 20, 40, 20, 20], ab: 'levitate' },
    { dex: 477, p: [655, 81], lv: 55, aura: 'rage', col: ['#28242c', '#f0c030', '#b8fff0'], types: null, plus: [0, 40, 25, 10, 25, 0], ab: 'iron-fist' },
    // La Carrière des Titans (avant Brandish)
    { dex: 469, p: [974, 66], lv: 57, aura: 'lames', col: ['#1c4c24', '#f05038', '#e8fff0'], types: ['Insecte', 'Dragon'], plus: [0, 10, 20, 40, 10, 20], ab: 'tinted-lens' },
    { dex: 430, p: [971, 97], lv: 58, aura: 'feuilles', col: ['#141c44', '#c83040', '#f0f4ff'], types: null, plus: [0, 45, 20, 5, 20, 10], ab: 'super-luck' },
    { dex: 472, p: [999, 83], lv: 59, aura: 'lames', col: ['#34306c', '#a090f0', '#ffe070'], types: null, plus: [0, 40, 35, 0, 15, 10], ab: 'tough-claws' },
    // La Cuvette aux Sombreros, derrière la faille de la Carrière : après le jeu des trois chapeaux (cuvette.js). Sa case vient du décor
    { dex: 332, p: window.C.cuvette.cuv.lit, lv: 60, aura: 'feuilles', col: ['#1c5c30', '#ffb43c', '#e8ffc8'], types: null, plus: [0, 45, 30, 15, 25, 5], ab: 'rough-skin' } ];
  /* les Terres Oubliées : trois par biome, avec les Méga dessinées par la personne (2026-12-14) */
  const OB = window.C.oublies; if (OB && OB.savane) L.push(
    { dex: 24, p: OB.savane.abs(60, 36), lv: 73, aura: 'spores', col: ['#3c1c5c', '#a070e0', '#ffc850'], types: ['Poison', 'Ténèbres'], plus: [0, 40, 20, 0, 20, 20], ab: 'intimidate' },
    { dex: 235, p: OB.savane.abs(37, 29), lv: 74, aura: 'lames', col: ['#5c4c34', '#f0d8a8', '#ff5c5c'], types: ['Normal', 'Fée'], plus: [0, 50, 45, 60, 45, 50], ab: 'protean' },
    { dex: 289, p: OB.savane.abs(12, 38), lv: 74, aura: 'roche', col: ['#4c3020', '#c89868', '#ffffff'], types: null, plus: [0, 0, 20, 0, 20, 0], ab: 'vital-spirit', gem: 'Monaflèmite' },
    { dex: 336, p: OB.marais.abs(9, 13), lv: 77, aura: 'spores', col: ['#1c1c2c', '#c03c4c', '#ffe04c'], types: ['Poison', 'Ténèbres'], plus: [0, 35, 15, 25, 15, 10], ab: 'shed-skin' },
    { dex: 367, p: OB.marais.abs(38, 8), lv: 78, aura: 'lames', col: ['#1c4c5c', '#48b8c8', '#ffb040'], types: ['Eau', 'Ténèbres'], plus: [0, 36, 10, 20, 10, 24], ab: 'strong-jaw' },
    { dex: 579, p: OB.marais.abs(59, 38), lv: 78, aura: 'spores', col: ['#1c4c2c', '#70d890', '#e8ffd8'], types: null, plus: [0, 0, 25, 35, 25, 15], ab: 'regenerator' },
    { dex: 695, p: OB.desert.abs(12, 31), lv: 81, aura: 'foudre', col: ['#5c3c0c', '#ffc02c', '#fff8c0'], types: ['Électrik', 'Feu'], plus: [0, 0, 15, 45, 10, 30], ab: 'drought' },
    { dex: 141, p: OB.desert.abs(38, 8), lv: 82, aura: 'lames', col: ['#4c2c14', '#c08040', '#ffffff'], types: null, plus: [0, 45, 15, 0, 15, 25], ab: 'swift-swim' },
    { dex: 411, p: OB.desert.abs(43, 32), lv: 83, aura: 'roche', col: ['#2c2c34', '#8c8c98', '#ffa030'], types: null, plus: [0, 30, 32, 0, 32, 6], ab: 'solid-rock' },
    { dex: 758, p: OB.volcan.abs(14, 38), lv: 82, aura: 'spores', col: ['#3c1440', '#e04ca0', '#ffd8f0'], types: null, plus: [0, 0, 20, 40, 15, 25], ab: 'corrosion' },
    { dex: 880, p: OB.volcan.abs(54, 19), lv: 83, aura: 'foudre', col: ['#1c4c44', '#ffd83c', '#ff5c4c'], types: null, plus: [0, 40, 15, 20, 10, 15], ab: 'volt-absorb' },
    { dex: 937, p: OB.volcan.abs(7, 10), lv: 84, aura: 'rage', col: ['#1c1c5c', '#6c5cff', '#d8e0ff'], types: null, plus: [0, 50, 15, 10, 15, 10], ab: 'flash-fire' },
    // Carmadura, l'autre évolution de Charbambin (2026-12-16, image de la personne) : la clairière du sud-est, sous l'Avant-poste, sur le sol gris (dans les herbes rouges, on ne le voyait pas). Ses canons lancent les « sphères » et les « vibrations » plus fort
    { dex: 936, p: OB.volcan.abs(57, 43), lv: 84, aura: 'rage', col: ['#8c1c14', '#ff8c2c', '#ffe870'], types: null, plus: [0, 0, 30, 45, 15, 10], ab: 'mega-launcher' });
  // Les Jardins de la Nuit, devant le Temple du Grand W : Mimiqui, sur l'îlot de l'ouest (sa Méga, son talent et sa gemme sont dans combat.js, ceux de Toji)
  if (OB && OB.mewtwo) L.push({ dex: 778, p: OB.mewtwo.jardin.abs(5, 22), lv: 84, aura: 'spores', col: ['#3c2c6c', '#a078e8', '#8cf4f0'], types: ['Spectre', 'Fée'], plus: [0, 40, 20, 0, 20, 20], ab: 'disguise' },
    // Porygon-Z sur l'îlot du sud-ouest, Garde-de-Fer sur celui du sud-est
    { dex: 474, p: OB.mewtwo.jardin.abs(6, 42), lv: 85, aura: 'foudre', col: ['#1c2c6c', '#f0407c', '#8cecff'], types: null, plus: [0, 0, 20, 45, 20, 15], ab: 'adaptability' },
    { dex: 1006, p: OB.mewtwo.jardin.abs(38, 42), lv: 86, aura: 'lames', col: ['#1c4c3c', '#ff4c90', '#b8fff4'], types: null, plus: [0, 40, 15, 15, 15, 15], ab: 'sharpness', gem: 'Gardeferite' });
  /* les mêmes auras, mais sans case : les as de Menthe (189) et de Brook (730), les Méga des gros dresseurs et des cadeaux des champions (oublies-champions.js), celle de WiWi (1007), les deux autres légendaires des sanctuaires (894, 792 : oublies-antres.js), ceux du ciel et des deux tanières (151, 642, 1005, 895, 853 : oublies-ciel.js), et les cinq Rois du Safari (oublies-safari.js) */
  const X = [
    { dex: 251, aura: 'feuilles', col: ['#1c5c4c', '#7cf0d8', '#f4fff8'], types: ['Plante', 'Fée'], plus: [0, 10, 15, 40, 15, 20], ab: 'natural-cure', gem: 'Celebite' },   // Méga-Celebi : son dessin (2026-12-16), l'histoire du Jardin Qui Attend (oublies-celebi.js)
    { dex: 189, aura: 'feuilles', col: ['#3c6c2c', '#b0f070', '#ffffff'], types: null, plus: [0, 0, 30, 45, 15, 10], ab: 'chlorophyll' },
    { dex: 730, aura: 'feuilles', col: ['#1c3c6c', '#70c8e8', '#ffd0d8'], types: null, plus: [0, 0, 20, 44, 20, 16], ab: 'liquid-voice' },
    { dex: 184, aura: 'roche', col: ['#1c3c7c', '#58a8f0', '#e8fcff'], types: ['Eau', 'Glace'], plus: [0, 10, 35, 20, 35, 0], ab: 'huge-power' },
    { dex: 534, aura: 'roche', col: ['#4c2c24', '#b07858', '#d8d8e0'], types: ['Combat', 'Roche'], plus: [0, 30, 35, 0, 30, 5], ab: 'guts' },
    { dex: 547, aura: 'feuilles', col: ['#5c4c2c', '#f0e4b8', '#70c850'], types: null, plus: [0, 0, 25, 40, 25, 10], ab: 'prankster' },
    { dex: 693, aura: 'lames', col: ['#14244c', '#3c84e0', '#ffd040'], types: ['Eau', 'Acier'], plus: [0, 0, 30, 50, 20, 0], ab: 'mega-launcher' },
    { dex: 784, aura: 'rage', col: ['#4c3c0c', '#f0c030', '#ff5c4c'], types: null, plus: [0, 35, 20, 25, 10, 10], ab: 'tough-claws' },
    { dex: 887, aura: 'spores', col: ['#14243c', '#48c8c0', '#ff4c5c'], types: null, plus: [0, 30, 15, 35, 15, 5], ab: 'clear-body' },
    { dex: 1007, aura: 'rage', col: ['#5c0c14', '#f03c34', '#ffffff'], types: null, plus: [0, 35, 15, 25, 15, 10], ab: 'orichalcum-pulse' },
    { dex: 894, aura: 'foudre', col: ['#1c2c6c', '#ffe04c', '#fffbd8'], types: null, plus: [0, 15, 10, 35, 10, 30], ab: 'transistor' },
    { dex: 792, aura: 'spores', col: ['#24145c', '#b48cf0', '#ffe9a0'], types: null, plus: [0, 5, 25, 35, 25, 10], ab: 'shadow-shield' },
    { dex: 151, aura: 'spores', col: ['#c060a8', '#ffa8dc', '#ffffff'], types: ['Psy', 'Fée'], plus: [0, 10, 20, 35, 20, 15], ab: 'magic-bounce' },
    { dex: 642, aura: 'foudre', col: ['#2c3c8c', '#ffd83c', '#fffbd8'], types: null, plus: [0, 15, 20, 40, 15, 10], ab: 'transistor' },
    // Méga-Ho-Oh, tout en haut de la Tour du Soleil (oublies-tour-soleil.js)
    { dex: 250, aura: 'rage', col: ['#a82c10', '#ffb43c', '#fffbd8'], types: null, plus: [0, 25, 20, 30, 15, 10], ab: 'drought', gem: 'Ho-Ohïte' },
    { dex: 1005, aura: 'rage', col: ['#6c0c24', '#f02c50', '#8cf0ff'], types: null, plus: [0, 40, 20, 10, 10, 20], ab: 'tough-claws' },
    { dex: 895, aura: 'rage', col: ['#143034', '#f0386c', '#8cf4ff'], types: null, plus: [0, 25, 25, 35, 15, 0], ab: 'dragons-maw' },
    { dex: 853, aura: 'lames', col: ['#1c1c5c', '#3c7cf0', '#ffd040'], types: ['Combat', 'Eau'], plus: [0, 45, 30, 0, 20, 5], ab: 'technician' },
    { dex: 553, aura: 'roche', col: ['#4c1c14', '#f0644c', '#ffe0b0'], types: null, plus: [0, 45, 25, 0, 15, 15], ab: 'intimidate' },
    { dex: 861, aura: 'lames', col: ['#2c1c4c', '#b070f0', '#e8ffd8'], types: null, plus: [0, 45, 30, 0, 25, 0], ab: 'prankster' },
    { dex: 844, aura: 'roche', col: ['#5c4c14', '#d8c04c', '#fff8c8'], types: ['Sol', 'Dragon'], plus: [0, 40, 45, 0, 15, 0], ab: 'sand-stream' },
    { dex: 975, aura: 'roche', col: ['#2c4c7c', '#b8e4ff', '#ffffff'], types: null, plus: [0, 45, 35, 0, 20, 0], ab: 'thick-fat' },
    { dex: 635, aura: 'rage', col: ['#141c3c', '#e03ca0', '#8cf0ff'], types: null, plus: [0, 10, 20, 45, 15, 10], ab: 'levitate' },
    // les sept starters du Safari (2026-12-15, images de la personne) : leurs gemmes sont chez les sept PNJ cachés des étages 4 et 5 (oublies-safari.js). Méganium et Aligatueur gardent leurs chiffres de combat.js
    { dex: 154, aura: 'feuilles', col: ['#c8385c', '#ff9cb0', '#fff0a0'], types: ['Plante', 'Fée'], plus: [0, 10, 15, 60, 15, 0], ab: 'mega-sol' },
    { dex: 160, aura: 'lames', col: ['#1c4c8c', '#6cc0f0', '#ffffff'], types: ['Eau', 'Dragon'], plus: [0, 55, 25, 10, 10, 0], ab: 'dragonize' },
    { dex: 392, aura: 'rage', col: ['#c83c10', '#ffb030', '#fff4b8'], types: null, plus: [0, 35, 10, 20, 10, 25], ab: 'iron-fist' },
    { dex: 497, aura: 'feuilles', col: ['#1c6c50', '#58e8a0', '#e0fff0'], types: ['Plante', 'Dragon'], plus: [0, 0, 20, 45, 20, 15], ab: 'contrary' },
    { dex: 727, aura: 'rage', col: ['#5c2c9c', '#f0404c', '#ffb070'], types: null, plus: [0, 40, 20, 10, 20, 10], ab: 'tough-claws' },
    { dex: 812, aura: 'roche', col: ['#5c3c24', '#8c6440', '#8cf088'], types: ['Plante', 'Sol'], plus: [0, 45, 25, 0, 25, 5], ab: 'sheer-force' },
    { dex: 911, aura: 'rage', col: ['#5c4cd0', '#58dcec', '#f0ffff'], types: null, plus: [0, 0, 30, 45, 20, 5], ab: 'berserk' },
    // les neuf starters suivants (2026-12-16, images de la personne) : leurs gemmes sont chez neuf autres PNJ du Safari (oublies-safari.js, à la fin de CACHES)
    { dex: 157, aura: 'rage', col: ['#3c2c2c', '#ff7a1c', '#ffe08c'], types: ['Feu', 'Spectre'], plus: [0, 15, 20, 35, 15, 15], ab: 'drought' },
    { dex: 389, aura: 'feuilles', col: ['#7c1c2c', '#e8506c', '#ffd8e0'], types: ['Plante', 'Acier'], plus: [0, 35, 35, 0, 20, 10], ab: 'rough-skin' },
    { dex: 395, aura: 'lames', col: ['#1c2c5c', '#c8d0e0', '#ffd860'], types: null, plus: [0, 25, 30, 25, 20, 0], ab: 'filter' },
    { dex: 503, aura: 'lames', col: ['#1c3c7c', '#58c8c0', '#ffe8a0'], types: ['Eau', 'Dragon'], plus: [0, 40, 20, 10, 15, 15], ab: 'sharpness' },
    { dex: 724, aura: 'feuilles', col: ['#1c4c3c', '#7cf0b8', '#e8fff0'], types: null, plus: [0, 40, 15, 10, 15, 20], ab: 'sniper' },
    { dex: 815, aura: 'rage', col: ['#8c1c0c', '#ff8c2c', '#fff0b0'], types: ['Feu', 'Combat'], plus: [0, 35, 15, 10, 10, 30], ab: 'protean' },
    { dex: 818, aura: 'foudre', col: ['#1c5c8c', '#8ce0ff', '#ffffff'], types: ['Eau', 'Vol'], plus: [0, 0, 15, 45, 20, 20], ab: 'drizzle' },
    { dex: 908, aura: 'feuilles', col: ['#1c4c2c', '#f05c9c', '#ffe0f0'], types: null, plus: [0, 35, 10, 10, 15, 30], ab: 'technician' },
    { dex: 914, aura: 'lames', col: ['#1c2c8c', '#6cd0f0', '#ffe070'], types: null, plus: [0, 30, 15, 10, 15, 30], ab: 'dancer' },
    // les Méga de la famille d'Évoli (2026-12-16, images de la personne) : leurs gemmes sont dans la Vallée aux Neuf Lanternes (oublies-evolis.js). Voltali a déjà la sienne, plus haut. 1026 et 1027 : Ryuli et Metali, deux évolutions à elle
    { dex: 134, aura: 'spores', col: ['#1c4c7c', '#58b8d8', '#e8fcff'], types: null, plus: [0, 10, 35, 35, 20, 0], ab: 'drizzle' },
    { dex: 136, aura: 'rage', col: ['#a82c10', '#ff7a2c', '#ffe08c'], types: null, plus: [0, 45, 20, 10, 15, 10], ab: 'drought' },
    { dex: 196, aura: 'spores', col: ['#8c5cb0', '#f0a0c8', '#fff8e8'], types: ['Psy', 'Fée'], plus: [0, 0, 25, 35, 20, 20], ab: 'magic-bounce' },
    { dex: 197, aura: 'spores', col: ['#1c1c3c', '#ffc848', '#fff4c8'], types: ['Ténèbres', 'Spectre'], plus: [0, 35, 20, 20, 25, 0], ab: 'shadow-shield' },
    { dex: 470, aura: 'feuilles', col: ['#2c5c34', '#8cd068', '#fff0c0'], types: null, plus: [0, 45, 20, 0, 15, 20], ab: 'sharpness' },
    { dex: 471, aura: 'lames', col: ['#2c6c9c', '#8cdcf8', '#ffffff'], types: null, plus: [0, 0, 25, 35, 15, 25], ab: 'snow-warning' },
    { dex: 700, aura: 'spores', col: ['#c04c78', '#8cc8f0', '#ffffff'], types: ['Fée', 'Vol'], plus: [0, 0, 30, 40, 20, 10], ab: 'pixilate' },
    { dex: 1026, aura: 'spores', col: ['#3c8c84', '#f08c54', '#ffffff'], types: ['Dragon', 'Vol'], plus: [0, 0, 25, 45, 15, 15], ab: 'dragons-maw' },
    { dex: 1027, aura: 'foudre', col: ['#4c5468', '#4cc4ff', '#ffffff'], types: ['Acier', 'Électrik'], plus: [0, 0, 30, 45, 25, 0], ab: 'transistor' }];
  const IMAGES = [251, 157, 389, 395, 503, 724, 815, 818, 908, 914, 24, 55, 76, 78, 128, 135, 141, 150, 151, 154, 160, 169, 184, 189, 217, 235, 245, 249, 250, 275, 286, 289, 330, 332, 335, 336, 365, 367, 392, 405, 411, 426, 429, 430, 461, 462, 466, 467, 468, 469, 472, 473, 474, 477, 497, 534, 547, 553, 571, 579, 635, 642, 693, 695, 727, 730, 758, 778, 784, 792, 812, 823, 844, 853, 861, 880, 887, 894, 895, 911, 936, 937, 975, 1005, 1006, 1007, 134, 136, 196, 197, 470, 471, 700, 1026, 1027, 49301, 49302, 49303];   // les numéros dont l'image de Méga est dans mega-images/
  const SANS_DOS = [128, 275];   // l'image de dos manque encore : de dos, ils gardent leur image normale
  const D = window.C.dominants = { L, X, IMAGES, SANS_DOS, de: {} }; for (const q of L.concat(X)) D.de[q.dex] = q; D.de['150w'] = { aura: 'foudre', col: ['#4c1c8c', '#e070ff', '#f4e8ff'] };   D.de['493x'] = { aura: 'foudre', col: ['#1c5cb4', '#6ce4ff', '#ffffff'] }; D.de['493y'] = { aura: 'lames', col: ['#b0761c', '#ffe07c', '#ffffff'] }; D.de['493z'] = { aura: 'spores', col: ['#c04c88', '#ffb4d4', '#fff0c0'] };   // les trois Méga-Arceus
  // Méga-Mewtwo W : rangée par sa clé, l'autre Méga de Mewtwo n'a pas d'aura

  /* ---------- l'aura : des éclats propres à chacun ; devant = false : derrière le Pokémon. Pas de silhouette colorée autour : la personne n'en veut pas (2026-12-14) ---------- */
  D.aura = (g, dex, im, [x, y, w, h], cx, pied, haut, devant) => { const q = D.de[dex]; if (!q) return; const t = performance.now() / 1000, [a, b, c] = q.col, R = (X, Y, W, H, f) => { g.fillStyle = f; g.fillRect(round(X), round(Y), W, H); }, larg = 40, H = pied - haut; g.save();
    const N = devant ? 7 : 13; for (let i = 0; i < N; i++) { const s = i + (devant ? 50 : 0), u = mod(t * (0.45 + has(s, 1) * 0.35) + has(s, 2), 1), X = cx + (has(s, 3) - 0.5) * 2 * larg, Y = pied - u * (H + 12), f = sin(u * PI); g.globalAlpha = f;
      if (q.aura === 'roche') { const r = 2 + floor(has(s, 4) * 3), X2 = X + sin(u * 4 + s) * 3; R(X2 - 1, Y - 1, r + 2, r + 2, '#1c1014'); R(X2, Y, r, r, i & 1 ? a : b); R(X2, Y, r, 1, c); }
      else if (q.aura === 'lames') { const n = 9, v = u * 1.6 - 0.3, s0 = i & 1 ? 1 : -1; for (let m = 0; m < n; m++) R(X + s0 * m, haut + H * 0.25 + has(s, 5) * H * 0.6 + m - v * 6, m < 2 || m > 6 ? 1 : 2, 1, m & 3 ? b : c); }
      else if (q.aura === 'foudre') { if (mod(t * 3 + has(s, 6), 1) > 0.45) continue; g.globalAlpha = 1; let X2 = X, Y2 = haut + has(s + floor(t * 3), 7) * H; for (let m = 0; m < 4; m++) { const d = m & 1 ? -3 : 4; for (let e = 0; e < 4; e++) { R(X2 + d * e / 4 - 1, Y2 + e, 3, 1, b); R(X2 + d * e / 4, Y2 + e, 1, 1, c); } X2 += d; Y2 += 4; } }
      else if (q.aura === 'feuilles') { const an = t * 1.6 + s * 0.9, r = larg * (0.7 + 0.3 * f), X2 = cx + cos(an) * r; if ((sin(an) > 0) !== devant) continue; const Y2 = Y + sin(an) * 6; R(X2 - 2, Y2, 5, 2, a); R(X2 - 1, Y2 - 1, 4, 2, b); R(X2, Y2 - 1, 2, 1, c); }
      else if (q.aura === 'spores') { const X2 = X + sin(t * 1.5 + s) * 5, r = 1 + floor(has(s, 8) * 2); R(X2 - r, Y - 1, r * 2 + 1, 3, i % 3 ? b : a); R(X2 - 1, Y - r, 3, r * 2 + 1, i % 3 ? b : a); R(X2, Y, 1, 1, c); }
      else { const l = 5 + floor(has(s, 9) * 6); for (let m = 0; m < l; m++) R(X + sin(t * 7 + m * 0.6 + s) * 1.5, Y + m, m < 2 ? 1 : 3 - (m > l - 3), 1, m < l * 0.35 ? c : m < l * 0.7 ? b : a); } }
    g.globalAlpha = 1; g.restore(); };

  /* ---------- les rencontres sur la carte (appelé par ligue.js) ---------- */
  window.C.DomInit = g => { const { montre, ent, say, ask, burst, persist, F, hero, held, solid, I, CB, sync5 } = g, C = window.C, Z = F.dom = F.dom || {}, vu = F.domv = F.domv || {};
    const le = n => /^[AEIOUYÉÈÊ]/.test(n) ? "l'" : 'la ';
    function defi(q) { for (const v of [0, 1, 2]) for (const dos of [false, true]) CB.sprite('d' + q.dex, dos, v);   /* les images de la Méga se chargent pendant le dialogue */ const nom = C.spec(q.dex)[0], gem = C.MEGA[q.dex].gem; ask([...(vu[q.dex] ? ['(' + nom + ' te reconnaît. Il tape du pied : on recommence ?)'] : ['(Un ' + nom + ' énorme garde ce coin. Une pierre brille contre lui.)', '(C\'est un Pokémon DOMINANT : le plus fort de la zone. Et il le sait.)']), 'Défier ' + nom + ' dominant (N.' + q.lv + ') ?'], null, ['Oui', 'Pas encore'], s => { if (s) return; vu[q.dex] = 1;
      g.enc('dominant', () => CB.boss({ dex: q.dex, lv: q.lv, name: nom, hp: 1.5, music: 'dominant', capt: 45, item: 'mega:' + q.dex, evo: 0.66 }, res => { g.fade(1); held.length = 0; g.suivants(); persist();
        if (res === 'capture') { Z[q.dex] = 1; C.sfx('bravo'); g.flash(0.5); burst(...q.p, q.col[1], '#ffffff'); sync5(); persist(); return say([nom + ' dominant t\'a choisi !', 'Il tient déjà ' + le(gem) + gem + ' : en combat, il peut méga-évoluer pour toi.']); }
        if (res === 'ko') { if (!(C.Z && C.Z.ko(nom))) g.perdu(); return; }   /* aux Terres Oubliées et aux Jardins, on se réveille sur place */
        if (res === 'victoire') say(['(' + nom + ' se relève et secoue la tête. Il garde sa Méga-Gemme, et sa place : tu pourras revenir.)']); })); }); }
    for (const q of L) { if (!C.spec(q.dex)) continue; if (solid[I(...q.p)]) { console.error('dominant mal placé', q.dex); continue; } CB.preload(q.dex, false); montre(ent(...q.p, { petit: true, boss: q.dex, spr: q.dex, halo: q.col[1], awake: true, name: C.spec(q.dex)[0] + ' dominant', act: () => defi(q) }), () => !Z[q.dex]); } sync5();
    return { defi }; };
})();
