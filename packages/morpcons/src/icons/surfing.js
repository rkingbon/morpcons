/** @mc-source  Surfing: idle ↔ riding — the board stands in the sand, then lies down on a curling wave and rides it with spray. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

// surfboard along x = 12 from y0 (nose) to y1 (flat tail), half-width w
const board = (y0, y1, w) => {
  const L = y1 - y0;
  return `M 12 ${y0} C ${12 + w * 1.1} ${y0 + 0.28 * L} ${12 + w} ${y1 - 0.18 * L} ${12 + w * 0.55} ${y1} L ${12 - w * 0.55} ${y1} C ${12 - w} ${y1 - 0.18 * L} ${12 - w * 1.1} ${y0 + 0.28 * L} 12 ${y0} Z`;
};
const stringer = (y0, y1) => `M 12 ${y0} L 12 ${y1}`;
// sand line (idle) becomes a wave with a curl at its right end (same command structure)
const sand = 'M 4 20.5 C 8 20.5 12 20.5 14 20.5 C 16 20.5 18 20.5 20 20.5 C 20 20.5 20 20.5 20 20.5';
const wave = 'M 2 20.5 C 7 20.5 11 20 13.5 17.5 C 16 15 20.5 14.5 20.5 11.5 C 20.5 9.3 17.8 9.3 17.6 11.3';
const BOARD = ['board', 'str'];
const idle = { origin: [12, 10.5] };
const ride = { origin: [12, 9], rotate: 64, x: -2.5, y: -0.5 };
const SPRAY = ['s1', 's2', 's3'];

export default registerMorpCon(defineMorpCon({
  name: 'surfing',
  title: 'Surfing',
  category: 'fitness',
  tier: 'paid',
  tags: ['surf', 'surfboard', 'wave', 'beach', 'ocean'],
  states: ['idle', 'riding'],
  duration: 620,
  parts: {
    wave: { d: sand, riding: { d: wave } },
    board: { d: board(2.5, 18.5, 3.8), ...idle, riding: { ...ride, d: board(2.5, 15.5, 3) } },
    str: { d: stringer(6, 15), ...idle, riding: { ...ride, d: stringer(6, 12), opacity: 0 } },
    s1: { d: circle(18, 5.5, 0.05), fill: 1, opacity: 0, riding: { opacity: 1 } },
    s2: { d: circle(21.5, 7, 0.05), fill: 1, opacity: 0, riding: { opacity: 1 } },
    s3: { d: circle(4, 16, 0.05), fill: 1, opacity: 0, riding: { opacity: 1 } },
  },
  loops: {
    riding: (t) => ({
      board: { y: 0.7 * Math.sin(t / 300) },
      str: { y: 0.7 * Math.sin(t / 300) },
    }),
  },
  transitions: {
    'idle>riding': {
      wave: { delay: 0.1, span: 0.7, ease: 'out' },
      ...Object.fromEntries(BOARD.map((k) => [k, { span: 0.8, ease: 'outBack' }])),
      s1: { delay: 0.6, span: 0.4 }, s2: { delay: 0.7, span: 0.3 }, s3: { delay: 0.65, span: 0.35 },
    },
    'riding>idle': {
      ...Object.fromEntries(SPRAY.map((k) => [k, { span: 0.3 }])),
      wave: { delay: 0.2, span: 0.8, ease: 'inOut' },
      ...Object.fromEntries(BOARD.map((k) => [k, { span: 0.8, ease: 'outBack' }])),
    },
  },
}));
