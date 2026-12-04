/** @mc-source  Answer Sheet: blank ↔ filled — one bubble per row fills in, row by row, with a small pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const ROWS = [7, 12, 17];
const COLS = [8.5, 15.5];
const PICK = [0, 1, 0]; // which bubble gets filled in each row

const bubbles = {};
const fillIn = {};
const fillOut = {};
ROWS.forEach((y, r) => {
  COLS.forEach((x, c) => {
    const key = `b${r}${c}`;
    const picked = PICK[r] === c;
    bubbles[key] = { d: circle(x, y, 1.5), origin: [x, y], ...(picked ? { filled: { fill: 1 } } : {}) };
    if (picked) {
      fillIn[key] = { delay: 0.1 + r * 0.28, span: 0.32, ease: 'out', pop: 0.2 };
      fillOut[key] = { delay: (2 - r) * 0.2, span: 0.4 };
    }
  });
});

export default registerMorpCon(defineMorpCon({
  name: 'answer-sheet',
  title: 'Answer Sheet',
  category: 'learning',
  tier: 'paid',
  tags: ['answer sheet', 'bubble sheet', 'multiple choice', 'exam', 'omr'],
  states: ['blank', 'filled'],
  duration: 640,
  parts: {
    sheet: { d: rect(4, 2, 16, 20, 2.5) },
    ...bubbles,
  },
  transitions: {
    'blank>filled': fillIn,
    'filled>blank': fillOut,
  },
}));
