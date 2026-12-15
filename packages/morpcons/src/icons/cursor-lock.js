/** @mc-source  Pointer Lock: free ↔ locked — the padlock at the corner snaps shut, the dashed frame closes into a solid one and the pointer settles in the middle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, rect } from '../shapes.js';

const f = (n) => String(Math.round(n * 1000) / 1000);

// Rounded frame with its lower-right corner left open for the padlock.
function framePts(R = 3) {
  const pts = [[18, 7.5]];
  const arc = (cx, cy, a0, a1) => {
    for (let i = 0; i <= 8; i++) {
      const a = ((a0 + ((a1 - a0) * i) / 8) * Math.PI) / 180;
      pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
    }
  };
  arc(18 - R, 3 + R, 0, -90);
  arc(3 + R, 3 + R, -90, -180);
  arc(3 + R, 18 - R, 180, 90);
  pts.push([10, 18]);
  return pts;
}

// Cut a sampled path into `n` dashes; `gap` is the empty share of each dash slot.
function dashes(pts, n, gap, m = 5) {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = cum[cum.length - 1];
  const at = (s) => {
    let i = 1;
    while (i < cum.length - 1 && cum[i] < s) i++;
    const t = Math.max(0, Math.min(1, (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1)));
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
  };
  // open path: first and last dash keep their outer ends on the path ends
  const slot = L / (n - gap);
  let d = '';
  for (let i = 0; i < n; i++) {
    const s0 = i * slot;
    const s1 = s0 + slot * (1 - gap);
    for (let j = 0; j < m; j++) {
      const [px, py] = at(s0 + ((s1 - s0) * j) / (m - 1));
      d += `${j ? ' L' : ' M'} ${f(px)} ${f(py)}`;
    }
  }
  return d.trim();
}

const S = 0.5;
const ptr = (x, y) => polygon([x, y], [x + 16 * S, y + 6.5 * S], [x + 9.5 * S, y + 9.5 * S], [x + 6.5 * S, y + 16 * S]);

export default registerMorpCon(defineMorpCon({
  name: 'cursor-lock',
  title: 'Pointer Lock',
  category: 'cursors',
  tier: 'paid',
  tags: ['pointer lock', 'lock cursor', 'game', 'capture', 'mouse', 'lock'],
  states: ['free', 'locked'],
  duration: 480,
  parts: {
    frame: { d: dashes(framePts(), 9, 0.45), locked: { d: dashes(framePts(), 9, 0) } },
    pointer: { d: ptr(5.5, 7), origin: [9, 9], locked: { d: ptr(6.5, 6.5) } },
    shackle: { d: 'M 15.5 15 L 15.5 13 A 2 2 0 0 1 19.5 13 L 19.5 15', origin: [19.5, 15], free: { rotate: 28, y: -1 } },
    body: { d: rect(14, 15, 7, 6, 1.5), origin: [17.5, 18] },
  },
  transitions: {
    'free>locked': {
      shackle: { span: 0.5, ease: 'in' },
      body: { delay: 0.45, span: 0.4, pop: 0.12 },
      frame: { delay: 0.4, span: 0.6, ease: 'out' },
      pointer: { span: 0.6, ease: 'inOut' },
    },
    'locked>free': {
      shackle: { span: 0.6, ease: 'outBack' },
      frame: { delay: 0.2, span: 0.6 },
      pointer: { delay: 0.2, span: 0.8 },
    },
  },
  loops: {
    free: (t) => {
      const p = (t / 2600) * Math.PI * 2;
      return { pointer: { x: Math.sin(p) * 0.8, y: Math.sin(p * 2) * 0.5 } };
    },
  },
}));
