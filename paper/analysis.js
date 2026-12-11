const DH = require(require('path').join(__dirname, '../src/dhcore.js'));
const fs = require('fs'), out = './';
const R = Math.PI/180, csv = (f, rows) => { const k = Object.keys(rows[0]); fs.writeFileSync(out+f, [k.join(','), ...rows.map(r => k.map(x => typeof r[x]==='number' ? +r[x].toFixed(4) : r[x]).join(','))].join('\n')+'\n'); };
const base = {dip:55, dd:120, t:1, vertical:false, inc:60, az:300, azMode:'hw', pm:'slope', g:0, z0:0, haloHW:0, haloFW:0, dDip:0, margin:0, tail:0, tailMethod:'perc', method:'hybrid', cPerc:0, cCore:0, cHole:0};
// A. verification against closed forms
const V = []; const add = (cs, q, got, exp) => V.push({case:cs, quantity:q, program:got, closed_form:exp, abs_diff:Math.abs(got-exp)});
for (const D of [15,30,50]) { const r = DH.plan(base,{D}); add(`HW inclined, level, D=${D}`, 'collar distance Xc (m)', r.xc, D/Math.tan(55*R)+D/Math.tan(60*R)); add(`HW inclined, level, D=${D}`, 'length to HW contact (m)', r.sHW, D/Math.sin(60*R)); }
let r = DH.plan(base,{D:50}); add('HW inclined, D=50', 'beta (deg)', r.beta, 180-55-60); add('HW inclined, D=50', 'core intercept lc (m)', r.lc, 1/Math.sin(65*R));
r = DH.plan({...base, pm:'pad'},{D:50, pz:-20}); add('pad 20 m below exposure, D=50', 'collar distance Xc (m)', r.xc, 50/Math.tan(55*R)+30/Math.tan(60*R)); add('pad 20 m below exposure, D=50', 'length (m)', r.sHW, 30/Math.sin(60*R));
r = DH.plan({...base, dip:80, inc:50, az:120, azMode:'fw'},{D:40}); add('footwall hole, dip 80, i 50', 'beta (deg)', r.beta, 80-50);
const Vt = {...base, vertical:true};
r = DH.plan(Vt,{D:50}); add('vertical, level, D=50','collar distance (m)', r.xc, 50/Math.tan(55*R)); add('vertical, level, D=50','beta (deg)', r.beta, 35); add('vertical, level, D=50','core intercept lc (m)', r.lc, 1/Math.cos(55*R));
r = DH.plan({...Vt, pm:'pad'},{D:50, pz:-10}); add('vertical, pad 10 m below','length (m)', r.sHW, 40);
const ddr=120*R; r = DH.plan({...Vt, pm:'fix'},{x:20*Math.sin(ddr), y:20*Math.cos(ddr), pz:0}); add('vertical, surveyed pad 20 m down dip','cut depth (m)', r.D, 20*Math.tan(55*R));
r = DH.plan({...base, haloHW:2, haloFW:1, margin:1},{D:50}); const sb=Math.sin(65*R); add('core window, halo 2/1 m, margin 1 m','core from (m)', r.coreFrom, 50/Math.sin(60*R)-2/sb-1); add('core window, halo 2/1 m, margin 1 m','core to (m)', r.coreTo, 50/Math.sin(60*R)+1/sb+1/sb+1);
const u = DH.ll2utm(27.102,33.255,36), b = DH.utm2ll(u.E,u.N,36,false); add('UTM round trip (27.102 N, 33.255 E)','latitude error (deg)', Math.abs(b.lat-27.102), 0); add('UTM round trip (27.102 N, 33.255 E)','longitude error (deg)', Math.abs(b.lon-33.255), 0);
// rejection checks
const rej = [['FW side, i=60 > dip 55', DH.plan({...base, inc:60, az:120, azMode:'fw'},{D:40}).err], ['vertical from FW-side surveyed pad', DH.plan({...Vt, pm:'fix'},{x:-5*Math.sin(ddr), y:-5*Math.cos(ddr), pz:0}).err], ['target above pad (pad 60 m low, D=50)', DH.plan({...base, pm:'pad'},{D:50, pz:-60}).err]];
csv('A_verification.csv', V); fs.writeFileSync(out+'A_rejections.txt', rej.map(x=>x.join(': ')).join('\n')+'\n');
console.log('A max abs diff', Math.max(...V.map(v=>v.abs_diff)).toExponential(2)); rej.forEach(x=>console.log('  reject', x.join(' -> ')));

