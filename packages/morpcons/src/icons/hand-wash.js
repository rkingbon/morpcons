/** @mc-source  Hand Washing: idle ↔ washing — the hands close in and rub, the drop falls between them and bubbles rise. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

// Mitten hands, fingertips up, thumbs out; open at the wrist.
const handL = 'M 11 21 L 11 11 A 2 2 0 0 0 7 11 L 7 14.5 L 5.6 13.1 A 1.25 1.25 0 0 0 3.8 14.9 L 7 18.5 L 7 21';
const handR = 'M 13 21 L 13 11 A 2 2 0 0 1 17 11 L 17 14.5 L 18.4 13.1 A 1.25 1.25 0 0 1 20.2 14.9 L 17 18.5 L 17 21';
const drop = 'M 12 2.5 C 12 2.5 10.6 4.4 10.6 5.3 A 1.4 1.4 0 0 0 13.4 5.3 C 13.4 4.4 12 2.5 12 2.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'hand-wash',
  title: 'Hand Washing',
  category: 'health',
  tier: 'paid',
  tags: ['hand', 'wash', 'hygiene', 'soap', 'clean'],
  states: ['idle', 'washing'],
  duration: 560,
  parts: {
    handL: { d: handL, origin: [9, 21], rotate: -8, x: -0.5, washing: { rotate: 0, x: 0 } },
    handR: { d: handR, origin: [15, 21], rotate: 8, x: 0.5, washing: { rotate: 0, x: 0 } },
    drop: { d: drop, origin: [12, 4.5] },
    b1: { d: circle(4.5, 7, 1.3), origin: [4.5, 7], scale: 0, washing: { scale: 1 } },
    b2: { d: circle(19.5, 5.5, 1), origin: [19.5, 5.5], scale: 0, washing: { scale: 1 } },
  },
  loops: {
    washing: (t) => {
      const s = Math.sin((t / 500) * Math.PI * 2);
      const fall = (t % 1000) / 1000;
      const rise = (k) => ((t / 1600 + k) % 1);
      const bub = (k) => ({ y: -2.5 * rise(k), opacity: Math.min(1, (1 - rise(k)) * 3) });
      return {
        handL: { y: s * 0.8 },
        handR: { y: -s * 0.8 },
        drop: { y: 3 * fall, opacity: Math.min(1, (1 - fall) * 2.5) },
        b1: bub(0),
        b2: bub(0.5),
      };
    },
  },
  timing: { handL: { ease: 'outBack' }, handR: { ease: 'outBack' } },
  transitions: {
    'idle>washing': { b1: { delay: 0.4, span: 0.6, ease: 'outBack' }, b2: { delay: 0.5, span: 0.5, ease: 'outBack' } },
    'washing>idle': { b1: { span: 0.4 }, b2: { span: 0.4 }, handL: { ease: 'inOut' }, handR: { ease: 'inOut' } },
  },
}));
