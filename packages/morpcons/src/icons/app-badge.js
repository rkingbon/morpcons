/** @mc-source  App Badge: none ↔ new — a notification dot pops onto the corner of the rounded app square and keeps bouncing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const B = [18.5, 5.5];
const dot = { origin: B, scale: 0, new: { scale: 1 } };
const bounce = (t) => -1.4 * Math.pow(Math.max(0, Math.sin(t / 220)), 2) * (Math.sin(t / 900) > 0 ? 1 : 0);

export default registerMorpCon(defineMorpCon({
  name: 'app-badge',
  title: 'App Badge',
  category: 'alerts',
  tier: 'free',
  tags: ['app badge', 'badge count', 'unread', 'icon badge', 'notification dot', 'new'],
  states: ['none', 'new'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 3.2), fill: 1, maskWidth: 2.4, ...dot },
    app: { d: rect(3, 5, 16, 16, 4.5), mask: 'm' },
    badge: { d: circle(B[0], B[1], 3.2), fill: 1, ...dot },
  },
  loops: {
    new: (t) => {
      const y = bounce(t);
      return { m: { y }, badge: { y } };
    },
  },
  timing: {
    m: { span: 0.8, ease: 'spring' },
    badge: { span: 0.8, ease: 'spring' },
  },
  transitions: { 'none>new': { app: { pop: 0.05 } } },
}));
