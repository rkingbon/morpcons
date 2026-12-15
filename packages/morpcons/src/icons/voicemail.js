/** @mc-source  Voicemail: empty ↔ new — the tape reels bounce in turn and a dot badge pops onto the corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'voicemail',
  title: 'Voicemail',
  category: 'messaging',
  tier: 'free',
  tags: ['voicemail', 'voice message', 'answering machine', 'phone', 'missed', 'listen'],
  states: ['empty', 'new'],
  duration: 520,
  parts: {
    reelL: { d: circle(6, 13.5, 4) },
    reelR: { d: circle(18, 13.5, 4) },
    tape: { d: line(6, 17.5, 18, 17.5) },
    badge: { d: circle(19.5, 4.5, 1.5), fill: 1, origin: [19.5, 4.5], scale: 0, opacity: 0, new: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'empty>new': {
      reelL: { span: 0.5, hop: 1.2 }, tape: { delay: 0.1, span: 0.5, hop: 1.2 }, reelR: { delay: 0.2, span: 0.5, hop: 1.2 },
      badge: { delay: 0.4, span: 0.6, ease: 'outBack', pop: 0.2 },
    },
    'new>empty': { badge: { span: 0.5, ease: 'in' } },
  },
}));
