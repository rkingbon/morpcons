/** @mc-source  On Air: off ↔ on — the sign's light fills in and glow rays flare out and pulse. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const C = [12, 13.5];
const ray = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), origin: C, opacity: 0, scale: 0.7, on: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'on-air',
  title: 'On Air',
  category: 'audio-video',
  tier: 'paid',
  tags: ['on', 'air', 'live', 'broadcast', 'studio'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    sign: { d: rect(3, 9, 18, 9, 2.5) },
    light: { d: circle(8, 13.5, 1.8), origin: [8, 13.5], on: { fill: 1 } },
    text: { d: line(12.5, 12, 17, 12) + ' ' + line(12.5, 15, 15.5, 15) },
    rayL: ray(6, 6.5, 5, 4.5),
    rayM: ray(12, 6, 12, 3.5),
    rayR: ray(18, 6.5, 19, 4.5),
  },
  timing: {
    light: { span: 0.5, ease: 'outBack', pop: 0.25 },
    rayL: { delay: 0.3, span: 0.6, ease: 'outBack' },
    rayM: { delay: 0.35, span: 0.6, ease: 'outBack' },
    rayR: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: { 'on>off': { rayL: { delay: 0, span: 0.5 }, rayM: { delay: 0, span: 0.5 }, rayR: { delay: 0, span: 0.5 }, light: { delay: 0.3, span: 0.6, pop: 0 } } },
  loops: {
    on: (t) => {
      const o = 0.75 + 0.25 * Math.cos(t / 260);
      return { rayL: { opacity: o }, rayM: { opacity: o }, rayR: { opacity: o } };
    },
  },
}));
