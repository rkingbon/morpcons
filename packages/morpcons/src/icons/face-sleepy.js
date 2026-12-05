/** @mc-source  Sleepy: awake ↔ asleep — the eyes droop shut into lids and a small z drifts up from the corner. */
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
// Head sits low-left so the z has a clear corner.
const zed = poly([18, 2.5], [21.5, 2.5], [18, 6], [21.5, 6]);

export default registerMorpCon(defineMorpCon({
  name: 'face-sleepy',
  title: 'Sleepy',
  category: 'faces',
  tier: 'free',
  tags: ['sleepy', 'tired', 'asleep', 'zzz', 'bored', 'emoji'],
  states: ['awake', 'asleep'],
  duration: 600,
  parts: {
    head: { d: circle(10.5, 13.5, 8) },
    eyeL: { d: dot(7.8, 11.5), fill: 1, asleep: { d: lens(7.6, 12, 1.7, -0.9, 0.9, 0.1) } },
    eyeR: { d: dot(13.2, 11.5), fill: 1, asleep: { d: lens(13.4, 12, 1.7, -0.9, 0.9, 0.1) } },
    mouth: { d: lens(10.5, 15.8, 3, -1.6, 1.6, 0.3), asleep: { d: lens(10.5, 17, 1.6, -0.4, 0.4, 0.3) } },
    z: { d: zed, draw: 0, y: 2, x: -1, asleep: { draw: 1, y: 0, x: 0 } },
  },
  loops: {
    asleep: (t) => ({ z: { y: -0.6 * Math.sin((t / 2400) * Math.PI * 2) } }),
  },
  transitions: {
    'awake>asleep': { eyeL: { span: 0.5, ease: 'in' }, eyeR: { span: 0.5, ease: 'in' }, mouth: { delay: 0.2, span: 0.6 }, z: { delay: 0.45, span: 0.55, ease: 'out' } },
    'asleep>awake': { z: { span: 0.4 }, eyeL: { delay: 0.2, span: 0.6, ease: 'outBack' }, eyeR: { delay: 0.2, span: 0.6, ease: 'outBack' }, mouth: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
