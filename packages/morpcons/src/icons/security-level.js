/** @mc-source  Security Level: low → medium → high — the signal bars inside the shield fill in from one to three. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const SHIELD = 'M 12 2.5 L 19.5 5.5 L 19.5 12 C 19.5 16.8 15.8 19.9 12 21.5 C 8.2 19.9 4.5 16.8 4.5 12 L 4.5 5.5 Z';
const off = { opacity: 0.25, scale: 1, origin: [12, 15] };

export default registerMorpCon(defineMorpCon({
  name: 'security-level',
  title: 'Security Level',
  category: 'privacy',
  tier: 'paid',
  tags: ['security level', 'strength', 'protection', 'risk', 'score', 'settings'],
  states: ['low', 'medium', 'high'],
  duration: 520,
  parts: {
    shield: { d: SHIELD },
    b1: { d: line(8.5, 15, 8.5, 12.5) },
    b2: { d: line(12, 15, 12, 10), ...off, medium: { opacity: 1 }, high: { opacity: 1 } },
    b3: { d: line(15.5, 15, 15.5, 7.5), ...off, high: { opacity: 1 } },
  },
  timing: { b2: { span: 0.6, pop: 0.25, ease: 'out' }, b3: { span: 0.6, pop: 0.25, ease: 'out' } },
  transitions: { 'high>low': { b2: { pop: 0 }, b3: { pop: 0 }, shield: { pop: 0.05 } } },
}));
