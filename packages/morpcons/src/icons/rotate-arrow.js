/** @mc-source  Rotate Arrow: ccw ↔ cw — the ring swings the other way while the old head folds in and the new one unfolds. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly, polar } from '../shapes.js';

const R = 8;
// open arrowhead with its tip at `p`, pointing along `deg`
const head = ([x, y], deg, s) => {
  const r = (deg * Math.PI) / 180;
  const bx = x - Math.cos(r) * s, by = y - Math.sin(r) * s;
  const nx = -Math.sin(r) * s, ny = Math.cos(r) * s;
  return poly([bx + nx, by + ny], [x, y], [bx - nx, by - ny]);
};
// ring open at the top; clockwise head on its left end, counterclockwise head on its right end
const cwHead = (s) => head(polar(12, 12, R, 240), 330, s);
const ccwHead = (s) => head(polar(12, 12, R, -60), -150, s);

export default registerMorpCon(defineMorpCon({
  name: 'rotate-arrow',
  title: 'Rotate Arrow',
  category: 'pointers',
  tier: 'paid',
  tags: ['rotate', 'clockwise', 'counterclockwise', 'turn', 'spin', 'orientation'],
  states: ['ccw', 'cw'],
  duration: 520,
  parts: {
    ring: { d: arc(12, 12, R, -60, 240), ccw: { rotate: -30 }, cw: { rotate: 30 } },
    headCcw: { d: ccwHead(3), ccw: { rotate: -30 }, cw: { rotate: 30, d: ccwHead(0.6), opacity: 0 } },
    headCw: { d: cwHead(0.6), opacity: 0, ccw: { rotate: -30 }, cw: { rotate: 30, d: cwHead(3), opacity: 1 } },
  },
  transitions: {
    'ccw>cw': {
      ring: { ease: 'outBack' },
      headCcw: { span: 0.35, ease: 'in' },
      headCw: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'cw>ccw': {
      ring: { ease: 'outBack' },
      headCw: { span: 0.35, ease: 'in' },
      headCcw: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
