/** @mc-source  Coral Reef: healthy ↔ bleached — the branching coral fades and shrinks to stubs while the fish swims away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const CORAL = (k) => [
  `M 11 20.5 L 11 ${16 - 7 * k}`,
  `M 11 16 L ${11 - 3 * k} ${16 - 3 * k} L ${11 - 3 * k} ${16 - 9 * k}`,
  `M ${11 - 3 * k} ${16 - 3 * k} L ${11 - 5.5 * k} ${16 - 5 * k}`,
  `M 11 14 L ${11 + 3.5 * k} ${14 - 3.5 * k} L ${11 + 3.5 * k} ${14 - 8 * k}`,
].join(' ');
const FISH = 'M 21.5 15 C 20.3 13 17.6 13 16.5 15 C 17.6 17 20.3 17 21.5 15 M 16.5 15 L 14.8 13.6 L 14.8 16.4 Z';

export default registerMorpCon(defineMorpCon({
  name: 'coral',
  title: 'Coral Reef',
  category: 'ecology',
  tier: 'paid',
  tags: ['coral', 'reef', 'ocean', 'bleaching', 'marine'],
  states: ['healthy', 'bleached'],
  duration: 760,
  parts: {
    rock: { d: line(4, 20.5, 18, 20.5) },
    coral: { d: CORAL(1), bleached: { d: CORAL(0.55), opacity: 0.4 } },
    fish: { d: FISH, origin: [18, 15], bleached: { x: 5, opacity: 0 } },
  },
  timing: { coral: { span: 0.8 }, fish: { span: 0.5, ease: 'in' } },
  transitions: { 'bleached>healthy': { fish: { delay: 0.4, span: 0.6, ease: 'out' } } },
}));
