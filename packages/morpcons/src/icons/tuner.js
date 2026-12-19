/** @mc-source  Tuner: off ↔ tuned — the needle slides along the frequency scale and the antenna extends. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'tuner',
  title: 'Tuner',
  category: 'audio-video',
  tier: 'paid',
  tags: ['radio', 'tuner', 'fm', 'station'],
  states: ['off', 'tuned'],
  duration: 600,
  parts: {
    body: { d: rect(2.5, 9, 19, 12, 2.5) },
    antenna: { d: line(6, 9, 4.5, 6.5), tuned: { d: line(6, 9, 3, 3) } },
    scale: { d: line(5.5, 15, 14, 15), opacity: 0.45, tuned: { opacity: 1 } },
    needle: { d: line(7, 12, 7, 18), tuned: { x: 5 } },
    knob: { d: circle(18, 15, 1.6), origin: [18, 15] },
  },
  timing: {
    antenna: { span: 0.55, ease: 'outBack' },
    needle: { delay: 0.15, span: 0.85, ease: 'spring' },
    knob: { delay: 0.15, span: 0.6, pop: 0.2 },
    scale: { delay: 0.3, span: 0.5 },
  },
  transitions: {
    'tuned>off': { needle: { delay: 0, span: 0.7, ease: 'inOut' }, antenna: { delay: 0.4, span: 0.6, ease: 'in' } },
  },
}));
