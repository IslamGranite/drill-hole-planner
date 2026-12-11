/* Drill Hole Planner 2: calculation core (no dependencies).
   Frame: local Cartesian, origin at the exposure point (where the hanging-wall contact crosses the trench),
   x east (grid), y north (grid), z up, metres. Angles in degrees unless stated. */
(function (root) {
'use strict';
const R = Math.PI / 180, rad = d => d * R, deg = r => r / R;
const norm360 = a => ((a % 360) + 360) % 360;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];

/* ---------- coordinates: WGS 84 / UTM (Snyder 1987) ---------- */
const UTM = { a: 6378137, f: 1 / 298.257223563, k0: 0.9996 };
UTM.e2 = UTM.f * (2 - UTM.f); UTM.ep2 = UTM.e2 / (1 - UTM.e2);
function zoneOf(lon) { return Math.min(60, Math.max(1, Math.floor((lon + 180) / 6) + 1)); }
function ll2utm(lat, lon, zone) {
  const { a, e2, ep2, k0 } = UTM, p = lat * R, l0 = ((zone - 1) * 6 - 180 + 3) * R, l = lon * R - l0;
  const N = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep2 * Math.cos(p) ** 2, A = Math.cos(p) * l, e4 = e2 * e2, e6 = e4 * e2;
  const M = a * ((1 - e2 / 4 - 3 * e4 / 64 - 5 * e6 / 256) * p - (3 * e2 / 8 + 3 * e4 / 32 + 45 * e6 / 1024) * Math.sin(2 * p) + (15 * e4 / 256 + 45 * e6 / 1024) * Math.sin(4 * p) - (35 * e6 / 3072) * Math.sin(6 * p));
  const x = k0 * N * (A + (1 - T + C) * A ** 3 / 6 + (5 - 18 * T + T * T + 72 * C - 58 * ep2) * A ** 5 / 120) + 500000;
  let y = k0 * (M + N * Math.tan(p) * (A * A / 2 + (5 - T + 9 * C + 4 * C * C) * A ** 4 / 24 + (61 - 58 * T + T * T + 600 * C - 330 * ep2) * A ** 6 / 720));
  if (lat < 0) y += 1e7;
  return { E: x, N: y, conv: deg(Math.atan(Math.tan(l) * Math.sin(p))) };
}
function utm2ll(E, Nn, zone, south) {
  const { a, e2, ep2, k0 } = UTM, x = E - 500000, y = south ? Nn - 1e7 : Nn, e4 = e2 * e2, e6 = e4 * e2;
  const mu = y / k0 / (a * (1 - e2 / 4 - 3 * e4 / 64 - 5 * e6 / 256)), e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
  const p1 = mu + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu) + (21 * e1 * e1 / 16 - 55 * e1 ** 4 / 32) * Math.sin(4 * mu) + (151 * e1 ** 3 / 96) * Math.sin(6 * mu) + (1097 * e1 ** 4 / 512) * Math.sin(8 * mu);
  const N1 = a / Math.sqrt(1 - e2 * Math.sin(p1) ** 2), T1 = Math.tan(p1) ** 2, C1 = ep2 * Math.cos(p1) ** 2, R1 = a * (1 - e2) / (1 - e2 * Math.sin(p1) ** 2) ** 1.5, D = x / (N1 * k0);
  const lat = p1 - (N1 * Math.tan(p1) / R1) * (D * D / 2 - (5 + 3 * T1 + 10 * C1 - 4 * C1 * C1 - 9 * ep2) * D ** 4 / 24 + (61 + 90 * T1 + 298 * C1 + 45 * T1 * T1 - 252 * ep2 - 3 * C1 * C1) * D ** 6 / 720);
  const lon = ((zone - 1) * 6 - 180 + 3) * R + (D - (1 + 2 * T1 + C1) * D ** 3 / 6 + (5 - 2 * C1 + 28 * T1 - 3 * C1 * C1 + 8 * ep2 + 24 * T1 * T1) * D ** 5 / 120) / Math.cos(p1);
  return { lat: deg(lat), lon: deg(lon) };
}
function parseAngle(s) {
  if (s == null) return NaN; s = String(s).trim().toUpperCase(); if (!s) return NaN;
  const neg = /^-/.test(s) || /[SW]/.test(s), n = s.replace(/[NSEW]/g, ' ').match(/\d+(?:[.,]\d+)?/g);
  if (!n) return NaN; const v = n.map(x => parseFloat(x.replace(',', '.')));
  if ((v[1] || 0) >= 60 || (v[2] || 0) >= 60) return NaN;
  const d = v[0] + (v[1] || 0) / 60 + (v[2] || 0) / 3600; return neg ? -d : d;
}

