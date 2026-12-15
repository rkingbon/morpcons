/** @mc-source  Glue: closed ↔ squeezing — the tilted bottle's sides pinch in and a drop swells out of the nozzle and hangs. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// Bottle drawn hanging nozzle-down, then tilted so the nozzle points down-left.
const r3 = (n) => Math.round(n * 1000) / 1000;
const ANG = (35 * Math.PI) / 180;
const PIV = [12, 10];
const tilt = (pts) => pts.map(([x, y, k]) => {
  const dx = (x - PIV[0]) * 1.25;
  const dy = (y - PIV[1]) * 1.25;
  const p = [r3(PIV[0] + 1.5 + dx * Math.cos(ANG) - dy * Math.sin(ANG)), r3(PIV[1] - 1.2 + dx * Math.sin(ANG) + dy * Math.cos(ANG))];
  return k == null ? p : [...p, k];
});
const body = (p) => blob(tilt([
  [8, 2.5, 0.3], [16, 2.5, 0.3], [16 - p, 6.75], [16, 10.5, 0.7], [13.5, 13, 0.2], [10.5, 13, 0.2], [8, 10.5, 0.7], [8 + p, 6.75],
]));
const nozzle = blob(tilt([[10.5, 13, 0], [13.5, 13, 0], [12.4, 17.5, 0.4], [11.6, 17.5, 0.4]]));
const [tx, ty] = tilt([[12, 17.5]])[0];
// the drop hangs straight down from the tip
const drop = (s) => blob([[tx, ty + 0.8, 0], [tx + 1.9 * s, ty + 0.8 + 2.2 * s], [tx, ty + 0.8 + 4 * s], [tx - 1.9 * s, ty + 0.8 + 2.2 * s]]);

export default registerMorpCon(defineMorpCon({
  name: 'glue',
  title: 'Glue',
  category: 'creative',
  tier: 'paid',
  tags: ['glue', 'adhesive', 'craft', 'stick'],
  states: ['closed', 'squeezing'],
  duration: 600,
  parts: {
    body: { d: body(0), squeezing: { d: body(1.1) } },
    nozzle: { d: nozzle },
    drop: { d: drop(0.05), fill: 1, opacity: 0, squeezing: { d: drop(1), opacity: 1 } },
  },
  loops: {
    squeezing: (t) => ({ drop: { y: (Math.sin(t / 300) + 1) * 0.25 } }),
  },
  transitions: {
    'closed>squeezing': {
      body: { span: 0.55, ease: 'outBack' },
      drop: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'squeezing>closed': {
      drop: { span: 0.45 },
      body: { delay: 0.2, span: 0.8, ease: 'spring' },
    },
  },
}));
