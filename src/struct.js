/* Drill Hole Planner 2.6: structural and data tools (no dependencies)
   oriented core, stereonet, fracture sets, gamma logs (LAS), intercepts, surfaces (RBF), dip-with-depth profiles,
   spacing study, QA/QC statistics. Frame and angles as in dhcore.js (x east, y north, z up; degrees). */
(function (root) {
'use strict';
const R = Math.PI / 180, rad = d => d * R, deg = r => r / R, norm360 = a => ((a % 360) + 360) % 360;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = v => { const L = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / L, v[1] / L, v[2] / L]; };
const normal = (dip, dd) => [Math.sin(rad(dip)) * Math.sin(rad(dd)), Math.sin(rad(dip)) * Math.cos(rad(dd)), Math.cos(rad(dip))];
const dirOf = (az, inc) => [Math.sin(rad(az)) * Math.cos(rad(inc)), Math.cos(rad(az)) * Math.cos(rad(inc)), -Math.sin(rad(inc))];
function planeOfNormal(n) { let v = n; if (v[2] < 0) v = v.map(x => -x); return { dip: deg(Math.acos(Math.min(1, v[2]))), dd: norm360(deg(Math.atan2(v[0], v[1]))) }; }
function lineOf(v) { let u = unit(v); if (u[2] > 0) u = u.map(x => -x); return { plunge: deg(Math.asin(Math.min(1, -u[2]))), trend: norm360(deg(Math.atan2(u[0], u[1]))) }; }

/* ---------- oriented core ----------
   a: unit vector down the hole. alpha: angle between core axis and the plane (0–90).
   beta: angle measured clockwise, looking down the hole, from the reference line to the lowest point of the
   ellipse the plane traces on the core (ref 'BOH' bottom-of-hole line, 'TOH' top-of-hole line). */
function coreFrame(a) {
  const g = [0, 0, -1], gp = [g[0] - dot(g, a) * a[0], g[1] - dot(g, a) * a[1], g[2] - dot(g, a) * a[2]];
  const r = Math.hypot(...gp) < 1e-6 ? [0, 1, 0] : unit(gp);   // near-vertical holes: north as reference
  return { r, t: cross(a, r) };
}
function ocToPlane(a, alpha, beta, ref = 'BOH') {
  const { r, t } = coreFrame(a), b = rad(beta + (ref === 'TOH' ? 180 : 0)), e = [0, 1, 2].map(i => Math.cos(b) * r[i] + Math.sin(b) * t[i]);
  const p = [0, 1, 2].map(i => Math.sin(rad(alpha)) * a[i] - Math.cos(rad(alpha)) * e[i]);
  return Object.assign(planeOfNormal(p), { n: p });
}
function planeToOc(a, n, ref = 'BOH') {
  let p = unit(n); if (dot(p, a) < 0) p = p.map(x => -x);
  const alpha = deg(Math.asin(Math.min(1, dot(p, a)))), pp = [0, 1, 2].map(i => p[i] - dot(p, a) * a[i]), { r, t } = coreFrame(a);
  const e = pp.map(x => -x); let beta = norm360(deg(Math.atan2(dot(e, t), dot(e, r))) - (ref === 'TOH' ? 180 : 0));
  return { alpha, beta };
}

/* ---------- stereonet: lower hemisphere, equal area (Schmidt), unit radius ---------- */
function proj(trend, plunge) { const r = Math.SQRT2 * Math.sin(rad(90 - plunge) / 2); return [r * Math.sin(rad(trend)), r * Math.cos(rad(trend))]; }
function poleTP(dip, dd) { return { trend: norm360(dd + 180), plunge: 90 - dip }; }
function greatCircle(dip, dd, n = 90) {
  const nn = normal(dip, dd), k = [-Math.cos(rad(dd)), Math.sin(rad(dd)), 0], d = cross(k, nn), out = [];
  for (let i = 0; i <= n; i++) { const t = Math.PI * i / n, v = [0, 1, 2].map(j => Math.cos(t) * k[j] + Math.sin(t) * d[j]), L = lineOf(v); out.push(proj(L.trend, L.plunge)); }
  return out;
}
function smallCircle(trend, plunge, ang, n = 72) {   // cone of half-angle `ang` about a line (lower hemisphere part)
  const c = dirOf(trend, plunge), q = unit(Math.abs(c[2]) > 0.9 ? cross(c, [1, 0, 0]) : cross(c, [0, 0, 1])), w = cross(c, q), out = [];
  for (let i = 0; i <= n; i++) { const t = 2 * Math.PI * i / n, v = [0, 1, 2].map(j => Math.cos(rad(ang)) * c[j] + Math.sin(rad(ang)) * (Math.cos(t) * q[j] + Math.sin(t) * w[j])); if (v[2] > 1e-9) { out.push(null); continue; } const L = lineOf(v); out.push(proj(L.trend, L.plunge)); }
  return out;
}
// axial k-means for poles (unit vectors, sign ignored); deterministic farthest-point start
function kmeansAxial(V, k, iters = 30) {
  const n = V.length; if (!n) return { centers: [], label: [] }; k = Math.max(1, Math.min(k, n));
  const C = [V[0]]; while (C.length < k) { let bi = 0, bd = -1; for (let i = 0; i < n; i++) { const d = Math.min(...C.map(c => 1 - Math.abs(dot(c, V[i])))); if (d > bd) { bd = d; bi = i; } } C.push(V[bi]); }
  let label = new Array(n).fill(0);
  for (let it = 0; it < iters; it++) {
    label = V.map(v => { let b = 0, bv = -1; C.forEach((c, j) => { const s = Math.abs(dot(c, v)); if (s > bv) { bv = s; b = j; } }); return b; });
    let moved = false;
    for (let j = 0; j < k; j++) { const s = [0, 0, 0]; V.forEach((v, i) => { if (label[i] !== j) return; const sg = dot(v, C[j]) < 0 ? -1 : 1; s[0] += sg * v[0]; s[1] += sg * v[1]; s[2] += sg * v[2]; }); if (Math.hypot(...s) > 0) { const u = unit(s); if (1 - Math.abs(dot(u, C[j])) > 1e-12) moved = true; C[j] = u; } }
    if (!moved) break;
  }
  return { centers: C, label };
}
// density of poles in multiples of a uniform distribution (1 % area counting circle), on a grid over the net
function density(V, m = 41) {
  const cosT = 0.99, n = V.length, g = new Float32Array(m * m).fill(NaN);
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const x = -1 + 2 * i / (m - 1), y = -1 + 2 * j / (m - 1), r = Math.hypot(x, y); if (r > 1) continue;
    const th = 2 * Math.asin(Math.min(1, r / Math.SQRT2)), tr = Math.atan2(x, y), v = [Math.sin(th) * Math.sin(tr), Math.sin(th) * Math.cos(tr), -Math.cos(th)];
    let c = 0; for (const p of V) if (Math.abs(dot(p, v)) >= cosT) c++; g[j * m + i] = n ? c / (n * 0.01) : 0;
  }
  return { m, g };
}

