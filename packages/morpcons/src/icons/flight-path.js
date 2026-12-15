/** @mc-source  Flight Path: idle ↔ flying — a small plane traces the dashed arc between two dots. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

// Arc: half ellipse from the left dot over the top to the right dot.
const C = [12, 18], RX = 8, RY = 9.5;
const at = (deg) => [C[0] + RX * Math.cos((deg * Math.PI) / 180), C[1] + RY * Math.sin((deg * Math.PI) / 180)];
// tangent heading (degrees, 0 = pointing right) when travelling clockwise
const heading = (deg) => {
  const r = (deg * Math.PI) / 180;
  return (Math.atan2(RY * Math.cos(r), -RX * Math.sin(r)) * 180) / Math.PI;
};
// five dashes along the arc, each a quadratic through its midpoint
const dashes = [200, 228, 256, 284, 312].map((a) => {
  const p0 = at(a), pm = at(a + 7), p1 = at(a + 14);
  return `M ${p0[0].toFixed(2)} ${p0[1].toFixed(2)} Q ${(2 * pm[0] - (p0[0] + p1[0]) / 2).toFixed(2)} ${(2 * pm[1] - (p0[1] + p1[1]) / 2).toFixed(2)} ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`;
}).join(' ');
const TOP = at(270);
// small filled plane pointing right, centred on TOP
const plane = polygon([TOP[0] + 2.6, TOP[1]], [TOP[0] - 2, TOP[1] - 2.1], [TOP[0] - 1, TOP[1]], [TOP[0] - 2, TOP[1] + 2.1]);

export default registerMorpCon(defineMorpCon({
  name: 'flight-path',
  title: 'Flight Path',
  category: 'maps',
  tier: 'paid',
  tags: ['flight', 'path', 'route', 'arc', 'plane', 'air'],
  states: ['idle', 'flying'],
  duration: 520,
  parts: {
    from: { d: circle(4, 18, 1.6), origin: [4, 18], flying: { fill: 1 } },
    to: { d: circle(20, 18, 1.6), origin: [20, 18] },
    arc: { d: dashes },
    plane: { d: plane, origin: TOP, fill: 1 },
  },
  loops: {
    flying: (t) => {
      const p = (t % 2600) / 2600;
      const deg = 192 + p * 156;
      const [x, y] = at(deg);
      const fade = Math.min(1, p * 8, (1 - p) * 8);
      return { plane: { x: x - TOP[0], y: y - TOP[1], rotate: heading(deg), opacity: fade } };
    },
  },
  transitions: {
    'idle>flying': { from: { span: 0.6, pop: 0.3, ease: 'out' }, plane: { span: 0.6, hop: 1.5 } },
    'flying>idle': { from: { span: 0.6 }, plane: { ease: 'outBack' } },
  },
}));
