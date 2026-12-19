/** @mc-source  Range Slider: min ↔ max — the knob slides from the left end of the track to the right as the fill follows it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const knob = (x) => circle(x, 12, 3);

export default registerMorpCon(defineMorpCon({
  name: 'range',
  title: 'Range Slider',
  category: 'layout',
  tier: 'free',
  tags: ['range', 'slider', 'track', 'value', 'volume', 'adjust'],
  states: ['min', 'max'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: knob(6), fill: 1, maskWidth: 2.4, max: { d: knob(18) } },
    track: { d: line(3, 12, 21, 12), opacity: 0.35, mask: 'm' },
    fill: { d: line(3, 12, 6, 12), mask: 'm', max: { d: line(3, 12, 18, 12) } },
    knob: { d: knob(6), max: { d: knob(18) } },
  },
  timing: { m: { span: 1, ease: 'inOut' }, fill: { span: 1, ease: 'inOut' }, knob: { span: 1, ease: 'inOut' } },
}));
