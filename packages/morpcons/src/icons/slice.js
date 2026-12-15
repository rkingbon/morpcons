/** @mc-source  Slice: whole ↔ sliced — a knife line flashes across the disc and its two halves spring apart along the cut. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, polar } from '../shapes.js';

// Each half is a 180° arc closed by a cubic. Whole: the cubic bulges along the other half's arc (so the
// two halves draw one disc). Sliced: the cubic flattens into the straight cut.
const R = 7.5;
const r3 = (n) => Math.round(n * 1000) / 1000;
function half(a0, bulge) {
  const [x0, y0] = polar(12, 12, R, a0);
  const [x1, y1] = polar(12, 12, R, a0 + 180);
  const n = [Math.cos(((a0 + 270) * Math.PI) / 180), Math.sin(((a0 + 270) * Math.PI) / 180)];
  const k = bulge ? (4 / 3) * R : 0;
  const c1 = bulge ? [x1 + n[0] * k, y1 + n[1] * k] : [x1 + (x0 - x1) / 3, y1 + (y0 - y1) / 3];
  const c2 = bulge ? [x0 + n[0] * k, y0 + n[1] * k] : [x1 + ((x0 - x1) * 2) / 3, y1 + ((y0 - y1) * 2) / 3];
  return `${arc(12, 12, R, a0, a0 + 180)} C ${r3(c1[0])} ${r3(c1[1])} ${r3(c2[0])} ${r3(c2[1])} ${r3(x0)} ${r3(y0)}`;
}

export default registerMorpCon(defineMorpCon({
  name: 'slice',
  title: 'Slice',
  category: 'creative',
  tier: 'paid',
  tags: ['slice', 'knife', 'cut', 'export'],
  states: ['whole', 'sliced'],
  duration: 560,
  parts: {
    left: { d: half(135, true), sliced: { d: half(135, false), x: -1.5, y: -1.5 } },
    right: { d: half(315, true), sliced: { d: half(315, false), x: 1.5, y: 1.5 } },
    knife: { d: line(4, 20, 20, 4), draw: 0, opacity: 0, sliced: { draw: 1 } },
  },
  transitions: {
    'whole>sliced': {
      knife: { span: 0.5, flash: 1, ease: 'out' },
      left: { delay: 0.3, span: 0.7, ease: 'outBack' },
      right: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'sliced>whole': {
      left: { span: 0.8, ease: 'inOut' },
      right: { span: 0.8, ease: 'inOut' },
    },
  },
}));
