/** @mc-source  Rows: one → two → three — a single horizontal band grows and splits into two, then three stacked rows. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const ONE = rect(3, 8.5, 18, 7, 2);
const TWO = [rect(3, 3.5, 18, 7, 2), rect(3, 13.5, 18, 7, 2)];
const h = 11 / 3;
const THREE = [0, 1, 2].map((i) => rect(3, 3.5 + i * (h + 3), 18, h, 1.5));

export default registerMorpCon(defineMorpCon({
  name: 'rows',
  title: 'Rows',
  category: 'layout',
  tier: 'paid',
  tags: ['rows', 'stack', 'horizontal split', 'layout', 'sections', 'grid'],
  states: ['one', 'two', 'three'],
  duration: 520,
  parts: {
    r1: { d: ONE, two: { d: TWO[0] }, three: { d: THREE[0] } },
    r2: { d: ONE, opacity: 0, two: { d: TWO[1], opacity: 1 }, three: { d: THREE[1], opacity: 1 } },
    r3: { d: ONE, opacity: 0, two: { d: TWO[1], opacity: 0 }, three: { d: THREE[2], opacity: 1 } },
  },
  timing: { r1: { ease: 'outBack' }, r2: { ease: 'outBack' }, r3: { ease: 'outBack' } },
}));
