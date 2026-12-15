/** @mc-source  Tire: inflated ↔ flat — the tire squashes at the bottom, the hub drops away and a warning mark appears inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line } from '../shapes.js';

const round = ellipsePts(12, 11.5, 8, 8, 16);
// Flat: points below the axle squash down onto the ground and bulge sideways.
const flat = round.map(([x, y]) => (y > 11.5 ? [12 + (x - 12) * 1.18, Math.min(19.5, 11.5 + (y - 11.5) * 1.05)] : [12 + (x - 12) * 1.04, y + 0.6]));

export default registerMorpCon(defineMorpCon({
  name: 'tire',
  title: 'Tire',
  category: 'vehicles',
  tier: 'paid',
  tags: ['tire', 'tyre', 'pressure', 'flat', 'wheel'],
  states: ['inflated', 'flat'],
  duration: 560,
  parts: {
    tire: { d: blob(round), flat: { d: blob(flat) } },
    hub: { d: circle(12, 11.5, 3.5), origin: [12, 11.5], flat: { scale: 0.4, opacity: 0 } },
    ground: { d: line(3, 21, 21, 21) },
    bang: { d: line(12, 9.5, 12, 13.5), origin: [12, 13.5], draw: 0, flat: { draw: 1 } },
    dot: { d: circle(12, 16.4, 0.3), origin: [12, 16.4], opacity: 0, scale: 0.3, flat: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'inflated>flat': {
      tire: { span: 0.6, ease: 'outBack' }, hub: { span: 0.4 },
      bang: { delay: 0.45, span: 0.4, ease: 'out' }, dot: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'flat>inflated': { bang: { span: 0.3 }, dot: { span: 0.3 }, tire: { delay: 0.2, span: 0.8, ease: 'outBack' }, hub: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
}));
