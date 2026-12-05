/** @mc-source  Freezing: idle ↔ freezing — the smile clenches into a chattering zigzag, icicles drip from the chin and the face shivers. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
// Seven-point mouth: a gentle smile arc ↔ a chattering zigzag.
const smile = Array.from({ length: 7 }, (_, i) => {
  const a = Math.PI * (0.18 + (0.64 * i) / 6);
  return [r2(12 - 4.2 * Math.cos(a)), r2(11.2 + 4 * Math.sin(a))];
});
const zig = Array.from({ length: 7 }, (_, i) => [8 + (8 * i) / 6, i % 2 ? 13.4 : 15]);
// Two icicles hanging from the chin of a head (12, 10.5, r 8.5).
const icicle = (x, s) => poly([x - 1.4, 18], [x, 18 + 3.8 * s], [x + 1.4, 18]);
const shiver = (t) => 0.25 * Math.sin(t / 20);

export default registerMorpCon(defineMorpCon({
  name: 'face-cold',
  title: 'Freezing',
  category: 'faces',
  tier: 'paid',
  tags: ['cold', 'freezing', 'frozen', 'chilly', 'winter', 'emoji'],
  states: ['idle', 'freezing'],
  duration: 560,
  parts: {
    head: { d: circle(12, 10.5, 8.5) },
    eyeL: { d: dot(9, 8.5), fill: 1 },
    eyeR: { d: dot(15, 8.5), fill: 1 },
    mouth: { d: poly(...smile), freezing: { d: poly(...zig) } },
    iceL: { d: icicle(9.4, 0), opacity: 0, freezing: { d: icicle(9.4, 1), opacity: 1 } },
    iceR: { d: icicle(14.6, 0), opacity: 0, freezing: { d: icicle(14.6, 0.75), opacity: 1 } },
  },
  loops: {
    freezing: (t) => {
      const x = shiver(t);
      return { head: { x }, eyeL: { x }, eyeR: { x }, mouth: { x }, iceL: { x }, iceR: { x } };
    },
  },
  transitions: {
    'idle>freezing': { mouth: { span: 0.5 }, iceL: { delay: 0.35, span: 0.65, ease: 'out' }, iceR: { delay: 0.45, span: 0.55, ease: 'out' } },
    'freezing>idle': { iceL: { span: 0.4 }, iceR: { span: 0.4 }, mouth: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
