/* Drill Hole Planner: holes on real terrain and the best-pad search. Needs dhcore.js (DH) and dem.js (DEM).
   Grid g: working grid from DEM.buildWorkingGrid or DEM.demoGrid (local metres, absolute elevations); z0: exposure elevation. */
(function (root) {
'use strict';
const DH = root.DH || (typeof require !== 'undefined' ? require('./dhcore.js') : null);
const DEM = root.DEM || (typeof require !== 'undefined' ? require('./dem.js') : null);
const R = Math.PI / 180;
const angDiff = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);

function dirs(P) {
  const dd = P.dd * R; return { dh: [Math.sin(dd), Math.cos(dd)], sk: [-Math.cos(dd), Math.sin(dd)] };
}
function holeDir(P) {
  if (P.vertical) return [0, 0, -1];
  const A = P.az * R, i = P.inc * R; return [Math.sin(A) * Math.cos(i), Math.cos(A) * Math.cos(i), -Math.sin(i)];
}
function targetOf(P, D, off) {
  if (P.xs) return DH.xsTarget(P.xs, D, off);
  if (P.profs || P.cf) return DH.contactGeom(P).target(D, off);
  const { dh, sk } = dirs(P), xT = D / Math.tan(P.dip * R);
  return [xT * dh[0] + off * sk[0], xT * dh[1] + off * sk[1], -D];
}

/* The collar is where the hole line, traced up from the target, first meets the ground. */
function collarOnGround(g, z0, T, h) {
  const ground = (x, y) => DEM.zAt(g, x, y) - z0, at = s => [T[0] - s * h[0], T[1] - s * h[1], T[2] - s * h[2]];
  let s = 0, p = at(0), f0 = p[2] - ground(p[0], p[1]);
  if (!Number.isFinite(f0)) return { err: 'demOut' };
  if (f0 >= 0) return { err: 'targetAboveGround' };
  const ds = Math.max(g.dx / 3, 0.2);
  for (let k = 0; k < 200000; k++) {
    const s1 = s + ds, p1 = at(s1), f1 = p1[2] - ground(p1[0], p1[1]);
    if (!Number.isFinite(f1)) return { err: 'demOut' };
    if (f1 >= 0) { let a = s, b = s1; for (let it = 0; it < 50; it++) { const m = (a + b) / 2, q = at(m); if (q[2] - ground(q[0], q[1]) >= 0) b = m; else a = m; } const C = at(b); return { C, s: b }; }
    s = s1; if (s > 20000) break;
  }
  return { err: 'demOut' };
}

/* A hole with the chosen direction (inclined or vertical), collared where it meets the terrain. */
function planOnTerrain(P, H, g, z0, padSize) {
  const T = targetOf(P, +H.D, +H.off || 0), h = holeDir(P), c = collarOnGround(g, z0, T, h);
  if (c.err) return { name: H.name, ok: false, err: c.err, errv: {}, warn: [] };
  const r = DH.plan({ ...P, pm: 'fix' }, { name: H.name, D: +H.D, off: +H.off || 0, x: c.C[0], y: c.C[1], pz: z0 + c.C[2] });
  if (r.ok && !P.vertical && P.azMode === 'fw' && !r.fwSide) return { name: H.name, ok: false, err: 'fwSteep', errv: {}, warn: [] };
  if (r.ok) { r.pad = DEM.padStats(g, c.C[0], c.C[1], padSize || 20); r.terrain = true; }
  return r;
}

/* Best pad: search candidate pad centres, level each pad to its mean elevation, keep those that meet the limits,
   rank by drilling cost + earthwork cost.
   o: {padSize, maxSlope, radius, shift (± m along strike), incMin, incMax, azDev, betaMin, allowFW, earthCost, depthTol, maxCand, keep} */
function bestPads(P, H, g, z0, o = {}) {
  const padSize = o.padSize || 20, maxSlope = o.maxSlope ?? 10, radius = o.radius || 250, shift = o.shift ?? 25;
  const incMin = o.incMin ?? 45, incMax = o.incMax ?? 85, azDev = o.azDev ?? 30, betaMin = o.betaMin ?? 30, tol = o.depthTol ?? 2;
  const earth = +o.earthCost || 0, maxCand = o.maxCand || 25000, keep = o.keep || 5;
  const D = +H.D, off = +H.off || 0, { dh, sk } = dirs(P), tanD = Math.tan(P.dip * R);
  const cands = [];
  if (P.vertical && !P.xs) { // collars must lie on the strip where a vertical hole cuts the hanging wall at D ± tol
    const u0 = (D - tol) / tanD, u1 = (D + tol) / tanD, du = Math.max(Math.min(g.dx, (u1 - u0) / 4), 0.25), dv = Math.max(g.dx, (2 * shift + 1) / 400, 1);
    for (let u = u0; u <= u1 + 1e-9; u += du) for (let v = off - shift; v <= off + shift + 1e-9; v += dv) cands.push([u * dh[0] + v * sk[0], u * dh[1] + v * sk[1]]);
  } else {
    const T = targetOf(P, D, off), step = Math.max(g.dx, Math.sqrt(Math.PI * radius * radius / maxCand));
    for (let y = -radius; y <= radius; y += step) for (let x = -radius; x <= radius; x += step) if (x * x + y * y <= radius * radius) cands.push([T[0] + x, T[1] + y]);
  }
  const N = cands.length, xs = new Float32Array(N), ys = new Float32Array(N), cost = new Float32Array(N).fill(NaN), code = new Uint8Array(N);
  // codes: 0 ok, 1 outside DEM, 2 pad slope, 3 hole cannot reach, 4 inclination, 5 azimuth, 6 intersection angle, 7 footwall side, 8 depth off target,
  //        9 drainage channel / licence / exclusion zone, 10 beyond the rig (depth, inclination)
  const ok = [];
  for (let k = 0; k < N; k++) {
    const [x, y] = cands[k]; xs[k] = x; ys[k] = y;
    if (o.siteOk && !o.siteOk(x, y)) { code[k] = 9; continue; }
    const pad = DEM.padStats(g, x, y, padSize); if (!pad) { code[k] = 1; continue; }
    if (pad.slope > maxSlope) { code[k] = 2; continue; }
    let r;
    if (P.vertical && !P.xs) {
      r = DH.plan({ ...P, pm: 'fix' }, { name: H.name, x, y, pz: pad.z });
      if (!r.ok) { code[k] = 3; continue; }
      if (Math.abs(r.D - D) > tol + 1e-6) { code[k] = 8; continue; }
    } else {
      const v = x * sk[0] + y * sk[1], vt = P.xs ? off : Math.min(off + shift, Math.max(off - shift, v));
      r = DH.plan({ ...P, pm: 'fix' }, { name: H.name, D, off: vt, x, y, pz: pad.z });
      if (!r.ok) { code[k] = 3; continue; }
      if (r.inc < incMin - 1e-9 || r.inc > incMax + 1e-9) { code[k] = 4; continue; }
      if (P.xs) {   // intersection target: the azimuth is judged against the balanced direction, the angle against the line and both faults
        if (angDiff(r.azG, P.az) > azDev) { code[k] = 5; continue; }
        if (r.beta < betaMin || r.xs.gamma < (o.gammaMin ?? 45) || r.xs.betaB < 15) { code[k] = 6; continue; }
      } else {
      if (r.fwSide && !o.allowFW) { code[k] = 7; continue; }
      if (angDiff(r.azG, r.fwSide ? P.dd : P.dd + 180) > azDev) { code[k] = 5; continue; }
      if (r.beta < betaMin) { code[k] = 6; continue; }
      }
    }
    if (o.rigOk && !o.rigOk(r)) { code[k] = 10; continue; }
    const ew = earth * Math.max(pad.cut, pad.fill), c = r.cost + ew;
    cost[k] = c; r.pad = pad; r.earthCost = ew; r.totalCost = c; r.terrain = true; r.candidate = k;
    ok.push(r);
  }
  ok.sort((a, b) => a.totalCost - b.totalCost || a.eoh - b.eoh);
  const top = [];
  for (const r of ok) { if (top.every(t => Math.hypot(t.C[0] - r.C[0], t.C[1] - r.C[1]) >= padSize)) top.push(r); if (top.length >= keep) break; }
  const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; for (let k = 0; k < N; k++) counts[code[k]]++;
  return { best: top[0] || null, top, n: N, nOk: ok.length, counts, xs, ys, cost, code, padSize };
}

/* elevation profile along a line through (cx, cy) in direction (ux, uy), from u0 to u1 */
function profile(g, z0, cx, cy, ux, uy, u0, u1, n) {
  const out = []; for (let k = 0; k <= n; k++) { const u = u0 + (u1 - u0) * k / n, z = DEM.zAt(g, cx + u * ux, cy + u * uy); out.push([u, Number.isFinite(z) ? z - z0 : NaN]); } return out;
}

const api = { planOnTerrain, bestPads, collarOnGround, profile, targetOf, holeDir };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TERRAIN = api;
})(this);
