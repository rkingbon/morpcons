/** @mc-source  Flip Phone: closed ↔ open — the clamshell hinges open: the lid rises with its screen and the keypad appears in the base. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const shut = rect(6.5, 4.5, 11, 15, 3);
const keys = {};
[[10, 15.5], [14, 15.5], [10, 18.5], [14, 18.5]].forEach(([x, y], i) => {
  keys[`k${i}`] = { d: circle(x, y, 0.5), fill: 1, origin: [x, y], scale: 0, opacity: 0, open: { scale: 1, opacity: 1 } };
});
const keyKeys = Object.keys(keys);

export default registerMorpCon(defineMorpCon({
  name: 'flip-phone',
  title: 'Flip Phone',
  category: 'hardware',
  tier: 'paid',
  tags: ['flip phone', 'foldable', 'clamshell', 'phone', 'fold', 'mobile'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    base: { d: shut, open: { d: rect(7, 12, 10, 9.5, 2.5) } },
    lid: { d: shut, open: { d: rect(7, 2.5, 10, 9.5, 2.5) } },
    screen: { d: rect(9.5, 7.5, 5, 4, 1), open: { d: rect(9, 4.5, 6, 5, 1) } },
    hinge: { d: line(9, 16.5, 15, 16.5), open: { d: line(10.5, 12, 13.5, 12), opacity: 0 } },
    ...keys,
  },
  transitions: {
    'closed>open': {
      hinge: { span: 0.3 },
      lid: { span: 0.8, ease: 'outBack' },
      screen: { span: 0.8, ease: 'outBack' },
      base: { span: 0.8, ease: 'outBack' },
      ...Object.fromEntries(keyKeys.map((k, i) => [k, { delay: 0.45 + i * 0.1, span: 0.25, ease: 'outBack' }])),
    },
    'open>closed': {
      ...Object.fromEntries(keyKeys.map((k) => [k, { span: 0.3 }])),
      lid: { delay: 0.15, span: 0.75, ease: 'inOut' },
      screen: { delay: 0.15, span: 0.75, ease: 'inOut' },
      base: { delay: 0.15, span: 0.75, ease: 'inOut' },
      hinge: { delay: 0.7, span: 0.3 },
    },
  },
}));
