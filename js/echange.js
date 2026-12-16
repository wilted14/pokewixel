/* =====================================================================
   LES ÉCHANGES DE POKÉMON ENTRE AMIS (PokeWixel, demande du 2026-12-16)
   Deux joueurs tapent le même code : ils se retrouvent dans un « salon ». Chaque jeu répète sans arrêt son état complet (ce qu'il propose, ce qu'il accepte) ;
   un message perdu, en double ou en retard ne change donc rien.
   Le voyage : deux ou trois relais publics et gratuits (MQTT, sans compte), tous à la fois ; un seul suffit. Tout est chiffré par coffre.js : le relais ne voit que du bruit.

   L'échange, sans perte possible :
     1. chacun propose (offre.k : un numéro tiré au hasard, jamais réutilisé), puis accepte : ok = les deux numéros réunis (tx) ;
     2. quand les deux ok sont pareils, chacun NOTE l'échange dans sa sauvegarde (engage), puis le dit ;
     3. qui est engagé et apprend que l'autre l'est aussi conclut : il enlève le sien et reçoit l'autre dans la MÊME sauvegarde. Personne ne peut perdre son Pokémon sans recevoir l'autre.
   Coupure entre 2 et 3 : l'échange noté reprend plus tard avec le même code. Si l'autre dit, plus tard, qu'il n'est ni d'accord, ni engagé, ni servi, il est annulé et chacun garde le sien.
   Essai : node outils/essai-echange.mjs
   ===================================================================== */
export const LETTRES = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // sans I, O, 0 ni 1 : on les confond
const RELAIS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const hasard = n => { const b = new Uint8Array(n); try { crypto.getRandomValues(b); } catch (e) { for (let i = 0; i < n; i++) b[i] = Math.random() * 256; } return [...b].map(v => LETTRES[v & 31]).join(''); };
export const nouveauCode = () => hasard(6);
export const lisCode = t => { const c = String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/[01IO]/g, ''); return c.length === 6 ? c : null; };

