/** @mc-source  Backup Codes: hidden ↔ revealed — row by row the masked dots stretch into short code strokes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const DOTS = [6.5, 10.17, 13.83, 17.5];
// revealed: two code groups per row, the four dots pair up end to end
const CODE = [[6.5, 8.5], [8.5, 10.5], [13.5, 15.5], [15.5, 17.5]];
const ROWS = [8, 12, 16];

const row = (y, segs) => segs.map(([a, b]) => line(a, y, b, y)).join(' ');

const parts = {};
ROWS.forEach((y, i) => {
  parts[`r${i}`] = { d: row(y, DOTS.map((x) => [x, x])), revealed: { d: row(y, CODE) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'backup-codes',
  title: 'Backup Codes',
  category: 'identity',
  tier: 'paid',
  tags: ['backup codes', 'recovery codes', '2fa', 'emergency', 'codes', 'account recovery'],
  states: ['hidden', 'revealed'],
  duration: 560,
  parts: {
    sheet: { d: rect(3, 3, 18, 18, 2.5) },
    ...parts,
  },
  transitions: {
    'hidden>revealed': {
      r0: { span: 0.55, ease: 'outBack' },
      r1: { delay: 0.2, span: 0.55, ease: 'outBack' },
      r2: { delay: 0.4, span: 0.55, ease: 'outBack' },
    },
    'revealed>hidden': {
      r2: { span: 0.55, ease: 'inOut' },
      r1: { delay: 0.2, span: 0.55, ease: 'inOut' },
      r0: { delay: 0.4, span: 0.55, ease: 'inOut' },
    },
  },
}));
