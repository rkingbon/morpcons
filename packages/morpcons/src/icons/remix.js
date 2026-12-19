/** @mc-source  Remix: original ↔ remixed — the two overlapping squares swing around each other along the curved arrows and trade places. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, rect } from '../shapes.js';

const C = [12, 12];
const swap = { origin: C, remixed: { rotate: 180 } };

export default registerMorpCon(defineMorpCon({
  name: 'remix',
  title: 'Remix',
  category: 'community',
  tier: 'paid',
  tags: ['remix', 'duet', 'mashup', 'derivative', 'fork', 'creative'],
  states: ['original', 'remixed'],
  duration: 720,
  parts: {
    back: { d: rect(11, 5, 8, 8, 2), ...swap },
    front: { d: rect(5, 11, 8, 8, 2), fill: 1, ...swap },
    a1: { d: arc(12, 12, 8.5, 197, 250) + ' ' + arcHead(12, 12, 8.5, 250, 2.4), origin: C },
    a2: { d: arc(12, 12, 8.5, 17, 70) + ' ' + arcHead(12, 12, 8.5, 70, 2.4), origin: C },
  },
  timing: {
    back: { span: 0.85, ease: 'inOut' },
    front: { span: 0.85, ease: 'inOut' },
    a1: { delay: 0.5, span: 0.5, pop: 0.12 },
    a2: { delay: 0.5, span: 0.5, pop: 0.12 },
  },
}));
