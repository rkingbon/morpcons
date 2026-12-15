/** @mc-source  Path Arrow: idle ↔ traced — a solid line traces the dotted winding route from left to right, swallowing the dots, and an arrowhead pops on at the end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const S1 = [[4, 19], [9, 19], [7, 13], [12, 13]];
const S2 = [[12, 13], [17, 13], [15, 7], [20, 7]];
const route = `M 4 19 C 9 19 7 13 12 13 C 17 13 15 7 20 7`;
const bez = (P, t) => {
  const u = 1 - t;
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1].map((k) => w.reduce((s, wi, i) => s + wi * P[i][k], 0));
};
// dots along the route (as fraction of the whole route ≈ seg index + t / 2)
const stops = [[S1, 0.5], [S1, 1], [S2, 0.5]];
const dots = {};
stops.forEach(([seg, t], i) => {
  const [x, y] = bez(seg, t);
  dots[`dot${i}`] = { d: circle(x, y, 0.35), traced: { opacity: 0 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'path-arrow',
  title: 'Path Arrow',
  category: 'pointers',
  tier: 'paid',
  tags: ['path', 'squiggle', 'journey', 'winding', 'arrow', 'route'],
  states: ['idle', 'traced'],
  duration: 650,
  parts: {
    start: { d: circle(4, 19, 1.2), fill: 1 },
    route: { d: route, draw: 0, traced: { draw: 1 } },
    ...dots,
    end: { d: circle(20, 7, 0.35), traced: { opacity: 0 } },
    head: { d: poly([20, 7], [20, 7], [20, 7]), opacity: 0, origin: [20, 7], traced: { d: poly([16.5, 3.5], [20, 7], [16.5, 10.5]), opacity: 1 } },
  },
  transitions: {
    'idle>traced': {
      route: { span: 0.8, ease: 'inOut' },
      dot0: { delay: 0.12, span: 0.15 },
      dot1: { delay: 0.32, span: 0.15 },
      dot2: { delay: 0.5, span: 0.15 },
      end: { delay: 0.66, span: 0.15 },
      head: { delay: 0.68, span: 0.32, ease: 'outBack', pop: 0.2 },
    },
    'traced>idle': {
      head: { span: 0.3 },
      route: { delay: 0.1, span: 0.75, ease: 'inOut' },
      end: { delay: 0.2, span: 0.15 },
      dot2: { delay: 0.38, span: 0.15 },
      dot1: { delay: 0.56, span: 0.15 },
      dot0: { delay: 0.76, span: 0.15 },
    },
  },
}));
