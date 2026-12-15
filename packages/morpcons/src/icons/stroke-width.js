/** @mc-source  Stroke Width: thin ↔ thick — three hairlines swell into strokes of growing weight. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// Each line is a filled capsule: height 0 renders as a plain 2px stroke, taller ones read as heavier lines.
const bar = (y, h) => rect(4, y - h / 2, 16, Math.max(h, 0.001), h / 2);

export default registerMorpCon(defineMorpCon({
  name: 'stroke-width',
  title: 'Stroke Width',
  category: 'creative',
  tier: 'paid',
  tags: ['stroke', 'width', 'weight', 'border'],
  states: ['thin', 'thick'],
  duration: 520,
  parts: {
    a: { d: bar(5.5, 0), fill: 1, thick: { d: bar(4.5, 0) } },
    b: { d: bar(11.5, 0.6), fill: 1, thick: { d: bar(10.5, 2) } },
    c: { d: bar(17.5, 1.2), fill: 1, thick: { d: bar(18, 4) } },
  },
  timing: {
    a: { span: 0.6 },
    b: { delay: 0.12, span: 0.7, ease: 'outBack' },
    c: { delay: 0.24, span: 0.76, ease: 'outBack' },
  },
  transitions: {
    'thick>thin': { c: { span: 0.6 }, b: { delay: 0.12, span: 0.7 }, a: { delay: 0.24, span: 0.6 } },
  },
}));
