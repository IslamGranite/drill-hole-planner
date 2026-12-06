# Drill Hole Planner

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24909008.svg)](https://doi.org/10.5281/zenodo.24909008)

Offline planning of exploration drill holes from a trench exposure of a thin, dipping mineralized structure.

[العربية](README.ar.md)

![Drill Hole Planner](docs/screenshot.jpg)

## What it does

- **Sites the collar** of a vertical or inclined hole for a rig on the exposure's ground surface (any slope), on a pad at its own elevation (for example a wadi below a ridge exposure), or at a surveyed pad position.
- **Target depth** can be entered below the exposure, below the rig pad, or as a target elevation.
- **Vertical holes only** mode for rigs that cannot drill angled holes; footwall-side holes for inaccessible hanging walls (they must be flatter than the dip).
- **Percussion + core window**: percussion drilling to just above the alteration halo, core through the halo, the mineralized zone and the halo beyond, with a safety margin and a stated dip uncertainty (± degrees).
- **Outputs** collar coordinates (UTM and latitude/longitude), azimuth and inclination, intersection angle, core intercept, the expected drilling log, metres of percussion and core, and costs, with warnings for poor geometry.
- **Exports to Excel** (summary, holes, drilling log, warnings), saves and opens projects, prints and saves PDF.
- Arabic and English interface. Runs offline: no installation, no internet.

## Download and run

- **Any computer:** download [`dist/Drill_Hole_Planner.html`](dist/Drill_Hole_Planner.html) and open it in Chrome, Edge or Firefox.
- **Windows program:** download `Drill_Hole_Planner_2_Windows_x64.zip` from the [Releases](../../releases) page, unzip it and run `Drill Hole Planner.exe`.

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
| `src/ui.js`, `src/ui.html` | interface |
| `dist/Drill_Hole_Planner.html` | the built program (one offline file) |
| `tests/test.js` | automated checks against closed-form solutions |
| `desktop/` | Windows desktop build (Electron) |
| `paper/` | script and results of the verification and sensitivity analysis in the paper |
| `fonts/` | Archivo and Noto Sans Arabic (SIL Open Font License) |

## Build and test

Requires [Node.js](https://nodejs.org) 18 or later.

```
npm test          # run the checks
npm run build     # rebuild dist/Drill_Hole_Planner.html from src/
npm run paper     # reproduce the paper's tables (CSV files in paper/)
npm install && npm run desktop   # build the Windows program in desktop/out/
```

## Citation

If you use this software, please cite it (see `CITATION.cff`):

Azab, I., 2026. Drill Hole Planner, version 2.0.1 [software]. Zenodo. https://doi.org/10.5281/zenodo.24909008

The method is described in: Azab, I. Drill Hole Planner: an offline tool for siting vertical or inclined exploration holes from trench exposures in rugged terrain and confining core drilling to the mineralized window (submitted).

## Licence

MIT, see [LICENSE](LICENSE). Fonts: SIL Open Font License 1.1.

## Author

Islam Azab, Nuclear Materials Authority, Cairo, Egypt. ORCID [0000-0002-9570-7652](https://orcid.org/0000-0002-9570-7652)
