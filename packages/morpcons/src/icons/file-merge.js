/** @mc-source  Merge Files: separate ↔ merged — two small pages slide together and fuse into one taller page. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Folded-corner page with top-left (x, y), size w × h, fold size c and corner radius r.
const page = (x, y, w, h, c, r) =>
  `M ${x + w - c} ${y} L ${x + r} ${y} A ${r} ${r} 0 0 0 ${x} ${y + r} L ${x} ${y + h - r} A ${r} ${r} 0 0 0 ${x + r} ${y + h} ` +
  `L ${x + w - r} ${y + h} A ${r} ${r} 0 0 0 ${x + w} ${y + h - r} L ${x + w} ${y + c} Z`;
const fold = (x, y, w, c, k) => `M ${x + w - c} ${y} L ${x + w - c} ${y + c - k} A ${k} ${k} 0 0 0 ${x + w - c + k} ${y + c} L ${x + w} ${y + c}`;

const BIG = [5, 3, 14, 18, 5, 2];
const A = [2, 6.5, 8, 11, 3.2, 1.5];
const B = [14, 6.5, 8, 11, 3.2, 1.5];
const f = (p, k) => fold(p[0], p[1], p[2], p[4], k);

export default registerMorpCon(defineMorpCon({
  name: 'file-merge',
  title: 'Merge Files',
  category: 'documents',
  tier: 'paid',
  tags: ['merge', 'combine', 'join pdf', 'consolidate', 'pages'],
  states: ['separate', 'merged'],
  duration: 680,
  parts: {
    pageA: { d: page(...A), merged: { d: page(...BIG) } },
    foldA: { d: f(A, 1), merged: { d: f(BIG, 1.5) } },
    pageB: { d: page(...B), merged: { d: page(...BIG) } },
    foldB: { d: f(B, 1), merged: { d: f(BIG, 1.5) } },
  },
  timing: {
    pageA: { span: 0.8, ease: 'outBack' },
    foldA: { span: 0.8, ease: 'outBack' },
    pageB: { delay: 0.1, span: 0.8, ease: 'outBack' },
    foldB: { delay: 0.1, span: 0.8, ease: 'outBack' },
  },
}));
