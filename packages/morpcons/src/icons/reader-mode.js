/** @mc-source  Reader Mode: off ↔ on — the cluttered page's sidebar and banner slide away and the text lines stretch into a clean column. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'reader-mode',
  title: 'Reader Mode',
  category: 'inclusive',
  tier: 'paid',
  tags: ['reader mode', 'reader view', 'simplify', 'reading', 'clean', 'focus'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    page: { d: rect(3, 3, 18, 18, 2.5) },
    side: { d: rect(6, 6.5, 3, 11, 1), on: { d: rect(6, 6.5, 0.5, 11, 0.25), x: -2, opacity: 0 } },
    l1: { d: line(12, 7.5, 18, 7.5), on: { d: line(7, 7.5, 17, 7.5) } },
    l2: { d: line(12, 10.5, 18, 10.5), on: { d: line(7, 10.5, 17, 10.5) } },
    l3: { d: line(12, 13.5, 18, 13.5), on: { d: line(7, 13.5, 17, 13.5) } },
    l4: { d: line(12, 16.5, 15.5, 16.5), on: { d: line(7, 16.5, 13.5, 16.5) } },
  },
  transitions: {
    'off>on': {
      side: { span: 0.5, ease: 'in' },
      l1: { delay: 0.3, span: 0.6, ease: 'outBack' }, l2: { delay: 0.35, span: 0.6, ease: 'outBack' },
      l3: { delay: 0.4, span: 0.6, ease: 'outBack' }, l4: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'on>off': {
      l1: { span: 0.55 }, l2: { delay: 0.05, span: 0.55 }, l3: { delay: 0.1, span: 0.55 }, l4: { delay: 0.15, span: 0.55 },
      side: { delay: 0.4, span: 0.6, ease: 'out' },
    },
  },
}));
