/** @mc-source  Arrange: back ↔ front — the rear square lifts, then lands on top so the other square is now hidden behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const A = rect(3, 3, 12, 12, 2.5);
const B = rect(9, 9, 12, 12, 2.5);

export default registerMorpCon(defineMorpCon({
  name: 'arrange',
  title: 'Arrange',
  category: 'layout',
  tier: 'paid',
  tags: ['arrange', 'bring to front', 'send to back', 'order', 'stack', 'z-index'],
  states: ['back', 'front'],
  duration: 560,
  parts: {
    mA: { role: 'mask', d: A, fill: 1, maskWidth: 2.2, front: { opacity: 0 } },
    mB: { role: 'mask', d: B, fill: 1, maskWidth: 2.2, opacity: 0, front: { opacity: 1 } },
    a: { d: A, mask: 'mB', fill: 0.3, front: { fill: 0 } },
    b: { d: B, mask: 'mA', front: { fill: 0.3 } },
  },
  timing: {
    mA: { delay: 0.45, span: 0.1, ease: 'linear' },
    mB: { delay: 0.45, span: 0.1, ease: 'linear' },
    a: { delay: 0.3, span: 0.5 },
    b: { span: 1, hop: 1.5, ease: 'inOut' },
  },
}));
