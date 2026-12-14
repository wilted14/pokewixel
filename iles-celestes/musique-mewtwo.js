// Les airs du Temple du Grand W, et du duel contre Mewtwo (lus par musique.js, même écriture que musique-ligue.js). Composés pour ce jeu : aucune mélodie reprise d'ailleurs.
'use strict';
Object.assign(C.songsLigue, {
  // les Jardins de la Nuit : on marche tout doucement, pour ne pas réveiller les étoiles
  'oublies:mwjardin': { bpm: 84, lead: 'tri', bass: 'half', comp: 'arp16', drums: 'h.......h.....h.', echo: 0.6, leadVol: 1.15,
    chords: 'F#m D A E F#m D Bm C#  D E F#m A Bm D C# F#m',
    mel: `c#6 - - f#6 - - a6 - | f#6 - d6 - a5 - - . | e6 - - c#6 - a5 - - | b5 - e6 - g#6 - - . |
          a6 - f#6 - c#6 - f#6 - | d6 - f#6 - a6 - - . | f#6 - d6 - b5 - d6 - | c#6 - - - g#5 - - . |
          a5 - d6 - f#6 - a6 - | g#6 - e6 - b5 - - . | a6 - - f#6 - c#6 - - | e6 - c#6 - a5 - - . |
          b5 - d6 - f#6 - - b6 | a6 - f#6 - d6 - - . | f6 - c#6 - g#5 - c#6 - | f#5 - - - . . . .` },
  // la Nef : un orgue, des pas, et des gens qui font semblant d'être des statues
  'oublies:mwnef': { bpm: 92, lead: 'p50', bass: 'half', comp: 'off', drums: 'k.......s.......', echo: 0.55, leadVol: 0.8,
    chords: 'Bm G Em F# Bm A G F#  Em Bm G D Em G F# Bm',
    mel: `b4 - - d5 - - f#5 - | g5 - - f#5 d5 - - . | e5 - g5 - b5 - - . | a#5 - - f#5 c#5 - - . |
          b5 - f#5 - d5 - f#5 - | c#6 - a5 - e5 - - . | d6 - b5 - g5 - b5 - | a#5 - c#6 - f#5 - - . |
          g5 - - b5 - - e6 - | d6 - b5 - f#5 - - . | b5 - g5 - d5 - g5 - | f#5 - a5 - d6 - - . |
          e6 - - d6 b5 - g5 - | b5 - d6 - g6 - - . | f#6 - c#6 - a#5 - c#6 - | b5 - - - . . . .` },
  // la Grande Porte : tout le monde attend, personne ne sait quoi. Tic, tac.
  'oublies:mwsalle': { bpm: 108, lead: 'p12', bass: 'walk', comp: 'off', drums: 'h...k...h...s...', echo: 0.35, leadVol: 0.95,
    chords: 'Em Em C B Em G Am B  C D G Em Am F# B Em',
    mel: `e5 . b5 . e5 . b5 a5 | g5 . e5 . b4 - . . | c5 . g5 . e6 . d6 c6 | b5 . d#6 . f#6 - . . |
          e6 . b5 . g5 . b5 . | d6 . b5 . g5 - . . | a5 . c6 . e6 . c6 a5 | b5 . f#5 . d#5 - . . |
          e5 g5 c6 . e6 . c6 . | f#5 a5 d6 . f#6 . d6 . | g6 - . d6 b5 . g5 . | e6 . b5 . g5 - . . |
          a5 . e6 . c6 . a5 . | a#5 . c#6 . e6 - . . | d#6 . b5 . f#5 . a5 . | e5 - - . . . . .` },
  // MEWTWO : trois ans de colère, en 182 à la noire
  'legendaire:mewtwo': { bpm: 182, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hks.hkk.hks.ss', echo: 0.24,
    chords: 'C#m A B G# C#m E F#m G#  A B C#m A F#m A G# C#m',
    mel: `c#5 c#5 e5 g#5 c#6 - g#5 e5 | a5 - c#6 - e6 - c#6 . | d#6 - b5 f#5 b5 - d#6 f#6 | g#6 - d#6 - c6 - g#5 . |
          c#6 - e6 g#6 - e6 c#6 - | b5 - e6 - g#6 - e6 . | f#6 a6 - f#6 c#6 - a5 - | g#5 - c6 - d#6 - f#6 . |
          e6 - - c#6 a5 - c#6 e6 | f#6 - - d#6 b5 - d#6 f#6 | g#6 - e6 - c#7 - - b6 | a6 - e6 - c#6 - - . |
          a6 - f#6 - c#6 f#6 a6 - | c#7 - a6 - e6 - c#6 - | d#7 - c7 - g#6 - d#6 - | c#6 - - - c#6 . c#6 .` }
});
