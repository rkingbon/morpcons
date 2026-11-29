/** @mc-source  Presence: online / away / busy / offline — the status dot is bitten into a moon, cut with a bar, or hollowed out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const D = [18, 18];
// One mask cuts the dot: a bite circle (away) and a bar (busy). Unused pieces park outside the dot.
const cut = (bx, by, my) => `${circle(bx, by, 1.6)} ${line(16.5, my, 19.5, my)}`;

export default registerMorpCon(defineMorpCon({
  name: 'presence',
  title: 'Presence',
  category: 'communication',
  tier: 'paid',
  tags: ['presence', 'status', 'online', 'away', 'busy', 'offline', 'availability', 'avatar', 'do not disturb'],
  states: ['online', 'away', 'busy', 'offline'],
  duration: 480,
  parts: {
    halo: { role: 'mask', d: circle(D[0], D[1], 3), fill: 1, maskWidth: 2.6 },
    cuts: {
      role: 'mask',
      d: cut(26, 10, 26),
      fill: 1,
      away: { d: cut(20.3, 15.7, 26) },
      busy: { d: cut(26, 10, 18) },
      offline: { d: cut(26, 10, 26) },
    },
    head: { d: circle(10, 7, 4), mask: 'halo' },
    body: { d: 'M 3 21 L 3 19 A 4 4 0 0 1 7 15 L 13 15 A 4 4 0 0 1 17 19 L 17 21', mask: 'halo' },
    dot: {
      d: circle(D[0], D[1], 3),
      origin: D,
      mask: 'cuts',
      fill: 1,
      offline: { d: circle(D[0], D[1], 2.5), fill: 0 },
    },
  },
  timing: { cuts: { ease: 'out' } },
  transitions: {
    'offline>online': { dot: { pop: 0.3, ease: 'out' } },
    'online>away': { dot: { rotate: -40 } },
    'away>busy': { cuts: { ease: 'outBack' }, dot: { pop: 0.15 } },
  },
}));
