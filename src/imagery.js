/* Drill Hole Planner: satellite images and geological maps as map layers (no dependencies).
   Georeferencing: GeoTIFF keys; world files (.tfw .jgw .pgw .wld ...) with a .prj or a chosen coordinate system;
   Google Earth ground overlays (KML / KMZ, LatLonBox or gx:LatLonQuad); or control points clicked on the image.
   Image readers: TIFF with 1-4+ bands, 8/16/32-bit integer or float, palette, alpha, strips or tiles, pixel or band
   interleave, none / LZW / Deflate / PackBits / JPEG compression (JPEG through the browser's own decoder).
   Every layer is warped once into the exposure's UTM frame (local x east, y north, metres from the exposure).
   Also writes GeoTIFF (RGB, Deflate) for the map export. */
(function (root) {
'use strict';
const DEM = root.DEM || (typeof require !== 'undefined' ? require('./dem.js') : null);

/* ================= georeferencing helpers ================= */
// affine a = [x0, a1, a2, y0, a4, a5] (GDAL order): X = x0 + col*a1 + row*a2, Y = y0 + col*a4 + row*a5, (col,row) = pixel corner
function parseWorld(text) {
  const v = String(text).trim().split(/\s+/).map(Number);
  if (v.length < 6 || v.slice(0, 6).some(x => !Number.isFinite(x))) throw new Error('a world file must hold six numbers');
  const [A, D, B, E, C, F] = v; // world files give the centre of the upper-left pixel
  return [C - A / 2 - B / 2, A, B, F - D / 2 - E / 2, D, E];
}
function crsFromWkt(w) {
  w = String(w || '');
  const ids = [...w.matchAll(/(?:AUTHORITY|ID)\[\s*"EPSG"\s*,\s*"?(\d+)"?\s*\]/gi)];
  if (ids.length) { const c = DEM.crsFromEpsg(+ids[ids.length - 1][1]); if (c) return c; }
  let m = w.match(/UTM[ _]zone[ _](\d{1,2})\s*([NS])?/i);
  if (m) return { kind: 'utm', zone: +m[1], south: /s/i.test(m[2] || '') || /south/i.test(w) && !/north/i.test(w) };
  if (/egypt/i.test(w)) { if (/extended/i.test(w)) return DEM.crsFromEpsg(22994); if (/red/i.test(w)) return DEM.crsFromEpsg(22992); if (/purple/i.test(w)) return DEM.crsFromEpsg(22993); if (/blue/i.test(w)) return DEM.crsFromEpsg(22991); }
  if (/^\s*GEOG/i.test(w) && /WGS[ _]?84|WGS_1984/i.test(w)) return { kind: 'geo' };
  return null;
}
function invAff(a) { const det = a[1] * a[5] - a[2] * a[4]; if (!det) throw new Error('degenerate georeferencing'); return (X, Y) => { const dx = X - a[0], dy = Y - a[3]; return [(a[5] * dx - a[2] * dy) / det, (-a[4] * dx + a[1] * dy) / det]; }; }
function applyAff(a, c, r) { return [a[0] + c * a[1] + r * a[2], a[3] + c * a[4] + r * a[5]]; }
// least-squares affine from control points {c, r, X, Y}; two points give a similarity (scale, rotation, shift)
function fitAffine(pts) {
  const P = pts.filter(p => [p.c, p.r, p.X, p.Y].every(Number.isFinite));
  if (P.length < 2) throw new Error('at least two control points are needed');
  let a;
  if (P.length === 2) { // X = x0 + p c + q r ; Y = y0 + q c - p r  (north-up image, rows downwards)
    const [A, B] = P, dc = B.c - A.c, dr = B.r - A.r, dX = B.X - A.X, dY = B.Y - A.Y, d2 = dc * dc + dr * dr;
    if (!d2) throw new Error('the control points coincide');
    const p = (dX * dc - dY * dr) / d2, q = (dX * dr + dY * dc) / d2;
    a = [A.X - p * A.c - q * A.r, p, q, A.Y - q * A.c + p * A.r, q, -p];
  } else {
    const n = P.length; let S = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], bx = [0, 0, 0], by = [0, 0, 0];
    for (const p of P) { const v = [1, p.c, p.r]; for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) S[i][j] += v[i] * v[j]; bx[i] += v[i] * p.X; by[i] += v[i] * p.Y; } }
    const sol = b => { const M = S.map((r, i) => [...r, b[i]]); for (let i = 0; i < 3; i++) { let k = i; for (let j = i + 1; j < 3; j++) if (Math.abs(M[j][i]) > Math.abs(M[k][i])) k = j; [M[i], M[k]] = [M[k], M[i]]; if (Math.abs(M[i][i]) < 1e-12) throw new Error('the control points lie on a line'); for (let j = 0; j < 3; j++) if (j !== i) { const f = M[j][i] / M[i][i]; for (let q = i; q < 4; q++) M[j][q] -= f * M[i][q]; } } return M.map((r, i) => r[3] / r[i]); };
    const x = sol(bx), y = sol(by); a = [x[0], x[1], x[2], y[0], y[1], y[2]]; void n;
  }
  const res = P.map(p => { const q = applyAff(a, p.c, p.r); return Math.hypot(q[0] - p.X, q[1] - p.Y); });
  return { aff: a, res, rms: Math.sqrt(res.reduce((s, v) => s + v * v, 0) / res.length) };
}

