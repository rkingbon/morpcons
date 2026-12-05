/** @mc-source  Road Fork: left ↔ right — the arrowhead and full weight shift from the left branch to the right one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const branch = (s) => `M 12 13.5 C 12 9.5 ${12 + 6 * s} 9 ${12 + 6 * s} 4`;
const head = (s) => poly([12 + 6 * s - 3, 7], [12 + 6 * s, 4], [12 + 6 * s + 3, 7]);
const DIM = 0.3;

export default registerMorpCon(defineMorpCon({
  name: 'road-fork',
  title: 'Road Fork',
  category: 'maps',
  tier: 'paid',
  tags: ['fork', 'junction', 'split', 'road', 'keep'],
  states: ['left', 'right'],
  duration: 480,
  parts: {
    stem: { d: line(12, 21, 12, 13.5) },
    left: { d: branch(-1), right: { opacity: DIM } },
    right: { d: branch(1), opacity: DIM, right: { opacity: 1 } },
    headL: { d: head(-1), origin: [6, 4], right: { opacity: 0, scale: 0.4, y: 2 } },
    headR: { d: head(1), origin: [18, 4], opacity: 0, scale: 0.4, y: 2, right: { opacity: 1, scale: 1, y: 0 } },
  },
  transitions: {
    'left>right': { headL: { span: 0.45 }, left: { span: 0.6 }, right: { delay: 0.3, span: 0.7 }, headR: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'right>left': { headR: { span: 0.45 }, right: { span: 0.6 }, left: { delay: 0.3, span: 0.7 }, headL: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
