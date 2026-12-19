/** @mc-source  Friend Request: pending ↔ accepted — the dotted link between two people joins into a solid line and a check ticks in between them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const body = (cx) => `M ${cx - 3.5} 20.5 L ${cx - 3.5} 18.5 A 3.5 3.5 0 0 1 ${cx + 3.5} 18.5 L ${cx + 3.5} 20.5`;
const CHECK = poly([9.8, 14.2], [11.3, 15.7], [14.2, 12.6]);

export default registerMorpCon(defineMorpCon({
  name: 'friend-request',
  title: 'Friend Request',
  category: 'community',
  tier: 'paid',
  tags: ['friend request', 'add friend', 'connect', 'accept', 'social', 'friends'],
  states: ['pending', 'accepted'],
  duration: 640,
  parts: {
    headL: { d: circle(5, 9.5, 2.6) },
    headR: { d: circle(19, 9.5, 2.6) },
    bodyL: { d: body(5) },
    bodyR: { d: body(19) },
    dotA: { d: line(10.2, 9.5, 10.2, 9.5), accepted: { d: line(10, 9.5, 12, 9.5) } },
    dotB: { d: line(13.8, 9.5, 13.8, 9.5), accepted: { d: line(12, 9.5, 14, 9.5) } },
    check: { d: CHECK, draw: 0, accepted: { draw: 1 } },
  },
  transitions: {
    'pending>accepted': {
      dotA: { span: 0.45, ease: 'out' }, dotB: { span: 0.45, ease: 'out' },
      headL: { span: 0.5, hop: 0.8 }, headR: { span: 0.5, hop: 0.8 },
      check: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'accepted>pending': { check: { span: 0.4 }, dotA: { delay: 0.3, span: 0.6 }, dotB: { delay: 0.3, span: 0.6 } },
  },
}));
