// Les airs de la fin et de Val-Matin (lus par musique.js, même écriture que musique-ligue.js) : le film des souvenirs, le merci à Brandish, la maison, le village, ses combats.
'use strict';
Object.assign(C.songsLigue, {
  // le film des souvenirs : les quatre notes d'Aubenuée, toutes seules, puis le monde entier qui les reprend. Un plan du film = deux mesures
  souvenirs: { bpm: 120, lead: 'p50', fat: true, bass: 'walk', comp: 'arp16', drums: 'k...h...s...h.h.', echo: 0.34, leadVol: 0.95, compVol: 0.75,
    chords: 'G D Em C G D C D  G D Em C G D C/D G  C D Bm Em Am D G G7  C D Bm Em C D Em D  G D Em C G D C/D G  Em C G D',
    mel: `b4 - d5 b4 g5 - - - | f#5 - - d5 a4 - - . | e5 - g5 e5 b5 - a5 g5 | g5 - - e5 c5 - - . |
          d5 - g5 d5 b5 - - - | a5 - - f#5 d5 - f#5 - | g5 - e5 - c6 - b5 a5 | a5 - - - f#5 - - . |
          b5 - d6 b5 g6 - - - | f#6 - - d6 a5 - - . | g5 - b5 e6 g6 - f#6 e6 | e6 - - c6 g5 - - . |
          d6 - g6 d6 b6 - - a6 | a6 - - f#6 d6 - a5 - | c6 - e6 - d6 - f#6 - | g6 - - - - - . . |
          e6 - - c6 e6 - g6 - | f#6 - - d6 f#6 - a6 - | f#6 - - d6 b5 - d6 - | g6 - f#6 e6 b5 - - . |
          c6 - e6 a6 c7 - b6 a6 | a6 - - f#6 d6 - f#6 - | b6 - - g6 d6 - g6 - | f6 - - - d6 - b5 . |
          g6 - - e6 c6 - e6 g6 | a6 - - f#6 d6 - f#6 a6 | b6 - - f#6 d6 - f#6 b6 | b6 - a6 g6 e6 - - . |
          e6 g6 c7 - b6 - g6 - | d6 f#6 a6 - c7 - a6 - | b6 - g6 - e6 - g6 - | a6 - - - f#6 - d6 . |
          g6 - b6 g6 d7 - - - | a6 - - f#6 d6 - a6 - | b6 - g6 e6 b6 - a6 g6 | g6 - - e6 c6 - - . |
          d6 - g6 d6 b6 - - a6 | f#6 - a6 - d6 - - . | e6 - g6 - f#6 - a6 - | g6 - - - - - . . |
          e5 - g5 - b5 - - - | c6 - b5 g5 e5 - - . | b4 - d5 b4 g5 - - - | f#5 - - - a5 - - .` },
  // merci, Brandish : une fanfare d'acier poli
  'merci-brandish': { bpm: 112, lead: 'p25', fat: true, bass: 'march', comp: 'arp8', drums: 'k..kk.s.k..ks.ss', echo: 0.28, leadVol: 1,
    chords: 'D A Bm G D G A D',
    mel: `d5 - f#5 a5 d6 - - - | c#6 - - a5 e6 - - . | d6 - f#6 - b6 - a6 f#6 | g6 - - d6 b5 - - . |
          a5 - d6 f#6 a6 - - - | b6 - a6 g6 d6 - g6 - | a6 - g6 e6 c#6 - e6 - | d6 - f#6 - d7 - - .` },
  // la maison : une petite valse de cuisine, avec une soupe qui fait blop
  maison: { bpm: 104, beats: 3, lead: 'tri', bass: 'waltz', comp: 'waltz', drums: null, echo: 0.3, leadVol: 1.45,
    chords: 'F C Dm Bb F Gm C F  Bb F Gm Dm Bb C F F',
    mel: `a5 - c6 - a5 - | g5 - - - e5 - | f5 - a5 - d6 - | d6 - c6 - bb5 - | a5 - f5 - c6 - | bb5 - g5 - d6 - | c6 - bb5 - g5 - | a5 - - - - . |
          d6 - - - f6 - | c6 - - - a5 - | bb5 - d6 - g6 - | f6 - - - d6 - | d6 - bb5 - f5 - | e5 - g5 - c6 - | a5 - c6 - f6 - | f6 - - - - .` },
  // Val-Matin : on sort, il fait beau, tout commence
  'val-matin': { bpm: 114, lead: 'p25', bass: 'walk', comp: 'arp8', drums: 'k.h.s.h.k.hhs.h.', echo: 0.24, leadVol: 0.95,
    chords: 'D F#m G A D Bm G/A D  Bm F#m G D Em F#m G A  D F#m G A D Bm G/A D',
    mel: `a5 . d6 . f#6 - e6 d6 | c#6 - - a5 f#5 - - . | g5 . b5 . d6 - e6 d6 | c#6 - e6 - a5 - - . |
          d6 . f#6 . a6 - g6 f#6 | f#6 - - d6 b5 - - . | b5 - d6 - c#6 - e6 - | d6 - - - - - . . |
          f#6 - d6 b5 f#6 - e6 d6 | c#6 - - a5 c#6 - f#6 - | g6 - d6 b5 g6 - f#6 e6 | f#6 - - d6 a5 - - . |
          g5 b5 e6 - g6 - f#6 e6 | f#6 - - c#6 a5 - c#6 - | b5 - d6 - g6 - b6 - | a6 - - e6 c#6 - a5 . |
          f#6 . a6 . d7 - c#7 a6 | a6 - - f#6 c#6 - - . | b6 . g6 . d6 - g6 b6 | a6 - - e6 c#6 - e6 - |
          f#6 . d6 . a6 - f#6 d6 | d6 - f#6 - b6 - a6 f#6 | g6 - b6 - e6 - c#6 - | d6 - - - - - . .` },
  // les Pokémon sauvages de la Grande Terre
  'sauvage:matin': { bpm: 152, lead: 'p25', bass: 'root8', comp: 'arp16', drums: 'k.h.s.hkk.h.s.hh', echo: 0.14, leadVol: 0.95,
    intro: { chords: 'Dm Dm A A', drums: 'k.k.k.k.k.k.ssss', mel: 'd5 f5 a5 d6 f6 d6 a5 f5 | d6 f6 a6 d7 a6 f6 d6 a5 | c#6 e6 a6 e6 c#6 e6 a6 e6 | a6 - a6 a6 c#7 - . .' },
    chords: 'Dm C Bb A Dm F Gm A  Bb C F Dm Gm Bb A A7',
    mel: `d6 . a5 d6 f6 - e6 d6 | e6 - c6 - g5 - - . | d6 - f6 - bb5 - d6 f6 | e6 - c#6 - a5 - - . |
          d6 . f6 a6 d7 - c7 a6 | c7 - a6 - f6 - c6 - | bb5 d6 g6 - bb6 - g6 d6 | a6 - - e6 c#6 - - . |
          f6 - d6 - bb5 - d6 f6 | g6 - e6 - c6 - e6 g6 | a6 - - f6 c6 - f6 a6 | d6 - f6 - a6 - - . |
          bb6 - g6 - d6 - g6 - | f6 - d6 - bb5 - d6 f6 | e6 - a6 - c#7 - a6 e6 | a6 - - - a5 - c#6 .` },
  // les dresseurs de Val-Matin : réveillés, eux
  'dresseur:matin': { bpm: 160, lead: 'p50', bass: 'gallop', comp: 'off', drums: 'k.hks.h.k.hks.sh', echo: 0.12, leadVol: 0.95,
    intro: { chords: 'Em C D B', drums: 'k.k.k.k.s.s.ssss', mel: 'e5 g5 b5 e6 b5 g5 e5 b5 | c6 g5 e5 g5 c6 e6 g6 e6 | d6 a5 f#5 a5 d6 f#6 a6 f#6 | b6 - b6 b6 d#7 - . .' },
    chords: 'Em D C B Em G Am B  C D Em Em C D B B7',
    mel: `e6 . e6 g6 b6 - a6 g6 | f#6 - d6 - a5 - d6 f#6 | g6 - e6 c6 g5 - c6 e6 | d#6 - - f#6 b5 - - . |
          e6 . e6 g6 b6 - c7 b6 | d6 - g6 - b6 - g6 d6 | c6 e6 a6 - c7 - a6 e6 | f#6 - - d#6 b5 - b5 . |
          c6 - e6 - g6 - - e6 | d6 - f#6 - a6 - - f#6 | b6 - g6 e6 b5 - e6 g6 | e6 - - - . b5 e6 g6 |
          c7 - g6 - e6 - g6 c7 | a6 - f#6 - d6 - f#6 a6 | b6 - a6 f#6 d#6 - f#6 a6 | b6 - - - b5 - d#6 .` },
});
