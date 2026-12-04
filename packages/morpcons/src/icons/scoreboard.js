/** @mc-source  Scoreboard: idle ↔ scored — the right score card flips like a split-flap: the 0 folds shut and a 1 folds open. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

// split-flap: a digit folds flat onto the card's middle line (y = 11)
const M = 11;
const fold = (pts, k) => pts.map(([x, y]) => [x, M + (y - M) * k]);
const one = (x) => [[x - 1.5, 9], [x, 8], [x, 14]];

export default registerMorpCon(defineMorpCon({
  name: 'scoreboard',
  title: 'Scoreboard',
  category: 'fitness',
  tier: 'paid',
  tags: ['scoreboard', 'score', 'match', 'points', 'game'],
  states: ['idle', 'scored'],
  duration: 560,
  parts: {
    board: { d: rect(2, 4, 20, 14, 2.5) },
    legL: { d: line(7, 18, 7, 21) },
    legR: { d: line(17, 18, 17, 21) },
    left: { d: poly(...one(7.5)) },
    divider: { d: line(12, 7, 12, 15) },
    zero: { d: rect(15, 8, 4, 6, 2), scored: { d: rect(15, M, 4, 0, 0), opacity: 0 } },
    right: { d: poly(...fold(one(17.5), 0)), opacity: 0, scored: { d: poly(...one(17.5)), opacity: 1 } },
  },
  transitions: {
    'idle>scored': {
      zero: { span: 0.45, ease: 'in' },
      right: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'scored>idle': {
      right: { span: 0.45, ease: 'in' },
      zero: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
  },
}));
