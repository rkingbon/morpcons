/** @mc-source  Cell Select: idle ↔ editing — a heavy border snaps around one grid cell and a caret starts blinking inside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'cell-select',
  title: 'Cell Select',
  category: 'cursors',
  tier: 'paid',
  tags: ['cell', 'spreadsheet', 'select', 'edit', 'grid', 'table'],
  states: ['idle', 'editing'],
  duration: 440,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2) },
    colA: { d: line(9, 4, 9, 20) },
    colB: { d: line(15, 4, 15, 20) },
    row: { d: line(3, 12, 21, 12) },
    sel: { d: rect(9, 4, 6, 8, 0), origin: [12, 8], opacity: 0, editing: { d: rect(8, 3, 8, 10, 1.5), opacity: 1 } },
    caret: { d: line(12, 7, 12, 9), draw: 0, editing: { draw: 1 } },
  },
  transitions: {
    'idle>editing': {
      sel: { span: 0.55, ease: 'outBack' },
      caret: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'editing>idle': {
      caret: { span: 0.3 },
      sel: { delay: 0.2, span: 0.8 },
    },
  },
  loops: {
    editing: (t) => ({ caret: { opacity: (t % 1000) < 550 ? 1 : 0 } }),
  },
}));
