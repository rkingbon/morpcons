/** @mc-source  Doorbell: idle ↔ ringing — the button presses in and fills while ring arcs pulse out on both sides of the plate. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, rect } from '../shapes.js';

const ringArc = (r, a0, a1) => ({ d: arc(12, 13, r, a0, a1), draw: 0, opacity: 0, ringing: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'doorbell',
  title: 'Doorbell',
  category: 'household',
  tier: 'paid',
  tags: ['doorbell', 'ring', 'visitor', 'door', 'chime'],
  states: ['idle', 'ringing'],
  duration: 560,
  parts: {
    plate: { d: rect(8, 3, 8, 18, 4) },
    lens: { d: circle(12, 7.5, 0.9), fill: 1 },
    button: { d: circle(12, 14, 2.2), origin: [12, 14], ringing: { fill: 1 } },
    l1: ringArc(6.5, 150, 210),
    r1: ringArc(6.5, -30, 30),
    l2: ringArc(9.5, 145, 215),
    r2: ringArc(9.5, -35, 35),
  },
  loops: {
    ringing: (t) => {
      const a = 0.65 + 0.35 * Math.cos(t / 220);
      const b = 0.65 + 0.35 * Math.cos(t / 220 - 1.3);
      return { l1: { opacity: a }, r1: { opacity: a }, l2: { opacity: b }, r2: { opacity: b } };
    },
  },
  transitions: {
    'idle>ringing': {
      button: { span: 0.4, pop: -0.25 },
      l1: { delay: 0.3, span: 0.5, ease: 'out' }, r1: { delay: 0.3, span: 0.5, ease: 'out' },
      l2: { delay: 0.45, span: 0.55, ease: 'out' }, r2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'ringing>idle': {
      l2: { span: 0.4 }, r2: { span: 0.4 }, l1: { delay: 0.15, span: 0.4 }, r1: { delay: 0.15, span: 0.4 },
      button: { delay: 0.4, span: 0.6 },
    },
  },
}));
