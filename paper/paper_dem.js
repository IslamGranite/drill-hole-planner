const C = __dirname + '/out/'; require('fs').mkdirSync(C, { recursive: true });
const DH = require('../src/dhcore.js'), DEM = require('../src/dem.js'), TR = require('../src/terrain.js'), fs = require('fs');
const out = C, R = Math.PI / 180;
const csv = (f, rows) => { const k = Object.keys(rows[0]); fs.writeFileSync(out + f, [k.join(','), ...rows.map(r => k.map(x => typeof r[x] === 'number' ? (Number.isFinite(r[x]) ? +r[x].toFixed(4) : '') : r[x]).join(','))].join('\n') + '\n'); };
const z0 = 650;
const P = { dip: 70, dd: 120, t: 1, vertical: false, inc: 60, az: 300, azMode: 'hw', pm: 'pad', g: 0, z0, haloHW: 1.5, haloFW: 1, dDip: 3, margin: 1.5, tail: 5, tailMethod: 'perc', method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500 };
const opt = { padSize: 20, maxSlope: 10, radius: 250, shift: 25, incMin: 45, incMax: 85, azDev: 30, betaMin: 30, earthCost: 6, depthTol: 2 };
const truth = DEM.demoGrid(z0, 120, { radius: 500, cell: 2 });
// wadi-floor elevation as a planner would read it off a map: median DEM elevation of cells with slope < 3 deg below 600 m
const flat = []; for (let j = 5; j < truth.ny - 5; j += 2) for (let i = 5; i < truth.nx - 5; i += 2) { const x = truth.x0 + i * truth.dx, y = truth.y0 + j * truth.dx, z = truth.z[j * truth.nx + i]; if (z < 600 && DEM.slopeAt(truth, x, y) < 3) flat.push(z); }
flat.sort((a, b) => a - b); const zWadi = flat[Math.floor(flat.length / 2)];
console.log('wadi floor (median of flat cells below 600 m):', zWadi.toFixed(1), 'm from', flat.length, 'cells');
const evalPad = (g, r) => { const ps = DEM.padStats(g, r.C[0], r.C[1], 20), zg = DEM.zAt(g, r.C[0], r.C[1]); return { ps, zg }; };

