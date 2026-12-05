/** @mc-source  Request Money: idle ↔ requested — a beckoning arrow curls toward the open palm, then a coin glides down into it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

// Open hand, palm up, seen from the side: wrist on the left, fingers to the right.
const hand = 'M 2.5 14 L 5.5 14 C 6.6 14 7.5 14.4 8.3 15 L 9.6 16 L 13 16 A 1.5 1.5 0 0 1 13 19 L 9.5 19';
const palm = 'M 2.5 21 L 13.5 21 C 14.6 21 15.4 20.7 16.1 20 L 20.6 15.6 A 1.6 1.6 0 0 0 18.3 13.4 L 15 16.6';

export default registerMorpCon(defineMorpCon({
  name: 'money-request',
  title: 'Request Money',
  category: 'money',
  tier: 'paid',
  tags: ['request', 'ask', 'collect', 'payment', 'receive'],
  states: ['idle', 'requested'],
  revert: { requested: 1800 },
  duration: 640,
  parts: {
    hand: { d: hand },
    palm: { d: palm },
    curl: { d: 'M 19 3.5 C 19 7.5 16 9.5 12.5 9.5', draw: 1, requested: { draw: 0 } },
    head: { d: poly([14.5, 7.5], [12.5, 9.5], [14.5, 11.5]), requested: { draw: 0 } },
    coin: { d: circle(19, 3, 3), opacity: 0, requested: { d: circle(13, 9.5, 3), opacity: 1 } },
    mark: { d: 'M 19 1.5 L 19 4.5', opacity: 0, requested: { d: 'M 13 8 L 13 11', opacity: 1 } },
  },
  transitions: {
    'idle>requested': {
      head: { span: 0.25 }, curl: { span: 0.45 },
      coin: { delay: 0.2, span: 0.8, ease: 'out' }, mark: { delay: 0.2, span: 0.8, ease: 'out' },
      hand: { delay: 0.75, span: 0.25, hop: 0.8 }, palm: { delay: 0.75, span: 0.25, hop: 0.8 },
    },
    'requested>idle': { coin: { span: 0.4 }, mark: { span: 0.4 }, curl: { delay: 0.35, span: 0.45, ease: 'out' }, head: { delay: 0.75, span: 0.25 } },
  },
}));
