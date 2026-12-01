/** @mc-source  Stadium: idle ↔ live — the floodlights switch on and beams fan down over the oval bowl. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const beam = (x1, y1, x2, y2, ox) => ({ d: line(x1, y1, x2, y2), origin: [ox, 4], draw: 0, opacity: 0, live: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'stadium',
  title: 'Stadium',
  category: 'architecture',
  tier: 'paid',
  tags: ['stadium', 'arena', 'sports', 'venue', 'event'],
  states: ['idle', 'live'],
  duration: 620,
  parts: {
    rim: { d: 'M 3 15.5 A 9 3.5 0 0 1 21 15.5 A 9 3.5 0 0 1 3 15.5' },
    bowl: { d: 'M 3 15.5 L 4 18.5 A 8 2.5 0 0 0 20 18.5 L 21 15.5' },
    poleL: { d: line(4.5, 6, 4.5, 11) },
    poleR: { d: line(19.5, 6, 19.5, 11) },
    headL: { d: rect(3, 3, 3, 2, 0.6), origin: [4.5, 4], live: { fill: 1 } },
    headR: { d: rect(18, 3, 3, 2, 0.6), origin: [19.5, 4], live: { fill: 1 } },
    bl1: beam(7.5, 5, 10.5, 7, 4.5),
    bl2: beam(7, 7, 8.5, 10, 4.5),
    br1: beam(16.5, 5, 13.5, 7, 19.5),
    br2: beam(17, 7, 15.5, 10, 19.5),
  },
  transitions: {
    'idle>live': {
      headL: { span: 0.35, pop: 0.3 },
      headR: { span: 0.35, pop: 0.3 },
      bl1: { delay: 0.3, span: 0.5, ease: 'out' },
      br1: { delay: 0.3, span: 0.5, ease: 'out' },
      bl2: { delay: 0.45, span: 0.55, ease: 'out' },
      br2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'live>idle': {
      bl1: { span: 0.4 }, br1: { span: 0.4 }, bl2: { span: 0.4 }, br2: { span: 0.4 },
      headL: { delay: 0.35, span: 0.65 },
      headR: { delay: 0.35, span: 0.65 },
    },
  },
}));
