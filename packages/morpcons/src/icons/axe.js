/** @mc-source  Axe: idle ↔ chop — the axe swings over and down, its blade bites into a log and a wedge-shaped split opens under it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

// Drawn upright with the grip at G (blade on the right of the handle top), then
// tilted with `rotate` around G: past 90° the grip is high and the blade bites down.
const G = [7, 20.5];
const [gx, gy] = G;
const handle = rect(gx - 1.25, gy - 15, 2.5, 15, 1.25);
const head = `M ${gx + 1.25} ${gy - 15} L ${gx + 5.5} ${gy - 16.5} C ${gx + 6.8} ${gy - 14} ${gx + 6.8} ${gy - 11} ${gx + 5.5} ${gy - 8.5} L ${gx + 1.25} ${gy - 10} Z`;
const swing = (d) => ({ d, origin: G, rotate: 25, x: 0, y: 0, chop: { rotate: 115, x: -3.5, y: -14.5 } });
// log under the blade in the chop pose (the blade edge sinks just below its top)
const LOG = 16.5;

export default registerMorpCon(defineMorpCon({
  name: 'axe',
  title: 'Axe',
  category: 'workshop',
  tier: 'paid',
  tags: ['axe', 'chop', 'wood', 'split'],
  states: ['idle', 'chop'],
  duration: 540,
  parts: {
    log: { d: rect(7, LOG, 14, 4.5, 1.5), opacity: 0, draw: 0, chop: { opacity: 1, draw: 1 } },
    wedge: {
      d: poly([12.5, LOG], [13, LOG], [13.5, LOG]),
      opacity: 0,
      chop: { d: poly([10.5, LOG], [13, LOG + 3], [15.5, LOG]), opacity: 1 },
    },
    handle: swing(handle),
    head: swing(head),
  },
  transitions: {
    'idle>chop': {
      log: { span: 0.45, ease: 'out' },
      handle: { delay: 0.15, span: 0.45, ease: 'in' },
      head: { delay: 0.15, span: 0.45, ease: 'in' },
      wedge: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'chop>idle': {
      wedge: { span: 0.3 },
      handle: { span: 0.8, ease: 'outBack' },
      head: { span: 0.8, ease: 'outBack' },
      log: { delay: 0.4, span: 0.6 },
    },
  },
}));
