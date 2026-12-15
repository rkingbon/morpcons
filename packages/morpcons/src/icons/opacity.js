/** @mc-source  Opacity: solid ↔ transparent — the filled square empties and a checkerboard shows through it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const cell = (x, y) => ({ d: rect(x, y, 3, 3, 0.4), origin: [x + 1.5, y + 1.5], fill: 1, opacity: 0, scale: 0.3, transparent: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'opacity',
  title: 'Opacity',
  category: 'creative',
  tier: 'free',
  tags: ['opacity', 'transparency', 'alpha', 'fade'],
  states: ['solid', 'transparent'],
  duration: 520,
  parts: {
    square: { d: rect(3, 3, 18, 18, 2.5), fill: 1, transparent: { fill: 0 } },
    c1: cell(6.5, 6.5),
    c2: cell(14.5, 6.5),
    c3: cell(10.5, 10.5),
    c4: cell(6.5, 14.5),
    c5: cell(14.5, 14.5),
  },
  timing: {
    square: { span: 0.6 },
    c1: { delay: 0.25, span: 0.6, ease: 'outBack' },
    c2: { delay: 0.32, span: 0.6, ease: 'outBack' },
    c3: { delay: 0.39, span: 0.6, ease: 'outBack' },
    c4: { delay: 0.32, span: 0.6, ease: 'outBack' },
    c5: { delay: 0.39, span: 0.6, ease: 'outBack' },
  },
}));
