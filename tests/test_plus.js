// Checks for plus.js: structure from readings and drilled holes, curved holes, Monte Carlo, drainage, tracks, polygons,
// vector readers (against pyshp), per-hole extras, DXF, and the multi-zone core window in dhcore.js.
const fs = require('fs'), path = require('path');
const DH = require(fs.existsSync(path.join(__dirname, 'dhcore.js')) ? './dhcore.js' : '../src/dhcore.js');
const PL = require(fs.existsSync(path.join(__dirname, 'plus.js')) ? './plus.js' : '../src/plus.js');
const dir = process.argv[2] || path.join(__dirname, 'plustest');
let n = 0, fails = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL', m); } };
const R = Math.PI / 180, near = (a, b, t) => Math.abs(a - b) <= t;
const angd = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);

// 1. Fisher mean
{ const f = PL.fisherMean([{ dip: 70, dd: 120 }, { dip: 70, dd: 120 }, { dip: 70, dd: 120 }]); ok(near(f.dip, 70, 1e-9) && near(f.dd, 120, 1e-9) && f.a95 < 1e-6, 'Fisher: identical readings');
  const g = PL.fisherMean([{ dip: 65, dd: 115 }, { dip: 75, dd: 125 }, { dip: 70, dd: 110 }, { dip: 72, dd: 130 }]); ok(near(g.dip, 70.6, 1.0) && near(g.dd, 120, 2) && g.a95 > 2 && g.a95 < 15, `Fisher: mean ${g.dip.toFixed(1)}/${g.dd.toFixed(1)} a95 ${g.a95.toFixed(1)}`);
  const v = PL.fisherMean([{ dip: 88, dd: 90 }, { dip: 88, dd: 270 }]); ok(near(v.dip, 90, 0.01), `Fisher: sub-vertical readings either side -> ${v.dip.toFixed(2)}`); }
// 2. plane fits
{ const n = DH.normal(68, 125), pts = [[0, 0, 0]]; for (const [x, y] of [[30, -10], [-20, 40], [50, 50], [10, -60]]) { const z = -(n[0] * x + n[1] * y) / n[2]; pts.push([x, y, z]); }
  const f = PL.fitPlane(pts); ok(near(f.dip, 68, 1e-6) && near(f.dd, 125, 1e-6) && f.rms < 1e-6, `fitPlane exact ${f.dip}/${f.dd}`);
  const two = PL.fitPlane([[0, 0, 0], [40 * Math.sin(125 * R), 40 * Math.cos(125 * R), -40 * Math.tan(68 * R)]], 125); ok(near(two.dip, 68, 1e-9) && near(two.dd, 125, 1e-9), 'fitPlane: exposure + one pierce point, fixed dip direction'); }
// 3. strike model
{ const f = PL.strikeModel([{ x: 0, y: 0, z: 0, dip: 70, dd: 120 }, { x: 100 * -Math.cos(120 * R), y: 100 * Math.sin(120 * R), z: -10, dip: 60, dd: 130 }], 120);
  const m = f(50); ok(near(m.dip, 65, 1e-9) && near(m.dd, 125, 1e-9) && near(m.A[2], -5, 1e-9), 'strike model: midway interpolation'); const e = f(-30); ok(near(e.dip, 70, 1e-9) && near(e.A[2], 0, 1e-9), 'strike model: constant beyond the end'); }
