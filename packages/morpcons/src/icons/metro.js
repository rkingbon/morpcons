/** @mc-source  Metro: closed ↔ open — the two front door leaves slide apart on the rounded metro car. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const leaf = (x, w) => `M ${x} 18.5 L ${x} 8.5 L ${x + w} 8.5 L ${x + w} 18.5`;

export default registerMorpCon(defineMorpCon({
  name: 'metro',
  title: 'Metro',
  category: 'vehicles',
  tier: 'paid',
  tags: ['metro', 'subway', 'underground', 'tube', 'transit'],
  states: ['closed', 'open'],
  duration: 520,
  parts: {
    body: { d: rect(3.5, 2.5, 17, 16, 5.5) },
    sign: { d: line(9.5, 5.5, 14.5, 5.5) },
    leafL: { d: leaf(8, 4), open: { d: leaf(6.5, 2.5) } },
    leafR: { d: leaf(16, -4), open: { d: leaf(17.5, -2.5) } },
    legL: { d: line(7.5, 19.5, 6, 21.5) },
    legR: { d: line(16.5, 19.5, 18, 21.5) },
  },
  transitions: {
    'closed>open': { leafL: { ease: 'outBack' }, leafR: { ease: 'outBack' } },
    'open>closed': { leafL: { ease: 'out', span: 0.8 }, leafR: { ease: 'out', span: 0.8 }, body: { delay: 0.75, span: 0.25, shake: 0.3 } },
  },
}));
