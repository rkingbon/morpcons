/** @mc-source  Text align left → center → right → justify — the four lines slide and stretch into place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const LENS = [18, 11, 15, 8];
const YS = [4.5, 9.5, 14.5, 19.5];
const pos = {
  left: (w) => [3, 3 + w],
  center: (w) => [12 - w / 2, 12 + w / 2],
  right: (w) => [21 - w, 21],
  justify: () => [3, 21],
};

const rows = {};
LENS.forEach((w, i) => {
  const y = YS[i];
  const at = (s) => {
    const [a, b] = pos[s](w);
    return line(a, y, b, y);
  };
  rows[`l${i}`] = { d: at('left'), center: { d: at('center') }, right: { d: at('right') }, justify: { d: at('justify') } };
});

export default registerMorpCon(defineMorpCon({
  name: 'align',
  title: 'Text Align',
  category: 'editor',
  tier: 'paid',
  tags: ['align', 'text align', 'left', 'center', 'right', 'justify', 'paragraph', 'alignment'],
  states: ['left', 'center', 'right', 'justify'],
  duration: 460,
  parts: rows,
  timing: Object.fromEntries(Object.keys(rows).map((k, i) => [k, { delay: i * 0.06, span: 1 - 0.18, ease: 'outBack' }])),
}));
