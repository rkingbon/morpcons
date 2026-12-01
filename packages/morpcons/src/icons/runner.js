/** @mc-source  Running: idle ↔ running — the standing figure leans into a stride and speed lines trail behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const BODY = ['head', 'torso', 'armF', 'armB', 'legF', 'legB'];

export default registerMorpCon(defineMorpCon({
  name: 'runner',
  title: 'Running',
  category: 'fitness',
  tier: 'free',
  tags: ['running', 'run', 'jog', 'cardio', 'runner'],
  states: ['idle', 'running'],
  duration: 560,
  parts: {
    head: { d: circle(12, 4.5, 2), running: { d: circle(15, 4.5, 2) } },
    torso: { d: line(12, 8.5, 12, 14), running: { d: line(13.5, 8.5, 11.5, 14) } },
    armF: { d: poly([12, 9.5], [14.5, 12], [15.5, 15]), running: { d: poly([13.3, 9.5], [16.5, 11.5], [19, 10]) } },
    armB: { d: poly([12, 9.5], [9.5, 12], [8.5, 15]), running: { d: poly([13.3, 9.5], [10, 10.5], [8, 13.5]) } },
    legF: { d: poly([12, 14], [13.5, 17.5], [14, 21.5]), running: { d: poly([11.5, 14], [15.5, 16], [14.5, 20.5]) } },
    legB: { d: poly([12, 14], [10.5, 17.5], [10, 21.5]), running: { d: poly([11.5, 14], [9.5, 17.5], [5.5, 19]) } },
    speed1: { d: line(3, 7.5, 7, 7.5), draw: 0, running: { draw: 1 } },
    speed2: { d: line(2.5, 11.5, 5.5, 11.5), draw: 0, running: { draw: 1 } },
  },
  loops: {
    running: (t) => {
      const b = -0.6 * Math.abs(Math.sin(t / 150));
      const o = Object.fromEntries(BODY.map((k) => [k, { y: b }]));
      o.speed1 = { x: -0.8 * Math.sin(t / 150) };
      o.speed2 = { x: -0.8 * Math.sin(t / 150 + 1.5) };
      return o;
    },
  },
  transitions: {
    'idle>running': {
      ...Object.fromEntries(BODY.map((k) => [k, { span: 0.75, ease: 'outBack' }])),
      speed1: { delay: 0.4, span: 0.6, ease: 'out' },
      speed2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'running>idle': {
      speed1: { span: 0.35 },
      speed2: { span: 0.35 },
      ...Object.fromEntries(BODY.map((k) => [k, { delay: 0.15, span: 0.85 }])),
    },
  },
}));
