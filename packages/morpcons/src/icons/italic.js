/** @mc-source  Italic: off ↔ on — an upright I leans right into a slanted I while its serifs slide apart to follow the stem. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'italic',
  title: 'Italic',
  category: 'text',
  tier: 'free',
  tags: ['italic', 'emphasis', 'slant', 'format', 'text', 'i'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    stem: { d: line(12, 4, 12, 20), on: { d: line(15, 4, 9, 20) } },
    top: { d: line(8, 4, 16, 4), on: { d: line(11, 4, 19, 4) } },
    bottom: { d: line(8, 20, 16, 20), on: { d: line(5, 20, 13, 20) } },
  },
  timing: {
    stem: { ease: 'outBack' },
    top: { delay: 0.1, span: 0.9, ease: 'outBack' },
    bottom: { delay: 0.1, span: 0.9, ease: 'outBack' },
  },
}));
