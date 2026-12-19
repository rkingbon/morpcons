/** @mc-source  Tip Jar: idle ↔ tipped — a coin drops through the open mouth into the jar and the level line rises. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const jar = 'M 7.5 9 L 7.5 10.5 C 5.6 11.6 5 13 5 15 L 5 19 A 2.5 2.5 0 0 0 7.5 21.5 L 16.5 21.5 A 2.5 2.5 0 0 0 19 19 L 19 15 C 19 13 18.4 11.6 16.5 10.5 L 16.5 9';
const O = [14.5, 4.4];
const drop = { origin: O, rotate: 20, tipped: { x: -2.5, y: 12, opacity: 0, scale: 0.6, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'tip-jar',
  title: 'Tip Jar',
  category: 'community',
  tier: 'paid',
  tags: ['tip', 'tip jar', 'donation', 'support creator', 'coins', 'gratuity'],
  states: ['idle', 'tipped'],
  duration: 760,
  parts: {
    jar: { d: jar },
    rim: { d: line(6, 9, 18, 9) },
    level: { d: line(8, 18.5, 16, 18.5), tipped: { d: line(7.5, 15.5, 16.5, 15.5) } },
    coin: { d: circle(14.5, 4.4, 2.4), ...drop },
    mark: { d: line(14.5, 3.4, 14.5, 5.4), ...drop },
  },
  timing: { coin: { span: 0.5, ease: 'in' }, mark: { span: 0.5, ease: 'in' }, level: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  transitions: {
    'tipped>idle': { level: { delay: 0, span: 0.5 }, coin: { delay: 0.3, span: 0.7, ease: 'out' }, mark: { delay: 0.3, span: 0.7, ease: 'out' } },
  },
}));