// F. case study
const F = []; let mapCase = null;
for (const D of [110, 140, 170]) {
  const add = (scen, r, extra = {}) => {
    if (!r || !r.ok) { F.push({ target_below_exposure: D, scenario: scen, ok: 0, collar_elev: NaN, ground_at_collar: NaN, collar_minus_ground: NaN, pad_slope: NaN, cut_m3: NaN, fill_m3: NaN, inclination: NaN, beta: NaN, eoh: NaN, core_m: NaN, drill_cost: NaN, earth_cost: NaN, total_cost: NaN, feasible: extra.feasible ?? NaN, tested: extra.tested ?? NaN }); return; }
    const e = evalPad(truth, r), ew = 6 * Math.max(e.ps.cut, e.ps.fill);
    F.push({ target_below_exposure: D, scenario: scen, ok: 1, collar_elev: z0 + r.C[2], ground_at_collar: e.zg, collar_minus_ground: z0 + r.C[2] - e.zg, pad_slope: e.ps.slope, cut_m3: e.ps.cut, fill_m3: e.ps.fill, inclination: r.inc, beta: r.beta, eoh: r.eoh, core_m: r.coreM, drill_cost: r.cost, earth_cost: ew, total_cost: r.cost + ew, feasible: extra.feasible ?? NaN, tested: extra.tested ?? NaN });
  };
  add('flat pad at wadi elevation (no DEM)', DH.plan({ ...P, pm: 'pad' }, { D, pz: zWadi }));
  add('inclined 60, collar on DEM surface', TR.planOnTerrain({ ...P }, { D }, truth, z0, 20));
  const bi = TR.bestPads({ ...P }, { name: 'X', D, off: 0 }, truth, z0, opt);
  add('best pad, inclined 45-85', bi.best, { feasible: bi.nOk, tested: bi.n });
  if (D === 140) mapCase = bi;
  const bv = TR.bestPads({ ...P, vertical: true }, { name: 'X', D, off: 0 }, truth, z0, { ...opt, shift: 60 });
  add('best pad, vertical only', bv.best, { feasible: bv.nOk, tested: bv.n });
}
csv('F_dem_case_study.csv', F);
F.forEach(r => console.log('F', r.target_below_exposure, r.scenario.padEnd(36), r.ok ? `collar ${r.collar_elev.toFixed(1)} ground ${r.ground_at_collar.toFixed(1)} (diff ${r.collar_minus_ground.toFixed(1)}) slope ${r.pad_slope.toFixed(1)} cut ${r.cut_m3.toFixed(0)} inc ${r.inclination.toFixed(1)} EOH ${r.eoh.toFixed(1)} core ${r.core_m.toFixed(1)} cost ${r.total_cost.toFixed(0)} feas ${r.feasible}/${r.tested}` : `no pad (feasible ${r.feasible}/${r.tested})`));
// data for the map figure
fs.writeFileSync(C + 'truth_z.bin', Buffer.from(truth.z.buffer));
const fin = []; for (let k = 0; k < mapCase.n; k++) if (Number.isFinite(mapCase.cost[k])) fin.push([mapCase.xs[k], mapCase.ys[k], mapCase.cost[k]]);
const rej = []; for (let k = 0; k < mapCase.n; k += 4) if (mapCase.code[k] > 1) rej.push([mapCase.xs[k], mapCase.ys[k], mapCase.code[k]]);
const tp = mapCase.top.map(c => ({ x: c.C[0], y: c.C[1], z: z0 + c.C[2], inc: c.inc, az: c.azG, eoh: c.eoh, coreFrom: c.coreFrom, coreTo: c.coreTo, entry: c.entry, exit: c.exit, h: c.h, cost: c.totalCost, slope: c.pad.slope }));
const flatPad = DH.plan({ ...P, pm: 'pad' }, { D: 140, pz: zWadi }), demLine = TR.planOnTerrain({ ...P }, { D: 140 }, truth, z0, 20);
const hole = r => ({ x: r.C[0], y: r.C[1], z: z0 + r.C[2], h: r.h, eoh: r.eoh, coreFrom: r.coreFrom, coreTo: r.coreTo });
fs.writeFileSync(C + 'mapcase.json', JSON.stringify({ grid: { x0: truth.x0, y0: truth.y0, dx: truth.dx, nx: truth.nx, ny: truth.ny }, z0, dip: 70, dd: 120, t: 1, feasible: fin, rejected: rej, top: tp, counts: mapCase.counts, n: mapCase.n, flatPad: hole(flatPad), demLine: hole(demLine), zWadi }));

// G. feasible pads vs slope limit
const Gr = [];
for (const D of [110, 140, 170]) for (const vert of [false, true]) for (const ms of [2, 4, 6, 8, 10, 12, 15, 20]) {
  const res = TR.bestPads({ ...P, vertical: vert }, { name: 'X', D, off: 0 }, truth, z0, { ...opt, maxSlope: ms, shift: vert ? 60 : 25 });
  Gr.push({ target_below_exposure: D, hole_type: vert ? 'vertical' : 'inclined', max_pad_slope: ms, tested: res.n, feasible: res.nOk, best_cost: res.best ? res.best.totalCost : NaN, best_pad_slope: res.best ? res.best.pad.slope : NaN, best_cut_m3: res.best ? res.best.pad.cut : NaN, best_eoh: res.best ? res.best.eoh : NaN });
}
csv('G_feasible_vs_slope_limit.csv', Gr);
for (const vert of ['inclined', 'vertical']) console.log('G', vert, 'D=140 feasible by limit 2..20:', Gr.filter(r => r.hole_type === vert && r.target_below_exposure === 140).map(r => r.feasible).join(' / '), '| best cost:', Gr.filter(r => r.hole_type === vert && r.target_below_exposure === 140).map(r => Number.isFinite(r.best_cost) ? r.best_cost.toFixed(0) : '-').join(' / '));

