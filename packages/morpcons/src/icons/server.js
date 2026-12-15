/** @mc-source  Server: idle → active → error — status lights blink in turn; on error the lower light becomes a cross. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const DOT = 0.6;

export default registerMorpCon(defineMorpCon({
  name: 'server',
  title: 'Server',
  category: 'networks',
  tier: 'free',
  tags: ['server', 'host', 'backend', 'rack', 'infrastructure', 'hosting'],
  states: ['idle', 'active', 'error'],
  duration: 460,
  parts: {
    top: { d: rect(3, 3, 18, 8, 2) },
    bottom: { d: rect(3, 13, 18, 8, 2), origin: [12, 17] },
    a1: { d: circle(7, 7, DOT), fill: 1, origin: [7, 7] },
    b1: { d: circle(10.5, 7, DOT), fill: 1, origin: [10.5, 7], opacity: 0, scale: 0.4, active: { opacity: 1, scale: 1 } },
    a2: { d: circle(7, 17, DOT), fill: 1, origin: [7, 17], error: { opacity: 0, scale: 0.4 } },
    b2: { d: circle(10.5, 17, DOT), fill: 1, origin: [10.5, 17], opacity: 0, scale: 0.4, active: { opacity: 1, scale: 1 } },
    x1: { d: line(7, 17, 7, 17), opacity: 0, error: { d: line(5.8, 15.8, 8.2, 18.2), opacity: 1 } },
    x2: { d: line(7, 17, 7, 17), opacity: 0, error: { d: line(8.2, 15.8, 5.8, 18.2), opacity: 1 } },
  },
  loops: {
    // the four lights blink in a running order
    active: (t) => {
      const order = ['a1', 'b1', 'a2', 'b2'];
      const out = {};
      order.forEach((k, i) => {
        const v = Math.max(0, Math.cos(2 * Math.PI * (t / 1400 - i * 0.25)));
        out[k] = { opacity: 1 - 0.65 * v * v };
      });
      return out;
    },
  },
  transitions: {
    'idle>active': { b1: { span: 0.6, ease: 'outBack' }, b2: { delay: 0.25, span: 0.6, ease: 'outBack' } },
    'active>error': {
      b1: { span: 0.4 },
      b2: { span: 0.4 },
      a2: { span: 0.4 },
      x1: { delay: 0.3, span: 0.5, ease: 'out' },
      x2: { delay: 0.4, span: 0.5, ease: 'out' },
      bottom: { shake: 1.2 },
    },
    'error>idle': { x1: { span: 0.5 }, x2: { span: 0.5 }, a2: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));
