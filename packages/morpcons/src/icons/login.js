/** @mc-source  Sign in ↔ Sign out — the arrow walks in through the door, a new one walks back out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'login',
  title: 'Sign In / Out',
  category: 'identity',
  tier: 'paid',
  tags: ['login', 'logout', 'sign in', 'sign out', 'enter', 'exit', 'door', 'account'],
  states: ['signed-out', 'signed-in'],
  duration: 560,
  parts: {
    door: { d: 'M 15 3 L 19 3 A 2 2 0 0 1 21 5 L 21 19 A 2 2 0 0 1 19 21 L 15 21' },
    // entering arrow (shown when signed out)
    inStem: { d: line(3, 12, 15, 12), 'signed-in': { d: line(15, 12, 15, 12), opacity: 0 } },
    inHead: { d: poly([10, 7], [15, 12], [10, 17]), 'signed-in': { x: 5, opacity: 0 } },
    // exiting arrow (shown when signed in)
    outStem: { d: line(15, 12, 15, 12), opacity: 0, 'signed-in': { d: line(15, 12, 3, 12), opacity: 1 } },
    outHead: { d: poly([10, 7], [5, 12], [10, 17]), x: 7, opacity: 0, 'signed-in': { x: -1, opacity: 1 } },
  },
  timing: {
    inStem: { span: 0.5, ease: 'in' },
    inHead: { span: 0.5, ease: 'in' },
    outStem: { delay: 0.45, span: 0.55, ease: 'out' },
    outHead: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'signed-in>signed-out': {
      outStem: { delay: 0, span: 0.5, ease: 'in' },
      outHead: { delay: 0, span: 0.5, ease: 'in' },
      inStem: { delay: 0.45, span: 0.55, ease: 'out' },
      inHead: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
  },
}));
