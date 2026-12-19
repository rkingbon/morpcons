/** @mc-source  Redact: visible ↔ redacted — solid black bars slide across two of the page's text lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';
const bar = (y, w) => ({ d: rect(8, y - 0.8, 1.6, 1.6, 0.8), fill: 1, opacity: 0, redacted: { d: rect(8, y - 0.8, w, 1.6, 0.8), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'redact',
  title: 'Redact',
  category: 'documents',
  tier: 'paid',
  tags: ['redact', 'censor', 'black out', 'privacy', 'hide text'],
  states: ['visible', 'redacted'],
  duration: 600,
  parts: {
    page: { d: PAGE },
    fold: { d: FOLD },
    l1: { d: line(8.5, 11, 15.5, 11) },
    l2: { d: line(8.5, 14.5, 14.5, 14.5) },
    l3: { d: line(8.5, 18, 13, 18) },
    b1: bar(11, 8),
    b3: bar(18, 7.5),
  },
  timing: {
    b1: { span: 0.6, ease: 'out' },
    b3: { delay: 0.25, span: 0.6, ease: 'out' },
  },
  transitions: { 'redacted>visible': { b1: { delay: 0.25, span: 0.6, ease: 'inOut' }, b3: { delay: 0, span: 0.6, ease: 'inOut' } } },
}));
