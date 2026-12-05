/** @mc-source  Account Balance: hidden ↔ visible — the eye opens and the masked dots stretch into the amount bar. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const dots = [5.5, 9.83, 14.17, 18.5];
const bar = [[5, 8.8], [8.4, 12.4], [11.6, 15.6], [15.2, 19]];

export default registerMorpCon(defineMorpCon({
  name: 'balance',
  title: 'Account Balance',
  category: 'money',
  tier: 'paid',
  tags: ['balance', 'account', 'hide amount', 'privacy', 'total'],
  states: ['hidden', 'visible'],
  duration: 560,
  parts: {
    lidT: { d: 'M 4 9.5 Q 12 14 20 9.5', visible: { d: 'M 4 9.5 Q 12 1.5 20 9.5' } },
    lidB: { d: 'M 4 9.5 Q 12 14 20 9.5', visible: { d: 'M 4 9.5 Q 12 17.5 20 9.5' } },
    pupil: { d: circle(12, 9.5, 1.8), fill: 1, origin: [12, 9.5], scale: 0, opacity: 0, visible: { scale: 1, opacity: 1 } },
    ...Object.fromEntries(dots.map((x, i) => [`d${i}`, { d: line(x, 19, x + 0.01, 19), visible: { d: line(bar[i][0], 19, bar[i][1], 19) } }])),
  },
  transitions: {
    'hidden>visible': {
      lidT: { span: 0.55, ease: 'outBack' }, lidB: { span: 0.55, ease: 'outBack' },
      pupil: { delay: 0.35, span: 0.45, ease: 'outBack' },
      ...Object.fromEntries(dots.map((x, i) => [`d${i}`, { delay: 0.3 + i * 0.06, span: 0.5, ease: 'out' }])),
    },
    'visible>hidden': {
      pupil: { span: 0.3 },
      lidT: { delay: 0.1, span: 0.5 }, lidB: { delay: 0.1, span: 0.5 },
      ...Object.fromEntries(dots.map((x, i) => [`d${i}`, { delay: 0.2 + (3 - i) * 0.06, span: 0.5 }])),
    },
  },
}));
