/** @mc-source  Compare Series: single ↔ compared — a second, dashed series draws in dash by dash beside the solid one and a legend dot pops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

// Short dashes along a polyline: `dash` long, one every `period`, starting at `offset`.
function dashes(pts, dash, period, offset = 0) {
  const segs = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    segs.push([pts[i - 1], pts[i], total, l]);
    total += l;
  }
  const at = (s) => {
    for (const [a, b, s0, l] of segs) {
      if (s <= s0 + l + 1e-9) {
        const k = (s - s0) / l;
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      }
    }
    return pts[pts.length - 1];
  };
  const out = [];
  for (let s = offset; s + dash <= total + 1e-9; s += period) out.push([at(s), at(s + dash)]);
  return out;
}

const second = [[6.5, 18], [10.5, 14.5], [14.5, 16], [20, 11]];
const ds = dashes(second, 1, 4.6, 0);

const parts = {
  axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
  main: { d: poly([6.5, 13], [10.5, 8.5], [14.5, 10.5], [20, 4.5]) },
  legend: { d: circle(20, 15.5, 1), fill: 1, scale: 0, origin: [20, 15.5], compared: { scale: 1 } },
};
ds.forEach(([a, b], i) => {
  parts[`d${i}`] = { d: line(a[0], a[1], b[0], b[1]), draw: 0, compared: { draw: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-compare',
  title: 'Compare Series',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['compare', 'series', 'benchmark', 'versus', 'overlay'],
  states: ['single', 'compared'],
  duration: 600,
  parts,
  transitions: {
    'single>compared': {
      ...Object.fromEntries(ds.map((_, i) => [`d${i}`, { delay: (i / ds.length) * 0.6, span: 0.15, ease: 'linear' }])),
      legend: { delay: 0.65, span: 0.35, ease: 'outBack', pop: 0.25 },
    },
    'compared>single': {
      legend: { span: 0.3 },
      ...Object.fromEntries(ds.map((_, i) => [`d${i}`, { delay: 0.2 + ((ds.length - 1 - i) / ds.length) * 0.6, span: 0.15, ease: 'linear' }])),
    },
  },
}));
