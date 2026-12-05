/** @mc-source  Puzzle Cube: scrambled ↔ solved — the twisted top layer turns back square and drops into line with the grid below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const third = 17 / 3;
const xs = [3.5 + third, 3.5 + 2 * third];
const twist = { origin: [12, 10], rotate: -9, y: -1.3, solved: { rotate: 0, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'puzzle-cube',
  title: 'Puzzle Cube',
  category: 'games',
  tier: 'paid',
  tags: ['puzzle', 'cube', 'rubik', 'brain', 'twist'],
  states: ['scrambled', 'solved'],
  duration: 560,
  parts: {
    top: { d: 'M 3.5 10 L 3.5 7 C 3.5 5.6 4.6 4.5 6 4.5 L 18 4.5 C 19.4 4.5 20.5 5.6 20.5 7 L 20.5 10 Z', ...twist },
    topA: { d: line(xs[0], 4.5, xs[0], 10), ...twist },
    topB: { d: line(xs[1], 4.5, xs[1], 10), ...twist },
    body: { d: 'M 3.5 10 L 3.5 18.5 C 3.5 19.9 4.6 21 6 21 L 18 21 C 19.4 21 20.5 19.9 20.5 18.5 L 20.5 10 Z' },
    row: { d: line(3.5, 15.5, 20.5, 15.5) },
    colA: { d: line(xs[0], 10, xs[0], 21) },
    colB: { d: line(xs[1], 10, xs[1], 21) },
  },
  timing: {
    top: { ease: 'outBack' }, topA: { ease: 'outBack' }, topB: { ease: 'outBack' },
  },
  transitions: {
    'scrambled>solved': { body: { delay: 0.75, span: 0.25, pop: 0.05 } },
  },
}));
