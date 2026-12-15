/** @mc-source  Fork: idle ↔ forked — the single line splits into a Y and the top node divides in two. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'repo-fork',
  title: 'Fork',
  category: 'developer',
  tier: 'paid',
  tags: ['fork', 'repository', 'copy', 'git', 'clone', 'branch'],
  states: ['idle', 'forked'],
  duration: 560,
  parts: {
    root: { d: circle(12, 18, 3) },
    armL: { d: 'M 12 15 C 12 13 12 11 12 9', forked: { d: 'M 12 15 C 12 12 6 12.5 6 9' } },
    armR: { d: 'M 12 15 C 12 13 12 11 12 9', forked: { d: 'M 12 15 C 12 12 18 12.5 18 9' } },
    nodeL: { d: circle(12, 6, 3), forked: { d: circle(6, 6, 3) } },
    nodeR: { d: circle(12, 6, 3), forked: { d: circle(18, 6, 3) } },
  },
  transitions: {
    'idle>forked': { nodeL: { ease: 'outBack' }, nodeR: { ease: 'outBack' } },
    'forked>idle': { nodeL: { ease: 'inOut' }, nodeR: { ease: 'inOut' } },
  },
}));
