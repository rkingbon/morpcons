/** @mc-source  Flag → Flagged — the cloth ripples through a wave and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// k flips the wave phase: 1 = crest-then-trough, -1 = trough-then-crest.
const cloth = (k) => {
  const a = 1.5 * k;
  return `M 5 4 C 7.5 ${4 - a} 10 ${4 - a} 12.5 4 C 15 ${4 + a} 17.5 ${4 + a} 20 4 L 20 14 C 17.5 ${14 + a} 15 ${14 + a} 12.5 14 C 10 ${14 - a} 7.5 ${14 - a} 5 14 Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'flag',
  title: 'Flag',
  category: 'actions',
  tier: 'paid',
  tags: ['flag', 'report', 'mark', 'milestone', 'flagged', 'important', 'priority'],
  states: ['idle', 'flagged'],
  duration: 600,
  parts: {
    pole: { d: line(5, 21.5, 5, 3) },
    cloth: { d: cloth(1), origin: [5, 4], flagged: { d: cloth(-1), fill: 1 } },
  },
  transitions: {
    'idle>flagged': { cloth: { ease: 'spring', wiggle: 5 } },
    'flagged>idle': { cloth: { ease: 'spring' } },
  },
}));
