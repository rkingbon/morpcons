/** @mc-source  Sync: idle → syncing → synced — the arrows close into a ring around a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, poly } from '../shapes.js';

const R = 8;
export default registerMorpCon(defineMorpCon({
  name: 'refresh',
  title: 'Sync',
  category: 'pointers',
  tier: 'paid',
  tags: ['refresh', 'sync', 'reload', 'update', 'rotate', 'synced'],
  states: ['idle', 'syncing', 'synced'],
  revert: { synced: 1800 },
  duration: 520,
  parts: {
    arcA: { d: arc(12, 12, R, -160, -25), synced: { d: arc(12, 12, R, -180, 0) } },
    headA: { d: arcHead(12, 12, R, -25), synced: { opacity: 0, d: arcHead(12, 12, R, 0) } },
    arcB: { d: arc(12, 12, R, 20, 155), synced: { d: arc(12, 12, R, 0, 180) } },
    headB: { d: arcHead(12, 12, R, 155), synced: { opacity: 0, d: arcHead(12, 12, R, 180) } },
    check: { d: poly([8.2, 12.3], [11, 15], [16, 9.5]), draw: 0, synced: { draw: 1 } },
  },
  loops: {
    syncing: (t) => {
      const r = t * 0.5;
      return { arcA: { rotate: r }, headA: { rotate: r }, arcB: { rotate: r }, headB: { rotate: r } };
    },
  },
  transitions: {
    'syncing>synced': { check: { delay: 0.4, span: 0.6, ease: 'out', pop: 0.15 } },
    'synced>idle': { check: { span: 0.35 } },
  },
}));