/* ---------- le salon : la règle du jeu, sans rien savoir du réseau (donc facile à malmener dans les essais) ---------- */
export function creeSalon({ moi, garde, crochets, envoie, maintenant = Date.now, reprise = null }) {
  const sid = hasard(8), M = { offre: null, ok: null, sien: null, engage: null }, L = { seq: 0, ami: null, plein: 0, parti: 0, fini: 0, annule: 0 };
  let depart = maintenant(), sale = false, dernier = 0;
  if (reprise) { M.engage = reprise.tx; M.sien = reprise.s; M.vers = reprise.vers; }
  // un accord défait change TOUJOURS le numéro de l'offre : l'ancien ne doit plus jamais pouvoir servir (sinon un Pokémon pourrait être doublé)
  const lache = () => { if ((M.ok || M.engage) && M.offre) M.offre = { k: hasard(8), s: M.offre.s }; M.engage = M.ok = M.sien = null; };
  const faits = () => garde.faits(), clair = o => o && typeof o.k === 'string' && o.s && typeof o.s === 'object' ? { k: o.k.slice(0, 12), s: o.s } : null;
  const etat = () => ({ v: 1, ob: 1, sid, pid: moi.pid, d: depart, n: ++L.seq, nom: moi.nom, skin: moi.skin, cap: moi.cap, avec: L.ami ? L.ami.sid : null, offre: M.offre, ok: M.ok, engage: M.engage, fait: faits() });
  const dis = () => { sale = false; dernier = maintenant(); envoie(etat()); };
  const tx = () => M.offre && L.ami && L.ami.offre ? [M.offre.k, L.ami.offre.k].sort().join('+') : null;
  const avance = () => { const A = L.ami; if (!A) return;
    if (M.engage) { const T = M.engage;
      if (A.engage === T || A.fait.includes(T)) { const s = M.sien; M.engage = M.ok = M.offre = M.sien = null; crochets.conclut(T, s, A); A.offre = null; L.fini++; dis(); }
      else if (A.ok !== T && A.apres) { lache(); crochets.annule(T); L.annule++; dis(); }   // il a changé d'avis, ou redémarré sans avoir rien noté : il n'engagera plus jamais ce numéro-là
      return; }
    const T = tx(); if (M.ok && M.ok !== T) { lache(); dis(); }
    if (M.ok && A.ok === M.ok) { M.vers = [A.d, A.n]; if (!crochets.engage(T, M.sien, A, M.vers)) { lache(); dis(); return; } M.engage = T; A.apres = false; dis(); avance(); } };
  return { sid, M, L, tx,
    recoit(m, vieux) { if (!m || m.v !== 1 || m.sid === sid || typeof m.sid !== 'string') return; const t = maintenant(), A = L.ami;
      if (reprise && m.pid !== reprise.pid) return;
      if (m.bye) { if (A && A.sid === m.sid && !M.engage) { L.ami = null; L.parti = t; lache(); } return; }
      if (!A || A.sid !== m.sid) { if (vieux && !reprise) return;   // l'état gardé par le relais d'un joueur absent : ne sert qu'à reprendre un échange
        const meme = A && A.pid === m.pid && m.d > A.d; if (A && !meme && (M.engage || t - A.vu < 20000)) return; if (A && meme && m.d < A.d) return;
        if (!reprise && m.avec && m.avec !== sid && !meme) { L.plein = t; return; }
        if (M.ok && !M.engage) lache();
        L.ami = { sid: m.sid, pid: m.pid, d: m.d, n: 0, vu: vieux ? 0 : t, offre: null, ok: null, engage: null, fait: [], apres: false }; L.plein = 0; L.parti = 0; sale = true; }
      const B = L.ami; if (!vieux) B.vu = t; if (m.n <= B.n) return; B.n = m.n;
      B.nom = String(m.nom || 'Ami'); B.skin = m.skin; B.cap = m.cap | 0; B.ob = m.ob ? 1 : 0;   /* ob : ce jeu-là sait recevoir un objet avec le Pokémon (depuis le 2026-12-16) ; un vieux jeu encore ouvert le perdrait */ B.avec = m.avec; if (!M.engage && B.avec && B.avec !== sid) { L.ami = null; L.plein = t; lache(); return; }   /* il échange déjà avec quelqu'un d'autre */ B.fait = Array.isArray(m.fait) ? m.fait.filter(q => typeof q === 'string').slice(-12) : []; B.ok = m.ok || null; B.engage = m.engage || null;
      const o = clair(m.offre), F = faits(); if (!o || F.some(q => q.split('+').includes(o.k))) B.offre = null; else if (!B.offre || B.offre.k !== o.k) { const s = crochets.verifie(o.s); B.offre = s ? { k: o.k, s } : null; B.faux = !s; }
      /* « apres » : cet état-là est plus récent que son accord (M.vers, gardé avec l'échange) et n'en parle plus. Un vieux message en retard ne doit surtout pas annuler */
      if (M.engage) B.apres = B.ok !== M.engage && B.engage !== M.engage && !B.fait.includes(M.engage) && !vieux && (B.d > M.vers[0] || B.d === M.vers[0] && B.n > M.vers[1]);
      if (B.fait.length) garde.recu(B.fait); avance(); },
    offre(s) { if (M.engage) return false; M.offre = s ? { k: hasard(8), s } : null; M.ok = M.sien = null; dis(); return true; },
    accepte() { const T = tx(); if (M.engage || !T) return false; M.ok = T; M.sien = L.ami.offre.s; dis(); avance(); return true; },
    retire() { if (M.engage) return false; lache(); dis(); return true; },
    abandonne() { if (!M.engage) return false; const T = M.engage; M.engage = M.ok = M.offre = M.sien = null; crochets.annule(T); dis(); return true; },
    bat() { const t = maintenant(); if (sale || t - dernier >= (M.engage ? 700 : 1500)) dis(); },
    adieu() { envoie({ v: 1, sid, pid: moi.pid, d: depart, n: ++L.seq, bye: 1 }); } };
}

