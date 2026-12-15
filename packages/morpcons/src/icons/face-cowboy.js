/** @mc-source  Cowboy: idle → hat-tip — a wide-brimmed hat drops onto the head and tips forward with a grin. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const hat = 'M 2.5 8.5 C 6 10.3 18 10.3 21.5 8.5 M 7.5 9.3 L 8.3 4 C 9.8 5 14.2 5 15.7 4 L 16.5 9.3';
const head = circle(12, 14.5, 7.5);
const hatFill = `${hat} M 7.5 9.6 L 8.3 4 L 15.7 4 L 16.5 9.6 Z`;
const on = { opacity: 1, y: 0.4, rotate: -8 };

export default registerMorpCon(defineMorpCon({
  name: 'face-cowboy',
  title: 'Cowboy',
  category: 'faces',
  tier: 'paid',
  tags: ['cowboy', 'yeehaw', 'western', 'hat', 'fun', 'emoji'],
  states: ['idle', 'hat-tip'],
  duration: 620,
  parts: {
    hatCut: { role: 'mask', d: hatFill, fill: 1, origin: [12, 9], opacity: 0, y: -7, 'hat-tip': on },
    head: { d: head, mask: 'hatCut' },
    eyeL: { d: dot(9.4, 13.3), fill: 1 },
    eyeR: { d: dot(14.6, 13.3), fill: 1, 'hat-tip': { d: lens(14.6, 13.6, 1.4, 0.8, -0.2) } },
    mouth: { d: lens(12, 16.5, 3, -1.5, 1.5, 0.3), 'hat-tip': { d: lens(12, 16.3, 3.2, 0, 1.8, 0.2) } },
    hat: { d: hat, origin: [12, 9], opacity: 0, y: -7, 'hat-tip': on },
  },
  transitions: {
    'idle>hat-tip': {
      hat: { span: 0.75, ease: 'outBack' },
      hatCut: { span: 0.75, ease: 'outBack' },
      eyeR: { delay: 0.55, span: 0.4 },
      mouth: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'hat-tip>idle': { mouth: { span: 0.4 }, eyeR: { span: 0.4 }, hat: { delay: 0.15, span: 0.75, ease: 'in' }, hatCut: { delay: 0.15, span: 0.75, ease: 'in' } },
  },
}));
