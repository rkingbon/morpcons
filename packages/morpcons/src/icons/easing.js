/** @mc-source  Easing: linear ↔ ease — the straight timing line bends into an S curve as its handles pull out flat. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const S = [7, 17];
const E = [20, 4];
const curve = (c1, c2) => `M ${S[0]} ${S[1]} C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${E[0]} ${E[1]}`;
const L1 = [11.33, 12.67];
const L2 = [15.67, 8.33];
const C1 = [14.5, 17];
const C2 = [12.5, 4];

export default registerMorpCon(defineMorpCon({
  name: 'easing',
  title: 'Easing',
  category: 'creative',
  tier: 'paid',
  tags: ['easing', 'curve', 'animation', 'timing'],
  states: ['linear', 'ease'],
  duration: 560,
  parts: {
    axes: { d: poly([3.5, 3], [3.5, 20.5], [21, 20.5]) },
    curve: { d: curve(L1, L2), ease: { d: curve(C1, C2) } },
    h1: { d: line(...S, ...S), opacity: 0, ease: { d: line(...S, ...C1), opacity: 0.45 } },
    h2: { d: line(...E, ...E), opacity: 0, ease: { d: line(...E, ...C2), opacity: 0.45 } },
    k1: { d: circle(...S, 1.2), fill: 1, scale: 0, origin: S, ease: { d: circle(...C1, 1.2), scale: 1, origin: C1 } },
    k2: { d: circle(...E, 1.2), fill: 1, scale: 0, origin: E, ease: { d: circle(...C2, 1.2), scale: 1 } },
  },
  timing: {
    curve: { span: 0.85, ease: 'outBack' },
    h1: { span: 0.85, ease: 'outBack' },
    h2: { span: 0.85, ease: 'outBack' },
    k1: { span: 0.85, ease: 'outBack' },
    k2: { span: 0.85, ease: 'outBack' },
  },
}));
