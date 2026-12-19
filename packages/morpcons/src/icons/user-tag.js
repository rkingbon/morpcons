/** @mc-source  Tag Person: untagged ↔ tagged — a label tag pops out from the person's shoulder, its pointer aimed at them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

const BODY = 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21';
const O = [14, 17.5];
const TAG = polygon([14, 17.5], [16.8, 14.2], [21.6, 14.2], [21.6, 20.8], [16.8, 20.8]);
const pop = { origin: O, opacity: 0, scale: 0.2, rotate: -25, tagged: { opacity: 1, scale: 1, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'user-tag',
  title: 'Tag Person',
  category: 'people',
  tier: 'paid',
  tags: ['tag person', 'mention', 'photo tag', 'label', 'identify', 'people tag'],
  states: ['untagged', 'tagged'],
  duration: 580,
  parts: {
    m: { role: 'mask', d: TAG, fill: 1, maskWidth: 2.4, ...pop },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: BODY, mask: 'm' },
    tag: { d: TAG, ...pop },
    hole: { d: circle(18.6, 17.5, 0.9), fill: 1, ...pop },
  },
  timing: {
    m: { span: 0.65, ease: 'outBack' },
    tag: { span: 0.65, ease: 'outBack' },
    hole: { delay: 0.15, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'tagged>untagged': { m: { span: 0.45, ease: 'in' }, tag: { span: 0.45, ease: 'in' }, hole: { delay: 0, span: 0.4, ease: 'in' } },
  },
}));
