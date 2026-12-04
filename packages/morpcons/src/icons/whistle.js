/** @mc-source  Whistle: idle ↔ blowing — the whistle tips up and three sound lines burst from its window. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const O = [12, 14];

const sounds = {};
[[8.5, 6, 7.5, 3.5], [12, 5.5, 12, 3], [15.5, 6, 16.5, 3.5]].forEach(([x1, y1, x2, y2], i) => {
  sounds[`s${i}`] = { d: line(x1, y1, x2, y2), draw: 0, blowing: { draw: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'whistle',
  title: 'Whistle',
  category: 'fitness',
  tier: 'paid',
  tags: ['whistle', 'referee', 'coach', 'start', 'foul'],
  states: ['idle', 'blowing'],
  duration: 520,
  parts: {
    body: { d: 'M 15 12.5 A 5.5 5.5 0 1 1 9.5 9.5 L 21 9.5 L 21 12.5 Z', origin: O, blowing: { rotate: -8 } },
    pea: { d: circle(9.5, 15, 1), fill: 1, origin: O, blowing: { rotate: -8 } },
    ...sounds,
  },
  loops: {
    blowing: (t) => ({
      s0: { opacity: 0.7 + 0.3 * Math.sin(t / 90) },
      s1: { opacity: 0.7 + 0.3 * Math.sin(t / 90 + 2) },
      s2: { opacity: 0.7 + 0.3 * Math.sin(t / 90 + 4) },
    }),
  },
  transitions: {
    'idle>blowing': {
      body: { span: 0.5, ease: 'outBack' },
      pea: { span: 0.5, ease: 'outBack' },
      s0: { delay: 0.3, span: 0.5, ease: 'out' },
      s1: { delay: 0.38, span: 0.5, ease: 'out' },
      s2: { delay: 0.46, span: 0.5, ease: 'out' },
    },
    'blowing>idle': {
      s0: { span: 0.35 }, s1: { span: 0.35 }, s2: { span: 0.35 },
      body: { delay: 0.2, span: 0.8 },
      pea: { delay: 0.2, span: 0.8 },
    },
  },
}));
