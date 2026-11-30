/** @mc-source  Wi-Fi: off → connecting → on — the arcs light up in a wave, a slash cuts through when off. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
const DIM = 0.3;
const arcs = {
  a1: arc(12, 19.5, 4.5, 225, 315),
  a2: arc(12, 19.5, 9, 225, 315),
  a3: arc(12, 19.5, 13.5, 228, 312),
};
const arcParts = Object.fromEntries(
  Object.entries(arcs).map(([k, d]) => [k, { d, mask: 'gap', origin: [12, 19.5], connecting: { opacity: DIM } }]),
);
const keys = Object.keys(arcs);

export default registerMorpCon(defineMorpCon({
  name: 'wifi',
  title: 'Wi-Fi',
  category: 'networks',
  tier: 'free',
  tags: ['wifi', 'wireless', 'network', 'internet', 'connection', 'signal', 'offline', 'connecting'],
  states: ['off', 'connecting', 'on'],
  duration: 480,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 1, connecting: { draw: 0 }, on: { draw: 0 } },
    dot: { d: circle(12, 19.5, 0.6), fill: 1, origin: [12, 19.5], mask: 'gap' },
    ...arcParts,
    slash: { d: slash, draw: 1, connecting: { draw: 0 }, on: { draw: 0 } },
  },
  timing: { slash: { span: 0.5 }, gap: { span: 0.5 } },
  loops: {
    // a brightness wave travelling outward from the dot
    connecting: (t) => {
      const out = {};
      keys.forEach((k, i) => {
        const v = Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1200 - i * 0.2))), 2);
        out[k] = { opacity: 1 + (1 / DIM - 1) * v };
      });
      return out;
    },
  },
  transitions: {
    'connecting>on': {
      ...Object.fromEntries(keys.map((k, i) => [k, { delay: i * 0.15, span: 0.55, ease: 'out', pop: 0.08 }])),
      dot: { pop: 0.4, span: 0.5 },
    },
    'on>off': { slash: { ease: 'out', span: 0.7 }, gap: { ease: 'out', span: 0.7 } },
    'off>connecting': { ...Object.fromEntries(keys.map((k, i) => [k, { delay: 0.2 + i * 0.1, span: 0.5 }])) },
  },
}));
