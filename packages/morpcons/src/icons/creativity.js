/** @mc-source  Creativity Dial: low ↔ high — the flat line breaks into a lively squiggle as the dial needle swings right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, line } from '../shapes.js';

const Y = 6;
const wave = (a) => blob([0, 1, 2, 3, 4, 5, 6].map((i) => [3 + i * 3, i === 0 || i === 6 ? Y : Y + (i % 2 ? -a : a)]), { closed: false });
const P = [12, 19.5];

export default registerMorpCon(defineMorpCon({
  name: 'creativity',
  title: 'Creativity Dial',
  category: 'ai',
  tier: 'paid',
  tags: ['temperature', 'creativity', 'randomness', 'setting', 'variation', 'ai'],
  states: ['low', 'high'],
  duration: 600,
  parts: {
    wave: { d: wave(0), high: { d: wave(2.1) } },
    dial: { d: arc(P[0], P[1], 7, 180, 360) },
    needle: { d: line(P[0], P[1], P[0], P[1] - 4.8), origin: P, rotate: -55, high: { rotate: 55 } },
    hub: { d: circle(P[0], P[1], 0.9), fill: 1 },
  },
  timing: {
    needle: { span: 0.75, ease: 'outBack' },
    wave: { delay: 0.15, span: 0.85, ease: 'outBack' },
  },
  transitions: {
    'high>low': { needle: { span: 0.75, ease: 'outBack' }, wave: { delay: 0.15, span: 0.85, ease: 'out' } },
  },
}));
