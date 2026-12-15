/** @mc-source  Comments Off: enabled ↔ disabled — the text lines fade out and a slash draws across the bubble, cutting a gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const bubble = 'M 21 15 A 2 2 0 0 1 19 17 L 7 17 L 3 21 L 3 5 A 2 2 0 0 1 5 3 L 19 3 A 2 2 0 0 1 21 5 Z';
const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'chat-disabled',
  title: 'Comments Off',
  category: 'messaging',
  tier: 'paid',
  tags: ['comments off', 'disable chat', 'turn off', 'closed', 'locked', 'read only'],
  states: ['enabled', 'disabled'],
  duration: 520,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, disabled: { draw: 1 } },
    bubble: { d: bubble, origin: [12, 10], mask: 'gap' },
    top: { d: line(7.5, 8, 16.5, 8), origin: [7.5, 8], disabled: { d: line(7.5, 8, 7.5, 8), opacity: 0 } },
    bottom: { d: line(7.5, 12, 13.5, 12), origin: [7.5, 12], disabled: { d: line(7.5, 12, 7.5, 12), opacity: 0 } },
    slash: { d: slash, draw: 0, disabled: { draw: 1 } },
  },
  transitions: {
    'enabled>disabled': {
      top: { span: 0.45, ease: 'in' },
      bottom: { span: 0.4, ease: 'in' },
      slash: { delay: 0.3, span: 0.7, ease: 'out' },
      gap: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'disabled>enabled': {
      slash: { span: 0.5 },
      gap: { span: 0.5 },
      top: { delay: 0.35, span: 0.65, ease: 'out' },
      bottom: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));
