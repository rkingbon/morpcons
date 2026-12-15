/** @mc-source  Sine Wave: idle ↔ oscillating — the wave swells and shifts phase along the axis, then keeps sliding with a pulsing amplitude. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const wave = (amp, phase) =>
  blob(Array.from({ length: 13 }, (_, i) => {
    const x = 3.5 + (i * 17) / 12;
    return [x, 12 - amp * Math.sin(((x - 3.5) / 17) * Math.PI * 4 + phase)];
  }), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'sine-wave',
  title: 'Sine Wave',
  category: 'math',
  tier: 'paid',
  tags: ['sine', 'wave', 'trigonometry', 'frequency', 'oscillation'],
  states: ['idle', 'oscillating'],
  duration: 720,
  parts: {
    axis: { d: line(2, 12, 22, 12), opacity: 0.45 },
    wave: { d: wave(3.5, 0), origin: [12, 12], oscillating: { d: wave(5.5, Math.PI) } },
  },
  timing: {
    axis: { span: 0.5 },
    wave: { span: 1, ease: 'outBack' },
  },
  loops: {
    oscillating: (t) => {
      const s = Math.sin(t / 260);
      return { wave: { x: s * 1.2, scale: 1 + 0.06 * Math.sin(t / 180) } };
    },
  },
}));
