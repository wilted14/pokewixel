// Les airs d'Évolia, la région des Évolis (lus par musique.js, même écriture que musique-ligue.js). Composés pour ce jeu : aucune mélodie reprise d'ailleurs.
'use strict';
Object.assign(C.songsLigue, {
  // le Val des Neuf Lanternes : un soir qui ne finit pas, une valse lente qui sourit
  'oublies:evolis': { bpm: 96, lead: 'tri', bass: 'half', comp: 'arp16', drums: 'k.....h.k...h...', echo: 0.55, leadVol: 1.1,
    chords: 'F C Dm Bb F Am Bb C  Dm Am Bb F Gm Dm C F',
    mel: `c6 - a5 - f5 - a5 c6 | e6 - d6 - c6 - - . | f6 - - e6 d6 - a5 - | d6 - c6 - a#5 - - . |
          a5 - c6 - f6 - g6 - | a6 - - g6 e6 - c6 - | d6 - f6 - a#6 - a6 - | g6 - - - e6 - - . |
          a6 - f6 - d6 - f6 a6 | g6 - e6 - c6 - - . | f6 - d6 - a#5 - d6 - | c6 - f6 - a6 - - . |
          a#6 - a6 - g6 - d6 - | f6 - e6 - d6 - a5 - | g5 - c6 - e6 - d6 - | f6 - - - . . . .` },
  // le Récif et la Forêt : on flotte, on marche sans bruit
  'oublies:ev-reve': { bpm: 78, lead: 'tri', bass: 'half', comp: 'arp16', drums: 'h.......h.......', echo: 0.7, leadVol: 1.05,
    chords: 'Em C G D Em Am C B  G D Em C Am Em B Em',
    mel: `b5 - - - g5 - e5 - | g5 - c6 - e6 - - - | d6 - - b5 g5 - b5 - | a5 - - - f#5 - - . |
          e6 - - - b5 - g5 - | c6 - e6 - a6 - - - | g6 - e6 - c6 - g5 - | f#6 - - - d#6 - - . |
          d6 - g6 - b6 - - a6 | f#6 - - - d6 - - . | g6 - e6 - b5 - e6 - | e6 - c6 - g5 - - . |
          a5 - c6 - e6 - a6 - | g6 - - f#6 e6 - b5 - | d#6 - f#6 - a6 - f#6 - | e6 - - - . . . .` },
  // le Pays des Bonbons : une fanfare qui a mangé trop de sucre
  'oublies:ev-bonbon': { bpm: 144, lead: 'p25', bass: 'walk', comp: 'arp16', drums: 'k.h.s.h.k.hks.hh', echo: 0.25, leadVol: 0.9,
    chords: 'C Am F G C E F G  F C G Am F G C C',
    mel: `g5 - c6 e6 g6 . e6 . | a6 . e6 . c6 - a5 . | f6 - a6 f6 c6 . f6 . | g6 f6 d6 b5 g5 - . . |
          c6 . e6 . g6 - c7 . | b6 - g#6 . e6 - . . | a6 g6 f6 . c6 - f6 . | g6 . d6 . b5 - g5 . |
          a5 c6 f6 . a6 - g6 . | e6 . g6 . c7 - . . | b6 a6 g6 . d6 - g6 . | e6 - c6 . a5 - . . |
          f6 . a6 . c7 - a6 . | g6 . b6 . d7 - b6 . | c7 - g6 e6 c6 . e6 . | c6 - . g5 c6 - . .` },
  // la Cité et le Dos du Dragon : la route est longue, les roues tournent, les os claquent
  'oublies:ev-route': { bpm: 126, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k..hs.h.k.k.s.h.', echo: 0.35, leadVol: 0.95,
    chords: 'Dm Bb C Dm Gm Dm A A  Bb C Dm F Gm A Dm Dm',
    mel: `d6 - a5 d6 f6 - e6 d6 | f6 - d6 - a#5 - - . | e6 - g6 - c6 - e6 . | d6 - - a5 f5 - - . |
          g5 a#5 d6 - g6 - f6 d6 | a6 - f6 - d6 - - . | c#6 - e6 - a6 - g6 . | e6 - c#6 - a5 - - . |
          a#6 - a6 f6 d6 - f6 . | g6 - e6 c6 g5 - c6 . | f6 - a6 - d6 - f6 . | c7 - a6 - f6 - - . |
          a#6 - g6 - d6 - g6 . | a6 - e6 - c#6 - e6 . | d6 - f6 a6 d7 - a6 . | d6 - - - . . . .` },
  // Présidente Statu-Quo : une marche très droite, très grise, qui finit par danser malgré elle
  'dresseur:evolis': { bpm: 150, lead: 'p25', fat: true, bass: 'walk', comp: 'arp16', drums: 'k.s.k.s.k.s.kkss', echo: 0.24, leadVol: 0.95,
    chords: 'Cm Cm Fm G Cm Ab Fm G  Eb Bb Cm Ab Fm G Cm G',
    mel: `c6 . c6 . c6 . d#6 . | c6 . c6 . g5 . g5 . | f6 . f6 . g#6 . f6 . | d6 . b5 . g5 - - . |
          c6 d#6 g6 - d#6 . c6 . | g#6 - d#6 - c6 - d#6 . | f6 g#6 c7 - g#6 . f6 . | g6 - b6 - d7 - - . |
          d#7 - a#6 - g6 - a#6 . | a#6 - f6 - d6 - f6 . | g6 - d#6 c6 d#6 g6 c7 . | g#6 - d#6 - g#6 - - . |
          f6 g#6 c7 . a#6 g#6 f6 . | g6 b6 d7 . b6 g6 d6 . | c7 - g6 d#6 c6 - d#6 . | g6 - f6 d6 b5 - . .` },
  // les Méga d'Évolia : un cœur qui bat vite, et des ailes
  'legendaire:evolis': { bpm: 172, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hks.hkk.hks.ss', echo: 0.24,
    chords: 'F#m D A E F#m Bm C# C#  D E C#m F#m Bm E A C#',
    mel: `f#5 a5 c#6 f#6 - c#6 a5 c#6 | d6 - a5 - f#6 - d6 . | e6 - c#6 a5 - c#6 e6 a6 | g#6 - e6 - b5 - - . |
          c#6 - f#6 a6 - g#6 f#6 - | d6 - f#6 - b6 - a6 f#6 | g#6 - f6 - c#6 - f6 . | g#6 - - b6 c#7 - - . |
          a6 - f#6 d6 - f#6 a6 - | b6 - g#6 e6 - g#6 b6 - | g#6 - e6 c#6 - e6 g#6 . | c#7 - a6 - f#6 - - . |
          b6 - f#6 - d6 - f#6 b6 | b6 a6 g#6 - e6 - g#6 . | a6 - e6 c#6 e6 a6 c#7 - | g#6 - f6 - c#6 - . .` }
});
