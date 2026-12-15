/** @mc-source  Line Height: tight ↔ loose — three left-aligned text lines spread apart while the capped double arrow beside them stretches to match. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const AX = 19;
const T = { top: 6, bot: 18, rows: [7, 12, 17] };
const L = { top: 2.5, bot: 21.5, rows: [4, 12, 20] };
const cap = (y) => line(AX - 2.5, y, AX + 2.5, y);
const up = (y) => poly([AX - 2, y + 3.2], [AX, y + 1.2], [AX + 2, y + 3.2]);
const down = (y) => poly([AX - 2, y - 3.2], [AX, y - 1.2], [AX + 2, y - 3.2]);
const ends = [14, 14, 10];

const rows = {};
T.rows.forEach((y, i) => {
  rows[`l${i}`] = { d: line(3, y, ends[i], y), loose: { d: line(3, L.rows[i], ends[i], L.rows[i]) } };
});
const pair = (fn) => ({ d: fn(T.top), loose: { d: fn(L.top) } });
const pairB = (fn) => ({ d: fn(T.bot), loose: { d: fn(L.bot) } });

export default registerMorpCon(defineMorpCon({
  name: 'line-height',
  title: 'Line Height',
  category: 'text',
  tier: 'paid',
  tags: ['line height', 'leading', 'spacing', 'lines', 'typography', 'text'],
  states: ['tight', 'loose'],
  duration: 520,
  parts: {
    ...rows,
    capT: pair(cap),
    capB: pairB(cap),
    up: pair(up),
    down: pairB(down),
    stem: { d: line(AX, T.top + 1.2, AX, T.bot - 1.2), loose: { d: line(AX, L.top + 1.2, AX, L.bot - 1.2) } },
  },
  timing: {
    l0: { ease: 'outBack' }, l2: { ease: 'outBack' },
    capT: { delay: 0.1, span: 0.9, ease: 'outBack' }, capB: { delay: 0.1, span: 0.9, ease: 'outBack' },
    up: { delay: 0.1, span: 0.9, ease: 'outBack' }, down: { delay: 0.1, span: 0.9, ease: 'outBack' },
    stem: { delay: 0.1, span: 0.9, ease: 'outBack' },
  },
  transitions: {
    'loose>tight': {
      l0: { ease: 'inOut' }, l2: { ease: 'inOut' },
      capT: { delay: 0, span: 1, ease: 'inOut' }, capB: { delay: 0, span: 1, ease: 'inOut' },
      up: { delay: 0, span: 1, ease: 'inOut' }, down: { delay: 0, span: 1, ease: 'inOut' },
      stem: { delay: 0, span: 1, ease: 'inOut' },
    },
  },
}));
