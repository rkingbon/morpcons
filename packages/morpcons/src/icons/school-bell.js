/** @mc-source  School Bell: idle ↔ ringing — the handbell swings side to side, the clapper lags behind and ring arcs pulse out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, rect } from '../shapes.js';

const P = [12, 3];
const swing = { origin: P };

export default registerMorpCon(defineMorpCon({
  name: 'school-bell',
  title: 'School Bell',
  category: 'learning',
  tier: 'paid',
  tags: ['school bell', 'handbell', 'class start', 'recess', 'ring'],
  states: ['idle', 'ringing'],
  duration: 620,
  parts: {
    handle: { d: rect(10.5, 2, 3, 5, 1.5), ...swing },
    body: { d: 'M 4.5 17.5 C 6.5 16 7 14 7 12 A 5 5 0 0 1 17 12 C 17 14 17.5 16 19.5 17.5 Z', ...swing },
    clapper: { d: 'M 10.2 20.5 A 2 2 0 0 0 13.8 20.5', ...swing },
    ringL: { d: arc(12, 9, 8.5, 195, 230), origin: [12, 9], draw: 0, scale: 0.85, ringing: { draw: 1, scale: 1 } },
    ringR: { d: arc(12, 9, 8.5, -50, -15), origin: [12, 9], draw: 0, scale: 0.85, ringing: { draw: 1, scale: 1 } },
  },
  loops: {
    ringing: (t) => {
      const s = Math.sin(t * 0.012);
      const c = Math.sin(t * 0.012 - 0.9);
      const pulse = 0.65 + 0.35 * Math.abs(Math.sin(t * 0.012));
      return {
        handle: { rotate: 9 * s },
        body: { rotate: 9 * s },
        clapper: { rotate: 13 * c },
        ringL: { opacity: pulse },
        ringR: { opacity: pulse },
      };
    },
  },
  transitions: {
    'idle>ringing': {
      handle: { wiggle: 12 },
      body: { wiggle: 12 },
      clapper: { wiggle: 18 },
      ringL: { delay: 0.25, span: 0.75, ease: 'out' },
      ringR: { delay: 0.25, span: 0.75, ease: 'out' },
    },
    'ringing>idle': { ringL: { span: 0.45 }, ringR: { span: 0.45 } },
  },
}));
