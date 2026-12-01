/** @mc-source  Bread: whole ↔ sliced — slice lines cut down the loaf, then the end slice tips over. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Side view of a loaf: domed top, flat base. The body ends at x 15; the end slice is x 15–21.
const body = 'M 15 5 L 8 5 C 4.5 5 2.5 7 2.5 9.5 C 2.5 10.7 3.3 11.2 4 11.5 L 4 18.5 A 1.5 1.5 0 0 0 5.5 20 L 15 20';
const endSlice = 'M 15 5 L 15.5 5 C 19 5 21 7 21 9.5 C 21 10.7 20.2 11.2 19.5 11.5 L 19.5 18.5 A 1.5 1.5 0 0 1 18 20 L 15 20';
const tip = { origin: [19.5, 20], sliced: { rotate: 9, x: 0.3 } };

export default registerMorpCon(defineMorpCon({
  name: 'bread',
  title: 'Bread',
  category: 'food',
  tier: 'paid',
  tags: ['bread', 'loaf', 'bakery', 'toast', 'baked'],
  states: ['whole', 'sliced'],
  duration: 620,
  parts: {
    body: { d: body },
    cut1: { d: line(7, 5, 7, 20), draw: 0, sliced: { draw: 1 } },
    cut2: { d: line(11, 5, 11, 20), draw: 0, sliced: { draw: 1 } },
    cut3: { d: line(15, 5, 15, 20), draw: 0, sliced: { draw: 1 } },
    end: { d: endSlice, ...tip },
    endCut: { d: line(15, 5, 15, 20), draw: 0, origin: [19.5, 20], sliced: { draw: 1, rotate: 9, x: 0.3 } },
  },
  transitions: {
    'whole>sliced': {
      cut1: { span: 0.35, ease: 'out' },
      cut2: { delay: 0.15, span: 0.35, ease: 'out' },
      cut3: { delay: 0.3, span: 0.35, ease: 'out' },
      endCut: { delay: 0.5, span: 0.5, ease: 'outBack' },
      end: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'sliced>whole': {
      end: { span: 0.5 },
      endCut: { span: 0.5 },
      cut3: { delay: 0.3, span: 0.4 },
      cut2: { delay: 0.4, span: 0.4 },
      cut1: { delay: 0.5, span: 0.4 },
    },
  },
}));