/* ---------- LAS 2.0 well logs ---------- */
function readLAS(text) {
  const L = String(text).replace(/\r/g, '').split('\n'); let sec = '', wrap = false, nul = -999.25; const curves = [], well = {}, wellU = {}, rows = [];
  for (const raw of L) {
    const l = raw.trim(); if (!l || l[0] === '#') continue;
    if (l[0] === '~') { sec = l[1].toUpperCase(); continue; }
    if (sec === 'A') { rows.push(...l.split(/\s+/).map(Number)); continue; }
    const m = l.match(/^([^.\s]+)\s*\.(\S*)\s+(.*?):\s*(.*)$/) || l.match(/^([^.\s]+)\s*\.(\S*)\s*(.*)$/); if (!m) continue;
    const mn = m[1].trim(), unitS = m[2], val = (m[3] || '').trim(), desc = (m[4] || '').trim();
    if (sec === 'V' && mn.toUpperCase() === 'WRAP') wrap = /^Y/i.test(val);
    if (sec === 'W') { well[mn.toUpperCase()] = val; wellU[mn.toUpperCase()] = unitS; if (mn.toUpperCase() === 'NULL') nul = +val; }
    if (sec === 'C') curves.push({ mn, unit: unitS, desc: desc || val });
  }
  if (!curves.length) throw new Error('no ~Curve section');
  const nc = curves.length, data = curves.map(() => []);
  for (let i = 0; i + nc <= rows.length; i += nc) for (let c = 0; c < nc; c++) { const v = rows[i + c]; data[c].push(v === nul || !Number.isFinite(v) ? NaN : v); }
  void wrap;
  return { curves, data, well, wellU, nul, name: well.WELL || '' };
}
// count rate to equivalent uranium: dead-time correction N = n / (1 − n τ), background, calibration factor K (ppm per cps)
/* Readings whose dead-time loss n·τ reaches o.maxLoss (default 0.5, i.e. a correction factor of 2 or more) are outside the
   range where the paralysable/non-paralysable distinction stops mattering and the correction can be trusted: they are returned
   as NaN (invalid), never as the raw count, so that they break any intercept instead of entering it. gammaFlags gives the reason.
   Readings above o.maxCps (the top of the probe's calibration range, if given) are flagged in the same way. */
