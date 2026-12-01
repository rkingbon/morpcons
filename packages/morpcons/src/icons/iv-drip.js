/** @mc-source  IV Drip: idle ↔ dripping — drops fall one at a time in the chamber and the fluid in the bag lowers. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, rect } from '../shapes.js';

const bag = rect(6, 2, 12, 9.5, 2.5);
// Mask covering everything above the fluid line (black = hidden).
const f = (n) => Math.round(n * 1000) / 1000;
const sky = (y) => `M -4 -8 L 28 -8 L 28 ${f(y)} L -4 ${f(y)} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'iv-drip',
  title: 'IV Drip',
  category: 'health',
  tier: 'paid',
  tags: ['iv', 'drip', 'infusion', 'hospital', 'fluids'],
  states: ['idle', 'dripping'],
  duration: 600,
  parts: {
    sky: { role: 'mask', d: sky(5.5), fill: 1, dripping: { d: sky(8.5) } },
    fluid: { d: bag, fill: 1, mask: 'sky' },
    bag: { d: bag },
    neck: { d: line(12, 11.5, 12, 13) },
    chamber: { d: rect(9.5, 13, 5, 5.5, 1.5) },
    drop: { d: circle(12, 15.5, 0.9), fill: 1, origin: [12, 15.5], opacity: 0, scale: 0, dripping: { opacity: 1, scale: 1 } },
    tube: { d: blob([[12, 18.5], [12.4, 20.6], [15.5, 21.3], [19, 19.7]], { closed: false }) },
  },
  loops: {
    dripping: (t) => {
      const p = (t % 800) / 800;
      return { drop: { y: -0.8 + 1.8 * p * p, opacity: p > 0.8 ? 1 - (p - 0.8) * 5 : 1 } };
    },
  },
  timing: { sky: { ease: 'inOut' } },
  transitions: {
    'idle>dripping': { drop: { span: 0.35, ease: 'outBack' }, sky: { delay: 0.2, span: 0.8 } },
    'dripping>idle': { drop: { span: 0.3 }, sky: { delay: 0.1, span: 0.9 } },
  },
}));
