/** @mc-source  Invite: idle ↔ sent — the envelope tucked beside the person lifts off and flies up to the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const ENV = rect(13.5, 14, 8.5, 6.5, 1.2);
const FLAP = poly([13.5, 15], [17.75, 17.8], [22, 15]);
const O = [17.75, 17.25];
const fly = { x: 0.3, y: -10.5, rotate: -8, scale: 0.85 };

export default registerMorpCon(defineMorpCon({
  name: 'invite',
  title: 'Invite',
  category: 'people',
  tier: 'paid',
  tags: ['invite', 'invitation', 'join', 'add member', 'send invite', 'onboard'],
  states: ['idle', 'sent'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: ENV, fill: 1, maskWidth: 2.6, origin: O, sent: { ...fly, opacity: 0 } },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm' },
    env: { d: ENV, origin: O, sent: fly },
    flap: { d: FLAP, origin: O, sent: fly },
  },
  timing: {
    m: { span: 0.8, ease: 'outBack' },
    env: { span: 0.8, ease: 'outBack' },
    flap: { span: 0.8, ease: 'outBack' },
  },
}));
