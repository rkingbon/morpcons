/** @mc-source  Tuning Fork: idle ↔ ringing — the prongs quiver and vibration arcs ring out on both sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, line } from '../shapes.js';

const C = [12, 7];
const ring = (r, a0, a1) => ({ d: arcPath(C[0], C[1], r, a0, a1), origin: C, opacity: 0, scale: 0.7, ringing: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'tuning-fork',
  title: 'Tuning Fork',
  category: 'audio-video',
  tier: 'paid',
  tags: ['tuning', 'fork', 'pitch', 'tune'],
  states: ['idle', 'ringing'],
  duration: 560,
  parts: {
    prongs: { d: 'M 9.5 3 L 9.5 11 A 2.5 2.5 0 0 0 14.5 11 L 14.5 3', origin: [12, 13.5] },
    handle: { d: line(12, 13.5, 12, 21) },
    l1: ring(5.5, 155, 205),
    r1: ring(5.5, -25, 25),
    l2: ring(8.5, 150, 210),
    r2: ring(8.5, -30, 30),
  },
  timing: { l1: { delay: 0.2, span: 0.5, ease: 'out' }, r1: { delay: 0.2, span: 0.5, ease: 'out' }, l2: { delay: 0.4, span: 0.5, ease: 'out' }, r2: { delay: 0.4, span: 0.5, ease: 'out' } },
  transitions: {
    'idle>ringing': { prongs: { span: 1, wiggle: 4 } },
    'ringing>idle': { l1: { delay: 0, span: 0.4 }, r1: { delay: 0, span: 0.4 }, l2: { delay: 0, span: 0.4 }, r2: { delay: 0, span: 0.4 } },
  },
  loops: {
    ringing: (t) => {
      const a = 0.65 + 0.35 * Math.cos(t / 140), b = 0.65 + 0.35 * Math.cos(t / 140 - 1.4);
      return { l1: { opacity: a }, r1: { opacity: a }, l2: { opacity: b }, r2: { opacity: b } };
    },
  },
}));
