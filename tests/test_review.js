// v2.6.1: the four cases of the review (depth of hit, arc interpolation between survey stations, pad volumes, gamma
// conversion) and the finite-lens and fan simulations, each against an independent analytic answer.
const DH = require('../src/dhcore.js'), PL = require('../src/plus.js'), DEM = require('../src/dem.js'), ST = require('../src/struct.js');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const near = (a, b, e) => Math.abs(a - b) <= e, R = Math.PI / 180;

// 1. probability of crossing the zone is judged against the planned end of hole
{ const s = { dip: 70, dd: 120, t: 1, haloIn: 0, haloOut: 0 }, h = 55 / Math.tan(70 * R), C = [h * Math.sin(120 * R), h * Math.cos(120 * R), 0];
  const short = PL.monteCarlo({ C, vertical: true, eoh: 50, coreFrom: 0, coreTo: 50 }, s, {}, { n: 200 });
  ok(short.pThrough === 0 && short.pHit === 0 && short.pContact === 0 && short.pExtended === 1, 'EOH 50 m above a zone at 55–58 m: through 0, contact 0, extended 1 (' + JSON.stringify([short.pThrough, short.pContact, short.pExtended]) + ')');
  const mid = PL.monteCarlo({ C, vertical: true, eoh: 56, coreFrom: 0, coreTo: 56 }, s, {}, { n: 200 });
  ok(mid.pContact === 1 && mid.pThrough === 0, 'EOH inside the zone: contact 1, through 0');
  const deep = PL.monteCarlo({ C, vertical: true, eoh: 70, coreFrom: 50, coreTo: 65 }, s, {}, { n: 200 });
  ok(deep.pThrough === 1 && deep.pInWindow === 1, 'EOH below the zone: through 1, in window 1');
  ok(deep.coverage([[56, 70]]) === 0 && deep.coverage([[50, 65]]) === 1, 'coverage re-checks a changed window');
  // final design: probabilities recomputed for a new end of hole and window from the same simulated holes
  const rc = short.recheck([[50, 70]], 70); ok(rc.pThrough === 1 && rc.pContact === 1 && rc.pInWindow === 1, 'recheck: deepening the 50 m hole to 70 m gives crossing 1, contact 1, in window 1');
  const rc2 = deep.recheck([[50, 65]], 56); ok(rc2.pThrough === 0 && rc2.pContact === 1 && rc2.pInWindow === 0, 'recheck: shortening to 56 m gives contact 1, crossing 0, in window 0'); }
// ellipse: covariance axes and empirical coverage of a correlated cloud
{ const g = PL.gauss(PL.rng(7)), us = [], vs = []; for (let i = 0; i < 20000; i++) { const a = g(), b = g(); us.push(3 * a); vs.push(1.5 * a + 1 * b); }
  const e = PL.scatterEllipse(us, vs, 0.9); ok(near(e.cov, 0.9, 0.01), 'correlated 90% ellipse covers 90% (' + e.cov.toFixed(3) + ')');
  const tr = 9 + 3.25, det = 9 * 3.25 - 4.5 * 4.5, l1 = tr / 2 + Math.sqrt(tr * tr / 4 - det), k = Math.sqrt(-2 * Math.log(0.1)); ok(near(e.a, k * Math.sqrt(l1), 0.05 * e.a), 'major semi-axis from the covariance eigenvalue'); }

// 2. points between survey stations lie on the minimum-curvature arc
{ const P = PL.surveyPath([0, 0, 0], [{ d: 0, az: 0, inc: 90 }, { d: 100, az: 0, inc: 30 }], 100), q = PL.pathAt(P, 50), Rr = 100 / (60 * R);
  ok(near(q[1], Rr * (1 - Math.cos(30 * R)), 0.01) && near(-q[2], Rr * Math.sin(30 * R), 0.01), 'midpoint of a 60° dogleg over 100 m on the arc: ' + q[1].toFixed(2) + ' N, ' + (-q[2]).toFixed(2) + ' down (12.79, 47.75)');
  const u = PL.pathDir(P, 50); ok(near(Math.asin(-u[2]) / R, 60, 0.01), 'tangent at mid-arc dips 60°');
  const sh = PL.pathHit(P, [0, 0, 1], -40), p2 = PL.pathAt(P, sh); ok(near(p2[2], -40, 1e-6), 'crossing solved on the arc (z = −40 at s = ' + sh.toFixed(3) + ')');
  const sExact = Rr * Math.asin(40 / Rr); ok(near(sh, sExact, 1e-4), 'crossing depth equals the analytic arc length ' + sExact.toFixed(3)); }

// 3. cut and fill of a 20 m pad on a 10% plane: 100 m³ each, whatever the DEM cell
for (const dx of [1, 2, 5, 10]) { const nn = Math.round(500 / dx) + 1, x0 = -250, z = new Float32Array(nn * nn); for (let j = 0; j < nn; j++) for (let i = 0; i < nn; i++) z[j * nn + i] = 0.1 * (x0 + i * dx);
  for (const c of [[0, 0], [3.3, 1.7]]) { const ps = DEM.padStats({ nx: nn, ny: nn, dx, dy: dx, x0, y0: x0, z }, c[0], c[1], 20); ok(near(ps.cut, 100, 0.5) && near(ps.fill, 100, 0.5) && near(ps.area, 400, 1e-6), `pad 20 m, cell ${dx} m, centre ${c}: cut ${ps.cut.toFixed(2)} fill ${ps.fill.toFixed(2)}`); } }

