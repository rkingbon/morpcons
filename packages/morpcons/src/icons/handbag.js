/** @mc-source  Handbag: closed ↔ open — the clasp flips open and the flap lifts while the handle sways. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'handbag',
  title: 'Handbag',
  category: 'retail',
  tier: 'paid',
  tags: ['handbag', 'purse', 'accessories', 'fashion', 'clutch'],
  states: ['closed', 'open'],
  duration: 750,
  parts: {
    handle: { d: arc(12, 10, 6, 180, 360), origin: [12, 10] },
    body: { d: polygon([3.5, 10], [20.5, 10], [21.5, 21], [2.5, 21]) },
    flap: { d: poly([3.5, 10], [12, 15.5], [20.5, 10]), open: { d: poly([3.5, 10], [12, 4.5], [20.5, 10]) } },
    clasp: { d: circle(12, 15.5, 1.3), open: { d: circle(12, 6.5, 1.3) } },
  },
  timing: { flap: { span: 0.55, ease: 'outBack' }, clasp: { span: 0.6, ease: 'outBack' } },
  transitions: {
    'closed>open': { clasp: { delay: 0 }, flap: { delay: 0.1, span: 0.55 }, handle: { delay: 0.3, span: 0.7, wiggle: 10 } },
    'open>closed': { flap: { ease: 'inOut' }, clasp: { ease: 'inOut' }, handle: { delay: 0.3, span: 0.7, wiggle: 6 } },
  },
}));
