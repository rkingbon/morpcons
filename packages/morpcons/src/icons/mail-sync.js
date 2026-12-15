/** @mc-source  Sync Mail: idle ↔ syncing — the two arrows circling the envelope spin around it until syncing ends. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, poly, rect } from '../shapes.js';

const spin = { origin: [12, 12], syncing: { rotate: 180 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-sync',
  title: 'Sync Mail',
  category: 'inbox',
  tier: 'paid',
  tags: ['sync mail', 'fetch', 'refresh', 'check mail', 'imap', 'update'],
  states: ['idle', 'syncing'],
  duration: 640,
  parts: {
    body: { d: rect(6.5, 8.5, 11, 8, 1.5) },
    flap: { d: poly([6.5, 10], [12, 13.5], [17.5, 10]) },
    arcA: { d: arc(12, 12, 9.5, 200, 320), ...spin },
    headA: { d: arcHead(12, 12, 9.5, 320, 2.6), ...spin },
    arcB: { d: arc(12, 12, 9.5, 20, 140), ...spin },
    headB: { d: arcHead(12, 12, 9.5, 140, 2.6), ...spin },
  },
  loops: {
    syncing: (t) => {
      const r = t * 0.4;
      return { arcA: { rotate: r }, headA: { rotate: r }, arcB: { rotate: r }, headB: { rotate: r } };
    },
  },
  timing: {
    arcA: { ease: 'inOut' }, headA: { ease: 'inOut' }, arcB: { ease: 'inOut' }, headB: { ease: 'inOut' },
  },
}));
