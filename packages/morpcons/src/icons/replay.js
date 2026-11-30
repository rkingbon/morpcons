/** @mc-source  Replay: playing ↔ ended — the pause bars fold into a small play triangle and a circular arrow wraps around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly, polar, polygon } from '../shapes.js';

const R = 8.5;
const A0 = 225; // arrow tip (upper left), arc runs clockwise to the left side
const A1 = 540;

// Open arrowhead at the start of the arc, pointing counter-clockwise.
function ccwHead(cx, cy, r, deg, size = 3) {
  const [x, y] = polar(cx, cy, r, deg);
  const t = ((deg - 90) * Math.PI) / 180;
  const n = (deg * Math.PI) / 180;
  const bx = x - Math.cos(t) * size;
  const by = y - Math.sin(t) * size;
  return poly(
    [bx + Math.cos(n) * size * 0.85, by + Math.sin(n) * size * 0.85],
    [x, y],
    [bx - Math.cos(n) * size * 0.85, by - Math.sin(n) * size * 0.85],
  );
}

export default registerMorpCon(defineMorpCon({
  name: 'replay',
  title: 'Replay',
  category: 'audio-video',
  tier: 'paid',
  tags: ['replay', 'restart', 'again', 'ended', 'pause', 'media', 'video', 'loop'],
  states: ['playing', 'ended'],
  duration: 560,
  parts: {
    left: {
      d: polygon([6.5, 5], [10, 5], [10, 19], [6.5, 19]),
      fill: 1,
      ended: { d: polygon([10.2, 9], [12.6, 10.5], [12.6, 13.5], [10.2, 15]) },
    },
    right: {
      d: polygon([14, 5], [17.5, 5], [17.5, 19], [14, 19]),
      fill: 1,
      ended: { d: polygon([12.6, 10.5], [15, 12], [15, 12], [12.6, 13.5]) },
    },
    ring: { d: arc(12, 12, R, A0, A1), draw: 0, rotate: 90, ended: { draw: 1, rotate: 0 } },
    head: { d: ccwHead(12, 12, R, A0), opacity: 0, scale: 0.4, origin: polar(12, 12, R, A0), ended: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'playing>ended': {
      left: { span: 0.55 },
      right: { delay: 0.05, span: 0.55 },
      ring: { delay: 0.2, span: 0.8, ease: 'out' },
      head: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'ended>playing': {
      head: { span: 0.25 },
      ring: { span: 0.5, ease: 'in' },
      left: { delay: 0.3, span: 0.7, ease: 'outBack' },
      right: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));