// 4. gamma: readings past the dead-time limit are invalid, never the raw count; non-cps units are recognised
{ const e = ST.gammaEU([100, 949, 950, 1000], { k: 1, bg: 0, tau: 1000 }); ok(near(e[0], 100 / 0.9, 1e-9) && e.slice(1).every(v => Number.isNaN(v)), 'n·τ ≥ 0.5 → invalid (not 950 or 1000)');
  ok(ST.gammaFlags([100, 600], { tau: 1000 }).join() === ',sat', 'saturated reading flagged');
  ok(ST.gammaEU([500], { k: 1, maxCps: 400 }).every(Number.isNaN), 'above the calibration range → invalid');
  ok(ST.isCpsUnit('CPS') && ST.isCpsUnit('c/s') && !ST.isCpsUnit('API') && !ST.isCpsUnit('GAPI') && !ST.isCpsUnit(''), 'cps units recognised, API/GAPI/blank not');
  ok(ST.unitClass('cps') === 'cps' && ST.unitClass('API') === 'other' && ST.unitClass('GAPI') === 'other' && ST.unitClass('uR/h') === 'other' && ST.unitClass('') === 'none' && ST.unitClass('?') === 'none' && ST.unitClass('XYZ') === 'none', 'unit classes: declared API and dose units never convert; only missing or unknown units may be confirmed as cps'); }

// 5. finite lens: a hole through the line but outside the lens misses; a hole through the lens hits
{ const X = DH.xsLine(70, 120, 60, 200, [0, 0, 0]); const P = { dip: 70, dd: 120, xs: Object.assign({}, X, { dip2: 60, dd2: 200, PB: [0, 0, 0], r: 4 }) };
  const T60 = DH.xsTarget(X, 60, 0), T90 = DH.xsTarget(X, 90, 0), hz = [0.6, -0.5, -0.6245], hl = Math.hypot(...hz), h = hz.map(v => v / hl);
  const C = [T90[0] - 80 * h[0], T90[1] - 80 * h[1], T90[2] - 80 * h[2]];
  const inLens = DH.xsMC(P, 4, { n: 50, C, h, eoh: 100, D: 90, len: 20 }), outLens = DH.xsMC(P, 4, { n: 50, C, h, eoh: 100, D: 60, len: 20 });
  ok(inLens.pHit === 1 && outLens.pHit === 0 && outLens.pLine === 1, 'hole crosses the line at 90 m: lens at 90 m hit, lens at 60 m missed although the line is met');
  // fan with one geological realization per trial: P(any) ≥ max single, ≤ sum
  const holes = [0, -4, 4].map(off => { const T = DH.xsTarget(X, 90, off), v = [T[0] - C[0], T[1] - C[1], T[2] - C[2]], L = Math.hypot(...v); return { C, az: (Math.atan2(v[0], v[1]) / R + 360) % 360, inc: Math.asin(-v[2] / L) / R, eoh: L + 15, pad: 1 }; });
  const f = PL.lensFanMC(P, holes, { n: 400, r: 2, len: 20, D: 90, dDip: 3, dDd: 5, dXY: 1, sDev: 0.5 }), ps = f.holes.map(x => x.p);
  ok(f.pAny >= Math.max(...ps) - 1e-12 && f.pAny <= ps.reduce((a, b) => a + b, 0) + 1e-12 && f.pAny < 1, 'fan: max ≤ P(any) ≤ sum (' + ps.map(v => v.toFixed(2)) + ' → ' + f.pAny.toFixed(2) + ')');
  const f2 = PL.lensFanMC(P, holes, { n: 400, r: 2, len: 20, D: 90, dDip: 3, dDd: 5, dXY: 1, sDev: 0.5 }); ok(f2.pAny === f.pAny, 'fan simulation repeatable'); }

// 6. core window from three dips: sufficient unless the hole turns parallel or the contact sweeps past the collar, and then flagged
{ const C0 = { dip: 70, dd: 120, t: 1.0, inc: 60, az: 300, azMode: 'hw', pm: 'pad', g: 0, z0: 650, haloHW: 1.5, haloFW: 1.0, dDip: 3, margin: 1.5, tail: 5, tailMethod: 'perc', method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500, zones: [] }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cover = (P, r) => { let w = 0; for (let k = -P.dDip; k <= P.dDip + 1e-9; k += 0.05) { const n = DH.normal(Math.max(1, Math.min(89.5, P.dip + k)), P.dd), nh = dot(n, r.h), s1 = -dot(n, r.C) / nh, s2 = (-P.t - dot(n, r.C)) / nh; if (!(s1 > 0 && s2 > 0)) return Infinity; const be = Math.abs(nh), a = Math.min(s1, s2) - P.haloHW / be, b = Math.max(s1, s2) + P.haloFW / be; w = Math.max(w, r.coreFrom - a, b - r.coreTo); } return w; };
  for (const [vert, dDip, D] of [[false, 3, 110], [false, 10, 160], [true, 3, 135]]) { const P = { ...C0, vertical: vert, dDip }, r = DH.plan(P, { D, pz: 590 }); ok(cover(P, r) <= 1e-9 && !r.windowOpen, `window covers every dip (${vert ? 'vertical' : 'inclined'}, ±${dDip}°, D ${D})`); }
  const Pp = { ...C0, dip: 45, inc: 35, az: 120, azMode: 'fw', dDip: 10, pm: 'slope' }, rp = DH.plan(Pp, { D: 40 }); ok(rp.windowOpen && rp.warn.some(w => w.k === 'dipPar'), 'hole parallel inside the range is flagged');
  const Pq = { ...C0, vertical: true, dDip: 10 }, rq = DH.plan(Pq, { D: 85, pz: 590 }); ok(rq.windowOpen && rq.warn.some(w => w.k === 'dipPast'), 'contact sweeping past the collar is flagged'); }

console.log(`test_review: ${n - bad}/${n} passed`); if (bad) process.exit(1);
