/** @mc-source  First Aid Kit: closed ↔ open — the lid lifts on its right hinge and a bandage roll peeks out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'first-aid',
  title: 'First Aid Kit',
  category: 'health',
  tier: 'free',
  tags: ['first-aid', 'kit', 'emergency', 'medical', 'help'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    lid: { d: rect(3, 8, 18, 4, 1.5), origin: [21, 12], open: { rotate: 14, y: -1 } },
    handle: { d: 'M 9 8 L 9 6 L 15 6 L 15 8', origin: [21, 12], open: { rotate: 14, y: -1 } },
    body: { d: rect(3, 12, 18, 8, 2) },
    crossV: { d: line(12, 14, 12, 18), origin: [12, 16] },
    crossH: { d: line(10, 16, 14, 16), origin: [12, 16] },
    roll: { d: arc(8.5, 12, 2.5, 180, 360), origin: [8.5, 12], scale: 0, open: { scale: 1 } },
  },
  timing: { lid: { ease: 'outBack' }, handle: { ease: 'outBack' } },
  transitions: {
    'closed>open': { lid: { span: 0.7 }, handle: { span: 0.7 }, roll: { delay: 0.4, span: 0.6, ease: 'outBack' } },
    'open>closed': { roll: { span: 0.35 }, lid: { delay: 0.2, span: 0.8, ease: 'inOut' }, handle: { delay: 0.2, span: 0.8, ease: 'inOut' }, body: { delay: 0.85, span: 0.15 } },
  },
}));
