/** @mc-source  Menu ↔ Close */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'menu',
  title: 'Menu',
  category: 'navigation',
  tier: 'free',
  tags: ['hamburger', 'close', 'x', 'navigation', 'drawer'],
  states: ['menu', 'close'],
  duration: 420,
  parts: {
    top: { d: line(4, 6, 20, 6), close: { d: line(6, 6, 18, 18) } },
    mid: { d: line(4, 12, 20, 12), close: { d: line(12, 12, 12, 12), opacity: 0 } },
    bottom: { d: line(4, 18, 20, 18), close: { d: line(6, 18, 18, 6) } },
  },
  timing: {
    mid: { span: 0.55 },
    top: { delay: 0.1, span: 0.9, ease: 'outBack' },
    bottom: { delay: 0.1, span: 0.9, ease: 'outBack' },
  },
}));
