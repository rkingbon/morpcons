/** @mc-source  Church: idle ↔ ringing — the bell under the steeple swings and two sound arcs pulse from the tower. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const bell = 'M 10.5 12.4 L 10.8 10.7 A 1.2 1.2 0 0 1 13.2 10.7 L 13.5 12.4 Z';

export default registerMorpCon(defineMorpCon({
  name: 'church',
  title: 'Church',
  category: 'architecture',
  tier: 'paid',
  tags: ['church', 'chapel', 'worship', 'religion', 'steeple'],
  states: ['idle', 'ringing'],
  duration: 560,
  parts: {
    body: { d: 'M 4 21 L 4 14.5 L 8.5 12 L 8.5 8.5 L 12 5.5 L 15.5 8.5 L 15.5 12 L 20 14.5 L 20 21 Z' },
    crossV: { d: line(12, 2, 12, 5.5) },
    crossH: { d: line(10.5, 3.3, 13.5, 3.3) },
    door: { d: 'M 10 21 L 10 18 A 2 2 0 0 1 14 18 L 14 21' },
    bell: { d: bell, origin: [12, 8.8] },
    arcL: { d: arc(12, 10.5, 7, 190, 228), draw: 0, opacity: 0, ringing: { draw: 1, opacity: 1 } },
    arcR: { d: arc(12, 10.5, 7, 312, 350), draw: 0, opacity: 0, ringing: { draw: 1, opacity: 1 } },
  },
  loops: {
    ringing: (t) => {
      const s = Math.sin(t / 120);
      const p = 0.65 + 0.35 * Math.cos(t / 60);
      return { bell: { rotate: 14 * s }, arcL: { opacity: p }, arcR: { opacity: p } };
    },
  },
  transitions: {
    'idle>ringing': {
      bell: { wiggle: 20, span: 1 },
      arcL: { delay: 0.25, span: 0.5, ease: 'out' },
      arcR: { delay: 0.3, span: 0.5, ease: 'out' },
    },
    'ringing>idle': { arcL: { span: 0.4 }, arcR: { span: 0.4 }, bell: { span: 0.6, ease: 'out' } },
  },
}));
