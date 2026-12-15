/** @mc-source  Switch Access: idle ↔ pressed — the big dome switch presses down and a scan ring ripples outward above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, rect } from '../shapes.js';

const dome = (h) => `M 7 14.5 C 7 ${14.5 - h} 17 ${14.5 - h} 17 14.5 Z`;
const R = [12, 14];

export default registerMorpCon(defineMorpCon({
  name: 'switch-access',
  title: 'Switch Access',
  category: 'inclusive',
  tier: 'paid',
  tags: ['switch access', 'switch control', 'motor', 'button', 'assistive', 'input'],
  states: ['idle', 'pressed'],
  duration: 520,
  parts: {
    base: { d: rect(3, 14.5, 18, 5.5, 2) },
    dome: { d: dome(7.5), pressed: { d: dome(4), fill: 1 } },
    ring1: { d: arc(R[0], R[1], 8, 215, 325), origin: R, opacity: 0, pressed: { d: arc(R[0], R[1], 8.5, 210, 330), opacity: 1 } },
    ring2: { d: arc(R[0], R[1], 9.5, 225, 315), origin: R, opacity: 0, pressed: { d: arc(R[0], R[1], 11.5, 225, 315), opacity: 1 } },
  },
  transitions: {
    'idle>pressed': { dome: { span: 0.4, ease: 'out' }, ring1: { delay: 0.3, span: 0.5, ease: 'out' }, ring2: { delay: 0.45, span: 0.55, ease: 'out' } },
    'pressed>idle': { ring2: { span: 0.35 }, ring1: { span: 0.4 }, dome: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  },
  loops: {
    pressed: (t) => ({ ring1: { opacity: 0.6 + 0.4 * Math.cos(t / 260) }, ring2: { opacity: 0.6 + 0.4 * Math.cos(t / 260 - 1.3) } }),
  },
}));
