/** @mc-source  Mind Blown: idle ↔ blown — the top of the head pops off in a burst of lines and the eyes go wide. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const big = (x, y) => lens(x, y, 0.9, 0.9, 0.9);
// Head = lower bowl + skull cap (one circle split at ±20°); burst lines live in the gap once the cap lifts.
const C = [12, 14.5], R = 7.5;
const rays = [[8.6, 10.6, 7.6, 8.4], [12, 10.2, 12, 7.6], [15.4, 10.6, 16.4, 8.4]];

export default registerMorpCon(defineMorpCon({
  name: 'mind-blown',
  title: 'Mind Blown',
  category: 'faces',
  tier: 'paid',
  tags: ['mind blown', 'amazed', 'shocked', 'wow', 'explode', 'emoji'],
  states: ['idle', 'blown'],
  duration: 560,
  parts: {
    bowl: { d: arc(C[0], C[1], R, -20, 200) },
    cap: { d: arc(C[0], C[1], R, 200, 340), origin: [12, 12], blown: { y: -5, rotate: -8 } },
    ...Object.fromEntries(rays.map(([x1, y1, x2, y2], i) => [`ray${i}`, { d: line(x1, y1, x1, y1), opacity: 0, blown: { d: line(x1, y1, x2, y2), opacity: 1 } }])),
    eyeL: { d: dot(9.5, 14), fill: 1, blown: { d: big(9.3, 14.6) } },
    eyeR: { d: dot(14.5, 14), fill: 1, blown: { d: big(14.7, 14.6) } },
    mouth: { d: lens(12, 17.4, 2.6, -1.3, 1.3, 0.3), blown: { d: lens(12, 18.5, 1.2, 1.1, 1.1) } },
  },
  transitions: {
    'idle>blown': {
      cap: { span: 0.6, ease: 'outBack' },
      ray0: { delay: 0.25, span: 0.6, ease: 'out' }, ray1: { delay: 0.2, span: 0.6, ease: 'out' }, ray2: { delay: 0.3, span: 0.6, ease: 'out' },
      eyeL: { delay: 0.1, span: 0.6, ease: 'outBack' }, eyeR: { delay: 0.1, span: 0.6, ease: 'outBack' },
      mouth: { delay: 0.15, span: 0.6, ease: 'outBack' },
    },
    'blown>idle': { ray0: { span: 0.4 }, ray1: { span: 0.4 }, ray2: { span: 0.4 }, cap: { delay: 0.2, span: 0.7, ease: 'inOut' }, eyeL: { delay: 0.3, span: 0.7 }, eyeR: { delay: 0.3, span: 0.7 }, mouth: { delay: 0.3, span: 0.7 } },
  },
}));
