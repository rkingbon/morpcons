/** @mc-source  Parking Meter: expired ↔ paid — a coin drops into the slot, the time arc fills and the dial needle swings back round to full. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const D = [12, 12.5];

export default registerMorpCon(defineMorpCon({
  name: 'parking-meter',
  title: 'Parking Meter',
  category: 'vehicles',
  tier: 'paid',
  tags: ['parking', 'meter', 'pay', 'time', 'coin'],
  states: ['expired', 'paid'],
  duration: 760,
  parts: {
    head: { d: rect(5.5, 3.5, 13, 12, 4.5) },
    slot: { d: line(10.5, 6, 13.5, 6) },
    // Remaining time: a sliver when expired, the full half-dial when paid.
    time: { d: arc(...D, 4, 180, 360), draw: 0.08, opacity: 0.5, paid: { draw: 1, opacity: 1 } },
    needle: { d: line(12, 12.5, 12, 9.5), origin: D, rotate: -84, paid: { rotate: 84 } },
    hub: { d: circle(12, 12.5, 0.3) },
    pole: { d: line(12, 15.5, 12, 21) },
    base: { d: line(9, 21, 15, 21) },
    // Coin: hidden at rest in both states; `flash` shows it while it falls into the slot.
    coin: { d: circle(12, 2.6, 1), opacity: 0, paid: { y: 3.4, opacity: 0 } },
  },
  transitions: {
    'expired>paid': {
      coin: { span: 0.4, ease: 'in', flash: 1 },
      needle: { delay: 0.35, span: 0.65, ease: 'outBack' }, time: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'paid>expired': { needle: { ease: 'inOut' }, time: { ease: 'inOut' } },
  },
}));
