/** @mc-source  Moodboard: empty ↔ pinned — images drop onto the masonry board one by one and settle at a slight tilt. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// Masonry board: tall top-left, small top-right, tall bottom-right, wide bottom-left.
const T = [
  [3, 3, 8, 10],
  [15, 3, 6, 6],
  [15, 13, 6, 8],
  [3, 17, 8, 4],
];
const TILT = [-4, 5, -5, 3];
const FILLED = [1, 0, 1, 0];
const parts = {};
T.forEach(([x, y, w, h], i) => {
  parts[`t${i}`] = {
    d: rect(x, y, w, h, 1.5),
    origin: [x + w / 2, y + h / 2],
    pinned: { fill: FILLED[i], rotate: TILT[i] },
  };
});

export default registerMorpCon(defineMorpCon({
  name: 'moodboard',
  title: 'Moodboard',
  category: 'creative',
  tier: 'paid',
  tags: ['moodboard', 'inspiration', 'board', 'collage'],
  states: ['empty', 'pinned'],
  duration: 600,
  parts,
  transitions: {
    'empty>pinned': Object.fromEntries(Object.keys(parts).map((k, i) => [k, { delay: i * 0.12, span: 0.64, ease: 'outBack', pop: 0.12 }])),
    'pinned>empty': Object.fromEntries(Object.keys(parts).map((k, i) => [k, { delay: (3 - i) * 0.08, span: 0.76 }])),
  },
}));
