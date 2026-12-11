/* Les espèces et leurs attaques du jeu 3D, traduites pour le monde en pixels (Îles Célestes).
   Utilisé par le jeu 3D (celeste.js) et par la page qui lance directement le jeu en pixels (pixel.html). */
import { DEX, MOVES } from './data/pokedex.js';
import './data/ajouts.js';   // Meloetta, Sylveroy, Pamo… (les mêmes espèces que dans le jeu 3D)

/* ---------- les espèces et leurs attaques, traduites pour le moteur de combat 2D ---------- */
const STAT_DROP = { growl: 'atk', charm: 'atk', 'baby-doll-eyes': 'atk', 'play-nice': 'atk', 'feather-dance': 'atk', 'tail-whip': 'def', leer: 'def', screech: 'def' };
// attaques dont l'effet spécial ferait n'importe quoi en « simple coup » : on ne les apprend pas là-haut
const SKIP = new Set(['self-destruct', 'explosion', 'misty-explosion', 'dream-eater', 'focus-punch', 'last-resort', 'belch', 'snore', 'synchronoise', 'final-gambit', 'memento', 'steel-beam', 'mind-blown', 'chloroblast', 'fake-out']);   // Bluff ne fait peur qu'au premier tour : le moteur 2D ne sait pas le limiter
// effets en plus que le moteur 2D sait jouer : statut (avec sa chance en %), peur, priorité ; les attaques de statut qui font autre chose en plus restent ici
const AILS = new Set(['PAR', 'BRN', 'PSN', 'SLP', 'GEL', 'CNF']), NO_AIL = new Set(['flatter', 'swagger', 'teeter-dance', 'toxic-thread']);
const extra = (id, m) => { const o = {}; if (m.prio) o.prio = m.prio;   /* négative aussi : Draco-Queue, Vendetta… frappent en dernier */ if (AILS.has(m.ail)) { o.ail = m.ail; o.p = m.ailP || 100; if (id === 'toxic' || id === 'poison-fang') o.tox = 1; } if (m.flinch) o.fl = m.flinch;
  if (m.pow > 0) { const st = (m.stats || []).filter(([k]) => STATS5.has(k)); if (st.length) { o.sx = st; o.sp = m.statP || 100; if (m.self || id === 'v-create' || (st.some(([, v]) => v < 0) && /(baisse|réduit)[^.]*du lanceur/i.test(m.desc || ''))) o.sf = 1; } if (m.drain) o.dr = m.drain; }
  return Object.keys(o).length ? o : null; };
const STATS5 = new Set(['atk', 'def', 'spa', 'spd', 'spe']);   // les stats que le combat en pixels sait monter et baisser (pas la Précision)
function move2d(id) {
  const m = MOVES[id]; if (!m || SKIP.has(id)) return null;
  if (m.pow > 0) return { n: m.name, type: m.type, cat: m.cat === 'phy' ? 'P' : 'S', pow: m.pow, acc: m.acc || 0, pp: m.pp || 10, ex: extra(id, m) };
  if (m.cat === 'sta' && AILS.has(m.ail) && !NO_AIL.has(id)) return { n: m.name, type: m.type, cat: 'E', pow: 0, acc: m.acc || 0, pp: m.pp || 20, ex: extra(id, m) };
  if (STAT_DROP[id]) return { n: m.name, type: m.type, cat: 'E', pow: 0, acc: m.acc || 100, pp: m.pp || 20, ex: { stat: STAT_DROP[id] } };
  return null;
}
export function species2d(dex) {
  const s = DEX[dex]; if (!s) return null;
  const learn = []; for (const [l, id] of s.learn || []) { const v = move2d(id); if (v) learn.push([l, v]); }
  return { name: s.name, types: s.types.slice(), stats: ['pv', 'atk', 'def', 'spa', 'spd', 'spe'].map(k => s.stats[k]), rate: s.catch || 45, exp: s.exp || 60, learn, evo: (s.evo || []).filter(e => DEX[e.to]).map(e => ({ ...e })) };
}
