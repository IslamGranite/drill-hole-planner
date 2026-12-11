/* Drill Hole Planner: digital elevation models (no dependencies).
   Readers: GeoTIFF (strips or tiles; none, LZW, Deflate, PackBits; predictors 1-3; 8-64 bit int/float; BigTIFF),
   ESRI ASCII grid, XYZ point files. Coordinate systems: WGS 84 / UTM, WGS 84 geographic, Egypt 1907 belts
   (EPSG 22991-22994, Molodensky-Badekas to WGS 84, EPSG accuracy 1.2 m), or "same grid as the exposure".
   Every DEM is resampled to a working grid in the exposure's UTM frame: local x east, y north (metres from the
   exposure), absolute elevations. */
(function (root) {
'use strict';
const R = Math.PI / 180;

/* ================= ellipsoids, transverse Mercator, datum ================= */
const WGS84 = { a: 6378137, f: 1 / 298.257223563 }, HELMERT = { a: 6378200, f: 1 / 298.3 };
// Transverse Mercator by the Krüger series to n^6 (Karney 2011, J. Geodesy 85: 475-485), accurate to nanometres
const KR = new Map();
function kruger(E) {
  if (KR.has(E)) return KR.get(E);
  const n = E.f / (2 - E.f), n2 = n * n, n3 = n2 * n, n4 = n3 * n, n5 = n4 * n, n6 = n5 * n;
  const k = { e: Math.sqrt(E.f * (2 - E.f)), A: E.a / (1 + n) * (1 + n2 / 4 + n4 / 64 + n6 / 256),
    al: [0, n / 2 - 2 * n2 / 3 + 5 * n3 / 16 + 41 * n4 / 180 - 127 * n5 / 288 + 7891 * n6 / 37800, 13 * n2 / 48 - 3 * n3 / 5 + 557 * n4 / 1440 + 281 * n5 / 630 - 1983433 * n6 / 1935360,
      61 * n3 / 240 - 103 * n4 / 140 + 15061 * n5 / 26880 + 167603 * n6 / 181440, 49561 * n4 / 161280 - 179 * n5 / 168 + 6601661 * n6 / 7257600, 34729 * n5 / 80640 - 3418889 * n6 / 1995840, 212378941 * n6 / 319334400],
    be: [0, n / 2 - 2 * n2 / 3 + 37 * n3 / 96 - n4 / 360 - 81 * n5 / 512 + 96199 * n6 / 604800, n2 / 48 + n3 / 15 - 437 * n4 / 1440 + 46 * n5 / 105 - 1118711 * n6 / 3870720,
      17 * n3 / 480 - 37 * n4 / 840 - 209 * n5 / 4480 + 5569 * n6 / 90720, 4397 * n4 / 161280 - 11 * n5 / 504 - 830251 * n6 / 7257600, 4583 * n5 / 161280 - 108847 * n6 / 3991680, 20648693 * n6 / 638668800] };
  KR.set(E, k); return k;
}
function tmRaw(lat, dlon, E) { // unscaled (xi, eta) * A
  const K = kruger(E), e = K.e, t = Math.tan(lat * R), l = dlon * R;
  const sg = Math.sinh(e * Math.atanh(e * t / Math.sqrt(1 + t * t))), tp = t * Math.sqrt(1 + sg * sg) - sg * Math.sqrt(1 + t * t);
  const xp = Math.atan2(tp, Math.cos(l)), ep = Math.asinh(Math.sin(l) / Math.sqrt(tp * tp + Math.cos(l) ** 2));
  let xi = xp, eta = ep; for (let j = 1; j <= 6; j++) { xi += K.al[j] * Math.sin(2 * j * xp) * Math.cosh(2 * j * ep); eta += K.al[j] * Math.cos(2 * j * xp) * Math.sinh(2 * j * ep); }
  return { x: K.A * eta, y: K.A * xi };
}
function tmForward(lat, lon, E, p) {
  const q = tmRaw(lat, lon - p.lon0, E), y0 = p.lat0 ? tmRaw(p.lat0, 0, E).y : 0;
  return { x: p.fe + p.k0 * q.x, y: p.fn + p.k0 * (q.y - y0) };
}
function tmInverse(x, y, E, p) {
  const K = kruger(E), e = K.e, y0 = p.lat0 ? tmRaw(p.lat0, 0, E).y : 0;
  const xi = ((y - p.fn) / p.k0 + y0) / K.A, eta = (x - p.fe) / p.k0 / K.A;
  let xp = xi, ep = eta; for (let j = 1; j <= 6; j++) { xp -= K.be[j] * Math.sin(2 * j * xi) * Math.cosh(2 * j * eta); ep -= K.be[j] * Math.cos(2 * j * xi) * Math.sinh(2 * j * eta); }
  const tp = Math.sin(xp) / Math.sqrt(Math.sinh(ep) ** 2 + Math.cos(xp) ** 2), lon = Math.atan2(Math.sinh(ep), Math.cos(xp));
  let t = tp;
  for (let k = 0; k < 6; k++) {
    const sg = Math.sinh(e * Math.atanh(e * t / Math.sqrt(1 + t * t))), ti = t * Math.sqrt(1 + sg * sg) - sg * Math.sqrt(1 + t * t);
    const dt = (tp - ti) / Math.sqrt(1 + ti * ti) * (1 + (1 - e * e) * t * t) / ((1 - e * e) * Math.sqrt(1 + t * t)); t += dt; if (Math.abs(dt) < 1e-14) break;
  }
  return { lat: Math.atan(t) / R, lon: p.lon0 + lon / R };
}
function toECEF(lat, lon, h, E) { const e2 = E.f * (2 - E.f), p = lat * R, l = lon * R, N = E.a / Math.sqrt(1 - e2 * Math.sin(p) ** 2); return [(N + h) * Math.cos(p) * Math.cos(l), (N + h) * Math.cos(p) * Math.sin(l), (N * (1 - e2) + h) * Math.sin(p)]; }
function fromECEF(X, E) {
  const e2 = E.f * (2 - E.f), lon = Math.atan2(X[1], X[0]), pr = Math.hypot(X[0], X[1]);
  let lat = Math.atan2(X[2], pr * (1 - e2)), h = 0;
  for (let k = 0; k < 8; k++) { const N = E.a / Math.sqrt(1 - e2 * Math.sin(lat) ** 2); h = pr / Math.cos(lat) - N; lat = Math.atan2(X[2], pr * (1 - e2 * N / (N + h))); }
  return { lat: lat / R, lon: lon / R, h };
}
// Egypt 1907 -> WGS 84, EPSG transformation "Egypt 1907 to WGS 84 (4)": Molodensky-Badekas, coordinate frame rotation
const MB = { t: [-127.535, 113.495, -12.7], r: [1.603747, -0.153612, -5.364408].map(s => s / 3600 * R), s: 5.33745e-6, p: [4854969.728, 2945552.013, 2868447.61] };
function egyToWgs(lat, lon) {
  const X = toECEF(lat, lon, 0, HELMERT), d = [X[0] - MB.p[0], X[1] - MB.p[1], X[2] - MB.p[2]], [rx, ry, rz] = MB.r, k = 1 + MB.s;
  const Y = [MB.t[0] + MB.p[0] + k * (d[0] + rz * d[1] - ry * d[2]), MB.t[1] + MB.p[1] + k * (-rz * d[0] + d[1] + rx * d[2]), MB.t[2] + MB.p[2] + k * (ry * d[0] - rx * d[1] + d[2])];
  return fromECEF(Y, WGS84);
}
function wgsToEgy(lat, lon) { // inverse by iteration
  let g = { lat, lon };
  for (let k = 0; k < 4; k++) { const w = egyToWgs(g.lat, g.lon); g = { lat: g.lat + (lat - w.lat), lon: g.lon + (lon - w.lon) }; }
  return g;
}
const EGY = {
  22991: { name: 'Egypt 1907 / Blue Belt', lat0: 30, lon0: 35, k0: 1, fe: 300000, fn: 1100000 },
  22992: { name: 'Egypt 1907 / Red Belt', lat0: 30, lon0: 31, k0: 1, fe: 615000, fn: 810000 },
  22993: { name: 'Egypt 1907 / Purple Belt', lat0: 30, lon0: 27, k0: 1, fe: 700000, fn: 200000 },
  22994: { name: 'Egypt 1907 / Extended Purple Belt', lat0: 30, lon0: 27, k0: 1, fe: 700000, fn: 1200000 }
};
function utmParams(zone) { return { lat0: 0, lon0: (zone - 1) * 6 - 180 + 3, k0: 0.9996, fe: 500000, fn: 0 }; }

/* CRS object: {kind:'utm', zone, south} | {kind:'geo'} | {kind:'egy', epsg} | {kind:'local'} (same grid as the exposure's UTM) */
function crsFromEpsg(e) {
  e = +e;
  if (e >= 32601 && e <= 32660) return { kind: 'utm', zone: e - 32600, south: false, epsg: e };
  if (e >= 32701 && e <= 32760) return { kind: 'utm', zone: e - 32700, south: true, epsg: e };
  if (e === 4326) return { kind: 'geo', epsg: e };
  if (EGY[e]) return { kind: 'egy', epsg: e };
  return null;
}
function crsName(c) {
  if (!c) return 'unknown';
  if (c.kind === 'utm') return `WGS 84 / UTM zone ${c.zone}${c.south ? 'S' : 'N'}`;
  if (c.kind === 'geo') return 'WGS 84 (latitude / longitude)';
  if (c.kind === 'egy') return EGY[c.epsg].name;
  return 'same grid as the exposure';
}
// to WGS 84 geographic
function toLL(x, y, c) {
  if (c.kind === 'geo') return { lat: y, lon: x };
  if (c.kind === 'utm') return tmInverse(x, c.south ? y - 1e7 : y, WGS84, utmParams(c.zone));
  if (c.kind === 'egy') { const g = tmInverse(x, y, HELMERT, EGY[c.epsg]); return egyToWgs(g.lat, g.lon); }
  throw new Error('crs');
}
function fromLL(lat, lon, c) {
  if (c.kind === 'geo') return { x: lon, y: lat };
  if (c.kind === 'utm') { const p = tmForward(lat, lon, WGS84, utmParams(c.zone)); return { x: p.x, y: c.south ? p.y + 1e7 : p.y }; }
  if (c.kind === 'egy') { const g = wgsToEgy(lat, lon); return tmForward(g.lat, g.lon, HELMERT, EGY[c.epsg]); }
  throw new Error('crs');
}

/* ================= TIFF / GeoTIFF reader ================= */
const TYPE_SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8, 16: 8, 17: 8, 18: 8 };
function lzwDecode(src) { // TIFF LZW (MSB-first codes, early change)
  const out = []; let dict = [], bitPos = 0, codeLen = 9, prev = null;
  const reset = () => { dict = []; for (let i = 0; i < 256; i++) dict[i] = [i]; dict[256] = null; dict[257] = null; codeLen = 9; };
  const read = () => { let v = 0; for (let i = 0; i < codeLen; i++) { const byte = src[(bitPos >> 3)]; if (byte === undefined) return 257; v = (v << 1) | ((byte >> (7 - (bitPos & 7))) & 1); bitPos++; } return v; };
  reset();
  for (;;) {
    const code = read();
    if (code === 257) break;
    if (code === 256) { reset(); prev = null; continue; }
    let entry;
    if (code < dict.length && dict[code]) entry = dict[code];
    else if (prev) entry = prev.concat(prev[0]);
    else throw new Error('LZW: bad code');
    for (let i = 0; i < entry.length; i++) out.push(entry[i]);
    if (prev) dict.push(prev.concat(entry[0]));
    prev = entry;
    if (dict.length + 1 >= (1 << codeLen) && codeLen < 12) codeLen++;
  }
  return Uint8Array.from(out);
}
function packbitsDecode(src, expected) {
  const out = new Uint8Array(expected); let i = 0, o = 0;
  while (i < src.length && o < expected) { const n = (src[i] << 24) >> 24; i++; if (n >= 0) { for (let k = 0; k <= n; k++) out[o++] = src[i++]; } else if (n !== -128) { const v = src[i++]; for (let k = 0; k < 1 - n; k++) out[o++] = v; } }
  return out;
}
async function inflate(src) {
  if (typeof DecompressionStream === 'undefined') throw new Error('Deflate needs a newer browser');
  for (const fmt of ['deflate', 'deflate-raw']) {
    try {
      const ds = new DecompressionStream(fmt), w = ds.writable.getWriter(); w.write(src); w.close();
      return new Uint8Array(await new Response(ds.readable).arrayBuffer());
    } catch (e) { /* try raw */ }
  }
  throw new Error('Deflate: data could not be decompressed');
}
function tiffTags(buf) { // first IFD of a TIFF or BigTIFF: tag -> values
  const dv = new DataView(buf), u8 = new Uint8Array(buf);
  const bo = dv.getUint16(0); if (bo !== 0x4949 && bo !== 0x4D4D) throw new Error('not a TIFF file');
  const le = bo === 0x4949, magic = dv.getUint16(2, le), big = magic === 43; if (magic !== 42 && !big) throw new Error('not a TIFF file');
  const g64 = o => Number(dv.getBigUint64(o, le));
  let ifd = big ? g64(8) : dv.getUint32(4, le);
  const tags = {};
  const nEnt = big ? g64(ifd) : dv.getUint16(ifd, le), entSize = big ? 20 : 12, base = ifd + (big ? 8 : 2);
  for (let k = 0; k < nEnt; k++) {
    const e = base + k * entSize, tag = dv.getUint16(e, le), type = dv.getUint16(e + 2, le), count = big ? g64(e + 4) : dv.getUint32(e + 4, le);
    const sz = (TYPE_SIZE[type] || 1) * count, inline = sz <= (big ? 8 : 4), off = inline ? e + (big ? 12 : 8) : (big ? g64(e + 12) : dv.getUint32(e + 8, le));
    const vals = [];
    if (type === 2) { tags[tag] = new TextDecoder().decode(u8.subarray(off, off + count)).replace(/\0+$/, ''); continue; }
    for (let i = 0; i < count; i++) {
      const p = off + i * (TYPE_SIZE[type] || 1);
      switch (type) {
        case 1: case 7: vals.push(dv.getUint8(p)); break; case 6: vals.push(dv.getInt8(p)); break;
        case 3: vals.push(dv.getUint16(p, le)); break; case 8: vals.push(dv.getInt16(p, le)); break;
        case 4: vals.push(dv.getUint32(p, le)); break; case 9: vals.push(dv.getInt32(p, le)); break;
        case 5: vals.push(dv.getUint32(p, le) / dv.getUint32(p + 4, le)); break; case 10: vals.push(dv.getInt32(p, le) / dv.getInt32(p + 4, le)); break;
        case 11: vals.push(dv.getFloat32(p, le)); break; case 12: vals.push(dv.getFloat64(p, le)); break;
        case 16: case 18: vals.push(Number(dv.getBigUint64(p, le))); break; case 17: vals.push(Number(dv.getBigInt64(p, le))); break;
        default: vals.push(0);
      }
    }
    tags[tag] = vals;
  }
  return { tags, le, big, dv, u8 };
}
function tiffGeo(tags) { // affine, EPSG and GeoKeys from GeoTIFF tags
  const keys = {}, geo = {};
  if (tags[34735]) { const k = tags[34735], dbl = tags[34736] || [], asc = tags[34737] || '';
    for (let i = 0; i < k[3]; i++) { const id = k[4 + i * 4], loc = k[5 + i * 4], cnt = k[6 + i * 4], val = k[7 + i * 4];
      keys[id] = loc === 0 ? val : loc === 34736 ? dbl[val] : loc === 34737 ? asc.substr(val, cnt).replace(/\|$/, '') : val; } }
  const pointShift = keys[1025] === 2 ? 0.5 : 0; // PixelIsPoint: tie point at the pixel centre (as GDAL)
  if (tags[34264]) { const m = tags[34264]; geo.aff = [m[3] - pointShift * (m[0] + m[1]), m[0], m[1], m[7] - pointShift * (m[4] + m[5]), m[4], m[5]]; }
  else if (tags[33550] && tags[33922]) { const s = tags[33550], tp = tags[33922]; const x0 = tp[3] - (tp[0] + pointShift) * s[0], y0 = tp[4] + (tp[1] + pointShift) * s[1]; geo.aff = [x0, s[0], 0, y0, 0, -s[1]]; }
  let epsg = keys[3072] && keys[3072] !== 32767 ? keys[3072] : keys[2048] && keys[2048] !== 32767 && keys[1024] === 2 ? keys[2048] : null;
  if (!epsg && keys[1024] === 2 && (keys[2048] === 4326 || keys[2050] === 6326)) epsg = 4326;
  return { aff: geo.aff || null, epsg, crs: epsg ? crsFromEpsg(epsg) : null, keys, unitFt: keys[3076] === 9002 || keys[3076] === 9003 };
}
async function readTIFF(buf) {
  const { tags, le, big, u8 } = tiffTags(buf);
  const W = tags[256][0], H = tags[257][0], bps = (tags[258] || [1])[0], spp = (tags[277] || [1])[0], comp = (tags[259] || [1])[0];
  const pred = (tags[317] || [1])[0], fmt = (tags[339] || [1])[0], planar = (tags[284] || [1])[0];
  if ([1, 5, 8, 32946, 32773].indexOf(comp) < 0) throw new Error(`TIFF compression ${comp} is not supported${comp === 50000 ? ' (ZSTD)' : comp === 34887 ? ' (LERC)' : ''}. Save the DEM again as GeoTIFF with DEFLATE, LZW or no compression.`);
  const tiled = !!tags[322], TW = tiled ? tags[322][0] : W, TL = tiled ? tags[323][0] : ((tags[278] || [H])[0] || H);
  const offs = tiled ? tags[324] : tags[273], cnts = tiled ? tags[325] : tags[279];
  const bytes = bps / 8, sppData = planar === 2 ? 1 : spp; // planar 2: first plane only
  const out = new Float32Array(W * H).fill(NaN);
  const reader = (view, p) => {
    if (fmt === 3) return bps === 64 ? view.getFloat64(p, le) : view.getFloat32(p, le);
    if (fmt === 2) return bps === 8 ? view.getInt8(p) : bps === 16 ? view.getInt16(p, le) : bps === 32 ? view.getInt32(p, le) : Number(view.getBigInt64(p, le));
    return bps === 8 ? view.getUint8(p) : bps === 16 ? view.getUint16(p, le) : bps === 32 ? view.getUint32(p, le) : Number(view.getBigUint64(p, le));
  };
  const across = Math.ceil(W / TW), down = Math.ceil(H / TL);
  for (let t = 0; t < across * down; t++) {
    const tx = tiled ? t % across : 0, ty = tiled ? Math.floor(t / across) : t, rows = tiled ? TL : Math.min(TL, H - ty * TL);
    if (ty * TL >= H) break;
    let data = u8.slice(offs[t], offs[t] + cnts[t]);
    if (comp === 5) data = lzwDecode(data); else if (comp === 8 || comp === 32946) data = await inflate(data); else if (comp === 32773) data = packbitsDecode(data, TW * rows * sppData * bytes);
    const rowBytes = TW * sppData * bytes;
    if (pred === 2) { // horizontal differencing, per sample
      const v = new DataView(data.buffer, data.byteOffset, data.byteLength);
      for (let r = 0; r < rows; r++) for (let i = sppData; i < TW * sppData; i++) {
        const p = r * rowBytes + i * bytes, q = p - sppData * bytes;
        if (p + bytes > data.length) break;
        if (bytes === 1) data[p] = (data[p] + data[q]) & 255;
        else if (bytes === 2) v.setUint16(p, (v.getUint16(p, le) + v.getUint16(q, le)) & 0xFFFF, le);
        else if (bytes === 4) v.setUint32(p, (v.getUint32(p, le) + v.getUint32(q, le)) >>> 0, le);
      }
    } else if (pred === 3) { // floating point predictor
      const res = new Uint8Array(data.length);
      for (let r = 0; r < rows; r++) {
        const o = r * rowBytes; if (o + rowBytes > data.length) break;
        for (let i = 1; i < rowBytes; i++) data[o + i] = (data[o + i] + data[o + i - 1]) & 255;
        const wc = TW * sppData;
        for (let c = 0; c < wc; c++) for (let b = 0; b < bytes; b++) res[o + c * bytes + b] = data[o + b * wc + c];
      }
      data = res;
    }
    const v = new DataView(data.buffer, data.byteOffset, data.byteLength), bigEndianFP = pred === 3;
    for (let r = 0; r < rows; r++) {
      const gy = ty * TL + r; if (gy >= H) break;
      for (let c = 0; c < TW; c++) {
        const gx = tx * TW + c; if (gx >= W) break;
        const p = r * rowBytes + c * sppData * bytes; if (p + bytes > data.length) continue;
        out[gy * W + gx] = bigEndianFP ? (bps === 64 ? v.getFloat64(p, false) : v.getFloat32(p, false)) : reader(v, p);
      }
    }
  }
  const gk = tiffGeo(tags), keys = gk.keys, epsg = gk.epsg, geo = { aff: gk.aff };
  const nodata = typeof tags[42113] === 'string' && tags[42113].trim() !== '' ? parseFloat(tags[42113]) : null;
  if (nodata !== null && !Number.isNaN(nodata)) for (let i = 0; i < out.length; i++) if (out[i] === nodata || Math.abs(out[i] - nodata) < 1e-6 * Math.max(1, Math.abs(nodata))) out[i] = NaN;
  for (let i = 0; i < out.length; i++) if (out[i] < -1e30 || out[i] > 1e30) out[i] = NaN;
  const unitFt = gk.unitFt;
  return { W, H, z: out, aff: geo.aff || null, epsg, crs: epsg ? crsFromEpsg(epsg) : null, keys, nodata, unitFt, format: 'GeoTIFF', info: { compression: comp, predictor: pred, bps, fmt, tiled, big } };
}

/* ================= ESRI ASCII grid ================= */
function readASC(text) {
  const lines = text.split(/\r?\n/); const h = {}; let i = 0;
  for (; i < lines.length; i++) { const m = lines[i].trim().match(/^([A-Za-z_]+)\s+(-?[\d.eE+-]+)/); if (!m || /^-?[\d.]/.test(lines[i].trim())) break; h[m[1].toLowerCase()] = parseFloat(m[2]); }
  const W = h.ncols, H = h.nrows; if (!(W > 0 && H > 0)) throw new Error('not an ESRI ASCII grid (ncols/nrows missing)');
  const dx = h.cellsize || h.dx, dy = h.cellsize || h.dy || dx; if (!(dx > 0)) throw new Error('ASCII grid: cellsize missing');
  const x0 = h.xllcorner !== undefined ? h.xllcorner : h.xllcenter - dx / 2, yll = h.yllcorner !== undefined ? h.yllcorner : h.yllcenter - dy / 2;
  const nd = h.nodata_value, z = new Float32Array(W * H).fill(NaN);
  const vals = lines.slice(i).join(' ').trim().split(/\s+/); let n = 0;
  for (let k = 0; k < Math.min(vals.length, W * H); k++) { const v = parseFloat(vals[k]); z[k] = (nd !== undefined && v === nd) ? NaN : v; n++; }
  if (n < W * H) throw new Error(`ASCII grid: ${n} values for ${W * H} cells`);
  return { W, H, z, aff: [x0, dx, 0, yll + H * dy, 0, -dy], crs: null, format: 'ESRI ASCII grid' };
}

/* ================= XYZ points ================= */
function readXYZ(text, opt = {}) {
  const P = [], lines = text.split(/\r?\n/);
  for (const ln of lines) {
    const s = ln.trim(); if (!s || /^[#;!]/.test(s)) continue;
    const f = s.split(/[\s,;]+/).map(Number); if (f.length < 3 || f.slice(0, 3).some(v => !Number.isFinite(v))) continue;
    const a = opt.order === 'yxz' ? [f[1], f[0], f[2]] : [f[0], f[1], f[2]];
    P.push(a);
  }
  if (P.length < 4) throw new Error('XYZ: fewer than 4 numeric points with three columns');
  let geo = P.every(p => Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90);
  // regular grid?
  const xs = [...new Set(P.map(p => +p[0].toFixed(6)))].sort((a, b) => a - b), ys = [...new Set(P.map(p => +p[1].toFixed(6)))].sort((a, b) => a - b);
  const reg = xs.length * ys.length <= P.length * 1.05 && xs.length > 1 && ys.length > 1;
  if (reg) {
    const dx = (xs[xs.length - 1] - xs[0]) / (xs.length - 1), dy = (ys[ys.length - 1] - ys[0]) / (ys.length - 1), W = xs.length, H = ys.length, z = new Float32Array(W * H).fill(NaN);
    for (const p of P) { const c = Math.round((p[0] - xs[0]) / dx), r = H - 1 - Math.round((p[1] - ys[0]) / dy); if (c >= 0 && c < W && r >= 0 && r < H) z[r * W + c] = p[2]; }
    return { W, H, z, aff: [xs[0] - dx / 2, dx, 0, ys[ys.length - 1] + dy / 2, 0, -dy], crs: geo ? { kind: 'geo' } : null, format: 'XYZ (regular grid)', geoGuess: geo, nPoints: P.length };
  }
  return { points: P, crs: geo ? { kind: 'geo' } : null, format: 'XYZ (scattered points)', geoGuess: geo, nPoints: P.length };
}

/* ================= working grid in the exposure's local UTM frame ================= */
/* G: exposure {E, N, zone, south}; opt: {radius, maxCells, cell, zOffset}
   returns {x0, y0 (local coords of cell [0,0] centre, row 0 = south), dx, nx, ny, z Float32Array (absolute m), meta} */
function sampleRaster(src, X, Y) { // bilinear at source CRS coordinates
  const a = src.aff, det = a[1] * a[5] - a[2] * a[4];
  const px = ((X - a[0]) * a[5] - (Y - a[3]) * a[2]) / det - 0.5, py = ((Y - a[3]) * a[1] - (X - a[0]) * a[4]) / det - 0.5;
  const c = Math.floor(px), r = Math.floor(py), fx = px - c, fy = py - r;
  if (c < -1 || r < -1 || c > src.W - 1 || r > src.H - 1) return NaN;
  const at = (cc, rr) => (cc < 0 || rr < 0 || cc >= src.W || rr >= src.H) ? NaN : src.z[rr * src.W + cc];
  const v00 = at(c, r), v10 = at(c + 1, r), v01 = at(c, r + 1), v11 = at(c + 1, r + 1);
  const w = [(1 - fx) * (1 - fy), fx * (1 - fy), (1 - fx) * fy, fx * fy], v = [v00, v10, v01, v11];
  let s = 0, ws = 0; for (let k = 0; k < 4; k++) if (Number.isFinite(v[k]) && w[k] > 0) { s += v[k] * w[k]; ws += w[k]; }
  return ws > 0.5 ? s / ws : (ws > 0 && ws > 0 ? s / ws : NaN);
}
function nativeRes(src, crs, lat) {
  const a = src.aff; if (!a) return 30;
  const d = Math.hypot(a[1], a[4]);
  return crs && crs.kind === 'geo' ? d * 111320 * Math.cos((lat || 0) * R) : d;
}
function makeTransform(crs, G) { // local (x,y) -> source CRS (X,Y)
  if (!crs || crs.kind === 'local') return (x, y) => [G.E + x, G.N + y];
  if (crs.kind === 'utm' && crs.zone === G.zone && !!crs.south === !!G.south) return (x, y) => [G.E + x, G.N + y];
  const gcrs = { kind: 'utm', zone: G.zone, south: G.south };
  return (x, y) => { const ll = toLL(G.E + x, G.N + y, gcrs), p = fromLL(ll.lat, ll.lon, crs); return [p.x, p.y]; };
}
function buildWorkingGrid(src, crs, G, opt = {}) {
  const radius = opt.radius || 600, maxN = opt.maxCells || 1000, zoff = +opt.zOffset || 0, ft = src.unitFt ? 0.3048 : 1;
  const ll0 = toLL(G.E, G.N, { kind: 'utm', zone: G.zone, south: G.south });
  let dx = opt.cell || Math.max(nativeRes(src, crs, ll0.lat) * (crs && crs.kind === 'geo' ? 1 : ft), 0.25);
  dx = Math.max(dx, 2 * radius / maxN);
  if (src.points) { // scattered points: inverse distance weighting on a grid matched to the point spacing
    const pts = src.points.map(p => { let x, y; if (crs && crs.kind !== 'local' && !(crs.kind === 'utm' && crs.zone === G.zone)) { const ll = toLL(p[0], p[1], crs), q = fromLL(ll.lat, ll.lon, { kind: 'utm', zone: G.zone, south: G.south }); x = q.x - G.E; y = q.y - G.N; } else { x = p[0] - G.E; y = p[1] - G.N; } return [x, y, p[2] * ft + zoff]; })
      .filter(p => Math.abs(p[0]) <= radius * 1.2 && Math.abs(p[1]) <= radius * 1.2);
    if (pts.length < 4) throw new Error('no XYZ points within the working area around the exposure');
    let minx = Infinity, maxx = -Infinity, miny = Infinity, maxy = -Infinity; for (const p of pts) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); }
    const spacing = Math.sqrt(Math.max(1, (maxx - minx) * (maxy - miny)) / pts.length);
    dx = opt.cell || Math.max(spacing * 0.75, 0.25, 2 * radius / maxN);
    const n = Math.ceil(2 * radius / dx) + 1, x0 = -dx * (n - 1) / 2, y0 = x0, z = new Float32Array(n * n).fill(NaN);
    const rs = Math.max(2.5 * spacing, 1.5 * dx), hs = rs;
    const hash = new Map(), key = (i, j) => i + ',' + j;
    for (const p of pts) { const k = key(Math.floor(p[0] / hs), Math.floor(p[1] / hs)); (hash.get(k) || hash.set(k, []).get(k)).push(p); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = x0 + i * dx, y = y0 + j * dx, ci = Math.floor(x / hs), cj = Math.floor(y / hs); let s = 0, ws = 0, exact = NaN;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const L = hash.get(key(ci + a, cj + b)); if (!L) continue;
        for (const p of L) { const d2 = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d2 > rs * rs) continue; if (d2 < 1e-6) { exact = p[2]; } const w = 1 / Math.max(d2, 1e-6); s += w * p[2]; ws += w; } }
      z[j * n + i] = Number.isFinite(exact) ? exact : ws > 0 ? s / ws : NaN;
    }
    return { x0, y0, dx, nx: n, ny: n, z, meta: { format: src.format, crs: crsName(crs), nPoints: src.nPoints, used: pts.length, method: 'inverse distance weighting', native: spacing } };
  }
  const n = Math.ceil(2 * radius / dx) + 1, x0 = -dx * (n - 1) / 2, y0 = x0, z = new Float32Array(n * n).fill(NaN), tf = makeTransform(crs, G);
  const geoScale = crs && crs.kind === 'geo';
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const p = tf(x0 + i * dx, y0 + j * dx);
    const X = geoScale ? p[0] : p[0], Y = p[1];
    const v = sampleRaster(src, geoScale ? X : X / ft, geoScale ? Y : Y / ft);
    z[j * n + i] = Number.isFinite(v) ? v * ft + zoff : NaN;
  }
  return { x0, y0, dx, nx: n, ny: n, z, meta: { format: src.format, crs: crsName(crs), W: src.W, H: src.H, native: nativeRes(src, crs, ll0.lat) * (geoScale ? 1 : ft) } };
}

