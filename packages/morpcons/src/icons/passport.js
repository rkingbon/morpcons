/** @mc-source  Passport: closed ↔ open — the cover swings left off the spine, revealing the photo page beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const closed = rect(5, 2.5, 14, 19, 2);

export default registerMorpCon(defineMorpCon({
  name: 'passport',
  title: 'Passport',
  category: 'trips',
  tier: 'free',
  tags: ['passport', 'travel', 'document', 'id', 'border'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    // The photo page sits under the cover; it slides out to the right half of the spread.
    page: { d: closed, opacity: 0, open: { d: rect(12, 3.5, 9.5, 17, 1.5), opacity: 1 } },
    cover: { d: closed, open: { d: rect(2.5, 3.5, 9.5, 17, 1.5) } },
    globe: { d: circle(12, 10, 3.5), open: { d: circle(7.25, 10, 1.5), opacity: 0 } },
    title: { d: line(9.5, 17, 14.5, 17), open: { d: line(5.5, 16, 9, 16), opacity: 0 } },
    photo: { d: rect(14.5, 6.5, 4.5, 5, 1), opacity: 0, open: { opacity: 1 } },
    text: { d: line(14.5, 15.5, 19, 15.5), draw: 0, open: { draw: 1 } },
  },
  transitions: {
    'closed>open': {
      globe: { span: 0.4 }, title: { span: 0.4 },
      page: { span: 0.75, ease: 'out' },
      cover: { delay: 0.1, span: 0.8, ease: 'outBack' },
      photo: { delay: 0.6, span: 0.4, pop: 0.2 },
      text: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'open>closed': {
      photo: { span: 0.3 }, text: { span: 0.3 },
      cover: { delay: 0.1, span: 0.75, ease: 'inOut' },
      page: { delay: 0.1, span: 0.8, ease: 'inOut' },
      globe: { delay: 0.6, span: 0.4 }, title: { delay: 0.6, span: 0.4 },
    },
  },
}));