/* ================= KML / KMZ ground overlays ================= */
function parseKML(text) {
  const t = String(text), go = (t.match(/<GroundOverlay[\s\S]*?<\/GroundOverlay>/i) || [])[0];
  if (!go) throw new Error('no GroundOverlay in this KML');
  const get = (tag, s = go) => { const m = s.match(new RegExp('<(?:\\w+:)?' + tag + '[^>]*>([\\s\\S]*?)<\\/(?:\\w+:)?' + tag + '>', 'i')); return m ? m[1].trim() : null; };
  const icon = get('Icon'), href = icon ? get('href', icon) : get('href');
  const name = get('name') || '';
  const quad = get('LatLonQuad');
  if (quad) { const c = get('coordinates', quad).trim().split(/\s+/).map(s => s.split(',').map(Number)); if (c.length < 4) throw new Error('gx:LatLonQuad needs four corners'); return { href, name, quad: c.slice(0, 4) }; }
  const box = get('LatLonBox'); if (!box) throw new Error('no LatLonBox in the GroundOverlay');
  const n = +get('north', box), s = +get('south', box), e = +get('east', box), w = +get('west', box), rot = +(get('rotation', box) || 0);
  if (![n, s, e, w].every(Number.isFinite)) throw new Error('incomplete LatLonBox');
  return { href, name, box: { n, s, e, w, rot } };
}
function kmlAffine(o, W, H) { // affine in longitude / latitude for an image of W x H pixels
  let UL, UR, LL;
  if (o.quad) { const [ll, lr, ur, ul] = o.quad; UL = ul; UR = ur; LL = ll; void lr; }
  else { const b = o.box, cx = (b.e + b.w) / 2, cy = (b.n + b.s) / 2, hw = (b.e - b.w) / 2, hh = (b.n - b.s) / 2, t = b.rot * Math.PI / 180, ct = Math.cos(t), st = Math.sin(t);
    const R = (x, y) => [cx + x * ct - y * st, cy + x * st + y * ct]; UL = R(-hw, hh); UR = R(hw, hh); LL = R(-hw, -hh); }
  return [UL[0], (UR[0] - UL[0]) / W, (LL[0] - UL[0]) / H, UL[1], (UR[1] - UL[1]) / W, (LL[1] - UL[1]) / H];
}
async function unzip(buf) { // name -> async () => Uint8Array
  const dv = new DataView(buf), u8 = new Uint8Array(buf); let e = -1;
  for (let i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('not a ZIP / KMZ file');
  const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const out = new Map();
  for (let k = 0; k < n; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const meth = dv.getUint16(p + 10, true), csz = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
    const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl));
    out.set(name, async () => { const d0 = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), raw = u8.slice(d0, d0 + csz);
      if (meth === 0) return raw; if (meth !== 8) throw new Error('ZIP method ' + meth + ' not supported');
      const ds = new DecompressionStream('deflate-raw'), w = ds.writable.getWriter(); w.write(raw); w.close(); return new Uint8Array(await new Response(ds.readable).arrayBuffer()); });
    p += 46 + nl + xl + cl;
  }
  return out;
}

