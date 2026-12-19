/** @mc-source  User: idle ↔ active — the head nods down and up while the shoulders widen and the head fills in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const body = (w) => `M ${12 - w} 21 L ${12 - w} 19 A 4 4 0 0 1 ${16 - w} 15 L ${8 + w} 15 A 4 4 0 0 1 ${12 + w} 19 L ${12 + w} 21`;

export default registerMorpCon(defineMorpCon({
  name: 'user',
  title: 'User',
  category: 'people',
  tier: 'free',
  tags: ['user', 'person', 'account', 'profile', 'member', 'avatar'],
  states: ['idle', 'active'],
  duration: 560,
  parts: {
    head: { d: circle(12, 7.5, 4), origin: [12, 7.5], active: { fill: 1 } },
    body: { d: body(6.5), active: { d: body(8) } },
  },
  transitions: {
    'idle>active': { head: { span: 0.9, hop: -1.6 }, body: { delay: 0.2, span: 0.8, ease: 'outBack' } },
    'active>idle': { head: { span: 0.7 }, body: { span: 0.7 } },
  },
}));
