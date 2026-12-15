/** @mc-source  Text Color: idle ↔ applied — the empty swatch bar under the letter A fills solid from left to right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'text-color',
  title: 'Text Color',
  category: 'text',
  tier: 'paid',
  tags: ['text color', 'font color', 'color', 'a', 'format', 'paint'],
  states: ['idle', 'applied'],
  duration: 600,
  parts: {
    a: { d: poly([7, 14], [12, 3], [17, 14]), origin: [12, 9] },
    bar: { d: line(9, 10.5, 15, 10.5), origin: [12, 9] },
    swatch: { d: rect(4, 18, 16, 3, 1) },
    ink: { d: rect(4, 18, 0.5, 3, 0.25), fill: 1, opacity: 0, applied: { d: rect(4, 18, 16, 3, 1), opacity: 1 } },
  },
  transitions: {
    'idle>applied': { ink: { ease: 'inOut' }, a: { delay: 0.6, span: 0.4, pop: 0.08 }, bar: { delay: 0.6, span: 0.4, pop: 0.08 } },
    'applied>idle': { ink: { ease: 'out', span: 0.7 } },
  },
}));
