/** @mc-source  Alert: warning ↔ resolved — the triangle rounds into a circle and the "!" bends into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// Triangle and circle share one template: M + 6 cubics (3 edges, 3 corners) + Z.
const f = (n) => Math.round(n * 1000) / 1000;
const P = ([x, y]) => `${f(x)} ${f(y)}`;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const seg = (c1, c2, p) => `C ${P(c1)} ${P(c2)} ${P(p)}`;

function triangle(verts, d) {
  const n = verts.length;
  const into = (i) => { const v = verts[i], u = verts[(i + n - 1) % n]; const L = Math.hypot(v[0] - u[0], v[1] - u[1]); return lerp(v, u, d / L); };
  const outOf = (i) => { const v = verts[i], w = verts[(i + 1) % n]; const L = Math.hypot(v[0] - w[0], v[1] - w[1]); return lerp(v, w, d / L); };
  let s = `M ${P(outOf(0))}`;
  for (let k = 1; k <= n; k++) {
    const i = k % n;
    const a = outOf(k - 1), b = into(i);
    s += ' ' + seg(lerp(a, b, 1 / 3), lerp(a, b, 2 / 3), b);
    const c = outOf(i), v = verts[i];
    s += ' ' + seg(lerp(b, v, 0.6), lerp(c, v, 0.6), c);
  }
  return s + ' Z';
}

function roundShape(cx, cy, r, angles, half) {
  const pt = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const arcSeg = (a, b) => {
    const k = (4 / 3) * Math.tan(((b - a) * Math.PI) / 720) * r;
    const p0 = pt(a), p1 = pt(b);
    const ra = (a * Math.PI) / 180, rb = (b * Math.PI) / 180;
    return seg([p0[0] - k * Math.sin(ra), p0[1] + k * Math.cos(ra)], [p1[0] + k * Math.sin(rb), p1[1] - k * Math.cos(rb)], p1);
  };
  let s = `M ${P(pt(angles[0] + half))}`;
  for (let k = 1; k <= 3; k++) {
    const a = angles[k % 3] + (k === 3 ? 360 : 0);
    s += ' ' + arcSeg(angles[k - 1] + half, a - half);
    s += ' ' + arcSeg(a - half, a + half);
  }
  return s + ' Z';
}

const tri = triangle([[12, 2.6], [21.8, 19.8], [2.2, 19.8]], 2.6);
const ring = roundShape(12, 12, 9, [-90, 30, 150], 16);

export default registerMorpCon(defineMorpCon({
  name: 'alert',
  title: 'Alert',
  category: 'status',
  tier: 'free',
  tags: ['alert', 'warning', 'caution', 'resolved', 'triangle', 'exclamation', 'check', 'notice'],
  states: ['warning', 'resolved'],
  duration: 560,
  parts: {
    shape: { d: tri, resolved: { d: ring } },
    mark: {
      d: poly([12, 8.6], [12, 11], [12, 13.4]),
      resolved: { d: poly([16.5, 9.2], [10.6, 15.5], [7.5, 12.4]) },
    },
    dot: { d: line(12, 16.9, 12, 17.1), resolved: { d: line(10.6, 15.4, 10.6, 15.6), opacity: 0 } },
  },
  transitions: {
    'warning>resolved': {
      shape: { span: 0.75, ease: 'inOut', pop: 0.06 },
      dot: { span: 0.35 },
      mark: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'resolved>warning': {
      mark: { span: 0.6 },
      shape: { delay: 0.1, span: 0.8, wiggle: 6 },
      dot: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
  },
}));
