/* Les espèces et leurs attaques du jeu 3D, traduites pour le monde en pixels (Îles Célestes).
   Utilisé par le jeu 3D (celeste.js) et par la page qui lance directement le jeu en pixels (pixel.html). */
import { DEX, MOVES } from './data/pokedex.js?v=55e797f17e';
import { ZA } from './data/ajouts-za.js?v=55e797f17e';   // les espèces des Méga de Légendes Z-A, seulement ici
import { OUB } from './data/ajouts-oublies.js?v=55e797f17e';   // les espèces des Terres Oubliées (après la Ligue), seulement ici
import { SIG, SIG_MOVES } from './data/signatures.js?v=55e797f17e';   // les attaques signature, seulement ici
import { SIG2, SIG_MOVES2 } from './data/signatures-oubliees.js?v=55e797f17e';   // celles des Terres Oubliées (Lame en Peine, Canon Blindé…)
import { AT_MOVES, IDS, SEUIL, APP } from './data/attaques-toutes.js?v=55e797f17e';   // toutes les attaques apprises par CT, donneurs… et celles qui manquaient (outils/generer-attaques.mjs)
import { EVL, EVL_APP } from './data/ajouts-evolis.js?v=55e797f17e';   // Ryuli et Metali, les deux évolutions d'Évoli de la Vallée aux Neuf Lanternes, seulement ici
import { ARC, ARC_APP } from './data/ajouts-arceus.js?v=55e797f17e';   // les espèces de la Tour Céleste et des mondes d'Arceus, seulement ici
import './data/ajouts.js?v=55e797f17e';   // Meloetta, Sylveroy, Pamo… (les mêmes espèces que dans le jeu 3D)

/* ---------- les espèces et leurs attaques, traduites pour le moteur de combat 2D ---------- */
const STAT_DROP = { growl: 'atk', charm: 'atk', 'baby-doll-eyes': 'atk', 'play-nice': 'atk', 'feather-dance': 'atk', 'tail-whip': 'def', leer: 'def', screech: 'def' };
// attaques dont l'effet spécial ferait n'importe quoi en « simple coup » : on ne les apprend pas là-haut
const SKIP = new Set(['self-destruct', 'explosion', 'misty-explosion', 'dream-eater', 'focus-punch', 'last-resort', 'belch', 'snore', 'synchronoise', 'final-gambit', 'memento', 'steel-beam', 'mind-blown', 'chloroblast', 'fake-out', 'comeuppance']);   // Bluff ne fait peur qu'au premier tour : le moteur 2D ne sait pas le limiter
// effets en plus que le moteur 2D sait jouer : statut (avec sa chance en %), peur, priorité ; les attaques de statut qui font autre chose en plus restent ici
const AILS = new Set(['PAR', 'BRN', 'PSN', 'SLP', 'GEL', 'CNF']), NO_AIL = new Set(['flatter', 'swagger', 'teeter-dance', 'toxic-thread']);
const extra = (id, m) => { const o = {}; if (m.prio) o.prio = m.prio;   /* négative aussi : Draco-Queue, Vendetta… frappent en dernier */ if (AILS.has(m.ail)) { o.ail = m.ail; o.p = m.ailP || 100; if (id === 'toxic' || id === 'poison-fang') o.tox = 1; } if (m.flinch) o.fl = m.flinch;
  if (m.pow > 0) { const st = (m.stats || []).filter(([k]) => STATS5.has(k)); if (st.length) { o.sx = st; o.sp = m.statP || 100; if (m.self || id === 'v-create' || (st.some(([, v]) => v < 0) && /(baisse|réduit)[^.]*du lanceur/i.test(m.desc || ''))) o.sf = 1; } if (m.drain) o.dr = m.drain; }
  special(id, m, o); return Object.keys(o).length ? o : null; };
