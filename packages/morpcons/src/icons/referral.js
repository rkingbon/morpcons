/** @mc-source  Referral: idle ↔ referred — the arrow arcs over from the first person and a new person pops in where it lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc as arcPath, arcHead, circle } from '../shapes.js';

const head = (x) => circle(x, 10.5, 2.6);
const body = (x) => `M ${x - 4.3} 21 A 4.3 4.3 0 0 1 ${x + 4.3} 21`;
const C = [12, 9];
const AR = 6.5;
const pop = { origin: [17.5, 15], opacity: 0, scale: 0.3, referred: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'referral',
  title: 'Referral',
  category: 'people',
  tier: 'paid',
  tags: ['referral', 'refer a friend', 'invite', 'affiliate', 'recommend', 'growth'],
  states: ['idle', 'referred'],
  duration: 760,
  parts: {
    headA: { d: head(6.5) },
    bodyA: { d: body(6.5) },
    loop: { d: arcPath(C[0], C[1], AR, 216, 270), referred: { d: arcPath(C[0], C[1], AR, 216, 326) } },
    tip: { d: arcHead(C[0], C[1], AR, 270, 2.6), referred: { d: arcHead(C[0], C[1], AR, 326, 2.6) } },
    headB: { d: head(17.5), ...pop },
    bodyB: { d: body(17.5), ...pop },
  },
  timing: {
    loop: { span: 0.45, ease: 'inOut' },
    tip: { span: 0.45, ease: 'inOut' },
    headB: { delay: 0.45, span: 0.55, ease: 'outBack' },
    bodyB: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'referred>idle': {
      headB: { delay: 0, span: 0.4, ease: 'in' }, bodyB: { delay: 0, span: 0.4, ease: 'in' },
      tip: { delay: 0.35, span: 0.6 }, loop: { delay: 0.35, span: 0.6 },
    },
  },
}));
