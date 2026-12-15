/** @mc-source  USB Drive: ejected ↔ inserted — the stick slides down into the port and its light blinks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const DROP = 5.5;

export default registerMorpCon(defineMorpCon({
  name: 'usb-drive',
  title: 'USB Drive',
  category: 'hardware',
  tier: 'free',
  tags: ['usb', 'flash drive', 'thumb drive', 'stick', 'storage', 'pen drive'],
  states: ['ejected', 'inserted'],
  duration: 560,
  parts: {
    hole: { role: 'mask', d: rect(2, 19, 20, 6, 0), fill: 1 },
    port: { d: 'M 3 19 L 8.5 19 L 8.5 21.5 L 15.5 21.5 L 15.5 19 L 21 19' },
    body: { d: rect(7.5, 2.5, 9, 9, 2), inserted: { d: rect(7.5, 2.5 + DROP, 9, 9, 2) } },
    plug: { d: rect(9.5, 11.5, 5, 4, 0.5), mask: 'hole', inserted: { d: rect(9.5, 11.5 + DROP, 5, 4, 0.5) } },
    led: { d: circle(12, 6, 0.75), fill: 1, opacity: 0, inserted: { d: circle(12, 6 + DROP, 0.75), opacity: 1 } },
  },
  transitions: {
    'ejected>inserted': {
      body: { span: 0.7, ease: 'in' },
      plug: { span: 0.7, ease: 'in' },
      led: { delay: 0.6, span: 0.4, ease: 'linear' },
      port: { delay: 0.65, span: 0.35, pop: 0.03 },
    },
    'inserted>ejected': {
      led: { span: 0.25 },
      body: { delay: 0.1, span: 0.9, ease: 'outBack' },
      plug: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
  },
  loops: {
    inserted: (t) => ({ led: { opacity: (t % 1400) < 1000 ? 1 : 0.2 } }),
  },
}));
