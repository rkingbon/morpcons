/** @mc-source  Touchscreen: idle ↔ tapped — the fingertip presses onto the screen and a ripple ring spreads from the touch point. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, rect } from '../shapes.js';

const finger = 'M 11.5 22 L 11.5 12 A 2.25 2.25 0 0 1 16 12 L 16 22';
const fingerFill = 'M 11.5 22 L 11.5 12 A 2.25 2.25 0 0 1 16 12 L 16 22 Z';
const T = [13.75, 11.5];
const raised = { y: 1.5 };

export default registerMorpCon(defineMorpCon({
  name: 'touchscreen',
  title: 'Touchscreen',
  category: 'hardware',
  tier: 'paid',
  tags: ['touchscreen', 'touch', 'tap', 'screen', 'kiosk', 'input'],
  states: ['idle', 'tapped'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: fingerFill, fill: 1, maskWidth: 2.2, ...raised, tapped: { y: 0 } },
    screen: { d: rect(3, 3, 18, 13, 2), mask: 'cut' },
    finger: { d: finger, ...raised, tapped: { y: 0 } },
    ripple: { d: arc(T[0], T[1], 2.5, 200, 340), origin: T, opacity: 0, tapped: { d: arc(T[0], T[1], 5, 200, 340), opacity: 1 } },
  },
  transitions: {
    'idle>tapped': {
      cut: { span: 0.35, ease: 'in' },
      finger: { span: 0.35, ease: 'in' },
      ripple: { delay: 0.3, span: 0.7, ease: 'out' },
      screen: { delay: 0.3, span: 0.4, pop: 0.03 },
    },
    'tapped>idle': { ripple: { span: 0.45 }, cut: { delay: 0.2, span: 0.6, ease: 'outBack' }, finger: { delay: 0.2, span: 0.6, ease: 'outBack' } },
  },
  loops: {
    tapped: (t) => ({ ripple: { opacity: 0.6 + 0.4 * Math.cos(t / 260) } }),
  },
}));
