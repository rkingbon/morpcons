/** @mc-source  Finish Line: idle ↔ crossed — the tape snaps in the middle and its two ends flutter down from the posts. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, polar } from '../shapes.js';

const open = { closed: false };
const burst = {};
[-60, 0, 60].forEach((a, i) => {
  const [x1, y1] = polar(12, 9, 1.5, a - 90);
  const [x2, y2] = polar(12, 9, 2, a - 90);
  const [x3, y3] = polar(12, 9, 3, a - 90);
  const [x4, y4] = polar(12, 9, 4.5, a - 90);
  burst[`b${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, crossed: { d: line(x3, y3, x4, y4) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'finish-line',
  title: 'Finish Line',
  category: 'fitness',
  tier: 'paid',
  tags: ['finish', 'line', 'race', 'goal', 'complete'],
  states: ['idle', 'crossed'],
  duration: 620,
  parts: {
    postL: { d: line(4, 4, 4, 21) },
    postR: { d: line(20, 4, 20, 21) },
    tapeL: { d: blob([[4, 9], [8, 9], [12, 9]], open), origin: [4, 9], crossed: { d: blob([[4, 9], [6.6, 12.5], [6, 17]], open) } },
    tapeR: { d: blob([[20, 9], [16, 9], [12, 9]], open), origin: [20, 9], crossed: { d: blob([[20, 9], [17.4, 12.5], [18, 17]], open) } },
    ...burst,
  },
  loops: {
    crossed: (t) => ({ tapeL: { rotate: 4 * Math.sin(t / 220) }, tapeR: { rotate: -4 * Math.sin(t / 220 + 0.8) } }),
  },
  transitions: {
    'idle>crossed': {
      tapeL: { span: 0.85, ease: 'spring' },
      tapeR: { span: 0.85, ease: 'spring' },
      ...Object.fromEntries(Object.keys(burst).map((k) => [k, { span: 0.6, flash: 1, ease: 'out' }])),
    },
    'crossed>idle': { tapeL: { ease: 'inOut' }, tapeR: { ease: 'inOut' } },
  },
}));
