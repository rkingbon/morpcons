/** @mc-source  Data Breach: secure ↔ breached — a crack zigzags down the shield and two shards break off and drift away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon } from '../shapes.js';

const shield =
  'M 12 21.5 C 7.5 20 4 17.5 4 12.5 L 4 5.5 C 6.5 5.5 9.5 4.5 12 2.5 C 14.5 4.5 17.5 5.5 20 5.5 L 20 12.5 C 20 17.5 16.5 20 12 21.5 Z';
const crack = poly([12, 2.5], [10, 7.5], [13.5, 11], [10.5, 15], [12.5, 21.5]);
const shard = (pts, dx, dy, rot) => ({ d: polygon(...pts), fill: 1, origin: pts[0], opacity: 0, scale: 0.4, breached: { opacity: 1, scale: 1, x: dx, y: dy, rotate: rot } });

export default registerMorpCon(defineMorpCon({
  name: 'breach',
  title: 'Data Breach',
  category: 'privacy',
  tier: 'paid',
  tags: ['breach', 'data leak', 'hacked', 'compromised', 'incident', 'leak'],
  states: ['secure', 'breached'],
  duration: 640,
  parts: {
    cut: { role: 'mask', d: crack, maskWidth: 1, draw: 0, breached: { draw: 1 } },
    shield: { d: shield, mask: 'cut' },
    crack: { d: crack, draw: 0, breached: { draw: 1 } },
    shard1: shard([[13.5, 8], [15.5, 7.5], [14.5, 9.5]], 6, -5.5, 30),
    shard2: shard([[10.5, 15.5], [9, 17], [11, 17.5]], -6.5, 3.5, -30),
  },
  transitions: {
    'secure>breached': {
      cut: { span: 0.55, ease: 'in' }, crack: { span: 0.55, ease: 'in' },
      shard1: { delay: 0.45, span: 0.55, ease: 'out' }, shard2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'breached>secure': { shard1: { span: 0.4 }, shard2: { span: 0.4 }, cut: { delay: 0.3, span: 0.7 }, crack: { delay: 0.3, span: 0.7 } },
  },
}));
