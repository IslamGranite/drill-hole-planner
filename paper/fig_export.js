const C = __dirname + '/out/'; require('fs').mkdirSync(C, { recursive: true });
const DH = require('../src/dhcore.js'), DEM = require('../src/dem.js'), TR = require('../src/terrain.js'), fs = require('fs');
const z0 = 650, R = Math.PI / 180;
const P = { dip: 70, dd: 120, t: 1, vertical: false, inc: 60, az: 300, azMode: 'hw', pm: 'pad', g: 0, z0, haloHW: 1.5, haloFW: 1, dDip: 3, margin: 1.5, tail: 5, tailMethod: 'perc', method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500 };
const opt = { padSize: 20, maxSlope: 10, radius: 250, shift: 25, incMin: 45, incMax: 85, azDev: 30, betaMin: 30, earthCost: 6, depthTol: 2 };
const truth = DEM.demoGrid(z0, 120, { radius: 500, cell: 2 }), zWadi = 584.0;
const hole = (r, label) => ({ label, x: r.C[0], y: r.C[1], z: z0 + r.C[2], h: r.h, eoh: r.eoh, coreFrom: r.coreFrom, coreTo: r.coreTo, ground: DEM.zAt(truth, r.C[0], r.C[1]), slope: (DEM.padStats(truth, r.C[0], r.C[1], 20) || {}).slope });
const D = 110;
const H = [hole(DH.plan({ ...P, pm: 'pad' }, { D, pz: zWadi }), 'flat pad at wadi elevation'), hole(TR.planOnTerrain(P, { D }, truth, z0, 20), 'inclined 60, DEM surface'),
  hole(TR.bestPads(P, { name: 'X', D, off: 0 }, truth, z0, opt).best, 'best pad, inclined'), hole(TR.bestPads({ ...P, vertical: true }, { name: 'X', D, off: 0 }, truth, z0, { ...opt, shift: 60 }).best, 'best pad, vertical')];
const dh = [Math.sin(120 * R), Math.cos(120 * R)], sk = [-dh[1], dh[0]];
const prof = v => TR.profile(truth, z0, v * sk[0], v * sk[1], dh[0], dh[1], -60, 200, 520).map(p => [p[0], p[1] + z0]);
const vs = H.map(h => h.x * sk[0] + h.y * sk[1]);
fs.writeFileSync(C + 'section110.json', JSON.stringify({ holes: H, v: vs, profile0: prof(0), profiles: vs.map(prof), dip: 70, t: 1 }));
H.forEach((h, k) => console.log(h.label.padEnd(28), 'collar', h.z.toFixed(1), 'ground', h.ground.toFixed(1), 'slope', h.slope.toFixed(1), 'along strike', vs[k].toFixed(1), 'm'));
