/** @mc-source  Sticker: idle ↔ peeled — the sticker's corner curls up and peels back across its face. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Rounded square whose bottom-right corner is cut at distance k from the corner.
const body = (k) => `M 7 3 L 17 3 Q 21 3 21 7 L 21 ${21 - k} L ${21 - k} 21 L 7 21 Q 3 21 3 17 L 3 7 Q 3 3 7 3 Z`;
// The curled-back flap, bulging toward the centre.
const flap = (k, b) => `M 21 ${21 - k} C ${21 - k * b} ${21 - k} ${21 - k} ${21 - k * b} ${21 - k} 21`;

export default registerMorpCon(defineMorpCon({
  name: 'sticker',
  title: 'Sticker',
  category: 'community',
  tier: 'paid',
  tags: ['sticker', 'decal', 'reaction', 'chat', 'emoji sticker', 'label'],
  states: ['idle', 'peeled'],
  duration: 640,
  parts: {
    body: { d: body(5), peeled: { d: body(10) } },
    flap: { d: flap(5, 0.55), peeled: { d: flap(10, 0.75) } },
  },
  timing: { body: { span: 0.9, ease: 'outBack' }, flap: { span: 0.9, ease: 'outBack' } },
}));
