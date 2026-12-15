/** @mc-source  Birthday: idle ↔ celebrating — the candle on the calendar day lights up and its flame keeps flickering. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const W = [12, 14.2];
const FLAME = blob([[12, 10, 0], [13.7, 12.7], [12, 14.2], [10.3, 12.7]]);

export default registerMorpCon(defineMorpCon({
  name: 'birthday',
  title: 'Birthday',
  category: 'time',
  tier: 'paid',
  tags: ['birthday', 'anniversary', 'date', 'celebrate', 'event'],
  states: ['idle', 'celebrating'],
  duration: 600,
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5) },
    header: { d: line(3, 8.5, 21, 8.5) },
    ringL: { d: line(8, 2.5, 8, 5.5) },
    ringR: { d: line(16, 2.5, 16, 5.5) },
    candle: { d: rect(9.8, 16, 4.4, 3.5, 0.8) },
    wick: { d: line(12, 16, 12, 14.6) },
    flame: { d: FLAME, origin: W, opacity: 0, scale: 0, celebrating: { opacity: 1, scale: 1 } },
  },
  loops: {
    celebrating: (t) => ({ flame: { scale: 1 + 0.08 * Math.sin(t / 90), rotate: 6 * Math.sin(t / 130) } }),
  },
  timing: {
    flame: { span: 0.7, ease: 'outBack' },
  },
  transitions: {
    'celebrating>idle': { flame: { span: 0.4, ease: 'in' } },
  },
}));
