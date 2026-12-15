/** @mc-source  Inspect: idle ↔ inspecting — the pointer moves onto the dashed element, whose outline closes into a solid box and a size tag slides out under it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, rect } from '../shapes.js';

const f = (n) => String(Math.round(n * 1000) / 1000);

// Dense points around a rounded rectangle, clockwise from the top-left straight edge.
function roundRectPts(x, y, w, h, r) {
  const pts = [];
  const corners = [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]];
  for (const [cx, cy, a0] of corners) {
    for (let i = 0; i <= 8; i++) {
      const a = ((a0 + (i * 90) / 8) * Math.PI) / 180;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
  }
  pts.push(pts[0]);
  return pts;
}

// Cut a sampled outline into `n` dashes; `gap` is the empty share of each dash slot.
function dashes(pts, n, gap, m = 5) {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = cum[cum.length - 1];
  const at = (s) => {
    s = ((s % L) + L) % L;
    let i = 1;
    while (i < cum.length - 1 && cum[i] < s) i++;
    const t = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
  };
  let d = '';
  for (let i = 0; i < n; i++) {
    const s0 = ((i + gap / 2) / n) * L;
    const s1 = ((i + 1 - gap / 2) / n) * L;
    for (let j = 0; j < m; j++) {
      const [px, py] = at(s0 + ((s1 - s0) * j) / (m - 1));
      d += `${j ? ' L' : ' M'} ${f(px)} ${f(py)}`;
    }
  }
  return d.trim();
}

const S = 0.56;
const ptr = (x, y) => polygon([x, y], [x + 16 * S, y + 6.5 * S], [x + 9.5 * S, y + 9.5 * S], [x + 6.5 * S, y + 16 * S]);
const boxPts = roundRectPts(3, 3, 13, 11, 2);

export default registerMorpCon(defineMorpCon({
  name: 'inspect',
  title: 'Inspect',
  category: 'cursors',
  tier: 'paid',
  tags: ['inspect', 'devtools', 'element', 'picker', 'select', 'debug'],
  states: ['idle', 'inspecting'],
  duration: 540,
  parts: {
    gap: { role: 'mask', d: ptr(12.5, 11), maskWidth: 2, inspecting: { d: ptr(11, 9.5) } },
    box: { d: dashes(boxPts, 12, 0.45), mask: 'gap', inspecting: { d: dashes(boxPts, 12, 0) } },
    tag: { d: rect(3, 17.5, 4, 3, 1.5), fill: 1, opacity: 0, inspecting: { d: rect(3, 17.5, 7, 3, 1.5), opacity: 1 } },
    pointer: { d: ptr(12.5, 11), fill: 1, inspecting: { d: ptr(11, 9.5) } },
  },
  transitions: {
    'idle>inspecting': {
      pointer: { span: 0.5, ease: 'inOut' },
      gap: { span: 0.5, ease: 'inOut' },
      box: { delay: 0.35, span: 0.65, ease: 'out' },
      tag: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'inspecting>idle': {
      tag: { span: 0.4 },
      box: { delay: 0.1, span: 0.6 },
      pointer: { delay: 0.3, span: 0.7, ease: 'inOut' },
      gap: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
