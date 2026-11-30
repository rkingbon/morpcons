/** @mc-source  Laptop open ↔ closed — the lid folds down flat onto the base. */
import { defineMorpCon, registerMorpCon } from '../core.js';

/** Quadrilateral with rounded corners (same structure for any four points). */
function quad(pts, r) {
  const n = pts.length;
  const toward = (p, q, d) => {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    return [p[0] + ((q[0] - p[0]) * d) / len, p[1] + ((q[1] - p[1]) * d) / len];
  };
  const a = [];
  const b = [];
  pts.forEach((p, i) => {
    a[i] = toward(p, pts[(i + n - 1) % n], r);
    b[i] = toward(p, pts[(i + 1) % n], r);
  });
  const f = (v) => `${Math.round(v[0] * 1000) / 1000} ${Math.round(v[1] * 1000) / 1000}`;
  let d = `M ${f(b[0])}`;
  for (let k = 1; k <= n; k++) {
    const i = k % n;
    d += ` L ${f(a[i])} Q ${f(pts[i])} ${f(b[i])}`;
  }
  return d + ' Z';
}

export default registerMorpCon(defineMorpCon({
  name: 'laptop',
  title: 'Laptop',
  category: 'hardware',
  tier: 'paid',
  tags: ['laptop', 'notebook', 'computer', 'macbook', 'device', 'open', 'closed', 'sleep'],
  states: ['open', 'closed'],
  duration: 560,
  parts: {
    lid: {
      d: quad([[4, 4], [20, 4], [20, 15.5], [4, 15.5]], 2),
      closed: { d: quad([[5, 12.5], [19, 12.5], [21.5, 16.5], [2.5, 16.5]], 1.5) },
    },
    base: {
      d: quad([[4, 15.5], [20, 15.5], [21.5, 19.5], [2.5, 19.5]], 1),
      closed: { d: quad([[2.5, 16.5], [21.5, 16.5], [21.5, 19.5], [2.5, 19.5]], 1) },
    },
  },
  transitions: {
    'open>closed': { lid: { ease: 'in', span: 0.75 }, base: { delay: 0.55, span: 0.45, ease: 'out', pop: 0.04 } },
    'closed>open': { base: { span: 0.4 }, lid: { delay: 0.15, span: 0.85, ease: 'outBack' } },
  },
}));
