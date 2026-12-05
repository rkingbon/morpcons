/** @mc-source  Toaster: idle ↔ popped — the lever springs up and two slices of toast pop up out of the slots with a bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// A slice is an open outline rising out of the slot line at y = 10; only its top moves.
const slice = (x, t) => `M ${x} 10 L ${x} ${t + 1.6} C ${x} ${t - 0.6} ${x + 4.5} ${t - 0.6} ${x + 4.5} ${t + 1.6} L ${x + 4.5} 10`;

export default registerMorpCon(defineMorpCon({
  name: 'toaster',
  title: 'Toaster',
  category: 'household',
  tier: 'paid',
  tags: ['toaster', 'toast', 'breakfast', 'kitchen', 'bread'],
  states: ['idle', 'popped'],
  duration: 560,
  parts: {
    body: { d: rect(3, 10, 18, 10.5, 3.5) },
    s1: { d: slice(6.5, 7.6), popped: { d: slice(6.5, 3) } },
    s2: { d: slice(13, 7.6), popped: { d: slice(13, 3.6) } },
    lever: { d: line(15, 17.5, 17.5, 17.5), popped: { d: line(15, 13.5, 17.5, 13.5) } },
  },
  transitions: {
    'idle>popped': {
      lever: { span: 0.35, ease: 'out' },
      s1: { delay: 0.1, span: 0.8, ease: 'outBack' },
      s2: { delay: 0.18, span: 0.8, ease: 'outBack' },
    },
    'popped>idle': { s1: { span: 0.6 }, s2: { span: 0.6 }, lever: { delay: 0.4, span: 0.6 } },
  },
}));
