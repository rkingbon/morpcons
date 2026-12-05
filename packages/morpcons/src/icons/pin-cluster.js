/** @mc-source  Pin Cluster: collapsed ↔ expanded — the count bubble bursts and three pins spring out to their spots. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

// Map pin with head centre (cx, cy) and head radius r; tip 1.71·r below the centre.
const pinD = (cx, cy, r) => {
  const s = r / 7;
  const f = (n) => Math.round(n * 1000) / 1000;
  return `M ${f(cx)} ${f(cy + 12 * s)} C ${f(cx - 2.5 * s)} ${f(cy + 9.7 * s)} ${f(cx - 7 * s)} ${f(cy + 5.3 * s)} ${f(cx - 7 * s)} ${f(cy)} ` +
    `A ${f(7 * s)} ${f(7 * s)} 0 0 1 ${f(cx + 7 * s)} ${f(cy)} C ${f(cx + 7 * s)} ${f(cy + 5.3 * s)} ${f(cx + 2.5 * s)} ${f(cy + 9.7 * s)} ${f(cx)} ${f(cy + 12 * s)} Z`;
};
const three = 'M 9.6 7.8 L 14.4 7.8 L 11.6 11.2 C 13.6 11.2 14.8 12.4 14.8 14.1 C 14.8 15.9 13.4 16.9 11.9 16.9 C 10.9 16.9 10 16.5 9.4 15.8';

const spots = [[12, 6.4], [5.8, 13.6], [18.2, 13.6]];
const pins = {};
spots.forEach(([cx, cy], i) => {
  pins[`p${i}`] = { d: pinD(cx, cy, 3.6), origin: [cx, cy], x: 12 - cx, y: 12 - cy, scale: 0.3, opacity: 0, expanded: { x: 0, y: 0, scale: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'pin-cluster',
  title: 'Pin Cluster',
  category: 'maps',
  tier: 'paid',
  tags: ['pins', 'cluster', 'markers', 'map', 'group', 'locations'],
  states: ['collapsed', 'expanded'],
  duration: 600,
  parts: {
    bubble: { d: circle(12, 12, 8.5), expanded: { scale: 1.25, opacity: 0 } },
    count: { d: three, expanded: { scale: 0.5, opacity: 0 } },
    ...pins,
  },
  transitions: {
    'collapsed>expanded': {
      count: { span: 0.3 },
      bubble: { span: 0.45, ease: 'out' },
      p0: { delay: 0.12, span: 0.75, ease: 'outBack' },
      p1: { delay: 0.18, span: 0.75, ease: 'outBack' },
      p2: { delay: 0.24, span: 0.76, ease: 'outBack' },
    },
    'expanded>collapsed': {
      p0: { span: 0.5, ease: 'in' },
      p1: { span: 0.5, ease: 'in' },
      p2: { span: 0.5, ease: 'in' },
      bubble: { delay: 0.4, span: 0.6, ease: 'outBack' },
      count: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
  },
}));
