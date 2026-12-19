/** @mc-source  Dock: hidden ↔ shown — a row of small app tiles slides up from the bottom edge of the screen and the middle one grows. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const tile = (cx, s) => rect(cx - s / 2, 17.5 - s, s, s, 1.1);
const rise = (cx, s) => ({ d: tile(cx, s), y: 4, opacity: 0, shown: { y: 0, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'dock',
  title: 'Dock',
  category: 'layout',
  tier: 'paid',
  tags: ['dock', 'taskbar', 'apps', 'bar', 'launcher', 'bottom bar'],
  states: ['hidden', 'shown'],
  duration: 680,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2) },
    hint: { d: line(9, 17, 15, 17), shown: { opacity: 0, d: line(11.5, 17, 12.5, 17) } },
    a: rise(7, 3.4),
    b: { ...rise(12, 3.4), shown: { y: 0, opacity: 1, d: tile(12, 5) } },
    c: rise(17, 3.4),
  },
  timing: {
    hint: { span: 0.35, ease: 'in' },
    a: { delay: 0.15, span: 0.5, ease: 'outBack' },
    b: { delay: 0.25, span: 0.6, ease: 'outBack' },
    c: { delay: 0.35, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'shown>hidden': {
      a: { delay: 0.1, span: 0.45, ease: 'in' }, b: { delay: 0, span: 0.45, ease: 'in' }, c: { delay: 0.1, span: 0.45, ease: 'in' },
      hint: { delay: 0.5, span: 0.4, ease: 'out' },
    },
  },
}));
