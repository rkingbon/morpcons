/** @mc-source  IoT Device: offline ↔ online — the waves above the chip light up outward and its core turns on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const DIM = 0.3;

export default registerMorpCon(defineMorpCon({
  name: 'iot-device',
  title: 'IoT Device',
  category: 'networks',
  tier: 'paid',
  tags: ['iot', 'smart device', 'sensor', 'connected', 'device', 'internet of things'],
  states: ['offline', 'online'],
  duration: 540,
  parts: {
    chip: { d: rect(7, 11.5, 10, 9, 2) },
    pinL1: { d: line(4, 14, 7, 14) },
    pinL2: { d: line(4, 18, 7, 18) },
    pinR1: { d: line(17, 14, 20, 14) },
    pinR2: { d: line(17, 18, 20, 18) },
    core: { d: circle(12, 16, 1), fill: 1, origin: [12, 16], opacity: 0, scale: 0.4, online: { opacity: 1, scale: 1 } },
    near: { d: arc(12, 11, 4, 230, 310), origin: [12, 11], opacity: DIM, online: { opacity: 1 } },
    far: { d: arc(12, 11, 8, 232, 308), origin: [12, 11], opacity: DIM, online: { opacity: 1 } },
  },
  transitions: {
    'offline>online': {
      core: { span: 0.4, ease: 'out', pop: 0.5 },
      near: { delay: 0.3, span: 0.35, pop: 0.1 },
      far: { delay: 0.5, span: 0.4, pop: 0.06 },
    },
    'online>offline': { far: { span: 0.4 }, near: { delay: 0.15, span: 0.4 }, core: { delay: 0.4, span: 0.4 } },
  },
}));
