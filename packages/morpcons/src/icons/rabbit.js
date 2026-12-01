/** @mc-source  Rabbit: sitting ↔ hopping — the body springs up into a stretched leap with the ears swept back, then keeps bounding. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts } from '../shapes.js';

const sit = [
  [13.6, 9.6], [16.4, 8.8], [19.4, 11.2], [18.4, 13.6], [16.2, 14.2], [16.8, 17.2],
  [17, 20.5, 0], [12.5, 20.5], [8, 20.5, 0], [5, 18.2], [5.2, 14.2], [8.4, 11.8], [12, 11.2],
];
const hop = [
  [15, 7.4], [17.8, 7], [20.8, 9.4], [20, 11.8], [17.6, 12.6], [16, 14.4],
  [15.2, 16.8, 0], [12, 15.4], [3.6, 19.2, 0], [4.6, 15.4], [6, 12.2], [9.4, 10.2], [13.4, 9.4],
];
// An ear: a slim oval hanging from its base point at the given angle (0 = straight up).
const ear = (bx, by, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return blob(ellipsePts(0, -3.4, 1.3, 3.4, 8).map(([x, y]) => [bx + x * c - y * s, by + x * s + y * c]));
};
const parts = (b) => ({ d: blob(b) });

export default registerMorpCon(defineMorpCon({
  name: 'rabbit',
  title: 'Rabbit',
  category: 'creatures',
  tier: 'paid',
  tags: ['rabbit', 'bunny', 'hare', 'pet', 'easter'],
  states: ['sitting', 'hopping'],
  duration: 600,
  parts: {
    body: { ...parts(sit), hopping: parts(hop) },
    earBack: { d: ear(13.8, 9.4, -22), hopping: { d: ear(14.8, 7.8, -50) } },
    earFront: { d: ear(15.6, 8.9, -4), hopping: { d: ear(16.6, 7.3, -36) } },
    eye: { d: circle(16.6, 11.2, 0.9), fill: 1, hopping: { d: circle(18, 9.6, 0.9) } },
  },
  transitions: {
    'sitting>hopping': {
      body: { span: 0.8, ease: 'outBack', hop: 2 },
      eye: { span: 0.8, ease: 'outBack', hop: 2 },
      earBack: { delay: 0.1, span: 0.9, ease: 'outBack', hop: 2 },
      earFront: { delay: 0.1, span: 0.9, ease: 'outBack', hop: 2 },
    },
    'hopping>sitting': {
      body: { span: 0.8, ease: 'spring' },
      eye: { span: 0.8, ease: 'spring' },
      earBack: { delay: 0.15, span: 0.85, ease: 'spring' },
      earFront: { delay: 0.15, span: 0.85, ease: 'spring' },
    },
  },
  loops: {
    hopping: (t) => {
      const y = -Math.abs(Math.sin(t / 280)) * 1.4;
      return { body: { y }, eye: { y }, earBack: { y, rotate: 0 }, earFront: { y } };
    },
  },
}));
