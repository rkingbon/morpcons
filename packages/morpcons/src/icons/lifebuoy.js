/** @mc-source  Lifebuoy: idle ↔ spinning — the ring buoy spins a quarter turn, lifts onto a wave and bobs on the water. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const O = [12, 12];
const float = { origin: O, spinning: { rotate: 90, y: -2, scale: 0.86 } };
const band = (a) => {
  const [x1, y1] = polar(12, 12, 4, a);
  const [x2, y2] = polar(12, 12, 9, a);
  return { d: line(x1, y1, x2, y2), ...float };
};

export default registerMorpCon(defineMorpCon({
  name: 'lifebuoy',
  title: 'Lifebuoy',
  category: 'alerts',
  tier: 'paid',
  tags: ['lifebuoy', 'support', 'help', 'rescue', 'assistance', 'help center'],
  states: ['idle', 'spinning'],
  duration: 760,
  parts: {
    outer: { d: circle(12, 12, 9), ...float },
    inner: { d: circle(12, 12, 4), ...float },
    b1: band(-45), b2: band(45), b3: band(135), b4: band(225),
    wave: {
      d: 'M 2.5 20.5 C 4.5 19 6.5 19 8.5 20.5 C 10.5 22 12.5 22 14.5 20.5 C 16.5 19 18.5 19 21.5 20.5',
      draw: 0, opacity: 0, spinning: { draw: 1, opacity: 1 },
    },
  },
  loops: {
    spinning: (t) => {
      const bob = { y: Math.sin(t / 380) * 0.7, rotate: Math.sin(t / 760) * 4 };
      return { outer: bob, inner: bob, b1: bob, b2: bob, b3: bob, b4: bob, wave: { x: Math.sin(t / 380 + 1) * 0.4 } };
    },
  },
  timing: {
    ...Object.fromEntries(['outer', 'inner', 'b1', 'b2', 'b3', 'b4'].map((k) => [k, { span: 0.8, ease: 'outBack' }])),
    wave: { delay: 0.3, span: 0.6, ease: 'out' },
  },
  transitions: { 'spinning>idle': { wave: { delay: 0, span: 0.4 } } },
}));
