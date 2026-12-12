// Les airs de la Ligue Pokémon (lus par musique.js).
// Même écriture que les partitions de musique.js : un accord par mesure, une case par demi-temps, « - » prolonge, « . » se tait.
// Les intros sont jouées une seule fois, deux fois plus vite que le morceau (une case = un quart de temps).
'use strict';
C.songsLigue = {
  // la Voie des Étoiles : le dernier chemin, une marche lente et fière, en si bémol
  'ligue-route': { bpm: 90, lead: 'p50', bass: 'march', comp: 'arp8', drums: 'k...s..sk...s.ss', echo: 0.26,
    chords: 'Bb Gm Eb F Bb Dm Eb/F Bb  Gm Dm Eb Bb Cm Gm Ab F  Bb Gm Eb F Bb Dm Eb/F Bb',
    mel: `f5 - - bb5 bb5 - c6 d6 | d6 - - bb5 g5 - - . | g5 - - bb5 eb6 - d6 c6 | c6 - - a5 f5 - - . |
          f5 - - bb5 bb5 - c6 d6 | f6 - - d6 a5 - d6 - | g6 - eb6 bb5 a5 - c6 eb6 | d6 - - - bb5 - - . |
          g5 - - a5 bb5 - d6 - | a5 - - d6 f6 - d6 - | eb6 - - g6 f6 - eb6 d6 | d6 - - bb5 f5 - - . |
          c6 - - d6 eb6 - g6 - | bb6 - - g6 d6 - g6 - | ab6 - - eb6 c6 - eb6 ab6 | a6 - - - f6 - c6 - |
          f5 bb5 d6 - f6 - eb6 d6 | d6 - - bb5 d6 - g6 - | bb6 - - g6 eb6 - g6 bb6 | a6 - - f6 c6 - - . |
          f5 bb5 d6 - f6 - g6 a6 | a6 - - f6 d6 - f6 a6 | bb6 - g6 eb6 f6 - a6 c7 | bb6 - - - f6 - d6 .` },
  // la Grotte des Comètes : trois temps très lents, des gouttes de cristal qui tombent dans l'écho
  'ligue-grotte': { bpm: 78, beats: 3, lead: 'p12', bass: 'waltz', comp: 'pad', drums: '........h...', echo: 0.6, leadVol: 1.05,
    chords: 'F#m F#m D C#m F#m F#m G C#  Bm F#m D A Bm F#m G C#7',
    mel: `c#7 . . a6 . . | f#6 . c#6 - - . | d7 . . a6 . . | g#6 . e6 - - . |
          c#7 . a6 . f#6 . | c#6 . f#6 - - . | d7 . b6 . g6 . | g#6 . f6 - - . |
          b5 . d6 . f#6 . | a6 - - f#6 c#6 . | d6 . f#6 . a6 . | c#7 - - a6 e6 . |
          d7 . b6 . f#6 . | c#7 . a6 . f#6 . | b6 . g6 . d6 . | f6 - - - g#6 .` },
  // le hall du Palais de la Ligue : le marbre, l'or, et un orgue qui prend son temps
  palais: { bpm: 72, lead: 'p50', fat: true, bass: 'half', comp: 'pad', drums: 'k...........k.k.', echo: 0.34, leadVol: 0.85,
    chords: 'Eb Bb Cm Gm Ab Eb F Bb  Ab Eb Fm Cm Ab Eb/Cm Fm/Bb Eb',
    mel: `eb5 - - - g5 - bb5 - | d6 - - - - - bb5 - | c6 - - - eb6 - d6 c6 | d6 - - - bb5 - g5 - |
          ab5 - - - c6 - eb6 - | g6 - - - eb6 - bb5 - | f6 - - - a5 - c6 - | d6 - - - bb5 - - . |
          c6 - - - eb6 - ab6 - | g6 - - - - - bb6 - | ab6 - - - f6 - c6 - | eb6 - - - g6 - eb6 - |
          ab5 - c6 - eb6 - ab6 - | bb6 - - - g6 - - - | f6 - ab6 - f6 - d6 - | eb6 - - - - - - .` },
  // les vétérans de la Voie des Étoiles : des coups secs, pas un mot de trop
  'dresseur:ligue': { bpm: 176, lead: 'p25', bass: 'root8', comp: 'off', drums: 'k.hks.hsk.kks.hk', echo: 0.1,
    intro: { chords: 'Gm Gm D D', drums: 'k.k.s...k.k.s.ss', mel: 'd6 g6 d6 g6 d6 g6 d6 g6 | d6 bb6 d6 bb6 d6 bb6 d6 bb6 | c7 bb6 a6 g6 f#6 eb6 d6 c6 | d6 - d6 d6 d6 - . .' },
    chords: 'Gm Bb Eb D Gm Bb Cm D  Eb F Dm Gm Eb Cm D D',
    mel: `d6 d6 . g6 . d6 bb5 . | d6 d6 . f6 . d6 bb5 . | eb6 eb6 . g6 . bb6 g6 eb6 | f#6 - d6 . a5 d6 f#6 . |
          d6 d6 . g6 . d6 bb5 . | f6 f6 . bb6 . f6 d6 . | eb6 g6 c7 - bb6 g6 eb6 - | a6 - f#6 d6 a5 . d6 f#6 |
          g6 - - eb6 bb5 - eb6 g6 | a6 - - f6 c6 - f6 a6 | a6 - g6 f6 d6 - f6 - | g6 - - . d6 g6 bb6 . |
          bb6 . g6 bb6 . g6 eb6 . | c7 . g6 c7 . g6 eb6 . | d7 . a6 d7 . a6 f#6 . | d6 f#6 a6 . d7 . d7 .` },
  // Andoni, le Brasier : le marteau sur l'enclume, en plein soleil (do dièse mineur, la descente andalouse)
  'champion:andoni': { bpm: 180, lead: 'p12', fat: true, bass: 'march', comp: 'arp16', drums: 'k.k.s.hkk.k.s.ss', echo: 0.14, leadVol: 0.95,
    intro: { chords: 'C#m C#m G# G#', drums: 'k...k...k.k.kkss', mel: 'c#5 e5 g#5 c#6 e6 g#6 c#7 - | c#7 b6 a6 g#6 f#6 e6 d#6 c#6 | c6 . c6 . d#6 . d#6 . | g#6 g#6 g#6 g#6 g#6 - . .' },
    chords: 'C#m B A G# C#m B A G#  A B C#m E F#m A G# G#  C#m B A G# F#m C#m D G#',
    mel: `c#6 c#6 c#6 . g#6 - e6 - | b5 b5 b5 . f#6 - d#6 - | a5 a5 a5 . e6 - c#6 e6 | d#6 - c6 d#6 g#6 - - . |
          c#6 c#6 c#6 . g#6 - c#7 - | b5 b5 b5 . f#6 - b6 - | a5 a5 a5 . e6 - a6 c#7 | c7 - g#6 d#6 g#6 c7 d#7 . |
          e7 - - c#7 a6 - c#7 e7 | d#7 - - b6 f#6 - b6 d#7 | c#7 - - g#6 e6 - g#6 c#7 | b6 - - g#6 e6 - - . |
          a6 . a6 c#7 . a6 f#6 . | a6 . a6 c#7 . e7 c#7 . | d#7 . c7 . g#6 . d#6 . | d#6 . g#6 . c7 . d#7 . |
          c#7 . c#7 c#7 g#6 . e6 . | b6 . b6 b6 f#6 . d#6 . | a6 . a6 a6 e6 . c#6 . | g#6 - c7 - d#7 - c7 g#6 |
          f#6 a6 c#7 - a6 f#6 a6 c#7 | e7 - c#7 g#6 e6 - g#6 c#7 | f#6 a6 d7 - a6 - f#6 a6 | g#6 g#6 g#6 . c7 . d#7 .` },
  // Elisa, la Marée : une valse rapide sous la pluie, des vagues qui montent et qui retombent (si bémol mineur)
  'champion:elisa': { bpm: 174, beats: 3, lead: 'p25', fat: true, bass: 'waltz', comp: 'arp16', drums: 'k..hs.h.s.hk', echo: 0.26, leadVol: 0.95,
    intro: { chords: 'Bbm Bbm Gb Gb Ebm Ebm F F', drums: 'k...s...s.s.', mel: 'f5 bb5 db6 f6 db6 bb5 | f5 bb5 db6 f6 bb6 - | gb5 bb5 db6 gb6 db6 bb5 | gb5 bb5 db6 gb6 bb6 - | eb5 gb5 bb5 eb6 gb6 bb6 | eb7 - bb6 gb6 eb6 - | f6 a6 c7 a6 f6 a6 | c7 - - - . .' },
    chords: 'Bbm Bbm Gb Gb Ab Ab F F  Bbm Bbm Gb Gb Ebm Ebm F7 F  Db Db Ab Ab Ebm Ebm F F  Bbm Gb Ab Db Gb Ebm F F',
    mel: `f6 - - - db6 - | bb5 - c6 - db6 - | gb6 - - - db6 - | bb5 - db6 - gb6 - |
          ab6 - - - eb6 - | c6 - eb6 - ab6 - | a6 - - - f6 - | c6 - f6 a6 c7 . |
          db7 - c7 - bb6 - | f6 - - - bb6 - | bb6 - ab6 - gb6 - | db6 - - - gb6 - |
          gb6 - f6 - eb6 - | bb5 - - - eb6 - | f6 - eb6 - c6 - | a5 - c6 f6 a6 . |
          f6 ab6 db7 - ab6 - | f6 - - - ab6 - | eb6 ab6 c7 - ab6 - | eb6 - - - c6 - |
          eb6 gb6 bb6 - gb6 - | eb6 - - - gb6 - | f6 a6 c7 - a6 - | f6 - a6 - c7 - |
          db7 - bb6 - f6 - | db7 - bb6 - gb6 - | c7 - ab6 - eb6 - | db7 - - - ab6 - |
          bb6 - gb6 db6 gb6 bb6 | bb6 - gb6 eb6 gb6 bb6 | a6 - f6 c6 f6 a6 | c7 - - a6 f6 .` },
  // « Suicune », le vent du nord : un motif qui tourne, puis qui se rejoue à l'envers, comme un sablier qu'on retourne (sol dièse mineur)
  'champion:suicune': { bpm: 144, lead: 'p50', fat: true, bass: 'root8', comp: 'pad', drums: 'k..hs..hk..hs.hh', echo: 0.3, leadVol: 0.9,
    intro: { chords: 'G#m G#m G#m D#', drums: 'h...h...h.h.hhhh', mel: 'd#6 - - - - - - - | d#6 e6 d#6 c#6 d#6 e6 d#6 c#6 | d#6 e6 d#6 c#6 b5 c#6 b5 a#5 | g5 a#5 d#6 g6 a#6 - - .' },
    chords: 'G#m G#m E E C#m C#m D# D#  E F# G#m G#m E F# D# D#  G#m B C#m D# G#m B C#m/D# G#m',
    mel: `d#6 - e6 d#6 c#6 d#6 b5 - | b5 - d#6 c#6 d#6 e6 d#6 - | e6 - f#6 e6 d#6 e6 b5 - | b5 - e6 d#6 e6 f#6 e6 - |
          e6 - f#6 e6 d#6 e6 c#6 - | c#6 - e6 d#6 e6 f#6 e6 - | g6 - g#6 g6 e6 g6 d#6 - | d#6 - g6 e6 g6 g#6 g6 - |
          b6 - - g#6 e6 - g#6 - | c#7 - - a#6 f#6 - a#6 - | d#7 - - b6 g#6 - b6 - | d#7 - e7 d#7 c#7 d#7 b6 - |
          b6 - - g#6 e6 - b6 - | a#6 - - f#6 c#6 - a#6 - | g6 - - d#6 a#5 - d#6 g6 | a#6 - g6 - d#6 - g6 . |
          g#6 - d#6 g#6 b6 - g#6 d#6 | f#6 - d#6 f#6 b6 - f#6 d#6 | e6 - c#6 e6 g#6 - e6 c#6 | d#6 - g6 - a#6 - g6 - |
          d#6 g#6 b6 - g#6 d#6 g#6 - | d#6 f#6 b6 - f#6 d#6 f#6 - | c#6 e6 g#6 - g6 d#6 g6 - | g#6 - - - d#6 - - .` },
  // Axel, l'Ouragan : le plus rapide des quatre, une mélodie tout en haut qui pique et qui remonte (mi bémol mineur)
  'champion:axel': { bpm: 192, lead: 'p25', fat: true, bass: 'gallop', comp: 'off', drums: 'k.hhs.hkk.hhs.hk', echo: 0.2, leadVol: 0.9,
    intro: { chords: 'Ebm Ebm Bb Bb', drums: 'h.h.h.h.k.k.ssss', mel: 'eb5 gb5 bb5 eb6 gb6 bb6 eb7 - | eb7 db7 b6 bb6 ab6 gb6 f6 eb6 | d6 f6 bb6 d7 bb6 f6 d6 f6 | bb6 - d7 - f7 - - .' },
    chords: 'Ebm B Gb Db Ebm B Db Bb  Gb Db Ebm Bb Gb Db B Bb  Ebm Ebm Abm Abm B Db Bb Bb',
    mel: `bb6 - gb6 eb6 bb5 - eb6 gb6 | b6 - gb6 eb6 b5 - eb6 gb6 | db7 - bb6 gb6 db6 - gb6 bb6 | ab6 - - f6 db6 - f6 ab6 |
          bb6 - gb6 eb6 bb5 - eb6 gb6 | eb7 - b6 gb6 eb6 - gb6 b6 | db7 - ab6 f6 db6 f6 ab6 db7 | d7 - - bb6 f6 d6 f6 bb6 |
          bb6 - - ab6 gb6 - bb6 - | ab6 - - gb6 f6 - ab6 - | gb6 - - f6 eb6 - gb6 bb6 | f6 - - - d6 f6 bb6 . |
          db7 - - bb6 gb6 - bb6 db7 | ab6 - - db7 f7 - eb7 db7 | eb7 - - b6 gb6 - b6 eb7 | d7 - bb6 f6 d6 - - . |
          eb7 db7 bb6 gb6 eb6 gb6 bb6 db7 | eb7 - - bb6 gb6 - - . | eb7 b6 ab6 eb6 b5 eb6 ab6 b6 | eb7 - - b6 ab6 - - . |
          gb6 b6 eb7 - b6 gb6 eb6 - | ab6 db7 f7 - db7 ab6 f6 - | bb6 d7 f7 - d7 bb6 f6 d6 | bb5 d6 f6 bb6 d7 - - .` },
  // le Maître WiWi, le Créateur : le dernier combat. Fa mineur héroïque ; au milieu le même thème passe en fa majeur, comme une éclaircie, puis l'orage revient
  'champion:wiwi': { bpm: 164, lead: 'p50', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hks.hkk.kks.hs', echo: 0.22, leadVol: 1,
    intro: { chords: 'Fm Fm Db Db Eb Eb C C', drums: 'k.......k...k.kk', mel: 'f5 - - - c6 - - - | f6 - - - - - . . | ab5 - - - db6 - - - | ab6 - - - - - . . | bb5 - - - eb6 - - - | bb6 - - - g6 bb6 eb7 - | c7 . c7 c7 c7 . g6 . | c6 e6 g6 c7 e7 - - -' },
    chords: 'Fm Db Eb Fm Fm Db Eb C  Bbm Eb Ab Fm Bbm Db C C  F Bb C F Dm Bb C C  Fm Db Ab Eb Db Eb C C',
    mel: `f6 - - c6 f6 g6 ab6 - | bb6 - ab6 f6 db6 - f6 - | g6 - - eb6 g6 ab6 bb6 - | c7 - - - ab6 - f6 - |
          f6 - - c6 f6 g6 ab6 - | db7 - c7 ab6 f6 - ab6 - | eb7 - - bb6 g6 - bb6 eb7 | e7 - - c7 g6 - c7 . |
          f6 - bb6 - db7 - c7 bb6 | bb6 - - g6 eb6 - g6 - | eb6 - ab6 - c7 - bb6 ab6 | ab6 - - f6 c6 - f6 - |
          db6 - f6 - bb6 - c7 - | db7 - - ab6 f6 - ab6 db7 | c7 - - g6 e6 - g6 c7 | g6 - e6 - c6 e6 g6 c7 |
          f6 - - c6 f6 g6 a6 - | bb6 - a6 f6 d6 - f6 - | g6 - - e6 g6 a6 bb6 - | c7 - - - a6 - f6 - |
          a6 - - f6 d6 - f6 a6 | d7 - - bb6 f6 - bb6 d7 | c7 - - g6 c7 d7 e7 - | e7 - - - c7 - g6 . |
          f6 - - c6 f6 g6 ab6 - | bb6 - ab6 f6 db6 - f6 ab6 | c7 - - ab6 eb6 - ab6 c7 | bb6 - - g6 eb6 - g6 bb6 |
          ab6 - db7 - f6 - ab6 db7 | bb6 - eb7 - g6 - bb6 eb7 | c7 - e7 - g6 - c7 e7 | e7 - c7 . c7 c7 c7 .` },
  // la victoire contre un membre de la Ligue : la fanfare, en la majeur, avec sa montée fa – sol – la au bout
  'victoire:ligue': { bpm: 134, lead: 'p25', fat: true, bass: 'march', comp: 'arp16', drums: 'k.h.s.ssk.h.s.ss', echo: 0.18, leadVol: 0.9,
    chords: 'A E F#m D A D/E F/G A',
    mel: `e6 e6 a6 - - e6 a6 c#7 | b6 - - g#6 e6 - - . | c#6 c#6 f#6 - - c#6 f#6 a6 | a6 - - f#6 d6 - - . |
          e6 e6 a6 - - e6 a6 c#7 | d7 - a6 f#6 e7 - b6 g#6 | c7 - a6 c7 d7 - b6 d7 | e7 - - - c#7 e7 a6 .` },
  // le Panthéon : la photo souvenir. Tout doux, la gorge un peu serrée, en la bémol
  pantheon: { bpm: 76, lead: 'tri', bass: 'walk', comp: 'arp8', drums: null, echo: 0.4, leadVol: 1.45, compVol: 0.7,
    chords: 'Ab Eb Fm Db Ab Eb Db/Eb Ab  Db Ab Bbm Eb Db Cm/Fm Bbm/Eb Ab',
    mel: `c6 - - - eb6 - ab6 - | g6 - - f6 eb6 - - . | f6 - - - ab6 - c7 - | bb6 - - ab6 f6 - - . |
          c6 - - - eb6 - ab6 - | bb6 - - ab6 g6 - eb6 - | f6 - ab6 - g6 - bb6 - | ab6 - - - - - . . |
          db7 - - - ab6 - f6 - | eb6 - - - ab6 - c7 - | db7 - - c7 bb6 - f6 - | g6 - - - bb6 - - . |
          f6 - ab6 - db7 - - ab6 | g6 - eb6 - ab6 - f6 - | bb6 - db7 - bb6 - g6 - | ab6 - - - - - eb6 .` },
  // le générique de fin : il se souvient d'Aubenuée (les quatre premières notes de la ville), puis il prend le large,
  // monte d'un ton pour le grand moment (ré majeur) et redescend se poser en do
  generique: { bpm: 98, lead: 'p50', bass: 'walk', comp: 'arp16', drums: 'k...h...s...h.h.', echo: 0.3, compVol: 0.7,
    chords: 'C Em F G C Am F/G C  F G Em Am F G C C  Am Em F C Dm F G A  D A Bm G D A G/A D  G Em F G C Am F/G C',
    mel: `e5 - g5 e5 c6 - - - | b5 - - g5 e5 - - . | a5 - c6 a5 f6 - - - | d6 - - b5 g5 - - . |
          e6 - - c6 g5 - c6 - | c6 - - a5 e5 - a5 - | a5 - c6 - b5 - d6 - | c6 - - - - - . . |
          c6 - - a5 c6 - f6 - | d6 - - b5 d6 - g6 - | g6 - - e6 b5 - e6 - | e6 - d6 c6 a5 - - . |
          c6 - - a5 c6 - f6 - | g6 - - d6 g6 - b6 - | c7 - - g6 e6 - g6 - | e6 - - - c6 - - . |
          e6 - a6 - c7 - b6 a6 | g6 - - e6 b5 - e6 g6 | a6 - - f6 c6 - f6 a6 | g6 - - e6 c6 - - . |
          f6 - - d6 a5 - d6 f6 | a6 - - f6 a6 - c7 - | d7 - - b6 g6 - b6 d7 | a6 - c#7 - e7 - - . |
          f#6 - a6 f#6 d7 - - - | c#7 - - a6 e6 - a6 - | d7 - - b6 f#6 - b6 - | b6 - - g6 d6 - g6 b6 |
          a6 - - f#6 d6 - f#6 a6 | c#7 - - a6 e6 - a6 c#7 | d7 - b6 g6 e7 - c#7 a6 | d7 - - - a6 - f#6 . |
          b6 - - g6 d6 - g6 - | g6 - - e6 b5 - - . | a6 - - f6 c6 - f6 - | g6 - - d6 b5 - - . |
          e6 - - c6 g5 - c6 e6 | c6 - - a5 e5 - a5 c6 | a5 - f5 a5 b5 - g5 b5 | c6 - - - - - . .` },
};