/* ---------- geometry ---------- */
// unit normal of a contact dipping `dip` towards grid azimuth `dd`; points into the hanging wall
function normal(dip, dd) { const d = rad(dip), a = rad(dd); return [Math.sin(d) * Math.sin(a), Math.sin(d) * Math.cos(a), Math.cos(d)]; }
// distance along the line C + s h to the plane n·X = c
function hit(C, h, n, c) { const nh = dot(n, h); return Math.abs(nh) < 1e-9 ? NaN : (c - dot(n, C)) / nh; }

/* ---------- target at the intersection of two faults (a plunging line) ----------
   Fault A is the main structure (dip, dd, through the exposure). Fault B: dip2, dd2 and a point PB (local m) on it.
   The ore lenses sit on the line l = nA × nB; it is located by its point Ps at the exposure level (z = 0). */
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = v => { const L = Math.hypot(v[0], v[1], v[2]); return v.map(x => x / L); };
function xsLine(dipA, ddA, dipB, ddB, PB, cA = 0) {
  const nA = normal(dipA, ddA), nB = normal(dipB, ddB), c = cross(nA, nB), L = Math.hypot(...c);
  if (L < Math.sin(rad(5))) return { err: 'xsPar' };                  // faults within 5° of parallel
  let l = c.map(v => v / L); if (l[2] > 0) l = l.map(v => -v);         // point down the plunge
  const plunge = deg(Math.asin(Math.min(1, -l[2])));
  if (plunge < 5) return { err: 'xsFlat', plunge };
  const cB = dot(nB, PB || [0, 0, 0]), k = dot(nA, nB), den = 1 - k * k;
  const P0 = add(nA.map(v => v * (cA - cB * k) / den), nB, (cB - cA * k) / den); // a point on both planes
  const Ps = add(P0, l, -P0[2] / l[2]);                                 // where the line reaches the exposure level
  const sk = [-Math.cos(rad(ddA)), Math.sin(rad(ddA)), 0];
  let q = unit(cross(nA, l)); if (dot(q, sk) < 0) q = q.map(v => -v);   // across the line, inside fault A, towards + strike
  const dihedral = deg(Math.acos(Math.min(1, Math.abs(k))));
  const rake = deg(Math.acos(Math.min(1, Math.abs(dot(l, sk)))));       // pitch of the line in fault A, from strike
  return { nA, nB, l, Ps, q, plunge, trend: norm360(deg(Math.atan2(l[0], l[1]))), dihedral, rake, cB };
}
function xsFromLine(trend, plunge, P0, nA) {
  if (!(plunge >= 5)) return { err: 'xsFlat', plunge };
  const l = [Math.sin(rad(trend)) * Math.cos(rad(plunge)), Math.cos(rad(trend)) * Math.cos(rad(plunge)), -Math.sin(rad(plunge))];
  const Ps = add(P0, l, -P0[2] / l[2]); let q = unit(cross(l, [0, 0, 1])); if (Math.hypot(...q) < 1e-9) q = [1, 0, 0];
  return { nA: nA || null, nB: null, l, Ps, q, plunge, trend: norm360(trend), dihedral: NaN, rake: NaN, cB: 0, virtualB: true };
}
/* ore shoots in dilational jogs plunge normal to the slip vector, inside the fault.
   rake: of the slickenlines, 0–90° from strike; sense: 'n' normal | 'r' reverse, 'd' dextral | 's' sinistral */
