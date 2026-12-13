// Le thème des Pokémon dominants (lu par musique.js, même écriture que musique-sauvage.js). Composé pour ce jeu : aucune mélodie reprise d'ailleurs.
// En ré mineur, lourd et au galop : une grosse bête qui tape du pied, une charge, puis un passage large avant de repartir.
'use strict';
Object.assign(C.songsLigue, {
  dominant: { bpm: 168, lead: 'p50', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.kks.h.k.kks.hs', echo: 0.13, leadVol: 0.88, compVol: 0.85,
    intro: { chords: 'Dm Dm Bb A', drums: 'k...k...k.k.ssss', mel: 'd5 . d5 . a5 . d5 . | d5 . d5 . bb5 - a5 - | d6 bb5 f5 bb5 d6 f6 bb6 - | a6 - c#7 - a6 a6 a6 .' },
    chords: 'Dm Dm Bb C Dm F Gm A  Bb C F Dm Gm Bb A A7',
    mel: `d6 . d6 a5 d6 - f6 - | e6 d6 a5 - f5 - a5 . | d6 . d6 bb5 f6 - d6 - | e6 - g6 - c6 - e6 . |
          d6 . d6 a5 d6 - a6 - | c7 - a6 - f6 - c6 f6 | g6 - bb6 g6 d6 - g6 - | a6 - - e6 c#6 - - . |
          bb6 - - f6 d6 - f6 bb6 | c7 - - g6 e6 - g6 c7 | a6 - f6 - c6 - f6 a6 | d7 - - a6 f6 - d6 . |
          g6 bb6 d7 - bb6 - g6 - | f6 bb6 d7 - f7 - d7 - | c#7 a6 e6 a6 c#7 - e7 - | a6 - e6 - c#6 - a5 .` } });
