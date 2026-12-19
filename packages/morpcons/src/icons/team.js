/** @mc-source  Team: idle ↔ joined — the two side people slide outward and a third person pops in at the centre. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const head = (cx, cy, r) => circle(cx, cy, r);
const body = (cx, y, r) => `M ${cx - r} ${y} A ${r} ${r} 0 0 1 ${cx + r} ${y}`;
const C = [12, 13];
const CH = head(12, 8, 3.2);
const CB = body(12, 20, 5);
const pop = { origin: C, opacity: 0, scale: 0.3, joined: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'team',
  title: 'Team',
  category: 'people',
  tier: 'free',
  tags: ['team', 'group', 'users', 'members', 'people', 'staff'],
  states: ['idle', 'joined'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: `${CH} ${CB} Z`, fill: 1, maskWidth: 2.6, ...pop },
    headL: { d: head(7.5, 9, 3), mask: 'm', joined: { d: head(5.5, 9.5, 2.5) } },
    bodyL: { d: body(7.5, 20, 4.2), mask: 'm', joined: { d: body(5.5, 19, 3.5) } },
    headR: { d: head(16.5, 9, 3), mask: 'm', joined: { d: head(18.5, 9.5, 2.5) } },
    bodyR: { d: body(16.5, 20, 4.2), mask: 'm', joined: { d: body(18.5, 19, 3.5) } },
    headC: { d: CH, ...pop },
    bodyC: { d: CB, ...pop },
  },
  timing: {
    headL: { span: 0.55 }, bodyL: { span: 0.55 }, headR: { span: 0.55 }, bodyR: { span: 0.55 },
    m: { delay: 0.35, span: 0.65, ease: 'outBack' },
    headC: { delay: 0.35, span: 0.65, ease: 'outBack' },
    bodyC: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'joined>idle': {
      m: { delay: 0, span: 0.5, ease: 'in' }, headC: { delay: 0, span: 0.5, ease: 'in' }, bodyC: { delay: 0, span: 0.5, ease: 'in' },
      headL: { delay: 0.35, span: 0.65 }, bodyL: { delay: 0.35, span: 0.65 }, headR: { delay: 0.35, span: 0.65 }, bodyR: { delay: 0.35, span: 0.65 },
    },
  },
}));
