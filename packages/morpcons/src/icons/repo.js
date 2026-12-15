/** @mc-source  Repository: private ↔ public — the padlock on the cover springs open as its shackle lifts out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// Book: spine with a rounded foot, cover from the spine to the right edge.
const book = 'M 4.5 19 L 4.5 5 A 2.5 2.5 0 0 1 7 2.5 L 19.5 2.5 L 19.5 21.5 L 7 21.5 A 2.5 2.5 0 0 1 4.5 19 A 2.5 2.5 0 0 1 7 16.5 L 19.5 16.5';
const cx = 12.25;

export default registerMorpCon(defineMorpCon({
  name: 'repo',
  title: 'Repository',
  category: 'developer',
  tier: 'paid',
  tags: ['repository', 'repo', 'project', 'source', 'git', 'codebase'],
  states: ['private', 'public'],
  duration: 560,
  parts: {
    book: { d: book },
    body: { d: rect(cx - 3, 10, 6, 4.5, 1) },
    // the right leg pulls out of the body: an open padlock
    shackle: {
      d: `M ${cx - 1.6} 10 L ${cx - 1.6} 8.7 A 1.6 1.6 0 0 1 ${cx + 1.6} 8.7 L ${cx + 1.6} 10`,
      public: { d: `M ${cx - 1.6} 10 L ${cx - 1.6} 6.7 A 1.6 1.6 0 0 1 ${cx + 1.6} 6.7 L ${cx + 1.6} 7.4` },
    },
  },
  transitions: {
    'private>public': { shackle: { ease: 'outBack' }, body: { delay: 0.3, span: 0.5, hop: 0.6 } },
    'public>private': { shackle: { ease: 'inOut' }, body: { delay: 0.6, span: 0.4, pop: 0.08 } },
  },
}));
