/** @mc-source  Color Swap: default ↔ swapped — the solid and outline swatches orbit half a turn and trade places, the swap arrow riding along. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, rect } from '../shapes.js';

// Arrow: a quarter arc in the free top-right corner with heads at both ends.
const AC = [15, 9];
export default registerMorpCon(defineMorpCon({
  name: 'color-swap',
  title: 'Color Swap',
  category: 'creative',
  tier: 'paid',
  tags: ['swap', 'colors', 'foreground', 'background'],
  states: ['default', 'swapped'],
  duration: 640,
  parts: {
    bg: { d: rect(11, 11, 10, 10, 2), swapped: { rotate: 180 } },
    fg: { d: rect(3, 3, 10, 10, 2), fill: 1, swapped: { rotate: 180 } },
    arrow: { d: arc(...AC, 5, 270, 360), swapped: { rotate: 180 } },
    headA: { d: arcHead(...AC, 5, 360, 2.2), swapped: { rotate: 180 } },
  },
  timing: {
    bg: { ease: 'inOut' },
    fg: { ease: 'inOut' },
    arrow: { delay: 0.05, span: 0.95, ease: 'inOut' },
    headA: { delay: 0.05, span: 0.95, ease: 'inOut' },
  },
}));
