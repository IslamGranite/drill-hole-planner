// Checks the DEM readers against GDAL (rasterio) and the analytic surface. Usage: node test_dem.js <folder with test files>
const DEM = require('../src/dem.js'), fs = require('fs'), path = require('path');
const dir = process.argv[2], ref = JSON.parse(fs.readFileSync(path.join(dir, 'ref.json'))), truth = JSON.parse(fs.readFileSync(path.join(dir, 'truth.json')));
const G = { E: truth.E0, N: truth.N0, zone: 36, south: false };
let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log((c ? 'ok  ' : 'FAIL') + ' ' + m); };
(async () => {
  for (const [file, r] of Object.entries(ref)) {
    const t = await DEM.readTIFF(fs.readFileSync(path.join(dir, file)).buffer.slice(0));
    const nan = t.z.reduce((s, v) => s + (Number.isNaN(v) ? 1 : 0), 0);
    let s = 0, n = 0; for (const v of t.z) if (!Number.isNaN(v)) { s += v; n++; }
    const affErr = Math.max(...r.aff.map((v, i) => Math.abs(v - [t.aff[1], t.aff[2], t.aff[0], t.aff[4], t.aff[5], t.aff[3]][i])));
    const idx = r.idx;
    const smpErr = Math.max(0, ...idx.map(([rr, cc], k) => { const a = t.z[rr * t.W + cc], b = r.sample[k]; return (b === null) === Number.isNaN(a) ? (b === null ? 0 : Math.abs(a - b)) : 1e9; }));
    const crsOk = t.crs && (t.epsg === r.epsg);
    ok(nan === r.nan && Math.abs(s / n - r.mean) < 1e-3 && smpErr < 1e-3 && affErr < 1e-6 && crsOk,
      `${file.padEnd(32)} ${t.info.compression}/${t.info.predictor} ${t.info.bps}-bit tiled=${t.info.tiled} big=${t.info.big} | nodata ${nan}/${r.nan} | mean diff ${(s / n - r.mean).toExponential(1)} | affine ${affErr.toExponential(1)} | ${DEM.crsName(t.crs)}`);
    const g = DEM.buildWorkingGrid(t, t.crs, G, { radius: 280 });
    const errs = truth.pts.map(p => Math.abs(DEM.zAt(g, p.x, p.y) - p.z)).filter(Number.isFinite);
    const tol = /i16|u16/.test(file) ? 0.75 : /4326/.test(file) ? 0.6 : 0.05;
    ok(errs.length >= 4 && Math.max(...errs) < tol, `   working grid ${g.nx}x${g.ny} @ ${g.dx.toFixed(2)} m: max error vs analytic surface ${Math.max(...errs).toFixed(3)} m at ${errs.length} points (tol ${tol})`);
  }
  // ASCII grid and XYZ
  const asc = DEM.readASC(fs.readFileSync(path.join(dir, 'o_grid.asc'), 'utf8'));
  let g = DEM.buildWorkingGrid(asc, { kind: 'utm', zone: 36, south: false }, G, { radius: 280 });
  let e = truth.pts.map(p => Math.abs(DEM.zAt(g, p.x, p.y) - p.z)).filter(Number.isFinite);
  ok(Math.max(...e) < 0.05 && asc.z.filter(Number.isNaN).length === 600, `o_grid.asc: nodata ${asc.z.filter(Number.isNaN).length}, max error ${Math.max(...e).toFixed(3)} m`);
  for (const [f, crs, tol] of [['p_points_scattered.xyz', { kind: 'utm', zone: 36 }, 0.6], ['q_points_regular.csv', { kind: 'utm', zone: 36 }, 0.15], ['r_points_lonlat.txt', null, 0.8]]) {
    const x = DEM.readXYZ(fs.readFileSync(path.join(dir, f), 'utf8'));
    g = DEM.buildWorkingGrid(x, crs || x.crs, G, { radius: 280, cell: 2 });
    e = truth.pts.map(p => Math.abs(DEM.zAt(g, p.x, p.y) - p.z)).filter(Number.isFinite);
    ok(e.length >= 4 && Math.max(...e) < tol, `${f}: ${x.format}${x.geoGuess ? ' (detected as latitude/longitude)' : ''}, ${x.nPoints} points, max error ${Math.max(...e).toFixed(3)} m (tol ${tol})`);
  }
  console.log(fails ? `${fails} FAILED` : 'ALL DEM CHECKS PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
