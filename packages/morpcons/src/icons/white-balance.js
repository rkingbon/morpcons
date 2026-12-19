/** @mc-source  White Balance: cool ↔ warm — the tint knob slides from cool to warm and the bulb's glow rays come on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const B = [12, 8.5];
const BULB = 'M 9.5 14 C 9.5 12.5 7 11.5 7 8.5 A 5 5 0 0 1 17 8.5 C 17 11.5 14.5 12.5 14.5 14 Z';
const ray = (a, r0, r1) => { const [x1, y1] = polar(B[0], B[1], r0, a); const [x2, y2] = polar(B[0], B[1], r1, a); return line(x1, y1, x2, y2); };
const RAYS = [180, 225, 315, 0].map((a) => ray(a, 7, 8.6)).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'white-balance',
  title: 'White Balance',
  category: 'camera',
  tier: 'paid',
  tags: ['white', 'balance', 'temperature', 'color'],
  states: ['cool', 'warm'],
  duration: 620,
  parts: {
    bulb: { d: BULB },
    base: { d: line(10, 16.5, 14, 16.5) },
    track: { d: line(4, 20.5, 20, 20.5), opacity: 0.4 },
    knob: { d: circle(6, 20.5, 1.6), fill: 1, warm: { d: circle(18, 20.5, 1.6) } },
    rays: { d: RAYS, origin: B, opacity: 0, scale: 0.7, warm: { opacity: 1, scale: 1 } },
  },
  timing: { knob: { span: 0.7, ease: 'inOut' }, rays: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  transitions: { 'warm>cool': { rays: { delay: 0, span: 0.4, ease: 'inOut' }, knob: { delay: 0.2, span: 0.8 } } },
}));
