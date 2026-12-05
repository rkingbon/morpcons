/** @mc-source  Chest: closed ↔ open — the domed lid tips back on its hinge and the latch drops onto the front. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const lid = 'M 4 11.5 L 4 9 C 4 6.5 6 5 8.5 5 L 15.5 5 C 18 5 20 6.5 20 9 L 20 11.5 Z';
const hinge = [4, 11.5];

export default registerMorpCon(defineMorpCon({
  name: 'chest',
  title: 'Chest',
  category: 'games',
  tier: 'free',
  tags: ['treasure', 'chest', 'loot', 'reward', 'box'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    lid: { d: lid, origin: hinge, open: { rotate: -24 } },
    body: { d: rect(4, 11.5, 16, 9.5, 2) },
    latch: { d: rect(10.5, 10, 3, 4, 1), open: { d: rect(10.5, 13.5, 3, 3, 1) } },
  },
  transitions: {
    'closed>open': {
      latch: { span: 0.4 }, lid: { delay: 0.1, span: 0.65, ease: 'outBack' },
    },
    'open>closed': { lid: { delay: 0.2, span: 0.6, ease: 'in' }, latch: { delay: 0.6, span: 0.4 } },
  },
}));
