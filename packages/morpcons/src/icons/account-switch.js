/** @mc-source  Switch account: a ↔ b — the two avatars trade places front to back; the one coming forward hops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const bodyA = 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21';
const bodyB = 'M 8 21 L 8 19 A 4 4 0 0 1 12 15 L 18 15 A 4 4 0 0 1 22 19 L 22 21';
const headA = circle(8.5, 7.5, 4);
const headB = circle(15.5, 7.5, 4);
const hopA = { headA: { hop: 1.2 }, bodyA: { hop: 1.2 } };
const hopB = { headB: { hop: 1.2 }, bodyB: { hop: 1.2 } };

export default registerMorpCon(defineMorpCon({
  name: 'account-switch',
  title: 'Switch Account',
  category: 'identity',
  tier: 'free',
  tags: ['switch account', 'accounts', 'profiles', 'swap user', 'multi account', 'change'],
  states: ['a', 'b'],
  duration: 560,
  parts: {
    // each avatar's silhouette cuts the other one while it stands in front
    mA: { role: 'mask', d: `${headA} ${bodyA} Z`, fill: 1, maskWidth: 2.4, b: { opacity: 0 } },
    mB: { role: 'mask', d: `${headB} ${bodyB} Z`, fill: 1, maskWidth: 2.4, opacity: 0, b: { opacity: 1 } },
    headA: { d: headA, mask: 'mB', origin: [9, 14] },
    bodyA: { d: bodyA, mask: 'mB', origin: [9, 14] },
    headB: { d: headB, mask: 'mA', origin: [15, 14] },
    bodyB: { d: bodyB, mask: 'mA', origin: [15, 14] },
  },
  transitions: {
    'a>b': { mA: { span: 0.6 }, mB: { span: 0.6 }, ...hopB },
    'b>a': { mA: { span: 0.6 }, mB: { span: 0.6 }, ...hopA },
  },
}));
