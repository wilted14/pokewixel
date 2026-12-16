/* Îles Célestes — la manette et l'écran tactile (2026-12-13).
   Les deux passent par C.touche (jeu.js) : ils « appuient » sur les mêmes touches que le clavier, donc tout le jeu les comprend sans rien changer d'autre.
     croix / stick gauche : marcher, choisir          A : valider, parler
     B : retour dans un menu ou un combat ; tenu dans le monde : courir
     X : jetpack (dans le monde) ; en combat : relancer la rencontre (comme la touche R), sinon lire les infos
     Y : le Sac (devant un légendaire : montrer ou cacher le compteur de rencontres) ; dans l'Équipe et la Boîte : prendre un Pokémon pour le changer de place ; sur les attaques : les lire (CB.outil, combat.js)
     L : l'Équipe        R : courir        L et R dans un menu : la page d'avant, d'après        Start : le Menu        Select : la carte
   Téléphone : le jeu se joue COUCHÉ, l'image prend tout l'écran et les boutons flottent dans les marges. Si le téléphone est tenu debout (ou si sa rotation est
   bloquée), on tourne nous-mêmes le cadre du jeu d'un quart de tour : il suffit de tourner le téléphone. Le bouton « Debout » rend la disposition verticale
   (l'image en haut, les boutons dessous), plus petite : debout, l'image ne peut pas être plus large que le téléphone. */
