/** @mc-source  Text Cursor: idle ↔ typing — the caret steps right as two lines of text write out behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const DX = 5; // caret travel while typing

export default registerMorpCon(defineMorpCon({
  name: 'i-beam',
  title: 'Text Cursor',
  category: 'cursors',
  tier: 'free',
  tags: ['text cursor', 'caret', 'i-beam', 'type', 'insert', 'input'],
  states: ['idle', 'typing'],
  duration: 560,
  parts: {
    stem: { d: line(12, 5, 12, 19), typing: { x: DX } },
    top: { d: line(10, 4, 14, 4), typing: { x: DX } },
    bottom: { d: line(10, 20, 14, 20), typing: { x: DX } },
    line1: { d: line(3, 8, 12, 8), draw: 0, typing: { draw: 1 } },
    line2: { d: line(3, 16, 8, 16), draw: 0, typing: { draw: 1 } },
  },
  loops: {
    // caret blinks while typing
    typing: (t) => {
      const o = Math.floor(t / 530) % 2 ? 0.25 : 1;
      return { stem: { opacity: o }, top: { opacity: o }, bottom: { opacity: o } };
    },
  },
  transitions: {
    'idle>typing': {
      stem: { span: 0.75, ease: 'outBack' },
      top: { delay: 0.04, span: 0.75, ease: 'outBack' },
      bottom: { delay: 0.04, span: 0.75, ease: 'outBack' },
      line1: { delay: 0.05, span: 0.5, ease: 'out' },
      line2: { delay: 0.45, span: 0.45, ease: 'out' },
    },
    'typing>idle': { line2: { span: 0.4 }, line1: { delay: 0.15, span: 0.45 }, stem: { delay: 0.1, span: 0.8 }, top: { delay: 0.1, span: 0.8 }, bottom: { delay: 0.1, span: 0.8 } },
  },
}));
