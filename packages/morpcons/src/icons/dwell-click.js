/** @mc-source  Dwell Click: idle ↔ dwell — a ring fills clockwise around the pointer tip, then the click fires with a burst. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, polar, polygon } from '../shapes.js';

const T = [10, 10]; // pointer tip
const pointer = polygon(T, [20.5, 14.2], [15.6, 15.6], [14.2, 20.5]);
const ring = arc(T[0], T[1], 5.5, -90, 270);

const burst = {};
[-180, -135, -90].forEach((a, i) => {
  const [x1, y1] = polar(T[0], T[1], 6.6, a);
  const [x2, y2] = polar(T[0], T[1], 7.6, a);
  const [x3, y3] = polar(T[0], T[1], 7.4, a);
  const [x4, y4] = polar(T[0], T[1], 8.4, a);
  burst[`b${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, dwell: { d: line(x3, y3, x4, y4) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'dwell-click',
  title: 'Dwell Click',
  category: 'inclusive',
  tier: 'paid',
  tags: ['dwell click', 'hover click', 'motor', 'assistive', 'pointer', 'timer'],
  states: ['idle', 'dwell'],
  duration: 650,
  parts: {
    cut: { role: 'mask', d: pointer, fill: 1, maskWidth: 2.6 },
    ring: { d: ring, mask: 'cut', draw: 0.15, dwell: { draw: 1 } },
    pointer: { d: pointer, origin: T, dwell: { fill: 1 } },
    ...burst,
  },
  transitions: {
    'idle>dwell': {
      ring: { span: 0.7, ease: 'linear' },
      pointer: { delay: 0.65, span: 0.35, pop: 0.12 },
      ...Object.fromEntries(Object.keys(burst).map((k) => [k, { delay: 0.65, span: 0.35, flash: 1, ease: 'out' }])),
    },
    'dwell>idle': { ring: { span: 0.6, ease: 'inOut' }, pointer: { span: 0.4 } },
  },
}));
