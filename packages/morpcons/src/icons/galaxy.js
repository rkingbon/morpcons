/** @mc-source  Galaxy: still ↔ rotating — the two spiral arms wind tighter around the bright core and keep turning. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, polar } from '../shapes.js';

// spiral arm from the core outward: radius grows while the angle turns by `turn` degrees
const arm = (a0, turn) =>
  blob(Array.from({ length: 8 }, (_, k) => polar(12, 12, 3.2 + (6.4 * k) / 7, a0 + (turn * k) / 7)), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'galaxy',
  title: 'Galaxy',
  category: 'lab',
  tier: 'paid',
  tags: ['galaxy', 'spiral', 'milky-way', 'space', 'cosmos'],
  states: ['still', 'rotating'],
  duration: 620,
  parts: {
    core: { d: circle(12, 12, 1.3), fill: 1 },
    armA: { d: arm(-30, 210), rotating: { d: arm(-60, 260) } },
    armB: { d: arm(150, 210), rotating: { d: arm(120, 260) } },
  },
  loops: {
    rotating: (t) => ({ armA: { rotate: t * 0.045 }, armB: { rotate: t * 0.045 }, core: { scale: 1 + 0.12 * Math.sin(t / 260) } }),
  },
  transitions: {
    'still>rotating': { core: { pop: 0.4, span: 0.45 }, armA: { ease: 'outBack' }, armB: { ease: 'outBack' } },
  },
}));