function slipVector(dip, dd, rake, dipSense, strikeSense) {
  const dh = [Math.sin(rad(dd)), Math.cos(rad(dd)), 0], k = [-Math.cos(rad(dd)), Math.sin(rad(dd)), 0];
  const down = [Math.cos(rad(dip)) * dh[0], Math.cos(rad(dip)) * dh[1], -Math.sin(rad(dip))];
  const a = (dipSense === 'r' ? -1 : 1) * Math.sin(rad(rake)), b = (strikeSense === 'd' ? -1 : 1) * Math.cos(rad(rake));
  return unit(add(down.map(v => v * a), k, b));   // movement of the hanging wall relative to the footwall
}
function shootLine(dip, dd, rake, dipSense, strikeSense, P0) {
  const nA = normal(dip, dd), sv = slipVector(dip, dd, rake, dipSense, strikeSense); let l = unit(cross(nA, sv)); if (l[2] > 0) l = l.map(v => -v);
  const plunge = deg(Math.asin(Math.min(1, -l[2])));
  if (plunge < 5) return { err: 'xsFlat', plunge, sv };
  const Ps = add(P0, l, -P0[2] / l[2]), skv = [-Math.cos(rad(dd)), Math.sin(rad(dd)), 0]; let q = unit(cross(nA, l)); if (dot(q, skv) < 0) q = q.map(v => -v);
  const nB = unit(cross(l, nA));
  return { nA, nB, l, Ps, q, plunge, trend: norm360(deg(Math.atan2(l[0], l[1]))), dihedral: 90, rake: deg(Math.acos(Math.min(1, Math.abs(dot(l, skv))))), cB: dot(nB, P0), virtualB: true, sv };
}
// dilation where the hanging wall moves away from the local fault plane: opening = s · n_local (> 0 opens)
function jogOpening(sv, dipL, ddL) { return dot(sv, normal(dipL, ddL)); }
// target at depth D below the exposure on the line, moved `off` metres across it inside fault A
function xsTarget(X, D, off) { return add(add(X.Ps, X.l, D / Math.sin(rad(X.plunge))), X.q, +off || 0); }
// hole C + s h against a cylinder of radius r around the line: s range inside it and the closest approach
function xsCylinder(X, C, h, r) {
  const w = add(C, X.Ps, -1), wl = dot(w, X.l), hl = dot(h, X.l), b = add(w, X.l, -wl), a = add(h, X.l, -hl);
  const A = dot(a, a), B = 2 * dot(a, b), Cc = dot(b, b), sMin = A > 1e-12 ? -B / (2 * A) : 0, dMin = Math.sqrt(Math.max(0, Cc - (A > 1e-12 ? B * B / (4 * A) : 0)));
  let s0 = NaN, s1 = NaN; const disc = B * B - 4 * A * (Cc - r * r);
  if (A > 1e-12 && disc >= 0) { s0 = (-B - Math.sqrt(disc)) / (2 * A); s1 = (-B + Math.sqrt(disc)) / (2 * A); }
  return { s0, s1, sMin, dMin, gamma: deg(Math.acos(Math.min(1, Math.abs(hl)))) };
}
// angles a hole direction h makes with the line and with both faults
function xsAngles(X, h) { return { gamma: deg(Math.acos(Math.min(1, Math.abs(dot(h, X.l))))), betaA: X.nA ? deg(Math.asin(Math.min(1, Math.abs(dot(h, X.nA))))) : NaN, betaB: X.nB ? deg(Math.asin(Math.min(1, Math.abs(dot(h, X.nB))))) : NaN }; }
// the drillable direction that best balances the three angles: maximise min(gamma/g0, betaA/a0, betaB/b0)
function xsBestDir(X, incMin = 45, incMax = 85, g0 = 60, a0 = 45, b0 = 30) {
  let best = null;
  for (let inc = Math.ceil(incMin); inc <= incMax + 1e-9; inc += 1) for (let az = 0; az < 360; az += 1) {
    const h = [Math.sin(rad(az)) * Math.cos(rad(inc)), Math.cos(rad(az)) * Math.cos(rad(inc)), -Math.sin(rad(inc))], g = xsAngles(X, h);
    const parts = [g.gamma / g0]; if (a0 > 0 && Number.isFinite(g.betaA)) parts.push(g.betaA / a0); if (b0 > 0 && Number.isFinite(g.betaB) && !X.virtualB) parts.push(g.betaB / b0);
    const sc = Math.min(...parts), tie = parts.reduce((x, y) => x + y, 0);
    if (!best || sc > best.score + 1e-9 || (Math.abs(sc - best.score) <= 1e-9 && tie > best.tie)) best = { az, inc, score: sc, tie, ...g };
  }
  return best;
}
/* lens target on an intersection line: a cylinder of radius r around the line, of length len along it, centred where the line
   reaches depth D below the exposure (plus an optional along-line shift). pts: points along the hole (in order).
   Returns whether any point lies inside the lens, and the closest approach to the lens axis segment. */
