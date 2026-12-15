/** @mc-source  Power Strip: off ↔ on — the rocker switch clicks and lights up, and three short rays glow above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, rect } from '../shapes.js';

const S = [17.5, 12];
const rays = {};
[-135, -90, -45].forEach((a, i) => {
  const [x1, y1] = polar(S[0], S[1], 6, a);
  const [x2, y2] = polar(S[0], S[1], 7.5, a);
  rays[`ray${i}`] = { d: line(x1, y1, x2, y2), draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } };
});
const rayKeys = Object.keys(rays);

export default registerMorpCon(defineMorpCon({
  name: 'power-strip',
  title: 'Power Strip',
  category: 'hardware',
  tier: 'paid',
  tags: ['power strip', 'extension', 'surge', 'outlet', 'sockets', 'electric'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    strip: { d: rect(2.5, 8, 19, 8, 2.5) },
    cord: { d: 'M 6 16 L 6 18 C 6 20 7 21 9 21 L 11 21' },
    s1: { d: circle(6.5, 12, 1.5) },
    s2: { d: circle(11.5, 12, 1.5) },
    rocker: { d: rect(16, 10.5, 3, 3, 0.75), origin: S, on: { fill: 1 } },
    ...rays,
  },
  transitions: {
    'off>on': {
      rocker: { span: 0.4, pop: 0.2 },
      ...Object.fromEntries(rayKeys.map((k, i) => [k, { delay: 0.35 + i * 0.1, span: 0.45, ease: 'out' }])),
    },
    'on>off': { ...Object.fromEntries(rayKeys.map((k) => [k, { span: 0.4 }])), rocker: { delay: 0.25, span: 0.5 } },
  },
}));
