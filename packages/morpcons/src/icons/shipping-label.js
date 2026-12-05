/** @mc-source  Shipping Label: blank ↔ printed — address lines and then a barcode print onto the label from top to bottom. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const ink = (d) => ({ d, draw: 0, printed: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'shipping-label',
  title: 'Shipping Label',
  category: 'shipping',
  tier: 'free',
  tags: ['label', 'shipping label', 'address', 'postage', 'print'],
  states: ['blank', 'printed'],
  duration: 640,
  parts: {
    label: { d: rect(4.5, 2.5, 15, 19, 2) },
    rule: { d: line(4.5, 13, 19.5, 13) },
    a1: ink(line(8, 6.5, 16, 6.5)),
    a2: ink(line(8, 9.5, 13, 9.5)),
    b1: ink(line(8, 16, 8, 18.5)),
    b2: ink(line(10.5, 16, 10.5, 18.5)),
    b3: ink(line(13.5, 16, 13.5, 18.5)),
    b4: ink(line(16, 16, 16, 18.5)),
  },
  transitions: {
    'blank>printed': {
      a1: { span: 0.35, ease: 'out' }, a2: { delay: 0.15, span: 0.35, ease: 'out' },
      b1: { delay: 0.45, span: 0.2 }, b2: { delay: 0.55, span: 0.2 }, b3: { delay: 0.65, span: 0.2 }, b4: { delay: 0.75, span: 0.25 },
    },
    'printed>blank': {
      a1: { span: 0.5 }, a2: { span: 0.5 }, b1: { span: 0.5 }, b2: { span: 0.5 }, b3: { span: 0.5 }, b4: { span: 0.5 },
    },
  },
}));
