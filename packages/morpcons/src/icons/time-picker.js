/** @mc-source  Time Picker: hour ↔ minute — the hand swings round and its selector knob jumps from the inner hour ring out to the minute ring. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const C = [12, 12];
const turn = { origin: C, rotate: 60, minute: { rotate: 180 } };

export default registerMorpCon(defineMorpCon({
  name: 'time-picker',
  title: 'Time Picker',
  category: 'time',
  tier: 'paid',
  tags: ['time picker', 'select time', 'input', 'hour', 'minute'],
  states: ['hour', 'minute'],
  duration: 640,
  parts: {
    face: { d: circle(12, 12, 9.5) },
    hub: { d: circle(12, 12, 0.6), fill: 1 },
    hand: { d: line(12, 12, 12, 9.2), ...turn, minute: { ...turn.minute, d: line(12, 12, 12, 7.4) } },
    knob: { d: circle(12, 7.8, 1.5), fill: 1, ...turn, minute: { ...turn.minute, d: circle(12, 5.9, 1.5) } },
  },
  timing: {
    hand: { span: 0.85, ease: 'outBack' },
    knob: { span: 0.85, ease: 'outBack', hop: 0 },
  },
}));
