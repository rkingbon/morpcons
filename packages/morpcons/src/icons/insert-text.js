/** @mc-source  Insert Text: idle ↔ inserted — a proofreader's caret rises under the gap in a line and a short word pops into the gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'insert-text',
  title: 'Insert Text',
  category: 'text',
  tier: 'paid',
  tags: ['insert', 'caret', 'add text', 'proofreading', 'edit', 'insertion'],
  states: ['idle', 'inserted'],
  duration: 600,
  parts: {
    top: { d: line(3, 5, 21, 5) },
    left: { d: line(3, 12, 8, 12) },
    right: { d: line(16, 12, 21, 12) },
    word: { d: line(10.5, 12, 13.5, 12), origin: [12, 12], opacity: 0, scale: 0.2, y: -3, inserted: { opacity: 1, scale: 1, y: 0 } },
    caret: { d: poly([8.5, 20.5], [12, 15.5], [15.5, 20.5]), origin: [12, 18], opacity: 0.35, y: 1.5, inserted: { opacity: 1, y: 0 } },
  },
  transitions: {
    'idle>inserted': {
      caret: { span: 0.45, ease: 'outBack' },
      word: { delay: 0.35, span: 0.65, ease: 'outBack', pop: 0.2 },
    },
    'inserted>idle': { word: { span: 0.5 }, caret: { delay: 0.35, span: 0.65 } },
  },
}));
