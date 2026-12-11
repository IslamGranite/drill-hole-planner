import numpy as np, rasterio, json, tifffile
from rasterio.transform import from_origin
from pyproj import Transformer
E0, N0 = 525277.1, 2997758.4          # exposure (UTM 36N), as in the program's example
def f(E, N):                            # analytic surface (UTM 36N metres)
    x, y = E - E0, N - N0
    return 600 + 0.08*x - 0.05*y + 25*np.sin(x/90.0)*np.cos(y/120.0) + 0.0002*x*y
def grid_for(crs, x0, y0, dx, dy, W, H):
    cols, rows = np.meshgrid(np.arange(W)+0.5, np.arange(H)+0.5)
    X, Y = x0 + cols*dx, y0 - rows*dy
    if crs == 32636: E, N = X, Y
    else: E, N = Transformer.from_crs(crs, 32636, always_xy=True).transform(X, Y)
    return f(E, N)
specs = []
def write(name, arr, crs, x0, y0, dx, dy, **kw):
    H, W = arr.shape
    prof = dict(driver='GTiff', width=W, height=H, count=1, dtype=arr.dtype, crs=f'EPSG:{crs}', transform=from_origin(x0, y0, dx, dy), **kw)
    with rasterio.open(name, 'w', **prof) as d: d.write(arr, 1)
    specs.append(dict(file=name, crs=crs))
W, H, dx = 300, 260, 2.0
x0, y0 = E0 - 300, N0 + 260
base = grid_for(32636, x0, y0, dx, dx, W, H).astype('float32')
hole = base.copy(); hole[100:120, 50:80] = -9999
write('a_none_f32.tif', base, 32636, x0, y0, dx, dx)
write('b_lzw_pred2_i16.tif', np.round(base).astype('int16'), 32636, x0, y0, dx, dx, compress='lzw', predictor=2)
write('c_deflate_pred3_f32_tiled.tif', base, 32636, x0, y0, dx, dx, compress='deflate', predictor=3, tiled=True, blockxsize=128, blockysize=128)
write('d_deflate_pred3_f64_tiled.tif', base.astype('float64'), 32636, x0, y0, dx, dx, compress='deflate', predictor=3, tiled=True, blockxsize=64, blockysize=64)
write('e_packbits_u16.tif', np.round(base).astype('uint16'), 32636, x0, y0, dx, dx, compress='packbits')
write('f_bigtiff_deflate_f32.tif', base, 32636, x0, y0, dx, dx, compress='deflate', BIGTIFF='YES')
write('g_lzw_pred3_f32_nodata.tif', hole, 32636, x0, y0, dx, dx, compress='lzw', predictor=3, nodata=-9999)
write('h_srtm_like_i16_nodata.tif', np.where(hole < -1000, -32768, np.round(hole)).astype('int16'), 32636, x0, y0, dx, dx, compress='deflate', nodata=-32768)
write('i_lzw_f32_strips_rows7.tif', base, 32636, x0, y0, dx, dx, compress='lzw', BLOCKYSIZE=7)
# geographic WGS 84, about 1 arc-second
lon0, lat0 = Transformer.from_crs(32636, 4326, always_xy=True).transform(x0, y0)
dd = 1/3600
Wg, Hg = 230, 200
write('j_geographic_4326.tif', grid_for(4326, lon0, lat0, dd, dd, Wg, Hg).astype('float32'), 4326, lon0, lat0, dd, dd, compress='deflate')
# Egyptian belts
for epsg in (22992, 22993, 22994):
    X0, Y0 = Transformer.from_crs(32636, epsg, always_xy=True).transform(x0, y0)
    write(f'k_egypt_{epsg}.tif', grid_for(epsg, X0, Y0, dx, dx, W, H).astype('float32'), epsg, X0, Y0, dx, dx, compress='lzw')
# UTM 35N (different zone) and pixel-is-point
X0, Y0 = Transformer.from_crs(32636, 32635, always_xy=True).transform(x0, y0)
write('l_utm35n.tif', grid_for(32635, X0, Y0, dx, dx, W, H).astype('float32'), 32635, X0, Y0, dx, dx)
with rasterio.open('a_none_f32.tif') as s:
    prof = s.profile; arr = s.read(1)
prof.update(compress='deflate')
with rasterio.open('m_pixel_is_point.tif', 'w', **prof) as d:
    d.update_tags(AREA_OR_POINT='Point'); d.write(arr, 1)
specs.append(dict(file='m_pixel_is_point.tif', crs=32636))
# big-endian TIFF with GeoTIFF tags written by tifffile
geokeys = [1,1,0,3, 1024,0,1,1, 1025,0,1,1, 3072,0,1,32636]
tifffile.imwrite('n_bigendian_f32.tif', base, byteorder='>', extratags=[(33550,'d',3,(dx,dx,0.0)), (33922,'d',6,(0,0,0,x0,y0,0)), (34735,'H',len(geokeys),geokeys)])
specs.append(dict(file='n_bigendian_f32.tif', crs=32636))
# ESRI ASCII grid (UTM 36N) and XYZ files
with open('o_grid.asc','w') as fh:
    fh.write(f'ncols {W}\nnrows {H}\nxllcorner {x0}\nyllcorner {y0-H*dx}\ncellsize {dx}\nNODATA_value -9999\n')
    for r in hole: fh.write(' '.join(f'{v:.3f}' for v in r)+'\n')
rng = np.random.default_rng(1)
Ep = rng.uniform(x0, x0+W*dx, 40000); Np = rng.uniform(y0-H*dx, y0, 40000)
np.savetxt('p_points_scattered.xyz', np.c_[Ep, Np, f(Ep, Np)], fmt='%.3f', header='E N Z')
cols, rows = np.meshgrid(np.arange(0, W, 2)+0.5, np.arange(0, H, 2)+0.5)
Eg, Ng = x0 + cols*dx, y0 - rows*dx
np.savetxt('q_points_regular.csv', np.c_[Eg.ravel(), Ng.ravel(), f(Eg, Ng).ravel()], fmt='%.3f', delimiter=',', header='x,y,z', comments='')
lonp, latp = Transformer.from_crs(32636, 4326, always_xy=True).transform(Ep[:20000], Np[:20000])
np.savetxt('r_points_lonlat.txt', np.c_[lonp, latp, f(Ep[:20000], Np[:20000])], fmt='%.8f %.8f %.3f')
# reference values read back with GDAL
ref = {}
for s in specs:
    with rasterio.open(s['file']) as d:
        a = d.read(1, masked=True).astype('float64').filled(np.nan)
        h_, w_ = a.shape; idx = [(0,0),(5,7),(110,60),(h_//2,w_//2),(h_-1,w_-1)]
        ref[s['file']] = dict(aff=list(d.transform)[:6], nan=int(np.isnan(a).sum()), mean=float(np.nanmean(a)), idx=idx, sample=[None if np.isnan(a[r, c]) else float(a[r, c]) for r, c in idx], epsg=s['crs'])
json.dump(ref, open('ref.json','w'))
# check points (local metres from the exposure) with the analytic truth
pts = [(0,0),(37.5,-21.2),(-120,80),(150,-140),(-250,200),(260,100)]
json.dump(dict(E0=E0, N0=N0, pts=[dict(x=x, y=y, z=float(f(E0+x, N0+y))) for x, y in pts]), open('truth.json','w'))
print(len(specs), 'GeoTIFF files; refs written')
