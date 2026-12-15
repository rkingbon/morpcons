/** @mc-source  Calendar View: day → week → month — the block inside the calendar splits into a row of columns, then into a full month grid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const COLS = [7, 10.33, 13.67, 17];
const ROWS = [12.5, 15.5, 18.5];
const cells = {};
const stagger = {};
ROWS.forEach((y, r) => COLS.forEach((x, c) => {
  const k = `c${r}${c}`;
  cells[k] = {
    d: rect(6, 12, 12, 7, 1.5),
    week: { d: rect(x - 0.5, 12, 1, 7, 0.5) },
    month: { d: rect(x - 0.5, y - 0.5, 1, 1, 0.5) },
  };
  stagger[k] = { delay: (r + c) * 0.05, span: 0.7, ease: 'outBack' };
}));

export default registerMorpCon(defineMorpCon({
  name: 'calendar-view',
  title: 'Calendar View',
  category: 'time',
  tier: 'paid',
  tags: ['calendar view', 'day', 'week', 'month', 'switch view'],
  states: ['day', 'week', 'month'],
  duration: 560,
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5) },
    header: { d: line(3, 9.5, 21, 9.5) },
    ringL: { d: line(8, 2.5, 8, 6.5) },
    ringR: { d: line(16, 2.5, 16, 6.5) },
    ...cells,
  },
  timing: stagger,
}));
