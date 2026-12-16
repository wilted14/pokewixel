const K = new Uint32Array(64), b4 = new Uint32Array(8);
{ let n = 0; for (let p = 2; n < 64; p++) { let ok = 1; for (let d = 2; d * d <= p; d++) if (p % d === 0) { ok = 0; break; } if (!ok) continue; const f = r => { const v = Math.pow(p, r); return (v - Math.floor(v)) * 4294967296; }; if (n < 8) b4[n] = f(1 / 2); K[n++] = f(1 / 3); } }
function a1(...z4) {
let l = 0; for (const m of z4) l += m.length; const b = new Uint8Array(((l + 72) >> 6) << 6); let o = 0; for (const m of z4) { b.set(m, o); o += m.length; }
b[l] = 128; const dv = new DataView(b.buffer); dv.setUint32(b.length - 8, Math.floor(l / 536870912)); dv.setUint32(b.length - 4, l << 3);
const h = new Uint32Array(b4), w = new Uint32Array(64);
for (let i = 0; i < b.length; i += 64) {
for (let t = 0; t < 16; t++) w[t] = dv.getUint32(i + t * 4);
for (let t = 16; t < 64; t++) { const x = w[t - 15], y = w[t - 2]; w[t] = w[t - 16] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ x >>> 3) + w[t - 7] + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ y >>> 10); }
let [A, B, C, D, E, F, G, Z] = h;
for (let t = 0; t < 64; t++) {
const u = (Z + ((E >>> 6 | E << 26) ^ (E >>> 11 | E << 21) ^ (E >>> 25 | E << 7)) + (E & F ^ ~E & G) + K[t] + w[t]) | 0, v = (((A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10)) + (A & B ^ A & C ^ B & C)) | 0;
Z = G; G = F; F = E; E = (D + u) | 0; D = C; C = B; B = A; A = (u + v) | 0; }
h[0] += A; h[1] += B; h[2] += C; h[3] += D; h[4] += E; h[5] += F; h[6] += G; h[7] += Z;
}
const r = new Uint8Array(32), rv = new DataView(r.buffer); h.forEach((v, i) => rv.setUint32(i * 4, v)); return r;
}
const a2 = (z3, ...m) => { const i = new Uint8Array(64), o = new Uint8Array(64); for (let k = 0; k < 64; k++) { const c = k < z3.length ? z3[k] : 0; i[k] = c ^ 0x36; o[k] = c ^ 0x5c; } return a1(o, a1(i, ...m)); };
function a3(z3, z2, d) {
const e = new Uint32Array(16), x = new Uint32Array(16), kv = new DataView(z3.buffer, z3.byteOffset), nv = new DataView(z2.buffer, z2.byteOffset), r = new Uint8Array(d.length);
e.set([0x61707865, 0x3320646e, 0x79622d32, 0x6b206574]); for (let i = 0; i < 8; i++) e[4 + i] = kv.getUint32(i * 4, true); for (let i = 0; i < 3; i++) e[13 + i] = nv.getUint32(i * 4, true);
const q = (a, b, c, f) => { let v; x[a] += x[b]; v = x[f] ^ x[a]; x[f] = v << 16 | v >>> 16; x[c] += x[f]; v = x[b] ^ x[c]; x[b] = v << 12 | v >>> 20; x[a] += x[b]; v = x[f] ^ x[a]; x[f] = v << 8 | v >>> 24; x[c] += x[f]; v = x[b] ^ x[c]; x[b] = v << 7 | v >>> 25; };
for (let o = 0; o < d.length; o += 64) {
x.set(e); for (let t = 0; t < 10; t++) { q(0, 4, 8, 12); q(1, 5, 9, 13); q(2, 6, 10, 14); q(3, 7, 11, 15); q(0, 5, 10, 15); q(1, 6, 11, 12); q(2, 7, 8, 13); q(3, 4, 9, 14); }
for (let i = 0; i < 64 && o + i < d.length; i++) { if (!(i & 3)) x[i >> 2] += e[i >> 2]; r[o + i] = d[o + i] ^ (x[i >> 2] >>> (i & 3) * 8 & 255); }
e[12]++; }
return r;
}
const q0 = [200,54,119,246,62,9,244,63,181,234,188,236,8,86,153,133,104,67,52,235,38,0,128,183,253,75,49,176,108,155,184,255,56,120,189,45,137,202,101,64,176,1,227,144,115,91,38,1,83,131,75,199,148,215,115,86,134,221,64,40,226,78,128,186,223,23,142,175,34,100,36,233,183,137,218,40,200,186,24,85,232,144,203,134,123,161,221,108,85,93,65,126,248,67,82,255,53,253,33,242,48,86,229,168,167,179,207,253,121,89,238,147,66,86,155,137,112,192,120,224,122,39,139,21,223,112,226,214,233,199,186,22,73,160,147,36,136,94,145,124,194,4,96,137,7,243,31,28,54,92,73,142,109,215,15,178,110,192,110,12,153,172,112,86,255,231,248,46,100,49,178,184,215,139,244,13,68,158,140,35,42,60,181,167,102,42,110,77,160,33,166,132,117,139,108,58,212,45,18,86,180,160,209,232,88,188,35,155,106,220,243,254,140,18,93,185,57,44,14,221,142,70,18,121,40,66,113,4,53,62,88,163,74,133,106,12,48,56,192,56,52,196,143,81,156,232,61,177,211,239,152,172,81,168,168,107,233,148,172,161,142,5,104,171,211,96,43,168,25,237,117,251,160,137,9,218,138,137,184,14,214,71,89,40,112,163,113,210,158,108,14,119,253,65,115,21,0,164,47,252,175,158,193,113,95,34,237,74,162,149,116,97,75,45,87,119,209,237,26,147,79,70,254,151,36,91,55,62,139,11,138,17,191,36,58,154,177,197,160,85,189,205,239,147,48,130,97,140,79,105,204,137,170,183,144,86,172,160,53,38,24,90,75,63,100,78,186,143,63,12,124,221,156,132,180,44,138,86,77,198,124,204,230,54];
const a7 = t => new TextEncoder().encode(t), b3 = Uint8Array.from({ length: 32 }, (_, i) => q0[i * 37 % 192] ^ q0[192 + (i * 89 + 7) % 192] ^ i * 29 + 77), a4 = n => a1(b3, new Uint8Array([n])), b1 = a4(1), b2 = a4(2);
const a5 = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(s); };
const a6 = t => { const s = atob(t), b = new Uint8Array(s.length); for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i); return b; };
const a8 = 'PW2.';
export function ferme(z5) {
const z2 = new Uint8Array(12); try { crypto.getRandomValues(z2); } catch (e) { for (let i = 0; i < 12; i++) z2[i] = Math.random() * 256; }
const c = a3(b1, z2, a7(z5)), z1 = a2(b2, z2, c), b = new Uint8Array(28 + c.length); b.set(z2); b.set(z1.subarray(0, 16), 12); b.set(c, 28); return a8 + a5(b);
}
export function ouvre(z6) {
try {
if (typeof z6 !== 'string' || !z6.startsWith(a8)) return null; const t = z6.slice(a8.length), b = a6(t); if (b.length < 28 || a5(b) !== t) return null;
const z2 = b.slice(0, 12), c = b.subarray(28), s = a2(b2, z2, c); let z7 = 0; for (let i = 0; i < 16; i++) z7 |= s[i] ^ b[12 + i]; if (z7) return null;
return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(a3(b1, z2, c));
} catch (e) { return null; }
}
