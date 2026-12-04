/** @mc-source  Baseball: idle ↔ hit — the bat swings round from the shoulder, cracks the ball with a burst, and the ball flies off up and away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const PIVOT = [5, 19.5];
const HIT = [16, 13];
const AWAY = [19.5, 4.5];

const burst = {};
[-60, 0, 60].forEach((a, i) => {
  const [x1, y1] = polar(...HIT, 2.5, a - 45);
  const [x2, y2] = polar(...HIT, 3, a - 45);
  const [x3, y3] = polar(...HIT, 3.5, a - 45);
  const [x4, y4] = polar(...HIT, 5, a - 45);
  burst[`b${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, hit: { d: line(x3, y3, x4, y4) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'baseball',
  title: 'Baseball',
  category: 'fitness',
  tier: 'paid',
  tags: ['baseball', 'bat', 'ball', 'softball', 'hit'],
  states: ['idle', 'hit'],
  duration: 620,
  parts: {
    bat: {
      d: 'M 4.2 20 L 4.2 15 L 3.2 8 A 1.8 1.8 0 0 1 6.8 8 L 5.8 15 L 5.8 20 Z',
      origin: PIVOT,
      rotate: 10,
      hit: { rotate: 72 },
    },
    knob: { d: line(3.2, 20.5, 6.8, 20.5), origin: PIVOT, rotate: 10, hit: { rotate: 72 } },
    ball: { d: circle(...HIT, 2.4), hit: { d: circle(...AWAY, 1.6) } },
    ...burst,
  },
  transitions: {
    'idle>hit': {
      bat: { span: 0.55, ease: 'in' },
      knob: { span: 0.55, ease: 'in' },
      ball: { delay: 0.45, span: 0.55, ease: 'out' },
      ...Object.fromEntries(Object.keys(burst).map((k) => [k, { delay: 0.4, span: 0.6, flash: 1, ease: 'out' }])),
    },
    'hit>idle': {
      ball: { span: 0.5, ease: 'inOut' },
      bat: { delay: 0.2, span: 0.8, ease: 'inOut' },
      knob: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
