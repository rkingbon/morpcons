/** @mc-source  Day Length: short ↔ long — the sun's path over the horizon widens and climbs higher, carrying the sun up to its peak. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const H = 18;
const path = (x0, x1, peak) => `M ${x0} ${H} A ${(x1 - x0) / 2} ${H - peak} 0 0 1 ${x1} ${H}`;
const SHORT = { x0: 6.5, x1: 17.5, peak: 11.5 };
const LONG = { x0: 3, x1: 21, peak: 5 };
const R = 2;

export default registerMorpCon(defineMorpCon({
  name: 'solstice',
  title: 'Day Length',
  category: 'sky',
  tier: 'paid',
  tags: ['solstice', 'daylight', 'sunrise', 'sunset', 'hours'],
  states: ['short', 'long'],
  duration: 700,
  parts: {
    halo: { role: 'mask', d: circle(12, SHORT.peak, R), fill: 1, maskWidth: 1.4, long: { d: circle(12, LONG.peak, R) } },
    path: { d: path(SHORT.x0, SHORT.x1, SHORT.peak), mask: 'halo', long: { d: path(LONG.x0, LONG.x1, LONG.peak) } },
    sun: { d: circle(12, SHORT.peak, R), long: { d: circle(12, LONG.peak, R) } },
    horizon: { d: line(2, H, 22, H) },
  },
  timing: {
    halo: { ease: 'outBack' }, path: { ease: 'outBack' }, sun: { ease: 'outBack' },
  },
}));
