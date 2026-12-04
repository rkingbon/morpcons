/** @mc-source  Soup: cold ↔ hot — steam curls rise from the bowl and a spoon dips in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const curl = (x) => blob([[x, 9], [x + 1, 7.5], [x, 6], [x + 1, 4.5]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'soup',
  title: 'Soup',
  category: 'food',
  tier: 'paid',
  tags: ['soup', 'bowl', 'stew', 'broth', 'warm'],
  states: ['cold', 'hot'],
  duration: 600,
  parts: {
    bowl: { d: 'M 3 12 A 9 8 0 0 0 21 12' },
    rim: { d: line(2.5, 12, 21.5, 12) },
    foot: { d: line(9, 21.5, 15, 21.5) },
    steamA: { d: curl(7), draw: 0, y: 1.5, hot: { draw: 1, y: 0 } },
    steamB: { d: curl(11.5), draw: 0, y: 1.5, hot: { draw: 1, y: 0 } },
    spoon: { d: line(19.5, 3, 15.5, 11), draw: 0, hot: { draw: 1 } },
  },
  loops: {
    hot: (t) => ({
      steamA: { y: Math.sin(t / 380) * 0.4 },
      steamB: { y: Math.sin(t / 380 + 1.6) * 0.4 },
    }),
  },
  transitions: {
    'cold>hot': {
      spoon: { span: 0.5, ease: 'out' },
      steamA: { delay: 0.4, span: 0.6, ease: 'out' },
      steamB: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'hot>cold': {
      steamA: { span: 0.35 },
      steamB: { span: 0.35 },
      spoon: { delay: 0.2, span: 0.6, ease: 'inOut' },
    },
  },
}));
