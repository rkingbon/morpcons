/** @mc-source  Import Contacts: idle ↔ imported — the arrow drops into the contact card, the single avatar gives way and person rows stack up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const away = { opacity: 0, scale: 0.4 };
const AV = [12, 15];
const dot = (y) => ({ d: circle(7.5, y, 1.3), fill: 1, origin: [7.5, y], opacity: 0, y: -2, imported: { opacity: 1, y: 0 } });
const row = (y, x2) => ({ d: line(10.5, y, x2, y), draw: 0, imported: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'contacts-import',
  title: 'Import Contacts',
  category: 'people',
  tier: 'paid',
  tags: ['import contacts', 'sync contacts', 'upload', 'csv', 'address book', 'crm'],
  states: ['idle', 'imported'],
  duration: 760,
  parts: {
    card: { d: rect(3, 9, 18, 12, 2) },
    shaft: { d: line(12, 2, 12, 7), imported: { y: 4, opacity: 0 } },
    tip: { d: poly([9.5, 4.5], [12, 7], [14.5, 4.5]), imported: { y: 4, opacity: 0 } },
    avH: { d: circle(12, 13.2, 1.7), origin: AV, imported: away },
    avB: { d: 'M 9 18.5 A 3 3 0 0 1 15 18.5', origin: AV, imported: away },
    d1: dot(13),
    r1: row(13, 17),
    d2: dot(17),
    r2: row(17, 15.5),
  },
  timing: {
    shaft: { span: 0.35, ease: 'in' },
    tip: { span: 0.35, ease: 'in' },
    avH: { delay: 0.25, span: 0.3, ease: 'in' },
    avB: { delay: 0.25, span: 0.3, ease: 'in' },
    d2: { delay: 0.45, span: 0.35, ease: 'outBack' },
    r2: { delay: 0.5, span: 0.3, ease: 'out' },
    d1: { delay: 0.6, span: 0.35, ease: 'outBack' },
    r1: { delay: 0.65, span: 0.3, ease: 'out' },
  },
  transitions: {
    'imported>idle': {
      d1: { delay: 0, span: 0.3 }, r1: { delay: 0, span: 0.3 }, d2: { delay: 0, span: 0.3 }, r2: { delay: 0, span: 0.3 },
      avH: { delay: 0.25, span: 0.45, ease: 'outBack' }, avB: { delay: 0.25, span: 0.45, ease: 'outBack' },
      shaft: { delay: 0.4, span: 0.5, ease: 'out' }, tip: { delay: 0.4, span: 0.5, ease: 'out' },
    },
  },
}));
