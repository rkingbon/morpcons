/** @mc-source  Contrast: light → dark → system — a terminator sweeps across the disc like a moon phase. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const K = 0.5523;
// Left half of the disc (fixed) + a terminator made of two quarter-ellipses with x-radius X:
// X = -9 → empty (terminator lies on the left edge), 0 → half, 9 → full disc.
const phase = (X) =>
  'M 12 3 C 7.029 3 3 7.029 3 12 C 3 16.971 7.029 21 12 21 ' +
  `C ${f(12 + K * X)} 21 ${f(12 + X)} 16.971 ${f(12 + X)} 12 ` +
  `C ${f(12 + X)} 7.029 ${f(12 + K * X)} 3 12 3 Z`;

export default registerMorpCon(defineMorpCon({
  name: 'contrast',
  title: 'Contrast',
  category: 'inclusive',
  tier: 'free',
  tags: ['contrast', 'theme', 'light', 'dark', 'system', 'auto', 'appearance', 'mode'],
  states: ['light', 'dark', 'system'],
  duration: 560,
  parts: {
    ring: { d: circle(12, 12, 9) },
    shade: { d: phase(-9), fill: 1, dark: { d: phase(9) }, system: { d: phase(0) } },
  },
  timing: { shade: { ease: 'inOut' } },
  transitions: {
    'light>dark': { ring: { pop: 0.08 } },
    'dark>system': { shade: { ease: 'outBack' } },
  },
}));
