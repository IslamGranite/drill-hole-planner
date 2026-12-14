# Changelog

## 2.6.1 (2026-12-12)
Corrections after peer review. Each one is covered by `tests/test_review.js` (33 checks).

- **Chance of a hit is now measured to the end of the hole (EOH).** Before, "hit" counted a crossing below the planned EOH, so a hole that stopped 5 m above the zone could show 100%. The Monte Carlo now reports three figures, each named in the interface, report and exports: first contact before EOH, zone crossed before EOH, and zone with its haloes inside the core window. The chance of crossing if the hole were deepened is shown only as a diagnostic. After the core window is sized, all three figures are recomputed for the final windows and end of hole, and every table, report and export shows these final values.
- **Pierce-point ellipse.** It is now built from the full covariance, with the axes along the eigenvectors, and the share of pierce points inside it is reported.
- **Survey paths between stations.** Positions, directions and contact crossings now lie on the minimum-curvature arc, not on the chord. The core axis for oriented core uses the arc direction.
- **Pad cut and fill.** Cut and fill use trapezoidal area weights on a lattice of at least 21 × 21 nodes. A 20 m pad on a 10% slope gives the exact 100 m³ at any DEM cell size; v2.6.0 gave up to three times that on coarse DEMs.
- **Gamma logs.**
  - Readings with a dead-time loss nτ ≥ 0.5, or above the probe's maximum count rate, are marked invalid and break intercepts.
  - Only count-rate curves (cps) are converted. A curve whose declared unit is not a count rate (API, GAPI, dose rate, concentration) is never converted; only a curve with a missing or unreadable unit can be confirmed as cps. A curve can be chosen from the log row.
  - Depths in feet are converted to metres.
  - Grades from assays and from eU are never ranked together; contacts copied from a cut-off are marked "pick".
- **Finite lens targets.**
  - The lens is now a cylinder of radius r and length L on the intersection line, not the infinite line.
  - Simulated holes are curved, and nearly parallel fault pairs count as misses.
  - New `lensFanMC`: a fan shares one geological realization per trial, one collar error per pad and one deviation per hole.
- **Core-window warnings.** The plan warns (`dipPar`, `dipPast`) when, inside the dip range, the hole turns parallel to the zone or the contact passes the collar. In those cases no three-dip window covers every dip.
- **Paper scripts.**
  - `xs_lens.js` rewritten for finite lenses, with Wilson intervals and a sensitivity to lens position.
  - `fan_planar.js` writes the fan cost components and the break-even (`L2_fan_cost_components.csv`).
  - New `core_window_check.js` sweeps the whole dip range (`M_core_window_full_dip_sweep.csv`).
  - `npm run paper` regenerates every table except the DEM tables, which `npm run paper:dem` regenerates.
- Desktop build licence set to MIT (was UNLICENSED); the program's licence is placed next to the executable as `LICENSE_Drill_Hole_Planner.txt`.

## 2.6.0 (2026-12-09)
Structurally controlled mineralisation:
- Target kinds besides two faults:
  - Ore shoot from the slip vector (slickenline rake and sense). The shoot plunges at right angles to the slip inside the fault, and each trench reports whether the fault opens or closes there (dilational jogs).
  - Fold hinge (axis from the two limbs).
  - Breccia pipe / stockwork cylinder around a plunging axis. The core window covers the whole chord.
- Dip that changes with depth (listric profiles), entered as a dip-depth table or derived from oriented core.
- Cross-fault offset: the block beyond the cross-fault moves by throw and heave. Targets move with it, and holes that cross the cross-fault before the target get a warning.
- Short and en-echelon veins: parallel zones can have a centre along strike and a length. A generator fills a vein set (count, spacing, thickness, en-echelon step, length).
- Target surface (granite cupola roof, unconformity, contact): thin-plate spline through contact points, the exposure and drilled intercepts. Leave-one-out uncertainty widens the core window. A grid of holes can be planned on the surface.

Data and analysis:
- Oriented core (alpha/beta, bottom- or top-of-hole reference). Planes are computed from the surveyed hole path, Fisher means are given per set, and a set can be used as the main structure or the second fault.
- Stereonet (equal-area, lower hemisphere) showing field readings, trenches, oriented core, pole density and k-means fracture sets, the planes, the target line and the hole directions.
- Gamma logs (LAS 2.0): dead-time correction, background, K factor to eU. Significant intercepts come from logs and assays (cut-off, minimum length, maximum internal waste), with true thickness. The best intercept can be copied to the drilled holes.
- Long section with grade × true-thickness contours and the trend of the higher values.
- 3D view (offline canvas): terrain, structure planes, target surface, cross-fault, target line or pipe, planned and drilled holes, core windows.
- QA/QC: standards (z-score control chart, bias), blanks against a limit, duplicates (HARD).
- Spacing study: chance of finding a lens of given size against grid spacing and cost.
- Paper scripts: `paper/xs_lens.js` (hole direction and fans against lens targets) and `paper/fan_planar.js` (fan from one pad against one pad per hole on a planar vein).
- Suggested next holes: a heuristic score from the gap to existing pierce points, prior weight and cost.

