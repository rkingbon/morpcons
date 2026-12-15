/** @mc-source  Pocket Watch: closed ↔ open — the lid swings out on its side hinge to reveal the face, and the hands start ticking. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, rect } from '../shapes.js';

const C = [14, 14];

export default registerMorpCon(defineMorpCon({
  name: 'pocket-watch',
  title: 'Pocket Watch',
  category: 'time',
  tier: 'paid',
  tags: ['pocket watch', 'vintage', 'antique', 'time', 'chain'],
  states: ['closed', 'open'],
  duration: 700,
  parts: {
    bow: { d: circle(14, 3.8, 1.5) },
    crown: { d: rect(12.75, 5.3, 2.5, 2, 0.6) },
    body: { d: circle(14, 14, 6.5) },
    lid: { d: blob(ellipsePts(14, 14, 6.5, 6.5, 12)), open: { d: blob(ellipsePts(5, 14, 2.2, 6.5, 12)) } },
    emblem: { d: circle(14, 14, 4.2), origin: C, open: { scale: 0, opacity: 0 } },
    minute: { d: line(14, 14, 14, 10), origin: C, opacity: 0, scale: 0.3, open: { opacity: 1, scale: 1 } },
    hour: { d: line(14, 14, 16.5, 15.5), origin: C, opacity: 0, scale: 0.3, open: { opacity: 1, scale: 1 } },
  },
  loops: {
    open: (t) => ({ minute: { rotate: Math.floor(t / 1000) * 6 } }),
  },
  timing: {
    lid: { span: 0.7, ease: 'inOut' },
    emblem: { span: 0.35 },
    minute: { delay: 0.5, span: 0.5, ease: 'outBack' },
    hour: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'open>closed': { minute: { delay: 0, span: 0.3 }, hour: { delay: 0, span: 0.3 }, lid: { delay: 0.2, span: 0.8 }, emblem: { delay: 0.7, span: 0.3 } },
  },
}));
