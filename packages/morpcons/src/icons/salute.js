/** @mc-source  Salute: idle → saluting — a flat hand snaps up to the brow at the side of the face, and the face firms into a straight look. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const hand = rect(11, 6.5, 10.5, 3.6, 1.8);
const down = { opacity: 0, y: 10, rotate: 50 };
const up = { opacity: 1, y: 0, rotate: 14 };

export default registerMorpCon(defineMorpCon({
  name: 'salute',
  title: 'Salute',
  category: 'faces',
  tier: 'paid',
  tags: ['salute', 'respect', 'yes sir', 'acknowledge', 'honor', 'emoji'],
  states: ['idle', 'saluting'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: hand, fill: 1, origin: [21.5, 8.3], ...down, saluting: up },
    head: { d: circle(10.5, 13.5, 8), mask: 'cut' },
    eyeL: { d: dot(7.8, 12), fill: 1 },
    eyeR: { d: dot(13.2, 12), fill: 1, saluting: { d: lens(13.2, 12, 1.2, 0.4, 0.4) } },
    mouth: { d: lens(10.5, 16, 3, -1.4, 1.4, 0.3), saluting: { d: lens(10.5, 16.5, 2.6, -0.4, 0.4, 0.3) } },
    hand: { d: hand, origin: [21.5, 8.3], ...down, saluting: up },
    arm: { d: line(20.4, 11.2, 21, 18), origin: [21.5, 17.5], opacity: 0, y: 8, saluting: { opacity: 1, y: 0 } },
  },
  transitions: {
    'idle>saluting': {
      cut: { span: 0.55, ease: 'outBack' }, hand: { span: 0.55, ease: 'outBack' }, arm: { span: 0.55, ease: 'outBack' },
      eyeR: { delay: 0.4, span: 0.35 }, mouth: { delay: 0.4, span: 0.4 },
      head: { delay: 0.45, span: 0.3, hop: 0.6 },
    },
    'saluting>idle': { cut: { span: 0.6, ease: 'in' }, hand: { span: 0.6, ease: 'in' }, arm: { span: 0.6, ease: 'in' }, eyeR: { span: 0.4 }, mouth: { span: 0.4 } },
  },
}));
