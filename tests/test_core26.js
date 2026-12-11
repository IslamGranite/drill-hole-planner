// v2.6 core: cross-fault offset, dip with depth, short / en-echelon veins, ore shoots from slip, jogs, pipes
const DH = require('../src/dhcore.js'), ST = require('../src/struct.js'); let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const near = (a, b, e) => Math.abs(a - b) <= e, angd = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);
const base = { dip: 70, dd: 120, t: 1, vertical: false, inc: 60, az: 300, azMode: 'hw', pm: 'slope', g: 0, z0: 300, haloHW: 1.5, haloFW: 1, dDip: 3, margin: 1.5, tail: 5, method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500, zones: [] };
const H = { name: 'A', D: 50, off: 0 }, r0 = DH.plan(base, H);
// dip-with-depth: a constant profile reproduces the planar answer
const prof = d => ST.dipProfile([{ d: 0, dip: 70 + d }, { d: 1000, dip: 70 + d }]);
const rp = DH.plan(Object.assign({}, base, { profs: [prof(0), prof(-3), prof(3)] }), H);
ok(rp.ok && near(rp.entry, r0.entry, 2e-3) && near(rp.exit, r0.exit, 2e-3) && near(rp.beta, r0.beta, 1e-3) && near(rp.coreFrom, r0.coreFrom, 3e-3) && near(rp.coreTo, r0.coreTo, 3e-3), `constant profile = plane ${rp.entry} ${r0.entry} ${rp.coreFrom} ${r0.coreFrom}`);
// listric: steep at surface, flattening; the hole reaches the contact at the target depth
const L = [ST.dipProfile([{ d: 0, dip: 75 }, { d: 120, dip: 45 }]), ST.dipProfile([{ d: 0, dip: 72 }, { d: 120, dip: 42 }]), ST.dipProfile([{ d: 0, dip: 78 }, { d: 120, dip: 48 }])];
const rl = DH.plan(Object.assign({}, base, { profs: L }), { name: 'L', D: 80, off: 0 });
ok(rl.ok && near(-(rl.C[2] + rl.entry * rl.h[2]), 80, 0.01), 'listric: entry at the target depth ' + (rl.ok && -(rl.C[2] + rl.entry * rl.h[2])));
ok(near(rl.T[0] / Math.sin(120 * Math.PI / 180), L[0].X(80), 1e-6), 'listric target offset X(D)');
ok(rl.ok && near(rl.beta, 180 - 60 - L[0].dipAt(80), 0.6), 'local dip gives beta ' + rl.beta);
// cross-fault: the zone beyond a N–S vertical fault through x = 10 is dropped 15 m
const cf = { n: [1, 0, 0], c: 10, D: [0, 0, -15] };
const rc = DH.plan(Object.assign({}, base, { cf }), H), Tn = r0.T;
ok(rc.ok && Tn[0] > 10 && near(rc.T[2], -65, 1e-9), 'target beyond the fault moves with the block');
ok(rc.ok && near(DH.normal(70, 120).reduce((a, v, i) => a + v * (rc.C[i] + rc.entry * rc.h[i]), 0), DH.normal(70, 120).reduce((a, v, i) => a + v * cf.D[i], 0), 1e-6), 'hole meets the shifted contact');
const rcn = DH.plan(Object.assign({}, base, { cf: { n: [1, 0, 0], c: 1000, D: [0, 0, -15] } }), H); ok(near(rcn.entry, r0.entry, 1e-9), 'fault far away changes nothing');
// short and en-echelon veins
const rz = DH.plan(Object.assign({}, base, { zones: [{ name: 'V2', o: 5, t: 0.5, u: 0, len: 20 }, { name: 'V3', o: 10, t: 0.5, u: 200, len: 20 }] }), H);
ok(rz.zoneHits.find(z => z.name === 'V2' && !z.miss) && rz.zoneHits.find(z => z.name === 'V3' && z.miss), 'hole cuts the vein in front of it and passes beside the offset one');
// ore shoots: pure strike-slip -> shoots plunge straight down the dip; pure dip-slip -> horizontal (rejected)
const s1 = DH.shootLine(70, 120, 0, 'n', 'd', [0, 0, 0]); ok(near(s1.plunge, 70, 1e-6) && angd(s1.trend, 120) < 1e-6, 'strike-slip: shoot down the dip');
ok(DH.shootLine(70, 120, 90, 'n', 'd', [0, 0, 0]).err === 'xsFlat', 'dip-slip: shoot along strike (flat)');
const s3 = DH.shootLine(70, 120, 40, 'n', 'd', [0, 0, 0]); ok(near(s3.rake, 50, 1e-6) && Math.abs(s3.l.reduce((a, v, i) => a + v * s3.sv[i], 0)) < 1e-12, 'oblique slip: shoot at 90° to the slickenlines in the fault');
// jogs: normal fault opens on steeper segments, reverse on flatter; dextral opens where strike turns clockwise
const nN = DH.slipVector(60, 90, 90, 'n', 'd'), nR = DH.slipVector(60, 90, 90, 'r', 'd');
ok(DH.jogOpening(nN, 75, 90) > 0 && DH.jogOpening(nN, 45, 90) < 0, 'normal fault: steep segment opens');
ok(DH.jogOpening(nR, 45, 90) > 0 && DH.jogOpening(nR, 75, 90) < 0, 'reverse fault: flat segment opens');
const dx = DH.slipVector(90, 90, 0, 'n', 'd');   // vertical fault striking 000, dextral
ok(DH.jogOpening(dx, 90, 105) > 0 && DH.jogOpening(dx, 90, 75) < 0, 'dextral: clockwise bend opens');
// pipe: vertical axis through (20, -30), radius 8; inclined hole through the axis cuts a chord 2r / sin(gamma)
const X = Object.assign(DH.xsFromLine(0, 90, [20, -30, 0]), { r: 8, only: true });
const rpip = DH.plan(Object.assign({}, base, { xs: X }), { name: 'P', D: 60, off: 0 });
ok(rpip.ok && near(rpip.exit - rpip.entry, 16 / Math.sin(30 * Math.PI / 180), 1e-6) && near(rpip.beta, 30, 1e-9), 'pipe chord ' + (rpip.exit - rpip.entry));
ok(rpip.ok && rpip.coreFrom <= rpip.entry - 1.5 + 1e-9 && rpip.coreTo >= rpip.exit + 1.5 - 1e-9, 'pipe core window');
const rv = DH.plan(Object.assign({}, base, { vertical: true, xs: X }), { name: 'V', D: 60, off: 0 }); ok(!rv.ok && rv.err === 'xsMissT', 'hole along the pipe axis is refused');
// Monte Carlo with a user line generator
const P2 = Object.assign({}, base, { xs: Object.assign({}, X, { remake: (g, sd) => Object.assign(DH.xsFromLine(0 + g() * sd(10), 90 - Math.abs(g() * sd(4)), [20 + g() * sd(4), -30 + g() * sd(4), 0]), { r: 8 }) }) });
const mc = DH.xsMC(P2, 8, { n: 400, C: rpip.C, h: rpip.h, eoh: rpip.eoh }); ok(mc.pHit > 0.5 && mc.pHit <= 1, 'pipe Monte Carlo ' + mc.pHit);
console.log(`test_core26: ${n - bad}/${n} passed`); process.exit(bad ? 1 : 0);
