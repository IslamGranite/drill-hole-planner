const DH = require('../src/dhcore.js'), DEM = require('../src/dem.js'), TR = require('../src/terrain.js');
let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log((c ? 'ok  ' : 'FAIL') + ' ' + m); };
const near = (a, b, t) => Math.abs(a - b) <= t;
const R = Math.PI / 180, z0 = 650;
const P = { dip: 70, dd: 120, t: 1, vertical: false, inc: 60, az: 300, azMode: 'hw', pm: 'slope', g: 0, z0, haloHW: 1.5, haloFW: 1, dDip: 3, margin: 1.5, tail: 5, tailMethod: 'perc', method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500 };
function planeGrid(fn, radius = 400, dx = 2) { const n = Math.round(2 * radius / dx) + 1, z = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) z[j * n + i] = fn(-radius + i * dx, -radius + j * dx); return { x0: -radius, y0: -radius, dx, nx: n, ny: n, z }; }
const dh = [Math.sin(120 * R), Math.cos(120 * R)];
// 1. planar slope through the exposure = slope mode
for (const g of [-15, 0, 12]) {
  const G = planeGrid((x, y) => z0 + Math.tan(g * R) * (x * dh[0] + y * dh[1]));
  for (const vert of [false, true]) for (const D of [25, 60, 110]) {
    const a = DH.plan({ ...P, pm: 'slope', g, vertical: vert }, { D }), b = TR.planOnTerrain({ ...P, vertical: vert }, { D }, G, z0);
    ok(a.ok && b.ok && near(a.xc, b.xc, 0.01) && near(a.sHW, b.sHW, 0.01) && near(a.eoh, b.eoh, 0.01), `planar DEM, slope ${g}°, ${vert ? 'vertical' : 'inclined'}, D=${D}: collar ${b.xc.toFixed(3)} vs ${a.xc.toFixed(3)} m, length ${b.sHW.toFixed(3)} vs ${a.sHW.toFixed(3)} m`);
  }
}
// 2. flat ground 60 m below the exposure = pad mode
const F = planeGrid(() => z0 - 60);
for (const vert of [false, true]) for (const D of [85, 160]) {
  const a = DH.plan({ ...P, pm: 'pad', vertical: vert }, { D, pz: z0 - 60 }), b = TR.planOnTerrain({ ...P, vertical: vert }, { D }, F, z0);
  ok(near(a.xc, b.xc, 0.01) && near(a.sHW, b.sHW, 0.01) && near(a.coreFrom, b.coreFrom, 0.01), `flat DEM 60 m below, ${vert ? 'vertical' : 'inclined'}, D=${D}: collar ${b.xc.toFixed(2)} m (pad mode ${a.xc.toFixed(2)}), length ${b.sHW.toFixed(2)} m`);
}
ok(TR.planOnTerrain(P, { D: 40 }, F, z0).err === 'targetAboveGround', 'target above the ground surface is rejected');
ok(TR.planOnTerrain({ ...P, az: 120, azMode: 'fw', inc: 75 }, { D: 120 }, F, z0).err === 'fwSteep', 'footwall hole steeper than the dip is rejected');
// 3. best pad on the demo terrain
const demo = DEM.demoGrid(z0, 120, { radius: 400, cell: 2 });
const o0 = { padSize: 20, radius: 250, shift: 60 };
const o = { padSize: 20, maxSlope: 8, radius: 250, shift: 25, incMin: 45, incMax: 85, azDev: 30, betaMin: 30, earthCost: 6 };
const cases = [];
for (const vert of [false, true]) for (const D of [90, 120, 150]) for (const maxSlope of [3, 8, 15, 25]) cases.push([vert, D, maxSlope]);
let nFeasible = 0, nNone = 0;
for (const [vert, D, maxSlope] of cases) {
  const oo = { ...o, maxSlope, shift: vert ? 60 : 25 }, t0 = Date.now(), res = TR.bestPads({ ...P, vertical: vert }, { name: 'X', D, off: 0 }, demo, z0, oo), ms = Date.now() - t0, b = res.best;
  const label = `${vert ? 'vertical' : 'inclined'} D=${D}, pad slope ≤ ${maxSlope}°`;
  if (!b) { nNone++; ok(res.nOk === 0 && res.counts.slice(1).reduce((a, c) => a + c, 0) === res.n && [...res.cost].every(Number.isNaN), `${label}: no feasible pad; all ${res.n} rejections explained (slope ${res.counts[2]}, inclination ${res.counts[4]}, azimuth ${res.counts[5]}, β ${res.counts[6]}, footwall ${res.counts[7]}, other ${res.counts[1] + res.counts[3] + res.counts[8]})`); continue; }
  nFeasible++;
  let minC = Infinity; for (const c of res.cost) if (c < minC) minC = c;
  const sk = [-Math.cos(120 * R), Math.sin(120 * R)];
  const again = DH.plan({ ...P, vertical: vert, pm: 'fix' }, vert ? { x: b.C[0], y: b.C[1], pz: b.pad.z } : { D, off: b.T[0] * sk[0] + b.T[1] * sk[1], x: b.C[0], y: b.C[1], pz: b.pad.z });
  const cons = b.pad.slope <= maxSlope && (vert ? Math.abs(b.D - D) <= 2 + 1e-6 : (b.inc >= o.incMin && b.inc <= o.incMax && b.beta >= o.betaMin && !b.fwSide));
  ok(near(b.totalCost, minC, 1e-3) && near(again.cost + b.earthCost, b.totalCost, 0.01) && cons,
    `${label}: ${res.n} candidates, ${res.nOk} feasible, ${ms} ms; best pad ${b.pad.z.toFixed(1)} m, slope ${b.pad.slope.toFixed(1)}°, cut ${b.pad.cut.toFixed(0)} m³, ${vert ? 'vertical, cuts at ' + b.D.toFixed(1) + ' m' : 'az ' + b.azG.toFixed(0) + '° inc ' + b.inc.toFixed(1) + '°'}, β ${b.beta.toFixed(0)}°, EOH ${b.eoh.toFixed(1)} m, cost ${b.totalCost.toFixed(0)} (min of all ✓, recomputed ✓, limits ✓)`);
}
console.log(`${nFeasible} cases with a best pad, ${nNone} with none`);
console.log(fails ? `${fails} FAILED` : 'ALL TERRAIN CHECKS PASSED'); process.exit(fails ? 1 : 0);
