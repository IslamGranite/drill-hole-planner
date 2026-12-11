// v2.6.1 (review point 6): is the core window, built from the nominal dip and the two limits δ ± Δδ, wide enough for every dip
// in between? For each hole the dip is swept across the whole range in 0.05° steps with the collar and direction held fixed;
// the zone-plus-halo interval along the hole is compared with the planned core window (which includes the margin).
const DH = require('../src/dhcore.js'), fs = require('fs'), R = Math.PI / 180;
const C0 = { dip: 70, dd: 120, t: 1.0, inc: 60, az: 300, azMode: 'hw', pm: 'pad', g: 0, z0: 650, haloHW: 1.5, haloFW: 1.0, dDip: 3, margin: 1.5, tail: 5, tailMethod: 'perc', method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500, zones: [] };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const rows = [];
const cases = [];
for (const vert of [false, true]) for (const dDip of [3, 10, 20]) for (const Dp of [25, 50, 75, 100]) cases.push([{ ...C0, vertical: vert, dDip }, { D: Dp + 60, pz: 590 }, vert ? 'vertical' : 'inclined 60']);
// near-parallel stress cases: a flat-lying inclined hole into a 45° zone drilled from the footwall side, and a 85° zone cut by a vertical hole
for (const dDip of [3, 10]) cases.push([{ ...C0, dip: 85, vertical: true, dDip, pm: 'slope' }, { D: 60 }, 'vertical, 85° zone']);
for (const dDip of [3, 10]) cases.push([{ ...C0, dip: 45, inc: 35, az: 120, azMode: 'fw', dDip, pm: 'slope' }, { D: 40 }, 'footwall 35°, 45° zone']);
for (const [P, H, label] of cases) {
  const r = DH.plan(P, H); if (!r.ok) { rows.push({ label, dDip: P.dDip, D: H.D, err: r.err }); continue; }
  let worst = 0, worstDip = NaN, misses = 0, lo = Infinity, hi = -Infinity;
  for (let k = -P.dDip; k <= P.dDip + 1e-9; k += 0.05) {
    const dip = Math.max(1, Math.min(89.5, P.dip + k)), n = DH.normal(dip, P.dd), nh = dot(n, r.h);
    if (Math.abs(nh) < 1e-6) { misses++; continue; }
    const s1 = (0 - dot(n, r.C)) / nh, s2 = (-P.t - dot(n, r.C)) / nh;
    if (!(s1 > 0 && s2 > 0)) { misses++; continue; }
    const be = Math.abs(nh), e = Math.min(s1, s2), x = Math.max(s1, s2), hin = r.fwSide ? P.haloFW : P.haloHW, hout = r.fwSide ? P.haloHW : P.haloFW;
    const a = e - hin / be, b = x + hout / be; lo = Math.min(lo, a); hi = Math.max(hi, b);
    const out = Math.max(0, r.coreFrom - a, b - r.coreTo); if (out > worst) { worst = out; worstDip = dip; }
  }
  rows.push({ label, dDip: P.dDip, D: H.D, beta: +r.beta.toFixed(1), coreFrom: +r.coreFrom.toFixed(2), coreTo: +r.coreTo.toFixed(2), needFrom: +lo.toFixed(2), needTo: +hi.toFixed(2), worstOutside_m: +worst.toFixed(3), atDip: Number.isFinite(worstDip) ? +worstDip.toFixed(2) : '', sweptMisses: misses, programWarns: r.warn.filter(w => /^dip(Par|Past)$/.test(w.k)).map(w => w.k).join(' ') });
}
console.table(rows);
fs.writeFileSync(__dirname + '/M_core_window_full_dip_sweep.csv', Object.keys(rows.find(r => !r.err)).join(',') + '\n' + rows.map(r => Object.keys(rows.find(x => !x.err)).map(k => r[k] ?? '').map(v => String(v).includes(',') ? '"' + v + '"' : v).join(',')).join('\n') + '\n');
console.log('max outside', Math.max(...rows.map(r => r.worstOutside_m || 0)));