/* ================= grid queries ================= */
function zAt(g, x, y) { // bilinear, absolute elevation; NaN outside
  const fx = (x - g.x0) / g.dx, fy = (y - g.y0) / g.dx, i = Math.floor(fx), j = Math.floor(fy);
  if (i < 0 || j < 0 || i >= g.nx - 1 || j >= g.ny - 1) { if (Math.abs(fx - Math.round(fx)) < 1e-9 && Math.abs(fy - Math.round(fy)) < 1e-9) { const ii = Math.round(fx), jj = Math.round(fy); if (ii >= 0 && jj >= 0 && ii < g.nx && jj < g.ny) return g.z[jj * g.nx + ii]; } return NaN; }
  const a = fx - i, b = fy - j, k = j * g.nx + i;
  const v00 = g.z[k], v10 = g.z[k + 1], v01 = g.z[k + g.nx], v11 = g.z[k + g.nx + 1];
  return v00 * (1 - a) * (1 - b) + v10 * a * (1 - b) + v01 * (1 - a) * b + v11 * a * b;
}
/* pad footprint: square of side `size` centred on (x,y), levelled to the area-weighted mean elevation (balanced cut and fill);
   slope = steepest slope of the least-squares plane through the footprint.
   The footprint is sampled on a regular lattice of at least 21 x 21 nodes, never coarser than the DEM cell, and the volumes
   are integrated with trapezoidal weights: edge nodes carry half a cell and corner nodes a quarter, so the weights add up to
   exactly size² (the earlier version gave every node a full cell and overstated cut and fill). */
