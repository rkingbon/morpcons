/** @mc-source  OK Hand: idle ↔ ok — the raised index finger curls down to meet the thumb in a ring beside the three upright fingers. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, line } from '../shapes.js';

// Three raised fingers + palm as one mitten, open on the left where the index/thumb sits.
const HAND = 'M 10.5 10.6 L 10.5 7 A 3.75 3.75 0 0 1 18 7 L 18 15 C 18 18.5 16 21 13 21 L 12.5 21 C 10.6 21 9.2 18.6 8.4 15.8';
const N = 12;
const RING_PTS = ellipsePts(7.4, 12, 3.2, 3.2, N, 0);
const FINGER = blob(align(ellipsePts(8.2, 9.4, 1.9, 5.2, N, 0), RING_PTS));
const RING = blob(RING_PTS);

export default registerMorpCon(defineMorpCon({
  name: 'ok-hand',
  title: 'OK Hand',
  category: 'community',
  tier: 'paid',
  tags: ['ok', 'okay', 'perfect', 'good', 'approve', 'gesture'],
  states: ['idle', 'ok'],
  duration: 640,
  parts: {
    hand: { d: HAND, origin: [14, 21] },
    seams: { d: line(13, 4.4, 13, 9) + ' ' + line(15.5, 4.4, 15.5, 9), origin: [14, 21] },
    loop: { d: FINGER, origin: [9, 15], ok: { d: RING } },
  },
  timing: { loop: { span: 0.8, ease: 'outBack' } },
  transitions: {
    'idle>ok': { hand: { delay: 0.3, span: 0.7, wiggle: 4 }, seams: { delay: 0.3, span: 0.7, wiggle: 4 } },
  },
}));