function lensHit(X, a0, len, r, pts) {
  let hit = false, dMin = Infinity, dLine = Infinity; const h = len / 2;
  for (const p of pts) {
    const w = add(p, X.Ps, -1), a = dot(w, X.l), perp = Math.hypot(...add(w, X.l, -a)), da = Math.max(0, Math.abs(a - a0) - h);
    dLine = Math.min(dLine, perp); const d = Math.hypot(perp, da); dMin = Math.min(dMin, d); if (perp <= r && da === 0) hit = true;
  }
  return { hit, dMin, dLine };
}
function xsRng(seed) { let sd = seed || 12345; const rnd = () => { sd |= 0; sd = sd + 0x6D2B79F5 | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = rnd(); while (v === 0) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }; return { rnd, gauss }; }
// one realization of the intersection line with both faults perturbed (± values are 2 standard deviations)
function xsRealize(P, o, gauss) {
  const sd = v => (+v || 0) / 2;
  return P.xs.remake ? P.xs.remake(() => gauss(), sd) : xsLine(P.dip + gauss() * sd(o.dDip), P.dd + gauss() * sd(o.dDd), P.xs.dip2 + gauss() * sd(o.dDip), P.xs.dd2 + gauss() * sd(o.dDd), add(P.xs.PB, [gauss() * sd(o.dXY), gauss() * sd(o.dXY), 0]));
}
/* Monte Carlo: chance that a straight hole C + s h (0 ≤ s ≤ eoh) passes through a lens of radius r and length o.len centred on the
   true line at depth o.D below the exposure, when both faults and the collar are uncertain. o.sLens: standard deviation (m) of the
   lens centre along the line. Realizations in which the faults are too close to parallel to define a line (rejected) are counted
   as misses and reported. pLine is the earlier, looser criterion (within r of the infinite line), kept for comparison. */
function xsMC(P, r, o = {}) {
  const n = o.n || 1000, { gauss } = xsRng(o.seed), sd = v => (+v || 0) / 2, len = +o.len > 0 ? +o.len : 20;
  const X0 = P.xs, D = Number.isFinite(+o.D) ? +o.D : (X0 && X0.Ps ? Math.max(0, -dot(add(add(o.C, o.h, xsCylinder(X0, o.C, o.h, r).sMin), X0.Ps, -1), [0, 0, 1])) : 0);
  const ds = Math.min(0.25, r / 4), m = Math.max(2, Math.ceil(o.eoh / ds) + 1);
  let hitN = 0, lineN = 0, rej = 0; const dists = [];
  for (let k = 0; k < n; k++) {
    const X = xsRealize(P, o, gauss); if (X.err) { rej++; continue; }
    const C = add(o.C, [gauss() * sd(o.dXY), gauss() * sd(o.dXY), gauss() * sd(o.dZ)]), pts = [];
    for (let i = 0; i < m; i++) pts.push(add(C, o.h, Math.min(o.eoh, i * ds)));
    const a0 = D / Math.sin(rad(X.plunge)) + gauss() * (+o.sLens || 0), lh = lensHit(X, a0, len, r, pts);
    dists.push(lh.dMin); if (lh.hit) hitN++; if (lh.dLine <= r) lineN++;
  }
  dists.sort((a, b) => a - b); const q = p => dists.length ? dists[Math.min(dists.length - 1, Math.floor(p * dists.length))] : NaN;
  return { pHit: hitN / n, pLine: lineN / n, rejected: rej, d50: q(0.5), d90: q(0.9), n, nValid: n - rej, D, len, r, sLens: +o.sLens || 0 };
}

/* P: project settings (grid azimuths already reduced by the caller)
     dip, dd, t            structure: dip, dip direction (grid), true thickness
     vertical              true: vertical holes only
     inc, az               inclination and grid azimuth of inclined holes
     pm                    rig position: 'slope' | 'pad' | 'fix'
     g                     ground slope (deg, + rising in the dip direction), pm 'slope'
     z0                    exposure elevation (m)
     haloHW, haloFW        alteration halo, true width (m) on each side
     dDip                  dip uncertainty, ± degrees
     margin                extra core before and after the halo window, along the hole (m)
     tail, tailMethod      drilling past the core window (m) and its method 'perc' | 'core'
     method                'hybrid' (percussion + core window) | 'core' (core whole hole) | 'perc' (percussion only)
     cPerc, cCore, cHole   unit costs per metre and per hole
   H: hole  { name, D (target depth below exposure, m), pz (pad elevation), off (offset along strike, m), x, y (fixed pad, local m) } */
/* contact geometry: planar (optionally offset across a cross-fault) or a dip-with-depth profile.
   hitC(C, h, o, k): first positive distance along C + s h to the contact offset o (m, + towards the footwall),
   for the nominal dip (k = 0) or dip ∓ dDip (k = -1, +1); nAt(X, k): local unit normal there. */
