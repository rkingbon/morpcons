/** @mc-source  Bed: empty ↔ sleeping — the flat pillow rounds into a sleeper's head, the blanket rises over a body hump and two z's float up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line, poly } from '../shapes.js';

const z = (x, y, s) => poly([x, y], [x + s, y], [x, y + s], [x + s, y + s]);

export default registerMorpCon(defineMorpCon({
  name: 'bed',
  title: 'Bed',
  category: 'household',
  tier: 'free',
  tags: ['bed', 'bedroom', 'sleep', 'hotel', 'room'],
  states: ['empty', 'sleeping'],
  duration: 600,
  parts: {
    headboard: { d: line(3, 6, 3, 20) },
    frame: { d: 'M 3 17 L 21 17 M 21 13 L 21 20' },
    blanket: {
      d: 'M 3 13 L 10.5 13 C 13.5 13 17.5 13 21 13',
      sleeping: { d: 'M 3 13 L 10.5 13 C 11.5 9.2 18.5 9.2 21 13' },
    },
    pillow: {
      d: blob(ellipsePts(6.8, 10.8, 2.4, 1.1, 8)),
      sleeping: { d: blob(ellipsePts(6.8, 9.8, 2, 2, 8)) },
    },
    z1: { d: z(14, 5, 2.5), opacity: 0, y: 2, sleeping: { opacity: 1, y: 0 } },
    z2: { d: z(18, 2.5, 2), opacity: 0, y: 2, sleeping: { opacity: 1, y: 0 } },
  },
  loops: {
    sleeping: (t) => ({
      z1: { y: -0.6 * Math.sin(t / 420), opacity: 0.8 + 0.2 * Math.sin(t / 420) },
      z2: { y: -0.6 * Math.sin(t / 420 + 1.4), opacity: 0.8 + 0.2 * Math.sin(t / 420 + 1.4) },
    }),
  },
  transitions: {
    'empty>sleeping': {
      pillow: { span: 0.6 },
      blanket: { delay: 0.1, span: 0.65, ease: 'out' },
      z1: { delay: 0.55, span: 0.45, ease: 'out' },
      z2: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'sleeping>empty': {
      z1: { span: 0.3 }, z2: { span: 0.3 },
      blanket: { delay: 0.2, span: 0.6 },
      pillow: { delay: 0.3, span: 0.6 },
    },
  },
}));
