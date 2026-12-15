/** @mc-source  Format Code: messy ↔ formatted — misaligned lines slide sideways until their indents line up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'prettify',
  title: 'Format Code',
  category: 'developer',
  tier: 'paid',
  tags: ['format', 'prettier', 'lint', 'indent', 'clean code', 'beautify'],
  states: ['messy', 'formatted'],
  duration: 560,
  parts: {
    l1: { d: line(4, 4.5, 13, 4.5), x: 2.5, formatted: { x: 0 } },
    l2: { d: line(8, 9.5, 19, 9.5), x: -3, formatted: { x: 0 } },
    l3: { d: line(8, 14.5, 16, 14.5), x: 3, formatted: { x: 0 } },
    l4: { d: line(4, 19.5, 10, 19.5), x: 1.5, formatted: { x: 0 } },
  },
  transitions: {
    'messy>formatted': { l1: { span: 0.7, ease: 'spring' }, l2: { delay: 0.1, span: 0.7, ease: 'spring' }, l3: { delay: 0.2, span: 0.7, ease: 'spring' }, l4: { delay: 0.3, span: 0.7, ease: 'spring' } },
    'formatted>messy': { l1: { span: 0.7 }, l2: { delay: 0.1, span: 0.7 }, l3: { delay: 0.2, span: 0.7 }, l4: { delay: 0.3, span: 0.7 } },
  },
}));
