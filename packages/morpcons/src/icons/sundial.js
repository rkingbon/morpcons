/** @mc-source  Sundial: morning ↔ evening — the sun crosses the sky while, on the round dial seen from above, the gnomon's shadow swings to the other side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const O = [12, 14];

export default registerMorpCon(defineMorpCon({
  name: 'sundial',
  title: 'Sundial',
  category: 'time',
  tier: 'paid',
  tags: ['sundial', 'sun time', 'shadow', 'ancient', 'daylight'],
  states: ['morning', 'evening'],
  duration: 760,
  parts: {
    dial: { d: circle(12, 14, 7.8) },
    shadow: { d: line(12, 14, 12, 19.5), opacity: 0.45, origin: O, rotate: -60, evening: { rotate: 60 } },
    gnomon: { d: polygon([12, 14], [12, 8], [15.5, 14]) },
    sun: { d: circle(4, 4.5, 1.8), fill: 1, evening: { d: circle(20, 4.5, 1.8) } },
  },
  timing: {
    shadow: { span: 1, ease: 'inOut' },
    sun: { span: 1, ease: 'inOut', hop: 1.5 },
  },
}));
