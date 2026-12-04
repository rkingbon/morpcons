/** @mc-source  Service Bell: idle ↔ ringing — the plunger on top presses down and ring lines burst out beside the dome. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const ring = (a, b, c, d) => ({ d: line(a, b, c, d), draw: 0, ringing: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'service-bell',
  title: 'Service Bell',
  category: 'food',
  tier: 'paid',
  tags: ['bell', 'service', 'order', 'ready', 'counter'],
  states: ['idle', 'ringing'],
  duration: 480,
  parts: {
    dome: { d: 'M 4 18 A 8 8 0 0 1 20 18 Z' },
    base: { d: line(2.5, 21, 21.5, 21) },
    stem: { d: line(12, 6, 12, 10), ringing: { d: line(12, 8, 12, 10) } },
    knob: { d: line(9.5, 5, 14.5, 5), ringing: { d: line(9.5, 7, 14.5, 7) } },
    rl1: ring(4.5, 7, 2.5, 5.5),
    rl2: ring(19.5, 7, 21.5, 5.5),
  },
  loops: {
    ringing: (t) => ({
      rl1: { opacity: 0.55 + 0.45 * Math.abs(Math.sin(t / 130)) },
      rl2: { opacity: 0.55 + 0.45 * Math.abs(Math.sin(t / 130)) },
    }),
  },
  transitions: {
    'idle>ringing': {
      knob: { span: 0.4, ease: 'in' },
      stem: { span: 0.4, ease: 'in' },
      dome: { delay: 0.3, span: 0.6, wiggle: 4 },
      rl1: { delay: 0.35, span: 0.5, ease: 'out' },
      rl2: { delay: 0.35, span: 0.5, ease: 'out' },
    },
    'ringing>idle': {
      rl1: { span: 0.3 },
      rl2: { span: 0.3 },
      knob: { delay: 0.2, span: 0.7, ease: 'outBack' },
      stem: { delay: 0.2, span: 0.7, ease: 'outBack' },
    },
  },
}));
