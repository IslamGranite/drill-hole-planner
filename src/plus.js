/* Drill Hole Planner: structure from readings and drilled holes, curved holes, Monte Carlo, drainage, tracks, schedule,
   samples, vector layers and exports for mining software. Pure functions, no dependencies beyond dhcore.js (DH).
   Local frame: x east, y north, z up (m), origin at the exposure (hanging-wall contact), as in dhcore.js. */
(function (root) {
'use strict';
const DH = root.DH || (typeof require !== 'undefined' ? require('./dhcore.js') : null);
const R = Math.PI / 180, deg = r => r / R, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm360 = a => ((a % 360) + 360) % 360;

/* ---------- random numbers (seeded, so a plan does not change between redraws) ---------- */
function rng(seed) { let a = seed >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gauss(u) { let s = 0; return () => { if (s) { const v = s; s = 0; return v; } let a, b, q; do { a = 2 * u() - 1; b = 2 * u() - 1; q = a * a + b * b; } while (q >= 1 || q === 0); const f = Math.sqrt(-2 * Math.log(q) / q); s = b * f; return a * f; }; }
function hash(str) { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const quant = (arr, q) => { if (!arr.length) return NaN; const a = Float64Array.from(arr).sort(), i = (a.length - 1) * q, lo = Math.floor(i); return a[lo] + (a[Math.min(a.length - 1, lo + 1)] - a[lo]) * (i - lo); };

/* ---------- planes ---------- */
const poleOf = (dip, dd) => { const n = DH.normal(dip, dd); return n; };                // upward normal = pole direction (reversed)
const planeOf = n => { let v = n[2] < 0 ? n.map(x => -x) : n; const dip = deg(Math.acos(Math.min(1, v[2]))), dd = norm360(deg(Math.atan2(v[0], v[1]))); return { dip, dd }; };
/* Fisher mean of plane readings [{dip, dd}] -> mean plane, kappa, alpha95 (Fisher 1953) */
function fisherMean(rs) {
  const L = rs.filter(r => Number.isFinite(r.dip) && Number.isFinite(r.dd) && r.dip >= 0 && r.dip <= 90); const n = L.length;
  if (!n) return null;
  let s = [0, 0, 0]; const ref = poleOf(L[0].dip, L[0].dd);
  for (const r of L) { let v = poleOf(r.dip, r.dd); if (dot(v, ref) < 0) v = v.map(x => -x); s = s.map((x, i) => x + v[i]); }   // sub-vertical planes: keep poles in one hemisphere
  const Rl = Math.hypot(...s), m = s.map(x => x / Rl), p = planeOf(m);
  const k = n > Rl ? (n - 1) / (n - Rl) : Infinity, a95 = n > 1 && n > Rl ? deg(Math.acos(Math.max(-1, 1 - (n - Rl) / Rl * (Math.pow(20, 1 / (n - 1)) - 1)))) : 0;
  const dev = L.map(r => { const v = poleOf(r.dip, r.dd); return deg(Math.acos(Math.min(1, Math.abs(dot(v, m))))); });
  return { dip: p.dip, dd: p.dd, n, R: Rl, k, a95, sd: Math.sqrt(dev.reduce((a, b) => a + b * b, 0) / n), maxDev: Math.max(...dev) };
}
/* best-fit plane through points; returns dip, dd, normal and residuals. fixDD: keep the dip direction (two points) */
function fitPlane(pts, fixDD) {
  const n = pts.length; if (n < 2) return null;
  if (n === 2 || Number.isFinite(fixDD)) {   // plane containing the strike line through the first point and the mean of the others
    const dd = Number.isFinite(fixDD) ? fixDD : null; if (dd === null) return null;
    const dh = [Math.sin(dd * R), Math.cos(dd * R)], p0 = pts[0]; let sx = 0, sz = 0;
    for (const p of pts.slice(1)) { sx += (p[0] - p0[0]) * dh[0] + (p[1] - p0[1]) * dh[1]; sz += p[2] - p0[2]; }
    let dip = deg(Math.atan2(-sz, sx)), d2 = dd; if (dip < 0) { dip = -dip; d2 = norm360(dd + 180); }
    const nn = DH.normal(dip, d2), c = dot(nn, p0), res = pts.map(p => dot(nn, p) - c);
    return { dip, dd: d2, n: nn, c, res, rms: Math.sqrt(res.reduce((a, b) => a + b * b, 0) / n) };
  }
  const m = [0, 1, 2].map(i => pts.reduce((a, p) => a + p[i], 0) / n), C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (const p of pts) { const d = p.map((v, i) => v - m[i]); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i][j] += d[i] * d[j]; }
  // smallest eigenvector by inverse iteration on (C + eps I)
  const eps = 1e-9 * (C[0][0] + C[1][1] + C[2][2] + 1), A = C.map((r, i) => r.map((v, j) => v + (i === j ? eps : 0)));
  const solve = b => { const M = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < 3; i++) { let k = i; for (let j = i + 1; j < 3; j++) if (Math.abs(M[j][i]) > Math.abs(M[k][i])) k = j; [M[i], M[k]] = [M[k], M[i]]; for (let j = 0; j < 3; j++) if (j !== i) { const f = M[j][i] / M[i][i]; for (let q = i; q < 4; q++) M[j][q] -= f * M[i][q]; } } return M.map((r, i) => r[3] / r[i]); };
  let v = [0.3, 0.2, 1]; for (let it = 0; it < 60; it++) { v = solve(v); const l = Math.hypot(...v); v = v.map(x => x / l); }
  const p = planeOf(v), nn = DH.normal(p.dip, p.dd), c = dot(nn, m), res = pts.map(q => dot(nn, q) - c);
  return { dip: p.dip, dd: p.dd, n: nn, c, res, rms: Math.sqrt(res.reduce((a, b) => a + b * b, 0) / n) };
}

/* ---------- several trenches along strike: structure interpolated along strike ----------
   tr: [{x, y, z (local, z relative to the exposure), dip, dd}] including the main exposure {0,0,0,dip,dd}.
   Returns f(u) -> {A: [x,y,z] contact point on the trace at along-strike u, dip, dd} (piecewise linear, constant beyond the ends). */
function strikeModel(tr, ddMain) {
  const sk = [-Math.cos(ddMain * R), Math.sin(ddMain * R)], L = tr.map(t => Object.assign({ u: t.x * sk[0] + t.y * sk[1] }, t)).sort((a, b) => a.u - b.u);
  const angI = (a, b, f) => { const d = ((b - a) % 360 + 540) % 360 - 180; return norm360(a + d * f); };
  return u => {
    if (L.length === 1) { const t = L[0]; return { A: [t.x + (u - t.u) * sk[0], t.y + (u - t.u) * sk[1], t.z], dip: t.dip, dd: t.dd }; }
    let i = 0; while (i < L.length - 2 && u > L[i + 1].u) i++;
    const a = L[i], b = L[i + 1];
    if (u <= a.u && i === 0) { const k = (u - a.u); const s2 = [-Math.cos(a.dd * R), Math.sin(a.dd * R)]; const sgn = s2[0] * sk[0] + s2[1] * sk[1] >= 0 ? 1 : -1; return { A: [a.x + k * s2[0] * sgn, a.y + k * s2[1] * sgn, a.z], dip: a.dip, dd: a.dd }; }
    if (u >= b.u) { const k = (u - b.u); const s2 = [-Math.cos(b.dd * R), Math.sin(b.dd * R)]; const sgn = s2[0] * sk[0] + s2[1] * sk[1] >= 0 ? 1 : -1; return { A: [b.x + k * s2[0] * sgn, b.y + k * s2[1] * sgn, b.z], dip: b.dip, dd: b.dd }; }
    const f = (u - a.u) / Math.max(1e-9, b.u - a.u);
    return { A: [a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, a.z + (b.z - a.z) * f], dip: a.dip + (b.dip - a.dip) * f, dd: angI(a.dd, b.dd, f) };
  };
}

/* ---------- curved holes (constant build and turn rates; minimum curvature) ---------- */
const dirV = (az, inc) => [Math.sin(az * R) * Math.cos(inc * R), Math.cos(az * R) * Math.cos(inc * R), -Math.sin(inc * R)];
function mincurv(C, st) { // st: [{s, az, inc}] sorted by s -> stations with x,y,z and unit tangent u
  const out = [{ s: st[0].s, az: st[0].az, inc: st[0].inc, p: C.slice(), u: dirV(st[0].az, st[0].inc) }];
  for (let i = 1; i < st.length; i++) {
    const a = st[i - 1], b = st[i], ds = b.s - a.s, u1 = dirV(a.az, a.inc), u2 = dirV(b.az, b.inc), c = Math.max(-1, Math.min(1, dot(u1, u2))), dl = Math.acos(c), rf = dl > 1e-9 ? 2 / dl * Math.tan(dl / 2) : 1;
    const p = out[i - 1].p.map((v, k) => v + ds / 2 * (u1[k] + u2[k]) * rf); out.push({ s: b.s, az: b.az, inc: b.inc, p, u: u2 });
  }
  return out;
}
/* position and unit tangent at distance f along the minimum-curvature arc of one segment (a -> b).
   The segment is a circular arc of constant curvature in the plane of u1 and u2 (or a straight line),
   so the tangent is the spherical interpolation of u1 and u2 and the position follows the same
   balanced-tangent formula over the partial arc. */
function arcAt(a, b, f) {
  const u1 = a.u || dirV(a.az, a.inc), u2 = b.u || dirV(b.az, b.inc), ds = b.s - a.s, t = Math.max(0, Math.min(ds, f));
  const c = Math.max(-1, Math.min(1, dot(u1, u2))), dl = Math.acos(c);
  if (dl < 1e-9 || ds <= 0) return { p: a.p.map((v, k) => v + t * u1[k]), u: u1.slice() };
  const th = dl * t / ds, sd = Math.sin(dl), w1 = Math.sin(dl - th) / sd, w2 = Math.sin(th) / sd;
  const ut = [w1 * u1[0] + w2 * u2[0], w1 * u1[1] + w2 * u2[1], w1 * u1[2] + w2 * u2[2]], rf = th > 1e-9 ? 2 / th * Math.tan(th / 2) : 1;
  return { p: a.p.map((v, k) => v + t / 2 * (u1[k] + ut[k]) * rf), u: ut };
}
function segIndex(P, s) { let lo = 1, hi = P.length - 1; if (s <= P[0].s) return 1; if (s >= P[hi].s) return hi; while (lo < hi) { const m = (lo + hi) >> 1; if (P[m].s < s) lo = m + 1; else hi = m; } return lo; }
// lift: change of inclination, degrees per 100 m (+ = the hole flattens); drift: azimuth change, degrees per 100 m (+ clockwise)
function curvedPath(C, az0, inc0, lift, drift, L, step = 3) {
  const st = []; for (let s = 0; ; s = Math.min(L, s + step)) { st.push({ s, az: az0 + drift * s / 100, inc: Math.max(0.5, Math.min(90, inc0 - lift * s / 100)) }); if (s >= L) break; }
  return mincurv(C, st);
}
function surveyPath(C, survey, L) { // survey [{d, az, inc}] -> stations, extended straight to L
  const S = survey.filter(q => [q.d, q.az, q.inc].every(Number.isFinite)).sort((a, b) => a.d - b.d); if (!S.length) return null;
  const st = [{ s: 0, az: S[0].az, inc: S[0].inc }]; for (const q of S) if (q.d > 0) st.push({ s: q.d, az: q.az, inc: q.inc });
  const last = st[st.length - 1]; if (L > last.s) st.push({ s: L, az: last.az, inc: last.inc });
  return mincurv(C, st);
}
// point at measured depth s, on the arc between stations (beyond the last station: straight on)
function pathAt(P, s) {
  if (P.length < 2) return P[0].p.slice();
  const i = segIndex(P, s), a = P[i - 1], b = P[i];
  if (s > b.s) { const u = b.u || dirV(b.az, b.inc); return b.p.map((v, k) => v + (s - b.s) * u[k]); }
  if (s < a.s) { const u = a.u || dirV(a.az, a.inc); return a.p.map((v, k) => v + (s - a.s) * u[k]); }
  return arcAt(a, b, s - a.s).p;
}
function pathDir(P, s) { if (P.length < 2) return (P[0].u || dirV(P[0].az, P[0].inc)).slice(); const i = segIndex(P, s), a = P[i - 1], b = P[i]; if (s >= b.s) return (b.u || dirV(b.az, b.inc)).slice(); if (s <= a.s) return (a.u || dirV(a.az, a.inc)).slice(); return arcAt(a, b, s - a.s).u; }
// first crossing of n·X = c along the path -> s (NaN if none); the crossing is solved on the arc, not on its chord
function pathHit(P, n, c) {
  const f = s => dot(n, pathAt(P, s)) - c;
  let f0 = dot(n, P[0].p) - c;
  for (let i = 1; i < P.length; i++) {
    const f1 = dot(n, P[i].p) - c; if (f0 === 0) return P[i - 1].s;
    if (f0 * f1 <= 0 && f0 !== f1) { let a = P[i - 1].s, b = P[i].s, fa = f0; for (let it = 0; it < 60 && b - a > 1e-7; it++) { const m = (a + b) / 2, fm = f(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; }
    f0 = f1;
  }
  return NaN;
}
/* aim a curving hole so that it still pierces the hanging-wall contact at the target: adjust the collar azimuth and inclination */
function aimCurved(C, T, n, az0, inc0, lift, drift, L) {
  let az = az0, inc = inc0;
  const miss = (a, i) => { const P = curvedPath(C, a, i, lift, drift, L * 1.6 + 20, 2), s = pathHit(P, n, dot(n, T)); if (!Number.isFinite(s)) return null; const q = pathAt(P, s); return [q[0] - T[0], q[1] - T[1], q[2] - T[2]]; };
  for (let it = 0; it < 25; it++) {
    const e = miss(az, inc); if (!e) return null; if (Math.hypot(...e) < 0.01) break;
    const da = 0.05, ea = miss(az + da, inc), ei = miss(az, inc + da); if (!ea || !ei) return null;
    // least squares on the 3-vector miss: J [daz, dinc] = -e
    const ja = ea.map((v, k) => (v - e[k]) / da), ji = ei.map((v, k) => (v - e[k]) / da);
    const a11 = dot(ja, ja), a12 = dot(ja, ji), a22 = dot(ji, ji), b1 = -dot(ja, e), b2 = -dot(ji, e), det = a11 * a22 - a12 * a12; if (Math.abs(det) < 1e-12) break;
    let x = (b1 * a22 - b2 * a12) / det, y = (a11 * b2 - a12 * b1) / det; const lim = 5; x = Math.max(-lim, Math.min(lim, x)); y = Math.max(-lim, Math.min(lim, y));
    az += x; inc = Math.max(1, Math.min(89.9, inc + y));
  }
  const e = miss(az, inc); return e ? { az: norm360(az), inc, miss: Math.hypot(...e) } : null;
}

/* core windows along a curved path (local structure frame, as dhcore.plan but with the hole following path) */
function tangentAt(P, s) { return pathDir(P, s); }
function windowsOnPath(P, r, path) {
  const zones = [{ o: 0, t: P.t, main: true }].concat((P.zones || []).filter(z => Number.isFinite(+z.o) && +z.t > 0).map((z, k) => ({ o: +z.o, t: +z.t, k: k + 1, name: z.name || '' })));
  const dips = [P.dip]; if (P.dDip > 0) dips.push(Math.max(1, P.dip - P.dDip), Math.min(89.5, P.dip + P.dDip));
  const haloIn = r.fwSide ? P.haloFW : P.haloHW, haloOut = r.fwSide ? P.haloHW : P.haloFW, m = +P.margin || 0, wins = [], hits = [];
  let entry = NaN, exit = NaN, beta = NaN, nhMain = 1;
  for (const z of zones) {
    let a = Infinity, b = -Infinity, e0 = NaN, x0 = NaN;
    for (const dk of dips) {
      const n = DH.normal(dk, P.dd), s1 = pathHit(path, n, -z.o), s2 = pathHit(path, n, -z.o - z.t);
      if (!(s1 > 0 && s2 > 0)) continue;
      const e = Math.min(s1, s2), x = Math.max(s1, s2), nh = Math.max(1e-3, Math.abs(dot(n, tangentAt(path, e))));
      if (dk === P.dip) { e0 = e; x0 = x; if (z.main) { nhMain = nh; beta = deg(Math.asin(Math.min(1, nh))); } }
      a = Math.min(a, e - (haloIn || 0) / nh); b = Math.max(b, x + (haloOut || 0) / nh);
    }
    if (!Number.isFinite(e0)) { hits.push({ k: z.k || 0, o: z.o, t: z.t, name: z.name, miss: true, main: !!z.main }); continue; }
    if (z.main) { entry = e0; exit = x0; }
    hits.push({ k: z.k || 0, o: z.o, t: z.t, name: z.name, entry: e0, exit: x0, main: !!z.main }); wins.push([Math.max(0, a - m), b + m]);
  }
  return { wins, hits, entry, exit, beta, haloInL: (haloIn || 0) / nhMain, haloOutL: (haloOut || 0) / nhMain };
}

/* ---------- Monte Carlo: probabilities of intersection and the core window that covers a chosen probability ----------
   d: {C, az, inc, vertical, lift, drift, eoh, coreFrom, coreTo, windows}  (design; az/inc at the collar)
   s: {dip, dd, t, haloIn, haloOut, zones}  (nominal structure, local frame; zones as in dhcore)
   u: {sDip, sDD, sT (fraction), sXY, sZ, sDev (deg/100 m)}  standard deviations; n runs; conf (e.g. 0.9)
   Each run draws the structure, the collar and the deviation, drills the hole to an extended length and records where it meets
   the two contacts. The probabilities are separate, and each is defined against the planned end of hole (EOH):
     pContact  – the first contact is reached before the EOH;
     pThrough  – the whole zone (both contacts) is crossed before the EOH;
     pInWindow – the zone and both haloes lie inside the planned core window(s) and before the EOH;
     pExtended – the zone is crossed somewhere on the extended path (diagnostic only: says whether deepening would help).
   pHit is kept as an alias of pThrough. The pierce-point scatter is summarised by the covariance of its strike and dip
   offsets: the ellipse axes and orientation come from its eigenvectors, and its empirical coverage is reported. */
function monteCarlo(d, s, u, o = {}) {
  const N = o.n || 1000, rnd = rng(o.seed || 1), g = gauss(rnd), conf = o.conf || 0.9, lo = (1 - conf) / 2, hi = 1 - lo;
  const L = Math.max(d.eoh * 1.5, d.eoh + 30), ents = [], exits = [], fc = [], wl = [], wh = [], su = [], sv = [], sh = [];
  let ext = 0, inWin = 0, through = 0, contact = 0;
  const sk = [-Math.cos(s.dd * R), Math.sin(s.dd * R), 0];
  const nNom = DH.normal(s.dip, s.dd), dipV = [Math.sin(s.dd * R) * Math.cos(s.dip * R), Math.cos(s.dd * R) * Math.cos(s.dip * R), -Math.sin(s.dip * R)];
  const P0 = d.vertical ? curvedPath(d.C, 0, 90, 0, 0, L, 5) : curvedPath(d.C, d.az, d.inc, d.lift || 0, d.drift || 0, L, 3);
  const sNom = pathHit(P0, nNom, 0), pierce0 = Number.isFinite(sNom) ? pathAt(P0, sNom) : null;
  const W = d.windows || [[d.coreFrom, d.coreTo]];
  for (let k = 0; k < N; k++) {
    const dip = Math.max(1, Math.min(89.9, s.dip + g() * (u.sDip || 0))), dd = s.dd + g() * (u.sDD || 0), t = Math.max(0.01, s.t * (1 + g() * (u.sT || 0)));
    const C = [d.C[0] + g() * (u.sXY || 0), d.C[1] + g() * (u.sXY || 0), d.C[2] + g() * (u.sZ || 0)];
    const lift = (d.lift || 0) + g() * (u.sDev || 0), drift = (d.drift || 0) + g() * (u.sDev || 0) * (d.vertical ? 0 : 1);
    let P;
    if (d.vertical) { const tilt = Math.abs(g() * (u.sDev || 0)), az = rnd() * 360; P = curvedPath(C, az, 90, tilt, 0, L, 5); }
    else P = curvedPath(C, d.az, d.inc, lift, drift, L, 3);
    const n = DH.normal(dip, dd), s1 = pathHit(P, n, 0), s2 = pathHit(P, n, -t);
    const e1 = [s1, s2].filter(v => v > 0), f1 = e1.length ? Math.min(...e1) : Infinity; fc.push(f1); if (f1 <= d.eoh) contact++;
    if (!(s1 > 0 && s2 > 0)) continue;
    const e = Math.min(s1, s2), x = Math.max(s1, s2);
    const beta = Math.max(0.05, Math.abs(dot(n, pathDir(P, e))));
    const a = e - (s.haloIn || 0) / beta, b = x + (s.haloOut || 0) / beta;
    ext++; ents.push(e); exits.push(x); wl.push(a); wh.push(b);
    if (x <= d.eoh) through++;
    if (b <= d.eoh + 1e-9 && W.some(w => a >= w[0] - 1e-9 && b <= w[1] + 1e-9)) inWin++;
    if (pierce0) { const q = pathAt(P, e); const dv = [q[0] - pierce0[0], q[1] - pierce0[1], q[2] - pierce0[2]]; su.push(dot(dv, sk)); sv.push(dot(dv, dipV)); sh.push(q[2] - pierce0[2]); }
  }
  const ell = scatterEllipse(su, sv, conf);
  return { n: N, pHit: through / N, pThrough: through / N, pContact: contact / N, pExtended: ext / N, pReach: through / N, pInWindow: inWin / N,
    winLo: quant(wl, lo), winHi: quant(wh, hi), entryLo: quant(ents, lo), exitHi: quant(exits, hi), exit95: quant(exits, 0.95),
    sdStrike: ell.sdU, sdDip: ell.sdV, ellA: ell.a, ellB: ell.b, ellAng: ell.ang, ellCov: ell.cov, ellAxisA: ell.axA, ellAxisB: ell.axB,
    scatter: su.slice(0, 300).map((x, i) => [x, sv[i], sh[i]]), pierce0, conf,
    // coverage of any window by the simulated zone-plus-halo intervals (to re-check a window after it has been changed)
    coverage: (wins, eoh = d.eoh) => N ? wl.reduce((c, aa, i) => c + ((wh[i] <= eoh + 1e-9 && wins.some(w => aa >= w[0] - 1e-9 && wh[i] <= w[1] + 1e-9)) ? 1 : 0), 0) / N : NaN,
    // all three probabilities again for a final design (windows and EOH changed after sizing), from the same simulated holes
    recheck(wins, eoh = d.eoh) { const pc = N ? fc.filter(v => v <= eoh + 1e-9).length / N : NaN, pt = N ? exits.filter(x => x <= eoh + 1e-9).length / N : NaN;
      return { pContact: pc, pThrough: pt, pHit: pt, pInWindow: this.coverage(wins, eoh), eoh, windows: wins.map(w => w.slice()) }; } };
}
/* lens targets for one hole or a fan of holes, with one geological realization shared by all the holes of a trial.
   P: structure with P.xs; holes: [{C, az, inc, eoh, pad}] (grid azimuth, inclination below horizontal, collar in the local frame;
   holes with the same pad id share the collar survey error). o: {n, seed, r, len, D, sLens, dDip, dDd, dXY, dZ, lift, drift, sDev}.
   Per trial: both faults and the lens centre are drawn once; each pad's collar error is drawn once; each hole then gets its own
   deviation (lift and drift ± sDev, 1 sd, °/100 m) and is followed along its curved path. A hole hits if it passes through the
   lens (|along-line offset| ≤ len/2 and distance to the line ≤ r). Rejected realizations (faults too close to parallel) count as
   misses. Returns per-hole p, the chance that at least one hole of the fan hits (pAny), and the count of rejected trials. */
function lensFanMC(P, holes, o = {}) {
  const N = o.n || 1000, { gauss } = DH.xsRng(o.seed || 12345), sd = v => (+v || 0) / 2, r = +o.r || 4, len = +o.len > 0 ? +o.len : 20;
  const hitK = holes.map(() => 0), dK = holes.map(() => []); let any = 0, rej = 0;
  for (let k = 0; k < N; k++) {
    const X = DH.xsRealize(P, o, gauss); if (X.err) { rej++; continue; }
    const a0 = o.D / Math.sin(X.plunge * R) + gauss() * (+o.sLens || 0), padErr = new Map();
    let anyHit = false;
    holes.forEach((h, j) => {
      const key = h.pad == null ? 'h' + j : 'p' + h.pad;
      if (!padErr.has(key)) padErr.set(key, [gauss() * sd(o.dXY), gauss() * sd(o.dXY), gauss() * sd(o.dZ)]);
      const e = padErr.get(key), C = [h.C[0] + e[0], h.C[1] + e[1], h.C[2] + e[2]];
      const lift = (+o.lift || 0) + gauss() * (+o.sDev || 0), drift = (+o.drift || 0) + gauss() * (+o.sDev || 0);
      const path = curvedPath(C, h.az, h.inc, lift, drift, h.eoh, 2), pts = [], ds = Math.min(0.25, r / 4);
      for (let s2 = 0; s2 <= h.eoh + 1e-9; s2 += ds) pts.push(pathAt(path, s2));
      const lh = DH.lensHit(X, a0, len, r, pts); dK[j].push(lh.dMin); if (lh.hit) { hitK[j]++; anyHit = true; }
    });
    if (anyHit) any++;
  }
  const q = (a, p) => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[Math.min(b.length - 1, Math.floor(p * b.length))] : NaN; };
  return { n: N, rejected: rej, pAny: any / N, holes: holes.map((h, j) => ({ p: hitK[j] / N, d50: q(dK[j], 0.5), d90: q(dK[j], 0.9) })) };
}
/* covariance ellipse of 2-D offsets (u = along strike, v = down dip) for probability conf: semi-axes along the eigenvectors,
   radius factor of a bivariate normal, sqrt(-2 ln(1 - conf)); cov = fraction of the simulated points actually inside it */
function scatterEllipse(us, vs, conf) {
  const n = us.length; if (n < 3) return { a: 0, b: 0, ang: 0, cov: NaN, sdU: 0, sdV: 0, axA: [1, 0], axB: [0, 1] };
  const mu = us.reduce((x, y) => x + y, 0) / n, mv = vs.reduce((x, y) => x + y, 0) / n;
  let cuu = 0, cvv = 0, cuv = 0; for (let i = 0; i < n; i++) { const a = us[i] - mu, b = vs[i] - mv; cuu += a * a; cvv += b * b; cuv += a * b; }
  cuu /= n - 1; cvv /= n - 1; cuv /= n - 1;
  const tr = cuu + cvv, det = cuu * cvv - cuv * cuv, disc = Math.sqrt(Math.max(0, tr * tr / 4 - det)), l1 = tr / 2 + disc, l2 = Math.max(0, tr / 2 - disc);
  const ang = 0.5 * Math.atan2(2 * cuv, cuu - cvv), axA = [Math.cos(ang), Math.sin(ang)], axB = [-Math.sin(ang), Math.cos(ang)], k = Math.sqrt(-2 * Math.log(1 - conf));
  let inside = 0; for (let i = 0; i < n; i++) { const a = us[i] - mu, b = vs[i] - mv, pa = a * axA[0] + b * axA[1], pb = a * axB[0] + b * axB[1]; if ((l1 > 0 ? pa * pa / l1 : 0) + (l2 > 0 ? pb * pb / l2 : 0) <= k * k) inside++; }
  return { a: k * Math.sqrt(l1), b: k * Math.sqrt(l2), ang: ang / R, cov: inside / n, sdU: Math.sqrt(cuu), sdV: Math.sqrt(cvv), axA, axB };
}

/* ---------- drainage: priority-flood filling, D8 flow accumulation, distance to channels ---------- */
function drainage(g, minArea, buffer) {
  const n = g.nx, m = g.ny, N = n * m, z = new Float64Array(N), done = new Uint8Array(N);
  for (let i = 0; i < N; i++) z[i] = Number.isFinite(g.z[i]) ? g.z[i] : -Infinity;
  // binary heap of cell indices keyed by elevation
  const H = new Int32Array(N + 1), K = new Float64Array(N + 1); let hn = 0;
  const push = (i, v) => { let c = ++hn; H[c] = i; K[c] = v; while (c > 1 && K[c >> 1] > K[c]) { const p = c >> 1; [H[p], H[c]] = [H[c], H[p]]; [K[p], K[c]] = [K[c], K[p]]; c = p; } };
  const pop = () => { const r = H[1]; H[1] = H[hn]; K[1] = K[hn]; hn--; let c = 1; for (;;) { let l = c * 2, s = c; if (l <= hn && K[l] < K[s]) s = l; if (l + 1 <= hn && K[l + 1] < K[s]) s = l + 1; if (s === c) break; [H[s], H[c]] = [H[c], H[s]]; [K[s], K[c]] = [K[c], K[s]]; c = s; } return r; };
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = j * n + i; if (i === 0 || j === 0 || i === n - 1 || j === m - 1 || z[k] === -Infinity) { done[k] = 1; push(k, z[k]); } }
  const DI = [1, 1, 0, -1, -1, -1, 0, 1], DJ = [0, 1, 1, 1, 0, -1, -1, -1], order = new Int32Array(N); let no = 0;
  const eps = 1e-6;
  while (hn) { const k = pop(); order[no++] = k; const i = k % n, j = (k / n) | 0;
    for (let d = 0; d < 8; d++) { const ii = i + DI[d], jj = j + DJ[d]; if (ii < 0 || jj < 0 || ii >= n || jj >= m) continue; const q = jj * n + ii; if (done[q]) continue; done[q] = 1; if (z[q] <= z[k]) z[q] = z[k] + eps; push(q, z[q]); } }
  // flow directions on the filled surface (steepest descent), accumulate from high to low
  const acc = new Float64Array(N).fill(1), rec = new Int32Array(N).fill(-1);
  for (let k = 0; k < N; k++) { if (z[k] === -Infinity) continue; const i = k % n, j = (k / n) | 0; let best = 0, bq = -1;
    for (let d = 0; d < 8; d++) { const ii = i + DI[d], jj = j + DJ[d]; if (ii < 0 || jj < 0 || ii >= n || jj >= m) continue; const q = jj * n + ii; if (z[q] === -Infinity) continue; const sl = (z[k] - z[q]) / (d % 2 ? Math.SQRT2 : 1); if (sl > best) { best = sl; bq = q; } }
    rec[k] = bq; }
  for (let t = no - 1; t >= 0; t--) { const k = order[t]; if (rec[k] >= 0) acc[rec[k]] += acc[k]; }
  const cellA = g.dx * g.dx, chan = new Uint8Array(N); for (let k = 0; k < N; k++) if (acc[k] * cellA >= minArea && z[k] !== -Infinity) chan[k] = 1;
  // distance to the nearest channel cell (two-pass chamfer, metres)
  const dist = new Float32Array(N).fill(1e9); for (let k = 0; k < N; k++) if (chan[k]) dist[k] = 0;
  const a = g.dx, b = g.dx * Math.SQRT2;
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = j * n + i; let v = dist[k]; if (i > 0) v = Math.min(v, dist[k - 1] + a); if (j > 0) { v = Math.min(v, dist[k - n] + a); if (i > 0) v = Math.min(v, dist[k - n - 1] + b); if (i < n - 1) v = Math.min(v, dist[k - n + 1] + b); } dist[k] = v; }
  for (let j = m - 1; j >= 0; j--) for (let i = n - 1; i >= 0; i--) { const k = j * n + i; let v = dist[k]; if (i < n - 1) v = Math.min(v, dist[k + 1] + a); if (j < m - 1) { v = Math.min(v, dist[k + n] + a); if (i < n - 1) v = Math.min(v, dist[k + n + 1] + b); if (i > 0) v = Math.min(v, dist[k + n - 1] + b); } dist[k] = v; }
  const at = (x, y) => { const i = Math.round((x - g.x0) / g.dx), j = Math.round((y - g.y0) / g.dx); if (i < 0 || j < 0 || i >= n || j >= m) return NaN; return dist[j * n + i]; };
  const area = (x, y) => { const i = Math.round((x - g.x0) / g.dx), j = Math.round((y - g.y0) / g.dx); if (i < 0 || j < 0 || i >= n || j >= m) return NaN; return acc[j * n + i] * cellA; };
  return { acc, chan, dist, at, area, minArea, buffer, nChan: chan.reduce((s, v) => s + v, 0) };
}

/* ---------- access tracks: least-cost paths on the DEM with a maximum grade ----------
   start [x,y]; goals [[x,y],...]; o: {maxGrade (deg), cell (m, coarsening), blocked(x,y)} -> {paths: [[[x,y],...]|null], len: [m], newLen (union, m)} */
function tracks(g, start, goals, o = {}) {
  const f = Math.max(1, Math.round((o.cell || g.dx) / g.dx), Math.ceil(Math.max(g.nx, g.ny) / 400)), n = Math.floor((g.nx - 1) / f) + 1, m = Math.floor((g.ny - 1) / f) + 1, dx = g.dx * f, N = n * m, tg = Math.tan((o.maxGrade || 12) * R);
  const Z = new Float64Array(N); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const v = g.z[(j * f) * g.nx + i * f]; Z[j * n + i] = Number.isFinite(v) ? v : NaN; }
  const X = i => g.x0 + i * dx, Y = j => g.y0 + j * dx, idx = (x, y) => { const i = Math.round((x - g.x0) / dx), j = Math.round((y - g.y0) / dx); return i < 0 || j < 0 || i >= n || j >= m ? -1 : j * n + i; };
  const blocked = new Uint8Array(N); if (o.blocked) for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) if (o.blocked(X(i), Y(j))) blocked[j * n + i] = 1;
  const s0 = idx(start[0], start[1]); if (s0 < 0 || !Number.isFinite(Z[s0])) return { err: 'startOut' };
  const dist = new Float64Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), H = new Int32Array(N * 8 + 8), K = new Float64Array(N * 8 + 8); let hn = 0; // lazy deletion: a cell can be queued up to 8 times
  const push = (i, v) => { let c = ++hn; H[c] = i; K[c] = v; while (c > 1 && K[c >> 1] > K[c]) { const p = c >> 1; [H[p], H[c]] = [H[c], H[p]]; [K[p], K[c]] = [K[c], K[p]]; c = p; } };
  let popK = 0; const pop = () => { const r = H[1]; popK = K[1]; H[1] = H[hn]; K[1] = K[hn]; hn--; let c = 1; for (;;) { let l = c * 2, s = c; if (l <= hn && K[l] < K[s]) s = l; if (l + 1 <= hn && K[l + 1] < K[s]) s = l + 1; if (s === c) break; [H[s], H[c]] = [H[c], H[s]]; [K[s], K[c]] = [K[c], K[s]]; c = s; } return r; };
  const DI = [1, 1, 0, -1, -1, -1, 0, 1], DJ = [0, 1, 1, 1, 0, -1, -1, -1];
  dist[s0] = 0; push(s0, 0); const goalIdx = goals.map(p => idx(p[0], p[1])); let left = new Set(goalIdx.filter(k => k >= 0));
  while (hn && left.size) { const k = pop(); if (popK > dist[k] + 1e-9) continue; left.delete(k);
    const i = k % n, j = (k / n) | 0;
    for (let d = 0; d < 8; d++) { const ii = i + DI[d], jj = j + DJ[d]; if (ii < 0 || jj < 0 || ii >= n || jj >= m) continue; const q = jj * n + ii; if (blocked[q] || !Number.isFinite(Z[q])) continue;
      const run = dx * (d % 2 ? Math.SQRT2 : 1), rise = Math.abs(Z[q] - Z[k]); if (rise / run > tg) continue;
      const c = dist[k] + Math.hypot(run, rise) * (1 + 2 * rise / run); if (c < dist[q]) { dist[q] = c; prev[q] = k; push(q, c); } } }
  const used = new Uint8Array(N), paths = [], len = [];
  for (const k of goalIdx) { if (k < 0 || !Number.isFinite(dist[k])) { paths.push(null); len.push(NaN); continue; }
    const pts = []; let c = k, L = 0; while (c >= 0) { pts.push([X(c % n), Y((c / n) | 0)]); const p = prev[c]; if (p >= 0) L += Math.hypot(X(c % n) - X(p % n), Y((c / n) | 0) - Y((p / n) | 0), Z[c] - Z[p]); used[c] = 1; c = p; }
    paths.push(pts.reverse()); len.push(L); }
  let newLen = 0; for (let k = 0; k < N; k++) if (used[k] && prev[k] >= 0 && used[prev[k]]) { const p = prev[k]; newLen += Math.hypot(X(k % n) - X(p % n), Y((k / n) | 0) - Y((p / n) | 0)); }
  return { paths, len, newLen, cell: dx };
}

