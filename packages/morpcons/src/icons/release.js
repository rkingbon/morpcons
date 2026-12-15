/** @mc-source  Release: draft ↔ published — the dashed tag outline closes up solid and a star pops out of its hole. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, sparkle } from '../shapes.js';

const tag =
  'M 3 4.5 A 1.5 1.5 0 0 1 4.5 3 L 11.4 3 A 1.5 1.5 0 0 1 12.5 3.4 L 20.6 11.5 A 1.5 1.5 0 0 1 20.6 13.6 ' +
  'L 13.6 20.6 A 1.5 1.5 0 0 1 11.5 20.6 L 3.4 12.5 A 1.5 1.5 0 0 1 3 11.4 Z';

// Short cuts across the outline that turn it into dashes while it's a draft.
const k = 1.1; // half-length of a diagonal cut
const cuts = [
  line(8, 1.5, 8, 4.5), line(3 - 1.5, 8, 3 + 1.5, 8),
  line(15.2 - k, 6.1 + k, 15.2 + k, 6.1 - k), line(17.9 - k, 8.8 + k, 17.9 + k, 8.8 - k),
  line(17.1 - k, 17.1 - k, 17.1 + k, 17.1 + k),
  line(8.8 + k, 17.9 - k, 8.8 - k, 17.9 + k),
  line(6.1 + k, 15.2 - k, 6.1 - k, 15.2 + k),
];

export default registerMorpCon(defineMorpCon({
  name: 'release',
  title: 'Release',
  category: 'developer',
  tier: 'paid',
  tags: ['release', 'version', 'tag', 'changelog', 'publish', 'semver'],
  states: ['draft', 'published'],
  duration: 560,
  parts: {
    gaps: { role: 'mask', d: cuts.join(' '), maskWidth: 1.2, published: { draw: 0 } },
    tag: { d: tag, mask: 'gaps' },
    hole: { d: circle(7.5, 7.5, 1), origin: [7.5, 7.5], fill: 1, published: { scale: 0, opacity: 0 } },
    star: {
      d: sparkle(7.5, 7.5, 0.6, 0.3), fill: 1, opacity: 0,
      published: { d: sparkle(12.5, 12.5, 4, 1.4), opacity: 1 },
    },
  },
  transitions: {
    'draft>published': {
      gaps: { span: 0.5 },
      hole: { delay: 0.3, span: 0.3 },
      star: { delay: 0.35, span: 0.65, ease: 'outBack', pop: 0.15 },
    },
    'published>draft': { star: { span: 0.5, ease: 'in' }, hole: { delay: 0.4, span: 0.4 }, gaps: { delay: 0.3, span: 0.7 } },
  },
}));
