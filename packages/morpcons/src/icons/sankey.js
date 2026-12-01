/** @mc-source  Sankey Diagram: idle ↔ flowing — curved bands split from the left node into two right nodes, with pulses streaming along them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const f = (n) => String(Math.round(n * 1000) / 1000);
// cubic band curves from the left node to the two right nodes
const bands = [
  [[4, 9], [12, 9], [12, 6.5], [20, 6.5]],
  [[4, 15], [12, 15], [12, 17], [20, 17]],
];
const curve = ([a, b, c, d]) => `M ${f(a[0])} ${f(a[1])} C ${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])} ${f(d[0])} ${f(d[1])}`;
const at = ([a, b, c, d], t) => {
  const u = 1 - t;
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1].map((k) => w[0] * a[k] + w[1] * b[k] + w[2] * c[k] + w[3] * d[k]);
};

const PERIOD = 1400;
const REST = 0.5; // the pulse's resting position along its band
const pulses = {};
const pulseNames = [];
bands.forEach((band, i) => {
  const [x, y] = at(band, REST);
  const name = `p${i}`;
  pulses[name] = { d: circle(x, y, 1.1), fill: 1, origin: [x, y], scale: 0, flowing: { scale: 1 } };
  pulseNames.push([name, band, i]);
});

export default registerMorpCon(defineMorpCon({
  name: 'sankey',
  title: 'Sankey Diagram',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['sankey', 'flow', 'allocation', 'budget', 'paths'],
  states: ['idle', 'flowing'],
  duration: 560,
  parts: {
    left: { d: line(4, 5.5, 4, 18.5) },
    right1: { d: line(20, 4, 20, 9) },
    right2: { d: line(20, 14, 20, 20) },
    band1: { d: curve(bands[0]) },
    band2: { d: curve(bands[1]) },
    ...pulses,
  },
  transitions: {
    'idle>flowing': { p0: { span: 0.6, ease: 'outBack' }, p1: { delay: 0.2, span: 0.6, ease: 'outBack' } },
    'flowing>idle': { p0: { span: 0.5 }, p1: { span: 0.5 } },
  },
  loops: {
    // pulses run along their band from the left node to the right; they start at their resting spot
    flowing: (t) =>
      Object.fromEntries(
        pulseNames.map(([name, band, i]) => {
          const p = (t / PERIOD + REST + i * 0.35) % 1;
          const s = 0.08 + 0.84 * p; // stay clear of the nodes
          const [x, y] = at(band, s);
          const [x0, y0] = at(band, REST);
          const fade = Math.min(1, p / 0.12, (1 - p) / 0.12);
          return [name, { x: x - x0, y: y - y0, opacity: fade, scale: 0.6 + 0.4 * fade }];
        }),
      ),
  },
}));
