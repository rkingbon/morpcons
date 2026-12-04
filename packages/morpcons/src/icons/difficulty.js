/** @mc-source  Difficulty Level: beginner → intermediate → advanced — the rising bars beside the cap fill one more per level. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, rect } from '../shapes.js';

const LEVELS = ['beginner', 'intermediate', 'advanced'];
// bar i is filled from level i on
const bar = (i, d) => ({
  d,
  origin: [d === null ? 12 : 0, 21],
  ...Object.fromEntries(LEVELS.map((s, l) => [s, { fill: l >= i ? 1 : 0 }])),
});
const B = [rect(3, 16, 4, 5, 1), rect(10, 12, 4, 9, 1), rect(17, 7.5, 4, 13.5, 1)];
const up = (i) => ({ span: 0.6, ease: 'out', pop: 0.12, delay: 0.1 * i });

export default registerMorpCon(defineMorpCon({
  name: 'difficulty',
  title: 'Difficulty Level',
  category: 'learning',
  tier: 'paid',
  tags: ['difficulty', 'level', 'beginner', 'advanced', 'skill level'],
  states: LEVELS,
  duration: 460,
  parts: {
    board: { d: polygon([2, 7], [6.5, 4.5], [11, 7], [6.5, 9.5]), origin: [6.5, 9] },
    skull: { d: 'M 4 8.5 L 4 10 C 4 10.8 5.1 11.5 6.5 11.5 C 7.9 11.5 9 10.8 9 10 L 9 8.5', origin: [6.5, 9] },
    b0: { ...bar(0, B[0]), origin: [5, 21] },
    b1: { ...bar(1, B[1]), origin: [12, 21] },
    b2: { ...bar(2, B[2]), origin: [19, 21] },
  },
  transitions: {
    'beginner>intermediate': { b1: up(0), board: { span: 0.6, hop: 1.2 }, skull: { span: 0.6, hop: 1.2 } },
    'intermediate>advanced': { b2: up(0), board: { span: 0.6, hop: 1.2 }, skull: { span: 0.6, hop: 1.2 } },
    'advanced>beginner': { b2: { span: 0.5 }, b1: { delay: 0.2, span: 0.5 } },
    'intermediate>beginner': { b1: { span: 0.5 } },
    'advanced>intermediate': { b2: { span: 0.5 } },
    'beginner>advanced': { b1: up(0), b2: up(2), board: { span: 0.6, hop: 1.2 }, skull: { span: 0.6, hop: 1.2 } },
  },
}));