function contactGeom(P) {
  const dd = rad(P.dd), dh = [Math.sin(dd), Math.cos(dd), 0];
  const dipK = k => k === 0 ? P.dip : k < 0 ? Math.max(1, P.dip - P.dDip) : Math.min(89.5, P.dip + P.dDip);
  if (P.profs) {
    const pr = k => P.profs[k === 0 ? 0 : k < 0 ? 1 : 2] || P.profs[0];
    const g = (C, h, o, k, s) => { const X = add(C, h, s), Dz = -X[2], f = pr(k); return dot(X, dh) - (f.X(Dz) - o / Math.sin(rad(f.dipAt(Math.max(0, Dz))))); };
    return {
      hitC(C, h, o, k) { const ds = 0.5; let a = 0, ga = g(C, h, o, k, 0); for (let sv = ds; sv <= 3000; sv += ds) { const gs = g(C, h, o, k, sv); if (Math.sign(gs) !== Math.sign(ga) && ga !== 0) { let lo = a, hi = sv; for (let i = 0; i < 50; i++) { const md = (lo + hi) / 2; if (Math.sign(g(C, h, o, k, md)) === Math.sign(ga)) lo = md; else hi = md; } return (lo + hi) / 2; } a = sv; ga = gs; } return NaN; },
      nAt(X, k) { return normal(pr(k).dipAt(Math.max(0, -X[2])), P.dd); },
      target(D, off) { const f = pr(0), x = f.X(D), sk = [-Math.cos(dd), Math.sin(dd), 0]; return [x * dh[0] + off * sk[0], x * dh[1] + off * sk[1], -D]; },
      side(X) { return Math.sign(dot(X, dh) - pr(0).X(-X[2])); }
    };
  }
  const cf = P.cf, far = X => cf && dot(cf.n, X) > cf.c;
  return {
    hitC(C, h, o, k) {
      const n = normal(dipK(k), P.dd), s0 = hit(C, h, n, -o);
      if (!cf) return s0;
      const s1 = hit(C, h, n, -o + dot(n, cf.D)), ok0 = s0 > 0 && !far(add(C, h, s0)), ok1 = s1 > 0 && far(add(C, h, s1));
      return ok0 && ok1 ? Math.min(s0, s1) : ok0 ? s0 : ok1 ? s1 : NaN;
    },
    nAt(X, k) { return normal(dipK(k), P.dd); },
    target(D, off) { const x = D / Math.tan(rad(P.dip)), sk = [-Math.cos(dd), Math.sin(dd), 0]; let T = [x * dh[0] + off * sk[0], x * dh[1] + off * sk[1], -D]; if (far(T)) T = add(T, cf.D); return T; },
    side(X) { const n = normal(P.dip, P.dd); return Math.sign(dot(n, X) - (far(X) ? dot(n, cf.D) : 0)); }
  };
}
function plan(P, H) {
  const out = { name: H.name, ok: true, warn: [] }, fail = (code, v) => Object.assign(out, { ok: false, err: code, errv: v || {} });
  const n = normal(P.dip, P.dd), dd = rad(P.dd), dh = [Math.sin(dd), Math.cos(dd), 0], sk = [-Math.cos(dd), Math.sin(dd), 0];
  const off = +H.off || 0;
  let C, h, T, D; const GM = contactGeom(P);
  if (P.vertical) h = [0, 0, -1];
  else { const A = rad(P.az), i = rad(P.inc); h = [Math.sin(A) * Math.cos(i), Math.cos(A) * Math.cos(i), -Math.sin(i)]; }

  if (P.pm === 'fix') {
    if (![H.x, H.y, H.pz].every(v => Number.isFinite(+v))) return fail('needPad');
    C = [+H.x, +H.y, +H.pz - P.z0];
    if (P.vertical && !P.xs) {
      const s = GM.hitC(C, h, 0, 0);
      if (!(s > 0)) return fail(GM.side(C) < 0 ? 'vertFw' : 'vertNo');
      T = add(C, h, s); D = -T[2];
    } else {
      D = +H.D; if (!(D > 0)) return fail('needD');
      T = P.xs ? xsTarget(P.xs, D, off) : GM.target(D, off);
      const V = add(T, C, -1); if (V[2] > -0.5) return fail('targetAbovePad', { v: Math.max(0, V[2]) });
      const s = Math.hypot(...V); h = V.map(v => v / s);
    }
  } else {
    D = +H.D; if (!(D > 0)) return fail('needD');
    const xT = D / Math.tan(rad(P.dip));
    T = P.xs ? xsTarget(P.xs, D, off) : GM.target(D, off); void xT;
    let s;
    if (P.pm === 'slope') {
      const g = Math.tan(rad(+P.g || 0)), den = -h[2] + g * dot(h, dh);
      s = (g * dot(T, dh) - T[2]) / den;
      if (!(den > 1e-6) || !(s > 0)) return fail('slopeNo');
    } else {
      const zc = +H.pz - P.z0; if (!Number.isFinite(zc)) return fail('needPadZ');
      if (zc + D < 0.5) return fail('targetAbovePad', { v: -(zc + D) });
      s = (T[2] - zc) / h[2];
    }
    C = add(T, h, -s);
  }

  const only = P.xs && P.xs.only, m = +P.margin || 0, lost = [], hits = [], wins = [];
  let sHW, sFW, entry, exit, fwSide = false, beta, nh, haloIn = P.haloHW, haloOut = P.haloFW;
  if (only) {   // a pipe or a fold hinge: the target is the cylinder around the line, not the main contact
    const cy = xsCylinder(P.xs, C, h, Math.max(0.1, +P.xs.r || 0));
    if (!(Number.isFinite(cy.s0) && cy.s1 > 0)) return fail('xsMissT', { d: cy.dMin });
    sHW = entry = Math.max(0, cy.s0); sFW = exit = cy.s1; beta = cy.gamma; nh = Math.sin(rad(beta)) || 1e-6; haloIn = haloOut = 0;
    hits.push({ k: 0, o: 0, t: exit - entry, entry, exit, main: true }); wins.push([Math.max(0, entry - m), exit + m]);
  } else {
    sHW = GM.hitC(C, h, 0, 0); sFW = GM.hitC(C, h, P.t, 0);
    if (!(sHW > 0 && sFW > 0)) { const n0 = GM.nAt(C, 0); if (Math.abs(dot(n0, h)) < 1e-6) return fail('parallel'); return fail(GM.side(C) < 0 && dot(n, C) < -P.t ? 'fwSteep' : 'awayNo'); }
    fwSide = sFW < sHW;                          // collared on the footwall side
    if (!P.vertical && P.pm !== 'fix' && P.azMode === 'fw' && !fwSide) return fail('fwSteep');
    entry = Math.min(sHW, sFW); exit = Math.max(sHW, sFW);
    nh = dot(GM.nAt(add(C, h, entry), 0), h);
    if (Math.abs(nh) < 1e-6) return fail('parallel');
    beta = deg(Math.asin(Math.min(1, Math.abs(nh))));
    haloIn = fwSide ? P.haloFW : P.haloHW; haloOut = fwSide ? P.haloHW : P.haloFW;
    // zones: the main zone and any parallel zones, offset o (m, + towards the footwall); a zone may be limited along strike
    // (centre u and length len, for en-echelon or short veins)
    const zones = [{ o: 0, t: P.t, main: true }].concat((P.zones || []).filter(z => Number.isFinite(+z.o) && +z.t > 0).map((z, k) => ({ o: +z.o, t: +z.t, k: k + 1, name: z.name || '', u: +z.u || 0, len: +z.len || 0 })));
    const ks = [0]; if (P.dDip > 0) ks.push(-1, 1);
    for (const z of zones) {
      let a = Infinity, b = -Infinity, e0 = NaN, x0 = NaN;
      for (const k of ks) {
        const s1 = GM.hitC(C, h, z.o, k), s2 = GM.hitC(C, h, z.o + z.t, k);
        if (!(s1 > 0 && s2 > 0)) { if (z.main) lost.push(k); continue; }
        if (z.len > 0 && Math.abs(dot(add(C, h, (s1 + s2) / 2), sk) - z.u) > z.len / 2) continue;   // passes beside a short vein
        const nhk = Math.abs(dot(GM.nAt(add(C, h, Math.min(s1, s2)), k), h)); if (nhk < 1e-6) continue;
        if (k === 0) { e0 = Math.min(s1, s2); x0 = Math.max(s1, s2); }
        a = Math.min(a, Math.min(s1, s2) - (haloIn || 0) / nhk);
        b = Math.max(b, Math.max(s1, s2) + (haloOut || 0) / nhk);
      }
      if (z.main) { e0 = entry; x0 = exit; }
      if (!Number.isFinite(a) || !Number.isFinite(e0)) { if (!z.main) hits.push({ k: z.k, o: z.o, t: z.t, name: z.name, miss: true }); continue; }
      hits.push({ k: z.k || 0, o: z.o, t: z.t, name: z.name, entry: e0, exit: x0, main: !!z.main });
      wins.push([Math.max(0, a - m), b + m]);
    }
    /* sufficiency of the three dips (review point 6). For a planar contact pivoting about the strike line and a straight hole,
       the distance to the contact is s(δ) = (a1 tan δ + b1) / (a2 tan δ + b2), a Möbius function of tan δ, so it is monotonic
       across the dip range and its extremes lie at δ ± Δδ, unless the denominator (n·h: the hole becomes parallel to the contact)
       or the numerator (the contact sweeps past the collar) changes sign inside the range. Both are sinusoids of δ with zeros
       180° apart, so a change of sign inside a range shorter than 180° shows as different signs at the two limits. */
    if (!P.profs && P.dDip > 0) {
      const nl = normal(Math.max(1, P.dip - P.dDip), P.dd), nu = normal(Math.min(89.5, P.dip + P.dDip), P.dd);
      const par = Math.sign(dot(nl, h)) !== Math.sign(dot(nu, h)), past = [0, P.t].some(o => Math.sign(dot(nl, C) + o) !== Math.sign(dot(nu, C) + o));
      if (par || past) { out.windowOpen = true; out.warn.push({ k: par ? 'dipPar' : 'dipPast', v: { d: P.dDip } }); }
    }
  }
  Object.assign(out, { C, T, h, D, sHW, sFW, entry, exit, fwSide, beta, lc: exit - entry,
    haloInL: (haloIn || 0) / Math.abs(nh), haloOutL: (haloOut || 0) / Math.abs(nh), zoneHits: hits, lostDips: lost });
  if (P.cf && !P.xs) { const sc = hit(C, h, P.cf.n, P.cf.c); if (sc > 0 && sc < entry) out.warn.push({ k: 'cfCross', v: { s: sc, d: -add(C, h, sc)[2] } }); }
  if (P.xs && !only) {   // the lens around the line: core where the hole is within r (+ margin) of it
    const X = P.xs, cy = xsCylinder(X, C, h, Math.max(0.1, +X.r || 0)), g = xsAngles(X, h);
    const sB = X.virtualB ? NaN : hit(C, h, X.nB, X.cB);
    out.xs = { gamma: g.gamma, betaA: g.betaA, betaB: X.virtualB ? NaN : g.betaB, sB, dMin: cy.dMin, sMin: cy.sMin, s0: cy.s0, s1: cy.s1, plunge: X.plunge, trend: X.trend };
    if (Number.isFinite(cy.s0) && cy.s1 > 0) wins.push([Math.max(0, cy.s0 - m), cy.s1 + m]); else if (Math.abs(off) <= (+X.r || 0)) out.warn.push({ k: 'xsMiss', v: { d: cy.dMin } });
    if (g.gamma < 30) out.warn.push({ k: 'xsGamma', v: { g: g.gamma } });
    if (!X.virtualB && g.betaB < 15) out.warn.push({ k: 'xsBetaB', v: { b: g.betaB } });
  } else if (only) {
    const X = P.xs, cy = xsCylinder(X, C, h, Math.max(0.1, +X.r || 0)), g = xsAngles(X, h);
    out.xs = { gamma: g.gamma, betaA: X.nA ? g.betaA : NaN, betaB: X.nB && !X.virtualB ? g.betaB : NaN, sB: NaN, dMin: cy.dMin, sMin: cy.sMin, s0: cy.s0, s1: cy.s1, plunge: X.plunge, trend: X.trend, only: true };
    if (g.gamma < 30) out.warn.push({ k: 'xsGamma', v: { g: g.gamma } });
  }
  out.zoneWins = wins.map(w => w.slice()); finish(P, out, wins);
  const sinI = -h[2], azG = deg(Math.atan2(h[0], h[1]));
  Object.assign(out, {
    inc: deg(Math.asin(Math.min(1, sinI))), azG: norm360(azG),
    xc: Math.hypot(C[0], C[1]), bearG: norm360(deg(Math.atan2(C[0], C[1]))), zc: C[2],
    depthEntry: entry * sinI, depthExit: exit * sinI, depthEOH: out.eoh * sinI,
    secX: dot(C, dh)                                   // collar position on the section (m, + down dip)
  });
  if (hits.some(z => z.miss)) out.warn.push({ k: 'zoneMiss', v: { z: hits.filter(z => z.miss).map(z => z.name || ('#' + z.k)).join(', ') } });
  // warnings (codes; the interface turns them into text)
  if (beta < 30) out.warn.push({ k: P.vertical ? 'vertLowBeta' : 'lowBeta', v: { b: beta, lc: out.lc, t: P.t } });
  else if (beta < 45) out.warn.push({ k: 'midBeta', v: { b: beta } });
  if (fwSide) out.warn.push({ k: 'fwHole', v: { b: beta } });
  if (!fwSide && !P.vertical && dot(h, dh) > 0.05) out.warn.push({ k: 'downDip' });
  if (lost.length) out.warn.push({ k: 'lostDip', v: { d: lost.map(x => x.toFixed(0)).join(', ') } });
  if (P.method === 'hybrid' && out.coreFrom <= 0.01) out.warn.push({ k: 'coreFromCollar' });
  if (fwSide && dot(n, C) > -P.t) out.warn.push({ k: 'onOutcrop' });
  if (!P.vertical && P.pm === 'fix' && (out.inc < 40 || out.inc > 85)) out.warn.push({ k: 'oddInc', v: { i: out.inc } });
  return out;
}


