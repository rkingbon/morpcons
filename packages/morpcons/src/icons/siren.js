/** @mc-source  Siren: off ↔ on — the lamp inside the dome sweeps side to side like a rotating light and rays flash out from both sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const ray = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'siren',
  title: 'Siren',
  category: 'alerts',
  tier: 'free',
  tags: ['siren', 'emergency', 'alarm', 'police', 'urgent', 'beacon'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    dome: { d: 'M 7 18 L 7 12 A 5 5 0 0 1 17 12 L 17 18' },
    base: { d: rect(5, 18, 14, 3.5, 1.2) },
    lamp: { d: line(12, 12, 12, 18), origin: [12, 18] },
    rayL: ray(4.5, 12, 2.5, 12),
    diagL: ray(6.2, 6.2, 4.7, 4.7),
    top: ray(12, 4.2, 12, 2.2),
    diagR: ray(17.8, 6.2, 19.3, 4.7),
    rayR: ray(19.5, 12, 21.5, 12),
  },
  loops: {
    on: (t) => {
      const s = Math.sin(t / 140);
      const side = (v) => ({ opacity: 0.35 + 0.65 * Math.max(0, v) });
      return {
        lamp: { x: 3 * s, opacity: 0.55 + 0.45 * Math.abs(Math.cos(t / 140)) },
        rayL: side(-s), diagL: side(-s * 0.6 + 0.3), top: side(Math.abs(Math.cos(t / 140))), diagR: side(s * 0.6 + 0.3), rayR: side(s),
      };
    },
  },
  timing: {
    top: { span: 0.5, ease: 'out' },
    diagL: { delay: 0.15, span: 0.5, ease: 'out' }, diagR: { delay: 0.15, span: 0.5, ease: 'out' },
    rayL: { delay: 0.3, span: 0.5, ease: 'out' }, rayR: { delay: 0.3, span: 0.5, ease: 'out' },
  },
  transitions: { 'off>on': { dome: { pop: 0.06 }, lamp: { flash: 1 } } },
}));
