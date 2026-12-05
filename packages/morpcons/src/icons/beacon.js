/** @mc-source  Beacon: off → broadcasting — rings spread on the ground round the pin tip and keep radiating in waves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts } from '../shapes.js';

const S = 5 / 7; // location pin scaled to a 5px head
const f = (n) => Math.round(n * 1000) / 1000;
const pinAt = (cx, cy, s) => `M ${cx} ${f(cy + 12 * s)} C ${f(cx - 2.5 * s)} ${f(cy + 9.7 * s)} ${f(cx - 7 * s)} ${f(cy + 5.3 * s)} ${f(cx - 7 * s)} ${cy} ` +
  `A ${f(7 * s)} ${f(7 * s)} 0 0 1 ${f(cx + 7 * s)} ${cy} C ${f(cx + 7 * s)} ${f(cy + 5.3 * s)} ${f(cx + 2.5 * s)} ${f(cy + 9.7 * s)} ${cx} ${f(cy + 12 * s)} Z`;
const pin = pinAt(12, 7.5, S);
const ring = (rx, ry) => blob(ellipsePts(12, 16.6, rx, ry, 8, 0));
const G = [12, 16.6];

export default registerMorpCon(defineMorpCon({
  name: 'beacon',
  title: 'Beacon',
  category: 'maps',
  tier: 'paid',
  tags: ['beacon', 'share', 'location', 'broadcast', 'live'],
  states: ['off', 'broadcasting'],
  duration: 520,
  parts: {
    shield: { role: 'mask', d: pin, maskWidth: 3, fill: 1 },
    pin: { d: pin },
    dot: { d: circle(12, 7.5, 1.6), fill: 1, origin: [12, 7.5], broadcasting: { scale: 1.2 } },
    near: { d: ring(5, 1.8), origin: G, mask: 'shield', opacity: 0.0001, scale: 0.6, broadcasting: { d: ring(5, 1.8), opacity: 1, scale: 1 } },
    far: { d: ring(9, 3.6), origin: G, mask: 'shield', opacity: 0.0001, scale: 0.6, broadcasting: { opacity: 1, scale: 1 } },
  },
  loops: {
    broadcasting: (t) => {
      const wave = (off) => 0.35 + 0.65 * Math.max(0, Math.sin(((t / 1200) - off) * Math.PI * 2));
      return { near: { opacity: wave(0) }, far: { opacity: wave(0.18) } };
    },
  },
  transitions: {
    'off>broadcasting': { dot: { span: 0.4, ease: 'outBack' }, near: { delay: 0.15, span: 0.6, ease: 'out' }, far: { delay: 0.35, span: 0.65, ease: 'out' } },
    'broadcasting>off': { far: { span: 0.5 }, near: { delay: 0.15, span: 0.55 }, dot: { delay: 0.4, span: 0.6 } },
  },
}));
