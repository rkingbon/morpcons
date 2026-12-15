/** @mc-source  Trail Sign: closed ↔ open — both arrow boards point the same way until the lower one swings round the post to point the other direction. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'hiking-trail-sign',
  title: 'Trail Sign',
  category: 'trips',
  tier: 'paid',
  tags: ['signpost', 'trail', 'direction', 'hike', 'sightseeing'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    post: { d: line(12, 3, 12, 21.5) },
    ground: { d: line(8.5, 21.5, 15.5, 21.5) },
    right: { d: polygon([12, 5], [17.5, 5], [19.5, 6.5], [17.5, 8], [12, 8]), origin: [12, 6.5] },
    left: { d: polygon([12, 12], [6.5, 12], [4.5, 13.5], [6.5, 15], [12, 15]), origin: [12, 13.5], rotate: 180, open: { rotate: 0 } },
  },
  transitions: {
    'closed>open': { right: { span: 0.5, wiggle: 6 }, left: { delay: 0.15, span: 0.85, ease: 'outBack' } },
    'open>closed': { left: { span: 0.8, ease: 'inOut' }, right: { delay: 0.5, span: 0.5, wiggle: 6 } },
  },
}));
