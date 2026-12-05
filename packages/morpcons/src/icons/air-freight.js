/** @mc-source  Air Freight: idle ↔ flying — the winged box noses up and takes off to the upper right, leaving a dashed curved trail behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const craft = (d) => ({ d, origin: [12, 13.5], flying: { rotate: -16, x: 2, y: -3.5 } });
const trail = (d) => ({ d, draw: 0, flying: { draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'air-freight',
  title: 'Air Freight',
  category: 'shipping',
  tier: 'paid',
  tags: ['air freight', 'air cargo', 'airmail', 'international', 'plane'],
  states: ['idle', 'flying'],
  duration: 640,
  parts: {
    box: craft(rect(8.5, 10, 7, 7, 1)),
    tape: craft(line(12, 10, 12, 12.5)),
    wingL: craft(polygon([8.5, 12], [2.5, 15], [8.5, 16])),
    wingR: craft(polygon([15.5, 12], [21.5, 15], [15.5, 16])),
    t1: trail(line(2.5, 21, 4.5, 20.3)),
    t2: trail(line(7, 19.4, 8.8, 18.4)),
  },
  transitions: {
    'idle>flying': {
      box: { span: 0.8, ease: 'inOut' }, tape: { span: 0.8, ease: 'inOut' }, wingL: { span: 0.8, ease: 'inOut' }, wingR: { span: 0.8, ease: 'inOut' },
      t1: { delay: 0.4, span: 0.3, ease: 'out' }, t2: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'flying>idle': {
      t1: { span: 0.3 }, t2: { span: 0.3 },
      box: { delay: 0.15, span: 0.85, ease: 'outBack' }, tape: { delay: 0.15, span: 0.85, ease: 'outBack' },
      wingL: { delay: 0.15, span: 0.85, ease: 'outBack' }, wingR: { delay: 0.15, span: 0.85, ease: 'outBack' },
    },
  },
  loops: {
    flying: (t) => {
      const f = { y: 0.4 * Math.sin(t / 260) };
      return { box: f, tape: f, wingL: f, wingR: f };
    },
  },
}));
