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
const q0 = [185,78,196,200,70,254,82,47,56,203,249,203,31,89,223,233,230,252,237,133,102,47,124,26,168,209,234,13,209,248,105,131,198,78,16,8,224,158,164,45,218,165,250,119,170,108,113,221,25,111,236,208,121,105,160,93,79,173,119,236,20,139,31,51,27,148,49,180,62,45,62,237,223,195,104,6,3,111,247,11,136,84,188,173,189,228,38,133,184,100,127,58,209,18,113,122,177,233,174,211,133,85,133,12,248,218,138,247,44,161,41,6,211,253,130,202,175,188,20,75,222,115,219,204,149,45,249,119,140,73,53,167,112,92,77,74,53,153,0,83,20,68,210,139,245,187,168,42,241,191,3,229,121,124,24,116,94,115,160,122,143,81,138,183,254,249,147,224,147,255,0,6,122,41,35,64,184,72,19,231,189,87,160,36,136,181,221,76,223,136,246,182,58,232,90,241,146,83,27,39,237,125,22,110,76,119,86,238,164,111,172,104,158,222,71,188,7,124,163,38,36,36,9,221,57,156,89,75,85,100,203,245,10,248,6,14,211,111,123,17,91,64,135,229,23,144,38,255,245,65,43,173,175,196,180,43,218,199,25,87,17,179,71,18,84,94,131,215,86,244,116,52,73,243,156,252,126,175,181,128,4,88,95,89,219,59,165,241,202,69,146,234,188,159,113,65,118,169,66,23,192,6,197,56,88,49,18,188,43,195,249,177,248,127,112,41,248,96,165,174,124,217,222,185,39,17,28,218,235,164,216,200,9,116,92,197,36,35,42,123,156,14,72,217,65,242,124,13,252,184,135,253,93,13,49,224,253,213,79,229,44,210,43,248,191,26,118,252,129,164,47,238,161,206,132,188,165,228,159,123,123,164,88,109];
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
export const sujet = code => [...a2(b2, a7('salon ' + code)).subarray(0, 14)].map(v => v.toString(16).padStart(2, '0')).join('');
