/** @mc-source  Today: idle ↔ today — the day grid nudges apart and a ring snaps around the current day as it fills in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const dot = (x, y, dx = 0) => ({ d: circle(x, y, 0.25), today: { d: circle(x + dx, y, 0.25) } });

export default registerMorpCon(defineMorpCon({
  name: 'today',
  title: 'Today',
  category: 'time',
  tier: 'free',
  tags: ['today', 'now', 'current date', 'jump to today', 'date'],
  states: ['idle', 'today'],
  duration: 600,
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5) },
    header: { d: line(3, 9.5, 21, 9.5) },
    ringL: { d: line(8, 2.5, 8, 6.5) },
    ringR: { d: line(16, 2.5, 16, 6.5) },
    a1: dot(7.5, 13.5, -1),
    a3: dot(16.5, 13.5, 1),
    b1: dot(7.5, 17.5, -1),
    b3: dot(16.5, 17.5, 1),
    a2: { d: circle(12, 13.5, 0.25), today: { d: circle(12, 15.25, 0.25), opacity: 0 } },
    b2: { d: circle(12, 17.5, 0.25), today: { d: circle(12, 15.25, 0.25), opacity: 0 } },
    day: { d: circle(12, 15.5, 0), fill: 1, opacity: 0, today: { d: circle(12, 15.25, 1), opacity: 1 } },
    ring: { d: circle(12, 15.25, 3.3), origin: [12, 15.25], opacity: 0, scale: 1.4, today: { opacity: 1, scale: 1 } },
  },
  timing: {
    ring: { delay: 0.3, span: 0.7, ease: 'outBack' },
    day: { span: 0.6, ease: 'outBack' },
  },
  transitions: { 'today>idle': { ring: { delay: 0, span: 0.4, ease: 'in' } } },
}));
