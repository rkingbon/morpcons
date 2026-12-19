/** @mc-source  SSL Certificate: insecure ↔ secure — the address bar's warning triangle flips into a small padlock. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const O = [7, 12];
const out = { origin: O, secure: { opacity: 0, scale: 0.3, rotate: -60 } };
const inn = { origin: O, opacity: 0, scale: 0.3, rotate: 60, secure: { opacity: 1, scale: 1, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'ssl',
  title: 'SSL Certificate',
  category: 'privacy',
  tier: 'paid',
  tags: ['ssl', 'https', 'tls', 'certificate', 'secure site', 'browser'],
  states: ['insecure', 'secure'],
  duration: 600,
  parts: {
    bar: { d: rect(1.5, 6, 21, 12, 4) },
    url: { d: line(13, 12, 18.5, 12) },
    tri: { d: polygon([7, 8.6], [10.4, 15], [3.6, 15]), ...out },
    excl: { d: `${line(7, 11, 7, 12.2)} ${circle(7, 14.2, 0.1)}`, ...out },
    body: { d: rect(4.5, 11.5, 5, 4, 1), ...inn },
    shackle: { d: 'M 5.6 11.5 L 5.6 10.3 A 1.4 1.4 0 0 1 8.4 10.3 L 8.4 11.5', ...inn },
  },
  transitions: {
    'insecure>secure': { tri: { span: 0.45, ease: 'in' }, excl: { span: 0.45, ease: 'in' }, body: { delay: 0.4, span: 0.6, ease: 'outBack' }, shackle: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'secure>insecure': { body: { span: 0.45, ease: 'in' }, shackle: { span: 0.45, ease: 'in' }, tri: { delay: 0.4, span: 0.6, ease: 'outBack' }, excl: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
