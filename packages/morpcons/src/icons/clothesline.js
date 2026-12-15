/** @mc-source  Clothesline: empty → hung — a shirt and a sock drop onto the sagging line and the pegs clip down onto them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const shirt = polygon([3.5, 9.5], [6.5, 7.5], [11, 7.5], [14, 9.5], [12.8, 11.8], [11, 11], [11, 17], [6.5, 17], [6.5, 11], [4.7, 11.8]);
const sock = polygon([16, 7.5], [19.5, 7.5], [19.5, 12.5], [21.3, 14.5], [19.8, 16.5], [16, 13.5]);
const drop = { opacity: 0, y: -5 };
const hang = { opacity: 1, y: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'clothesline',
  title: 'Clothesline',
  category: 'household',
  tier: 'paid',
  tags: ['clothesline', 'laundry', 'dry', 'pegs', 'outdoor'],
  states: ['empty', 'hung'],
  duration: 680,
  parts: {
    rope: { d: 'M 2 5.5 C 8 7.2 16 7.2 22 5.5', hung: { d: 'M 2 5.5 C 8 8.6 16 8.6 22 5.5' } },
    shirt: { d: shirt, ...drop, hung: hang },
    sock: { d: sock, ...drop, hung: hang },
    pegA: { d: line(8.8, 4.5, 8.8, 6.5), opacity: 0, y: -3, hung: { opacity: 1, y: 1 } },
    pegB: { d: line(17.8, 4.5, 17.8, 6.5), opacity: 0, y: -3, hung: { opacity: 1, y: 0.8 } },
  },
  transitions: {
    'empty>hung': {
      shirt: { span: 0.5, ease: 'outBack' }, sock: { delay: 0.15, span: 0.5, ease: 'outBack' },
      rope: { delay: 0.3, span: 0.4, ease: 'outBack' },
      pegA: { delay: 0.6, span: 0.4, ease: 'out' }, pegB: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'hung>empty': { pegA: { span: 0.3 }, pegB: { span: 0.3 }, shirt: { delay: 0.25, span: 0.5, ease: 'in' }, sock: { delay: 0.3, span: 0.5, ease: 'in' }, rope: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