function padStats(g, x, y, size) {
  const h = size / 2, step = Math.min(g.dx || size / 20, size / 20), n = Math.max(21, Math.ceil(size / step) + 1), s = size / (n - 1);
  const zs = [], ws = []; let sw = 0, swz = 0, sxx = 0, syy = 0, sxz = 0, syz = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const dx = -h + i * s, dy = -h + j * s, v = zAt(g, x + dx, y + dy); if (!Number.isFinite(v)) return null;
    const w = (i === 0 || i === n - 1 ? 0.5 : 1) * (j === 0 || j === n - 1 ? 0.5 : 1) * s * s;
    zs.push(v); ws.push(w); sw += w; swz += w * v; sxx += w * dx * dx; syy += w * dy * dy; sxz += w * dx * v; syz += w * dy * v;
  }
  const zm = swz / sw, a = sxz / sxx, b = syz / syy; // symmetric footprint: weighted sums of dx, dy and dx·dy vanish
  const slope = Math.atan(Math.hypot(a, b)) / R;
  let cut = 0, fill = 0; for (let k = 0; k < zs.length; k++) { const d = zs[k] - zm; if (d > 0) cut += d * ws[k]; else fill -= d * ws[k]; }
  return { z: zm, slope, cut, fill, aspect: (Math.atan2(-a, -b) / R + 360) % 360, area: sw };
}
function slopeAt(g, x, y) { const d = g.dx, zx = (zAt(g, x + d, y) - zAt(g, x - d, y)) / (2 * d), zy = (zAt(g, x, y + d) - zAt(g, x, y - d)) / (2 * d); return Math.atan(Math.hypot(zx, zy)) / R; }

