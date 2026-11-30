/** @mc-source  Pin → Flag — the map pin's teardrop unfurls into a flag planted on its pole. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, line } from '../shapes.js';

// Waving flag cloth hanging off a pole at x = 6. 12 points, clockwise from the top left.
const cloth = [
  [6, 3.5, 0], [9, 2.6], [12.5, 3.8], [16, 4.6], [19, 3.6, 0], [19, 7.6, 0.2],
  [19, 11.6, 0], [16, 12.6], [12.5, 11.8], [9, 10.6], [6, 11.5, 0], [6, 7.5, 0.2],
];
// Map pin: round head, pointed tip at the bottom. Same 12 points.
const pin = align([
  [12, 2.5], [15.2, 3.2], [17.4, 5.6], [18, 8.8], [17, 12.6], [14.6, 16.4],
  [12, 21, 0], [9.4, 16.4], [7, 12.6], [6, 8.8], [6.6, 5.6], [8.8, 3.2],
], cloth);

export default registerMorpCon(defineMorpCon({
  name: 'pin-flag',
  title: 'Pin to Flag',
  category: 'travel',
  tier: 'paid',
  tags: ['pin', 'location', 'marker', 'flag', 'destination', 'arrived', 'goal', 'milestone', 'map'],
  states: ['pin', 'flag'],
  duration: 640,
  parts: {
    cloth: { d: blob(pin), origin: [6, 7], flag: { d: blob(cloth) } },
    dot: { d: circle(12, 9, 2.4), flag: { scale: 0, opacity: 0 }, origin: [12, 9] },
    pole: { d: line(6, 21, 6, 3), draw: 0, flag: { draw: 1 } },
  },
  transitions: {
    'pin>flag': {
      dot: { span: 0.3, ease: 'in' },
      pole: { delay: 0.1, span: 0.45, ease: 'out' },
      cloth: { delay: 0.25, span: 0.75, ease: 'spring' },
    },
    'flag>pin': {
      cloth: { span: 0.7, ease: 'inOut' },
      pole: { delay: 0.2, span: 0.4 },
      dot: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
  },
  loops: {
    flag: (t) => ({ cloth: { rotate: Math.sin(t / 500) * 1.5 } }),
  },
}));