/* ================= TIFF image reader ================= */
function lzw(d) { return DEM.lzwDecode(d); }
// opt: { window(aff, W, H) -> [c0, r0, c1, r1] | null, maxPx, bands: [r, g, b] (1-based), jpeg: async (Uint8Array) -> {data, width, height} }
async function readImageTIFF(buf, opt = {}) {
  const { tags, le } = DEM.tiffTags(buf), geo = DEM.tiffGeo(tags), u8 = new Uint8Array(buf);
  if (opt.aff) geo.aff = opt.aff;
  const W = tags[256][0], H = tags[257][0], bps = (tags[258] || [8])[0], spp = (tags[277] || [1])[0], comp = (tags[259] || [1])[0];
  const pred = (tags[317] || [1])[0], fmt = (tags[339] || [1])[0], planar = (tags[284] || [1])[0], photo = (tags[262] || [spp >= 3 ? 2 : 1])[0];
  const cmap = tags[320], extra = tags[338] || [], jt = tags[347];
  if ([1, 5, 7, 8, 32946, 32773].indexOf(comp) < 0) throw new Error(`TIFF compression ${comp} is not supported${comp === 6 ? ' (old-style JPEG)' : comp === 50000 ? ' (ZSTD)' : comp === 34887 ? ' (LERC)' : ''}: save the image again as GeoTIFF with JPEG, DEFLATE, LZW or no compression.`);
  if (comp === 7 && !opt.jpeg) throw new Error('JPEG-compressed TIFF needs a browser');
  if (pred === 3) throw new Error('the floating-point predictor is not supported for images: save without a predictor');
  if ([8, 16, 32, 64].indexOf(bps) < 0) throw new Error(bps + '-bit samples are not supported: save the image as 8-bit');
  const tiled = !!tags[322], TW = tiled ? tags[322][0] : W, TL = tiled ? tags[323][0] : Math.min(H, (tags[278] || [H])[0] || H);
  const offs = tiled ? tags[324] : tags[273], cnts = tiled ? tags[325] : tags[279];
  const across = Math.ceil(W / TW), down = Math.ceil(H / TL), perPlane = across * down;
  let win = opt.window ? opt.window(geo.aff, W, H) : null; if (!win) win = [0, 0, W, H];
  let [c0, r0, c1, r1] = win.map(Math.round); c0 = Math.max(0, c0); r0 = Math.max(0, r0); c1 = Math.min(W, c1); r1 = Math.min(H, r1);
  if (c1 <= c0 || r1 <= r0) throw new Error('the image does not cover the area around the exposure');
  const maxPx = opt.maxPx || 6000, f = Math.max(1, Math.ceil(Math.max(c1 - c0, r1 - r0) / maxPx));
  const w = Math.ceil((c1 - c0) / f), h = Math.ceil((r1 - r0) / f);
  // which bands become R, G, B (and alpha)
  const pal = photo === 3 && cmap, gray = !pal && (spp < 3 || photo === 0 || photo === 1 && spp < 3);
  let bands = opt.bands && spp >= 3 ? opt.bands.map(b => Math.min(spp, Math.max(1, b)) - 1) : [0, 1, 2];
  if (gray || pal) bands = [0, 0, 0];
  const alphaBand = photo === 2 && spp >= 4 && (extra[0] === 1 || extra[0] === 2) && !opt.bands ? 3 : spp === 2 && extra.length ? 1 : -1;
  const need = [...new Set([...bands, ...(alphaBand >= 0 ? [alphaBand] : [])])];
  const isByte = bps === 8 && fmt !== 3 && fmt !== 2, bytes = bps / 8;
  const val = need.map(() => new Float32Array(w * h).fill(NaN)), A = alphaBand >= 0 ? need.indexOf(alphaBand) : -1;
  const rgbaDirect = comp === 7 ? new Uint8ClampedArray(w * h * 4) : null;
  const read = (v, p) => fmt === 3 ? (bps === 64 ? v.getFloat64(p, le) : v.getFloat32(p, le)) : fmt === 2 ? (bps === 8 ? v.getInt8(p) : bps === 16 ? v.getInt16(p, le) : v.getInt32(p, le)) : (bps === 8 ? v.getUint8(p) : bps === 16 ? v.getUint16(p, le) : bps === 32 ? v.getUint32(p, le) : v.getFloat64(p, le));
  const decode = async (k, n, rows) => {
    let d = u8.slice(offs[k], offs[k] + cnts[k]);
    if (comp === 5) d = lzw(d); else if (comp === 8 || comp === 32946) d = await DEM.inflate(d); else if (comp === 32773) d = DEM.packbitsDecode(d, n);
    if (pred === 2 && bps <= 16) { const sp = planar === 2 ? 1 : spp, rb = TW * sp * bytes, v = new DataView(d.buffer, d.byteOffset, d.byteLength);
      for (let r = 0; r < rows; r++) for (let i = sp; i < TW * sp; i++) { const p = r * rb + i * bytes, q = p - sp * bytes; if (p + bytes > d.length) break; if (bytes === 1) d[p] = (d[p] + d[q]) & 255; else v.setUint16(p, (v.getUint16(p, le) + v.getUint16(q, le)) & 0xFFFF, le); } }
    return d;
  };
  for (let t = 0; t < perPlane; t++) {
    const tx = tiled ? t % across : 0, ty = tiled ? Math.floor(t / across) : t, gc0 = tx * TW, gr0 = ty * TL, rows = tiled ? TL : Math.min(TL, H - gr0);
    if (gr0 >= r1 || gr0 + rows <= r0 || gc0 >= c1 || gc0 + TW <= c0) continue;
    // output pixels whose source pixel falls in this tile
    const oy0 = Math.max(0, Math.ceil((gr0 - r0) / f)), oy1 = Math.min(h - 1, Math.floor((gr0 + rows - 1 - r0) / f)), ox0 = Math.max(0, Math.ceil((gc0 - c0) / f)), ox1 = Math.min(w - 1, Math.floor((gc0 + TW - 1 - c0) / f));
    if (oy1 < oy0 || ox1 < ox0) continue;
    if (comp === 7) {
      let d = u8.subarray(offs[t], offs[t] + cnts[t]);
      if (jt && jt.length > 4) { const tb = Uint8Array.from(jt), m = new Uint8Array(tb.length - 2 + d.length - 2); m.set(tb.subarray(0, tb.length - 2)); m.set(d.subarray(2), tb.length - 2); d = m; }
      const im = await opt.jpeg(d);
      for (let oy = oy0; oy <= oy1; oy++) { const ry = r0 + oy * f - gr0; for (let ox = ox0; ox <= ox1; ox++) { const rx = c0 + ox * f - gc0; if (rx >= im.width || ry >= im.height) continue; const s = (ry * im.width + rx) * 4, o = (oy * w + ox) * 4;
        if (photo === 1 || spp === 1) { rgbaDirect[o] = rgbaDirect[o + 1] = rgbaDirect[o + 2] = im.data[s]; } else { rgbaDirect[o] = im.data[s]; rgbaDirect[o + 1] = im.data[s + 1]; rgbaDirect[o + 2] = im.data[s + 2]; } rgbaDirect[o + 3] = 255; } }
      continue;
    }
    const planes = planar === 2 ? need.map(b => ({ b, k: b * perPlane + t })) : [{ b: -1, k: t }];
    for (const pl of planes) {
      const sp = planar === 2 ? 1 : spp, d = await decode(pl.k, TW * rows * sp * bytes, rows), v = new DataView(d.buffer, d.byteOffset, d.byteLength), rb = TW * sp * bytes;
      for (let oy = oy0; oy <= oy1; oy++) { const ry = r0 + oy * f - gr0;
        for (let ox = ox0; ox <= ox1; ox++) { const rx = c0 + ox * f - gc0, base = ry * rb + rx * sp * bytes, o = oy * w + ox;
          need.forEach((b, j) => { if (planar === 2 && b !== pl.b) return; const p = planar === 2 ? base : base + b * bytes; if (p + bytes <= d.length) val[j][o] = read(v, p); }); } }
    }
  }
  // to RGBA
  let rgba = rgbaDirect;
  if (!rgba) {
    rgba = new Uint8ClampedArray(w * h * 4);
    const nod = typeof tags[42113] === 'string' && tags[42113].trim() !== '' ? parseFloat(tags[42113]) : null;
    const scale = need.map((b, j) => {
      if (pal || isByte || j === A) return null;
      const s = []; const arr = val[j], st = Math.max(1, Math.floor(arr.length / 200000)); for (let i = 0; i < arr.length; i += st) { const x = arr[i]; if (Number.isFinite(x) && x !== nod && !(x === 0 && bps > 8)) s.push(x); }
      if (!s.length) return [0, 1]; s.sort((a, b) => a - b); const lo = s[Math.floor(s.length * 0.02)], hi = s[Math.min(s.length - 1, Math.floor(s.length * 0.98))]; return [lo, hi > lo ? hi : lo + 1];
    });
    const ix = bands.map(b => need.indexOf(b)), pn = pal ? cmap.length / 3 : 0;
    for (let i = 0; i < w * h; i++) {
      const o = i * 4; let transparent = false;
      for (let c = 0; c < 3; c++) {
        const j = ix[c], x = val[j][i];
        if (!Number.isFinite(x) || (nod !== null && x === nod)) { transparent = true; break; }
        let y;
        if (pal) y = (cmap[c * pn + Math.max(0, Math.min(pn - 1, x | 0))] || 0) / 257;
        else if (scale[j]) y = (x - scale[j][0]) / (scale[j][1] - scale[j][0]) * 255;
        else y = x;
        if (photo === 0 && !pal) y = 255 - y;
        rgba[o + c] = y;
      }
      rgba[o + 3] = transparent ? 0 : A >= 0 ? (bps === 16 ? val[A][i] / 257 : val[A][i]) : 255;
    }
  }
  const aff = geo.aff ? [geo.aff[0] + c0 * geo.aff[1] + r0 * geo.aff[2], geo.aff[1] * f, geo.aff[2] * f, geo.aff[3] + c0 * geo.aff[4] + r0 * geo.aff[5], geo.aff[4] * f, geo.aff[5] * f] : null;
  return { W, H, w, h, f, win: [c0, r0, c1, r1], rgba, aff, crs: geo.crs, epsg: geo.epsg, format: 'GeoTIFF', info: { spp, bps, photo, comp, planar, tiled, palette: !!pal } };
}

