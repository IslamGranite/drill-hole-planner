// Imagery module: readers against GDAL reference values, georeferencing parsers, warp into the exposure frame, GeoTIFF writer.
const fs = require('fs'), path = require('path'), IMG = require('../src/imagery.js'), DEM = require('../src/dem.js');
const dir = process.argv[2] || path.join(__dirname, 'imgdata'), ref = JSON.parse(fs.readFileSync(path.join(dir, 'ref.json')));
let fails = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL', m); } };
const buf = f => { const b = fs.readFileSync(path.join(dir, f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
const G = { E: ref.E0, N: ref.N0, zone: 36, south: false };
const col = (E, N) => [128 + 100 * Math.sin(2 * Math.PI * E / 400), 128 + 100 * Math.cos(2 * Math.PI * N / 300), 128 + 100 * Math.sin(2 * Math.PI * (E + N) / 500)];
const corr = (a, b) => { const m = v => v.reduce((s, x) => s + x, 0) / v.length, ma = m(a), mb = m(b); let sab = 0, saa = 0, sbb = 0; a.forEach((x, i) => { sab += (x - ma) * (b[i] - mb); saa += (x - ma) ** 2; sbb += (b[i] - mb) ** 2; }); return sab / Math.sqrt(saa * sbb); };
(async () => {
  const R = {};
  // 1. readers
  for (const [f, r] of Object.entries(ref.ref)) {
    const im = await IMG.readImageTIFF(buf(f), f.startsWith('d_') ? { bands: [3, 2, 1] } : {}); R[f] = im;
    ok(im.w === r.W && im.h === r.H, `${f}: size`); ok(im.aff.every((v, i) => Math.abs(v - r.aff[i]) < 1e-9 * Math.max(1, Math.abs(v))), `${f}: affine ${im.aff} vs ${r.aff}`); ok(im.epsg === r.epsg, `${f}: EPSG ${im.epsg}`);
    const px = p => { const o = (p[0] * im.w + p[1]) * 4; return [im.rgba[o], im.rgba[o + 1], im.rgba[o + 2], im.rgba[o + 3]]; };
    if (f.startsWith('a_') || f.startsWith('b_')) ok(r.pts.every(p => px(p).slice(0, 3).every((v, k) => v === p[2][k])), `${f}: RGB values`);
    if (f.startsWith('e_')) ok(r.pts.every(p => px(p).every((v, k) => v === p[2][k])), `${f}: RGBA values`);
    if (f.startsWith('c_')) { const pal = ref.files[f].palette; ok(r.pts.every(p => px(p).slice(0, 3).every((v, k) => v === pal[p[2][0]][k])), `${f}: palette colours`); }
    if (f.startsWith('d_')) for (let k = 0; k < 3; k++) ok(corr(r.pts.map(p => px(p)[k]), r.pts.map(p => p[2][2 - k])) > 0.995, `${f}: band ${3 - k} stretch`);
    if (f.startsWith('f_')) ok(corr(r.pts.map(p => px(p)[0]), r.pts.map(p => p[2][0])) > 0.995 && r.pts.every(p => px(p)[0] === px(p)[1]), `${f}: grey float stretch`);
  }
  // 2. window + decimation reads only what is needed and keeps the georeferencing
  { const f = 'a_rgb_lzw_tiled_utm.tif', r = ref.ref[f], im = await IMG.readImageTIFF(buf(f), { window: () => [100, 50, 500, 400], maxPx: 150 }), full = R[f];
    ok(im.f === 3 && im.w === 134 && im.h === 117, `window/decimation size ${im.f} ${im.w}x${im.h}`);
    let good = true; for (let oy = 0; oy < im.h; oy += 7) for (let ox = 0; ox < im.w; ox += 5) { const sr = 50 + oy * 3, sc = 100 + ox * 3; for (let k = 0; k < 3; k++) if (im.rgba[(oy * im.w + ox) * 4 + k] !== full.rgba[(sr * full.w + sc) * 4 + k]) good = false; }
    ok(good, 'window/decimation pixels'); const q = IMG.applyAff(im.aff, 0, 0), q2 = IMG.applyAff(r.aff, 100, 50); ok(Math.hypot(q[0] - q2[0], q[1] - q2[1]) < 1e-6, 'window affine'); }
  // 3. georeferencing parsers
  { const wf = IMG.parseWorld(fs.readFileSync(path.join(dir, 'h_png_world.pgw'), 'utf8')), ra = ref.files['h_png_world.png'].aff;
    ok(wf.every((v, i) => Math.abs(v - ra[i]) < 1e-6), 'world file affine'); const c = IMG.crsFromWkt(fs.readFileSync(path.join(dir, 'h_png_world.prj'), 'utf8')); ok(c && c.kind === 'utm' && c.zone === 36 && !c.south, '.prj -> UTM 36N');
    ok(IMG.crsFromWkt('PROJCS["Egypt_1907_Red_Belt",GEOGCS["GCS_Egypt_1907"]]').epsg === 22992 && IMG.crsFromWkt('GEOGCS["GCS_WGS_1984",DATUM["D_WGS_1984"]]').kind === 'geo' && IMG.crsFromWkt('PROJCS["WGS 84 / UTM zone 35N",AUTHORITY["EPSG","32635"]]').zone === 35, '.prj variants');
    const z = await IMG.unzip(buf('j_overlay.kmz')), kml = new TextDecoder().decode(await z.get('doc.kml')()), o = IMG.parseKML(kml), png = await z.get(o.href)();
    ok(o.href === 'files/overlay.png' && png[1] === 0x50 && png[2] === 0x4E, 'KMZ unzip + href'); const ka = IMG.kmlAffine(o, 600, 500), rk = ref.files['j_overlay.kmz'].aff;
    ok(ka.every((v, i) => Math.abs(v - rk[i]) < 1e-12), 'KML rotated LatLonBox affine');
    const q = IMG.parseKML('<kml><GroundOverlay><Icon><href>a.jpg</href></Icon><gx:LatLonQuad><coordinates>33.24,27.09 33.27,27.091 33.271,27.115 33.241,27.114</coordinates></gx:LatLonQuad></GroundOverlay></kml>'), qa = IMG.kmlAffine(q, 100, 100), ul = IMG.applyAff(qa, 0, 0), ll = IMG.applyAff(qa, 0, 100);
    ok(Math.abs(ul[0] - 33.241) < 1e-12 && Math.abs(ll[1] - 27.09) < 1e-12, 'KML gx:LatLonQuad'); }
  { const a = [512000, 2.5, 0.3, 3001000, 0.2, -2.5], pts = [[10, 20], [900, 40], [450, 700], [30, 650], [800, 800]].map(([c, r]) => { const q = IMG.applyAff(a, c, r); return { c, r, X: q[0], Y: q[1] }; });
    const fa = IMG.fitAffine(pts); ok(fa.rms < 1e-6 && fa.aff.every((v, i) => Math.abs(v - a[i]) < 1e-6), 'control points: affine');
    const sim = [520000, 2, 0.5, 3000000, 0.5, -2], two = [[0, 0], [100, 80]].map(([c, r]) => { const q = IMG.applyAff(sim, c, r); return { c, r, X: q[0], Y: q[1] }; }); const fs2 = IMG.fitAffine(two);
    ok(fs2.aff.every((v, i) => Math.abs(v - sim[i]) < 1e-9), 'control points: two-point similarity');
    const noisy = pts.map((p, i) => ({ ...p, X: p.X + [1, -1, 0.5, -0.5, 0][i] })), fn = IMG.fitAffine(noisy); ok(fn.rms > 0.3 && fn.rms < 1, 'control points: residuals reported'); }
  // 4. warp into the exposure frame: colours must match the generating function of UTM position
  const check = (name, L, tol, fn) => { let bad = 0, cnt = 0, maxd = 0;
    for (let k = 0; k < 4000 && cnt < 300; k++) { const ox = 3 + Math.floor(Math.random() * (L.w - 6)), oy = 3 + Math.floor(Math.random() * (L.h - 6)), o = (oy * L.w + ox) * 4; if (L.rgba[o + 3] < 255) continue;
      const E = L.E0 + (ox + 0.5) * L.px, N = L.N0 - (oy + 0.5) * L.px, e = fn(E, N); if (!e) continue; cnt++; const d = Math.max(...[0, 1, 2].map(c => Math.abs(L.rgba[o + c] - e[c]))); maxd = Math.max(maxd, d); if (d > tol) bad++; }
    ok(cnt > 100 && bad === 0, `warp ${name}: ${cnt} pixels checked, max colour difference ${maxd.toFixed(1)} (tolerance ${tol})`); return maxd; };
  const WR = {};
  for (const f of ['a_rgb_lzw_tiled_utm.tif', 'b_rgb_band_deflate_geo.tif', 'e_rgba_none.tif']) { const im = R[f], L = IMG.warp(im, im.crs, G, { radius: 1000 }); WR[f] = check(f, L, 6, col); }
  { const f = 'c_palette_packbits_22992.tif', im = R[f], L = IMG.warp(im, im.crs, G, { radius: 1000, nearest: true }), pal = ref.files[f].palette;
    WR[f] = check(f + ' (Egypt Red Belt -> UTM 36N)', L, 0, (E, N) => { const u = (E - ref.E0 + N - ref.N0) / 150, fr = u - Math.floor(u); if (fr < 0.06 || fr > 0.94) return null; return pal[((Math.floor(u) % 6) + 6) % 6]; }); }
  { const L = IMG.warp(R['e_rgba_none.tif'], R['e_rgba_none.tif'].crs, G, { radius: 1000 }); ok(L.rgba[3] === 0 && L.rgba[(L.w * L.h - 1) * 4 + 3] === 255, 'warp keeps transparency'); }
  { let threw = false; try { IMG.warp(R['a_rgb_lzw_tiled_utm.tif'], R['a_rgb_lzw_tiled_utm.tif'].crs, { E: ref.E0 + 50000, N: ref.N0, zone: 36 }, { radius: 1000 }); } catch (e) { threw = /does not cover/.test(e.message); } ok(threw, 'image far from the exposure is rejected'); }
  { const im = R['a_rgb_lzw_tiled_utm.tif'], win = IMG.windowFor(im.aff, im.W, im.H, im.crs, G, 300); ok(win[0] > 100 && win[2] < 500 && win[1] > 100 && win[3] < 400, 'read window around the exposure ' + win); }
  // 5. GeoTIFF writer, read back by our reader (and by GDAL in tests/check_geotiff.py)
  { const L = IMG.warp(R['a_rgb_lzw_tiled_utm.tif'], { kind: 'utm', zone: 36 }, G, { radius: 600 }), aff = [L.E0, L.px, 0, L.N0, 0, -L.px];
    for (const comp of [false, true]) { const tif = await IMG.writeGeoTIFF(L.rgba, L.w, L.h, aff, 32636, { compress: comp, software: 'Drill Hole Planner' }); fs.writeFileSync(path.join(dir, `out_written_${comp ? 'deflate' : 'none'}.tif`), tif);
      const back = await IMG.readImageTIFF(tif.buffer); let same = back.w === L.w && back.h === L.h; for (let i = 0; i < L.w * L.h * 4 && same; i += 4) for (let c = 0; c < 3; c++) if (back.rgba[i + c] !== L.rgba[i + c]) { same = false; break; }
      ok(same && back.epsg === 32636 && back.aff.every((v, i) => Math.abs(v - aff[i]) < 1e-6), `GeoTIFF writer (${comp ? 'Deflate' : 'none'}) round trip`); } }
  console.log(`${n - fails}/${n} imagery checks passed`); console.log(fails ? 'IMAGERY CHECKS FAILED' : 'ALL IMAGERY CHECKS PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
