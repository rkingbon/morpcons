/** @mc-source  AAC Board: idle ↔ selected — one symbol tile in the 2×2 board fills solid with its symbol cut out, and pops like a pressed button. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, rect } from '../shapes.js';

const smile = arc(7, 6, 2.2, 30, 150);

export default registerMorpCon(defineMorpCon({
  name: 'aac-board',
  title: 'AAC Board',
  category: 'inclusive',
  tier: 'paid',
  tags: ['aac', 'communication board', 'nonverbal', 'symbols', 'autism', 'assistive'],
  states: ['idle', 'selected'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: smile, maskWidth: 1.4 },
    // top-left tile is the one that gets picked; its smile is cut out of the fill
    pick: { d: rect(3, 3, 8, 8, 2), origin: [7, 7], mask: 'cut', selected: { fill: 1 } },
    face: { d: smile, origin: [7, 7], selected: { opacity: 0 } },
    tB: { d: rect(13, 3, 8, 8, 2) },
    tC: { d: rect(3, 13, 8, 8, 2) },
    tD: { d: rect(13, 13, 8, 8, 2) },
    sB: { d: circle(17, 7, 0.6), fill: 1 },
    sC: { d: circle(7, 17, 0.6), fill: 1 },
    sD: { d: circle(17, 17, 0.6), fill: 1 },
  },
  transitions: {
    'idle>selected': { pick: { span: 0.6, ease: 'out', pop: 0.07 }, face: { span: 0.5 } },
    'selected>idle': { pick: { span: 0.5 }, face: { delay: 0.2, span: 0.6 } },
  },
}));
