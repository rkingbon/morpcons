/** @mc-source  Nearby Share: idle → sharing — an arrow rises out of the dot and the arcs ripple outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, poly } from '../shapes.js';

const C = [12, 12];
const arcs = {
  iL: arc(C[0], C[1], 6, 140, 220),
  iR: arc(C[0], C[1], 6, -40, 40),
  oL: arc(C[0], C[1], 10, 145, 215),
  oR: arc(C[0], C[1], 10, -35, 35),
};
const arcParts = Object.fromEntries(Object.entries(arcs).map(([k, d]) => [k, { d, origin: C }]));

export default registerMorpCon(defineMorpCon({
  name: 'quick-share',
  title: 'Nearby Share',
  category: 'networks',
  tier: 'paid',
  tags: ['nearby', 'share', 'airdrop', 'send', 'local', 'wireless'],
  states: ['idle', 'sharing'],
  duration: 540,
  parts: {
    ...arcParts,
    dot: { d: circle(12, 12, 1.2), fill: 1, origin: C, sharing: { opacity: 0, scale: 0.3 } },
    stem: { d: line(12, 12, 12, 12), opacity: 0, sharing: { d: line(12, 17, 12, 7), opacity: 1 } },
    head: { d: poly([12, 12], [12, 12], [12, 12]), opacity: 0, sharing: { d: poly([9.5, 9.5], [12, 7], [14.5, 9.5]), opacity: 1 } },
  },
  loops: {
    // inner pair then outer pair brighten, like a ripple leaving the centre
    sharing: (t) => {
      const wave = (i) => 0.4 + 0.6 * Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1300 - i * 0.22))), 2);
      const lift = -0.8 * Math.max(0, Math.sin((2 * Math.PI * t) / 1300));
      return {
        iL: { opacity: wave(0) }, iR: { opacity: wave(0) },
        oL: { opacity: wave(1) }, oR: { opacity: wave(1) },
        stem: { y: lift }, head: { y: lift },
      };
    },
  },
  transitions: {
    'idle>sharing': {
      dot: { span: 0.35 },
      stem: { delay: 0.1, span: 0.55, ease: 'out' },
      head: { delay: 0.15, span: 0.55, ease: 'outBack' },
      iL: { delay: 0.35, span: 0.4, pop: 0.08 }, iR: { delay: 0.35, span: 0.4, pop: 0.08 },
      oL: { delay: 0.5, span: 0.4, pop: 0.05 }, oR: { delay: 0.5, span: 0.4, pop: 0.05 },
    },
    'sharing>idle': { stem: { span: 0.5, ease: 'in' }, head: { span: 0.5, ease: 'in' }, dot: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
}));
