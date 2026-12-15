/** @mc-source  Iris scan: idle → scanning → verified — brackets close in on an eye, the iris pulses, then the lower lid becomes a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const corners = {
  tl: { d: 'M 3 8 L 3 5 A 2 2 0 0 1 5 3 L 8 3', dir: [1, 1] },
  tr: { d: 'M 16 3 L 19 3 A 2 2 0 0 1 21 5 L 21 8', dir: [-1, 1] },
  br: { d: 'M 21 16 L 21 19 A 2 2 0 0 1 19 21 L 16 21', dir: [-1, -1] },
  bl: { d: 'M 8 21 L 5 21 A 2 2 0 0 1 3 19 L 3 16', dir: [1, -1] },
};
const cornerParts = Object.fromEntries(Object.entries(corners).map(([k, c]) => [k, { d: c.d }]));
const lidTop = 'M 6 12 Q 9 7.5 12 7.5 Q 15 7.5 18 12';
const lidBottom = 'M 6 12 Q 9 16.5 12 16.5 Q 15 16.5 18 12';
const check = 'M 7.5 12.5 Q 9 14 10.5 15.5 Q 13.5 12.5 16.5 9.5';

export default registerMorpCon(defineMorpCon({
  name: 'iris-scan',
  title: 'Iris Scan',
  category: 'identity',
  tier: 'paid',
  tags: ['iris scan', 'eye scan', 'retina', 'biometric', 'verify', 'unlock'],
  states: ['idle', 'scanning', 'verified'],
  revert: { verified: 1700 },
  duration: 520,
  parts: {
    ...cornerParts,
    top: { d: lidTop, verified: { opacity: 0, d: 'M 7 12 Q 9.5 10 12 10 Q 14.5 10 17 12' } },
    bottom: { d: lidBottom, verified: { d: check } },
    iris: { d: circle(12, 12, 2.5), origin: [12, 12], verified: { opacity: 0, scale: 0.3 } },
  },
  loops: {
    scanning: (t) => {
      const k = 0.5 - 0.5 * Math.cos(t / 180);
      const out = { iris: { scale: 1 + 0.3 * k } };
      for (const [name, c] of Object.entries(corners)) out[name] = { x: c.dir[0] * k, y: c.dir[1] * k };
      return out;
    },
  },
  transitions: {
    'idle>scanning': Object.fromEntries(Object.keys(corners).map((k) => [k, { ease: 'outBack' }])),
    'scanning>verified': {
      iris: { span: 0.4, ease: 'in' },
      top: { span: 0.5 },
      bottom: { delay: 0.2, span: 0.8, ease: 'outBack' },
      ...Object.fromEntries(Object.keys(corners).map((k) => [k, { delay: 0.45, span: 0.55, pop: 0.06 }])),
    },
    'verified>idle': {
      bottom: { span: 0.65 },
      top: { delay: 0.2, span: 0.65 },
      iris: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));
