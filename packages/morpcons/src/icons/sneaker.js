/** @mc-source  Sneaker: untied ↔ tied — the loose laces swing up, cross and pull into a bow on the instep. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const open = { closed: false };
const K = [11.3, 10.8];

export default registerMorpCon(defineMorpCon({
  name: 'sneaker',
  title: 'Sneaker',
  category: 'fitness',
  tier: 'paid',
  tags: ['sneaker', 'shoe', 'trainer', 'running', 'laces'],
  states: ['untied', 'tied'],
  duration: 560,
  parts: {
    upper: { d: 'M 3 19 L 3 7 L 7.5 7 C 8 9.5 10 11 12.5 11.4 L 17.5 12.6 C 20 13.2 21 15 21 17 L 21 19 Z' },
    sole: { d: line(3, 15.5, 7, 15.5) },
    loopL: { d: blob([K, [10.9, 12.6], [10.4, 14.2], [10, 15.8], [9.8, 17.5]], open), tied: { d: blob([K, [10.8, 7.5], [11.5, 5], [14, 5.8], K], open) } },
    loopR: { d: blob([K, [12.3, 12.6], [13, 14.2], [13.8, 15.8], [14.5, 17.5]], open), tied: { d: blob([K, [14, 7.5], [16.8, 7.5], [16.5, 10.2], K], open) } },
  },
  transitions: {
    'untied>tied': {
      loopL: { span: 0.85, ease: 'outBack' },
      loopR: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
    'tied>untied': {
      loopL: { span: 0.8, ease: 'out' },
      loopR: { delay: 0.1, span: 0.8, ease: 'out' },
    },
  },
}));
