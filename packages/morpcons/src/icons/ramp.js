/** @mc-source  Ramp: idle ↔ accessible — the stair treads slide flat into a smooth slope and a wheelchair rolls up it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polygon } from '../shapes.js';

const k = Math.tan(Math.PI / 6); // 30° slope from (3, 20) up to x = 21
const sy = (x) => 20 - (x - 3) * k;
const steps = polygon([3, 20], [3, 16.5], [9, 16.5], [9, 13], [15, 13], [15, 9.6], [21, 9.6], [21, 20]);
const slope = polygon([3, 20], [3, 20], [9, sy(9)], [9, sy(9)], [15, sy(15)], [15, sy(15)], [21, sy(21)], [21, 20]);

// Wheelchair drawn upright (ground y = 0, facing +x), tilted onto the slope at contact point C.
const C = [12.6, sy(12.6)];
const cs = Math.cos(-Math.PI / 6), sn = Math.sin(-Math.PI / 6);
const P = ([x, y]) => [C[0] + x * cs - y * sn, C[1] + x * sn + y * cs];
const wc = P([0, -4.4]);
const back = [P([-3.2, -12.2]), P([-2.4, -6.8]), P([3.6, -6.8]), P([4.6, -2.6])];
const idle = { x: -5.2, y: 3, opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'ramp',
  title: 'Ramp',
  category: 'inclusive',
  tier: 'paid',
  tags: ['ramp', 'accessible entrance', 'wheelchair', 'step free', 'access', 'building'],
  states: ['idle', 'accessible'],
  duration: 620,
  parts: {
    ground: { d: steps, accessible: { d: slope } },
    wheel: { d: circle(wc[0], wc[1], 3.4), ...idle, accessible: { x: 0, y: 0, opacity: 1 } },
    chair: { d: poly(...back), ...idle, accessible: { x: 0, y: 0, opacity: 1 } },
  },
  transitions: {
    'idle>accessible': {
      ground: { span: 0.55, ease: 'inOut' },
      wheel: { delay: 0.4, span: 0.6, ease: 'out' },
      chair: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'accessible>idle': {
      wheel: { span: 0.45, ease: 'in' },
      chair: { span: 0.45, ease: 'in' },
      ground: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));
