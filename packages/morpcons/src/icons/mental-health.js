/** @mc-source  Mental Health: stressed ↔ calm — the scribble inside the head smooths into a small heart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const head = 'M 9 21 L 9 18 C 6 16.5 4 14 4 10 C 4 5.8 7.6 3 11.5 3 C 16 3 19 6 19 9.5 L 21 13 L 19 14 L 19 16.5 C 19 17.5 18 18 17 18 L 15 18 L 15 21';
const o = { closed: false };
const scribble = blob([[6.5, 12, 0], [8.6, 7.5, 0.6], [10.2, 14, 0.6], [11.5, 8, 0], [12.8, 14, 0.6], [14.4, 7.5, 0.6], [16.5, 12, 0]], o);
const heart = blob([[11.5, 15.5, 0], [7.6, 10.5, 0.6], [9.4, 7.4, 0.6], [11.5, 9.2, 0], [13.6, 7.4, 0.6], [15.4, 10.5, 0.6], [11.5, 15.5, 0]], o);

export default registerMorpCon(defineMorpCon({
  name: 'mental-health',
  title: 'Mental Health',
  category: 'health',
  tier: 'paid',
  tags: ['mental', 'health', 'mind', 'wellbeing', 'stress'],
  states: ['stressed', 'calm'],
  duration: 600,
  parts: {
    head: { d: head },
    mind: { d: scribble, origin: [11.5, 11.5], calm: { d: heart } },
  },
  loops: {
    stressed: (t) => ({ mind: { x: 0.35 * Math.sin(t / 55), y: 0.2 * Math.sin(t / 70) } }),
    calm: (t) => {
      const p = (t % 1400) / 1400;
      return { mind: { scale: 1 + 0.07 * Math.max(0, Math.sin(p * Math.PI * 2)) ** 2 } };
    },
  },
  transitions: {
    'stressed>calm': { mind: { span: 0.85, ease: 'outBack', pop: 0.12 } },
    'calm>stressed': { mind: { span: 0.6, ease: 'inOut', shake: 1 } },
  },
}));
