/** @mc-source  Door closed ↔ open — the panel swings inward on its hinge, the handle travels with it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

/** Quadrilateral with a corner radius per point (same structure for any values). */
function quad(pts, radii) {
  const n = pts.length;
  const toward = (p, q, d) => {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    return [p[0] + ((q[0] - p[0]) * d) / len, p[1] + ((q[1] - p[1]) * d) / len];
  };
  const a = [];
  const b = [];
  pts.forEach((p, i) => {
    a[i] = toward(p, pts[(i + n - 1) % n], radii[i]);
    b[i] = toward(p, pts[(i + 1) % n], radii[i]);
  });
  const f = (v) => `${Math.round(v[0] * 1000) / 1000} ${Math.round(v[1] * 1000) / 1000}`;
  let d = `M ${f(b[0])}`;
  for (let k = 1; k <= n; k++) {
    const i = k % n;
    d += ` L ${f(a[i])} Q ${f(pts[i])} ${f(b[i])}`;
  }
  return d + ' Z';
}

const frame = 'M 6 20 L 6 6 A 2 2 0 0 1 8 4 L 16 4 A 2 2 0 0 1 18 6 L 18 20';

export default registerMorpCon(defineMorpCon({
  name: 'door',
  title: 'Door',
  category: 'household',
  tier: 'paid',
  tags: ['door', 'open', 'closed', 'exit', 'enter', 'room', 'entrance', 'leave'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    floor: { d: line(3, 20, 21, 20) },
    frame: { d: frame },
    panel: {
      d: quad([[6, 4], [18, 4], [18, 20], [6, 20]], [2, 2, 0, 0]),
      open: { d: quad([[13, 6.5], [18, 4], [18, 20], [13, 18]], [1, 0.5, 0, 0]) },
    },
    handle: { d: line(9, 11.5, 9, 13.5), open: { d: line(14.75, 11.5, 14.75, 13) } },
  },
  transitions: {
    'closed>open': { panel: { ease: 'out' }, handle: { ease: 'out' } },
    'open>closed': { panel: { ease: 'in' }, handle: { ease: 'in' }, frame: { delay: 0.75, span: 0.25, shake: 0.6 } },
  },
}));
