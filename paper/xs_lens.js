// v2.6.1 paper: lens targets at the intersection of two faults.
// Hit = the hole passes through a lens (radius r around the line, length LEN along it) centred where the line reaches the
// target depth D; both faults, the lens centre, the collars and the hole deviation are uncertain. One geological realization
// is shared by all holes of a trial. Rejected realizations (faults too close to parallel) count as misses and are reported.
const DH = require('../src/dhcore.js'), PL = require('../src/plus.js'), fs = require('fs');
const X = DH.xsLine(70, 120, 60, 200, [0, 0, 0]);
const best = DH.xsBestDir(X, 45, 85);
const base = { dip: 70, dd: 120, t: 1, pm: 'slope', g: 0, z0: 300, haloHW: 1.5, haloFW: 1, dDip: 3, margin: 1.5, tail: 5, method: 'hybrid', cPerc: 45, cCore: 140, cHole: 0, zones: [] };
const N = 4000, SEED = 7, LEN = 20, unc = { dDip: 3, dDd: 5, dXY: 1, dZ: 0.5, sDev: 0.5, lift: 0, drift: 0 };   // ± values are 2 sd; sDev is 1 sd (°/100 m)
const wilson = (p, n, z = 1.96) => { const d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d; return [Math.max(0, c - h), Math.min(1, c + h)]; };
const azInc = h => [(Math.atan2(h[0], h[1]) * 180 / Math.PI + 360) % 360, Math.asin(-h[2]) * 180 / Math.PI];
const Pxs = (P, r) => Object.assign({}, P, { xs: Object.assign({}, X, { r, dip2: 60, dd2: 200, PB: [0, 0, 0] }) });
const dirs = [['Across the main fault (300°/60°)', { vertical: false, az: 300, inc: 60 }], [`Balanced (${best.az}°/${best.inc}°)`, { vertical: false, az: best.az, inc: best.inc }], ['Vertical', { vertical: true, az: 0, inc: 90 }]];
const rows = [];
for (const sLens of [0, 5]) for (const D of [60, 120]) for (const [name, d] of dirs) for (const r of [2, 4, 8]) {
  const P = Pxs(Object.assign({}, base, d), r), res = DH.plan(P, { name: 'L', D, off: 0 });
  if (!res.ok) { rows.push({ sLens, D, name, r, err: res.err }); continue; }
  const a = DH.xsAngles(X, res.h), [az, inc] = azInc(res.h);
  const f = PL.lensFanMC(P, [{ C: res.C, az, inc, eoh: res.eoh, pad: 1 }], Object.assign({ n: N, seed: SEED, r, len: LEN, D, sLens }, unc));
  const line = DH.xsMC(P, r, Object.assign({ n: N, seed: SEED, C: res.C, h: res.h, eoh: res.eoh, D, len: LEN, sLens }, unc));
  const p = f.holes[0].p, ci = wilson(p, N);
  rows.push({ sLens, D, name, r, gamma: +a.gamma.toFixed(1), betaA: +a.betaA.toFixed(1), betaB: +a.betaB.toFixed(1), eoh: +res.eoh.toFixed(1), core: +(res.coreTo - res.coreFrom).toFixed(1), drillCost: Math.round(res.cost),
    pLens: +p.toFixed(3), ci95lo: +ci[0].toFixed(3), ci95hi: +ci[1].toFixed(3), pLineCriterion: +line.pLine.toFixed(3), d90: +f.holes[0].d90.toFixed(2), rejected: f.rejected, n: N });
}
console.log('line', X.plunge.toFixed(2), X.trend.toFixed(2), 'dihedral', X.dihedral.toFixed(1), 'best', best.az, best.inc);
console.table(rows.filter(r => r.sLens === 0));
const keys = Object.keys(rows.find(r => !r.err));
fs.writeFileSync(__dirname + '/J_lens_direction.csv', keys.join(',') + '\n' + rows.map(r => keys.map(k => r[k] ?? '').map(v => String(v).includes(',') ? `"${v}"` : v).join(',')).join('\n') + '\n');

// fans of three holes about the centre target, aimed 1.5 r either side of the line at the same depth:
//  (a) from ONE pad (the centre hole's collar), each hole aimed at its own target;  (b) three parallel holes from separate collars.
const fan = [];
for (const D of [60, 120]) for (const r of [2, 4]) {
  const P = Pxs(Object.assign({}, base, { vertical: false, az: 300, inc: 60 }), r), c0 = DH.plan(P, { name: 'C', D, off: 0 });
  const padXY = { x: c0.C[0], y: c0.C[1], pz: 300 + c0.C[2] };
  const one = [0, -1.5 * r, 1.5 * r].map(off => DH.plan(Object.assign({}, P, { pm: 'fix' }), Object.assign({ name: 'F', D, off }, padXY)));
  const sep = [0, -1.5 * r, 1.5 * r].map(off => DH.plan(P, { name: 'S', D, off }));
  const mk = (hs, shared) => hs.map((h, j) => { const [az, inc] = azInc(h.h); return { C: h.C, az, inc, eoh: h.eoh, pad: shared ? 1 : j + 1 }; });
  for (const [layout, hs, shared] of [['fan from one pad', one, true], ['parallel, separate collars', sep, false]]) {
    const f = PL.lensFanMC(P, mk(hs, shared), Object.assign({ n: N, seed: SEED, r, len: LEN, D, sLens: 0 }, unc)), ci = wilson(f.pAny, N), ai = hs.map(h => azInc(h.h));
    fan.push({ D, r, layout, pCentre: +f.holes[0].p.toFixed(3), pAny: +f.pAny.toFixed(3), ci95lo: +ci[0].toFixed(3), ci95hi: +ci[1].toFixed(3), rejected: f.rejected,
      azimuths: ai.map(x => x[0].toFixed(1)).join('/'), dips: ai.map(x => x[1].toFixed(1)).join('/'), azSpread: +(Math.max(...ai.map(x => x[0])) - Math.min(...ai.map(x => x[0]))).toFixed(1),
      metres3: +hs.reduce((s, h) => s + h.eoh, 0).toFixed(1), drillCost3: Math.round(hs.reduce((s, h) => s + h.cost, 0)), pads: shared ? 1 : 3, betaMin: +Math.min(...hs.map(h => h.beta)).toFixed(1) });
  }
}
console.table(fan);
fs.writeFileSync(__dirname + '/K_lens_fan.csv', Object.keys(fan[0]).join(',') + '\n' + fan.map(r => Object.values(r).map(v => String(v).includes(',') ? `"${v}"` : v).join(',')).join('\n') + '\n');
