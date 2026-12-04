/** @mc-source  Bear: awake ↔ hibernating — the eyes close into lids and the head sinks down, nose and all. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, ellipsePts } from '../shapes.js';

const lid = (x) => blob([[x - 1.7, 12.2], [x, 13.1], [x + 1.7, 12.2]], { closed: false });
const SLEEP = { y: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'bear',
  title: 'Bear',
  category: 'creatures',
  tier: 'paid',
  tags: ['bear', 'wild', 'forest', 'teddy', 'hibernate'],
  states: ['awake', 'hibernating'],
  duration: 560,
  parts: {
    head: { d: blob(ellipsePts(12, 13, 8, 7.6, 12)), hibernating: SLEEP },
    earL: { d: arc(5.8, 6.6, 2.6, -250, -10), hibernating: SLEEP },
    earR: { d: arc(18.2, 6.6, 2.6, -170, 70), hibernating: SLEEP },
    eyeL: { d: circle(8.8, 12, 0.9), fill: 1, origin: [8.8, 12], scale: 1, hibernating: { scale: 0, ...SLEEP } },
    eyeR: { d: circle(15.2, 12, 0.9), fill: 1, origin: [15.2, 12], scale: 1, hibernating: { scale: 0, ...SLEEP } },
    lidL: { d: lid(8.8), draw: 0, hibernating: { draw: 1, ...SLEEP } },
    lidR: { d: lid(15.2), draw: 0, hibernating: { draw: 1, ...SLEEP } },
    nose: { d: circle(12, 15.8, 1.2), fill: 1, hibernating: SLEEP },
  },
  transitions: {
    'awake>hibernating': {
      eyeL: { span: 0.4 },
      eyeR: { span: 0.4 },
      lidL: { delay: 0.3, span: 0.5, ease: 'out' },
      lidR: { delay: 0.3, span: 0.5, ease: 'out' },
      head: { delay: 0.15, span: 0.85, ease: 'inOut' },
      earL: { delay: 0.15, span: 0.85, ease: 'inOut' },
      earR: { delay: 0.15, span: 0.85, ease: 'inOut' },
      nose: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
    'hibernating>awake': {
      lidL: { span: 0.4 },
      lidR: { span: 0.4 },
      head: { span: 0.6, ease: 'outBack' },
      earL: { span: 0.6, ease: 'outBack' },
      earR: { span: 0.6, ease: 'outBack' },
      nose: { span: 0.6, ease: 'outBack' },
      eyeL: { delay: 0.4, span: 0.6, ease: 'outBack' },
      eyeR: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
  loops: {
    hibernating: (t) => {
      const b = { y: Math.sin(t / 650) * 0.4 };
      return { head: b, earL: b, earR: b, lidL: b, lidR: b, nose: b };
    },
  },
}));
