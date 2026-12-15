/** @mc-source  Security Question: unanswered ↔ answered — the question mark inside the shield writes itself away and a check is drawn in its place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const shield =
  'M 12 21.5 C 7.5 20 4 17.5 4 12.5 L 4 5.5 C 6.5 5.5 9.5 4.5 12 2.5 C 14.5 4.5 17.5 5.5 20 5.5 L 20 12.5 C 20 17.5 16.5 20 12 21.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'security-question',
  title: 'Security Question',
  category: 'identity',
  tier: 'paid',
  tags: ['security question', 'recovery', 'question', 'verify', 'account', 'answer'],
  states: ['unanswered', 'answered'],
  duration: 600,
  parts: {
    shield: { d: shield },
    hook: { d: 'M 9.6 9.2 A 2.5 2.5 0 0 1 14.4 9.6 C 14.4 11.2 12 11.5 12 13', answered: { draw: 0 } },
    dot: { d: line(12, 16.2, 12, 16.2), origin: [12, 16.2], answered: { scale: 0, opacity: 0 } },
    check: { d: poly([8.5, 12], [11, 14.5], [15.5, 10]), draw: 0, answered: { draw: 1 } },
  },
  transitions: {
    'unanswered>answered': {
      dot: { span: 0.3, ease: 'in' },
      hook: { span: 0.45, ease: 'in' },
      check: { delay: 0.4, span: 0.6, ease: 'out' },
      shield: { delay: 0.55, span: 0.45, hop: 1.2 },
    },
    'answered>unanswered': {
      check: { span: 0.4, ease: 'in' },
      hook: { delay: 0.3, span: 0.55, ease: 'out' },
      dot: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
  },
}));
