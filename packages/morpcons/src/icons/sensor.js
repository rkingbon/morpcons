/** @mc-source  Sensor: idle ↔ detecting — the lens fills and a second pair of arcs pulses out on both sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const C = [12, 12];
const waves = (r, span, on) => ({
  [`${on}L`]: { d: arc(12, 12, r, 180 - span, 180 + span), origin: C },
  [`${on}R`]: { d: arc(12, 12, r, -span, span), origin: C },
});
const inner = waves(6.5, 40, 'in');
const outer = waves(10, 35, 'out');
for (const k of Object.keys(outer)) Object.assign(outer[k], { draw: 0, opacity: 0, scale: 0.8, detecting: { draw: 1, opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'sensor',
  title: 'Sensor',
  category: 'hardware',
  tier: 'paid',
  tags: ['sensor', 'detect', 'motion', 'proximity', 'iot', 'smart'],
  states: ['idle', 'detecting'],
  duration: 520,
  parts: {
    lens: { d: circle(12, 12, 2.5), origin: C, detecting: { fill: 1 } },
    ...inner,
    ...outer,
  },
  transitions: {
    'idle>detecting': {
      lens: { span: 0.4, pop: 0.15 },
      inL: { span: 0.4, pop: 0.06 },
      inR: { span: 0.4, pop: 0.06 },
      outL: { delay: 0.3, span: 0.7, ease: 'out' },
      outR: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'detecting>idle': { outL: { span: 0.5 }, outR: { span: 0.5 }, lens: { delay: 0.3, span: 0.6 } },
  },
  loops: {
    detecting: (t) => {
      const a = 0.55 + 0.45 * Math.cos(t / 220);
      const b = 0.55 + 0.45 * Math.cos(t / 220 - 1.2);
      return { inL: { opacity: a }, inR: { opacity: a }, outL: { opacity: b }, outR: { opacity: b } };
    },
  },
}));
