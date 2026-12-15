/** @mc-source  Extend Time: default ↔ extended — the minute hand sweeps a full extra lap as the dial opens to make room for a plus. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const C0 = [12, 12];
const C1 = [11, 13];

export default registerMorpCon(defineMorpCon({
  name: 'time-extend',
  title: 'Extend Time',
  category: 'inclusive',
  tier: 'paid',
  tags: ['extend time', 'timeout', 'time limit', 'more time', 'session', 'wcag'],
  states: ['default', 'extended'],
  duration: 650,
  parts: {
    dial: { d: arc(C0[0], C0[1], 9, -90, 270), extended: { d: arc(C1[0], C1[1], 8, 0, 270) } },
    minute: { d: line(C0[0], C0[1], C0[0], C0[1] - 5), origin: C0, extended: { d: line(C1[0], C1[1], C1[0], C1[1] - 4.5), origin: C1, rotate: 360 } },
    hour: { d: line(C0[0], C0[1], C0[0] + 3, C0[1] + 2), extended: { d: line(C1[0], C1[1], C1[0] + 2.8, C1[1] + 1.8) } },
    plusH: { d: line(16, 5.5, 21, 5.5), origin: [18.5, 5.5], scale: 0, opacity: 0, extended: { scale: 1, opacity: 1 } },
    plusV: { d: line(18.5, 3, 18.5, 8), origin: [18.5, 5.5], scale: 0, opacity: 0, extended: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'default>extended': {
      dial: { span: 0.6, ease: 'inOut' }, hour: { span: 0.6 },
      minute: { span: 1, ease: 'inOut' },
      plusH: { delay: 0.5, span: 0.5, ease: 'outBack' }, plusV: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'extended>default': {
      plusH: { span: 0.35 }, plusV: { span: 0.35 },
      dial: { delay: 0.2, span: 0.8, ease: 'inOut' }, hour: { delay: 0.2, span: 0.8 }, minute: { ease: 'inOut' },
    },
  },
}));