/* ================= synthetic terrain for trying the tool ================= */
// A granite ridge carrying the exposure, a wadi down dip and higher ground beyond, with rugged detail.
function demoGrid(z0, ddDeg, opt = {}) {
  const radius = opt.radius || 400, dx = opt.cell || 2, n = Math.round(2 * radius / dx) + 1, x0 = -radius, z = new Float32Array(n * n);
  const a = ddDeg * R, du = [Math.sin(a), Math.cos(a)], dv = [-Math.cos(a), Math.sin(a)];
  const ss = (e0, e1, t) => { const u = Math.min(1, Math.max(0, (t - e0) / (e1 - e0))); return u * u * (3 - 2 * u); };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = x0 + i * dx, y = x0 + j * dx, u = x * du[0] + y * du[1], v = x * dv[0] + y * dv[1];
    const wadi = 110 + 18 * Math.sin(v / 70) + 8 * Math.sin(v / 23);           // wadi axis, metres down dip
    let h = z0 + 6 - 66 * ss(-5, wadi - 30, u)                                // ridge flank down to the wadi floor
      + 55 * ss(wadi + 35, wadi + 140, u)                                     // far side of the wadi
      + 20 * ss(-20, -140, u)                                                 // granite massif behind the ridge (footwall)
      - 14 * Math.exp(-((v - 120) ** 2) / (2 * 22 * 22)) * ss(-60, 40, u) * (1 - ss(60, 120, u)); // side gully
    const wb = ss(-150, -90, v) * (1 - ss(-40, 20, v)) * ss(10, 30, u) * (1 - ss(55, 82, u));     // a bench on the ridge flank
    h = h * (1 - wb) + (z0 - 26 - 0.06 * (u - 45)) * wb;
    h += 1.6 * Math.sin(x / 37) * Math.cos(y / 53) + 0.9 * Math.sin((x + 2 * y) / 29) + 0.45 * Math.cos((3 * x - y) / 17); // natural-looking relief
    if (Math.abs(u - wadi) < 30) h = Math.min(h, z0 - 60 + 0.4 * Math.sin(v / 15) + 0.012 * (u - wadi) ** 2);              // flat wadi floor
    z[j * n + i] = h;
  }
  const c = Math.round((n - 1) / 2), shift = z0 - z[c * n + c]; for (let k = 0; k < z.length; k++) z[k] += shift; // ground at the exposure = z0
  return { x0, y0: x0, dx, nx: n, ny: n, z, meta: { format: 'synthetic demo terrain', crs: 'same grid as the exposure', native: dx, demo: true } };
}

