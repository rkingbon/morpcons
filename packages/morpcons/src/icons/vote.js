/** @mc-source  Vote: none → up → down — the chosen arrow fills and pops in its direction. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

const up = polygon([12, 3.5], [18.5, 10], [5.5, 10]);
const down = polygon([5.5, 14], [18.5, 14], [12, 20.5]);

export default registerMorpCon(defineMorpCon({
  name: 'vote',
  title: 'Vote',
  category: 'community',
  tier: 'paid',
  tags: ['vote', 'upvote', 'downvote', 'arrow', 'rate', 'up', 'down', 'karma'],
  states: ['none', 'up', 'down'],
  duration: 460,
  parts: {
    up: { d: up, origin: [12, 8], up: { fill: 1 } },
    down: { d: down, origin: [12, 16], down: { fill: 1 } },
  },
  transitions: {
    'none>up': { up: { pop: 0.18, hop: 2, ease: 'out' } },
    'down>up': { up: { pop: 0.18, hop: 2, ease: 'out' }, down: { span: 0.5 } },
    'up>down': { down: { pop: 0.18, hop: -2, ease: 'out' }, up: { span: 0.5 } },
    'none>down': { down: { pop: 0.18, hop: -2, ease: 'out' } },
  },
}));
