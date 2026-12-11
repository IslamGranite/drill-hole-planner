# Test images for the imagery module: colours are a smooth function of UTM 36N position, so any warp can be checked.
import numpy as np, rasterio, json, zipfile, io
from rasterio.transform import from_origin, Affine
from pyproj import Transformer
from PIL import Image
E0, N0 = 525277.1, 2997758.4
def col(E, N):
    return np.stack([128 + 100*np.sin(2*np.pi*E/400), 128 + 100*np.cos(2*np.pi*N/300), 128 + 100*np.sin(2*np.pi*(E+N)/500)])
def grid(epsg, aff, w, h):
    c, r = np.meshgrid(np.arange(w) + 0.5, np.arange(h) + 0.5)
    X = aff.c + c*aff.a + r*aff.b; Y = aff.f + c*aff.d + r*aff.e
    if epsg == 32636: return X, Y
    t = Transformer.from_crs(epsg, 32636, always_xy=True); return t.transform(X, Y)
def img(epsg, aff, w, h): E, N = grid(epsg, aff, w, h); return col(E, N)
out = {}
def save(name, data, epsg, aff, **kw):
    prof = dict(driver='GTiff', width=data.shape[2], height=data.shape[1], count=data.shape[0], dtype=data.dtype, crs=f'EPSG:{epsg}', transform=aff); prof.update(kw)
    with rasterio.open(name, 'w', **prof) as d: d.write(data)
    out[name] = dict(epsg=epsg, aff=list(aff.to_gdal()))
