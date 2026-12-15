/** @mc-source  Focus Ring: unfocused ↔ focused — a loose dashed outline tightens around the button and closes into a solid ring. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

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
function dashes(pts, n, gap, m = 5, shift = 0) {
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
    const s0 = ((i + shift + gap / 2) / n) * L;
    const s1 = ((i + shift + 1 - gap / 2) / n) * L;
    for (let j = 0; j < m; j++) {
      const [px, py] = at(s0 + ((s1 - s0) * j) / (m - 1));
      d += `${j ? ' L' : ' M'} ${f(px)} ${f(py)}`;
    }
  }
  return d.trim();
}

export default registerMorpCon(defineMorpCon({
  name: 'focus-ring',
  title: 'Focus Ring',
  category: 'cursors',
  tier: 'paid',
  tags: ['focus', 'keyboard', 'ring', 'outline', 'accessible', 'active'],
  states: ['unfocused', 'focused'],
  duration: 520,
  parts: {
    ring: {
      d: dashes(roundRectPts(2.5, 4, 19, 16, 4.5), 12, 0.5, 6),
      focused: { d: dashes(roundRectPts(3.5, 5.5, 17, 13, 4), 12, 0, 6) },
    },
    button: { d: rect(7, 9, 10, 6, 2) },
  },
  transitions: {
    'unfocused>focused': { ring: { ease: 'out', pop: 0.04 }, button: { pop: -0.04 } },
    'focused>unfocused': { ring: { ease: 'inOut' } },
  },
}));
