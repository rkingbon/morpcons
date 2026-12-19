/** @mc-source  Code File: idle ↔ compiled — the angle brackets slide apart and a slash drops between them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'file-code',
  title: 'Code File',
  category: 'documents',
  tier: 'paid',
  tags: ['code file', 'source', 'script', 'html', 'json'],
  states: ['idle', 'compiled'],
  duration: 520,
  parts: {
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    left: { d: poly([11, 12], [8.5, 14.5], [11, 17]), compiled: { x: -0.8 } },
    right: { d: poly([13, 12], [15.5, 14.5], [13, 17]), compiled: { x: 0.8 } },
    slash: { d: line(12.8, 12, 11.2, 17), opacity: 0, y: -4, compiled: { opacity: 1, y: 0 } },
  },
  timing: {
    left: { span: 0.6, ease: 'outBack' },
    right: { span: 0.6, ease: 'outBack' },
    slash: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
}));
