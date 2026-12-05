/** @mc-source  Package Size: small ↔ large — the box grows up and to the right from its corner while the dimension lines stretch along its edges. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Dimension line with end ticks, horizontal or vertical (one path, fixed structure).
const dimH = (x1, x2, y) => `M ${x1} ${y - 1.5} L ${x1} ${y + 1.5} M ${x1} ${y} L ${x2} ${y} M ${x2} ${y - 1.5} L ${x2} ${y + 1.5}`;
const dimV = (y1, y2, x) => `M ${x - 1.5} ${y1} L ${x + 1.5} ${y1} M ${x} ${y1} L ${x} ${y2} M ${x - 1.5} ${y2} L ${x + 1.5} ${y2}`;

export default registerMorpCon(defineMorpCon({
  name: 'package-size',
  title: 'Package Size',
  category: 'shipping',
  tier: 'paid',
  tags: ['size', 'dimensions', 'box size', 'volume', 'parcel'],
  states: ['small', 'large'],
  duration: 600,
  parts: {
    box: { d: rect(7.5, 8.5, 8, 8, 1.2), large: { d: rect(7.5, 3, 13.5, 13.5, 1.5) } },
    tape: { d: line(11.5, 8.5, 11.5, 11), large: { d: line(14.25, 3, 14.25, 7) } },
    w: { d: dimH(7.5, 15.5, 20.5), large: { d: dimH(7.5, 21, 20.5) } },
    h: { d: dimV(8.5, 16.5, 3.5), large: { d: dimV(3, 16.5, 3.5) } },
  },
  timing: { box: { ease: 'outBack' }, tape: { ease: 'outBack' }, w: { delay: 0.1, span: 0.9, ease: 'outBack' }, h: { delay: 0.1, span: 0.9, ease: 'outBack' } },
}));
