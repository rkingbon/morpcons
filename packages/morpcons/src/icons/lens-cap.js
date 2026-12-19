/** @mc-source  Lens Cap: capped ↔ uncapped — the pinch cap pops off the lens front to the corner, revealing the glass. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const L = [10.5, 10.5];
const CAP_ON = { c: [10.5, 10.5], r: 6 };
const CAP_OFF = { c: [17.5, 17.5], r: 4 };
const grip = (cap, side) => {
  const k = cap.r / 6;
  const x = cap.c[0] + side * 3.4 * k;
  return line(x, cap.c[1] - 1.6 * k, x, cap.c[1] + 1.6 * k);
};
const move = { span: 0.7, ease: 'outBack', hop: 1.5 };

export default registerMorpCon(defineMorpCon({
  name: 'lens-cap',
  title: 'Lens Cap',
  category: 'camera',
  tier: 'paid',
  tags: ['lens', 'cap', 'cover', 'protect'],
  states: ['capped', 'uncapped'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: circle(10.5, 10.5, 3), fill: 1, maskWidth: 2.4, opacity: 0, uncapped: { d: circle(17.5, 17.5, 4), opacity: 1 } },
    ring: { d: circle(L[0], L[1], 8.5), mask: 'm' },
    glass: { d: circle(L[0], L[1], 4), origin: L, mask: 'm', opacity: 0, scale: 0.6, uncapped: { opacity: 1, scale: 1 } },
    glint: { d: arc(L[0], L[1], 2, 190, 260), origin: L, mask: 'm', opacity: 0, uncapped: { opacity: 1 } },
    cap: { d: circle(CAP_ON.c[0], CAP_ON.c[1], CAP_ON.r), uncapped: { d: circle(CAP_OFF.c[0], CAP_OFF.c[1], CAP_OFF.r) } },
    g1: { d: grip(CAP_ON, -1), uncapped: { d: grip(CAP_OFF, -1), opacity: 0 } },
    g2: { d: grip(CAP_ON, 1), uncapped: { d: grip(CAP_OFF, 1), opacity: 0 } },
  },
  timing: { m: { span: 0.7, ease: 'out' }, cap: move, g1: move, g2: move, glass: { delay: 0.3, span: 0.6, ease: 'outBack' }, glint: { delay: 0.5, span: 0.5 } },
  transitions: { 'uncapped>capped': { m: { span: 0.5 }, glass: { delay: 0, span: 0.4, ease: 'inOut' }, glint: { delay: 0, span: 0.3 }, cap: { span: 0.8, ease: 'inOut', hop: 1.5 }, g1: { span: 0.8, ease: 'inOut', hop: 1.5 }, g2: { span: 0.8, ease: 'inOut', hop: 1.5 } } },
}));