/* ---------- le réseau : un tout petit client MQTT 3.1.1 sur WebSocket (se connecter, s'abonner, publier), vers tous les relais à la fois ---------- */
const te = new TextEncoder(), td = new TextDecoder(), mot = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
const paquet = (h, b) => { const l = []; let n = b.length; do { const d = n & 127; n >>= 7; l.push(n ? d | 128 : d); } while (n); const r = new Uint8Array(1 + l.length + b.length); r[0] = h; r.set(l, 1); r.set(b, 1 + l.length); return r; };
export function ouvreRelais(base, recoit, { urls = RELAIS, WS = globalThis.WebSocket } = {}) {
  const P = urls.map(u => ({ u, w: null, pret: false, essais: 0, t: 0 })); let fini = false, dernier = null;
  const lance = p => { if (fini || p.w) return; let w; try { w = new WS(p.u, 'mqtt'); } catch (e) { p.essais++; p.t = Date.now(); return; } p.w = w; p.pret = false; p.ne = Date.now(); w.binaryType = 'arraybuffer';
    const mort = () => { if (p.w !== w) return; p.w = null; p.pret = false; p.essais++; p.t = Date.now(); };
    w.onopen = () => { try { w.send(paquet(0x10, [...mot('MQTT'), 4, 2, 0, 45, ...mot('pw' + hasard(14))])); } catch (e) { } }; w.onclose = w.onerror = mort;
    w.onmessage = e => { const b = new Uint8Array(e.data); let i = 0; p.vu = Date.now();
      while (i < b.length) { const h = b[i++]; let n = 0, s = 0, c; do { c = b[i++]; n |= (c & 127) << s; s += 7; } while (c & 128); const q = b.subarray(i, i + n); i += n; const k = h >> 4;
        if (k === 2) { if (q[1]) { try { w.close(); } catch (er) { } return; } p.pret = true; p.essais = 0; w.send(paquet(0x82, [0, 1, ...mot(base + '/+'), 0])); if (dernier) publie(p, dernier); }
        else if (k === 3) { const l = q[0] << 8 | q[1]; if (q.length > 2 + l && q.length < 9000) recoit(td.decode(q.subarray(2 + l)), !!(h & 1)); } } }; };
  const publie = (p, [s, t]) => { try { if (p.pret && p.w.readyState === 1 && p.w.bufferedAmount < 60000) p.w.send(paquet(0x31, [...mot(base + '/' + s), ...te.encode(t)])); } catch (e) { } };   // 0x31 : le relais garde le dernier état (quand il sait le faire) pour un ami absent
  const veille = setInterval(() => { const t = Date.now(); for (const p of P) { if (!p.w) { if (t - p.t > Math.min(15000, 1000 * 2 ** p.essais)) lance(p); } else if (p.pret) { if (t - (p.ping || 0) > 15000) { p.ping = t; try { p.w.send(new Uint8Array([0xC0, 0])); } catch (e) { } } if (t - p.vu > 40000) coupe(p); } else if (t - p.ne > 12000) coupe(p); } }, 1000);
  const coupe = p => { const w = p.w; p.w = null; p.pret = false; p.essais++; p.t = Date.now(); try { w && w.close(); } catch (e) { } };
  // le téléphone revient d'une autre application (on est allé envoyer le code) : on vérifie tout de suite
  const revient = () => { if (typeof document !== 'undefined' && document.hidden) return; for (const p of P) { if (p.w && p.w.readyState > 1) coupe(p); if (!p.w) { p.essais = 0; p.t = 0; lance(p); } else p.ping = 0; } };
  if (typeof document !== 'undefined') { document.addEventListener('visibilitychange', revient); addEventListener('online', revient); }
  P.forEach(lance);
  return { prets: () => P.filter(p => p.pret).length, perdu: () => P.every(p => !p.pret && p.essais > 1), publie(s, t) { dernier = [s, t]; P.forEach(p => publie(p, dernier)); }, vide(s) { dernier = null; P.forEach(p => publie(p, [s, ''])); },
    ferme() { fini = true; clearInterval(veille); if (typeof document !== 'undefined') { document.removeEventListener('visibilitychange', revient); removeEventListener('online', revient); } for (const p of P) { try { p.w && p.pret && p.w.send(new Uint8Array([0xE0, 0])); p.w && p.w.close(); } catch (e) { } p.w = null; } } };
}

/* ---------- les deux ensemble : ce que le jeu utilise. « coffre » : { ferme, ouvre, sujet } de coffre.js ---------- */
export const ouvreSalon = coffre => (code, o) => {
  const base = 'pw1/' + coffre.sujet(code), tete = 'E1|' + code + '|', tampon = new Map(); let R = null;   // tampon : le dernier message reçu de chacun pendant que le jeu est occupé (un combat, un dialogue) ; lu dès qu'il est libre
  const S = creeSalon({ ...o, envoie: m => R && R.publie(S ? S.sid : '', coffre.ferme(tete + JSON.stringify(m))) });
  R = ouvreRelais(base, (t, vieux) => { const q = t && coffre.ouvre(t); if (!q || !q.startsWith(tete)) return; let m = null; try { m = JSON.parse(q.slice(tete.length)); } catch (e) { return; } if (o.libre && !o.libre()) tampon.set(m.sid, [m, vieux]); else { tampon.delete(m.sid); S.recoit(m, vieux); } }, o.reseau || {});
  const bat = setInterval(() => { if (tampon.size && (!o.libre || o.libre())) { const L = [...tampon.values()]; tampon.clear(); for (const [m, v] of L) S.recoit(m, v); } S.bat(); }, 350); let clos = false;
  return { code, S, get relais() { return R.prets(); }, get perdu() { return R.perdu(); },
    /* « laisse » : un échange vient d'être conclu et l'ami ne l'a peut-être pas encore su : on reste à l'écoute un moment, sans rien montrer */
    quitte(laisse) { if (clos) return; clos = true; const fin = () => { clearInterval(bat); if (!S.M.engage && !laisse) R.vide(S.sid); setTimeout(() => R.ferme(), 400); }; if (laisse) setTimeout(fin, 25000); else { if (!S.M.engage) S.adieu(); setTimeout(fin, 250); } } }; };
