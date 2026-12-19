/** @mc-source  Glance: idle ↔ looking — two round eyes slide their pupils off to the side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const ell = (cx, cy, rx, ry) => `M ${f(cx - rx)} ${cy} A ${rx} ${ry} 0 0 1 ${f(cx + rx)} ${cy} A ${rx} ${ry} 0 0 1 ${f(cx - rx)} ${cy}`;
const pupil = (cx) => ({ d: circle(cx, 13.4, 1.5), fill: 1, looking: { d: circle(cx + 1.9, 12.4, 1.5) } });

export default registerMorpCon(defineMorpCon({
  name: 'glance',
  title: 'Glance',
  category: 'community',
  tier: 'paid',
  tags: ['eyes', 'looking', 'watching', 'glance', 'attention', 'reaction'],
  states: ['idle', 'looking'],
  duration: 480,
  parts: {
    eyeL: { d: ell(7.7, 12, 3.7, 5.8) },
    eyeR: { d: ell(16.3, 12, 3.7, 5.8) },
    pupilL: pupil(7.7),
    pupilR: pupil(16.3),
  },
  timing: { pupilL: { span: 0.8, ease: 'outBack' }, pupilR: { delay: 0.06, span: 0.8, ease: 'outBack' } },
}));
