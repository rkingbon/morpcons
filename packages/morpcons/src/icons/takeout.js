/** @mc-source  Takeout: idle ↔ ready — the wire handle lifts up off the folded top and a check ticks on the box. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, poly } from '../shapes.js';

const handle = (c) => `M 7.5 7 C 7.5 ${c} 16.5 ${c} 16.5 7`;

export default registerMorpCon(defineMorpCon({
  name: 'takeout',
  title: 'Takeout',
  category: 'food',
  tier: 'free',
  tags: ['takeout', 'takeaway', 'order', 'pickup', 'delivery'],
  states: ['idle', 'ready'],
  duration: 600,
  parts: {
    box: { d: 'M 4 11 L 20 11 L 17.5 21 L 6.5 21 Z' },
    flap: { d: polygon([4, 11], [6.5, 7], [17.5, 7], [20, 11]) },
    handle: { d: handle(5.5), ready: { d: handle(1) } },
    check: { d: poly([9.5, 16], [11.5, 18], [15, 14]), draw: 0, ready: { draw: 1 } },
  },
  transitions: {
    'idle>ready': {
      handle: { span: 0.5, ease: 'outBack', hop: 1 },
      check: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.12 },
    },
    'ready>idle': {
      check: { span: 0.3 },
      handle: { delay: 0.2, span: 0.7, ease: 'inOut' },
    },
  },
}));
