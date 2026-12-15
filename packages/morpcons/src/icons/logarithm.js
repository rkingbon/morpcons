/** @mc-source  Logarithm: idle ↔ plotted — the low log curve rises steeply then flattens along the axis as a point runs out to its end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, poly } from '../shapes.js';

const XS = [4.3, 4.6, 5.6, 7.2, 9.5, 12.5, 16, 20];
const curve = (k) => blob(XS.map((x) => [x, 19.5 - k * Math.log((x - 3.6) / 0.4)]), { closed: false });
const y = (k, x) => 19.5 - k * Math.log((x - 3.6) / 0.4);
const K0 = 2.2;
const K1 = 3.6;

export default registerMorpCon(defineMorpCon({
  name: 'logarithm',
  title: 'Logarithm',
  category: 'math',
  tier: 'paid',
  tags: ['logarithm', 'log', 'scale', 'growth', 'curve'],
  states: ['idle', 'plotted'],
  duration: 720,
  parts: {
    axes: { d: poly([3, 3], [3, 21], [21, 21]) },
    curve: { d: curve(K0), plotted: { d: curve(K1) } },
    point: { d: circle(9.5, y(K0, 9.5), 1.1), fill: 1, plotted: { d: circle(20, y(K1, 20), 1.1) } },
  },
  timing: {
    curve: { span: 0.7, ease: 'outBack' },
    point: { delay: 0.1, span: 0.8, ease: 'out' },
  },
  transitions: {
    'plotted>idle': { point: { delay: 0 } },
  },
}));
