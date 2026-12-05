/** @mc-source  Coin: idle ↔ spinning — the coin flips past its edge and settles turned on its axis, with motion swooshes either side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

// Ellipse as two half arcs, so rx can morph (a coin turning on its vertical axis).
const f = (n) => Math.round(n * 1000) / 1000;
const ell = (cx, cy, rx, ry) => `M ${f(cx - rx)} ${cy} A ${f(rx)} ${ry} 0 0 1 ${f(cx + rx)} ${cy} A ${f(rx)} ${ry} 0 0 1 ${f(cx - rx)} ${cy}`;
// Goes past the target (edge-on) and swings back: a flip, not a squeeze.
const flip = (p) => {
  if (p < 0.5) { const q = p / 0.5; return 1.85 * (q < 0.5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q)); }
  const q = (p - 0.5) / 0.5;
  return 1.85 - 0.85 * (1 - Math.pow(1 - q, 3));
};

export default registerMorpCon(defineMorpCon({
  name: 'coin',
  title: 'Coin',
  category: 'money',
  tier: 'free',
  tags: ['coin', 'money', 'token', 'credit', 'change'],
  states: ['idle', 'spinning'],
  duration: 560,
  parts: {
    rim: { d: ell(12, 12, 9, 9), spinning: { d: ell(12, 12, 4.5, 9) } },
    face: { d: ell(12, 12, 5, 5), spinning: { d: ell(12, 12, 1.5, 5), opacity: 0 } },
    swL: { d: arc(12, 12, 8.5, 150, 210), draw: 0, opacity: 0, spinning: { d: arc(12, 12, 8.5, 145, 215), draw: 1, opacity: 1 } },
    swR: { d: arc(12, 12, 8.5, -30, 30), draw: 0, opacity: 0, spinning: { d: arc(12, 12, 8.5, -35, 35), draw: 1, opacity: 1 } },
  },
  loops: {
    spinning: (t) => {
      const s = (t / 700) * Math.PI * 2;
      return { swL: { opacity: 0.65 + 0.35 * Math.cos(s) }, swR: { opacity: 0.65 + 0.35 * Math.cos(s + Math.PI) } };
    },
  },
  transitions: {
    'idle>spinning': { rim: { span: 0.85, ease: flip }, face: { span: 0.45 }, swL: { delay: 0.45, span: 0.55, ease: 'out' }, swR: { delay: 0.45, span: 0.55, ease: 'out' } },
    'spinning>idle': { swL: { span: 0.35 }, swR: { span: 0.35 }, rim: { delay: 0.15, span: 0.85, ease: 'out' }, face: { delay: 0.3, span: 0.7, ease: 'out' } },
  },
}));
