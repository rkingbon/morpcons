/** @mc-source  Peeking: hidden → peeking — two hands cover the eyes, then the right hand slides down and an eye peeks out over it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const handL = rect(4.5, 6.5, 6, 9, 3);
const handR = (y) => rect(13.5, y, 6, 9, 3);
const hands = (y) => `${handL} ${handR(y)}`;

export default registerMorpCon(defineMorpCon({
  name: 'face-peek',
  title: 'Peeking',
  category: 'faces',
  tier: 'paid',
  tags: ['peek', 'peeking', 'shy', 'hide', 'spoiler', 'emoji'],
  states: ['hidden', 'peeking'],
  duration: 560,
  parts: {
    cut: { role: 'mask', d: hands(6.5), fill: 1, peeking: { d: hands(10.5) } },
    head: { d: circle(12, 12, 9), mask: 'cut' },
    eyeR: { d: lens(16.5, 8.4, 0.7, 0.7, 0.7), fill: 1, mask: 'cut' },
    mouth: { d: lens(12, 18, 1.6, -0.5, 0.5, 0.3), mask: 'cut' },
    handL: { d: handL },
    handR: { d: handR(6.5), peeking: { d: handR(10.5) } },
    fingerL: { d: line(7.5, 6.5, 7.5, 9.5) },
    fingerR: { d: line(16.5, 6.5, 16.5, 9.5), peeking: { d: line(16.5, 10.5, 16.5, 13.5) } },
  },
  transitions: {
    'hidden>peeking': { cut: { span: 0.6, ease: 'outBack' }, handR: { span: 0.6, ease: 'outBack' }, fingerR: { span: 0.6, ease: 'outBack' } },
    'peeking>hidden': { cut: { span: 0.5, ease: 'in' }, handR: { span: 0.5, ease: 'in' }, fingerR: { span: 0.5, ease: 'in' } },
  },
}));