/* ================= warp into the exposure frame ================= */
// src: {w, h, rgba, aff} in coordinate system crs; G: {E, N, zone, south}; returns a layer raster in local metres
function footprint(src, crs, G) {
  const T = localFrom(crs, G), pts = [];
  for (let k = 0; k <= 16; k++) { const t = k / 16; for (const [c, r] of [[t * src.w, 0], [src.w, t * src.h], [src.w - t * src.w, src.h], [0, src.h - t * src.h]]) { const q = applyAff(src.aff, c, r), p = T(q[0], q[1]); if (Number.isFinite(p[0])) pts.push(p); } }
  return pts;
}
function localFrom(crs, G) { // source CRS -> local
  if (!crs || crs.kind === 'local') return (X, Y) => [X - G.E, Y - G.N];
  if (crs.kind === 'utm' && crs.zone === G.zone && !!crs.south === !!G.south) return (X, Y) => [X - G.E, Y - G.N];
  const g = { kind: 'utm', zone: G.zone, south: G.south };
  return (X, Y) => { const ll = DEM.toLL(X, Y, crs), p = DEM.fromLL(ll.lat, ll.lon, g); return [p.x - G.E, p.y - G.N]; };
}
function warp(src, crs, G, opt = {}) {
  if (!src.aff) throw new Error('the image has no georeferencing');
  const radius = opt.radius || 2000, maxPx = opt.maxPx || 4096, fp = footprint(src, crs, G);
  if (fp.length < 3) throw new Error('the image could not be placed');
  let x0 = Math.max(-radius, Math.min(...fp.map(p => p[0]))), x1 = Math.min(radius, Math.max(...fp.map(p => p[0])));
  let y0 = Math.max(-radius, Math.min(...fp.map(p => p[1]))), y1 = Math.min(radius, Math.max(...fp.map(p => p[1])));
  if (!(x1 > x0 && y1 > y0)) throw new Error('the image does not cover the area around the exposure');
  // native pixel size in metres, measured at the image centre
  const T = localFrom(crs, G), cc = src.w / 2, rc = src.h / 2, a = T(...applyAff(src.aff, cc, rc)), b = T(...applyAff(src.aff, cc + 1, rc)), c = T(...applyAff(src.aff, cc, rc + 1));
  const native = Math.sqrt(Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])));
  const px = Math.max(native, (x1 - x0) / maxPx, (y1 - y0) / maxPx, 0.05);
  const w = Math.max(1, Math.round((x1 - x0) / px)), h = Math.max(1, Math.round((y1 - y0) / px)); x1 = x0 + w * px; y1 = y0 + h * px;
  const inv = invAff(src.aff), back = DEM.makeTransform(crs || { kind: 'local' }, G), out = new Uint8ClampedArray(w * h * 4), S = src.rgba, sw = src.w, sh = src.h;
  const step = 8, gw = Math.ceil(w / step) + 1, gh = Math.ceil(h / step) + 1, gc = new Float64Array(gw * gh), gr = new Float64Array(gw * gh);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const x = x0 + (i * step) * px, y = y1 - (j * step) * px, q = back(x, y), p = inv(q[0], q[1]); gc[j * gw + i] = p[0]; gr[j * gw + i] = p[1]; }
  const nearest = opt.nearest;
  for (let oy = 0; oy < h; oy++) {
    const gj = (oy + 0.5) / step, j0 = Math.min(gh - 2, Math.floor(gj)), fy = gj - j0;
    for (let ox = 0; ox < w; ox++) {
      const gi = (ox + 0.5) / step, i0 = Math.min(gw - 2, Math.floor(gi)), fx = gi - i0, k = j0 * gw + i0;
      const col = (gc[k] * (1 - fx) + gc[k + 1] * fx) * (1 - fy) + (gc[k + gw] * (1 - fx) + gc[k + gw + 1] * fx) * fy;
      const row = (gr[k] * (1 - fx) + gr[k + 1] * fx) * (1 - fy) + (gr[k + gw] * (1 - fx) + gr[k + gw + 1] * fx) * fy;
      if (col < 0 || row < 0 || col >= sw || row >= sh) continue;
      const o = (oy * w + ox) * 4;
      if (nearest) { const s = ((row | 0) * sw + (col | 0)) * 4; out[o] = S[s]; out[o + 1] = S[s + 1]; out[o + 2] = S[s + 2]; out[o + 3] = S[s + 3]; continue; }
      const cx = Math.max(0, Math.min(sw - 1.001, col - 0.5)), cy = Math.max(0, Math.min(sh - 1.001, row - 0.5)), ci = cx | 0, ri = cy | 0, ax = cx - ci, ay = cy - ri;
      const s00 = (ri * sw + ci) * 4, s10 = s00 + 4, s01 = s00 + sw * 4, s11 = s01 + 4;
      const w00 = (1 - ax) * (1 - ay) * S[s00 + 3], w10 = ax * (1 - ay) * S[s10 + 3], w01 = (1 - ax) * ay * S[s01 + 3], w11 = ax * ay * S[s11 + 3], ws = w00 + w10 + w01 + w11;
      if (ws <= 0) continue;
      for (let ch = 0; ch < 3; ch++) out[o + ch] = (S[s00 + ch] * w00 + S[s10 + ch] * w10 + S[s01 + ch] * w01 + S[s11 + ch] * w11) / ws;
      out[o + 3] = (1 - ax) * (1 - ay) * S[s00 + 3] + ax * (1 - ay) * S[s10 + 3] + (1 - ax) * ay * S[s01 + 3] + ax * ay * S[s11 + 3];
    }
  }
  return { w, h, rgba: out, x0, y1, px, native, E0: G.E + x0, N0: G.N + y1, zone: G.zone, south: !!G.south };
}
// pixel window of a georeferenced image that covers the area of interest (for reading only what is needed)
function windowFor(aff, W, H, crs, G, radius) {
  if (!aff) return null;
  const back = DEM.makeTransform(crs || { kind: 'local' }, G), inv = invAff(aff), cs = [], rs = [];
  for (let k = 0; k <= 8; k++) { const t = -radius + 2 * radius * k / 8; for (const [x, y] of [[t, -radius], [t, radius], [-radius, t], [radius, t]]) { const q = back(x, y), p = inv(q[0], q[1]); cs.push(p[0]); rs.push(p[1]); } }
  const pad = 4; return [Math.floor(Math.min(...cs)) - pad, Math.floor(Math.min(...rs)) - pad, Math.ceil(Math.max(...cs)) + pad, Math.ceil(Math.max(...rs)) + pad].map((v, i) => Math.max(0, Math.min(i % 2 ? H : W, v)));
}

