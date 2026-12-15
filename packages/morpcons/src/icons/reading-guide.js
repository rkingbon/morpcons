/** @mc-source  Reading Guide: off ↔ on — a highlight bar slides down onto the middle line of text and the lines around it dim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'reading-guide',
  title: 'Reading Guide',
  category: 'inclusive',
  tier: 'free',
  tags: ['reading', 'guide', 'ruler', 'dyslexia', 'focus', 'accessibility'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    l1: { d: line(5, 5, 19, 5), on: { opacity: 0.35 } },
    l2: { d: line(5, 12, 15, 12) },
    l3: { d: line(5, 19, 17.5, 19), on: { opacity: 0.35 } },
    bar: { d: rect(2, 1.5, 20, 7, 2), opacity: 0, on: { d: rect(2, 8.5, 20, 7, 2), opacity: 1 } },
  },
  transitions: {
    'off>on': { bar: { span: 0.75, ease: 'outBack' }, l1: { delay: 0.4, span: 0.6 }, l3: { delay: 0.4, span: 0.6 } },
    'on>off': { l1: { span: 0.5 }, l3: { span: 0.5 }, bar: { delay: 0.2, span: 0.8, ease: 'in' } },
  },
}));
