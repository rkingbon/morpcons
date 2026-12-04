/** @mc-source  Hockey: idle ↔ shot — the stick swings back and through, and the puck slides away with speed lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

// flat puck: ellipse as two half arcs
const puck = (cx, cy, rx, ry) => `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx - rx} ${cy}`;
const GRIP = { origin: [15, 3] };
const STICK = ['shaft', 'blade'];
const back = { ...GRIP, rotate: 10 };
const through = { ...GRIP, rotate: -9 };

export default registerMorpCon(defineMorpCon({
  name: 'hockey',
  title: 'Hockey',
  category: 'fitness',
  tier: 'paid',
  tags: ['hockey', 'stick', 'puck', 'ice', 'nhl'],
  states: ['idle', 'shot'],
  duration: 560,
  parts: {
    shaft: { d: line(15, 3, 8.5, 16.5), ...back, shot: through },
    blade: { d: polygon([8.5, 16.5], [8.5, 20.5], [2.5, 20.5], [2.5, 18]), ...back, shot: through },
    puck: { d: puck(15, 19.5, 3, 1.5), fill: 1, shot: { d: puck(19.5, 16.5, 3, 1.5) } },
    s1: { d: line(13.5, 13.5, 16, 13.5), draw: 0, shot: { draw: 1 } },
    s2: { d: line(12.5, 16.5, 14.5, 16.5), draw: 0, shot: { draw: 1 } },
  },
  transitions: {
    'idle>shot': {
      ...Object.fromEntries(STICK.map((k) => [k, { span: 0.6, ease: 'outBack' }])),
      puck: { delay: 0.3, span: 0.7, ease: 'out' },
      s1: { delay: 0.45, span: 0.45, ease: 'out' },
      s2: { delay: 0.55, span: 0.4, ease: 'out' },
    },
    'shot>idle': {
      s1: { span: 0.3 },
      s2: { span: 0.3 },
      puck: { delay: 0.1, span: 0.7, ease: 'inOut' },
      ...Object.fromEntries(STICK.map((k) => [k, { delay: 0.2, span: 0.8, ease: 'outBack' }])),
    },
  },
}));
