// Les airs des Terres Oubliées (lus par musique.js, même écriture que musique-ligue.js). Composés pour ce jeu : aucune mélodie reprise d'ailleurs.
'use strict';
Object.assign(C.songsLigue, {
  // le Domaine : une valse un peu bancale, comme un vieux manège
  'oublies:domaine': { bpm: 126, lead: 'p25', bass: 'walk', comp: 'arp8', drums: 'k...h.k.s...h...', echo: 0.3, leadVol: 0.9,
    chords: 'F Dm Gm C F Am Bb C  Bb C Am Dm Gm C F F',
    mel: `c5 - f5 - a5 - g5 f5 | a5 - f5 - d5 - - . | bb5 - a5 - g5 - d5 - | e5 - g5 - c6 - - . |
          a5 - c6 - f6 - e6 c6 | e6 - c6 - a5 - - . | d6 - c6 bb5 a5 - f5 - | g5 - a5 - g5 - - . |
          d6 - - bb5 f5 - bb5 d6 | e6 - - c6 g5 - - . | c6 - a5 - e5 - a5 c6 | d6 - c6 - a5 - - . |
          g5 - bb5 - d6 - bb5 - | c6 - g5 - e5 - g5 - | f5 - a5 - c6 - a5 - | f5 - - - . . . .` },
  // la Savane des Ronflements : grand ciel, pas tranquilles, et un petit tambour
  'oublies:savane': { bpm: 108, lead: 'p50', bass: 'gallop', comp: 'off', drums: 'k..hk.h.s..hk.h.', echo: 0.36,
    chords: 'Am F C G Am F G G  Dm Am F G Am F G Am',
    mel: `e5 - a5 - b5 c6 - . | a5 - f5 - c5 - - . | g5 - e5 - c6 - b5 g5 | d5 - - g5 b5 - - . |
          c6 - b5 a5 e6 - - - | f6 - e6 c6 a5 - - . | b5 - d6 - g6 - f6 d6 | b5 - - - g5 - - . |
          f5 - a5 d6 f6 - - e6 | e6 - c6 - a5 - - . | a5 - c6 f6 e6 - c6 - | d6 - b5 - g5 - - . |
          e6 - d6 c6 a5 - e5 - | f5 - a5 - c6 - a5 - | b5 - d6 - g5 - b5 - | a5 - - - . . . .` },
  // le Marais des Couverts : on marche sur des œufs, et quelque chose fait « plop »
  'oublies:marais': { bpm: 96, lead: 'p12', bass: 'half', comp: 'arp8', drums: 'k.....h.s..k..h.', echo: 0.42,
    chords: 'Dm Dm Bb A Dm Gm A Dm  Gm Dm Eb A Dm Bb A Dm',
    mel: `d5 . f5 . a5 . f5 . | e5 . c#5 . d5 - - . | bb4 . d5 . f5 . a5 . | g5 - e5 - c#5 - - . |
          a5 . d6 . c6 . a5 . | bb5 . g5 . d5 - - . | e5 - g5 - bb5 - a5 g5 | f5 - e5 - d5 - - . |
          g5 - bb5 - d6 - c6 bb5 | a5 - f5 - d5 - - . | g5 - bb5 - eb6 - d6 bb5 | c#6 - a5 - e5 - - . |
          f5 . a5 . d6 . f6 . | e6 - d6 bb5 f5 - - . | e5 - a5 - c#6 - e6 - | d6 - - - . . . .` },
  // le Désert des Idées Perdues : le vent, le sable, et une flûte qui a soif
  'oublies:desert': { bpm: 104, lead: 'tri', bass: 'gallop', comp: 'pad', drums: 'k..k..s.k..ks.h.', echo: 0.45,
    chords: 'E E F E E Am F E  Am G F E Dm F E E',
    mel: `b4 - e5 - f5 e5 g#5 - | b5 - a5 g#5 e5 - - . | a5 - c6 - a5 f5 a5 c6 | b5 - g#5 - e5 - - . |
          e6 - d6 b5 g#5 - b5 - | c6 - b5 a5 e5 - - . | f5 - a5 c6 f6 - e6 c6 | b5 - - - g#5 - - . |
          a5 - c6 - e6 - d6 c6 | b5 - d6 - g5 - - . | a5 - c6 - f5 - a5 - | g#5 - b5 - e5 - - . |
          d6 - a5 - f5 - a5 d6 | c6 - a5 - f5 - - . | e5 f5 g#5 a5 b5 - g#5 - | e5 - - - . . . .` },
  // le Mont Boum : une marche qui tape du pied
  'oublies:volcan': { bpm: 132, lead: 'p25', fat: true, bass: 'march', comp: 'off', drums: 'k.k.s.k.kkk.s.ss', echo: 0.24,
    chords: 'Cm Cm Ab G Cm Fm G G  Ab Bb Cm Cm Fm Ab G G',
    mel: `c5 . c5 eb5 g5 - eb5 - | c6 - bb5 g5 eb5 - - . | ab5 . ab5 c6 eb6 - c6 - | b5 - g5 - d5 - - . |
          g5 . g5 c6 eb6 - d6 c6 | f6 - eb6 c6 ab5 - - . | d6 - b5 - g5 - b5 d6 | g6 - - - d6 - - . |
          eb6 - c6 - ab5 - c6 eb6 | f6 - d6 - bb5 - - . | g6 - eb6 c6 g5 - c6 - | eb6 - d6 - c6 - - . |
          f6 - c6 - ab5 - c6 f6 | eb6 - c6 - ab5 - - . | g5 - b5 - d6 - f6 - | eb6 d6 b5 g5 . . . .` },
  // les Arènes des Terres Oubliées : on monte les marches une par une
  'oublies:arene': { bpm: 120, lead: 'p50', fat: true, bass: 'root8', comp: 'arp16', drums: 'k...s...k.k.s.h.', echo: 0.3,
    chords: 'Em C D Bm Em C Am B  C D Em G Am C B B7',
    mel: `e5 - g5 b5 e6 - - d6 | c6 - g5 - e5 - - . | d6 - a5 - f#5 a5 d6 - | b5 - f#5 - d5 - - . |
          g5 - b5 e6 g6 - f#6 e6 | e6 - c6 - g5 - - . | a5 - c6 - e6 - c6 a5 | b5 - - - f#5 - - . |
          c6 - e6 - g6 - e6 c6 | d6 - f#6 - a6 - - . | g6 - e6 - b5 - e6 g6 | d6 - b5 - g5 - - . |
          a5 - c6 e6 a6 - g6 e6 | g6 - e6 - c6 - - . | b5 - d#6 - f#6 - d#6 b5 | a5 - f#5 - d#5 - - .` },
  // sous le Manoir : la pointe des pieds, la main sur le mur
  'oublies:repaire': { bpm: 116, lead: 'p12', bass: 'walk', comp: 'off', drums: 'h.h.k.h.h.h.s.h.', echo: 0.34,
    chords: 'Bm Bm G F# Bm Em F# Bm  G A Bm Bm Em G F# F#7',
    mel: `b4 . d5 . f#5 . d5 . | b4 - - c#5 d5 - - . | g5 . f#5 . d5 . b4 . | a#4 - c#5 - f#5 - - . |
          b5 . a5 . f#5 . d5 . | e5 - g5 - b5 - - . | a#5 - f#5 - c#5 - e5 - | d5 - - - b4 - - . |
          d6 - b5 - g5 - b5 - | c#6 - a5 - e5 - - . | d6 - f#6 - b5 - d6 - | c#6 - b5 - f#5 - - . |
          g5 - b5 - e6 - b5 g5 | d6 - b5 - g5 - - . | c#6 - a#5 - f#5 - a#5 - | e6 - c#6 - a#5 - - .` },
  // la Dernière Page : presque rien. Les quatre notes d'Aubenuée, une par une
  'oublies:page': { bpm: 72, lead: 'tri', bass: 'half', comp: 'pad', drums: '................', echo: 0.5, leadVol: 0.9,
    chords: 'G D Em C G Bm C D  Em C G D C Cm G G',
    mel: `b4 - - - d5 - - - | a5 - - - - - . . | g5 - - f#5 e5 - b4 - | c5 - - - - - . . |
          d5 - - - g5 - - - | f#5 - - - d5 - . . | e5 - g5 - c6 - b5 - | a5 - - - - - . . |
          b5 - - - g5 - e5 - | g5 - - - e5 - . . | d5 - g5 - b5 - d6 - | a5 - - - f#5 - . . |
          e5 - - g5 c6 - - - | eb6 - - - c6 - g5 - | b5 - - - - - . . | g5 - - - - - . .` },
  // la Tour de Combat : une marche de plus, toujours une marche de plus
  'oublies:tour': { bpm: 138, lead: 'p25', fat: true, bass: 'walk', comp: 'arp16', drums: 'k.h.s.h.k.k.s.h.', echo: 0.26,
    chords: 'D A Bm G D G A D  G A F#m Bm Em A D D',
    mel: `d5 - f#5 - a5 - d6 - | c#6 - a5 - e5 - - . | b5 - d6 - f#6 - d6 b5 | b5 - a5 - g5 - - . |
          a5 - d6 - f#6 - a6 - | g6 - f#6 d6 b5 - - . | c#6 - e6 - a6 - g6 e6 | f#6 - - - d6 - - . |
          b5 - d6 - g6 - f#6 - | e6 - c#6 - a5 - - . | f#6 - e6 c#6 a5 - c#6 - | d6 - b5 - f#5 - - . |
          g5 - b5 - e6 - d6 b5 | c#6 - e6 - a5 - c#6 - | d6 - a5 - f#5 - a5 - | d6 - - - . . . .` },
  // le Safari : petits pas rapides, grandes oreilles
  'oublies:safari': { bpm: 134, lead: 'p50', bass: 'gallop', comp: 'arp8', drums: 'k..hs.hkk..hs.h.', echo: 0.3,
    chords: 'G Em C D G Bm C D  Em Bm C G Am D G G',
    mel: `d5 . g5 . b5 . a5 g5 | e5 - g5 - b5 - - . | c6 . b5 . g5 . e5 . | f#5 - a5 - d6 - - . |
          b5 . d6 . g6 . f#6 e6 | d6 - b5 - f#5 - - . | e5 - g5 c6 e6 - c6 - | d6 - - - a5 - - . |
          g6 - e6 - b5 - e6 - | f#6 - d6 - b5 - - . | e6 - c6 - g5 - c6 e6 | d6 - b5 - g5 - - . |
          c6 . a5 . e5 . a5 c6 | b5 . a5 . f#5 . d5 . | g5 - b5 - d6 - b5 - | g5 - - - . . . .` },
  // les derniers étages du Safari : plus haut, plus froid, plus noir
  'oublies:safari2': { bpm: 122, lead: 'p25', bass: 'gallop', comp: 'arp16', drums: 'k..ks..kk..ks.ss', echo: 0.38,
    chords: 'Fm Db Eb Cm Fm Db C C  Db Eb Fm Fm Bbm Db C C',
    mel: `f5 - ab5 - c6 - ab5 - | f5 - db6 - ab5 - - . | g5 - bb5 - eb6 - bb5 g5 | c6 - g5 - eb5 - - . |
          ab5 - c6 - f6 - eb6 c6 | db6 - ab5 - f5 - - . | e5 - g5 - c6 - bb5 g5 | e5 - - - g5 - - . |
          f6 - db6 - ab5 - db6 f6 | g6 - eb6 - bb5 - - . | ab6 - f6 - c6 - f6 - | g6 - f6 - c6 - - . |
          db6 - bb5 - f5 - bb5 db6 | f6 - db6 - ab5 - - . | g5 - bb5 - c6 - e6 - | c6 - - - . . . .` },

  // ----- les combats -----
  'sauvage:oublies': { bpm: 158, lead: 'p25', bass: 'gallop', comp: 'arp16', drums: 'k.h.s.hkk.h.s.hh', echo: 0.2,
    intro: { chords: 'Am Am F E', drums: 'k.k.k.k.k.k.ssss', mel: 'a5 e5 a5 c6 e6 c6 a5 e5 | a5 c6 e6 a6 - - - . | f6 - c6 - a5 - f5 - | e5 g#5 b5 d6 e6 - - .' },
    chords: 'Am G F E Am C Dm E  F G Am Am Dm F E E7',
    mel: `e6 - c6 - a5 - c6 e6 | d6 - b5 - g5 - - . | c6 - a5 - f5 a5 c6 - | b5 - g#5 - e5 - - . |
          a5 - c6 e6 a6 - g6 e6 | g6 - e6 - c6 - - . | f6 - d6 - a5 - d6 f6 | e6 - - - b5 - - . |
          a6 - f6 - c6 - f6 a6 | b6 - g6 - d6 - - . | c7 - a6 e6 c6 - e6 - | a6 - g6 - e6 - - . |
          d6 - f6 - a6 - f6 d6 | c6 - a5 - f5 - - . | e5 g#5 b5 - e6 - d6 b5 | g#5 - b5 - e5 - - .` },
  'dresseur:oublies': { bpm: 164, lead: 'p50', fat: true, bass: 'root8', comp: 'off', drums: 'k.k.s.h.k.k.s.hh', echo: 0.2,
    intro: { chords: 'Cm Cm Ab G', drums: 'k.k.k.k.s.s.ssss', mel: 'c6 - g5 - eb5 - g5 - | c6 - eb6 - g6 - - . | ab6 - eb6 - c6 - eb6 - | d6 f6 g6 b6 g6 - - .' },
    chords: 'Cm Bb Ab G Cm Eb Fm G  Ab Bb Cm Gm Ab Fm G G7',
    mel: `g6 - eb6 - c6 - eb6 g6 | f6 - d6 - bb5 - - . | eb6 - c6 - ab5 - c6 eb6 | d6 - b5 - g5 - - . |
          c6 eb6 g6 - c7 - bb6 g6 | bb6 - g6 - eb6 - - . | ab6 - f6 - c6 - f6 ab6 | g6 - - - d6 - - . |
          c7 - ab6 - eb6 - ab6 - | d6 - f6 - bb6 - - . | g6 - eb6 - c6 - g5 - | bb5 - d6 - g6 - - . |
          ab6 - eb6 - c6 - eb6 - | f6 - c6 - ab5 - - . | g5 b5 d6 f6 g6 - f6 d6 | b5 - d6 - g5 - - .` },
  'champion:oublies': { bpm: 170, lead: 'p25', fat: true, bass: 'root8', comp: 'arp16', drums: 'k.k.s.kkk.k.s.ss', echo: 0.2,
    intro: { chords: 'Em Em C B', drums: 'kkkkkkkkssssssss', mel: 'e5 - e5 g5 b5 - e6 - | g6 - f#6 - e6 - - . | g6 - e6 - c6 - e6 - | d#6 f#6 a6 b6 b6 - - .' },
    chords: 'Em D C B Em G Am B  C D Bm Em Am C B B7',
    mel: `b6 - g6 e6 b5 - e6 g6 | a6 - f#6 - d6 - - . | g6 - e6 c6 g5 - c6 e6 | f#6 - d#6 - b5 - - . |
          e6 g6 b6 - e7 - d7 b6 | d7 - b6 - g6 - - . | c7 - a6 - e6 - a6 c7 | b6 - - - f#6 - - . |
          g6 - e6 - c7 - b6 g6 | a6 - f#6 - d7 - - . | b6 - f#6 - d6 - f#6 b6 | g6 - e6 - b5 - - . |
          a6 - c7 - e6 - a6 - | g6 - e6 - c6 - - . | b5 d#6 f#6 a6 b6 - a6 f#6 | d#6 - f#6 - b5 - - .` },
  // Merguez et Drake : deux mélodies qui se coupent la parole
  'champion:duo': { bpm: 176, lead: 'p50', fat: true, bass: 'march', comp: 'off', drums: 'k.s.k.s.kks.k.ss', echo: 0.16,
    intro: { chords: 'A F A F', drums: 'k.s.k.s.k.s.ssss', mel: 'a5 . c#6 . e6 . a6 . | f6 . c6 . a5 . f5 . | a5 . c#6 . e6 . a6 . | g#6 . f6 . e6 . c#6 .' },
    chords: 'A E F#m D A D E A  F C G A F G E E7',
    mel: `a5 c#6 e6 . a6 . e6 . | b5 e6 g#6 . b6 - - . | a6 . f#6 . c#6 . f#6 . | d6 . f#6 . a6 - - . |
          c#7 . a6 . e6 . a6 c#7 | d7 . a6 . f#6 - - . | b6 . g#6 . e6 . g#6 b6 | a6 - - - e6 - - . |
          f6 - c6 - a5 - c6 f6 | g6 - e6 - c6 - - . | b6 - g6 - d6 - g6 b6 | c#7 - a6 - e6 - - . |
          c7 - a6 - f6 - a6 - | b6 - g6 - d6 - - . | e6 g#6 b6 . d7 . b6 . | g#6 . b6 . e6 - - .` },
  // V.V. : les quatre notes d'Aubenuée, en colère, puis en larmes
  'champion:final': { bpm: 172, lead: 'p50', fat: true, bass: 'root8', comp: 'arp16', drums: 'k.kks.k.k.kks.ss', echo: 0.26, leadVol: 1,
    intro: { chords: 'Em C Am B', drums: 'k.......k...ssss', mel: 'b4 - - - d5 - - - | b5 - - - g5 - - - | c6 - b5 - a5 - e5 - | d#5 f#5 a5 b5 d#6 f#6 a6 b6' },
    chords: 'Em C G D Em C Am B  G D Em C G D C B  Em C G D Am C B B7',
    mel: `b5 - d6 b5 g6 - f#6 e6 | e6 - - c6 g5 - - . | b5 - d6 b5 g6 - a6 b6 | a6 - f#6 - d6 - - . |
          b6 - g6 e6 b5 - e6 g6 | c7 - g6 - e6 - - . | a6 - c7 - e7 - c7 a6 | b6 - - - f#6 - - . |
          d6 - - b5 g5 - b5 d6 | f#6 - - d6 a5 - - . | g6 - - e6 b5 - e6 g6 | e6 - - - c6 - - . |
          b6 - - g6 d6 - g6 b6 | a6 - - f#6 d6 - - . | g6 - e6 - c6 - e6 g6 | f#6 - d#6 - b5 - - . |
          e7 - b6 - g6 - b6 e7 | e7 - c7 - g6 - - . | d7 - b6 - g6 - b6 d7 | d7 - a6 - f#6 - - . |
          c7 - a6 - e6 - a6 c7 | g6 - e6 - c6 - - . | b5 d#6 f#6 b6 d#7 - b6 - | a6 - f#6 - d#6 - - .` },
  // une rencontre au Safari : on ne respire plus
  'safari:combat': { bpm: 118, lead: 'p12', bass: 'gallop', comp: 'off', drums: 'k..h..k.s..h..h.', echo: 0.3,
    intro: { chords: 'Gm D', drums: 'k.......s.......', mel: 'g5 . bb5 . d6 . g6 . | f#6 - d6 - a5 - - .' },
    chords: 'Gm Eb F D Gm Cm D D  Eb F Gm Gm Cm Eb D D',
    mel: `g5 . . bb5 . . d6 . | eb6 - d6 - bb5 - - . | a5 . . c6 . . f6 . | f#5 - a5 - d6 - - . |
          bb5 . . d6 . . g6 . | eb6 - c6 - g5 - - . | f#5 . a5 . c6 . a5 . | d6 - - - . . . . |
          g6 - eb6 - bb5 - eb6 - | a6 - f6 - c6 - - . | bb6 - g6 - d6 - g6 - | a6 - g6 - d6 - - . |
          eb6 . c6 . g5 . c6 . | bb5 . g5 . eb5 . g5 . | f#5 - a5 - c6 - a5 - | d5 - - - . . . .` }
});
