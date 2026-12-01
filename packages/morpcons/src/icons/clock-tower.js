/** @mc-source  Clock Tower: idle ↔ chiming — the hands sweep to the hour and sound arcs pulse beside the roof. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const C = [12, 13.5];

export default registerMorpCon(defineMorpCon({
  name: 'clock-tower',
  title: 'Clock Tower',
  category: 'architecture',
  tier: 'paid',
  tags: ['clock', 'tower', 'landmark', 'town', 'hall', 'hour'],
  states: ['idle', 'chiming'],
  duration: 650,
  parts: {
    tower: { d: 'M 6.5 21 L 6.5 8.5 L 12 3 L 17.5 8.5 L 17.5 21 Z' },
    face: { d: circle(12, 13.5, 3), origin: C },
    minute: { d: line(12, 13.5, 12, 11.2), origin: C, rotate: 60, chiming: { rotate: 360 } },
    hour: { d: line(12, 13.5, 12, 12), origin: C, rotate: 300, chiming: { rotate: 360 } },
    arcL: { d: arc(12, 12, 9.5, 215, 245), draw: 0, opacity: 0, chiming: { draw: 1, opacity: 1 } },
    arcR: { d: arc(12, 12, 9.5, 295, 325), draw: 0, opacity: 0, chiming: { draw: 1, opacity: 1 } },
  },
  loops: {
    chiming: (t) => {
      const p = 0.6 + 0.4 * Math.cos(t / 140);
      return { arcL: { opacity: p }, arcR: { opacity: p } };
    },
  },
  transitions: {
    'idle>chiming': {
      minute: { span: 0.55, ease: 'inOut' },
      hour: { span: 0.55, ease: 'inOut' },
      face: { delay: 0.5, span: 0.5, pop: 0.12 },
      arcL: { delay: 0.55, span: 0.45, ease: 'out' },
      arcR: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'chiming>idle': {
      arcL: { span: 0.4 },
      arcR: { span: 0.4 },
      minute: { delay: 0.2, span: 0.8 },
      hour: { delay: 0.2, span: 0.8 },
    },
  },
}));
