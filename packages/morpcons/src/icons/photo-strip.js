/** @mc-source  Photo Strip: idle ↔ printing — the booth strip's three frames print in one after another, top to bottom. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const frame = (cy) => ({ d: rect(9.5, cy - 1.25, 5, 2.5, 0.4), fill: 1, origin: [12, cy], opacity: 0.25, printing: { opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'photo-strip',
  title: 'Photo Strip',
  category: 'camera',
  tier: 'paid',
  tags: ['photo', 'booth', 'strip', 'print'],
  states: ['idle', 'printing'],
  duration: 900,
  parts: {
    strip: { d: rect(6.5, 1.5, 11, 21, 1.5) },
    f1: frame(6.5),
    f2: frame(12),
    f3: frame(17.5),
  },
  timing: {
    f1: { span: 0.35, pop: 0.2 },
    f2: { delay: 0.3, span: 0.35, pop: 0.2 },
    f3: { delay: 0.6, span: 0.35, pop: 0.2 },
  },
  transitions: { 'printing>idle': { f1: { delay: 0, span: 0.6, pop: 0 }, f2: { delay: 0, span: 0.6, pop: 0 }, f3: { delay: 0, span: 0.6, pop: 0 } } },
}));
