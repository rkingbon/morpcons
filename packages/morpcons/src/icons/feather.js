/** @mc-source  Feather: idle ↔ floating — the feather tips and sways side to side as it drifts down. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const leaf = blob([
  [6, 18, 0], [11.7, 16.9], [15.6, 14], [18.2, 10], [19.5, 4.5, 0], [14, 5.8], [10, 8.4], [7.1, 12.3],
]);
const FLOAT = { rotate: -22, x: -0.5, y: 1.5 };

export default registerMorpCon(defineMorpCon({
  name: 'feather',
  title: 'Feather',
  category: 'creatures',
  tier: 'paid',
  tags: ['feather', 'light', 'bird', 'quill', 'soft'],
  states: ['idle', 'floating'],
  duration: 600,
  parts: {
    leaf: { d: leaf, floating: FLOAT },
    quill: { d: line(3.6, 20.4, 15, 9), floating: FLOAT },
  },
  transitions: {
    'idle>floating': {
      leaf: { span: 0.9, ease: 'outBack' },
      quill: { span: 0.9, ease: 'outBack' },
    },
    'floating>idle': {
      leaf: { span: 0.8, ease: 'inOut' },
      quill: { span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    floating: (t) => {
      const m = { rotate: Math.sin(t / 520) * 14, x: Math.sin(t / 520 + 1.2) * 1.2, y: Math.sin(t / 700) * 0.8 };
      return { leaf: m, quill: m };
    },
  },
}));
