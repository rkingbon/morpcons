/** @mc-source  Delete Account: active ↔ deleted — the person fades out as the trash lid beside them slams shut. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const gone = { opacity: 0.3 };

export default registerMorpCon(defineMorpCon({
  name: 'account-delete',
  title: 'Delete Account',
  category: 'identity',
  tier: 'paid',
  tags: ['delete account', 'remove account', 'close account', 'gdpr', 'erase', 'user'],
  states: ['active', 'deleted'],
  duration: 600,
  parts: {
    head: { d: circle(8, 7.5, 3.5), deleted: gone },
    body: { d: 'M 2 21 L 2 19 A 3.5 3.5 0 0 1 5.5 15.5 L 10.5 15.5 A 3.5 3.5 0 0 1 14 19 L 14 21', deleted: gone },
    lid: { d: line(16, 10, 22, 10), origin: [16, 10], rotate: -28, deleted: { rotate: 0 } },
    can: { d: 'M 16.75 12.5 L 17.2 20 A 1.5 1.5 0 0 0 18.7 21.5 L 19.3 21.5 A 1.5 1.5 0 0 0 20.8 20 L 21.25 12.5' },
  },
  transitions: {
    'active>deleted': {
      head: { span: 0.7, ease: 'out' },
      body: { span: 0.7, ease: 'out' },
      lid: { delay: 0.3, span: 0.5, ease: 'in' },
    },
    'deleted>active': {
      lid: { span: 0.6, ease: 'outBack' },
      head: { delay: 0.3, span: 0.7 },
      body: { delay: 0.3, span: 0.7 },
    },
  },
}));
