/** @mc-source  Birdhouse: empty ↔ occupied — a small bird pops up in the round doorway and chirps. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'birdhouse',
  title: 'Birdhouse',
  category: 'creatures',
  tier: 'paid',
  tags: ['birdhouse', 'nest', 'box', 'garden', 'bird'],
  states: ['empty', 'occupied'],
  duration: 480,
  parts: {
    roof: { d: poly([4.5, 9.5], [12, 3], [19.5, 9.5]) },
    box: { d: rect(6.5, 9.5, 11, 11.5, 1.5) },
    hole: { d: circle(12, 14.4, 2.6) },
    perch: { d: line(9.4, 18.8, 14.6, 18.8) },
    bird: { d: circle(12, 14.4, 1.2), fill: 1, origin: [12, 15.4], scale: 0, occupied: { scale: 1 } },
    chirpA: { d: line(20, 11.4, 21.6, 10.4), opacity: 0, occupied: { opacity: 1 } },
    chirpB: { d: line(20.2, 14.4, 22, 14.4), opacity: 0, occupied: { opacity: 1 } },
  },
  transitions: {
    'empty>occupied': {
      bird: { span: 0.55, ease: 'outBack' },
      chirpA: { delay: 0.5, span: 0.5, flash: 1 },
      chirpB: { delay: 0.6, span: 0.4, flash: 1 },
    },
    'occupied>empty': {
      chirpA: { span: 0.3 },
      chirpB: { span: 0.3 },
      bird: { delay: 0.2, span: 0.6, ease: 'in' },
    },
  },
  loops: {
    occupied: (t) => {
      const k = 0.65 + 0.35 * Math.sin(t / 170);
      return { chirpA: { opacity: k }, chirpB: { opacity: k } };
    },
  },
}));
