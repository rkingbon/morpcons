/** @mc-source  Oil Barrel: full ↔ empty — the dark oil drop on the barrel shrinks to an outline and the hoops fade. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const drop = 'M 12 9.2 C 12 9.2 9.4 12.2 9.4 13.8 A 2.6 2.6 0 0 0 14.6 13.8 C 14.6 12.2 12 9.2 12 9.2 Z';

export default registerMorpCon(defineMorpCon({
  name: 'oil-barrel',
  title: 'Oil Barrel',
  category: 'ecology',
  tier: 'paid',
  tags: ['oil', 'barrel', 'fossil', 'fuel', 'petroleum'],
  states: ['full', 'empty'],
  duration: 560,
  parts: {
    body: { d: 'M 6 3 L 18 3 Q 19.6 12 18 21 L 6 21 Q 4.4 12 6 3 Z' },
    hoopT: { d: line(5.6, 6.6, 18.4, 6.6), empty: { opacity: 0.3 } },
    hoopB: { d: line(5.6, 17.4, 18.4, 17.4), empty: { opacity: 0.3 } },
    drop: { d: drop, fill: 1, origin: [12, 14], empty: { fill: 0, scale: 0.6 } },
  },
  timing: { drop: { span: 0.7, ease: 'outBack' }, hoopT: { delay: 0.2, span: 0.6 }, hoopB: { delay: 0.3, span: 0.6 } },
}));
