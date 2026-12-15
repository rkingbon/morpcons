/** @mc-source  Office Hours: closed ↔ open — the hanging sign under the clock swings over from a dash to a check as the hands sweep to opening time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const C = [12, 7.5];
const H = [12, 13];
const swing = { origin: H };

export default registerMorpCon(defineMorpCon({
  name: 'office-hours',
  title: 'Office Hours',
  category: 'time',
  tier: 'paid',
  tags: ['office hours', 'opening hours', 'business hours', 'open now', 'hours'],
  states: ['closed', 'open'],
  duration: 720,
  parts: {
    face: { d: circle(12, 7.5, 5.5) },
    minute: { d: line(12, 7.5, 12, 4.5), origin: C, open: { rotate: 360 } },
    hour: { d: line(12, 7.5, 12, 5.5), origin: C, rotate: 150, open: { rotate: 270 } },
    cord: { d: poly([6.5, 16.5], [12, 13], [17.5, 16.5]), ...swing },
    sign: { d: rect(4, 16, 16, 6, 1.8), ...swing },
    mark: { d: poly([9, 19], [12, 19], [15, 19]), ...swing, open: { d: poly([9.3, 19], [11.2, 20.5], [14.7, 17.5]) } },
  },
  timing: {
    minute: { span: 0.9, ease: 'inOut' },
    hour: { span: 0.9, ease: 'inOut' },
    mark: { delay: 0.35, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'closed>open': { cord: { wiggle: 9 }, sign: { wiggle: 9 }, mark: { wiggle: 9 } },
    'open>closed': { cord: { wiggle: -9 }, sign: { wiggle: -9 }, mark: { wiggle: -9 }, minute: { delay: 0 }, hour: { delay: 0 } },
  },
}));
