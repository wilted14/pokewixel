// Les airs des grottes de Latios et de Latias (lus par musique.js, même écriture que musique-ligue.js), et l'air de leur combat.
'use strict';
Object.assign(C.songsLigue, {
  // la Grotte de Saphir : des gouttes de lumière, lentes et froides
  'grotte-saphir': { bpm: 88, lead: 'tri', bass: 'half', comp: 'arp16', drums: 'k.......h.......', echo: 0.4, leadVol: 1,
    chords: 'F#m D A E F#m Bm C# C#  D E A F#m D E F#m F#m',
    mel: `c#6 - - - f#6 - - a6 | f#6 - - d6 a5 - - . | e6 - - c#6 a5 - c#6 - | b5 - - - e6 - - . |
          c#6 - - - a6 - - f#6 | d6 - f#6 - b6 - - . | g#6 - - f6 c#6 - - - | f6 - - - g#6 - - . |
          a6 - - f#6 d6 - f#6 - | g#6 - - e6 b5 - e6 - | c#7 - - a6 e6 - a6 - | f#6 - - - c#6 - - . |
          f#6 - a6 - d7 - a6 - | g#6 - b6 - e6 - g#6 - | a6 - - f#6 c#6 - f#6 - | f#6 - - - - - - .` },
  // la Grotte de Rubis : une comptine de cache-cache
  'grotte-rubis': { bpm: 118, lead: 'p25', bass: 'walk', comp: 'off', drums: 'k.h.s.h.k.hks.h.', echo: 0.24, leadVol: 0.9,
    chords: 'Bb F Gm Eb Bb F Eb F  Eb F Dm Gm Eb F Bb Bb',
    mel: `d6 . f6 . bb6 - f6 . | c6 . f6 . a6 - - . | bb5 . d6 . g6 - d6 . | eb6 g6 eb6 bb5 g5 - - . |
          d6 . f6 . bb6 - d7 . | c7 - a6 f6 c6 - - . | eb6 . g6 . bb6 - g6 . | f6 - c6 - a5 - . . |
          g6 bb6 g6 eb6 bb5 - eb6 - | a6 c7 a6 f6 c6 - f6 - | f6 . a6 . d6 - a5 . | g6 - bb6 - d6 - - . |
          eb6 . g6 . bb6 . g6 . | f6 . a6 . c7 . a6 . | bb6 - f6 - d6 - f6 - | bb6 - - - . . . .` },
  // le duel des deux dragons : ils jouent, mais ils jouent vite
  'legendaire:eon': { bpm: 176, lead: 'p50', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.k.s.hkk.k.s.sh', echo: 0.18, leadVol: 0.95,
    intro: { chords: 'Bm G A F#', drums: 'k...k...k.k.k.ss', mel: 'b5 d6 f#6 b6 f#6 d6 b5 d6 | g5 b5 d6 g6 d6 b5 g5 b5 | a5 c#6 e6 a6 c#7 a6 e6 c#6 | f#6 - a#6 - c#7 - . .' },
    chords: 'Bm G A D Bm G Em F#  G A D Bm G A F# F#  Em A D G Em F# Bm Bm',
    mel: `b5 . f#6 . b6 - a6 f#6 | g6 - d6 - b5 - d6 . | a6 . e6 . c#6 - e6 a6 | f#6 - d6 - a5 - - . |
          b5 . f#6 . b6 - c#7 d7 | b6 - g6 - d6 - g6 . | e6 g6 b6 - g6 - e6 - | f#6 - a#6 - c#7 - - . |
          d7 - - b6 g6 - b6 - | c#7 - - a6 e6 - a6 - | a6 - f#6 - d7 - a6 - | b6 - - f#6 d6 - f#6 . |
          g6 . b6 . d7 . b6 . | a6 . c#7 . e6 . a6 . | a#6 - f#6 - c#7 - f#6 - | a#6 c#7 a#6 f#6 c#6 - - . |
          b6 - g6 - e6 - g6 - | c#7 - a6 - e6 - a6 - | d7 - a6 - f#6 - a6 - | b6 - g6 - d6 - - . |
          e6 g6 b6 g6 e6 g6 b6 - | f#6 a#6 c#7 a#6 f#6 a#6 c#7 - | b6 - f#6 - d6 - f#6 - | b6 - - - b5 - . .` } });
