/** @mc-source  Calendar Sync: idle ↔ syncing — the two arrows in the calendar's corner badge stretch out and chase each other around. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, line, rect } from '../shapes.js';

const B = [17, 17];
const R = 3.6;
const spin = { origin: B };

export default registerMorpCon(defineMorpCon({
  name: 'calendar-sync',
  title: 'Calendar Sync',
  category: 'time',
  tier: 'paid',
  tags: ['calendar sync', 'sync', 'connect calendar', 'integration', 'update'],
  states: ['idle', 'syncing'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: circle(17, 17, 4.6), fill: 1, maskWidth: 2.4 },
    page: { d: rect(3, 4.5, 16, 15.5, 2.5), mask: 'm' },
    header: { d: line(3, 9.5, 19, 9.5) },
    ringL: { d: line(7.5, 2.5, 7.5, 6.5) },
    ringR: { d: line(14.5, 2.5, 14.5, 6.5) },
    day: { d: circle(7.5, 14, 0.25) },
    a1: { d: arc(17, 17, R, -155, -45), ...spin, syncing: { d: arc(17, 17, R, -180, -20), rotate: 180 } },
    h1: { d: arcHead(17, 17, R, -45, 2), ...spin, syncing: { d: arcHead(17, 17, R, -20, 2), rotate: 180 } },
    a2: { d: arc(17, 17, R, 25, 135), ...spin, syncing: { d: arc(17, 17, R, 0, 160), rotate: 180 } },
    h2: { d: arcHead(17, 17, R, 135, 2), ...spin, syncing: { d: arcHead(17, 17, R, 160, 2), rotate: 180 } },
  },
  loops: {
    syncing: (t) => {
      const r = { rotate: t * 0.3 };
      return { a1: r, h1: r, a2: r, h2: r };
    },
  },
  timing: {
    a1: { ease: 'out' }, h1: { ease: 'out' }, a2: { ease: 'out' }, h2: { ease: 'out' },
  },
}));