/* windows [[a, b], ...] along the hole -> merged core windows, end of hole, metres and costs (also used after a probabilistic window) */
function finish(P, out, wins) {
  const W = wins.filter(w => w[1] > w[0]).map(w => [Math.max(0, w[0]), w[1]]).sort((x, y) => x[0] - y[0]), M = [];
  for (const w of W) { const p = M[M.length - 1]; if (p && w[0] <= p[1]) p[1] = Math.max(p[1], w[1]); else M.push(w.slice()); }
  if (!M.length) M.push([out.entry || 0, out.exit || 0]);
  const tail = Math.max(0, +P.tail || 0), coreFrom = M[0][0], coreTo = M[M.length - 1][1], eoh = Math.max(coreTo + tail, +P.minEoh || 0);
  const inWin = M.reduce((s, w) => s + (w[1] - w[0]), 0);
  let percM, coreM, cf = coreFrom, windows = M;
  if (P.method === 'core') { cf = 0; percM = 0; coreM = eoh; windows = [[0, eoh]]; }
  else if (P.method === 'perc') { percM = eoh; coreM = 0; windows = []; }
  else { coreM = inWin + (P.tailMethod === 'core' ? eoh - coreTo : 0); percM = eoh - coreM; }
  const cost = (+P.cHole || 0) + percM * (+P.cPerc || 0) + coreM * (+P.cCore || 0);
  const costAllCore = (+P.cHole || 0) + eoh * (+P.cCore || 0);
  Object.assign(out, { coreFrom: cf, coreTo, windows, tail, eoh, percM, coreM, cost, costAllCore });
  if (out.h) out.depthEOH = eoh * -out.h[2];
  return out;
}

