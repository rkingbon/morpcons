/** @mc-source  Call Quality: poor ↔ good — the signal bars beside the handset rise one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const PHONE =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';
const fmt = (n) => String(Math.round(n * 1000) / 1000);
// the phone handset scaled by s and moved by (dx, dy); arc radii scale too
const handset = (s, dx, dy) =>
  PHONE.replace(/([MLA])([^MLAZ]+)/g, (_, c, a) => {
    const n = a.trim().split(/\s+/).map(Number);
    const v = c === 'A' ? [n[0] * s, n[1] * s, n[2], n[3], n[4], n[5] * s + dx, n[6] * s + dy] : [n[0] * s + dx, n[1] * s + dy];
    return `${c} ${v.map(fmt).join(' ')} `;
  }).trim();

const bars = [[13.5, 2.5], [17.25, 5], [21, 7.5]];

const parts = {};
bars.forEach(([x, h], i) => {
  parts[`bar${i}`] = { d: line(x, 10, x, i === 0 ? 10 - h : 10), good: { d: line(x, 10, x, 10 - h) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'call-quality',
  title: 'Call Quality',
  category: 'messaging',
  tier: 'paid',
  tags: ['call quality', 'connection', 'network', 'signal', 'audio quality', 'hd voice'],
  states: ['poor', 'good'],
  duration: 600,
  parts: {
    handset: { d: handset(0.6, 0.8, 9) },
    ...parts,
  },
  transitions: {
    'poor>good': {
      bar1: { delay: 0.1, span: 0.6, ease: 'outBack' },
      bar2: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'good>poor': {
      bar2: { span: 0.55 },
      bar1: { delay: 0.25, span: 0.55 },
      handset: { delay: 0.3, span: 0.7, shake: 1 },
    },
  },
}));
