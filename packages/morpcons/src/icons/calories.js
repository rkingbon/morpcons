/** @mc-source  Calories: low ↔ high — the small flame grows tall, an inner tongue lights and flickers. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const OUTER =
  'M 12 2.5 C 13 6 18.5 8.5 18.5 14.5 C 18.5 18.5 15.5 21.5 12 21.5 C 8.5 21.5 5.5 18.5 5.5 14.5 C 5.5 11.5 7 9.5 8.5 8 C 8.5 10 9.5 11.5 10.5 12 C 10.5 8.5 11 5 12 2.5 Z';
const INNER =
  'M 12 12.5 C 13.2 14 14.4 15 14.4 16.4 C 14.4 17.7 13.3 18.6 12 18.6 C 10.7 18.6 9.6 17.7 9.6 16.4 C 9.6 15 10.8 14 12 12.5 Z';

// Scale a path made of absolute x/y pairs about the flame's base.
const squash = (d, sx, sy, bx = 12, by = 21.5) => {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => {
    const v = parseFloat(n);
    const out = i++ % 2 === 0 ? bx + (v - bx) * sx : by + (v - by) * sy;
    return String(Math.round(out * 1000) / 1000);
  });
};

export default registerMorpCon(defineMorpCon({
  name: 'calories',
  title: 'Calories',
  category: 'fitness',
  tier: 'paid',
  tags: ['calories', 'burn', 'kcal', 'energy', 'fitness'],
  states: ['low', 'high'],
  duration: 560,
  parts: {
    outer: { d: squash(OUTER, 0.82, 0.6), origin: [12, 21.5], high: { d: OUTER } },
    inner: { d: squash(INNER, 0.5, 0.3), origin: [12, 18.6], opacity: 0, high: { d: INNER, opacity: 1 } },
  },
  loops: {
    high: (t) => ({
      outer: { scale: 1 + 0.03 * Math.sin(t / 110), rotate: 2.5 * Math.sin(t / 170) },
      inner: { scale: 1 + 0.12 * Math.sin(t / 90 + 1.3), rotate: -5 * Math.sin(t / 140) },
    }),
  },
  transitions: {
    'low>high': { outer: { ease: 'outBack' }, inner: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'high>low': { inner: { span: 0.4 }, outer: { delay: 0.15, span: 0.85, ease: 'inOut' } },
  },
}));
