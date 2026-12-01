/** @mc-source  Office Building: closed ↔ open — the glass doors slide apart and the window dots light up floor by floor. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const COLS = [9.5, 14.5];
const ROWS = [12, 7.5]; // bottom floor first
const windows = {};
const winTiming = {};
const winBack = {};
ROWS.forEach((y, r) => {
  COLS.forEach((x, c) => {
    const k = `w${r}${c}`;
    windows[k] = { d: circle(x, y, 0.6), fill: 1, opacity: 0.35, open: { d: circle(x, y, 1), opacity: 1 } };
    winTiming[k] = { delay: 0.35 + r * 0.2 + c * 0.04, span: 0.35, ease: 'out', pop: 0.15 };
    winBack[k] = { delay: (1 - r) * 0.1 + c * 0.03, span: 0.35 };
  });
});

export default registerMorpCon(defineMorpCon({
  name: 'office-building',
  title: 'Office Building',
  category: 'architecture',
  tier: 'free',
  tags: ['office', 'building', 'workplace', 'company', 'business', 'headquarters'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    building: { d: rect(5, 3, 14, 18, 2) },
    doorway: { d: 'M 9 21 L 9 16 L 15 16 L 15 21' },
    leafL: { d: line(12, 16, 12, 21), open: { d: line(9, 16, 9, 21), opacity: 0 } },
    leafR: { d: line(12, 16, 12, 21), open: { d: line(15, 16, 15, 21), opacity: 0 } },
    ...windows,
  },
  transitions: {
    'closed>open': {
      leafL: { span: 0.5, ease: 'out' },
      leafR: { span: 0.5, ease: 'out' },
      ...winTiming,
    },
    'open>closed': {
      ...winBack,
      leafL: { delay: 0.3, span: 0.7, ease: 'inOut' },
      leafR: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
