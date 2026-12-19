/** @mc-source  User Role: member → admin → owner — the corner badge grows from a dot to a shield to a crown. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

const B = [18, 17];
const SHIELD = 'M 18 12.6 L 21.6 14 L 21.6 16.8 C 21.6 19.3 18 21.2 18 21.2 C 18 21.2 14.4 19.3 14.4 16.8 L 14.4 14 Z';
const CROWN = polygon([14.4, 20.5], [14.4, 14.2], [16.3, 16.4], [18, 13.2], [19.7, 16.4], [21.6, 14.2], [21.6, 20.5]);
const hide = { opacity: 0, scale: 0.4 };
const show = { opacity: 1, scale: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'user-role',
  title: 'User Role',
  category: 'people',
  tier: 'free',
  tags: ['role', 'admin', 'owner', 'permissions', 'member', 'access level'],
  states: ['member', 'admin', 'owner'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 2.6), fill: 1, maskWidth: 2.4, admin: { d: circle(B[0], B[1], 4.6) }, owner: { d: circle(B[0], B[1], 4.6) } },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm' },
    dot: { d: circle(B[0], B[1], 0.9), fill: 1, origin: B, admin: hide, owner: hide },
    shield: { d: SHIELD, origin: B, ...hide, admin: show },
    crown: { d: CROWN, origin: B, ...hide, owner: show },
  },
  timing: {
    m: { span: 0.6, ease: 'out' },
    dot: { span: 0.5 },
    shield: { delay: 0.2, span: 0.7, ease: 'outBack' },
    crown: { delay: 0.2, span: 0.7, ease: 'outBack' },
  },
}));
