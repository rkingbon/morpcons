/** @mc-source  Remove Event: idle ↔ removed — an X draws over the calendar's highlighted day as the day empties out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const D = [12, 15.25];

export default registerMorpCon(defineMorpCon({
  name: 'calendar-remove',
  title: 'Remove Event',
  category: 'time',
  tier: 'paid',
  tags: ['remove event', 'cancel', 'delete event', 'unschedule', 'calendar'],
  states: ['idle', 'removed'],
  duration: 620,
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5) },
    header: { d: line(3, 9.5, 21, 9.5) },
    ringL: { d: line(8, 2.5, 8, 6.5) },
    ringR: { d: line(16, 2.5, 16, 6.5) },
    day: { d: rect(8.75, 12.5, 6.5, 5.5, 1.5), origin: D, fill: 1, removed: { fill: 0, opacity: 0, scale: 0.6 } },
    x1: { d: line(9.5, 12.75, 14.5, 17.75), draw: 0, removed: { draw: 1 } },
    x2: { d: line(14.5, 12.75, 9.5, 17.75), draw: 0, removed: { draw: 1 } },
  },
  timing: {
    x1: { span: 0.45, ease: 'out' },
    x2: { delay: 0.3, span: 0.45, ease: 'out' },
    day: { delay: 0.45, span: 0.55, ease: 'inOut' },
  },
  transitions: {
    'removed>idle': { x1: { delay: 0.2, span: 0.4 }, x2: { delay: 0, span: 0.4 }, day: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));
