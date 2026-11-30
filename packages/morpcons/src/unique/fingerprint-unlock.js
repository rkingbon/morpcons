/** @mc-source  Scan → Unlocked — the fingerprint's outer ridge lifts into an open shackle and the middle ridge squares off into the lock body. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar } from '../shapes.js';

const open = (pts) => blob(pts, { closed: false });
const C = [12, 12.5];
const ridge = (r, a0, a1, n) => Array.from({ length: n }, (_, i) => polar(C[0], C[1], r, a0 + ((a1 - a0) * i) / (n - 1)));

// Outer ridge (7 points) → open shackle (left leg in the body, right leg lifted).
const outer = ridge(9, 165, 375, 7);
const shackle = [[8, 11, 0], [8, 7.6], [9.1, 4.6], [12, 3.3], [14.9, 4.6], [16, 7.6], [16, 8.4, 0]];
// Middle ridge (6 points, open at the bottom) → lock body traced as an open loop from the bottom centre.
const middle = [[8.2, 20.2], ...ridge(6, 170, 370, 4), [17.8, 17.2]];
const body = [[11.9, 21, 0], [5, 21, 0.25], [5, 11, 0.25], [19, 11, 0.25], [19, 21, 0.25], [12.1, 21, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'fingerprint-unlock',
  title: 'Fingerprint to Unlock',
  category: 'tech',
  tier: 'paid',
  tags: ['fingerprint', 'unlock', 'lock', 'biometric', 'security', 'login', 'auth', 'touch id', 'access'],
  states: ['scan', 'unlocked'],
  duration: 680,
  parts: {
    outer: { d: open(outer), unlocked: { d: open(shackle) } },
    middle: { d: open(middle), unlocked: { d: open(body) } },
    inner: { d: open([[9, 17.6], ...ridge(3, 180, 360, 3), [15, 15.6], [13.8, 20]]), unlocked: { draw: 0 } },
    hole: { d: circle(12, 15.2, 1), fill: 1, origin: [12, 15.2], scale: 0, unlocked: { scale: 1 } },
    slot: { d: line(12, 16, 12, 17.8), origin: [12, 16], scale: 0, unlocked: { scale: 1 } },
  },
  transitions: {
    'scan>unlocked': {
      inner: { span: 0.3 },
      middle: { delay: 0.1, span: 0.65, ease: 'inOut' },
      outer: { delay: 0.2, span: 0.7, ease: 'outBack' },
      hole: { delay: 0.65, span: 0.35, ease: 'outBack', pop: 0.2 },
      slot: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'unlocked>scan': {
      hole: { span: 0.25 },
      slot: { span: 0.25 },
      outer: { delay: 0.1, span: 0.65, ease: 'inOut' },
      middle: { delay: 0.15, span: 0.65, ease: 'inOut' },
      inner: { delay: 0.6, span: 0.4 },
    },
  },
}));