const STATS5 = new Set(['atk', 'def', 'spa', 'spd', 'spe']);
/* ---------- les attaques à règle spéciale : le combat en pixels les joue pour de vrai (2026-12-12) ---------- */
// en deux tours : [message du 1er tour, 1 = hors d'atteinte pendant la préparation, stat montée au 1er tour]
const CHARGE2 = { 'solar-beam': ['absorbe la lumière du soleil !'], 'solar-blade': ['absorbe la lumière du soleil !'], 'sky-attack': ["s'entoure d'une lumière intense !"], 'razor-wind': ['crée un tourbillon !'], 'skull-bash': ['baisse la tête !', 0, 'def'], 'meteor-beam': ["accumule de l'énergie cosmique !", 0, 'spa'], 'freeze-shock': ["s'entoure d'un air glacial !"], 'ice-burn': ["s'entoure d'un air glacial !"],
  fly: ["s'envole très haut !", 1], bounce: ['rebondit très haut !', 1], dig: ["s'enfonce dans le sol !", 1], dive: ["plonge sous l'eau !", 1], 'phantom-force': ['disparaît soudainement !', 1], 'shadow-force': ['disparaît soudainement !', 1] };
const RECHARGE = new Set(['hyper-beam', 'giga-impact', 'blast-burn', 'frenzy-plant', 'hydro-cannon', 'rock-wrecker', 'roar-of-time', 'prismatic-laser', 'eternabeam', 'meteor-assault']);
const RAMPAGE = new Set(['thrash', 'outrage', 'petal-dance', 'raging-fury']);
const TRAPPING = new Set(['wrap', 'bind', 'fire-spin', 'whirlpool', 'sand-tomb', 'clamp', 'infestation', 'magma-storm', 'snap-trap', 'thunder-cage']);
const FORCE_OUT = new Set(['roar', 'whirlwind', 'dragon-tail', 'circle-throw']), PIVOT = new Set(['u-turn', 'volt-switch', 'flip-turn']);
const SELF_DROP = new Set(['superpower', 'close-combat', 'leaf-storm', 'hammer-arm', 'overheat', 'dragon-ascent', 'psycho-boost', 'v-create', 'ice-hammer', 'draco-meteor', 'fleur-cannon', 'headlong-rush', 'clanging-scales', 'armor-cannon', 'make-it-rain', 'spin-out', 'hyperspace-fury']);
const CRASH = new Set(['high-jump-kick', 'jump-kick', 'axe-kick', 'supercell-slam']), POWDER = new Set(['stun-spore', 'sleep-powder', 'poison-powder', 'spore', 'cotton-spore']);
const RECOIL = { 'wave-crash': -33, 'head-charge': -25, 'volt-tackle': -33, 'light-of-ruin': -50 };
// puissance qui dépend de la situation : le combat la calcule au moment du coup
const VAR_POW = { facade: 'facade', hex: 'hex', brine: 'brine', venoshock: 'venoshock', acrobatics: 'acro', revenge: 'late', avalanche: 'late', payback: 'late', eruption: 'full', 'water-spout': 'full', 'electro-ball': 'eball', 'gyro-ball': 'gyro', reversal: 'flail', flail: 'flail', 'wring-out': 'wring', 'crush-grip': 'wring', 'low-kick': 'flat60', 'grass-knot': 'flat60', 'heavy-slam': 'flat80', 'heat-crash': 'flat80', 'knock-off': 'item', 'weather-ball': 'wball' };
const FIXED = { 'natures-madness': 'half', 'sonic-boom': 20, 'dragon-rage': 40 };
// attaques de statut que le moteur ne sait pas jouer en entier : on ne les apprend pas
const SKIP_STA = new Set(['stockpile', 'aromatic-mist', 'stuff-cheeks', 'magnetic-flux', 'memento', 'flatter', 'swagger', 'toxic-thread', 'rototiller', 'flower-shield', 'strength-sap', 'captivate', 'venom-drench', 'defog', 'sweet-scent', 'swallow', 'heal-pulse']);
const special = (id, m, o) => { if (id === 'thunder' || id === 'hurricane') o.wa = 'rain'; if (id === 'blizzard') o.wa = 'snow';   /* wa : ne rate jamais sous cette météo */ if (m.pow > 0) { if (m.hits) { o.hits = m.hits; if (id === 'triple-kick' || id === 'triple-axel') o.inc = 1; } if (m.crit) o.crit = m.crit; if (m.fixed || FIXED[id]) o.fx = m.fixed || FIXED[id]; if (RECHARGE.has(id)) o.rech = 1; if (RAMPAGE.has(id)) o.ramp = 1; if (CHARGE2[id]) o.chg = CHARGE2[id]; if (TRAPPING.has(id)) o.trap = 1; if (PIVOT.has(id)) o.pv = 1; if (CRASH.has(id)) o.crash = 1; if (id === 'false-swipe' || id === 'hold-back') o.fs = 1; if (VAR_POW[id]) o.vp = VAR_POW[id]; if (RECOIL[id] && !o.dr) o.dr = RECOIL[id]; if (id === 'tri-attack') o.tri = 20; if (id === 'future-sight' || id === 'doom-desire') o.fut = 1; if (SELF_DROP.has(id) && o.sx) o.sf = 1; }
  if (id === 'first-impression') o.first = 1;   /* Escarmouche : seulement au premier tour sur le terrain, comme Bluff */
  if (FORCE_OUT.has(id)) o.sw = 1; if (POWDER.has(id)) o.pw = 1; return o; };   // les stats que le combat en pixels sait monter et baisser (pas la Précision)