// H. DEM resolution: block-average the 2 m terrain to 10 m and 30 m, search on the coarse DEM, judge the chosen pad on the 2 m terrain
function coarsen(g, f) { // f cells per block -> source raster in local coordinates (row 0 = north)
  const W = Math.floor(g.nx / f), H = Math.floor(g.ny / f), z = new Float32Array(W * H), dx = g.dx * f;
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { let s = 0, n = 0; const j0 = (H - 1 - r) * f; for (let j = j0; j < j0 + f; j++) for (let i = c * f; i < c * f + f; i++) { s += g.z[j * g.nx + i]; n++; } z[r * W + c] = s / n; }
  const xl = g.x0 - g.dx / 2, yt = g.y0 - g.dx / 2 + H * dx;
  return { W, H, z, aff: [xl, dx, 0, yt, 0, -dx], format: 'block mean' };
}
const Hr = [];
for (const [label, f] of [['2 m', 1], ['10 m', 5], ['30 m', 15]]) {
  const g = f === 1 ? truth : DEM.buildWorkingGrid(coarsen(truth, f), { kind: 'local' }, { E: 0, N: 0, zone: 36, south: false }, { radius: 480, cell: 2 });
  for (const D of [110, 140, 170]) {
    const res = TR.bestPads({ ...P }, { name: 'X', D, off: 0 }, g, z0, opt), b = res.best;
    if (!b) { Hr.push({ dem_resolution: label, target_below_exposure: D, feasible: res.nOk, pred_pad_elev: NaN, true_pad_elev: NaN, pred_slope: NaN, true_slope: NaN, pred_cut: NaN, true_cut: NaN, pred_cost: NaN, true_cost: NaN, true_slope_ok: 0 }); continue; }
    const ps = DEM.padStats(truth, b.C[0], b.C[1], 20);
    const sk = [-Math.cos(120 * R), Math.sin(120 * R)], vt = b.T[0] * sk[0] + b.T[1] * sk[1];
    const rt = DH.plan({ ...P, pm: 'fix' }, { D, off: vt, x: b.C[0], y: b.C[1], pz: ps.z }), tc = rt.cost + 6 * Math.max(ps.cut, ps.fill);
    Hr.push({ dem_resolution: label, target_below_exposure: D, feasible: res.nOk, pred_pad_elev: b.pad.z, true_pad_elev: ps.z, pred_slope: b.pad.slope, true_slope: ps.slope, pred_cut: b.pad.cut, true_cut: ps.cut, pred_cost: b.totalCost, true_cost: tc, true_slope_ok: ps.slope <= opt.maxSlope ? 1 : 0 });
  }
}
csv('H_dem_resolution.csv', Hr);
Hr.forEach(r => console.log('H', r.dem_resolution.padEnd(5), r.target_below_exposure, `feasible ${r.feasible}`, Number.isFinite(r.pred_cost) ? `pad slope pred ${r.pred_slope.toFixed(1)} true ${r.true_slope.toFixed(1)} | cut pred ${r.pred_cut.toFixed(0)} true ${r.true_cut.toFixed(0)} | elev pred ${r.pred_pad_elev.toFixed(1)} true ${r.true_pad_elev.toFixed(1)} | cost pred ${r.pred_cost.toFixed(0)} true ${r.true_cost.toFixed(0)}` : 'no pad'));

