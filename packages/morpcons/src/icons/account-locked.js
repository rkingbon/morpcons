/** @mc-source  Account Locked: active ↔ locked — the person steps aside, a padlock drops onto the shoulder and its shackle snaps shut. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const away = { y: -7, opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'account-locked',
  title: 'Account Locked',
  category: 'identity',
  tier: 'paid',
  tags: ['account locked', 'suspended', 'locked out', 'security', 'user', 'blocked'],
  states: ['active', 'locked'],
  duration: 600,
  parts: {
    head: { d: circle(12, 7, 4), locked: { x: -2.5 } },
    // drawn from the left foot; the right shoulder is trimmed off to make room for the lock
    body: { d: 'M 5 21 L 5 19 A 4 4 0 0 1 9 15 L 15 15 A 4 4 0 0 1 19 19 L 19 21', locked: { x: -2.5, draw: 0.5 } },
    shackle: {
      d: 'M 15 16 L 15 12.5 A 2 2 0 0 1 19 12.5 L 19 13.5',
      ...away,
      locked: { d: 'M 15 16 L 15 14 A 2 2 0 0 1 19 14 L 19 16', y: 0, opacity: 1 },
    },
    case: { d: rect(13, 16, 8, 5.5, 1.2), ...away, locked: { y: 0, opacity: 1 } },
  },
  transitions: {
    'active>locked': {
      head: { span: 0.45 },
      body: { span: 0.45 },
      case: { delay: 0.25, span: 0.45, ease: 'in' },
      shackle: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'locked>active': {
      shackle: { span: 0.45 },
      case: { span: 0.45, ease: 'in' },
      head: { delay: 0.35, span: 0.65, ease: 'out' },
      body: { delay: 0.35, span: 0.65, ease: 'out' },
    },
  },
}));
