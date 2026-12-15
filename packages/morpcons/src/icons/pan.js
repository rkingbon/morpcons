/** @mc-source  Pan: idle ↔ panning — the open hand closes into a grip and drags the canvas diagonally. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const f = (n) => String(Math.round(n * 1000) / 1000);

// Open hand (four fingers and a thumb), scaled by k about (12, 12).
function hand(k, c = 0) {
  const P = (x, y) => `${f(12 + (x - 12) * k)} ${f(12 + (y - 12) * k)}`;
  const A = (r, flags, x, y) => `A ${f(r * k)} ${f(r * k)} ${flags} ${P(x, y)}`;
  return [
    `M ${P(18, 11)} L ${P(18, 6 + c)} ${A(2, '0 0 0', 16, 4 + c)} ${A(2, '0 0 0', 14, 6 + c)}`,
    `M ${P(14, 10.5)} L ${P(14, 4 + c)} ${A(2, '0 0 0', 12, 2 + c)} ${A(2, '0 0 0', 10, 4 + c)} L ${P(10, 6 + c)}`,
    `M ${P(10, 10.5)} L ${P(10, 6 + c)} ${A(2, '0 0 0', 8, 4 + c)} ${A(2, '0 0 0', 6, 6 + c)} L ${P(6, 14)}`,
    `M ${P(18, 8 + c)} ${A(2, '0 1 1', 22, 8 + c)} L ${P(22, 14)} ${A(8, '0 0 1', 14, 22)} L ${P(12, 22)}`,
    `C ${P(9.2, 22)} ${P(7.5, 21.14)} ${P(6.01, 19.66)} L ${P(2.41, 16.06)} ${A(2, '0 0 1', 5.24, 13.24)} L ${P(7, 15)}`,
  ].join(' ');
}

export default registerMorpCon(defineMorpCon({
  name: 'pan',
  title: 'Pan',
  category: 'cursors',
  tier: 'paid',
  tags: ['pan', 'hand tool', 'move canvas', 'navigate', 'scroll', 'hand'],
  states: ['idle', 'panning'],
  duration: 520,
  parts: {
    hand: { d: hand(0.84), origin: [12, 12], panning: { d: hand(0.84, 3.5), x: 1, y: 1 } },
  },
  transitions: {
    'idle>panning': {
      hand: { span: 0.7, ease: 'outBack' },
    },
    'panning>idle': {
      hand: { ease: 'inOut' },
    },
  },
  loops: {
    panning: (t) => {
      const p = Math.sin((t / 1600) * Math.PI * 2);
      return { hand: { x: p * 0.5, y: p * 0.5 } };
    },
  },
}));
