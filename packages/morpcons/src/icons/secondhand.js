/** @mc-source  Secondhand: idle ↔ reused — the hung shirt swings around the circling arrows and re-hangs with a heart for preloved. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead } from '../shapes.js';

const C = [12, 12];
const HOOK = 'M 12 10 L 12 8.7 C 12 8.1 13.3 7.8 13.3 6.7 A 1.3 1.3 0 0 0 10.7 6.7';
const SHIRT = 'M 9.6 10 L 6.2 12.4 L 7.2 14.8 L 8.4 14.3 L 8.4 18 L 15.6 18 L 15.6 14.3 L 16.8 14.8 L 17.8 12.4 L 14.4 10 Q 12 11.8 9.6 10 Z';
const HEART = 'M 12 16.4 C 10.2 15.2 10.4 13.4 12 14.2 C 13.6 13.4 13.8 15.2 12 16.4 Z';
const turn = { origin: C, reused: { rotate: 180 } };
const spin = { span: 1, ease: 'inOut' };

export default registerMorpCon(defineMorpCon({
  name: 'secondhand',
  title: 'Secondhand',
  category: 'ecology',
  tier: 'paid',
  tags: ['secondhand', 'thrift', 'preloved', 'resale', 'vintage'],
  states: ['idle', 'reused'],
  duration: 900,
  parts: {
    arcA: { d: arc(12, 12, 9.5, 150, 230), ...turn },
    headA: { d: arcHead(12, 12, 9.5, 230, 2.6), ...turn },
    arcB: { d: arc(12, 12, 9.5, 330, 410), ...turn },
    headB: { d: arcHead(12, 12, 9.5, 410, 2.6), ...turn },
    hook: { d: HOOK, origin: [12, 5.4] },
    shirt: { d: SHIRT, origin: [12, 10] },
    heart: { d: HEART, origin: [12, 15], scale: 0, reused: { scale: 1, fill: 1 } },
  },
  timing: { arcA: spin, headA: spin, arcB: spin, headB: spin },
  transitions: {
    'idle>reused': { hook: { span: 0.9, wiggle: 12 }, shirt: { span: 0.9, wiggle: 12, hop: 2.5 }, heart: { delay: 0.7, span: 0.3, ease: 'outBack' } },
    'reused>idle': { heart: { span: 0.3 }, hook: { span: 0.9, wiggle: -12 }, shirt: { span: 0.9, wiggle: -12, hop: 2.5 } },
  },
}));
