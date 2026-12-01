/** @mc-source  Schoolhouse: idle ↔ ringing — the bell in the gable swings and sound arcs pulse beside the roof. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

const bell = 'M 9.75 12.5 L 10.25 10.25 A 1.75 1.75 0 0 1 13.75 10.25 L 14.25 12.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'schoolhouse',
  title: 'Schoolhouse',
  category: 'architecture',
  tier: 'paid',
  tags: ['school', 'education', 'building', 'classroom', 'bell'],
  states: ['idle', 'ringing'],
  duration: 560,
  parts: {
    house: { d: 'M 4 21 L 4 11 L 12 4 L 20 11 L 20 21 Z' },
    door: { d: 'M 10 21 L 10 16.5 L 14 16.5 L 14 21' },
    bell: { d: bell, origin: [12, 7.5] },
    arcL: { d: arc(12, 10, 9, 205, 235), draw: 0, opacity: 0, ringing: { draw: 1, opacity: 1 } },
    arcR: { d: arc(12, 10, 9, 305, 335), draw: 0, opacity: 0, ringing: { draw: 1, opacity: 1 } },
  },
  loops: {
    ringing: (t) => {
      const s = Math.sin(t / 110);
      const p = 0.65 + 0.35 * Math.cos(t / 110 * 2);
      return { bell: { rotate: 12 * s }, arcL: { opacity: p }, arcR: { opacity: p } };
    },
  },
  transitions: {
    'idle>ringing': {
      bell: { wiggle: 18, span: 1 },
      arcL: { delay: 0.25, span: 0.5, ease: 'out' },
      arcR: { delay: 0.3, span: 0.5, ease: 'out' },
    },
    'ringing>idle': { arcL: { span: 0.4 }, arcR: { span: 0.4 }, bell: { span: 0.6, ease: 'out' } },
  },
}));
