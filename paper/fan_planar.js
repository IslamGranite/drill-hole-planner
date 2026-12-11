// Is a fan from one pad suitable for the planar case study (Section 6.1)? Compare with one pad per hole.
const DH = require('../src/dhcore.js'), fs = require('fs');
const base = { dip: 70, dd: 120, t: 1, z0: 650, haloHW: 1.5, haloFW: 1, dDip: 3, margin: 1.5, tail: 5, method: 'hybrid', cPerc: 45, cCore: 140, cHole: 1500, zones: [], vertical: false, az: 300, inc: 60 };
const dd = 120 * Math.PI / 180, dh = [Math.sin(dd), Math.cos(dd)];
const depths = [85, 110, 135, 160];                          // below the exposure = 25, 50, 75, 100 m below the 590 m pad
const B = fs.readFileSync(__dirname + '/B_case_study.csv', 'utf8').trim().split('\n').map(l => l.split(','));
const rows = [];
for (const padAt of [68.9042, 92.4373]) {                     // fan pad at the collar of the 50 m or the 75 m hole of the case study
  for (const D of depths) {
    const r = DH.plan(Object.assign({}, base, { pm: 'fix' }), { name: 'F', D, off: 0, x: padAt * dh[0], y: padAt * dh[1], pz: 590 });
    rows.push({ layout: `fan from pad ${padAt.toFixed(1)} m down dip`, D, ok: r.ok, inc: r.ok ? +r.inc.toFixed(1) : '', beta: r.ok ? +r.beta.toFixed(1) : '', intercept: r.ok ? +r.lc.toFixed(2) : '',
      eoh: r.ok ? +r.eoh.toFixed(1) : '', coreFrom: r.ok ? +r.coreFrom.toFixed(2) : '', coreTo: r.ok ? +r.coreTo.toFixed(2) : '', collarX: padAt, core: r.ok ? +(r.coreTo - r.coreFrom).toFixed(1) : '', cost: r.ok ? Math.round(r.cost) : '', warn: r.ok ? r.warn.map(w => w.k).join(' ') : r.err });
  }
}
for (const b of B.slice(1).filter(b => b[0] === 'inclined 60'))
  rows.push({ layout: 'one pad per hole (case study)', D: +b[2], ok: true, inc: 60, beta: +b[5], intercept: +(+b[6]).toFixed(2), eoh: +(+b[9]).toFixed(1), coreFrom: +(+b[7]).toFixed(2), coreTo: +(+b[8]).toFixed(2), collarX: +(+b[3]).toFixed(2), core: +(+b[11]).toFixed(1), cost: Math.round(+b[12]), warn: '' });
console.table(rows);
const keys = Object.keys(rows[0]);
fs.writeFileSync(__dirname + '/L_fan_planar.csv', keys.join(',') + '\n' + rows.map(r => keys.map(k => String(r[k]).includes(',') ? '"' + r[k] + '"' : r[k]).join(',')).join('\n') + '\n');
const tot = {}; for (const r of rows) { tot[r.layout] = tot[r.layout] || { eoh: 0, core: 0, cost: 0 }; tot[r.layout].eoh += +r.eoh || 0; tot[r.layout].core += +r.core || 0; tot[r.layout].cost += +r.cost || 0; }
console.log(tot);
