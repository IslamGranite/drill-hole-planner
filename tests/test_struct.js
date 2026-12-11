// v2.6 structural and data tools
const ST = require('../src/struct.js'), fs = require('fs'), path = require('path'); let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const near = (a, b, e) => Math.abs(a - b) <= e, angd = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);
// oriented core: hand-worked cases
const a = ST.dirOf(0, 60);
let p = ST.ocToPlane(a, 90, 123); ok(near(p.dip, 30, 1e-9) && angd(p.dd, 180) < 1e-9, 'alpha 90: plane normal to the core ' + JSON.stringify(p));
p = ST.ocToPlane(a, 30, 0); ok(near(p.dip, 90, 1e-6) && (angd(p.dd, 0) < 1e-6 || angd(p.dd, 180) < 1e-6), 'vertical E–W plane: alpha 30, beta 0 at the bottom-of-hole line');
p = ST.ocToPlane(a, 30, 180, 'TOH'); ok(near(p.dip, 90, 1e-6) && (angd(p.dd, 0) < 1e-6 || angd(p.dd, 180) < 1e-6), 'top-of-hole reference adds 180°');
// round trips over many holes and planes
let worst = 0;
for (const [az, inc] of [[300, 60], [45, 75], [170, 50], [10, 88]]) for (const [dip, dd] of [[70, 120], [20, 300], [85, 15], [45, 200]]) {
  const h = ST.dirOf(az, inc), q = ST.planeToOc(h, ST.normal(dip, dd)), b = ST.ocToPlane(h, q.alpha, q.beta);
  worst = Math.max(worst, Math.abs(b.dip - dip), Math.min(angd(b.dd, dd), b.dip > 89.9 ? angd(b.dd, dd + 180) : 999)); }
