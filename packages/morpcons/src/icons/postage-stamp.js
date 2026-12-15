/** @mc-source  Postage Stamp: idle ↔ stamped — a perforated stamp lands on the envelope corner and a wavy postmark draws across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Rectangle whose edges are scalloped by n small inward bites per side (perforations).
function perf(x, y, w, h, nx, ny) {
  const r = 0.55;
  let d = `M ${f(x)} ${f(y)}`;
  const edge = (x0, y0, x1, y1, n) => {
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1);
      const cx = x0 + (x1 - x0) * t;
      const cy = y0 + (y1 - y0) * t;
      const ux = ((x1 - x0) / Math.hypot(x1 - x0, y1 - y0)) * r;
      const uy = ((y1 - y0) / Math.hypot(x1 - x0, y1 - y0)) * r;
      d += ` L ${f(cx - ux)} ${f(cy - uy)} A ${r} ${r} 0 0 0 ${f(cx + ux)} ${f(cy + uy)}`;
    }
    d += ` L ${f(x1)} ${f(y1)}`;
  };
  edge(x, y, x + w, y, nx);
  edge(x + w, y, x + w, y + h, ny);
  edge(x + w, y + h, x, y + h, nx);
  edge(x, y + h, x, y, ny);
  return d + ' Z';
}
const wave = (y) => `M 6 ${y} C 8 ${y - 1.3} 10 ${y + 1.3} 12 ${y} C 14 ${y - 1.3} 16 ${y + 1.3} 17 ${y}`;
const S = [17, 10];

export default registerMorpCon(defineMorpCon({
  name: 'postage-stamp',
  title: 'Postage Stamp',
  category: 'inbox',
  tier: 'paid',
  tags: ['stamp', 'postage', 'post', 'letter', 'mail', 'postal'],
  states: ['idle', 'stamped'],
  duration: 720,
  parts: {
    env: { d: rect(2, 5, 20, 14, 2) },
    a1: { d: line(6, 14.5, 12, 14.5) },
    a2: { d: line(6, 16.5, 10, 16.5) },
    stamp: { d: perf(14.5, 7.5, 5, 5.5, 2, 2), origin: S, opacity: 0, scale: 1.7, rotate: -20, stamped: { opacity: 1, scale: 1, rotate: 0 } },
    w1: { d: wave(8.8), draw: 0, stamped: { draw: 1 } },
    w2: { d: wave(11.4), draw: 0, stamped: { draw: 1 } },
  },
  transitions: {
    'idle>stamped': {
      stamp: { span: 0.5, ease: 'outBack' },
      env: { delay: 0.35, span: 0.3, pop: 0.03 },
      w1: { delay: 0.5, span: 0.4, ease: 'out' },
      w2: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'stamped>idle': {
      w1: { span: 0.35 },
      w2: { span: 0.35 },
      stamp: { delay: 0.3, span: 0.6, ease: 'in' },
    },
  },
}));
