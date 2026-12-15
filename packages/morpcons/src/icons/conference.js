/** @mc-source  Conference Call: idle ↔ live — two more callers fan in from behind the first, and the three take turns talking. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const body = (x, y, w) => `M ${x - w} 20 L ${x - w} 19 A 4 4 0 0 1 ${x - w + 4} ${y} L ${x + w - 4} ${y} A 4 4 0 0 1 ${x + w} 19 L ${x + w} 20`;

export default registerMorpCon(defineMorpCon({
  name: 'conference',
  title: 'Conference Call',
  category: 'messaging',
  tier: 'paid',
  tags: ['conference call', 'group call', 'meeting', 'dial in', 'multi party', 'bridge'],
  states: ['idle', 'live'],
  duration: 600,
  parts: {
    head: { d: circle(12, 8, 3.5), origin: [12, 8] },
    body: { d: body(12, 15, 6) },
    lHead: { d: arc(9, 9, 2.75, 100, 280), opacity: 0, live: { d: arc(5, 8.5, 2.75, 100, 280), opacity: 1 } },
    lBody: { d: 'M 7 20 L 7 19 A 3 3 0 0 1 9 16.2', opacity: 0, live: { d: 'M 2.5 20 L 2.5 19 A 3 3 0 0 1 4.5 16.2', opacity: 1 } },
    rHead: { d: arc(15, 9, 2.75, 260, 440), opacity: 0, live: { d: arc(19, 8.5, 2.75, 260, 440), opacity: 1 } },
    rBody: { d: 'M 17 20 L 17 19 A 3 3 0 0 0 15 16.2', opacity: 0, live: { d: 'M 21.5 20 L 21.5 19 A 3 3 0 0 0 19.5 16.2', opacity: 1 } },
  },
  transitions: {
    'idle>live': {
      head: { span: 0.5, pop: 0.12 },
      lHead: { delay: 0.15, span: 0.7, ease: 'outBack' }, lBody: { delay: 0.15, span: 0.7, ease: 'outBack' },
      rHead: { delay: 0.25, span: 0.7, ease: 'outBack' }, rBody: { delay: 0.25, span: 0.7, ease: 'outBack' },
    },
    'live>idle': {
      lHead: { span: 0.6, ease: 'in' }, lBody: { span: 0.6, ease: 'in' },
      rHead: { span: 0.6, ease: 'in' }, rBody: { span: 0.6, ease: 'in' },
    },
  },
  loops: {
    live: (t) => {
      const talk = (i) => 1 + 0.08 * Math.max(0, Math.sin(t / 220 - i * 2.1));
      return { head: { scale: talk(0) }, lHead: { y: 1 - talk(1) * 1 }, rHead: { y: 1 - talk(2) * 1 } };
    },
  },
}));
