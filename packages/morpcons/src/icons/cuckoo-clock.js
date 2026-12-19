/** @mc-source  Cuckoo Clock: idle ↔ cuckoo — the little door under the roof swings open and the bird pops out, bobbing as it calls. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polygon, rect } from '../shapes.js';

const D = [12, 9.6];
const bird = { origin: D, opacity: 0, scale: 0.3, cuckoo: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'cuckoo-clock',
  title: 'Cuckoo Clock',
  category: 'time',
  tier: 'paid',
  tags: ['cuckoo', 'clock', 'hourly', 'chime', 'vintage'],
  states: ['idle', 'cuckoo'],
  duration: 600,
  parts: {
    roof: { d: poly([2.5, 11], [12, 2.5], [21.5, 11]) },
    walls: { d: poly([5.5, 9.5], [5.5, 21], [18.5, 21], [18.5, 9.5]) },
    hole: { d: rect(10, 7.6, 4, 4, 0.6) },
    door: { d: rect(10, 7.6, 4, 4, 0.6), cuckoo: { d: rect(7.4, 7.9, 1.2, 3.4, 0.5) } },
    face: { d: circle(12, 16, 2.8) },
    hand: { d: poly([12, 14.6], [12, 16], [13.2, 16.8]) },
    head: { d: circle(12, 9.6, 1.6), fill: 1, ...bird },
    beak: { d: polygon([13.2, 8.9], [16.8, 9.6], [13.2, 10.3]), fill: 1, ...bird },
  },
  loops: {
    cuckoo: (t) => {
      const s = 1 + 0.12 * Math.max(0, Math.sin(t / 140));
      return { head: { scale: s }, beak: { scale: s } };
    },
  },
  timing: {
    door: { span: 0.45, ease: 'out' },
    head: { delay: 0.3, span: 0.7, ease: 'outBack' },
    beak: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'cuckoo>idle': { head: { delay: 0, span: 0.45, ease: 'in' }, beak: { delay: 0, span: 0.45, ease: 'in' }, door: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
