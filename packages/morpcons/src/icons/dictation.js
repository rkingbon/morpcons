/** @mc-source  Dictation: idle ↔ listening — the mic steps aside and shrinks while text lines grow out to its right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, rect } from '../shapes.js';

const rows = [[14.5, 8, 21], [14.5, 12, 20], [14.5, 16, 18]];
const text = {};
rows.forEach(([x0, y, x1], i) => {
  text[`t${i}`] = { d: line(x0, y, x1, y), draw: 0, listening: { draw: 1 } };
});
const M = [7.5, 9]; // listening mic centre

export default registerMorpCon(defineMorpCon({
  name: 'dictation',
  title: 'Dictation',
  category: 'inclusive',
  tier: 'paid',
  tags: ['dictation', 'speech to text', 'voice typing', 'mic', 'input', 'transcribe'],
  states: ['idle', 'listening'],
  duration: 600,
  parts: {
    capsule: { d: rect(9, 2.5, 6, 12, 3), origin: [12, 8.5], listening: { d: rect(5, 4.5, 5, 9, 2.5), origin: M } },
    cradle: { d: arc(12, 11, 7, 0, 180), listening: { d: arc(7.5, 11.5, 4.5, 0, 180) } },
    stand: { d: line(12, 18, 12, 21), listening: { d: line(7.5, 16, 7.5, 19.5) } },
    ...text,
  },
  transitions: {
    'idle>listening': {
      capsule: { span: 0.55, ease: 'out' }, cradle: { span: 0.55, ease: 'out' }, stand: { span: 0.55, ease: 'out' },
      t0: { delay: 0.4, span: 0.4, ease: 'out' }, t1: { delay: 0.5, span: 0.4, ease: 'out' }, t2: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'listening>idle': {
      t0: { span: 0.35 }, t1: { span: 0.35 }, t2: { span: 0.35 },
      capsule: { delay: 0.25, span: 0.75, ease: 'outBack' }, cradle: { delay: 0.25, span: 0.75, ease: 'outBack' }, stand: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
  },
  loops: {
    listening: (t) => {
      const s = Math.sin((t / 1000) * Math.PI * 2 * 1.1);
      return { capsule: { scale: 1 + 0.06 * s } };
    },
  },
}));
