/** @mc-source  Share → Shared — the arrow dives into the box and folds into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'share',
  title: 'Share',
  category: 'community',
  tier: 'free',
  tags: ['share', 'export', 'send', 'ios', 'social', 'shared', 'done'],
  states: ['idle', 'shared'],
  revert: { shared: 1600 },
  duration: 520,
  parts: {
    box: { d: 'M 8 10 L 6 10 A 2 2 0 0 0 4 12 L 4 19 A 2 2 0 0 0 6 21 L 18 21 A 2 2 0 0 0 20 19 L 20 12 A 2 2 0 0 0 18 10 L 16 10' },
    stem: { d: line(12, 15, 12, 3), shared: { d: line(12, 15, 12, 12), draw: 0 } },
    head: { d: poly([8, 7], [12, 3], [16, 7]), shared: { d: poly([8.2, 14.6], [11, 17.4], [16, 12.2]) } },
  },
  transitions: {
    'idle>shared': {
      stem: { span: 0.5, ease: 'in' },
      head: { span: 1, ease: 'outBack' },
      box: { delay: 0.45, span: 0.55, pop: 0.06 },
    },
    'shared>idle': { head: { ease: 'outBack' }, stem: { delay: 0.3, span: 0.7, ease: 'out' } },
  },
}));
