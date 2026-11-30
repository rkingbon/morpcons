/** @mc-source  Music: paused ↔ playing — the note steps aside, sound waves ripple out and it bobs to the beat. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, poly } from '../shapes.js';

const shift = { x: 2.5 };
const note = { origin: [10.5, 17.5], ...shift, playing: { x: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'music',
  title: 'Music',
  category: 'audio-video',
  tier: 'paid',
  tags: ['music', 'note', 'song', 'audio', 'playing', 'paused', 'sound', 'track'],
  states: ['paused', 'playing'],
  duration: 520,
  parts: {
    head: { d: circle(7.5, 17.5, 3), ...note },
    stem: { d: line(10.5, 17.5, 10.5, 3.5), ...note },
    flag: { d: poly([10.5, 3.5], [15.5, 6.5]), ...note },
    wave1: { d: arc(12, 14, 3.8, -45, 45), origin: [12, 14], draw: 0, playing: { draw: 1 } },
    wave2: { d: arc(12, 14, 7.5, -40, 40), origin: [12, 14], draw: 0, playing: { draw: 1 } },
  },
  transitions: {
    'paused>playing': {
      head: { span: 0.5, hop: 1.5 },
      stem: { span: 0.5, hop: 1.5 },
      flag: { span: 0.5, hop: 1.5 },
      wave1: { delay: 0.35, span: 0.5, ease: 'out' },
      wave2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'playing>paused': {
      wave2: { span: 0.4 },
      wave1: { delay: 0.1, span: 0.4 },
      head: { delay: 0.35, span: 0.65 },
      stem: { delay: 0.35, span: 0.65 },
      flag: { delay: 0.35, span: 0.65 },
    },
  },
  loops: {
    playing: (t) => {
      const b = -1.2 * Math.abs(Math.sin(t / 240));
      const r = 5 * Math.sin(t / 240);
      return {
        head: { y: b, rotate: r },
        stem: { y: b, rotate: r },
        flag: { y: b, rotate: r },
        wave1: { opacity: 0.65 + 0.35 * Math.cos(t / 240) },
        wave2: { opacity: 0.65 + 0.35 * Math.cos(t / 240 - 1.2) },
      };
    },
  },
}));
