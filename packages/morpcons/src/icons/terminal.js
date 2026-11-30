/** @mc-source  Terminal: idle ↔ running — a command types out and the cursor blinks after it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'terminal',
  title: 'Terminal',
  category: 'developer',
  tier: 'paid',
  tags: ['terminal', 'console', 'command line', 'shell', 'cli', 'prompt', 'run', 'running'],
  states: ['idle', 'running'],
  duration: 520,
  parts: {
    window: { d: rect(2.5, 4, 19, 16, 2.5) },
    prompt: { d: poly([6.5, 9], [9.5, 12], [6.5, 15]), origin: [8, 12] },
    text: { d: line(11.5, 15, 14, 15), draw: 0, running: { draw: 1 } },
    cursor: { d: line(12, 15, 15.5, 15), running: { d: line(17, 15, 18.5, 15) } },
  },
  loops: {
    running: (t) => ({ cursor: { opacity: 0.55 + 0.45 * Math.tanh(4 * Math.cos((t / 900) * Math.PI * 2)) } }),
  },
  transitions: {
    'idle>running': { prompt: { pop: 0.2, span: 0.5 }, text: { delay: 0.15, span: 0.7, ease: 'linear' }, cursor: { delay: 0.15, span: 0.7, ease: 'linear' } },
    'running>idle': { text: { span: 0.6 }, cursor: { span: 0.7 } },
  },
}));
