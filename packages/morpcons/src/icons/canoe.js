/** @mc-source  Canoe: docked ↔ paddling — the paddle swings down into the water and strokes side to side as the canoe glides on the waves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const rad = (d) => (d * Math.PI) / 180;
// Hull: side view, upturned bow and stern, flat-ish gunwale.
const hull = blob([[2.5, 11, 0], [7, 16], [12, 17], [17, 16], [21.5, 11, 0], [12, 13.2, 0.8]]);
const water = blob([[3, 20.5], [6, 19.6], [9, 20.5], [12, 19.6], [15, 20.5], [18, 19.6], [21, 20.5]], { closed: false });

// Paddle from its grip (gx, gy) at angle a (0 = straight down): shaft then a lens-shaped blade.
const paddle = (gx, gy, a) => {
  const dx = Math.sin(rad(a)), dy = Math.cos(rad(a));
  const P = (t, n = 0) => [gx + dx * t - dy * n, gy + dy * t + dx * n];
  const [s1x, s1y] = P(0), [s2x, s2y] = P(9);
  return line(s1x, s1y, s2x, s2y) + ' ' + blob([[...P(9), 0], P(11.2, 1.5), [...P(14, 0), 0], P(11.2, -1.5)]);
};
const G = [10.5, 4.5];
const DOCKED = paddle(5, 9.2, 90); // stowed: lying across the gunwale
const PADDLE = paddle(G[0], G[1], -26); // in the stroke: blade down past the stern into the water

export default registerMorpCon(defineMorpCon({
  name: 'canoe',
  title: 'Canoe',
  category: 'outdoors',
  tier: 'paid',
  tags: ['canoe', 'kayak', 'paddle', 'river', 'boat'],
  states: ['docked', 'paddling'],
  duration: 620,
  parts: {
    cut: { role: 'mask', d: DOCKED, fill: 1, maskWidth: 2.4, origin: G, paddling: { d: PADDLE } },
    hull: { d: hull, mask: 'cut' },
    water: { d: water },
    paddle: { d: DOCKED, origin: G, paddling: { d: PADDLE } },
  },
  loops: {
    paddling: (t) => {
      const p = Math.sin((t / 1500) * Math.PI * 2);
      const glide = Math.sin((t / 1500) * Math.PI * 2 - 0.8) * 0.6;
      return {
        paddle: { rotate: p * 14, x: glide },
        cut: { rotate: p * 14 },
        hull: { x: glide },
        water: { x: -glide },
      };
    },
  },
  transitions: {
    'docked>paddling': {
      paddle: { span: 0.75, ease: 'outBack' },
      cut: { span: 0.75, ease: 'outBack' },
      hull: { delay: 0.5, span: 0.5, hop: 0.6 },
    },
    'paddling>docked': {
      paddle: { span: 0.8, ease: 'inOut' },
      cut: { span: 0.8, ease: 'inOut' },
    },
  },
}));
