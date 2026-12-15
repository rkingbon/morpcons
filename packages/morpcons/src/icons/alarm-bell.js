/** @mc-source  Alarm Bell: idle ↔ ringing — the striker under the round gong hammers back and forth against its rim and shake lines buzz on both sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const C = [12, 9.5];
const P = [12, 22];
const shake = (a0, a1) => ({ d: arc(C[0], C[1], 9.6, a0, a1), draw: 0, opacity: 0, ringing: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'alarm-bell',
  title: 'Alarm Bell',
  category: 'alerts',
  tier: 'paid',
  tags: ['alarm bell', 'fire alarm', 'school bell', 'ringing', 'emergency', 'alarm'],
  states: ['idle', 'ringing'],
  duration: 600,
  parts: {
    inner: { d: circle(C[0], C[1], 2.6), origin: C },
    gong: { d: circle(C[0], C[1], 7), origin: C },
    arm: { d: line(12, 21.5, 12, 19.6), origin: P },
    ball: { d: circle(12, 18.6, 0.9), fill: 1, origin: P },
    waveL: shake(155, 205),
    waveR: shake(-25, 25),
  },
  loops: {
    ringing: (t) => {
      const s = Math.sin(t / 55);
      const r = { rotate: 22 * s };
      const b = { rotate: -3 * s };
      const buzz = (ph) => ({ opacity: 0.45 + 0.55 * Math.abs(Math.sin(t / 120 + ph)) });
      return { arm: r, ball: r, gong: b, inner: b, waveL: buzz(0), waveR: buzz(Math.PI / 2) };
    },
  },
  timing: {
    waveL: { delay: 0.25, span: 0.6, ease: 'out' },
    waveR: { delay: 0.25, span: 0.6, ease: 'out' },
  },
  transitions: { 'idle>ringing': { arm: { wiggle: 22 }, ball: { wiggle: 22 } } },
}));
