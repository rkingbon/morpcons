/** @mc-source  Highlighter: idle ↔ highlighting — the chisel tip glides along the text line, leaving a translucent band behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

// Highlighter tilted 25° from vertical, nib at (x, NY).
const NY = 16.5;
const T = (25 * Math.PI) / 180;
const u = [Math.sin(T), -Math.cos(T)];
const n = [Math.cos(T), Math.sin(T)];
const at = (p, a, b) => [p[0] + a * u[0] + b * n[0], p[1] + a * u[1] + b * n[1]];
const body = (x) => {
  const N = [x, NY];
  return polygon(at(N, 4, -2.6), at(N, 4, 2.6), at(N, 13, 2.6), at(N, 13, -2.6));
};
const tip = (x) => {
  const N = [x, NY];
  return polygon(at(N, 4, -2.6), at(N, 0.4, -1.2), at(N, 0, 1.2), at(N, 4, 2.6));
};

const X0 = 5;
const X1 = 13;

export default registerMorpCon(defineMorpCon({
  name: 'highlighter',
  title: 'Highlighter',
  category: 'learning',
  tier: 'paid',
  tags: ['highlighter', 'highlight', 'mark', 'study', 'notes'],
  states: ['idle', 'highlighting'],
  duration: 640,
  parts: {
    band: { d: rect(3, 17.3, 0.01, 4.4, 0), fill: 1, opacity: 0, highlighting: { d: rect(3, 17.3, X1 - 2, 4.4, 1.2), opacity: 0.3 } },
    text: { d: line(4, 19.5, 20, 19.5) },
    body: { d: body(X0), highlighting: { d: body(X1) } },
    tip: { d: tip(X0), highlighting: { d: tip(X1) } },
  },
  transitions: {
    'idle>highlighting': {
      body: { ease: 'inOut' },
      tip: { ease: 'inOut' },
      band: { ease: 'inOut' },
    },
    'highlighting>idle': {
      band: { span: 0.5, ease: 'out' },
      body: { delay: 0.2, span: 0.8, ease: 'outBack' },
      tip: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
