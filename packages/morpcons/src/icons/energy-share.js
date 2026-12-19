/** @mc-source  Energy Sharing: idle ↔ sending — a bolt travels along the arc from one small house to the other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const house = (x) => `M ${x - 3.5} 17.5 L ${x} 14 L ${x + 3.5} 17.5 L ${x + 3.5} 21 L ${x - 3.5} 21 Z`;
const BOLT = poly([13, 2.5], [10.8, 6], [13.2, 6], [11, 9.5]);
// position on the arc M 5.5 11 Q 12 1 18.5 11 at parameter u
const onArc = (u) => [(1 - u) * (1 - u) * 5.5 + 2 * u * (1 - u) * 12 + u * u * 18.5, (1 - u) * (1 - u) * 11 + 2 * u * (1 - u) * 1 + u * u * 11];

export default registerMorpCon(defineMorpCon({
  name: 'energy-share',
  title: 'Energy Sharing',
  category: 'ecology',
  tier: 'paid',
  tags: ['energy', 'share', 'peer', 'community', 'grid'],
  states: ['idle', 'sending'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: BOLT, fill: 1, maskWidth: 3 },
    path: { d: 'M 5.5 11 Q 12 1 18.5 11', mask: 'm', opacity: 0.45, sending: { opacity: 1 } },
    left: { d: house(5.5) },
    right: { d: house(18.5) },
    bolt: { d: BOLT, origin: [12, 6] },
  },
  loops: {
    sending: (t) => {
      const u = ((t / 1100) % 1) * 0.84 + 0.08;
      const [x, y] = onArc(u);
      const o = { x: x - 12, y: y - 6, opacity: Math.sin(((u - 0.08) / 0.84) * Math.PI) };
      return { bolt: o, m: o };
    },
  },
}));
