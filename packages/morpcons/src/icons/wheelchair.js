/** @mc-source  Wheelchair: idle ↔ moving — the figure leans into the push and the big wheel rolls a quarter turn, then keeps rolling. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const HUB = [9.5, 16];

export default registerMorpCon(defineMorpCon({
  name: 'wheelchair',
  title: 'Wheelchair',
  category: 'inclusive',
  tier: 'free',
  tags: ['wheelchair', 'mobility', 'accessible', 'disability', 'access', 'ramp'],
  states: ['idle', 'moving'],
  duration: 560,
  parts: {
    head: { d: circle(9, 4, 1.7), fill: 1, moving: { d: circle(10.8, 4.4, 1.7) } },
    body: { d: poly([9, 7.5], [9.5, 13], [15, 13], [17, 19], [19.5, 19]), moving: { d: poly([10.3, 7.8], [9.5, 13], [15, 13], [17, 19], [19.5, 19]) } },
    arm: { d: line(9.2, 9.8, 13.5, 9.8), moving: { d: line(10, 10, 14.3, 10.6) } },
    wheel: { d: circle(HUB[0], HUB[1], 5) },
    spoke: { d: line(HUB[0], HUB[1], 12.7, 19.2), origin: HUB, moving: { rotate: -90 } },
  },
  transitions: {
    'idle>moving': { head: { ease: 'outBack' }, body: { ease: 'outBack' }, arm: { ease: 'outBack' }, spoke: { ease: 'inOut' } },
    'moving>idle': { spoke: { ease: 'out' } },
  },
  loops: {
    moving: (t) => ({ spoke: { rotate: -t * 0.25 } }),
  },
}));