// 4. curved paths
{ const C = [0, 0, 0], P = PL.curvedPath(C, 300, 60, 0, 0, 120, 3), h = PL.dirV(300, 60), q = PL.pathAt(P, 100);
  ok(Math.hypot(q[0] - 100 * h[0], q[1] - 100 * h[1], q[2] - 100 * h[2]) < 1e-9, 'straight path');
  // constant build rate: circular arc in the vertical plane
  const lift = 3, Pc = PL.curvedPath(C, 90, 60, lift, 0, 150, 1), Rr = 100 / (lift * R), s = 150, th0 = 60 * R, th1 = (60 - lift * 1.5) * R;
  const x = Rr * (Math.sin(th0) - Math.sin(th1)), z = -Rr * (Math.cos(th1) - Math.cos(th0)), e = PL.pathAt(Pc, s); // x along az 90, z down
  ok(Math.hypot(e[0] - x, e[2] - z) < 1e-6, `constant build rate = circular arc (error ${Math.hypot(e[0] - x, e[2] - z).toExponential(1)} m)`);
  const Pp = { dip: 70, dd: 120, t: 1, vertical: false, inc: 60, az: 300, azMode: 'hw', pm: 'slope', g: 0, z0: 500, haloHW: 1.5, haloFW: 1, dDip: 0, margin: 1.5, tail: 5, tailMethod: 'perc', method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500 };
  const r = DH.plan(Pp, { name: 'a', D: 80, off: 0 }), Ps = PL.curvedPath(r.C, r.azG, r.inc, 0, 0, 200, 3), sH = PL.pathHit(Ps, DH.normal(70, 120), 0);
  ok(near(sH, r.sHW, 1e-6), 'pathHit = closed form for a straight hole');
  const surv = PL.surveyPath(r.C, [{ d: 0, az: r.azG, inc: r.inc }, { d: 60, az: r.azG, inc: r.inc }], 150); ok(near(PL.pathHit(surv, DH.normal(70, 120), 0), r.sHW, 1e-6), 'survey path, straight');
  const aim = PL.aimCurved(r.C, r.T, DH.normal(70, 120), r.azG, r.inc, 2.5, 1.5, r.eoh); const Pa = PL.curvedPath(r.C, aim.az, aim.inc, 2.5, 1.5, 300, 2), sa = PL.pathHit(Pa, DH.normal(70, 120), 0), qa = PL.pathAt(Pa, sa);
  ok(aim && Math.hypot(qa[0] - r.T[0], qa[1] - r.T[1], qa[2] - r.T[2]) < 0.05 && aim.inc > r.inc, `aimed curving hole hits the target (miss ${Math.hypot(qa[0] - r.T[0], qa[1] - r.T[1], qa[2] - r.T[2]).toFixed(3)} m, collar dip ${aim.inc.toFixed(1)} vs ${r.inc.toFixed(1)})`);
  const Pn = PL.curvedPath(r.C, r.azG, r.inc, 2.5, 1.5, 300, 2), sn = PL.pathHit(Pn, DH.normal(70, 120), 0), qn = PL.pathAt(Pn, sn);
  ok(Math.hypot(qn[0] - r.T[0], qn[1] - r.T[1], qn[2] - r.T[2]) > 2, 'an uncorrected curving hole misses the target point');
  // 5. Monte Carlo
  const s0 = { dip: 70, dd: 120, t: 1, haloIn: 1.5, haloOut: 1 }, d0 = { C: r.C, az: r.azG, inc: r.inc, eoh: r.eoh, coreFrom: r.coreFrom, coreTo: r.coreTo, windows: r.windows };
  const m0 = PL.monteCarlo(d0, s0, {}, { n: 200, seed: 3 }); ok(m0.pHit === 1 && m0.pInWindow === 1 && near(m0.winLo, r.entry - r.haloInL, 1e-6) && near(m0.winHi, r.exit + r.haloOutL, 1e-6), 'Monte Carlo without uncertainty = deterministic window');
  const P3 = { ...Pp, dDip: 3 }, r3 = DH.plan(P3, { name: 'a', D: 80, off: 0 });
  const m1 = PL.monteCarlo({ ...d0, coreFrom: r3.coreFrom + 1.5, coreTo: r3.coreTo - 1.5, windows: [[r3.coreFrom + 1.5, r3.coreTo - 1.5]] }, s0, { sDip: 1.5 }, { n: 4000, seed: 5 });
  ok(m1.pInWindow > 0.9 && m1.pInWindow < 0.995, `Monte Carlo: ±2σ deterministic window holds ${(m1.pInWindow * 100).toFixed(1)}% (expected about 95%)`);
  const m2 = PL.monteCarlo(d0, s0, { sDip: 1.5, sDD: 3, sXY: 1, sZ: 0.5, sDev: 1 }, { n: 2000, seed: 7 }); const m2b = PL.monteCarlo(d0, s0, { sDip: 1.5, sDD: 3, sXY: 1, sZ: 0.5, sDev: 1 }, { n: 2000, seed: 7 });
  ok(m2.winLo === m2b.winLo && m2.ellA > m1.ellA && m2.ellA > 1, `Monte Carlo: seeded (repeatable); strike scatter grows with azimuth/deviation uncertainty (90% half-width ${m2.ellA.toFixed(1)} m)`); }
{ const P = { dip: 70, dd: 120, t: 1, vertical: false, inc: 60, az: 300, azMode: 'hw', pm: 'slope', g: 0, z0: 500, haloHW: 1.5, haloFW: 1, dDip: 3, margin: 1.5, tail: 5, tailMethod: 'perc', method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500, zones: [{ o: 12, t: 2 }] };
  const r = DH.plan(P, { name: 'a', D: 80 }), w = PL.windowsOnPath(P, r, PL.curvedPath(r.C, r.azG, r.inc, 0, 0, 300, 2));
  ok(w.wins.every((x, i) => Math.abs(x[0] - r.zoneWins[i][0]) < 1e-6 && Math.abs(x[1] - r.zoneWins[i][1]) < 1e-6) && Math.abs(w.beta - r.beta) < 1e-6, 'core windows along a straight path = dhcore');
  const wc = PL.windowsOnPath(P, r, PL.curvedPath(r.C, r.azG, r.inc, 3, 0, 300, 2)); ok(wc.entry < r.entry && wc.beta > r.beta, 'a flattening hole meets a steep zone sooner and more squarely'); }
