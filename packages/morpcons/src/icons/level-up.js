/** @mc-source  Level Up: idle ↔ leveled — the rank chevron climbs inside the shield and a second chevron rises in beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const shield = 'M 12 2.5 L 19.5 5.5 L 19.5 11.5 C 19.5 16 16.3 19.5 12 21.5 C 7.7 19.5 4.5 16 4.5 11.5 L 4.5 5.5 Z';
const chev = (y) => poly([8.5, y + 3], [12, y], [15.5, y + 3]);

export default registerMorpCon(defineMorpCon({
  name: 'level-up',
  title: 'Level Up',
  category: 'games',
  tier: 'free',
  tags: ['level', 'up', 'rank', 'progress', 'upgrade'],
  states: ['idle', 'leveled'],
  duration: 560,
  parts: {
    shield: { d: shield },
    top: { d: chev(9.5), leveled: { d: chev(7) } },
    low: { d: chev(14), opacity: 0, leveled: { d: chev(11.5), opacity: 1 } },
  },
  transitions: {
    'idle>leveled': {
      top: { span: 0.6, ease: 'outBack' },
      low: { delay: 0.3, span: 0.7, ease: 'outBack' },
      shield: { delay: 0.45, span: 0.55, hop: 1.2 },
    },
    'leveled>idle': { low: { span: 0.5 }, top: { delay: 0.25, span: 0.75 } },
  },
}));
