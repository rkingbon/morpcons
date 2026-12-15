/** @mc-source  Promotions: idle ↔ new — the price tag inside the envelope swings on its hole and a dot pops onto it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polygon, rect } from '../shapes.js';

const PIVOT = [10.3, 15.5];

export default registerMorpCon(defineMorpCon({
  name: 'promotions',
  title: 'Promotions',
  category: 'inbox',
  tier: 'paid',
  tags: ['promotions', 'offers', 'deals', 'marketing', 'promo', 'tab'],
  states: ['idle', 'new'],
  duration: 640,
  parts: {
    body: { d: rect(2, 4, 20, 16, 2) },
    flap: { d: poly([2, 5.5], [12, 10.5], [22, 5.5]) },
    tag: { d: polygon([6.5, 15.5], [9.5, 12.5], [17.5, 12.5], [17.5, 18.5], [9.5, 18.5]), origin: PIVOT, new: { rotate: -9 } },
    dot: { d: circle(10.6, 15.5, 0.9), fill: 1, origin: PIVOT, opacity: 0, scale: 0.2, new: { opacity: 1, scale: 1, rotate: -9 } },
  },
  timing: {
    tag: { span: 0.9, ease: 'spring' },
    dot: { delay: 0.3, span: 0.6, ease: 'outBack' },
  },
}));
