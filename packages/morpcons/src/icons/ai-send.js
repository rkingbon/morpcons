/** @mc-source  AI send: send ↔ stop — the arrow launches away, a stop square pops in and the ring spins while generating. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'ai-send',
  title: 'AI Send / Stop',
  category: 'ai',
  tier: 'paid',
  tags: ['send', 'stop', 'prompt', 'submit', 'ai', 'chat', 'generate', 'cancel'],
  states: ['send', 'stop'],
  duration: 520,
  parts: {
    ring: { d: circle(12, 12, 9), stop: { draw: 0.72 } },
    shaft: { d: line(12, 7.5, 12, 16.5), stop: { draw: 0, y: -3 } },
    head: { d: poly([8, 11.5], [12, 7.5], [16, 11.5]), stop: { d: poly([9.5, 9], [12, 6.5], [14.5, 9]), y: -3, opacity: 0 } },
    square: { d: rect(9, 9, 6, 6, 1.5), fill: 1, scale: 0, stop: { scale: 1 } },
  },
  loops: { stop: (t) => ({ ring: { rotate: t * 0.4 } }) },
  transitions: {
    'send>stop': {
      shaft: { span: 0.45, ease: 'in' },
      head: { span: 0.45, ease: 'in' },
      square: { delay: 0.35, span: 0.65, ease: 'outBack' },
      ring: { delay: 0.2, span: 0.8 },
    },
    'stop>send': {
      square: { span: 0.4, ease: 'in' },
      shaft: { delay: 0.3, span: 0.7, ease: 'out' },
      head: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
