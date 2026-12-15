/** @mc-source  Cycle: idle ↔ cycling — three curved arrows stretch until they almost touch, then chase each other round the loop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead } from '../shapes.js';

const R = 9;
const starts = [-80, 40, 160];
const parts = {};
starts.forEach((a, i) => {
  parts[`arc${i}`] = { d: arc(12, 12, R, a, a + 68), cycling: { d: arc(12, 12, R, a - 4, a + 78) } };
  parts[`head${i}`] = { d: arcHead(12, 12, R, a + 68, 2.6), cycling: { d: arcHead(12, 12, R, a + 78, 2.6) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'cycle',
  title: 'Cycle',
  category: 'pointers',
  tier: 'paid',
  tags: ['cycle', 'loop', 'iterate', 'process', 'lifecycle', 'rotate'],
  states: ['idle', 'cycling'],
  duration: 480,
  parts,
  loops: {
    cycling: (t) => Object.fromEntries(Object.keys(parts).map((k) => [k, { rotate: t * 0.24 }])),
  },
  timing: Object.fromEntries(Object.keys(parts).map((k) => [k, { ease: 'outBack' }])),
}));
