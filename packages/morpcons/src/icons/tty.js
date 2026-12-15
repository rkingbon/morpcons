/** @mc-source  TTY: idle ↔ typing — the handset lifts off its cradle while the keys tap in turn under it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const keys = [[7.5, 15.4], [12, 15.4], [16.5, 15.4]];
const keyParts = {};
keys.forEach(([x, y], i) => {
  keyParts[`k${i}`] = { d: circle(x, y, 0.5), fill: 1, origin: [x, y] };
});

export default registerMorpCon(defineMorpCon({
  name: 'tty',
  title: 'TTY',
  category: 'inclusive',
  tier: 'paid',
  tags: ['tty', 'text telephone', 'deaf', 'relay', 'phone', 'typing'],
  states: ['idle', 'typing'],
  duration: 520,
  parts: {
    // handset lying across the top: grip arc + ear and mouth pieces
    grip: { d: arc(12, 12.5, 7.5, 214, 326), typing: { y: -1.2 } },
    ear: { d: rect(2.5, 6.5, 5, 3, 1.5), origin: [5, 8], typing: { y: -1.2, rotate: -6 } },
    mouth: { d: rect(16.5, 6.5, 5, 3, 1.5), origin: [19, 8], typing: { y: -1.2, rotate: 6 } },
    // keyboard
    board: { d: rect(3, 12, 18, 9, 2) },
    ...keyParts,
    space: { d: line(9, 18.3, 15, 18.3) },
  },
  transitions: {
    'idle>typing': {
      grip: { ease: 'outBack' }, ear: { ease: 'outBack' }, mouth: { ease: 'outBack' },
      k0: { delay: 0.2, span: 0.3, pop: 0.6 }, k1: { delay: 0.4, span: 0.3, pop: 0.6 }, k2: { delay: 0.6, span: 0.3, pop: 0.6 },
    },
  },
  loops: {
    typing: (t) => {
      const p = (t / 1000) * 3;
      const k = (i) => ({ scale: 1 + 0.5 * Math.max(0, Math.sin((p - i * 0.33) * Math.PI * 2)) ** 4, opacity: 1 });
      return { k0: k(0), k1: k(1), k2: k(2) };
    },
  },
}));
