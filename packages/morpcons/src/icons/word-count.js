/** @mc-source  Word Count: idle ↔ counting — beside the text lines a tally adds a third mark and a slash strikes across the bundle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'word-count',
  title: 'Word Count',
  category: 'text',
  tier: 'paid',
  tags: ['word count', 'characters', 'count', 'length', 'stats', 'words'],
  states: ['idle', 'counting'],
  duration: 680,
  parts: {
    l1: { d: line(3, 6, 10, 6) },
    l2: { d: line(3, 12, 10, 12) },
    l3: { d: line(3, 18, 7, 18) },
    t1: { d: line(14, 7, 14, 17) },
    t2: { d: line(17, 7, 17, 17) },
    t3: { d: line(20, 7, 20, 17), origin: [20, 17], scale: 0, opacity: 0, counting: { scale: 1, opacity: 1 } },
    slash: { d: line(12.5, 15.5, 21.5, 8.5), draw: 0, counting: { draw: 1 } },
  },
  transitions: {
    'idle>counting': {
      t3: { span: 0.45, ease: 'outBack' },
      slash: { delay: 0.45, span: 0.45, ease: 'out', pop: 0.1 },
    },
    'counting>idle': {
      slash: { span: 0.4, ease: 'in' },
      t3: { delay: 0.35, span: 0.45, ease: 'in' },
    },
  },
}));
