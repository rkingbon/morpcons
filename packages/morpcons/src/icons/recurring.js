/** @mc-source  Recurring Event: once ↔ recurring — the calendar tucks in as a looping arrow draws around it and keeps circling. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, line, rect } from '../shapes.js';

const C = [12, 12.5];
const loop = { origin: C, draw: 0, recurring: { draw: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'recurring',
  title: 'Recurring Event',
  category: 'time',
  tier: 'paid',
  tags: ['recurring', 'repeat', 'weekly', 'series', 'routine'],
  states: ['once', 'recurring'],
  duration: 680,
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5), recurring: { d: rect(7.5, 8.5, 9, 8.5, 1.5) } },
    header: { d: line(3, 9.5, 21, 9.5), recurring: { d: line(7.5, 11.5, 16.5, 11.5) } },
    ringL: { d: line(8, 2.5, 8, 6.5), recurring: { d: line(10, 7, 10, 9.5) } },
    ringR: { d: line(16, 2.5, 16, 6.5), recurring: { d: line(14, 7, 14, 9.5) } },
    dot: { d: circle(12, 15.25, 0.6), fill: 1, recurring: { d: circle(12, 14.25, 0.3) } },
    loop: { d: arc(12, 12.5, 9.5, -40, 250), ...loop },
    head: { d: arcHead(12, 12.5, 9.5, 250, 3), origin: C, opacity: 0, scale: 0.4, recurring: { opacity: 1, scale: 1 } },
  },
  loops: { recurring: (t) => ({ loop: { rotate: t * 0.09 }, head: { rotate: t * 0.09 } }) },
  timing: {
    page: { span: 0.55, ease: 'inOut' },
    header: { span: 0.55, ease: 'inOut' },
    ringL: { span: 0.55, ease: 'inOut' },
    ringR: { span: 0.55, ease: 'inOut' },
    dot: { span: 0.55, ease: 'inOut' },
    loop: { delay: 0.35, span: 0.65, ease: 'out' },
    head: { delay: 0.8, span: 0.2, ease: 'outBack' },
  },
  transitions: {
    'recurring>once': { head: { delay: 0, span: 0.2 }, loop: { delay: 0, span: 0.45, ease: 'in' }, page: { delay: 0.35, span: 0.65 }, header: { delay: 0.35, span: 0.65 }, ringL: { delay: 0.35, span: 0.65 }, ringR: { delay: 0.35, span: 0.65 }, dot: { delay: 0.35, span: 0.65 } },
  },
}));