ok(worst < 1e-6, 'alpha/beta round trip, worst ' + worst);
// stereonet
let xy = ST.proj(90, 0); ok(near(xy[0], 1, 1e-12) && near(xy[1], 0, 1e-12), 'horizontal line to the east plots on the primitive');
xy = ST.proj(0, 90); ok(near(Math.hypot(...xy), 0, 1e-12), 'vertical line plots at the centre');
xy = ST.proj(0, 45); ok(near(xy[1], Math.SQRT2 * Math.sin(Math.PI / 8), 1e-12), 'equal-area radius');
{ const g2 = ST.greatCircle(70, 120, 90), m = ST.proj(120, 70); ok(Math.hypot(g2[45][0] - m[0], g2[45][1] - m[1]) < 1e-9, 'great circle passes through the dip line'); }
const gc = ST.greatCircle(90, 90); ok(gc.every(q => near(q[0], 0, 1e-9)), 'vertical N–S plane is the N–S diameter');
// sets: two clusters
const V = []; const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(3);
for (let i = 0; i < 40; i++) V.push(ST.normal(70 + (rnd() - .5) * 8, 120 + (rnd() - .5) * 12));
for (let i = 0; i < 30; i++) V.push(ST.normal(60 + (rnd() - .5) * 8, 200 + (rnd() - .5) * 12));
const km = ST.kmeansAxial(V, 2); const c = km.centers.map(ST.planeOfNormal).sort((x, y) => x.dd - y.dd);
ok(near(c[0].dip, 70, 3) && angd(c[0].dd, 120) < 4 && near(c[1].dip, 60, 3) && angd(c[1].dd, 200) < 4, 'k-means finds both sets ' + JSON.stringify(c));
const den = ST.density(V, 31); ok(Math.max(...Array.from(den.g).filter(Number.isFinite)) > 10, 'density peak well above uniform');
// LAS
const las = `~Version\nVERS. 2.0 :\nWRAP. NO :\n~Well\nWELL. DD-1 : well\nNULL. -999.25 :\n~Curve\nDEPT.M : depth\nGR.CPS : gamma\n~A\n0.0 50\n0.1 52\n0.2 -999.25\n0.3 400\n`;
const L = ST.readLAS(las); ok(L.name === 'DD-1' && L.curves[1].mn === 'GR' && L.data[1].length === 4 && Number.isNaN(L.data[1][2]) && L.data[0][3] === 0.3, 'LAS read');
const eu = ST.gammaEU([100, 1000], { k: 0.5, tau: 10, bg: 20 }); ok(near(eu[0], 0.5 * (100 / (1 - 100e-5) - 20), 1e-9) && near(eu[1], 0.5 * (1000 / 0.99 - 20), 1e-9), 'dead time, background, K');
// intercepts: 1 m samples
const iv = [5, 50, 300, 20, 250, 30, 5, 5, 5, 400].map((v, i) => ({ from: i, to: i + 1, v }));
let I = ST.intercepts(iv, { cut: 100, minLen: 1, maxDil: 1 }); ok(I.length === 2 && I[0].from === 2 && I[0].to === 5 && near(I[0].avg, 570 / 3, 1e-9) && I[1].from === 9, 'intercept with 1 m internal waste ' + JSON.stringify(I));
I = ST.intercepts(iv, { cut: 100, minLen: 1, maxDil: 0 }); ok(I.length === 3, 'no internal waste allowed');
I = ST.intercepts(iv, { cut: 100, minLen: 2, maxDil: 0 }); ok(I.length === 0, 'minimum length');
const ti = ST.toIntervals([0, 0.1, 0.2], [1, 2, 3]); ok(near(ti[1].from, 0.05, 1e-12) && near(ti[1].to, 0.15, 1e-12), 'point readings to intervals');
// surface: a dome z = -0.01 r^2 sampled; TPS reproduces data and is smooth between
const pts = []; for (let x = -100; x <= 100; x += 25) for (let y = -100; y <= 100; y += 25) pts.push([x, y, -0.01 * (x * x + y * y)]);
const f = ST.tps(pts); ok(pts.every(q => near(f(q[0], q[1]), q[2], 1e-6)), 'TPS honours the data');
ok(near(f(12.5, 12.5), -0.01 * 312.5, 1.0), 'TPS between data ' + f(12.5, 12.5));
const s = ST.hitSurface(f, [10, 0, 50], [0, 0, -1]); ok(near(s, 50 + 1, 0.05), 'vertical hole meets the dome ' + s);
ok(ST.tpsLOO(pts.filter((q, i) => i % 2 === 0)) < 15, 'leave-one-out error under 8% of the relief ' + ST.tpsLOO(pts.filter((q, i) => i % 2 === 0)));
// dip profile: constant dip reproduces D cot
const pr = ST.dipProfile([{ d: 0, dip: 60 }, { d: 500, dip: 60 }]); ok(near(pr.X(100), 100 / Math.tan(Math.PI / 3), 1e-6), 'constant dip profile');
const pl = ST.dipProfile([{ d: 0, dip: 70 }, { d: 100, dip: 40 }]); const exact = (() => { let s2 = 0; for (let z = 0; z < 100; z += 0.001) s2 += 0.001 / Math.tan((70 - 30 * (z + 0.0005) / 100) * Math.PI / 180); return s2; })();
ok(near(pl.X(100), exact, 0.01), 'listric profile integral ' + pl.X(100) + ' ' + exact);
// spacing: circle radius r on square grid s: P = min(1, pi r^2 / s^2) when 2r <= s
let sp = ST.spacingMC({ a: 10, b: 10, su: 40, sv: 40, n: 20000 }); ok(near(sp.p, Math.PI * 100 / 1600, 0.01), 'spacing circle ' + sp.p);
sp = ST.spacingMC({ a: 30, b: 30, su: 40, sv: 40, n: 5000 }); ok(sp.p === 1, 'large lens always hit');
// QC
const qs = ST.qcStandards([{ value: 102, expected: 100, sd: 2 }, { value: 107, expected: 100, sd: 2 }, { value: 99, expected: 100, sd: 2 }]); ok(qs.n === 3 && qs.out3 === 1 && near(qs.in2, 2 / 3, 1e-9) && near(qs.bias, 8 / 3, 1e-9), 'standards');
const qd = ST.qcDuplicates([{ orig: 100, value: 110 }, { orig: 10, value: 30 }]); ok(near(qd.hard[0], 100 * 10 / 210, 1e-9) && qd.in10 === 0.5, 'duplicates HARD');
ok(ST.qcBlanks([{ value: 1 }, { value: 9 }], 5).fail === 1, 'blanks');
// next hole
const nh = ST.nextHoles([{ u: 0, v: 0, cost: 10 }, { u: 50, v: 0, cost: 10 }, { u: 100, v: 0, cost: 30 }], [{ u: 0, v: 0 }], 50, 2); ok(nh[0].u === 50, 'next hole fills the gap per cost');
console.log(`test_struct: ${n - bad}/${n} passed`); process.exit(bad ? 1 : 0);
