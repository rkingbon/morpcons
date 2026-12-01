/** @mc-source  Ligature: separate ↔ joined — f and i slide together, the f's hook reaches over and swallows the i's dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const open = { closed: false };

export default registerMorpCon(defineMorpCon({
  name: 'ligature',
  title: 'Ligature',
  category: 'type',
  tier: 'paid',
  tags: ['ligature', 'fi', 'typography', 'joined', 'font', 'letters'],
  states: ['separate', 'joined'],
  duration: 560,
  parts: {
    f: {
      d: blob([[6.5, 20, 0], [6.5, 9], [7.9, 5.3], [10, 4.3], [11.8, 5]], open),
      joined: { d: blob([[7.5, 20, 0], [7.5, 9], [9.6, 4.8], [13.2, 4.5], [15, 7]], open) },
    },
    bar: { d: line(4, 10, 9.5, 10), joined: { d: line(5, 10, 15, 10) } },
    iStem: { d: line(17, 10, 17, 20), joined: { d: line(15, 10, 15, 20) } },
    dot: { d: circle(17, 5.6, 1.1), fill: 1, origin: [17, 5.6], joined: { d: circle(15, 7, 1.1), scale: 0 } },
  },
  timing: {
    f: { delay: 0.1, span: 0.9, ease: 'outBack' },
    bar: { span: 0.8 },
    iStem: { span: 0.8 },
    dot: { span: 0.6, ease: 'in' },
  },
  transitions: {
    'joined>separate': { f: { span: 0.8, ease: 'inOut' }, dot: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
}));
