/** @mc-source  Packet Loss: stable ↔ lossy — packets stream toward the arrow; one drops out of line and falls away, leaving a gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const xs = [3.5, 8.75, 14];

export default registerMorpCon(defineMorpCon({
  name: 'packet-loss',
  title: 'Packet Loss',
  category: 'networks',
  tier: 'paid',
  tags: ['packet loss', 'unstable', 'lag', 'connection quality', 'jitter', 'drops'],
  states: ['stable', 'lossy'],
  duration: 600,
  parts: {
    p0: { d: circle(xs[0], 9.5, 1.1), fill: 1, origin: [xs[0], 9.5] },
    p1: { d: circle(xs[1], 9.5, 1.1), fill: 1, origin: [xs[1], 9.5], lossy: { y: 9, opacity: 0.3 } },
    p2: { d: circle(xs[2], 9.5, 1.1), fill: 1, origin: [xs[2], 9.5] },
    head: { d: poly([18.5, 6], [21.5, 9.5], [18.5, 13]) },
  },
  transitions: {
    'stable>lossy': { p1: { span: 0.75, ease: 'in' }, head: { delay: 0.6, span: 0.4, shake: 0.8 } },
    'lossy>stable': { p1: { span: 0.6, ease: 'outBack' } },
  },
}));
