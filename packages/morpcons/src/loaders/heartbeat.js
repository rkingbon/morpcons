/** @mc-source  Heartbeat: a pulse traces along an ECG line, its leading edge bright and its trail fading. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, poly } from '../shapes.js';

const PTS = [[2, 13], [7, 13], [8.5, 11], [10, 13], [11, 13], [12.5, 5], [14.5, 20], [16, 13], [17, 13], [18.5, 11.5], [20, 13], [22, 13]];
const ECG = poly(...PTS);

// Cumulative lengths so the head dot can sit exactly at a fraction of the path.
const seg = PTS.slice(1).map(([x, y], i) => Math.hypot(x - PTS[i][0], y - PTS[i][1]));
const total = seg.reduce((a, b) => a + b, 0);
function pointAt(u) {
  let d = Math.max(0, Math.min(1, u)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const f = Math.min(1, d / seg[i]);
      return [PTS[i][0] + (PTS[i + 1][0] - PTS[i][0]) * f, PTS[i][1] + (PTS[i + 1][1] - PTS[i][1]) * f];
    }
    d -= seg[i];
  }
  return PTS[PTS.length - 1];
}

// Visible window [head - len, head] clipped to the path.
function windowAt(head, len) {
  const a = Math.max(0, head - len);
  const b = Math.min(1, head);
  return b > a ? { draw: b - a, offset: a } : { draw: 0, offset: 0 };
}

const TRAIL = 0.5;

export default registerLoader(defineLoader({
  name: 'heartbeat',
  title: 'Heartbeat',
  category: 'pulse',
  tier: 'paid',
  tags: ['heartbeat', 'ecg', 'pulse', 'health', 'medical', 'monitor', 'cardio'],
  duration: 1800,
  still: 0.62,
  parts: {
    track: { d: ECG, opacity: 0.15 },
    tail: { d: ECG, opacity: 0.3 },
    body: { d: ECG, opacity: 0.6 },
    head: { d: ECG },
    dot: { d: circle(2, 13, 1), fill: 1 },
  },
  frame(p) {
    // The head sweeps past the right end far enough for the trail to leave too.
    const h = p * (1 + TRAIL);
    const [x, y] = pointAt(h);
    const dotOpacity = h <= 1 ? Math.min(1, h * 12, (1 - h) * 12) : 0;
    return {
      tail: windowAt(h, TRAIL),
      body: windowAt(h, TRAIL * 0.55),
      head: windowAt(h, TRAIL * 0.2),
      dot: { d: circle(x, y, 1), opacity: dotOpacity },
    };
  },
}));
