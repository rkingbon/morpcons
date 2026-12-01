/** @mc-source  Museum: closed ↔ open — the doors between the columns part and a banner unrolls down the facade. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const banner = (b) => `M 10.5 9 L 10.5 ${9 + b} L 12 ${9 + b * 0.72} L 13.5 ${9 + b} L 13.5 9`;

export default registerMorpCon(defineMorpCon({
  name: 'museum',
  title: 'Museum',
  category: 'architecture',
  tier: 'free',
  tags: ['museum', 'gallery', 'exhibition', 'culture', 'columns'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    roof: { d: polygon([3, 9], [12, 3.5], [21, 9]) },
    base: { d: line(3, 21, 21, 21) },
    c1: { d: line(4.5, 12, 4.5, 21) },
    c2: { d: line(7.5, 12, 7.5, 21) },
    c3: { d: line(16.5, 12, 16.5, 21) },
    c4: { d: line(19.5, 12, 19.5, 21) },
    doorway: { d: 'M 10.5 21 L 10.5 16 L 13.5 16 L 13.5 21' },
    leafL: { d: line(12, 16, 12, 21), open: { d: line(10.5, 16, 10.5, 21), opacity: 0 } },
    leafR: { d: line(12, 16, 12, 21), open: { d: line(13.5, 16, 13.5, 21), opacity: 0 } },
    banner: { d: banner(0), opacity: 0, open: { d: banner(3.6), opacity: 1 } },
  },
  transitions: {
    'closed>open': {
      leafL: { span: 0.5, ease: 'out' },
      leafR: { span: 0.5, ease: 'out' },
      banner: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'open>closed': {
      banner: { span: 0.5, ease: 'in' },
      leafL: { delay: 0.35, span: 0.65 },
      leafR: { delay: 0.35, span: 0.65 },
    },
  },
}));
