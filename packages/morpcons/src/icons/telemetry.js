/** @mc-source  Telemetry: idle ↔ streaming — the line graph scrolls left as a new point comes in and the arcs above pulse. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly } from '../shapes.js';

const DIM = 0.35;
// the streaming graph is the idle graph shifted one step left with a new point at the end
const idle = poly([3, 19], [7.5, 15.5], [11, 18], [15.5, 13.5], [21, 17]);
const stream = poly([3, 15.5], [6.5, 18], [11, 13.5], [16.5, 17], [21, 14]);

export default registerMorpCon(defineMorpCon({
  name: 'telemetry',
  title: 'Telemetry',
  category: 'networks',
  tier: 'paid',
  tags: ['telemetry', 'metrics', 'monitoring', 'stream', 'data', 'observability'],
  states: ['idle', 'streaming'],
  duration: 600,
  parts: {
    graph: { d: idle, streaming: { d: stream } },
    head: { d: circle(21, 17, 1), fill: 1, origin: [21, 17], opacity: 0, streaming: { d: circle(21, 14, 1), opacity: 1 } },
    near: { d: arc(12, 10, 3.5, 230, 310), origin: [12, 10], opacity: DIM, streaming: { opacity: 1 } },
    far: { d: arc(12, 10, 7, 232, 308), origin: [12, 10], opacity: DIM, streaming: { opacity: 1 } },
  },
  loops: {
    streaming: (t) => {
      const wave = (i) => 0.45 + 0.55 * Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1200 - i * 0.25))), 2);
      return { near: { opacity: wave(0) }, far: { opacity: wave(1) } };
    },
  },
  transitions: {
    'idle>streaming': {
      graph: { span: 0.7, ease: 'inOut' },
      head: { delay: 0.55, span: 0.45, pop: 0.6 },
      near: { delay: 0.2, span: 0.4 }, far: { delay: 0.35, span: 0.4 },
    },
    'streaming>idle': { head: { span: 0.3 }, graph: { delay: 0.15, span: 0.7 }, far: { span: 0.4 }, near: { delay: 0.15, span: 0.4 } },
  },
}));
