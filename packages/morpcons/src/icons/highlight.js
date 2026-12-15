/** @mc-source  Highlight: off ↔ on — a marker leaning back sweeps its tip along the top text line and a wide band appears behind the words. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

// Marker leaning up-left at 32°, chisel nib at (x, NY).
const NY = 10;
const T = (32 * Math.PI) / 180;
const u = [-Math.sin(T), -Math.cos(T)];
const n = [Math.cos(T), -Math.sin(T)];
const at = (x, a, b) => [x + a * u[0] + b * n[0], NY + a * u[1] + b * n[1]];
const body = (x) => polygon(at(x, 3.5, -2.2), at(x, 3.5, 2.2), at(x, 10, 2.2), at(x, 10, -2.2));
const tip = (x) => polygon(at(x, 3.5, -2.2), at(x, 0.3, -1), at(x, 0, 1), at(x, 3.5, 2.2));
const X0 = 10;
const X1 = 19;

export default registerMorpCon(defineMorpCon({
  name: 'highlight',
  title: 'Highlight',
  category: 'text',
  tier: 'free',
  tags: ['highlight', 'marker', 'highlighter', 'emphasis', 'mark', 'text'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    band: { d: rect(3, 10, X0 - 3, 6, 1.2), fill: 1, opacity: 0, on: { d: rect(3, 10, X1 - 2.5, 6, 1.2), opacity: 0.3 } },
    l1: { d: line(4, 13, 20, 13) },
    l2: { d: line(4, 19.5, 15, 19.5) },
    body: { d: body(X0), on: { d: body(X1) } },
    tip: { d: tip(X0), on: { d: tip(X1) } },
  },
  transitions: {
    'on>off': {
      band: { span: 0.5, ease: 'out' },
      body: { delay: 0.2, span: 0.8, ease: 'outBack' },
      tip: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
