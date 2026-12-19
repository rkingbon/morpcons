/** @mc-source  Poll: idle ↔ voted — the three answer bars grow to their results, the top one fills and a check ticks in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const bar = (y, w) => rect(3, y, w, 5, 2.5);
const CHECK = poly([17.2, 6.2], [18.9, 7.9], [21.8, 4.6]);

export default registerMorpCon(defineMorpCon({
  name: 'poll',
  title: 'Poll',
  category: 'community',
  tier: 'free',
  tags: ['poll', 'survey', 'vote', 'opinion', 'question', 'choices'],
  states: ['idle', 'voted'],
  duration: 680,
  parts: {
    b1: { d: bar(3.5, 9), voted: { d: bar(3.5, 11.5), fill: 1 } },
    b2: { d: bar(9.5, 15), voted: { d: bar(9.5, 8) } },
    b3: { d: bar(15.5, 6.5), voted: { d: bar(15.5, 5) } },
    check: { d: CHECK, draw: 0, voted: { draw: 1 } },
  },
  transitions: {
    'idle>voted': {
      b1: { span: 0.6, ease: 'outBack' }, b2: { delay: 0.1, span: 0.6, ease: 'outBack' }, b3: { delay: 0.2, span: 0.6, ease: 'outBack' },
      check: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'voted>idle': { check: { span: 0.35 }, b1: { delay: 0.2, span: 0.7 }, b2: { delay: 0.25, span: 0.7 }, b3: { delay: 0.3, span: 0.7 } },
  },
}));
