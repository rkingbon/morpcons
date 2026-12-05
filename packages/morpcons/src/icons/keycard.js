/** @mc-source  Keycard: idle ↔ tapped — the card swings flat against the reader and its light turns from a dot into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const card = { origin: [6.5, 21] };
const tap = { rotate: 0, x: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'keycard',
  title: 'Keycard',
  category: 'trips',
  tier: 'free',
  tags: ['keycard', 'room', 'key', 'hotel', 'access'],
  states: ['idle', 'tapped'],
  duration: 520,
  parts: {
    reader: { d: rect(13.5, 2.5, 8, 19, 2) },
    dot: { d: circle(17.5, 7, 1), fill: 1, tapped: { d: circle(17.5, 7, 0.2), opacity: 0 } },
    check: { d: poly([15.6, 7.2], [17, 8.6], [19.4, 6]), draw: 0, tapped: { draw: 1 } },
    slot: { d: line(16, 16.5, 19, 16.5) },
    card: { d: rect(2.5, 9, 8, 12, 1.5), ...card, rotate: -12, tapped: tap },
    stripe: { d: line(5, 12.5, 8, 12.5), ...card, rotate: -12, tapped: tap },
  },
  transitions: {
    'idle>tapped': {
      card: { span: 0.5, ease: 'outBack' }, stripe: { span: 0.5, ease: 'outBack' },
      dot: { delay: 0.45, span: 0.25 },
      check: { delay: 0.55, span: 0.45, ease: 'out', pop: 0.2 },
    },
    'tapped>idle': {
      check: { span: 0.35 },
      dot: { delay: 0.3, span: 0.4, ease: 'outBack' },
      card: { delay: 0.1, span: 0.7 }, stripe: { delay: 0.1, span: 0.7 },
    },
  },
}));
