/** @mc-source  Dual Monitor: single ↔ dual — one wide screen splits into two side-by-side screens that settle onto a shared bracket. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const single = rect(3, 4, 18, 12, 2);

export default registerMorpCon(defineMorpCon({
  name: 'dual-monitor',
  title: 'Dual Monitor',
  category: 'hardware',
  tier: 'paid',
  tags: ['dual monitor', 'multi screen', 'displays', 'extend', 'setup', 'desk'],
  states: ['single', 'dual'],
  duration: 560,
  parts: {
    left: { d: single, dual: { d: rect(2, 5, 9, 9, 1.5) } },
    right: { d: single, dual: { d: rect(13, 5, 9, 9, 1.5) } },
    bracket: {
      d: poly([10, 16], [10, 16], [14, 16], [14, 16]),
      opacity: 0,
      dual: { d: poly([6.5, 14], [6.5, 16.5], [17.5, 16.5], [17.5, 14]), opacity: 1 },
    },
    stand: { d: line(12, 16, 12, 20), dual: { d: line(12, 16.5, 12, 20) } },
    base: { d: line(8, 20, 16, 20) },
  },
  transitions: {
    'single>dual': {
      left: { span: 0.75, ease: 'outBack' },
      right: { span: 0.75, ease: 'outBack' },
      bracket: { delay: 0.35, span: 0.65, ease: 'out' },
      stand: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'dual>single': {
      bracket: { span: 0.45, ease: 'in' },
      stand: { span: 0.45 },
      left: { delay: 0.2, span: 0.8, ease: 'inOut' },
      right: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