# 1 RGB uint8, pixel interleave, LZW + predictor, tiled, UTM 36N, 5 m
a = from_origin(E0 - 1500, N0 + 1200, 5, 5); save('a_rgb_lzw_tiled_utm.tif', img(32636, a, 600, 480).astype('uint8'), 32636, a, compress='lzw', predictor=2, tiled=True, blockxsize=256, blockysize=256, photometric='RGB')
# 2 RGB uint8, band interleave, Deflate, WGS 84 geographic
a = Affine(0.00005, 0, 33.24, 0, -0.00005, 27.115); save('b_rgb_band_deflate_geo.tif', img(4326, a, 600, 520).astype('uint8'), 4326, a, compress='deflate', interleave='band', photometric='RGB')
# 3 palette, PackBits, Egypt 1907 Red Belt (geological map style: 6 classes in bands across strike)
t = Transformer.from_crs(32636, 22992, always_xy=True); ex, ny = t.transform(E0, N0)
a = from_origin(ex - 1200, ny + 1200, 4, 4); E, N = grid(22992, a, 600, 600); cls = (np.floor((E - E0 + N - N0) / 150) % 6).astype('uint8')
pal = {0: (230, 80, 60), 1: (250, 200, 80), 2: (120, 180, 90), 3: (90, 140, 210), 4: (200, 120, 200), 5: (240, 240, 230)}
prof = dict(driver='GTiff', width=600, height=600, count=1, dtype='uint8', crs='EPSG:22992', transform=a, compress='packbits', photometric='palette')
with rasterio.open('c_palette_packbits_22992.tif', 'w', **prof) as d: d.write(cls[None]); d.write_colormap(1, {k: v + (255,) for k, v in pal.items()})
out['c_palette_packbits_22992.tif'] = dict(epsg=22992, aff=list(a.to_gdal()), palette={k: list(v) for k, v in pal.items()})
# 4 uint16, 4 bands (B2 B3 B4 B8 order), band interleave, Deflate, 10 m (Sentinel-2 style)
a = from_origin(E0 - 2000, N0 + 2000, 10, 10); c3 = img(32636, a, 400, 400); s2 = np.stack([c3[2]*20 + 500, c3[1]*20 + 500, c3[0]*20 + 500, np.full((400, 400), 3000.)]).astype('uint16')
save('d_uint16_4band_utm.tif', s2, 32636, a, compress='deflate', interleave='band', photometric='minisblack')
# 5 RGBA, uncompressed strips, with transparent corner
a = from_origin(E0 - 800, N0 + 800, 4, 4); c = img(32636, a, 400, 400).astype('uint8'); al = np.full((1, 400, 400), 255, 'uint8'); al[0, :100, :100] = 0
save('e_rgba_none.tif', np.concatenate([c, al]), 32636, a, photometric='RGB', alpha='YES')
# 6 gray float32 (one band = red channel), Deflate, no predictor, tiled
a = from_origin(E0 - 1000, N0 + 1000, 5, 5); save('f_gray_float.tif', img(32636, a, 400, 400)[:1].astype('float32'), 32636, a, compress='deflate', tiled=True, blockxsize=128, blockysize=128)
# 7 JPEG YCbCr (browser test only)
a = from_origin(E0 - 1500, N0 + 1200, 5, 5); save('g_jpeg_ycbcr.tif', img(32636, a, 600, 480).astype('uint8'), 32636, a, compress='jpeg', photometric='YCbCr', tiled=True, blockxsize=256, blockysize=256, jpeg_quality=95)
# 8 PNG + world file + .prj (UTM 36N), and JPEG + world file with no .prj
a = from_origin(E0 - 1000, N0 + 900, 4, 4); arr = img(32636, a, 500, 450).astype('uint8').transpose(1, 2, 0)
Image.fromarray(arr).save('h_png_world.png'); open('h_png_world.pgw', 'w').write(f"4\n0\n0\n-4\n{a.c + 2}\n{a.f - 2}\n")
open('h_png_world.prj', 'w').write(rasterio.crs.CRS.from_epsg(32636).to_wkt('WKT1_ESRI')); out['h_png_world.png'] = dict(epsg=32636, aff=list(a.to_gdal()))
Image.fromarray(arr).save('i_jpg_world.jpg', quality=95); open('i_jpg_world.jgw', 'w').write(f"4\n0\n0\n-4\n{a.c + 2}\n{a.f - 2}\n"); out['i_jpg_world.jpg'] = dict(epsg=32636, aff=list(a.to_gdal()))
# 9 KMZ ground overlay, LatLonBox rotated 15 deg
n, s, e, w, rot = 27.115, 27.090, 33.270, 33.240, 15.0
W, H = 600, 500; cx, cy, hw, hh, th = (e + w)/2, (n + s)/2, (e - w)/2, (n - s)/2, np.radians(rot)
UL = (cx - hw*np.cos(th) - hh*np.sin(th), cy - hw*np.sin(th) + hh*np.cos(th)); UR = (cx + hw*np.cos(th) - hh*np.sin(th), cy + hw*np.sin(th) + hh*np.cos(th)); LL = (cx - hw*np.cos(th) + hh*np.sin(th), cy - hw*np.sin(th) - hh*np.cos(th))
a = Affine((UR[0]-UL[0])/W, (LL[0]-UL[0])/H, UL[0], (UR[1]-UL[1])/W, (LL[1]-UL[1])/H, UL[1])
arr = img(4326, a, W, H).astype('uint8').transpose(1, 2, 0); b = io.BytesIO(); Image.fromarray(arr).save(b, 'PNG')
kml = f'<?xml version="1.0"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><GroundOverlay><name>Test overlay</name><Icon><href>files/overlay.png</href></Icon><LatLonBox><north>{n}</north><south>{s}</south><east>{e}</east><west>{w}</west><rotation>{rot}</rotation></LatLonBox></GroundOverlay></Document></kml>'
with zipfile.ZipFile('j_overlay.kmz', 'w', zipfile.ZIP_DEFLATED) as z: z.writestr('doc.kml', kml); z.writestr('files/overlay.png', b.getvalue())
out['j_overlay.kmz'] = dict(epsg=4326, aff=list(a.to_gdal()))
# reference values from GDAL at sample pixels (row, col) for the TIFFs
ref = {}
rng = np.random.default_rng(1)
for f in ['a_rgb_lzw_tiled_utm.tif', 'b_rgb_band_deflate_geo.tif', 'c_palette_packbits_22992.tif', 'd_uint16_4band_utm.tif', 'e_rgba_none.tif', 'f_gray_float.tif']:
    with rasterio.open(f) as d:
        A = d.read(); rr = rng.integers(0, d.height, 40); cc = rng.integers(0, d.width, 40)
        ref[f] = dict(W=d.width, H=d.height, aff=list(d.transform.to_gdal()), epsg=d.crs.to_epsg(), pts=[[int(r), int(c), [float(x) for x in A[:, r, c]]] for r, c in zip(rr, cc)])
# exposure-frame check points: UTM 36N positions and the expected colour there
json.dump(dict(files=out, ref=ref, E0=E0, N0=N0), open('ref.json', 'w'))
print('ok', len(out), 'files')
