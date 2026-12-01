/** @mc-source  Pine Tree: bare ↔ snowy — snow caps settle onto each tier and a few flakes drift down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polygon } from '../shapes.js';

const tree = polygon(
  [12, 2.5], [16.5, 7.5], [14.5, 7.5], [18.5, 12.5], [16.5, 12.5], [20.5, 17.5],
  [3.5, 17.5], [7.5, 12.5], [5.5, 12.5], [9.5, 7.5], [7.5, 7.5],
);

// Snow line across a tier: a scalloped curve from edge to edge, dipping n times.
const scallop = (xl, xr, y, n, dip) => {
  const pts = [[xl, y, 0]];
  for (let i = 1; i < 2 * n; i++) pts.push([xl + ((xr - xl) * i) / (2 * n), i % 2 ? y + dip : y]);
  pts.push([xr, y, 0]);
  return blob(pts, { closed: false });
};

const flakes = [[4, 5], [20, 3.5]];

export default registerMorpCon(defineMorpCon({
  name: 'pine',
  title: 'Pine Tree',
  category: 'outdoors',
  tier: 'paid',
  tags: ['pine', 'fir', 'evergreen', 'christmas', 'forest'],
  states: ['bare', 'snowy'],
  duration: 600,
  parts: {
    tree: { d: tree },
    trunk: { d: line(12, 17.5, 12, 21.5) },
    c2: { d: scallop(7.9, 16.1, 9.5, 3, 1.1), draw: 0, snowy: { draw: 1 } },
    c3: { d: scallop(5.9, 18.1, 14.5, 4, 1.1), draw: 0, snowy: { draw: 1 } },
    ...Object.fromEntries(flakes.map(([x, y], i) => [`f${i}`, {
      d: circle(x, y, 0.8), fill: 1, origin: [x, y], opacity: 0, y: -2, snowy: { opacity: 1, y: 0 },
    }])),
  },
  loops: {
    snowy: (t) => {
      const out = {};
      flakes.forEach((_, i) => {
        const p = ((t / 2400) + i * 0.5) % 1;
        out[`f${i}`] = { y: p * 4 - 1, x: Math.sin(p * Math.PI * 2) * 0.6, opacity: Math.sin(p * Math.PI) };
      });
      return out;
    },
  },
  transitions: {
    'bare>snowy': {
      c2: { span: 0.5, ease: 'out' },
      c3: { delay: 0.2, span: 0.5, ease: 'out' },
      f0: { delay: 0.4, span: 0.6, ease: 'out' },
      f1: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'snowy>bare': {
      f0: { span: 0.35 }, f1: { span: 0.35 },
      c3: { delay: 0.1, span: 0.45 },
      c2: { delay: 0.25, span: 0.75 },
    },
  },
}));
