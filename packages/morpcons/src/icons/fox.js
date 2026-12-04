/** @mc-source  Fox: awake ↔ sleeping — the eyes slide shut into lids and the head settles down with slow breathing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const head = blob([
  [5, 2.8, 0], [9.4, 6.4], [14.6, 6.4], [19, 2.8, 0], [20.2, 10], [17.6, 16], [12, 20.6, 0], [6.4, 16], [3.8, 10],
]);
const lid = (x) => blob([[x - 1.7, 11], [x, 11.9], [x + 1.7, 11]], { closed: false });
const SLEEP = { y: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'fox',
  title: 'Fox',
  category: 'creatures',
  tier: 'paid',
  tags: ['fox', 'wild', 'forest', 'animal', 'sly'],
  states: ['awake', 'sleeping'],
  duration: 520,
  parts: {
    head: { d: head, sleeping: SLEEP },
    eyeL: { d: circle(8.8, 11, 0.9), fill: 1, origin: [8.8, 11], scale: 1, sleeping: { scale: 0, ...SLEEP } },
    eyeR: { d: circle(15.2, 11, 0.9), fill: 1, origin: [15.2, 11], scale: 1, sleeping: { scale: 0, ...SLEEP } },
    lidL: { d: lid(8.8), draw: 0, sleeping: { draw: 1, ...SLEEP } },
    lidR: { d: lid(15.2), draw: 0, sleeping: { draw: 1, ...SLEEP } },
    nose: { d: circle(12, 17.4, 1), fill: 1, sleeping: SLEEP },
  },
  transitions: {
    'awake>sleeping': {
      eyeL: { span: 0.4 },
      eyeR: { span: 0.4 },
      lidL: { delay: 0.3, span: 0.5, ease: 'out' },
      lidR: { delay: 0.3, span: 0.5, ease: 'out' },
      head: { delay: 0.2, span: 0.8, ease: 'inOut' },
      nose: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
    'sleeping>awake': {
      lidL: { span: 0.4 },
      lidR: { span: 0.4 },
      head: { span: 0.6, ease: 'outBack' },
      nose: { span: 0.6, ease: 'outBack' },
      eyeL: { delay: 0.4, span: 0.6, ease: 'outBack' },
      eyeR: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
  loops: {
    sleeping: (t) => {
      const b = { y: Math.sin(t / 600) * 0.4 };
      return { head: b, nose: b, lidL: b, lidR: b };
    },
  },
}));
