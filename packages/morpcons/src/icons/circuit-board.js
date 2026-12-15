/** @mc-source  Circuit Board: idle ↔ powered — current pulses run along both traces and the solder pads fill as they arrive. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

// Each trace as a list of points; pulses ride along them in the powered loop.
const traceA = [[17, 3], [17, 8], [12, 8]];
const traceB = [[7, 21], [7, 16], [12, 16]];

const along = (pts, p) => {
  const segs = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    segs.push(l);
    total += l;
  }
  let d = p * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const k = Math.min(1, d / segs[i]);
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};
// Pulse dots sit at the middle of their trace; the loop offsets them along it.
const midA = along(traceA, 0.5);
const midB = along(traceB, 0.5);
const offset = (pts, mid, p) => {
  const [x, y] = along(pts, p);
  return { x: x - mid[0], y: y - mid[1], opacity: Math.sin(Math.PI * p) };
};

export default registerMorpCon(defineMorpCon({
  name: 'circuit-board',
  title: 'Circuit Board',
  category: 'hardware',
  tier: 'paid',
  tags: ['circuit', 'pcb', 'board', 'electronics', 'hardware', 'motherboard'],
  states: ['idle', 'powered'],
  duration: 560,
  parts: {
    board: { d: rect(3, 3, 18, 18, 2.5) },
    traceA: { d: poly(...traceA) },
    traceB: { d: poly(...traceB) },
    padA: { d: circle(10, 8, 2), powered: { fill: 1 } },
    padB: { d: circle(14, 16, 2), powered: { fill: 1 } },
    pulseA: { d: circle(midA[0], midA[1], 0.9), fill: 1, opacity: 0, powered: { opacity: 1 } },
    pulseB: { d: circle(midB[0], midB[1], 0.9), fill: 1, opacity: 0, powered: { opacity: 1 } },
  },
  transitions: {
    'idle>powered': {
      board: { pop: 0.04 },
      pulseA: { span: 0.4, ease: 'out' },
      pulseB: { delay: 0.15, span: 0.4, ease: 'out' },
      padA: { delay: 0.4, span: 0.5, ease: 'outBack' },
      padB: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'powered>idle': { pulseA: { span: 0.35 }, pulseB: { span: 0.35 }, padA: { delay: 0.2, span: 0.6 }, padB: { delay: 0.3, span: 0.6 } },
  },
  loops: {
    powered: (t) => {
      const p = (t / 1100) % 1;
      const q = (t / 1100 + 0.5) % 1;
      return { pulseA: offset(traceA, midA, p), pulseB: offset(traceB, midB, q) };
    },
  },
}));
