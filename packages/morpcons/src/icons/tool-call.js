/** @mc-source  Tool Call: idle → calling → done — a large wrench turns a quarter and rocks while the call runs, then shrinks away as a check draws in its place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// Drawn horizontally around the icon centre (jaw opening right, handle left),
// then rotated onto the diagonal so the quarter turn stays inside the box.
const H = [15.5, 12];
const [hx, hy] = H;
const R = 5;
const s = 1.75; // half the jaw opening
const w = 1.5; // half the handle width
const L = 11; // handle length to the end cap centre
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
  name: 'tool-call',
  title: 'Tool Call',
  category: 'ai',
  tier: 'paid',
  tags: ['tool call', 'function', 'tool use', 'agent', 'action', 'plugin'],
  states: ['idle', 'calling', 'done'],
  revert: { done: 1600 },
  duration: 520,
  parts: {
    wrench: { d: wrench, rotate: -45, calling: { rotate: 45 }, done: { rotate: 45, scale: 0.4, opacity: 0 } },
    check: { d: poly([5, 12.5], [9.5, 17], [19, 7.5]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    calling: (t) => ({ wrench: { rotate: 10 * Math.sin((t / 700) * Math.PI * 2) } }),
  },
  transitions: {
    'idle>calling': { wrench: { span: 0.9, ease: 'outBack' } },
    'calling>done': {
      wrench: { span: 0.45, ease: 'in' },
      check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.08 },
    },
    'done>idle': {
      check: { span: 0.4, ease: 'in' },
      wrench: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'calling>idle': { wrench: { span: 0.8, ease: 'inOut' } },
  },
}));
