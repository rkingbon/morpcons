/** @mc-source  Thinking: idle ↔ thinking — a hand rises to the chin, one brow lifts and the eyes look up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
// Fist under the chin with the index finger resting along the jaw; a mask cuts the face where it overlaps.
const hand = blob([[5, 22, 0], [5, 18.6], [6.6, 16.4], [9.5, 15.9], [13.6, 15.6], [14.2, 16.9], [11.4, 17.7, 0], [11.6, 19.6], [10, 21.2], [9.6, 22, 0]], { closed: false });
const down = { y: 6, opacity: 0 };
const up = { y: 0, opacity: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'face-thinking',
  title: 'Thinking',
  category: 'faces',
  tier: 'free',
  tags: ['thinking', 'hmm', 'pondering', 'considering', 'idea', 'emoji'],
  states: ['idle', 'thinking'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: hand, fill: 1, maskWidth: 2.6, ...down, thinking: up },
    head: { d: circle(12, 11, 8.5), mask: 'gap' },
    eyeL: { d: dot(9, 9.5), fill: 1, thinking: { d: dot(9.6, 9) } },
    eyeR: { d: dot(15, 9.5), fill: 1, thinking: { d: dot(15.6, 9) } },
    brow: { d: line(14, 7, 16.5, 7), opacity: 0, thinking: { d: line(14, 6.4, 16.2, 5.8), opacity: 1 } },
    mouth: { d: lens(12, 13, 3.5, -1.8, 1.8, 0.3), mask: 'gap', thinking: { d: lens(13.6, 12.6, 1.8, 0.1, -0.1, 0.3) } },
    hand: { d: hand, ...down, thinking: up },
  },
  transitions: {
    'idle>thinking': {
      hand: { span: 0.6, ease: 'outBack' }, gap: { span: 0.6, ease: 'outBack' },
      eyeL: { delay: 0.3, span: 0.6 }, eyeR: { delay: 0.3, span: 0.6 },
      brow: { delay: 0.4, span: 0.6, ease: 'outBack' },
      mouth: { delay: 0.2, span: 0.6 },
    },
    'thinking>idle': { brow: { span: 0.4 }, eyeL: { span: 0.5 }, eyeR: { span: 0.5 }, hand: { delay: 0.2, span: 0.6, ease: 'in' }, gap: { delay: 0.2, span: 0.6, ease: 'in' }, mouth: { delay: 0.3, span: 0.7 } },
  },
}));
