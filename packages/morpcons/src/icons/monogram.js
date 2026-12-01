/** @mc-source  Monogram: idle ↔ framed — the M and K slide together, tighten up, and a circle draws round them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'monogram',
  title: 'Monogram',
  category: 'type',
  tier: 'free',
  tags: ['monogram', 'initials', 'logo', 'brand', 'letters', 'avatar'],
  states: ['idle', 'framed'],
  duration: 560,
  parts: {
    m: {
      d: poly([2.5, 18], [2.5, 6], [6.25, 12], [10, 6], [10, 18]),
      framed: { d: poly([6, 15.5], [6, 8.5], [8.75, 12], [11.5, 8.5], [11.5, 15.5]) },
    },
    kStem: { d: line(14, 6, 14, 18), framed: { d: line(13.5, 8.5, 13.5, 15.5) } },
    kArms: { d: poly([21, 6], [14.5, 12], [21, 18]), framed: { d: poly([18, 8.5], [14.2, 12], [18, 15.5]) } },
    ring: { d: circle(12, 12, 9), origin: [12, 12], draw: 0, rotate: -90, framed: { draw: 1, rotate: 0 } },
  },
  timing: {
    m: { span: 0.6 },
    kStem: { span: 0.6 },
    kArms: { span: 0.6 },
    ring: { delay: 0.3, span: 0.7, ease: 'out' },
  },
  transitions: {
    'framed>idle': { ring: { span: 0.5, ease: 'in' }, m: { delay: 0.3, span: 0.7 }, kStem: { delay: 0.3, span: 0.7 }, kArms: { delay: 0.3, span: 0.7 } },
  },
}));
