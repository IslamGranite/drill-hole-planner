# Drill Hole Planner

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25094635.svg)](https://doi.org/10.5281/zenodo.25094635)

Offline planning of exploration drill holes from a trench exposure of a thin, dipping mineralized structure.

[العربية](README.ar.md)

![Drill Hole Planner 2.4: menu bar, project tree, map and data table](docs/screenshot_v24.jpg)

![Import wizard: Excel sheet with columns mapped automatically](docs/screenshot_import.jpg)

![Drill Hole Planner](docs/screenshot.jpg)

![Satellite image and geological map layers with the proposed holes](docs/screenshot_imagery.jpg)

![Map with drainage, tracks, GIS layers and a drilled hole; long section with pierce points and their scatter](docs/screenshot_v23.jpg)

## What it does

- **Desktop-style workspace** (2.4): menu bar with File, Import, Export, Data, Planning, Analysis, View and Help; toolbar; project tree; map or section in the centre; hole details on the side; a data table at the bottom for planned holes, trenches, zones, drilled holes, surveys and assays, with paste from Excel and CSV export. Keyboard shortcuts: Ctrl+S save, Ctrl+Shift+S save as, Ctrl+O open, Ctrl+I import, Ctrl+Z undo.
- **Structurally controlled ore** (2.6): ore shoots from slickenlines and jogs, fold hinges, breccia pipes, en-echelon veins, cross-fault offsets, dip that changes with depth, and target surfaces such as granite cupola roofs. Oriented core and stereonet with fracture sets, gamma logs (LAS) with significant intercepts, grade × thickness long sections, 3D view, QA/QC charts, spacing study, suggested next holes, programme report (PDF), GeoJSON/Shapefile export and a field mode for phones.
- **Targets at fault intersections** (2.5): when the ore forms repeated lenses where two faults meet, holes are aimed at the plunging intersection line, in a direction that balances the angles to the line and to both faults. The program also gives the chance of passing through a lens of a given size and adds targets down the plunge and side holes.
- **Projects**: new-project wizard, open, save, save as, and the last eight projects reopened from the browser with their DEM, images and layers.
- **Import of tables** from Excel (.xlsx) or CSV/TXT: column mapping guessed from English or Arabic column names and remembered; UTM or longitude/latitude; collars, surveys, assays, trenches, zones, planned holes, and intercepts from a lithology log. DXF drawings open as GIS layers.
- **Sites the collar** of a vertical or inclined hole for a rig on the exposure's ground surface (any slope), on a pad at its own elevation (for example a wadi below a ridge exposure), at a surveyed pad position, or **on real terrain from a digital elevation model**.
- **Best-pad search on a DEM**: tries every pad position around each target, levels each pad, rejects those that break the limits (pad slope, hole inclination, azimuth, intersection angle, footwall side) and ranks the rest by drilling plus earthwork cost.
- **Reads DEMs** as GeoTIFF (LZW, Deflate, PackBits, tiled or striped, BigTIFF), ESRI ASCII grid or X Y Z points, in WGS 84 / UTM, latitude/longitude or the Egyptian belts (EPSG 22991–22994).
- **Target depth** can be entered below the exposure, below the rig pad, or as a target elevation.
- **Vertical holes only** mode for rigs that cannot drill angled holes; footwall-side holes for inaccessible hanging walls (they must be flatter than the dip).
- **Percussion + core window**: percussion drilling to just above the alteration halo, core through the halo, the mineralized zone and the halo beyond, with a safety margin and a stated dip uncertainty (± degrees).
- **Outputs** collar coordinates (UTM and latitude/longitude), azimuth and inclination, intersection angle, core intercept, the expected drilling log, metres of percussion and core, and costs, with warnings for poor geometry.
- **Exports to Excel** (summary, holes, drilling log, warnings, pad candidates), **KML** for Google Earth and **GPX** for a field GPS, and the map as PNG or GeoTIFF; saves and opens projects, prints and saves PDF.
- **Satellite images and geological maps as map layers**: GeoTIFF (RGB, palette, multiband 8/16-bit such as Sentinel-2 or Landsat, JPEG/LZW/Deflate/PackBits compression), JPEG or PNG with a world file (.jgw, .pgw, .tfw) and .prj, Google Earth overlays (KMZ/KML), or any scanned map placed by clicking control points on it (affine fit with residuals). Layers can be reordered, hidden and made transparent; images in any supported coordinate system are reprojected to the exposure's UTM zone.
- **Uncertainty and probability**: Monte Carlo simulation of each hole with uncertain dip, dip direction, thickness, collar position and hole deviation: probability of cutting the zone, probability that the zone falls in the core window, the scatter of the pierce point, and optionally a core window sized for a chosen confidence (80, 90 or 95%).
- **Hole deviation**: expected lift and azimuth drift (°/100 m); curved holes by minimum curvature, with the collar azimuth and dip aimed so that the curving hole still hits the target.
- **Structure from the field**: Fisher mean and α95 of several dip readings; several trenches along strike (the structure is interpolated between them); parallel zones with their own core windows; drilled holes with down-hole surveys and logged contacts refit the structure (dip, dip direction, thickness) and suggest a new uncertainty.
- **Long section** in the plane of the structure with planned and drilled pierce points, their 90% scatter, a pierce-spacing grid and the ore-shoot rake.
- **Field planning**: rig depth and inclination limits, casing through overburden, water table, HQ→NQ change, gamma logging of percussion holes with calibration cores (uranium), samples and QA/QC with assay costs, rig days, mobilisation, access tracks over the DEM within a grade limit, drainage channels (flash-flood risk) and licence / exclusion polygons that the pad search respects.
- **GIS layers**: shapefiles, KML/KMZ, GeoJSON and CSV points (faults, roads, sample points coloured by value, licence boundaries, exclusion zones).
- **Outputs for the field and the office**: printable driller instruction sheets with stop-depth rules; collar / survey / from–to tables and a 3D DXF for Leapfrog, Micromine, Surpac, Datamine or QGIS.
- **Map view** with the image layers, hillshade, contours, the outcrop trace of the structure on the DEM, a UTM or latitude/longitude coordinate grid, live cursor coordinates (UTM, latitude/longitude, elevation), pan and zoom; the section shows the real ground profile.
- **Map export**: a framed map sheet (A4 or A3 at 300 dpi, standard scale such as 1:2,500) with coordinate labels, legend, table of proposed holes, scale bar and north arrow, as PNG; or the map with the proposed holes as a georeferenced GeoTIFF for QGIS, ArcGIS or Google Earth Pro.
- Arabic and English interface. Runs offline: no installation, no internet.

## Download and run

- **Any computer:** download [`dist/Drill_Hole_Planner.html`](dist/Drill_Hole_Planner.html) and open it in Chrome, Edge or Firefox.
- **Windows program:** download `Drill_Hole_Planner_2.6_Windows_x64.zip` from the [Releases](../../releases) page, unzip it and run `Drill Hole Planner.exe`.

## Method

The hanging-wall contact is a plane through the exposure with dip δ and dip direction α; the footwall contact is parallel to it at the true thickness t. Each hole is intersected with both planes in three dimensions. Key relations:

| Case | Relation |
| --- | --- |
| Inclined hole, pad Δh below the exposure | X_c = D cot δ + (D − Δh) cot i,  L = (D − Δh) / sin i |
| Vertical hole | X_c = D cot δ,  L = D − Δh,  β = 90° − δ |
| Hanging-wall / footwall hole | β = 180° − δ − i  /  β = δ − i (needs i < δ) |
| Core intercept | l_c = t / sin β |
| Core window | earliest entry and latest exit over δ ± Δδ, widened by halo / sin β and the margin |

Coordinates: WGS 84 / UTM (Snyder 1987). Survey every hole after drilling and recompute.

## Repository layout

| Path | Content |
| --- | --- |
| `src/dhcore.js` | calculation core (geometry, coordinates, core window, costs) |
| `src/xlsx.js` | Excel (.xlsx) writer, no dependencies |
| `src/dem.js` | DEM readers, coordinate systems and the working grid |
| `src/terrain.js` | holes on terrain and the best-pad search |
| `src/struct.js` | Oriented core, stereonet, fracture sets, LAS gamma logs, intercepts, thin-plate surfaces, dip profiles, spacing, QA/QC |
| `src/plus.js` | Fisher mean, plane fitting, curved holes, Monte Carlo, drainage, tracks, GIS readers, CSV/XLSX/DXF readers, per-hole field costs, DXF writer |
| `src/imagery.js` | image layers: TIFF/GeoTIFF reader, world files, KML/KMZ overlays, control-point fit, reprojection, GeoTIFF writer |
| `src/ui.js`, `src/ui.html` | interface |
| `dist/Drill_Hole_Planner.html` | the built program (one offline file) |
| `tests/` | automated checks: closed-form geometry (`test.js`), terrain and pad search (`test_terrain.js`), DEM readers against GDAL (`test_dem.js` with files in `tests/data`), image layers against GDAL (`test_imagery.js` with files in `tests/imgdata`), uncertainty, deviation, drainage, tracks and GIS readers (`test_plus.js` with files in `tests/plusdata`), table and DXF import (`test_io.js` with files in `tests/iodata`), fault-intersection targets (`test_xs.js`), structural tools and logs (`test_struct.js`), core geometry of 2.6 (`test_core26.js`), the corrections of 2.6.1: probabilities to the end of hole, survey arcs, pad volumes, gamma limits, finite lenses and fans, core-window warnings (`test_review.js`) |
| `docs/Sample_DEM_demo_terrain_UTM36N.tif` | sample DEM at the example exposure (27.1020 N, 33.2550 E, 650 m) |
| `docs/Sample_satellite_demo_UTM36N.tif`, `docs/Sample_geological_map_demo.*`, `docs/Sample_geological_map_scan_no_georef.jpg` | synthetic satellite image and geological map of the same area (GeoTIFF; PNG + world file + .prj; and an ungeoreferenced scan for trying the control-point tool, corner coordinates printed on it) |
| `desktop/` | Windows desktop build (Electron) |
| `paper/` | script and results of the verification and sensitivity analysis in the paper |
| `fonts/` | Archivo and Noto Sans Arabic (SIL Open Font License) |

## Build and test

Requires [Node.js](https://nodejs.org) 18 or later.

```
npm test          # run all checks
npm run build     # rebuild dist/Drill_Hole_Planner.html from src/
npm run paper     # reproduce the paper's tables (CSV files in paper/)
node paper/xs_lens.js      # lens-direction and fan-of-three analysis (J, K)
node paper/fan_planar.js   # fan from one pad vs one pad per hole (L)
npm install && npm run desktop   # build the Windows program in desktop/out/
```

## Citation

If you use this software, please cite it (see `CITATION.cff`):

Azab, I., 2026. Drill Hole Planner, version 2.6.1 [software]. Zenodo. https://doi.org/10.5281/zenodo.25094635

The method is described in: Azab, I. Drill Hole Planner: an offline tool for siting vertical or inclined exploration holes from trench exposures in rugged terrain and confining core drilling to the mineralized window (submitted).

## Licence

MIT, see [LICENSE](LICENSE). Fonts: SIL Open Font License 1.1.

## Author

Islam Azab, Nuclear Materials Authority, Cairo, Egypt. ORCID [0000-0002-9570-7652](https://orcid.org/0000-0002-9570-7652)
