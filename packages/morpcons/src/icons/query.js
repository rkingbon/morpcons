/** @mc-source  Query: idle → running → done — the lens circles beside the database, then turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'query',
  title: 'Query',
  category: 'developer',
  tier: 'paid',
  tags: ['query', 'sql', 'database', 'select', 'search', 'fetch'],
  states: ['idle', 'running', 'done'],
  revert: { done: 1800 },
  duration: 480,
  parts: {
    top: { d: 'M 3 6 A 6 2.5 0 0 1 15 6 A 6 2.5 0 0 1 3 6' },
    walls: { d: 'M 3 6 L 3 17 C 3 18.2 5.4 19.3 9 19.5 M 15 6 L 15 9.5' },
    band: { d: 'M 3 11.5 C 3 12.9 5.7 14 9 14' },
    lens: { d: circle(16.5, 15.5, 3.5), origin: [16.5, 15.5], done: { opacity: 0, scale: 0.6 } },
    handle: { d: line(19, 18, 21.5, 20.5), origin: [16.5, 15.5], done: { opacity: 0, draw: 0 } },
    check: { d: poly([13, 16], [15.5, 18.5], [20.5, 13]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    running: (t) => {
      const a = (t / 1100) * Math.PI * 2;
      const o = { x: 1.4 * Math.cos(a) - 1.4, y: 1.4 * Math.sin(a) };
      return { lens: o, handle: o };
    },
  },
  transitions: {
    'idle>running': { lens: { pop: 0.12 } },
    'running>done': { lens: { span: 0.45 }, handle: { span: 0.35 }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 } },
    'done>idle': { check: { span: 0.4 }, lens: { delay: 0.3, span: 0.7, ease: 'outBack' }, handle: { delay: 0.5, span: 0.5 } },
  },
}));
