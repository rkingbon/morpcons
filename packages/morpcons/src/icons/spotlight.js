/** @mc-source  Spotlight: off ↔ on — a cone of light beams down from the lamp onto the person below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';



export default registerMorpCon(defineMorpCon({
  name: 'spotlight',
  title: 'Spotlight',
  category: 'people',
  tier: 'paid',
  tags: ['spotlight', 'feature', 'pin speaker', 'highlight', 'focus', 'stage'],
  states: ['off', 'on'],
  duration: 620,
  parts: {
    lamp: { d: polygon([9.5, 2], [14.5, 2], [15.5, 5.5], [8.5, 5.5]), on: { fill: 1 } },
    cone: { d: polygon([8.5, 5.5], [15.5, 5.5], [21, 21], [3, 21]), fill: 1, opacity: 0, on: { opacity: 0.28 } },
    head: { d: circle(12, 12.5, 2.6), origin: [12, 12.5], on: { y: -0.5 } },
    body: { d: 'M 7 21 A 5 5 0 0 1 17 21', on: { y: -0.5 } },
  },
  timing: {
    lamp: { span: 0.4 },
    cone: { delay: 0.4, span: 0.6 },
    head: { delay: 0.5, span: 0.5, ease: 'outBack' },
    body: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
}));
