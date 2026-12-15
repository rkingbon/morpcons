/** @mc-source  Boom Barrier: closed ↔ open — the striped arm swings up from horizontal to vertical around its post pivot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const P = [4.5, 15];
const arm = { origin: P, open: { rotate: -86 } };
const ARM = ['arm', 'stripeA', 'stripeB'];

export default registerMorpCon(defineMorpCon({
  name: 'boom-barrier',
  title: 'Boom Barrier',
  category: 'vehicles',
  tier: 'paid',
  tags: ['barrier', 'boom', 'gate', 'toll', 'checkpoint'],
  states: ['closed', 'open'],
  duration: 650,
  parts: {
    post: { d: rect(3, 13, 3, 8.5, 1) },
    rest: { d: line(18.5, 17.5, 18.5, 21.5) },
    arm: { d: rect(6, 13.75, 10.5, 2.5, 1.25), ...arm },
    stripeA: { d: line(9, 16.25, 10.5, 13.75), ...arm },
    stripeB: { d: line(12.5, 16.25, 14, 13.75), ...arm },
  },
  transitions: {
    'closed>open': Object.fromEntries(ARM.map((k) => [k, { ease: 'outBack' }])),
    'open>closed': Object.fromEntries(ARM.map((k) => [k, { ease: 'out', wiggle: 2 }])),
  },
}));
