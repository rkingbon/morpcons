/** @mc-source  Wrench: idle ↔ turning — the open-end wrench swings around the nut in its jaw while a curved arrow traces the turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead } from '../shapes.js';

// Drawn horizontally (jaw opening to the right) around the nut centre H, then
// rotated into a diagonal with the `rotate` value so it can swing around H.
const H = [14.5, 9.5];
const [hx, hy] = H;
const R = 5;
const s = 1.75; // half the jaw opening
const w = 1.5; // half the handle width
const L = 10.5; // handle length to the end cap centre
const jx = Math.sqrt(R * R - s * s);
const hxw = Math.sqrt(R * R - w * w);
const wrench = [
  `M ${hx + jx} ${hy - s}`,
  `L ${hx + 0.8} ${hy - s}`,
  `L ${hx + 0.8} ${hy + s}`,
  `L ${hx + jx} ${hy + s}`,
  `A ${R} ${R} 0 0 1 ${hx - hxw} ${hy + w}`,
  `L ${hx - L} ${hy + w}`,
  `A ${w} ${w} 0 0 1 ${hx - L} ${hy - w}`,
  `L ${hx - hxw} ${hy - w}`,
  `A ${R} ${R} 0 0 1 ${hx + jx} ${hy - s}`,
  'Z',
].join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'wrench',
  title: 'Wrench',
  category: 'workshop',
  tier: 'free',
  tags: ['wrench', 'spanner', 'fix', 'repair', 'tool'],
  states: ['idle', 'turning'],
  duration: 520,
  parts: {
    wrench: { d: wrench, origin: H, rotate: -45, turning: { rotate: -25 } },
    turn: { d: arc(hx, hy, 8.5, 40, 100), draw: 0, turning: { draw: 1 } },
    head: { d: arcHead(hx, hy, 8.5, 100, 2.4), opacity: 0, turning: { opacity: 1 } },
  },
  loops: {
    turning: (t) => ({ wrench: { rotate: 4 * Math.sin(t / 260) } }),
  },
  transitions: {
    'idle>turning': {
      wrench: { span: 0.8, ease: 'outBack' },
      turn: { delay: 0.25, span: 0.6, ease: 'out' },
      head: { delay: 0.7, span: 0.3 },
    },
    'turning>idle': {
      turn: { span: 0.45 },
      head: { span: 0.2 },
      wrench: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
