// Packages the desktop program (Windows x64 by default): npm run desktop
import { packager } from '@electron/packager';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), app = path.join(here, 'app');
fs.mkdirSync(app, { recursive: true });
for (const f of ['main.js', 'package.json', 'icon.png', 'icon.ico']) fs.copyFileSync(path.join(here, f), path.join(app, f));
fs.copyFileSync(path.join(here, '..', 'LICENSE'), path.join(app, 'LICENSE'));
fs.copyFileSync(path.join(here, '..', 'dist', 'Drill_Hole_Planner.html'), path.join(app, 'index.html'));
const platform = process.argv[2] || 'win32';
const out = await packager({ dir: app, out: path.join(here, 'out'), name: 'Drill Hole Planner', platform, arch: 'x64', electronVersion: '36.9.5', icon: path.join(here, 'icon.ico'), overwrite: true, asar: true });
// the program's own licence next to the executable (the LICENSE file that Electron puts there is Electron's)
for (const d of out) fs.copyFileSync(path.join(here, '..', 'LICENSE'), path.join(d, 'LICENSE_Drill_Hole_Planner.txt'));
console.log(out);
