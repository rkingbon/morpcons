/** @mc-source  Jet Lag: rested ↔ jet-lagged — the sun and moon trade sides over the clock, ducking out as they pass, while the hands spin to an odd hour. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const O = [12, 13.5];

export default registerMorpCon(defineMorpCon({
  name: 'jet-lag',
  title: 'Jet Lag',
  category: 'trips',
  tier: 'paid',
  tags: ['jet', 'lag', 'time', 'zone', 'travel', 'sleep'],
  states: ['rested', 'jet-lagged'],
  duration: 650,
  parts: {
    face: { d: circle(12, 13.5, 7) },
    hour: { d: line(12, 13.5, 12, 10.5), origin: O, 'jet-lagged': { rotate: 495 } },
    minute: { d: line(12, 13.5, 15, 13.5), origin: O, 'jet-lagged': { rotate: 900 } },
    sun: { d: circle(4.5, 4.5, 1.6), 'jet-lagged': { x: 15 } },
    moon: { d: 'M 20.6 2.6 A 2.2 2.2 0 1 0 21.4 6.2 A 2.6 2.6 0 0 1 20.6 2.6 Z', 'jet-lagged': { x: -15.5 } },
  },
  transitions: {
    'rested>jet-lagged': {
      hour: { ease: 'inOut' }, minute: { ease: 'inOut' },
      sun: { span: 0.8, flash: -1 }, moon: { delay: 0.2, span: 0.8, flash: -1 },
    },
    'jet-lagged>rested': {
      hour: { ease: 'inOut' }, minute: { ease: 'inOut' },
      sun: { delay: 0.2, span: 0.8, flash: -1 }, moon: { span: 0.8, flash: -1 },
    },
  },
}));
