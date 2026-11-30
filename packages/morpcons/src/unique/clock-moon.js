/** @mc-source  Day → Night: the clock's hands spin away as its face is bitten into a crescent moon, and a star comes out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, polar, poly, sparkle } from '../shapes.js';

// Crescent: outer arc of the clock face (r 9) from 10° to 280°, inner arc of a "bite" circle back.
const outer = Array.from({ length: 9 }, (_, i) => polar(12, 12, 9, 10 + (i * 270) / 8));
const inner = [177, 145, 113].map((a) => polar(19.67, 6.63, 7.03, a));
const tip = (p) => [p[0], p[1], 0.25];
const moon = [tip(outer[0]), ...outer.slice(1, 8), tip(outer[8]), ...inner.map((p) => [p[0], p[1], 0.8])];
const face = align(ellipsePts(12, 12, 9, 9, 12), moon).map((p, i) => [p[0], p[1], moon[i][2] ?? 1]);

export default registerMorpCon(defineMorpCon({
  name: 'clock-moon',
  title: 'Clock to Moon',
  category: 'work',
  tier: 'paid',
  tags: ['clock', 'time', 'moon', 'night', 'day', 'after hours', 'sleep', 'schedule', 'end of day'],
  states: ['day', 'night'],
  duration: 700,
  parts: {
    body: { d: blob(face), night: { d: blob(moon), rotate: -12 } },
    hands: { d: poly([12, 6.8], [12, 12], [15.4, 14]), night: { rotate: 360, scale: 0.3, opacity: 0 } },
    star: { d: sparkle(18.6, 5.2, 2.3, 0.8), fill: 1, scale: 0, origin: [18.6, 5.2], night: { scale: 1 } },
  },
  transitions: {
    'day>night': {
      hands: { span: 0.5, ease: 'in' },
      body: { delay: 0.2, span: 0.7, ease: 'inOut' },
      star: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'night>day': {
      star: { span: 0.25 },
      body: { delay: 0.1, span: 0.65, ease: 'inOut' },
      hands: { delay: 0.5, span: 0.5, ease: 'out' },
    },
  },
  loops: {
    night: (t) => ({ star: { scale: 1 + Math.sin(t / 400) * 0.15, opacity: 0.85 + Math.sin(t / 400) * 0.15 } }),
  },
}));
