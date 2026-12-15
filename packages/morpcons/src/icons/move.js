/** @mc-source  Move: idle ↔ moving — the cross splits at the centre and its four arrows push outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const dirs = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
// arm between distances a and b, arrowhead at distance b
const arm = ([dx, dy], a, b) => line(12 + dx * a, 12 + dy * a, 12 + dx * b, 12 + dy * b);
const head = ([dx, dy], b, s = 2.5) => {
  const tx = 12 + dx * b, ty = 12 + dy * b;
  const bx = tx - dx * s, by = ty - dy * s;
  return poly([bx - dy * s, by + dx * s], [tx, ty], [bx + dy * s, by - dx * s]);
};

const parts = {};
const timing = {};
for (const [k, d] of Object.entries(dirs)) {
  parts[`arm${k}`] = { d: arm(d, 0, 7.5), moving: { d: arm(d, 3.5, 9) } };
  parts[`head${k}`] = { d: head(d, 7.5), moving: { d: head(d, 9) } };
}
parts.dot = { d: circle(12, 12, 0.01), fill: 1, opacity: 0, moving: { opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'move',
  title: 'Move',
  category: 'cursors',
  tier: 'free',
  tags: ['move', 'drag', 'reposition', 'arrows', 'cursor', 'pan'],
  states: ['idle', 'moving'],
  duration: 480,
  parts,
  loops: {
    // arrows keep nudging outward while moving
    moving: (t) => {
      const k = (Math.sin(t / 220) + 1) / 2 * 0.6;
      return Object.fromEntries(Object.entries(dirs).flatMap(([n, [dx, dy]]) => [
        [`head${n}`, { x: dx * k, y: dy * k }],
      ]));
    },
  },
  timing: Object.fromEntries(Object.keys(parts).filter((k) => k !== 'dot').map((k) => [k, { ease: 'outBack' }])),
  transitions: {
    'idle>moving': { dot: { delay: 0.4, span: 0.6, pop: 0.5 } },
    'moving>idle': { dot: { span: 0.3 } },
  },
}));
