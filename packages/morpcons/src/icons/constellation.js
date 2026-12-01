/** @mc-source  Constellation: hidden ↔ connected — lines draw one by one between the scattered stars to form the dipper. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const STARS = { A: [3, 7], B: [7.5, 9], C: [12, 10], D: [13, 15.5], E: [19.5, 17], F: [20.5, 11] };
const LINKS = ['AB', 'BC', 'CD', 'DE', 'EF', 'FC'];
const GAP = 2.4; // keep lines clear of the star dots

const link = ([a, b]) => {
  const [x1, y1] = STARS[a];
  const [x2, y2] = STARS[b];
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  return { d: line(x1 + ux * GAP, y1 + uy * GAP, x2 - ux * GAP, y2 - uy * GAP), draw: 0, connected: { draw: 1 } };
};

const parts = {};
for (const [k, [x, y]] of Object.entries(STARS)) parts[`s${k}`] = { d: circle(x, y, 0.9), origin: [x, y], fill: 1 };
for (const k of LINKS) parts[`l${k}`] = link(k);

const STEP = 0.13;
export default registerMorpCon(defineMorpCon({
  name: 'constellation',
  title: 'Constellation',
  category: 'lab',
  tier: 'paid',
  tags: ['constellation', 'stars', 'zodiac', 'astronomy', 'pattern'],
  states: ['hidden', 'connected'],
  duration: 650,
  parts,
  transitions: {
    'hidden>connected': {
      ...Object.fromEntries(LINKS.map((k, i) => [`l${k}`, { delay: i * STEP, span: 0.35, ease: 'out' }])),
      ...Object.fromEntries(Object.keys(STARS).map((k, i) => [`s${k}`, { delay: i * STEP, span: 0.35, pop: 0.3 }])),
    },
    'connected>hidden': Object.fromEntries(LINKS.map((k, i) => [`l${k}`, { delay: (LINKS.length - 1 - i) * 0.06, span: 0.5 }])),
  },
}));
