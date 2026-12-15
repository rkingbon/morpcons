/** @mc-source  Docking Station: undocked ↔ docked — the laptop settles onto the slim dock and the dock light comes on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'docking-station',
  title: 'Docking Station',
  category: 'hardware',
  tier: 'paid',
  tags: ['dock', 'docking station', 'laptop', 'usb-c', 'desk', 'ports'],
  states: ['undocked', 'docked'],
  duration: 560,
  parts: {
    screen: { d: rect(6, 4, 12, 8.5, 1.5), y: -2, docked: { y: 0 } },
    base: { d: line(3.5, 14.5, 20.5, 14.5), y: -2, docked: { y: 0 } },
    dock: { d: rect(3, 16.5, 18, 5, 2.5), origin: [12, 19] },
    light: { d: line(15, 19, 17.5, 19), opacity: 0, docked: { opacity: 1 } },
  },
  transitions: {
    'undocked>docked': {
      screen: { span: 0.6, ease: 'in' },
      base: { span: 0.6, ease: 'in' },
      dock: { delay: 0.55, span: 0.45, pop: 0.04 },
      light: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'docked>undocked': { light: { span: 0.3 }, screen: { delay: 0.15, span: 0.85, ease: 'outBack' }, base: { delay: 0.15, span: 0.85, ease: 'outBack' } },
  },
}));
