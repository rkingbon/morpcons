/** @mc-source  Bus: waiting ↔ departing — the folded door leaf swings shut across the doorway, then the bus lurches off and rocks on its springs. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// Side view facing right, body y 5–17, wheels hang below the sill.
const body = 'M 19 17 L 20.5 17 C 21.1 17 21.5 16.6 21.5 16 L 21.5 8 C 21.5 6.3 20.2 5 18.5 5 L 4.5 5 ' +
  'C 3.4 5 2.5 5.9 2.5 7 L 2.5 16 C 2.5 16.6 2.9 17 3.5 17 L 4.5 17';
const O = [12, 19];
const R = ['body', 'sill', 'win', 'jamb', 'leaf'];

export default registerMorpCon(defineMorpCon({
  name: 'bus',
  title: 'Bus',
  category: 'vehicles',
  tier: 'free',
  tags: ['bus', 'coach', 'public', 'transport', 'commute'],
  states: ['waiting', 'departing'],
  duration: 600,
  parts: {
    body: { d: body, origin: O },
    sill: { d: line(8.5, 17, 15, 17), origin: O },
    win: { d: line(2.5, 10.5, 21.5, 10.5), origin: O },
    rear: { d: circle(6.5, 17, 2) },
    front: { d: circle(17, 17, 2) },
    jamb: { d: line(10.5, 10.5, 10.5, 17), origin: O },
    // Door leaf: folded back onto the jamb (doorway open) ↔ closed across to the far side.
    leaf: { d: line(10.5, 10.5, 10.5, 17), origin: O, departing: { d: line(14, 10.5, 14, 17) } },
  },
  loops: {
    departing: (t) => {
      const r = { rotate: -0.8 * Math.abs(Math.sin(t / 170)) };
      return Object.fromEntries(R.map((k) => [k, r]));
    },
  },
  transitions: {
    'waiting>departing': {
      leaf: { span: 0.45, ease: 'out' },
      ...Object.fromEntries(R.filter((k) => k !== 'leaf').map((k) => [k, { delay: 0.4, span: 0.6, wiggle: 2 }])),
    },
    'departing>waiting': { leaf: { delay: 0.1, span: 0.7, ease: 'outBack' } },
  },
}));
