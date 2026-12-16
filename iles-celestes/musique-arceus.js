// Les airs du monde d'Arceus (lus par musique.js, même écriture que musique-ligue.js). Composés pour ce jeu : aucune mélodie reprise d'ailleurs.
'use strict';
Object.assign(C.songsLigue, {
  // le Parvis et la Tour Céleste : une boîte à musique qui monte, marche après marche
  'oublies:ar-tour': { bpm: 88, lead: 'tri', bass: 'half', comp: 'arp16', drums: 'h...h...h...h...', echo: 0.65, leadVol: 1.1,
    chords: 'D A Bm F#m G D Em A  Bm G D A G A D D',
    mel: `f#5 - a5 - d6 - - . | e6 - c#6 - a5 - - . | d6 - f#6 - b6 - a6 - | a6 - f#6 - c#6 - - . |
          b5 - d6 - g6 - - a6 | f#6 - d6 - a5 - - . | g6 - e6 - b5 - e6 - | c#6 - e6 - a6 - - . |
          b6 - - a6 f#6 - d6 - | g6 - - f#6 d6 - b5 - | a6 - f#6 - d6 - f#6 - | e6 - - - c#6 - - . |
          b5 - d6 - g6 - b6 - | c#7 - a6 - e6 - a6 - | f#6 - - e6 d6 - a5 - | d6 - - - . . . .` },
  // le Sommet : le ciel retient son souffle
  'oublies:ar-sommet': { bpm: 66, lead: 'tri', bass: 'half', comp: 'pad', drums: '................', echo: 0.8, leadVol: 1.2,
    chords: 'C G Am Em F C Dm G  Am F C G F G C C',
    mel: `g5 - - - e6 - - - | d6 - - - b5 - - . | c6 - - e6 a6 - - - | g6 - - - e6 - - . |
          f6 - - - a6 - c7 - | g6 - - - e6 - - . | f6 - - e6 d6 - - - | b5 - d6 - g6 - - . |
          a6 - - - e6 - c6 - | f6 - a6 - c7 - - - | g6 - - e6 c6 - e6 - | d6 - - - g5 - - . |
          a5 - c6 - f6 - - - | g6 - - - b6 - - - | c7 - - - g6 - e6 - | c6 - - - . . . .` },
  // X, la Forge des Soleils : un tambour chaud, et des braises qui dansent
  'oublies:ar-x': { bpm: 118, lead: 'p25', bass: 'march', comp: 'arp16', drums: 'k..kh.k.s..kh.s.', echo: 0.35, leadVol: 0.95,
    chords: 'Em C D Em Am C B B  Em G D Am C D Em Em',
    mel: `e6 . b5 - e6 - f#6 g6 | g6 - e6 - c6 - - . | a6 . f#6 - d6 - f#6 - | e6 - - - b5 - - . |
          c6 . e6 - a6 - g6 e6 | g6 - e6 - c6 - e6 - | f#6 - d#6 - b5 - d#6 - | f#6 - - - . . b5 . |
          e6 . g6 - b6 - a6 g6 | d6 - g6 - b6 - - . | a6 - f#6 - d6 - a5 - | c6 - e6 - a6 - - . |
          g6 . g6 . e6 - c6 - | a6 . a6 . f#6 - d6 - | b6 - - a6 g6 - f#6 - | e6 - - - . . . .` },
  // Y, le Verger des Galaxies : une valse d'étoiles qui ne se presse pas
  'oublies:ar-y': { bpm: 92, lead: 'tri', bass: 'half', comp: 'arp16', drums: 'h.....h...h.....', echo: 0.7, leadVol: 1.1,
    chords: 'Ab Eb Fm C# Ab Bbm Eb Eb  Fm C# Ab Eb C# Eb Ab Ab',
    mel: `c6 - d#6 - g#6 - - . | g6 - d#6 - a#5 - - . | c6 - f6 - g#6 - g6 - | f6 - - c#6 g#5 - - . |
          d#6 - g#6 - c7 - - - | a#6 - f6 - c#6 - f6 - | g6 - - - a#6 - - - | d#6 - - - . . . . |
          f6 - g#6 - c7 - a#6 - | g#6 - f6 - c#6 - - . | c6 - d#6 - g#6 - c7 - | a#6 - g6 - d#6 - - . |
          f6 - g#6 - c#7 - - - | d#7 - a#6 - g6 - - . | g#6 - d#6 - c6 - d#6 - | g#6 - - - . . . .` },
  // Z, l'Océan des Étoiles Noires : on entend presque le silence
  'oublies:ar-z': { bpm: 72, lead: 'tri', bass: 'half', comp: 'arp8', drums: 'k...........h...', echo: 0.8, leadVol: 1.1,
    chords: 'Bm G Em F# Bm D G F#  Em Bm G D Em F# Bm Bm',
    mel: `f#6 - - - d6 - b5 - | d6 - - - g6 - - . | b5 - e6 - g6 - - - | f#6 - - - c#6 - - . |
          b6 - - - f#6 - d6 - | a6 - - f#6 d6 - - . | g6 - b6 - - - a6 g6 | a#6 - - - f#6 - - . |
          g6 - - e6 b5 - - - | f#6 - - d6 b5 - - - | d6 - g6 - b6 - - - | a6 - - - f#6 - - . |
          e6 - g6 - b6 - - - | c#7 - - a#6 f#6 - - - | b6 - - - f#6 - d6 - | b5 - - - . . . .` },
  // les adeptes d'Arceus : un chœur de robots, très poli, très pressé
  'dresseur:arceus': { bpm: 158, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.h.s.hkk.h.s.ss', echo: 0.26, leadVol: 0.95,
    chords: 'Dm Dm Bb C Dm Gm A A  F C Gm Dm Bb C Dm A',
    mel: `d6 . d6 f6 a6 . f6 . | d6 . d6 f6 c7 . a6 . | a#6 . f6 . d6 . f6 . | g6 - e6 - c6 - - . |
          d6 f6 a6 - f6 a6 d7 - | a#6 - g6 - d6 - g6 . | a6 . e6 . c#6 . e6 . | a6 g6 e6 c#6 a5 - - . |
          c7 - a6 - f6 - a6 . | g6 - e6 - c6 - e6 . | a#6 a6 g6 - d6 - g6 . | a6 - f6 - d6 - - . |
          f6 a#6 d7 - a#6 - f6 . | g6 c7 e7 - c7 - g6 . | d7 - a6 f6 d6 - f6 . | e6 - c#6 - a5 - . .` },
  // Arceus : mille bras, et un seul cœur qui bat
  'legendaire:arceus': { bpm: 176, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hks.hkk.hkssss', echo: 0.28,
    intro: { chords: 'Cm Ab Bb G', drums: 'k.......k...k.k.', mel: 'c6 - - - g6 - - - | g#6 - - - d#6 - - - | a#6 - - - f6 - - - | b6 - - - d7 - - -' },
    chords: 'Cm Cm Ab Bb Cm Eb Fm G  Ab Bb Gm Cm Fm G Cm G',
    mel: `c6 d#6 g6 c7 - g6 d#6 g6 | c7 - a#6 g6 - d#6 c6 . | g#6 - d#6 c6 - d#6 g#6 c7 | a#6 - f6 d6 - f6 a#6 . |
          c7 - g6 - d#6 g6 c7 d#7 | d#7 - a#6 - g6 - a#6 . | g#6 g6 f6 - c6 - f6 g#6 | g6 - b6 - d7 - - . |
          d#7 - c7 g#6 - c7 d#7 - | d7 - a#6 f6 - a#6 d7 - | a#6 - g6 d6 - g6 a#6 . | c7 - g6 - d#6 - - . |
          g#6 - c7 - f7 - d#7 c7 | d7 - b6 - g6 - b6 d7 | c7 - g6 d#6 g6 c7 d#7 - | d7 - b6 - g6 - . .` }
});