Outputs:
- Programme report (HTML, print to PDF) with map, sections, stereonet, holes, intercepts, schedule, QA/QC and warnings.
- GeoJSON and Shapefile (collars and traces, UTM with .prj).
- Excel sheets for intercepts, oriented core, QA/QC and contact points.
- Field mode for phones: distance and bearing to the planned collar from GPS, and records the drilled collar.
- Import wizard: oriented core, QA/QC samples and contact points.

Tests: 29 checks of the structural tools (oriented-core round trips and hand-worked cases, stereonet, k-means, LAS, eU, intercepts, thin-plate spline, dip profiles, spacing, QA/QC). 18 checks of the new core geometry (listric, cross-fault, short veins, shoots, jogs, pipes).

## 2.5.0 (2026-12-08)
- Target at a fault intersection: for repeated, discontinuous lenses where the main fault meets a second fault. The program computes the intersection line (plunge, trend, pitch in the main fault, angle between the faults) from the two faults and a point on the second one, and puts each hole's target on that line at its depth. The offset moves a target across the line inside the main fault, for side holes and fans.
- Balanced hole direction: the drillable azimuth and inclination that best keep ≥ 60° to the line, ≥ 45° to the main fault and ≥ 30° to the second fault (grid search at 1°, within the inclination limits of the rig and the best-pad search).
- The core window covers the part of the hole within the lens half-width of the line (closed-form cylinder intersection) as well as the main-fault window. The detail card shows the three angles and the closest approach to the line.
- Uncertainty: possible error of the line direction from the dip and dip-direction uncertainties of both faults (81 combinations). Monte Carlo chance that the hole passes through the lens.
- Buttons: add three targets down the plunge at 0.75 × lens length; add side holes ±1.5 half-widths (a fan from the same pad with fixed pads).
- The line is drawn on the map (with the trace of the second fault), the section and the long section. It is written to the mining DXF (layer INTERSECTION_LINE), and Excel gets a sheet for it.
- Works with the slope, pad, fixed-pad, DEM-surface and best-pad modes.
- Tests: 21 checks of the intersection geometry against independent values (numpy), brute-force closest approach and the Monte Carlo behaviour.

## 2.4.0 (2026-12-08)
- Desktop-style workspace: menu bar (File, Import, Export, Data, Planning, Analysis, View, Help) with keyboard shortcuts, toolbar, project tree with counts, one input panel at a time, map/section in the centre, hole details on the side, data table at the bottom; panels resize and hide; status bar with zone, coordinates and totals. Works in Arabic (right-to-left) and English.
- Data table for planned holes, trenches, parallel zones, drilled holes, down-hole surveys and assays: edit in cells, paste blocks from Excel (a copied header row is skipped), add or delete rows, export CSV, results tab.
- Import wizard for CSV, TXT, TSV and Excel .xlsx: sheet choice, header row, column mapping guessed from English and Arabic column names and remembered, append or replace, UTM or longitude/latitude, semicolon files with decimal commas, Windows-1256 Arabic text. Targets: planned holes (with pads switches to fixed-pad mode), trenches, zones, drilled-hole collars, surveys, assays, and intercepts taken from an interval (lithology) log by a code.
- Assays: length-weighted mean over each logged intercept, shown in the drilled-hole table, the long section and Excel (new Surveys and Assays sheets).
- DXF as a GIS layer (LINE, LWPOLYLINE, POLYLINE/VERTEX, POINT, TEXT/MTEXT, CIRCLE, with layer names); closed polylines can serve as licence or exclusion polygons.
- Projects: new-project wizard (coordinates, elevation from the DEM, structure; choose what to keep from the current project), Save as, recent projects (last eight, stored in the browser with their DEM, images and layers).
- Down-hole surveys move from free text to a table; old project files are converted on opening.
- Desktop app: native menu hidden (Alt shows it) and routed to the same actions.
- Fix: empty numeric cells were written as the text "null" in some Excel sheets.
- Tests: 21 checks of the new readers against files written by openpyxl and ezdxf.

