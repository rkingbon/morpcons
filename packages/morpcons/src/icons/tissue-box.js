/** @mc-source  Tissues: idle → pulled — the tissue stretches up out of the slot; on the way back the next one pops up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, rect } from '../shapes.js';

const tissue = (pts) => blob(pts, { closed: false });
const poke = tissue([[8.5, 11], [9.4, 8.4], [12, 6.5, 0], [14.6, 8.4], [15.5, 11]]);
const tall = tissue([[8.5, 11], [8.2, 6.8], [10.8, 2.5, 0], [14.6, 5.6], [15.5, 11]]);

export default registerMorpCon(defineMorpCon({
  name: 'tissue-box',
  title: 'Tissues',
  category: 'health',
  tier: 'paid',
  tags: ['tissue', 'box', 'cold', 'allergy', 'sneeze'],
  states: ['idle', 'pulled'],
  duration: 560,
  revert: { pulled: 1500 },
  parts: {
    box: { d: rect(3, 11, 18, 10, 2.5) },
    next: { d: poke, origin: [12, 11], pulled: { scale: 0, opacity: 0 } },
    pulledT: { d: poke, opacity: 0, pulled: { d: tall, opacity: 1 } },
  },
  transitions: {
    'idle>pulled': {
      next: { span: 0.05 },
      pulledT: { span: 0.75, ease: 'outBack' },
    },
    'pulled>idle': {
      pulledT: { span: 0.35, ease: 'out' },
      next: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));
