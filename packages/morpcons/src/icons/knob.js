/** @mc-source  Knob: low ↔ high — the dial turns clockwise and the level arc around it fills up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, circle, line } from '../shapes.js';

const C = [12, 12];
const SWEEP = arcPath(12, 12, 9.5, 135, 405);

export default registerMorpCon(defineMorpCon({
  name: 'knob',
  title: 'Knob',
  category: 'audio-video',
  tier: 'paid',
  tags: ['knob', 'dial', 'gain', 'level'],
  states: ['low', 'high'],
  duration: 600,
  parts: {
    track: { d: SWEEP, opacity: 0.3 },
    level: { d: SWEEP, draw: 0.22, high: { draw: 0.89 } },
    dial: { d: circle(12, 12, 5.5) },
    pointer: { d: line(12, 12, 12, 8.5), origin: C, rotate: -75, high: { rotate: 105 } },
  },
  timing: { level: { ease: 'out' }, pointer: { ease: 'outBack' } },
}));
