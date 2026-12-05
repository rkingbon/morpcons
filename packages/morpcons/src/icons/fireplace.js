/** @mc-source  Fireplace: unlit ↔ lit — a flame rises inside the hearth arch and keeps flickering. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const pts = [[12, 11.5, 0], [14, 14], [14.4, 16], [12, 17.6], [9.6, 16], [10, 14]];
const flame = blob(pts);
const flat = blob(pts.map(([x, , k]) => (k === 0 ? [x, 17.6, 0] : [x, 17.6])));

export default registerMorpCon(defineMorpCon({
  name: 'fireplace',
  title: 'Fireplace',
  category: 'household',
  tier: 'paid',
  tags: ['fireplace', 'hearth', 'fire', 'cozy', 'chimney'],
  states: ['unlit', 'lit'],
  duration: 600,
  parts: {
    mantel: { d: line(2.5, 4.5, 21.5, 4.5) },
    frame: { d: 'M 4.5 4.5 L 4.5 20.5 M 19.5 4.5 L 19.5 20.5 M 3 20.5 L 21 20.5' },
    arch: { d: 'M 8 20.5 L 8 13 A 4 4 0 0 1 16 13 L 16 20.5' },
    flame: { d: flat, origin: [12, 17.6], opacity: 0, lit: { d: flame, opacity: 1 } },
  },
  loops: {
    lit: (t) => ({ flame: { scale: 1 + 0.05 * Math.sin(t / 110), rotate: 3 * Math.sin(t / 170) } }),
  },
  transitions: {
    'unlit>lit': { flame: { span: 0.9, ease: 'outBack' } },
    'lit>unlit': { flame: { span: 0.6, ease: 'in' } },
  },
}));
