/** @mc-source  Calendar: idle → added — the plus on the page swings into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'calendar',
  title: 'Add to Calendar',
  category: 'data',
  tier: 'free',
  tags: ['calendar', 'date', 'schedule', 'event', 'add event', 'booking', 'added', 'plan'],
  states: ['idle', 'added'],
  revert: { added: 1600 },
  duration: 480,
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5), origin: [12, 21] },
    header: { d: line(3, 9.5, 21, 9.5), origin: [12, 21] },
    ringL: { d: line(8, 2.5, 8, 6.5), origin: [12, 21] },
    ringR: { d: line(16, 2.5, 16, 6.5), origin: [12, 21] },
    vertical: { d: line(12, 12.5, 12, 18.5), added: { d: line(8.8, 15.6, 11, 17.8) } },
    horizontal: { d: line(9, 15.5, 15, 15.5), added: { d: line(11, 17.8, 15.4, 13.2) } },
  },
  timing: { vertical: { ease: 'outBack' }, horizontal: { delay: 0.06, span: 0.94, ease: 'outBack' } },
  transitions: {
    'idle>added': { ringL: { delay: 0.3, span: 0.5, hop: 1.2 }, ringR: { delay: 0.36, span: 0.5, hop: 1.2 } },
  },
}));
