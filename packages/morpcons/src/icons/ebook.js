/** @mc-source  E-book: idle ↔ reading — the old page's lines sweep off, the new ones settle and the screen's corner curls like a turning page. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'ebook',
  title: 'E-book',
  category: 'learning',
  tier: 'paid',
  tags: ['ebook', 'e-reader', 'kindle', 'digital book', 'tablet'],
  states: ['idle', 'reading'],
  duration: 580,
  parts: {
    corner: { role: 'mask', d: polygon([13.5, 0], [24, 0], [24, 10.5]), fill: 1, origin: [20, 2], scale: 0, reading: { scale: 1 } },
    device: { d: rect(4, 2, 16, 20, 3), mask: 'corner' },
    curl: { d: 'M 15.5 2 L 15.5 4.5 A 2 2 0 0 0 17.5 6.5 L 20 6.5', draw: 0, reading: { draw: 1 } },
    l1: { d: line(7.5, 7, 16.5, 7), reading: { d: line(7.5, 7, 12, 7) } },
    l2: { d: line(7.5, 10.5, 16.5, 10.5) },
    l3: { d: line(7.5, 14, 13, 14) },
    home: { d: line(10.5, 18.5, 13.5, 18.5) },
  },
  transitions: {
    'idle>reading': {
      l1: { span: 0.5, shake: -1.5 },
      l2: { delay: 0.08, span: 0.5, shake: -1.5 },
      l3: { delay: 0.16, span: 0.5, shake: -1.5 },
      corner: { delay: 0.3, span: 0.5, ease: 'out' },
      curl: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'reading>idle': {
      curl: { span: 0.45 },
      corner: { delay: 0.25, span: 0.45 },
      l1: { delay: 0.3, span: 0.7, shake: 1.5 },
      l2: { delay: 0.35, span: 0.6, shake: 1.5 },
      l3: { delay: 0.4, span: 0.6, shake: 1.5 },
    },
  },
}));