## 2.3.0 (2026-12-08)
- Monte Carlo probability per hole (dip, dip direction, thickness, collar position and elevation, hole deviation; ± values taken as 2σ): probability of intersection before the end of hole, probability that the zone and halo fall in the core window, 80/90/95% pierce-point scatter, optional core window sized from the simulation. Seeded, so results are repeatable.
- Hole deviation: lift and azimuth drift per 100 m, minimum-curvature paths, collar aimed so the curving hole hits the target; core windows recomputed along the curved path.
- Fisher mean and α95 of several dip readings with suggested uncertainties.
- Several trenches along strike: position, dip and dip direction interpolated along strike for each hole (all rig-position modes, including the best-pad search).
- Parallel zones (offset and thickness) with their own core windows; merged windows; drilling log shows each zone.
- Drilled holes with down-hole surveys and logged contacts: predicted vs logged intercepts, refit of dip, dip direction and thickness through the exposure, trenches and intercepts, suggested dip uncertainty, one-click update of the plan.
- Long section in the plane of the structure: planned and drilled pierce points, probability ellipses, pierce-spacing grid, ore-shoot rake; generator accepts along-strike ranges such as -100:100:50.
- Field: rig depth and inclination limits (also in the pad search), casing through overburden, water-table warning for percussion, HQ→NQ change, gamma logging with calibration core every n-th hole, sampling and QA/QC with assay costs, rig days, mobilisation, stop-depth (contingency) rule.
- Drainage channels from the DEM (priority-flood filling, D8 accumulation, distance buffer): pads in flood channels rejected or flagged.
- Access tracks: least-cost paths over the DEM from an access point under a grade limit, avoiding exclusion zones; track length and cost.
- GIS layers: shapefile (+dbf, prj), KML/KMZ, GeoJSON, CSV points; points coloured by a value; licence and exclusion polygons constrain the pad search.
- Driller instruction sheets (print or HTML) and an export for mining software: collar, survey, from–to and target tables plus a 3D DXF.
- Excel: "Probability and field" and "Drilled holes" sheets, campaign totals. Map export legend extended.
- Tests: 39 new checks (Fisher mean, plane fits, strike interpolation, curved paths against circular arcs, aiming, Monte Carlo against the deterministic window, multi-zone windows, drainage, tracks, polygons, shapefile/GeoJSON/KML/CSV readers against pyshp, extras, DXF read back by ezdxf).

## 2.2.0 (2026-12-08)
- Satellite images and geological maps as map layers: GeoTIFF (RGB, RGBA, palette, grey, multiband 8/16/32-bit integer or float with a chosen band combination; strips or tiles; pixel or band interleave; none, LZW, Deflate, PackBits or JPEG compression), JPEG/PNG/GIF/WebP/BMP with a world file and .prj, Google Earth ground overlays (KML/KMZ, LatLonBox with rotation or gx:LatLonQuad).
- Control-point georeferencing of scanned maps: click points on the image, type their coordinates (UTM, latitude/longitude or Egyptian belts); two points give a similarity, three or more an affine fit with residuals and RMS error.
- Layers reprojected to the exposure's UTM zone, reordered, hidden, made transparent; stored in the browser and in the project file.
- Map: pan and zoom, UTM or latitude/longitude grid, cursor coordinates (UTM, latitude/longitude, elevation), hillshade blended over images, fit to holes or images.
- Map export: framed PNG map sheet (A4/A3 landscape or A4 portrait, 300 dpi, standard scale) with coordinate labels, legend, table of proposed holes, scale bar and north arrow; georeferenced GeoTIFF (WGS 84 / UTM) of the map with the proposed holes.
- Guide to the dip uncertainty at depth for structures in granite (dykes, brittle faults and veins, shear zones, intersections), with one-click values and notes on measuring dip in trenches.
- Sample satellite image and geological map (georeferenced and as a scan) for the demo terrain.
- Tests against GDAL 3.12: 47 imagery checks (readers, world files, .prj, KMZ, control points, reprojection, GeoTIFF writer).

## 2.1.0 (2026-12-07)
- Digital elevation models: GeoTIFF (none, LZW, Deflate, PackBits; predictors 1–3; 8–64-bit integer or float; strips or tiles; BigTIFF; NoData), ESRI ASCII grid, and X Y Z points (regular or scattered).
- Coordinate systems: WGS 84 / UTM (any zone), WGS 84 latitude/longitude, Egypt 1907 Red, Purple, Extended Purple and Blue belts (EPSG 22991–22994, Molodensky–Badekas datum shift), or the exposure's own grid. Transverse Mercator by the Krüger series (Karney 2011).
- New rig positions: collar where the hole meets the DEM surface, and a best-pad search ranked by drilling plus earthwork cost under limits on pad slope, inclination, azimuth, intersection angle and footwall side.
- Map view with hillshade, contours, outcrop trace of the contacts, holes and feasible pads; section with the real ground profile; click the map to place a surveyed pad.
- Pad slope and cut/fill per hole; Excel "Pad candidates" sheet; KML and GPX export.
- Tests against GDAL 3.12 (36 checks on 19 files), PROJ 9 (coordinates within 0.4 mm) and closed-form geometry.

## 2.0.0 (2026-12-06)
- Stand-alone Drill Hole Planner (separated from Uranium Field Tools).
- Vertical-only drilling; footwall-side holes.
- Rig pad at any elevation; target depth below the exposure, below the pad, or as an elevation.
- Percussion + core window with alteration halo, safety margin and dip uncertainty; costs.
- "Test several depths" generator with sections along strike.
- Excel export, project save/open, Arabic and English interface, Windows desktop build.
