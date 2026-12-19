/** @mc-source  Sticky Note: idle ↔ peeled — the folded bottom corner of the square note curls up and flaps. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const note = (c) => `M 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 L 21 ${c} L ${c} 21 L 5 21 A 2 2 0 0 1 3 19 Z`;
const flap = (c, a, b, t) => `M ${c} 21 Q ${a} ${b} ${t} ${t} Q ${b} ${a} 21 ${c}`;

export default registerMorpCon(defineMorpCon({
  name: 'sticky-note',
  title: 'Sticky Note',
  category: 'documents',
  tier: 'free',
  tags: ['sticky note', 'post-it', 'memo', 'reminder', 'note'],
  states: ['idle', 'peeled'],
  duration: 560,
  parts: {
    note: { d: note(15), peeled: { d: note(11) } },
    flap: { d: flap(15, 15, 18, 15), origin: [16.5, 16.5], peeled: { d: flap(11, 11.5, 16.5, 17.5), fill: 1 } },
    l1: { d: line(7, 8, 17, 8) },
    l2: { d: line(7, 12, 11, 12) },
  },
  loops: {
    peeled: (t) => ({ flap: { scale: 1 - 0.06 * (0.5 - 0.5 * Math.cos(t / 220)) } }),
  },
  timing: { note: { ease: 'outBack' }, flap: { ease: 'outBack' } },
}));
