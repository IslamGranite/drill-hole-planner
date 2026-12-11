# Sample imagery for the demo terrain (exposure at UTM 36N 525277.1 E, 2997758.4 N, 650 m; structure 70 deg towards 120 deg):
# a synthetic "satellite" image (GeoTIFF, JPEG), a synthetic geological map (PNG + world file + .prj) and the same map as an
# ungeoreferenced "scan" with a coordinate frame, for trying the control-point tool.
import numpy as np, json, rasterio
from rasterio.transform import from_origin
from scipy import ndimage
from PIL import Image, ImageDraw, ImageFont
E0, N0, z0 = 525277.1, 2997758.4, 650.0
m = json.load(open('demo_meta.json')); n = m['nx']; Z = np.fromfile('demo_z.bin', 'float32').reshape(n, n)[::-1]  # row 0 = north
# 1 m grid
f = 2; Zh = ndimage.zoom(Z, f, order=1); H, W = Zh.shape; px = m['dx'] / f
x = m['x0'] - m['dx'] / 2 + (np.arange(W) + 0.5) * px; y = m['y0'] + (n - 0.5) * m['dx'] - (np.arange(H) + 0.5) * px
X, Y = np.meshgrid(x, y)
gy, gx = np.gradient(Zh, px); slope = np.degrees(np.arctan(np.hypot(gx, gy)))
az, alt = np.radians(315), np.radians(45); hs = np.clip((np.sin(alt) + np.cos(alt) * (-gx * np.sin(az) + gy * np.cos(az))) / np.sqrt(1 + gx**2 + gy**2), 0, 1)
dd = np.radians(120 - 0.12); dip = np.radians(70); nv = np.array([np.sin(dip) * np.sin(dd), np.sin(dip) * np.cos(dd), np.cos(dip)])
Fp = nv[0] * X + nv[1] * Y + nv[2] * (Zh - z0)        # signed distance to the hanging-wall contact (m)
rng = np.random.default_rng(7)
def noise(scale, amp): r = ndimage.gaussian_filter(rng.standard_normal((H, W)), scale); return amp * r / r.std()
wadi = (Zh < 592) & (slope < 6)
wadi = ndimage.binary_opening(ndimage.binary_closing(wadi, iterations=3), iterations=2)
wsoft = ndimage.gaussian_filter(wadi.astype(float), 3)
# satellite colours: pink-grey granite, darker altered zone, sandy wadi, dark dykes
lum = noise(1.2, 7) + noise(6, 9) + noise(25, 10); granite = np.stack([168 + lum + noise(30, 5), 128 + lum * 0.85 + noise(30, 4), 112 + lum * 0.8 + noise(30, 4)])
ls = noise(1, 4) + noise(15, 6); sand = np.stack([222 + ls, 200 + ls * 0.9, 160 + ls * 0.8])
img = granite * (1 - wsoft) + sand * wsoft
alter = np.exp(-((Fp + 0.5) / 9) ** 2) * (1 - wsoft)            # iron-stained alteration along the structure
img = img * (1 - 0.35 * alter) + np.array([150, 80, 40])[:, None, None] * 0.35 * alter
for (a, b, w) in [((-600, -250), (600, 120), 4.0), ((-200, 600), (380, -600), 3.0)]:   # two dykes (basic, dark)
    p0, p1 = np.array(a), np.array(b); d = (p1 - p0) / np.linalg.norm(p1 - p0); dist = np.abs((X - p0[0]) * d[1] - (Y - p0[1]) * d[0])
    k = np.clip(1 - dist / w, 0, 1) * (1 - wsoft); img = img * (1 - 0.65 * k) + np.array([60, 58, 55])[:, None, None] * 0.65 * k
