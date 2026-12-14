// Les airs des trois sanctuaires et de leurs légendaires (lus par musique.js, même écriture que musique-ligue.js). Composés pour ce jeu : aucune mélodie reprise d'ailleurs.
'use strict';
Object.assign(C.songsLigue, {
  // la Cathédrale de Foudre : un grand orgue, et du courant dans les tuyaux
  'oublies:foudre': { bpm: 118, lead: 'p50', fat: true, bass: 'root8', comp: 'arp16', drums: 'k.....h.s.....h.', echo: 0.4, leadVol: 0.9,
    chords: 'Dm Bb F C Dm Gm A A  Bb C F Dm Gm Bb A Dm',
    mel: `d5 - - a5 f5 - e5 d5 | f5 - - bb5 d6 - - . | c6 - a5 - f5 - a5 - | g5 - e5 - c5 - - . |
          d5 - f5 a5 d6 - - e6 | d6 - bb5 - g5 - - . | a5 - c#6 - e6 - g6 - | e6 - - - c#6 - - . |
          f6 - d6 - bb5 - d6 - | e6 - c6 - g5 - - . | f6 - e6 c6 a5 - c6 - | d6 - a5 - f5 - - . |
          g5 - bb5 d6 g6 - f6 d6 | f6 - d6 - bb5 - - . | a5 - c#6 e6 a6 - g6 e6 | d6 - - - . . . .` },
  // le Lac des Cinq Lunes : une berceuse qui ne veut pas dormir
  'oublies:lune': { bpm: 84, lead: 'tri', bass: 'half', comp: 'arp8', drums: 'k.....h...h...h.', echo: 0.5,
    chords: 'Am F C G F Em Dm E  Am F C G Dm F E Am',
    mel: `e5 - - a5 - - c6 - | b5 - a5 - f5 - - . | g5 - - c6 - - e6 - | d6 - b5 - g5 - - . |
          a5 - c6 - f6 - e6 c6 | b5 - g5 - e5 - - . | f5 - a5 - d6 - c6 a5 | b5 - - - g#5 - - . |
          c6 - - e6 - - a6 - | g6 - f6 - c6 - - . | e6 - - g6 - - e6 - | d6 - b5 - d6 - - . |
          f6 - d6 - a5 - d6 - | c6 - a5 - f5 - - . | e5 - g#5 - b5 - d6 - | c6 - a5 - - . . .` },
  // le Sanctuaire du Soleil : une jungle qui danse sous la terre
  'oublies:soleil': { bpm: 112, lead: 'p25', bass: 'gallop', comp: 'off', drums: 'k..hk.s.k.hhk.s.', echo: 0.32,
    chords: 'G D Em C G D C D  Em Bm C G Am C D G',
    mel: `d5 - g5 - b5 - d6 b5 | a5 - f#5 - d5 - - . | e5 - g5 b5 e6 - d6 b5 | c6 - g5 - e5 - - . |
          d6 - b5 g5 d5 - g5 - | f#5 - a5 - d6 - - . | e6 - c6 - g5 - c6 e6 | d6 - - - a5 - - . |
          g5 - b5 e6 g6 - f#6 e6 | d6 - b5 - f#5 - - . | e6 - g6 - e6 c6 g5 - | b5 - d6 - g5 - - . |
          a5 - c6 e6 a6 - g6 e6 | g6 - e6 - c6 - - . | d6 - f#6 - a6 - f#6 d6 | g6 - - - d6 - . .` },
  // le duel de Regieleki : trop de notes, beaucoup trop vite, et pourtant il attend
  'legendaire:regieleki': { bpm: 194, lead: 'p12', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.s.kks.k.s.kkss', echo: 0.16, leadVol: 0.95,
    intro: { chords: 'Em Em C B', drums: 'k...k...k.k.ssss', mel: 'e5 . e5 . g5 . b5 . | e6 . e6 . g6 - f#6 - | g6 e6 c6 g5 c6 e6 g6 - | f#6 - d#6 - b5 - a5 .' },
    chords: 'Em C D B Em G Am B  G D Em C Am Em B B  C D Em Em Am C B Em',
    mel: `e6 b5 e6 g6 - f#6 e6 - | g6 - e6 - c6 - - . | a6 f#6 d6 f#6 a6 - g6 f#6 | d#6 - f#6 - b5 - - . |
          b6 g6 e6 g6 b6 - a6 g6 | d7 - b6 - g6 - - . | c7 a6 e6 a6 c7 - b6 a6 | b6 - f#6 - d#6 - - . |
          d7 - b6 - g6 - b6 - | a6 - f#6 - d6 - - . | g6 - b6 - e7 - b6 - | c7 - g6 - e6 - - . |
          e6 a6 c7 a6 e6 - c6 - | b5 e6 g6 e6 b5 - - . | d#6 - f#6 - a6 - f#6 - | b6 - a6 - f#6 - d#6 . |
          e7 c7 g6 c7 e7 - g6 - | d7 a6 f#6 a6 d7 - f#6 - | g6 b6 e7 b6 g6 - e6 - | b6 - a6 - g6 - - . |
          c7 a6 e6 a6 c7 - e7 - | e7 c7 g6 e6 g6 - c7 - | b6 - a6 - f#6 - d#6 - | e6 - - - b5 - . .` },
  // le duel de Lunala : une valse de nuit qui prend de la hauteur
  'legendaire:lunala': { bpm: 158, lead: 'tri', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k..ks..hk..ks.hh', echo: 0.34, leadVol: 1,
    intro: { chords: 'Fm Fm Db C', drums: 'k.......k...k...', mel: 'f5 - - c6 - - ab5 - | g5 - - c6 - - f6 - | f6 - db6 - ab5 - db6 - | e6 - c6 - g5 - - .' },
    chords: 'Fm Db Eb C Fm Ab Bbm C  Ab Eb Fm Db Bbm Fm C C  Db Eb Fm Fm Bbm Db C Fm',
    mel: `f6 - c6 - ab5 - c6 f6 | ab6 - f6 - db6 - - . | g6 - eb6 - bb5 - eb6 g6 | e6 - g6 - c6 - - . |
          c7 - ab6 - f6 - ab6 - | eb6 - ab6 - c7 - - . | bb6 - f6 - db6 - f6 - | g6 - e6 - c6 - - . |
          eb7 - c7 - ab6 - c7 - | bb6 - g6 - eb6 - - . | ab6 - c7 - f6 - ab6 - | db7 - ab6 - f6 - - . |
          f6 bb6 db7 bb6 f6 - db6 - | c6 f6 ab6 f6 c6 - - . | e6 - g6 - bb6 - g6 - | c7 - bb6 - g6 - e6 . |
          db7 ab6 f6 ab6 db7 - f6 - | eb7 bb6 g6 bb6 eb7 - g6 - | c7 ab6 f6 ab6 c7 - f6 - | ab6 - g6 - f6 - - . |
          bb6 f6 db6 f6 bb6 - db7 - | db7 ab6 f6 ab6 db7 - bb6 - | c7 - bb6 - g6 - e6 - | f6 - - - c6 - . .` },
  // le duel de Koraidon : ça galope, ça rugit, et ça rigole
  'legendaire:koraidon': { bpm: 172, lead: 'p50', fat: true, bass: 'gallop', comp: 'off', drums: 'k.k.s.k.kkk.s.ks', echo: 0.2, leadVol: 0.95,
    intro: { chords: 'Am Am F E', drums: 'k.k.k.k.kkkkssss', mel: 'a5 - a5 c6 e6 - - . | a5 - a5 d6 f6 - e6 . | f6 - c6 - a5 - c6 f6 | e6 - b5 - g#5 - - .' },
    chords: 'Am F G E Am C Dm E  C G Am F Dm Am E E  F G Am Am Dm F E Am',
    mel: `a6 - e6 a6 c7 - b6 a6 | a6 - f6 - c6 - - . | b6 - g6 - d6 g6 b6 - | g#6 - e6 - b5 - - . |
          e6 - a6 c7 e7 - d7 c7 | g6 - c7 - e7 - - . | f7 - d7 - a6 - d7 - | e7 - b6 - g#6 - - . |
          e7 - c7 - g6 - c7 - | d7 - b6 - g6 - - . | c7 - a6 - e6 a6 c7 - | a6 - f6 - c6 - - . |
          d6 f6 a6 f6 d7 - a6 - | c7 a6 e6 a6 c7 - - . | b6 - g#6 - e6 - g#6 - | d7 - b6 - g#6 - e6 . |
          c7 a6 f6 a6 c7 - f7 - | d7 b6 g6 b6 d7 - g7 - | e7 c7 a6 c7 e7 - a6 - | c7 - b6 - a6 - - . |
          f7 d7 a6 d7 f7 - d7 - | c7 a6 f6 a6 c7 - a6 - | b6 - d7 - g#6 - b6 - | a6 - - - e6 - . .` } });
