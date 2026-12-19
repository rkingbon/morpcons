/** @mc-source  Alarm Bell: idle ↔ ringing — the side hammer rattles against the dome bell's rim, the dome shakes and ring lines buzz out on the far side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const B = [11, 9];
const P = [20.5, 21];
const ring = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), draw: 0, opacity: 0, ringing: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'alarm-bell',
  title: 'Alarm Bell',
  category: 'alerts',
  tier: 'paid',
  tags: ['alarm bell', 'fire alarm', 'school bell', 'ringing', 'emergency', 'alarm'],
  states: ['idle', 'ringing'],
  duration: 600,
  parts: {
    dome: { d: 'M 4 17 C 4 10 7 6 11 6 C 15 6 18 10 18 17', origin: B },
    rim: { d: line(2.5, 17, 19.5, 17), origin: B },
    knob: { d: circle(11, 4, 1.4), fill: 1, origin: B },
    arm: { d: line(20.5, 21, 20.5, 14.1), origin: P },
    ball: { d: circle(20.5, 13, 1.1), fill: 1, origin: P },
    w1: ring(2.5, 8.5, 1.8, 12.5),
    w2: ring(5.5, 3.2, 3.8, 4.8),
  },
  loops: {
    ringing: (t) => {
      const s = Math.sin(t / 45);
      const h = { rotate: -12 * Math.max(0, s) };
      const d = { rotate: 3 * Math.sin(t / 45 + 1) };
      const buzz = (ph) => ({ opacity: 0.45 + 0.55 * Math.abs(Math.sin(t / 110 + ph)) });
      return { arm: h, ball: h, dome: d, rim: d, knob: d, w1: buzz(0), w2: buzz(Math.PI / 2) };
    },
  },
  timing: {
    w1: { delay: 0.25, span: 0.6, ease: 'out' },
    w2: { delay: 0.25, span: 0.6, ease: 'out' },
  },
  transitions: { 'idle>ringing': { arm: { wiggle: 12 }, ball: { wiggle: 12 }, dome: { wiggle: 4 }, rim: { wiggle: 4 }, knob: { wiggle: 4 } } },
}));
