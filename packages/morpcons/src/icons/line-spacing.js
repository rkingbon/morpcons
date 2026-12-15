/** @mc-source  Line Spacing: tight ↔ loose — three text lines spread apart while the double arrow beside them stretches to match. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// Arrow on the left spans the text block; text lines on the right.
const T = { top: 6.5, bot: 17.5, rows: [7.5, 12, 16.5] };
const L = { top: 3, bot: 21, rows: [4.5, 12, 19.5] };
const up = (y) => poly([3.3, y + 2.2], [5.5, y], [7.7, y + 2.2]);
const down = (y) => poly([3.3, y - 2.2], [5.5, y], [7.7, y - 2.2]);
const ends = [21, 21, 17];

const rows = {};
T.rows.forEach((y, i) => {
  rows[`l${i}`] = { d: line(11, y, ends[i], y), loose: { d: line(11, L.rows[i], ends[i], L.rows[i]) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'line-spacing',
  title: 'Line Spacing',
  category: 'inclusive',
  tier: 'paid',
  tags: ['line spacing', 'line height', 'text spacing', 'readability', 'leading', 'typography'],
  states: ['tight', 'loose'],
  duration: 500,
  parts: {
    stem: { d: line(5.5, T.top, 5.5, T.bot), loose: { d: line(5.5, L.top, 5.5, L.bot) } },
    up: { d: up(T.top), loose: { d: up(L.top) } },
    down: { d: down(T.bot), loose: { d: down(L.bot) } },
    ...rows,
  },
  timing: {
    stem: { ease: 'outBack' }, up: { ease: 'outBack' }, down: { ease: 'outBack' },
    l0: { delay: 0.08, span: 0.92, ease: 'outBack' }, l2: { delay: 0.08, span: 0.92, ease: 'outBack' },
  },
  transitions: {
    'loose>tight': {
      stem: { ease: 'inOut' }, up: { ease: 'inOut' }, down: { ease: 'inOut' },
      l0: { ease: 'inOut' }, l2: { ease: 'inOut' },
    },
  },
}));
