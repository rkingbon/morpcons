/** @mc-source  Label Email: idle ↔ labeled — a small tag slides in from the right and settles onto the envelope's corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polygon, rect } from '../shapes.js';

const TAG = polygon([13.5, 13.5], [18.5, 13.5], [22, 17], [18.5, 20.5], [13.5, 20.5]);
const slide = { opacity: 0, x: 5, labeled: { opacity: 1, x: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-label',
  title: 'Label Email',
  category: 'inbox',
  tier: 'paid',
  tags: ['label', 'tag', 'categorize', 'organize', 'gmail', 'email'],
  states: ['idle', 'labeled'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: TAG, fill: 1, maskWidth: 2.4, ...slide },
    body: { d: rect(2, 4, 16, 13, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 12], [18, 7]), mask: 'm' },
    tag: { d: TAG, ...slide },
    hole: { d: circle(16.5, 17, 0.2), ...slide },
  },
  timing: {
    m: { ease: 'outBack' },
    tag: { ease: 'outBack' },
    hole: { delay: 0.1, span: 0.9, ease: 'outBack' },
  },
}));
