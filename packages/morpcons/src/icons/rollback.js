/** @mc-source  Rollback: idle → rolling-back → done — the deploy arrow curls into a backward loop, then lands as a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly, polar } from '../shapes.js';

// Arrowhead pointing counterclockwise at angle `deg` on a circle.
const ccwHead = (cx, cy, r, deg, size = 3) => {
  const [x, y] = polar(cx, cy, r, deg);
  const t = ((deg - 90) * Math.PI) / 180;
  const n = (deg * Math.PI) / 180;
  const bx = x - Math.cos(t) * size;
  const by = y - Math.sin(t) * size;
  const k = size * 0.85;
  return poly([bx + Math.cos(n) * k, by + Math.sin(n) * k], [x, y], [bx - Math.cos(n) * k, by - Math.sin(n) * k]);
};

export default registerMorpCon(defineMorpCon({
  name: 'rollback',
  title: 'Rollback',
  category: 'developer',
  tier: 'paid',
  tags: ['rollback', 'revert', 'undo deploy', 'restore', 'previous', 'recover'],
  states: ['idle', 'rolling-back', 'done'],
  revert: { done: 1800 },
  duration: 480,
  parts: {
    tray: { d: 'M 4 15 L 4 18 A 2 2 0 0 0 6 20 L 18 20 A 2 2 0 0 0 20 18 L 20 15' },
    stem: { d: line(12, 14, 12, 3.5), 'rolling-back': { draw: 0 }, done: { draw: 0 } },
    head: { d: poly([7.5, 8], [12, 3.5], [16.5, 8]), 'rolling-back': { opacity: 0, y: 3 }, done: { opacity: 0 } },
    ring: { d: arc(12, 9, 5, -30, 250), origin: [12, 9], draw: 0, 'rolling-back': { draw: 1 }, done: { draw: 0 } },
    tip: { d: ccwHead(12, 9, 5, -30), origin: [12, 9], opacity: 0, 'rolling-back': { opacity: 1 }, done: { opacity: 0 } },
    check: { d: poly([8, 9], [11, 12], [16.5, 6.5]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    'rolling-back': (t) => ({ ring: { rotate: -t * 0.4 }, tip: { rotate: -t * 0.4 } }),
  },
  transitions: {
    'idle>rolling-back': { stem: { span: 0.55 }, head: { span: 0.5 }, ring: { delay: 0.3, span: 0.7, ease: 'out' }, tip: { delay: 0.6, span: 0.4 } },
    'rolling-back>done': { ring: { span: 0.5 }, tip: { span: 0.3 }, check: { delay: 0.3, span: 0.7, ease: 'out', hop: 1.5 } },
    'done>idle': { check: { span: 0.4 }, stem: { delay: 0.3, span: 0.7 }, head: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));
