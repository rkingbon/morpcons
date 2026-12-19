/** @mc-source  Pocket Watch: closed ↔ open — the shaded lid swings out on its side hinge to reveal the face, and the hands spring in and tick. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, rect } from '../shapes.js';

const C = [13.5, 14.5];
const R = 6.3;

export default registerMorpCon(defineMorpCon({
  name: 'pocket-watch',
  title: 'Pocket Watch',
  category: 'time',
  tier: 'paid',
  tags: ['pocket watch', 'vintage', 'antique', 'time', 'chain'],
  states: ['closed', 'open'],
  duration: 700,
  parts: {
    bow: { d: circle(13.5, 4.2, 1.5) },
    crown: { d: rect(12.3, 5.9, 2.4, 1.8, 0.6) },
    body: { d: circle(...C, R) },
    lid: {
      d: blob(ellipsePts(...C, R, R, 12)),
      fill: 0.3,
      open: { d: blob(ellipsePts(4, 14.5, 1.3, R, 12)), fill: 0 },
    },
    minute: { d: line(...C, 13.5, 10.6), origin: C, opacity: 0, scale: 0.3, open: { opacity: 1, scale: 1 } },
    hour: { d: line(...C, 16, 16), origin: C, opacity: 0, scale: 0.3, open: { opacity: 1, scale: 1 } },
  },
  loops: {
    open: (t) => ({ minute: { rotate: Math.floor(t / 1000) * 6 } }),
  },
  timing: {
    lid: { span: 0.7, ease: 'inOut' },
    minute: { delay: 0.5, span: 0.5, ease: 'outBack' },
    hour: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'open>closed': { minute: { delay: 0, span: 0.3 }, hour: { delay: 0, span: 0.3 }, lid: { delay: 0.2, span: 0.8 } },
  },
}));
