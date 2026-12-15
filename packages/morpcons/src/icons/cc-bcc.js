/** @mc-source  CC / BCC: to → cc → bcc — a single recipient gains a second person beside it, who then turns dashed (hidden copy). */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const HEAD = circle(9, 7.5, 3);
const BODY = 'M 3.5 18 A 5.5 5.5 0 0 1 14.5 18';
// second person as segments: closed gaps = solid, open gaps = dashed
const seg = (gap) => [
  ...[0, 1, 2, 3, 4, 5].map((i) => arc(16.5, 6.5, 2.6, -90 + i * 60 + gap, -30 + i * 60 - gap)),
  ...[0, 1, 2].map((i) => arc(17, 16.5, 4.5, 180 + i * 60 + gap, 240 + i * 60 - gap)),
].join(' ');
const one = { x: 3, cc: { x: 0 }, bcc: { x: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'cc-bcc',
  title: 'CC / BCC',
  category: 'inbox',
  tier: 'paid',
  tags: ['cc', 'bcc', 'carbon copy', 'recipients', 'email', 'fields'],
  states: ['to', 'cc', 'bcc'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: `${HEAD} ${BODY} Z`, fill: 1, maskWidth: 2.4, ...one },
    second: { d: seg(0), mask: 'm', x: -3, opacity: 0, cc: { x: 0, opacity: 1 }, bcc: { d: seg(13), x: 0, opacity: 1 } },
    head: { d: HEAD, ...one },
    body: { d: BODY, ...one },
    field: { d: line(3, 21, 21, 21) },
  },
  timing: {
    m: { span: 0.6, ease: 'inOut' },
    head: { span: 0.6, ease: 'inOut' },
    body: { span: 0.6, ease: 'inOut' },
    second: { delay: 0.2, span: 0.8, ease: 'outBack' },
  },
}));
