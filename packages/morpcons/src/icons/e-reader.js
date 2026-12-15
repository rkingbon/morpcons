/** @mc-source  E-Reader: idle ↔ page-turned — a page edge sweeps across, the text slides out and new lines come in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const text = (a, b, c) => `${line(7.5, 6.5, a, 6.5)} ${line(7.5, 10, b, 10)} ${line(7.5, 13.5, c, 13.5)}`;
const edge = blob([[17.5, 4, 1], [15.5, 11.5], [17.5, 18.5, 1]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'e-reader',
  title: 'E-Reader',
  category: 'hardware',
  tier: 'paid',
  tags: ['e-reader', 'kindle', 'ebook', 'read', 'book', 'device'],
  states: ['idle', 'page-turned'],
  duration: 620,
  parts: {
    frame: { d: rect(4, 2, 16, 20, 2.5) },
    oldText: { d: text(16.5, 16.5, 13), 'page-turned': { x: -4, opacity: 0 } },
    newText: { d: text(13.5, 16.5, 16.5), x: 4, opacity: 0, 'page-turned': { x: 0, opacity: 1 } },
    progress: { d: line(7.5, 18, 9, 18), 'page-turned': { d: line(7.5, 18, 13.5, 18) } },
    edge: { d: edge, opacity: 0, 'page-turned': { x: -10, opacity: 0 } },
  },
  transitions: {
    'idle>page-turned': {
      edge: { span: 0.7, ease: 'inOut', flash: 1 },
      oldText: { span: 0.45, ease: 'in' },
      newText: { delay: 0.45, span: 0.55, ease: 'out' },
      progress: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'page-turned>idle': {
      edge: { span: 0.7, ease: 'inOut', flash: 1 },
      newText: { span: 0.45, ease: 'in' },
      oldText: { delay: 0.45, span: 0.55, ease: 'out' },
      progress: { delay: 0.5, span: 0.5, ease: 'out' },
    },
  },
}));
