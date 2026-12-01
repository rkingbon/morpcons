/** @mc-source  Special Character: idle ↔ inserted — an omega pops out of the character grid, grows and lands on the text line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

// Omega with its base centered at (cx, b), s = scale (1 = 8 tall).
const omega = (cx, b, s) =>
  blob(
    [[-4, 0, 0], [-1.6, 0, 0], [-3.9, -4.2], [0, -8], [3.9, -4.2], [1.6, 0, 0], [4, 0, 0]].map(([x, y, k]) =>
      k === 0 ? [cx + x * s, b + y * s, 0] : [cx + x * s, b + y * s],
    ),
    { closed: false },
  );

export default registerMorpCon(defineMorpCon({
  name: 'symbol',
  title: 'Special Character',
  category: 'type',
  tier: 'paid',
  tags: ['special character', 'symbol', 'omega', 'character map', 'glyph', 'insert'],
  states: ['idle', 'inserted'],
  duration: 600,
  parts: {
    grid: { d: rect(3, 3, 10, 10, 2.5) },
    omega: { d: omega(8, 10.6, 0.65), inserted: { d: omega(16.8, 19.5, 1) } },
    text: { d: line(3, 19.5, 9.5, 19.5), inserted: { d: line(3, 19.5, 9.5, 19.5) } },
  },
  transitions: {
    'idle>inserted': { omega: { ease: 'outBack' }, grid: { span: 0.4, pop: 0.08 } },
    'inserted>idle': { omega: { ease: 'inOut' } },
  },
}));
