/** @mc-source  Buy One Get One: one ↔ two — the box slides aside as a second box pops out from behind it with a plus sign. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const A = rect(3, 10, 11, 11, 2);
const front = { x: 3.5, y: -1.5, two: { x: 0, y: 0 } };
const B = [16, 10.5];
const back = { origin: B, opacity: 0, scale: 0.4, two: { opacity: 1, scale: 1 } };
const plus = { origin: [17.5, 8.5], opacity: 0, scale: 0, two: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'bogo',
  title: 'Buy One Get One',
  category: 'retail',
  tier: 'paid',
  tags: ['bogo', 'buy one get one', 'free item', 'offer', '2 for 1'],
  states: ['one', 'two'],
  duration: 720,
  parts: {
    m: { role: 'mask', d: A, fill: 1, maskWidth: 2.4, ...front },
    boxB: { d: rect(10, 4, 11, 11, 2), mask: 'm', ...back },
    plusH: { d: line(15.5, 8.5, 19.5, 8.5), mask: 'm', ...plus },
    plusV: { d: line(17.5, 6.5, 17.5, 10.5), mask: 'm', ...plus },
    boxA: { d: A, ...front },
    lidA: { d: line(3, 14, 14, 14), ...front },
  },
  timing: {
    m: { span: 0.5, ease: 'inOut' }, boxA: { span: 0.5, ease: 'inOut' }, lidA: { span: 0.5, ease: 'inOut' },
    boxB: { delay: 0.2, span: 0.6, ease: 'outBack' },
    plusH: { delay: 0.5, span: 0.5, ease: 'outBack' }, plusV: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'two>one': {
      plusH: { delay: 0, span: 0.3, ease: 'in' }, plusV: { delay: 0, span: 0.3, ease: 'in' },
      boxB: { delay: 0.15, span: 0.4, ease: 'in' },
      m: { delay: 0.4, span: 0.6 }, boxA: { delay: 0.4, span: 0.6 }, lidA: { delay: 0.4, span: 0.6 },
    },
  },
}));
