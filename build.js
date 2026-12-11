// Builds dist/Drill_Hole_Planner.html: one offline file with the core, the Excel writer, the interface and the fonts.
const fs = require('fs'), path = require('path');
const r = p => fs.readFileSync(path.join(__dirname, p));
const b64 = p => r(p).toString('base64');
const fonts =
  `@font-face{font-family:Archivo;font-style:normal;font-display:swap;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${b64('fonts/archivo-latin-wdth-normal.woff2')}) format('woff2')}\n` +
  `@font-face{font-family:'Noto Sans Arabic';font-style:normal;font-display:swap;font-weight:100 900;src:url(data:font/woff2;base64,${b64('fonts/noto-sans-arabic-arabic-wght-normal.woff2')}) format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FEFC}\n`;
let html = r('src/ui.html').toString();
const put = (mark, text) => { const i = html.indexOf(mark); if (i < 0) throw new Error('missing ' + mark); html = html.slice(0, i) + text + html.slice(i + mark.length); };
put('/*FONTS*/', fonts);
put('/*CORE*/', r('src/dhcore.js').toString());
put('/*XLSX*/', r('src/xlsx.js').toString());
put('/*DEM*/', r('src/dem.js').toString());
put('/*TERRAIN*/', r('src/terrain.js').toString());
put('/*IMAGERY*/', r('src/imagery.js').toString());
put('/*PLUS*/', r('src/plus.js').toString());
put('/*STRUCT*/', r('src/struct.js').toString());
put('/*UI*/', r('src/ui.js').toString());
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist/Drill_Hole_Planner.html'), html);
console.log('dist/Drill_Hole_Planner.html', Math.round(html.length / 1024), 'kB');
