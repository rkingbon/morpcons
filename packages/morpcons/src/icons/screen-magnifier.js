/** @mc-source  Screen Magnifier: off ↔ on — a lens slides onto the monitor while the text under it steps aside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const L = [14, 9]; // lens centre on the screen
const lensIn = { x: 5, y: 3, opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'screen-magnifier',
  title: 'Screen Magnifier',
  category: 'inclusive',
  tier: 'paid',
  tags: ['magnifier', 'screen zoom', 'low vision', 'enlarge', 'magnify', 'display'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    screen: { d: rect(2.5, 3, 19, 13, 2) },
    stand: { d: line(12, 16, 12, 20) },
    base: { d: line(8, 20.5, 16, 20.5) },
    t1: { d: line(6, 7.5, 18, 7.5), on: { d: line(6, 7.5, 8.5, 7.5) } },
    t2: { d: line(6, 11.5, 15, 11.5), on: { d: line(6, 11.5, 8, 11.5) } },
    lens: { d: circle(L[0], L[1], 3.4), ...lensIn, on: { x: 0, y: 0, opacity: 1 } },
    handle: { d: line(16.6, 11.6, 18.4, 13.4), ...lensIn, on: { x: 0, y: 0, opacity: 1 } },
  },
  transitions: {
    'off>on': {
      t1: { span: 0.5 }, t2: { span: 0.5 },
      lens: { delay: 0.25, span: 0.75, ease: 'outBack' }, handle: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'on>off': {
      lens: { span: 0.5, ease: 'in' }, handle: { span: 0.5, ease: 'in' },
      t1: { delay: 0.3, span: 0.7 }, t2: { delay: 0.3, span: 0.7 },
    },
  },
}));
