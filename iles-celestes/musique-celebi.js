// Les airs de l'histoire de Celebi (lus par musique.js, même écriture que musique-ligue.js). Composés pour ce jeu : aucune mélodie reprise d'ailleurs.
'use strict';
Object.assign(C.songsLigue, {
  // le Bois du Temps : une boîte à musique qui hésite entre les saisons
  'oublies:celebi': { bpm: 88, lead: 'tri', bass: 'half', comp: 'arp16', drums: 'h.......h.....h.', echo: 0.6, leadVol: 1.1,
    chords: 'D G D A Bm G E A  D F#m G E Bm G A D',
    mel: `d6 - - a5 - f#5 - - | g5 - b5 - d6 - e6 . | f#6 - - e6 d6 - a5 - | c#6 - - e6 - - . . |
          d6 - b5 - f#5 - b5 - | d6 - - g6 - f#6 e6 - | g#5 - b5 - e6 - - d6 | c#6 - - - a5 - - . |
          a5 - d6 - f#6 - a6 - | a6 - f#6 - c#6 - - . | b5 - d6 - g6 - - f#6 | e6 - g#5 - b5 - - . |
          f#6 - - d6 - b5 - d6 | e6 - - d6 b5 - g5 - | a5 - c#6 - e6 - c#6 - | d6 - - - . . . .` },
  // le grand sablier : le sable coule, les adeptes arrivent, puis tout éclate
  'oublies:celebi-fin': { bpm: 132, lead: 'p25', bass: 'walk', comp: 'arp16', drums: 'k...s.h.k.k.s.h.', echo: 0.35, leadVol: 0.95,
    chords: 'Am F G E Am F Dm E  F G Am F Dm F E Am',
    mel: `a5 - c6 - e6 - a6 - | g6 f6 - c6 - a5 - . | b5 - d6 - g6 - f6 e6 | g#5 - - b5 - e6 - . |
          e6 - c6 a5 - c6 e6 - | f6 - a6 - c7 - a6 . | f6 - d6 - a5 - d6 f6 | e6 - - - g#5 - b5 . |
          c6 - f6 - a6 - g6 f6 | g6 - d6 - b5 - d6 . | e6 - a6 - c7 - b6 a6 | a6 - f6 - c6 - - . |
          d6 - f6 - a6 - g6 f6 | c7 - a6 - f6 - a6 . | b6 - g#6 - e6 - d6 b5 | a5 - - - . . . .` },
  // MÉGA-CELEBI : toutes les saisons à la fois, en 168 à la noire
  'legendaire:celebi': { bpm: 168, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hks.hkk.hks.ss', echo: 0.24,
    chords: 'E B C#m A E G#m A B  C#m G#m A E F#m A B E',
    mel: `e5 g#5 b5 e6 - b5 g#5 b5 | d#6 - f#6 - b6 - f#6 . | e6 - c#6 g#5 - c#6 e6 g#6 | a6 - e6 - c#6 - a5 . |
          b5 - e6 g#6 - e6 b5 - | d#6 - g#6 - b6 - g#6 . | c#7 - a6 - e6 - c#6 e6 | f#6 - - d#6 b5 - - . |
          g#6 - e6 c#6 - e6 g#6 - | f#6 - d#6 b5 - d#6 f#6 - | e6 - c#6 a5 - c#6 e6 a6 | g#6 - - e6 b5 - - . |
          a6 - f#6 - c#6 - f#6 a6 | c#7 - - a6 e6 - c#6 - | d#6 - f#6 - b6 - a6 f#6 | e6 - - - . . . .` }
});