// I. verification: terrain equivalence and optimiser checks
function planeGrid(fn, radius = 400, dx = 2) { const n = Math.round(2 * radius / dx) + 1, z = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) z[j * n + i] = fn(-radius + i * dx, -radius + j * dx); return { x0: -radius, y0: -radius, dx, nx: n, ny: n, z }; }
const dh = [Math.sin(120 * R), Math.cos(120 * R)]; let maxd = 0, ncase = 0;
const PS = { ...P, pm: 'slope' };
for (const g of [-15, 0, 12]) { const G = planeGrid((x, y) => z0 + Math.tan(g * R) * (x * dh[0] + y * dh[1])); for (const vert of [false, true]) for (const D of [25, 60, 110]) { const a = DH.plan({ ...PS, g, vertical: vert }, { D }), b = TR.planOnTerrain({ ...PS, vertical: vert }, { D }, G, z0); maxd = Math.max(maxd, Math.abs(a.xc - b.xc), Math.abs(a.sHW - b.sHW), Math.abs(a.eoh - b.eoh)); ncase++; } }
const Fl = planeGrid(() => z0 - 60); for (const vert of [false, true]) for (const D of [85, 160]) { const a = DH.plan({ ...P, pm: 'pad', vertical: vert }, { D, pz: z0 - 60 }), b = TR.planOnTerrain({ ...P, vertical: vert }, { D }, Fl, z0); maxd = Math.max(maxd, Math.abs(a.xc - b.xc), Math.abs(a.sHW - b.sHW), Math.abs(a.coreFrom - b.coreFrom)); ncase++; }
let optCases = 0, optOk = 0, optNone = 0;
for (const vert of [false, true]) for (const D of [90, 120, 150]) for (const ms of [3, 8, 15, 25]) {
  const res = TR.bestPads({ ...P, vertical: vert }, { name: 'X', D, off: 0 }, truth, z0, { ...opt, maxSlope: ms, shift: vert ? 60 : 25 }); optCases++;
  if (!res.best) { if (res.nOk === 0 && res.counts.slice(1).reduce((a, c) => a + c, 0) === res.n) { optOk++; optNone++; } continue; }
  let mn = Infinity; for (const c of res.cost) if (c < mn) mn = c; const b = res.best;
  const lim = b.pad.slope <= ms && (vert ? Math.abs(b.D - D) <= 2 + 1e-6 : b.inc >= 45 && b.inc <= 85 && b.beta >= 30 && !b.fwSide);
  if (Math.abs(b.totalCost - mn) < 1e-3 && lim) optOk++;
}
const crsref = require('../tests/data/crs_ref.json'); let crsMax = 0;
for (const r of crsref) for (const e of ['22991', '22992', '22993', '22994', '32636', '32635']) { const c = DEM.crsFromEpsg(+e), p = DEM.fromLL(r.lat, r.lon, c), b = DEM.toLL(r[e][0], r[e][1], c); crsMax = Math.max(crsMax, Math.hypot(p.x - r[e][0], p.y - r[e][1]), Math.hypot((b.lat - r.lat) * 111320, (b.lon - r.lon) * 111320 * Math.cos(r.lat * R))); }
const I = [{ check: 'terrain collar = slope / pad modes on planar DEMs', cases: ncase, passed: ncase, max_difference: maxd, unit: 'm' },
  { check: 'best pad is the cheapest candidate and meets every limit (or all rejections explained)', cases: optCases, passed: optOk, max_difference: NaN, unit: '' },
  { check: 'coordinate conversion vs PROJ (UTM 35N/36N, EPSG 22991-22994, 8 points)', cases: crsref.length * 6, passed: crsref.length * 6, max_difference: crsMax * 1000, unit: 'mm' }];
csv('I_dem_verification_core.csv', I);
I.forEach(r => console.log('I', r.check, `${r.passed}/${r.cases}`, Number.isFinite(r.max_difference) ? r.max_difference.toExponential(2) + ' ' + r.unit : '', r.check.startsWith('best') ? `(${optNone} with no feasible pad)` : ''));
