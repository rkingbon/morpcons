/** @mc-source  Kiosk: idle ↔ active — the start bar on the portrait screen grows into a lit panel. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'kiosk',
  title: 'Kiosk',
  category: 'hardware',
  tier: 'paid',
  tags: ['kiosk', 'self service', 'terminal', 'check-in', 'screen', 'stand'],
  states: ['idle', 'active'],
  duration: 520,
  parts: {
    screen: { d: rect(6.5, 2.5, 11, 13, 2) },
    post: { d: line(12, 15.5, 12, 20.5) },
    base: { d: line(8, 21, 16, 21) },
    panel: { d: rect(9.5, 11.5, 5, 1, 0.5), fill: 1, active: { d: rect(9.5, 5, 5, 8, 1) } },
  },
  transitions: {
    'idle>active': { panel: { span: 0.75, ease: 'outBack' }, screen: { delay: 0.5, span: 0.4, pop: 0.03 } },
    'active>idle': { panel: { span: 0.7, ease: 'inOut' } },
  },
}));
