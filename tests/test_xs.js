// v2.5: target at the intersection of two faults (checks against independent numbers from numpy)
const DH = require('../src/dhcore.js'); let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const near = (a, b, e) => Math.abs(a - b) <= e, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const X = DH.xsLine(70, 120, 60, 200, [0, 0, 0]);
ok(near(X.plunge, 57.526, 0.01) && near(X.trend, 175.118, 0.01), 'line plunge/trend ' + X.plunge + ' ' + X.trend);
ok(near(X.dihedral, 71.801, 0.01) && near(X.rake, 63.87, 0.02), 'dihedral/pitch');
for (const D of [10, 50, 120]) { const T = DH.xsTarget(X, D, 0); ok(near(T[2], -D, 1e-9) && near(dot(X.nA, T), 0, 1e-9) && near(dot(X.nB, T), X.cB, 1e-9), 'target on both faults at D=' + D); }
const Toff = DH.xsTarget(X, 50, 7); ok(near(dot(X.nA, Toff), 0, 1e-9) && near(Math.hypot(...Toff.map((v, i) => v - DH.xsTarget(X, 50, 0)[i])), 7, 1e-9), 'offset stays in fault A, 7 m from the line');
// fault B through another point: the line moves but keeps its direction
const PB = [30, -10, 0], X2 = DH.xsLine(70, 120, 60, 200, PB);
ok(near(dot(X2.l, X.l), 1, 1e-12) && near(dot(X2.nB, X2.Ps), dot(X2.nB, PB), 1e-9) && near(dot(X2.nA, X2.Ps), 0, 1e-9) && near(X2.Ps[2], 0, 1e-9), 'line through a point on fault B');
// cylinder against brute force
const C = [40, -60, 0], h = [Math.sin(5.7) * Math.cos(0.8), Math.cos(5.7) * Math.cos(0.8), -Math.sin(0.8)], cy = DH.xsCylinder(X, C, h, 4);
let bmin = Infinity, bs = 0; const dist = s => { const p = C.map((v, i) => v + s * h[i] - X.Ps[i]), w = dot(p, X.l); return Math.hypot(...p.map((v, i) => v - w * X.l[i])); };
for (let s = 0; s < 300; s += 0.001) { const d = dist(s); if (d < bmin) { bmin = d; bs = s; } }
ok(near(cy.dMin, bmin, 1e-4) && near(cy.sMin, bs, 0.01), `closest approach ${cy.dMin} ${bmin}`);
if (Number.isFinite(cy.s0)) ok(near(dist(cy.s0), 4, 1e-6) && near(dist(cy.s1), 4, 1e-6), 'cylinder entry/exit at r'); else ok(bmin > 4, 'no entry when the hole stays outside r');
// best direction: angles as numpy found for 320/-50 and better balance
const a = DH.xsAngles(X, [Math.sin(320 * Math.PI / 180) * Math.cos(50 * Math.PI / 180), Math.cos(320 * Math.PI / 180) * Math.cos(50 * Math.PI / 180), -Math.sin(50 * Math.PI / 180)]);
ok(near(a.gamma, 69, 0.6) && near(a.betaA, 56, 0.6) && near(a.betaB, 41, 0.6), 'angles 320/-50 ' + JSON.stringify(a));
const b = DH.xsBestDir(X, 45, 85); ok(b.gamma >= 60 && b.betaA >= 45 && b.betaB >= 30 && b.inc >= 45 && b.inc <= 85, 'balanced direction meets all three ' + JSON.stringify(b));
// plan(): hole aimed at the line passes through it
const P = { dip: 70, dd: 120, t: 1, vertical: false, inc: b.inc, az: b.az, pm: 'slope', g: 0, z0: 300, haloHW: 1.5, haloFW: 1, dDip: 3, margin: 1.5, tail: 5, method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500, zones: [], xs: Object.assign({}, X, { r: 4, dip2: 60, dd2: 200, PB: [0, 0, 0] }) };
const r = DH.plan(P, { name: 'X', D: 60, off: 0 });
ok(r.ok && near(r.xs.dMin, 0, 1e-6) && near(r.T[2], -60, 1e-9) && near(r.C[2], 0, 1e-9), 'plan hits the line at D');
ok(r.coreFrom <= r.xs.s0 - 1.5 + 1e-9 && r.coreTo >= r.xs.s1 + 1.5 - 1e-9, 'core window covers the lens + margin');
ok(near(r.xs.sB, r.xs.sMin, 1e-6), 'both faults cut at the target');
const rp = DH.plan(Object.assign({}, P, { pm: 'pad' }), { name: 'X', D: 60, off: 0, pz: 280 }); ok(rp.ok && near(rp.C[2], -20, 1e-9) && near(rp.xs.dMin, 0, 1e-6), 'pad mode');
const rf = DH.plan(Object.assign({}, P, { pm: 'fix' }), { name: 'X', D: 60, off: 0, x: 50, y: -90, pz: 300 }); ok(rf.ok && near(rf.xs.dMin, 0, 1e-6), 'fixed pad aims at the line');
// errors
ok(DH.xsLine(70, 120, 72, 121, [0, 0, 0]).err === 'xsPar', 'parallel faults');
ok(DH.xsLine(30, 90, 30, 270, [0, 0, 0]).err === 'xsFlat', 'horizontal line');
// Monte Carlo: repeatable, certain when no uncertainty, lower with more
const m0 = DH.xsMC(P, 4, { n: 300, C: r.C, h: r.h, eoh: r.eoh }), m1 = DH.xsMC(P, 4, { n: 500, C: r.C, h: r.h, eoh: r.eoh, dDip: 3, dDd: 5, dXY: 1 }), m2 = DH.xsMC(P, 4, { n: 500, C: r.C, h: r.h, eoh: r.eoh, dDip: 3, dDd: 5, dXY: 1 });
ok(m0.pHit === 1 && near(m0.d90, 0, 0.15), 'no uncertainty: always inside (to the 0.25 m sampling)'); ok(m1.pHit === m2.pHit && m1.pHit < 1 && m1.pHit > 0.3, 'repeatable, below 1: ' + m1.pHit);
const m3 = DH.xsMC(P, 4, { n: 500, C: r.C, h: r.h, eoh: r.eoh, dDip: 8, dDd: 12, dXY: 2 }); ok(m3.pHit < m1.pHit, 'more uncertainty, lower chance');
console.log(`test_xs: ${n - bad}/${n} passed`); process.exit(bad ? 1 : 0);
