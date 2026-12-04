/** @mc-source  Split-Flap Display: idle ↔ flipping — the top half of the S folds down to the hinge, then the bottom half of the next letter (O) unfolds. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const open = { closed: false };
const H = 12; // hinge
// squash every point toward the hinge; same structure, so it morphs from flat to full
const half = (pts, k) => blob(pts.map(([x, y, s]) => (s === undefined ? [x, H + (y - H) * k] : [x, H + (y - H) * k, s])), open);

const S_TOP = [[15.2, 8.2], [12.2, 6], [8.8, 8.4], [10.4, 11.2], [12, 12, 0]];
const S_BOT = [[12, 12, 0], [13.8, 12.8], [15.2, 15.2], [11.8, 18], [8.6, 15.8]];
const O_TOP = [[8.6, 12, 0], [9.2, 8], [12, 6], [14.8, 8], [15.4, 12, 0]];
const O_BOT = [[8.6, 12, 0], [9.2, 16], [12, 18], [14.8, 16], [15.4, 12, 0]];
const FLAT = 0.03;

const cardTop = 'M 3 10.5 L 3 6 A 3 3 0 0 1 6 3 L 18 3 A 3 3 0 0 1 21 6 L 21 10.5';
const cardBot = 'M 3 13.5 L 3 18 A 3 3 0 0 0 6 21 L 18 21 A 3 3 0 0 0 21 18 L 21 13.5';

export default registerMorpCon(defineMorpCon({
  name: 'split-flap',
  title: 'Split-Flap Display',
  category: 'type',
  tier: 'paid',
  tags: ['split flap', 'flip board', 'departure board', 'letters', 'display', 'solari'],
  states: ['idle', 'flipping'],
  duration: 640,
  parts: {
    cardTop: { d: cardTop },
    cardBot: { d: cardBot },
    oTop: { d: half(S_TOP, 1), flipping: { d: half(S_TOP, FLAT), opacity: 0 } },
    oBot: { d: half(S_BOT, 1), flipping: { opacity: 0 } },
    nTop: { d: half(O_TOP, 1), opacity: 0, flipping: { opacity: 1 } },
    nBot: { d: half(O_BOT, FLAT), opacity: 0, flipping: { d: half(O_BOT, 1), opacity: 1 } },
  },
  transitions: {
    'idle>flipping': {
      oTop: { span: 0.5, ease: 'in' },
      nTop: { delay: 0.4, span: 0.2 },
      oBot: { delay: 0.5, span: 0.1 },
      nBot: { delay: 0.5, span: 0.5, ease: 'out' },
      cardBot: { delay: 0.8, span: 0.2, pop: 0.03 },
    },
    'flipping>idle': {
      nTop: { span: 0.5, ease: 'in' },
      oTop: { delay: 0.4, span: 0.3 },
      nBot: { delay: 0, span: 0.5, ease: 'in' },
      oBot: { delay: 0.5, span: 0.5, ease: 'out' },
      cardBot: { delay: 0.8, span: 0.2, pop: 0.03 },
    },
  },
}));
