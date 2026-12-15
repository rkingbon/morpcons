/** @mc-source  Invite Code: empty ↔ redeemed — the dotted code on the ticket joins into a solid line, then the stub tears off along the perforation. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const main = 'M 15 6.5 A 1.5 1.5 0 0 1 13.5 5 L 5 5 A 2 2 0 0 0 3 7 L 3 17 A 2 2 0 0 0 5 19 L 13.5 19 A 1.5 1.5 0 0 1 15 17.5';
const stub = 'M 15 6.5 A 1.5 1.5 0 0 0 16.5 5 L 19 5 A 2 2 0 0 1 21 7 L 21 17 A 2 2 0 0 1 19 19 L 16.5 19 A 1.5 1.5 0 0 0 15 17.5';
const CODE = [[5.5, 7.83], [7.83, 10.17], [10.17, 12.5]];
const DOTS = [6, 9, 12];
const Y = 12;

const code = {};
DOTS.forEach((x, i) => {
  code[`c${i}`] = { d: line(x, Y, x, Y), redeemed: { d: line(CODE[i][0], Y, CODE[i][1], Y), x: -0.75 } };
});
const torn = { opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'invite-code',
  title: 'Invite Code',
  category: 'identity',
  tier: 'paid',
  tags: ['invite code', 'referral code', 'access code', 'beta', 'redeem', 'join'],
  states: ['empty', 'redeemed'],
  duration: 640,
  parts: {
    main: { d: main, redeemed: { x: -0.75 } },
    stub: { d: stub, origin: [18, 12], redeemed: { x: 0.75, y: 0.5, rotate: 6 } },
    perfA: { d: line(15, 10.25, 15, 10.25), redeemed: torn },
    perfB: { d: line(15, 13.75, 15, 13.75), redeemed: torn },
    ...code,
  },
  transitions: {
    'empty>redeemed': {
      c0: { span: 0.45, ease: 'out' },
      c1: { delay: 0.08, span: 0.45, ease: 'out' },
      c2: { delay: 0.16, span: 0.45, ease: 'out' },
      main: { delay: 0.5, span: 0.5, ease: 'out' },
      stub: { delay: 0.5, span: 0.5, ease: 'outBack' },
      perfA: { delay: 0.5, span: 0.25 },
      perfB: { delay: 0.5, span: 0.25 },
    },
    'redeemed>empty': {
      stub: { span: 0.5, ease: 'inOut' },
      main: { span: 0.5, ease: 'inOut' },
      perfA: { delay: 0.4, span: 0.3 },
      perfB: { delay: 0.4, span: 0.3 },
      c2: { delay: 0.45, span: 0.45 },
      c1: { delay: 0.5, span: 0.45 },
      c0: { delay: 0.55, span: 0.45 },
    },
  },
}));