// 6. multi-zone window in dhcore
{ const Pp = { dip: 70, dd: 120, t: 1, vertical: false, inc: 60, az: 300, azMode: 'hw', pm: 'slope', g: 0, z0: 500, haloHW: 1.5, haloFW: 1, dDip: 0, margin: 1.5, tail: 5, tailMethod: 'perc', method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500 };
  const a = DH.plan(Pp, { name: 'a', D: 80 }), b = DH.plan({ ...Pp, zones: [{ o: 12, t: 2 }] }, { name: 'a', D: 80 });
  const z = b.zoneHits.find(q => q.k === 1), nh = Math.abs(DH.normal(70, 120).reduce((s, v, i) => s + v * b.h[i], 0));
  ok(b.windows.length === 2 && near(z.entry - a.exit, 11 / nh, 1e-6) && near(z.exit - z.entry, 2 / nh, 1e-6), 'parallel zone 12 m into the footwall: second core window at the right depth');
  ok(near(b.coreM, (a.coreTo - a.coreFrom) + (b.windows[1][1] - b.windows[1][0]), 1e-6) && near(b.eoh, b.windows[1][1] + 5, 1e-9) && near(b.percM + b.coreM, b.eoh, 1e-9), 'two windows: core and percussion metres and end of hole');
  const log = DH.intervals({ ...Pp, zones: [{ o: 12, t: 2 }] }, b); ok(log.some(x => x.unit === 'ore2' && x.method === 'core') && log.filter((x, i) => x.method === 'core' && (i === 0 || log[i - 1].method !== 'core')).length === 2, 'drilling log shows the second zone cored');
  const c = DH.plan({ ...Pp, zones: [{ o: 3, t: 1 }] }, { name: 'a', D: 80 }); ok(c.windows.length === 1, 'overlapping windows merge');
  const d = DH.plan({ ...Pp, zones: [{ o: -400, t: 1 }] }, { name: 'a', D: 80 }); ok(d.warn.some(w => w.k === 'zoneMiss'), 'zone behind the collar reported as missed'); }
// 7. drainage: V-shaped valley draining north, channel on the axis
{ const nx = 121, ny = 121, z = new Float32Array(nx * ny); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) z[j * nx + i] = 500 + Math.abs(i - 60) * 0.8 + (ny - j) * 0.2;
  const g = { x0: -120, y0: -120, dx: 2, nx, ny, z }, D = PL.drainage(g, 2000, 10);
  ok(D.at(0, 60) === 0 && D.at(60, 60) > 50 && near(D.at(10, 60), 10, 0.01), `drainage: channel on the valley axis, distance 10 m at 10 m (${D.at(10, 60)})`);
  ok(D.area(0, 110) > D.area(0, -100) * 2, 'drainage: catchment grows downstream'); }
// 8. tracks
{ const nx = 101, z = new Float32Array(nx * nx).fill(100), g = { x0: 0, y0: 0, dx: 2, nx, ny: nx, z }, T = PL.tracks(g, [10, 10], [[150, 10], [150, 150]], { maxGrade: 12 });
  ok(near(T.len[0], 140, 0.5) && T.len[1] > 140 * Math.SQRT2 - 1 && T.len[1] < 140 * Math.SQRT2 + 5, `tracks: flat ground lengths ${T.len.map(v => v.toFixed(1))}`);
  for (let j = 0; j < nx; j++) for (let i = 50; i < 55; i++) z[j * nx + i] = 100 + (i - 49) * 3;   // a 56% step across x = 100
  for (let j = 0; j < nx; j++) for (let i = 55; i < nx; i++) z[j * nx + i] = 115;
  const T2 = PL.tracks(g, [10, 10], [[150, 10]], { maxGrade: 12 }); ok(T2.paths[0] === null, 'tracks: a slope steeper than the grade limit blocks the track');
  for (let j = 80; j <= 100; j++) for (let i = 30; i < 55; i++) z[j * nx + i] = 100 + (i - 30) / 25 * 15;   // a 30% ramp at y = 160-200 m
  const T3 = PL.tracks(g, [10, 10], [[150, 10]], { maxGrade: 20 }); ok(T3.paths[0] && T3.paths[0].some(p => p[1] >= 160), 'tracks: detours to the ramp'); }
