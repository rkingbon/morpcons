/** @mc-source  Grimace: idle ↔ grimace — the smile stretches into a wide toothy box and the teeth snap in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
// Four-edge mouth: the smile is the box squashed flat (top and bottom edges on the same curve).
const box = (l, t, r, b, sag) =>
  `M ${l} ${t} C ${l + 2} ${t + sag} ${r - 2} ${t + sag} ${r} ${t} C ${r} ${t} ${r} ${b} ${r} ${b} ` +
  `C ${r - 2} ${b + sag} ${l + 2} ${b + sag} ${l} ${b} C ${l} ${b} ${l} ${t} ${l} ${t} Z`;
const teeth = `${line(10.4, 13.5, 10.4, 17.5)} ${line(13.6, 13.5, 13.6, 17.5)}`;

export default registerMorpCon(defineMorpCon({
  name: 'face-grimace',
  title: 'Grimace',
  category: 'faces',
  tier: 'paid',
  tags: ['grimace', 'awkward', 'yikes', 'cringe', 'oops', 'emoji'],
  states: ['idle', 'grimace'],
  duration: 480,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1, grimace: { d: dot(8.8, 9) } },
    eyeR: { d: dot(15, 9.5), fill: 1, grimace: { d: dot(15.2, 9) } },
    mouth: { d: box(8, 14, 16, 14, 3), grimace: { d: box(7, 13.5, 17, 17.5, 0) } },
    teeth: { d: teeth, draw: 0, grimace: { draw: 1 } },
  },
  transitions: {
    'idle>grimace': { mouth: { span: 0.55, ease: 'outBack' }, eyeL: { span: 0.5 }, eyeR: { span: 0.5 }, teeth: { delay: 0.5, span: 0.5, ease: 'out' } },
    'grimace>idle': { teeth: { span: 0.35 }, mouth: { delay: 0.25, span: 0.75, ease: 'outBack' }, eyeL: { delay: 0.25, span: 0.6 }, eyeR: { delay: 0.25, span: 0.6 } },
  },
}));
