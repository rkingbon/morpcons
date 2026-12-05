/** @mc-source  U-Turn: idle ↔ turning — the straight-ahead arrow drops its head, bends over the top and runs back down the other lane to a new head. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, poly } from '../shapes.js';

const open = (pts) => blob(pts, { closed: false });
// U: up the left lane, round a r4 bend, down the right lane
const straight = open([[12, 21], [12, 18], [12, 15], [12, 12], [12, 9.5], [12, 7], [12, 5], [12, 3.5]]);
const uturn = open([[8, 21], [8, 15.5], [8, 10], [9.17, 7.17], [12, 6], [14.83, 7.17], [16, 10], [16, 16.5]]);

export default registerMorpCon(defineMorpCon({
  name: 'u-turn',
  title: 'U-Turn',
  category: 'maps',
  tier: 'paid',
  tags: ['u', 'turn', 'reverse', 'direction', 'navigate'],
  states: ['idle', 'turning'],
  duration: 600,
  parts: {
    path: { d: straight, turning: { d: uturn } },
    headUp: { d: poly([8, 7.5], [12, 3.5], [16, 7.5]), origin: [12, 3.5], turning: { opacity: 0, scale: 0.4 } },
    headDown: { d: poly([12, 13], [16, 17], [20, 13]), origin: [16, 17], opacity: 0, scale: 0.4, turning: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>turning': { headUp: { span: 0.25 }, path: { span: 0.85 }, headDown: { delay: 0.7, span: 0.3, ease: 'outBack' } },
    'turning>idle': { headDown: { span: 0.25 }, path: { span: 0.85 }, headUp: { delay: 0.7, span: 0.3, ease: 'outBack' } },
  },
}));
