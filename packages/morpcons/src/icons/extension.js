/** @mc-source  Extension: disabled ↔ enabled — the tilted puzzle piece slides into place, clicks and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const piece = 'M 4.5 7.5 L 8.5 7.5 A 2.2 2.2 0 1 1 12.5 7.5 L 16.5 7.5 L 16.5 11.5 A 2.2 2.2 0 1 1 16.5 15.5 L 16.5 19.5 L 4.5 19.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'extension',
  title: 'Extension',
  category: 'developer',
  tier: 'paid',
  tags: ['extension', 'plugin', 'add-on', 'addon', 'integration', 'install'],
  states: ['disabled', 'enabled'],
  duration: 540,
  parts: {
    piece: { d: piece, origin: [12, 12], x: -1, y: 1, rotate: -12, enabled: { x: 0, y: 0, rotate: 0, fill: 1 } },
  },
  transitions: {
    'disabled>enabled': { piece: { ease: 'inOut', pop: 0.1 } },
    'enabled>disabled': { piece: { ease: 'outBack' } },
  },
}));
