// L'échange de Pokémon entre amis, côté jeu (demandé le 2026-12-16) : les écrans, et ce qui entre ou sort de l'équipe. Le réseau et la règle « jamais de perte » : js/echange.js. Gédéon et l'étage : etage.js, decor-etage.js.
// Acquis : F.ech { pid : ma carte d'échangeur · f : les derniers échanges finis · n : combien · nom : mon dernier ami · p : un échange commencé et pas fini { tx, s, vers, pid, nom, code, mien, ou, suivi } }
// Un échange commencé met mon Pokémon DANS p (il n'est plus dans l'équipe) : il ne peut ni se perdre, ni être donné deux fois. Il finit tout seul, même plus tard, même après avoir fermé le jeu (fond).
'use strict';
C.vEchange = (/v=(\d+)/.exec((document.currentScript || {}).src || '') || [0, Date.now()])[1];   // le même numéro de version que le jeu, pour charger js/echange.js sans vieille copie
C.EchangeInit = () => {
  const K = C.outilsCB, { R, P, text, ctext, rbox, frame, listRows, notes, pill, star, sk, genreIc, hiSprite, sprite, ok, sfx, wrap, ITEM, MOVES, LET, IN, pick } = K, F = C.flags, { sin, cos, PI, min, max, round } = Math, W = C.W, H = C.H, team = C.team, pc = C.pc;
  const V = C.vEchange, SIGNES = new Set([...LET.join(''), ' ']), propre = (t, n) => [...String(t || '')].filter(q => SIGNES.has(q)).join('').replace(/ +/g, ' ').trim().slice(0, n);
  const D = () => { const d = F.ech || (F.ech = {}); if (!d.pid) d.pid = Array.from({ length: 10 }, () => 'abcdefghjkmnpqrstuvwxyz'[Math.random() * 23 | 0]).join(''); d.f = d.f || []; return d; };
  const ser = m => C.snapshot1(m), debout = sans => team.some(q => q !== sans && q.hp > 0);

  /* ---------- un Pokémon venu d'ailleurs : on ne garde que ce qu'on connaît, et on le refait entièrement ---------- */
  const ent = (v, a, b, d) => Number.isFinite(+v) ? max(a, min(b, Math.trunc(+v))) : d;
  const donnable = id => { const it = Object.prototype.hasOwnProperty.call(ITEM, id) && ITEM[id]; return !!it && !it.key && !it.tm; };   // tout, sauf les objets d'histoire et les CT (infinies)
  function verifie(s) {
    try {
      if (!s || typeof s !== 'object') return null; const dex = ent(s.dex, 0, 1027, 0), lv = ent(s.lv, 1, 100, 0); if (!dex || !lv || dex !== s.dex || !C.BR || !C.BR.species(dex)) return null; K.spec(dex);
      const sh = s.shiny === 2 ? 2 : !!s.shiny, mv = [], vu = new Set();
      for (const q of Array.isArray(s.moves) ? s.moves.slice(0, 4) : []) { const n = String(q && q[0]), M = MOVES[n]; if (M && !vu.has(n)) { vu.add(n); mv.push([n, ent(q[1], 0, M[4], M[4])]); } }
      if (!mv.length) return null;
      const obj = s.item == null ? null : String(s.item); if (obj && !donnable(obj)) return null;   // un objet inconnu ici : on refuse l'échange, plutôt que de le perdre
      const T = K.talents(dex), o = { dex, shiny: sh, nick: propre(s.nick, 10) || null, lv, exp: ent(s.exp, lv ** 3, (lv + 1) ** 3 - 1, lv ** 3), hp: ent(s.hp, 0, 9999, 1), moves: mv, ab: T.includes(s.ab) ? s.ab : null, item: obj, st: K.STA[s.st] ? s.st : null, tox: s.tox ? 1 : 0, zz: ent(s.zz, 0, 5, 0), na: ent(s.na, 0, 24, 0), gn: s.gn === 'M' || s.gn === 'F' ? s.gn : 0 };
      if (s.sx && !sh) o.sx = 1;
      if (sh === 2 && s.tu) { o.tu = ent(s.tu, 1, (1 << 14) - 1, 1); o.te = ent(s.te, 0, 13, 0); if (s.pg) o.pg = ent(s.pg, 1, 2, 1); if (s.ne === 11 || s.ne === 12) o.ne = s.ne; }
      return o;
    } catch (e) { return null; }
  }

  /* ---------- le lien avec l'ami : un seul à la fois ---------- */
  let LIEN = null, MODS = null;
  const charge = () => MODS || (MODS = Promise.all([import('../js/echange.js?v=' + V), import('../js/coffre.js?v=' + V)]).catch(e => { MODS = null; throw e; }));
  const range = (m, ou) => { if (ou >= 0 && team.length < 6) team.splice(min(ou, team.length), 0, m); else pc.push(m); };
  /* l'objet voyage avec le Pokémon (demande du 2026-12-16) : celui qu'il tient, ou un objet du Sac qu'on joint (L.joint). Il est dans s.item, donc protégé par la même règle que le Pokémon.
     Reçu : il le tient s'il peut ; sinon (Master Ball, ou un autre de l'équipe tient déjà le même), l'objet va dans le Sac. */
  const ote = id => { const b = C.bag.find(q => q.id === id); if (!b || b.q < 1) return false; if (--b.q <= 0) C.bag.splice(C.bag.indexOf(b), 1); return true; };
  const confie = (s, ou) => { const m = K.load({ ...s, item: null }), id = s.item && ITEM[s.item] ? s.item : null, pris = id && ou >= 0 && team.length < 6 && team.some(q => q.item === id), sac = !!id && (!ITEM[id].hold || pris); if (id) { if (sac) K.give(id); else m.item = id; } K.ab(m); return [m, id && { id, n: ITEM[id].n, sac }]; };
  const paquet = L => { const A = ami(L), o = ser(L.mien); o.item = A && A.ob ? L.mien.item || L.joint || null : null; return o; };
  const maj = () => { if (C.onOrder) C.onOrder(); else C.persist(); };
  const crochets = L => ({
    verifie,
    engage(tx, s, A, vers) {
      const m = L.mien, d = D(), i = team.indexOf(m), j = i < 0 ? pc.indexOf(m) : -1; if (d.p || (i < 0 && j < 0) || (i >= 0 && !debout(m))) return false;
      const of = L.s && L.s.S.M.offre, part = of && of.s.item || null, it = m.item, sac = part && part !== it, suivi = C.follow === m; if (part && !A.ob || sac && (it || !ote(part))) return false;
      const reste = part ? null : it; if (reste) m.item = null;   // son jeu est trop vieux pour recevoir l'objet : il reste chez moi
      d.p = { tx, s, vers, pid: A.pid, nom: propre(A.nom, 10) || 'Ami', code: L.code, mien: ser(m), ou: i, suivi: suivi ? 1 : 0, ...(sac ? { sac: part } : {}) };
      if (i >= 0) team.splice(i, 1); else pc.splice(j, 1); if (suivi) C.follow = null; if (reste) K.give(reste);
      if (C.persist()) return true;
      // rien n'a pu s'écrire : on remet tout comme avant
      d.p = null; if (reste) { ote(reste); m.item = reste; } if (sac) K.give(part); if (i >= 0) team.splice(i, 0, m); else pc.splice(j, 0, m); if (suivi) C.follow = m; L.note = 'Sauvegarde pleine : échange annulé.'; return false;
    },
    conclut(tx) {
      const d = D(), p = d.p; if (!p) return; const [m, obj] = confie(p.s, p.ou); range(m, p.ou); if (p.suivi && team.includes(m)) C.follow = m;
      d.f = d.f.concat(tx).slice(-12); d.n = (d.n | 0) + 1; d.nom = p.nom; d.p = null; K.shMark(m.dex, m.shiny === 2 ? 2 : m.shiny ? 1 : 0); K.dexMark(m.dex, 2); maj(); L.mien = L.joint = null;
      L.ev.push({ recu: m, obj, donne: K.load(p.mien), nom: p.nom, boite: !team.includes(m) });
    },
    annule() { const d = D(), p = d.p; if (!p) return; const [m] = confie(p.mien, p.ou); if (p.sac) K.give(p.sac); range(m, p.ou); if (p.suivi && team.includes(m)) C.follow = m; d.p = null; maj(); L.mien = m; L.ev.push({ rendu: m, nom: p.nom }); }
  });
  function ouvre(code, reprise) {
    if (LIEN) ferme(); const L = LIEN = { code, ev: [], etat: 'charge', t0: performance.now(), mien: null, reprise: !!reprise, note: null }, d = D();
    const libre = () => { const s = K.B && K.B.screen; return K.actif ? !!s && s.kind === 'ech' : C.libreJeu(); };
    charge().then(([E, X]) => {
      if (LIEN !== L) return; if (!L.code) L.code = E.nouveauCode();
      L.s = E.ouvreSalon(X)(L.code, { moi: { pid: d.pid, nom: C.heroName || 'Ami', skin: 0, get cap() { return C.capLv(); } }, garde: { faits: () => D().f, recu() { } }, crochets: crochets(L), reprise: reprise || null, libre }); L.etat = 'ouvert';
    }).catch(e => { console.error(e); if (LIEN === L) L.etat = 'panne'; });
    return L;
  }
  function ferme(laisse) { const L = LIEN; LIEN = null; if (L && L.s) L.s.quitte(laisse); }
  const ami = L => L && L.s && L.s.S.L.ami, absent = A => !A || Date.now() - A.vu > 10000;

  /* ---------- l'échange coupé : il se finit tout seul pendant qu'on se promène (jeu.js, à chaque image libre) ---------- */
  let attente = 0;
  C.echange = {
    D, get lien() { return LIEN; }, ouvre, ferme, verifie,
    fond() {
      const d = F.ech; if (!C.seul) return false;
      if (LIEN && LIEN.ev.length) {
        const e = LIEN.ev.shift(); if (!LIEN.ev.length) ferme(!!e.recu);
        if (e.recu) { sfx(e.recu.shiny ? 'shiny' : 'grand'); K.cry(e.recu.dex); C.ditJeu(['(Une Poké Ball arrive en glissant. Elle est tiède. Elle sent le fromage.)', 'Ton échange avec ' + e.nom + ' est fini ! ' + e.recu.name + (e.boite ? ' t\'attend dans ta Boîte PC.' : ' rejoint ton équipe.'), ...(e.obj ? [e.obj.n + (e.obj.sac ? ' : c\'est dans ton Sac.' : ' : il l\'a apporté avec lui !')] : [])], null); }
        else C.ditJeu(['L\'échange avec ' + e.nom + ' n\'a pas pu se finir.', e.rendu.name + ' est revenu chez toi. Il n\'a même pas eu peur. Enfin, il dit ça.'], null);
        return true;
      }
      if (d && d.p && !LIEN && ++attente > 180) { attente = 0; ouvre(d.p.code, d.p); }
      return false;
    }
  };

  /* ================= les écrans ================= */
  const ciel = titre => {
    const g = K.g; R(g, 0, 0, W, H, '#2c5ca4'); for (let y = 0; y < H; y += 4) R(g, 0, y, W, 2, '#3064ae');
    for (let i = 0; i < 26; i++) { const u = (K.t * 0.05 + i * 0.137) % 1; g.globalAlpha = sin(u * PI) * 0.35; R(g, (i * 53) % 320, 180 - u * 170, 2, 2, i & 1 ? '#8cc4ff' : '#ffffff'); } g.globalAlpha = 1;
    R(g, 0, 0, W, 16, '#2c6fd0'); R(g, 0, 0, W, 1, '#8dcdfb'); R(g, 0, 8, W, 7, '#3f8fe8'); R(g, 0, 15, W, 1, '#16306e'); ctext(titre, 0, 0, W, 16, '#ffffff', '#16306e');
  };
  const bouton = (s, t, x, y, w, i, gris, vert) => { const on = s.sel === i, g = K.g; rbox(x, y, w, 17, on ? '#c98a10' : '#16306e'); rbox(x + 1, y + 1, w - 2, 15, on ? '#f8d038' : gris ? '#8094b8' : vert ? '#4cae58' : '#3f8fe8'); ctext(t, x, y, w, 17, on ? '#7a4a00' : gris ? '#d0dcf0' : '#ffffff', on ? null : '#16306e'); K.hits.push([x, y, w, 17, i]); };
  const boutons = (s, B, y) => { const w = B.reduce((a, b) => a + b.t.length * 8 + 14, 0), e = min(10, Math.floor((304 - w) / max(1, B.length - 1))); let x = round((W - w - e * (B.length - 1)) / 2); B.forEach((b, i) => { const l = b.t.length * 8 + 14; bouton(s, b.t, x, y, l, i, b.gris, b.vert); x += l + e; }); };
  const bande = (L, y, chaud) => { const h = L.length * 12 + 7; rbox(8, y, 304, h, '#27254a'); rbox(9, y + 1, 302, h - 2, chaud ? '#fff3c4' : '#f4f8ff'); L.forEach((l, i) => ctext(l, 9, y + 3 + i * 12, 302, 13, chaud ? '#8a5a00' : '#303850')); };

  /* le code : 32 grosses touches, sans I, O, 0 ni 1. On peut aussi le taper ou le coller. */
  const CL = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', CN = 8;
  function* codeScreen() {
    const s = { kind: 'ech', t: '', sel: 0, back: true, dessine: drawCode,
      move(d) { let r = this.sel >= 32 ? 4 : this.sel >> 3, c = this.sel >= 32 ? this.sel - 32 : this.sel & 7; const n = r === 4 ? 3 : CN; if (d === 1) c = (c + n - 1) % n; else if (d === 2) c = (c + 1) % n; else { const q = (r + (d === 0 ? 1 : 4)) % 5; if (q === 4) c = min(2, c / 8 * 3 | 0); else if (r === 4) c = min(7, round((c + 0.5) / 3 * 8)); r = q; } this.sel = r * 8 + c; sfx('tick'); },
      met(q) { if (this.t.length >= 6) return sfx('bump'); this.t += q; this.note = null; sfx('pop'); if (this.t.length === 6) this.sel = 34; } };
    const ote = () => { if (s.t) { s.t = s.t.slice(0, -1); sfx('tick'); } }, la = () => K.B && K.B.screen === s;
    const kb = e => { if (!la() || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Backspace') ote(); else if (e.key.length === 1 && /[a-z0-9]/i.test(e.key)) { const q = e.key.toUpperCase(); if (CL.includes(q)) s.met(q); else { s.note = 'Jamais de I, O, 0 ni 1 dans un code.'; sfx('bump'); } } else return; e.preventDefault(); e.stopImmediatePropagation(); };
    const colle = e => { if (!la()) return; const t = String(e.clipboardData && e.clipboardData.getData('text') || '').toUpperCase(); s.t = [...t].filter(q => CL.includes(q)).slice(0, 6).join(''); if (s.t.length === 6) s.sel = 34; sfx('pop'); e.preventDefault(); };
    addEventListener('keydown', kb, true); addEventListener('paste', colle, true);
    try { for (;;) { const i = yield* pick(s, 'screen'); if (i < 0 || i === 33) return null; if (i < 32) { s.met(CL[i]); continue; } if (i === 32) { ote(); continue; } if (s.t.length === 6) return s.t; s.note = 'Il faut les six signes du code.'; sfx('bump'); } }
    finally { removeEventListener('keydown', kb, true); removeEventListener('paste', colle, true); }
  }
  function cases(t, y, plein) { const g = K.g; for (let i = 0; i < 6; i++) { const x = 73 + i * 30, on = !plein && i === min(5, t.length); rbox(x, y, 26, 30, on ? '#f8d038' : '#27254a'); rbox(x + 1, y + 1, 24, 28, '#fdf9ee'); if (t[i]) { g.save(); g.translate(x + 5, y + 3); g.scale(2, 2); text(g, t[i], 0, 0, plein ? '#2456b0' : '#303850'); g.restore(); } else if (on && sin(K.t * 6) > 0) R(g, x + 6, y + 22, 14, 2, '#e8643c'); } }
  function drawCode(s) {
    ciel('LE CODE DE TON AMI'); cases(s.t, 22);
    for (let k = 0; k < 32; k++) { const x = 26 + (k & 7) * 34, y = 58 + (k >> 3) * 20, on = s.sel === k; rbox(x, y, 31, 18, on ? '#c98a10' : '#27356b'); rbox(x + 1, y + 1, 29, 16, on ? '#f8d038' : (k >> 3) & 1 ? '#f4eedc' : '#fdf9ee'); ctext(CL[k], x, y, 31, 18, on ? '#7a4a00' : '#303850'); K.hits.push([x, y, 31, 18, k]); }
    ctext(s.note || 'Six signes, donnés par ton ami.', 0, 139, W, 14, s.note ? '#fff3c4' : '#cfe6ff', '#16306e'); ['Effacer', 'Retour', 'Entrer'].forEach((t, i) => bouton(s, t, 26 + i * 92, 157, 84, 32 + i, i === 2 && s.t.length < 6, i === 2));
  }

  /* choisir ce qu'on propose : l'équipe d'abord (trait vert), puis la Boîte. Gauche / droite : cinq lignes d'un coup. */
  function* choix(L) {
    const A = () => team.concat(pc), s = { kind: 'ech', sel: 0, top: 0, back: true, dessine: drawChoix, A, L, move(d) { const n = A().length + 1; if (d === 3) this.sel = (this.sel + n - 1) % n; else if (d === 0) this.sel = (this.sel + 1) % n; else this.sel = max(0, min(n - 1, this.sel + (d === 2 ? 5 : -5))); } };
    for (;;) { const i = yield* pick(s, 'screen'); if (i < 0 || i >= A().length) return null; const m = A()[i]; if (i < team.length && !debout(m)) { s.note = 'Garde un Pokémon en forme avec toi.'; sfx('bump'); continue; } return m; }
  }
  /* joindre un objet du Sac à un Pokémon qui ne tient rien (une Master Ball, une Méga-Gemme...) */
  function* joint(m) {
    const A = C.bag.filter(b => b.q > 0 && donnable(b.id)); if (!A.length) return null;
    const s = { kind: 'ech', sel: 0, top: 0, back: true, dessine: drawJoint, A, m, move(d) { const n = A.length + 1; if (d === 3) this.sel = (this.sel + n - 1) % n; else if (d === 0) this.sel = (this.sel + 1) % n; else this.sel = max(0, min(n - 1, this.sel + (d === 2 ? 5 : -5))); } };
    const i = yield* pick(s, 'screen'); return i > 0 ? A[i - 1].id : null;
  }
  function drawJoint(s) {
    const g = K.g; ciel(''); frame('Avec un objet ?', null);
    listRows(s, s.A.length + 1, (i, y, on) => { const c = on ? '#8a5a00' : '#303850'; if (!i) return text(g, 'Sans objet', 64, y + 3, c); const b = s.A[i - 1], q = 'x' + b.q; if (ITEM[b.id].ic) g.drawImage(ITEM[b.id].ic, 44, y + 1); text(g, ITEM[b.id].n, 64, y + 3, c); text(g, q, 262 - q.length * 8, y + 3, '#2c4a9a'); });
    notes(s.sel ? ['Il part avec ' + s.m.name + ',', 'et il ne revient pas !'] : [s.m.name + ' part', 'les mains vides.']);
  }
  function drawChoix(s) {
    const g = K.g, A = s.A(), ca = ami(s.L) && ami(s.L).cap; ciel(''); frame('Que proposer ?', null);
    listRows(s, A.length + 1, (i, y, on) => { if (i === A.length) { text(g, 'Retour', 46, y + 3, on ? '#8a5a00' : '#303850'); return; } const m = A[i], ic = C.petite(m.dex, C.vue(m)); if (ok(ic)) g.drawImage(ic, 44, y - 11); if (i < team.length) R(g, 41, y + 1, 3, 17, '#3fbf6a'); text(g, m.name, 86, y + 3, on ? '#8a5a00' : '#303850'); if (m.shiny) star(88 + m.name.length * 8, y + 6, sk(m)); const lv = 'N.' + m.lv; text(g, lv, 262 - lv.length * 8, y + 3, ca && m.lv > ca ? '#c8202c' : '#2c4a9a'); genreIc(262 - lv.length * 8 - 9, y + 4, m.g); });
    const m = A[s.sel]; notes(s.note ? wrap(s.note, 28) : !m ? ['Revenir à la table.'] : ca && m.lv > ca ? ['Trop fort pour ton ami :', 'niveau ' + ca + ' au maximum.'] : m.item ? ami(s.L) && !ami(s.L).ob ? ['Ton ami a un vieux jeu :', 'tu gardes l\'objet.'] : ['Son objet part avec lui :', ITEM[m.item].n] : [s.sel < team.length ? 'Il est dans ton équipe.' : 'Il est dans ta Boîte.', 'Valide pour le proposer.'], !!s.note);
  }

  /* voir de près ce que l'ami propose */
  function* loupe(m, nom, obj) { yield* pick({ kind: 'ech', sel: 0, back: true, m, nom, obj, dessine: drawLoupe, move() { } }, 'screen'); }
  function drawLoupe(s) {
    const g = K.g, m = s.m, l = 'N.' + m.lv, N = K.NAT[m.nat | 0], T = K.tname(m.ab || K.ab(m)) || ''; ciel('PROPOSÉ PAR ' + s.nom.toUpperCase());
    rbox(8, 22, 128, 128, '#27254a'); rbox(9, 23, 126, 126, '#f4f8ff'); hiSprite(sprite(m.dex, false, C.vue(m)), 16, 30, 112, 88, sin(K.t * 3) > 0.6 ? 1 : 0); ctext(m.name, 8, 121, 128, 13, '#303850'); ctext(l, 8, 134, 128, 13, '#2c4a9a'); genreIc(72 + l.length * 4 + 5, 136, m.g); if (m.shiny) star(14, 28, sk(m));
    rbox(142, 22, 170, 128, '#27254a'); rbox(143, 23, 168, 126, '#fdf9ee'); m.types.forEach((t, i) => pill(t, 148 + i * 78, 28)); text(g, 'Nature', 149, 47, '#8a94b0'); text(g, String(Array.isArray(N) ? N[0] : N), 205, 47, '#303850'); text(g, 'Talent', 149, 59, '#8a94b0'); text(g, T.slice(0, 13), 205, 59, '#6a3ab8'); if (s.obj) { R(g, 147, 72, 161, 15, '#fff3c4'); if (ITEM[s.obj].ic) g.drawImage(ITEM[s.obj].ic, 148, 72); text(g, ITEM[s.obj].n.slice(0, 17), 167, 74, '#8a5a00'); } else R(g, 148, 75, 158, 1, '#d8ccb0');
    m.moves.forEach((v, i) => text(g, v.n.slice(0, 19), 149, s.obj ? 88 + i * 12 : 79 + i * 14, '#303850')); if (m.stator) text(g, 'Statator : ' + C.statX, 149, s.obj ? 136 : 135, '#1f8a4c'); bouton(s, 'Retour', 122, 157, 76, 0);
  }

  /* la table d'échange */
  const phase = L => { if (!L || L.etat === 'panne') return 'panne'; if (!L.s) return 'charge'; const S = L.s.S; return S.M.engage ? 'engage' : !S.L.ami ? 'attente' : 'table'; };
  const refus = L => { const S = L.s.S, A = S.L.ami, o = S.M.offre, q = A && A.offre; if (!o || !q) return 'pas encore'; if (q.s.lv > C.capLv()) return 'Trop fort pour tes badges : N.' + C.capLv() + ' max.'; if (A.cap && o.s.lv > A.cap) return 'Trop fort pour ses badges : N.' + A.cap + ' max.'; return null; };
  const peutReprendre = L => L.s && L.s.relais > 0 && performance.now() - L.t0 > 12000 && absent(ami(L));
  const actions = (L, ph) => {
    const FIN = { t: 'Partir', k: 'fin' }; if (ph === 'panne') return [{ t: 'Réessayer', k: 're' }, FIN]; if (ph === 'charge') return [FIN]; if (ph === 'attente') return [{ t: 'Copier le code', k: 'copie', vert: 1 }, FIN]; const S = L.s.S, A = S.L.ami;
    if (ph === 'engage') { const B = [{ t: 'Continuer l\'aventure', k: 'laisse', vert: 1 }]; if (L.reprise && peutReprendre(L)) B.push({ t: 'Annuler', k: 'rends' }); return absent(A) ? B : []; }
    if (S.M.ok) return [{ t: 'Attends, j\'annule !', k: 'non' }]; return [{ t: 'Choisir', k: 'choix' }, { t: 'Voir', k: 'voir', gris: !A.offre }, { t: 'Échanger !', k: 'ok', vert: 1, gris: !!refus(L) }, FIN];
  };
  function* salon(L) {
    const s = { kind: 'ech', L, sel: 0, dessine: drawSalon, ph: null, A: [], move(d) { const n = this.A.length; if (n > 1) { this.sel = (this.sel + (d === 1 || d === 3 ? n - 1 : 1)) % n; sfx('tick'); } } }, ecran = () => { K.B.screen = s; }; let sur = false, vuAmi = null, offreA = null; const debut = K.t;
    ecran(); yield;
    for (;;) {
      while (L.ev.length) { const e = L.ev.shift(); if (e.recu) { yield* film(L, e); s.note = 'Merci ! Un autre échange ?'; } else s.note = e.rendu.name + ' est revenu chez toi.'; if (L.reprise) return e.recu ? 'recu' : 'rendu'; s.sel = 0; s.ph = 'fait'; ecran(); }
      const ph = phase(L), A = ami(L), nom = A ? propre(A.nom, 10) || 'Ami' : null;
      if (ph !== s.ph) { if (ph === 'table' && s.ph === 'attente') sfx('grand'); s.note = L.note ? L.note : ph === 'attente' && vuAmi ? vuAmi + ' est parti. Le code marche encore.' : s.ph === 'fait' ? s.note : null; L.note = null; s.ph = ph; s.sel = 0; sur = false; } if (nom) vuAmi = nom;
      const ko = A && A.offre ? A.offre.k : null; if (ko !== offreA) { if (ko && ph === 'table') sfx('pop'); offreA = ko; if (sur !== 'fin') { s.note = null; sur = false; } }
      if (ph === 'table' && L.mien && L.s.S.M.offre && !L.s.S.M.ok && (L.s.S.M.offre.s.item || null) !== paquet(L).item) L.s.S.offre(paquet(L));   // un autre ami est arrivé, avec un jeu plus vieux ou plus récent
      s.A = actions(L, ph); if (s.sel >= s.A.length) s.sel = 0; if (IN.dir != null) { s.move(IN.dir); if (!sur) s.note = null; }
      if (IN.back) { if (ph === 'table' && L.s.S.M.ok) { L.s.S.retire(); sfx('tick'); } else if (ph !== 'engage') { if (sur === 'fin' || ph !== 'table') return 'parti'; sur = 'fin'; s.sel = s.A.length - 1; s.note = 'Partir ? Valide encore.'; sfx('tick'); } }
      else if (IN.act && s.A[s.sel] && K.t - debut > 0.6) {   // un double appui en ouvrant ne doit pas faire « Partir »
        const k = s.A[s.sel].k; if (k !== sur) sur = false; sfx('sel');
        if (k === 'fin') { if (ph !== 'table' || sur) return 'parti'; sur = 'fin'; s.note = 'Partir ? Valide encore.'; }
        else if (k === 're' || k === 'laisse') return k;
        else if (k === 'rends') { if (sur) { L.s.S.abandonne(); sur = false; } else { sur = 'rends'; s.note = 'Tout annuler ? Valide encore.'; } }
        else if (k === 'copie') { let bien = false; try { yield* attends(navigator.clipboard.writeText(L.code).then(() => { bien = true; }, () => { }), 1.5); } catch (e) { } s.note = bien ? 'Copié ! Envoie-le à ton ami.' : 'Recopie-le à la main : ' + L.code; }
        else if (k === 'non') L.s.S.retire();
        else if (k === 'choix') { const m = yield* choix(L); const id = m && !m.item && phase(L) === 'table' && A.ob ? yield* joint(m) : null; if (m && phase(L) === 'table') { L.mien = m; L.joint = id; L.s.S.offre(paquet(L)); s.note = m.item && !A.ob ? 'Son jeu est vieux : l\'objet reste.' : null; sfx('pop'); } ecran(); }
        else if (k === 'voir') { if (A.offre) { const m = K.load(A.offre.s); K.ab(m); K.cry(m.dex); yield* loupe(m, nom, A.offre.s.item); ecran(); } else { s.note = nom + ' n\'a encore rien proposé.'; sfx('bump'); } }
        else if (k === 'ok') { const r = refus(L); s.note = null; if (r) { s.note = r !== 'pas encore' ? r : L.s.S.M.offre ? nom + ' n\'a encore rien proposé.' : 'Choisis d\'abord ton Pokémon.'; sfx('bump'); } else if (team.includes(L.mien) && !debout(L.mien)) { s.note = 'Garde un Pokémon en forme avec toi.'; sfx('bump'); } else if (/^mega:/.test(L.s.S.M.offre.s.item || '') && !sur) { sur = 'ok'; s.note = 'Ta Méga-Gemme part aussi ! Encore ?'; } else { sur = false; L.s.S.accepte(); s.sel = 0; } }
      }
      yield;
    }
  }
  function* attends(p, t) { let fini = false; p.then(() => { fini = true; }); while (!fini && (t -= K.dt) > 0) yield; }
  const points = () => '.'.repeat(1 + (K.t * 2 | 0) % 3).padEnd(3), memo = new WeakMap(), vuDe = s => { let m = memo.get(s); if (!m) { m = K.load(s); memo.set(s, m); } return m; };
  function carte(x, titre, col, m, vide, pret, obj) {
    const g = K.g; rbox(x, 20, 148, 104, pret ? '#f8d038' : '#27254a'); rbox(x + 2, 22, 144, 100, '#f4f8ff'); R(g, x + 2, 23, 144, 13, pret ? '#1f7a44' : col); ctext(titre + (pret ? ' prêt !' : ''), x + 2, 22, 144, 14, '#ffffff', '#27254a'); if (!m) { vide.forEach((l, i) => ctext(l, x, 72 + i * 13 - vide.length * 6, 148, 13, '#8a94b0')); return; }
    const l = 'N.' + m.lv; const o = obj && ITEM[obj], y = o ? -14 : 0; hiSprite(sprite(m.dex, false, C.vue(m)), x + 34, 40, 80, 55 + y, sin(K.t * 3 + x) > 0.6 ? 1 : 0); ctext(m.name, x, 96 + y, 148, 13, '#303850'); if (m.shiny) star(x + 77 + m.name.length * 4, 99 + y, sk(m)); ctext(l, x, 108 + y, 148, 13, '#2c4a9a'); genreIc(x + 77 + l.length * 4, 110 + y, m.g);
    if (o) { const n = o.n.slice(0, 15), w = n.length * 8 + (o.ic ? 18 : 0), X = round(x + 74 - w / 2); R(g, x + 2, 106, 144, 16, '#fff3c4'); if (o.ic) g.drawImage(o.ic, X, 106); text(g, n, X + (o.ic ? 18 : 0), 108, '#8a5a00'); }
  }
  function drawSalon(s) {
    const L = s.L, ph = phase(L); ciel(ph === 'table' || ph === 'engage' ? 'L\'ÉCHANGE' : 'LE SALON D\'ÉCHANGE');
    if (ph === 'table' || ph === 'engage') {
      const S = L.s.S, A = S.L.ami, M = S.M, eng = ph === 'engage', p = D().p, nom = propre(A ? A.nom : p && p.nom, 10) || 'Ami', mien = eng ? p && vuDe(p.mien) : M.offre && vuDe(M.offre.s), sien = eng ? p && vuDe(p.s) : A && A.offre && vuDe(A.offre.s), T = S.tx(), dac = !!(T && A && A.ok === T), r = eng ? null : refus(L), non = r && r !== 'pas encore';
      carte(8, propre(C.heroName, 10) || 'Toi', '#3f6fd8', mien, ['Choisis un', 'Pokémon.'], !!M.ok || eng, eng ? p && (p.sac || p.mien.item) : M.offre && M.offre.s.item); carte(164, nom, '#c8444c', sien, A && A.faux ? ['Je ne connais', 'pas celui-là.'] : ['Il choisit' + points()], dac || eng, eng ? p && p.s.item : A && A.offre && A.offre.s.item); fleches(160, 74, eng);
      const t = s.note ? [s.note] : eng ? absent(A) ? [nom + ' a été coupé. Rien n\'est perdu :', 'l\'échange se finira tout seul.'] : ['Échange en cours' + points()] : absent(A) ? [nom + ' s\'est absenté' + points()] : M.ok ? ['On attend le oui de ' + nom + points()] : non ? [r] : dac ? [nom + ' est d\'accord ! Et toi ?'] : !M.offre ? ['Choisis le Pokémon que tu donnes.'] : !A.offre ? ['On attend le choix de ' + nom + points()] : ['Regarde bien, puis Échanger !'];
      bande(t, t.length > 1 ? 125 : 131, !!s.note || !!non);
    } else {
      const perdu = L.s && L.s.perdu, att = ph === 'attente' && L.s.relais > 0, plein = L.s && L.s.S.L.plein && Date.now() - L.s.S.L.plein < 4000;
      ctext(att ? 'Donne ce code à ton ami :' : 'Connexion' + points(), 0, 26, W, 14, '#ffffff', '#16306e'); cases(L.code || '', 44, true);
      const t = ph === 'panne' || perdu ? ['Internet ne répond pas.', 'Vérifie ta connexion.'] : s.note ? [s.note] : !att ? ['Je cherche la connexion' + points()] : plein ? ['Ce salon est déjà pris.', 'Il faut un autre code.'] : ['Il monte voir Gédéon, choisit', '« J\'ai un code », et le tape.'];
      bande(t, t.length > 1 ? 86 : 92, !!s.note || plein || ph === 'panne' || !!perdu); if (att) ctext('On attend ton ami' + points(), 0, 130, W, 14, '#cfe6ff', '#16306e');
    }
    if (s.A.length) boutons(s, s.A, 157);
  }
  function fleches(x, y, vite) { const g = K.g, o = round(sin(K.t * (vite ? 12 : 4)) * 2); for (const [dy, d, q] of [[-8, 1, '#f08a3c'], [8, -1, '#4cae58']]) { const X = x + o * d, l = (a, b, h, c) => R(g, d > 0 ? X + a : X - a - b, y + dy - (h >> 1), b, h, c); l(-8, 9, 5, '#27254a'); for (let k = 0; k < 7; k++) l(1 + k, 1, 13 - k * 2, '#27254a'); l(-7, 9, 3, q); for (let k = 0; k < 5; k++) l(2 + k, 1, 9 - k * 2, q); } }

  /* le voyage des deux Balls */
  function* film(L, e) {
    const a = e.donne, b = e.recu, s = { kind: 'ech', sel: 0, k: 0, a, b, e, dessine: drawFilm, move() { } }, T = [[0.5, 'pop'], [1.4, 'door'], [4.1, 'pop']]; sprite(b.dex, false, C.vue(b)); K.B.screen = s; yield; let i = 0; K.cry(a.dex);
    while (s.k < 5) { s.k += K.dt; while (i < T.length && s.k >= T[i][0]) sfx(T[i++][1]); yield; }
    s.fin = true; K.cry(b.dex); sfx(b.shiny ? 'shiny' : 'grand'); yield; while (!IN.act && !IN.back) yield; sfx('sel'); yield;
  }
  const bille = (x, y, r, rouge) => { const g = K.g; x = round(x); y = round(y); C.disc(g, x, y, r + 1, '#27254a'); C.disc(g, x, y, r, '#ffffff'); for (let j = -r; j < 0; j++) { const w = Math.floor(Math.sqrt(r * r - j * j)); R(g, x - w, y + j, w * 2 + 1, 1, rouge ? '#e8443c' : '#3f8fe8'); } R(g, x - r, y, r * 2 + 1, 1, '#27254a'); C.disc(g, x, y, 2, '#27254a'); P(g, x, y, '#ffffff'); P(g, x - 3, y - 4, '#ffffff'); };
  function drawFilm(s) {
    const g = K.g, t = s.k, cl = (a, b) => max(0, min(1, (t - a) / (b - a))), e = u => u * u * (3 - 2 * u), Y = 84; ciel(s.fin ? 'ÉCHANGE RÉUSSI !' : 'L\'ÉCHANGE');
    if (s.fin) { rbox(90, 22, 140, 98, '#f8d038'); rbox(92, 24, 136, 94, '#f4f8ff'); for (let i = 0; i < 12; i++) { const an = i / 12 * 2 * PI + K.t * 0.5; for (let q = 12; q < 44; q += 4) R(g, 160 + cos(an) * q * 1.3, 66 + sin(an) * q * 0.9, 3, 2, '#ffe894'); } hiSprite(sprite(s.b.dex, false, C.vue(s.b)), 106, 28, 108, 74, sin(K.t * 4) > 0.5 ? 2 : 0); ctext(s.b.name + '  N.' + s.b.lv, 90, 103, 140, 14, '#303850'); if (s.b.shiny) star(97, 29, sk(s.b)); bande([s.e.nom + ' t\'a donné ' + s.b.name + ' !', s.e.boite ? 'Il t\'attend dans ta Boîte PC.' : 'Il prend la place de ' + s.a.name + '.', ...(s.e.obj ? [s.e.obj.sac ? 'Dans ton Sac : ' + s.e.obj.n : 'Il tient : ' + s.e.obj.n] : [])], s.e.obj ? 121 : 125); if (sin(K.t * 5) > -0.3) ctext('Valide pour continuer', 0, s.e.obj ? 165 : 161, W, 13, '#cfe6ff', '#16306e'); return; }
    for (let i = 0; i < 80; i++) { const u = i / 79, X = 60 + u * 200; for (const d of [-1, 1]) C.disc(g, round(X), round(Y - sin(u * PI) * 44 * d), 4, '#4484d0'); } for (let i = 0; i < 80; i++) { const u = i / 79, X = 60 + u * 200; for (const d of [-1, 1]) R(g, round(X), round(Y - sin(u * PI) * 44 * d) - 1, 3, 2, ((i - (K.t * 20 | 0) * d) % 10 + 10) % 10 < 2 ? '#ffffff' : '#8cc4ff'); }
    const g1 = 1 - cl(0.5, 1), g2 = cl(4.1, 4.8), u = e(cl(1.4, 3.9)), q = round(t > 4.1 ? 9 * (1 - g2) : 9); if (g1 > 0) for (const [x, m] of [[60, s.a], [260, s.b]]) hiSprite(sprite(m.dex, false, C.vue(m)), x - g1 * 35, Y - g1 * 35, g1 * 70, g1 * 70);
    if (t > 0.9 && q >= 2) { const y = sin(u * PI) * 44; bille(60 + u * 200, Y - y, q, true); bille(260 - u * 200, Y + y, q, false); } if (g2 > 0) { const z = e(g2) * 70; for (const [x, m] of [[260, s.a], [60, s.b]]) hiSprite(sprite(m.dex, false, C.vue(m)), x - z / 2, Y - z / 2, z, z); }
    ctext(t < 1.4 ? 'Au revoir, ' + s.a.name + ' !' : t < 4 ? 'Bon voyage !' : 'Bonjour, ' + s.b.name + ' !', 0, 152, W, 14, '#ffffff', '#16306e');
  }

  /* ---------- tout ensemble. mode : 'cree', 'code' ou 'reprend'. cb(r) : 'parti', 'laisse', 'recu', 'rendu', null ---------- */
  function* tout(mode) {
    let L, r = 're', code = null; if (mode === 'code' && !(code = yield* codeScreen())) { K.B.screen = null; return null; } const n0 = D().n | 0;
    while (r === 're') { const p = D().p; if (mode === 'reprend') { if (!p) { r = 'recu'; break; } L = LIEN || ouvre(p.code, p); L.reprise = true; } else L = ouvre(code); r = yield* salon(L); if (r === 're') { code = L.code; ferme(); } }
    K.B.screen = null; const fait = (D().n | 0) > n0; if (r === 'laisse') LIEN.reprise = true; else ferme(fait); return fait && r !== 'laisse' ? 'recu' : r;
  }
  C.echange.lance = (mode, cb) => K.lance(tout(mode), cb);
};