const GAMMA_SAT = 0.5;
function gammaEU(cps, o = {}) { const tau = (+o.tau || 0) * 1e-6, k = +o.k || 1, bg = +o.bg || 0; return cps.map(n => { if (!Number.isFinite(n) || n < 0) return NaN; if ((tau > 0 && n * tau >= (+o.maxLoss || GAMMA_SAT)) || (+o.maxCps > 0 && n > +o.maxCps)) return NaN; const N = tau > 0 ? n / (1 - n * tau) : n; return k * Math.max(0, N - bg); }); }
function gammaFlags(cps, o = {}) { const tau = (+o.tau || 0) * 1e-6; return cps.map(n => !Number.isFinite(n) ? 'null' : n < 0 ? 'neg' : tau > 0 && n * tau >= (+o.maxLoss || GAMMA_SAT) ? 'sat' : +o.maxCps > 0 && n > +o.maxCps ? 'range' : ''); }
// counts-per-second units accepted for conversion to eU; anything else (API, GAPI, ppm, ...) needs the user to confirm or choose
const CPS_UNITS = /^(CPS|C\/S|CNTS?\/S(EC)?|COUNTS?\/S(EC)?|CTS\/S|CPS\.|1\/S)$/i;
function isCpsUnit(u) { return CPS_UNITS.test(String(u || '').trim()); }
// declared units that are not raw count rates (API gamma units, dose rates, concentrations): never converted to eU
const NONCOUNT_UNITS = /^(API|GAPI|API[ -]?GR|GAPI\.|API\.|PPM|PPB|%|PCT|UR\/H(R)?|MR\/H(R)?|NGY\/H|UGY\/H|USV\/H|NSV\/H|UR|EU|EU3O8|PPM\s*EU)$/i;
// 'cps' converts; 'none' (missing or unreadable unit) converts only after the user confirms it is cps; 'other' never converts
function unitClass(u) { const t = String(u == null ? '' : u).trim(); if (!t || t === '?' || /^[-.\s]+$/.test(t)) return 'none'; if (CPS_UNITS.test(t)) return 'cps'; if (NONCOUNT_UNITS.test(t)) return 'other'; return 'none'; }
// point readings at depths -> intervals between mid-points
function toIntervals(depth, val) {
  const out = []; for (let i = 0; i < depth.length; i++) { if (!Number.isFinite(depth[i]) || !Number.isFinite(val[i])) continue; const a = i > 0 ? (depth[i - 1] + depth[i]) / 2 : depth[i] - (depth[1] - depth[0]) / 2, b = i < depth.length - 1 ? (depth[i] + depth[i + 1]) / 2 : depth[i] + (depth[i] - depth[i - 1]) / 2; out.push({ from: Math.max(0, a), to: b, v: val[i] }); }
  return out;
}
/* significant intercepts from sorted intervals {from,to,v}: start at a sample ≥ cut, carry through internal waste
   no longer than maxDil (m) while the running composite stays ≥ cut; keep composites ≥ minLen. */
function intercepts(iv, o = {}) {
  const cut = +o.cut || 0, minLen = +o.minLen || 0, maxDil = +o.maxDil || 0, I = iv.filter(x => x.to > x.from && Number.isFinite(x.v)).sort((a, b) => a.from - b.from), out = [];
  let i = 0;
  while (i < I.length) {
    if (I[i].v < cut) { i++; continue; }
    let j = i, sum = I[i].v * (I[i].to - I[i].from), len = I[i].to - I[i].from;
    for (;;) {
      let k = j + 1; while (k < I.length && I[k].v >= cut && I[k].from - I[k - 1].to < 0.01) { sum += I[k].v * (I[k].to - I[k].from); len += I[k].to - I[k].from; j = k; k++; }
      let w = k, ws = 0, wl = 0; while (w < I.length && I[w].v < cut && I[w].from - I[w - 1].to < 0.01) { ws += I[w].v * (I[w].to - I[w].from); wl += I[w].to - I[w].from; w++; }
      if (w < I.length && I[w].v >= cut && wl > 0 && wl <= maxDil + 1e-9 && I[w].from - I[w - 1].to < 0.01) { const s2 = sum + ws + I[w].v * (I[w].to - I[w].from), l2 = len + wl + (I[w].to - I[w].from); if (s2 / l2 >= cut) { sum = s2; len = l2; j = w; continue; } }
      break;
    }
    const from = I[i].from, to = I[j].to; if (to - from >= minLen - 1e-9) out.push({ from, to, len: to - from, avg: sum / len, gt: sum });
    i = j + 1;
  }
  return out;
}

