/** @mc-source  Hero Section: hidden ↔ shown — a big heading and a call-to-action button slide into the top of the page as the content pushes down below a divider. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const enter = { y: -3, opacity: 0, shown: { y: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'hero',
  title: 'Hero Section',
  category: 'layout',
  tier: 'paid',
  tags: ['hero', 'landing page', 'header', 'banner', 'above the fold', 'marketing'],
  states: ['hidden', 'shown'],
  duration: 700,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2) },
    title: { d: line(7, 8.5, 17, 8.5), ...enter },
    cta: { d: rect(9.25, 11, 5.5, 2.75, 1.375), ...enter },
    b0: { d: line(6.5, 9, 17.5, 9), shown: { d: line(3, 16.5, 21, 16.5) } },
    b1: { d: line(6.5, 12.5, 17.5, 12.5), shown: { y: 6, opacity: 0 } },
    b2: { d: line(6.5, 16, 13.5, 16), shown: { y: 4, opacity: 0 } },
  },
  timing: {
    b0: { span: 0.5, ease: 'inOut' },
    b1: { span: 0.4, ease: 'in' },
    b2: { span: 0.35, ease: 'in' },
    title: { delay: 0.35, span: 0.5, ease: 'outBack' },
    cta: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'shown>hidden': {
      title: { delay: 0, span: 0.35, ease: 'in' }, cta: { delay: 0, span: 0.35, ease: 'in' },
      b0: { delay: 0.3, span: 0.5 }, b1: { delay: 0.45, span: 0.45, ease: 'out' }, b2: { delay: 0.5, span: 0.45, ease: 'out' },
    },
  },
}));
