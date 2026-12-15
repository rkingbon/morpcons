/** @mc-source  Radio: off ↔ on — the antenna extends, the tuning dial turns and the speaker centre lights and pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const D = [16.5, 14.5];

export default registerMorpCon(defineMorpCon({
  name: 'fm-radio',
  title: 'Radio',
  category: 'hardware',
  tier: 'paid',
  tags: ['radio', 'fm', 'am', 'tuner', 'broadcast', 'station'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    body: { d: rect(2.5, 8, 19, 13, 2.5) },
    antenna: { d: line(15, 8, 16.5, 5), on: { d: line(15, 8, 18.5, 2) } },
    speaker: { d: circle(8, 14.5, 3.5) },
    cone: { d: circle(8, 14.5, 0.75), fill: 1, origin: [8, 14.5], scale: 0, opacity: 0, on: { scale: 1, opacity: 1 } },
    dial: { d: circle(D[0], D[1], 2.5) },
    needle: { d: line(D[0], D[1], D[0], D[1] - 2.5), origin: D, rotate: -60, on: { rotate: 60 } },
  },
  transitions: {
    'off>on': {
      antenna: { span: 0.6, ease: 'outBack' },
      needle: { delay: 0.15, span: 0.7, ease: 'inOut' },
      cone: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'on>off': { cone: { span: 0.4 }, needle: { delay: 0.1, span: 0.7, ease: 'inOut' }, antenna: { delay: 0.4, span: 0.6, ease: 'in' } },
  },
  loops: {
    on: (t) => ({ cone: { scale: 1 + 0.35 * Math.max(0, Math.sin(t / 140)) } }),
  },
}));
