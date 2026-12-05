/** @mc-source  Merry-Go-Round: stopped ↔ spinning — a canopy seam sweeps round the roof while the horses bob up and down on their poles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const horse = (x, y) => ({ d: rect(x - 2, y, 4, 2.5, 1.25), fill: 1 });

export default registerMorpCon(defineMorpCon({
  name: 'merry-go-round',
  title: 'Merry-Go-Round',
  category: 'trips',
  tier: 'paid',
  tags: ['carousel', 'merry-go-round', 'fair', 'amusement', 'ride'],
  states: ['stopped', 'spinning'],
  duration: 600,
  parts: {
    roof: { d: polygon([3, 9], [12, 3], [21, 9]) },
    seam: { d: line(12, 3, 9, 9), origin: [12, 3], spinning: { rotate: 0 } },
    p1: { d: line(5.5, 9, 5.5, 20.5) },
    p2: { d: line(12, 9, 12, 20.5) },
    p3: { d: line(18.5, 9, 18.5, 20.5) },
    base: { d: line(2.5, 20.5, 21.5, 20.5) },
    h1: horse(5.5, 13), h2: horse(12, 15), h3: horse(18.5, 13),
  },
  loops: {
    spinning: (t) => {
      const b = (k) => ({ y: 1.6 * Math.sin(t / 260 + k) });
      // The seam sweeps across the roof face and fades at the edges, like a stripe turning past.
      const p = (t / 1400) % 1;
      return { h1: b(0), h2: b(2.1), h3: b(4.2), seam: { rotate: 50 * p - 30 + 30, opacity: Math.sin(Math.PI * p) } };
    },
  },
  transitions: {
    'stopped>spinning': { h2: { hop: 1 } },
  },
}));
