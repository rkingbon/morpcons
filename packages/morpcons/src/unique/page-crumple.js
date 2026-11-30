/** @mc-source  Page → Crumpled Ball — the sheet scrunches up: its outline wads into a ball and the text lines turn into creases. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, poly, resample } from '../shapes.js';

// Crumpled ball: 14 points around (12, 12.4), alternating bulges and dents, slightly irregular.
const R = [8.6, 7.2, 8.9, 7.4, 8.4, 7, 8.8, 7.5, 8.5, 7.1, 8.9, 7.3, 8.3, 7.2];
const ball = R.map((r, i) => {
  const a = ((-90 + i * (360 / 14) + (i % 3) * 4) * Math.PI) / 180;
  return [12 + r * Math.cos(a), 12.4 + r * Math.sin(a), i % 2 ? 0.25 : 0.6];
});
// Page with a dog-eared corner, resampled to the same 14 points.
const page = align(resample([[5, 2.5, 0], [14, 2.5, 0], [19, 7.5, 0], [19, 21.5, 0], [5, 21.5, 0]], 14), ball);

export default registerMorpCon(defineMorpCon({
  name: 'page-crumple',
  title: 'Page to Crumpled Ball',
  category: 'communication',
  tier: 'paid',
  tags: ['page', 'paper', 'crumple', 'discard', 'trash', 'draft', 'rewrite', 'scrap', 'delete'],
  states: ['page', 'crumpled'],
  duration: 640,
  parts: {
    body: { d: blob(page), crumpled: { d: blob(ball) } },
    // Folded corner and text lines crumple into creases.
    fold: { d: poly([14, 2.5], [14, 7.5], [19, 7.5]), crumpled: { d: poly([6.6, 9.6], [10, 11.2], [8.6, 14.8]) } },
    text1: { d: poly([8.5, 12], [12, 12], [15.5, 12]), crumpled: { d: poly([12.4, 6.4], [13.6, 9.8], [17.2, 11.4]) } },
    text2: { d: poly([8.5, 15.5], [12, 15.5], [15.5, 15.5]), crumpled: { d: poly([11.6, 14.2], [14.4, 15.4], [15.4, 18]) } },
    text3: { d: poly([8.5, 18.5], [10.5, 18.5], [12.5, 18.5]), crumpled: { d: poly([9, 17.6], [10.5, 18.5], [12, 17.6]), draw: 0 } },
  },
  transitions: {
    'page>crumpled': {
      text3: { span: 0.3 },
      fold: { span: 0.6, ease: 'inOut' },
      text1: { span: 0.6, ease: 'inOut' },
      text2: { span: 0.6, ease: 'inOut' },
      body: { delay: 0.1, span: 0.75, ease: 'spring', wiggle: 6 },
    },
    'crumpled>page': {
      body: { span: 0.8, ease: 'inOut' },
      fold: { delay: 0.15, span: 0.75, ease: 'inOut' },
      text1: { delay: 0.2, span: 0.75, ease: 'inOut' },
      text2: { delay: 0.2, span: 0.75, ease: 'inOut' },
      text3: { delay: 0.6, span: 0.4 },
    },
  },
}));
