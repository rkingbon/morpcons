/** @mc-source  Route idle ↔ navigating — the start point fills and a marker keeps travelling the S-curve. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const path = 'M 9 19 L 17.5 19 A 3.5 3.5 0 0 0 17.5 12 L 6.5 12 A 3.5 3.5 0 0 1 6.5 5 L 15 5';

// Point at distance s along `path` (for the travelling marker loop).
const R = 3.5;
const ARC = Math.PI * R;
const SEGS = [8.5, ARC, 11, ARC, 8.5];
const TOTAL = SEGS.reduce((a, b) => a + b, 0);
function at(s) {
  if (s < 8.5) return [9 + s, 19];
  s -= 8.5;
  if (s < ARC) {
    const a = Math.PI / 2 - s / R; // 90° → -90° via the right side
    return [17.5 + R * Math.cos(a), 15.5 + R * Math.sin(a)];
  }
  s -= ARC;
  if (s < 11) return [17.5 - s, 12];
  s -= 11;
  if (s < ARC) {
    const a = Math.PI / 2 + s / R; // 90° → 270° via the left side
    return [6.5 + R * Math.cos(a), 8.5 + R * Math.sin(a)];
  }
  s -= ARC;
  return [6.5 + Math.min(s, 8.5), 5];
}

export default registerMorpCon(defineMorpCon({
  name: 'route',
  title: 'Route',
  category: 'navigation',
  tier: 'paid',
  tags: ['route', 'directions', 'path', 'navigation', 'trip', 'journey', 'waypoints', 'navigating'],
  states: ['idle', 'navigating'],
  duration: 480,
  parts: {
    start: { d: circle(6, 19, 3), origin: [6, 19], navigating: { fill: 1 } },
    end: { d: circle(18, 5, 3), origin: [18, 5] },
    path: { d: path },
    marker: { d: circle(9, 19, 1), origin: [9, 19], fill: 1, scale: 0, opacity: 0, navigating: { scale: 1, opacity: 1 } },
  },
  loops: {
    navigating: (t) => {
      const p = (t % 2400) / 2400;
      const [x, y] = at(p * TOTAL);
      const fade = Math.min(1, p * 12, (1 - p) * 12);
      return { marker: { x: x - 9, y: y - 19, opacity: fade } };
    },
  },
  transitions: {
    'idle>navigating': { start: { pop: 0.2, span: 0.6, ease: 'out' }, marker: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'navigating>idle': { marker: { span: 0.4 }, start: { span: 0.6 } },
  },
}));
