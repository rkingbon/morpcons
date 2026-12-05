/** @mc-source  Travel Journal: closed ↔ written — the strap slips off, the journal opens into a spread, lines write in and a photo drops onto the facing page. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const closed = rect(5, 2.5, 14, 19, 2);
const write = (x1, y, x2) => ({ d: line(x1, y, x2, y), draw: 0, written: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'travel-journal',
  title: 'Travel Journal',
  category: 'trips',
  tier: 'paid',
  tags: ['travel', 'journal', 'diary', 'notes', 'memories'],
  states: ['closed', 'written'],
  duration: 650,
  parts: {
    page: { d: closed, opacity: 0, written: { d: rect(12, 3.5, 9.5, 17, 1.5), opacity: 1 } },
    cover: { d: closed, written: { d: rect(2.5, 3.5, 9.5, 17, 1.5) } },
    strap: { d: line(15.5, 2.5, 15.5, 21.5), written: { d: line(19, 3.5, 19, 20.5), opacity: 0 } },
    l1: write(5, 8, 9.5),
    l2: write(5, 11.5, 9.5),
    l3: write(5, 15, 8),
    photo: { d: rect(14.5, 7, 4.5, 4.5, 0.5), origin: [16.75, 9.25], opacity: 0, y: -3, rotate: -20, written: { opacity: 1, y: 0, rotate: 8 } },
    peak: { d: poly([14.5, 16.5], [16.25, 14.5], [19, 17]), draw: 0, written: { draw: 1 } },
  },
  transitions: {
    'closed>written': {
      strap: { span: 0.3 },
      page: { delay: 0.1, span: 0.5, ease: 'out' },
      cover: { delay: 0.15, span: 0.55, ease: 'outBack' },
      l1: { delay: 0.45, span: 0.25, ease: 'linear' }, l2: { delay: 0.6, span: 0.25, ease: 'linear' }, l3: { delay: 0.75, span: 0.25, ease: 'linear' },
      photo: { delay: 0.55, span: 0.45, ease: 'outBack' },
      peak: { delay: 0.7, span: 0.3 },
    },
    'written>closed': {
      l1: { span: 0.25 }, l2: { span: 0.25 }, l3: { span: 0.25 }, photo: { span: 0.3 }, peak: { span: 0.25 },
      cover: { delay: 0.2, span: 0.6 }, page: { delay: 0.2, span: 0.6 },
      strap: { delay: 0.75, span: 0.25 },
    },
  },
}));
