/** @mc-source  Invert Selection: normal ↔ inverted — the shaded inner square empties while the outer frame fills around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const inner = rect(8.5, 8.5, 7, 7, 1.5);

export default registerMorpCon(defineMorpCon({
  name: 'invert-selection',
  title: 'Invert Selection',
  category: 'cursors',
  tier: 'paid',
  tags: ['invert', 'selection', 'reverse', 'inverse', 'select', 'swap'],
  states: ['normal', 'inverted'],
  duration: 520,
  parts: {
    hole: { role: 'mask', d: inner, maskWidth: 2.5, opacity: 0, inverted: { opacity: 1, fill: 1 } },
    frame: { d: rect(3, 3, 18, 18, 3), mask: 'hole', inverted: { fill: 1 } },
    inner: { d: inner, origin: [12, 12], fill: 1, inverted: { fill: 0 } },
  },
  transitions: {
    'normal>inverted': {
      inner: { span: 0.5, ease: 'out', pop: -0.1 },
      hole: { span: 0.3 },
      frame: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'inverted>normal': {
      frame: { span: 0.5 },
      hole: { delay: 0.5, span: 0.3 },
      inner: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.1 },
    },
  },
}));
