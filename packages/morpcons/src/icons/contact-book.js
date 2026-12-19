/** @mc-source  Contacts: closed ↔ open — the cover with a person on it swings back to reveal a tabbed page of entries. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const away = { opacity: 0, scale: 0.5 };
const entry = (y, x2) => ({ d: line(9.5, y, x2, y), draw: 0, open: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'contact-book',
  title: 'Contacts',
  category: 'people',
  tier: 'free',
  tags: ['contacts', 'address book', 'phonebook', 'directory', 'people', 'crm'],
  states: ['closed', 'open'],
  duration: 640,
  parts: {
    page: { d: rect(6.5, 2.5, 13, 19, 2), opacity: 0, open: { opacity: 1 } },
    cover: { d: rect(4, 2.5, 15.5, 19, 2), open: { d: rect(2.5, 3.5, 3, 17, 1.4) } },
    head: { d: circle(11.75, 9.5, 2.5), origin: [11.75, 12], open: away },
    body: { d: 'M 7.75 17 A 4 4 0 0 1 15.75 17', origin: [11.75, 12], open: away },
    tabs: { d: `${line(19.5, 7, 21.5, 7)} ${line(19.5, 12, 21.5, 12)} ${line(19.5, 17, 21.5, 17)}` },
    e1: entry(8, 16.5),
    e2: entry(12, 16.5),
    e3: entry(16, 14),
  },
  timing: {
    cover: { span: 0.55, ease: 'inOut' },
    page: { span: 0.3 },
    head: { span: 0.35, ease: 'in' },
    body: { span: 0.35, ease: 'in' },
    e1: { delay: 0.4, span: 0.4, ease: 'out' },
    e2: { delay: 0.5, span: 0.4, ease: 'out' },
    e3: { delay: 0.6, span: 0.4, ease: 'out' },
  },
  transitions: {
    'open>closed': {
      e1: { delay: 0, span: 0.3 }, e2: { delay: 0, span: 0.3 }, e3: { delay: 0, span: 0.3 },
      cover: { delay: 0.2, span: 0.6 }, page: { delay: 0.7, span: 0.3 },
      head: { delay: 0.55, span: 0.45, ease: 'outBack' }, body: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
  },
}));
