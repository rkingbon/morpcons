/** @mc-source  Flashcard: front ↔ back — the card narrows to its edge on the vertical axis and opens again showing the other side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

// Squash x toward the flip axis (x = 12) to fake the 3D turn.
const sq = (x) => 12 + (x - 12) * 0.04;
const CARD = [3, 6.5, 18, 13.5, 2];
const card = (k) => rect(12 + (CARD[0] - 12) * k, CARD[1], CARD[2] * k, CARD[3], CARD[4] * k);

// Each face: full in its own state, squashed to the axis in the other.
const face = (side, full, thin) => ({ d: full, ...(side === 'back' ? { d: thin, opacity: 0, back: { d: full, opacity: 1 } } : { back: { d: thin, opacity: 0 } }) });

export default registerMorpCon(defineMorpCon({
  name: 'flashcard',
  title: 'Flashcard',
  category: 'learning',
  tier: 'paid',
  tags: ['flashcard', 'memorize', 'study cards', 'vocabulary', 'revise'],
  states: ['front', 'back'],
  duration: 560,
  parts: {
    stack: { d: line(6, 3.5, 18, 3.5) },
    frontCard: face('front', card(1), card(0.04)),
    aLegs: face('front', poly([9.3, 16.5], [12, 9.5], [14.7, 16.5]), poly([sq(9.3), 16.5], [12, 9.5], [sq(14.7), 16.5])),
    aBar: face('front', line(10.3, 14, 13.7, 14), line(sq(10.3), 14, sq(13.7), 14)),
    backCard: face('back', card(1), card(0.04)),
    t1: face('back', line(7, 11, 17, 11), line(sq(7), 11, sq(17), 11)),
    t2: face('back', line(7, 15, 13.5, 15), line(sq(7), 15, sq(13.5), 15)),
  },
  transitions: {
    'front>back': {
      frontCard: { span: 0.5, ease: 'in' },
      aLegs: { span: 0.5, ease: 'in' },
      aBar: { span: 0.5, ease: 'in' },
      backCard: { delay: 0.5, span: 0.5, ease: 'out' },
      t1: { delay: 0.5, span: 0.5, ease: 'out' },
      t2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'back>front': {
      backCard: { span: 0.5, ease: 'in' },
      t1: { span: 0.5, ease: 'in' },
      t2: { span: 0.5, ease: 'in' },
      frontCard: { delay: 0.5, span: 0.5, ease: 'out' },
      aLegs: { delay: 0.5, span: 0.5, ease: 'out' },
      aBar: { delay: 0.5, span: 0.5, ease: 'out' },
    },
  },
}));
