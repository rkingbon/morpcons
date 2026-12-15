/** @mc-source  3D Printer: idle ↔ printing — the gantry lowers and sweeps back and forth while layers stack up beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'printer-3d',
  title: '3D Printer',
  category: 'hardware',
  tier: 'paid',
  tags: ['3d printer', 'printing', 'maker', 'prototype', 'additive', 'model'],
  states: ['idle', 'printing'],
  duration: 600,
  parts: {
    frame: { d: 'M 2.5 21 L 21.5 21 M 4 21 L 4 3 M 20 21 L 20 3' },
    rail: { d: line(4, 6, 20, 6), printing: { y: 1.5 } },
    nozzle: { d: polygon([10, 7], [14, 7], [14, 9.5], [12, 12], [10, 9.5]), printing: { y: 1.5 } },
    layer1: { d: line(7.5, 18, 16.5, 18), draw: 0, printing: { draw: 1 } },
    layer2: { d: line(8.5, 15, 15.5, 15), draw: 0, printing: { draw: 1 } },
  },
  transitions: {
    'idle>printing': {
      nozzle: { span: 0.4, ease: 'out' },
      rail: { span: 0.4, ease: 'out' },
      layer1: { delay: 0.25, span: 0.4, ease: 'linear' },
      layer2: { delay: 0.6, span: 0.4, ease: 'linear' },
    },
    'printing>idle': { layer2: { span: 0.4 }, layer1: { delay: 0.2, span: 0.4 }, nozzle: { delay: 0.4, span: 0.6, ease: 'outBack' }, rail: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
  loops: {
    printing: (t) => ({ nozzle: { x: 2.5 * Math.sin(t / 300) } }),
  },
}));