/* down-hole intervals for the drilling log (nominal dip) */
function intervals(P, r) {
  if (!r.ok) return [];
  const hits = (r.zoneHits || [{ entry: r.entry, exit: r.exit, main: true }]).filter(z => !z.miss), W = r.windows || [[r.coreFrom, r.coreTo]];
  const hostIn = r.fwSide ? 'hostFW' : 'hostHW', hostOut = r.fwSide ? 'hostHW' : 'hostFW';
  const first = Math.min(...hits.map(z => z.entry));
  const unitAt = s => { for (const z of hits) if (s >= z.entry && s <= z.exit) return z.main ? 'ore' : 'ore2'; for (const z of hits) if (s >= z.entry - r.haloInL && s <= z.exit + r.haloOutL) return 'halo'; return s < first ? hostIn : hostOut; };
  const inCore = s => P.method === 'core' || (P.method === 'hybrid' && (W.some(w => s >= w[0] - 1e-9 && s <= w[1] + 1e-9) || (s > r.coreTo && P.tailMethod === 'core')));
  const cuts = [0, r.eoh, ...W.flat()]; for (const z of hits) cuts.push(z.entry - r.haloInL, z.entry, z.exit, z.exit + r.haloOutL);
  const marks = [...new Set(cuts.map(v => Math.min(r.eoh, Math.max(0, v))))].sort((x, y) => x - y), L = [];
  for (let k = 0; k < marks.length - 1; k++) { const a = marks[k], b = marks[k + 1], mid = (a + b) / 2; if (b - a <= 0.005) continue;
    L.push({ from: a, to: b, method: P.method === 'perc' ? 'perc' : inCore(mid) ? 'core' : 'perc', unit: unitAt(mid) }); }
  const M = []; for (const x of L) { const p = M[M.length - 1]; if (p && p.method === x.method && p.unit === x.unit) p.to = x.to; else M.push({ ...x }); }
  return M;
}

const api = { zoneOf, ll2utm, utm2ll, parseAngle, normal, hit, plan, finish, intervals, norm360, cross, xsLine, xsTarget, xsCylinder, xsAngles, xsBestDir, xsMC, xsRealize, xsRng, lensHit, xsFromLine, slipVector, shootLine, jogOpening, contactGeom };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DH = api;
})(this);
