/** @mc-source  Stack Trace: collapsed ↔ expanded — the warning mark rises with the error line and indented frames unfold beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const fold = (y) => ({ y: 12 - y, draw: 0, opacity: 0 });

export default registerMorpCon(defineMorpCon({
  name: 'stack-trace',
  title: 'Stack Trace',
  category: 'developer',
  tier: 'paid',
  tags: ['stack trace', 'error', 'exception', 'traceback', 'debug', 'crash'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    mark: { d: line(4.5, 9.5, 4.5, 12.5), origin: [4.5, 12], expanded: { y: -6.5 } },
    point: { d: circle(4.5, 15.5, 0.5), fill: 1, origin: [4.5, 12], expanded: { y: -6.5 } },
    head: { d: line(10, 12, 20, 12), expanded: { y: -7 } },
    f1: { d: line(13, 10, 20, 10), ...fold(10), expanded: { y: 0, draw: 1, opacity: 1 } },
    f2: { d: line(13, 14.5, 18, 14.5), ...fold(14.5), expanded: { y: 0, draw: 1, opacity: 1 } },
    f3: { d: line(13, 19, 19.5, 19), ...fold(19), expanded: { y: 0, draw: 1, opacity: 1 } },
  },
  transitions: {
    'collapsed>expanded': { mark: { span: 0.5, wiggle: 12 }, point: { span: 0.5, wiggle: 12 }, head: { span: 0.5 }, f1: { delay: 0.2, span: 0.6, ease: 'out' }, f2: { delay: 0.3, span: 0.6, ease: 'out' }, f3: { delay: 0.4, span: 0.6, ease: 'out' } },
    'expanded>collapsed': { f3: { span: 0.45 }, f2: { delay: 0.05, span: 0.45 }, f1: { delay: 0.1, span: 0.45 }, mark: { delay: 0.35, span: 0.65 }, point: { delay: 0.35, span: 0.65 }, head: { delay: 0.35, span: 0.65 } },
  },
}));
