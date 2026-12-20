/** @mc-source  Ice → Melting → Drop — the ice cube's crisp edges soften and slump, then it gathers itself into a single water drop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, resample } from '../shapes.js';

// Ice cube in isometric view: a hexagon with slightly softened corners, 14 points.
const C = [12, 12.4];
const hex = [[12, 3.8], [19.4, 8.1], [19.4, 16.7], [12, 21], [4.6, 16.7], [4.6, 8.1]].map(([x, y]) => [x, y, 0.3]);
const cube = resample(hex, 14);

// Water drop: sharp tip on top, round belly. 14 points, clockwise from the tip.
const BELLY = [12, 14.4, 6.4];
const drop = [[12, 3.2, 0]];
for (let i = 1; i < 14; i++) {
  // the first/last few points run down the tip's straight shoulders, the rest go round the belly
  const a = -50 + (i - 1) * (280 / 12);
  const r = (a * Math.PI) / 180;
  drop.push([BELLY[0] + BELLY[2] * Math.cos(r), BELLY[1] + BELLY[2] * Math.sin(r)]);
}
const dropA = align(drop, cube);

// Melting: the cube sags and rounds off, its base spreading into a little puddle.
const melt = align([
  [12, 6.8, 0.7], [15.4, 8.2], [18.6, 10.2, 0.6], [18.8, 14], [19, 17.2, 0.5], [21.2, 19.6, 0.7], [19.6, 21],
  [12, 21], [4.4, 21], [2.8, 19.6, 0.7], [5, 17.2, 0.5], [5.2, 14], [5.4, 10.2, 0.6], [8.6, 8.2],
], cube);

export default registerMorpCon(defineMorpCon({
  name: 'ice-water',
  title: 'Ice to Water',
  category: 'weather',
  tier: 'free',
  tags: ['ice', 'water', 'melt', 'drop', 'cube', 'temperature', 'thaw', 'liquid', 'cold', 'warm'],
  states: ['ice', 'melting', 'drop'],
  duration: 700,
  parts: {
    body: { d: blob(cube), melting: { d: blob(melt) }, drop: { d: blob(dropA) } },
    // the cube's inner edges soften while melting, then dissolve as the drop forms
    edge: {
      d: blob([[4.6, 8.1, 0], [12, 12.4, 0], [19.4, 8.1, 0]], { closed: false }),
      melting: { d: blob([[5.4, 10.4, 0.5], [12, 13.8, 0.4], [18.6, 10.4, 0.5]], { closed: false }) },
      drop: { d: blob([[8.6, 12.6, 0.5], [12, 14.6, 0.4], [15.4, 12.6, 0.5]], { closed: false }), draw: 0, opacity: 0 },
    },
    stem: { d: line(...C, 12, 21), melting: { d: line(12, 13.8, 12, 18.4) }, drop: { d: line(12, 14.6, 12, 17), draw: 0, opacity: 0 } },
    shine: { d: blob([[8.8, 14.4], [9.4, 16.8], [11.4, 18]], { closed: false }), draw: 0, drop: { draw: 1 } },
  },
  transitions: {
    'ice>melting': {
      body: { span: 0.85, ease: 'inOut' },
      edge: { span: 0.85, ease: 'inOut' },
      stem: { span: 0.85, ease: 'inOut' },
    },
    'melting>drop': {
      stem: { span: 0.3 },
      edge: { span: 0.3 },
      body: { delay: 0.1, span: 0.75, ease: 'inOut', hop: 1.5 },
      shine: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'drop>ice': {
      shine: { span: 0.25 },
      body: { delay: 0.1, span: 0.7, ease: 'inOut' },
      edge: { delay: 0.5, span: 0.5, ease: 'out' },
      stem: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'ice>drop': {
      stem: { span: 0.3 },
      edge: { span: 0.3 },
      body: { delay: 0.1, span: 0.75, ease: 'inOut', hop: 1.5 },
      shine: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'drop>melting': {
      shine: { span: 0.25 },
      body: { delay: 0.1, span: 0.75, ease: 'inOut' },
      edge: { delay: 0.5, span: 0.5, ease: 'out' },
      stem: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'melting>ice': {
      body: { delay: 0.1, span: 0.8, ease: 'inOut' },
      edge: { delay: 0.1, span: 0.8, ease: 'inOut' },
      stem: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
  },
}));