(() => {
  const C = window.C; if (!C || !C.touche) return;
  const M = () => C.M, enMenu = () => { const m = M(); return !!(m && ((m.combat && m.combat.active) || m.menu)); };
  const enCombat = () => { const cb = M() && M().combat, s = cb && cb.active && cb.state; return !!(s && !s.solo); };   // un vrai combat, pas le Sac ni l'Équipe

  /* ---------- les touches virtuelles : plusieurs sources (croix tactile, manette) peuvent tenir la même ---------- */
  const tenu = {};
  const bas = code => { tenu[code] = (tenu[code] | 0) + 1; if (tenu[code] === 1) C.touche(code, true); };
  const haut = code => { if (!tenu[code]) return; if (--tenu[code] === 0) { delete tenu[code]; C.touche(code, false); } };
  const coup = code => { C.touche(code, true); C.touche(code, false); };
  // B : « retour » dans un menu ou un combat, « courir » tant qu'on le tient dans le monde
  const bB = { on: 0, court: false, bas() { if (this.on++) return; if (enMenu()) coup('Escape'); else { this.court = true; bas('PadRun'); } }, haut() { if (!this.on || --this.on) return; if (this.court) { this.court = false; haut('PadRun'); } } };
  const bX = () => coup(enMenu() ? 'PadX' : 'PadJet');
  // ce qu'on a dans les mains : 'pad', 'doigt' ou 'clavier' (souris comprise). Les petites aides des écrans nomment les bons boutons.
  C.entree = 'clavier'; addEventListener('keydown', () => { C.entree = 'clavier'; }, true); addEventListener('pointerdown', e => { C.entree = e.pointerType === 'touch' || document.body.classList.contains('tactile') ? 'doigt' : 'clavier'; }, true);
  // dans les menus, une direction tenue se répète toute seule (le clavier ne le fait pas : une liste de 40 objets au pouce, ce serait long)
  const DIRS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']; let rep = null;
  const repete = now => { const d = DIRS.filter(k => tenu[k]); if (d.length !== 1 || !enMenu()) { rep = null; return; } if (!rep || rep.k !== d[0]) { rep = { k: d[0], t: now + 380 }; return; } if (now >= rep.t) { rep.t = now + 110; C.touche(rep.k, false); C.touche(rep.k, true); } };

  /* ---------- la manette ---------- */
  const BTN = { 0: 'A', 1: 'B', 2: 'X', 3: 'Y', 4: 'L', 5: 'R', 8: 'Select', 9: 'Start', 12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight' };
  const FAIT = { A: [() => coup('Enter')], B: [() => bB.bas(), () => bB.haut()], X: [bX], Y: [() => coup('PadBag')], L: [() => coup('PadTeam')], R: [() => bas('PadRun'), () => haut('PadRun')], Select: [() => coup('Tab')], Start: [() => coup('Escape')] };
  for (const k of DIRS) FAIT[k] = [() => bas(k), () => haut(k)];
  let avant = null, vue = false;   // null : la première lecture ne compte pas (le bouton A encore enfoncé depuis l'écran titre ne doit rien valider)
  const manette = () => { let pads = []; try { pads = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { } const now = {};
    for (const p of pads) { if (!p || !p.connected) continue; if (!vue) { vue = true; dire('Manette branchée ! A : valider · B : retour, ou courir · Start : menu'); }
      p.buttons.forEach((b, i) => { if (BTN[i] && (b.pressed || b.value > 0.5)) now[BTN[i]] = 1; });
      let x = p.axes[0] || 0, y = p.axes[1] || 0; if (p.mapping !== 'standard' && p.axes.length >= 8) { if (Math.abs(p.axes[6]) > 0.5) x = p.axes[6]; if (Math.abs(p.axes[7]) > 0.5) y = p.axes[7]; }   // les manettes « pas standard » rangent souvent la croix dans les axes 6 et 7
      if (Math.hypot(x, y) > 0.5) now[Math.abs(x) > Math.abs(y) ? (x < 0 ? 'ArrowLeft' : 'ArrowRight') : (y < 0 ? 'ArrowUp' : 'ArrowDown')] = 1; }
    if (avant) { let neuf = false; for (const k in now) if (!avant[k] && FAIT[k]) { neuf = true; C.entree = 'pad'; FAIT[k][0](); }
      for (const k in avant) if (!now[k] && FAIT[k] && FAIT[k][1]) FAIT[k][1]();
      if (neuf) dispatchEvent(new Event('manette')); }   // musique.js s'en sert pour lancer le son (un bouton de manette vaut un geste du joueur)
    avant = now; };
  const tour = now => { requestAnimationFrame(tour); manette(); repete(now); contexte(); };

  /* ---------- un petit mot en haut de l'écran ---------- */
  let mot = null, motT = 0;
  const dire = (t, ms = 5000) => { if (!mot) { mot = document.createElement('div'); mot.id = 'tac-mot'; document.body.appendChild(mot); } mot.textContent = t; mot.style.opacity = '1'; clearTimeout(motT); motT = setTimeout(() => { mot.style.opacity = '0'; }, ms); };

  /* ---------- l'écran tactile ---------- */
  const css = document.createElement('style'); css.textContent = `
    body { --st: 0px; --sr: 0px; --sb: 0px; --sl: 0px; }   /* les bords à éviter (encoche, barre du bas) : mesurés plus bas, tournés avec le cadre */
    #tac-mot { position: fixed; left: 50%; top: calc(8px + var(--st)); transform: translateX(-50%); max-width: 92vw; box-sizing: border-box; z-index: 9; pointer-events: none; opacity: 0; transition: opacity .4s; font: 600 14px "Barlow Condensed", system-ui, sans-serif; letter-spacing: .3px; color: #fff; background: rgba(16, 26, 64, .86); border: 2px solid #f2d368; border-radius: 8px; padding: 7px 12px; text-align: center; }
    body.tactile { touch-action: none; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; overscroll-behavior: none; }
    body.tactile #aide { display: none !important; }
    /* couché (le cas normal) : l'image prend toute la hauteur, les boutons flottent sur les marges, à hauteur de pouce */
    #tac { position: fixed; left: 0; right: 0; top: 0; bottom: 0; z-index: 5; display: none; pointer-events: none; font: 700 15px system-ui, sans-serif; color: #fff; --c: min(35vh, 134px); --b: min(21vh, 80px); }
    body.tactile #tac { display: block; }
    #tac .zone { position: absolute; pointer-events: auto; touch-action: none; }
    #tac-croix { left: calc(10px + var(--sl)); bottom: calc(10px + var(--sb)); transition: opacity .2s; width: var(--c); height: var(--c); border-radius: 50%; background: rgba(16, 26, 64, .3); box-shadow: inset 0 0 0 2px rgba(255, 255, 255, .26); }
    #tac-croix i { position: absolute; background: rgba(253, 249, 238, .62); }
    #tac-croix i.h { left: 36%; width: 28%; top: 9%; height: 34%; border-radius: 9px 9px 0 0; } #tac-croix i.b { left: 36%; width: 28%; bottom: 9%; height: 34%; border-radius: 0 0 9px 9px; }
    #tac-croix i.g { top: 36%; height: 28%; left: 9%; width: 34%; border-radius: 9px 0 0 9px; } #tac-croix i.d { top: 36%; height: 28%; right: 9%; width: 34%; border-radius: 0 9px 9px 0; }
    #tac-croix i.m { left: 36%; top: 36%; width: 28%; height: 28%; } #tac-croix i.m::after { content: ''; position: absolute; left: 30%; top: 30%; width: 40%; height: 40%; border-radius: 50%; background: rgba(39, 53, 107, .35); }
    #tac-croix i.on { background: #f2d368; }
    #tac-ab { right: calc(10px + var(--sr)); top: 54%; transform: translateY(-50%); width: calc(var(--b) * 1.4); height: calc(var(--b) * 2.12); }
    #tac .rond { position: absolute; width: var(--b); height: var(--b); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: calc(var(--b) * .36); box-sizing: border-box; border: 3px solid rgba(255, 255, 255, .7); text-shadow: 0 2px 0 rgba(0, 0, 0, .35); touch-action: none; pointer-events: auto; }
    #tac-a { right: 0; top: 0; background: rgba(232, 72, 60, .55); } #tac-b { left: 0; bottom: 0; background: rgba(74, 155, 237, .55); }
    #tac #tac-x { left: calc(var(--b) * -.5); top: calc(var(--b) * .2); width: calc(var(--b) * .62); height: calc(var(--b) * .62); font-size: calc(var(--b) * .2); background: rgba(16, 26, 64, .5); display: none; }
    #tac #tac-x.vu { display: flex; }
    /* « Ranger », « Poser », « Infos » : un bouton allongé au-dessus de A, pour ne rien cacher des listes */
    #tac #tac-x.long { left: auto; right: 0; top: calc(var(--b) * -.66); width: calc(var(--b) * 1.06); height: calc(var(--b) * .52); border-radius: 999px; background: rgba(39, 53, 107, .85); } body.portrait #tac #tac-x.long { width: calc(var(--b) * 1.06); height: calc(var(--b) * .52); left: 0; right: auto; }
    #tac .rond.on, #tac .pilule.on { background: #f2d368; color: #27356b; text-shadow: none; }
    #tac-m { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; right: calc(6px + var(--sr)); bottom: calc(6px + var(--sb)); }
    body.lit:not(.portrait) #tac-croix { opacity: .3; }   /* un texte à lire : la croix s'efface, elle est posée sur le coin de la boîte */
    /* l'équipe à gauche (equipe.js) : plus petite, rangée en haut, au-dessus de la croix */
    body.tactile #equipe { --eqw: min(140px, 37vh); top: calc(6px + var(--st)); transform: none; left: calc(var(--eqw) * 0.27 + 6px + var(--sl)); }
    body.portrait #equipe { display: none !important; }
    /* la taille de la croix se choisit dans Menu, Options (C.croix, plus bas). croix0 : celle de base, rien ne change. Plus grande, elle reprend sa taille de base dans les menus, pour ne pas cacher les lignes
       (sauf dans Options, où on la règle) ; en combat elle garde la taille choisie (demandé le 2026-12-13), en plus pâle. Géante : l'équipe passe sur deux colonnes au-dessus ; debout, A et B s'empilent */
    body.croix1:not(.portrait):not(.aumenu) #tac, body.croix1.auxopt:not(.portrait) #tac, body.croix1.encombat:not(.portrait) #tac { --c: min(52vh, 240px); } body.croix2:not(.portrait):not(.aumenu) #tac, body.croix2.auxopt:not(.portrait) #tac, body.croix2.encombat:not(.portrait) #tac { --c: min(71vh, 340px); }
    body.croix1.lit:not(.portrait) #tac-croix, body.croix2.lit:not(.portrait) #tac-croix { opacity: .2; } body.croix1.auxopt:not(.portrait) #tac-croix, body.croix2.auxopt:not(.portrait) #tac-croix, body.croix1.encombat:not(.portrait) #tac-croix, body.croix2.encombat:not(.portrait) #tac-croix { opacity: .45; }
    body.tactile.croix1:not(.aumenu) #equipe, body.tactile.croix2:not(.aumenu) #equipe { --eqw: min(140px, 29vh); }
    body.tactile.aumenu:not(.portrait) #equipe { visibility: hidden; }   /* le Menu est ouvert : la barre ne mord plus sur son bord */
    body.tactile.croix2:not(.aumenu):not(.portrait) #equipe:not(.cache) { display: grid; grid-template-rows: repeat(3, auto); grid-auto-flow: column; column-gap: calc(var(--eqw) * .3); pointer-events: none; }   /* debout, l'image est trop petite pour la porter : l'équipe reste dans le Menu */
    body.aunom:not(.portrait) #tac-croix, body.aunom:not(.portrait) #tac-ab, body.aunom:not(.portrait) #tac-m { display: none; }   /* le surnom : on touche les lettres, la croix et les boutons en cacheraient cinq */
    #tac .pilule { display: none; font-size: 11px; padding: 7px 10px; border-radius: 999px; border: 2px solid rgba(255, 255, 255, .55); background: rgba(39, 53, 107, .72); white-space: nowrap; touch-action: none; pointer-events: auto; }
    body.tourne #tac .p-debout, body.pleinok:not(.plein):not(.portrait) #tac .p-plein { display: block; }
    /* debout : l'image en haut, les boutons sur un tableau de bord dessous */
    body.tactile.portrait #ecran { height: 56.25vw; margin-top: var(--st); }
    body.portrait #tac { top: calc(56.25vw + var(--st)); background: linear-gradient(#1c2654, #0c1030); box-shadow: inset 0 3px 0 #27356b, inset 0 5px 0 #f2d368; --c: min(40vw, 180px, 32vh); --b: min(20vw, 86px, 16vh); }
    body.portrait #tac-mot { top: calc(56.25vw + var(--st) + 14px); }
    body.portrait #tac-croix { left: 5vw; top: 46%; bottom: auto; transform: translateY(-50%); background: rgba(255, 255, 255, .06); }
    body.portrait #tac-ab { right: 5vw; top: 46%; width: calc(var(--b) * 2.1); height: calc(var(--b) * 1.8); }
    body.portrait.croix1 #tac { --c: min(52vw, 260px, 42vh); --b: min(18.5vw, 86px, 16vh); } body.portrait.croix2 #tac { --c: min(70vw, 340px, 46vh); --b: min(18.5vw, 86px, 16vh); }
    body.portrait.croix1 #tac-croix, body.portrait.croix2 #tac-croix { left: 3vw; } body.portrait.croix1 #tac-ab, body.portrait.croix2 #tac-ab { right: 3vw; }
    body.portrait.croix2 #tac-ab { width: var(--b); height: calc(var(--b) * 2.2); }
    body.portrait #tac-a { background: #d8483c; } body.portrait #tac-b { background: #3f88d8; }
    body.portrait #tac #tac-x { left: 0; top: calc(var(--b) * -.52); } body.portrait.croix2 #tac #tac-x { left: calc(var(--b) * .19); top: calc(var(--b) * -.8); }
    body.portrait #tac-m { flex-direction: row; align-items: center; left: 0; right: 0; bottom: calc(14px + var(--sb)); justify-content: center; gap: 12px; }
    body.portrait #tac .pilule { font-size: 13px; padding: 9px 15px; background: rgba(39, 53, 107, .9); }
    body.portrait #tac .p-carte, body.portrait #tac .p-menu, body.portrait #tac .p-grand { display: block; }
    body.portrait #tac .p-grand { background: #f2d368; color: #27356b; border-color: #fff3c4; }`;
  document.head.appendChild(css);
  const el = (tag, id, cls, txt) => { const e = document.createElement(tag); if (id) e.id = id; if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  const tac = el('div', 'tac'), croix = el('div', 'tac-croix', 'zone'), ab = el('div', 'tac-ab', 'zone'), pil = el('div', 'tac-m', 'zone');
  const bras = {}; for (const [c, k] of [['h', 'ArrowUp'], ['b', 'ArrowDown'], ['g', 'ArrowLeft'], ['d', 'ArrowRight'], ['m', null]]) { const i = el('i', null, c); if (k) bras[k] = i; croix.appendChild(i); }
  const A = el('div', 'tac-a', 'rond', 'A'), B = el('div', 'tac-b', 'rond', 'B'), X = el('div', 'tac-x', 'rond', 'Jet');
  const bGrand = el('div', null, 'pilule p-grand', 'Grand écran ⟳'), bCarte = el('div', null, 'pilule p-carte', 'Carte'), bMenu = el('div', null, 'pilule p-menu', 'Menu'), bDebout = el('div', null, 'pilule p-debout', 'Debout'), bPlein = el('div', null, 'pilule p-plein', 'Plein écran');
  ab.append(X, A, B); pil.append(bGrand, bCarte, bMenu, bDebout, bPlein); tac.append(croix, ab, pil); document.body.appendChild(tac);
  const vibre = () => { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) { } };
  // sa taille : un réglage du menu Options (combat.js), gardé sur ce téléphone
  const TAILLES = ['Normale', 'Grande', 'Géante'], CLE_CROIX = 'pokewixel-croix'; let taille = 0; try { const v = localStorage.getItem(CLE_CROIX); if (v && TAILLES[+v]) taille = +v; } catch (e) { }
  const mets = () => TAILLES.forEach((_, i) => document.body.classList.toggle('croix' + i, i === taille)); mets();
  C.croix = { nom: () => TAILLES[taille], regle(d) { taille = (taille + d + TAILLES.length) % TAILLES.length; try { localStorage.setItem(CLE_CROIX, taille); } catch (e) { } mets(); } };
  // la croix : la direction suit le doigt, même s'il glisse d'un bras à l'autre sans se lever
  let cd = null, cid = null;
  const versOu = e => { const r = croix.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2); if (Math.hypot(x, y) < r.width * 0.1) return cd; return Math.abs(x) > Math.abs(y) ? (x < 0 ? 'ArrowLeft' : 'ArrowRight') : (y < 0 ? 'ArrowUp' : 'ArrowDown'); };
  const vers = d => { if (d === cd) return; if (cd) { haut(cd); bras[cd].classList.remove('on'); } cd = d; if (cd) { bas(cd); bras[cd].classList.add('on'); } };
  croix.addEventListener('pointerdown', e => { e.preventDefault(); if (cid != null) return; cid = e.pointerId; try { croix.setPointerCapture(cid); } catch (er) { } vers(versOu(e)); vibre(); });
  croix.addEventListener('pointermove', e => { if (e.pointerId === cid) vers(versOu(e)); });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) croix.addEventListener(ev, e => { if (e.pointerId !== cid) return; cid = null; vers(null); });
  // un bouton : ce qu'il fait quand on l'enfonce, et (parfois) quand on le lâche
  const bouton = (b, enfonce, lache) => { let id = null;
    b.addEventListener('pointerdown', e => { e.preventDefault(); if (id != null) return; id = e.pointerId; try { b.setPointerCapture(id); } catch (er) { } b.classList.add('on'); vibre(); if (enfonce) enfonce(); });
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, e => { if (e.pointerId !== id) return; id = null; b.classList.remove('on'); if (lache) lache(ev === 'pointerup'); }); };
  bouton(A, () => coup('Enter')); bouton(B, () => bB.bas(), () => bB.haut()); bouton(X, bX); bouton(bMenu, () => coup('Escape')); bouton(bCarte, () => coup('Tab'));
  for (const z of [croix, ab, pil]) { z.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); z.addEventListener('contextmenu', e => e.preventDefault()); }   // ni loupe, ni menu « copier », ni zoom au double appui
  addEventListener('gesturestart', e => e.preventDefault());   // iPhone : pas de zoom à deux doigts sur le jeu
  // le petit bouton rond : « Jet » une fois le jetpack reçu, « R » pendant un combat (relancer une rencontre de légendaire)
  let ctxAvant = ''; const contexte = () => { if (!actif) return; const m = M(), t = m && m.combat && m.combat.active ? m.combat.outilNom() : enMenu() ? '' : m && m.flags && m.flags.jet ? 'Jet' : ''; document.body.classList.toggle('lit', !!(m && m.dlg)); { const e = enMenu(), s = e && m.combat && m.combat.state && m.combat.state.screen; document.body.classList.toggle('aumenu', e); document.body.classList.toggle('auxopt', !!(s && s.kind === 'opts')); document.body.classList.toggle('aunom', !!(s && s.kind === 'nom')); document.body.classList.toggle('encombat', enCombat()); } if (t === ctxAvant) return; ctxAvant = t; X.textContent = t; X.classList.toggle('vu', !!t); X.classList.toggle('long', t.length > 3); };

  /* ---------- la place à l'écran : couché en grand, ou debout ---------- */
  const cadre = (() => { try { return window.frameElement || null; } catch (e) { return null; } })(), hote = cadre ? parent : window;   // le jeu tourne dans un cadre de la page d'accueil : c'est lui qu'on tourne
  const CLE = 'pokewixel-ecran'; let actif = false, grand = true; try { grand = localStorage.getItem(CLE) !== 'debout'; } catch (e) { }
  let sonde = null;   // les bords à éviter, lus sur la vraie page (dans un cadre tourné, « haut » ne veut plus dire haut)
  const marges = tourne => { let m = [0, 0, 0, 0]; try { if (!sonde) { sonde = hote.document.createElement('div'); sonde.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'; hote.document.body.appendChild(sonde); } const c = hote.getComputedStyle(sonde); m = [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(v => parseFloat(v) || 0); } catch (e) { }
    const [t, r, b, l] = tourne ? [m[1], m[2], m[3], m[0]] : m, s = document.body.style; s.setProperty('--st', t + 'px'); s.setProperty('--sr', r + 'px'); s.setProperty('--sb', b + 'px'); s.setProperty('--sl', l + 'px'); };
  const racine = (() => { try { return hote.document.documentElement; } catch (e) { return null; } })(), pleinOK = !!(racine && racine.requestFullscreen && hote.document.fullscreenEnabled);
  const enPlein = () => { try { return !!hote.document.fullscreenElement; } catch (e) { return false; } };
  const plein = () => { if (!pleinOK || enPlein()) return; try { racine.requestFullscreen({ navigationUI: 'hide' }).then(() => { try { const o = hote.screen.orientation; if (o && o.lock) o.lock('landscape').catch(() => { }); } catch (e) { } }).catch(() => { }); } catch (e) { } };   // Android : plus de barres du navigateur, et l'écran se couche tout seul
  const pose = () => { let pw = innerWidth, ph = innerHeight; try { pw = hote.innerWidth; ph = hote.innerHeight; } catch (e) { }
    const debout = ph > pw * 1.05, tourne = !!(actif && cadre && debout && grand);
    if (cadre) { const s = cadre.style; if (tourne) { s.width = ph + 'px'; s.height = pw + 'px'; s.transformOrigin = '0 0'; s.transform = 'translate(' + pw + 'px, 0) rotate(90deg)'; } else if (s.transform) { s.width = s.height = s.transform = s.transformOrigin = ''; } }
    const b = document.body.classList; b.toggle('tourne', tourne); b.toggle('portrait', actif && debout && !tourne); b.toggle('pleinok', pleinOK); b.toggle('plein', enPlein());
    marges(tourne); if (C.resize) C.resize(); return tourne; };
  const choisis = g => { grand = g; try { localStorage.setItem(CLE, g ? 'grand' : 'debout'); } catch (e) { } if (g) plein(); else if (enPlein()) try { hote.document.exitFullscreen(); } catch (e) { } if (pose()) dire('Tourne ton téléphone ⟳ : le jeu est couché, en grand', 5000); };
  bouton(bGrand, null, ok => ok && choisis(true)); bouton(bDebout, null, ok => ok && choisis(false)); bouton(bPlein, null, ok => ok && plein());   // au doigt qui se lève : le plein écran n'est permis que là
  const active = on => { if (on === actif) return; actif = on; if (on) C.entree = 'doigt'; document.body.classList.toggle('tactile', on); const t = pose(); if (on) dire((t ? 'Tourne ton téléphone ⟳ · ' : '') + 'Croix : marcher · A : valider · B : retour, ou courir en le tenant', 7000); };
  C.tactile = active;
  for (const w of new Set([window, hote])) try { w.addEventListener('resize', pose); w.addEventListener('orientationchange', () => { setTimeout(pose, 60); setTimeout(pose, 400); }); } catch (e) { }   // l'iPhone donne sa nouvelle taille en retard
  try { hote.document.addEventListener('fullscreenchange', pose); } catch (e) { }
  let force = false; try { force = /[?&]tactile\b/.test(location.search) || /[?&]tactile\b/.test(hote.location.search); } catch (e) { }
  const doigts = navigator.maxTouchPoints > 0, gros = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  if (force || (doigts && (gros || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)))) active(true);
  else addEventListener('touchstart', () => active(true), { once: true, passive: true });   // un écran tactile d'ordinateur : les boutons arrivent au premier doigt posé
  requestAnimationFrame(tour);
})();
