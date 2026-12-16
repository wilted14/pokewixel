// Les objets tenus par les Pokémon de certains dresseurs (demande) : champions, Ligue, chefs de la Team Pflicht, vétérans et quelques dresseurs des chemins.
// Une ligne par dresseur (son identifiant), un objet par Pokémon dans l'ordre de l'équipe ; « - » : rien (une Méga tient déjà sa gemme). Un objet écrit dans l'équipe elle-même passe avant.
'use strict';
{ const L = `
t3d - - sitrus
m_gra - evoluroc -
v_gas restes -
g_lar - - sitrus
z4b - - ceinture_force
v_pte - boue_noire sitrus
v_ond - restes -
z6a - sitrus -
z6c masse_os - sitrus -
p_hon - - sitrus
m_gr - - boue_noire
m_br - - sitrus
k4c - - ceinture_force
k5c - - boost:Feu
k6 ballon sitrus - -
toji - sitrus boost:Eau - boue_noire -
kinku sitrus boost:Combat ceinture_force - -
merguez sitrus boost:Feu casque_brut restes -
drake roche_glace restes ceinture_force boost:Dragon sitrus -
r5a - - boue_noire
r5b boue_noire - sitrus
r5c - ceinture_force -
r5h - boue_noire ceinture_force - sitrus
rk_a - - sitrus ceinture_force
rk_b sitrus - restes -
rk9 sitrus boost:Spectre ceinture_force - restes -
acA sitrus restes - ceinture_force
acB ballon - restes sitrus
acC restes - sitrus -
acD ceinture_force - boost:Combat sitrus
lgA roche_lisse ceinture_force - sitrus
lgB roche_humide restes sitrus -
lgC roche_glace - ceinture_force sitrus
lgD sitrus restes - ceinture_force
lgE sitrus ceinture_force - boost:Feu
nuA ceinture_force sitrus - -
nuB sitrus - ceinture_force
nuC - - boost:Eau sitrus
l1 orbe_vie boue_noire sitrus ceinture_force boost:Dragon -
l2 roche_humide restes ceinture_force boost:Plante sitrus -
l3t sitrus ceinture_force restes - - -
l4 ceinture_force lunettes_sages sitrus boost:Vol restes -
l5 lunettes_sages boue_noire restes boost:Eau sitrus -
ou_d1 - - sitrus
ou_s2 restes -
ou_s4 - ceinture_force -
ou_i1 - - restes -
ou_i2 - restes ceinture_force -
ou_menthe ceinture_force restes boost:Plante sitrus boue_noire -
ou_m3 - - restes
ou_i3 - sitrus - -
ou_i4 - - restes -
ou_brook roche_humide sitrus restes ceinture_force boost:Eau -
ou_e2 - roche_lisse sitrus
ou_v4 restes - sitrus
ou_v6 sitrus - ceinture_force -
ou_i5 - boule_neige sitrus -
ou_i6 ceinture_force - restes -
ou_duo sitrus restes orbe_vie ceinture_force - -
ou_p1 casque_brut boue_noire - evoluroc sitrus restes
ou_p2 ceinture_force sitrus - - restes -
ou_p3 ceinture_force - boost:Feu restes sitrus -
ou_wiwi restes sitrus - ceinture_force - -
maB sitrus - ceinture_force
maD - - restes
mw2 restes - sitrus -
mw4 - - ceinture_force -
mw6 - ceinture_force - -
mw8 restes sitrus - ballon ceinture_force -
cb3 restes - sitrus ceinture_force - -
`; const T = {}; for (const l of L.trim().split('\n')) { const [id, ...o] = l.trim().split(/\s+/); T[id] = o; }
  C.OBJETS = T;
  C.avecObjets = t => { const O = T[t.id]; return O ? t.team.map((m, i) => { const o = O[i]; return !o || o === '-' || (m[3] && (m[3].item || m[3].mega)) ? m : [m[0], m[1], m[2], Object.assign({ item: o }, m[3])]; }) : t.team; }; }

// Le Statator des adversaires importants (demande du 2026-12-16) : quand un de tes super chromatiques (ou un Pokémon passé au Statator) est au combat, ils en utilisent un, en plein combat.
// Jamais s'ils ont déjà un super chromatique ce jour-là (chez les maîtres de la Ligue, il ne sort qu'une fois sur trois), et une deuxième fois seulement si tu as quatre Pokémon boostés ou plus.
// identifiant du dresseur : [combien au plus, ce qu'il dit la première fois, ce qu'il dit la deuxième fois]
C.STATATOR = {
  toji: [1, 'Ah ouais, tu la joues comme ça ? Alors moi, je sors un STATATOR !'],
  merguez: [1, 'Oh, ça sent le boosté ! Attends, j\'ai un STATATOR dans mon tablier.'],
  drake: [1, 'Plus fort que mes dragons ? Pas longtemps. STATATOR !'],
  r5h: [1, 'Was ?! Tu triches ! Alors moi aussi ! STATATOR !'],
  acD: [1, 'Tes stats brillent trop. On va les égaliser. STATATOR !'],
  lgC: [1, 'Tu la joues comme ça ? Très bien. STATATOR !'], lgE: [1, 'Nous aussi, on a fait les boutiques. STATATOR !'],
  l1: [1, 'Ça chauffe, ton truc ! Attends, j\'ai le même en boîte. STATATOR !'],
  l4: [2, 'Ah ouais, tu la joues comme ça ? Ben moi, j\'utilise un STATATOR !', 'Et un deuxième ! Il était en promotion.'],
  l5: [2, 'x1,5, hein ? C\'est moi qui ai écrit ce chiffre. STATATOR !', 'J\'en ai toujours deux. Par superstition.'],
  ou_p2: [1, 'La Team Pflicht a du budget, maintenant ! STATATOR !'], ou_p3: [2, 'Encore toi, et encore boosté ! STATATOR !', 'NOCH EINMAL ! Encore un !'],
  mw6: [1, 'Le Grand W l\'a dit : « Égalité pour tous. » STATATOR !'],
  cb3: [1, 'Le temps joue pour moi. Et ceci aussi : STATATOR !'],
};
