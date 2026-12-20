/** @mc-source  Passport → Stamped — the booklet opens into a two-page spread and the cover globe lands as a stamp with a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'passport-stamp',
  title: 'Passport to Stamp',
  category: 'travel',
  tier: 'paid',
  tags: ['passport', 'stamp', 'visa', 'border', 'travel', 'approved', 'verified', 'immigration', 'id'],
  states: ['passport', 'stamped'],
  duration: 660,
  parts: {
    body: { d: rect(5.5, 2.5, 13, 19, 1.8), stamped: { d: rect(2.5, 5, 19, 14, 1.8) } },
    spine: { d: line(12, 5, 12, 19), draw: 0, stamped: { draw: 1 } },
    globe: { d: circle(12, 10, 3.6), origin: [12, 10], stamped: { d: circle(16.6, 12, 2.7) } },
    meridian: { d: blob(ellipsePts(12, 10, 1.5, 3.6, 8)), origin: [12, 10], stamped: { scale: 0, opacity: 0 } },
    mark: {
      d: poly([8.4, 10], [12, 10], [15.6, 10]),
      origin: [12, 10],
      stamped: { d: poly([15.3, 12.1], [16.3, 13.1], [17.9, 11.1]) },
    },
    textA: { d: line(9, 16.6, 15, 16.6), stamped: { d: line(5, 10, 9.5, 10) } },
    textB: { d: line(5, 14, 9.5, 14), draw: 0, stamped: { draw: 1 } },
  },
  transitions: {
    'passport>stamped': {
      body: { span: 0.55, ease: 'inOut' },
      textA: { span: 0.55, ease: 'inOut' },
      spine: { delay: 0.3, span: 0.35, ease: 'out' },
      textB: { delay: 0.45, span: 0.3, ease: 'out' },
      meridian: { span: 0.25 },
      globe: { delay: 0.15, span: 0.65, ease: 'inOut', pop: 0.3 },
      meridian: { d: blob(ellipsePts(12, 10, 1.5, 3.6, 8)), origin: [12, 10], stamped: { scale: 0, opacity: 0 } },
    mark: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
    'stamped>passport': {
      textB: { span: 0.25 },
      spine: { span: 0.3 },
      globe: { span: 0.6, ease: 'inOut' },
      meridian: { delay: 0.7, span: 0.3, ease: 'out' },
      meridian: { d: blob(ellipsePts(12, 10, 1.5, 3.6, 8)), origin: [12, 10], stamped: { scale: 0, opacity: 0 } },
    mark: { span: 0.6, ease: 'inOut' },
      body: { delay: 0.2, span: 0.7, ease: 'inOut' },
      textA: { delay: 0.25, span: 0.7, ease: 'inOut' },
    },
  },
}));
