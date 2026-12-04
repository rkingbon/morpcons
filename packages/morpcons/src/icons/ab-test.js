/** @mc-source  A/B Test: a ↔ b — two panels side by side; the chosen one fills solid and lifts while the other settles back. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'ab-test',
  title: 'A/B Test',
  category: 'lab',
  tier: 'free',
  tags: ['ab', 'test', 'experiment', 'variant', 'split'],
  states: ['a', 'b'],
  duration: 480,
  parts: {
    left: { d: rect(3, 7, 7.5, 13, 2), fill: 1, y: -2, b: { fill: 0, y: 0 } },
    right: { d: rect(13.5, 7, 7.5, 13, 2), fill: 0, y: 0, b: { fill: 1, y: -2 } },
    markL: { d: line(6.75, 3.5, 6.75, 3.5), opacity: 1, b: { opacity: 0 } },
    markR: { d: line(17.25, 3.5, 17.25, 3.5), opacity: 0, b: { opacity: 1 } },
  },
  transitions: {
    'a>b': {
      left: { span: 0.7, ease: 'out' },
      right: { delay: 0.2, span: 0.8, ease: 'outBack' },
      markL: { span: 0.4 },
      markR: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'b>a': {
      right: { span: 0.7, ease: 'out' },
      left: { delay: 0.2, span: 0.8, ease: 'outBack' },
      markR: { span: 0.4 },
      markL: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));
