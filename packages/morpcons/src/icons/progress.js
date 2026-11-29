/** @mc-source  Progress: start → third → two-thirds → complete — the arc fills the ring, then a check pops in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'progress',
  title: 'Progress',
  category: 'status',
  tier: 'paid',
  tags: ['progress', 'ring', 'percent', 'steps', 'upload', 'complete', 'loading', 'meter'],
  states: ['start', 'third', 'two-thirds', 'complete'],
  duration: 520,
  parts: {
    track: { d: circle(12, 12, 9), opacity: 0.25, complete: { opacity: 0 } },
    bar: { d: arc(12, 12, 9, -90, 270), draw: 0, third: { draw: 1 / 3 }, 'two-thirds': { draw: 2 / 3 }, complete: { draw: 1 } },
    check: { d: poly([7.5, 12.4], [10.6, 15.5], [16.5, 9.2]), draw: 0, complete: { draw: 1 } },
  },
  timing: { bar: { ease: 'out' } },
  transitions: {
    'two-thirds>complete': { bar: { span: 0.55 }, check: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.18 } },
    'complete>start': { check: { span: 0.35 }, bar: { delay: 0.2, span: 0.8, ease: 'inOut' }, track: { delay: 0.2, span: 0.8 } },
  },
}));
