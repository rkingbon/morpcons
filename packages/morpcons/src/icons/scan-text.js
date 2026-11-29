/** @mc-source  Scan text: idle → scanning → done — a scan line sweeps the text, then a check replaces it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const corner = (sx, sy) => {
  const p = (x, y) => `${12 + sx * (x - 12)} ${12 + sy * (y - 12)}`;
  const sweep = sx * sy > 0 ? 1 : 0;
  return `M ${p(3, 7.5)} L ${p(3, 5)} A 2 2 0 0 ${sweep} ${p(5, 3)} L ${p(7.5, 3)}`;
};
const corners = { tl: [1, 1], tr: [-1, 1], br: [-1, -1], bl: [1, -1] };

export default registerMorpCon(defineMorpCon({
  name: 'scan-text',
  title: 'Scan Text',
  category: 'ai',
  tier: 'paid',
  tags: ['scan', 'ocr', 'text', 'recognize', 'document', 'extract', 'scanning', 'done'],
  states: ['idle', 'scanning', 'done'],
  revert: { done: 1700 },
  duration: 500,
  parts: {
    ...Object.fromEntries(Object.entries(corners).map(([k, [sx, sy]]) => [k, { d: corner(sx, sy) }])),
    t1: { d: line(8, 8.5, 16, 8.5), scanning: { opacity: 0.4 }, done: { draw: 0 } },
    t2: { d: line(8, 12, 16, 12), scanning: { opacity: 0.4 }, done: { draw: 0 } },
    t3: { d: line(8, 15.5, 13, 15.5), scanning: { opacity: 0.4 }, done: { draw: 0 } },
    beam: { d: line(12, 12, 12, 12.001), opacity: 0, scanning: { d: line(5.5, 12, 18.5, 12), opacity: 1 } },
    check: { d: poly([7.5, 12.4], [10.6, 15.5], [16.5, 9.2]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    scanning: (t) => ({ beam: { y: -6 * Math.sin((t / 1300) * Math.PI * 2) } }),
  },
  transitions: {
    'idle>scanning': { beam: { span: 0.6, ease: 'out' } },
    'scanning>done': {
      beam: { span: 0.4 },
      t1: { span: 0.4 }, t2: { delay: 0.05, span: 0.4 }, t3: { delay: 0.1, span: 0.4 },
      check: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.15 },
      tl: { delay: 0.4, span: 0.6, pop: 0.06 }, tr: { delay: 0.4, span: 0.6, pop: 0.06 }, br: { delay: 0.4, span: 0.6, pop: 0.06 }, bl: { delay: 0.4, span: 0.6, pop: 0.06 },
    },
    'done>idle': { check: { span: 0.35 }, t1: { delay: 0.3, span: 0.5 }, t2: { delay: 0.38, span: 0.5 }, t3: { delay: 0.46, span: 0.5 } },
  },
}));