/* ---------- surfaces from scattered points: thin-plate spline with a linear trend ---------- */
function solve(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; if (Math.abs(M[p][c]) < 1e-12) return null; [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) { if (r === c) continue; const f = M[r][c] / M[c][c]; if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; } }
  return M.map((r, i) => r[n] / r[i]);
}
function tps(pts, smooth = 0) {
  const P = pts.filter(p => p.every(Number.isFinite)), n = P.length; if (n < 3) return null;
  const x0 = P.reduce((s, p) => s + p[0], 0) / n, y0 = P.reduce((s, p) => s + p[1], 0) / n, sc = Math.max(1, ...P.map(p => Math.hypot(p[0] - x0, p[1] - y0)));
  const Q = P.map(p => [(p[0] - x0) / sc, (p[1] - y0) / sc, p[2]]), phi = r => r > 1e-12 ? r * r * Math.log(r) : 0, N = n + 3, A = [], b = [];
  for (let i = 0; i < N; i++) A.push(new Array(N).fill(0));
  for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] = phi(Math.hypot(Q[i][0] - Q[j][0], Q[i][1] - Q[j][1])) + (i === j ? smooth : 0); A[i][n] = A[n][i] = 1; A[i][n + 1] = A[n + 1][i] = Q[i][0]; A[i][n + 2] = A[n + 2][i] = Q[i][1]; b[i] = Q[i][2]; }
  b[n] = b[n + 1] = b[n + 2] = 0; const w = solve(A, b); if (!w) return null;
  const f = (x, y) => { const u = (x - x0) / sc, v = (y - y0) / sc; let z = w[n] + w[n + 1] * u + w[n + 2] * v; for (let i = 0; i < n; i++) z += w[i] * phi(Math.hypot(u - Q[i][0], v - Q[i][1])); return z; };
  f.grad = (x, y, h = 0.5) => [(f(x + h, y) - f(x - h, y)) / (2 * h), (f(x, y + h) - f(x, y - h)) / (2 * h)];
  f.n = n; f.pts = P; f.dmin = (x, y) => Math.min(...P.map(p => Math.hypot(p[0] - x, p[1] - y)));
  return f;
}
// leave-one-out error of the surface (refits; n ≤ 80)
function tpsLOO(pts, smooth = 0) { const P = pts.filter(p => p.every(Number.isFinite)); if (P.length < 5 || P.length > 80) return NaN; let s = 0, c = 0; P.forEach((p, i) => { const f = tps(P.filter((_, j) => j !== i), smooth); if (f) { s += (f(p[0], p[1]) - p[2]) ** 2; c++; } }); return c ? Math.sqrt(s / c) : NaN; }
// first crossing of the hole C + s h with the surface z = f(x, y) (f in the same local frame); bisection after a 0.5 m march
function hitSurface(f, C, h, sMax = 2000, ds = 0.5) {
  const g = s => (C[2] + s * h[2]) - f(C[0] + s * h[0], C[1] + s * h[1]); let a = 0, ga = g(0);
  for (let s = ds; s <= sMax; s += ds) { const gs = g(s); if (Number.isFinite(ga) && Number.isFinite(gs) && Math.sign(gs) !== Math.sign(ga) && ga !== 0) { let lo = a, hi = s; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (Math.sign(g(m)) === Math.sign(ga)) lo = m; else hi = m; } return (lo + hi) / 2; } a = s; ga = gs; }
  return NaN;
}

/* ---------- dip that changes with depth: horizontal offset of the contact, X(D) = ∫ cot δ(z) dz ---------- */
function dipProfile(rows, dDip = 0) {
  const N = rows.filter(r => Number.isFinite(+r.d) && +r.dip > 0 && +r.dip < 90).map(r => ({ d: +r.d, dip: Math.min(89.5, Math.max(1, +r.dip + dDip)) })).sort((a, b) => a.d - b.d);
  if (!N.length) return null;
  const dipAt = D => { if (D <= N[0].d) return N[0].dip; for (let i = 1; i < N.length; i++) if (D <= N[i].d) { const t = (D - N[i - 1].d) / (N[i].d - N[i - 1].d); return N[i - 1].dip + t * (N[i].dip - N[i - 1].dip); } return N[N.length - 1].dip; };
  const step = 0.25, cum = [0];
  const X = D => { if (D <= 0) return D / Math.tan(rad(dipAt(0))); const k = Math.floor(D / step); while (cum.length <= k + 1) { const i = cum.length; cum.push(cum[i - 1] + step / Math.tan(rad(dipAt((i - 0.5) * step)))); } return cum[k] + (D - k * step) / Math.tan(rad(dipAt(D))); };
  return { dipAt, X, nodes: N };
}

