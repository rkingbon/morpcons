/** @mc-source  Reading List: idle ↔ added — the book beside the list hops and a new row slides in at the bottom. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'reading-list',
  title: 'Reading List',
  category: 'learning',
  tier: 'paid',
  tags: ['reading list', 'to read', 'books', 'queue', 'syllabus'],
  states: ['idle', 'added'],
  duration: 540,
  parts: {
    book: { d: rect(3, 4, 8, 16, 1.5), origin: [7, 20] },
    label: { d: line(6, 8, 8, 8), origin: [7, 20] },
    r1: { d: line(14.5, 6, 21, 6) },
    r2: { d: line(14.5, 11, 21, 11) },
    r3: { d: line(14.5, 16, 19, 16), opacity: 0, x: 4, added: { opacity: 1, x: 0 } },
  },
  transitions: {
    'idle>added': {
      book: { span: 0.6, hop: 2 },
      label: { span: 0.6, hop: 2 },
      r3: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'added>idle': { r3: { span: 0.6, ease: 'in' } },
  },
}));
