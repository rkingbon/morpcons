/** @mc-source  Banana: closed ↔ peeled — the peel splits at the tip into flaps that curl down, revealing the fruit. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Open 5-point flap outlines: hinge → outer edge → tip → inner edge → hinge.
const flapL = { closed: [[8.5, 13, 0], [9, 7.5], [12, 2.5, 0], [9, 7.5], [8.5, 13, 0]], peeled: [[8.5, 13, 0], [5.5, 13.4], [3.5, 17.5, 0], [5.8, 15.8], [8.5, 15.5, 0]] };
const flapR = { closed: flapL.closed.map(([x, ...r]) => [24 - x, ...r]), peeled: flapL.peeled.map(([x, ...r]) => [24 - x, ...r]) };
const open = { closed: false };

export default registerMorpCon(defineMorpCon({
  name: 'banana',
  title: 'Banana',
  category: 'food',
  tier: 'paid',
  tags: ['banana', 'fruit', 'peel', 'snack', 'tropical'],
  states: ['closed', 'peeled'],
  duration: 620,
  parts: {
    base: { d: 'M 8.5 13 L 8.5 16.5 C 8.5 18.5 10 20 12 20 C 14 20 15.5 18.5 15.5 16.5 L 15.5 13' },
    stem: { d: line(12, 20, 12, 21.5) },
    nub: { d: line(12, 2.5, 12, 1.8), peeled: { draw: 0, opacity: 0 } },
    rim: { d: line(8.5, 13, 15.5, 13), draw: 0, peeled: { draw: 1 } },
    fruit: { d: 'M 9.8 13 L 9.8 7 C 9.8 5 10.8 4 12 4 C 13.2 4 14.2 5 14.2 7 L 14.2 13', draw: 0, peeled: { draw: 1 } },
    flapL: { d: blob(flapL.closed, open), peeled: { d: blob(flapL.peeled, open) } },
    flapR: { d: blob(flapR.closed, open), peeled: { d: blob(flapR.peeled, open) } },
  },
  transitions: {
    'closed>peeled': {
      flapL: { span: 0.75, ease: 'outBack' },
      flapR: { delay: 0.08, span: 0.75, ease: 'outBack' },
      rim: { delay: 0.3, span: 0.4 },
      fruit: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'peeled>closed': {
      fruit: { span: 0.4 },
      rim: { span: 0.4 },
      flapL: { delay: 0.2, span: 0.8 },
      flapR: { delay: 0.25, span: 0.75 },
    },
  },
}));
