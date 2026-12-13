// Les airs des antres de Magearna et Darkrai, et les airs de leurs combats : même écriture que musique-antres.js, lus par musique.js.
'use strict';
Object.assign(C.songsLigue, {
  // l'Atelier Oublié : une boîte à musique qui n'a jamais arrêté
  'antre-atelier': { bpm: 92, lead: 'tri', bass: 'half', comp: 'arp8', drums: 'h...h...h...h.h.', echo: 0.36, leadVol: 1,
    chords: 'C Am F G C Em F G  Am Em F C Dm F G C',
    mel: `g5 - e5 - c6 - g5 - | a5 - c6 - e6 - - . | f6 - c6 - a5 - c6 - | b5 - d6 - g5 - - . |
          e6 - c6 - g5 - c6 - | b5 - g5 - e5 - - . | a5 - f5 - c6 - a5 - | g5 - b5 - d6 - - . |
          c6 e6 a5 - c6 - e6 - | b5 e6 g5 - b5 - - . | a5 c6 f5 - a5 - c6 - | g5 c6 e5 - g5 - - . |
          f5 - a5 - d6 - f6 - | e6 - c6 - a5 - - . | d6 - b5 - g5 - b5 - | c6 - - - - - . .` },
  // la Caverne du Cauchemar : une berceuse à l'envers
  'antre-cauchemar': { bpm: 70, lead: 'tri', bass: 'half', comp: 'arp8', echo: 0.52, leadVol: 1,
    chords: 'Cm Ab Cm G Cm Fm G# G  Fm Cm Ab Eb Fm Ab G Cm',
    mel: `g5 - - - c6 - - eb6 | d6 - - c6 ab5 - - . | g5 - - - eb6 - d6 - | b5 - - - g5 - - . |
          c6 - - eb6 g6 - - - | f6 - - eb6 c6 - - . | d#6 - - - c6 - g#5 - | b5 - - - d6 - - . |
          c6 - - ab5 f5 - - - | g5 - - c6 eb6 - - . | c6 - ab5 - eb6 - - - | d#6 - - bb5 g5 - - . |
          ab5 - - c6 f6 - - - | eb6 - - c6 ab5 - - . | d6 - b5 - f6 - d6 - | c6 - - - - - . .` },
  // le duel de Magearna : la révérence, puis les roues s'emballent
  'legendaire:magearna': { bpm: 152, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k..hs..hk.k.s..h', echo: 0.2, leadVol: 0.95,
    intro: { chords: 'C G F G', drums: 'h...h...h...ssss', mel: 'g5 - e6 - c6 - g5 - | b5 - d6 - g6 - - . | a5 c6 f6 - a6 - f6 - | g6 - d6 - b5 - g5 .' },
    chords: 'C G Am Em F C Dm G  C Em F G Am F Dm G  F G Em Am F Dm G C',
    mel: `c6 - e6 g6 - e6 c6 - | b5 - d6 g6 - d6 b5 - | c6 - e6 a6 - e6 c6 - | b5 - e6 - g6 - - . |
          a6 - f6 - c6 - f6 - | g6 - e6 - c6 - - . | f6 - d6 - a5 - d6 - | g6 - b6 - d7 - - . |
          e7 - c7 - g6 - c7 - | b6 - g6 - e6 - - . | a6 - c7 - f6 - a6 - | b6 - g6 - d6 - - . |
          c7 - a6 - e6 - a6 - | f6 - a6 - c7 - - . | d7 - a6 - f6 - d6 - | b6 - d7 - g6 - - . |
          c7 a6 f6 a6 c7 - a6 - | d7 b6 g6 b6 d7 - b6 - | b6 g6 e6 g6 b6 - g6 - | c7 - a6 - e6 - - . |
          f6 a6 c7 a6 f6 - c6 - | d6 f6 a6 f6 d6 - a5 - | b5 d6 g6 b6 d7 - b6 - | c7 - - - g6 - . .` },
  // le duel de Darkrai : on court, et le couloir s'allonge
  'legendaire:darkrai': { bpm: 164, lead: 'p12', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k..kk.s.k..kk.ss', echo: 0.28, leadVol: 0.95,
    intro: { chords: 'Cm Cm Ab G', drums: 'k.......k...k.ss', mel: 'c5 - - - eb5 - d5 - | c5 - - - g5 - f#5 - | ab5 - c6 - eb6 - - - | d6 - b5 - g5 - f5 .' },
    chords: 'Cm Ab Fm G Cm Ab Bb G  Eb Bb Cm Ab Fm Cm G G  Ab Bb Cm Cm Fm Ab G Cm',
    mel: `c6 - g5 c6 eb6 - d6 - | c6 - ab5 - eb6 - - . | f6 - c6 f6 ab6 - g6 - | f6 - d6 - b5 - - . |
          g6 - eb6 g6 c7 - b6 - | c7 - ab6 - eb6 - - . | f6 - bb6 - d7 - bb6 - | b6 - g6 - d6 - - . |
          bb6 - g6 - eb6 - g6 - | f6 - d6 - bb5 - - . | eb6 - g6 - c7 - g6 - | ab6 - eb6 - c6 - - . |
          ab6 - f6 - c6 - f6 - | g6 - eb6 - c6 - - . | d6 - f6 - ab6 - f6 - | g6 - f6 - d6 - b5 . |
          c7 ab6 eb6 ab6 c7 - eb6 - | d7 bb6 f6 bb6 d7 - f6 - | eb6 g6 c7 g6 eb6 - c6 - | g6 - f#6 - g6 - - . |
          ab6 f6 c6 f6 ab6 - c7 - | c7 ab6 eb6 ab6 c7 - ab6 - | b6 - g6 - f6 - d6 - | c6 - - - g5 - . .` } });
