/** @mc-source  Edge Swipe: idle ↔ swiped — a fingertip on the screen's left edge slides inward and a panel edge follows it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'edge-swipe',
  title: 'Edge Swipe',
  category: 'cursors',
  tier: 'paid',
  tags: ['edge swipe', 'back gesture', 'swipe in', 'mobile', 'navigation', 'gesture'],
  states: ['idle', 'swiped'],
  duration: 600,
  parts: {
    phone: { d: rect(5, 2, 14, 20, 2.5) },
    panel: { d: line(7.5, 5, 7.5, 19), opacity: 0, swiped: { d: line(12, 5, 12, 19), opacity: 1 } },
    finger: { d: circle(5, 12, 2), swiped: { d: circle(14.5, 12, 2) } },
  },
  timing: {
    finger: { span: 0.75, ease: 'inOut' },
    panel: { delay: 0.12, span: 0.8, ease: 'inOut' },
  },
}));