shadeF = 0.25 + 0.95 * hs; img = img * shadeF
# a track along the wadi and two trenches at the exposure
track = np.abs(Y - (N0 - 2997758.4) - (-90 + 0.35 * X)) < 2.2
img[:, track & wadi] = np.array([235, 225, 205])[:, None]
img = np.clip(img, 0, 255).astype('uint8')
aff = from_origin(E0 + x[0] - px / 2, N0 + y[0] + px / 2, px, px)
prof = dict(driver='GTiff', width=W, height=H, count=3, dtype='uint8', crs='EPSG:32636', transform=aff, compress='jpeg', photometric='YCbCr', jpeg_quality=88, tiled=True, blockxsize=256, blockysize=256)
with rasterio.open('Sample_satellite_demo_UTM36N.tif', 'w', **prof) as d: d.write(img)
# geological map (2 m cells)
cls = np.zeros((H, W), 'uint8')                      # 0 older granite (hanging wall)
cls[Fp > 0] = 1                                      # 1 younger granite (footwall side of the structure... ridge)
cls[np.abs(Fp + 0.5) < 14] = 2                       # 2 altered zone
cls[np.abs(Fp + 0.5) < 4] = 3                        # 3 mineralized shear zone (exaggerated)
for (a, b, w) in [((-600, -250), (600, 120), 6.0), ((-200, 600), (380, -600), 5.0)]:
    p0, p1 = np.array(a), np.array(b); d = (p1 - p0) / np.linalg.norm(p1 - p0); dist = np.abs((X - p0[0]) * d[1] - (Y - p0[1]) * d[0]); cls[(dist < w)] = 4
cls[wadi] = 5
pal = np.array([[236, 170, 150], [240, 120, 120], [250, 220, 120], [200, 30, 40], [60, 140, 70], [250, 245, 205]], 'uint8')
geo = pal[cls]
# outline the units
edge = ndimage.morphological_gradient(cls, size=3) > 0; geo[edge] = (geo[edge] * 0.45).astype('uint8')
Image.fromarray(geo).save('Sample_geological_map_demo.png', optimize=True)
open('Sample_geological_map_demo.pgw', 'w').write(f"{px}\n0\n0\n{-px}\n{aff.c + px / 2}\n{aff.f - px / 2}\n")
open('Sample_geological_map_demo.prj', 'w').write(rasterio.crs.CRS.from_epsg(32636).to_wkt())
# "scanned" sheet: the map with a white border, a neatline with UTM corner labels, rotated 1.5 deg, no georeferencing
S = 0.5; small = Image.fromarray(geo).resize((int(W * S), int(H * S)), Image.LANCZOS); w2, h2 = small.size; mg = 270
sheet = Image.new('RGB', (w2 + 2 * mg, h2 + 2 * mg + 120), 'white'); sheet.paste(small, (mg, mg)); dr = ImageDraw.Draw(sheet)
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 26); fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 34)
except Exception: font = fb = ImageFont.load_default()
dr.rectangle([mg - 2, mg - 2, mg + w2 + 1, mg + h2 + 1], outline='black', width=4)
Ex0, Ny0 = aff.c, aff.f; Ex1, Ny1 = aff.c + W * px, aff.f - H * px
for (cx, cy, e, nn, ax, ay) in [(mg, mg, Ex0, Ny0, 'r', 'b'), (mg + w2, mg, Ex1, Ny0, 'l', 'b'), (mg, mg + h2, Ex0, Ny1, 'r', 't'), (mg + w2, mg + h2, Ex1, Ny1, 'l', 't')]:
    txt = f"{e:,.0f} E\n{nn:,.0f} N"; tw, th = dr.multiline_textbbox((0, 0), txt, font=font)[2:]
    tx = cx - tw - 12 if ax == 'r' else cx + 12; ty = cy - th - 10 if ay == 'b' else cy + 10; dr.multiline_text((tx, ty), txt, fill='black', font=font)
dr.text((mg, h2 + 2 * mg - 20), 'Geological map of the demo area (synthetic) - UTM zone 36N, WGS 84', fill='black', font=fb)
sheet = sheet.rotate(1.5, resample=Image.BICUBIC, expand=True, fillcolor='white')
sheet.convert('RGB').save('Sample_geological_map_scan_no_georef.jpg', quality=90)
json.dump(dict(corners=dict(UL=[Ex0, Ny0], UR=[Ex1, Ny0], LL=[Ex0, Ny1], LR=[Ex1, Ny1]), sheet=sheet.size, map=[w2, h2], margin=mg, rot=1.5), open('scan_info.json', 'w'))
print('ok', W, H, img.shape, sheet.size)
