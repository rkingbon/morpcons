/** @mc-source  Safe Search: off ↔ on — a shield rises into the magnifying glass's lens and fills solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const SH = 'M 10 6 L 13.2 7.2 L 13.2 9.8 C 13.2 11.6 11.6 12.8 10 13.6 C 8.4 12.8 6.8 11.6 6.8 9.8 L 6.8 7.2 Z';

export default registerMorpCon(defineMorpCon({
  name: 'safe-search',
  title: 'Safe Search',
  category: 'privacy',
  tier: 'paid',
  tags: ['safe search', 'content filter', 'family', 'search', 'explicit', 'kids'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    lens: { d: circle(10, 10, 7) },
    handle: { d: line(15, 15, 20.5, 20.5) },
    shield: { d: SH, origin: [10, 10], opacity: 0.4, scale: 0.75, y: 1.2, on: { opacity: 1, scale: 1, y: 0, fill: 1 } },
  },
  transitions: {
    'off>on': { shield: { span: 0.8, ease: 'outBack' }, lens: { delay: 0.5, span: 0.5, pop: 0.05 } },
    'on>off': { shield: { span: 0.6, ease: 'inOut' } },
  },
}));
