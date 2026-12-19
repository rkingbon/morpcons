/** @mc-source  Baby: calm ↔ crying — the sleepy baby face scrunches its eyes, opens its mouth wide and tears fall. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const tear = (x) => `M ${x} 15 C ${x + 1} 16.4 ${x + 1} 17.4 ${x} 17.4 C ${x - 1} 17.4 ${x - 1} 16.4 ${x} 15 Z`;
const fall = (t) => {
  const p = (t % 1000) / 1000;
  const o = { y: p * 2.5, opacity: 1 - p * p };
  return { tearL: o, tearR: o };
};

export default registerMorpCon(defineMorpCon({
  name: 'baby',
  title: 'Baby',
  category: 'people',
  tier: 'paid',
  tags: ['baby', 'infant', 'child', 'newborn', 'parenting', 'nursery'],
  states: ['calm', 'crying'],
  duration: 560,
  parts: {
    face: { d: circle(12, 13, 8.5) },
    curl: { d: 'M 12 4.5 C 12 2.2 15 2.2 15 4 C 15 5.4 13.2 5.6 12.8 4.6' },
    eyeL: { d: poly([7.5, 12], [9, 13.2], [10.5, 12]), crying: { d: poly([7.6, 10.8], [10.2, 12], [7.6, 13.2]) } },
    eyeR: { d: poly([13.5, 12], [15, 13.2], [16.5, 12]), crying: { d: poly([16.4, 10.8], [13.8, 12], [16.4, 13.2]) } },
    mouth: {
      d: 'M 10.5 16.8 Q 12 18 13.5 16.8 Q 12 17.4 10.5 16.8',
      crying: { d: 'M 10 18.4 Q 12 14.6 14 18.4 Q 12 19.6 10 18.4' },
    },
    tearL: { d: tear(7), fill: 1, opacity: 0, crying: { opacity: 1 } },
    tearR: { d: tear(17), fill: 1, opacity: 0, crying: { opacity: 1 } },
  },
  timing: {
    eyeL: { span: 0.5, ease: 'outBack' },
    eyeR: { span: 0.5, ease: 'outBack' },
    mouth: { delay: 0.2, span: 0.6, ease: 'outBack' },
    tearL: { delay: 0.5, span: 0.5 },
    tearR: { delay: 0.5, span: 0.5 },
  },
  transitions: {
    'crying>calm': { tearL: { delay: 0, span: 0.3 }, tearR: { delay: 0, span: 0.3 }, mouth: { delay: 0.1, span: 0.6, ease: 'inOut' } },
  },
  loops: { crying: fall },
}));
