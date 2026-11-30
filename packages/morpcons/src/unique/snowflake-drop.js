/** @mc-source  Snow → Drop — the snowflake's branches melt away and its three arms bend round into the outline of a water drop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polar, poly } from '../shapes.js';

const open = (pts) => blob(pts, { closed: false });
const C = [12, 12];
const ARM = 9;

// Drop outline as a dense polyline: from the tip, down the right shoulder, round the belly, up the left shoulder.
const TIP = [12, 3];
const BELLY = [12, 14.6, 6.3];
function dropOutline() {
  const dist = BELLY[1] - TIP[1];
  const t = Math.acos(BELLY[2] / dist); // angle between belly→tip and belly→tangent point
  const a0 = -90 + (t * 180) / Math.PI; // right tangent point (degrees, 0 = 3 o'clock)
  const a1 = 270 - (t * 180) / Math.PI; // left tangent point
  const pts = [];
  const tanR = polar(BELLY[0], BELLY[1], BELLY[2], a0);
  const tanL = polar(BELLY[0], BELLY[1], BELLY[2], a1);
  for (let i = 0; i < 20; i++) pts.push([TIP[0] + (tanR[0] - TIP[0]) * (i / 20), TIP[1] + (tanR[1] - TIP[1]) * (i / 20)]);
  for (let i = 0; i <= 80; i++) pts.push(polar(BELLY[0], BELLY[1], BELLY[2], a0 + ((a1 - a0) * i) / 80));
  for (let i = 1; i <= 20; i++) pts.push([tanL[0] + (TIP[0] - tanL[0]) * (i / 20), tanL[1] + (TIP[1] - tanL[1]) * (i / 20)]);
  return pts;
}
// Point at arc-length fraction u (0–1) of a polyline.
function at(pts, u) {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let want = u * seg.reduce((a, b) => a + b, 0);
  for (let i = 0; i < seg.length; i++) {
    if (want <= seg[i] || i === seg.length - 1) {
      const f = seg[i] ? Math.min(1, want / seg[i]) : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
    }
    want -= seg[i];
  }
  return pts[pts.length - 1];
}
const outline = dropOutline();
const P = 5; // points per arm / per piece
// three equal pieces of the drop: right shoulder + right belly, bottom, left belly + left shoulder
const pieces = [0, 1, 2].map((k) => Array.from({ length: P }, (_, i) => at(outline, (k + i / (P - 1)) / 3)));
// the tip is a sharp corner, so the pieces' tip ends stay sharp
pieces[0][0] = [...pieces[0][0], 0];
pieces[2][P - 1] = [...pieces[2][P - 1], 0];

// Snowflake arms (straight, P points each), oriented so each end lands near its piece's ends.
const armPts = (deg) => Array.from({ length: P }, (_, i) => polar(C[0], C[1], ARM * (1 - (2 * i) / (P - 1)), deg));
// pick which arm becomes which piece (and its direction) so every point travels the least
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const fit = (pts, piece) => {
  const fwd = pts.reduce((sum, q, i) => sum + dist(q, piece[i]), 0);
  const rev = pts.reduce((sum, q, i) => sum + dist(q, piece[P - 1 - i]), 0);
  return fwd <= rev ? [fwd, pts] : [rev, pts.slice().reverse()];
};
const lines = [armPts(-90), armPts(-30), armPts(30)];
let arms = null, best = Infinity;
for (const order of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) {
  const fits = order.map((li, k) => fit(lines[li], pieces[k]));
  const cost = fits.reduce((sum, [c]) => sum + c, 0);
  if (cost < best) { best = cost; arms = fits.map(([, pts]) => pts); }
}

// Branch chevrons on each arm, opening outward.
const branches = {};
for (let i = 0; i < 6; i++) {
  const deg = -90 + i * 60;
  const apex = polar(C[0], C[1], 5.4, deg);
  const a = polar(apex[0], apex[1], 2.5, deg - 45);
  const b = polar(apex[0], apex[1], 2.5, deg + 45);
  const c = polar(C[0], C[1], 6.4, deg);
  branches[`b${i}`] = { d: poly(a, apex, b), drop: { d: poly(c, c, c), draw: 0, opacity: 0 } };
}

export default registerMorpCon(defineMorpCon({
  name: 'snowflake-drop',
  title: 'Snowflake to Drop',
  category: 'weather',
  tier: 'paid',
  tags: ['snowflake', 'snow', 'drop', 'water', 'melt', 'thaw', 'winter', 'cold', 'temperature', 'weather'],
  states: ['snow', 'drop'],
  duration: 720,
  parts: {
    ...Object.fromEntries(arms.map((pts, i) => [`arm${i}`, { d: open(pts), drop: { d: open(pieces[i]) } }])),
    ...branches,
    shine: { d: open([[8.8, 14.6], [9.4, 17], [11.4, 18.2]]), draw: 0, drop: { draw: 1 } },
  },
  transitions: {
    'snow>drop': {
      ...Object.fromEntries(Object.keys(branches).map((k, i) => [k, { delay: i * 0.02, span: 0.4, ease: 'in' }])),
      arm0: { delay: 0.2, span: 0.75, ease: 'inOut', hop: 1.2 },
      arm1: { delay: 0.2, span: 0.75, ease: 'inOut', hop: 1.2 },
      arm2: { delay: 0.2, span: 0.75, ease: 'inOut', hop: 1.2 },
      shine: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'drop>snow': {
      shine: { span: 0.25 },
      arm0: { delay: 0.1, span: 0.65, ease: 'inOut' },
      arm1: { delay: 0.1, span: 0.65, ease: 'inOut' },
      arm2: { delay: 0.1, span: 0.65, ease: 'inOut' },
      ...Object.fromEntries(Object.keys(branches).map((k, i) => [k, { delay: 0.5 + i * 0.03, span: 0.35, ease: 'outBack' }])),
    },
  },
  loops: {
    // the flake turns slowly
    snow: (t) => {
      const r = Math.sin(t / 1400) * 6;
      return Object.fromEntries([...arms.map((_, i) => `arm${i}`), ...Object.keys(branches)].map((k) => [k, { rotate: r }]));
    },
  },
}));
