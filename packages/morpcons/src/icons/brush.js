/** @mc-source  Brush idle ↔ painting — the brush tilts up, dips its loaded tip and lays down a wavy stroke, then keeps dabbing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// The brush is drawn upright around x = 12 (handle on top, tip at y = 22),
// then every point is rotated/scaled/moved into place per state, so both
// states share one path template and the stroke width never scales.
const handle = line(12, 2, 12, 9.5);
const ferrule = rect(9, 9.5, 6, 4, 1);
const bristles = 'M 9 13.5 C 9 17 10 19.5 12 22 C 14 19.5 15 17 15 13.5';

const r3 = (n) => Math.round(n * 1000) / 1000;
function place(d, deg, k, [cx, cy]) {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  let i = 0;
  let px = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (m) => {
    const n = Number(m);
    if (i++ % 2 === 0) { px = n; return '\u0000'; }
    const dx = (px - 12) * k;
    const dy = (n - 12) * k;
    return `${r3(cx + dx * c - dy * s)} ${r3(cy + dx * s + dy * c)}`;
  }).replace(/\u0000 /g, '');
}

const IDLE = [45, 1, [12, 12]];
const PAINT = [35, 0.8, [15.1, 11.2]];
const pose = (d) => ({ d: place(d, ...IDLE), painting: { d: place(d, ...PAINT) } });
const TIP = [10.5, 17.75];

export default registerMorpCon(defineMorpCon({
  name: 'brush',
  title: 'Brush',
  category: 'creative',
  tier: 'paid',
  tags: ['brush', 'paint', 'paintbrush', 'draw', 'art', 'color', 'painting', 'stroke'],
  states: ['idle', 'painting'],
  duration: 600,
  parts: {
    handle: { ...pose(handle), origin: TIP },
    ferrule: { ...pose(ferrule), origin: TIP },
    bristles: { ...pose(bristles), origin: TIP, painting: { d: place(bristles, ...PAINT), fill: 1 } },
    paint: { d: 'M 2.5 19.5 C 4 16.5 5.5 16.5 6.5 18.5 C 7.5 20.5 9.5 20.5 10.5 18.5', draw: 0, painting: { draw: 1 } },
  },
  loops: {
    painting: (t) => {
      const r = 4 * Math.sin(t / 180);
      return { handle: { rotate: r }, ferrule: { rotate: r }, bristles: { rotate: r } };
    },
  },
  timing: {
    handle: { ease: 'inOut', span: 0.6 },
    ferrule: { ease: 'inOut', span: 0.6 },
    bristles: { ease: 'inOut', span: 0.6 },
    paint: { delay: 0.45, span: 0.55, ease: 'out' },
  },
  transitions: {
    'painting>idle': {
      paint: { span: 0.4 },
      handle: { delay: 0.2, span: 0.8, ease: 'outBack' },
      ferrule: { delay: 0.2, span: 0.8, ease: 'outBack' },
      bristles: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
