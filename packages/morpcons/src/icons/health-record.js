/** @mc-source  Health Record: idle ↔ updated — the flat line on the clipboard sheet jumps into a pulse and a dot marks the entry. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const flat = poly([6.5, 15], [8, 15], [9.8, 15], [11.6, 15], [13, 15]);
const pulse = poly([6.5, 15], [8, 15], [9.8, 12], [11.6, 18], [13, 15]);

export default registerMorpCon(defineMorpCon({
  name: 'health-record',
  title: 'Health Record',
  category: 'health',
  tier: 'paid',
  tags: ['record', 'chart', 'medical', 'history', 'file'],
  states: ['idle', 'updated'],
  duration: 560,
  revert: { updated: 2200 },
  parts: {
    board: { d: 'M 16 4 L 18 4 A 2 2 0 0 1 20 6 L 20 20 A 2 2 0 0 1 18 22 L 6 22 A 2 2 0 0 1 4 20 L 4 6 A 2 2 0 0 1 6 4 L 8 4' },
    clip: { d: rect(8, 2, 8, 4, 1), origin: [12, 4] },
    title: { d: 'M 8.5 9 L 15.5 9' },
    line: { d: flat, updated: { d: pulse } },
    dot: { d: circle(16.8, 15, 0.9), fill: 1, opacity: 0, updated: { opacity: 1 } },
  },
  transitions: {
    'idle>updated': { line: { span: 0.7, ease: 'outBack' }, dot: { delay: 0.55, span: 0.45, ease: 'outBack' } },
    'updated>idle': { dot: { span: 0.3 }, line: { delay: 0.1, span: 0.6 } },
  },
}));
