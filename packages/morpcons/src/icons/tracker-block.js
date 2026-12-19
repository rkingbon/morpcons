/** @mc-source  Tracker Blocker: allowed ↔ blocked — a slash cuts across the tracking crosshair and the target dot drops out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const P0 = [4, 4];
const P1 = [20, 20];
const W = 1.6; // half-width of the knock-out band (perpendicular offset per axis)
const band = ([x, y]) => polygon([P0[0] - W, P0[1] + W], [P0[0] + W, P0[1] - W], [x + W, y - W], [x - W, y + W]);

export default registerMorpCon(defineMorpCon({
  name: 'tracker-block',
  title: 'Tracker Blocker',
  category: 'privacy',
  tier: 'paid',
  tags: ['tracker', 'block tracking', 'do not track', 'ad tracking', 'privacy', 'blocker'],
  states: ['allowed', 'blocked'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: band(P0), fill: 1, maskWidth: 0.5, blocked: { d: band(P1) } },
    ring: { d: circle(12, 12, 7), mask: 'm' },
    ticks: { d: `${line(12, 2.5, 12, 6.5)} ${line(12, 17.5, 12, 21.5)} ${line(2.5, 12, 6.5, 12)} ${line(17.5, 12, 21.5, 12)}`, mask: 'm' },
    dot: { d: circle(12, 12, 1.4), fill: 1, origin: [12, 12], blocked: { y: 6, opacity: 0, scale: 0.5 } },
    slash: { d: line(...P0, ...P1), draw: 0, blocked: { draw: 1 } },
  },
  transitions: {
    'allowed>blocked': { m: { span: 0.55, ease: 'out' }, slash: { span: 0.55, ease: 'out' }, dot: { delay: 0.4, span: 0.6, ease: 'in' } },
    'blocked>allowed': { dot: { span: 0.55, ease: 'outBack' }, m: { delay: 0.3, span: 0.6 }, slash: { delay: 0.3, span: 0.6 } },
  },
}));
