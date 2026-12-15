/** @mc-source  Breaking News: idle ↔ breaking — a ticker bar slides out under the screen with scrolling text and a flash mark pops in the corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect, sparkle } from '../shapes.js';

const FL = [17.3, 6.8];

export default registerMorpCon(defineMorpCon({
  name: 'breaking-news',
  title: 'Breaking News',
  category: 'alerts',
  tier: 'paid',
  tags: ['breaking news', 'news alert', 'headline', 'urgent', 'live news', 'ticker'],
  states: ['idle', 'breaking'],
  duration: 700,
  parts: {
    screen: { d: rect(2, 2.5, 20, 12.5, 2) },
    head1: { d: line(6, 7, 18, 7), breaking: { d: line(6, 7, 12.5, 7) } },
    head2: { d: line(6, 10.8, 15, 10.8), breaking: { d: line(6, 10.8, 13.5, 10.8) } },
    stand: { d: line(9, 19, 15, 19), breaking: { opacity: 0, d: line(12, 19, 12, 19) } },
    bar: { d: rect(2, 17, 1, 5, 1.5), opacity: 0, breaking: { d: rect(2, 17, 20, 5, 1.5), opacity: 1 } },
    tick: { d: 'M 5.5 19.5 L 9.5 19.5 M 12 19.5 L 18.5 19.5', draw: 0, opacity: 0, x: 4, breaking: { draw: 1, opacity: 1, x: 0 } },
    flash: { d: sparkle(FL[0], FL[1], 3.2, 1), origin: FL, opacity: 0, scale: 0, breaking: { opacity: 1, scale: 1 } },
  },
  loops: { breaking: (t) => ({ flash: { scale: 1 + Math.sin(t / 200) * 0.1, rotate: Math.sin(t / 400) * 8 } }) },
  timing: {
    stand: { span: 0.3 },
    bar: { span: 0.55, ease: 'out' },
    tick: { delay: 0.35, span: 0.6, ease: 'out' },
    head1: { span: 0.5 }, head2: { span: 0.5 },
    flash: { delay: 0.4, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'breaking>idle': { flash: { delay: 0, span: 0.35, ease: 'in' }, tick: { delay: 0, span: 0.35 }, bar: { delay: 0.2, span: 0.5, ease: 'inOut' }, stand: { delay: 0.5, span: 0.4 } },
  },
}));