// 9. polygons
{ const ring = [[0, 0], [10, 0], [10, 10], [0, 10]], hole = [[4, 4], [6, 4], [6, 6], [4, 6]]; ok(PL.inPolygon(2, 2, [ring, hole]) && !PL.inPolygon(5, 5, [ring, hole]) && !PL.inPolygon(12, 5, [ring]), 'point in polygon with a hole'); }
// 10. vector readers
{ const ref = JSON.parse(fs.readFileSync(path.join(dir, 'ref.json'), 'utf8')), ab = f => { const b = fs.readFileSync(path.join(dir, f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
  const lic = PL.readSHP(ab('license.shp'), ab('license.dbf')); ok(lic.length === 1 && lic[0].type === 'Polygon' && lic[0].coords.length === 2 && lic[0].props.NAME === ref.license[0].rec[0] && lic[0].props.CODE === 12, 'shapefile polygon with hole, UTF-8 attribute');
  ok(JSON.stringify(lic[0].coords.flat()) === JSON.stringify(ref.license[0].points), 'shapefile polygon vertices = pyshp');
  const fl = PL.readSHP(ab('faults.shp'), ab('faults.dbf')); ok(fl.length === 2 && fl[1].coords.length === 3 && fl[1].props.TYPE === 'dyke', 'shapefile lines');
  const sp = PL.readSHP(ab('samples.shp'), ab('samples.dbf')); ok(sp.length === 3 && sp[1].props.U_PPM === 85.25 && near(sp[2].coords[0][0], 525277.1 + 150, 1e-6), 'shapefile points and numbers');
  const gj = PL.fromGeoJSON(JSON.parse(fs.readFileSync(path.join(dir, 'zones.geojson'), 'utf8'))); ok(gj.length === 4 && gj.filter(f => f.type === 'Line').length === 2 && gj[3].props.eU === 140, 'GeoJSON polygon, multiline, point');
  const km = PL.fromKML(fs.readFileSync(path.join(dir, 'places.kml'), 'utf8')); ok(km.length === 3 && km[1].props.name === 'Track A' && km[1].props.width === '4' && km[2].coords.length === 2 && km[0].coords[0][0] === 33.252, 'KML point, line with data, polygon with hole');
  const cs = PL.fromCSV(fs.readFileSync(path.join(dir, 'samples.csv'), 'utf8')); ok(cs.features.length === 2 && cs.features[1].props.eU_ppm === 120 && cs.features[1].props.note === 'wadi', 'CSV points (bad row skipped)'); }
// 11. extras and DXF
{ const r = { h: [0, 0.5, -Math.sin(60 * R)], eoh: 100, coreM: 20, percM: 80, coreFrom: 70, windows: [[70, 90]] };
  const x = PL.holeExtras(r, { overburden: 5 * Math.sqrt(3), gamma: true, cGamma: 5, sCore: 1, sPerc: 2, qaqc: 10, cAssay: 30, cCasing: 20, rPerc: 40, rCore: 15, shifts: 2, move: 0.5, nqFrom: 80, cCore: 140, cCoreNQ: 120, water: 30, method: 'hybrid' });
  ok(near(x.casing, 11, 1e-6) && x.nCore === 20 && x.nPerc === 40 && x.nQ === 6 && near(x.assay, 66 * 30, 1e-9) && near(x.nqLen, 10, 1e-9) && near(x.nqSave, 200, 1e-9), 'casing, samples, QA/QC, NQ section');
  ok(near(x.days, 80 / 40 / 2 + 20 / 15 / 2 + 0.5 + 0.25, 1e-9) && near(x.belowWT, 70 * Math.sin(60 * R) - 30, 1e-9), 'time per hole and percussion below the water table');
  const t = PL.dxf([{ layer: 'HOLES', pts: [[1, 2, 3], [4, 5, 6]] }, { layer: 'LABELS', pts: [[1, 2, 3]], text: 'DH-1' }]); fs.writeFileSync(path.join(dir, 'out_test.dxf'), t); ok(/POLYLINE[\s\S]*VERTEX[\s\S]*SEQEND[\s\S]*TEXT[\s\S]*EOF/.test(t), 'DXF written (checked by ezdxf in check_dxf.py)'); }
console.log(`${n - fails}/${n} plus checks passed`); console.log(fails ? 'PLUS CHECKS FAILED' : 'ALL PLUS CHECKS PASSED'); process.exit(fails ? 1 : 0);
