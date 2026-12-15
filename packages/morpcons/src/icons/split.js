/** @mc-source  Split: single ↔ split — one arrow forks at the middle; the two branches bend up-right and down-right, each head turning with it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const straight = 'M 10 12 C 13 12 16 12 20 12';
const flatHead = poly([16, 8], [20, 12], [16, 16]);

export default registerMorpCon(defineMorpCon({
  name: 'split',
  title: 'Split',
  category: 'pointers',
  tier: 'free',
  tags: ['split', 'fork', 'divide', 'branch', 'diverge', 'separate'],
  states: ['single', 'split'],
  duration: 540,
  parts: {
    stem: { d: line(3, 12, 10, 12) },
    branchU: { d: straight, split: { d: 'M 10 12 C 13 12 15 8.5 19.5 4.5' } },
    branchD: { d: straight, split: { d: 'M 10 12 C 13 12 15 15.5 19.5 19.5' } },
    headU: { d: flatHead, split: { d: poly([14.5, 4.5], [19.5, 4.5], [19.5, 9.5]) } },
    headD: { d: flatHead, split: { d: poly([14.5, 19.5], [19.5, 19.5], [19.5, 14.5]) } },
  },
  timing: {
    branchU: { ease: 'outBack' }, branchD: { ease: 'outBack' },
    headU: { ease: 'outBack' }, headD: { ease: 'outBack' },
  },
  transitions: {
    'split>single': {
      branchU: { ease: 'inOut' }, branchD: { ease: 'inOut' },
      headU: { ease: 'inOut' }, headD: { ease: 'inOut' },
    },
  },
}));
