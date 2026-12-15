/** @mc-source  Data Center: idle → active — the rack lights drop into a running staircase and blink in turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const COLS = [6, 12, 18];
const IDLE = 7;
const ACTIVE = [16.5, 11.75, 7];
const parts = {
  frame: { d: rect(3, 3, 18, 18, 2) },
  div1: { d: line(9, 3, 9, 21) },
  div2: { d: line(15, 3, 15, 21) },
};
COLS.forEach((x, i) => {
  parts[`l${i}`] = { d: circle(x, IDLE, 0.4), fill: 1, origin: [x, IDLE], active: { d: circle(x, ACTIVE[i], 0.4) } };
});
const keys = COLS.map((_, i) => `l${i}`);

export default registerMorpCon(defineMorpCon({
  name: 'datacenter',
  title: 'Data Center',
  category: 'networks',
  tier: 'paid',
  tags: ['data center', 'servers', 'cloud', 'hosting', 'racks', 'infrastructure'],
  states: ['idle', 'active'],
  duration: 600,
  parts,
  loops: {
    // each rack's light keeps blinking, one rack after another
    active: (t) => Object.fromEntries(
      keys.map((k, i) => [k, { opacity: 1 - 0.7 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * (t / 1500 - i / 3))), 6) }]),
    ),
  },
  transitions: {
    'idle>active': Object.fromEntries(keys.map((k, i) => [k, { delay: i * 0.15, span: 0.7, ease: 'outBack' }])),
    'active>idle': Object.fromEntries(keys.map((k, i) => [k, { delay: i * 0.12, span: 0.7, ease: 'inOut' }])),
  },
}));