/* ---------- polygons ---------- */
function inRing(x, y, ring) { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
function inPolygon(x, y, rings) { if (!rings.length || !inRing(x, y, rings[0])) return false; for (let k = 1; k < rings.length; k++) if (inRing(x, y, rings[k])) return false; return true; }

/* ---------- vector data: GeoJSON, KML, shapefile, CSV points -> features in source coordinates ----------
   feature: {type: 'Point'|'Line'|'Polygon', coords: [[x,y],...] | [[[x,y],...] rings], props: {}} */
function fromGeoJSON(o) {
  const F = [], add = (g, p) => { if (!g) return; const t = g.type, c = g.coordinates;
    if (t === 'Point') F.push({ type: 'Point', coords: [c], props: p }); else if (t === 'MultiPoint') c.forEach(q => F.push({ type: 'Point', coords: [q], props: p }));
    else if (t === 'LineString') F.push({ type: 'Line', coords: c, props: p }); else if (t === 'MultiLineString') c.forEach(q => F.push({ type: 'Line', coords: q, props: p }));
    else if (t === 'Polygon') F.push({ type: 'Polygon', coords: c, props: p }); else if (t === 'MultiPolygon') c.forEach(q => F.push({ type: 'Polygon', coords: q, props: p }));
    else if (t === 'GeometryCollection') g.geometries.forEach(q => add(q, p)); };
  if (o.type === 'FeatureCollection') o.features.forEach(f => add(f.geometry, f.properties || {})); else if (o.type === 'Feature') add(o.geometry, o.properties || {}); else add(o, {});
  return F;
}
function fromKML(text) {
  const F = [], pm = text.match(/<Placemark[\s\S]*?<\/Placemark>/gi) || [];
  const tag = (s, t) => { const m = s.match(new RegExp('<(?:\\w+:)?' + t + '[^>]*>([\\s\\S]*?)<\\/(?:\\w+:)?' + t + '>', 'i')); return m ? m[1].trim() : ''; };
  const coords = s => s.trim().split(/\s+/).map(q => q.split(',').map(Number)).filter(q => q.length >= 2 && Number.isFinite(q[0]) && Number.isFinite(q[1])).map(q => [q[0], q[1]]);
  for (const p of pm) {
    const props = { name: tag(p, 'name').replace(/<!\[CDATA\[|\]\]>/g, '') };
    for (const m of p.matchAll(/<Data\s+name="([^"]+)"[^>]*>\s*<value>([\s\S]*?)<\/value>/gi)) props[m[1]] = m[2].trim();
    for (const m of p.matchAll(/<SimpleData\s+name="([^"]+)"[^>]*>([\s\S]*?)<\/SimpleData>/gi)) props[m[1]] = m[2].trim();
    for (const m of p.matchAll(/<Polygon[\s\S]*?<\/Polygon>/gi)) { const rings = []; const ob = m[0].match(/<outerBoundaryIs>[\s\S]*?<\/outerBoundaryIs>/i); if (ob) rings.push(coords(tag(ob[0], 'coordinates'))); for (const ib of m[0].matchAll(/<innerBoundaryIs>[\s\S]*?<\/innerBoundaryIs>/gi)) rings.push(coords(tag(ib[0], 'coordinates'))); if (rings.length && rings[0].length > 2) F.push({ type: 'Polygon', coords: rings, props }); }
    const noPoly = p.replace(/<Polygon[\s\S]*?<\/Polygon>/gi, '');
    for (const m of noPoly.matchAll(/<LineString[\s\S]*?<\/LineString>/gi)) { const c = coords(tag(m[0], 'coordinates')); if (c.length > 1) F.push({ type: 'Line', coords: c, props }); }
    for (const m of noPoly.matchAll(/<Point[\s\S]*?<\/Point>/gi)) { const c = coords(tag(m[0], 'coordinates')); if (c.length) F.push({ type: 'Point', coords: [c[0]], props }); }
  }
  return F;
}
function readDBF(buf) {
  const dv = new DataView(buf), n = dv.getUint32(4, true), hl = dv.getUint16(8, true), rl = dv.getUint16(10, true), fields = [], dec = new TextDecoder('latin1');
  for (let p = 32; p < hl - 1 && new Uint8Array(buf)[p] !== 0x0D; p += 32) { const name = dec.decode(new Uint8Array(buf, p, 11)).replace(/\0.*$/, ''); fields.push({ name, type: String.fromCharCode(dv.getUint8(p + 11)), len: dv.getUint8(p + 16) }); }
  const out = []; let utf; try { utf = new TextDecoder('utf-8', { fatal: true }); } catch (e) { utf = null; }
  for (let r = 0; r < n; r++) { let p = hl + r * rl + 1; const o = {}; for (const f of fields) { const raw = new Uint8Array(buf, p, f.len); let s; try { s = utf ? utf.decode(raw) : dec.decode(raw); } catch (e) { s = dec.decode(raw); } s = s.trim(); o[f.name] = (f.type === 'N' || f.type === 'F') && s !== '' ? +s : s; p += f.len; } out.push(o); }
  return out;
}
function readSHP(buf, dbf) {
  const dv = new DataView(buf), F = [], recs = dbf ? readDBF(dbf) : []; let p = 100, k = 0;
  while (p + 8 <= buf.byteLength) {
    const len = dv.getInt32(p + 4, false) * 2, q = p + 8, t = dv.getInt32(q, true), props = recs[k] || {}; k++;
    if (t === 1 || t === 11 || t === 21) F.push({ type: 'Point', coords: [[dv.getFloat64(q + 4, true), dv.getFloat64(q + 12, true)]], props });
    else if (t === 8 || t === 18 || t === 28) { const np = dv.getInt32(q + 36, true); for (let i = 0; i < np; i++) F.push({ type: 'Point', coords: [[dv.getFloat64(q + 40 + i * 16, true), dv.getFloat64(q + 48 + i * 16, true)]], props }); }
    else if ([3, 5, 13, 15, 23, 25].includes(t)) {
      const nparts = dv.getInt32(q + 36, true), np = dv.getInt32(q + 40, true), parts = []; for (let i = 0; i < nparts; i++) parts.push(dv.getInt32(q + 44 + i * 4, true));
      const pts = []; const p0 = q + 44 + nparts * 4; for (let i = 0; i < np; i++) pts.push([dv.getFloat64(p0 + i * 16, true), dv.getFloat64(p0 + i * 16 + 8, true)]);
      const rings = parts.map((s, i) => pts.slice(s, i + 1 < nparts ? parts[i + 1] : np));
      if (t % 10 === 3) rings.forEach(r => F.push({ type: 'Line', coords: r, props }));
      else { // group: outer rings are clockwise in shapefiles
        const area = r => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]); return a / 2; };
        let cur = null; for (const r of rings) { if (area(r) <= 0 || !cur) { cur = { type: 'Polygon', coords: [r], props }; F.push(cur); } else cur.coords.push(r); }
      }
    }
    p = q + len;
  }
  return F;
}
function fromCSV(text) { // header with x/y (or E/N, lon/lat) and optional value columns
  const lines = text.split(/\r?\n/).filter(l => l.trim()), sep = /;/.test(lines[0]) && !/,/.test(lines[0]) ? ';' : /\t/.test(lines[0]) ? '\t' : ',';
  const head = lines[0].split(sep).map(h => h.trim().replace(/^"|"$/g, '')), low = head.map(h => h.toLowerCase());
  const find = names => low.findIndex(h => names.includes(h));
  let ix = find(['x', 'e', 'east', 'easting', 'lon', 'long', 'longitude']), iy = find(['y', 'n', 'north', 'northing', 'lat', 'latitude']);
  if (ix < 0 || iy < 0) throw new Error('CSV needs columns x and y (or E/N, lon/lat)');
  const F = []; for (const l of lines.slice(1)) { const c = l.split(sep).map(s => s.trim().replace(/^"|"$/g, '')); if (c[ix] === '' || c[iy] === '' || c[ix] == null || c[iy] == null) continue; const x = +c[ix], y = +c[iy]; if (!Number.isFinite(x) || !Number.isFinite(y)) continue; const props = {}; head.forEach((h, i) => { if (i !== ix && i !== iy) props[h] = c[i] !== '' && Number.isFinite(+c[i]) ? +c[i] : c[i]; }); F.push({ type: 'Point', coords: [[x, y]], props }); }
  return { features: F, geoGuess: /lon|lat/.test(low[ix] + low[iy]) };
}

