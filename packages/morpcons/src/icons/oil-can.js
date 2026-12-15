/** @mc-source  Oil Can: idle ↔ oiling — the can tips forward and oil drops fall one after another from the tip of the long spout. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const SPOUT = [18.5, 6];
const drop = (cx, cy) =>
  `M ${cx} ${cy - 1.6} C ${cx + 0.4} ${cy - 0.8} ${cx + 1.1} ${cy - 0.2} ${cx + 1.1} ${cy + 0.5} A 1.1 1.1 0 0 1 ${cx - 1.1} ${cy + 0.5} C ${cx - 1.1} ${cy - 0.2} ${cx - 0.4} ${cy - 0.8} ${cx} ${cy - 1.6} Z`;
const PIVOT = [8.5, 20];
const TILT = 6;
const can = (d) => ({ d, origin: PIVOT, oiling: { rotate: TILT } });
const FALL = 6;

export default registerMorpCon(defineMorpCon({
  name: 'oil-can',
  title: 'Oil Can',
  category: 'workshop',
  tier: 'paid',
  tags: ['oil', 'can', 'lubricate', 'grease'],
  states: ['idle', 'oiling'],
  duration: 560,
  parts: {
    body: can(rect(3, 13, 11, 7, 1.5)),
    top: can(poly([4.5, 13], [7, 10], [10, 10], [12.5, 13])),
    spout: can(line(11.5, 11.5, SPOUT[0], SPOUT[1])),
    // drop drawn below the tilted spout tip
    drop: { d: drop(19.9, 9.4), fill: 1, opacity: 0, scale: 0.2, origin: [19.9, 8.2], oiling: { opacity: 1, scale: 1 } },
  },
  loops: {
    oiling: (t) => {
      const p = (t / 700) % 1;
      return { drop: { y: FALL * p * p, opacity: p < 0.8 ? 1 : 1 - (p - 0.8) / 0.2 } };
    },
  },
  transitions: {
    'idle>oiling': {
      body: { span: 0.5, ease: 'outBack' },
      top: { span: 0.5, ease: 'outBack' },
      spout: { span: 0.5, ease: 'outBack' },
      drop: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'oiling>idle': {
      drop: { span: 0.3 },
      body: { delay: 0.2, span: 0.6 },
      top: { delay: 0.2, span: 0.6 },
      spout: { delay: 0.2, span: 0.6 },
    },
  },
}));
