/** @mc-source  International Shipping: domestic ↔ international — the box steps aside to the corner and a globe draws in behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const globe = (d) => ({ d, draw: 0, mask: 'gap', international: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'international',
  title: 'International Shipping',
  category: 'shipping',
  tier: 'free',
  tags: ['international', 'worldwide', 'global', 'overseas', 'cross border'],
  states: ['domestic', 'international'],
  duration: 640,
  parts: {
    gap: { role: 'mask', d: rect(6, 6, 12, 12, 1.5), fill: 1, international: { d: rect(11, 11, 10, 10, 1.5) } },
    earth: globe(circle(10, 10, 7.5)),
    meridian: globe('M 10 2.5 C 6.5 5.5 6.5 14.5 10 17.5 C 13.5 14.5 13.5 5.5 10 2.5'),
    equator: globe(line(2.5, 10, 17.5, 10)),
    box: { d: rect(6, 6, 12, 12, 1.5), international: { d: rect(12, 12, 9, 9, 1.5) } },
    tape: { d: line(12, 6, 12, 10), international: { d: line(16.5, 12, 16.5, 14.5) } },
  },
  transitions: {
    'domestic>international': {
      box: { span: 0.55, ease: 'outBack' }, tape: { span: 0.55, ease: 'outBack' }, gap: { span: 0.55, ease: 'outBack' },
      earth: { delay: 0.3, span: 0.7, ease: 'out' }, meridian: { delay: 0.45, span: 0.55, ease: 'out' }, equator: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'international>domestic': {
      earth: { span: 0.5 }, meridian: { span: 0.5 }, equator: { span: 0.5 },
      box: { delay: 0.35, span: 0.65, ease: 'outBack' }, tape: { delay: 0.35, span: 0.65, ease: 'outBack' }, gap: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));