/* ---------- delimited text and XLSX tables ---------- */
function parseDelimited(text) {
  text = String(text).replace(/^﻿/, '');
  const first = text.split(/\r?\n/).find(l => l.trim()) || '', cnt = c => (first.match(new RegExp(c === '|' ? '\\|' : c, 'g')) || []).length;
  const cands = ['\t', ';', ',', '|'], sep = cands.reduce((a, c) => cnt(c) > cnt(a) ? c : a, '\t');
  const rows = []; let row = [], cell = '', q = false;
  if (cnt(sep) === 0) { // whitespace-separated
    return text.split(/\r?\n/).filter(l => l.trim()).map(l => l.trim().split(/\s+/));
  }
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; continue; }
    if (ch === '"' && cell === '') { q = true; continue; }
    if (ch === sep) { row.push(cell); cell = ''; continue; }
    if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); cell = ''; if (row.some(c => c.trim() !== '')) rows.push(row); row = []; continue; }
    cell += ch;
  }
  row.push(cell); if (row.some(c => c.trim() !== '')) rows.push(row);
  if (sep === ';') rows.forEach(r => r.forEach((c, k) => { if (/^\s*-?\d+,\d+\s*$/.test(c)) r[k] = c.replace(',', '.'); }));   // decimal commas
  return rows.map(r => r.map(c => c.trim()));
}
function num(v) { if (v === null || v === undefined) return NaN; if (typeof v === 'number') return v; const t = String(v).trim().replace(/\s/g, ''); if (t === '') return NaN; return +(/^-?\d+,\d+$/.test(t) ? t.replace(',', '.') : t); }
async function readXLSX(buf, unzip) {
  const z = await unzip(buf), txt = async n => { const g = z.get(n) || z.get(n.replace(/^\//, '')); return g ? new TextDecoder().decode(await g()) : null; };
  const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (m, d) => String.fromCharCode(+d)).replace(/&amp;/g, '&');
  const wb = await txt('xl/workbook.xml'); if (!wb) throw new Error('not an Excel .xlsx file');
  const rels = await txt('xl/_rels/workbook.xml.rels') || '', relMap = {};
  for (const m of rels.matchAll(/<Relationship\b[^>]*>/g)) { const id = (m[0].match(/Id="([^"]+)"/) || [])[1], tg = (m[0].match(/Target="([^"]+)"/) || [])[1]; if (id && tg) relMap[id] = tg.replace(/^\/?xl\//, '').replace(/^\//, ''); }
  const sstX = await txt('xl/sharedStrings.xml'), sst = [];
  if (sstX) for (const m of sstX.matchAll(/<si>([\s\S]*?)<\/si>/g)) sst.push(unesc([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(q => q[1]).join('')));
  const sheets = [];
  for (const m of wb.matchAll(/<sheet\b[^>]*>/g)) {
    const name = unesc((m[0].match(/name="([^"]*)"/) || [])[1] || 'Sheet'), rid = (m[0].match(/r:id="([^"]+)"/) || [])[1], path = 'xl/' + (relMap[rid] || 'worksheets/sheet' + (sheets.length + 1) + '.xml');
    const x = await txt(path); if (!x) continue; const rows = [];
    for (const r of x.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>|<row\b[^>]*\/>/g)) {
      const ri = +((r[0].match(/\br="(\d+)"/) || [])[1] || rows.length + 1) - 1, out = [];
      for (const c of (r[1] || '').matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const at = c[1], ref = (at.match(/r="([A-Z]+)\d+"/) || [])[1], t = (at.match(/t="([^"]+)"/) || [])[1], body = c[2] || '';
        let col = out.length; if (ref) { col = 0; for (const ch of ref) col = col * 26 + ch.charCodeAt(0) - 64; col--; }
        const v = (body.match(/<v>([\s\S]*?)<\/v>/) || [])[1]; let val = '';
        if (t === 's') val = sst[+v] ?? ''; else if (t === 'inlineStr') val = unesc([...body.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(q => q[1]).join('')); else if (t === 'str' || t === 'e') val = unesc(v || ''); else if (t === 'b') val = v === '1' ? 'TRUE' : 'FALSE'; else val = v !== undefined ? +v : '';
        out[col] = val;
      }
      rows[ri] = Array.from(out, v => v === undefined ? '' : v);
    }
    sheets.push({ name, rows: Array.from(rows, r => r || []).filter(r => r.some(v => v !== '' && v !== undefined)) });
  }
  return sheets;
}

/* ---------- DXF (lines, polylines, points, text, circles) ---------- */
function readDXF(text) {
  const L = String(text).split(/\r?\n/), F = []; let i = 0;
  const pairs = []; for (let k = 0; k + 1 < L.length; k += 2) pairs.push([+L[k].trim(), L[k + 1].trim()]);
  let inEnt = false, cur = null, poly = null;
  const flush = () => { if (!cur) return; const e = cur; cur = null;
    if (e.type === 'LINE') F.push({ type: 'Line', coords: [[e[10], e[20]], [e[11], e[21]]], props: { layer: e[8] } });
    else if (e.type === 'POINT') F.push({ type: 'Point', coords: [[e[10], e[20]]], props: { layer: e[8] } });
    else if (e.type === 'TEXT' || e.type === 'MTEXT') F.push({ type: 'Point', coords: [[e[10], e[20]]], props: { layer: e[8], text: (e[1] || '').replace(/\\P/g, ' ') } });
    else if (e.type === 'CIRCLE') { const r = []; for (let k = 0; k <= 36; k++) r.push([e[10] + e[40] * Math.cos(k * Math.PI / 18), e[20] + e[40] * Math.sin(k * Math.PI / 18)]); F.push({ type: 'Polygon', coords: [r], props: { layer: e[8] } }); }
    else if (e.type === 'LWPOLYLINE' && e.pts.length > 1) { const closed = (e[70] & 1) === 1; F.push(closed && e.pts.length > 2 ? { type: 'Polygon', coords: [[...e.pts, e.pts[0]]], props: { layer: e[8] } } : { type: 'Line', coords: e.pts, props: { layer: e[8] } }); } };
  for (const [c, v] of pairs) {
    if (c === 0 && v === 'SECTION') { inEnt = false; continue; }
    if (c === 2 && (v === 'ENTITIES' || v === 'BLOCKS')) { inEnt = v === 'ENTITIES'; continue; }
    if (!inEnt) continue;
    if (c === 0) {
      if (cur && cur.type === 'VERTEX' && poly) { poly.pts.push([cur[10], cur[20]]); cur = null; }
      if (poly && v === 'VERTEX') { cur = { type: 'VERTEX' }; continue; }
      if (poly && v === 'SEQEND') { cur = null; const closed = (poly[70] & 1) === 1; if (poly.pts.length > 1) F.push(closed && poly.pts.length > 2 ? { type: 'Polygon', coords: [[...poly.pts, poly.pts[0]]], props: { layer: poly[8] } } : { type: 'Line', coords: poly.pts, props: { layer: poly[8] } }); poly = null; continue; }
      flush();
      if (v === 'POLYLINE') { poly = { pts: [], 70: 0 }; cur = null; continue; }
      if (v === 'ENDSEC') { inEnt = false; continue; }
      cur = { type: v, pts: [] }; continue;
    }
    const tgt = cur && cur.type === 'VERTEX' ? cur : cur || poly; if (!tgt) continue;
    if (c === 8 || c === 1) tgt[c] = v; else if (c === 70 || c === 90) tgt[c] = +v; else if ([10, 20, 11, 21, 40].includes(c)) { tgt[c] = +v; if (tgt.type === 'LWPOLYLINE') { if (c === 10) tgt.pts.push([+v, NaN]); else if (c === 20 && tgt.pts.length) tgt.pts[tgt.pts.length - 1][1] = +v; } }
  }
  flush(); void i;
  return F.filter(f => f.coords.flat(2).every(Number.isFinite));
}

/* ---------- per hole: casing, logging, samples, time ---------- */
function holeExtras(r, o) {
  const sinI = Math.max(0.05, -r.h[2]);
  const casing = o.overburden > 0 ? Math.min(r.eoh, o.overburden / sinI + 1) : 0;
  const gamma = o.gamma ? r.eoh : 0;
  const coreLen = r.coreM || 0, percLen = r.percM || 0;
  const nCore = o.sCore > 0 ? Math.ceil(coreLen / o.sCore) : 0, nPerc = o.sPerc > 0 ? Math.ceil(percLen / o.sPerc) : 0, nS = nCore + nPerc, nQ = Math.ceil(nS * (o.qaqc || 0) / 100);
  const assay = (nS + nQ) * (o.cAssay || 0), logCost = gamma * (o.cGamma || 0), casCost = casing * (o.cCasing || 0);
  // core below the HQ/NQ change: costed at the NQ rate
  let nq = 0; if (o.nqFrom > 0 && o.cCoreNQ > 0 && r.windows) for (const w of r.windows) nq += Math.max(0, w[1] - Math.max(w[0], o.nqFrom));
  const nqSave = nq * ((o.cCore || 0) - o.cCoreNQ);
  const days = (o.rPerc > 0 ? percLen / o.rPerc : 0) / Math.max(1, o.shifts || 1) + (o.rCore > 0 ? coreLen / o.rCore : 0) / Math.max(1, o.shifts || 1) + (o.move || 0) + (gamma ? 0.25 : 0);
  const deepPerc = r.percM > 0 ? (o.method === 'perc' || o.tailPerc ? r.eoh : r.coreFrom) * sinI : 0, wt = o.water > 0 ? Math.max(0, deepPerc - o.water) : 0;
  return { casing, casCost, gamma, logCost, nCore, nPerc, nQ, nS, assay, nqLen: nq, nqSave, days, belowWT: wt, extra: assay + logCost + casCost - nqSave };
}

/* ---------- exports: collar / survey / intervals tables and DXF ---------- */
function stationsFor(r, o) { // planned stations every o.step m along the (curved) design
  const L = r.eoh, P = r.vertical ? curvedPath(r.C, 0, 90, 0, 0, L, o.step || 10) : curvedPath(r.C, r.az0 ?? r.azG, r.inc0 ?? r.inc, r.lift || 0, r.drift || 0, L, o.step || 10);
  return P;
}
function dxf(entities) { // entities: [{layer, pts: [[x,y,z],...], text?}] -> DXF R12 text with 3D polylines and text
  const L = ['0', 'SECTION', '2', 'ENTITIES'];
  for (const e of entities) {
    if (e.text) { L.push('0', 'TEXT', '8', e.layer, '10', e.pts[0][0].toFixed(3), '20', e.pts[0][1].toFixed(3), '30', (e.pts[0][2] || 0).toFixed(3), '40', String(e.h || 2), '1', e.text); continue; }
    if (e.pts.length === 1) { L.push('0', 'POINT', '8', e.layer, '10', e.pts[0][0].toFixed(3), '20', e.pts[0][1].toFixed(3), '30', (e.pts[0][2] || 0).toFixed(3)); continue; }
    L.push('0', 'POLYLINE', '8', e.layer, '66', '1', '10', '0', '20', '0', '30', '0', '70', '8');
    for (const p of e.pts) L.push('0', 'VERTEX', '8', e.layer, '10', p[0].toFixed(3), '20', p[1].toFixed(3), '30', (p[2] || 0).toFixed(3), '70', '32');
    L.push('0', 'SEQEND', '8', e.layer);
  }
  L.push('0', 'ENDSEC', '0', 'EOF'); return L.join('\r\n') + '\r\n';
}

const api = { rng, gauss, hash, quant, fisherMean, fitPlane, strikeModel, dirV, mincurv, arcAt, curvedPath, surveyPath, pathAt, pathDir, pathHit, aimCurved, windowsOnPath, tangentAt, monteCarlo, scatterEllipse, lensFanMC,
  drainage, tracks, inRing, inPolygon, fromGeoJSON, fromKML, readSHP, readDBF, fromCSV, parseDelimited, num, readXLSX, readDXF, holeExtras, stationsFor, dxf };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PLUS = api;
})(typeof window !== 'undefined' ? window : globalThis);
