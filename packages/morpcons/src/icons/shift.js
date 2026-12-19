/** @mc-source  Shift: off-duty ↔ on-duty — the moon badge beside the person flips away and a sun turns in with its rays drawing out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const B = [18, 17];
const MOON = 'M 19.6 13.6 A 3.6 3.6 0 1 0 21.4 18.6 A 2.8 2.8 0 0 1 19.6 13.6 Z';
const RAYS = Array.from({ length: 8 }, (_, i) => line(...polar(B[0], B[1], 3.1, i * 45), ...polar(B[0], B[1], 4.4, i * 45))).join(' ');
const off = { opacity: 0, rotate: -90, scale: 0.4 };
const on = { opacity: 1, rotate: 0, scale: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'shift',
  title: 'Shift',
  category: 'people',
  tier: 'paid',
  tags: ['shift', 'on duty', 'roster', 'schedule', 'clock in', 'worker'],
  states: ['off-duty', 'on-duty'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 4.6), fill: 1, maskWidth: 2.4 },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm' },
    moon: { d: MOON, origin: B, 'on-duty': { opacity: 0, rotate: 90, scale: 0.4 } },
    sun: { d: circle(B[0], B[1], 1.7), origin: B, ...off, 'on-duty': on },
    rays: { d: RAYS, origin: B, ...off, draw: 0, 'on-duty': { ...on, draw: 1 } },
  },
  timing: {
    moon: { span: 0.5, ease: 'in' },
    sun: { delay: 0.3, span: 0.7, ease: 'outBack' },
    rays: { delay: 0.4, span: 0.6, ease: 'out' },
  },
  transitions: {
    'on-duty>off-duty': { sun: { delay: 0, span: 0.5, ease: 'in' }, rays: { delay: 0, span: 0.45, ease: 'in' }, moon: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
