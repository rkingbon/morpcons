/** @mc-source  River: still ↔ flowing — the banks swing into a deeper meander and current dashes slide downstream. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Centerline from top (s = 0) to bottom (s = 1).
const center = (s, amp) => [12 + amp * Math.sin(s * Math.PI * 1.8 - 0.6), 2.5 + 19 * s];
const bank = (side, amp) =>
  blob(Array.from({ length: 6 }, (_, i) => {
    const [x, y] = center(i / 5, amp);
    return [x + side * 4.4, y];
  }), { closed: false });

// A short current dash centered at s, following the centerline.
const dash = (s, amp, len = 0.06) => {
  const [x1, y1] = center(s - len, amp);
  const [x2, y2] = center(s + len, amp);
  return line(x1, y1, x2, y2);
};
const dashes = [0.18, 0.45, 0.72];
const A0 = 2.2, A1 = 2.9;

export default registerMorpCon(defineMorpCon({
  name: 'river',
  title: 'River',
  category: 'outdoors',
  tier: 'free',
  tags: ['river', 'stream', 'water', 'creek', 'flow'],
  states: ['still', 'flowing'],
  duration: 560,
  parts: {
    left: { d: bank(-1, A0), flowing: { d: bank(-1, A1) } },
    right: { d: bank(1, A0), flowing: { d: bank(1, A1) } },
    ...Object.fromEntries(dashes.map((s, i) => [`d${i}`, {
      d: dash(s, A0, 0.02), flowing: { d: dash(s, A1) },
    }])),
  },
  loops: {
    flowing: (t) => {
      const out = {};
      dashes.forEach((s, i) => {
        const p = (t / 1500) % 1; // each dash slides a third of the river, then the next takes over
        const [x0, y0] = center(s, A1);
        const [x1, y1] = center(Math.min(0.94, s + p * 0.27), A1);
        out[`d${i}`] = { x: x1 - x0, y: y1 - y0, opacity: Math.min(1, Math.sin(p * Math.PI) * 2.2) };
      });
      return out;
    },
  },
  transitions: {
    'still>flowing': {
      left: { span: 0.8, ease: 'outBack' },
      right: { delay: 0.08, span: 0.8, ease: 'outBack' },
      d0: { delay: 0.2, span: 0.6, ease: 'out' },
      d1: { delay: 0.3, span: 0.6, ease: 'out' },
      d2: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'flowing>still': {
      d0: { span: 0.5 }, d1: { span: 0.5 }, d2: { span: 0.5 },
      left: { delay: 0.1, span: 0.9 },
      right: { delay: 0.1, span: 0.9 },
    },
  },
}));
