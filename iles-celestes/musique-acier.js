// Les airs de la 8e Arène (lus par musique.js, même écriture que musique-ligue.js) : le Seuil, la Carrière, l'Aciérie et le musée, ses dresseurs, Brandish, et son air de victoire.
'use strict';
Object.assign(C.songsLigue, {
  // le Seuil des Huit Badges : une marche solennelle qui monte, en ré
  'seuil-huit': { bpm: 84, lead: 'p50', fat: true, bass: 'half', comp: 'arp8', drums: 'k.......s.......', echo: 0.34, leadVol: 0.9,
    chords: 'D A Bm G D A G A  Bm F#m G D Em Bm G A',
    mel: `d5 - - a5 d6 - - - | c#6 - - a5 e5 - - - | d6 - - b5 f#6 - e6 d6 | b5 - - - g5 - - . |
          a5 - - d6 f#6 - - - | e6 - - c#6 a5 - - - | g6 - f#6 e6 d6 - b5 - | c#6 - - - e6 - - . |
          f#6 - - d6 b5 - - - | a5 - c#6 - f#6 - - - | g6 - - d6 b5 - d6 - | a5 - d6 - f#6 - - . |
          e6 - - g6 b6 - g6 - | f#6 - - d6 b5 - - - | g5 - b5 - d6 - g6 - | e6 - - - c#6 - a5 .` },
  // la Carrière des Titans : une guitare de poussière, des pas de géant
  carriere: { bpm: 112, lead: 'p25', bass: 'march', comp: 'off', drums: 'k..hs..hk.khs..h', echo: 0.2,
    chords: 'Em Em C D Em G Am B  C G Am Em C D Em B7',
    mel: `e5 . b5 . e6 - d6 b5 | a5 - b5 - g5 - e5 . | c6 . g5 . e6 - d6 c6 | d6 - - a5 f#5 - - . |
          e5 . b5 . e6 - f#6 g6 | g6 - f#6 - d6 - b5 . | c6 . e6 . a6 - g6 e6 | f#6 - - d#6 b5 - - . |
          g6 - - e6 c6 - e6 - | d6 - - b5 g5 - b5 - | c6 - e6 - a6 - e6 - | g6 - f#6 - e6 - b5 . |
          c6 . e6 . g6 - e6 c6 | d6 . f#6 . a6 - f#6 d6 | e6 - - b5 g5 - b5 - | d#6 - f#6 - a6 - b5 .` },
  // la Cuvette aux Sombreros : une sérénade de nuit, un peu de travers
  cuvette: { bpm: 126, lead: 'p25', bass: 'march', comp: 'off', drums: 'k..hs.h.k.khs.hh', echo: 0.24, leadVol: 0.9,
    chords: 'Am E Am G F C E E  F G C Am Dm Am E Am',
    mel: `e5 . a5 b5 c6 - b5 a5 | g#5 . b5 . e6 - - . | c6 . b5 a5 e5 - a5 . | b5 - a5 g5 d5 - - . |
          f5 . a5 c6 f6 - e6 c6 | e6 - d6 c6 g5 - - . | b5 . c6 b5 g#5 - e5 . | g#5 b5 e6 - . e6 e6 . |
          a5 . c6 . f6 - e6 f6 | g6 - f6 d6 b5 - - . | e6 . g6 . e6 - c6 . | a5 - c6 - e6 - - . |
          d6 . f6 e6 d6 - a5 . | c6 - b5 a5 e5 - - . | b5 . e6 d6 c6 - b5 g#5 | a5 - . a5 a5 - - .` },
  // l'Arène d'Acier : les presses battent la mesure
  'arene-acier': { bpm: 132, lead: 'p12', fat: true, bass: 'root8', comp: 'arp16', drums: 'k.h.s.hkk.h.s.h.', echo: 0.16, leadVol: 0.9,
    chords: 'Cm Cm Ab Bb Cm Eb Fm G  Ab Bb Gm Cm Ab Fm G G7',
    mel: `c5 . g5 . c6 - . g5 | eb6 - d6 c6 g5 - - . | ab5 . c6 . eb6 - . c6 | d6 - c6 bb5 f5 - - . |
          c5 . g5 . c6 - . d6 | eb6 - f6 eb6 bb5 - - . | ab5 . c6 . f6 - . eb6 | d6 - - b5 g5 - - . |
          c6 - eb6 - ab6 - g6 - | f6 - d6 - bb5 - d6 - | g6 - d6 - bb5 - g5 - | c6 - - d6 eb6 - - . |
          ab6 - g6 - eb6 - c6 - | f6 - eb6 - c6 - ab5 - | g5 . b5 . d6 . g6 . | f6 - - d6 b5 - g5 .` },
  // les dresseurs de l'Arène d'Acier : des étincelles
  'dresseur:acier': { bpm: 170, lead: 'p25', bass: 'gallop', comp: 'off', drums: 'k.k.s.k.k.kks.sh', echo: 0.12,
    intro: { chords: 'Am Am E E', drums: 'k.k.k.k.k.k.ssss', mel: 'a5 c6 e6 a6 e6 c6 a5 e5 | a5 c6 e6 a6 c7 a6 e6 c6 | g#6 e6 b5 e6 g#6 e6 b5 e6 | g#6 - g#6 g#6 b6 - . .' },
    chords: 'Am G F E Am C Dm E  F G Em Am F Dm E E',
    mel: `a5 a5 . c6 . e6 c6 . | b5 b5 . d6 . g6 d6 . | a5 a5 . c6 . f6 c6 a5 | g#5 - b5 . e6 - b5 . |
          a5 a5 . c6 . e6 a6 . | g6 g6 . e6 . c6 e6 . | f6 d6 a5 - f6 a6 f6 - | e6 - g#6 b6 e6 . b5 . |
          a6 - - f6 c6 - f6 a6 | b6 - - g6 d6 - g6 b6 | b6 - a6 g6 e6 - g6 - | a6 - - . e6 c6 a5 . |
          c7 . a6 f6 . a6 c7 . | a6 . f6 d6 . f6 a6 . | g#6 . e6 g#6 . b6 g#6 . | e6 g#6 b6 . e6 . e6 .` },
  // Brandish : le marteau, les os, et une fanfare en forme de V
  'champion:brandish': { bpm: 188, lead: 'p50', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.kks.hkk.kks.ss', echo: 0.15, leadVol: 1,
    intro: { chords: 'Dm Dm Bb A', drums: 'k...k...k.k.kkks', mel: 'd5 d5 f5 d5 a5 d5 d6 - | d6 c6 a5 f5 a5 c6 d6 f6 | bb6 - a6 - f6 - d6 - | c#6 e6 a6 c#7 a6 - . .' },
    chords: 'Dm Bb C Dm Dm Bb Gm A  F C Gm Dm Bb C A A7  Bb C Am Dm Bb C D D',
    mel: `d6 . d6 f6 . d6 a5 . | bb5 . d6 f6 - d6 bb5 . | c6 . e6 g6 . e6 c6 . | d6 - f6 - a6 - f6 d6 |
          d6 . d6 f6 . a6 d7 . | bb6 - a6 f6 d6 - f6 . | g6 . bb6 g6 . d6 bb5 . | a5 c#6 e6 - a6 - e6 . |
          a6 - - f6 c6 - f6 a6 | g6 - - e6 c6 - e6 g6 | bb6 - a6 g6 d6 - g6 - | f6 - e6 d6 a5 - - . |
          d6 f6 bb6 - a6 - f6 - | e6 g6 c7 - bb6 - g6 - | a6 . e6 a6 . c#7 a6 . | g6 - e6 - c#6 - a5 . |
          f6 - bb6 - d7 - bb6 - | e6 - g6 - c7 - g6 - | a6 - - e6 c6 - e6 a6 | d7 - - a6 f6 - a6 - |
          bb6 - d7 - bb6 - f6 - | c7 - - g6 e6 - g6 c7 | d7 - - - a6 - f#6 - | d6 f#6 a6 - d7 - - .` },
  // le Badge Bernie : une fanfare courte et joyeuse
  'victoire:acier': { bpm: 144, lead: 'p50', fat: true, bass: 'march', comp: 'arp8', drums: 'k.h.s.h.k.k.s.ss', echo: 0.2,
    chords: 'D G A D Bm G A D',
    mel: `d6 d6 d6 f#6 a6 - f#6 - | g6 - b6 - a6 g6 f#6 e6 | e6 - a6 - c#7 - a6 - | d7 - - - a6 - - . |
          d7 - b6 - f#6 - b6 - | g6 a6 b6 - d7 - b6 - | c#7 - a6 - e6 - a6 c#7 | d7 - - - - - - .` },
  // les Nuages du Huitième Ciel : l'aube, et rien ne presse
  'huitieme-ciel': { bpm: 96, lead: 'tri', bass: 'half', comp: 'arp16', drums: 'k...h...s...h...', echo: 0.36, leadVol: 1,
    chords: 'G D Em C G Bm C D  Em C G D Am C D G',
    mel: `d6 - - b5 g5 - a5 b5 | a5 - - f#5 d5 - - . | g5 - b5 - e6 - d6 b5 | c6 - - - g5 - - . |
          b5 - d6 - g6 - f#6 d6 | f#6 - - d6 b5 - - . | e6 - d6 c6 g5 - c6 - | d6 - - - a5 - - . |
          b5 - - e6 g6 - f#6 e6 | e6 - - c6 g5 - - . | d6 - g6 - b6 - a6 g6 | a6 - - f#6 d6 - - . |
          c6 - e6 - a6 - g6 e6 | g6 - e6 - c6 - e6 - | f#6 - a6 - d6 - f#6 - | g6 - - - d6 - b5 .` },
  // la Grotte de la Victoire : une marche fière, un peu trop sûre d'elle
  'grotte-victoire': { bpm: 120, lead: 'p50', bass: 'march', comp: 'off', drums: 'k.h.s.h.k.k.s.h.', echo: 0.22,
    chords: 'D A Bm G D F#m G A  Bm F#m G D Em G A D',
    mel: `d5 - f#5 a5 d6 - - a5 | c#6 - a5 - e5 - a5 . | b5 - d6 - f#6 - d6 b5 | g5 - b5 - d6 - - . |
          f#6 - - e6 d6 - a5 - | c#6 - - a5 f#5 - - . | b5 d6 g6 - f#6 - d6 b5 | e6 - - - c#6 - a5 . |
          d6 . d6 f#6 b6 - f#6 d6 | c#6 . f#6 - a6 - - . | b6 - a6 g6 d6 - g6 - | a6 - f#6 - d6 - - . |
          g6 - e6 - b5 - e6 g6 | b6 - g6 - d6 - b5 - | c#6 - e6 - a6 - g6 e6 | d6 - f#6 - d6 - - .` },
  // la Grotte des Mélodies : une valse, pour danser toute seule
  'grotte-melodie': { bpm: 138, beats: 3, lead: 'p12', bass: 'waltz', comp: 'waltz', drums: 'k...h...h...', echo: 0.34,
    chords: 'F Dm Bb C Am Dm Gm C  F Dm Bb C Bb C F F',
    mel: `c6 - a5 - f5 - | a5 - d6 - f6 - | d6 - - f6 d6 bb5 | c6 - - - g5 . |
          e6 - c6 - a5 - | f6 - d6 - a5 - | bb5 - d6 - g6 - | e6 - - - c6 . |
          a6 - - g6 f6 c6 | f6 - - e6 d6 a5 | d6 - f6 - bb6 - | g6 - - - e6 . |
          f6 d6 bb5 d6 f6 bb6 | e6 c6 g5 c6 e6 g6 | a6 - f6 - c6 - | f6 - - - - .` },
  // les dresseurs des deux grottes
  'dresseur:nues': { bpm: 164, lead: 'p50', bass: 'gallop', comp: 'off', drums: 'k.h.s.hkk.h.s.ss', echo: 0.14,
    intro: { chords: 'Em Em C D', drums: 'k.k.k.k.k.k.ssss', mel: 'e5 g5 b5 e6 b5 g5 e5 b5 | e5 g5 b5 e6 g6 e6 b5 g5 | c6 e6 g6 c7 g6 e6 c6 g5 | d6 - f#6 - a6 - . .' },
    chords: 'Em D C B7 Em G Am B7  C D G Em Am C B7 Em',
    mel: `e6 . e6 g6 . f#6 e6 . | d6 . f#6 a6 . f#6 d6 . | e6 . c6 e6 . g6 e6 . | d#6 - f#6 - b5 - - . |
          g6 . e6 g6 . b6 g6 . | d6 . g6 b6 . a6 g6 . | a6 - e6 c6 - e6 a6 - | f#6 - d#6 - b5 - - . |
          g6 - - e6 c6 - e6 g6 | a6 - - f#6 d6 - f#6 a6 | b6 - a6 g6 d6 - g6 - | g6 - f#6 e6 b5 - - . |
          c6 . e6 a6 . g6 e6 . | g6 . e6 c6 . e6 g6 . | f#6 . d#6 f#6 . a6 f#6 . | e6 g6 b6 - e6 - - .` },
  // Victini et Meloetta : ce sont deux porte-bonheur, pas deux monstres
  mythique: { bpm: 152, lead: 'p25', fat: true, bass: 'root8', comp: 'arp16', drums: 'k..ks..kk.k.s.sh', echo: 0.24, leadVol: 0.95,
    intro: { chords: 'F G Am Am', drums: 'k...k...k.k.k.k.', mel: 'f5 a5 c6 f6 c6 a5 f5 a5 | g5 b5 d6 g6 d6 b5 g5 b5 | a5 c6 e6 a6 e6 c6 a5 c6 | a6 - - - e6 - . .' },
    chords: 'Am F C G Am F Dm E  F G Em Am F G C C',
    mel: `a6 - e6 - c6 - e6 a6 | a6 - f6 - c6 - f6 - | g6 - e6 - c6 - g5 - | b5 - d6 - g6 - - . |
          c7 - a6 - e6 - a6 - | a6 - c7 - f6 - a6 - | f6 - d6 - a5 - d6 f6 | g#6 - - - e6 - b5 . |
          c6 . f6 . a6 . c7 . | b6 . g6 . d6 . g6 . | g6 . e6 . b5 . e6 . | a6 - - - e6 - c6 . |
          a6 c7 a6 f6 c6 f6 a6 - | b6 d7 b6 g6 d6 g6 b6 - | c7 - - g6 e6 - g6 - | c7 - - - - - - .` } });
