/** @mc-source  Formula: idle ↔ applied — the italic fx bounces and the cell outline beside it fills with a value line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const fx = { origin: [6.5, 20] };

export default registerMorpCon(defineMorpCon({
  name: 'formula',
  title: 'Formula',
  category: 'math',
  tier: 'free',
  tags: ['formula', 'fx', 'function', 'spreadsheet', 'expression'],
  states: ['idle', 'applied'],
  duration: 700,
  parts: {
    f: { d: 'M 9.5 5 C 8.3 3.7 6.4 4.2 6 6.5 L 4.4 17.5 C 4 19.8 2.8 20 2 19.4', ...fx },
    fbar: { d: line(3.5, 9.5, 8, 9.5), ...fx },
    xa: { d: line(8.3, 12, 11.3, 17), ...fx },
    xb: { d: line(11.3, 12, 8.3, 17), ...fx },
    cell: { d: rect(14, 7.5, 7.5, 9, 1.5) },
    value: { d: line(16.5, 12, 16.5, 12), opacity: 0, applied: { d: line(16.5, 12, 18.5, 12), opacity: 1 } },
  },
  timing: {
    f: { span: 0.6, hop: 3, ease: 'inOut' },
    fbar: { span: 0.6, hop: 3, ease: 'inOut' },
    xa: { delay: 0.05, span: 0.6, hop: 3, ease: 'inOut' },
    xb: { delay: 0.05, span: 0.6, hop: 3, ease: 'inOut' },
    cell: { delay: 0.35, span: 0.5, pop: 0.12 },
    value: { delay: 0.45, span: 0.55, ease: 'out' },
  },
  transitions: {
    'applied>idle': { value: { delay: 0, span: 0.4, ease: 'in' }, cell: { delay: 0, span: 0.4, pop: 0 } },
  },
}));
