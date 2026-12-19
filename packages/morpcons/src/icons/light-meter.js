/** @mc-source  Light Meter: low ↔ ok — under the white dome, the meter's needle swings across the scale into the centre zone. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const P = [12, 17.5];

export default registerMorpCon(defineMorpCon({
  name: 'light-meter',
  title: 'Light Meter',
  category: 'camera',
  tier: 'paid',
  tags: ['light', 'meter', 'exposure', 'reading'],
  states: ['low', 'ok'],
  duration: 720,
  parts: {
    dome: { d: arc(12, 6, 3, 180, 360) },
    body: { d: rect(5, 6, 14, 15.5, 3) },
    scale: { d: arc(P[0], P[1], 5.5, -145, -35), opacity: 0.5 },
    zone: { d: arc(P[0], P[1], 5.5, -102, -78) },
    needle: { d: line(P[0], P[1], P[0], 13), origin: P, rotate: -55, ok: { rotate: 0 } },
    hub: { d: circle(P[0], P[1], 0.2) },
  },
  timing: { needle: { span: 1, ease: 'spring' } },
  transitions: { 'ok>low': { needle: { span: 0.8, ease: 'inOut' } } },
}));
