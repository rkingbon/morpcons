/** @mc-source  Spreadsheet File: empty ↔ filled — the table on the page gains its rows and column, line by line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'file-spreadsheet',
  title: 'Spreadsheet File',
  category: 'documents',
  tier: 'paid',
  tags: ['spreadsheet', 'xlsx', 'csv', 'sheet', 'table'],
  states: ['empty', 'filled'],
  duration: 600,
  parts: {
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    grid: { d: rect(8, 10, 8, 8.5, 1) },
    row1: { d: line(8, 13, 16, 13) },
    col: { d: line(11, 13, 11, 18.5), draw: 0, filled: { draw: 1 } },
    row2: { d: line(8, 15.8, 16, 15.8), draw: 0, filled: { draw: 1 } },
  },
  timing: { col: { span: 0.55 }, row2: { delay: 0.4, span: 0.6 } },
}));
