/** @mc-source  Coffee: empty ↔ full — coffee rises from the bottom of the mug, then two steam curls drift up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, rect } from '../shapes.js';

const curl = (x) => blob([[x, 6.5], [x + 1, 5.2], [x, 3.9], [x + 1, 2.6]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'coffee',
  title: 'Coffee',
  category: 'food',
  tier: 'free',
  tags: ['coffee', 'mug', 'cafe', 'espresso', 'break'],
  states: ['empty', 'full'],
  duration: 560,
  parts: {
    mug: { d: 'M 3 9 L 16 9 L 16 17 A 3 3 0 0 1 13 20 L 6 20 A 3 3 0 0 1 3 17 Z' },
    handle: { d: 'M 16 11 L 17.5 11 A 2.5 2.5 0 0 1 17.5 16 L 16 16' },
    coffee: { d: rect(6, 17, 7, 0, 0), fill: 1, opacity: 0, full: { d: rect(6, 12.5, 7, 4.5, 1), opacity: 1 } },
    steamA: { d: curl(7), draw: 0, y: 1.5, full: { draw: 1, y: 0 } },
    steamB: { d: curl(11), draw: 0, y: 1.5, full: { draw: 1, y: 0 } },
  },
  loops: {
    full: (t) => ({
      steamA: { y: Math.sin(t / 380) * 0.4 },
      steamB: { y: Math.sin(t / 380 + 1.6) * 0.4 },
    }),
  },
  transitions: {
    'empty>full': {
      coffee: { span: 0.6, ease: 'out' },
      steamA: { delay: 0.45, span: 0.55, ease: 'out' },
      steamB: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'full>empty': {
      steamA: { span: 0.35 },
      steamB: { span: 0.35 },
      coffee: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
