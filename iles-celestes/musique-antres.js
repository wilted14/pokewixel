// Les airs des antres (Raikou, Entei, Suicune) et les airs de leurs combats : même écriture que musique-ligue.js, lus par musique.js.
'use strict';
Object.assign(C.songsLigue, {
  // la Grotte du Tonnerre : ça crépite, ça guette
  'antre-tonnerre': { bpm: 104, lead: 'p12', bass: 'half', comp: 'arp8', drums: 'k.....h.s..h..h.', echo: 0.34, leadVol: 0.85,
    chords: 'Em C D Bm Em C Am B  C D Bm Em Am C B B',
    mel: `e5 . b5 . e6 - . d6 | c6 - g5 - e5 - . . | d5 . a5 . d6 - . e6 | f#6 - d6 - b5 - - . |
          e5 . b5 . e6 - . g6 | e6 - c6 - g5 - . . | a5 c6 e6 - c6 - a5 - | b5 - d#6 - f#6 - - . |
          g6 - e6 . c6 - e6 . | f#6 - d6 . a5 - d6 . | b5 - d6 - f#6 - d6 - | e6 - - - b5 - - . |
          c6 . e6 . a6 - e6 - | g6 - e6 - c6 - - . | d#6 - f#6 - b6 - a6 - | f#6 - - - b5 - . .` },
  // l'Antre des Braises : lourd et chaud, un gros cœur qui bat
  'antre-braises': { bpm: 84, lead: 'p50', bass: 'half', comp: 'pad', drums: 'k...k...s.......', echo: 0.3, leadVol: 0.8,
    chords: 'Dm Bb C Dm Gm Dm A A  Bb C Am Dm Gm Bb A Dm',
    mel: `d5 - - f5 a5 - - - | bb5 - a5 - f5 - - . | g5 - - a5 c6 - - - | a5 - - - f5 - - . |
          g5 - - bb5 d6 - - - | c6 - a5 - f5 - - . | e5 - a5 - c#6 - - - | a5 - - - - - . . |
          d6 - - f6 d6 - bb5 - | c6 - - e6 c6 - g5 - | a5 - c6 - e6 - - - | d6 - - - a5 - - . |
          bb5 - - d6 g6 - - - | f6 - d6 - bb5 - - . | e6 - c#6 - a5 - - - | d5 - - - - - . .` },
  // la Source de l'Aurore : de l'eau, de l'air, presque rien
  'antre-aurore': { bpm: 78, lead: 'tri', bass: 'half', comp: 'arp16', echo: 0.46, leadVol: 1,
    chords: 'E B C#m A E G#m A B  A B G#m C#m F#m A B E',
    mel: `b5 - - - e6 - - f#6 | d#6 - - - b5 - - . | c#6 - - e6 g#6 - - - | e6 - - - c#6 - - . |
          b5 - - - g#6 - - f#6 | d#6 - - - g#5 - - . | a5 - c#6 - e6 - - - | f#6 - - - - - . . |
          e6 - - c#6 a6 - - - | f#6 - - d#6 b6 - - - | g#6 - - - d#6 - - . | e6 - - - c#6 - - . |
          a5 - c#6 - f#6 - - - | e6 - - c#6 a5 - - . | b5 - d#6 - f#6 - a6 - | g#6 - - - e6 - - .` },
  // le duel de Raikou : la foudre, sans respirer
  'legendaire:raikou': { bpm: 184, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.s.k.s.k.s.kkss', echo: 0.16, leadVol: 0.95,
    intro: { chords: 'Em Em C B', drums: 'k.k.k.k.kkkkssss', mel: 'e6 . e6 . e6 g6 b6 . | e6 . e6 . e6 g6 c7 . | c7 b6 g6 e6 c6 e6 g6 c7 | b6 - f#6 - d#6 - b5 .' },
    chords: 'Em D C B Em D C B  G D Am Em C D B B  Am Em C G Am C B Em',
    mel: `e6 . g6 e6 b5 - e6 . | f#6 . a6 f#6 d6 - a5 . | g6 . e6 c6 g5 - c6 . | b5 d#6 f#6 - a6 - f#6 . |
          e6 . g6 e6 b6 - g6 . | a6 . f#6 d6 a6 - d7 . | c7 - b6 g6 e6 - g6 . | f#6 - d#6 - b5 - - . |
          b6 - - g6 d6 - g6 - | a6 - - f#6 d6 - f#6 - | e6 - c6 - a6 - e6 - | g6 - - - b5 - e6 . |
          c7 . g6 . e6 . g6 . | d7 . a6 . f#6 . a6 . | b6 - f#6 - d#6 - f#6 - | b6 a6 f#6 d#6 b5 - - . |
          a6 - e6 - c6 - e6 - | b6 - g6 - e6 - g6 - | c7 - g6 - e6 - g6 - | d7 - b6 - g6 - - . |
          a6 c7 a6 e6 a6 c7 a6 - | g6 c7 g6 e6 g6 c7 g6 - | f#6 b6 f#6 d#6 b5 d#6 f#6 - | e6 - - - b5 - . .` },
  // le duel d'Entei : un volcan qui marche
  'legendaire:entei': { bpm: 152, lead: 'p50', fat: true, bass: 'gallop', comp: 'off', drums: 'k...s.k.k.k.s.ks', echo: 0.18, leadVol: 0.95,
    intro: { chords: 'Dm Dm Bb A', drums: 'k...k...k...kkss', mel: 'd5 - - - f5 - a5 - | d5 - - - f5 - bb5 - | bb5 - d6 - f6 - d6 - | a5 - c#6 - e6 - a6 .' },
    chords: 'Dm Bb C Dm Gm Dm A A  F C Dm Bb Gm C A A  Bb C Dm Dm Gm A Dm Dm',
    mel: `d6 - - a5 d6 - f6 - | d6 - bb5 - f5 - - . | e6 - - c6 e6 - g6 - | f6 - d6 - a5 - - . |
          g6 - - d6 g6 - bb6 - | a6 - f6 - d6 - - . | e6 - c#6 - a5 - c#6 - | e6 - - - a6 - - . |
          a6 - - f6 c6 - f6 - | g6 - - e6 c6 - e6 - | f6 - a6 - d7 - a6 - | bb6 - f6 - d6 - - . |
          g6 . bb6 . d7 - bb6 - | c7 - g6 - e6 - g6 - | a6 - - e6 c#6 - e6 - | a6 - g6 - e6 - - . |
          d7 - - bb6 f6 - bb6 - | c7 - - g6 e6 - g6 - | a6 - f6 - d6 - f6 - | a6 - - - d6 - - . |
          bb6 - g6 - d6 - g6 - | a6 - e6 - c#6 - e6 - | d6 - f6 - a6 - f6 - | d6 - - - a5 - . .` },
  // le duel de Suicune : le vent du nord qui court sur l'eau
  'legendaire:suicune': { bpm: 166, lead: 'tri', fat: true, bass: 'walk', comp: 'arp16', drums: 'k..hs..hk.k.s..h', echo: 0.28, leadVol: 1.1,
    intro: { chords: 'C#m A B G#', drums: 'h.h.h.h.h.h.ssss', mel: 'c#6 e6 g#6 c#7 g#6 e6 c#6 e6 | a5 c#6 e6 a6 e6 c#6 a5 c#6 | b5 d#6 f#6 b6 f#6 d#6 b5 d#6 | g#6 - c6 - d#6 - g#6 .' },
    chords: 'C#m A B E C#m A F#m G#  E B C#m A F#m B G# G#  A B G#m C#m A B C#m C#m',
    mel: `c#6 - g#6 - - e6 c#6 - | a5 - e6 - - c#6 a5 - | b5 - f#6 - - d#6 b5 - | g#6 - e6 - b5 - - . |
          c#6 - g#6 - - b6 c#7 - | a6 - e6 - - c#6 e6 - | f#6 - a6 - - f#6 c#6 - | d#6 - c6 - g#5 - - . |
          b6 - - g#6 e6 - g#6 - | f#6 - - d#6 b5 - d#6 - | e6 - g#6 - c#7 - g#6 - | a6 - e6 - c#6 - - . |
          a6 . f#6 . c#6 - f#6 . | b6 . f#6 . d#6 - f#6 . | c7 - g#6 - d#6 - g#6 - | c7 - d#7 - g#6 - - . |
          c#7 - - a6 e6 - a6 - | d#7 - - b6 f#6 - b6 - | b6 - g#6 - d#6 - g#6 - | c#7 - g#6 - e6 - - . |
          a6 c#7 a6 e6 c#6 e6 a6 - | b6 d#7 b6 f#6 d#6 f#6 b6 - | g#6 - e6 - c#6 - e6 - | c#6 - - - g#5 - . .` } });
