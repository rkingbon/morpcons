/** @mc-source  Intersection: apart ↔ intersecting — two parallel lines rotate until they cross and a dot pops at the meeting point. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'intersection',
  title: 'Intersection',
  category: 'math',
  tier: 'paid',
  tags: ['intersection', 'solve', 'crossing', 'lines', 'system'],
  states: ['apart', 'intersecting'],
  duration: 680,
  parts: {
    a: { d: line(3, 12, 21, 4), intersecting: { d: line(3, 17, 21, 7) } },
    b: { d: line(3, 20, 21, 12), intersecting: { d: line(3, 9, 21, 15) } },
    ring: { d: circle(12, 12, 3.2), origin: [12, 12], opacity: 0, scale: 0.2, intersecting: { opacity: 1, scale: 1 } },
    dot: { d: circle(12, 12, 1.2), fill: 1, origin: [12, 12], opacity: 0, scale: 0.2, intersecting: { opacity: 1, scale: 1 } },
  },
  timing: {
    a: { span: 0.65, ease: 'inOut' },
    b: { span: 0.65, ease: 'inOut' },
    dot: { delay: 0.55, span: 0.45, ease: 'outBack', pop: 0.3 },
    ring: { delay: 0.62, span: 0.38, ease: 'out' },
  },
  transitions: {
    'intersecting>apart': { dot: { delay: 0, span: 0.3, ease: 'in' }, ring: { delay: 0, span: 0.3, ease: 'in' }, a: { delay: 0.2, span: 0.8 }, b: { delay: 0.2, span: 0.8 } },
  },
}));
