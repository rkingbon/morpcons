/** @mc-source  Jump: idle → jumped — the arc arrow over the block lifts off, and the arrow leaps again: its head races along the arc from the take-off point, drawing the curve behind it, and lands on the far side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, rect } from '../shapes.js';

// the leap is an arc of a circle, so rotating the head about its centre moves it exactly along the curve
const C = [12, 16];
const R = 9;
const A0 = 186;
const A1 = 352;
const route = arc(C[0], C[1], R, A0, A1);
const head = arcHead(C[0], C[1], R, A1, 3.4);

export default registerMorpCon(defineMorpCon({
  name: 'jump',
  title: 'Jump',
  category: 'pointers',
  tier: 'paid',
  tags: ['jump', 'skip', 'hop', 'go to', 'leap', 'arc'],
  states: ['idle', 'jumped'],
  revert: { jumped: 900 },
  duration: 620,
  parts: {
    block: { d: rect(9.5, 11.5, 5, 5, 1) },
    // resting arrow
    arcA: { d: route, jumped: { opacity: 0 } },
    headA: { d: head, jumped: { opacity: 0 } },
    // leaping arrow: drawn from take-off, its head riding the tip of the stroke
    arcB: { d: route, draw: 0, opacity: 0, jumped: { draw: 1, opacity: 1 } },
    headB: { d: head, origin: C, rotate: A0 - A1, opacity: 0, jumped: { rotate: 0, opacity: 1 } },
  },
  transitions: {
    'idle>jumped': {
      arcA: { span: 0.2 },
      headA: { span: 0.2 },
      arcB: { delay: 0.15, span: 0.85, ease: 'out' },
      headB: { delay: 0.15, span: 0.85, ease: 'out' },
    },
    // both arrows are identical at rest: swap them invisibly
    'jumped>idle': {
      duration: 200,
      arcA: { delay: 0.95, span: 0.05 },
      headA: { delay: 0.95, span: 0.05 },
      arcB: { delay: 0.95, span: 0.05 },
      headB: { delay: 0.95, span: 0.05 },
    },
  },
}));
