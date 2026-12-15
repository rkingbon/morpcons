/** @mc-source  Paste: idle ↔ pasted — an arrow slides down off the clipboard's clip into the board, which fills with lines of text. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const BOARD = 'M 16 4 L 18 4 A 2 2 0 0 1 20 6 L 20 20 A 2 2 0 0 1 18 22 L 6 22 A 2 2 0 0 1 4 20 L 4 6 A 2 2 0 0 1 6 4 L 8 4';
const drop = { y: 0, opacity: 1, pasted: { y: 6, opacity: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'paste',
  title: 'Paste',
  category: 'text',
  tier: 'free',
  tags: ['paste', 'clipboard', 'insert', 'ctrl v', 'text', 'put'],
  states: ['idle', 'pasted'],
  duration: 600,
  parts: {
    board: { d: BOARD },
    clip: { d: rect(8, 2, 8, 4, 1), origin: [12, 4] },
    stem: { d: line(12, 8.5, 12, 15.5), ...drop },
    head: { d: poly([8.5, 12], [12, 15.5], [15.5, 12]), ...drop },
    l1: { d: line(8, 11, 16, 11), draw: 0, pasted: { draw: 1 } },
    l2: { d: line(8, 14.5, 16, 14.5), draw: 0, pasted: { draw: 1 } },
    l3: { d: line(8, 18, 13, 18), draw: 0, pasted: { draw: 1 } },
  },
  transitions: {
    'idle>pasted': {
      stem: { span: 0.45, ease: 'in' },
      head: { span: 0.45, ease: 'in' },
      clip: { span: 0.4, pop: 0.15 },
      l1: { delay: 0.35, span: 0.4, ease: 'out' },
      l2: { delay: 0.47, span: 0.4, ease: 'out' },
      l3: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'pasted>idle': {
      l1: { span: 0.35 }, l2: { span: 0.35 }, l3: { span: 0.35 },
      stem: { delay: 0.3, span: 0.7, ease: 'outBack' },
      head: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