// B. case study: ridge exposure 650 m, wadi pad 590 m, depths below pad
const C = {dip:70, dd:120, t:1.0, inc:60, az:300, azMode:'hw', pm:'pad', g:0, z0:650, haloHW:1.5, haloFW:1.0, dDip:3, margin:1.5, tail:5, tailMethod:'perc', method:'hybrid', cPerc:45, cCore:140, cHole:1500};
const B = [];
for (const vert of [false, true]) for (const Dp of [25,50,75,100]) {
  const D = Dp + 60, r = DH.plan({...C, vertical:vert}, {D, pz:590});
  B.push({hole_type: vert?'vertical':'inclined 60', depth_below_pad:Dp, depth_below_exposure:D, collar_dist:r.xc, length_to_zone:r.entry, beta:r.beta, intercept:r.lc, core_from:r.coreFrom, core_to:r.coreTo, eoh:r.eoh, perc_m:r.percM, core_m:r.coreM, cost:r.cost, cost_all_core:r.costAllCore});
}
csv('B_case_study.csv', B);
const tot = t => { const s = B.filter(x=>x.hole_type===t); const S=k=>s.reduce((a,x)=>a+x[k],0); return {type:t, eoh:S('eoh'), core:S('core_m'), perc:S('perc_m'), cost:S('cost'), all:S('cost_all_core')}; };
[tot('inclined 60'), tot('vertical')].forEach(t => console.log('B', t.type, 'metres', t.eoh.toFixed(1), 'core', t.core.toFixed(1), `(${(100*t.core/t.eoh).toFixed(0)}%)`, 'cost', t.cost.toFixed(0), 'all-core', t.all.toFixed(0), 'saving', (100*(1-t.cost/t.all)).toFixed(0)+'%'));

// C. core window vs dip uncertainty, vertical vs inclined, dips 50..80, target 100 m below exposure, level ground
const Cs = [];
for (const dip of [50,60,70,80]) for (const vert of [false,true]) for (let dd=0; dd<=10; dd+=1) {
  const r = DH.plan({...base, dip, vertical:vert, inc:60, dDip:dd, haloHW:1.5, haloFW:1.0, margin:1.5, t:1}, {D:100});
  if (r.ok) Cs.push({dip, hole_type: vert?'vertical':'inclined 60 (HW)', dip_uncertainty:dd, beta:r.beta, intercept:r.lc, core_window:r.coreTo-r.coreFrom, lost_dips:r.lostDips.length});
}
csv('C_core_window_vs_dip_uncertainty.csv', Cs);
for (const dip of [50,70,80]) for (const ht of ['inclined 60 (HW)','vertical']) { const a=Cs.find(x=>x.dip===dip&&x.hole_type===ht&&x.dip_uncertainty===0), z=Cs.find(x=>x.dip===dip&&x.hole_type===ht&&x.dip_uncertainty===5); console.log('C', 'dip',dip, ht.padEnd(17), 'beta', a.beta.toFixed(0), 'window 0deg', a.core_window.toFixed(1), '±5deg', z.core_window.toFixed(1)); }

// D. saving vs true thickness and target depth (inclined 60, dip 70, ±3 deg) and vs cost ratio
const Ds = [];
for (const t of [0.5,1,2,3,5]) for (const D of [50,100,150,200]) for (const ratio of [2,3,4]) {
  const r = DH.plan({...base, dip:70, t, haloHW:1.5, haloFW:1.0, dDip:3, margin:1.5, tail:5, cPerc:45, cCore:45*ratio, cHole:0}, {D});
  Ds.push({true_thickness:t, depth_below_exposure:D, core_to_perc_cost_ratio:ratio, eoh:r.eoh, core_m:r.coreM, core_fraction:r.coreM/r.eoh, saving_frac:1-r.cost/r.costAllCore});
}
csv('D_saving_vs_thickness_depth.csv', Ds);
for (const t of [0.5,1,5]) { const x=Ds.filter(d=>d.true_thickness===t&&d.core_to_perc_cost_ratio===3); console.log('D t',t,'saving% at D=50..200', x.map(d=>(100*d.saving_frac).toFixed(0)).join(' / ')); }

// E. hole length vs pad drop, target 150 m below exposure, dip 70
const Es = [];
for (let dh=0; dh<=100; dh+=5) for (const vert of [false,true]) { const r = DH.plan({...base, dip:70, vertical:vert, pm:'pad', inc:60, haloHW:1.5, haloFW:1.0, dDip:3, margin:1.5, tail:5}, {D:150, pz:-dh}); Es.push({pad_drop:dh, hole_type:vert?'vertical':'inclined 60 (HW)', collar_dist:r.xc, length_to_zone:r.entry, eoh:r.eoh}); }
csv('E_length_vs_pad_drop.csv', Es);
console.log('E D=150: EOH at drop 0 / 60 / 100 m: inclined', [0,60,100].map(h=>Es.find(e=>e.pad_drop===h&&e.hole_type!=='vertical').eoh.toFixed(1)).join(' / '), '| vertical', [0,60,100].map(h=>Es.find(e=>e.pad_drop===h&&e.hole_type==='vertical').eoh.toFixed(1)).join(' / '));
