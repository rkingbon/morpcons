/** @mc-source  Retry: failed ↔ retrying — the exclamation inside the circle drops away as the ring opens into a spinning circular arrow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, line } from '../shapes.js';

const O = [12, 12];

export default registerMorpCon(defineMorpCon({
  name: 'retry',
  title: 'Retry',
  category: 'alerts',
  tier: 'paid',
  tags: ['retry', 'try again', 'reload', 'failed', 'error recovery', 'refresh'],
  states: ['failed', 'retrying'],
  duration: 640,
  parts: {
    ring: { d: arc(12, 12, 9, -90, 270), origin: O, retrying: { d: arc(12, 12, 8, -40, 270) } },
    head: { d: arcHead(12, 12, 8, 270, 3.2), origin: O, opacity: 0, draw: 0, retrying: { opacity: 1, draw: 1 } },
    bar: { d: line(12, 7.5, 12, 13), origin: O, retrying: { opacity: 0, scale: 0.2 } },
    dot: { d: circle(12, 16.5, 0.2), origin: O, retrying: { opacity: 0, scale: 0 } },
  },
  loops: { retrying: (t) => ({ ring: { rotate: t * 0.36 }, head: { rotate: t * 0.36 } }) },
  timing: {
    bar: { span: 0.4, ease: 'in' },
    dot: { span: 0.35, ease: 'in' },
    ring: { delay: 0.15, span: 0.6, ease: 'inOut' },
    head: { delay: 0.45, span: 0.5, ease: 'out' },
  },
  transitions: {
    'retrying>failed': { head: { delay: 0, span: 0.35, ease: 'in' }, ring: { delay: 0, span: 0.6 }, bar: { delay: 0.4, span: 0.55, ease: 'outBack' }, dot: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