/* ---------- spacing study: chance that a randomly placed elliptical lens contains at least one pierce point ---------- */
function spacingMC(o) {
  const a = +o.a, b = +o.b, su = +o.su, sv = +o.sv, n = o.n || 4000, rot = rad(+o.rot || 0); let seed = o.seed || 7;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  let hit = 0, sumK = 0; const cr = Math.cos(rot), sr = Math.sin(rot), R = Math.max(a, b);
  for (let t = 0; t < n; t++) {
    const cu = rnd() * su, cv = rnd() * sv; let k = 0;
    for (let i = Math.floor((cu - R) / su); i <= Math.ceil((cu + R) / su); i++) for (let j = Math.floor((cv - R) / sv); j <= Math.ceil((cv + R) / sv); j++) {
      const du = i * su - cu, dv = j * sv - cv, x = du * cr + dv * sr, y = -du * sr + dv * cr; if ((x / a) ** 2 + (y / b) ** 2 <= 1) k++; }
    if (k) hit++; sumK += k;
  }
  return { p: hit / n, mean: sumK / n };
}

/* ---------- QA/QC ---------- */
function qcStandards(rows) {   // rows {value, expected, sd}
  const R0 = rows.filter(r => [r.value, r.expected, r.sd].every(v => Number.isFinite(+v)) && +r.sd > 0); if (!R0.length) return null;
  const z = R0.map(r => (+r.value - +r.expected) / +r.sd), bias = R0.reduce((s, r) => s + (+r.value - +r.expected) / +r.expected, 0) / R0.length * 100;
  return { n: R0.length, bias, in2: z.filter(v => Math.abs(v) <= 2).length / R0.length, out3: z.filter(v => Math.abs(v) > 3).length, z };
}
function qcBlanks(rows, limit) { const R0 = rows.filter(r => Number.isFinite(+r.value)); if (!R0.length) return null; const f = R0.filter(r => +r.value > +limit).length; return { n: R0.length, fail: f, rate: f / R0.length }; }
function qcDuplicates(rows) {   // rows {orig, value}; HARD = |a − b| / (a + b)
  const R0 = rows.filter(r => Number.isFinite(+r.orig) && Number.isFinite(+r.value) && (+r.orig + +r.value) > 0); if (!R0.length) return null;
  const h = R0.map(r => Math.abs(+r.orig - +r.value) / (+r.orig + +r.value) * 100); return { n: R0.length, hard: h, in10: h.filter(v => v <= 10).length / h.length, in20: h.filter(v => v <= 20).length / h.length };
}

/* ---------- next hole: where a new pierce point adds most, per unit cost (heuristic) ----------
   cand {u, v, cost, w}: position in the plane of the structure, cost, prior weight 0–1; pts: existing pierce points {u, v} */
function nextHoles(cand, pts, spacing, k = 5) {
  const c0 = Math.min(...cand.map(c => c.cost).filter(Number.isFinite)) || 1;
  return cand.filter(c => Number.isFinite(c.cost)).map(c => { const d = pts.length ? Math.min(...pts.map(p => Math.hypot(p.u - c.u, p.v - c.v))) : spacing; return Object.assign({}, c, { gap: d, score: Math.min(1, d / spacing) * (c.w ?? 1) * c0 / c.cost }); })
    .sort((a, b) => b.score - a.score).filter((c, i, A) => A.slice(0, i).every(o => Math.hypot(o.u - c.u, o.v - c.v) >= spacing * 0.5)).slice(0, k);
}

const api = { normal, dirOf, planeOfNormal, lineOf, coreFrame, ocToPlane, planeToOc, proj, poleTP, greatCircle, smallCircle, kmeansAxial, density,
  readLAS, gammaEU, gammaFlags, isCpsUnit, unitClass, toIntervals, intercepts, tps, tpsLOO, hitSurface, dipProfile, spacingMC, qcStandards, qcBlanks, qcDuplicates, nextHoles, solve };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.STX = api;
})(typeof window !== 'undefined' ? window : globalThis);
