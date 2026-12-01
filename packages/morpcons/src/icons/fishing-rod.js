/** @mc-source  Fishing Rod: idle ↔ bite — the line tugs down, the rod tip bends and the bobber dips under the water with a ripple. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, line, rect } from '../shapes.js';

const rod = (tx, ty, bend) => blob([[3, 21.5], [10 + bend * 0.3, 12.5 + bend], [tx, ty]], { closed: false });
const B = [18.5, 15.5]; // bobber at rest

export default registerMorpCon(defineMorpCon({
  name: 'fishing-rod',
  title: 'Fishing Rod',
  category: 'outdoors',
  tier: 'free',
  tags: ['fishing', 'rod', 'angling', 'catch', 'hook'],
  states: ['idle', 'bite'],
  duration: 560,
  parts: {
    rod: { d: rod(18.5, 3.5, 0), bite: { d: rod(18.5, 6.5, 0.8) } },
    reel: { d: circle(8.5, 18.5, 1.6) },
    fishline: { d: line(18.5, 3.5, 18.5, B[1] - 1.8), bite: { d: line(18.5, 6.5, 18.5, B[1] + 1.4) } },
    under: { role: 'mask', d: rect(12, 18.3, 12, 5), fill: 1 },
    bobber: { d: circle(B[0], B[1], 1.8), mask: 'under', bite: { y: 3.2 } },
    water: { d: line(12.5, 19.5, 21.5, 19.5) },
    ripL: { d: arc(18.5, 19.5, 3.5, 190, 220), opacity: 0, bite: { d: arc(18.5, 19.5, 5.5, 195, 225), opacity: 1 } },
    ripR: { d: arc(18.5, 19.5, 3.5, 320, 350), opacity: 0, bite: { d: arc(18.5, 19.5, 5.5, 315, 345), opacity: 1 } },
  },
  transitions: {
    'idle>bite': {
      rod: { span: 0.6, ease: 'spring' },
      fishline: { span: 0.6, ease: 'spring' },
      bobber: { span: 0.6, ease: 'spring' },
      ripL: { delay: 0.35, span: 0.65, ease: 'out' },
      ripR: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'bite>idle': {
      ripL: { span: 0.35 }, ripR: { span: 0.35 },
      rod: { delay: 0.1, span: 0.8, ease: 'outBack' },
      fishline: { delay: 0.1, span: 0.8, ease: 'outBack' },
      bobber: { delay: 0.1, span: 0.8, ease: 'outBack', hop: 1 },
    },
  },
}));
