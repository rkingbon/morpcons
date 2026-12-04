/** @mc-source  Blueprint: rolled ↔ unrolled — the tube rises to the top as the sheet unrolls down and a floor plan draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

// Rolled: a fat tube lying on the diagonal, its open end showing. Unrolled: a slim roll along the top with the sheet hanging below.
const ROLLED = [3, 9, 18, 6];
const OPEN = [3, 2.5, 18, 4];
const tube = ([x, y, w, h]) => rect(x, y, w, h, h / 2);
const end = ([x, y, , h], r) => circle(x + h / 2, y + h / 2, r);
const sheet = (b) => poly([4.5, 6.5], [4.5, b], [19.5, b], [19.5, 6.5]);

export default registerMorpCon(defineMorpCon({
  name: 'blueprint',
  title: 'Blueprint',
  category: 'architecture',
  tier: 'free',
  tags: ['blueprint', 'plan', 'architect', 'design', 'drawing'],
  states: ['rolled', 'unrolled'],
  duration: 650,
  parts: {
    sheet: { d: sheet(7), opacity: 0, unrolled: { d: sheet(21), opacity: 1 } },
    tube: { d: tube(ROLLED), rotate: -40, unrolled: { d: tube(OPEN), rotate: 0 } },
    end: { d: end(ROLLED, 1.2), rotate: -40, unrolled: { d: end(OPEN, 0.4), rotate: 0, opacity: 0 } },
    walls: {
      d: 'M 11 10.5 L 8 10.5 L 8 17.5 L 16 17.5 L 16 10.5 L 13.5 10.5 M 12 14 L 16 14',
      draw: 0,
      opacity: 0,
      unrolled: { draw: 1, opacity: 1 },
    },
  },
  transitions: {
    'rolled>unrolled': {
      end: { span: 0.3 },
      tube: { span: 0.55, ease: 'inOut' },
      sheet: { delay: 0.15, span: 0.55, ease: 'out' },
      walls: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'unrolled>rolled': {
      walls: { span: 0.3 },
      sheet: { delay: 0.2, span: 0.5, ease: 'in' },
      tube: { delay: 0.35, span: 0.55, ease: 'inOut' },
      end: { delay: 0.7, span: 0.3 },
    },
  },
}));
