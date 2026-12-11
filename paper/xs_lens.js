// v2.6 paper: lens target at the intersection of two faults - effect of hole direction
const DH = require('../src/dhcore.js'), fs = require('fs');
const X = DH.xsLine(70, 120, 60, 200, [0, 0, 0]);
const best = DH.xsBestDir(X, 45, 85);
const base = { dip: 70, dd: 120, t: 1, pm: 'slope', g: 0, z0: 300, haloHW: 1.5, haloFW: 1, dDip: 3, margin: 1.5, tail: 5, method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500, zones: [] };
const dirs = [['Across the main fault (300°/60°)', { vertical: false, az: 300, inc: 60 }], [`Balanced (${best.az}°/${best.inc}°)`, { vertical: false, az: best.az, inc: best.inc }], ['Vertical', { vertical: true, az: 0, inc: 90 }]];
const rows = [], unc = { dDip: 3, dDd: 5, dXY: 1 };
for (const D of [60, 120]) for (const [name, d] of dirs) for (const r of [2, 4, 8]) {
  const P = Object.assign({}, base, d, { xs: Object.assign({}, X, { r, dip2: 60, dd2: 200, PB: [0, 0, 0] }) });
  const res = DH.plan(P, { name: 'L', D, off: 0 });
  if (!res.ok) { rows.push({ D, name, r, err: res.err }); continue; }
  const h = res.h, a = DH.xsAngles(X, h), mc = DH.xsMC(P, r, Object.assign({ n: 4000, C: res.C, h, eoh: res.eoh, seed: 7 }, unc));
  rows.push({ D, name, r, gamma: +a.gamma.toFixed(1), betaA: +a.betaA.toFixed(1), betaB: +a.betaB.toFixed(1), eoh: +res.eoh.toFixed(1), core: +(res.coreTo - res.coreFrom).toFixed(1), cost: Math.round(res.cost), pHit: +mc.pHit.toFixed(3), d90: +mc.d90.toFixed(2) });
}
console.log('line', X.plunge.toFixed(1), X.trend.toFixed(1), 'dihedral', X.dihedral.toFixed(1), 'best', JSON.stringify(best));
console.table(rows);
const keys = Object.keys(rows.find(r => !r.err));
fs.writeFileSync(__dirname + '/J_lens_direction.csv', keys.join(',') + '\n' + rows.map(r => keys.map(k => r[k] ?? '').map(v => String(v).includes(',') ? `"${v}"` : v).join(',')).join('\n') + '\n');
// fan of three holes (centre + side holes aimed 1.5 r either side of the line, same pad direction): chance at least one hole passes within r
function fanP(P, holes, r, n, o) {
  let seed = 7; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const g = () => { let u = 0, v = 0; while (u === 0) u = rnd(); while (v === 0) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }, sd = v => v / 2;
  let one = 0, any = 0;
  for (let k = 0; k < n; k++) {
    const Xk = DH.xsLine(P.dip + g() * sd(o.dDip), P.dd + g() * sd(o.dDd), 60 + g() * sd(o.dDip), 200 + g() * sd(o.dDd), [g() * sd(o.dXY), g() * sd(o.dXY), 0]);
    if (Xk.err) continue;
    const hit = holes.map(H => { const C = H.C.map((v, i) => v + (i < 2 ? g() * sd(o.dXY) : 0)), cy = DH.xsCylinder(Xk, C, H.h, r); const s = Math.min(Math.max(cy.sMin, 0), H.eoh); const w = C.map((v, i) => v + s * H.h[i] - Xk.Ps[i]); const wl = w[0] * Xk.l[0] + w[1] * Xk.l[1] + w[2] * Xk.l[2]; return Math.hypot(...w.map((v, i) => v - wl * Xk.l[i])) <= r; });
    if (hit[0]) one++; if (hit.some(Boolean)) any++;
  }
  return { one: one / n, any: any / n };
}
const fan = [];
for (const D of [60, 120]) for (const r of [2, 4]) {
  const P = Object.assign({}, base, { vertical: false, az: 300, inc: 60, xs: Object.assign({}, X, { r, dip2: 60, dd2: 200, PB: [0, 0, 0] }) });
  const hs = [0, -1.5 * r, 1.5 * r].map(off => DH.plan(P, { name: 'F', D, off }));
  const f = fanP(P, hs, r, 4000, unc);
  fan.push({ D, r, oneHole: +f.one.toFixed(3), fanOf3: +f.any.toFixed(3), extraMetres: +(hs[1].eoh + hs[2].eoh).toFixed(1), extraCost: Math.round(hs[1].cost + hs[2].cost) });
}
console.table(fan);
fs.writeFileSync(__dirname + '/K_lens_fan.csv', Object.keys(fan[0]).join(',') + '\n' + fan.map(r => Object.values(r).join(',')).join('\n') + '\n');
