/** @mc-source  Sundial: morning ↔ evening — the sun arcs over the dial while the gnomon's shadow swings across the plate, shortest at noon. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, poly, polar, polygon } from '../shapes.js';

const O = [12, 13];

export default registerMorpCon(defineMorpCon({
  name: 'sundial',
  title: 'Sundial',
  category: 'time',
  tier: 'paid',
  tags: ['sundial', 'sun time', 'shadow', 'ancient', 'daylight'],
  states: ['morning', 'evening'],
  duration: 760,
  parts: {
    plate: { d: blob(ellipsePts(12, 13, 9, 3.6, 12)) },
    column: { d: poly([10.5, 16.6], [10.5, 21], [13.5, 21], [13.5, 16.6]) },
    base: { d: line(7, 21, 17, 21) },
    gnomon: { d: polygon([12, 13], [12, 6.5], [15.5, 13]) },
    shadow: { d: line(12, 13.6, 17.5, 14.6), evening: { d: line(12, 13.6, 6.5, 14.6) } },
    sun: { d: circle(...polar(12, 13, 10, -140), 1.6), origin: O, evening: { rotate: 100 } },
  },
  timing: {
    sun: { span: 1, ease: 'inOut' },
    shadow: { span: 1, ease: 'inOut' },
  },
}));
