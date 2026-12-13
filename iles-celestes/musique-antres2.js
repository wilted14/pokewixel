// Les airs des antres de Heatran, Zygarde et Zeraora, et les airs de leurs combats : même écriture que musique-antres.js, lus par musique.js.
'use strict';
Object.assign(C.songsLigue, {
  // la Forge Profonde : le marteau tape, la machine répond
  'antre-forge': { bpm: 100, lead: 'p50', bass: 'half', comp: 'off', drums: 'k...s..kk...s.s.', echo: 0.26, leadVol: 0.8,
    chords: 'Em Em F Em Am Em F E  Am G F E Am C F E',
    mel: `e5 . e5 . g5 - f5 - | e5 - - - b5 - - . | c6 . a5 . f5 - a5 - | g5 - - - e5 - - . |
          a5 . a5 . c6 - b5 - | g5 - - - b5 - - . | a5 - f5 - c6 - a5 - | g#5 - - - b5 - - . |
          e6 - c6 - a5 - c6 - | d6 - b5 - g5 - - . | c6 - a5 - f5 - a5 - | b5 - g#5 - e5 - - . |
          a5 - c6 - e6 - - - | g6 - e6 - c6 - - . | f6 - c6 - a5 - f5 - | e5 - - - g#5 - . .` },
  // les Racines du Monde : il fait noir, ça respire, ça brille
  'antre-racines': { bpm: 74, lead: 'tri', bass: 'half', comp: 'arp8', echo: 0.48, leadVol: 1,
    chords: 'Am F Dm E Am F G E  F G Em Am Dm F E Am',
    mel: `e5 - - - a5 - - b5 | c6 - - - a5 - - . | f5 - - a5 d6 - - - | b5 - - - g#5 - - . |
          a5 - - c6 e6 - - - | f6 - - - c6 - - . | d6 - b5 - g5 - - - | g#5 - - - e5 - - . |
          a5 - c6 - f6 - - - | g6 - - d6 b5 - - . | e6 - - - b5 - - . | c6 - - - a5 - - . |
          d6 - - f6 a6 - - - | a5 - - c6 f6 - - . | e6 - - - b5 - g#5 - | a5 - - - - - . .` },
  // le Nid de l'Orage : le vent pousse dans le dos
  'antre-orage': { bpm: 128, lead: 'p25', bass: 'walk', comp: 'arp8', drums: 'k..hs..hk.hhs..h', echo: 0.3, leadVol: 0.85,
    chords: 'Bm G A F#m Bm G Em F#  G A D Bm Em G F# F#',
    mel: `f#5 . b5 . d6 - c#6 . | b5 - g5 - d5 - - . | e5 . a5 . c#6 - b5 . | a5 - f#5 - c#6 - - . |
          d6 . c#6 . b5 - f#5 . | g5 - b5 - d6 - - . | e6 - - d6 b5 - g5 - | a#5 - - - f#5 - - . |
          d6 - g6 - b5 - d6 - | e6 - a6 - c#6 - e6 - | f#6 - - d6 a5 - d6 - | f#6 - d6 - b5 - - . |
          g6 - e6 - b5 - e6 - | d6 - b5 - g5 - b5 - | c#6 - f#6 - a#5 - c#6 - | f#5 - - - c#6 - . .` },
  // le duel de Heatran : deux tonnes de métal qui chargent
  'legendaire:heatran': { bpm: 148, lead: 'p50', fat: true, bass: 'gallop', comp: 'off', drums: 'k.k.s.k.k.k.s.ss', echo: 0.16, leadVol: 0.95,
    intro: { chords: 'Em Em F E', drums: 'k...k...k.k.ssss', mel: 'e5 . e5 . e5 g5 f5 . | e5 . e5 . e5 b5 a5 . | f5 - a5 - c6 - f6 - | e6 - b5 - g#5 - e5 .' },
    chords: 'Em F Em F Am G F E  C G Am Em F G E E  Am F G Em F Dm E Em',
    mel: `e6 - - b5 e6 - g6 - | f6 - c6 - a5 - - . | g6 - - e6 b5 - e6 - | f6 - a6 - c6 - - . |
          a6 - - e6 c6 - e6 - | g6 - - d6 b5 - d6 - | f6 - - c6 a5 - c6 - | e6 - g#6 - b6 - - . |
          g6 - e6 - c6 - e6 - | d6 - b5 - g6 - - . | e6 - c6 - a6 - - . | g6 - e6 - b5 - - . |
          a6 - f6 - c6 - f6 - | b6 - g6 - d6 - g6 - | g#6 - e6 - b5 - e6 - | b6 - g#6 - e6 - - . |
          c7 . a6 . e6 . a6 . | a6 . f6 . c6 . f6 . | b6 . g6 . d6 . g6 . | g6 - e6 - b5 - - . |
          a6 - f6 - c7 - a6 - | f6 - d6 - a6 - f6 - | g#6 - b6 - e6 - g#6 - | e6 - - - b5 - . .` },
  // le duel de Zygarde : ancien, immense, sans colère
  'legendaire:zygarde': { bpm: 156, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k..ks..kk.k.s..s', echo: 0.24, leadVol: 0.95,
    intro: { chords: 'Am F Dm E', drums: 'k.......k...ssss', mel: 'a5 - - - e6 - - - | f6 - - - c6 - - - | d6 - - - f6 - a6 - | g#6 - b6 - e6 - - .' },
    chords: 'Am F C G Am F Dm E  F C G Am F C Dm E  Dm G C Am Dm F E Am',
    mel: `a6 - - e6 c6 - e6 - | f6 - - c6 a5 - - . | g6 - - e6 c6 - e6 - | d6 - - b5 g5 - - . |
          e6 - a6 - c7 - a6 - | c7 - a6 - f6 - - . | f6 - d6 - a6 - f6 - | e6 - g#6 - b6 - - . |
          c7 - - a6 f6 - a6 - | g6 - - e6 c6 - - . | b6 - - g6 d6 - g6 - | c7 - - - a6 - - . |
          a6 - f6 - c6 - f6 - | g6 - e6 - c6 - e6 - | f6 - a6 - d7 - a6 - | b6 - g#6 - e6 - - . |
          d7 - - a6 f6 - a6 - | b6 - - g6 d6 - - . | e6 - g6 - c7 - g6 - | a6 - e6 - c6 - - . |
          f6 a6 f6 d6 f6 a6 d7 - | c7 a6 f6 c6 f6 a6 c7 - | b6 - g#6 - e6 - b5 - | a6 - - - e6 - . .` },
  // le duel de Zeraora : il a déjà fini la mesure
  'legendaire:zeraora': { bpm: 192, lead: 'p12', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.s.k.s.kks.k.ss', echo: 0.14, leadVol: 0.95,
    intro: { chords: 'Bm Bm G F#', drums: 'k.k.k.k.k.k.ssss', mel: 'b5 . b5 d6 f#6 . b6 . | b5 . b5 d6 f#6 . d7 . | g6 b6 d7 b6 g6 d6 b5 d6 | c#6 - f#6 - a#6 - c#7 .' },
    chords: 'Bm A G F# Bm A Em F#  D A Bm G D A F# F#  G A F#m Bm G A F# Bm',
    mel: `b6 . f#6 b6 d7 - b6 . | a6 . e6 a6 c#7 - a6 . | g6 . d6 g6 b6 - g6 . | a#6 - f#6 - c#6 - - . |
          b5 d6 f#6 b6 f#6 d6 f#6 . | c#6 e6 a6 c#7 a6 e6 a6 . | e6 g6 b6 e7 b6 g6 b6 . | c#7 - a#6 - f#6 - - . |
          a6 - - f#6 d6 - f#6 - | e6 - - c#6 a6 - - . | b6 - - f#6 d6 - f#6 - | g6 - b6 - d7 - - . |
          f#6 . a6 . d7 . a6 . | e6 . a6 . c#7 . a6 . | c#7 - a#6 - f#6 - a#6 - | f#6 a#6 c#7 a#6 f#6 - - . |
          d7 - b6 - g6 - b6 - | c#7 - a6 - e6 - a6 - | a6 - f#6 - c#6 - f#6 - | b6 - f#6 - d6 - - . |
          g6 b6 d7 b6 g6 b6 d7 - | a6 c#7 e7 c#7 a6 c#7 e7 - | c#7 - a#6 - f#6 - c#6 - | b6 - - - f#6 - . .` } });
