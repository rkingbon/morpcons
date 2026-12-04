/** @mc-source  Shark: hidden ↔ surfaced — a dorsal fin rises out of the wavy water line and glides sideways. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const wave = (dy) => blob([[2, 17.5 + dy], [5.5, 16.2], [9, 17.5 + dy], [12.5, 16.2], [16, 17.5 + dy], [19.5, 16.2], [22, 17 + dy]], { closed: false });
const fin = (h) => blob([[5.5, 17, 0], [8.8, 17 - h * 0.45], [10.5, 17 - h, 0], [14.2, 17 - h * 0.55], [17.5, 17, 0]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'shark',
  title: 'Shark',
  category: 'creatures',
  tier: 'paid',
  tags: ['shark', 'ocean', 'fin', 'danger', 'sea'],
  states: ['hidden', 'surfaced'],
  duration: 560,
  parts: {
    fin: { d: fin(0), opacity: 0, surfaced: { d: fin(11), opacity: 1 } },
    wave: { d: wave(0) },
  },
  transitions: {
    'hidden>surfaced': {
      fin: { span: 0.75, ease: 'outBack' },
    },
    'surfaced>hidden': {
      fin: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    surfaced: (t) => ({ fin: { x: Math.sin(t / 500) * 1.6 } }),
  },
}));
