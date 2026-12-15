/** @mc-source  Sign Out Everywhere: signed-in ↔ signed-out — an exit arrow slides out across the laptop screen and the phone screen, one after the other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const phone = rect(14, 9, 8, 12.5, 2);

export default registerMorpCon(defineMorpCon({
  name: 'devices-sign-out',
  title: 'Sign Out Everywhere',
  category: 'identity',
  tier: 'paid',
  tags: ['sign out all', 'devices', 'sessions', 'log out everywhere', 'security', 'revoke'],
  states: ['signed-in', 'signed-out'],
  duration: 620,
  parts: {
    cut: { role: 'mask', d: phone, fill: 1, maskWidth: 2 },
    screen: { d: rect(2, 3, 16, 11, 2), mask: 'cut' },
    base: { d: line(2, 17.5, 11.5, 17.5) },
    phone: { d: phone },
    // laptop arrow
    lStem: { d: line(5, 8.5, 10.5, 8.5), x: -2.5, opacity: 0, 'signed-out': { x: 0, opacity: 1 } },
    lHead: { d: poly([8.5, 6.5], [10.5, 8.5], [8.5, 10.5]), x: -2.5, opacity: 0, 'signed-out': { x: 0, opacity: 1 } },
    // phone arrow
    pStem: { d: line(16, 15.25, 19.5, 15.25), x: -2, opacity: 0, 'signed-out': { x: 0, opacity: 1 } },
    pHead: { d: poly([17.75, 13.5], [19.5, 15.25], [17.75, 17]), x: -2, opacity: 0, 'signed-out': { x: 0, opacity: 1 } },
  },
  transitions: {
    'signed-in>signed-out': {
      lStem: { span: 0.6, ease: 'out' },
      lHead: { span: 0.6, ease: 'outBack' },
      pStem: { delay: 0.3, span: 0.6, ease: 'out' },
      pHead: { delay: 0.3, span: 0.6, ease: 'outBack' },
    },
    'signed-out>signed-in': {
      pStem: { span: 0.5, ease: 'in' },
      pHead: { span: 0.5, ease: 'in' },
      lStem: { delay: 0.2, span: 0.5, ease: 'in' },
      lHead: { delay: 0.2, span: 0.5, ease: 'in' },
    },
  },
}));
