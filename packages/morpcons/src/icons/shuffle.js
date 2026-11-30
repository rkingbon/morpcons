/** @mc-source  Shuffle off ↔ on — two parallel tracks swing across each other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const track = (y0, y1) => `M 3 ${y0} L 6 ${y0} C 11 ${y0} 13 ${y1} 18 ${y1} L 20.5 ${y1}`;

export default registerMorpCon(defineMorpCon({
  name: 'shuffle',
  title: 'Shuffle',
  category: 'audio-video',
  tier: 'paid',
  tags: ['shuffle', 'random', 'mix', 'playlist', 'order', 'music', 'on', 'off'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: track(17, 17), maskWidth: 2.6, on: { d: track(17, 7) } },
    upper: { d: track(7, 7), mask: 'cut', on: { d: track(7, 17) } },
    lower: { d: track(17, 17), on: { d: track(17, 7) } },
    headTop: { d: poly([18, 4], [21, 7], [18, 10]), origin: [21, 7] },
    headBottom: { d: poly([18, 14], [21, 17], [18, 20]), origin: [21, 17] },
  },
  timing: {
    upper: { ease: 'outBack' },
    lower: { ease: 'outBack' },
    cut: { ease: 'outBack' },
  },
  transitions: {
    'off>on': { headTop: { delay: 0.4, span: 0.6, pop: 0.3 }, headBottom: { delay: 0.45, span: 0.55, pop: 0.3 } },
  },
}));
