/** @mc-source  Upscale: low ↔ high — the small pixelated square grows into a large smooth one, the arrow folds in and a sparkle pops at its corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly, sparkle } from '../shapes.js';

// square with stair-stepped (pixel) corners; n = 0 gives a plain square
const pix = (x0, y0, x1, y1, n) => blob([
  [x0 + n, y0], [x1 - n, y0], [x1 - n, y0 + n], [x1, y0 + n], [x1, y1 - n], [x1 - n, y1 - n],
  [x1 - n, y1], [x0 + n, y1], [x0 + n, y1 - n], [x0, y1 - n], [x0, y0 + n], [x0 + n, y0 + n],
].map(([x, y]) => [x, y, 0]));
const SP = [19, 5];

export default registerMorpCon(defineMorpCon({
  name: 'upscale',
  title: 'Upscale',
  category: 'ai',
  tier: 'paid',
  tags: ['upscale', 'enhance', 'resolution', 'sharpen', 'enlarge', 'image'],
  states: ['low', 'high'],
  duration: 600,
  parts: {
    sq: { d: pix(3, 12.5, 11.5, 21, 1.3), high: { d: pix(3, 7.5, 16.5, 21, 0) } },
    shaft: { d: line(14, 10, 19.5, 4.5), high: { d: line(15, 9, 16, 8), opacity: 0 } },
    head: { d: poly([15, 4.5], [19.5, 4.5], [19.5, 9]), high: { d: poly([16, 7.5], [16.5, 7.5], [16.5, 8]), opacity: 0 } },
    spark: { d: sparkle(SP[0], SP[1], 3, 0.9), origin: SP, scale: 0, opacity: 0, rotate: -45, high: { scale: 1, opacity: 1, rotate: 0 } },
  },
  timing: {
    shaft: { span: 0.45, ease: 'in' },
    head: { span: 0.45, ease: 'in' },
    sq: { delay: 0.1, span: 0.7, ease: 'outBack' },
    spark: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'high>low': {
      spark: { span: 0.35 },
      sq: { delay: 0.1, span: 0.65, ease: 'inOut' },
      shaft: { delay: 0.45, span: 0.55, ease: 'out' },
      head: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));
