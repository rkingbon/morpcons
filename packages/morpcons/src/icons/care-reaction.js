/** @mc-source  Care: idle ↔ caring — the smiley's arms swing in from its sides and wrap around the heart it holds, which gives a squeeze. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const heart = (cx, cy, s) => blob([[0, 4.2, 0], [-3.6, 0.9], [-4.4, -1.8], [-2.4, -3.8], [0, -2.2, 0], [2.4, -3.8], [4.4, -1.8], [3.6, 0.9]].map(([x, y, k]) => (k === undefined ? [cx + x * s, cy + y * s] : [cx + x * s, cy + y * s, k])));
const H = heart(12, 16.4, 0.95);
const arm = (pts) => { const m = (p) => p.map(([x, y]) => [24 - x, y]); return `${blob(pts, { closed: false })} ${blob(m(pts), { closed: false })}`; };
const OUT = arm([[3.8, 13.6], [3.7, 13.9], [3.6, 14.2], [3.5, 14.5]]);
const WRAP = arm([[3.8, 13.6], [5, 17.2], [7.4, 19.3], [9.4, 18.9]]);

export default registerMorpCon(defineMorpCon({
  name: 'care-reaction',
  title: 'Care',
  category: 'community',
  tier: 'paid',
  tags: ['care', 'hug', 'support', 'empathy', 'reaction', 'kind'],
  states: ['idle', 'caring'],
  duration: 640,
  parts: {
    hm: { role: 'mask', d: H, fill: 1, maskWidth: 2.6 },
    am: { role: 'mask', d: OUT, fill: 0, maskWidth: 2.4, opacity: 0, caring: { d: WRAP, opacity: 1 } },
    face: { d: circle(12, 10.5, 8.5), mask: 'hm' },
    eyes: { d: `${circle(9.2, 8, 0.45)} ${circle(14.8, 8, 0.45)}`, fill: 1 },
    mouth: { d: 'M 10 10.8 Q 12 12.3 14 10.8' },
    heart: { d: H, mask: 'am', origin: [12, 16.4] },
    arms: { d: OUT, opacity: 0, caring: { d: WRAP, opacity: 1 } },
  },
  transitions: {
    'idle>caring': {
      arms: { span: 0.7, ease: 'outBack' }, am: { span: 0.7, ease: 'outBack' },
      heart: { delay: 0.45, span: 0.55, pop: -0.12 },
    },
    'caring>idle': { arms: { span: 0.55, ease: 'inOut' }, am: { span: 0.55, ease: 'inOut' } },
  },
}));