/* compact storage of a working grid in a project file */
function packGrid(g) { const b = new Uint8Array(g.z.buffer.slice(0)); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return { x0: g.x0, y0: g.y0, dx: g.dx, nx: g.nx, ny: g.ny, meta: g.meta, z64: (typeof btoa !== 'undefined' ? btoa(s) : Buffer.from(b).toString('base64')) }; }
function unpackGrid(o) { const s = typeof atob !== 'undefined' ? atob(o.z64) : Buffer.from(o.z64, 'base64').toString('binary'), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return { x0: o.x0, y0: o.y0, dx: o.dx, nx: o.nx, ny: o.ny, meta: o.meta, z: new Float32Array(b.buffer) }; }

async function readAny(name, buf) {
  const low = (name || '').toLowerCase(), u8 = new Uint8Array(buf);
  if (/\.(tif|tiff|gtiff)$/.test(low) || (u8[0] === 0x49 && u8[1] === 0x49) || (u8[0] === 0x4D && u8[1] === 0x4D)) return readTIFF(buf);
  const text = new TextDecoder().decode(u8);
  if (/^\s*ncols/i.test(text) || /\.asc$/.test(low)) return readASC(text);
  return readXYZ(text);
}

const api = { tiffTags, tiffGeo, inflate, packbitsDecode, makeTransform, WGS84, HELMERT, EGY, tmForward, tmInverse, egyToWgs, wgsToEgy, crsFromEpsg, crsName, toLL, fromLL, readTIFF, readASC, readXYZ, readAny, buildWorkingGrid, sampleRaster, zAt, padStats, slopeAt, demoGrid, packGrid, unpackGrid, lzwDecode };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DEM = api;
})(this);
