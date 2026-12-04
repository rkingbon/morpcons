/** @mc-source  Volcano: dormant ↔ erupting — the smoke wisp lifts away and lava bursts from the crater in three arcs that keep pulsing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polygon } from '../shapes.js';

// Cone with a notched crater rim.
const cone = polygon([2.5, 20.5], [8.5, 10.5], [10.5, 11.8], [13.5, 11.8], [15.5, 10.5], [21.5, 20.5]);
const smoke = (dy) => blob([[12, 9 - dy], [10.8, 7 - dy], [13.2, 5 - dy], [12, 3 - dy]], { closed: false });
// Lava arcs: left, middle, right, all starting just above the crater.
const arcs = [
  blob([[10.8, 9], [9.2, 5.6], [6.2, 4.2]], { closed: false }),
  blob([[12, 8.5], [12.1, 6], [12, 3]], { closed: false }),
  blob([[13.2, 9], [14.8, 5.6], [17.8, 4.2]], { closed: false }),
];

export default registerMorpCon(defineMorpCon({
  name: 'volcano',
  title: 'Volcano',
  category: 'outdoors',
  tier: 'paid',
  tags: ['volcano', 'eruption', 'lava', 'mountain', 'geology'],
  states: ['dormant', 'erupting'],
  duration: 620,
  parts: {
    cone: { d: cone },
    smoke: { d: smoke(0), erupting: { d: smoke(2), opacity: 0, draw: 0 } },
    ...Object.fromEntries(arcs.map((d, i) => [`l${i}`, { d, origin: [12, 10], draw: 0, erupting: { draw: 1 } }])),
  },
  loops: {
    erupting: (t) => {
      const out = {};
      arcs.forEach((_, i) => { out[`l${i}`] = { scale: 1 + 0.07 * Math.sin(t / 260 + i * 1.4) }; });
      return out;
    },
  },
  transitions: {
    'dormant>erupting': {
      smoke: { span: 0.4, ease: 'out' },
      cone: { span: 0.45, shake: 0.5 },
      l1: { delay: 0.25, span: 0.5, ease: 'out' },
      l0: { delay: 0.35, span: 0.55, ease: 'out' },
      l2: { delay: 0.42, span: 0.55, ease: 'out' },
    },
    'erupting>dormant': {
      l0: { span: 0.45, ease: 'in' }, l1: { span: 0.45, ease: 'in' }, l2: { span: 0.45, ease: 'in' },
      smoke: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));
