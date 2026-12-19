/** @mc-source  Bento Grid: idle ↔ rearranged — in a grid of mixed-size tiles the large tile and the tall tile beside it trade places, each resizing into the other's slot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'bento',
  title: 'Bento Grid',
  category: 'layout',
  tier: 'paid',
  tags: ['bento', 'grid', 'tiles', 'cards', 'layout', 'features'],
  states: ['idle', 'rearranged'],
  duration: 760,
  parts: {
    big: { d: rect(3, 3, 11, 10, 2), rearranged: { d: rect(10, 3, 11, 10, 2) } },
    tall: { d: rect(16, 3, 5, 10, 2), rearranged: { d: rect(3, 3, 5, 10, 2) } },
    small: { d: rect(3, 15, 6, 6, 2) },
    wide: { d: rect(11, 15, 10, 6, 2) },
  },
  timing: {
    tall: { span: 0.7, ease: 'inOut' },
    big: { delay: 0.15, span: 0.75, ease: 'outBack' },
  },
}));
