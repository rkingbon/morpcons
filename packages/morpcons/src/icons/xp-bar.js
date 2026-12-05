/** @mc-source  XP Bar: empty → filling → full — the bar under the XP label fills left to right, then a spark star flashes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect, sparkle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'xp-bar',
  title: 'XP Bar',
  category: 'games',
  tier: 'paid',
  tags: ['xp', 'experience', 'points', 'progress', 'bar'],
  states: ['empty', 'filling', 'full'],
  duration: 600,
  parts: {
    x1: { d: line(4, 4, 8, 10) },
    x2: { d: line(8, 4, 4, 10) },
    p: { d: 'M 11 10 L 11 4 L 13 4 C 15.6 4 15.6 7.6 13 7.6 L 11 7.6' },
    spark: { d: sparkle(19.5, 6.8, 2.6, 0.9), origin: [19.5, 6.8], fill: 1, opacity: 0, scale: 0.3, full: { opacity: 1, scale: 1 } },
    bar: { d: rect(2.5, 13.5, 19, 6, 3) },
    level: { d: line(5.5, 16.5, 18.5, 16.5), draw: 0, filling: { draw: 0.5 }, full: { draw: 1 } },
  },
  transitions: {
    'empty>filling': { level: { ease: 'out' } },
    'filling>full': {
      level: { span: 0.55, ease: 'in' },
      spark: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'full>empty': { spark: { span: 0.4 }, level: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
  loops: {
    filling: (t) => ({ level: { opacity: 0.75 + 0.25 * Math.cos(t / 220) } }),
    full: (t) => ({ spark: { rotate: Math.sin(t / 400) * 8 } }),
  },
}));
