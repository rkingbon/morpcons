/** @mc-source  Ghost: idle ↔ scared — the ghost wobbles, pulls in its sides and its eyes pop wide open over a small O mouth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const body = (l, r, top) => {
  const w = r - l, s = w / 6;
  return `M ${l} 20 L ${l} 10 C ${l} 6 ${l + 3} ${top} 12 ${top} C ${r - 3} ${top} ${r} 6 ${r} 10 L ${r} 20 L ${r - s} 18.2 L ${r - 2 * s} 20 L 12 18.2 L ${l + 2 * s} 20 L ${l + s} 18.2 Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'ghost',
  title: 'Ghost',
  category: 'games',
  tier: 'paid',
  tags: ['ghost', 'spooky', 'halloween', 'phantom'],
  states: ['idle', 'scared'],
  duration: 520,
  parts: {
    body: { d: body(5, 19, 3), origin: [12, 20], scared: { d: body(6.2, 17.8, 2.5) } },
    eyeL: { d: circle(9.6, 10, 1.2), fill: 1, scared: { d: circle(9.6, 9.6, 1.8), fill: 0 } },
    eyeR: { d: circle(14.4, 10, 1.2), fill: 1, scared: { d: circle(14.4, 9.6, 1.8), fill: 0 } },
    mouth: { d: circle(12, 14.2, 0.2), opacity: 0, scared: { d: circle(12, 14.4, 1.1), opacity: 1 } },
  },
  transitions: {
    'idle>scared': {
      body: { span: 0.8, ease: 'outBack', wiggle: 6 },
      eyeL: { delay: 0.15, span: 0.6, ease: 'outBack' }, eyeR: { delay: 0.15, span: 0.6, ease: 'outBack' },
      mouth: { delay: 0.3, span: 0.6, ease: 'outBack' },
    },
    'scared>idle': { mouth: { span: 0.4 }, body: { delay: 0.1, span: 0.9 } },
  },
  loops: {
    idle: (t) => {
      const y = -0.6 * Math.sin(t / 420);
      return { body: { y }, eyeL: { y }, eyeR: { y } };
    },
    scared: (t) => {
      const x = 0.25 * Math.sin(t / 28);
      return { body: { x }, eyeL: { x }, eyeR: { x }, mouth: { x } };
    },
  },
}));
