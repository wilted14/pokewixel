// Les thèmes des rencontres sauvages (lus par musique.js, même écriture que musique-ligue.js). Composés pour ce jeu : aucune mélodie reprise d'ailleurs.
// Chaque rencontre dans la nature tire un de ces airs, jamais deux fois le même de suite (voir M.battle, dans musique.js).
'use strict';
Object.assign(C.songsLigue, {
  // en si mineur, au galop : une montée éclair qui surprend, un thème qui saute, puis une partie large avant de repartir
  'sauvage:herbes': { bpm: 172, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.h.s.hkk.k.s.hs', echo: 0.12, leadVol: 0.85, compVol: 0.9,
    intro: { chords: 'Bm Bm G F#', drums: 'k.k.k.k.s.s.ssss', mel: 'b4 d5 f#5 b5 b4 d5 f#5 b5 | d5 f#5 b5 d6 d5 f#5 b5 d6 | g5 b5 d6 g6 b5 d6 g6 b6 | a#6 - a#6 - f#6 f#6 f#6 .' },
    chords: 'Bm Bm G A Bm D Em F#  G A F#m Bm Em G F# F#7',
    mel: `b5 . f#5 b5 d6 - c#6 b5 | f#6 - - e6 d6 - b5 - | g5 . b5 d6 g6 - f#6 d6 | e6 - c#6 - a5 - c#6 e6 |
          f#6 . d6 f#6 b6 - a6 f#6 | a6 - f#6 - d6 - a5 d6 | e6 g6 - e6 b5 - e6 g6 | f#6 - - c#6 a#5 - - . |
          b6 - g6 - d6 - g6 b6 | a6 - e6 - c#6 - e6 a6 | a6 - f#6 c#6 f#6 - a6 - | b6 - - f#6 d6 - b5 . |
          g6 . g6 e6 b5 . e6 g6 | b6 . b6 g6 d6 . g6 b6 | a#5 c#6 f#6 a#6 f#6 c#6 a#5 c#6 | c#7 - - - a#6 - f#6 .` },
  // en mi mineur, à contretemps : deux notes qui cognent, un silence, et ça repart
  'sauvage:2': { bpm: 164, lead: 'p50', fat: true, bass: 'root8', comp: 'arp16', drums: 'k.h.s.h.k.khs.hs', echo: 0.12, leadVol: 0.85, compVol: 0.9,
    intro: { chords: 'Em Em B B', drums: 'k.k.k.k.s.s.ssss', mel: 'e5 g5 b5 e6 g5 b5 e6 g6 | b5 e6 g6 b6 e6 g6 b6 e7 | d#6 f#6 b6 d#7 b6 f#6 d#6 f#6 | b6 - b6 - b6 b6 b6 .' },
    chords: 'Em Em C D Em G Am B  C D Bm Em Am C B B7',
    mel: `e6 e6 . g6 . b6 - a6 | g6 - e6 - . b5 e6 g6 | g6 g6 . e6 . c6 - e6 | f#6 - a6 - d7 - - . |
          e6 e6 . g6 . b6 - d7 | b6 - g6 - d6 - g6 b6 | c7 - a6 e6 a6 - c7 - | b6 - f#6 - d#6 f#6 b6 . |
          c7 . g6 . e7 - c7 g6 | d7 . a6 . f#7 - d7 a6 | b6 d7 f#7 - d7 - b6 - | e7 - - - b6 - g6 . |
          a6 . c7 . e7 . c7 a6 | g6 . c7 . e7 . g7 e7 | f#7 - d#7 - b6 - f#6 b6 | a6 - f#6 - d#6 - b5 .` },
  // en la mineur, tout droit et très vite : une course dans les hautes herbes
  'sauvage:3': { bpm: 180, lead: 'p25', bass: 'root8', comp: 'off', drums: 'k.hhs.h.k.k.s.hh', echo: 0.14, leadVol: 0.95,
    intro: { chords: 'Am G F E', drums: 'k...k...k.k.s.ss', mel: 'a5 c6 e6 a6 e6 c6 a5 c6 | g5 b5 d6 g6 d6 b5 g5 b5 | f5 a5 c6 f6 a6 f6 c6 a5 | e6 - g#6 - b6 - e7 .' },
    chords: 'Am Am F G Am C Dm E  F G Em Am Dm F E E7',
    mel: `a6 - e6 a6 c7 - b6 a6 | e7 - - d7 c7 b6 a6 - | f6 a6 c7 - a6 - f6 a6 | g6 b6 d7 - b6 - g6 . |
          a6 - e6 a6 c7 - d7 e7 | g7 - e7 - c7 - g6 c7 | d7 - a6 f6 a6 - d7 f7 | e7 - - b6 g#6 - e6 . |
          c7 . c7 a6 f6 - a6 c7 | d7 . d7 b6 g6 - b6 d7 | e7 - b6 - g6 b6 e7 - | c7 - a6 - e6 - a6 . |
          f7 - d7 - a6 - d7 f7 | a6 c7 f7 - c7 - a6 - | g#6 b6 e7 g#7 e7 b6 g#6 b6 | e7 - d7 - b6 - g#6 .` },
  // en ré mineur, lourd et fier : pour les gros qui sortent des fourrés
  'sauvage:4': { bpm: 168, lead: 'p50', fat: true, bass: 'gallop', comp: 'arp8', drums: 'k.k.s.h.k.khs.ss', echo: 0.12, leadVol: 0.85,
    intro: { chords: 'Dm Dm A A', drums: 'k.k.k.k.s.s.ssss', mel: 'd6 . d6 . d6 a5 d6 f6 | a6 . a6 . a6 f6 a6 d7 | c#7 - a6 - e6 - a6 - | c#7 e7 c#7 a6 e7 - - .' },
    chords: 'Dm Dm Bb C Dm F Gm A  Bb C Am Dm Gm Bb A A7',
    mel: `d6 f6 a6 - d7 - a6 f6 | e6 f6 e6 d6 a5 - d6 - | d6 f6 bb6 - d7 - bb6 f6 | e6 g6 c7 - e7 - c7 . |
          d7 . a6 . f7 - e7 d7 | c7 - a6 - f6 - a6 c7 | bb6 - g6 d6 g6 - bb6 d7 | c#7 - - a6 e6 - - . |
          f7 - d7 - bb6 - d7 f7 | e7 - c7 - g6 - c7 e7 | e7 . c7 . a6 . c7 e7 | d7 - - a6 f6 - d6 . |
          g6 bb6 d7 g7 d7 bb6 g6 bb6 | f6 bb6 d7 f7 d7 bb6 f6 bb6 | e6 a6 c#7 e7 c#7 a6 e6 a6 | g7 - e7 - c#7 - a6 .` },
});
