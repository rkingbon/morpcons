/** @mc-source  Juice Box: full ↔ empty — the carton sides dent in, the straw droops and the fruit label fades. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

const carton = (m) => blob([[6, 8, 0], [18, 8, 0], [18 - m, 14.5, 0.4], [18, 21, 0], [6, 21, 0], [6 + m, 14.5, 0.4]]);

export default registerMorpCon(defineMorpCon({
  name: 'juice',
  title: 'Juice Box',
  category: 'food',
  tier: 'paid',
  tags: ['juice', 'box', 'carton', 'drink', 'kids'],
  states: ['full', 'empty'],
  duration: 520,
  parts: {
    box: { d: carton(0), empty: { d: carton(0.8) } },
    top: { d: line(6, 11, 18, 11), empty: { d: line(6, 11, 18, 11) } },
    straw: { d: poly([13.5, 8], [13.5, 3.5], [17.5, 2.5]), origin: [13.5, 8], empty: { y: 0.5, rotate: 14 } },
    fruit: { d: circle(12, 16, 2.4), origin: [12, 16], empty: { scale: 0, opacity: 0 } },
  },
  transitions: {
    'full>empty': {
      fruit: { span: 0.4 },
      box: { delay: 0.1, span: 0.7, ease: 'inOut' },
      straw: { delay: 0.3, span: 0.7, ease: 'spring' },
    },
    'empty>full': {
      box: { span: 0.7, ease: 'outBack' },
      straw: { span: 0.6, hop: 1.5 },
      fruit: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
  },
}));
