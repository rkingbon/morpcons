/** @mc-source  Whisk: idle ↔ whisking — a swirl line draws round the bowl and the whisk swings back and forth through it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const swing = { origin: [12, 3] };

export default registerMorpCon(defineMorpCon({
  name: 'whisk',
  title: 'Whisk',
  category: 'food',
  tier: 'paid',
  tags: ['whisk', 'baking', 'mix', 'beat', 'kitchen'],
  states: ['idle', 'whisking'],
  duration: 560,
  parts: {
    bowl: { d: 'M 3 13 C 3 18 7 21 12 21 C 17 21 21 18 21 13' },
    swirl: { d: 'M 6 15.5 A 6 2.4 0 0 0 18 15.5', draw: 0, whisking: { draw: 1 } },
    handle: { d: line(12, 2.5, 12, 6.5), ...swing },
    outer: { d: blob([[10.5, 6.5], [8, 11.5], [12, 16.5], [16, 11.5], [13.5, 6.5]], { closed: false }), ...swing },
    inner: { d: blob([[11.3, 6.5], [10.3, 11.5], [12, 16.5]], { closed: false }), ...swing },
    inner2: { d: blob([[12.7, 6.5], [13.7, 11.5], [12, 16.5]], { closed: false }), ...swing },
  },
  loops: {
    whisking: (t) => {
      const r = Math.sin(t / 130) * 10;
      return { handle: { rotate: r }, outer: { rotate: r }, inner: { rotate: r }, inner2: { rotate: r } };
    },
  },
  transitions: {
    'idle>whisking': {
      handle: { span: 0.6, wiggle: 10 },
      outer: { span: 0.6, wiggle: 10 },
      inner: { span: 0.6, wiggle: 10 },
      inner2: { span: 0.6, wiggle: 10 },
      swirl: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'whisking>idle': {
      swirl: { span: 0.4 },
      handle: { delay: 0.1, span: 0.7 },
      outer: { delay: 0.1, span: 0.7 },
      inner: { delay: 0.1, span: 0.7 },
      inner2: { delay: 0.1, span: 0.7 },
    },
  },
}));
