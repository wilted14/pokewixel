// De nouveaux airs pour les lieux qu'on entend le plus (lus par musique.js, même écriture que musique-ligue.js). Composés pour ce jeu.
// Chaque lieu garde aussi son morceau d'avant : à chaque fois qu'on y revient, c'est l'autre qui joue (voir M.set, dans musique.js).
'use strict';
Object.assign(C.songsLigue, {
  // la ville : une promenade en sol majeur, les mains dans les poches
  'ville:2': { bpm: 112, lead: 'p50', bass: 'walk', comp: 'off', drums: 'k.h.s.h.k.h.s.h.', echo: 0.2, leadVol: 0.9,
    chords: 'G Em C D G Em Am D  C D Bm Em C D G G',
    mel: `d6 - g6 - b6 - a6 g6 | e6 - g6 - b6 - - . | c6 - e6 - g6 - e6 c6 | d6 - f#6 - a6 - - . |
          d6 - g6 - b6 - d7 b6 | g6 - e6 - b5 - e6 - | a6 - c7 b6 a6 - e6 - | f#6 - a6 - d6 - . . |
          e6 g6 c7 - g6 - e6 - | f#6 a6 d7 - a6 - f#6 - | d6 f#6 b6 - f#6 - d6 - | e6 - g6 - e6 - - . |
          c7 - b6 a6 g6 - e6 - | d7 - c7 b6 a6 - f#6 - | g6 - b6 - d7 - b6 - | g6 - - - . . d6 .` },
  // la route : le pas de marche, le nez au vent
  'route:2': { bpm: 132, lead: 'p25', bass: 'march', comp: 'arp8', drums: 'k.h.s.hhk.k.s.h.', echo: 0.18, leadVol: 0.9,
    chords: 'D A Bm G D A G A  G A F#m Bm G A D D',
    mel: `a5 d6 f#6 - a6 - f#6 d6 | e6 - a6 - c#7 - a6 - | b6 - f#6 - d6 - f#6 b6 | g6 - d6 - b5 - d6 . |
          a5 d6 f#6 - a6 - d7 a6 | c#7 - a6 - e6 - a6 - | b6 - g6 - d6 g6 b6 - | a6 - - e6 c#6 - - . |
          d7 . b6 . g6 - b6 d7 | e7 . c#7 . a6 - c#7 e7 | c#7 - a6 - f#6 - a6 c#7 | d7 - b6 - f#6 - - . |
          g6 b6 d7 - b6 - g6 - | a6 c#7 e7 - c#7 - a6 - | d7 - a6 - f#6 - a6 d7 | d7 - - - d6 - . .` },
  // le Centre : une berceuse claire, on souffle
  'centre:2': { bpm: 104, lead: 'tri', bass: 'half', comp: 'arp8', drums: 'k...h...k...h...', echo: 0.25, leadVol: 1.1,
    chords: 'C G Am F C G F G  F G Em Am F G C C',
    mel: `e6 - g6 - c7 - - g6 | d6 - g6 - b6 - - . | c6 - e6 - a6 - - e6 | f6 - a6 - c7 - - . |
          e6 - g6 - c7 - e7 - | d7 - b6 - g6 - - . | a6 - f6 - c6 - f6 - | g6 - - - b6 - d7 . |
          c7 - a6 - f6 - a6 - | d7 - b6 - g6 - b6 - | e7 - b6 - g6 - b6 - | c7 - - - a6 - - . |
          a6 - c7 - f7 - c7 - | b6 - d7 - g7 - d7 - | e7 - c7 - g6 - c7 - | c7 - - - - - . .` },
  // la boutique : ça sautille entre les étagères
  'boutique:2': { bpm: 124, lead: 'p25', bass: 'walk', comp: 'off', drums: 'k.h.s.hkk.h.s.h.', echo: 0.15, leadVol: 0.9,
    chords: 'F Dm Bb C F Dm Gm C  Bb C Am Dm Gm C F F',
    mel: `c6 . f6 . a6 . f6 . | d6 . f6 . a6 - - . | d6 . f6 . bb6 . f6 . | e6 g6 c7 - g6 - e6 . |
          c6 . f6 . a6 . c7 . | a6 - f6 - d6 - f6 - | g6 bb6 d7 - bb6 - g6 - | c7 - g6 - e6 - . . |
          d7 . bb6 . f6 . bb6 . | e7 . c7 . g6 . c7 . | c7 - a6 e6 a6 - c7 - | d7 - a6 - f6 - - . |
          bb6 . g6 . d6 g6 bb6 . | c7 . g6 . e6 g6 c7 . | a6 c7 f7 - c7 - a6 - | f6 - - - f6 . f6 .` },
  // la grotte : de longues notes qui résonnent contre la pierre
  'grotte:2': { bpm: 92, lead: 'tri', bass: 'sneak', comp: 'pad', drums: 'k.......h...h...', echo: 0.42, leadVol: 1.1,
    chords: 'Em Em C B Em G Am B  C D Em Em Am B Em Em',
    mel: `e6 - - - b6 - - g6 | f#6 - - e6 b5 - - . | c6 - - e6 g6 - - c7 | b6 - - f#6 d#6 - - . |
          e6 - - - b6 - - e7 | d7 - - b6 g6 - - . | a6 - c7 - e7 - c7 - | d#7 - - - b6 - - . |
          e7 - - c7 g6 - c7 - | f#7 - - d7 a6 - d7 - | g7 - - e7 b6 - e7 - | e7 - - - - - . . |
          c7 - a6 - e6 - a6 - | b6 - f#6 - d#6 - f#6 - | e6 - g6 - b6 - e7 - | e7 - - - - - - .` },
  // l'Arène : une marche tendue en do mineur, on serre les dents
  'arene:2': { bpm: 138, lead: 'p50', fat: true, bass: 'march', comp: 'arp16', drums: 'k.h.s.k.k.h.s.ss', echo: 0.15, leadVol: 0.8, compVol: 0.9,
    chords: 'Cm Cm Ab Bb Cm Eb Fm G  Ab Bb Gm Cm Fm Ab G G7',
    mel: `c6 . g6 . c7 - bb6 g6 | eb6 - g6 - c6 - - . | ab6 . eb6 . c7 - ab6 eb6 | bb6 - f6 - d6 - f6 bb6 |
          c7 . g6 . eb7 - d7 c7 | bb6 - g6 - eb6 - g6 bb6 | ab6 - f6 c6 f6 - ab6 c7 | b6 - - g6 d6 - - . |
          eb7 - c7 - ab6 - c7 eb7 | d7 - bb6 - f6 - bb6 d7 | d7 . bb6 . g6 . bb6 d7 | c7 - - g6 eb6 - c6 . |
          f6 ab6 c7 f7 c7 ab6 f6 ab6 | eb6 ab6 c7 eb7 c7 ab6 eb6 ab6 | d6 g6 b6 d7 b6 g6 d6 g6 | f7 - d7 - b6 - g6 .` },
});
