/** @mc-source  Quote: idle ↔ quoted — the quote marks drop in with a bounce while a left bar draws and the text lines indent behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// an opening quote mark: round head with a tail curling up to the right
const mark = (cx, cy) =>
  `M ${cx - 1.2} ${cy} A 1.2 1.2 0 0 0 ${cx + 1.2} ${cy} A 1.2 1.2 0 0 0 ${cx - 1.2} ${cy} Q ${cx - 1.2} ${cy - 3.2} ${cx + 2} ${cy - 4}`;

export default registerMorpCon(defineMorpCon({
  name: 'quote',
  title: 'Quote',
  category: 'text',
  tier: 'free',
  tags: ['quote', 'blockquote', 'citation', 'quotation', 'testimonial', 'text'],
  states: ['idle', 'quoted'],
  duration: 560,
  parts: {
    q1: { d: mark(5.5, 8), fill: 1, origin: [5.5, 8], y: -1, quoted: { x: 3, y: 0 } },
    q2: { d: mark(11.5, 8), fill: 1, origin: [11.5, 8], y: -1, quoted: { x: 3, y: 0 } },
    bar: { d: line(4, 13, 4, 21), draw: 0, quoted: { draw: 1 } },
    l1: { d: line(4, 14, 20, 14), quoted: { d: line(8.5, 14, 20, 14) } },
    l2: { d: line(4, 20, 16, 20), quoted: { d: line(8.5, 20, 16, 20) } },
  },
  transitions: {
    'idle>quoted': {
      l1: { span: 0.5 },
      l2: { delay: 0.08, span: 0.5 },
      bar: { delay: 0.3, span: 0.5, ease: 'out' },
      q1: { span: 0.6, ease: 'outBack', pop: 0.15 },
      q2: { delay: 0.1, span: 0.6, ease: 'outBack', pop: 0.15 },
    },
    'quoted>idle': { bar: { span: 0.4 }, l1: { delay: 0.3, span: 0.6 }, l2: { delay: 0.35, span: 0.6 } },
  },
}));
