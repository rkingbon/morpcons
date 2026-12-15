/** @mc-source  AI Agent: idle → working → done — a dot orbits the antenna light while it works, then a check settles above the head. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const B = [12, 6.5]; // antenna light

export default registerMorpCon(defineMorpCon({
  name: 'agent',
  title: 'AI Agent',
  category: 'ai',
  tier: 'free',
  tags: ['agent', 'ai', 'assistant', 'autonomous', 'bot', 'task'],
  states: ['idle', 'working', 'done'],
  revert: { done: 1800 },
  duration: 500,
  parts: {
    head: { d: rect(4, 11, 16, 10, 3.5), origin: [12, 21] },
    eyeL: { d: circle(9, 16, 0.6), fill: 1, origin: [9, 16] },
    eyeR: { d: circle(15, 16, 0.6), fill: 1, origin: [15, 16] },
    antenna: { d: line(12, 11, 12, 8.5), done: { draw: 0, opacity: 0 } },
    light: { d: circle(B[0], B[1], 1.6), origin: B, working: { fill: 1 }, done: { scale: 0, opacity: 0 } },
    orbit: { d: circle(B[0], B[1], 0.5), fill: 1, origin: B, opacity: 0, scale: 0, working: { opacity: 1, scale: 1 }, done: { opacity: 0, scale: 0 } },
    check: { d: poly([8.5, 5.5], [11, 8], [15.5, 3.5]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    working: (t) => {
      const a = (t / 900) * Math.PI * 2;
      return { orbit: { x: Math.cos(a) * 5, y: Math.sin(a) * 2.2 }, light: { scale: 1 + 0.12 * Math.sin(a * 2) } };
    },
  },
  transitions: {
    'idle>working': { light: { span: 0.5, pop: 0.3 }, orbit: { delay: 0.2, span: 0.8, ease: 'outBack' } },
    'working>done': {
      orbit: { span: 0.4, ease: 'in' },
      light: { span: 0.45, ease: 'in' },
      antenna: { delay: 0.1, span: 0.4 },
      check: { delay: 0.4, span: 0.6, ease: 'out' },
      eyeL: { delay: 0.35, span: 0.65 },
      eyeR: { delay: 0.35, span: 0.65 },
      head: { delay: 0.35, span: 0.65, hop: 1 },
    },
    'done>idle': {
      check: { span: 0.35 },
      eyeL: { span: 0.5 },
      eyeR: { span: 0.5 },
      antenna: { delay: 0.3, span: 0.5 },
      light: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
  },
}));
