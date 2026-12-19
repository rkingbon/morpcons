/** @mc-source  Swipe: left ↔ right — the profile card tilts and slides across, an x marking a left swipe and a heart a right one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const C = [12, 12];
const card = { origin: C, x: -2.6, rotate: -11, right: { x: 2.6, rotate: 11 } };
const heart = (cx, cy, s) => {
  const P = (x, y) => `${Math.round((cx + (x - 12) * s) * 100) / 100} ${Math.round((cy + (y - 11.8) * s) * 100) / 100}`;
  return `M ${P(12, 20)} C ${P(12, 20)} ${P(3, 14.6)} ${P(3, 8.6)} C ${P(3, 5.6)} ${P(5.4, 3.6)} ${P(8, 3.6)} C ${P(9.8, 3.6)} ${P(11.2, 4.6)} ${P(12, 6)} C ${P(12.8, 4.6)} ${P(14.2, 3.6)} ${P(16, 3.6)} C ${P(18.6, 3.6)} ${P(21, 5.6)} ${P(21, 8.6)} C ${P(21, 14.6)} ${P(12, 20)} ${P(12, 20)} Z`;
};
const X = [18.6, 5.6];
const H = [5.4, 5.6];

export default registerMorpCon(defineMorpCon({
  name: 'swipe-card',
  title: 'Swipe',
  category: 'community',
  tier: 'paid',
  tags: ['swipe', 'dating', 'match', 'like', 'pass', 'tinder'],
  states: ['left', 'right'],
  duration: 680,
  parts: {
    card: { d: rect(7.5, 5, 9, 14, 2), ...card },
    head: { d: circle(12, 10.6, 1.9), ...card },
    body: { d: 'M 9.6 16 A 2.4 2.4 0 0 1 14.4 16', ...card },
    x: { d: line(X[0] - 1.5, X[1] - 1.5, X[0] + 1.5, X[1] + 1.5) + ' ' + line(X[0] + 1.5, X[1] - 1.5, X[0] - 1.5, X[1] + 1.5), origin: X, right: { opacity: 0, scale: 0.3 } },
    heart: { d: heart(H[0], H[1], 0.2), origin: H, fill: 1, opacity: 0, scale: 0.3, right: { opacity: 1, scale: 1 } },
  },
  timing: {
    card: { span: 0.8, ease: 'outBack' },
    head: { span: 0.8, ease: 'outBack' },
    body: { span: 0.8, ease: 'outBack' },
    x: { span: 0.35 },
    heart: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'right>left': { heart: { delay: 0, span: 0.35, ease: 'inOut' }, x: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
