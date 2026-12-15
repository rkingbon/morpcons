/** @mc-source  Network Hub: idle ↔ active — the center lights up and the spokes light outward in turn to five nodes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const DIM = 0.5;
const parts = {};
const order = [];
for (let i = 0; i < 5; i++) {
  const a = -90 + i * 72;
  const [x1, y1] = polar(12, 12, 3.5, a);
  const [x2, y2] = polar(12, 12, 6.5, a);
  const [nx, ny] = polar(12, 12, 8.5, a);
  parts[`s${i}`] = { d: line(x1, y1, x2, y2), opacity: DIM, active: { opacity: 1 } };
  parts[`n${i}`] = { d: circle(nx, ny, 1.2), origin: [nx, ny], fill: 1, opacity: DIM, active: { opacity: 1 } };
  order.push(i);
}

export default registerMorpCon(defineMorpCon({
  name: 'hub',
  title: 'Network Hub',
  category: 'networks',
  tier: 'paid',
  tags: ['hub', 'switch', 'center', 'spokes', 'network', 'connect'],
  states: ['idle', 'active'],
  duration: 640,
  parts: {
    center: { d: circle(12, 12, 2.5), active: { fill: 1 } },
    ...parts,
  },
  transitions: {
    'idle>active': {
      center: { span: 0.35, pop: 0.3 },
      ...Object.fromEntries(order.flatMap((i) => [
        [`s${i}`, { delay: 0.2 + i * 0.1, span: 0.3 }],
        [`n${i}`, { delay: 0.3 + i * 0.1, span: 0.3, pop: 0.5 }],
      ])),
    },
    'active>idle': {
      ...Object.fromEntries(order.flatMap((i) => [[`s${i}`, { span: 0.5 }], [`n${i}`, { span: 0.5 }]])),
      center: { delay: 0.3, span: 0.5 },
    },
  },
}));
