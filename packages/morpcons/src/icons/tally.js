/** @mc-source  Tally Marks: four ↔ five — a fifth diagonal stroke slashes across the four upright marks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const mark = (x, i) => ({ d: line(x, 5, x, 19), origin: [x, 19], five: { rotate: i % 2 ? 3 : -3 } });

export default registerMorpCon(defineMorpCon({
  name: 'tally',
  title: 'Tally Marks',
  category: 'math',
  tier: 'paid',
  tags: ['tally', 'count', 'marks', 'score', 'counter'],
  states: ['four', 'five'],
  duration: 560,
  parts: {
    m1: mark(6, 0),
    m2: mark(10, 1),
    m3: mark(14, 2),
    m4: mark(18, 3),
    slash: { d: line(3, 16, 21, 8), draw: 0, five: { draw: 1 } },
  },
  timing: {
    slash: { span: 0.55, ease: 'out' },
    m1: { delay: 0.3, span: 0.7, ease: 'spring' },
    m2: { delay: 0.38, span: 0.62, ease: 'spring' },
    m3: { delay: 0.46, span: 0.54, ease: 'spring' },
    m4: { delay: 0.54, span: 0.46, ease: 'spring' },
  },
  transitions: {
    'five>four': { slash: { delay: 0, span: 0.5, ease: 'in' }, m1: { delay: 0, span: 0.5, ease: 'out' }, m2: { delay: 0, span: 0.5, ease: 'out' }, m3: { delay: 0, span: 0.5, ease: 'out' }, m4: { delay: 0, span: 0.5, ease: 'out' } },
  },
}));
