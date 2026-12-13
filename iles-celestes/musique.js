// Les Îles Célestes — les musiques. Elles sont toutes écrites ici, note par note, et jouées par un petit synthétiseur
// « console d'autrefois » (deux voix carrées, une basse triangle, une batterie de bruit) : aucune n'est reprise du monde 3D ni d'ailleurs.
// Une musique par lieu (la ville, la route, le Centre, la Boutique, l'Arène), une pour le voyage entre les deux mondes,
// et une par sorte de combat (Pokémon sauvage, dresseur, Team Pflicht, champion d'Arène), plus la fanfare de victoire.
'use strict';
(() => {
  const NOTE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const midi = s => { const m = /^([a-g])(#|b)?(\d)$/.exec(s); if (!m) throw new Error('note ' + s); return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const QUAL = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10] };
  const chord = s => { const m = /^([A-G])(#|b)?(m7|m|7)?$/.exec(s); if (!m) throw new Error('accord ' + s); return { root: (NOTE[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0)) % 12, iv: QUAL[m[3] || ''] }; };

  /* ---------- les partitions ----------
     chords : un accord par mesure (« F/G » = deux accords, une demi-mesure chacun)
     mel    : la mélodie, une case par demi-temps ; « - » prolonge la note, « . » est un silence ; « | » sépare les mesures
     bass, comp, drums : le style de l'accompagnement, fabriqué à partir des accords */
  const SONGS = {
    // Aubenuée : la ville dans les nuages, claire et tranquille
    ville: { bpm: 112, lead: 'p25', bass: 'walk', comp: 'arp8', drums: 'k...h...s...h...', echo: 0.22,
      chords: 'C G Am F C G F/G C  F G Em Am F G C G',
      mel: `e5 - g5 e5 c6 - b5 a5 | g5 - - d5 g5 - b5 - | a5 - c6 a5 e6 - d6 c6 | a5 - - f5 a5 - c6 - |
            e5 - g5 e5 c6 - d6 e6 | d6 - - b5 g5 - b5 d6 | c6 - a5 f5 b5 - g5 d5 | c5 - e5 g5 c6 - - . |
            f5 a5 c6 - a5 - f5 - | g5 b5 d6 - b5 - g5 - | e5 g5 b5 - g5 - e5 - | a5 - c6 - e6 - - . |
            f6 - e6 d6 c6 - a5 - | g5 - a5 b5 d6 - b5 - | c6 - g5 e5 g5 - c6 - | d6 - b5 g5 d5 - g5 b5` },
    // la route de l'est : on part à l'aventure, pas décidé
    route: { bpm: 132, lead: 'p50', bass: 'root8', comp: 'arp16', drums: 'k.h.s.h.k.k.s.h.', echo: 0.18,
      chords: 'G G C D G Em C/D G  Em Em C G Am D G D',
      mel: `d5 g5 b5 - a5 g5 b5 - | d6 - b5 g5 a5 - b5 - | c6 - e6 c6 g5 - e5 g5 | a5 - f#5 d5 f#5 a5 d6 - |
            d5 g5 b5 - a5 g5 b5 - | e6 - b5 g5 e5 - g5 b5 | c6 e6 c6 g5 d6 a5 f#5 a5 | g5 - - . g5 b5 d6 . |
            e5 - g5 b5 e6 - d6 b5 | g5 - b5 - e5 - - . | c5 - e5 g5 c6 - b5 g5 | b5 - d6 - g5 - - . |
            a5 - c6 e6 a5 - c6 e6 | d6 - c6 a5 f#5 - a5 - | g5 b5 d6 g6 - d6 b5 g5 | a5 - f#5 d5 a5 - d6 -` },
    // le Centre Pokémon : une petite valse douce
    centre: { bpm: 126, beats: 3, lead: 'tri', bass: 'waltz', comp: 'waltz', drums: '....h...h...', echo: 0.3, leadVol: 1.5,
      chords: 'F C Dm Bb F C Bb/C F  Bb F Gm C Bb F C F',
      mel: `a5 - c6 - f6 - | e6 - c6 - g5 - | f5 - a5 - d6 - | d6 - bb5 - f5 - |
            a5 - c6 - f6 - | g6 - e6 - c6 - | d6 bb5 f5 e6 c6 g5 | f5 - - - - . |
            bb5 d6 f6 - d6 - | a5 c6 f6 - c6 - | g5 bb5 d6 - bb5 - | g5 c6 e6 - - . |
            f6 - d6 - bb5 - | c6 - a5 - f5 - | e5 g5 c6 e6 c6 g5 | f5 - a5 c6 f6 .` },
    // la Boutique : sautillante, à contretemps
    boutique: { bpm: 140, lead: 'p12', bass: 'walk', comp: 'off', drums: 'k.h.s.h.k.hks.h.', echo: 0.12,
      chords: 'D G D A D G A D  Bm G A D Bm G A A',
      mel: `f#5 . a5 . d6 . a5 f#5 | g5 . b5 . d6 . b5 g5 | f#5 a5 d6 f#6 d6 a5 f#5 . | e5 . a5 . c#6 . e6 . |
            f#6 . d6 . a5 . f#5 a5 | b5 . g5 . d5 . g5 b5 | c#6 e6 c#6 a5 e5 a5 c#6 e6 | d6 . . a5 d6 . . . |
            b5 - d6 b5 f#5 - b5 - | g5 - b5 g5 d5 - g5 - | a5 - c#6 a5 e5 - a5 c#6 | d6 - a5 f#5 d5 - . . |
            f#6 - d6 b5 f#6 - d6 b5 | g6 - d6 b5 g6 - d6 b5 | e6 c#6 a5 e6 c#6 a5 e6 c#6 | e6 - - . a5 c#6 e6 .` },
    // l'Arène : la pierre, les énigmes, le pas lourd
    arene: { bpm: 100, lead: 'p25', bass: 'march', comp: 'pad', drums: 'k...s.k.k.k.s.ss', echo: 0.3, oct: -1,
      chords: 'Em Em C D Em Em C/D Em  Am Em Am B C D Em B',
      mel: `e5 - b5 - g5 - e5 - | f#5 g5 f#5 e5 b4 - - . | c5 - g5 - e5 - c5 - | d5 e5 f#5 a5 d5 - - . |
            e5 - b5 - g5 - e5 - | g5 a5 b5 e6 b5 - - . | c6 - g5 e5 d6 - a5 f#5 | e5 - - - . . b4 e5 |
            a5 - e5 - c5 - e5 a5 | g5 - e5 - b4 - e5 g5 | a5 c6 e6 - c6 a5 e5 - | f#5 - b5 - d#6 - b5 - |
            e6 - c6 - g5 - c6 - | f#6 - d6 - a5 - d6 - | g6 - e6 b5 g5 - e5 - | f#5 - d#5 - b4 - d#5 f#5` },
    // le voyage entre les deux mondes : des arpèges qui montent, sans batterie
    voyage: { bpm: 96, lead: 'tri', bass: 'half', comp: 'arp16', drums: null, echo: 0.4, leadVol: 1.4, compVol: 1.5,
      chords: 'C Am F G C Em F G',
      mel: `e6 - - - g6 - - - | a6 - - - e6 - - - | f6 - - - a6 - - - | g6 - - - d6 - b5 - |
            c6 - - - e6 - g6 - | b6 - - - g6 - e6 - | a6 - - - c7 - a6 - | b6 - - - d7 - - -` },
    // combat contre un Pokémon sauvage : vif, en mineur
    sauvage: { bpm: 160, lead: 'p25', bass: 'gallop', comp: 'arp16', drums: 'k.h.s.hkk.h.s.h.', echo: 0.12,
      intro: { chords: 'Am Am Am E', drums: 'k...s...k.k.s.s.', mel: 'e6 d#6 e6 d#6 e6 d#6 e6 d#6 | e6 d6 c6 b5 a5 g#5 a5 b5 | c6 b5 c6 d6 e6 d#6 e6 f6 | g#6 - e6 - g#6 a6 b6 -' },
      chords: 'Am Am F G Am Am F/G Am  F G Em Am F G E E',
      mel: `a5 - c6 a5 e6 - c6 a5 | e6 - d6 c6 b5 - c6 - | a5 - c6 a5 f6 - c6 a5 | g6 - f6 e6 d6 - b5 - |
            a5 - c6 a5 e6 - c6 a5 | a6 - g6 e6 c6 - e6 - | f6 - c6 a5 g6 - d6 b5 | a5 - - . e5 a5 c6 e6 |
            f6 - - e6 f6 - a6 - | g6 - - f6 g6 - b6 - | e6 - - d6 e6 - g6 - | a6 - e6 - c6 - a5 - |
            f5 a5 c6 f6 c6 a5 f5 a5 | g5 b5 d6 g6 d6 b5 g5 b5 | g#5 b5 e6 g#6 e6 b5 g#5 b5 | e6 - - - e6 e6 e6 .` },
    // combat contre un dresseur : plus nerveux, syncopé
    dresseur: { bpm: 168, lead: 'p50', bass: 'root8', comp: 'off', drums: 'k.hks.h.k.kks.hs', echo: 0.1,
      intro: { chords: 'Dm Dm A A', drums: 'k...s...k.k.s.s.', mel: 'd6 - d6 d6 d6 - a5 - | d6 - d6 d6 d6 - f6 - | e6 - e6 e6 e6 - c#6 - | a5 c#6 e6 a6 e6 c#6 a5 -' },
      chords: 'Dm Dm Bb C Dm Dm Bb/C Dm  Gm Dm Gm A Bb C Dm A',
      mel: `d5 . d5 f5 a5 . d6 - | c6 . a5 f5 a5 - . . | bb5 . bb5 d6 f6 . d6 - | e6 . c6 g5 c6 - . . |
            d5 . d5 f5 a5 . d6 - | f6 . e6 d6 a5 - . . | f6 d6 bb5 d6 g6 e6 c6 e6 | d6 - - . a5 d6 f6 . |
            g5 - bb5 d6 g6 - d6 bb5 | f5 - a5 d6 f6 - d6 a5 | g6 - f6 d6 bb5 - d6 - | e6 - c#6 a5 e6 - c#6 a5 |
            d6 f6 bb6 - f6 d6 bb5 - | e6 g6 c7 - g6 e6 c6 - | d6 f6 a6 d7 a6 f6 d6 a5 | a5 c#6 e6 a6 e6 c#6 a5 .` },
    // la Team Pflicht : sournoise, à pas comptés
    pflicht: { bpm: 138, lead: 'p12', bass: 'sneak', comp: 'pad', drums: 'k...s.s.k.k.s...', echo: 0.2, oct: -1,
      intro: { chords: 'Gm Gm D D', drums: 'k.......k...s.s.', mel: 'g5 . g5 . bb5 . a5 . | g5 . g5 . c#6 . d6 . | g5 bb5 d6 g6 f#6 d6 a5 f#5 | d5 f#5 a5 d6 f#6 a6 d7 -' },
      chords: 'Gm Gm Eb D Gm Gm Cm D  Cm Gm Cm D Eb F Gm D',
      mel: `g5 . bb5 . d6 . c#6 d6 | g6 . d6 . bb5 . a5 bb5 | eb6 . g6 . bb6 . a6 bb6 | a6 . f#6 . d6 . . . |
            g5 . bb5 . d6 . c#6 d6 | bb6 . g6 . d6 . g6 bb6 | c7 . g6 . eb6 . g6 c7 | d7 - - . a6 f#6 d6 . |
            c6 eb6 g6 c7 - g6 eb6 - | bb5 d6 g6 bb6 - g6 d6 - | c6 eb6 g6 c7 eb7 c7 g6 eb6 | d6 f#6 a6 d7 - - . . |
            g6 - bb6 - eb7 - bb6 - | a6 - c7 - f7 - c7 - | bb6 - d7 - g7 - d7 bb6 | a6 - f#6 - d6 - f#6 a6` },
    // Max, champion de l'Arène d'Aubenuée : la grande musique, large et épique
    'champion:max': { bpm: 150, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hks.hkk.hks.ss', echo: 0.2, leadVol: 1.15,
      intro: { chords: 'Cm Ab Cm Cm G G', drums: 'k...k...k.k.s.ss', mel: 'c5 . c5 c5 c5 . g5 . | c5 . c5 c5 c5 . ab5 . | c6 . c6 c6 c6 . eb6 . | c6 . c6 c6 c6 . g6 . | g6 f6 eb6 d6 g6 f6 eb6 d6 | g6 b6 d7 - g6 b6 d7 -' },
      chords: 'Cm Ab Eb Bb Cm Ab Bb G  Ab Bb Cm Cm Ab Bb G G',
      mel: `c5 - g5 - eb6 - d6 c6 | c6 - - ab5 c6 - eb6 - | bb5 - eb6 - g6 - f6 eb6 | d6 - - bb5 f6 - d6 - |
            c6 - g5 - eb6 - d6 c6 | ab6 - g6 eb6 c6 - eb6 - | f6 - d6 bb5 f6 - bb6 - | g6 - - d6 b5 d6 g6 . |
            ab5 c6 eb6 ab6 - eb6 c6 - | bb5 d6 f6 bb6 - f6 d6 - | c6 eb6 g6 c7 - g6 eb6 c6 | g6 - eb6 - c6 - - . |
            eb6 - c6 ab5 eb6 - c6 ab5 | f6 - d6 bb5 f6 - d6 bb5 | g6 - d6 b5 g6 - d6 b5 | g5 b5 d6 g6 b6 - - .` },
    // Toji, champion de l'Arène des Flots : des vagues d'arpèges, vif et joueur
    'champion:toji': { bpm: 156, lead: 'p50', fat: true, bass: 'root8', comp: 'arp16', drums: 'k.hhs.hkk.hhs.hs', echo: 0.22, leadVol: 0.95,
      intro: { chords: 'Bm Bm F# F#', drums: 'k...s...k.k.s.ss', mel: 'b5 . b5 b5 d6 - f#6 - | b6 . b6 b6 a6 - f#6 - | f#6 e6 d6 c#6 f#6 e6 d6 c#6 | f#6 a#6 c#7 - f#6 a#6 c#7 -' },
      chords: 'Bm G D A Bm G A F#  G A Bm Bm G A F# F#',
      mel: `b5 - d6 f#6 b6 - a6 f#6 | g6 - - d6 g6 - b6 - | a6 - f#6 d6 a6 - d7 - | c#7 - - a6 e6 - a6 - |
            b5 - d6 f#6 b6 - a6 f#6 | g6 - b6 g6 d6 - g6 - | a6 - e6 c#6 a6 - c#7 - | f#6 - - c#6 a#5 c#6 f#6 . |
            g5 b5 d6 g6 - d6 b5 - | a5 c#6 e6 a6 - e6 c#6 - | b5 d6 f#6 b6 - f#6 d6 b5 | f#6 - d6 - b5 - - . |
            d6 - b5 g5 d6 - b5 g5 | e6 - c#6 a5 e6 - c#6 a5 | f#6 - c#6 a#5 f#6 - c#6 a#5 | f#5 a#5 c#6 f#6 a#6 - - .` },
    // Kinku, le Dojo des Cieux : le gong, puis la charge, en mi mineur
    'champion:kinku': { bpm: 166, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hks.hkk.hhs.ss', echo: 0.2, leadVol: 1,
      intro: { chords: 'Em Em B B', drums: 'k.......k...k.k.', mel: 'e5 - - - e5 - - - | e5 . e5 . g5 . b5 . | b5 b5 c6 b5 a5 b5 f#5 - | b5 d#6 f#6 b6 - d#6 f#6 b6' },
      chords: 'Em C D B Em C Am B  C D Em G Am C B B',
      mel: `e6 - b5 e6 g6 - f#6 e6 | g6 - e6 c6 g6 - e6 - | f#6 - d6 a5 f#6 - a6 - | b6 - - f#6 d#6 - f#6 - |
            e6 g6 b6 - a6 g6 e6 - | c6 e6 g6 - e7 - d7 - | c7 - a6 e6 c7 b6 a6 - | b6 - - - f#6 d#6 b5 . |
            e6 - c6 g5 e6 - g6 - | f#6 - d6 a5 f#6 - a6 - | g6 b6 g6 e6 b5 e6 g6 - | d6 g6 b6 - d7 - b6 - |
            c7 - a6 - e6 - a6 c7 | b6 - g6 - e6 - g6 b6 | f#6 b5 d#6 f#6 b6 f#6 d#6 f#6 | b6 - a6 - f#6 - d#6 .` },
    // le Bois Murmure et le Mont Kiaï : une marche d'automne
    mont: { bpm: 104, lead: 'p25', bass: 'walk', comp: 'arp16', drums: 'k...h.h.s...h...', echo: 0.32,
      chords: 'Em C G D Em C D Em  C D G Em Am C D D',
      mel: `e5 - g5 b5 d6 - b5 - | c6 - b5 g5 e5 - g5 - | d5 - g5 b5 a5 - g5 - | a5 - - . f#5 a5 d6 - |
            e6 - d6 b5 g5 - b5 - | c6 - e6 d6 b5 - g5 - | a5 - f#5 a5 d6 - c6 a5 | b5 - - - g5 e5 - . |
            g5 - c6 e6 g6 - e6 - | f#6 - d6 a5 d6 - f#6 - | g6 - - d6 b5 - d6 - | e6 - - . b5 - g5 - |
            a5 c6 e6 - d6 c6 a5 - | g5 c6 e6 - g6 - e6 - | d6 - f#6 - a6 - f#6 d6 | e6 d6 - a5 b5 a5 f#5 .` },
    // le Dojo des Cieux : du silence, un tambour, et quelqu'un qui te regarde
    dojo: { bpm: 88, lead: 'p25', bass: 'half', comp: 'pad', drums: 'k.......k..s....', echo: 0.42, leadVol: 0.95,
      chords: 'Dm Dm Gm A Dm Bb Gm A',
      mel: `d5 - - a5 - - bb5 a5 | g5 - a5 - d5 - - . | g5 - bb5 - d6 - c6 bb5 | a5 - - e5 a5 - - . |
            d6 - - c6 a5 - g5 a5 | bb5 - - f5 bb5 - d6 - | g6 - f6 d6 bb5 - g5 - | a5 - c#6 - e6 - a5 .` },
    // l'Île-Marmite : une danse de village, avec une marmite qui bat la mesure
    marmite: { bpm: 132, lead: 'p50', bass: 'walk', comp: 'off', drums: 'k.h.s.h.k.k.s.hh', echo: 0.16, leadVol: 0.9,
      chords: 'D D G A D Bm Em A  G D G A Bm G A D',
      mel: `d5 f#5 a5 f#5 d5 f#5 a5 - | b5 a5 f#5 a5 d5 - f#5 - | g5 b5 d6 b5 g5 b5 d6 - | c#6 b5 a5 - e5 - . . |
            d5 f#5 a5 f#5 d6 - a5 - | b5 d6 f#6 - d6 b5 f#5 - | g5 b5 e6 - d6 b5 g5 - | a5 - c#6 - e6 - . . |
            d6 - b5 g5 d6 - b5 g5 | a5 f#5 d5 f#5 a5 - . . | b5 - g5 b5 d6 b5 g5 b5 | c#6 e6 c#6 a5 e5 - a5 - |
            f#6 - d6 b5 f#5 b5 d6 f#6 | g6 - d6 b5 g5 b5 d6 - | e6 c#6 a5 c#6 e6 g6 e6 c#6 | d6 - - a5 d6 - . .` },
    // le Repaire du Réveil : tic, tac, sur la pointe des pieds
    repaire: { bpm: 116, lead: 'p12', bass: 'sneak', comp: 'pad', drums: 'h...h...h...h.s.', echo: 0.34, oct: -1,
      chords: 'Cm Cm Ab G Cm Fm G G',
      mel: `c5 . c6 . c5 . c6 . | eb5 . d5 c5 g5 - - . | ab5 . ab6 . ab5 . g5 f5 | g5 - - . b5 . d6 . |
            c6 . c5 . eb6 . d6 c6 | ab5 - f5 - c5 - f5 ab5 | g5 . g6 . f5 . eb5 . | d5 - b4 - g4 - - .` },
    // les Cimes de Givre : une boîte à musique dans la neige
    cimes: { bpm: 92, lead: 'tri', bass: 'half', comp: 'arp16', drums: '....h.......h...', echo: 0.42, leadVol: 1.45, compVol: 0.95,
      chords: 'Am F C G Am F Dm E  F G Em Am F G E E',
      mel: `e6 - - c6 a5 - b5 c6 | a5 - - f5 c6 - - . | g5 - c6 e6 d6 - c6 - | b5 - - d6 g5 - - . |
            e6 - - c6 a5 - c6 e6 | f6 - e6 c6 a5 - f5 - | d6 - f6 - e6 d6 a5 - | g#5 - b5 - e6 - - . |
            f6 - c6 a5 f6 - g6 a6 | g6 - d6 b5 g6 - - . | e6 - b5 g5 e6 - g6 - | a6 - - e6 c6 - a5 - |
            a5 c6 f6 - e6 - c6 - | b5 d6 g6 - f6 - d6 - | e6 - b5 g#5 b5 - e6 - | g#6 - - - e6 - - .` },
    // le Grand Ciel : le vent dans la figure, rien sous les pieds
    grandciel: { bpm: 126, lead: 'tri', bass: 'root8', comp: 'arp16', drums: 'k...h.k.s...h.h.', echo: 0.34, leadVol: 1.45, compVol: 0.8,
      chords: 'E B C#m A E B A B  C#m A E B F#m A B B',
      mel: `b5 - e6 - g#6 - f#6 e6 | f#6 - - d#6 b5 - - . | g#6 - f#6 e6 c#6 - e6 - | e6 - c#6 a5 - - . . |
            b5 - e6 - g#6 - b6 - | b6 - a6 g#6 f#6 - d#6 - | e6 - c#6 - a5 - c#6 e6 | f#6 - - - d#6 - b5 . |
            g#6 - - e6 c#6 - e6 g#6 | a6 - g#6 e6 c#6 - - . | b6 - g#6 - e6 - g#6 b6 | f#6 - d#6 - b5 - - . |
            a5 - c#6 - f#6 - a6 - | a6 - g#6 f#6 e6 - c#6 - | d#6 - f#6 - b6 - a6 f#6 | b6 - - - f#6 - - .` },
    // les îles à énigmes : la Centrale Grille-Pain (ça saute !), la Baignoire du Titan (la plage), le Royaume de Glagla (une boîte à musique)
    zone2: { bpm: 148, lead: 'p12', bass: 'root8', comp: 'arp16', drums: 'k.h.s.hhk.k.s.h.', echo: 0.14, compVol: 0.85,
      chords: 'Em Em C D Em G Am B  C D Em Em Am B Em B',
      mel: `e5 . e5 g5 . e5 b5 a5 | g5 - e5 . d5 e5 . . | c5 . e5 g5 . e5 c6 b5 | a5 - f#5 . d5 f#5 a5 . |
            e5 . e5 g5 . b5 e6 d6 | b5 - g5 . d6 b5 g5 . | a5 c6 e6 c6 a5 - c6 . | b5 - d#6 - f#6 - . . |
            g6 - e6 c6 g5 - c6 e6 | f#6 - d6 a5 f#5 - a5 d6 | e6 . b5 . g5 . b5 . | e6 d6 b5 g5 e5 - . . |
            a5 . c6 . e6 . a6 g6 | f#6 - d#6 - b5 - d#6 f#6 | e6 . b5 g5 e5 . g5 b5 | b5 d#6 f#6 d#6 b5 - . .` },
    zone3: { bpm: 118, lead: 'p25', bass: 'walk', comp: 'off', drums: 'k.h.s.hhk.h.s.h.', echo: 0.24, leadVol: 0.95,
      chords: 'G G C D G Em Am D  C D G Em C D G G',
      mel: `d5 - g5 b5 - g5 a5 b5 | d6 - - b5 g5 - . . | e6 - c6 g5 - c6 e6 - | d6 - a5 f#5 a5 - . . |
            d5 - g5 b5 - g5 a5 b5 | e6 - - d6 b5 - g5 - | c6 - a5 c6 e6 - c6 a5 | b5 - a5 - f#5 - d5 . |
            e6 g6 - e6 c6 - e6 - | f#6 - d6 - a5 - d6 - | g6 - d6 b5 - d6 g5 - | b5 - g5 - e5 - . . |
            c6 - e6 c6 g5 - c6 - | d6 - f#6 d6 a5 - d6 - | g6 - d6 - b5 - d6 - | g5 - - - . . . .` },
    zone5: { bpm: 104, lead: 'tri', bass: 'half', comp: 'arp8', drums: '....h.......h.h.', echo: 0.42, leadVol: 1.45, compVol: 0.95,
      chords: 'D A Bm F#m G D Em A  G A F#m Bm Em A D A',
      mel: `f#6 - d6 - a5 - d6 - | e6 - c#6 - a5 - - . | d6 - b5 - f#5 - b5 d6 | c#6 - a5 - f#5 - - . |
            b5 - d6 - g6 - f#6 e6 | f#6 - d6 - a5 - - . | g5 - b5 - e6 - d6 b5 | c#6 - e6 - a5 - . . |
            g6 - - d6 b5 - d6 g6 | e6 - - c#6 a5 - c#6 e6 | f#6 - c#6 - a5 - c#6 - | d6 - f#6 - b5 - . . |
            g6 - f#6 e6 d6 - b5 - | a5 - c#6 - e6 - g6 - | f#6 - d6 - a5 - d6 - | e6 - c#6 - a5 - . .` },
    // la Grotte Céleste : des gouttes, un vieux chant qu'on a oublié
    temple: { bpm: 84, lead: 'tri', bass: 'half', comp: 'arp8', drums: '....h.......h...', echo: 0.5, leadVol: 1.5, compVol: 0.9,
      chords: 'Dm Bb F C Dm Gm A A  Bb C Dm F Gm Bb A A',
      mel: `d6 - - a5 - - f5 - | f5 - d5 - bb5 - - . | a5 - - c6 - - f6 - | e6 - - - c6 - - . |
            f6 - - d6 - - a5 - | bb5 - g5 - d6 - - . | c#6 - - a5 - - e5 - | a5 - - - - - . . |
            d6 - f6 - bb6 - a6 - | g6 - - e6 c6 - - . | a6 - - f6 d6 - - . | c6 - f6 - a6 - - . |
            bb6 - a6 - g6 - d6 - | f6 - - d6 bb5 - - . | e6 - - c#6 - - a5 - | a6 - - - - - . .` },
    // Méga-Lugia : la tempête qui chante
    'champion:lugia': { bpm: 162, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hks.hkk.hks.hs', echo: 0.28, leadVol: 0.95,
      intro: { chords: 'Dm Bb Gm A', drums: 'k.......k...k.k.', mel: 'd5 - - - a5 - - - | d6 - - - f6 - - - | g6 - - d6 bb5 - d6 g6 | a6 - - - - - c#7 -' },
      chords: 'Dm Dm Bb C F C Gm A  Bb C Am Dm Gm Bb A A',
      mel: `d6 - a5 d6 f6 - d6 f6 | a6 - - f6 d6 - - . | bb6 - f6 bb6 d7 - c7 bb6 | g6 - c7 - e7 - - . |
            f6 - c6 f6 a6 - c7 - | c7 - bb6 a6 g6 - e6 - | g6 - bb6 - d7 - bb6 g6 | a6 - - e6 c#6 e6 a6 - |
            d7 - c7 bb6 f6 - bb6 - | e7 - d7 c7 g6 - c7 - | c7 - a6 e6 c7 - a6 e6 | f6 - a6 - d7 - - . |
            d7 bb6 g6 bb6 d7 - bb6 - | d7 bb6 f6 bb6 d7 - f7 - | e7 - c#7 - a6 - c#7 e7 | a6 - a6 - a6 - . .` },
    // Merguez : une cuisine en plein coup de feu
    'champion:merguez': { bpm: 160, lead: 'p50', fat: true, bass: 'gallop', comp: 'off', drums: 'k.hks.hkk.hks.hs', echo: 0.16, leadVol: 0.95,
      intro: { chords: 'Dm Dm A A', drums: 'k...k...k.k.k.k.', mel: 'd5 . d5 . f5 . a5 . | d6 . d6 . f6 . a6 . | g6 f6 e6 c#6 a5 c#6 e6 g6 | a6 - . a5 c#6 e6 a6 -' },
      chords: 'Dm Dm Bb C Dm Gm A A  Bb C F Dm Gm Dm A A',
      mel: `d6 a5 d6 f6 - e6 d6 - | a5 d6 f6 a6 - g6 f6 e6 | d6 - f6 bb6 - a6 f6 - | g6 e6 c6 e6 g6 - c7 - |
            a6 - f6 d6 a6 - f6 d6 | bb6 - g6 d6 g6 - bb6 - | a6 g6 e6 c#6 e6 g6 a6 - | c#6 e6 a6 - . a5 c#6 e6 |
            f6 - d6 bb5 f6 - bb6 - | g6 - e6 c6 g6 - c7 - | a6 c7 a6 f6 c6 f6 a6 - | f6 - d6 a5 d6 f6 a6 - |
            g6 bb6 g6 d6 bb5 d6 g6 - | f6 a6 f6 d6 a5 d6 f6 - | e6 g6 e6 c#6 a5 c#6 e6 g6 | a6 - a6 - a6 - . .` },
    // Drake : la glace, les ailes, et un cri au bout
    // le Cimetière Qui Danse : d'abord le silence, presque ; puis, une fois le concert relancé, la même mélodie qui danse
    zone6: { bpm: 84, lead: 'tri', bass: 'half', comp: 'arp8', drums: null, echo: 0.5, leadVol: 1.5, compVol: 0.8,
      chords: 'Dm Dm Bb A Dm Gm A Dm',
      mel: `d5 - - - f5 - - - | a5 - - - g#5 - a5 - | bb5 - - a5 f5 - d5 - | c#5 - - - e5 - - . |
            d5 - - f5 a5 - d6 - | bb5 - - g5 d5 - g5 - | e5 - c#5 - a5 - g5 e5 | d5 - - - . . . .` },
    zone6b: { bpm: 114, lead: 'p25', fat: true, bass: 'gallop', comp: 'off', drums: 'k.h.s.hkk.hks.hh', echo: 0.22, leadVol: 0.85,
      chords: 'Dm Dm Bb A Dm Gm A Dm  F C Gm Bb Dm Bb A A',
      mel: `d5 . d5 f5 . d5 a5 . | a5 g#5 a5 . f5 . d5 . | bb5 . a5 f5 . d5 f5 . | e5 . c#5 . a4 . c#5 e5 |
            d5 . f5 a5 . d6 . a5 | bb5 a5 g5 . d5 . g5 . | a5 . g5 e5 c#5 . e5 a5 | d6 . . a5 d5 . . . |
            c6 - a5 f5 a5 - c6 . | e6 - c6 g5 e5 - g5 . | d6 - bb5 g5 bb5 - d6 . | f6 - d6 bb5 f5 - bb5 . |
            a5 d6 f6 d6 a5 . f5 . | bb5 d6 f6 d6 bb5 . f5 . | a5 c#6 e6 . g6 . e6 . | a6 . e6 . c#6 . a5 .` },
    // l'Arène sous la terre : le pas lourd, la basse qui cogne
    arene7: { bpm: 114, lead: 'p12', bass: 'root8', comp: 'pad', drums: 'k...s..kk.k.s...', echo: 0.34, leadVol: 1.1, oct: -1,
      chords: 'Cm Cm Ab G Cm Cm Fm G  Ab Bb Cm Cm Fm Cm G G',
      mel: `c5 . c5 eb5 . c5 g5 . | f#5 - g5 . eb5 . c5 . | ab5 . g5 eb5 . c5 eb5 . | d5 - b4 . g4 . b4 d5 |
            c5 . c5 eb5 . g5 c6 . | bb5 - g5 . eb5 . c5 . | f5 . ab5 c6 . ab5 f5 . | g5 - f#5 . g5 - . . |
            c6 - ab5 eb5 c6 - ab5 . | d6 - bb5 f5 d6 - bb5 . | eb6 - c6 g5 eb5 . g5 c6 | g6 - - - eb6 - c6 . |
            f6 - c6 ab5 f5 . ab5 . | eb6 - c6 g5 eb5 . g5 . | d6 . b5 . g5 . b5 . | f6 - d6 - b5 - g5 .` },
    // MC RK9 : la basse d'outre-tombe, en plein visage
    'champion:rk9': { bpm: 150, lead: 'p25', fat: true, bass: 'gallop', comp: 'arp16', drums: 'k.hkk.h.s.hkk.hs', echo: 0.2, leadVol: 0.95,
      intro: { chords: 'Cm Cm Ab G', drums: 'k...k...k.k.kkkk', mel: 'c5 - - - . . . . | c5 . c5 . f#5 - g5 - | ab5 - g5 - eb5 - c5 - | b4 d5 f5 ab5 b5 d6 f6 ab6' },
      chords: 'Cm Cm Ab Bb Cm Eb Ab G  Fm Cm Ab Bb Cm Ab G G',
      mel: `g6 - c6 . eb6 - c6 . | g6 . ab6 g6 f#6 - g6 . | c7 - ab6 . eb6 - ab6 . | d7 - bb6 . f6 - bb6 . |
            c6 eb6 g6 . c7 - bb6 g6 | bb6 - g6 . eb6 - g6 . | ab6 g6 f6 eb6 c6 - eb6 . | d6 - g6 - b6 - d7 . |
            c7 . ab6 f6 c6 . f6 ab6 | g6 . eb6 c6 g5 . c6 eb6 | eb6 . ab6 c7 . ab6 eb7 . | d7 . bb6 f6 . bb6 d7 . |
            eb7 - d7 c7 g6 - c7 . | c7 - bb6 ab6 eb6 - ab6 . | b6 . g6 . d6 . g6 b6 | d7 - b6 g6 f6 g6 b6 d7` },
    'champion:drake': { bpm: 170, lead: 'p25', fat: true, bass: 'root8', comp: 'arp16', drums: 'k.hks.hkk.hhs.hs', echo: 0.24, leadVol: 0.95,
      intro: { chords: 'F#m F#m C# C#', drums: 'k.......k.......', mel: 'f#5 - - - c#6 - - - | f#6 - - - a6 - g#6 f#6 | c#6 f6 g#6 c#7 g#6 f6 c#6 f6 | g#6 - - - c#7 - - .' },
      chords: 'F#m D E C# F#m D Bm C#  D E F#m A Bm D C# C#',
      mel: `f#6 - - c#6 f#6 g#6 a6 - | a6 - f#6 d6 a5 - d6 f#6 | g#6 - - e6 b5 e6 g#6 b6 | g#6 - f6 - c#6 - - . |
            f#6 a6 c#7 - b6 a6 f#6 - | d6 f#6 a6 - f#6 - d6 - | b5 d6 f#6 b6 - a6 f#6 - | f6 - g#6 - c#7 - - . |
            a6 - f#6 a6 d7 - c#7 a6 | b6 - g#6 e6 b6 - e6 g#6 | a6 - f#6 c#6 a6 - c#7 - | e7 - c#7 a6 e6 - a6 - |
            d7 - b6 f#6 d7 - c#7 b6 | a6 - f#6 d6 a6 - f#6 d6 | g#6 f6 c#6 f6 g#6 c#7 g#6 f6 | c#7 - b6 g#6 f6 g#6 c#7 .` },
    // un dresseur t'a vu : le petit air pressant qui tourne pendant qu'il s'approche et qu'il parle
    regard: { bpm: 172, lead: 'p50', bass: 'root8', comp: 'off', drums: 'k.h.s.h.k.h.s.hh', echo: 0.08,
      chords: 'E E Am Am E E Am G',
      mel: `e5 g#5 b5 e6 b5 g#5 b5 . | e6 . d6 . b5 . g#5 . | a5 c6 e6 a6 e6 c6 e6 . | a6 . g6 . e6 . c6 . |
            e5 g#5 b5 e6 b5 g#5 b5 . | e6 . f6 . e6 . d6 . | c6 . b5 . a5 . c6 . | b5 . d6 . g6 . b6 .` },
    // la victoire contre un dresseur
    victoire: { bpm: 150, lead: 'p25', bass: 'walk', comp: 'arp8', drums: 'k.h.s.h.k.h.s.hh', echo: 0.15,
      chords: 'C F G C Am F G C',
      mel: `c6 . c6 c6 e6 - g6 - | a6 - f6 - c6 - f6 - | g6 . g6 g6 b6 - d7 - | c7 - - . g6 e6 c6 . |
            a5 c6 e6 a6 - e6 c6 - | f5 a5 c6 f6 - c6 a5 - | g5 b5 d6 g6 b6 - g6 - | c6 - e6 - c6 - - .` },
    // la victoire contre un Pokémon sauvage : plus légère, sautillante
    'victoire:sauvage': { bpm: 140, lead: 'p50', bass: 'walk', comp: 'arp8', drums: 'k.h.s.h.k.h.s.h.', echo: 0.15,
      chords: 'F Bb C F Dm Bb C F',
      mel: `c6 . f6 . a6 - f6 - | d6 . f6 . bb6 - f6 - | e6 g6 c7 - bb6 - g6 - | a6 - - . f6 c6 a5 . |
            d6 f6 a6 - f6 - d6 - | bb5 d6 f6 - d6 - bb5 - | c6 e6 g6 c7 g6 e6 c6 e6 | f6 - a6 - f6 - - .` },
    // un Pokémon attrapé : la fête, avec sa petite fanfare d'entrée
    capture: { bpm: 152, lead: 'p25', bass: 'walk', comp: 'off', drums: 'k.h.s.h.k.hks.hh', echo: 0.15,
      intro: { chords: 'G G D D', drums: 'k...s...k.k.s.ss', mel: 'g5 b5 d6 g6 b6 - g6 - | d6 g6 b6 d7 - - b6 - | a6 . a6 a6 f#6 - a6 - | d7 - - - d7 d7 d7 .' },
      chords: 'G C D G Em C D G',
      mel: `b5 . b5 d6 g6 - d6 - | e6 . e6 g6 c7 - g6 - | f#6 . a6 . d7 - a6 f#6 | g6 - - . d6 b5 g5 . |
            e6 g6 b6 e7 - b6 g6 - | c6 e6 g6 c7 - g6 e6 - | d6 f#6 a6 d7 c7 a6 f#6 a6 | g6 - b6 - g6 - - .` },
  };

  /* ---------- de la partition aux notes : une liste de mesures, chacune avec ses notes placées en temps ---------- */
  const BASS = {   // [temps, durée, degré] : R fondamentale, 5 quinte, 8 octave
    walk: [[0, 0.9, 'R'], [1, 0.9, '5'], [2, 0.9, 'R'], [3, 0.9, '5']],
    root8: [[0, 0.42, 'R'], [0.5, 0.42, 'R'], [1, 0.42, '8'], [1.5, 0.42, 'R'], [2, 0.42, 'R'], [2.5, 0.42, '8'], [3, 0.42, 'R'], [3.5, 0.42, '8']],
    gallop: [0, 1, 2, 3].flatMap(b => [[b, 0.3, 'R'], [b + 0.5, 0.2, 'R'], [b + 0.75, 0.2, b % 2 ? '8' : 'R']]),
    half: [[0, 1.9, 'R'], [2, 1.9, '5']],
    march: [[0, 0.5, 'R'], [1, 0.5, 'R'], [2, 0.5, '5'], [3, 0.5, 'R'], [3.5, 0.4, '5']],
    sneak: [[0, 0.3, 'R'], [1.5, 0.3, 'R'], [2, 0.3, '5'], [3, 0.3, 'R'], [3.5, 0.25, 'R']],
    waltz: [[0, 0.95, 'R']],
  };
  function compile(S) {
    const beats = S.beats || 4, div = 2, per = beats * div, bars = [];
    const ch = S.chords.trim().split(/\s+/).map(c => c.split('/').map(chord));
    const mel = S.mel.split('|').map(b => b.trim().split(/\s+/));
    if (mel.length !== ch.length) throw new Error('mesures : ' + mel.length + ' de mélodie pour ' + ch.length + ' accords');
    const at = (c, beat) => c[c.length > 1 && beat >= beats / 2 ? 1 : 0];
    let held = null;   // la note de mélodie en cours (elle peut déborder sur la mesure suivante)
    mel.forEach((toks, bi) => { if (toks.length !== per) throw new Error('mesure ' + (bi + 1) + ' : ' + toks.length + ' cases au lieu de ' + per);
      const ev = [], c = ch[bi];
      toks.forEach((t, i) => { const b = i / div; if (t === '-') { if (held) held.d += 1 / div; return; } held = null; if (t === '.') return; held = { v: 'lead', t: b, d: 1 / div, n: midi(t) + 12 * (S.oct || 0) }; ev.push(held); });
      for (const [b, d, deg] of BASS[S.bass] || []) { if (b >= beats) continue; const k = at(c, b), base = k.root >= 9 ? 24 + k.root : 36 + k.root; ev.push({ v: 'bass', t: b, d, n: base + (deg === '5' ? 7 : deg === '8' ? 12 : 0) }); }
      const tones = k => { const base = k.root > 7 ? 48 + k.root : 60 + k.root; return k.iv.map(x => base + x); };
      if (S.comp === 'arp8') for (let i = 0; i < per; i++) { const t = tones(at(c, i / 2)); ev.push({ v: 'comp', t: i / 2, d: 0.42, n: t[[0, 1, 2, 1][i % 4]] }); }
      else if (S.comp === 'arp16') for (let i = 0; i < beats * 4; i++) { const t = tones(at(c, i / 4)); ev.push({ v: 'comp', t: i / 4, d: 0.21, n: i % 4 === 3 ? t[0] + 12 : t[i % 4] }); }
      else if (S.comp === 'off') for (let b = 0; b < beats; b++) for (const n of tones(at(c, b + 0.5))) ev.push({ v: 'comp', t: b + 0.5, d: 0.2, n, k: 0.6 });
      else if (S.comp === 'waltz') for (const b of [1, 2]) for (const n of tones(at(c, b))) ev.push({ v: 'comp', t: b, d: 0.5, n, k: 0.6 });
      else if (S.comp === 'pad') c.forEach((k, j) => { for (const n of tones(k)) ev.push({ v: 'pad', t: j * beats / c.length, d: beats / c.length - 0.05, n }); });
      if (S.drums) [...S.drums].forEach((d, i) => { if (d !== '.' && i / 4 < beats) ev.push({ v: 'drum', t: i / 4, k: d }); });
      bars.push(ev); });
    const T = { S, beats, bars, ch }; if (S.intro) T.intro = compile(Object.assign({}, S, { bpm: S.bpm * 2, bass: 'walk', comp: 'none', echo: 0, intro: null }, S.intro)); return T;
  }
  Object.assign(SONGS, C.songsLigue || {});   // les airs de la Ligue Pokémon : musique-ligue.js
  SONGS.zone1 = SONGS.zone4 = SONGS.zone3; SONGS['sauvage:iles'] = SONGS.sauvage;   // la doublure, si le MP3 ne se charge pas
  const TUNES = {}; for (const k in SONGS) TUNES[k] = compile(SONGS[k]);
  // les morceaux qui n'existent qu'en fichier (dossier musiques/) : si le fichier ne se charge pas, un air écrit ici le remplace
  TUNES.grotte = TUNES.arene; TUNES.legendaire = TUNES['champion:k6'] = TUNES['champion:max'];
  for (let i = 2; i <= 6; i++) TUNES['dresseur:' + i] = TUNES.dresseur;   // six morceaux de combat de dresseur : un autre à chaque rencontre

  /* ---------- le synthétiseur ---------- */
  const waves = new WeakMap(), noises = new WeakMap();
  const pulse = (ctx, duty) => { let m = waves.get(ctx); if (!m) waves.set(ctx, m = {}); if (m[duty]) return m[duty]; const N = 28, re = new Float32Array(N), im = new Float32Array(N);
    for (let n = 1; n < N; n++) { re[n] = 2 / (n * Math.PI) * Math.sin(2 * Math.PI * n * duty); im[n] = 2 / (n * Math.PI) * (1 - Math.cos(2 * Math.PI * n * duty)); } return m[duty] = ctx.createPeriodicWave(re, im); };
  const noise = ctx => { let b = noises.get(ctx); if (!b) { b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = b.getChannelData(0); let s = 12345; for (let i = 0; i < d.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = s / 0x3fffffff - 1; } noises.set(ctx, b); } return b; };
  const DUTY = { p12: 0.125, p25: 0.25, p50: 0.5 }; C.synth = { pulse, noise };   // prêtés aux cris des Pokémon (combat.js)
  function tone(ctx, out, type, f, t, d, vol, att = 0.008, rel = 0.05, detune = 0) { const o = ctx.createOscillator(), g = ctx.createGain(); if (DUTY[type]) o.setPeriodicWave(pulse(ctx, DUTY[type])); else o.type = type === 'tri' ? 'triangle' : type;
    o.frequency.setValueAtTime(f, t); if (detune) o.detune.setValueAtTime(detune, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.setValueAtTime(vol, t + Math.max(att, d - rel * 0.4)); g.gain.linearRampToValueAtTime(vol * 0.7, t + Math.max(att + 0.001, d)); g.gain.exponentialRampToValueAtTime(0.0001, t + d + rel);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + d + rel + 0.02); return o; }
  function drum(ctx, out, k, t) {
    if (k === 'k') { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(46, t + 0.11); g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.18); return; }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise(ctx); const hat = k === 'h';
    f.type = hat ? 'highpass' : 'bandpass'; f.frequency.value = hat ? 7200 : 1900; f.Q.value = hat ? 0.7 : 0.9;
    g.gain.setValueAtTime(hat ? 0.07 : 0.26, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (hat ? 0.04 : 0.13)); s.connect(f); f.connect(g); g.connect(out); s.start(t, (t * 7919) % 0.5, 0.2);
    if (!hat) { const o = ctx.createOscillator(), g2 = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(210, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.07); g2.gain.setValueAtTime(0.16, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); o.connect(g2); g2.connect(out); o.start(t); o.stop(t + 0.1); } }
  // une « platine » : la sortie d'un morceau, avec son écho. dry = tout, wet = la mélodie seulement
  function deck(ctx, dest, S) { const out = ctx.createGain(), wetIn = ctx.createGain(), dl = ctx.createDelay(1), fb = ctx.createGain(), wet = ctx.createGain(); out.connect(dest);
    dl.delayTime.value = 60 / S.bpm * 0.75; fb.gain.value = 0.32; wet.gain.value = S.echo || 0; wetIn.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(out); return { out, wetIn }; }
  function playBar(ctx, dk, T, bi, t0) { const S = T.S, spb = 60 / S.bpm, lv = 0.13 * (S.leadVol || 1), cv = 0.05 * (S.compVol || 1);
    for (const e of T.bars[bi]) { const t = t0 + e.t * spb, d = (e.d || 0) * spb;
      if (e.v === 'lead') { const f = hz(e.n), dd = Math.max(0.05, d - 0.02); for (const o of [dk.out, dk.wetIn]) { tone(ctx, o, S.lead, f, t, dd, lv); if (S.fat) { tone(ctx, o, S.lead, f, t, dd, lv * 0.55, 0.008, 0.05, 9); tone(ctx, o, 'p50', f / 2, t, dd, lv * 0.5); } } }
      else if (e.v === 'bass') { tone(ctx, dk.out, 'tri', hz(e.n), t, d, 0.3, 0.004, 0.04); tone(ctx, dk.out, 'p25', hz(e.n), t, d, 0.03, 0.004, 0.03); }
      else if (e.v === 'comp') tone(ctx, dk.out, 'p50', hz(e.n), t, d, cv * (e.k || 1), 0.004, 0.04);
      else if (e.v === 'pad') tone(ctx, dk.out, 'tri', hz(e.n), t, d, 0.05, 0.08, 0.2);
      else drum(ctx, dk.out, e.k, t); }
    return T.beats * spb; }

  /* ---------- le lecteur : un morceau à la fois, fondu entre deux, le morceau du lieu reprend où il en était ---------- */
  const M = C.music = { key: null, place: null, over: null, songs: SONGS, tunes: TUNES };
  let ctx = null, master = null, cur = null; const pos = {};   // pos[clé] : la mesure où reprendre un morceau de lieu
  const BATTLE = k => /^(sauvage|dresseur|pflicht|champion|legendaire|victoire|capture|regard)/.test(k);
  const level = () => { const BR = C.BR, o = C.opt || {}; return 0.55 * (BR && BR.volume ? BR.volume() : 1) * (o.music >= 0 ? o.music : 70) / 70; };
  function ensure() { if (ctx) return true; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; ctx = new AC(); M.ctx = ctx;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.attack.value = 0.004; comp.release.value = 0.2; master = ctx.createGain(); master.gain.value = level(); master.connect(comp); comp.connect(ctx.destination); return true; }
  /* les morceaux du créateur du jeu (dossier musiques/) : lus en continu, en boucle ; le morceau d'un lieu reprend où il en était, celui d'un combat repart du début.
     Les petits airs « un dresseur t'a vu » et « victoire » restent ceux joués par le code. Un fichier qui ne se charge pas : on rejoue l'air codé du même nom. */
  const FILES = { ville: 'ville', voyage: 'ville', route: 'route', centre: 'centre', boutique: 'boutique', arene: 'arene', grotte: 'grotte', sauvage: 'sauvage', dresseur: 'dresseur', 'dresseur:2': 'dresseur-2', 'dresseur:3': 'dresseur-3', 'dresseur:4': 'dresseur-4', 'dresseur:5': 'dresseur-5', 'dresseur:6': 'dresseur-6', pflicht: 'pflicht', 'champion:max': 'champion-max', 'champion:k6': 'champion-k6', legendaire: 'legendaire', zone1: 'pixel-safari', zone4: 'pixel-safari', 'sauvage:iles': 'pixel-battler' }, FV = 0.8, TV = 0.6;   // TV : les airs écrits ici sonnent plus fort que les fichiers (mesuré : 5 dB de trop), on les baisse pour qu'ils se suivent sans saut de volume
  const els = {}, bad = {}; M.files = FILES;
  function fileEl(n) { if (els[n]) return els[n]; const a = new Audio(); a.src = 'musiques/' + n + '.mp3'; a.loop = true; a.preload = 'auto'; const g = ctx.createGain(); g.gain.value = 0; ctx.createMediaElementSource(a).connect(g); g.connect(ctx.destination);
    a.addEventListener('error', () => { bad[n] = performance.now(); if (els[n] && els[n].a === a) delete els[n];   /* un fichier qui n'a pas pu se charger : l'air codé le remplace un moment, puis on réessaie */ if (cur && cur.el && cur.el.n === n) { cur = null; M.key = null; tick(); } }); return els[n] = { a, g, n }; }
  const useFile = k => k && FILES[k] && !(bad[FILES[k]] && performance.now() - bad[FILES[k]] < 15000);
  function stopCur(fade) { if (!cur) return; const c = cur; cur = null; const t = ctx.currentTime;
    if (c.el) { const e = c.el, g = e.g.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + fade); setTimeout(() => { if (!(cur && cur.el === e)) e.a.pause(); }, fade * 1000 + 60); return; }
    if (!BATTLE(c.key)) pos[c.key] = c.bar; c.dk.out.gain.cancelScheduledValues(t); c.dk.out.gain.setValueAtTime(c.dk.out.gain.value, t); c.dk.out.gain.linearRampToValueAtTime(0.0001, t + fade); setTimeout(() => { try { c.dk.out.disconnect(); } catch (e) { } }, fade * 1000 + 3500); }
  function want() { return M.over || M.air; }   // M.place : le lieu ; M.air : celui de ses deux morceaux qui joue cette fois-ci
  function tick() { if (!ctx) return; if (ctx.state === 'suspended') { ctx.resume().catch(() => { }); return; }
    const k = want(), now = ctx.currentTime; master.gain.setTargetAtTime(level(), now, 0.05);
    if (cur && cur.el && useFile(k) && FILES[k] === cur.el.n && cur.key !== k) { cur.key = k; M.key = k; }   // même morceau sous deux noms (voyage puis ville) : il continue
    if ((cur && cur.key) !== (k || undefined) && !(cur == null && !k)) { const toBattle = k && BATTLE(k); stopCur(toBattle ? 0.12 : 0.5);
      if (useFile(k)) { const e = fileEl(FILES[k]), g = e.g.gain; if (toBattle) { try { e.a.currentTime = 0; } catch (er) { } } g.cancelScheduledValues(now); g.setValueAtTime(0.0001, now); g.linearRampToValueAtTime(level() * FV, now + (toBattle ? 0.05 : 0.6)); const p = e.a.play(); if (p && p.catch) p.catch(() => { }); cur = { key: k, el: e, at: now + 0.7 }; M.key = k; M.file = e.n; return; } M.file = null;
      if (k && TUNES[k]) { const T = TUNES[k], dk = deck(ctx, master, T.S); dk.out.gain.setValueAtTime(0.0001, now); dk.out.gain.linearRampToValueAtTime(TV, now + (toBattle ? 0.05 : 0.4)); cur = { key: k, T, dk, bar: BATTLE(k) ? 0 : (pos[k] || 0) % T.bars.length, in: T.intro ? 0 : -1, next: now + (toBattle ? 0.12 : 0.3) }; M.intros = (M.intros | 0) + (T.intro ? 1 : 0); } M.key = k; }
    if (!cur) return; if (cur.el) { if (now > cur.at) cur.el.g.gain.setTargetAtTime(level() * FV, now, 0.05); if (cur.el.a.paused) { const p = cur.el.a.play(); if (p && p.catch) p.catch(() => { }); } return; }
    if (cur.next < now - 0.2) cur.next = now + 0.05;   // la page a dormi : on repart d'ici
    while (cur.next < now + 1.3) { if (cur.in >= 0 && cur.in < cur.T.intro.bars.length) { cur.next += playBar(ctx, cur.dk, cur.T.intro, cur.in++, cur.next); continue; }   // l'intro d'abord, une seule fois
      cur.next += playBar(ctx, cur.dk, cur.T, cur.bar, cur.next); cur.bar = (cur.bar + 1) % cur.T.bars.length; } }
  /** la musique du lieu (jouée quand aucun combat ne passe devant) */
  const ILES = ['pixel-battler'], NEAR = { zone1: ILES, zone2: ILES, zone3: ILES, zone4: ILES, zone5: ILES, grandciel: ILES, grotte: ['legendaire', 'pflicht'], arene: ['champion-max', 'champion-k6'] };   // les combats propres à un lieu se chargent dès qu'on y entre
  /** les Pokémon sauvages des îles à énigmes et du Grand Ciel ont leur musique à eux (Pixel Battler) */
  C.musSauvage = () => /^oublies/.test(M.place || '') ? 'sauvage:oublies' : M.place === 'val-matin' ? 'sauvage:matin' : 'sauvage';
  /* les lieux qu'on entend le plus ont deux morceaux (musique-lieux.js) : le nouveau d'abord, puis l'autre à la visite suivante, et ainsi de suite */
  const tour = {};
  M.set = k => { const p = k && TUNES[k] ? k : null; if (p !== M.place && p && TUNES[p + ':2']) tour[p] = (tour[p] | 0) + 1; M.place = p; M.air = p && TUNES[p + ':2'] && tour[p] % 2 ? p + ':2' : p; start(); if (ctx) for (const n of NEAR[M.place] || []) fileEl(n); };
  /** une musique qui passe devant celle du lieu (combat, victoire) ; null : on revient au lieu */
  /* les combats de dresseur tournent sur six morceaux, tirés comme des cartes : jamais deux fois le même de suite, et le suivant se charge d'avance */
  const TR = ['dresseur', 'dresseur:2', 'dresseur:3', 'dresseur:4', 'dresseur:5', 'dresseur:6']; let trBag = [], trLast = null;
  const drawTr = () => { if (!trBag.length) { trBag = TR.slice(); for (let i = trBag.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [trBag[i], trBag[j]] = [trBag[j], trBag[i]]; } if (trBag[0] === trLast) trBag.push(trBag.shift()); } return trBag.shift(); };
  let trNext = drawTr(); M.trainerNext = () => trNext;
  /* les rencontres sauvages aussi : quatre thèmes écrits (musique-sauvage.js) et Pixel Battler, tirés comme des cartes ; le même air tient toute la rencontre */
  const SV = ['sauvage:herbes', 'sauvage:2', 'sauvage:3', 'sauvage:4', 'sauvage:iles'].filter(k => TUNES[k]); let svBag = [], svLast = null;
  const drawSv = () => { if (!svBag.length) { svBag = SV.slice(); for (let i = svBag.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [svBag[i], svBag[j]] = [svBag[j], svBag[i]]; } if (svBag[0] === svLast && svBag.length > 1) svBag.push(svBag.shift()); } return svBag.shift(); };
  let svNext = drawSv(); M.wildNext = () => svNext;
  M.battle = k => {   // la victoire et la capture ont leur air de fête : il remplace la musique du combat
    let o = k ? (TUNES[k] ? k : 'dresseur') : null; const same = (a, b) => (FILES[a] || a) === (FILES[b] || b);
    if (o && o !== 'victoire' && M.place && same(o, M.place)) o = ['dresseur', 'sauvage'].find(x => !same(x, M.place));   // un combat change toujours la musique : jamais le morceau du lieu
    if (o === 'dresseur') { if (/^dresseur/.test(M.over || '')) o = M.over;   /* la même rencontre (regard, dialogue, combat) : le morceau continue */ else { o = trLast = trNext; trNext = drawTr(); } }
    if (o === 'sauvage' || o === 'sauvage:iles') { if (SV.includes(M.over)) o = M.over; else { o = svLast = svNext; svNext = drawSv(); } }
    M.over = o; start(); if (ctx && useFile(trNext)) fileEl(FILES[trNext]); if (ctx && useFile(svNext)) fileEl(FILES[svNext]); };
  let timer = 0; function start() { if (!ensure()) return; if (!timer) { timer = setInterval(tick, 120); for (const n of [FILES[svNext], FILES[trNext]]) if (n) fileEl(n); } tick(); }   // les musiques de combat se chargent d'avance : elles doivent partir tout de suite
  const wake = () => { if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => { }); if (want()) start(); };
  for (const ev of ['keydown', 'pointerdown', 'touchstart', 'touchend', 'pointerup', 'click', 'manette']) addEventListener(ev, wake, { passive: true });   // sur iPhone, le son ne part que dans un doigt qu'on RELÈVE (touchend) ou un clic
  /** pour les essais : joue un morceau hors du temps et mesure son niveau (crête et moyenne) */
  M.measure = async (k, bars = 4) => { const T = TUNES[k], spb = 60 / T.S.bpm, len = (bars + (T.intro ? T.intro.bars.length / 2 : 0)) * T.beats * spb + 0.6, off = new OfflineAudioContext(1, Math.ceil(len * 44100), 44100), dk = deck(off, off.destination, T.S);
    let t = 0.05; if (T.intro) for (let b = 0; b < T.intro.bars.length; b++) t += playBar(off, dk, T.intro, b, t); for (let b = 0; b < bars; b++) t += playBar(off, dk, T, b % T.bars.length, t); const d = (await off.startRendering()).getChannelData(0); let pk = 0, sq = 0; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > pk) pk = a; sq += a * a; }
    return { peak: +pk.toFixed(3), rms: +Math.sqrt(sq / d.length).toFixed(3), sec: +len.toFixed(1) }; };
})();