export function move2d(id) {
  const m = MOVES[id]; if (!m || SKIP.has(id)) return null;
  if (m.pow > 0) return { n: m.name, type: m.type, cat: m.cat === 'phy' ? 'P' : 'S', pow: m.pow, acc: m.acc || 0, pp: m.pp || 10, ex: extra(id, m) };
  if (m.cat === 'sta' && AILS.has(m.ail) && !NO_AIL.has(id)) return { n: m.name, type: m.type, cat: 'E', pow: 0, acc: m.acc || 0, pp: m.pp || 20, ex: extra(id, m) };
  if (m.cat !== 'sta' || SKIP_STA.has(id) || m.ail) return null;
  const E = (ex, acc) => { if (m.prio) ex.prio = m.prio; return { n: m.name, type: m.type, cat: 'E', pow: 0, acc: acc || 0, pp: m.pp || 20, ex }; };
  const st = (m.stats || []).filter(([k]) => STATS5.has(k));
  // les attaques qui font céder la place : Relais (transmet les statistiques), Téléport, Dernier Mot (baisse les stats puis revient)
  if (id === 'transform') return E({ morph: 1 });   // Morphing : le combat en pixels sait le jouer depuis le 2026-12-12
  if (id === 'baton-pass') return E({ pas: 'relais' }); if (id === 'teleport') return E({ pas: 1 }); if (id === 'parting-shot') return E({ stat: 'atk', dn: st, pas: 1 }, 100);
  if (st.length && m.self) return E({ up: st });   // Danse Lames, Hâte, Plénitude… : le lanceur monte ses stats
  if (st.length && st.length === m.stats.length && st.every(([, v]) => v < 0)) { const ex = { stat: st[0][0], dn: st }; if (POWDER.has(id)) ex.pw = 1; return E(ex, m.acc || 100); }   // Rugissement (-1), Grincement (-2)…
  if (m.heal) return E(id === 'synthesis' || id === 'morning-sun' || id === 'moonlight' ? { heal: m.heal, wh: 1 } : { heal: m.heal });   // wh : le soin dépend de la météo
  if (id === 'rest') return E({ rest: 1 });
  if (id === 'protect' || id === 'detect') return E({ prot: 1 });
  if (id === 'roar' || id === 'whirlwind') return E({ sw: 1 });
  if (id === 'rain-dance') return E({ wth: 'rain' }); if (id === 'sunny-day') return E({ wth: 'sun' }); if (id === 'sandstorm') return E({ wth: 'sand' }); if (id === 'hail' || id === 'snowscape') return E({ wth: 'snow' });
  return null;
}
const droit = s => s.replace(/’/g, "'"), TOUTES = IDS.map(id => AT_MOVES[id] || SIG_MOVES2[id] || SIG_MOVES[id] || move2d(id)), b36 = (s, k) => parseInt(s.substr(k, 2), 36);
const GENRE = { 696: 1, 697: 1, 870: -1, 622: -1, 623: -1, 703: -1, 718: -1, 801: -1, 807: -1, 532: 2, 533: 2, 534: 2, 561: 4, 615: -1, 627: 0, 628: 0, 629: 8, 630: 8, 642: 0, 757: 1, 758: 8, 774: -1, 792: -1, 859: 0, 860: 0, 861: 0, 880: -1, 894: -1, 895: -1, 1006: -1, 548: 8, 549: 8, 641: 0, 645: 0 };   // 2026-12-15 : le sexe des Pokémon
export function species2d(dex) {
  const s = DEX[dex] || ZA[dex] || OUB[dex] || EVL[dex] || ARC[dex]; if (!s) return null;
  const learn = []; for (const [l, id] of s.learn || []) { const v = move2d(id); if (v) learn.push([l, v]); }
  const sig = (SIG[dex] || []).concat(SIG2[dex] || []).map(([l, id]) => [l, SIG_MOVES2[id] || SIG_MOVES[id] || move2d(id)]).filter(e => e[1]);   // ses attaques signature : Mémoria les apprend dès ce niveau
  // app : tout ce qu'il peut apprendre en plus (niveau, nom) ; mont : ce qu'il apprend en montant de niveau et que le jeu ne savait pas jouer avant
  const A = APP[dex] || EVL_APP[dex] || ARC_APP[dex] || ['', '', ''], app = [], mont = [], met = (L, i, l) => { const v = TOUTES[i]; if (v) L.push([l, droit(v.n)]); };
  for (let k = 0; k < A[0].length; k += 2) { const i = b36(A[0], k); met(app, i, SEUIL[i]); } for (let k = 0; k < A[1].length; k += 4) met(app, b36(A[1], k), b36(A[1], k + 2)); for (let k = 0; k < A[2].length; k += 4) met(mont, b36(A[2], k), b36(A[2], k + 2));
  if (+dex === 718) sig.push([999, SIG_MOVES['nihil-light']]);   // Lux Nihilum : seulement quand il méga-évolue
  if (+dex === 251) sig.push([999, SIG_MOVES['time-rift']]);   // Faille du Temps : seulement quand Celebi méga-évolue
  if (+dex === 1026) sig.push([999, SIG_MOVES['draconic-wind']]); if (+dex === 1027) sig.push([999, SIG_MOVES['electro-cannon']]);   // Vent Draconique et Électrocanon : seulement en Méga-Ryuli et en Méga-Metali
  return { gender: s.gender != null ? s.gender : GENRE[dex] != null ? GENRE[dex] : 4, sig, app, mont, neuf: !DEX[dex] && !ZA[dex] && !EVL[dex], name: s.name, types: s.types.slice(), stats: ['pv', 'atk', 'def', 'spa', 'spd', 'spe'].map(k => s.stats[k]), rate: s.catch || 45, exp: s.exp || 60, learn, evo: (s.evo || []).filter(e => DEX[e.to] || ZA[e.to] || OUB[e.to] || EVL[e.to] || ARC[e.to]).map(e => ({ ...e })) };
}
species2d.toutes = TOUTES.filter(Boolean);   // combat.js les range une fois pour toutes au démarrage