/* ================= GeoTIFF writer (RGB, 8-bit, Deflate or none) ================= */
async function writeGeoTIFF(rgba, w, h, aff, epsg, opt = {}) {
  const spp = opt.alpha ? 4 : 3, rows = Math.max(1, Math.floor(65536 / (w * spp))), nStrips = Math.ceil(h / rows), strips = [];
  const deflate = opt.compress !== false && typeof CompressionStream !== 'undefined';
  for (let s = 0; s < nStrips; s++) {
    const r0 = s * rows, n = Math.min(rows, h - r0), raw = new Uint8Array(n * w * spp);
    for (let i = 0; i < n * w; i++) { const o = ((r0 * w) + i) * 4; for (let c = 0; c < spp; c++) raw[i * spp + c] = rgba[o + c]; }
    if (deflate) { const cs = new CompressionStream('deflate'), wr = cs.writable.getWriter(); wr.write(raw); wr.close(); strips.push(new Uint8Array(await new Response(cs.readable).arrayBuffer())); } else strips.push(raw);
  }
  const geoKeys = [1, 1, 0, 0]; const addK = (id, v) => { geoKeys.push(id, 0, 1, v); geoKeys[3]++; };
  const isGeo = epsg === 4326; addK(1024, isGeo ? 2 : 1); addK(1025, 1); if (isGeo) addK(2048, 4326); else addK(3072, epsg); addK(isGeo ? 2054 : 3076, isGeo ? 9102 : 9001);
  const T = []; const tag = (id, type, vals) => T.push({ id, type, vals: Array.isArray(vals) ? vals : [vals] });
  tag(256, 4, w); tag(257, 4, h); tag(258, 3, new Array(spp).fill(8)); tag(259, 3, deflate ? 8 : 1); tag(262, 3, 2);
  tag(273, 4, new Array(nStrips).fill(0)); tag(277, 3, spp); tag(278, 4, rows); tag(279, 4, strips.map(s => s.length)); tag(284, 3, 1);
  if (spp === 4) tag(338, 3, 2);
  if (opt.software) tag(305, 2, opt.software);
  tag(33550, 12, [aff[1], -aff[5], 0]); tag(33922, 12, [0, 0, 0, aff[0], aff[3], 0]); tag(34735, 3, geoKeys);
  T.sort((a, b) => a.id - b.id);
  const sz = { 2: 1, 3: 2, 4: 4, 12: 8 }, enc = t => t.type === 2 ? new TextEncoder().encode(t.vals[0] + '\0') : null;
  let off = 8 + 2 + T.length * 12 + 4; const extra = [];
  for (const t of T) { const e = enc(t), n = e ? e.length : t.vals.length, bytes = n * sz[t.type]; t.n = n; if (bytes > 4) { t.off = off; off += bytes + (bytes & 1); extra.push(t); } }
  const stripOff = []; for (const s of strips) { stripOff.push(off); off += s.length; }
  T.find(t => t.id === 273).vals = stripOff;
  const out = new Uint8Array(off), dv = new DataView(out.buffer);
  out[0] = 0x49; out[1] = 0x49; dv.setUint16(2, 42, true); dv.setUint32(4, 8, true); dv.setUint16(8, T.length, true);
  const put = (p, t, k, v) => { if (t === 3) dv.setUint16(p + k * 2, v, true); else if (t === 4) dv.setUint32(p + k * 4, v, true); else if (t === 12) dv.setFloat64(p + k * 8, v, true); };
  T.forEach((t, i) => { const p = 10 + i * 12; dv.setUint16(p, t.id, true); dv.setUint16(p + 2, t.type, true); dv.setUint32(p + 4, t.n, true);
    const e = enc(t), at = t.off !== undefined ? t.off : p + 8; if (t.off !== undefined) dv.setUint32(p + 8, t.off, true);
    if (e) out.set(e, at); else t.vals.forEach((v, k) => put(at, t.type, k, v)); });
  dv.setUint32(10 + T.length * 12, 0, true);
  strips.forEach((s, i) => out.set(s, stripOff[i]));
  return out;
}

const api = { parseWorld, crsFromWkt, fitAffine, applyAff, invAff, parseKML, kmlAffine, unzip, readImageTIFF, warp, windowFor, footprint, localFrom, writeGeoTIFF };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.IMG = api;
})(typeof window !== 'undefined' ? window : globalThis);
