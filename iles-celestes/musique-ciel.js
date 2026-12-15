// Les airs du Ciel Perdu, de la Crypte du Dragon et du Dojo du Poulpe, et des duels de leurs légendaires (lus par musique.js, même écriture que musique-ligue.js). Composés pour ce jeu : aucune mélodie reprise d'ailleurs.
'use strict';
Object.assign(C.songsLigue, {
  // le Ciel Perdu : on a quitté le sol, et on ne veut plus redescendre
  'oublies:ciel': { bpm: 124, lead: 'p25', fat: true, bass: 'root8', comp: 'arp16', drums: 'k...h.k.s...h.h.', echo: 0.42, leadVol: 0.9,
    chords: 'F C Dm Bb F C Bb C  Dm Bb F C Gm Bb C F',
    mel: `c5 - f5 - a5 - c6 - | e6 - d6 c6 g5 - - . | a5 - d6 - f6 - e6 d6 | d6 - bb5 - f5 - - . |
          a5 - c6 - f6 - a6 - | g6 - e6 - c6 - - . | bb5 - d6 f6 bb6 - a6 f6 | g6 - - - e6 - c6 . |
          f6 - - a6 - - f6 - | d6 - f6 - bb5 - - . | c6 - - f6 - - a6 - | g6 - e6 - c6 - - . |
          bb5 - d6 - g6 - f6 d6 | f6 - d6 - bb5 - d6 - | e6 - g6 - c7 - bb6 g6 | a6 - - - f6 - . .` },
  // le Berceau de Mew : une boîte à musique remontée par quelqu'un de très petit
  'oublies:berceau': { bpm: 92, lead: 'tri', bass: 'half', comp: 'arp8', drums: 'h.......h...h...', echo: 0.55,
    chords: 'C Em F G Am Em F G  F G Em Am Dm G C C',
    mel: `g5 - c6 - e6 - c6 - | b5 - e6 - g6 - - . | a6 - f6 - c6 - f6 - | d6 - - b5 g5 - - . |
          c6 - e6 - a6 - g6 e6 | g6 - b5 - e6 - - . | f6 - a5 - c6 - f6 - | d6 - - - g6 - - . |
          a6 - - f6 - - c6 - | b5 - d6 - g6 - - . | g6 - e6 - b5 - e6 - | c6 - - - a5 - - . |
          f6 - d6 - a5 - d6 - | b5 - d6 - f6 - d6 - | e6 - g6 - c7 - g6 - | c6 - - - . . . .` },
  // le Gouffre de la Lune Rouge : très vieux, très grand, et pas tout à fait vide
  'oublies:gouffre': { bpm: 96, lead: 'p50', bass: 'half', comp: 'off', drums: 'k.......s.....k.', echo: 0.5, leadVol: 0.9,
    chords: 'Am Am F E Am Dm E E  F G Am Am Dm F E Am',
    mel: `a4 - - e5 - - a5 - | c6 - b5 a5 e5 - - . | f5 - a5 - c6 - - . | b5 - g#5 - e5 - - . |
          a5 - c6 - e6 - - . | f6 - e6 d6 a5 - - . | g#5 - b5 - e6 - d6 b5 | e5 - - - . . . . |
          c6 - - a5 - - f5 - | d6 - b5 - g5 - - . | c6 - e6 - a6 - - . | e6 - c6 - a5 - - . |
          d6 - a5 - f5 - a5 - | c6 - a5 - f5 - - . | e5 - g#5 - b5 - e6 - | a5 - - - . . . .` },
  // le Temple du Tonnerre : cinq tambours, et des orages qui gardent le rythme
  'oublies:tonnerre': { bpm: 132, lead: 'p25', fat: true, bass: 'gallop', comp: 'off', drums: 'k.kks.k.kk.ks.ks', echo: 0.28,
    chords: 'Em G D A Em C D B  G D Em C Am C D Em',
    mel: `e5 - e5 g5 - g5 b5 - | d6 - b5 - g5 - - . | a5 - a5 d6 - d6 f#6 - | e6 - c#6 - a5 - - . |
          g6 - e6 - b5 - e6 - | c6 - e6 - g5 - - . | f#6 - d6 - a5 - d6 - | d#6 - b5 - f#5 - - . |
          g5 - b5 d6 g6 - d6 - | f#6 - a6 - d6 - - . | e6 - g6 - b6 - g6 e6 | c6 - e6 - g6 - - . |
          a6 - e6 - c6 - e6 - | g6 - e6 - c6 - - . | d6 - f#6 - a6 - f#6 - | e6 - - - b5 - . .` },
  // la Crypte du Dragon : quatre têtes de pierre qui font semblant de dormir
  'oublies:crypte': { bpm: 88, lead: 'p12', bass: 'half', comp: 'arp8', drums: 'k.....k.s.......', echo: 0.5, leadVol: 0.95,
    chords: 'Cm Ab Fm G Cm Eb Ab G  Fm Cm Ab Eb Fm G Cm Cm',
    mel: `c5 - - g5 - - eb5 - | ab5 - g5 - eb5 - - . | f5 - ab5 - c6 - - . | b5 - - g5 d5 - - . |
          eb5 - g5 - c6 - d6 - | eb6 - bb5 - g5 - - . | c6 - ab5 - eb5 - ab5 - | g5 - b5 - d6 - - . |
          f6 - - c6 - - ab5 - | eb6 - c6 - g5 - - . | ab5 - c6 - eb6 - c6 - | bb5 - - - g5 - - . |
          ab5 - c6 - f6 - eb6 c6 | d6 - b5 - g5 - - . | c6 - g5 - eb5 - g5 - | c5 - - - . . . .` },
  // le Dojo du Poulpe : huit bras, donc huit fois plus d'entraînement
  'oublies:dojoP': { bpm: 116, lead: 'p25', bass: 'root8', comp: 'off', drums: 'k..hs..hk.khs..h', echo: 0.26,
    chords: 'Dm C Dm Am Bb C Dm Dm  F C Gm Dm Bb C Dm Dm',
    mel: `d5 - f5 g5 a5 - g5 f5 | e5 - g5 - c6 - - . | d6 - c6 a5 f5 - a5 - | e5 - - - a5 - - . |
          bb5 - d6 - f6 - d6 - | c6 - g5 - e5 - - . | f5 - a5 - d6 - a5 - | d5 - . d5 . d5 - . |
          a5 - c6 - f6 - e6 c6 | g5 - c6 - e6 - - . | d6 - bb5 - g5 - bb5 - | a5 - f5 - d5 - - . |
          f6 - d6 - bb5 - d6 - | e6 - g6 - c6 - - . | d6 - a5 - f5 - e5 - | d5 - . d5 . d6 - .` },
  // le duel de Mew : un jeu de chat, sauf que le chat vole
  'legendaire:mew': { bpm: 176, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.h.s.hkk.h.s.hh', echo: 0.28, leadVol: 0.95,
    intro: { chords: 'A A F#m E', drums: 'k...k...k.k.s.ss', mel: 'a5 . c#6 . e6 . a6 . | g#6 . e6 . c#6 - - . | a6 f#6 c#6 f#6 a6 - c#7 - | b6 - g#6 - e6 - d6 .' },
    chords: 'A E F#m D A E D E  Bm E C#m F#m D E A A  F G A A D E F#m A',
    mel: `a6 - e6 c#6 a5 - c#6 e6 | g#6 - e6 - b5 - - . | a6 - f#6 c#6 f#6 - a6 - | f#6 - d6 - a5 - - . |
          c#6 e6 a6 c#7 - b6 a6 - | b6 - g#6 - e6 - - . | f#6 - a6 - d7 - c#7 a6 | b6 - g#6 - e6 - b5 . |
          d6 - f#6 - b6 - a6 f#6 | g#6 - b6 - e6 - - . | e6 - g#6 - c#7 - b6 g#6 | a6 - f#6 - c#6 - - . |
          d6 f#6 a6 d7 - a6 f#6 - | e6 g#6 b6 e7 - b6 g#6 - | c#7 - a6 - e6 - a6 - | a6 - - - e6 - - . |
          c7 - a6 - f6 - a6 - | b6 - g6 - d6 - - . | c#7 - a6 - e6 - a6 c#7 | e7 - c#7 - a6 - - . |
          d7 - a6 f#6 d6 - f#6 - | e6 - g#6 - b6 - d7 - | c#7 - a6 - f#6 - a6 - | a6 - - - a5 - . .` },
  // le duel de Rugit-Lune : des ailes rouges, et plus rien derrière
  'legendaire:rugitlune': { bpm: 184, lead: 'p50', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.kks.k.kkk.s.ks', echo: 0.2, leadVol: 0.95,
    intro: { chords: 'Bm Bm G F#', drums: 'k.......k...kkkk', mel: 'b4 - - f#5 - - b5 - | d6 - c#6 b5 f#5 - - . | g5 - b5 - d6 - g6 - | f#6 - c#6 - a#5 - - .' },
    chords: 'Bm G A F# Bm Em F# F#  D A Em Bm G A Bm Bm  Em Bm G D Em G F# Bm',
    mel: `b5 - f#5 b5 d6 - c#6 b5 | d6 - b5 - g5 - - . | e6 - c#6 a5 c#6 - e6 - | f#6 - c#6 - a#5 - - . |
          b6 - f#6 - d6 - f#6 b6 | g6 - e6 - b5 - - . | a#5 - c#6 f#6 a#6 - f#6 - | c#7 - a#6 - f#6 - - . |
          d7 - a6 - f#6 - a6 - | c#7 - a6 - e6 - - . | g6 - b6 - e6 - g6 - | f#6 - d6 - b5 - - . |
          b6 g6 d6 g6 b6 - d7 - | c#7 a6 e6 a6 c#7 - e7 - | d7 - b6 - f#6 - b6 - | b6 - - - f#6 - - . |
          e6 - g6 b6 e7 - b6 - | d7 - b6 - f#6 - - . | b6 - g6 - d6 - g6 - | a6 - f#6 - d6 - - . |
          g6 - e6 - b6 - g6 - | d7 - b6 - g6 - b6 - | c#7 - a#6 - f#6 - e6 - | b5 - - - b6 - . .` },
  // le duel de Fulguris : il voulait jouer, lui aussi. Il joue fort
  'legendaire:fulguris': { bpm: 180, lead: 'p12', fat: true, bass: 'gallop', comp: 'arp16', drums: 'kk.ks.kkk.kks.ss', echo: 0.18, leadVol: 0.95,
    intro: { chords: 'Gm Gm Eb D', drums: 'k.k.k.k.kkkkssss', mel: 'g5 . g5 . bb5 . d6 . | g6 - f6 - d6 - - . | eb6 - g6 - bb6 - g6 - | f#6 - d6 - a5 - - .' },
    chords: 'Gm Eb F D Gm Cm D D  Bb F Cm Gm Eb F Gm Gm  Cm F Bb Eb Cm D Gm Gm',
    mel: `g5 bb5 d6 g6 - f6 d6 - | eb6 - g6 - bb5 - - . | f6 - a6 - c7 - a6 f6 | f#6 - a6 - d6 - - . |
          bb6 - g6 - d6 - g6 bb6 | c7 - g6 - eb6 - - . | a6 - f#6 - d6 - f#6 - | a6 - c7 - d6 - - . |
          d7 - bb6 - f6 - bb6 - | c7 - a6 - f6 - - . | eb6 g6 c7 g6 eb6 - g6 - | bb6 - g6 - d6 - - . |
          g6 bb6 eb7 bb6 g6 - bb6 - | a6 c7 f6 a6 c7 - a6 - | bb6 - g6 - d7 - bb6 - | g6 - - - d6 - - . |
          eb7 - c7 - g6 - c7 - | a6 - c7 - f6 - - . | bb6 - f6 - d6 - f6 - | g6 - bb6 - eb6 - - . |
          c7 - g6 - eb6 - g6 - | f#6 - a6 - d7 - c7 a6 | bb6 - a6 - g6 - d6 - | g6 - - - g5 - . .` },
  // le duel de Regidrago : CLAC. Les deux mâchoires tiennent le tempo
  'legendaire:regidrago': { bpm: 168, lead: 'p50', fat: true, bass: 'gallop', comp: 'off', drums: 'k.k.s.kkk.k.s.s.', echo: 0.24, leadVol: 0.95,
    intro: { chords: 'C#m C#m A G#', drums: 'k...s...k...s.s.', mel: 'c#5 . . c#5 . . g#5 . | c#5 . . c#5 . . a5 . | c#6 - a5 - e5 - a5 - | c6 - g#5 - d#5 - - .' },
    chords: 'C#m A B G# C#m F#m G# G#  A E B C#m A B C#m C#m  F#m C#m A E F#m A G# C#m',
    mel: `c#6 - g#5 c#6 e6 - d#6 c#6 | e6 - c#6 - a5 - - . | f#6 - d#6 - b5 - d#6 - | c6 - d#6 - g#5 - - . |
          e6 - c#6 - g#6 - e6 - | a6 - f#6 - c#6 - - . | d#6 - g#6 - c7 - g#6 - | d#7 - c7 - g#6 - - . |
          c#7 - a6 - e6 - a6 - | b6 - g#6 - e6 - - . | f#6 - b6 - d#6 - f#6 - | g#6 - e6 - c#6 - - . |
          a6 - e6 - c#6 - e6 a6 | b6 - f#6 - d#6 - f#6 b6 | c#7 - g#6 - e6 - g#6 - | c#6 - . c#6 . c#6 - . |
          a6 - c#7 - f#6 - a6 - | g#6 - e6 - c#6 - - . | e6 - a6 - c#7 - a6 - | b6 - g#6 - e6 - - . |
          f#6 - a6 - c#7 - a6 - | e6 - a6 - c#7 - b6 a6 | g#6 - d#6 - c6 - d#6 - | c#6 - . c#6 . c#7 - .` },
  // le duel de Krakos : huit poings, deux oreilles, aucune chance de dormir
  'legendaire:krakos': { bpm: 172, lead: 'p25', fat: true, bass: 'root8', comp: 'arp16', drums: 'k.hks.h.k.hks.hs', echo: 0.2, leadVol: 0.95,
    intro: { chords: 'Am Am F E', drums: 'k.k.s...k.k.s.ss', mel: 'a5 . a5 . e6 - d6 - | c6 . c6 . a5 - - . | f5 - a5 - c6 - f6 - | e6 - b5 - g#5 - - .' },
    chords: 'Am G F E Am Dm E E  C G Dm Am F G Am Am  Dm Am Bb F Dm F E Am',
    mel: `a5 - c6 d6 e6 - d6 c6 | d6 - b5 - g5 - - . | c6 - f6 - a6 - f6 - | e6 - g#6 - b5 - - . |
          a6 - e6 - c6 - e6 - | f6 - d6 - a5 - - . | g#5 b5 e6 g#6 - e6 b5 - | b6 - g#6 - e6 - - . |
          g6 - e6 - c6 - e6 g6 | b6 - g6 - d6 - - . | f6 - a6 - d7 - a6 - | c7 - a6 - e6 - - . |
          a6 - f6 - c6 - f6 - | b6 - g6 - d6 - g6 - | a6 - e6 - c7 - b6 - | a6 - . a6 . a6 - . |
          d6 f6 a6 d7 - c7 a6 - | e6 - a6 - c6 - - . | d6 - f6 - bb6 - a6 f6 | a6 - f6 - c6 - - . |
          f6 - a6 - d6 - f6 - | c7 - a6 - f6 - a6 - | b6 - g#6 - e6 - d6 - | a5 - . a5 . a6 - .` },
  // la Tour du Soleil : le tout premier matin du monde, et quelqu'un qui ouvre les volets
  'oublies:tsol': { bpm: 104, lead: 'p25', fat: true, bass: 'half', comp: 'arp16', drums: 'k...h...s...h.h.', echo: 0.5, leadVol: 0.9,
    chords: 'D A Bm G D F#m G A  Bm G D A G A D D',
    mel: `d5 - a5 - d6 - - . | c#6 - b5 a5 e5 - - . | b5 - d6 - f#6 - - . | g6 - f#6 - d6 - b5 . |
          a5 - d6 f#6 a6 - f#6 - | a6 - g#6 - c#6 - - . | b5 - d6 - g6 - f#6 d6 | e6 - - - c#6 - a5 . |
          f#6 - - d6 b5 - d6 - | g6 - f#6 e6 d6 - - . | a6 - f#6 - d6 - f#6 - | e6 - c#6 - a5 - - . |
          b5 - d6 - g6 - b6 - | c#7 - b6 - a6 - e6 . | d7 - - a6 f#6 - a6 - | d6 - - - . . . .` },
  // le Jardin Qui Attend : des pétales, de l'eau, et quelqu'un qui n'est pas encore arrivé
  'oublies:jardin': { bpm: 84, lead: 'p25', fat: true, bass: 'half', comp: 'arp16', drums: 'k.......h.....h.', echo: 0.6, leadVol: 0.8,
    chords: 'F C Dm Bb F Am Bb C  Dm Am Bb F Gm C F F',
    mel: `c6 - - a5 g5 - f5 - | g5 - c6 - e6 - - . | f6 - - d6 a5 - d6 - | c6 - bb5 - f5 - - . |
          a5 - c6 - f6 - a6 - | g6 - e6 - c6 - - . | d6 - - f6 bb6 - a6 - | g6 - - - e6 - c6 . |
          a6 - - f6 d6 - f6 - | e6 - c6 - a5 - - . | bb5 - d6 - f6 - d6 - | c6 - - a5 f5 - - . |
          g5 - bb5 - d6 - g6 - | f6 - e6 - g5 - - . | f5 - a5 - c6 - f6 - | f5 - - - . . . .` },
  // le duel de Ho-Oh : deux ailes, sept couleurs, et le soleil qui monte avec chaque mesure
  'legendaire:hooh': { bpm: 170, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hks.hkk.hks.ss', echo: 0.26, leadVol: 0.95,
    intro: { chords: 'Bm G A F#', drums: 'k...k...s.s.ssss', mel: 'b4 - f#5 - b5 - c#6 d6 | g5 - d6 - g6 - f#6 e6 | a5 - e6 - a6 - c#7 - | f#6 - a#6 - c#7 - - .' },
    chords: 'Bm G A F# Bm Em F# F#  D A Bm G Em A D F#  Bm A G A G A Bm Bm',
    mel: `b5 - d6 f#6 b6 - a6 f#6 | g6 - d6 - b5 - d6 - | e6 - a6 - c#7 - a6 - | a#6 - f#6 - c#6 - - . |
          b6 - f#6 - d6 - f#6 b6 | g6 - b6 - e6 - - . | f#6 - a#6 - c#7 - e7 - | c#7 - a#6 - f#6 - - . |
          f#6 - a6 - d7 - - . | c#7 - a6 - e6 - a6 - | b6 - d7 - f#6 - b6 - | d7 - b6 - g6 - - . |
          e6 - g6 - b6 - g6 - | c#7 - e7 - a6 - c#7 - | d7 - a6 - f#6 - - . | c#7 - a#6 - f#6 - a#6 . |
          b6 - - d7 f#7 - d7 - | e7 - c#7 - a6 - - . | d7 - b6 - g6 - b6 - | c#7 - a6 - e7 - - . |
          g6 b6 d7 - b6 - g6 - | a6 c#7 e7 - c#7 - a6 - | b6 - . b6 . b6 d7 - | b6 - . b6 . . . .` }
});
