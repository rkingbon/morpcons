/** @mc-source  Return Package: idle ↔ returned — a U-turn arrow rises from the right, curls over the top and pulls the box back to the left. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const arrow = 'M 19.5 20 L 19.5 9.5 A 5.5 5.5 0 0 0 8.5 9.5 L 8.5 10';

export default registerMorpCon(defineMorpCon({
  name: 'package-return',
  title: 'Return Package',
  category: 'shipping',
  tier: 'free',
  tags: ['return', 'send back', 'rma', 'exchange', 'parcel'],
  states: ['idle', 'returned'],
  duration: 600,
  parts: {
    box: { d: rect(6.5, 7.5, 11, 12, 1.5), returned: { d: rect(3.5, 13, 10, 8, 1.5) } },
    tape: { d: line(12, 7.5, 12, 11), returned: { d: line(8.5, 13, 8.5, 15.5) } },
    arrow: { d: arrow, draw: 0, returned: { draw: 1 } },
    head: { d: poly([8.5, 10], [8.5, 10], [8.5, 10]), opacity: 0, returned: { d: poly([6.2, 8], [8.5, 10.3], [10.8, 8]), opacity: 1 } },
  },
  transitions: {
    'idle>returned': {
      arrow: { span: 0.6, ease: 'out' },
      box: { delay: 0.35, span: 0.65, ease: 'outBack' }, tape: { delay: 0.35, span: 0.65, ease: 'outBack' },
      head: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'returned>idle': {
      head: { span: 0.3 }, arrow: { delay: 0.1, span: 0.5 },
      box: { delay: 0.2, span: 0.8, ease: 'outBack' }, tape: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
