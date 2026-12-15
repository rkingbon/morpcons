/** @mc-source  Distribute: idle ↔ distributed — the middle box slides over to even out the gaps, and a marker pops in under each equal gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const W = 3.5;
const box = (x, h) => rect(x, 10.5 - h / 2, W, h, 1);
const LEFT = 3;
const RIGHT = 17.5;
const MID = (LEFT + RIGHT) / 2;
const gap1 = (LEFT + W + MID) / 2;
const gap2 = (MID + W + RIGHT) / 2;

export default registerMorpCon(defineMorpCon({
  name: 'distribute',
  title: 'Distribute',
  category: 'creative',
  tier: 'paid',
  tags: ['distribute', 'spacing', 'even', 'align'],
  states: ['idle', 'distributed'],
  duration: 560,
  parts: {
    b1: { d: box(LEFT, 10) },
    b2: { d: box(LEFT + W + 2, 10), distributed: { d: box(MID, 10) } },
    b3: { d: box(RIGHT, 10) },
    g1: { d: circle(gap1, 19, 1), fill: 1, origin: [gap1, 19], opacity: 0, scale: 0.3, distributed: { opacity: 1, scale: 1 } },
    g2: { d: circle(gap2, 19, 1), fill: 1, origin: [gap2, 19], opacity: 0, scale: 0.3, distributed: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>distributed': {
      b2: { span: 0.7, ease: 'outBack' },
      g1: { delay: 0.55, span: 0.45, ease: 'outBack' },
      g2: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
    'distributed>idle': {
      g1: { span: 0.3 },
      g2: { span: 0.3 },
      b2: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
