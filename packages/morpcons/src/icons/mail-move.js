/** @mc-source  Move Email: idle ↔ moved — the envelope tilts and drops into the open folder below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Masks live in a part's own coordinate space, so masked parts move by morphing `d`
// (translate dx/dy, scale s and rotate r° about o) instead of by transforms.
const tf = (d, dx, dy, s = 1, r = 0, o = [12, 12]) => {
  const c = Math.cos((r * Math.PI) / 180);
  const n = Math.sin((r * Math.PI) / 180);
  return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => {
    const x = (a - o[0]) * s;
    const y = (b - o[1]) * s;
    return `${f(o[0] + x * c - y * n + dx)} ${f(o[1] + x * n + y * c + dy)}`;
  });
};

const FRONT = polygon([2, 20.5], [5, 14], [22, 14], [19, 20.5]);
const BODY = rect(7.5, 2.5, 9, 6, 1.2);
const FLAP = poly([7.5, 3.7], [12, 6.3], [16.5, 3.7]);
const drop = (d) => ({ d, mask: 'front', moved: { d: tf(d, 0.5, 6.5, 1, 12, [12, 5.5]) } });

export default registerMorpCon(defineMorpCon({
  name: 'mail-move',
  title: 'Move Email',
  category: 'inbox',
  tier: 'paid',
  tags: ['move email', 'move to folder', 'file', 'organize', 'folder', 'archive'],
  states: ['idle', 'moved'],
  duration: 680,
  parts: {
    front: { role: 'mask', d: FRONT, fill: 1, maskWidth: 2.4 },
    back: { d: 'M 2 20.5 L 2 11 A 1 1 0 0 1 3 10 L 7.5 10 L 9 12 L 19 12 A 1 1 0 0 1 20 13 L 20 14' },
    lip: { d: FRONT },
    body: drop(BODY),
    flap: drop(FLAP),
  },
  transitions: {
    'idle>moved': {
      body: { span: 0.85, ease: 'in' },
      flap: { span: 0.85, ease: 'in' },
      lip: { delay: 0.8, span: 0.2, hop: -0.6 },
    },
    'moved>idle': {
      body: { span: 0.7, ease: 'outBack' },
      flap: { span: 0.7, ease: 'outBack' },
    },
  },
}));
