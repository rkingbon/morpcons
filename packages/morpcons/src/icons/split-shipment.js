/** @mc-source  Split Shipment: whole → split — the one box divides into two smaller boxes that slide apart down a forked path. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'split-shipment',
  title: 'Split Shipment',
  category: 'shipping',
  tier: 'paid',
  tags: ['split shipment', 'partial', 'multiple packages', 'separate', 'order'],
  states: ['whole', 'split'],
  duration: 640,
  parts: {
    a: { d: rect(5, 8, 14, 12, 1.5), split: { d: rect(2.5, 13.5, 8, 7.5, 1.2) } },
    b: { d: rect(5, 8, 14, 12, 1.5), split: { d: rect(13.5, 13.5, 8, 7.5, 1.2) } },
    tapeA: { d: line(12, 8, 12, 12), split: { d: line(6.5, 13.5, 6.5, 16) } },
    tapeB: { d: line(12, 8, 12, 12), split: { d: line(17.5, 13.5, 17.5, 16) } },
    stem: { d: line(12, 2.5, 12, 5), split: { d: line(12, 2.5, 12, 6) } },
    forkL: { d: poly([12, 6], [12, 6], [12, 6]), opacity: 0, split: { d: poly([12, 6], [6.5, 9], [6.5, 11]), opacity: 1 } },
    forkR: { d: poly([12, 6], [12, 6], [12, 6]), opacity: 0, split: { d: poly([12, 6], [17.5, 9], [17.5, 11]), opacity: 1 } },
  },
  transitions: {
    'whole>split': {
      a: { span: 0.65, ease: 'outBack' }, b: { span: 0.65, ease: 'outBack' }, tapeA: { span: 0.65, ease: 'outBack' }, tapeB: { span: 0.65, ease: 'outBack' },
      stem: { span: 0.4 }, forkL: { delay: 0.3, span: 0.6, ease: 'out' }, forkR: { delay: 0.3, span: 0.6, ease: 'out' },
    },
    'split>whole': { forkL: { span: 0.4 }, forkR: { span: 0.4 }, stem: { delay: 0.3, span: 0.4 }, a: { delay: 0.2, span: 0.7, ease: 'inOut' }, b: { delay: 0.2, span: 0.7, ease: 'inOut' }, tapeA: { delay: 0.2, span: 0.7, ease: 'inOut' }, tapeB: { delay: 0.2, span: 0.7, ease: 'inOut' } },
  },
}));
