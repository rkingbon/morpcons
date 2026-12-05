/** @mc-source  Barometer: low ↔ high — the needle in the round dial swings across from the left mark to the right one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [12, 12];
const seg = (a, r1, r2) => { const [x1, y1] = polar(C[0], C[1], r1, a); const [x2, y2] = polar(C[0], C[1], r2, a); return line(x1, y1, x2, y2); };

export default registerMorpCon(defineMorpCon({
  name: 'barometer',
  title: 'Barometer',
  category: 'sky',
  tier: 'paid',
  tags: ['barometer', 'pressure', 'air', 'forecast', 'gauge'],
  states: ['low', 'high'],
  duration: 650,
  parts: {
    ring: { d: circle(12, 12, 9) },
    t1: { d: seg(215, 5.6, 6.6) },
    t2: { d: seg(270, 5.6, 6.6) },
    t3: { d: seg(325, 5.6, 6.6) },
    needle: { d: seg(215, -1.8, 5), origin: C, high: { rotate: 110 } },
    hub: { d: circle(12, 12, 0.6), fill: 1 },
  },
  transitions: {
    'low>high': { needle: { ease: 'spring' } },
    'high>low': { needle: { ease: 'spring' } },
  },
}));
